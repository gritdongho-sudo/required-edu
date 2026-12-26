// 서버 시험: 진짜 Cloudflare 없이 node:sqlite 로 D1 을 흉내 내서 Worker 를 직접 불러요.
// 실행: node worker/test/test.mjs
import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import worker, { csvCell } from '../src/index.js';

const here = fileURLToPath(new URL('.', import.meta.url));
const sqlite = new DatabaseSync(':memory:');
sqlite.exec('PRAGMA foreign_keys = ON;');
sqlite.exec(readFileSync(here + '../schema.sql', 'utf8'));

class Stmt {
  constructor(sql) { this.sql = sql; this.args = []; }
  bind(...a) { this.args = a; return this; }
  async first() { return sqlite.prepare(this.sql).get(...this.args) ?? null; }
  async all() { return { results: sqlite.prepare(this.sql).all(...this.args) }; }
  async run() { const r = sqlite.prepare(this.sql).run(...this.args); return { meta: { changes: Number(r.changes) } }; }
}
const DB = {
  prepare: (sql) => new Stmt(sql),
  async batch(list) {
    sqlite.exec('BEGIN');
    try { const out = []; for (const s of list) out.push(await s.run()); sqlite.exec('COMMIT'); return out; }
    catch (e) { sqlite.exec('ROLLBACK'); throw e; }
  },
};
const env = { DB, ALLOWED_ORIGINS: 'https://gritdongho-sudo.github.io', RETENTION_DAYS: '0' };
const ORIGIN = 'https://gritdongho-sudo.github.io';

let fails = 0, passes = 0;
const ok = (cond, what) => { if (cond) passes++; else { fails++; console.log('FAIL:', what); } };

async function call(method, path, body, token, origin = ORIGIN) {
  const headers = {};
  if (origin) headers.Origin = origin;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = 'Bearer ' + token;
  const res = await worker.fetch(new Request('https://api.example' + path, {
    method, headers, body: body === undefined ? undefined : (typeof body === 'string' ? body : JSON.stringify(body)),
  }), env);
  const buf = new Uint8Array(await res.arrayBuffer());
  const text = new TextDecoder('utf-8', { ignoreBOM: true }).decode(buf);
  let data = null; try { data = JSON.parse(text); } catch {}
  return { status: res.status, headers: res.headers, text, data };
}

const hall = (id, extra = {}) => ({ id, lv: 'm', date: '2026-12-17', score: 9, max: 10, stars: 3, reflect: '친구가 힘들 때 먼저 말을 걸고 선생님께 알리겠다.', ...extra });

// --- CORS ---
let r = await call('OPTIONS', '/api/submit');
ok(r.status === 204 && r.headers.get('Access-Control-Allow-Origin') === ORIGIN, 'preflight allowed origin');
ok(/Authorization/.test(r.headers.get('Access-Control-Allow-Headers') || '') && /DELETE/.test(r.headers.get('Access-Control-Allow-Methods') || ''), 'preflight headers/methods');
r = await call('OPTIONS', '/api/submit', undefined, undefined, 'https://evil.example');
ok(r.status === 403 && !r.headers.get('Access-Control-Allow-Origin'), 'preflight other origin refused');
r = await call('POST', '/api/submit', { code: 'AAAAAA' }, undefined, 'https://evil.example');
ok(r.status === 403 && r.data.code === 'bad_origin', 'post from other origin refused');

// --- register ---
r = await call('POST', '/api/teacher/register', { school: '늘푸른중학교', teacher: '김선생', password: 'short' });
ok(r.status === 400 && /비밀번호/.test(r.data.error), 'short password refused');
r = await call('POST', '/api/teacher/register', { school: '', teacher: '김선생', password: 'longenough1' });
ok(r.status === 400, 'empty school refused');
r = await call('POST', '/api/teacher/register', { school: '늘푸른중학교', teacher: '김선생', password: 'correct horse 1' });
ok(r.status === 200 && /^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{6}$/.test(r.data.code), 'register gives 6-char code');
const CODE = r.data.code;
const trow = sqlite.prepare('SELECT * FROM teachers WHERE code = ?').get(CODE);
ok(trow && trow.pw_hash.length === 64 && !JSON.stringify(trow).includes('correct horse'), 'password stored only as hash');
r = await call('POST', '/api/teacher/register', { school: '다른중', teacher: '이선생', password: 'another pass 2' });
const CODE2 = r.data.code;
ok(CODE2 && CODE2 !== CODE, 'second teacher different code');

