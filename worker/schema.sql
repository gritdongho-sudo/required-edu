-- 필수교육 체험관 서버 데이터베이스 (Cloudflare D1)
CREATE TABLE IF NOT EXISTS teachers (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT NOT NULL UNIQUE,
  school TEXT NOT NULL,
  teacher TEXT NOT NULL,
  pw_salt TEXT NOT NULL,
  pw_hash TEXT NOT NULL,
  pw_iter INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS submissions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  sid TEXT NOT NULL,
  name TEXT NOT NULL,
  gender TEXT NOT NULL,
  level TEXT NOT NULL,
  halls TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sub_teacher ON submissions(teacher_id, created_at);
-- 시도 횟수 세기: 키는 선생님 코드(로그인 실패)나 코드별 제출 수예요. IP는 저장하지 않아요.
CREATE TABLE IF NOT EXISTS counters (
  k TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  until TEXT NOT NULL
);
