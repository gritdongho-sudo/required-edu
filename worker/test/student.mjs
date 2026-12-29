// 학생 계정 시험: 예전 데이터베이스에 새 서버를 올렸을 때의 이전, 가입, 로그인, 이어하기, 비밀번호, 보관 기간.
// 실행: node worker/test/student.mjs  (Cloudflare 없이 node:sqlite 로 흉내 내요. 학생은 모두 가상이에요)
import { DatabaseSync } from 'node:sqlite';
import { webcrypto } from 'node:crypto';
import worker, { yearEnd } from '../src/index.js';

// 12월 17일에 올린 예전 서버의 표 모양 그대로(새 표와 until 칸이 없어요)
const OLD = `
CREATE TABLE teachers (id INTEGER PRIMARY KEY AUTOINCREMENT, code TEXT NOT NULL UNIQUE, school TEXT NOT NULL, teacher TEXT NOT NULL, pw_salt TEXT NOT NULL, pw_hash TEXT NOT NULL, pw_iter INTEGER NOT NULL, created_at TEXT NOT NULL);
CREATE TABLE sessions (token_hash TEXT PRIMARY KEY, teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE, expires_at TEXT NOT NULL);
CREATE TABLE submissions (id INTEGER PRIMARY KEY AUTOINCREMENT, teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE, sid TEXT NOT NULL, name TEXT NOT NULL, gender TEXT NOT NULL, level TEXT NOT NULL, halls TEXT NOT NULL, created_at TEXT NOT NULL);
CREATE INDEX sub_teacher ON submissions(teacher_id, created_at);
CREATE TABLE counters (k TEXT PRIMARY KEY, n INTEGER NOT NULL, until TEXT NOT NULL);`;
const sqlite = new DatabaseSync(':memory:');
sqlite.exec('PRAGMA foreign_keys = ON;'); sqlite.exec(OLD);
class Stmt {
  constructor(sql) { this.sql = sql; this.args = []; }
  bind(...a) { this.args = a; return this; }
  async first() { return sqlite.prepare(this.sql).get(...this.args) ?? null; }
  async all() { return { results: sqlite.prepare(this.sql).all(...this.args) }; }
  async run() { const r = sqlite.prepare(this.sql).run(...this.args); return { meta: { changes: Number(r.changes) } }; }
}
const DB = {
  prepare: (sql) => new Stmt(sql),
  async batch(list) { sqlite.exec('BEGIN'); try { const o = []; for (const s of list) o.push(await s.run()); sqlite.exec('COMMIT'); return o; } catch (e) { sqlite.exec('ROLLBACK'); throw e; } },
};
const ORIGIN = 'https://gritdongho-sudo.github.io';
const env = { DB, ALLOWED_ORIGINS: ORIGIN, RETENTION_DAYS: '30' };
let fails = 0, passes = 0;
const ok = (c, what) => { if (c) passes++; else { fails++; console.log('FAIL:', what); } };
const one = (sql, ...a) => sqlite.prepare(sql).get(...a);
async function call(method, path, body, token) {
  const headers = { Origin: ORIGIN };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = 'Bearer ' + token;
  const res = await worker.fetch(new Request('https://api.example' + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) }), env);
  const data = await res.json().catch(() => null);
  return { status: res.status, data, headers: res.headers };
}
// 학생 기기가 하는 일(js/account.js 의 stretch 와 같은 뜻): 비밀번호를 바꾼 값만 보내요
const pw = async (t) => Buffer.from(await webcrypto.subtle.digest('SHA-256', new TextEncoder().encode(t))).toString('hex');

// --- 보관 기한: 학년도 끝(3월 1일 0시, 한국 시각) ---
ok(yearEnd(new Date('2026-12-29T06:00:00Z')) === '2027-02-28T15:00:00.000Z', '12월 가입 -> 다음 해 2월 28일까지');
ok(yearEnd(new Date('2027-02-28T14:59:59Z')) === '2027-02-28T15:00:00.000Z', '2월 28일 23:59 -> 그날까지');
ok(yearEnd(new Date('2027-02-28T15:00:00Z')) === '2028-02-29T15:00:00.000Z', '3월 1일 0시 -> 2028년 2월 29일까지(윤년)');
ok(yearEnd(new Date('2027-01-01T00:00:00Z')) === '2027-02-28T15:00:00.000Z', '1월 -> 같은 해 2월');
ok(yearEnd(new Date('2026-12-31T16:00:00Z')) === '2027-02-28T15:00:00.000Z', '한국 1월 1일 새벽 -> 같은 해 2월');

