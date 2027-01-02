// 가정폭력·아동학대 예방관: 마음 우체국. 나는 상담실 「마음 우체국」의 견습 도우미예요.
// 상담 선생님이 만든 연습 편지로 봄, 여름, 가을, 겨울 네 스테이지(알아채기·마음·도움·곁에서)를 지나요. 넷을 다 통과해야 배지예요.
// 이 주제를 실제로 겪는 학생이 있을 수 있어요. 말투는 차분하게, 아이 탓을 하지 않고, 폭력 장면이나 학대 내용을 자세히 그리지 않아요.
// 학대한 어른에게 직접 맞서라고 하지 않고, 믿을 어른에게 알리거나 도움을 청하는 것이 언제나 정답이에요.
// 근거: 아동복지법 제3조(아동학대 정의, 18세 미만 아동), 제17조 제5호(가정폭력에 아동을 노출시키는 행위도 정서적 학대, 2022.6 시행),
// 민법 제915조 징계권 삭제(2021.1 국회 통과), 아동학대처벌법 제10조(교직원 신고의무). 도움 번호는 js/help.js 의 확인된 번호만 써요.
// 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'family', title: '안전한 집 신호', topic: '가정폭력·아동학대 예방', color: '#ec4899', cs: '#be185d', mark: '집',
  genre: '마음 우체국: 4스테이지 9라운드 (알아채기, 마음, 도움, 곁에서)',
  summary: '마음 우체국 도우미가 되어 봄, 여름, 가을, 겨울 편지를 열어요. 암호 편지, 마음 이름표, 안전 동그라미, 도움 우체통, 답장 봉투까지.',
  concept: { e: '나는 상담실 「마음 우체국」의 꼬마 도우미예요', m: '나는 상담실 「마음 우체국」의 견습 도우미예요' },
  story: {
    e: '상담 선생님이 연습 편지 꾸러미를 계절마다 하나씩 주셨어요. 봄에는 걱정 신호를 알아채고, 여름에는 내 마음을 지키고, 가을에는 도움을 잇고, 겨울에는 친구 곁에 있어요. 우표 네 장을 모으면 배지를 받아요.',
    m: '상담 선생님이 실제 이야기를 바탕으로 만든 연습 편지 꾸러미를 계절마다 하나씩 주셨어요. 진짜 고민 편지는 상담 선생님만 열어요. 봄 알아채기, 여름 마음 지키기, 가을 도움 잇기, 겨울 친구 곁에서. 우표 네 장을 모으면 배지를 받아요.',
    h: '상담 선생님이 실제 이야기를 바탕으로 만든 연습 편지 꾸러미를 계절마다 하나씩 주셨어요. 진짜 고민 편지는 상담 선생님만 열어요. 봄 알아채기, 여름 마음 지키기, 가을 도움 잇기, 겨울 친구 곁에서. 아동학대와 가정폭력을 다루는 법 이야기도 조금 나와요.',
  },
  go: '봄 편지 열기',
  questPass: 0.6,
  // 스테이지 장면 그림. 그림 파일을 쓰려면 quest 항목에 img: 'img/family/q1.jpg' 처럼 넣어요 (없으면 아래 SVG).
  questArt: id => fqArt(id),
  quest: [
    { id: 'q1', tag: '알아채기', day: '봄', art: 'q1', title: '봄 편지: 걱정 신호', what: '암호 편지를 풀고, 친구 자리에서 신호를 찾고, 비밀을 가려요',
      story: { e: '첫 꾸러미에는 암호 편지와 "하린이가 요즘 걱정돼요"라는 쪽지가 들어 있어요. 어떤 일이 아이를 다치게 하는지부터 알아봐요.', m: '첫 꾸러미에는 암호 편지와 "하린이가 요즘 걱정돼요"라는 연습 쪽지가 들어 있어요. 어떤 일이 아동학대와 가정폭력인지부터 알아채요.' },
      clear: '봄 우표를 받았어요! 때리는 것만 학대가 아니라는 것, 알려야 할 비밀이 있다는 것을 알았어요.',
      cards: [
        { t: '아이를 다치게 하는 네 가지', b: { e: '몸을 때리는 것, 겁주고 무시하는 말, 밥과 돌봄을 주지 않는 것, 내 몸의 경계를 넘는 것. 모두 아이를 다치게 해요.', m: '신체학대(때리거나 다치게 하기), 정서학대(겁주고 무시하는 말), 방임(밥, 옷, 병원, 돌봄을 주지 않기), 성학대(몸의 경계를 넘는 접촉이나 요구). 모두 아동학대예요.', h: '아동복지법은 어른이 18세 미만 아동에게 신체적, 정신적, 성적 폭력이나 가혹행위를 하거나, 보호자가 유기·방임하는 것을 아동학대로 정해요.' } },
        { t: { e: '보고 듣는 것도 상처', m: '보고 듣는 것도 상처', h: '집안 폭력 노출과 체벌' }, b: { e: '집에서 어른끼리 때리고 싸우는 모습을 계속 보고 듣는 것도 아이 마음을 다치게 해요.', m: '집에서 어른끼리 폭력을 쓰는 모습을 보고 듣게 하는 것도 아이 마음을 다치게 해요. 이것도 학대로 봐요.', h: '가정폭력에 아동을 노출시키는 것도 정서적 학대에 들어가요(아동복지법 제17조). 2021년 민법에서 부모의 "징계권" 조항이 삭제되어, 훈육이라는 이유의 체벌도 허용되지 않아요.' } },
      ], rounds: ['code', 'hunt', 'sort'] },
    { id: 'q2', tag: '마음', day: '여름', art: 'q2', title: '여름 소포: 내 마음 지키기', what: '편지 속 마음에 이름을 붙이고, 나의 안전 동그라미를 만들어요',
      story: { e: '여름 소포에는 여러 친구의 마음이 담긴 편지가 들어 있어요. 마음에 이름을 붙이고, 힘들 때 말할 수 있는 어른을 동그라미에 모아요.', m: '여름 소포에는 여러 친구의 마음이 담긴 연습 편지가 들어 있어요. 마음에 이름을 붙이고, 힘들 때 말할 수 있는 믿을 어른과 창구로 나만의 안전 동그라미를 만들어요.' },
      clear: '여름 우표를 받았어요! 어떤 마음이든 괜찮고, 네 잘못이 아니라는 것, 말할 어른이 여러 명 있다는 것을 알았어요.',
      cards: [
        { t: '네 잘못이 아니에요', b: { e: '맞을 만한 잘못은 없어요. 어른이 아이를 다치게 하는 것은 어른의 잘못이에요.', m: '어떤 이유로도 맞을 만한 잘못은 없어요. 어른이 아이를 해치는 것은 그 어른의 책임이에요. 무섭고, 화나고, 내 탓 같은 마음이 드는 것도 자연스러워요.' } },
        { t: '믿을 수 있는 어른', b: { e: '내 말을 끝까지 들어 주고, 나를 지켜 주는 어른이에요. 다치는 비밀을 지키라고 하지 않아요. 한 사람이 못 도와주면 다른 어른에게 또 말해요.', m: '끝까지 들어 주고, 나를 안전하게 지키려고 하고, 다치는 비밀을 지키라고 하지 않는 어른이에요. 한 사람이 도와주지 않으면 다른 어른에게 또 말해요.' } },
      ], rounds: ['feel', 'circle'] },
    { id: 'q3', tag: '도움', day: '가을', art: 'q3', title: '가을 빠른우편: 도움 잇기', what: '시계를 보고 열린 도움 우체통에 편지를 넣고, 도움을 청하는 때를 지켜요',
      story: { e: '가을에는 빠른우편이 와요. 학교에 있을 때, 밤에, 주말에 누구에게 도움을 청할지 우체통을 골라요.', m: '가을에는 빠른우편이 와요. 시계를 보고 지금 열려 있는 도움 우체통을 골라요. 학교가 문을 닫은 밤과 주말에도 24시간 열려 있는 곳이 있어요.' },
      clear: '가을 우표를 받았어요! 지금 위험하면 112, 이야기할 곳은 1388, 학교에서는 선생님. 도움으로 가는 길을 알았어요.',
      cards: [
        { t: '도움 창구', b: { e: '지금 위험하면 112. 마음이 힘들면 1388(24시간 전화·문자). 학교에서는 담임·상담 선생님.', m: '지금 위험하거나 아동학대가 걱정되면 112. 이야기할 곳은 1388(24시간 전화·문자). 가족 안의 폭력 상담은 1366(365일 24시간). 학교에서는 담임·상담 선생님.' } },
        { t: '확신이 없어도 괜찮아요', b: { e: '정말 학대인지 몰라도 걱정되면 어른에게 말해요. 확인은 어른들이 해요.', m: '학대인지 확실하지 않아도 걱정되면 알려요. 확인하고 돕는 일은 어른과 기관이 해요. 선생님은 아동학대가 의심되면 신고해야 하는 어른이에요.' } },
      ], rounds: ['mail', 'time'] },
    { id: 'q4', tag: '곁에서', day: '겨울', art: 'q4', title: '겨울 답장: 친구 곁에서', what: '털어놓은 친구에게 답장 봉투를 꾸리고, 일주일 동안의 결정을 해요',
      story: { e: '겨울, 하린이가 "아무한테도 말하지 마"라고 쓴 쪽지를 건넸어요. 들어 주고, 함께 알리고, 퍼뜨리지 않는 답장을 보내요.', m: '겨울, 하린이가 "아무한테도 말하지 마"라고 쓴 쪽지를 건넸어요. 끝까지 들어 주고, 비밀 약속 대신 함께 알리고, 퍼뜨리지 않는 답장을 꾸려요.' },
      clear: '겨울 우표까지 모았어요! 친구의 이야기를 들어 주고, 함께 믿을 어른에게 가고, 곁에 있는 법을 알았어요.',
      cards: [
        { t: '비밀 약속 대신 함께 알리기', b: '"나만 알고 있을게"보다 "너를 지키고 싶어. 선생님께 같이 가자"가 친구를 지켜요. 내가 직접 친구 부모님께 따지지 않아요.' },
        { t: '퍼뜨리지 않기', b: '친구의 이야기와 사진은 단톡방이나 SNS에 올리지 않아요. 알릴 사람은 도와줄 수 있는 어른뿐이에요.' },
      ], rounds: ['envelope', 'decide'] },
  ],
  badge: '안전 신호 지킴이',
  help: ['112', '1388', '1366', 'wee'],
  cards: [
    { t: '아동학대란', b: { e: '때리는 것만 학대가 아니에요. 겁주거나 무시하는 말도 아이를 해쳐요. 밥과 보살핌을 주지 않는 것도 학대예요. 집에서 어른끼리 때리는 모습을 보게 하는 것도 그래요.', m: '때리는 것만이 아니에요. 겁주고 무시하는 말, 밥과 보살핌을 주지 않는 것, 집안 폭력을 보게 하는 것도 아이를 해치는 일이에요.' } },
    { t: '내 탓이 아니에요', b: '맞을 만한 잘못은 없어요. 어른이 아이를 해치는 것은 어른의 잘못이에요.' },
    { t: '지킬 비밀, 알릴 비밀', b: '기쁜 비밀은 지켜 줘요. 누군가 다치거나 위험한 비밀은 "비밀로 해 줘"라고 해도 믿을 어른에게 알려요.' },
    { t: '도움 창구', b: { e: '지금 위험하면 112, 마음이 힘들면 1388, 학교에서는 담임·상담 선생님이 도와줘요.', m: '지금 위험하면 112, 이야기할 곳은 1388, 가족 안의 폭력 상담은 1366(24시간). 학교에서는 담임·상담 선생님이 도와줘요.' } },
  ],
  stages: [
    { id: 'code', label: '암호 편지', title: '암호 편지 풀기', what: '단서를 읽고 글자판에서 낱말을 순서대로 눌러 암호를 풀어요.',
      run(el, done, ctx) { fqCode(el, done, ctx); } },
    { id: 'hunt', label: '교실 돋보기', title: '하린이 자리 돋보기', what: '하린이 자리에서 걱정 신호를 시간 안에 찾아 눌러요. 엉뚱한 곳은 기회가 줄어요.',
      run(el, done, ctx) { familyHunt(el, done, ctx); } },
    { id: 'sort', label: '비밀 가르기', title: '비밀 가르기 게임', what: '친구의 비밀이 한 장씩 와요. 시간 안에 알릴 비밀은 왼쪽, 지켜도 되는 비밀은 오른쪽으로 보내요.',
      run(el, done, ctx) { familySort(el, done, ctx); } },
    { id: 'feel', label: '마음 이름표', title: '마음 이름표 잇기', what: '편지 한 통과 마음 이름표 하나를 차례로 눌러 줄로 이어요.',
      run(el, done, ctx) { fqFeel(el, done, ctx); } },
    { id: 'circle', label: '안전 동그라미', title: '나의 안전 동그라미', what: '사람 카드를 동그라미의 알맞은 칸(학교, 가족·동네, 전화·문자)이나 바깥 "조심 상자"에 놓아요.',
      run(el, done, ctx) { fqCircle(el, done, ctx); } },
    { id: 'mail', label: '도움 우체통', title: '도움 우체통', what: '편지의 시각을 보고, 지금 열려 있는 알맞은 우체통에 넣어요.',
      run(el, done, ctx) { fqMail(el, done, ctx); } },
    { id: 'time', label: '도움 청할 때', title: '도움을 청하는 때', what: '하린이와 보내는 며칠이 흘러가요. 알맞은 때에 알맞은 행동을 눌러 하린이를 도움으로 이어요.',
      run(el, done, ctx) { fmTime(el, done, ctx); } },
    { id: 'envelope', label: '답장 봉투', title: '하린이에게 답장 봉투 꾸리기', what: '편지지 세 줄을 고르고, 접고, 함께 넣을 것과 받는 사람을 정해 우체통에 넣어요.',
      run(el, done, ctx) { fqEnvelope(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 하린이와 일주일', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, Object.assign({}, FAMILY_DC, { scene: () => (typeof fmOn === 'function' && fmOn() && typeof fmDcScene === 'function') ? fmDcScene() : null })); } },
  ],
  reflect: {
    e: '네 계절 편지 가운데 하나를 골라요. 친구가 "비밀이야" 하며 힘든 일을 말하면 나는 어떻게 할지 한 가지와 그 까닭을 써 보세요.',
    m: '네 계절 편지 가운데 가장 기억에 남는 장면을 골라요. 친구가 비밀로 해 달라고 해도 믿을 어른에게 함께 알려야 하는 까닭과, 그때 내가 건넬 말을 써 보세요.',
    h: '네 계절 장면 가운데 하나를 근거로, 가정 안의 폭력이 "남의 집 일"이 아닌 까닭과 주변 사람으로서 내가 할 수 있는 일을 써 보세요.',
  },
});

// ---- 라운드를 늘린 부분: 교실 돋보기, 비밀 가르기, 결정의 순간 ----
function familyHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#fdf2f8"/><rect y="0" width="400" height="150" fill="#fef3c7"/><rect x="250" y="18" width="120" height="76" rx="4" fill="#bae6fd" stroke="${K}" stroke-width="3"/><path d="M310 18v76M250 56h120" stroke="${K}" stroke-width="2.5"/>
    <g fill="#e0f2fe" stroke="${K}" stroke-width="1.5"><path d="M262 34l6 8M276 30l5 9M330 32l6 8"/></g><text x="310" y="110" text-anchor="middle" font-family="Jua" font-size="9" fill="#64748b">꽃샘추위에 눈이 날려요</text>
    <rect y="150" width="400" height="100" fill="#d6b48a"/><path d="M0 150h400" stroke="#92400e" stroke-width="3"/>
    <rect x="18" y="20" width="96" height="60" rx="4" fill="#166534" stroke="${K}" stroke-width="3"/><text x="66" y="44" text-anchor="middle" font-family="Jua" font-size="10" fill="#fff">오늘 날씨</text><text x="66" y="62" text-anchor="middle" font-family="Jua" font-size="10" fill="#fff">꽃샘추위 영하 2도</text>`;
  const O = [
    { x: 120, y: 120, w: 160, h: 60, art: `<rect x="120" y="140" width="160" height="16" rx="3" fill="#a16207" stroke="${K}" stroke-width="3"/><path d="M134 156v40M266 156v40" stroke="${K}" stroke-width="5"/>` },
    { id: 'coat', x: 150, y: 54, w: 90, h: 96, label: '하린이 옷차림', art: `<g>${huFig('#ec4899', 'sad', 160, 54, 1.4)}<text x="214" y="70" font-family="Jua" font-size="8" fill="${K}">반팔 차림</text></g>` },
    { id: 'bruise', x: 220, y: 88, w: 46, h: 44, label: '팔에 가린 자국', art: `<g><path d="M214 104l-6 6" stroke="${K}" stroke-width="1.5"/><ellipse cx="236" cy="104" rx="10" ry="7" fill="#7c3aed" opacity=".55" stroke="${K}" stroke-width="1.5"/><text x="242" y="124" text-anchor="middle" font-family="Jua" font-size="7" fill="${K}">소매로 가림</text></g>` },
    { id: 'hungry', x: 124, y: 112, w: 40, h: 30, label: '가방 속 급식 빵', art: `<g><rect x="128" y="118" width="30" height="20" rx="4" fill="#fbbf24" stroke="${K}" stroke-width="2"/><text x="143" y="114" text-anchor="middle" font-family="Jua" font-size="7" fill="${K}">남은 빵 챙김</text></g>` },
    { id: 'late', x: 18, y: 92, w: 100, h: 54, label: '출석부', art: huSign(20, 94, 96, 50, '#fff', [['출석부', 8], ['하린: 지각 지각 결석', 6.5, '#dc2626'], ['지각 지각', 6.5, '#dc2626']], { pin: '#64748b' }) },
    { id: 'scared', x: 290, y: 160, w: 92, h: 70, label: '책상 위 쪽지', art: huSign(292, 162, 88, 66, '#fef9c3', [['집에 가기 싫다', 8.5], ['오늘도 무서워', 8.5], ['…', 8]], { rot: 4 }) },
    { id: 'pencil', x: 30, y: 168, w: 70, h: 52, label: '필통', art: `<rect x="34" y="186" width="62" height="20" rx="8" fill="#a5b4fc" stroke="${K}" stroke-width="2.5"/>` },
    { id: 'book', x: 150, y: 196, w: 90, h: 46, label: '교과서', art: huSign(152, 198, 86, 40, '#bbf7d0', [['국어 교과서', 8]], { center: true }) },
    { id: 'clock', x: 340, y: 100, w: 46, h: 46, label: '시계', art: `<g><circle cx="362" cy="122" r="18" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M362 110v12l8 6" stroke="${K}" stroke-width="2.5" fill="none"/></g>` },
  ];
  const A = (typeof fmOn === 'function' && fmOn()) ? Object.assign({ cls: 'vp-hu', popNote: true }, fmHuntRound()) : huArt('하린이 자리 그림', bg, O);
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, cls: A.cls, popNote: A.popNote, noteTitle: '걱정 신호 노트',
    targets: {
      coat: { n: '날씨에 맞지 않는 옷', t: { e: '추운 날에도 반팔만 입는 일이 계속되나요? 집에서 돌봄을 못 받는다는 신호일 수 있어요.', m: '추운 날 반팔처럼 계절에 맞지 않는 옷이 계속되면 돌봄을 못 받는 신호일 수 있어요.' } },
      bruise: { n: '가린 멍', t: '설명하기 어려운 멍을 자꾸 가리면 걱정 신호예요. 혼자 캐묻지 말고 어른에게 알려요.' },
      hungry: { n: '늘 배고픔', t: '급식을 몰래 챙기거나 늘 배고파하면 집에서 밥을 못 먹을 수 있어요.' },
      late: { n: '잦은 지각과 결석', t: '이유 없이 자주 빠지면 집에 어려운 일이 있을 수 있어요.' },
      scared: { n: '집이 무섭다는 말', t: '"집에 가기 무서워"는 꼭 어른에게 전해야 할 신호예요.' },
    },
    decoys: { pencil: '필통은 걱정 신호가 아니에요.', book: '교과서는 걱정 신호가 아니에요.', clock: '시계는 걱정 신호가 아니에요.' },
    title: '교실 돋보기: 하린이의 걱정 신호',
    intro: '하린이 자리에 걱정 신호 5가지가 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요. 신호는 혼자 판단하지 말고 어른에게 이어 주는 거예요.',
    say: '걱정 신호를 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '비밀 가르기로',
  });
}