// --- submit ---
r = await call('POST', '/api/submit', { code: CODE.toLowerCase().slice(0, 3) + ' ' + CODE.toLowerCase().slice(3), sid: '10101', name: '홍길동', gender: '남', level: 'm', halls: [hall('violence', { fx: 'b2;eA;w=lock.fake' }), hall('cyber', { fx: 'b1;<script>', reflect: '=HYPERLINK("x") 쉼표, "따옴표"\n줄바꿈' })] });
ok(r.status === 200 && r.data.count === 2 && r.data.school === '늘푸른중학교' && r.data.teacher === '김선생', 'submit with lowercase/spaced code');
for (const [sid, why] of [['1010', '4 digits'], ['40101', 'grade 4'], ['12101', 'class 21'], ['10151', 'number 51'], ['10100', 'number 00'], ['abcde', 'letters']]) {
  r = await call('POST', '/api/submit', { code: CODE, sid, name: '홍길동', gender: '남', level: 'm', halls: [hall('violence')] });
  ok(r.status === 400 && /학번/.test(r.data.error), 'bad sid refused: ' + why);
}
r = await call('POST', '/api/submit', { code: CODE, sid: '32050', name: '김영희', gender: '여', level: 'm', halls: [hall('drug')] });
ok(r.status === 200, 'sid 32050 ok (3학년 20반 50번)');
r = await call('POST', '/api/submit', { code: CODE, sid: '10102', name: '이몽룡', gender: 'x', level: 'm', halls: [hall('violence')] });
ok(r.status === 400 && /성별/.test(r.data.error), 'bad gender refused');
r = await call('POST', '/api/submit', { code: CODE, sid: '10102', name: '', gender: '남', level: 'm', halls: [hall('violence')] });
ok(r.status === 400 && /이름/.test(r.data.error), 'empty name refused');
r = await call('POST', '/api/submit', { code: CODE, sid: '10102', name: '이몽룡', gender: '남', level: 'm', halls: [] });
ok(r.status === 400, 'no halls refused');
r = await call('POST', '/api/submit', { code: CODE, sid: '10102', name: '이몽룡', gender: '남', level: 'm', halls: [hall('violence', { reflect: '가'.repeat(1001) })] });
ok(r.status === 400 && /1000자/.test(r.data.error), 'long reflect refused');
r = await call('POST', '/api/submit', { code: 'ZZZZZZ', sid: '10102', name: '이몽룡', gender: '남', level: 'm', halls: [hall('violence')] });
ok(r.status === 404 && r.data.code === 'no_code', 'unknown code 404');
r = await call('POST', '/api/submit', 'x'.repeat(70000));
ok(r.status === 413, 'big body refused');
r = await call('POST', '/api/submit', '{not json');
ok(r.status === 400, 'bad json refused');
r = await call('POST', '/api/submit', { code: CODE2, sid: '20303', name: '다른학교', gender: '여', level: 'm', halls: [hall('life')] });
ok(r.status === 200, 'submit to second teacher');
const subCols = sqlite.prepare('PRAGMA table_info(submissions)').all().map((c) => c.name);
ok(!subCols.some((c) => /ip|agent/i.test(c)), 'no IP or agent columns');

