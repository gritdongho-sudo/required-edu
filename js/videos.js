// 교사용 영상 시청관: 체험관마다 수업 시작에 틀 영상.
// ok: true 는 길이와 제공기관을 공개 자료실에서 확인한 영상, false 는 확인하지 못한 후보예요.
// 선생님이 화면에서 다른 영상 주소를 넣으면 이 기기에만 저장돼요.
const VIDEOS = {
  violence: [
    { id: '37Zvs2qgEZs', title: '그날, 아무도 없었다 (2025 학교폭력 예방 현장활용 애니메이션, 중등)', by: '푸른나무재단 위헬프', len: '14분 30초', year: '2025', ok: true, src: '전북교육청 늘품우리 동영상 자료실' },
    { id: 'Qib4SgTcbbc', title: '2025 학교폭력 예방 교육영상: 거울의 방 (중등편)', by: '제주특별자치도교육청', len: '13분 10초', year: '2025', ok: true, src: '전북교육청 늘품우리 동영상 자료실' },
  ],
  rights: [
    { id: 'wRLdTswIeEc', title: '(학생인권 이러닝) 중등 1. 학생인권의 기본 개념과 사례', ok: false },
  ],
  disability: [
    { id: '04RtBf-qhW0', title: '[장애인식개선교육] 장애에 대해 잘 아는 우리 본영상 (배리어프리)', ok: false },
  ],
  election: [
    { id: 'tj9Dc9Vkxuo', title: '새내기유권자 선거교육 영상: 대한민국 유권자가 다 (2025 상시용)', ok: false },
  ],
  family: [
    { id: 'RkPBEodLxck', title: '[창체] 아동학대 예방 교육 (학생용)', ok: false },
  ],
  life: [
    { id: 'e_XMM98oV80', title: '학생자살예방 교육자료 동영상 (중학생)', by: '학생정신건강지원센터', len: '13분 45초', year: '2018', ok: true, src: '학생마음건강중앙지원단 자료실', preview: true,
      note: '위험 신호를 알아차리고 돕는 방법을 다루는 영상이에요. 2018년 영상이고, 수업 전에 선생님이 먼저 끝까지 보세요.' },
  ],
  safety: [
    { id: 'UNg2QyQ7fTY', title: '실제로 불이 나면 어떻게 해야 할까? 온라인 소방안전교육 1편 (화재편)', ok: false },
    { id: '8RYp8i2T_S4', title: '미리미리 알아두는 지진대피 방법', ok: false },
  ],
  cpr: [
    { id: '5DWyihalLMM', title: '일반인 심폐소생술 표준 교육 프로그램 (기초과정)', ok: false },
  ],
  gamble: [
    { id: 'XDLVH52EW98', title: '이길 수 없는 게임! 사이버도박 중독 폐해 예방 (행정안전부)', ok: false },
  ],
  cyber: [
    { id: 'AVFX2gX92Kg', title: '디지털 시민교육 (학생용)', ok: false },
  ],
  drug: [
    { id: 'b_beuhuuoBI', title: '[생애주기별 안전교육] 약물 오남용과 마약의 위험성', ok: false },
  ],
};
