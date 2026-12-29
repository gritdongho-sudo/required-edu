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
  created_at TEXT NOT NULL,
  -- 이 시각이 지나면 지워요(학년도 끝 = 3월 1일 0시, 한국 시각). 비어 있으면 예전 기록이라 RETENTION_DAYS 를 따라요.
  until TEXT
);
CREATE INDEX IF NOT EXISTS sub_teacher ON submissions(teacher_id, created_at);
-- 시도 횟수 세기: 키는 선생님 코드(로그인 실패)나 코드별 제출 수예요. IP는 저장하지 않아요.
CREATE TABLE IF NOT EXISTS counters (
  k TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  until TEXT NOT NULL
);
-- 학생 계정과 이어하기 기록. 이미 만든 데이터베이스에는 서버(src/index.js 의 migrate)가 저절로 만들어요.
-- state: 마친 관, 스테이지 진행, 생각 정리 등(JSON). rev: 저장할 때마다 1씩 늘어서 두 기기가 서로 덮어쓰지 않게 해요.
CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  teacher_id INTEGER NOT NULL REFERENCES teachers(id) ON DELETE CASCADE,
  sid TEXT NOT NULL,
  name TEXT NOT NULL,
  pw_salt TEXT NOT NULL,
  pw_hash TEXT NOT NULL,
  pw_iter INTEGER NOT NULL,
  must_change INTEGER NOT NULL DEFAULT 0,
  state TEXT NOT NULL,
  rev INTEGER NOT NULL DEFAULT 0,
  done_n INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  until TEXT NOT NULL,
  UNIQUE (teacher_id, sid)
);
CREATE TABLE IF NOT EXISTS student_sessions (
  token_hash TEXT PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ss_student ON student_sessions(student_id);
