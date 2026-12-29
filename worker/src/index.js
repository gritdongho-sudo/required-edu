// 필수교육 체험관 서버 (Cloudflare Worker + D1)
// 약속(API): 교사 등록/로그인/기록 보기/CSV/삭제, 학생 제출, 학생 가입/로그인/이어하기, 가입한 학생 관리.
// 저장하는 것: 선생님 코드, 학교·선생님 이름, 비밀번호 해시(PBKDF2), 학생이 보낸 학번·이름·성별·학교급·체험관 기록,
//   가입한 학생의 학번·이름·비밀번호 해시·진행 기록(마친 관, 스테이지, 생각 정리).
// 저장하지 않는 것: IP, 브라우저 정보, 비밀번호 원문.

const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const PBKDF2_ITER = 100000;
const SESSION_HOURS = 12;
const LOGIN_FAILS = 10, LOGIN_WINDOW_MIN = 15;
const SUBMITS_PER_HOUR = 600;
const REGISTERS_PER_HOUR = 30;
const MAX_BODY = 64 * 1024;
// 학생 계정. 비밀번호는 학생 기기에서 PBKDF2 로 한 번 바꾼 값(pass, 64자리 16진수)만 오고, 서버는 그 값을 소금과 함께 다시 해시해서 둬요.
// 한 반이 한꺼번에 가입해도 서버 계산이 몰리지 않게, 무거운 계산은 학생 기기에서 해요.
const STUDENT_ITER = 1000;
const STUDENT_FAILS = 10, CODE_FAILS = 200;
const SIGNUPS_PER_HOUR = 400;
const STUDENT_KEEP_DAYS = 90;
const MAX_STATE = 60000;
const SID_RE = /^[1-3](0[1-9]|1[0-9]|20)(0[1-9]|[1-4][0-9]|50)$/;

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const unhex = (s) => new Uint8Array(s.match(/../g).map((h) => parseInt(h, 16)));
const now = () => new Date();
const iso = (d) => d.toISOString();

// 보관 기간: 그 기록이 속한 학년도의 끝(2월 말, 한국 시각)까지. 돌려주는 값은 3월 1일 0시(한국 시각)예요. 윤년도 저절로 맞아요.
function yearEnd(d) {
  const k = new Date(d.getTime() + 9 * 3600000);
  const y = k.getUTCMonth() >= 2 ? k.getUTCFullYear() + 1 : k.getUTCFullYear();
  return iso(new Date(Date.UTC(y, 2, 1) - 9 * 3600000));
}

class Fail extends Error {
  constructor(status, code, error) { super(error); this.status = status; this.code = code; }
}

function allowedOrigins(env) {
  return String(env.ALLOWED_ORIGINS || 'https://gritdongho-sudo.github.io')
    .split(',').map((s) => s.trim()).filter(Boolean);
}

function corsHeaders(req, env) {
  const origin = req.headers.get('Origin');
  const h = { 'Vary': 'Origin' };
  if (origin && allowedOrigins(env).includes(origin)) {
    h['Access-Control-Allow-Origin'] = origin;
    h['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS';
    h['Access-Control-Allow-Headers'] = 'Content-Type, Authorization';
    h['Access-Control-Max-Age'] = '86400';
    h['Access-Control-Expose-Headers'] = 'Content-Disposition';
  }
  return h;
}

function json(data, status, cors) {
  return new Response(JSON.stringify(data), {
    status: status || 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...cors },
  });
}

async function readBody(req) {
  const text = await req.text();
  if (text.length > MAX_BODY) throw new Fail(413, 'too_big', '보낸 내용이 너무 커요.');
  if (!text) return {};
  try {
    const v = JSON.parse(text);
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw 0;
    return v;
  } catch { throw new Fail(400, 'bad_input', '보낸 내용을 읽을 수 없어요.'); }
}

