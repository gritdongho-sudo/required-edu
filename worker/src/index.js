// 필수교육 체험관 서버 (Cloudflare Worker + D1)
// 약속(API): 교사 등록/로그인/기록 보기/CSV/삭제, 학생 제출.
// 저장하는 것: 선생님 코드, 학교·선생님 이름, 비밀번호 해시(PBKDF2), 학생이 보낸 학번·이름·성별·학교급·체험관 기록.
// 저장하지 않는 것: IP, 브라우저 정보, 비밀번호 원문.

const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const PBKDF2_ITER = 100000;
const SESSION_HOURS = 12;
const LOGIN_FAILS = 10, LOGIN_WINDOW_MIN = 15;
const SUBMITS_PER_HOUR = 600;
const REGISTERS_PER_HOUR = 30;
const MAX_BODY = 64 * 1024;
const SID_RE = /^[1-3](0[1-9]|1[0-9]|20)(0[1-9]|[1-4][0-9]|50)$/;

const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const unhex = (s) => new Uint8Array(s.match(/../g).map((h) => parseInt(h, 16)));
const now = () => new Date();
const iso = (d) => d.toISOString();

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
    h['Access-Control-Allow-Methods'] = 'GET, POST, DELETE, OPTIONS';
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
  const token = btoa(String.fromCharCode(...randomBytes(32))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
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
  await env.DB.prepare(
    'INSERT INTO submissions (teacher_id, sid, name, gender, level, halls, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).bind(t.id, sid, name, b.gender, b.level, JSON.stringify(halls), iso(now())).run();
  return { ok: true, school: t.school, teacher: t.teacher, count: halls.length };
}

async function loadRows(env, teacherId) {
  const r = await env.DB.prepare(
    'SELECT id, sid, name, gender, level, halls, created_at FROM submissions WHERE teacher_id = ? ORDER BY created_at DESC, id DESC'
  ).bind(teacherId).all();
  return (r.results || []).map((x) => {
    let halls = [];
    try { halls = JSON.parse(x.halls); } catch { /* 깨진 줄은 빈 기록으로 */ }
    return { id: x.id, sid: x.sid, name: x.name, gender: x.gender, level: x.level, created_at: x.created_at, halls };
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
  await env.DB.batch([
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
  if (p === '' || p === '/api') return json({ ok: true, name: 'required-edu-api' }, 200, cors);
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

  // 보관 기간(RETENTION_DAYS)이 0보다 크면 매일 오래된 제출 기록과 끝난 로그인·카운터를 지워요.
  async scheduled(event, env) {
    const t = iso(now());
    const stmts = [
      env.DB.prepare('DELETE FROM sessions WHERE expires_at <= ?').bind(t),
      env.DB.prepare('DELETE FROM counters WHERE until <= ?').bind(t),
    ];
    const days = Number(env.RETENTION_DAYS || 0);
    if (days > 0) {
      const cut = iso(new Date(now().getTime() - days * 86400000));
      stmts.push(env.DB.prepare('DELETE FROM submissions WHERE created_at < ?').bind(cut));
    }
    await env.DB.batch(stmts);
  },
};

export { toCsv, csvCell, SID_RE };
