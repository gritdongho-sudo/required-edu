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
  // 이수증 제목
  CERT_TITLE: '학교 필수교육 체험 이수증',
};