const str = (v) => (typeof v === 'string' ? v : '');
const clean = (v) => str(v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
const len = (s) => [...s].length;
const normCode = (v) => str(v).toUpperCase().replace(/[\s-]/g, '');

async function pbkdf2(password, salt, iter) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, key, 256);
  return hex(bits);
}
async function sha256(s) { return hex(await crypto.subtle.digest('SHA-256', enc.encode(s))); }
function randomBytes(n) { const b = new Uint8Array(n); crypto.getRandomValues(b); return b; }
function sameHex(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function newCode() {
  const b = randomBytes(6);
  let s = '';
  for (const x of b) s += CODE_CHARS[x % CODE_CHARS.length];
  return s;
}

// 시도 횟수: 창(window) 안에서 n을 세고, 넘으면 막아요.
async function bump(env, key, minutes) {
  const t = now();
  const row = await env.DB.prepare('SELECT n, until FROM counters WHERE k = ?').bind(key).first();
  if (!row || row.until <= iso(t)) {
    const until = iso(new Date(t.getTime() + minutes * 60000));
    await env.DB.prepare('INSERT INTO counters (k, n, until) VALUES (?, 1, ?) ON CONFLICT(k) DO UPDATE SET n = 1, until = excluded.until').bind(key, until).run();
    return 1;
  }
  await env.DB.prepare('UPDATE counters SET n = n + 1 WHERE k = ?').bind(key).run();
  return row.n + 1;
}
async function count(env, key) {
  const row = await env.DB.prepare('SELECT n, until FROM counters WHERE k = ?').bind(key).first();
  return row && row.until > iso(now()) ? row.n : 0;
}

// 선택: Workers Rate Limiting 바인딩이 있으면 IP 기준으로도 막아요(저장 안 함).
async function ipLimit(req, binding) {
  if (!binding) return;
  const ip = req.headers.get('CF-Connecting-IP') || 'x';
  const { success } = await binding.limit({ key: ip });
  if (!success) throw new Fail(429, 'too_many', '잠시 뒤에 다시 해 주세요.');
}

// 데이터베이스 준비: 새 표와 새 칸이 없으면 만들어요. 있던 표와 기록은 건드리지 않아요. 그래서 코드를 새로 올리기만 하면 돼요.
let ready = null;
function ensure(env) {
  if (!ready) ready = migrate(env).catch((e) => { ready = null; throw e; });
  return ready;
}
async function migrate(env) {
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS students (id INTEGER PRIMARY KEY AUTOINCREMENT, teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE, sid TEXT NOT NULL, name TEXT NOT NULL, pw_salt TEXT NOT NULL, pw_hash TEXT NOT NULL, pw_iter INTEGER NOT NULL, must_change INTEGER NOT NULL DEFAULT 0, state TEXT NOT NULL, rev INTEGER NOT NULL DEFAULT 0, done_n INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, updated_at TEXT NOT NULL, until TEXT NOT NULL, UNIQUE (teacher_id, sid))'),
    env.DB.prepare('CREATE TABLE IF NOT EXISTS student_sessions (token_hash TEXT PRIMARY KEY, student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE, expires_at TEXT NOT NULL)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS ss_student ON student_sessions(student_id)'),
  ]);
  const cols = (await env.DB.prepare('PRAGMA table_info(submissions)').all()).results || [];
  if (!cols.some((c) => c.name === 'until')) {
    try { await env.DB.prepare('ALTER TABLE submissions ADD COLUMN until TEXT').run(); }
    catch (e) { if (!/duplicate column/i.test(String(e && e.message))) throw e; }
  }
}

