// 학교에서 배포 후 이 파일만 고치면 됩니다.
const CONFIG = {
  // 이수증과 체험 속 학교 이름 (체험 사례는 가상 학교로 표시돼요)
  SCHOOL_NAME: '',
  // 기본 학교급: 'e' 초등, 'm' 중등, 'h' 고등
  DEFAULT_LEVEL: 'm',
  // 켜고 끌 체험관 (false 로 바꾸면 학생 화면에서 사라져요)
  HALLS: {
    violence: true,   // 학교폭력 예방
    rights: true,     // 학생인권 (근로권 포함)
    disability: true, // 장애인식개선
    election: true,   // 선거·민주시민
    family: true,     // 가정폭력·아동학대 예방
    life: true,       // 생명존중(자살예방)
    safety: true,     // 안전교육·재난 대피(화재·지진)
    cpr: true,        // 심폐소생술·응급처치
    gamble: true,     // 도박 예방
    cyber: true,      // 정보통신윤리·사이버 중독 예방
    drug: true,       // 약물 오남용·마약류, 흡연·음주 예방
  },
  // 영상 시청관 관리자 비밀번호의 해시 (비밀번호 자체는 여기 적지 않아요).
  // 바꾸는 법: 영상 시청관 > 관리자 > '비밀번호 바꾸기'에서 새 비밀번호를 넣고, 나온 줄로 아래 줄을 바꿔요.
  ADMIN_HASH: '33a28f3d065b919199c88eff611701d4b42d85ed761c5be75585d163ec28f2a7',
  // 학생 기록을 받을 서버 주소 (끝에 / 없이). 예: 'https://required-edu-api.example.workers.dev'
  // 주소를 넣으면 학생은 배지·이수증 화면에서 선생님 코드로 기록을 바로 보내고, 선생님은 교사 대시보드에서 로그인해 받아요.
  // 비워 두면('') 서버 기능은 화면에 나오지 않고, 지금처럼 이수 코드와 파일로만 기록을 내요.
  API_BASE: 'https://required-edu-api.gritdongho.workers.dev',
  // 학생 기록은 학년이 끝나는 2월 말까지 서버에 있어요(worker/src/index.js 의 yearEnd). 아래 숫자는 예전 서버와 예전 기록에만 써요.
  // 예전 기록 보관 기간(일). 서버 worker/wrangler.toml 의 RETENTION_DAYS 와 같은 숫자로 맞춰요.
  RETENTION_DAYS: 30,
  // 이수증 제목
  CERT_TITLE: '학교 필수교육 체험 이수증',
};