function familySort(el, done, ctx) {
  (typeof fmOn === 'function' && fmOn() ? fmSortRound : sortRush)(el, done, ctx, {
    cls: 'sr-family', bins: ['어른에게 알려요', '지켜도 돼요'], btns: ['알려요', '지켜요'],
    head: '친구가 "비밀이야" 하고 말한 것',
    items: [
      { from: '하린', t: '집에서 맞아서 생긴 멍이야. 아무한테도 말하지 마', left: true, tag: 'hurt', why: '몸을 다치게 하는 일은 꼭 어른에게 알려야 하는 비밀이에요' },
      { from: '친구', t: '엄마 생일에 깜짝 파티 준비하고 있어', left: false, why: '모두를 기쁘게 하는 비밀은 지켜도 돼요' },
      { from: '친구', t: '며칠째 집에 어른이 없고 밥을 못 먹었어', left: true, tag: 'neglect', why: '돌봄을 받지 못하는 것도 학대예요. 어른에게 알려요' },
      { from: '친구', t: '나 사실 아이돌 ○○ 좋아해', left: false, why: '좋아하는 것은 지켜 줘도 되는 비밀이에요' },
      { from: '친구', t: '집에서 "너는 태어나지 말았어야 해"라는 말을 매일 들어', left: true, tag: 'word', why: '마음을 다치게 하는 말을 계속 듣는 것도 학대예요' },
      { from: '친구', t: '시험 끝나면 머리 염색해 볼까 해', left: false, why: '나쁜 일이 아닌 비밀은 지켜 줘도 돼요' },
      { from: '친구', t: '밤마다 부모님이 싸우며 물건을 던져서 무서워', left: true, tag: 'witness', why: '가정폭력을 보는 것도 아이에게 큰 상처예요. 어른에게 알려요' },
      { from: '친구', t: '선물 사려고 용돈 모으는 중이야', left: false, why: '지켜 줘도 되는 비밀이에요' },
      { from: '친구', t: '말 안 들으면 밖에서 밤새 벌서야 해', left: true, tag: 'hurt', why: '아이를 위험하게 내모는 벌은 학대예요', lv: 'mh' },
      { from: '친구', t: '내가 맞는 건 내가 잘못해서야. 그러니까 비밀로 해 줘', left: true, tag: 'blame', why: '맞을 만한 잘못은 없어요. 아이 탓이 아니에요', lv: 'mh' },
      { from: '친구', t: '엄마가 아빠한테 맞는 걸 봤어. 엄마가 말하지 말래', left: true, tag: 'witness', why: '가족이 다치는 일도 알려야 해요. 1366, 112가 도와줘요', lv: 'mh' },
    ],
    sec: { e: 8, m: 6.5, h: 5.5 },
    title: '비밀 가르기',
    intro: { e: '친구가 "비밀이야" 하며 한 말이 한 장씩 와요. 누가 다치거나 위험한 비밀은 왼쪽 "어른에게 알려요"로 보내요. 지켜도 되는 비밀은 오른쪽으로 보내요.', m: '친구가 비밀이라며 한 말이 한 장씩 와요. 누군가 다치거나 위험한 비밀은 왼쪽 "어른에게 알려요", 지켜도 되는 비밀은 오른쪽으로 보내요.' },
    say: '시간 안에 왼쪽이나 오른쪽으로 보내요',
    key: {
      title: '지킬 비밀과 알릴 비밀',
      points: [
        { i: '몸의 상처', t: '때리거나 위험하게 벌주는 일은 알려야 해요', miss: 'hurt' },
        { i: '돌봄 없음', t: '밥, 옷, 보살핌을 못 받는 것도 학대예요', miss: 'neglect' },
        { i: '마음의 상처', t: '계속 무시하고 겁주는 말도 학대예요', miss: 'word' },
        { i: '내 탓 아님', t: '맞을 만한 잘못은 없어요', miss: 'blame', lv: 'mh' },
        { i: '보는 것도 상처', t: '집안 폭력을 보는 것도 알려야 해요', miss: 'witness' },
      ],
    },
    next: '스테이지 결과 보기',
  });
}