// --- login ---
r = await call('POST', '/api/teacher/login', { code: CODE, password: 'wrong password' });
ok(r.status === 401 && r.data.code === 'bad_login', 'wrong password 401');
r = await call('POST', '/api/teacher/login', { code: CODE.toLowerCase(), password: 'correct horse 1' });
ok(r.status === 200 && r.data.token && r.data.school === '늘푸른중학교' && r.data.code === CODE, 'login ok');
const TOKEN = r.data.token;
ok(!sqlite.prepare('SELECT token_hash FROM sessions').all().some((s) => s.token_hash === TOKEN), 'token stored only as hash');

// --- rows ---
r = await call('GET', '/api/teacher/rows');
ok(r.status === 401, 'rows without token 401');
r = await call('GET', '/api/teacher/rows', undefined, 'A'.repeat(43));
ok(r.status === 401, 'rows with fake token 401');
r = await call('GET', '/api/teacher/rows', undefined, TOKEN);
ok(r.status === 200 && r.data.rows.length === 2, 'rows: only own 2 rows');
ok(r.data.rows[0].sid === '32050' && r.data.rows[1].halls.length === 2, 'rows newest first with halls');
ok(!r.data.rows.some((x) => x.name === '다른학교'), 'other teacher rows hidden');
{
  const h1 = r.data.rows[1].halls;
  ok(h1[0].fx === 'b2;eA;w=lock.fake', 'fx kept when it matches the pattern');
  ok(h1[1].fx === '', 'fx dropped when it has other characters');
  ok(r.data.rows[0].halls[0].fx === '', 'fx empty when not sent');
}

// --- csv ---
r = await call('GET', '/api/teacher/csv', undefined, TOKEN);
ok(r.status === 200 && r.text.charCodeAt(0) === 0xFEFF, 'csv has BOM');
ok(/text\/csv/.test(r.headers.get('Content-Type')) && /filename\*=UTF-8''/.test(r.headers.get('Content-Disposition')), 'csv headers');
const csvLines = r.text.slice(1).trim().split('\r\n');
ok(csvLines[0] === '학번,이름,성별,학교급,체험관,완료일,점수,만점,별,생각 정리,제출 시각', 'csv header row');
ok(r.text.includes('10101,홍길동,남,중학,학교폭력 예방,2026-12-17,9,10,3,'), 'csv data row');
ok(r.text.includes('"\'=HYPERLINK(""x"") 쉼표, ""따옴표""\n줄바꿈"'), 'csv formula guard and quoting');
ok(csvCell('-1') === "'-1" && csvCell('a,b') === '"a,b"' && csvCell('plain') === 'plain', 'csvCell rules');

// --- delete rows ---
const ids = (await call('GET', '/api/teacher/rows', undefined, TOKEN)).data.rows.map((x) => x.id);
const otherId = sqlite.prepare("SELECT id FROM submissions WHERE name = '다른학교'").get().id;
r = await call('DELETE', '/api/teacher/rows', { ids: [ids[0], otherId] }, TOKEN);
ok(r.status === 200 && r.data.deleted === 1, 'delete one own row, other teacher row untouched');
ok(sqlite.prepare('SELECT COUNT(*) n FROM submissions WHERE id = ?').get(otherId).n === 1, 'other row still there');
r = await call('DELETE', '/api/teacher/rows', { ids: [] }, TOKEN);
ok(r.status === 400, 'delete with no ids refused');
await call('POST', '/api/submit', { code: CODE, sid: '10103', name: '성춘향', gender: '여', level: 'm', halls: [hall('rights')] });
r = await call('DELETE', '/api/teacher/rows', { all: true }, TOKEN);
ok(r.status === 200 && r.data.deleted === 2, 'delete all own rows');