// --- 예전 데이터가 있는 상태 만들기 ---
const oldRows = '[{"id":"violence","lv":"m","date":"2026-12-20","score":9,"max":10,"stars":3,"reflect":"예전 기록","fx":""}]';
let r = await call('POST', '/api/teacher/register', { school: '가상중학교', teacher: '김가상', password: 'teacher pass 1' });
const CODE = r.data.code, TID = one('SELECT id FROM teachers WHERE code = ?', CODE).id;
ok(!one("SELECT name FROM sqlite_master WHERE name = 'students'"), '아직 예전 표 모양');
const ago = (d) => new Date(Date.now() - d * 86400000).toISOString();
sqlite.prepare('INSERT INTO submissions (teacher_id, sid, name, gender, level, halls, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(TID, '10101', '옛기록', '남', 'm', oldRows, ago(10));
sqlite.prepare('INSERT INTO submissions (teacher_id, sid, name, gender, level, halls, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').run(TID, '10102', '지난기록', '여', 'm', oldRows, ago(31));
const T = (await call('POST', '/api/teacher/login', { code: CODE, password: 'teacher pass 1' })).data.token;
r = await call('GET', '/api/teacher/rows', undefined, T);
ok(r.status === 200 && r.data.rows.length === 2 && r.data.rows[0].until === null, '새 서버가 예전 기록을 그대로 읽음');
ok(!!one("SELECT name FROM sqlite_master WHERE name = 'students'"), '새 표가 저절로 생김');
ok((await call('GET', '/api')).data.student === true, '서버가 학생 가입을 안다고 답함');
ok(/PUT/.test((await worker.fetch(new Request('https://api.example/api/student/state', { method: 'OPTIONS', headers: { Origin: ORIGIN } }), env)).headers.get('Access-Control-Allow-Methods')), 'CORS 에 PUT');

// --- 가입 ---
const P1 = await pw('비밀번호-하나'), P2 = await pw('비밀번호-둘');
r = await call('POST', '/api/student/signup', { code: 'ZZZZZZ', sid: '10101', name: '홍가상', pass: P1 });
ok(r.status === 404 && r.data.code === 'no_code', '없는 코드로 가입 안 됨');
r = await call('POST', '/api/student/signup', { code: CODE, sid: '99999', name: '홍가상', pass: P1 });
ok(r.status === 400 && /학번/.test(r.data.error), '틀린 학번');
r = await call('POST', '/api/student/signup', { code: CODE, sid: '10101', name: '홍가상', pass: 'plain password' });
ok(r.status === 400, '바꾸지 않은 비밀번호는 받지 않음');
r = await call('POST', '/api/student/signup', { code: CODE.toLowerCase(), sid: '10101', name: '홍가상', pass: P1 });
ok(r.status === 200 && r.data.token && r.data.rev === 0 && r.data.name === '홍가상' && r.data.code === CODE, '가입하면 바로 로그인');
const A = r.data.token;
ok(r.data.until === yearEnd(new Date()), '보관 기한 = 학년도 끝');
{ const st = one('SELECT * FROM students WHERE sid = ?', '10101'); ok(st.pw_hash.length === 64 && !JSON.stringify(st).includes(P1), '비밀번호는 다시 해시해서 저장'); }
ok(!sqlite.prepare('SELECT token_hash FROM student_sessions').all().some((x) => x.token_hash === A), '로그인 표도 해시로 저장');
r = await call('POST', '/api/student/signup', { code: CODE, sid: '10101', name: '다른애', pass: P2 });
ok(r.status === 409 && r.data.code === 'taken', '같은 학번으로 두 번 가입 안 됨');

// --- 두 기기 이어하기 ---
const s1 = { level: 'm', done: { violence: { at: '2026. 12. 29.', ts: 1, stars: 3, reflect: '기기 하나에서 쓴 생각' } }, quest: {}, name: '버릴 칸', evil: 1 };
r = await call('PUT', '/api/student/state', { rev: 0, state: s1 }, A);
ok(r.status === 200 && r.data.rev === 1, '저장');
r = await call('POST', '/api/student/login', { code: CODE, sid: '10101', pass: P1, keep: true });
const B = r.data.token;
ok(r.status === 200 && r.data.rev === 1 && r.data.state.done.violence.reflect === '기기 하나에서 쓴 생각', '다른 기기에서 로그인하면 기록이 옴');
ok(r.data.state.evil === undefined && r.data.state.name === undefined, '정해 둔 칸만 저장');
ok((await call('PUT', '/api/student/state', { rev: 1, state: { level: 'm', done: { violence: s1.done.violence, cyber: { ts: 2 } } } }, B)).data.rev === 2, '기기 둘이 저장');
r = await call('PUT', '/api/student/state', { rev: 1, state: s1 }, A);
ok(r.status === 409 && r.data.rev === 2 && r.data.state.done.cyber, '늦은 기기는 덮어쓰지 못하고 서버 기록을 받음');
r = await call('GET', '/api/student/state', undefined, A);
ok(r.status === 200 && Object.keys(r.data.state.done).length === 2, '불러오기');
r = await call('PUT', '/api/student/state', { rev: 2, state: { drafts: { a: '가'.repeat(60001) } } }, A);
ok(r.status === 413, '너무 큰 기록 거절');
ok((await call('GET', '/api/student/state')).status === 401, '로그인 없이는 못 봄');
ok((await call('GET', '/api/student/state', undefined, T)).status === 401, '선생님 로그인으로 학생 진행 기록 내용을 못 봄');
ok((await call('GET', '/api/teacher/rows', undefined, A)).status === 401, '학생 로그인으로 선생님 화면을 못 봄');

// --- 선생님: 학생 목록, 비밀번호 새로 정해 주기 ---
r = await call('GET', '/api/teacher/students', undefined, T);
ok(r.status === 200 && r.data.students.length === 1 && r.data.students[0].done_n === 2, '학생 목록과 마친 관 수');
ok(!/생각|hash|salt|state/.test(JSON.stringify(r.data)), '목록에 생각 정리나 비밀번호 정보 없음');
const SID1 = r.data.students[0].id;
r = await call('POST', '/api/teacher/register', { school: '다른가상중', teacher: '이가상', password: 'teacher pass 2' });
const CODE2 = r.data.code, T2 = (await call('POST', '/api/teacher/login', { code: CODE2, password: 'teacher pass 2' })).data.token;
ok((await call('POST', '/api/teacher/students/reset', { id: SID1, pass: P2 }, T2)).status === 404, '다른 선생님은 비밀번호를 못 바꿈');
ok((await call('DELETE', '/api/teacher/students', { ids: [SID1] }, T2)).data.deleted === 0, '다른 선생님은 계정을 못 지움');
ok((await call('POST', '/api/student/signup', { code: CODE2, sid: '10101', name: '박가상', pass: P2 })).status === 200, '다른 선생님 코드에서는 같은 학번 가능');

// 틀린 비밀번호 제한
for (let i = 0; i < 10; i++) r = await call('POST', '/api/student/login', { code: CODE, sid: '10101', pass: P2 });
ok(r.status === 401 && r.data.code === 'bad_login', '틀린 비밀번호 401');
r = await call('POST', '/api/student/login', { code: CODE, sid: '10101', pass: P1 });
ok(r.status === 429, '10번 틀리면 맞는 비밀번호도 잠시 막힘');
ok((await call('POST', '/api/student/login', { code: CODE, sid: '10103', pass: P1 })).data.error === '선생님 코드, 학번, 비밀번호 가운데 맞지 않는 것이 있어요.', '없는 학번도 같은 안내');
const TMP = await pw('임시');
r = await call('POST', '/api/teacher/students/reset', { id: SID1, pass: TMP }, T);
ok(r.status === 200, '선생님이 임시 비밀번호로 바꿈');
ok((await call('GET', '/api/student/state', undefined, A)).status === 401 && (await call('GET', '/api/student/state', undefined, B)).status === 401, '바꾸면 예전 로그인은 모두 끝남');
r = await call('POST', '/api/student/login', { code: CODE, sid: '10101', pass: TMP });
ok(r.status === 200 && r.data.must_change === true && Object.keys(r.data.state.done).length === 2, '막힘도 풀리고, 기록은 그대로, 새 비밀번호를 정하라고 알림');
const C = r.data.token;
ok((await call('POST', '/api/student/password', { pass: P1, next: P2 }, C)).status === 403, '지금 비밀번호가 틀리면 못 바꿈');
ok((await call('POST', '/api/student/password', { pass: TMP, next: P2 }, C)).status === 200, '학생이 새 비밀번호로 바꿈');
r = await call('POST', '/api/student/login', { code: CODE, sid: '10101', pass: P2 });
ok(r.status === 200 && r.data.must_change === false, '새 비밀번호로 로그인');
const D = r.data.token;
ok((await call('POST', '/api/student/logout', undefined, D)).status === 200 && (await call('GET', '/api/student/state', undefined, D)).status === 401, '로그아웃하면 끝남');

// --- 보관 기간 ---
const send = (o) => call('POST', '/api/submit', { code: CODE, sid: '10104', name: '최가상', gender: '남', level: 'm', halls: JSON.parse(oldRows), ...o });
await send({ keep: 'year' }); await send({ name: '예전화면' });
ok(one("SELECT until FROM submissions WHERE name = '최가상'").until === yearEnd(new Date()), '새 화면에서 보낸 기록은 2월 말까지');
ok(one("SELECT until FROM submissions WHERE name = '예전화면'").until === null, '예전 화면에서 보낸 기록은 안내한 30일');
await worker.scheduled({}, env);
ok(!one("SELECT id FROM submissions WHERE name = '지난기록'") && !!one("SELECT id FROM submissions WHERE name = '옛기록'"), '예전 기록은 30일 규칙대로');
sqlite.prepare("UPDATE submissions SET created_at = ? WHERE name = '최가상'").run(ago(45));
await worker.scheduled({}, env);
ok(!!one("SELECT id FROM submissions WHERE name = '최가상'"), '2월 말까지인 기록은 30일이 지나도 남음');
const past = ago(1);
sqlite.prepare("UPDATE submissions SET until = ? WHERE name = '최가상'").run(past);
sqlite.prepare("UPDATE students SET until = ? WHERE sid = '10101' AND teacher_id = ?").run(past, TID);
ok((await call('GET', '/api/student/state', undefined, C)).status === 401, '기한이 지나면 새벽 정리 전에도 못 씀');
ok((await call('POST', '/api/student/login', { code: CODE, sid: '10101', pass: P2 })).status === 401, '기한이 지난 계정은 로그인 안 됨');
ok((await call('GET', '/api/teacher/students', undefined, T)).data.students.length === 0 && !(await call('GET', '/api/teacher/rows', undefined, T)).data.rows.some((x) => x.name === '최가상'), '선생님 화면에서도 안 보임');
r = await call('POST', '/api/student/signup', { code: CODE, sid: '10101', name: '새학년', pass: P1 });
ok(r.status === 200 && Object.keys(r.data.state).length === 0, '새 학년도에는 같은 학번으로 새로 가입');
sqlite.prepare("UPDATE students SET until = ? WHERE name = '새학년'").run(past);
await worker.scheduled({}, env);
ok(!one("SELECT id FROM students WHERE name = '새학년'") && !one("SELECT id FROM submissions WHERE name = '최가상'") && !!one("SELECT id FROM students WHERE name = '박가상'"), '새벽 정리가 기한 지난 것만 지움');
ok(one('SELECT COUNT(*) n FROM student_sessions x LEFT JOIN students s ON s.id = x.student_id WHERE s.id IS NULL').n === 0, '주인 없는 로그인이 남지 않음');

// --- 지우기 ---
r = await call('POST', '/api/student/signup', { code: CODE, sid: '10105', name: '정가상', pass: P1 }); const E1 = r.data.token;
ok((await call('DELETE', '/api/student/account', { pass: P2 }, E1)).status === 403, '비밀번호가 틀리면 계정이 안 지워짐');
ok((await call('DELETE', '/api/student/account', { pass: P1 }, E1)).status === 200 && !one("SELECT id FROM students WHERE name = '정가상'"), '학생이 자기 계정을 지움');
await call('POST', '/api/student/signup', { code: CODE, sid: '10106', name: '한가상', pass: P1 });
r = await call('DELETE', '/api/teacher/students', { ids: [one("SELECT id FROM students WHERE name = '한가상'").id] }, T);
ok(r.status === 200 && r.data.deleted === 1 && !one("SELECT id FROM students WHERE name = '한가상'"), '선생님이 학생 계정을 지움');
r = await call('DELETE', '/api/teacher/account', { password: 'teacher pass 2' }, T2);
ok(r.status === 200 && !one("SELECT id FROM students WHERE name = '박가상'"), '선생님 계정을 지우면 그 학생 계정도 지워짐');
ok(!!one("SELECT id FROM submissions WHERE name = '옛기록'") && !!one('SELECT id FROM teachers WHERE code = ?', CODE), '다른 선생님과 예전 기록은 그대로');
env.SIGNUPS_PER_HOUR = '1';
ok((await call('POST', '/api/student/signup', { code: CODE, sid: '10107', name: '많이', pass: P1 })).status === 429, '가입 횟수 제한');

console.log(fails ? `STUDENT: ${fails} FAILED, ${passes} passed` : `STUDENT ALL PASS (${passes})`);
process.exit(fails ? 1 : 0);