const FAMILY_DC = {
  bg: '#fdf2f8', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
  meters: [{ id: 'safe', label: '안전', color: '#ec4899' }, { id: 'trust', label: '믿음', color: '#8b5cf6' }, { id: 'link', label: '도움 연결', color: '#0ea5e9' }],
  nodes: {
    n1: { who: '하린', c: '#ec4899', item: 'sad', next: 'n2', text: '하린이가 "아빠가 화나면 때려. 근데 아무한테도 말하지 마"라고 해요.',
      choices: [
        { t: '"말해 줘서 고마워. 네 잘못 아니야. 혼자 두지 않을게"라고 말하고, 믿을 어른에게 알리자고 한다', tag: 'good', fx: { trust: 15, safe: 10 }, res: '하린이가 고개를 끄덕였어요.', why: '먼저 들어 주고, 위험한 비밀은 어른에게 이어 줘요.' },
        { t: '"알았어, 비밀 지킬게"라고 약속한다', tag: 'mid', fx: { safe: -10 }, res: '하린이는 계속 혼자 버텼어요.', why: '다치는 일은 지켜서는 안 되는 비밀이에요.' },
        { t: '"진짜? 왜 맞았는데?"라고 캐묻는다', tag: 'bad', fx: { trust: -15 }, res: '하린이가 입을 닫았어요.', why: '이유를 캐물으면 아이 탓처럼 들려요.' },
      ] },
    n2: { who: '담임 선생님', c: '#f59e0b', next: 'n3', text: '쉬는 시간, 담임 선생님이 교무실에 혼자 계세요.',
      choices: [
        { t: '하린이와 함께 가거나, 들은 그대로 선생님께 전한다', tag: 'good', fx: { link: 15, safe: 10 }, res: '선생님이 하린이를 지킬 방법을 찾기 시작했어요.', why: '선생님은 아동학대를 알게 되면 신고하고 아이를 지키는 어른이에요.' },
        { t: '하린이 부모님께 직접 따지러 간다', tag: 'mid', fx: { safe: -10 }, res: '하린이가 집에서 더 곤란해졌어요.', why: '혼자 해결하려 하면 위험해질 수 있어요. 어른에게 맡겨요.' },
        { t: '좀 더 지켜보기로 하고 아무에게도 말하지 않는다', tag: 'bad', fx: { link: -15, safe: -10 }, res: '하린이의 멍이 또 생겼어요.', why: '기다리는 동안 친구가 더 다칠 수 있어요.' },
      ] },
    n3: { who: '하린', c: '#ec4899', item: 'phone', next: 'n4', text: { e: '밤에 하린이에게 문자가 와요. "지금 집에서 소리 지르고 물건이 깨져. 무서워"', m: '밤에 하린이에게 문자가 와요. "지금 집에서 소리 지르고 물건이 깨져. 무서워"' },
      choices: [
        { t: '"지금 위험하면 112에 전화해. 나도 우리 부모님께 바로 알릴게"라고 답한다', tag: 'good', fx: { safe: 15, link: 10 }, res: '경찰이 출동해 하린이가 안전해졌어요.', why: '지금 위험하면 바로 112에 전화해요.' },
        { t: '"내일 학교에서 얘기하자"라고 답한다', tag: 'mid', fx: { safe: -10 }, res: '하린이는 밤새 무서웠어요.', why: '지금 위험한 일은 내일로 미루지 않아요.' },
        { t: '답장 없이 잠든다', tag: 'bad', fx: { safe: -15, trust: -10 }, res: '하린이가 더 혼자라고 느꼈어요.', why: '짧은 답과 112 안내가 큰 힘이 돼요.' },
      ] },
    n4: { who: '반 친구', c: '#0ea5e9', item: 'phone', next: 'n5', text: '반 친구가 "하린이네 집에 경찰 왔대. 뭔 일이야?" 하고 단톡방에 물어요.',
      choices: [
        { t: '"하린이 일은 하린이 거야. 묻지 말자"라고 막는다', tag: 'good', fx: { trust: 15 }, res: '소문이 멈췄어요.', why: '친구의 아픈 일은 퍼뜨리지 않고 지켜 줘요.' },
        { t: '모른 척 넘어간다', tag: 'mid', fx: { trust: -5 }, res: '추측하는 말이 계속 올라왔어요.', why: '한마디가 친구를 지킬 수 있어요.' },
        { t: '아는 것을 단톡방에 다 말한다', tag: 'bad', fx: { trust: -15, safe: -5 }, res: '하린이가 학교에 오기 싫어졌어요.', why: '친구의 일을 퍼뜨리면 두 번 상처 줘요.' },
      ] },
    n5: { who: '하린', c: '#ec4899', next: null, text: '며칠 뒤 하린이가 "내가 말해서 집이 시끄러워졌어. 다 내 탓이야"라고 해요.',
      choices: [
        { t: '"네 탓 아니야. 말한 건 용기 있는 일이야. 상담 선생님도 함께 만나 보자"라고 말한다', tag: 'good', fx: { trust: 15, link: 10 }, res: '하린이가 상담실에 다니기 시작했어요.', why: '아이 탓이 아니라는 말과 꾸준한 도움이 필요해요.' },
        { t: '"그러게, 말하지 말걸 그랬나" 하고 맞장구친다', tag: 'bad', fx: { trust: -15 }, res: '하린이가 다시는 말하지 않겠다고 했어요.', why: '알린 것은 잘한 일이에요. 후회하게 만들지 않아요.' },
        { t: '"힘내" 한마디만 하고 지나간다', tag: 'mid', fx: { trust: -5 }, res: '하린이는 여전히 자기 탓이라고 생각했어요.', why: '"네 탓 아니야"를 분명히 말해 줘요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '안전 신호 지킴이', text: '들어 주고, 알리고, 끝까지 곁에 있었어요.' },
    { min: 58, grade: 'A', title: '믿음직한 친구', text: '대부분 잘 이어 줬어요. 망설인 장면을 다시 봐요.' },
    { min: 40, grade: 'B', title: '마음만 앞선 친구', text: '알려야 할 때를 놓쳤어요.' },
    { min: 0, grade: 'C', title: '다시 듣기', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '내 탓 아님', t: '맞을 만한 잘못은 없어요' },
    { i: '어른에게', t: '위험한 비밀은 선생님께, 지금 위험하면 112' },
    { i: '퍼뜨리지 않기', t: '친구의 일은 지켜 줘요' },
  ],
};

// ---- 쪽지 답장 뒤에 덧붙인 상황 카드 ----
// 근거: 아동학대범죄의 처벌 등에 관한 특례법 제10조(교직원 등 신고의무자), 아동학대 신고 112(보건복지부·경찰청 안내).
const FAMILY_NOTE_CASES = [
  { id: 'n1', tag: '쉬는 시간', who: '하린', q: '"선생님한테 말하면 너랑 절교야."', opts: [
    { t: '"너를 지키고 싶어서 그래. 같이 가자, 옆에 있을게"', ok: true, why: '화를 낼 수 있어요. 그래도 위험한 비밀은 어른과 나눠야 해요. 지키고 싶은 마음을 말하고 곁에 있어요.' },
    { t: '"알았어, 말 안 할게"', why: '혼자 알고 있으면 아무도 하린이를 지켜 줄 수 없어요.' },
    { t: '"그럼 네가 알아서 해"', why: '하린이를 혼자 두면 안 돼요.' },
  ] },
  { id: 'n2', tag: '단톡방', who: '반 친구', q: '"하린이 팔 멍 사진 찍어서 단톡방에 올리자. 다들 알아야지."', opts: [
    { t: '"올리지 말자. 선생님께만 알리자"', ok: true, why: '사진과 이야기가 퍼지면 하린이가 또 상처받아요. 도와줄 어른에게만 알려요.' },
    { t: '사진을 찍어 올려요', why: '친구의 아픔이 구경거리가 돼요. 동의 없이 사진을 퍼뜨리는 것도 폭력이에요.' },
    { t: '하린이 몰래 다른 반에도 말해요', why: '소문은 하린이를 더 외롭게 해요.' },
  ] },
  { id: 'n3', tag: '상담실', who: '담임 선생님', q: '"말해 줘서 고마워. 이제 선생님이 도울게. 다른 친구들에게는 말하지 말아 줄래?"', opts: [
    { t: '다른 친구들에게 퍼뜨리지 않고, 평소처럼 하린이와 지내요', ok: true, why: '선생님은 아동학대를 알게 되면 신고해야 하는 어른이에요. 나는 소문내지 않고 좋은 친구로 곁에 있으면 돼요.' },
    { t: '어떻게 됐는지 매일 하린이에게 캐물어요', why: '자꾸 물으면 하린이가 부담스러워요. 하린이가 말하고 싶을 때 들어 줘요.' },
    { t: '선생님이 늦을까 봐 하린이 부모님께 직접 전화해요', why: '직접 나서면 하린이가 더 위험해질 수 있어요.' },
  ] },
  { id: 'n4', tag: '하굣길', who: '하린', q: '"나 때문에 우리 가족이 망가지면 어떡해?"', opts: [
    { t: '"도움을 부탁한 건 잘못이 아니야. 어른들이 너를 지킬 방법을 찾을 거야"', ok: true, why: '폭력은 하린이 탓이 아니고, 도움을 청한 것도 잘못이 아니에요.' },
    { t: '"그러니까 처음부터 참았으면 좋았잖아"', why: '참으라는 말은 하린이를 다시 혼자 두는 말이에요.' },
    { t: '"걱정 마, 다 괜찮아질 거라고 내가 약속할게"', why: '내가 지킬 수 없는 약속보다, 어른들이 함께 돕는다는 사실을 알려 줘요.' },
  ] },
  { id: 'n5', tag: '일주일 뒤', q: '하린이가 사흘째 학교에 나오지 않고 연락도 안 돼요.', lv: 'e', opts: [
    { t: '담임 선생님께 바로 알려요', ok: true, why: '걱정되는 결석은 선생님이 확인할 수 있어요.' },
    { t: '혼자 하린이 집에 찾아가요', why: '어린이 혼자 가면 위험할 수 있어요. 어른에게 맡겨요.' },
    { t: '아플 거라고 생각하고 기다려요', why: '걱정 신호가 있던 친구라면 미루지 말고 알려요.' },
  ] },
  { id: 'n5m', tag: '일주일 뒤', q: '하린이가 사흘째 학교에 나오지 않고, 메시지도 읽지 않아요.', lv: 'mh', opts: [
    { t: '담임 선생님께 바로 알리고, 위험해 보이면 112에 신고해요', ok: true, why: '걱정되는 결석은 선생님이 확인해요. 위험이 느껴지면 112에 신고해요.' },
    { t: '친구들과 하린이 집 앞에서 기다려 봐요', why: '직접 찾아가면 하린이와 나 모두 위험할 수 있어요.' },
    { t: 'SNS에 "하린이 본 사람?" 하고 올려요', why: '하린이의 사정이 퍼질 수 있어요. 어른에게 알려요.' },
  ] },
];

// 도움을 청하는 때(타이밍). 인물과 학교는 모두 가상이고, 폭력 장면은 그리지 않아요.
function fmTime(el, done, ctx) {
  const SNS = { id: 'sns', t: '반 단톡방에 알리기', why: '퍼뜨리면 하린이가 더 상처받아요. 도와줄 수 있는 어른에게만 알려요' };
  const GO = { id: 'go', t: '직접 하린이 집에 찾아가기', why: '직접 찾아가면 하린이와 내가 더 위험해질 수 있어요. 어른에게 맡겨요' };
  timeRush(el, done, ctx, {
    cls: 'tm-family', pop: '고마워!', scene: (typeof fmOn === 'function' && fmOn()) ? fmTimeScene : null,
    rounds: [
      { tag: 'listen', who: '쉬는 시간, 하린이', q: '하린이가 작은 목소리로 "요즘 집에 가기 싫어…"라고 해요. 쉬는 시간이 곧 끝나요.',
        sec: { e: 13.5, m: 11, h: 10 },
        segs: [{ id: 'talk', a: 0, b: .65, t: '이야기 중', tone: 'go' }, { id: 'bell', a: .65, b: 1, t: '수업 종', tone: 'calm' }],
        acts: [
          { id: 'listen', t: '끝까지 들어 주기', why: '먼저 하린이 말을 끝까지 들어 줘요' },
          { id: 'thank', t: '"말해 줘서 고마워. 네 잘못 아니야"', why: '먼저 끝까지 들어 준 다음 이렇게 말해 줘요' },
          { id: 'why', t: '"너희 집 왜 그래?" 캐묻기', why: '캐물으면 하린이가 입을 닫을 수 있어요. 들어 주는 것이 먼저예요' },
          { id: 'promise', t: '"아무한테도 말 안 할게" 약속하기', why: '다치는 일은 지킬 비밀이 아니에요. "도와줄 어른께 같이 가자"고 해요' },
        ],
        steps: [
          { act: 'listen', seg: ['talk'], ok: '하린이가 조금 더 이야기했어요', when: '이야기할 때 바로 들어 줘요' },
          { act: 'thank', seg: ['talk'], ok: '하린이 얼굴이 조금 편해졌어요', when: '이야기가 끝나기 전에 마음을 전해요' },
        ],
        late: '쉬는 시간이 끝났어요. 친구가 털어놓으면 하던 일을 멈추고 들어 줘요' },
      { tag: 'adult', who: '점심시간', q: { e: '하린이 팔에 또 멍이 보여요. 하린이는 "넘어졌어"라고만 해요. 오늘 믿을 수 있는 어른께 알려요.', m: '하린이 팔에 또 멍이 보여요. 물어보면 "넘어졌어"라고만 해요. 확신은 없지만 걱정돼요. 학교에 있을 때 알릴 수 있어요.' },
        sec: { e: 13.5, m: 11, h: 10 },
        segs: [{ id: 'lunch', a: 0, b: .68, t: '점심시간', tone: 'go' }, { id: 'home', a: .68, b: 1, t: '하교 뒤', tone: 'calm' }],
        acts: [
          { id: 'ask', t: '"선생님께 같이 가자" 말하기', why: '먼저 하린이에게 함께 가자고 말해요' },
          { id: 'teacher', t: '담임·상담 선생님께 함께 가기', why: '먼저 하린이에게 같이 가자고 말한 다음 선생님을 찾아가요' },
          GO, SNS,
          { id: 'wait', t: '확실해질 때까지 미루기', why: '확신이 없어도 괜찮아요. 걱정되면 오늘 선생님께 알려요' },
        ],
        steps: [
          { act: 'ask', seg: ['lunch'], ok: '하린이가 고개를 끄덕였어요', when: '학교에 있을 때 미루지 말고 말해요' },
          { act: 'teacher', seg: ['lunch'], ok: '선생님이 "말해 줘서 고마워. 이제 선생님이 도울게"라고 했어요', when: '학교에 있을 때 선생님께 알려요' },
        ],
        late: '하교 시간이 됐어요. 걱정되는 일은 그날 학교에 있을 때 선생님께 알려요' },
      { tag: 'danger', who: '밤 9시, 하린이 문자', q: '"지금 집에서 소리 지르고 물건이 깨져. 무서워"라는 문자가 왔어요.',
        sec: { e: 11.5, m: 9.5, h: 8.5 },
        segs: [{ id: 'now', a: 0, b: .7, t: '지금 위험', tone: 'go' }, { id: 'next', a: .7, b: 1, t: '다음 날', tone: 'calm' }],
        acts: [
          { id: 'call', t: { e: '112에 전화하기', m: '112에 신고하기' }, why: '지금 위험할 때는 먼저 112에 전화해요' },
          { id: 'home', t: '우리 집 어른께도 알리기', why: '어른께 알리는 것도 꼭 해요. 하지만 지금 위험할 때는 112가 먼저예요' },
          GO,
          { id: 'tmrw', t: '내일 학교에서 말하기로 미루기', why: '지금 위험할 때는 기다리지 않아요. 바로 112에 전화해요' },
        ],
        steps: [
          { act: 'call', seg: ['now'], ok: '경찰이 하린이네로 출동했어요', when: '지금 위험할 때 바로 112에 전화해요' },
          { act: 'home', seg: ['now'], ok: '우리 부모님도 함께 도와주셨어요', when: '그날 밤 바로 알려요' },
        ],
        late: '밤이 지났어요. 지금 위험하다는 연락을 받으면 바로 112에 전화해요' },
      { tag: 'notfault', who: '며칠 뒤, 하린이', q: '하린이가 "내가 말해서 집이 시끄러워졌어. 다 내 탓이야"라고 해요.',
        sec: { e: 12, m: 10, h: 9 },
        segs: [{ id: 'with', a: 0, b: .68, t: '하린이 곁', tone: 'go' }, { id: 'gone', a: .68, b: 1, t: '하교 뒤', tone: 'calm' }],
        acts: [
          { id: 'notfault', t: '"네 탓이 아니야" 말해 주기', why: '먼저 하린이 잘못이 아니라고 말해 줘요' },
          { id: 'more', t: '"힘들 땐 상담 선생님, 1388도 있어"', why: '먼저 "네 탓이 아니야"라고 말해 준 다음 알려 줘요' },
          { id: 'regret', t: '"그러게, 말하지 말 걸" 하기', why: '말한 것은 용기 있는 일이에요. 하린이 탓이 아니에요' },
          { id: 'away', t: '어색해서 자리 피하기', why: '곁에 있어 주는 것만으로도 힘이 돼요' },
        ],
        steps: [
          { act: 'notfault', seg: ['with'], ok: '하린이가 "정말?" 하고 조금 웃었어요', when: '하린이가 곁에 있을 때 말해 줘요' },
          { act: 'more', seg: ['with'], ok: '하린이가 상담 선생님을 계속 만나기로 했어요', when: '하린이가 곁에 있을 때 알려 줘요' },
        ],
        late: '하린이가 집에 갔어요. 내일 꼭 "네 탓이 아니야"라고 말해 줘요' },
    ],
    title: '도움을 청하는 때',
    intro: { e: '하린이와 보내는 며칠이 흘러가요. 표시가 초록 칸에 있을 때 알맞은 행동을 차례대로 눌러요. 틀리면 기회가 줄어요.', m: '시간 막대 위 표시가 하린이와 보내는 며칠을 따라 움직여요. 알맞은 때에 알맞은 행동을 차례대로 눌러요(숫자 키도 돼요). 틀리거나 때를 놓치면 기회가 줄어요.' },
    say: '들어 주고, 믿을 어른에게 이어 줘요',
    key: {
      title: '도움을 청하는 때',
      points: [
        { i: '들어 주기', t: '끝까지 들어 주고 "말해 줘서 고마워"라고 해요', miss: 'listen' },
        { i: '그날 알리기', t: '확신이 없어도 걱정되면 그날 담임·상담 선생님께 같이 가요', miss: 'adult' },
        { i: '지금 위험', t: '지금 위험하다는 연락을 받으면 바로 112에 전화해요', miss: 'danger' },
        { i: '네 탓 아니야', t: '어른이 아이를 해치는 것은 어른의 잘못이에요. 말한 아이 탓이 아니에요', miss: 'notfault' },
      ],
    },
    next: '스테이지 결과 보기',
  });
}

// ===================== 마음 우체국 (4스테이지) 새 라운드. CSS 접두사 fq- (css/family-quest.css) =====================

// 스테이지 장면 그림 넷: 봄 우체국 창구, 여름 소포, 가을 우체통 줄, 겨울 답장 책상
function fqArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${inner}</svg>`;
  const floor = c => `<rect y="138" width="320" height="42" fill="${c}"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>`;
  const env = (x, y, w, c, r = 0) => `<g transform="rotate(${r} ${x + w / 2} ${y + w * .33})"><rect x="${x}" y="${y}" width="${w}" height="${w * .66}" rx="3" fill="${c}" stroke="${K}" stroke-width="2.5"/><path d="M${x} ${y}l${w / 2} ${w * .38} ${w / 2}-${w * .38}" fill="none" stroke="${K}" stroke-width="2.2"/></g>`;
  const heart = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 4C0-1 7-2 8 3C9-2 16-1 16 4C16 9 8 14 8 14S0 9 0 4z" fill="${c}" stroke="${K}" stroke-width="2"/>`;
  const box = (x, lab, c, shut) => `<g><rect x="${x}" y="70" width="46" height="68" rx="6" fill="${c}" stroke="${K}" stroke-width="3"/><path d="M${x} 82q23-18 46 0" fill="${c}" stroke="${K}" stroke-width="3"/><rect x="${x + 9}" y="90" width="28" height="6" rx="3" fill="${shut ? '#94a3b8' : K}"/><text x="${x + 23}" y="118" text-anchor="middle" font-family="Jua" font-size="${lab.length > 3 ? 11 : 13}" fill="#fff">${lab}</text></g>`;
  if (id === 'q1') return wrap('#fdf2f8', `${floor('#fbcfe8')}
    ${[[30, 26], [70, 14], [252, 20], [290, 34], [200, 10]].map(([x, y]) => `<g>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="${x}" cy="${y - 5}" rx="3.4" ry="5" fill="#fbcfe8" stroke="${K}" stroke-width="1.2" transform="rotate(${a} ${x} ${y})"/>`).join('')}<circle cx="${x}" cy="${y}" r="2" fill="#f59e0b"/></g>`).join('')}
    <rect x="96" y="40" width="128" height="22" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><text x="160" y="56" text-anchor="middle" font-family="Jua" font-size="13" fill="${K}">마음 우체국</text>
    <rect x="60" y="100" width="200" height="38" rx="5" fill="#f9a8d4" stroke="${K}" stroke-width="3"/><path d="M60 112h200" stroke="${K}" stroke-width="2"/>
    ${env(86, 84, 30, '#fff', -8)}${env(122, 82, 30, '#fef3c7', 5)}<rect x="160" y="74" width="34" height="26" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/>${[0, 1, 2].map(k => `<rect x="${164 + k * 10}" y="${78 + (k % 2) * 8}" width="7" height="12" rx="1" fill="#${['f472b6', 'a78bfa', '60a5fa'][k]}" stroke="${K}" stroke-width="1.2"/>`).join('')}
    ${box(268, '우체통', '#e11d48')}
    ${P('#ec4899', 'paper', 24, 60, .78)}${P('#22c55e', '', 200, 58, .62)}`, '봄, 마음 우체국 창구에 편지가 쌓인 장면');
  if (id === 'q2') return wrap('#fef9c3', `${floor('#fde68a')}
    <circle cx="282" cy="30" r="16" fill="#fde047" stroke="${K}" stroke-width="3"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M282 6v-6" stroke="${K}" stroke-width="2.5" transform="rotate(${a} 282 30)"/>`).join('')}
    <rect x="110" y="84" width="100" height="54" rx="4" fill="#d6a46b" stroke="${K}" stroke-width="3"/><path d="M110 98h100M160 84v54" stroke="${K}" stroke-width="2.5"/>${heart(152, 104, 1, '#f472b6')}
    <g>${[['무서워', '#a78bfa', 34, 30], ['외로워', '#60a5fa', 110, 22], ['걱정돼', '#34d399', 186, 32]].map(([t, c, x, y]) => `<rect x="${x}" y="${y}" width="62" height="24" rx="12" fill="${c}" stroke="${K}" stroke-width="2.5"/><text x="${x + 31}" y="${y + 17}" text-anchor="middle" font-family="Jua" font-size="12" fill="${K}">${t}</text>`).join('')}</g>
    <circle cx="160" cy="62" r="0"/>${P('#ec4899', '', 40, 62, .76)}${P('#0ea5e9', '', 232, 62, .76)}`, '여름, 마음이 담긴 소포를 여는 장면');
  if (id === 'q3') return wrap('#ffedd5', `${floor('#fed7aa')}
    ${[[30, 20, '#f97316'], [74, 36, '#dc2626'], [256, 18, '#ea580c'], [292, 44, '#b45309']].map(([x, y, c]) => `<path transform="translate(${x} ${y}) rotate(20)" d="M0-10l3 6 6-2-2 6 5 3-6 2 1 6-7-4-7 4 1-6-6-2 5-3-2-6 6 2z" fill="${c}" stroke="${K}" stroke-width="1.5"/>`).join('')}
    <circle cx="160" cy="36" r="22" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M160 22v14l10 6" stroke="${K}" stroke-width="3" stroke-linecap="round" fill="none"/>
    ${box(40, '학교', '#f59e0b', true)}${box(104, '1388', '#16a34a')}${box(168, '1366', '#db2777')}${box(232, '112', '#2563eb')}
    ${P('#ec4899', 'paper', 282, 74, .6)}`, '가을, 도움 우체통이 줄지어 선 장면');
  return wrap('#e0f2fe', `${floor('#f1f5f9')}
    ${[[20, 20], [60, 50], [110, 14], [200, 30], [250, 12], [300, 48], [150, 60], [280, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke="#94a3b8" stroke-width="1"/>`).join('')}
    <rect x="80" y="104" width="160" height="16" rx="5" fill="#c08457" stroke="${K}" stroke-width="3"/><rect x="94" y="120" width="8" height="18" fill="${K}"/><rect x="218" y="120" width="8" height="18" fill="${K}"/>
    ${env(120, 70, 50, '#fff', -4)}${heart(138, 76, .9, '#f472b6')}<rect x="182" y="78" width="22" height="26" rx="2" fill="#fde68a" stroke="${K}" stroke-width="2.5" stroke-dasharray="3 2"/>${heart(186, 84, .8, '#ef4444')}
    ${P('#ec4899', 'sad', 30, 60, .78)}${P('#8b5cf6', 'paper', 244, 60, .78)}`, '겨울, 친구에게 답장 봉투를 꾸리는 책상');
}

// 스테이지 1. 암호 편지: 단서를 읽고 글자판에서 낱말을 순서대로 눌러요. 가로(왼쪽에서 오른쪽) 또는 세로(위에서 아래)로만 이어져요.
function fqCode(el, done, ctx) {
  const L = lv();
  const W = {
    body: { w: '신체학대', clue: { e: '때리거나 꼬집는 것처럼 몸을 다치게 하는 것', m: '때리거나 꼬집는 것처럼 몸을 다치게 하는 것. 훈육이라고 해도 안 돼요' }, why: '몸을 다치게 하는 것은 어떤 이유로도 훈육이 아니에요' },
    mind: { w: '정서학대', clue: '"넌 필요 없어"처럼 겁주고 무시하는 말로 마음을 계속 다치게 하는 것', why: '보이지 않아도 마음의 상처는 오래가요' },
    care: { w: '방임', clue: '밥, 옷, 씻기, 병원, 보살핌을 주지 않고 내버려 두는 것', why: '돌봄을 받는 것은 아이의 권리예요' },
    bound: { w: '경계', clue: '내 몸은 나의 것! 다른 사람이 내 몸을 함부로 만지거나 보여 달라고 하면 안 되는 선을 "몸의 ○○"라고 해요', why: '싫다고 말하고, 믿을 어른에게 알려요' },
    sex: { w: '성학대', clue: '어른이나 다른 사람이 아이의 몸을 함부로 만지거나, 몸 사진을 보내 달라고 하는 것. 몸의 경계를 넘는 일이에요', why: '"비밀로 하자"고 해도 믿을 어른에게 알려요' },
    seen: { w: '목격', clue: '집에서 어른끼리 폭력을 쓰는 것을 아이가 보고 듣는 것도 상처예요. 가정폭력 ○○', why: '집안 폭력을 보고 듣게 하는 것도 정서학대로 봐요' },
    report: { w: '신고', clue: '아동학대가 의심되면 확신이 없어도 112에 ○○해요', why: '확인은 경찰과 아동보호 기관이 해요' },
  };
  // [낱말, 행, 열, 방향] 손으로 놓은 판. 겹치는 칸이 없어요.
  const plan = L === 'e' ? { n: 5, put: [['body', 0, 0, 'h'], ['care', 0, 4, 'v'], ['mind', 2, 0, 'h'], ['bound', 3, 1, 'v']] }
    : { n: 6, put: [['body', 0, 0, 'h'], ['care', 0, 5, 'v'], ['mind', 2, 2, 'h'], ['seen', 3, 4, 'v'], ['sex', 4, 0, 'h'], ...(L === 'h' ? [['report', 4, 5, 'v']] : [])] };
  const N = plan.n, grid = Array(N * N).fill('');
  plan.put.forEach(([k, r, c, d]) => [...W[k].w].forEach((ch, i) => { grid[(r + (d === 'v' ? i : 0)) * N + c + (d === 'h' ? i : 0)] = ch; }));
  const fill = shuffle(['봄', '꽃', '별', '달', '솔', '구', '름', '새', '빛', '숲', '물', '바', '나', '무', '우', '편', '봉', '투', '하', '늘', '눈', '비', '산', '들']);
  let fi = 0; for (let i = 0; i < grid.length; i++) if (!grid[i]) grid[i] = fill[fi++ % fill.length];
  const order = shuffle(plan.put.map(p => p[0]));
  let qi = 0, sel = [], tries = 0, score = 0, busy = false; const wrong = [], got = [];
  const FH = `<div class="el-fit fq-code">
      <div class="fq-clue"><p class="fq-cno" id="cno"></p><p class="fq-ct" id="ct"></p><div class="fq-slots" id="sl"></div></div>
      <div class="fq-grid" style="--n:${N}">${grid.map((ch, i) => `<button class="fq-cell" data-i="${i}" aria-label="${esc(ch)}, ${Math.floor(i / N) + 1}행 ${i % N + 1}열">${esc(ch)}</button>`).join('')}</div>
      <ol class="fq-got" id="got" aria-label="푼 암호"></ol>
    </div>`, FL = elDots(order.length);
  const F = (typeof fmOn === 'function' && fmOn()) ? fmCodeFrame(el, FH, FL) : elFrame(el, FH, FL);
  const cells = [...el.querySelectorAll('.fq-cell')];
  const slots = () => { const w = W[order[qi]].w; el.querySelector('#sl').innerHTML = [...w].map((_, k) => `<i>${sel[k] !== undefined ? esc(grid[sel[k]]) : ''}</i>`).join(''); };
  const show = () => {
    busy = false; sel = []; tries = 0;
    const k = order[qi];
    el.querySelector('#cno').textContent = `암호 ${qi + 1} / ${order.length} · ${W[k].w.length}글자`;
    el.querySelector('#ct').textContent = byLv(W[k].clue);
    cells.forEach(c => c.classList.remove('on', 'hint', 'bad'));
    slots();
    F.say('단서에 맞는 낱말을 글자판에서 순서대로 눌러요. 가로나 세로로 이어져 있어요');
  };
  const inLine = a => {
    if (a.length < 2) return true;
    const p = i => [Math.floor(i / N), i % N], [r0, c0] = p(a[0]), [r1, c1] = p(a[1]), dr = r1 - r0, dc = c1 - c0;
    if (!((dr === 0 && dc === 1) || (dr === 1 && dc === 0))) return false;
    return a.every((x, k) => { const [r, c] = p(x); return r === r0 + dr * k && c === c0 + dc * k; });
  };
  const check = () => {
    const k = order[qi], word = W[k].w, ok = sel.map(i => grid[i]).join('') === word && inLine(sel);
    busy = true;
    if (ok) {
      if (tries === 0) score++; else wrong.push(k);
      sel.forEach(i => { cells[i].classList.remove('on'); cells[i].classList.add('found', 'w' + (qi % 6)); cells[i].disabled = true; });
      got.push(k); buzz(true); elFill(F, got.length);
      el.querySelector('#got').insertAdjacentHTML('beforeend', `<li class="w${qi % 6}"><b>${esc(word)}</b></li>`);
      F.say(`${word}! ${W[k].why}`, true);
      later(el, 1500, () => { qi++; qi < order.length ? show() : end(); });
      return;
    }
    tries++; buzz(false);
    sel.forEach(i => { cells[i].classList.remove('on'); cells[i].classList.add('bad'); });
    later(el, 500, () => cells.forEach(c => c.classList.remove('bad')));
    if (tries < 2) { F.say('아직 아니에요. 단서를 다시 읽고, 가로나 세로로 이어진 글자를 찾아요', false); sel = []; slots(); busy = false; return; }
    // 두 번 틀리면 답 칸을 알려 주고 넘어가요
    const at = plan.put.find(p => p[0] === k);
    const ids = [...word].map((_, i) => (at[1] + (at[3] === 'v' ? i : 0)) * N + at[2] + (at[3] === 'h' ? i : 0));
    sel = ids; tries = 2; slots();
    ids.forEach(i => cells[i].classList.add('hint'));
    F.say(`정답은 "${word}"예요. 반짝이는 칸을 봐요. ${W[k].why}`, false);
    later(el, 1900, () => { ids.forEach(i => { cells[i].classList.remove('hint'); cells[i].classList.add('found', 'shown'); cells[i].disabled = true; }); wrong.push(k); got.push(k); elFill(F, got.length); el.querySelector('#got').insertAdjacentHTML('beforeend', `<li class="shown"><b>${esc(word)}</b></li>`); qi++; qi < order.length ? show() : end(); });
  };
  cells.forEach(c => c.onclick = () => {
    if (busy || qi >= order.length || c.disabled) return;
    const i = +c.dataset.i, at = sel.indexOf(i);
    if (at >= 0) { if (at === sel.length - 1) { sel.pop(); c.classList.remove('on'); slots(); } return; }
    sel.push(i); c.classList.add('on'); SFX.card && SFX.card(); slots();
    if (sel.length === W[order[qi]].w.length) check();
  });
  F.button('지우기', () => { if (busy) return; sel.forEach(i => cells[i].classList.remove('on')); sel = []; slots(); });
  const end = () => {
    F.act.innerHTML = ''; F.say('');
    const m = k => wrong.includes(k);
    keyCard(F, {
      title: '아이를 다치게 하는 일',
      points: pickLv([
        { i: '몸', t: '때리고 다치게 하는 것(신체학대). 훈육이라는 이유도 안 돼요', miss: m('body') },
        { i: '마음', t: '겁주고 무시하는 말을 계속하는 것(정서학대)', miss: m('mind') },
        { i: '돌봄', t: '밥, 옷, 병원, 보살핌을 주지 않는 것(방임)', miss: m('care') },
        { i: '몸의 경계', t: '내 몸은 나의 것. 함부로 만지거나 보여 달라고 하면 싫다고 하고 알려요', miss: m('bound'), lv: 'e' },
        { i: '몸의 경계', t: '함부로 몸을 만지거나 몸 사진을 요구하는 것(성학대). 비밀로 하자고 해도 알려요', miss: m('sex'), lv: 'mh' },
        { i: '보고 듣기', t: '집안 폭력을 보고 듣게 하는 것도 아이 마음을 다치게 해요', miss: m('seen'), lv: 'mh' },
      ]),
      note: `처음에 푼 암호 ${score} / ${order.length}`, next: '하린이 자리 살피기',
    }, () => done({ score, max: order.length, wrong, skipEnd: true }));
  };
  show();
}

// 스테이지 2. 마음 이름표 잇기: 편지 한 통과 마음 이름표 하나를 차례로 눌러 줄로 이어요(이름표를 먼저 눌러도 돼요).
function fqFeel(el, done, ctx) {
  const FEEL = pickLv([
    { id: 'fear', tag: '무서워요', c: '#c4b5fd', t: '밤에 큰 소리가 나면 가슴이 쿵쾅거리고 이불 속에 숨고 싶어.', why: '무서운 마음은 "위험해"라는 신호예요. 믿을 어른에게 말해요' },
    { id: 'blame', tag: '내 탓 같아요', c: '#fecaca', t: '내가 말을 잘 들었으면 이런 일은 없었을 거야.', why: '그런 마음이 들 수 있어요. 하지만 네 잘못이 아니에요. 아이를 다치게 한 것은 어른의 책임이에요' },
    { id: 'lonely', tag: '외로워요', c: '#bfdbfe', t: '집에 와도 내 이야기를 들어 줄 사람이 아무도 없어.', why: '혼자가 아니에요. 선생님과 1388처럼 들어 줄 곳이 있어요' },
    { id: 'worry', tag: '걱정돼요', c: '#bbf7d0', t: '말하면 우리 가족이 어떻게 될지 몰라서 조마조마해.', why: '알리는 것은 가족을 망가뜨리는 일이 아니라, 나를 지킬 도움을 부르는 일이에요' },
    { id: 'shame', tag: '부끄러워요', c: '#fde68a', t: '친구들이 우리 집 일을 알면 나를 이상하게 볼까 봐 숨기고 싶어.', why: '부끄러워할 사람은 내가 아니에요. 상담 선생님은 내 이야기를 함부로 퍼뜨리지 않아요', lv: 'mh' },
    { id: 'angry', tag: '억울하고 화나요', c: '#fed7aa', t: '왜 나만 이런 일을 겪어야 해? 너무 억울해.', why: '화나는 마음도 자연스러워요. 그 마음을 믿을 어른에게 말로 전해요', lv: 'h' },
  ]);
  const left = shuffle(FEEL), right = shuffle(FEEL);
  let a = null, b = null, score = 0, n = 0; const wrong = [], tried = new Set(), pairs = [];
  const FH = `<div class="el-fit fq-feel">
      <svg class="fq-lines" aria-hidden="true"></svg>
      <div class="fq-col fq-lts">${left.map((f, k) => `<button class="fq-lt" data-id="${f.id}" aria-label="편지 ${k + 1}: ${esc(f.t)}"><span class="fq-stamp" aria-hidden="true">${k + 1}</span><span>${esc(f.t)}</span></button>`).join('')}</div>
      <div class="fq-col fq-tgs">${right.map(f => `<button class="fq-tg" data-id="${f.id}" style="--fc:${f.c}"><i aria-hidden="true"></i><b>${esc(f.tag)}</b></button>`).join('')}</div>
    </div>`, FL = `<span class="el-chip">이은 줄 <b id="pn">0</b> / ${FEEL.length}</span>`;
  const F = (typeof fmOn === 'function' && fmOn()) ? fmFeelFrame(el, FH, FL) : elFrame(el, FH, FL);
  const fit = el.querySelector('.fq-feel'), svg = el.querySelector('.fq-lines');
  // 폰에서는 상자 안이 스크롤되므로, 스크롤 위치까지 더해 줄의 좌표를 구해요.
  const mid = x => { const r = x.getBoundingClientRect(), R = fit.getBoundingClientRect(); return [r.left - R.left - fit.clientLeft + fit.scrollLeft + r.width / 2, r.top - R.top - fit.clientTop + fit.scrollTop + r.height / 2]; };
  const draw = (x, y, cls) => {
    const R = fit.getBoundingClientRect(); if (!R.width) return null;
    const W = fit.clientWidth || R.width, H = Math.max(fit.scrollHeight, fit.clientHeight) || R.height;
    svg.style.height = H + 'px'; svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const [x1, y1] = mid(x), [x2, y2] = mid(y);
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`); p.setAttribute('class', cls);
    svg.appendChild(p); return p;
  };
  const redraw = () => { if (!el.isConnected) return window.removeEventListener('resize', redraw); svg.innerHTML = ''; pairs.forEach(([x, y, c]) => draw(x, y, c)); };
  window.addEventListener('resize', redraw);
  F.say('편지 하나를 누르고, 그 편지에 담긴 마음의 이름표를 눌러요');
  const pick = (btn, side) => {
    if (btn.disabled) return;
    if (side === 'l') { if (a) a.classList.remove('sel'); a = btn; } else { if (b) b.classList.remove('sel'); b = btn; }
    btn.classList.add('sel');
    if (!a || !b) return F.say(side === 'l' ? '이제 이 편지의 마음 이름표를 눌러요' : '이제 이 마음이 담긴 편지를 눌러요');
    const x = a, y = b; a = b = null;
    const f = FEEL.find(z => z.id === x.dataset.id), ok = x.dataset.id === y.dataset.id;
    x.classList.remove('sel'); y.classList.remove('sel'); buzz(ok);
    if (ok) {
      if (!tried.has(f.id)) score++;
      x.disabled = y.disabled = true; x.classList.add('done'); y.classList.add('done'); x.style.setProperty('--fc', f.c);
      pairs.push([x, y, 'ok']); draw(x, y, 'ok');
      n++; el.querySelector('#pn').textContent = n;
      F.say(`${f.tag}: ${f.why}`, true);
      if (n === FEEL.length) later(el, 1700, end);
    } else {
      if (!tried.has(f.id)) { tried.add(f.id); wrong.push(f.id); }
      const p = draw(x, y, 'no'); later(el, 700, () => p && p.remove());
      x.classList.add('nope'); later(el, 500, () => x.classList.remove('nope'));
      F.say('다시 읽어 봐요. 편지 속 낱말에 마음이 숨어 있어요', false);
    }
  };
  el.querySelectorAll('.fq-lt').forEach(x => x.onclick = () => pick(x, 'l'));
  el.querySelectorAll('.fq-tg').forEach(x => x.onclick = () => pick(x, 'r'));
  const end = () => {
    F.say(''); window.removeEventListener('resize', redraw);
    keyCard(F, {
      title: '마음에 이름 붙이기',
      points: [
        { i: '모든 마음', t: '무섭고, 외롭고, 걱정되는 마음은 모두 자연스러워요', miss: wrong.length > 1 },
        { i: '내 탓 아님', t: '내 탓 같아도 네 잘못이 아니에요. 아이를 다치게 한 어른의 책임이에요', miss: wrong.includes('blame') },
        { i: '말로 전하기', t: '마음에 이름을 붙이면 믿을 어른에게 말하기 쉬워져요' },
      ],
      note: `처음에 이은 줄 ${score} / ${FEEL.length}`, next: '안전 동그라미 만들기',
    }, () => done({ score, max: FEEL.length, wrong, skipEnd: true }));
  };
}

// 스테이지 2. 안전 동그라미: 사람 카드를 동그라미의 세 칸(학교, 가족·동네, 전화·문자)이나 바깥 "조심 상자"에 놓아요. 끌어도 되고 칸을 눌러도 돼요.
function fqCircle(el, done, ctx) {
  const SEC = { school: '학교', home: '가족·동네', call: '전화·문자', out: '조심 상자' };
  const P = shuffle(pickLv([
    { id: 'hr', n: '담임 선생님', s: 'school', c: '#f59e0b', it: 'paper', d: '내 말을 끝까지 듣고 도울 방법을 함께 찾아요' },
    { id: 'wee', n: '상담 선생님', s: 'school', c: '#22c55e', d: { e: '상담실에서 내 걱정을 차분히 들어 줘요', m: '상담실(Wee클래스)에서 이야기를 듣고, 내가 위험하면 지키려고 다른 어른과 함께 도와요' } },
    { id: 'nurse', n: '보건 선생님', s: 'school', c: '#f472b6', d: '다친 곳을 살피고, 걱정되는 일을 다른 선생님과 함께 도와요', lv: 'mh' },
    { id: 'aunt', n: '이모', s: 'home', c: '#a855f7', d: '평소 나를 아껴 주고, 힘든 일을 말하면 들어 줘요' },
    { id: 'center', n: { e: '동네 돌봄센터 선생님', m: '지역아동센터 선생님' }, s: 'home', c: '#0ea5e9', d: '방과 후에 나를 돌봐 주고 이야기를 들어 줘요' },
    { id: '1388', n: '청소년상담 1388', s: 'call', c: '#16a34a', it: 'phone', d: '24시간 전화와 문자로 이야기를 들어 줘요' },
    { id: '112', n: '경찰 112', s: 'call', c: '#2563eb', it: 'phone', d: '지금 위험할 때 바로 와요. 아동학대 신고도 받아요' },
    { id: '1366', n: '여성긴급전화 1366', s: 'call', c: '#db2777', it: 'phone', d: '가족 안의 폭력을 365일 24시간 상담해요', lv: 'mh' },
    { id: 'gift', n: '선물 주는 어른', s: 'out', c: '#64748b', d: '"우리 둘만의 비밀"이라며 선물을 주고, 아무에게도 말하지 말래요', why: '불편하거나 다치는 비밀을 지키라는 어른은 믿을 어른이 아니에요. 다른 어른에게 알려요' },
    { id: 'online', n: '게임에서 만난 사람', s: 'out', c: '#64748b', it: 'phone', d: '고민을 들어 줄 테니 따로 만나자고 해요', why: '얼굴도 모르는 사람이 만나자고 하면 가지 않고 믿을 어른에게 알려요' },
    { id: 'group', n: '반 단톡방', s: 'out', c: '#64748b', it: 'phone', d: '고민을 올리면 반 친구 모두가 봐요', why: '단톡방에 올리면 이야기가 퍼져요. 도와줄 어른에게 직접 말해요' },
    { id: 'scare', n: '겁주는 어른', s: 'out', c: '#64748b', d: '"말하면 더 혼난다"며 말을 못 하게 해요', why: '겁을 주며 입을 막는 사람은 믿을 어른이 아니에요. 그래도 말해도 돼요', lv: 'mh' },
  ]));
  let k = 0, score = 0, busy = false; const wrong = [], missS = new Set();
  const FH = `<div class="el-fit fq-circle">
      <div class="fq-ring">
        <div class="fq-me">${person('#ec4899')}<b>나</b></div>
        ${['school', 'home', 'call'].map(s => `<button class="fq-sec s-${s}" data-s="${s}"><b>${SEC[s]}</b><span class="fq-toks"></span></button>`).join('')}
      </div>
      <div class="fq-side">
        <p class="fq-rule"><b>믿을 어른</b> 끝까지 들어 줘요 · 나를 지켜요 · 다치는 비밀을 지키라고 하지 않아요</p>
        <div class="fq-deck" id="dk"></div>
        <button class="fq-out" data-s="out"><b>조심 상자</b><small>믿기 어려운 사람·곳</small><span class="fq-toks"></span></button>
      </div>
    </div>`, FL = `<span class="el-chip">카드 <b id="cn">1</b> / ${P.length}</span>`;
  const F = (typeof fmOn === 'function' && fmOn()) ? fmCircleFrame(el, FH, FL) : elFrame(el, FH, FL);
  const dk = el.querySelector('#dk');
  const nm = p => byLv(p.n);
  const show = () => {
    busy = false; const p = P[k];
    el.querySelector('#cn').textContent = k + 1;
    dk.innerHTML = `<div class="fq-pc in" tabindex="-1"><span class="fq-pf">${person(p.c, p.it || '')}</span><span><b>${esc(nm(p))}</b><small>${esc(byLv(p.d))}</small></span></div>`;
    dragTo(dk.querySelector('.fq-pc'), '.fq-sec, .fq-out', t => put(t.dataset.s));
    F.say('이 카드는 어디에 놓을까요? 동그라미의 칸이나 조심 상자를 눌러요');
  };
  const token = (s, p, cls) => {
    const box = el.querySelector(`[data-s="${s}"] .fq-toks`);
    box.insertAdjacentHTML('beforeend', `<i class="${cls}">${esc(nm(p))}</i>`);
  };
  const put = s => {
    if (busy || k >= P.length) return; busy = true;
    const p = P[k], ok = s === p.s;
    buzz(ok);
    const card = dk.querySelector('.fq-pc');
    if (ok) { score++; token(p.s, p, 'ok'); F.say(p.s === 'out' ? p.why : `${nm(p)}: ${SEC[p.s]} 칸의 믿을 어른이에요`, true); card.classList.add('go'); }
    else {
      wrong.push(p.id); missS.add(p.s); token(p.s, p, 'fix'); card.classList.add('no');
      F.say(p.s === 'out' ? p.why : s === 'out' ? `${nm(p)}은(는) 믿고 도움을 청할 수 있어요. ${SEC[p.s]} 칸에 놓을게요` : `믿을 어른은 맞아요. ${nm(p)}은(는) ${SEC[p.s]} 칸이에요`, false);
    }
    el.querySelector(`[data-s="${p.s}"]`).classList.add('flash');
    later(el, ok ? 1300 : 2100, () => { el.querySelectorAll('.flash').forEach(x => x.classList.remove('flash')); k++; k < P.length ? show() : end(); });
  };
  el.querySelectorAll('.fq-sec, .fq-out').forEach(b => b.onclick = () => put(b.dataset.s));
  const end = () => {
    dk.innerHTML = '<p class="fq-done">동그라미 완성!</p>'; F.say('');
    keyCard(F, {
      title: '나의 안전 동그라미',
      points: [
        { i: '학교', t: '담임·상담 선생님은 학교에서 바로 만날 수 있는 믿을 어른이에요', miss: missS.has('school') },
        { i: '가족·동네', t: '나를 아끼고 들어 주는 다른 가족 어른, 돌봄 선생님도 있어요', miss: missS.has('home') },
        { i: '전화·문자', t: byLv({ e: '지금 위험하면 112, 이야기는 1388(24시간)', m: '지금 위험하면 112, 이야기는 1388, 가족 안의 폭력 상담은 1366(모두 24시간)' }), miss: missS.has('call') },
        { i: '또 말하기', t: '한 사람이 도와주지 않으면 동그라미 속 다른 어른에게 또 말해요', miss: missS.has('out') },
      ],
      note: `제자리에 놓은 카드 ${score} / ${P.length}`, next: '스테이지 결과 보기',
    }, () => done({ score, max: P.length, wrong, skipEnd: true }));
  };
  show();
}

// 스테이지 3. 도움 우체통: 편지에 적힌 시각을 보고, 지금 열려 있는 알맞은 우체통에 넣어요. 학교 우체통은 평일 학교 시간에만 열려요.
function fqMail(el, done, ctx) {
  const BOX = pickLv([
    { id: 'school', n: '학교', sub: '담임·상담 선생님', c: '#f59e0b', hrs: '평일 학교 시간' },
    { id: '1388', n: '1388', sub: '청소년상담', c: '#16a34a', hrs: '24시간 · 문자도' },
    { id: '1366', n: '1366', sub: '여성긴급전화', c: '#db2777', hrs: '365일 24시간', lv: 'mh' },
    { id: '112', n: '112', sub: '경찰 · 지금 위험', c: '#2563eb', hrs: '24시간' },
    { id: 'group', n: '단톡방', sub: '반 친구 모두', c: '#94a3b8', hrs: '' },
  ]);
  const MAIL = pickLv([
    { day: '화요일', at: '낮 12:30', open: true, t: '하린이 팔에 또 멍이 보여요. 물어보면 "넘어졌어"라고만 해요.', ok: ['school', '112'], tag: 'school', why: '학교에 있을 때는 담임·상담 선생님께 바로 알려요. 선생님은 아동학대가 의심되면 신고해야 하는 어른이에요' },
    { day: '토요일', at: '오후 3:00', open: false, t: '주말 내내 마음이 너무 무거워요. 누군가와 이야기하고 싶어요.', ok: ['1388'], tag: '1388', why: '학교가 쉬는 날에도 1388은 24시간 전화와 문자로 이야기를 들어 줘요' },
    { day: '수요일', at: '밤 11:00', open: false, night: true, t: '지금 옆집에서 아이가 크게 울고, 어른이 소리 지르며 물건을 던지는 소리가 계속 들려요.', ok: ['112'], tag: '112', why: '지금 위험해 보이면 바로 112에 신고해요. 아동학대 신고도 112예요' },
    { day: '목요일', at: '2교시 쉬는 시간', open: true, t: '집에서 "넌 왜 태어났니" 같은 말을 자주 들어서 마음이 아파요.', ok: ['school', '1388'], tag: 'school', why: '마음을 다치게 하는 말이 계속되는 것도 학대예요. 상담 선생님이나 1388에 이야기해요' },
    { day: '일요일', at: '밤 9:00', open: false, night: true, t: '엄마가 집에서 폭력을 당하는 걸 봤어요. 엄마를 도울 곳을 알고 싶어요.', ok: ['1366', '112'], tag: '1366', why: '1366은 365일 24시간 가정폭력 상담을 해요. 지금 위험하면 112예요', lv: 'mh' },
    { day: '금요일', at: '저녁 7:00', open: false, night: true, t: '며칠째 집에 돌봐 줄 어른이 없고, 먹을 것도 거의 없어요.', ok: ['112', '1388'], tag: '112', why: '돌봄 없이 혼자 지내는 것은 위험해요. 112나 1388에 연락하면 도움으로 이어 줘요' },
    { day: '월요일', at: '점심시간', open: true, t: '선생님께 말하고 싶은데 혼자 가기 떨려요.', ok: ['school'], tag: 'school', why: '친구와 함께 가도 돼요. 담임·상담 선생님은 차분히 들어 줘요', lv: 'e' },
    { day: '월요일', at: '아침 8:30', open: true, t: '친구가 "어젯밤 집에서 쫓겨나 밖에서 잤어"라고 해요.', ok: ['school', '112'], tag: 'school', why: '아이를 밤에 밖으로 내모는 것은 위험해요. 바로 선생님께 알리고, 위험이 이어지면 112예요', lv: 'h' },
  ]);
  let k = 0, score = 0, first = true, busy = false; const wrong = [], missT = new Set();
  const FH = `<div class="el-fit fq-mail">
      <div class="fq-clock" id="ck" aria-live="polite"></div>
      <div class="fq-boxes" style="--nb:${BOX.length}">${BOX.map(b => `<button class="fq-box${b.id === 'group' ? ' fake' : ''}" data-b="${b.id}" style="--bc:${b.c}"><span class="fq-lid" aria-hidden="true"></span><b>${esc(b.n)}</b><small>${esc(b.sub)}</small>${b.hrs ? `<em>${esc(b.hrs)}</em>` : ''}<span class="fq-shut" aria-hidden="true">문 닫힘</span></button>`).join('')}</div>
      <div class="fq-desk" id="dk"></div>
    </div>`, FL = `<span class="el-chip">편지 <b id="mn">1</b> / ${MAIL.length}</span>`;
  const F = (typeof fmOn === 'function' && fmOn()) ? fmMailFrame(el, FH, FL) : elFrame(el, FH, FL);
  const dk = el.querySelector('#dk'), ck = el.querySelector('#ck'), sch = el.querySelector('[data-b="school"]');
  const show = () => {
    const m = MAIL[k]; first = true; busy = false;
    el.querySelector('#mn').textContent = k + 1;
    ck.className = 'fq-clock' + (m.night ? ' night' : '');
    ck.innerHTML = `<i aria-hidden="true">${m.night ? '☾' : '☀'}</i><b>${esc(m.day)}</b><span>${esc(m.at)}</span><small>${m.open ? '학교에 있는 시간' : '학교가 문을 닫은 시간'}</small>`;
    sch.classList.toggle('closed', !m.open);
    sch.setAttribute('aria-label', `학교 우체통, 담임·상담 선생님${m.open ? ', 열림' : ', 지금은 문 닫힘'}`);
    el.querySelectorAll('.fq-box').forEach(b => b.classList.remove('right', 'miss'));
    dk.innerHTML = `<div class="fq-letter in"><span class="fq-pm" aria-hidden="true">빠른<br>우편</span><p>${esc(m.t)}</p></div>`;
    dragTo(dk.querySelector('.fq-letter'), '.fq-box', t => drop(t));
    F.say('시각을 보고, 지금 열려 있는 알맞은 우체통에 넣어요');
  };
  const drop = b => {
    if (busy || k >= MAIL.length) return;
    const m = MAIL[k], id = b.dataset.b, closed = id === 'school' && !m.open, ok = !closed && m.ok.includes(id);
    buzz(ok);
    if (!ok) {
      b.classList.remove('miss'); void b.offsetWidth; b.classList.add('miss');
      if (first) { first = false; wrong.push('m' + k); missT.add(m.tag); if (closed) missT.add('time'); }
      F.say(id === 'group' ? '단톡방에 보내면 이야기가 퍼져요. 도움을 줄 수 있는 곳을 골라요' : closed ? '지금은 학교가 문을 닫은 시간이에요. 24시간 열려 있는 곳을 골라요' : '다른 우체통이 더 알맞아요. 다시 골라 봐요', false);
      return;
    }
    busy = true; if (first) score++;
    b.classList.add('right'); dk.querySelector('.fq-letter').classList.add('sent');
    F.say(m.why, true);
    later(el, 1900, () => { k++; k < MAIL.length ? show() : end(); });
  };
  el.querySelectorAll('.fq-box').forEach(b => b.onclick = () => drop(b));
  const end = () => {
    dk.innerHTML = ''; F.say('');
    keyCard(F, {
      title: '열려 있는 도움 우체통',
      points: pickLv([
        { i: '학교', t: '학교에 있을 때는 담임·상담 선생님께 그날 바로 알려요', miss: missT.has('school') },
        { i: '112', t: '지금 위험하거나 아동학대가 걱정되면 112. 24시간 열려 있어요', miss: missT.has('112') },
        { i: '1388', t: '밤이나 주말에도 24시간 전화와 문자로 이야기를 들어 줘요', miss: missT.has('1388') || missT.has('time') },
        { i: '1366', t: '가족 안의 폭력 상담, 365일 24시간', miss: missT.has('1366'), lv: 'mh' },
      ]),
      note: `처음에 맞게 넣은 편지 ${score} / ${MAIL.length} · 단톡방에는 보내지 않아요`, next: '도움 청할 때로',
    }, () => done({ score, max: MAIL.length, wrong, skipEnd: true }));
  };
  show();
}

// 스테이지 4. 답장 봉투: 편지지 세 줄을 고르고, 접고, 함께 넣을 것과 받는 사람을 정해 우체통에 넣어요. 그다음 생기는 일을 골라요.
function fqEnvelope(el, done, ctx) {
  const note = byLv({ e: '사실 집에서 자꾸 혼나고 맞아. 내가 말을 안 들어서 그런가 봐. 아무한테도 말하지 마. 선생님이 알면 더 혼날 것 같아.', m: '사실 집에 가기 무서워. 어른들이 소리 지르고 물건을 던질 때가 많아. 내가 잘못해서 그런 걸까? 아무한테도 말하지 마. 알려지면 더 심해질 것 같아.' });
  const STEPS = [
    { k: 'l1', kind: 'strip', q: '편지지 첫 줄', tag: '고마워', opts: [
      { t: '말해 줘서 고마워', ok: true, why: '털어놓은 용기를 먼저 알아줘요' },
      { t: '진짜야? 지어낸 거 아니지?', why: '의심하면 다시 말하기 어려워져요' },
      { t: '너희 집 원래 엄하잖아', why: '폭력은 엄한 것과 달라요. 참을 일이 아니에요' } ] },
    { k: 'l2', kind: 'strip', q: '편지지 둘째 줄', tag: '네 잘못 아냐', opts: [
      { t: '네 잘못이 아니야', ok: true, why: '어떤 이유로도 폭력은 맞는 사람 탓이 아니에요' },
      { t: '말을 잘 들으면 괜찮아질 거야', why: '아이 탓으로 돌리는 말이에요' },
      { t: '다들 그렇게 살아', why: '폭력은 당연한 일이 아니에요' } ] },
    { k: 'l3', kind: 'strip', q: '편지지 셋째 줄', tag: '같이 가기', opts: [
      { t: '너를 지키려면 어른 도움이 필요해. 선생님께 같이 가자', ok: true, why: '위험한 비밀은 약속하지 않아요. 함께 믿을 어른에게 가요' },
      { t: '알았어, 나만 알고 있을게', why: '혼자 알고 있으면 아무도 하린이를 지켜 줄 수 없어요' },
      { t: '힘들어도 조금만 참아 봐', why: '참으라는 말은 하린이를 다시 혼자 두는 말이에요' } ] },
    { k: 'in', kind: 'encl', q: '봉투에 함께 넣을 것', tag: '도움 카드', opts: [
      { t: '1388 도움 카드 (24시간 전화·문자)', ic: '1388', ok: true, why: '혼자 있는 밤에도 이야기할 곳을 알려 줘요' },
      { t: '"우리 둘만의 비밀" 약속 도장', ic: '비밀', why: '다치는 일은 비밀로 약속하지 않아요' },
      { t: '단톡방에 올릴 하린이 이야기 캡처', ic: '캡처', why: '친구 이야기를 퍼뜨리면 두 번 상처 줘요' } ] },
    { k: 'to', kind: 'label', q: '받는 사람', tag: '직접 따지지 않기', opts: [
      { t: '하린이에게 직접 건네기', ok: true, why: '답장은 하린이에게만 조용히 전해요' },
      { t: '하린이 부모님께 따지는 편지로 보내기', why: '직접 따지면 하린이와 내가 더 위험해질 수 있어요. 어른과 기관에 맡겨요' },
      { t: '우리 반 모두에게 돌려 읽히기', why: '친구의 일은 퍼뜨리지 않아요' } ] },
  ];
  let si = 0, score = 0, extra = 0, busy = false; const wrong = [], miss = new Set();
  const FH = `<div class="el-fit fq-env">
      <div class="fq-in"><b>하린이의 쪽지</b><p>${esc(note)}</p></div>
      <div class="fq-work" id="wk">
        <div class="fq-paper" id="pp"><b>하린이에게</b>${STEPS.slice(0, 3).map((s, n) => `<p class="fq-line" data-n="${n}"><span>${n + 1}</span></p>`).join('')}</div>
        <div class="fq-envbox" id="eb" hidden>
          <svg viewBox="0 0 160 104" class="fq-envsvg" aria-hidden="true"><rect x="4" y="4" width="152" height="96" rx="6" fill="#fff7ed" stroke="#1f1b4d" stroke-width="4"/><path class="fq-flap" d="M4 6 L80 58 L156 6" fill="#fde68a" stroke="#1f1b4d" stroke-width="4" stroke-linejoin="round"/></svg>
          <span class="fq-encl" id="ei" hidden></span><span class="fq-addr" id="ea" hidden></span><span class="fq-seal" id="es" hidden aria-hidden="true">♥</span>
        </div>
      </div>
      <div class="fq-tray" id="tr" role="group" aria-label="고를 조각"></div>
    </div>`, FL = `<ol class="el-steps" id="stp"></ol>`;
  const F = (typeof fmOn === 'function' && fmOn()) ? fmEnvFrame(el, FH, FL) : elFrame(el, FH, FL);
  const tr = el.querySelector('#tr'), stp = el.querySelector('#stp');
  const marks = ['편지지', '접기', '넣을 것', '받는 사람', '우체통'];
  const at = () => (si < 3 ? 0 : si === 3 ? 2 : si === 4 ? 3 : 4);
  const steps = (z) => { stp.innerHTML = marks.map((t, n) => `<li class="${n < z ? 'done' : n === z ? 'now' : ''}">${t}</li>`).join(''); };
  const ask = () => {
    busy = false; const s = STEPS[si]; steps(at());
    el.querySelectorAll('.fq-line').forEach((x, n) => x.classList.toggle('now', n === si));
    F.say(`${s.q}에 놓을 조각을 골라요`);
    tr.className = 'fq-tray k-' + s.kind;
    tr.innerHTML = shuffle(s.opts).map(o => `<button class="fq-tile" data-t="${esc(o.t)}">${o.ic ? `<i aria-hidden="true">${esc(o.ic)}</i>` : ''}<span>${esc(o.t)}</span></button>`).join('');
    tr.querySelectorAll('.fq-tile').forEach(b => b.onclick = () => choose(b));
  };
  const place = (s, o, fixed) => {
    if (s.kind === 'strip') { const ln = el.querySelector(`.fq-line[data-n="${si}"]`); ln.classList.remove('now'); ln.classList.add(fixed ? 'fixed' : 'set'); ln.insertAdjacentHTML('beforeend', `<em>${esc(o.t)}</em>`); }
    else if (s.kind === 'encl') { const e = el.querySelector('#ei'); e.hidden = false; e.textContent = o.ic; e.classList.toggle('fixed', fixed); }
    else { const a = el.querySelector('#ea'); a.hidden = false; a.textContent = '받는 사람: 하린'; a.classList.toggle('fixed', fixed); }
  };
  const choose = b => {
    if (busy) return; busy = true;
    const s = STEPS[si], o = s.opts.find(z => z.t === b.dataset.t), ok = !!o.ok;
    tr.querySelectorAll('.fq-tile').forEach(x => { x.disabled = true; if (x === b) x.classList.add(ok ? 'right' : 'miss'); });
    buzz(ok); F.say(o.why, ok);
    if (ok) { score++; place(s, o, false); }
    else { wrong.push(s.k); miss.add(s.k); }
    later(el, ok ? 1200 : 1900, () => {
      if (!ok) place(s, s.opts.find(z => z.ok), true);
      si++;
      if (si === 3) return fold();
      if (si < STEPS.length) return ask();
      post();
    });
  };
  const fold = () => {
    tr.innerHTML = ''; steps(1);
    F.say('세 줄을 다 썼어요. 편지를 접어 봉투에 넣어요');
    F.button('편지 접어 넣기', () => {
      F.act.innerHTML = '';
      el.querySelector('#pp').classList.add('folded');
      later(el, 500, () => { el.querySelector('#pp').hidden = true; el.querySelector('#eb').hidden = false; ask(); });
    });
  };
  const post = () => {
    tr.innerHTML = ''; steps(4);
    el.querySelector('#es').hidden = false; el.querySelector('#eb').classList.add('sealed');
    F.say('봉투를 붙였어요. 우체통에 넣어 하린이에게 전해요');
    F.button('우체통에 넣기', () => {
      F.act.innerHTML = ''; el.querySelector('#eb').classList.add('fly'); SFX.good && SFX.good();
      steps(5);
      later(el, 700, () => { const fe = el.querySelector('.fq-env'); if (fe) fe.scrollTop = 0; }); later(el, 720, () => caseWave(F, { title: '답장 그다음', skin: 'note', say: '하린이에게 답장한 뒤 생기는 일이에요. 알맞게 골라요', cases: FAMILY_NOTE_CASES }, w => {
        score += w.score; wrong.push(...w.wrong); extra = w.max; fin();
      }));
    });
  };
  const fin = () => {
    F.say('');
    ctx.state.note = score;
    keyCard(F, {
      title: '털어놓은 친구에게',
      points: [
        { i: '고마워', t: '먼저 믿어 주고 용기를 알아줘요', miss: miss.has('l1') },
        { i: '네 잘못 아냐', t: '폭력은 어떤 이유로도 맞는 사람 탓이 아니에요', miss: miss.has('l2') },
        { i: '같이 가기', t: '위험한 비밀은 약속하지 않아요. 함께 믿을 어른에게 가요', miss: miss.has('l3') || miss.has('in') },
        { i: '퍼뜨리지 않기', t: '친구 이야기와 사진은 단톡방에 올리지 않아요. 직접 따지지도 않고 어른에게 맡겨요', miss: miss.has('to') },
      ],
      note: `점수 ${score} / ${STEPS.length + extra}`, next: '결정의 순간으로',
    }, () => done({ score, max: STEPS.length + extra, wrong, skipEnd: true }));
  };
  ask();
}