function newToken() {
  return btoa(String.fromCharCode(...randomBytes(32))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

async function auth(req, env) {
  const m = /^Bearer\s+([A-Za-z0-9_-]{20,200})$/.exec(req.headers.get('Authorization') || '');
  if (!m) throw new Fail(401, 'no_login', '다시 로그인해 주세요.');
  const th = await sha256(m[1]);
  const row = await env.DB.prepare(
    'SELECT t.id, t.code, t.school, t.teacher, t.pw_salt, t.pw_hash, t.pw_iter, s.expires_at FROM sessions s JOIN teachers t ON t.id = s.teacher_id WHERE s.token_hash = ?'
  ).bind(th).first();
  if (!row || row.expires_at <= iso(now())) throw new Fail(401, 'no_login', '로그인 시간이 끝났어요. 다시 로그인해 주세요.');
  return { ...row, tokenHash: th };
}

async function register(req, env) {
  await ipLimit(req, env.LOGIN_LIMIT);
  const b = await readBody(req);
  const school = clean(b.school), teacher = clean(b.teacher), password = str(b.password);
  if (len(school) < 1 || len(school) > 40) throw new Fail(400, 'bad_input', '학교 이름은 1~40자로 써 주세요.');
  if (len(teacher) < 1 || len(teacher) > 20) throw new Fail(400, 'bad_input', '선생님 이름은 1~20자로 써 주세요.');
  if (len(password) < 8 || len(password) > 64) throw new Fail(400, 'bad_input', '비밀번호는 8~64자로 정해 주세요.');
  const hourKey = 'reg:' + iso(now()).slice(0, 13);
  if ((await bump(env, hourKey, 60)) > Number(env.REGISTERS_PER_HOUR || REGISTERS_PER_HOUR)) {
    throw new Fail(429, 'too_many', '지금은 등록이 많아요. 잠시 뒤에 다시 해 주세요.');
  }
  const salt = randomBytes(16);
  const hash = await pbkdf2(password, salt, PBKDF2_ITER);
  for (let i = 0; i < 8; i++) {
    const code = newCode();
    const r = await env.DB.prepare(
      'INSERT OR IGNORE INTO teachers (code, school, teacher, pw_salt, pw_hash, pw_iter, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).bind(code, school, teacher, hex(salt), hash, PBKDF2_ITER, iso(now())).run();
    if (r.meta && r.meta.changes === 1) return { ok: true, code };
  }
  throw new Fail(500, 'server', '코드를 만들지 못했어요. 다시 해 주세요.');
}

async function checkPassword(row, password) {
  const h = await pbkdf2(str(password), unhex(row.pw_salt), row.pw_iter);
  return sameHex(h, row.pw_hash);
}

async function login(req, env) {
  await ipLimit(req, env.LOGIN_LIMIT);
  const b = await readBody(req);
  const code = normCode(b.code);
  if (!/^[A-Z0-9]{4,12}$/.test(code)) throw new Fail(401, 'bad_login', '코드나 비밀번호가 맞지 않아요.');
  const failKey = 'loginfail:' + code;
  if ((await count(env, failKey)) >= LOGIN_FAILS) {
    throw new Fail(429, 'too_many', `로그인 실패가 많아서 ${LOGIN_WINDOW_MIN}분 동안 막혔어요. 잠시 뒤에 다시 해 주세요.`);
  }
  const row = await env.DB.prepare('SELECT * FROM teachers WHERE code = ?').bind(code).first();
  if (!row || !(await checkPassword(row, b.password))) {
    await bump(env, failKey, LOGIN_WINDOW_MIN);
    throw new Fail(401, 'bad_login', '코드나 비밀번호가 맞지 않아요.');
  }
  await env.DB.prepare('DELETE FROM counters WHERE k = ?').bind(failKey).run();
  const token = newToken();
  const expires = iso(new Date(now().getTime() + SESSION_HOURS * 3600000));
  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE expires_at <= ?').bind(iso(now())),
    env.DB.prepare('INSERT INTO sessions (token_hash, teacher_id, expires_at) VALUES (?, ?, ?)').bind(await sha256(token), row.id, expires),
  ]);
  return { ok: true, token, expires, school: row.school, teacher: row.teacher, code: row.code };
}

function cleanHalls(list) {
  if (!Array.isArray(list) || list.length < 1 || list.length > 20) {
    throw new Fail(400, 'bad_input', '보낼 체험관 기록이 없어요.');
  }
  const num = (v, lo, hi) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : 0; };
  return list.map((h) => {
    if (!h || typeof h !== 'object') throw new Fail(400, 'bad_input', '체험관 기록 형식이 맞지 않아요.');
    const id = clean(h.id);
    if (!/^[a-z0-9_-]{1,20}$/i.test(id)) throw new Fail(400, 'bad_input', '체험관 이름이 맞지 않아요.');
    const date = clean(h.date).slice(0, 10);
    const reflect = str(h.reflect).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '').trim();
    if (len(reflect) > 1000) throw new Fail(400, 'bad_input', '생각 정리는 1000자까지 보낼 수 있어요.');
    // fx: 체험 결과 요약(가장 잘한 스테이지, 틀린 라운드, 결정의 순간 결과). 특기사항 초안을 학생마다 다르게 만드는 데만 써요.
    const fx = typeof h.fx === 'string' && /^[a-z0-9;=._-]{0,80}$/i.test(h.fx) ? h.fx : '';
    return {
      id,
      lv: ['e', 'm', 'h'].includes(h.lv) ? h.lv : '',
      date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : '',
      score: num(h.score, 0, 1000),
      max: num(h.max, 0, 1000),
      stars: num(h.stars, 0, 100),
      reflect,
      fx,
    };
  });
}

