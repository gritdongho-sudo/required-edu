# 필수교육 체험관 서버 (Cloudflare Worker + D1)

학생이 체험관을 마치고 **선생님 코드 + 학번·이름·성별**을 넣으면, 그 코드를 만든 선생님만 비밀번호로 기록을 보고 CSV로 내려받을 수 있게 하는 서버예요.

## 저장하는 것과 저장하지 않는 것

- 저장: 선생님 코드, 학교·선생님 이름, 비밀번호 **해시**(PBKDF2, 원문 없음), 학생이 보낸 학번·이름·성별·학교급·체험관별 완료일·점수·별·생각 정리, 보낸 시각
- 가입한 학생: 학번·이름, 비밀번호 **해시**, 진행 기록(마친 관, 스테이지 결과, 점수, 생각 정리와 쓰던 글, 성별), 가입한 때와 마지막 저장
- 저장 안 함: IP 주소, 브라우저 정보, 비밀번호 원문
- 로그인 토큰도 해시로만 저장하고 12시간 뒤 끝나요.
- 선생님은 학생 기록 하나, 전체 기록, 계정 전체를 지울 수 있어요. 계정을 지우면 코드도 더 이상 쓸 수 없어요.
- 보관 기간: 학생 계정과 기록은 그 학년도가 끝나는 2월 말일까지 두고, 3월 1일 새벽 3시(한국 시각)에 지워요(`src/index.js`의 `yearEnd`). 2026년 12월에 가입하면 2027년 2월 28일까지, 2027년 3월에 가입하면 2028년 2월 29일까지예요.
- 30일 보관이라고 안내했던 예전 화면에서 온 기록은 `RETENTION_DAYS` = 30 그대로, 보낸 지 30일이 지나면 지워요.

## 이미 올린 서버를 새 코드로 바꾸기 (Cloudflare 화면에서)

1. Cloudflare에 로그인해 `Workers & Pages`에서 `required-edu-api`를 열어요.
2. `Edit code`를 눌러요.
3. 왼쪽 코드를 모두 지우고 `src/index.js` 내용을 붙여 넣은 뒤 `Deploy`를 눌러요.
4. 서버 주소 뒤에 `/api`를 붙여 열었을 때 `"student":true`가 보이면 끝이에요.

새 표(`students`, `student_sessions`)와 새 칸(`submissions.until`)은 서버가 처음 필요할 때 저절로 만들어요. SQL을 따로 넣지 않아도 되고, 있던 선생님 계정과 기록은 그대로 남아요. 터미널을 쓰면 `worker` 폴더에서 `npx wrangler deploy` 한 줄이에요.

## 올리는 방법 (컴퓨터에서 한 번)

Node.js가 있는 컴퓨터의 터미널에서, 이 저장소의 `worker` 폴더로 가서:

```bash
npx wrangler login
npx wrangler d1 create required-edu
```

두 번째 명령이 보여 주는 `database_id`를 `wrangler.toml`의 `REPLACE_WITH_DATABASE_ID` 자리에 붙여 넣어요. 그다음:

```bash
npx wrangler d1 execute required-edu --remote --file=schema.sql
npx wrangler deploy
```

마지막 명령이 `https://required-edu-api.<계정이름>.workers.dev` 같은 주소를 보여 줘요.

## 사이트에 연결하기

`js/config.js`의 `API_BASE: ''`에 위 주소를 넣어요. 예:

```js
API_BASE: 'https://required-edu-api.<계정이름>.workers.dev',
```

비워 두면 서버 화면은 숨고, 예전처럼 기기 안 이수 코드만 써요.

## 시험

```bash
node worker/test/test.mjs
node worker/test/student.mjs
```

Cloudflare 없이 Node의 `node:sqlite`로 데이터베이스를 흉내 내서 등록, 로그인, 제출, CSV, 삭제, 횟수 제한, 다른 사이트 차단을 검사해요. (Node 22 이상)

## 막아 둔 것

- 다른 사이트에서 온 요청: `ALLOWED_ORIGINS`(기본 `https://gritdongho-sudo.github.io`)만 받아요.
- 로그인 실패: 코드 하나에 15분 동안 10번 틀리면 15분 막혀요.
- 학생 로그인 실패: 학번 하나에 15분 동안 10번, 코드 하나에 200번 틀리면 15분 막혀요. 가입: 코드 하나에 1시간 400번까지.
- 제출: 코드 하나에 1시간 600번까지. 새 등록: 전체 1시간 30번까지.
- (선택) IP 기준 제한은 `wrangler.toml` 아래 `ratelimits` 주석을 풀면 켜져요. IP는 세기만 하고 저장하지 않아요.