// --- login lockout ---
for (let i = 0; i < 10; i++) await call('POST', '/api/teacher/login', { code: CODE2, password: 'nope nope ' + i });
r = await call('POST', '/api/teacher/login', { code: CODE2, password: 'another pass 2' });
ok(r.status === 429 && r.data.code === 'too_many', 'lockout after 10 failures (even right password)');
sqlite.prepare('UPDATE counters SET until = ? WHERE k = ?').run('2000-01-01T00:00:00.000Z', 'loginfail:' + CODE2);
r = await call('POST', '/api/teacher/login', { code: CODE2, password: 'another pass 2' });
ok(r.status === 200, 'login works after window ends');
const counterKeys = sqlite.prepare('SELECT k FROM counters').all().map((c) => c.k);
ok(counterKeys.every((k) => /^(submit|loginfail|reg):/.test(k)), 'counter keys hold no IP');

// --- submit rate limit ---
env.SUBMITS_PER_HOUR = '3';
const before = sqlite.prepare("SELECT n FROM counters WHERE k = ?").get('submit:' + CODE2)?.n || 0;
let last;
for (let i = before; i < 4; i++) last = await call('POST', '/api/submit', { code: CODE2, sid: '20304', name: '반복', gender: '남', level: 'm', halls: [hall('life')] });
ok(last.status === 429, 'submit limit per code');
delete env.SUBMITS_PER_HOUR;

// --- logout ---
r = await call('POST', '/api/teacher/logout', undefined, TOKEN);
ok(r.status === 200, 'logout');
r = await call('GET', '/api/teacher/rows', undefined, TOKEN);
ok(r.status === 401, 'token dead after logout');

// --- expired session ---
const t2 = (await call('POST', '/api/teacher/login', { code: CODE, password: 'correct horse 1' })).data.token;
sqlite.prepare('UPDATE sessions SET expires_at = ?').run('2000-01-01T00:00:00.000Z');
r = await call('GET', '/api/teacher/rows', undefined, t2);
ok(r.status === 401, 'expired session 401');

// --- delete account ---
const t3 = (await call('POST', '/api/teacher/login', { code: CODE, password: 'correct horse 1' })).data.token;
await call('POST', '/api/submit', { code: CODE, sid: '10104', name: '변학도', gender: '남', level: 'm', halls: [hall('cpr')] });
r = await call('DELETE', '/api/teacher/account', { password: 'wrong' }, t3);
ok(r.status === 403 && /비밀번호가 맞지 않아요/.test(r.data.error), 'account delete wrong password: Korean error');
r = await call('DELETE', '/api/teacher/account', { password: 'correct horse 1' }, t3);
ok(r.status === 200, 'account deleted');
ok(sqlite.prepare('SELECT COUNT(*) n FROM teachers WHERE code = ?').get(CODE).n === 0, 'teacher gone');
ok(sqlite.prepare("SELECT COUNT(*) n FROM submissions WHERE name = '변학도'").get().n === 0, 'their rows gone');
r = await call('POST', '/api/submit', { code: CODE, sid: '10105', name: '방자', gender: '남', level: 'm', halls: [hall('cpr')] });
ok(r.status === 404, 'deleted code stops working');
r = await call('POST', '/api/teacher/login', { code: CODE, password: 'correct horse 1' });
ok(r.status === 401, 'deleted account cannot log in');
ok(sqlite.prepare("SELECT COUNT(*) n FROM submissions WHERE name = '다른학교'").get().n === 1, 'other teacher data untouched');

// --- scheduled cleanup ---
sqlite.prepare("UPDATE submissions SET created_at = '2020-01-01T00:00:00.000Z' WHERE name = '다른학교'").run();
await worker.scheduled({}, env);
ok(sqlite.prepare("SELECT COUNT(*) n FROM submissions WHERE name = '다른학교'").get().n === 1, 'retention 0 keeps rows');
env.RETENTION_DAYS = '365';
await worker.scheduled({}, env);
ok(sqlite.prepare("SELECT COUNT(*) n FROM submissions WHERE name = '다른학교'").get().n === 0, 'retention 365 removes old rows');

r = await call('GET', '/api/nothing');
ok(r.status === 404, 'unknown path 404');

console.log(fails ? `SERVER: ${fails} FAILED, ${passes} passed` : `SERVER ALL PASS (${passes})`);
process.exit(fails ? 1 : 0);