async function submit(req, env) {
  await ipLimit(req, env.SUBMIT_LIMIT);
  const b = await readBody(req);
  const code = normCode(b.code);
  if (!/^[A-Z0-9]{4,12}$/.test(code)) throw new Fail(404, 'no_code', '선생님 코드를 다시 확인해 주세요.');
  const sid = str(b.sid).replace(/\s/g, '');
  if (!SID_RE.test(sid)) throw new Fail(400, 'bad_input', '학번은 10101처럼 5자리 숫자로 써 주세요. (학년 1~3, 반 01~20, 번호 01~50)');
  const name = clean(b.name);
  if (len(name) < 1 || len(name) > 20) throw new Fail(400, 'bad_input', '이름은 1~20자로 써 주세요.');
  if (b.gender !== '남' && b.gender !== '여') throw new Fail(400, 'bad_input', '성별을 골라 주세요.');
  if (!['e', 'm', 'h'].includes(b.level)) throw new Fail(400, 'bad_input', '학교급이 맞지 않아요.');
  const halls = cleanHalls(b.halls);
  const t = await env.DB.prepare('SELECT id, school, teacher FROM teachers WHERE code = ?').bind(code).first();
  if (!t) throw new Fail(404, 'no_code', '선생님 코드를 찾지 못했어요. 코드를 다시 확인해 주세요.');
  if ((await bump(env, 'submit:' + code, 60)) > Number(env.SUBMITS_PER_HOUR || SUBMITS_PER_HOUR)) {
    throw new Fail(429, 'too_many', '지금은 제출이 많아요. 잠시 뒤에 다시 보내 주세요.');
  }
  await ensure(env);
  // keep: 'year' 는 "2월 말까지 보관"이라고 안내한 화면에서 온 기록이에요. 없으면(예전 화면) 그때 안내한 대로 RETENTION_DAYS 뒤에 지워요.
  const t0 = now(), until = b.keep === 'year' ? yearEnd(t0) : null;
  await env.DB.prepare(
    'INSERT INTO submissions (teacher_id, sid, name, gender, level, halls, created_at, until) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  ).bind(t.id, sid, name, b.gender, b.level, JSON.stringify(halls), iso(t0), until).run();
  return { ok: true, school: t.school, teacher: t.teacher, count: halls.length };
}

// ---- 학생 계정 ----
const needPass = (v) => { if (!/^[0-9a-f]{64}$/.test(str(v))) throw new Fail(400, 'bad_input', '비밀번호를 다시 써 주세요.'); return v; };
const cleanSid = (v) => {
  const sid = str(v).replace(/\s/g, '');
  if (!SID_RE.test(sid)) throw new Fail(400, 'bad_input', '학번은 10101처럼 5자리 숫자로 써 주세요. (학년 1~3, 반 01~20, 번호 01~50)');
  return sid;
};
async function hashPass(pass) {
  const salt = randomBytes(16);
  return [hex(salt), await pbkdf2(pass, salt, STUDENT_ITER), STUDENT_ITER];
}
// 이어하기 기록: 정해 둔 칸만 받고, 나머지는 버려요. 내용은 그 학생에게만 돌려줘요.
const STATE_KEYS = ['level', 'done', 'quest', 'drafts', 'sent', 'gender', 'best', 'rs'];
function cleanState(v) {
  const o = {};
  if (v && typeof v === 'object' && !Array.isArray(v)) for (const k of STATE_KEYS) if (v[k] !== undefined && v[k] !== null) o[k] = v[k];
  const text = JSON.stringify(o);
  if (text.length > MAX_STATE) throw new Fail(413, 'too_big', '저장할 기록이 너무 커요. 선생님께 말해 주세요.');
  const d = o.done && typeof o.done === 'object' ? Object.keys(o.done).filter((k) => /^[a-z0-9_-]{1,20}$/i.test(k) && o.done[k]) : [];
  return { text, n: Math.min(d.length, 50) };
}
const parseState = (t) => { try { return JSON.parse(t) || {}; } catch { return {}; } };

async function openSession(env, st, keep) {
  const token = newToken(), t = now();
  let expires = iso(new Date(t.getTime() + (keep ? STUDENT_KEEP_DAYS * 24 : SESSION_HOURS) * 3600000));
  if (expires > st.until) expires = st.until;
  await env.DB.prepare('INSERT INTO student_sessions (token_hash, student_id, expires_at) VALUES (?, ?, ?)').bind(await sha256(token), st.id, expires).run();
  return { token, expires };
}
const studentView = (s) => ({
  school: s.school, teacher: s.teacher, code: s.code, sid: s.sid, name: s.name, until: s.until,
  must_change: !!s.must_change, rev: s.rev, state: parseState(s.state),
});

async function studentSignup(req, env) {
  await ipLimit(req, env.SUBMIT_LIMIT);
  const b = await readBody(req);
  const code = normCode(b.code);
  if (!/^[A-Z0-9]{4,12}$/.test(code)) throw new Fail(404, 'no_code', '선생님 코드를 다시 확인해 주세요.');
  const sid = cleanSid(b.sid), name = clean(b.name), pass = needPass(b.pass);
  if (len(name) < 1 || len(name) > 20) throw new Fail(400, 'bad_input', '이름은 1~20자로 써 주세요.');
  const t = await env.DB.prepare('SELECT id, code, school, teacher FROM teachers WHERE code = ?').bind(code).first();
  if (!t) throw new Fail(404, 'no_code', '선생님 코드를 찾지 못했어요. 코드를 다시 확인해 주세요.');
  if ((await bump(env, 'signup:' + code, 60)) > Number(env.SIGNUPS_PER_HOUR || SIGNUPS_PER_HOUR)) {
    throw new Fail(429, 'too_many', '지금은 가입이 많아요. 잠시 뒤에 다시 해 주세요.');
  }
  const at = now(), until = yearEnd(at), [salt, hash, iter] = await hashPass(pass);
  // 지난 학년도 계정이 아직 남아 있으면 먼저 지워요(새벽 정리 전).
  await env.DB.prepare('DELETE FROM students WHERE teacher_id = ? AND sid = ? AND until <= ?').bind(t.id, sid, iso(at)).run();
  const r = await env.DB.prepare(
    "INSERT OR IGNORE INTO students (teacher_id, sid, name, pw_salt, pw_hash, pw_iter, state, rev, done_n, created_at, updated_at, until) VALUES (?, ?, ?, ?, ?, ?, '{}', 0, 0, ?, ?, ?)"
  ).bind(t.id, sid, name, salt, hash, iter, iso(at), iso(at), until).run();
  if (!r.meta || r.meta.changes !== 1) {
    throw new Fail(409, 'taken', '이 학번은 이미 가입돼 있어요. 로그인해 주세요. 내가 가입한 적이 없다면 선생님께 말해 주세요.');
  }
  const st = await env.DB.prepare('SELECT * FROM students WHERE teacher_id = ? AND sid = ?').bind(t.id, sid).first();
  return { ok: true, ...(await openSession(env, st, b.keep === true)), ...studentView({ ...st, school: t.school, teacher: t.teacher, code: t.code }) };
}

const BAD_STUDENT = '선생님 코드, 학번, 비밀번호 가운데 맞지 않는 것이 있어요.';
async function studentLogin(req, env) {
  await ipLimit(req, env.SUBMIT_LIMIT);
  const b = await readBody(req);
  const code = normCode(b.code);
  if (!/^[A-Z0-9]{4,12}$/.test(code)) throw new Fail(401, 'bad_login', BAD_STUDENT);
  const sid = cleanSid(b.sid), pass = needPass(b.pass);
  const one = 'stufail:' + code + ':' + sid, all = 'stufail:' + code;
  if ((await count(env, one)) >= STUDENT_FAILS || (await count(env, all)) >= CODE_FAILS) {
    throw new Fail(429, 'too_many', `비밀번호를 여러 번 틀려서 ${LOGIN_WINDOW_MIN}분 동안 막혔어요. 잠시 뒤에 다시 하거나 선생님께 말해 주세요.`);
  }
  const row = await env.DB.prepare(
    'SELECT s.*, t.code, t.school, t.teacher FROM students s JOIN teachers t ON t.id = s.teacher_id WHERE t.code = ? AND s.sid = ? AND s.until > ?'
  ).bind(code, sid, iso(now())).first();
  if (!row || !(await checkPassword(row, pass))) {
    await bump(env, one, LOGIN_WINDOW_MIN); await bump(env, all, LOGIN_WINDOW_MIN);
    throw new Fail(401, 'bad_login', BAD_STUDENT);
  }
  await env.DB.prepare('DELETE FROM counters WHERE k = ?').bind(one).run();
  return { ok: true, ...(await openSession(env, row, b.keep === true)), ...studentView(row) };
}

async function studentAuth(req, env) {
  const m = /^Bearer\s+([A-Za-z0-9_-]{20,200})$/.exec(req.headers.get('Authorization') || '');
  if (!m) throw new Fail(401, 'no_login', '다시 로그인해 주세요.');
  const th = await sha256(m[1]), t = iso(now());
  const row = await env.DB.prepare(
    'SELECT s.*, t.code, t.school, t.teacher FROM student_sessions x JOIN students s ON s.id = x.student_id JOIN teachers t ON t.id = s.teacher_id WHERE x.token_hash = ? AND x.expires_at > ? AND s.until > ?'
  ).bind(th, t, t).first();
  if (!row) throw new Fail(401, 'no_login', '로그인 시간이 끝났어요. 다시 로그인해 주세요.');
  return { ...row, tokenHash: th };
}

// 저장: 이 기기가 마지막으로 본 번호(rev)가 서버와 같을 때만 바꿔요. 다르면 409 와 서버 기록을 돌려줘서, 기기가 합친 뒤 다시 보내게 해요.
async function studentSave(req, env, me) {
  const b = await readBody(req);
  const { text, n } = cleanState(b.state), rev = Number(b.rev);
  if (!Number.isInteger(rev) || rev < 0) throw new Fail(400, 'bad_input', '보낸 내용을 읽을 수 없어요.');
  const r = await env.DB.prepare('UPDATE students SET state = ?, done_n = ?, rev = rev + 1, updated_at = ? WHERE id = ? AND rev = ?')
    .bind(text, n, iso(now()), me.id, rev).run();
  if (r.meta && r.meta.changes === 1) return [200, { ok: true, rev: rev + 1 }];
  const cur = await env.DB.prepare('SELECT rev, state FROM students WHERE id = ?').bind(me.id).first();
  if (!cur) throw new Fail(401, 'no_login', '다시 로그인해 주세요.');
  return [409, { ok: false, code: 'conflict', error: '다른 기기에서 저장한 기록이 있어요.', rev: cur.rev, state: parseState(cur.state) }];
}

async function studentPassword(req, env, me) {
  const b = await readBody(req), next = needPass(b.next);
  const key = 'stufail:' + me.code + ':' + me.sid;
  if ((await count(env, key)) >= STUDENT_FAILS) throw new Fail(429, 'too_many', `비밀번호를 여러 번 틀려서 ${LOGIN_WINDOW_MIN}분 동안 막혔어요.`);
  if (!(await checkPassword(me, b.pass))) { await bump(env, key, LOGIN_WINDOW_MIN); throw new Fail(403, 'bad_password', '지금 비밀번호가 맞지 않아요.'); }
  const [salt, hash, iter] = await hashPass(next);
  await env.DB.batch([
    env.DB.prepare('UPDATE students SET pw_salt = ?, pw_hash = ?, pw_iter = ?, must_change = 0 WHERE id = ?').bind(salt, hash, iter, me.id),
    env.DB.prepare('DELETE FROM student_sessions WHERE student_id = ? AND token_hash <> ?').bind(me.id, me.tokenHash),
  ]);
  return { ok: true };
}

const dropStudent = (env, id, teacherId) => [
  env.DB.prepare('DELETE FROM student_sessions WHERE student_id IN (SELECT id FROM students WHERE id = ? AND teacher_id = ?)').bind(id, teacherId),
  env.DB.prepare('DELETE FROM students WHERE id = ? AND teacher_id = ?').bind(id, teacherId),
];
async function studentDelete(req, env, me) {
  const b = await readBody(req), key = 'stufail:' + me.code + ':' + me.sid;
  if ((await count(env, key)) >= STUDENT_FAILS) throw new Fail(429, 'too_many', `비밀번호를 여러 번 틀려서 ${LOGIN_WINDOW_MIN}분 동안 막혔어요.`);
  if (!(await checkPassword(me, b.pass))) { await bump(env, key, LOGIN_WINDOW_MIN); throw new Fail(403, 'bad_password', '비밀번호가 맞지 않아요. 계정은 지워지지 않았어요.'); }
  await env.DB.batch(dropStudent(env, me.id, me.teacher_id));
  return { ok: true };
}

// 선생님: 가입한 학생 목록, 비밀번호 새로 정해 주기, 계정 지우기. 진행 중인 기록의 내용은 보여 주지 않아요(마친 관 수만).
async function listStudents(env, me) {
  const r = await env.DB.prepare(
    'SELECT id, sid, name, done_n, must_change, created_at, updated_at, until FROM students WHERE teacher_id = ? AND until > ? ORDER BY sid'
  ).bind(me.id, iso(now())).all();
  return { ok: true, students: (r.results || []).map((x) => ({ ...x, must_change: !!x.must_change })) };
}
async function resetStudent(req, env, me) {
  const b = await readBody(req), id = Number(b.id), pass = needPass(b.pass);
  const st = Number.isInteger(id) ? await env.DB.prepare('SELECT id, sid FROM students WHERE id = ? AND teacher_id = ?').bind(id, me.id).first() : null;
  if (!st) throw new Fail(404, 'not_found', '그 학생을 찾지 못했어요. 새로고침해 주세요.');
  const [salt, hash, iter] = await hashPass(pass);
  await env.DB.batch([
    env.DB.prepare('UPDATE students SET pw_salt = ?, pw_hash = ?, pw_iter = ?, must_change = 1 WHERE id = ?').bind(salt, hash, iter, id),
    env.DB.prepare('DELETE FROM student_sessions WHERE student_id = ?').bind(id),
    env.DB.prepare('DELETE FROM counters WHERE k = ?').bind('stufail:' + me.code + ':' + st.sid),
  ]);
  return { ok: true };
}
async function deleteStudents(req, env, me) {
  const b = await readBody(req);
  const ids = Array.isArray(b.ids) ? b.ids.map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 15) : []; // 무료 요금제는 요청 하나에 질의 50개까지예요
  if (!ids.length) throw new Fail(400, 'bad_input', '지울 학생을 골라 주세요.');
  const out = await env.DB.batch(ids.flatMap((id) => dropStudent(env, id, me.id)));
  return { ok: true, deleted: out.filter((_, i) => i % 2).reduce((a, r) => a + (r.meta ? r.meta.changes : 0), 0) };
}

