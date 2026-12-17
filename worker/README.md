# 필수교육 체험관 서버 (Cloudflare Worker + D1)

학생이 체험관을 마치고 **선생님 코드 + 학번·이름·성별**을 넣으면, 그 코드를 만든 선생님만 비밀번호로 기록을 보고 CSV로 내려받을 수 있게 하는 서버예요.

## 저장하는 것과 저장하지 않는 것

- 저장: 선생님 코드, 학교·선생님 이름, 비밀번호 **해시**(PBKDF2, 원문 없음), 학생이 보낸 학번·이름·성별·학교급·체험관별 완료일·점수·별·생각 정리, 보낸 시각
- 저장 안 함: IP 주소, 브라우저 정보, 비밀번호 원문
- 로그인 토큰도 해시로만 저장하고 12시간 뒤 끝나요.
- 선생님은 학생 기록 하나, 전체 기록, 계정 전체를 지울 수 있어요. 계정을 지우면 코드도 더 이상 쓸 수 없어요.
- 보관 기간: `wrangler.toml`의 `RETENTION_DAYS`(기본 0 = 자동 삭제 안 함). 예: 365로 바꾸면 1년 지난 기록을 매일 새벽에 지워요.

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
```

Cloudflare 없이 Node의 `node:sqlite`로 데이터베이스를 흉내 내서 등록, 로그인, 제출, CSV, 삭제, 횟수 제한, 다른 사이트 차단을 검사해요. (Node 22 이상)

## 막아 둔 것

- 다른 사이트에서 온 요청: `ALLOWED_ORIGINS`(기본 `https://gritdongho-sudo.github.io`)만 받아요.
- 로그인 실패: 코드 하나에 15분 동안 10번 틀리면 15분 막혀요.
- 제출: 코드 하나에 1시간 600번까지. 새 등록: 전체 1시간 30번까지.
- (선택) IP 기준 제한은 `wrangler.toml` 아래 `ratelimits` 주석을 풀면 켜져요. IP는 세기만 하고 저장하지 않아요.