async function loadRows(env, teacherId) {
  await ensure(env);
  const r = await env.DB.prepare(
    'SELECT id, sid, name, gender, level, halls, created_at, until FROM submissions WHERE teacher_id = ? AND (until IS NULL OR until > ?) ORDER BY created_at DESC, id DESC'
  ).bind(teacherId, iso(now())).all();
  return (r.results || []).map((x) => {
    let halls = [];
    try { halls = JSON.parse(x.halls); } catch { /* 깨진 줄은 빈 기록으로 */ }
    return { id: x.id, sid: x.sid, name: x.name, gender: x.gender, level: x.level, created_at: x.created_at, until: x.until || null, halls };
  });
}

const HALL_NAMES = {
  violence: '학교폭력 예방', rights: '학생인권', disability: '장애인식 개선', election: '선거·민주시민',
  family: '가정폭력·아동학대 예방', life: '생명존중', safety: '화재·지진 안전', cpr: '심폐소생술·AED',
  gamble: '도박 예방', cyber: '정보통신윤리', drug: '약물·흡연·음주 예방',
};
const LEVELS = { e: '초등', m: '중학', h: '고등' };

function csvCell(v) {
  let s = String(v == null ? '' : v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\r\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function kst(isoStr) {
  const d = new Date(new Date(isoStr).getTime() + 9 * 3600000);
  return d.toISOString().slice(0, 16).replace('T', ' ');
}

function toCsv(rows) {
  const lines = [['학번', '이름', '성별', '학교급', '체험관', '완료일', '점수', '만점', '별', '생각 정리', '제출 시각']];
  for (const r of rows) {
    for (const h of r.halls) {
      lines.push([r.sid, r.name, r.gender, LEVELS[h.lv || r.level] || '', HALL_NAMES[h.id] || h.id,
        h.date, h.score, h.max, h.stars, h.reflect, kst(r.created_at)]);
    }
  }
  return '\uFEFF' + lines.map((l) => l.map(csvCell).join(',')).join('\r\n') + '\r\n';
}

async function deleteRows(req, env, me) {
  const b = await readBody(req);
  if (b.all === true) {
    const r = await env.DB.prepare('DELETE FROM submissions WHERE teacher_id = ?').bind(me.id).run();
    return { ok: true, deleted: r.meta ? r.meta.changes : 0 };
  }
  const ids = Array.isArray(b.ids) ? b.ids.map(Number).filter((n) => Number.isInteger(n) && n > 0).slice(0, 500) : [];
  if (!ids.length) throw new Fail(400, 'bad_input', '지울 기록을 골라 주세요.');
  let deleted = 0;
  for (const id of ids) {
    const r = await env.DB.prepare('DELETE FROM submissions WHERE id = ? AND teacher_id = ?').bind(id, me.id).run();
    deleted += r.meta ? r.meta.changes : 0;
  }
  return { ok: true, deleted };
}

async function deleteAccount(req, env, me) {
  const b = await readBody(req);
  if (!(await checkPassword(me, b.password))) throw new Fail(403, 'bad_password', '비밀번호가 맞지 않아요. 계정은 지워지지 않았어요.');
  await ensure(env);
  await env.DB.batch([
    env.DB.prepare('DELETE FROM student_sessions WHERE student_id IN (SELECT id FROM students WHERE teacher_id = ?)').bind(me.id),
    env.DB.prepare('DELETE FROM students WHERE teacher_id = ?').bind(me.id),
    env.DB.prepare('DELETE FROM submissions WHERE teacher_id = ?').bind(me.id),
    env.DB.prepare('DELETE FROM sessions WHERE teacher_id = ?').bind(me.id),
    env.DB.prepare('DELETE FROM counters WHERE k = ? OR k = ?').bind('submit:' + me.code, 'loginfail:' + me.code),
    env.DB.prepare('DELETE FROM teachers WHERE id = ?').bind(me.id),
  ]);
  return { ok: true };
}

async function route(req, env, cors) {
  const url = new URL(req.url);
  const p = url.pathname.replace(/\/+$/, '');
  const m = req.method;
  if (m === 'POST' && p === '/api/teacher/register') return json(await register(req, env), 200, cors);
  if (m === 'POST' && p === '/api/teacher/login') return json(await login(req, env), 200, cors);
  if (m === 'POST' && p === '/api/submit') return json(await submit(req, env), 200, cors);
  if (p === '/api/teacher/rows' && m === 'GET') {
    const me = await auth(req, env);
    return json({ ok: true, school: me.school, teacher: me.teacher, code: me.code, rows: await loadRows(env, me.id) }, 200, cors);
  }
  if (p === '/api/teacher/rows' && m === 'DELETE') return json(await deleteRows(req, env, await auth(req, env)), 200, cors);
  if (p === '/api/teacher/csv' && m === 'GET') {
    const me = await auth(req, env);
    const day = kst(iso(now())).slice(0, 10).replace(/-/g, '');
    const name = encodeURIComponent(`필수교육_이수기록_${me.code}_${day}.csv`);
    return new Response(toCsv(await loadRows(env, me.id)), {
      headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename*=UTF-8''${name}`, 'Cache-Control': 'no-store', ...cors },
    });
  }
  if (p === '/api/teacher/account' && m === 'DELETE') return json(await deleteAccount(req, env, await auth(req, env)), 200, cors);
  if (p === '/api/teacher/logout' && m === 'POST') {
    const me = await auth(req, env);
    await env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(me.tokenHash).run();
    return json({ ok: true }, 200, cors);
  }
  if (p.startsWith('/api/student/') || p.startsWith('/api/teacher/students')) await ensure(env);
  if (m === 'POST' && p === '/api/student/signup') return json(await studentSignup(req, env), 200, cors);
  if (m === 'POST' && p === '/api/student/login') return json(await studentLogin(req, env), 200, cors);
  if (p === '/api/student/state' && m === 'GET') return json({ ok: true, ...studentView(await studentAuth(req, env)) }, 200, cors);
  if (p === '/api/student/state' && m === 'PUT') { const [status, data] = await studentSave(req, env, await studentAuth(req, env)); return json(data, status, cors); }
  if (p === '/api/student/password' && m === 'POST') return json(await studentPassword(req, env, await studentAuth(req, env)), 200, cors);
  if (p === '/api/student/account' && m === 'DELETE') return json(await studentDelete(req, env, await studentAuth(req, env)), 200, cors);
  if (p === '/api/student/logout' && m === 'POST') {
    const me = await studentAuth(req, env);
    await env.DB.prepare('DELETE FROM student_sessions WHERE token_hash = ?').bind(me.tokenHash).run();
    return json({ ok: true }, 200, cors);
  }
  if (p === '/api/teacher/students' && m === 'GET') return json(await listStudents(env, await auth(req, env)), 200, cors);
  if (p === '/api/teacher/students' && m === 'DELETE') return json(await deleteStudents(req, env, await auth(req, env)), 200, cors);
  if (p === '/api/teacher/students/reset' && m === 'POST') return json(await resetStudent(req, env, await auth(req, env)), 200, cors);
  // 사이트는 이 답을 보고 학생 가입 화면과 보관 기간 안내를 정해요(예전 서버에는 student, keep 이 없어요).
  if (p === '' || p === '/api') return json({ ok: true, name: 'required-edu-api', student: true, keep: 'year' }, 200, cors);
  throw new Fail(404, 'not_found', '없는 주소예요.');
}

export default {
  async fetch(req, env) {
    const cors = corsHeaders(req, env);
    const origin = req.headers.get('Origin');
    if (req.method === 'OPTIONS') {
      return new Response(null, { status: cors['Access-Control-Allow-Origin'] ? 204 : 403, headers: cors });
    }
    // 허용하지 않은 사이트에서 온 요청은 막아요. (Origin이 없는 요청은 브라우저 밖 요청이라 CORS와 무관)
    if (origin && !cors['Access-Control-Allow-Origin']) {
      return json({ ok: false, error: '허용되지 않은 사이트예요.', code: 'bad_origin' }, 403, cors);
    }
    try {
      return await route(req, env, cors);
    } catch (e) {
      if (e instanceof Fail) return json({ ok: false, error: e.message, code: e.code }, e.status, cors);
      console.error('server error', e && e.stack);
      return json({ ok: false, error: '서버에 문제가 생겼어요. 잠시 뒤에 다시 해 주세요.', code: 'server' }, 500, cors);
    }
  },

  // 매일 새벽 3시(한국 시각): 학년도가 끝난 학생 계정과 기록, 끝난 로그인·카운터를 지워요.
  // 보관 기한(until)이 없는 예전 제출 기록은 그때 안내한 대로 RETENTION_DAYS 가 지나면 지워요(0이면 두어요).
  async scheduled(event, env) {
    await ensure(env);
    const t = iso(now());
    const stmts = [
      env.DB.prepare('DELETE FROM student_sessions WHERE expires_at <= ? OR student_id IN (SELECT id FROM students WHERE until <= ?)').bind(t, t),
      env.DB.prepare('DELETE FROM students WHERE until <= ?').bind(t),
      env.DB.prepare('DELETE FROM submissions WHERE until IS NOT NULL AND until <= ?').bind(t),
      env.DB.prepare('DELETE FROM sessions WHERE expires_at <= ?').bind(t),
      env.DB.prepare('DELETE FROM counters WHERE until <= ?').bind(t),
    ];
    const days = Number(env.RETENTION_DAYS || 0);
    if (days > 0) {
      const cut = iso(new Date(now().getTime() - days * 86400000));
      stmts.push(env.DB.prepare('DELETE FROM submissions WHERE until IS NULL AND created_at < ?').bind(cut));
    }
    await env.DB.batch(stmts);
  },
};

export { toCsv, csvCell, SID_RE, yearEnd };
