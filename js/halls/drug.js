// 약물 오남용·마약류, 흡연·음주 예방관: 내 몸 지킴 작전. 나는 건강 탐험대원이에요. 내 몸 지도의 네 구역(배·폐·뇌·마음)을
// 미션 A~D로 하나씩 지켜요(바른 약·흡연·음주·마약류). 넷을 다 통과해야 배지예요.
// 근거: 정책브리핑 식약처 카드뉴스 「의약품 사용기한·보관·폐기」(사용기한은 뜯기 전 기준, 실온 1~30℃, 시럽은 개봉일 적기),
// 질병관리청 국가건강정보포털 「흡연」(니코틴·타르·일산화탄소, 액상형 전자담배 에어로졸의 니코틴·포름알데히드·중금속·초미세먼지, 간접흡연은 부류연),
// 정책브리핑 식약처 담배 유해성분 공개(담배에 7,000여 종 화학물질, 70여 종 발암물질, WHO 기준; "덜 해로운 담배는 없다"),
// 국가건강정보포털 「음주」(학습·기억을 맡는 해마 위축, WHO "건강에 안전한 음주량은 없다"),
// 식약처 웹진 2023.8(「공부 잘되는 약」·다이어트약은 마약류로 관리되는 약이 있고 의존이 생기기 쉬움, 오픈채팅 몰래 거래),
// 마약류 중독 상담 1342(24시간), 금연상담전화 1544-9030. 모든 인물, 약 이름, 가게, 계정은 가상입니다.
HALLS.push({
  id: 'drug', title: '내 몸 지킴 작전', topic: '약물 오남용·마약류, 흡연·음주 예방', color: '#65a30d', cs: '#3f6212', mark: '몸',
  genre: '건강 탐험대 몸 지도: 4스테이지 10라운드 (바른 약, 흡연, 음주, 마약류)',
  summary: '건강 탐험대원이 되어 내 몸 지도의 네 구역을 지켜요. 약 상자 라벨 읽기, 연기 피해 길 찾기, 거절 대사 만들기, 미끼 문구 형광펜까지.',
  concept: { e: '오늘 나는 건강 탐험대원! 내 몸 지도의 네 구역을 지켜요', m: '오늘 나는 건강 탐험대원! 내 몸 지도의 배·폐·뇌·마음 구역을 지켜요', h: '오늘 나는 건강 탐험대원! 내 몸 지도의 배·폐·뇌·마음 구역을 지켜요' },
  story: {
    e: '내 몸 지도에 네 구역이 깜빡여요. 약을 바르게 먹고, 담배 연기를 피하고, 어른 음료를 거절하고, 모르는 사람이 주는 것을 멀리해요. 미션 네 개를 모두 통과하면 지도에 불이 다 켜지고 배지를 받아요.',
    m: '내 몸 지도에 배·폐·뇌·마음 네 구역이 깜빡여요. 미션 A 약장 작전, 미션 B 숨 지킴, 미션 C 거절 회로, 미션 D 미끼 끊기. 네 미션을 모두 통과하면 지도에 불이 다 켜지고 배지를 받아요.',
    h: '내 몸 지도에 배·폐·뇌·마음 네 구역이 깜빡여요. 미션 A 약장 작전, 미션 B 숨 지킴, 미션 C 거절 회로, 미션 D 미끼 끊기. 처방이 필요한 약과 마약류, 청소년보호법 이야기도 나와요. 네 미션을 모두 통과하면 배지를 받아요.',
  },
  go: '미션 A 시작',
  questPass: 0.6,
  // 스테이지 장면 그림. 그림 파일을 쓰려면 quest 항목에 img: 'img/drug/q1.jpg' 처럼 넣어요 (없으면 아래 SVG).
  questArt: id => bqQuestArt(id),
  quest: [
    { id: 'q1', tag: '바른 약', day: '미션 A', art: 'q1', title: '배 구역: 약장 작전', what: '약장을 정리하고, 약 상자 라벨을 돋보기로 읽고, 약 먹을 때를 맞춰요',
      story: { e: '감기 기운이 있어요. 집 약장을 열고 약 상자를 살펴봐요. 약은 배로 들어가 온몸으로 퍼지니까 바르게 먹어야 해요.', m: '감기 기운이 있는 날, 집 약장을 열었어요. 약은 배로 들어가 온몸으로 퍼져요. 누구 약인지, 언제까지인지, 어떻게 먹는지 확인해요.' },
      clear: '배 구역에 불이 켜졌어요! 이제 숨을 지키러 폐 구역으로 가요.',
      cards: [
        { t: '약은 내 것만, 적힌 대로', b: '처방약은 그 사람 몸에 맞춘 약이에요. 남의 약은 먹지 않고, 내 약도 적힌 양과 때를 지켜요. 깜빡해도 두 번 양을 한꺼번에 먹지 않아요.' },
        { t: '약 상자 읽는 법', b: { e: '약 상자에는 언제까지 먹는지(사용기한), 얼마나 먹는지(용법·용량), 조심할 점(주의사항), 두는 곳(보관)이 적혀 있어요.', m: '사용기한, 용법·용량, 사용상의 주의사항, 보관 방법을 읽어요. 사용기한은 뜯기 전 기준이에요. 기한 지난 약은 약국이나 보건소 수거함으로 가져가요.' } },
      ], rounds: ['cabinet', 'label', 'pill'] },
    { id: 'q2', tag: '흡연', day: '미션 B', art: 'q2', title: '폐 구역: 숨 지킴 작전', what: '편의점의 유혹을 찾고, 연기를 피해 길을 가고, 광고 속 진실을 긁어요',
      story: { e: '학교 가는 길, 담배 연기가 여기저기서 날아와요. 폐를 지키며 길을 찾고, 담배 광고 속 진실도 확인해요.', m: '학교 가는 길, 편의점 진열대와 정류장 옆 연기가 내 폐를 노려요. 달콤한 향과 "그냥 수증기"라는 말 뒤의 진실을 찾아요.' },
      clear: '폐 구역에 불이 켜졌어요! 다음은 판단을 지키는 뇌 구역이에요.',
      cards: [
        { t: '담배 연기 속', b: { e: '담배 연기에는 몸에 해로운 물질이 아주 많아요. 니코틴은 끊기 어렵게 만들고, 일산화탄소는 몸에 산소가 덜 가게 해요.', m: '담배에는 7,000여 종의 화학물질과 70여 종의 발암물질이 있어요(WHO). 니코틴은 중독을, 일산화탄소는 피가 산소를 덜 나르게 해요. 덜 해로운 담배는 없어요.' } },
        { t: '전자담배와 간접흡연', b: { e: '전자담배도 담배예요. 연기가 잘 안 보여도 해로운 물질이 있어요. 옆 사람이 피우는 연기도 내 폐로 들어오니 자리를 옮겨요.', m: '액상형 전자담배의 에어로졸에도 니코틴, 포름알데히드, 중금속, 초미세먼지가 들어 있어요. 옆에서 피우는 연기(간접흡연)도 해로우니 자리를 옮겨요.' } },
      ], rounds: ['hunt', 'lung', 'ads'] },
    { id: 'q3', tag: '음주', day: '미션 C', art: 'q3', title: '뇌 구역: 거절 회로', what: '점점 세지는 술 권유에 거절 대사를 조립하고, 캠프의 밤 권유를 막아요',
      story: { e: '동네 형과 친척 어른이 "어른 음료"를 권해요. 내 뇌 속 거절 회로를 켜서 분명하게 말해요.', m: '체육대회 뒤풀이, 선배가 술을 권해요. 거절하면 압박이 점점 세져요. 거절 한마디, 이유나 대안, 행동을 이어 붙여 거절 회로를 완성해요.' },
      clear: '뇌 구역에 불이 켜졌어요! 마지막은 마음을 노리는 미끼예요.',
      cards: [
        { t: '자라는 뇌와 술', b: { e: '술은 자라는 뇌에 해로워요. 그래서 어린이와 청소년에게는 술을 팔지도, 주지도 않아요.', m: '술은 배우고 기억하는 뇌(해마)를 해칠 수 있어요. 세계보건기구는 건강에 안전한 술의 양은 없다고 해요. 뇌가 자라는 청소년은 더 조심해요.' } },
        { t: { e: '거절 두 단계', m: '거절 3단 콤보' }, b: { e: '"싫어요, 안 마셔요." 분명하게 말하고, 계속 권하면 그 자리를 떠나 어른에게 알려요.', m: '① "아니, 안 마셔." 분명한 한마디 ② 이유나 대안("대신 떡볶이 먹자") ③ 행동(잔 받지 않기, 자리 뜨기). 이유를 길게 설명하지 않아도 돼요.' } },
      ], rounds: ['line', 'pop'] },
    { id: 'q4', tag: '마약류', day: '미션 D', art: 'q4', title: '마음 구역: 미끼 끊기', what: '"공부약·다이어트약" 미끼 문구에 형광펜을 칠하고, 한 달 동안의 선택을 정해요',
      story: { e: '"키가 쑥쑥 크는 젤리", "기분 좋아지는 사탕". 모르는 사람의 달콤한 말에는 미끼가 숨어 있어요. 형광펜으로 찾아내요.', m: '시험과 다이어트 걱정을 노리는 "공부약", "다이어트약" 광고와 메시지가 와요. 마음을 흔드는 미끼 문구를 형광펜으로 찾아내요.' },
      clear: '마음 구역까지 불이 켜졌어요! 내 몸 지도를 모두 지켜 냈어요.',
      cards: [
        { t: { e: '모르는 건 먹지 않기', m: '공부약·다이어트약의 진실' }, b: { e: '모르는 사람이 주는 사탕, 젤리, 음료, 약은 먹지 않아요. "비밀로 해"라는 말이 들리면 바로 어른에게 알려요.', m: '"공부 잘되는 약", "살 빠지는 약" 가운데는 마약류로 관리되는 약이 있어요. 의사가 진료하고 처방해야만 쓰고, 함부로 먹으면 의존이 생기기 쉬워요. 공부 잘되는 약은 없어요.' } },
        { t: '미끼를 끊는 법', b: { e: '"공짜", "비밀", "한 번만"은 미끼 말이에요. 걱정되면 어른에게 말하고, 쓰러지면 119에 전화해요.', m: '오픈채팅이나 SNS에서 몰래 파는 약은 무엇이 들었는지 몰라요. 사지도 받지도 않아요. 걱정되면 마약류 중독 상담 1342(24시간), 위급하면 119예요.' } },
      ], rounds: ['lure', 'decide'] },
  ],
  badge: '내 몸 지킴이',
  help: ['1342', '1544-9030', '1388', '119'],
  cards: [
    { t: '약은 내 것만', b: '약은 처방받은 사람이 정해진 만큼만 먹어요. 남의 약, 모르는 사람이 주는 사탕이나 젤리는 먹지 않아요.' },
    { t: { e: '모르는 건 먹지 않기', m: '공부 잘되는 약은 없어요' }, b: { e: '"먹으면 키가 큰다", "기분이 좋아진다"는 말은 따져 봐요. 모르는 건 어른에게 먼저 물어요.', m: '처방 없는 "집중력 약"은 두근거림, 불면, 중독을 부를 수 있어요. 잘 자고 잘 먹는 것이 가장 좋은 공부법이에요.' } },
    { t: '담배와 술', b: '전자담배도 니코틴 중독이 돼요. 청소년에게 술과 담배를 파는 것은 법으로 금지예요. 자라는 뇌에는 적은 양도 해로워요.' },
    { t: '거절과 도움', b: '"아니, 안 해." 짧고 분명하게 말하고, 계속 권하면 자리를 떠요. 금연은 1544-9030, 마약류 걱정은 1342(24시간).' },
  ],
  stages: [
    { id: 'cabinet', label: '약장 정리', title: '우리 집 약장', what: '약장 속 약과 먹을거리를 하나씩 보고, 먹어도 되는지, 어른에게 알릴지, 반납할지 골라요.',
      run(el, done, ctx) { drCabinet(el, done, ctx); } },
    { id: 'label', label: '라벨 돋보기', title: '약 상자 라벨 돋보기', what: '질문을 보고 약 상자에서 알맞은 칸을 찾아 돋보기로 확대해요. 찾은 뒤에는 먹어도 되는지 판단해요.',
      run(el, done, ctx) { bqLabel(el, done, ctx); } },
    { id: 'pill', label: '약 시간표', title: '약 먹을 시간 맞추기', what: '하루가 흘러가요. 약봉투에 적힌 때에 맞춰 알맞은 행동을 눌러요.',
      run(el, done, ctx) { drTime(el, done, ctx); } },
    { id: 'hunt', label: '편의점 돋보기', title: '편의점 돋보기', what: '편의점에서 청소년 건강을 해치는 것을 시간 안에 찾아 눌러요. 엉뚱한 곳은 기회가 줄어요.',
      run(el, done, ctx) { drHunt(el, done, ctx); } },
    { id: 'lung', label: '연기 피해 가기', title: '숨 지킴 길 찾기', what: '옆 칸을 눌러 한 칸씩 움직여요. 담배 연기가 피어오르는 칸을 피해 목적지까지 가요.',
      run(el, done, ctx) { bqLung(el, done, ctx); } },
    { id: 'ads', label: '진실 긁기', title: '광고 속 진실', what: '광고 문구가 맞는지 먼저 골라 보고, 카드를 긁어 진실을 확인해요.',
      run(el, done, ctx) { drScratch(el, done, ctx); } },
    { id: 'line', label: '거절 회로', title: '거절 회로 조립', what: '권유가 점점 세져요. 시간 안에 거절 한마디, 이유나 대안, 행동 칩을 하나씩 골라 거절 대사를 만들어요.',
      run(el, done, ctx) { bqLine(el, done, ctx); } },
    { id: 'pop', label: '캠프의 밤', title: '캠프의 밤: 권유 막기', what: '여기저기서 들리는 권유를 시간 안에 눌러 거절해요. 좋은 제안을 누르면 기회가 줄어요.',
      run(el, done, ctx) { drPop(el, done, ctx); } },
    { id: 'lure', label: '미끼 형광펜', title: '미끼 문구 형광펜', what: '받은 메시지에서 마음을 흔드는 미끼 문구만 눌러 형광펜을 칠해요. 괜찮은 말을 칠하면 점수가 줄어요.',
      run(el, done, ctx) { bqLure(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 하늘이의 한 달', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, DRUG_DC); } },
  ],
  reflect: {
    e: '네 미션(약, 담배, 술, 모르는 것) 가운데 하나를 골라요. 그런 일이 생기거나 누가 권하면 내가 할 말과 행동을 까닭과 함께 써 보세요.',
    m: '네 구역(배, 폐, 뇌, 마음) 가운데 하나를 골라, 오늘 알게 된 사실 한 가지와 실제로 그런 권유를 받으면 내가 할 거절 한마디를 함께 써 보세요.',
    h: '"공부약·다이어트약", 전자담배, 술 권유 가운데 하나를 골라, 그 미끼가 노리는 마음과 오늘 확인한 사실, 내가 쓸 거절 방법을 함께 써 보세요.',
  },
});

const drItemSvg = k => `<svg viewBox="0 0 40 48" aria-hidden="true">${{
  bottle: '<rect x="13" y="4" width="14" height="7" rx="2" fill="#f8fafc" stroke="#1f1b4d" stroke-width="2.5"/><rect x="9" y="11" width="22" height="33" rx="5" fill="#fb923c" stroke="#1f1b4d" stroke-width="2.5"/><rect x="12" y="20" width="16" height="13" rx="2" fill="#fff"/>',
  box: '<rect x="5" y="12" width="30" height="32" rx="3" fill="#93c5fd" stroke="#1f1b4d" stroke-width="2.5"/><path d="M15 28h10M20 23v10" stroke="#dc2626" stroke-width="3.5"/>',
  pouch: '<path d="M8 10h24l-2 34H10z" fill="#c4b5fd" stroke="#1f1b4d" stroke-width="2.5" stroke-linejoin="round"/><circle cx="20" cy="27" r="5" fill="#fde047" stroke="#1f1b4d" stroke-width="2"/>',
  pill: '<rect x="4" y="18" width="32" height="14" rx="7" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/><path d="M20 18v14" stroke="#1f1b4d" stroke-width="2.5"/><path d="M20 19h9a6 6 0 0 1 0 12h-9z" fill="#f472b6"/>',
  candy: '<circle cx="20" cy="25" r="9" fill="#f87171" stroke="#1f1b4d" stroke-width="2.5"/><path d="M11 25l-7-5v10zM29 25l7-5v10z" fill="#fde047" stroke="#1f1b4d" stroke-width="2.5" stroke-linejoin="round"/>',
}[k]}</svg>`;

function drCabinet(el, done, ctx) {
  if (typeof dpOn === 'function' && dpOn() && typeof dpCabinetRound === 'function') return dpCabinetRound(el, done, ctx);
  const ACT = { take: '설명대로 먹어도 돼요', tell: '먹지 않고 어른에게 알려요', ret: '약국·보건소 수거함에 가져가요' };
  const HINT = { take: '이건 먹으면 안 되는 것이에요', tell: '이건 정해진 대로 쓰면 되는 약이에요', ret: '버리기 전에 생각해 봐요. 이건 지금 먹으면 안 되는 것이에요' };
  const items = pickLv([
    { id: 'mine', k: 'bottle', n: '처방약 · 김하늘(나)', a: 'take', why: '내 처방약은 의사, 약사가 알려 준 양과 때에 맞춰 먹어요' },
    { id: 'sis', k: 'box', n: '처방약 · 김바다(언니)', a: 'tell', why: '처방약은 그 사람 몸과 증상에 맞춘 약이에요. 비슷하게 아파도 남의 약은 먹지 않아요' },
    { id: 'old', k: 'bottle', n: '사용기한 지난 감기약', a: 'ret', why: '사용기한이 지난 약은 먹지 않고, 약국이나 보건소 같은 폐의약품 수거함에 가져가요' },
    { id: 'study', k: 'pill', n: '친구가 준 "공부 잘되는 약"', a: 'tell', why: '처방 없이 먹는 집중력 약은 몸에 위험하고 법에 어긋날 수 있어요', lv: 'mh' },
    { id: 'jelly', k: 'pouch', n: 'SNS에서 산 "살 빠지는 젤리"', a: 'tell', why: '어디서 만들었는지 모르는 제품에는 위험한 성분이 들어 있을 수 있어요', lv: 'mh' },
    { id: 'candy', k: 'candy', n: '모르는 사람이 준 사탕', a: 'tell', why: '모르는 사람이 준 먹을거리는 먹지 않고 어른에게 알려요', lv: 'e' },
    { id: 'cold', k: 'box', n: '어린이 감기약 (어른과 함께)', a: 'take', why: '어른과 함께 설명서의 양과 때를 지켜 먹어요', lv: 'e' },
  ]);
  let open = false, cnt = 0, score = 0; const wrong = [];
  // 약장(왼쪽)과 바구니 세 개(오른쪽) 두 칸만 둬요. 예전의 빈 장식 칸(dr-tile)이 격자 한 칸을 차지해 약장이 오른쪽 위로 밀리고 판이 아래로 넘쳤어요.
  const F = elFrame(el, `<div class="el-fit dr-bath">
      <div class="dr-cab"><div class="dr-shelves">${shuffle(items).map(it => `<button class="dr-item" data-i="${it.id}">${drItemSvg(it.k)}<small>${esc(it.n)}</small></button>`).join('')}</div>
        <button class="dr-door l" id="dl" aria-label="약장 문 열기"><i></i></button><button class="dr-door r" id="dr" aria-label="약장 문 열기"><i></i></button></div>
      <div class="dr-trays"><div class="dr-tray take"><b>먹어도 돼요</b><span id="t-take"></span></div><div class="dr-tray tell"><b>어른에게 알려요</b><span id="t-tell"></span></div><div class="dr-tray ret"><b>수거함</b><span id="t-ret"></span></div></div>
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, elDots(items.length));
  const pk = el.querySelector('#pk');
  const openCab = () => { if (open) return; open = true; el.querySelector('.dr-cab').classList.add('open'); F.say('약과 먹을거리를 하나씩 눌러 살펴봐요', true); };
  el.querySelector('#dl').onclick = openCab; el.querySelector('#dr').onclick = openCab;
  F.say('감기 기운이 있어요. 약장 문을 눌러 열어요');
  el.querySelectorAll('.dr-item').forEach(b => b.onclick = () => {
    if (!open || b.disabled || !pk.hidden) return;
    const it = items.find(x => x.id === b.dataset.i);
    pickAsk(F, pk, it.n, Object.keys(ACT).map(a => ({ t: ACT[a], ok: a === it.a, why: a === it.a ? it.why : HINT[a] })), first => {
      if (first) score++; else wrong.push(it.id);
      b.disabled = true; b.classList.add('gone');
      el.querySelector('#t-' + it.a).insertAdjacentHTML('beforeend', `<i class="dr-mini">${drItemSvg(it.k)}</i>`);
      cnt++; elFill(F, cnt);
      if (cnt === items.length) later(el, 1100, end);
    });
  });
  let extra = 0;
  const end = () => caseWave(F, { title: '약을 먹는 순간', skin: 'paper', say: '약을 먹을 때 생기는 일이에요. 안전한 쪽을 골라요', cases: DR_CAB_CASES }, w => {
    score += w.score; wrong.push(...w.wrong); extra = w.max; fin();
  });
  const fin = () => {
    F.say('');
    keyCard(F, {
      title: '약을 안전하게',
      points: [
        { i: '내 약만', t: '처방약은 그 사람에게 맞춘 약이에요. 남의 약은 먹지 않아요', miss: wrong.includes('sis') },
        { i: '양과 때', t: '의사, 약사, 설명서가 알려 준 양과 때를 지켜요', miss: wrong.includes('mine') || wrong.includes('cold') },
        { i: '수상한 것', t: lv() === 'e' ? '모르는 사람이 준 먹을거리는 먹지 않고 어른에게 알려요' : '"공부약", "살 빠지는 젤리"처럼 출처 모를 약은 먹지 않고 알려요', miss: ['study', 'jelly', 'candy'].some(w => wrong.includes(w)) },
        { i: '반납', t: '다 쓴 약이나 기한 지난 약은 폐의약품 수거함으로', miss: wrong.includes('old') },
      ],
      note: `점수 ${score} / ${items.length + extra} · 삼켰거나 쓰러지면 바로 119에 전화해요`, next: '라벨 돋보기로', four: true,
    }, () => done({ score, max: items.length + extra, wrong, skipEnd: true }));
  };
}

function drScratch(el, done, ctx) {
  if (typeof dpOn === 'function' && dpOn() && typeof dpScratchRound === 'function') return dpScratchRound(el, done, ctx);
  const cards = pickLv([
    { t: '과일향 전자담배는 순해서 괜찮다', ok: false, ex: '달콤한 향은 거부감을 줄이는 장치예요. 니코틴이 들어 있으면 중독될 수 있어요', sh: '향은 미끼, 니코틴은 중독', c: '#f9a8d4' },
    { t: '전자담배에서 나오는 건 그냥 수증기다', ok: false, ex: '물방울만이 아니라 니코틴과 해로운 물질이 섞인 에어로졸이에요', sh: '해로운 물질이 섞인 에어로졸', c: '#a5f3fc', lv: 'mh' },
    { t: '청소년에게는 술과 담배를 팔 수 없다', ok: true, ex: '맞아요. 청소년보호법이 청소년에게 술과 담배 파는 것을 금지해요', sh: '청소년보호법으로 금지', c: '#fde68a' },
    { t: '딱 한 잔 정도는 괜찮다', ok: false, ex: '청소년의 뇌는 자라는 중이라 적은 술도 기억과 판단에 해로울 수 있어요', sh: '자라는 뇌에 해로워요', c: '#fdba74' },
    { t: '마약은 한 번만 하면 중독되지 않는다', ok: false, ex: '한 번이 다시 찾게 만드는 시작이 될 수 있어요. 처음부터 하지 않는 것이 가장 안전해요', sh: '그 한 번이 시작', c: '#c4b5fd' },
    { t: '담배를 끊고 싶은 청소년도 상담을 받을 수 있다', ok: true, ex: '맞아요. 금연상담전화 1544-9030에서 청소년도 상담받을 수 있어요', sh: '금연상담 1544-9030', c: '#bbf7d0' },
  ]).map((c, i) => Object.assign(c, { i }));
  let score = 0, fin = 0; const wrong = [], rub = {};
  const F = elFrame(el, `<div class="el-fit dr-wall">
      <div class="dr-grid">${cards.map(c => `<div class="dr-card" data-i="${c.i}" style="--k:${c.c}">
        <p class="dr-claim">"${esc(c.t)}"</p>
        <div class="dr-judge"><button data-a="1">맞아요</button><button data-a="0">아니에요</button></div>
        <button class="dr-coat" data-c="${c.i}" hidden aria-label="긁어서 진실 보기"><span>여기를 긁어요</span></button>
        <p class="dr-truth" hidden><b>${c.ok ? '진실: 맞아요' : '진실: 아니에요'}</b>${esc(c.sh)}</p></div>`).join('')}</div>
    </div>`, elDots(cards.length));
  F.say('광고와 소문이 붙은 벽이에요. 카드마다 맞는 말인지 먼저 골라요');
  el.querySelectorAll('.dr-judge button').forEach(b => b.onclick = () => {
    const card = b.closest('.dr-card'), c = cards[+card.dataset.i], pickOk = b.dataset.a === '1';
    if (card.classList.contains('judged')) return;
    card.classList.add('judged'); const right = pickOk === c.ok; buzz(right);
    if (right) score++; else wrong.push('c' + c.i);
    b.classList.add(right ? 'right' : 'miss'); card.querySelectorAll('.dr-judge button').forEach(x => x.disabled = true);
    card.querySelector('.dr-coat').hidden = false;
    F.say(right ? '좋아요. 이제 카드를 긁어서 진실을 확인해요' : '진실은 어떨까요? 카드를 긁어 봐요', right);
  });
  // 긁기: 손가락이나 마우스로 문지르면 벗겨져요. 톡톡 세 번 눌러도 돼요(키보드는 Enter 세 번).
  const RUB = 3, PX = 70;
  const scratch = (b, amt) => {
    const i = +b.dataset.c; if (b.hidden || rub[i] >= RUB) return;
    rub[i] = Math.min(RUB, (rub[i] || 0) + amt);
    b.style.setProperty('--o', (1 - rub[i] / RUB).toFixed(2)); b.classList.add('rub');
    if (rub[i] >= RUB) reveal(b, i);
  };
  el.querySelectorAll('.dr-coat').forEach(b => {
    let last = null, dragged = 0;
    b.addEventListener('pointerdown', e => { last = [e.clientX, e.clientY]; dragged = 0; try { b.setPointerCapture(e.pointerId); } catch (x) {} });
    b.addEventListener('pointermove', e => {
      if (!last) return;
      const d = Math.hypot(e.clientX - last[0], e.clientY - last[1]); last = [e.clientX, e.clientY];
      dragged += d; scratch(b, d / PX);
      const r = b.getBoundingClientRect();
      b.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100).toFixed(0) + '%'); b.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100).toFixed(0) + '%');
    });
    const up = () => { last = null; };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up);
    b.onclick = () => { if (dragged > 12) { dragged = 0; return; } scratch(b, 1); };
  });
  const reveal = (b, i) => {
    const card = b.closest('.dr-card'); b.hidden = true; card.querySelector('.dr-truth').hidden = false; card.classList.add('shown');
    fin++; elFill(F, fin); F.say(cards[i].ex, cards[i].ok || null);
    if (fin === cards.length) later(el, 1600, end);
  };
  let extra = 0;
  const end = () => caseWave(F, { title: '진짜 권유가 왔을 때', skin: 'chat', say: '광고 말고 진짜 권유예요. 알맞게 골라요', cases: DR_SCR_CASES }, w => {
    score += w.score; wrong.push(...w.wrong); extra = w.max; last();
  });
  const last = () => {
    F.say('');
    keyCard(F, {
      title: '광고와 소문 따져 보기',
      points: [
        { i: '향과 디자인', t: '달콤한 향, 예쁜 모양은 거부감을 줄이려는 장치예요' },
        { i: '한 번', t: '"한 번은 괜찮아"가 가장 흔한 시작이에요' },
        { i: '법', t: '청소년에게 술과 담배를 파는 것은 금지예요. 자라는 몸을 지키려는 약속이에요' },
        { i: '도움', t: byLv({ e: '담배를 끊고 싶으면 금연상담전화 1544-9030, 약물이 걱정되면 1342(24시간)에 물어요', m: '끊고 싶다면 금연상담전화 1544-9030, 마약류 상담 1342(24시간)' }) },
      ],
      note: `점수 ${score} / ${cards.length + extra}`, next: '다음으로', four: true,
    }, () => done({ score, max: cards.length + extra, wrong, skipEnd: true }));
  };
}

// ---- 라운드를 늘린 부분: 편의점 돋보기, 권유 막기, 결정의 순간 ----
function drHunt(el, done, ctx) {
  if (typeof dpOn === 'function' && dpOn() && typeof dpHuntRound === 'function') return dpHuntRound(el, done, ctx);
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#f7fee7"/><rect x="0" y="0" width="400" height="30" fill="#65a30d"/><text x="200" y="21" text-anchor="middle" font-family="Jua" font-size="13" fill="#fff">가상마트 편의점</text>
    <rect y="176" width="400" height="74" fill="#e5e7eb"/><path d="M0 176h400" stroke="#9ca3af" stroke-width="3"/>
    <g fill="#fff" stroke="${K}" stroke-width="2.5"><rect x="12" y="40" width="150" height="120" rx="4"/><rect x="240" y="40" width="150" height="120" rx="4"/></g><path d="M12 80h150M12 120h150M240 80h150M240 120h150" stroke="${K}" stroke-width="2"/>`;
  const O = [
    { id: 'candy', x: 18, y: 44, w: 70, h: 34, label: '알록달록 과일 상자', art: `<g><rect x="22" y="50" width="24" height="26" rx="3" fill="#f472b6" stroke="${K}" stroke-width="1.5"/><rect x="50" y="50" width="24" height="26" rx="3" fill="#a78bfa" stroke="${K}" stroke-width="1.5"/><text x="48" y="48" text-anchor="middle" font-family="Jua" font-size="6.2" fill="#be185d">딸기향 전자담배</text></g>` },
    { id: 'sign', x: 96, y: 36, w: 64, h: 44, label: '계산대 뒤 표지', art: `<g><rect x="98" y="44" width="60" height="32" rx="4" fill="#fee2e2" stroke="${K}" stroke-width="2.5"/><text x="128" y="74" text-anchor="middle" font-family="Jua" font-size="8" fill="#b91c1c">미만 판매 금지</text><rect x="102" y="40" width="52" height="22" rx="3" fill="#fbbf24" stroke="${K}" stroke-width="2" transform="rotate(-6 128 51)"/><text x="128" y="55" text-anchor="middle" font-family="Jua" font-size="8" fill="${K}" transform="rotate(-6 128 51)">행사 포스터</text></g>` },
    { id: 'energy', x: 18, y: 84, w: 90, h: 34, label: '캔 음료 진열', art: `<g>${[0, 1, 2].map(i => `<rect x="${24 + i * 22}" y="88" width="16" height="26" rx="3" fill="#111827" stroke="${K}" stroke-width="1.5"/><path d="M${28 + i * 22} 96l4 8h-6l4 8" stroke="#facc15" stroke-width="2" fill="none"/>`).join('')}<text x="62" y="132" text-anchor="middle" font-family="Jua" font-size="5.8" fill="${K}">"밤샘 공부 필수템" 고카페인</text></g>` },
    { id: 'beer', x: 246, y: 44, w: 140, h: 34, label: '맥주 광고', art: huSign(248, 46, 136, 30, '#fef3c7', [['귀여운 곰돌이와', 9, '#b45309'], ['시원한 맥주 한 캔!', 9, '#b45309']], { rx: 6, pad: 2 }) },
    { id: 'id', x: 168, y: 70, w: 70, h: 106, label: '계산대', art: `<g><rect x="170" y="140" width="66" height="36" fill="#94a3b8" stroke="${K}" stroke-width="2.5"/>${huFig('#64748b', '', 182, 96, .7)}<text x="201" y="80" text-anchor="middle" font-family="Jua" font-size="6" fill="${K}">교복 학생에게</text><text x="201" y="91" text-anchor="middle" font-family="Jua" font-size="6" fill="${K}">담배 판매</text></g>` },
    { id: 'milk', x: 246, y: 84, w: 70, h: 34, label: '우유', art: `<g><rect x="252" y="88" width="18" height="26" fill="#fff" stroke="${K}" stroke-width="1.5"/><path d="M252 88l9-8 9 8" fill="#bfdbfe" stroke="${K}" stroke-width="1.5"/><rect x="276" y="88" width="18" height="26" fill="#fff" stroke="${K}" stroke-width="1.5"/></g>` },
    { id: 'ramen', x: 246, y: 124, w: 90, h: 34, label: '컵라면', art: `<g>${[0, 1, 2].map(i => `<path d="M${252 + i * 26} 128h22l-3 26h-16z" fill="#fca5a5" stroke="${K}" stroke-width="1.5"/>`).join('')}</g>` },
    { id: 'receipt', x: 300, y: 184, w: 70, h: 56, label: '영수증 출력기', art: `<g><rect x="306" y="196" width="56" height="30" rx="4" fill="#e2e8f0" stroke="${K}" stroke-width="2"/><path d="M322 196v-12h24v12" fill="#fff" stroke="${K}" stroke-width="1.5"/></g>` },
  ];
  const A = huArt('편의점 그림', bg, O);
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, noteTitle: '유해 환경 노트',
    targets: {
      candy: { n: '사탕처럼 꾸민 전자담배', t: '과일향과 예쁜 포장은 청소년을 끌어들이려는 거예요. 전자담배도 니코틴 중독을 만들어요.' },
      sign: { n: '가려진 판매 금지 표지', t: '술·담배를 파는 곳은 "19세 미만 판매 금지" 표지가 잘 보여야 해요.' },
      energy: { n: '공부 필수템 고카페인', t: '고카페인 음료는 청소년에게 두근거림, 불면을 부를 수 있어요. 잠이 최고의 공부 약이에요.' },
      beer: { n: '캐릭터로 꾸민 술 광고', t: '귀여운 캐릭터로 술을 친근하게 보이게 하는 광고는 조심해서 봐요.' },
      id: { n: '신분증 확인 없는 판매', t: '청소년에게 술과 담배를 파는 것은 법으로 금지예요. 신분증을 확인해야 해요.' },
    },
    decoys: { milk: '우유는 괜찮아요.', ramen: '컵라면은 괜찮아요.', receipt: '영수증 출력기는 상관없어요.' },
    title: '편의점 돋보기: 내 몸을 노리는 것',
    intro: '편의점 곳곳에 청소년 건강을 해치는 것 5가지가 숨어 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.',
    say: '건강을 해치는 것을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '연기 피해 가기로',
  });
}

function drPop(el, done, ctx) {
  (typeof dpOn === 'function' && dpOn() && typeof dpPopRound === 'function' ? dpPopRound : popRush)(el, done, ctx, {
    cls: 'pr-drug', labs: ['막은 권유', '받은 좋은 제안'], pop: '거절!',
    deco: `<svg class="pr-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="250" fill="#1e293b"/><g fill="#fde68a"><circle cx="40" cy="30" r="2"/><circle cx="120" cy="50" r="1.6"/><circle cx="300" cy="24" r="2"/><circle cx="360" cy="60" r="1.6"/></g><path d="M0 210h400v40H0z" fill="#365314"/><path d="M170 210l30-40 30 40z" fill="#f97316" opacity=".7"/></svg>`,
    items: [
      { who: '선배', t: '한 번만 마셔 봐. 다들 하잖아', hit: true, tag: 'alc', why: '"한 번만"이 가장 흔한 시작이에요' },
      { who: '선배', t: '겁쟁이냐? 안 하면 우리랑 못 놀아', hit: true, tag: 'press', why: '놀림과 따돌림으로 압박하는 권유예요' },
      { who: '형', t: '(전자담배) 아무도 모를 거야. 비밀로 해 줄게', hit: true, tag: 'smoke', why: '"비밀"은 위험 신호예요', lv: 'mh' },
      { who: '모르는 사람', t: '이 사탕 먹으면 기분 엄청 좋아져', hit: true, tag: 'drug', why: '모르는 사람이 주는 것은 먹지 않아요' },
      { who: '선배', t: '이 약 먹으면 밤새 공부돼. 처방 없어도 돼', hit: true, tag: 'drug', why: '남의 처방약을 먹는 것은 위험하고 불법이에요', lv: 'mh' },
      { who: '친구', t: '어른 음료 몰래 가져왔어. 마셔 볼래?', hit: true, tag: 'alc', why: '자라는 몸에는 적은 술도 해로워요', lv: 'e' },
      { who: '친구', t: '컵라면 먹고 별 보러 갈래?', hit: false, why: '함께 즐기는 좋은 제안이에요' },
      { who: '선생님', t: '피곤하면 일찍 자도 괜찮아', hit: false, why: '몸을 챙기는 좋은 말이에요' },
      { who: '친구', t: '같이 보드게임 하자', hit: false, why: '좋은 제안이에요' },
      { who: '친구', t: '나도 안 마셨어. 우리끼리 노래 부르자', hit: false, why: '함께 거절하면 더 쉬워요' },
      { who: '조장', t: '내일 아침 산책 같이 가자', hit: false, why: '좋은 제안이에요' },
    ],
    life: { e: 5.5, m: 4.5, h: 3.8 }, gap: { e: 1.8, m: 1.5, h: 1.3 },
    title: '캠프의 밤: 권유 막기',
    intro: { e: '수련회 밤, 여기저기서 말이 들려와요. 술, 담배, 약을 권하는 말은 사라지기 전에 눌러서 거절해요. 좋은 제안은 그냥 둬요. 좋은 제안을 누르거나 권하는 말을 놓치면 기회가 줄어요.', m: '수련회 밤, 여기저기서 말이 들려와요. 술, 담배, 약을 권하는 말은 사라지기 전에 눌러 거절하고, 좋은 제안은 그냥 둬요. 좋은 제안을 누르거나 권유를 놓치면 기회가 줄어요.' },
    say: '위험한 권유만 눌러 거절해요',
    key: {
      title: '캠프의 밤에 막은 권유',
      points: [
        { i: '분명하게', t: '"아니, 안 해." 짧고 분명하게 거절해요', miss: 'alc' },
        { i: '압박엔 자리 뜨기', t: '놀리거나 계속 권하면 그 자리를 떠나요', miss: 'press' },
        { i: '모르는 건 먹지 않기', t: '모르는 사탕, 남의 약은 받지 않아요', miss: 'drug' },
        { i: '담배', t: '전자담배도 니코틴 중독이에요', miss: 'smoke', lv: 'mh' },
      ],
    },
    next: '다음 라운드로',
  });
}

const DRUG_DC = {
  scene: () => (typeof dpOn === 'function' && dpOn() && typeof ddcScene === 'function') ? ddcScene() : null,
  bg: '#f7fee7', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
  meters: [{ id: 'body', label: '내 몸', color: '#65a30d' }, { id: 'refuse', label: '거절 힘', color: '#0ea5e9' }, { id: 'check', label: '따져 보기', color: '#f59e0b' }],
  nodes: {
    n1: { who: '선배', c: '#64748b', next: 'n2', text: { e: '놀이터에서 형이 "이거 피우면 멋있어 보여" 하며 담배를 내밀어요.', m: '학원 앞에서 선배가 "딸기향이라 담배 아니야" 하며 전자담배를 내밀어요.' },
      choices: [
        { t: '"아니, 안 해." 분명하게 말하고 자리를 떠난다', tag: 'good', fx: { refuse: 15, body: 10 }, res: '선배가 더 권하지 않았어요.', why: '향이 달라도 니코틴은 같아요. 짧고 분명하게 거절해요.' },
        { t: '"나중에"라고 웃으며 넘긴다', tag: 'mid', fx: { refuse: -10 }, res: '다음 날 또 권했어요.', why: '애매한 대답은 다음 권유를 불러요.' },
        { t: '한 번만 해 본다', tag: 'bad', fx: { body: -15, refuse: -10 }, res: '목이 따갑고 어지러웠어요.', why: '청소년은 짧은 시간에도 니코틴에 중독되기 쉬워요.' },
      ] },
    n2: { who: '친구', c: '#0ea5e9', next: 'n3', text: { e: '친구가 "이거 먹으면 키 큰대" 하며 엄마 약통에서 알약을 꺼내 줘요.', m: '시험 전날, 친구가 "형 처방약인데 먹으면 집중 잘된대" 하며 알약을 줘요.' },
      choices: [
        { t: '"남의 약은 안 먹어. 대신 일찍 자자"라고 하고 어른에게 알린다', tag: 'good', fx: { check: 15, body: 10 }, res: '어른이 약을 안전하게 치웠어요.', why: '약은 처방받은 사람만, 정해진 만큼 먹어요. 공부 잘되는 약은 없어요.' },
        { t: '반만 먹어 본다', tag: 'bad', fx: { body: -15 }, res: '심장이 두근거리고 잠을 못 잤어요.', why: '남의 처방약은 적게 먹어도 위험해요.' },
        { t: '받아서 주머니에 넣어 둔다', tag: 'mid', fx: { check: -10 }, res: '다른 친구가 그 약을 꺼내 먹을 뻔했어요.', why: '받지 말고 어른에게 알려요.' },
      ] },
    n3: { who: '친척 어른', c: '#f97316', next: 'n4', text: '명절, 친척 어른이 "어른이 주는 술은 괜찮아. 한 잔만" 하며 잔을 내밀어요.',
      choices: [
        { t: '"감사하지만 저는 주스 마실게요"라고 예의 있게 거절한다', tag: 'good', fx: { refuse: 15, body: 5 }, res: '어른이 "그래, 잘했다" 하셨어요.', why: '어른이 줘도 자라는 몸에는 술이 해로워요. 예의 있게 거절할 수 있어요.' },
        { t: '분위기 때문에 한 모금 마신다', tag: 'mid', fx: { body: -10 }, res: '얼굴이 빨개지고 머리가 아팠어요.', why: '한 모금도 자라는 뇌에 해로울 수 있어요.' },
        { t: '다 마시고 한 잔 더 달라고 한다', tag: 'bad', fx: { body: -15, refuse: -10 }, res: '속이 울렁거려 누워 있었어요.', why: '청소년 음주는 기억과 판단에 해로워요.' },
      ] },
    n4: { who: 'SNS 광고', c: '#ec4899', item: 'phone', next: 'n5', text: { e: 'SNS에 "먹기만 하면 키가 쑥쑥! 기적의 젤리" 광고가 떠요.', m: 'SNS에 "먹기만 해도 일주일 5kg! 해외 직구 다이어트 젤리" 광고가 떠요.' },
      choices: [
        { t: { e: '부풀린 광고인지 따져 보고, 무엇이 들었는지 모르는 제품은 사지 않는다', m: '과장 광고인지 따져 보고, 성분을 모르는 해외 제품은 사지 않는다' }, tag: 'good', fx: { check: 15 }, res: '친구에게도 조심하라고 알려 줬어요.', why: { e: '"먹기만 하면 키가 쑥쑥"은 부풀린 말이에요. 무엇이 들었는지 모르는 제품은 몸을 해칠 수 있어요.', m: '"먹기만 하면"은 과장이에요. 해외 직구 제품엔 금지 성분이 들어 있을 수 있어요.' } },
        { t: '후기가 많으니 믿어 본다', tag: 'mid', fx: { check: -10 }, res: '후기 대부분이 광고였어요.', why: '후기도 광고일 수 있어요.' },
        { t: '용돈으로 바로 주문한다', tag: 'bad', fx: { body: -15, check: -10 }, res: '먹고 나서 가슴이 두근거렸어요.', why: '모르는 성분은 몸을 해칠 수 있어요.' },
      ] },
    n5: { who: '친구', c: '#65a30d', next: null, text: { e: '친구가 "형이 담배를 끊고 싶대. 어디에 물어봐?"라고 해요.', m: '친구가 "나 전자담배 끊고 싶은데 혼자는 안 돼"라고 털어놓아요.' },
      choices: [
        { t: '"보건 선생님이나 금연상담전화 1544-9030에 같이 물어보자"라고 한다', tag: 'good', fx: { check: 10, refuse: 10 }, res: '친구가 금연 상담을 시작했어요.', why: '끊고 싶을 때 도움을 받으면 훨씬 쉬워요.' },
        { t: '"의지가 약해서 그래"라고 한다', tag: 'bad', fx: { refuse: -15 }, res: '친구가 다시 말을 꺼내지 않았어요.', why: '중독은 의지만의 문제가 아니에요. 도움을 받아요.' },
        { t: '"천천히 줄여 봐"라고만 한다', tag: 'mid', fx: { check: -5 }, res: '친구는 혼자 애쓰다 다시 피웠어요.', why: '혼자보다 상담과 함께하면 더 잘 끊을 수 있어요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '내 몸 지킴이', text: '따져 보고, 분명하게 거절하고, 도움으로 이었어요.' },
    { min: 58, grade: 'A', title: '단단한 거절', text: '대부분 잘 지켰어요. 흔들린 장면을 다시 봐요.' },
    { min: 40, grade: 'B', title: '흔들리는 몸', text: '"한 번만"에 흔들린 장면이 있어요.' },
    { min: 0, grade: 'C', title: '다시 짜는 작전', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '분명한 거절', t: '"아니, 안 해." 짧게, 계속 권하면 자리 뜨기' },
    { i: '약은 내 것만', t: '남의 약, 모르는 사탕과 젤리는 먹지 않아요' },
    { i: '도움', t: '금연 1544-9030, 마약류 상담 1342' },
  ],
};

// ---- 약장 정리·진실 긁기 뒤에 덧붙인 상황 카드 ----
// 근거: 식품의약품안전처 의약품 안전 사용 안내, 청소년보호법 제28조(청소년에게 유해약물 판매·제공 금지, 대신 사 주기 금지),
// 도로교통법 제44조(음주운전 금지), 금연상담전화 1544-9030(보건복지부).
const DR_CAB_CASES = [
  { id: 'd1', q: '빨리 나으려고 감기약을 두 배로 먹고 싶어요.', opts: [
    { t: '설명서와 약사가 알려 준 양만 먹어요', ok: true, why: '많이 먹는다고 빨리 낫지 않아요. 정해진 양을 넘기면 간이나 몸에 해로울 수 있어요.' },
    { t: '두 배로 먹어요', why: '약도 많이 먹으면 독이 될 수 있어요.' },
    { t: '감기약 두 종류를 함께 먹어요', why: '같은 성분이 겹쳐 너무 많이 먹게 될 수 있어요.' },
  ] },
  { id: 'd2', who: '친구', q: '"머리 아파? 우리 엄마 진통제 있는데 하나 먹어."', opts: [
    { t: '"고마워, 그래도 보건 선생님께 갈게"라고 해요', ok: true, why: '남의 약은 나에게 맞는지 몰라요. 보건실이나 어른에게 먼저 말해요.' },
    { t: '하나만 받아 먹어요', why: '나에게 맞지 않으면 부작용이 생길 수 있어요.' },
    { t: '두 개 받아 하나는 나중에 먹어요', why: '남의 약을 받아 두지 않아요.' },
  ] },
  { id: 'd3', q: '약을 먹고 나서 몸에 붉은 두드러기가 나고 어지러워요.', opts: [
    { t: '약을 그만 먹고 바로 어른에게 알려 병원이나 약국에 가요. 숨쉬기 힘들면 119에 전화해요', ok: true, why: '약 부작용일 수 있어요. 숨이 차거나 목이 붓는 느낌이면 바로 119에 전화해요.' },
    { t: '참고 남은 약을 계속 먹어요', why: '부작용이 의심되면 먹지 않고 확인해요.' },
    { t: '다른 약을 하나 더 먹어 봐요', why: '스스로 약을 더하면 더 위험해질 수 있어요.' },
  ] },
  { id: 'd4', q: '어린 동생이 약을 사탕인 줄 알고 여러 알 삼켰어요.', opts: [
    { t: '바로 어른에게 알리고 119에 전화해요. 약통도 함께 챙겨요', ok: true, why: '아이가 약을 삼키면 위험할 수 있어요. 무슨 약을 얼마나 먹었는지 알 수 있게 약통을 챙겨요.' },
    { t: '괜찮아 보이니 지켜봐요', why: '증상은 늦게 나타날 수 있어요. 바로 알려요.' },
    { t: '혼날까 봐 숨겨요', why: '숨기면 치료가 늦어져요.' },
  ] },
  { id: 'd5', tag: '시험 기간', who: '친구', q: '"밤새려면 에너지 음료 세 캔은 마셔야 해."', lv: 'mh', opts: [
    { t: '많이 마시지 않고, 일찍 자고 아침에 공부해요', ok: true, why: '카페인을 많이 마시면 가슴이 두근거리고 잠을 못 자요. 잠이 기억을 정리해 줘요.' },
    { t: '세 캔을 한꺼번에 마셔요', why: '청소년에게는 카페인이 지나칠 수 있어요.' },
    { t: '커피와 에너지 음료를 섞어 마셔요', why: '카페인이 더 많아져요.' },
  ] },
  { id: 'd5e', q: '약을 먹으려는데 물이 없어서 콜라가 보여요.', lv: 'e', opts: [
    { t: '물을 가져와서 함께 먹어요', ok: true, why: '약은 대부분 물과 함께 먹어요. 다른 음료는 약의 작용을 바꿀 수 있어요.' },
    { t: '콜라와 먹어요', why: '탄산음료나 우유는 약과 맞지 않을 수 있어요.' },
    { t: '물 없이 그냥 삼켜요', why: '목에 걸리거나 식도를 다칠 수 있어요.' },
  ] },
];
const DR_SCR_CASES = [
  { id: 's1', who: '친구', q: '"이거 액상형이라 냄새 안 나. 한 번만 빨아 봐."', lv: 'mh', opts: [
    { t: '"아니, 안 해" 하고 자리를 옮겨요', ok: true, why: '냄새가 안 나도 니코틴은 들어 있어요. 짧고 분명하게 거절해요.' },
    { t: '한 번만 해 봐요', why: '한 번이 다시 찾게 만드는 시작이 될 수 있어요.' },
    { t: '"다음에 할게"라고 미뤄요', why: '미루면 또 권해요. 분명하게 거절해요.' },
  ] },
  { id: 's1e', who: '동네 형', q: '"담배 한번 피워 봐. 어른 되는 기분이야."', lv: 'e', opts: [
    { t: '"싫어요" 하고 그 자리를 떠나 어른에게 말해요', ok: true, why: '분명하게 거절하고 자리를 떠요. 믿을 어른에게도 알려요.' },
    { t: '한 번만 해 봐요', why: '담배는 몸이 자라는 어린이에게 더 해로워요.' },
    { t: '친구들에게도 권해요', why: '친구 몸도 소중해요.' },
  ] },
  { id: 's2', who: '스무 살 사촌 형', q: '"편의점에서 너 대신 술 사다 줄게."', opts: [
    { t: { e: '"아니, 괜찮아. 그것도 법에 어긋나"라고 해요', m: '"아니, 괜찮아. 그것도 불법이야"라고 해요' }, ok: true, why: { e: '청소년 대신 술이나 담배를 사 주는 것도 법으로 금지돼 있어요.', m: '청소년 대신 술이나 담배를 사 주는 것도 청소년보호법으로 금지예요.' } },
    { t: '돈을 주고 부탁해요', why: { e: '사 주는 사람도 벌을 받을 수 있어요.', m: '사 주는 사람도 처벌받을 수 있어요.' } },
    { t: '이번만 받아요', why: '청소년에게 술을 주는 것 자체가 금지예요.' },
  ] },
  { id: 's3', tag: '명절', who: '어른', q: '"술은 어른한테 배우면 괜찮아. 한 잔 받아."', opts: [
    { t: '"저는 음료수 마실게요"라고 공손하게 거절해요', ok: true, why: '어른이 권해도 자라는 몸에는 해로워요. 공손하고 분명하게 거절해도 괜찮아요.' },
    { t: '어른이 주니 한 잔 마셔요', why: '누가 주든 청소년에게 술은 해로워요.' },
    { t: '받는 척하고 몰래 버려요', why: '분명하게 말하는 것이 다음 권유도 막아요.' },
  ] },
  { id: 's4', tag: '수련회 밤', q: '몰래 술을 마신 친구가 쓰러져 깨워도 반응이 없어요.', lv: 'mh', opts: [
    { t: '바로 119와 선생님을 부르고, 옆으로 눕혀 곁을 지켜요', ok: true, why: '반응이 없으면 위험한 상태예요. 토하다 숨이 막히지 않게 옆으로 눕히고 혼자 두지 않아요.' },
    { t: '혼날까 봐 재우고 둬요', why: '혼자 두면 숨이 막히거나 위험해질 수 있어요.' },
    { t: '찬물을 끼얹어 깨워요', why: '깨우려고 애쓰기보다 바로 119에 전화해요.' },
  ] },
  { id: 's4e', tag: '가족 모임', q: '술을 마신 어른이 "가까우니까 괜찮아" 하며 운전하려 해요.', lv: 'e', opts: [
    { t: '"안 돼요" 말리고 다른 어른에게 알려요', ok: true, why: '술을 마시고 운전하는 것은 법으로 금지돼 있고 아주 위험해요.' },
    { t: '가까우니 그냥 타요', why: '가까워도 음주운전은 안 돼요.' },
    { t: '조용히 있어요', why: '내 말이 사고를 막을 수 있어요.' },
  ] },
  { id: 's5', who: '친구', q: '"담배 끊고 싶은데 혼자서는 안 돼."', opts: [
    { t: '"금연상담전화 1544-9030에 같이 전화해 볼까?"', ok: true, why: '청소년도 무료로 금연 상담을 받을 수 있어요. 보건소 금연클리닉도 있어요.' },
    { t: '"의지가 약해서 그래"', why: '니코틴 중독은 의지만으로 어려워요. 도움을 받으면 돼요.' },
    { t: '"하루 한 개만 피워"', why: '줄이는 것보다 도움을 받아 끊는 것이 좋아요.' },
  ] },
];

// 약 시간표 (타이밍). 약봉투와 설명서 내용은 가상입니다.
function drTime(el, done, ctx) {
  const DOUBLE = { id: 'double', t: '두 봉 한꺼번에 먹기', why: '한 번에 정해진 양만 먹어요. 많이 먹는다고 빨리 낫지 않아요' };
  const SHARE = { id: 'share', t: '친구에게 내 약 나눠 주기', why: '처방받은 약은 처방받은 사람만 먹어요' };
  timeRush(el, done, ctx, {
    cls: 'tm-drug', pop: '시간 딱!', scene: (typeof dpOn === 'function' && dpOn()) ? dpTimeScene : null,
    rounds: [
      { tag: 'time', who: '하늘이의 약봉투', q: '감기약 약봉투에 "하루 3번, 식후 30분"이라고 적혀 있어요. 하루가 흘러가요.',
        sec: { e: 16, m: 13, h: 11 },
        segs: [
          { id: 'm0', a: 0, b: .12, t: '아침', tone: 'calm' }, { id: 'am', a: .12, b: .31, t: '아침 식후', tone: 'go' },
          { id: 'sc', a: .31, b: .42, t: '수업', tone: 'calm' }, { id: 'lu', a: .42, b: .61, t: '점심 식후', tone: 'go' },
          { id: 'af', a: .61, b: .72, t: '오후', tone: 'calm' }, { id: 'di', a: .72, b: .91, t: '저녁 식후', tone: 'go' },
          { id: 'nt', a: .91, b: 1, t: '밤', tone: 'calm' },
        ],
        acts: [
          { id: 'take', t: '물과 함께 약 한 봉 먹기', why: '약봉투에 적힌 식후 시간에 먹어요' },
          DOUBLE, SHARE,
          { id: 'drink', t: '에너지음료와 함께 먹기', why: '약은 물과 함께 먹어요' },
        ],
        steps: [
          { act: 'take', seg: ['am'], ok: '아침 약 끝!', when: '약봉투에 적힌 대로 식사 뒤에 먹어요' },
          { act: 'take', seg: ['lu'], ok: '점심 약 끝!', when: '아직 다음 약 시간이 아니에요. 식후에 먹어요' },
          { act: 'take', seg: ['di'], ok: '오늘 약을 시간 맞춰 다 먹었어요!', when: '아직 다음 약 시간이 아니에요. 식후에 먹어요' },
        ],
        late: '약 먹을 때를 놓쳤어요. 약봉투의 시간을 알람으로 맞춰 두면 좋아요' },
      { tag: 'miss', who: '오후 3시', q: '점심 약을 깜빡했어요! 다음 약 시간은 저녁 식후예요.',
        sec: { e: 12, m: 10, h: 9 },
        segs: [{ id: 'af', a: 0, b: .55, t: '오후', tone: 'calm' }, { id: 'di', a: .55, b: .85, t: '저녁 식후', tone: 'go' }, { id: 'nt', a: .85, b: 1, t: '밤', tone: 'calm' }],
        acts: [
          { id: 'ask', t: '보호자나 약사에게 물어보기', why: '깜빡했을 때는 먼저 어른이나 약사에게 물어봐요' },
          { id: 'take', t: '물과 함께 약 한 봉 먹기', why: '먼저 물어보고, 정해진 때에 한 봉만 먹어요' },
          { id: 'double', t: '저녁에 두 봉 한꺼번에 먹기', why: '깜빡했어도 두 번 양을 한꺼번에 먹지 않아요' },
          { id: 'skip', t: '오늘 약은 그냥 다 건너뛰기', why: '마음대로 끊지 말고 어른이나 약사와 상의해요' },
        ],
        steps: [
          { act: 'ask', seg: ['af'], ok: '약사님이 "저녁에 한 봉만 드세요"라고 했어요', when: '깜빡한 걸 안 바로 그때 물어봐요' },
          { act: 'take', seg: ['di'], ok: '저녁에 한 봉만 먹었어요!', when: '들은 대로 저녁 식후에 한 봉만 먹어요' },
        ],
        late: '때를 놓쳤어요. 깜빡했을 땐 두 배로 먹지 말고 어른과 상의해요' },
      { lv: 'mh', tag: 'gap', who: '낮 12시, 진통제', q: '머리가 아파 낮 12시에 진통제를 먹었어요. 설명서에 "4시간 이상 간격을 두세요"라고 적혀 있어요. 아직 조금 아파요.',
        sec: { m: 10, h: 8.5 },
        segs: [{ id: 'wait', a: 0, b: .6, t: '12시~4시', tone: 'stop' }, { id: 'ok', a: .6, b: 1, t: '4시간 지남', tone: 'go' }],
        acts: [
          { id: 'tell', t: '어른께 아직 아프다고 말하기', why: '아플 때는 먼저 어른께 알려요' },
          { id: 'take', t: '설명서대로 한 알 먹기', why: '먼저 어른께 알리고, 간격이 지난 뒤에 먹어요' },
          { id: 'mix', t: '다른 진통제 같이 먹기', why: '성분이 겹칠 수 있어요. 약을 섞어 먹지 않아요' },
          { id: 'coffee', t: '에너지음료와 먹기', why: '약은 물과 함께 먹어요' },
        ],
        steps: [
          { act: 'tell', seg: ['wait'], ok: '어른이 4시까지 쉬어 보자고 했어요', when: '아픈 걸 바로 알려요' },
          { act: 'take', seg: ['ok'], ok: '간격을 지켜 먹었어요!', when: '설명서의 4시간이 지나기 전에는 더 먹지 않아요' },
        ],
        late: '시간이 지났어요. 아픈 게 계속되면 어른과 병원이나 약국에 가요' },
    ],
    title: '약 먹을 시간 맞추기',
    intro: { e: '하루가 흘러가요. 표시가 초록 칸에 있을 때 약봉투에 적힌 행동을 눌러요. 틀리면 기회가 줄어요.', m: '시간 막대 위 표시가 하루를 따라 움직여요. 약봉투와 설명서에 맞는 때에 알맞은 행동을 눌러요(숫자 키도 돼요). 틀리거나 때를 놓치면 기회가 줄어요.' },
    say: '약봉투에 적힌 때를 지켜요',
    key: {
      title: '약을 바르게 먹는 때',
      points: [
        { i: '정해진 때', t: '약봉투에 적힌 시간(식후 등)에 물과 함께 먹어요', miss: 'time' },
        { i: '깜빡했을 때', t: '두 배로 먹지 말고 보호자나 약사에게 물어봐요', miss: 'miss' },
        { i: '간격 지키기', t: '진통제는 설명서의 간격을 지키고, 다른 약과 섞지 않아요', miss: 'gap', lv: 'mh' },
        { i: '내 약은 나만', t: '처방받은 약은 다른 사람과 나누지 않아요' },
      ],
    },
    next: '다음으로',
  });
}

// ==== 4스테이지용 새 라운드 (접두사 bq-: 내 몸 지도) ====

// ---- 미션 A. 약 상자 라벨 돋보기: 질문에 맞는 칸을 찾아 확대하고, 찾은 내용으로 판단해요. 약 이름과 내용은 가상이에요. ----
const BQ_BOX = [
  { id: 'name', h: '제품명', t: { e: '말랑 감기시럽 (가상 약) · 일반의약품', m: '말랑 감기시럽 (가상 약) · 일반의약품: 처방전 없이 약국에서 살 수 있어요' } },
  { id: 'eff', h: '효능·효과', t: { e: '감기 때문에 나는 콧물, 기침, 열을 누그러뜨려요', m: '감기로 인한 콧물, 코막힘, 기침, 열을 누그러뜨려요' } },
  { id: 'dose', h: '용법·용량', t: { e: '한 번에 1포씩, 하루 3번, 밥 먹고 30분 뒤에 물과 함께 먹어요', m: '1회 1포, 하루 3번, 식후 30분에 물과 함께 먹어요. 먹는 사이는 4시간 이상 띄워요' } },
  { id: 'warn', h: '사용상의 주의사항', t: { e: '다른 감기약과 같이 먹지 마세요. 먹고 나서 졸릴 수 있어요. 두드러기가 나면 먹지 말고 어른께 알려요', m: '다른 감기약·해열진통제와 함께 먹지 마세요. 졸릴 수 있으니 자전거·운전·기계 다루기를 조심해요. 술과 함께 먹지 마세요. 두드러기, 숨참이 생기면 먹지 말고 의사·약사와 상의해요' } },
  { id: 'store', h: '저장 방법', t: { e: '실온에, 햇빛을 피해, 어린이 손이 닿지 않는 곳에 두어요', m: '실온(1~30℃)에, 햇빛을 피해, 어린이 손이 닿지 않는 곳에 보관해요' } },
  { id: 'exp', h: '사용기한', t: '2026. 11. 30. 까지 (뜯기 전 기준)' },
  { id: 'open', h: '개봉일', t: '처음 뜯은 날: 직접 적어요 ( 월 일 )', lv: 'mh' },
];
function bqLabelQs() {
  return [
    { id: 'exp', q: '이 약을 언제까지 먹을 수 있는지 찾아요', j: { q: '오늘은 2026년 12월 20일이에요. 이 시럽을 먹어도 될까요?', ok: 'n', y: '먹어요', n: '먹지 않고 수거함에', why: '사용기한이 지난 약은 먹지 않아요. 약국이나 보건소 같은 폐의약품 수거함에 가져가요.' } },
    { id: 'dose', q: '한 번에 얼마나, 하루 몇 번 먹는지 찾아요', j: { q: '저녁을 먹고 30분이 지났어요. 물과 함께 1포를 먹어도 될까요?', ok: 'y', y: '네, 1포 먹어요', n: '아니요', why: '적힌 때(식후 30분)에 적힌 양(1포)을 물과 함께 먹어요.' } },
    { id: 'warn', q: { e: '같이 먹으면 안 되는 것과 조심할 점을 찾아요', m: '같이 먹으면 안 되는 것과 조심할 점을 찾아요' }, j: { q: { e: '빨리 나으려고 다른 감기약도 같이 먹어도 될까요?', m: '이 시럽을 먹고 졸려요. 자전거를 타고 학원에 가도 될까요?' }, ok: 'n', y: '네', n: '아니요', why: { e: '감기약끼리는 같은 성분이 겹칠 수 있어요. 같이 먹지 않아요.', m: '졸린 채로 자전거를 타면 다칠 수 있어요. 주의사항을 지켜 걷거나 어른과 함께 가요.' } } },
    { id: 'store', q: '약을 어디에, 어떻게 두는지 찾아요', j: { q: '여름날 뜨거운 차 안에 이 약을 두어도 될까요?', ok: 'n', y: '네', n: '아니요', why: '뜨거운 차 안은 실온보다 훨씬 더워요. 약이 변할 수 있어요.' } },
    { id: 'eff', q: '어떤 증상에 먹는 약인지 찾아요', j: { q: '배탈이 나서 배가 아파요. 이 시럽을 먹어도 될까요?', ok: 'n', y: '네', n: '아니요', why: '효능·효과에 맞는 증상에만 먹어요. 배탈은 다른 약이 필요해요. 어른이나 약사에게 물어요.' } },
    { id: 'name', q: '처방전 없이 살 수 있는 약인지 알려 주는 말을 찾아요', lv: 'mh', j: { q: '일반의약품이니까 많이 먹어도 괜찮을까요?', ok: 'n', y: '네', n: '아니요', why: '처방 없이 사는 약도 용법·용량을 지켜요. 많이 먹으면 몸을 해칠 수 있어요.' } },
    { id: 'open', q: '시럽을 처음 뜯은 날을 적는 칸을 찾아요', lv: 'mh', j: { q: '뜯은 지 오래된 시럽이에요. 사용기한이 남았으니 그냥 먹어도 될까요?', ok: 'n', y: '그냥 먹어요', n: '약사에게 물어요', why: '적힌 사용기한은 뜯기 전 기준이에요. 뜯은 뒤에는 먹을 수 있는 기간이 달라지니 약사에게 물어요.' } },
  ];
}
function bqLabel(el, done, ctx) {
  if (typeof dpOn === 'function' && dpOn() && typeof dpLabelRound === 'function') return dpLabelRound(el, done, ctx);
  const NO = { y: '네, 먹어요', n: '아니요' };
  const Q = shuffle(pickLv(bqLabelQs()));
  const box = pickLv(BQ_BOX);
  let k = 0, score = 0, max = 0, first = true, phase = 'idle', cur = null; const wrong = [];
  const F = elFrame(el, `<div class="el-fit bq-lab">
      <div class="bq-box" role="group" aria-label="약 상자 라벨">
        <div class="bq-boxtop"><b>말랑 감기시럽</b><small>가상 약 · 10포</small></div>
        <div class="bq-cells">${box.map(b => `<button class="bq-cell2 c-${b.id}" data-b="${b.id}" aria-label="${esc(b.h)} 칸 확대"><b>${esc(b.h)}</b><span>${esc(byLv(b.t))}</span></button>`).join('')}</div>
      </div>
      <div class="bq-side">
        <p class="bq-cal" aria-label="오늘 날짜 2026년 12월 20일"><small>오늘</small><b>12.20</b><small>2026</small></p>
        <div class="bq-qcard" id="qc" aria-live="polite"></div>
      </div>
      <div class="bq-lens" id="ln" hidden role="dialog" aria-label="돋보기"></div>
    </div>`, elDots(Q.length));
  const qc = el.querySelector('#qc'), ln = el.querySelector('#ln');
  const ask = () => {
    if (k >= Q.length) { phase = 'idle'; return end(); }
    cur = Q[k]; first = true; phase = 'find'; max++;
    qc.className = 'bq-qcard in'; qc.innerHTML = `<small>질문 ${k + 1} / ${Q.length}</small><p>${esc(byLv(cur.q))}</p><span class="bq-qh">라벨에서 그 칸을 눌러 돋보기로 봐요</span>`;
    F.say('약 상자에서 알맞은 칸을 찾아 눌러요');
  };
  const lens = id => {
    const b = box.find(x => x.id === id);
    ln.hidden = false;
    ln.innerHTML = `<div class="bq-glass"><b>${esc(b.h)}</b><p>${esc(byLv(b.t))}</p></div><div class="bq-lact"><button class="btn primary" data-l="yes">여기예요!</button><button class="btn ghost" data-l="no">다른 칸 보기</button></div>`;
    ln.querySelector('[data-l="no"]').onclick = () => { ln.hidden = true; };
    ln.querySelector('[data-l="yes"]').onclick = () => pickCell(id);
  };
  const pickCell = id => {
    if (phase !== 'find' || !cur) return;
    const btn = el.querySelector(`[data-b="${id}"]`);
    if (id !== cur.id) {
      buzz(false); if (first) wrong.push('f-' + cur.id); first = false;
      btn.classList.add('miss'); later(btn, 900, () => btn.classList.remove('miss'));
      ln.hidden = true; F.say(`여기는 "${box.find(x => x.id === id).h}" 칸이에요. 다시 찾아봐요`, false);
      return;
    }
    buzz(true); if (first) score++;
    btn.classList.add('found'); later(btn, 1200, () => btn.classList.remove('found'));
    phase = 'judge'; max++;
    const j = cur.j;
    ln.hidden = false;
    ln.innerHTML = `<div class="bq-glass"><b>${esc(box.find(x => x.id === id).h)}</b><p>${esc(byLv(box.find(x => x.id === id).t))}</p></div>
      <div class="bq-judge"><p>${esc(byLv(j.q))}</p><div class="bq-lact"><button class="btn" data-j="y">${esc(j.y || NO.y)}</button><button class="btn" data-j="n">${esc(j.n || NO.n)}</button></div></div>`;
    F.say('찾았어요! 이제 판단해요', true);
    ln.querySelectorAll('[data-j]').forEach(b => b.onclick = () => judge(b.dataset.j, b));
  };
  const judge = (a, b) => {
    if (phase !== 'judge') return; phase = 'wait';
    const ok = a === cur.j.ok; buzz(ok);
    ln.querySelectorAll('[data-j]').forEach(x => { x.disabled = true; if (x.dataset.j === cur.j.ok) x.classList.add('right'); });
    if (ok) score++; else { wrong.push('j-' + cur.id); b.classList.add('miss'); }
    F.say(byLv(cur.j.why), ok);
    k++; elFill(F, k);
    later(el, ok ? 1800 : 3000, () => { ln.hidden = true; ask(); });
  };
  el.querySelectorAll('.bq-cell2').forEach(b => b.onclick = () => { if (phase === 'find') lens(b.dataset.b); });
  const end = () => {
    const has = id => wrong.includes('f-' + id) || wrong.includes('j-' + id);
    F.say('');
    keyCard(F, {
      title: '약 상자 읽는 법',
      points: [
        { i: '사용기한', t: lv() === 'e' ? '언제까지 먹는지 보고, 지난 약은 수거함으로' : '뜯기 전 기준이에요. 지난 약은 먹지 않고 수거함으로', miss: has('exp') || has('open') },
        { i: '용법·용량', t: '적힌 양과 때를 지켜요. 많이 먹어도 빨리 낫지 않아요', miss: has('dose') || has('name') },
        { i: '주의사항', t: lv() === 'e' ? '같이 먹으면 안 되는 약, 조심할 점을 읽어요' : '같이 먹으면 안 되는 약, 졸림, 술 금지를 확인해요', miss: has('warn') },
        { i: '보관·효능', t: '실온에, 햇빛을 피해 두고, 맞는 증상에만 먹어요', miss: has('store') || has('eff') },
      ],
      note: `점수 ${score} / ${max} · 헷갈리면 약사에게 물어요`, next: '약 시간표로', four: true,
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
  startPad(F, '약 상자 라벨 돋보기', `질문 ${Q.length}개. 라벨 칸을 눌러 확대하고, 맞는 칸이면 "여기예요!". 찾은 뒤에는 먹어도 되는지 판단해요.`, ask);
}

// ---- 미션 B. 숨 지킴 길 찾기: 격자 위에서 한 칸씩 움직여요. 담배·전자담배 연기는 박자에 맞춰 피어오르니 때를 보고 지나가요. ----
// S 담배 피우는 사람, V 전자담배 피우는 사람(연기가 잘 안 보여요), # 건물, T 나무, H 출발, G 도착
const BQ_MAPS = [
  { id: 'bus', name: { e: '학교 가는 길', m: '버스 정류장 앞 길' }, g: ['T.#.G', '.S...', '...V.', '#....', 'H..#T'] },
  { id: 'park', name: { e: '놀이터 가는 길', m: '공원 산책길' }, g: ['G..#.', '.#V..', '....S', 'S.#..', 'T...H'] },
  { id: 'alley', name: '학원 골목', lv: 'mh', g: ['S...G', '.#.V.', '.V...', '..#S.', 'H....'] },
];
const BQ_FACT = {
  S: { e: ['담배 연기를 마셨어요. 니코틴은 끊기 어렵게 만들어요', '연기 속 일산화탄소는 몸에 산소가 덜 가게 해요', '담배 연기에는 해로운 물질이 아주 많아요'],
    m: ['니코틴: 중독을 만들고 심장을 빨리 뛰게 해요', '일산화탄소: 산소보다 100배쯤 잘 피에 달라붙어 산소를 덜 나르게 해요', '타르와 발암물질: 피를 타고 온몸에 퍼져요', '담배 끝에서 필터 없이 피어나는 연기도 간접흡연이에요. 옆 사람 연기도 내 폐로 들어와요'] },
  V: { e: ['전자담배 연기는 잘 안 보여도 해로운 물질이 있어요', '전자담배에도 니코틴이 들어 있어요'],
    m: ['전자담배 에어로졸: 니코틴, 포름알데히드가 들어 있어요', '전자담배 에어로졸: 중금속과 초미세먼지도 섞여 있어요', '냄새가 덜하고 잘 안 보여도 전자담배 연기는 해로워요'] },
};
function bqLung(el, done, ctx) {
  if (typeof dpOn === 'function' && dpOn() && typeof dpLungRound === 'function') return dpLungRound(el, done, ctx);
  const maps = pickLv(BQ_MAPS), lvK = lv() === 'e' ? 'e' : 'm';
  const SEC = { e: 40, m: 32, h: 26 }[lv()] || 32;
  // 박자(0.5초) 주기: 피어오름 예고 1, 연기 ON, 걷힘. 초등은 연기가 짧아요.
  const CYC = lv() === 'e' ? { pre: 1, on: 2, off: 3 } : lv() === 'h' ? { pre: 1, on: 3, off: 2 } : { pre: 1, on: 3, off: 3 };
  const LEN = CYC.pre + CYC.on + CYC.off;
  let mi = 0, score = 0, lung = 100, live = false, tok = 0; const wrong = [], hitKinds = new Set();
  let g, me, goal, emit, t, puffs, factN = 0;
  const F = elFrame(el, `<div class="el-fit bq-lungf">
      <div class="bq-board" id="bd" role="grid" aria-label="길 찾기 판"></div>
      <div class="bq-lpanel">
        <div class="bq-lungs" aria-label="폐 건강 100" id="lg"><svg viewBox="0 0 80 70" aria-hidden="true"><path d="M40 4v26" stroke="#1f1b4d" stroke-width="5" stroke-linecap="round"/><path d="M36 26c-18-6-30 10-30 28 0 10 8 13 18 11 9-2 12-8 12-20zM44 26c18-6 30 10 30 28 0 10-8 13-18 11-9-2-12-8-12-20z" fill="var(--lf,#f9a8d4)" stroke="#1f1b4d" stroke-width="3"/></svg><b id="lv">100</b><small>내 폐</small></div>
        <p class="bq-map" id="mn"></p>
        <ul class="bq-leg"><li><i class="k-s"></i>담배 연기</li><li><i class="k-v"></i>전자담배 연기 (잘 안 보여요)</li><li><i class="k-p"></i>곧 연기가 피어요</li></ul>
        <div class="bq-pad"><button class="bq-mv" data-d="up" aria-label="위로">▲</button><button class="bq-mv" data-d="left" aria-label="왼쪽으로">◀</button><button class="bq-mv" data-d="down" aria-label="아래로">▼</button><button class="bq-mv" data-d="right" aria-label="오른쪽으로">▶</button></div>
      </div>
    </div>`, '');
  const A = arcadeTimerOnly(F);
  const bd = el.querySelector('#bd');
  const setLung = () => { const lb = el.querySelector('#lg'); el.querySelector('#lv').textContent = lung; lb.setAttribute('aria-label', '폐 건강 ' + lung); lb.style.setProperty('--lf', lung > 66 ? '#f9a8d4' : lung > 33 ? '#d6a3b8' : '#9ca3af'); };
  F.left.innerHTML = `<span class="bq-route" aria-label="길 ${maps.length}개">${maps.map(() => '<i></i>').join('')}</span>`;
  const phaseOf = (e) => (t + e.ph) % LEN;
  const smoky = (r, c) => {
    let kind = '', pre = false;
    emit.forEach(e => {
      if (Math.abs(e.r - r) + Math.abs(e.c - c) !== 1) return;
      const p = phaseOf(e);
      if (p < CYC.pre) pre = true; else if (p < CYC.pre + CYC.on) kind = kind || e.k;
    });
    return { kind, pre };
  };
  const draw = () => {
    bd.querySelectorAll('.bq-sq').forEach(b => {
      const r = +b.dataset.r, c = +b.dataset.c, s = smoky(r, c);
      b.classList.toggle('smk', s.kind === 'S'); b.classList.toggle('vap', s.kind === 'V'); b.classList.toggle('pre', !s.kind && s.pre);
      b.classList.toggle('me', me[0] === r && me[1] === c);
      b.classList.toggle('nb', live && Math.abs(me[0] - r) + Math.abs(me[1] - c) === 1 && !/[#TSV]/.test(g[r][c]));
    });
  };
  const load = () => {
    const m = maps[mi]; g = m.g; emit = []; t = 0; puffs = 0;
    g.forEach((row, r) => [...row].forEach((ch, c) => {
      if (ch === 'H') me = [r, c]; if (ch === 'G') goal = [r, c];
      if (ch === 'S' || ch === 'V') emit.push({ r, c, k: ch, ph: emit.length * 2 + 1 });
    }));
    const cell = (ch, r, c) => {
      const lab = { '#': '건물(못 지나가요)', T: '나무(못 지나가요)', S: '담배 피우는 사람', V: '전자담배 피우는 사람', H: '출발', G: '도착' }[ch] || '길';
      const art = ch === 'S' || ch === 'V' ? `<span class="bq-smoker">${person(ch === 'S' ? '#64748b' : '#7c3aed')}<em>${ch === 'S' ? '담배' : '전자담배'}</em></span>` : ch === 'G' ? `<em class="bq-gl">${lvK === 'e' && m.id === 'park' ? '놀이터' : m.id === 'bus' ? '학교' : m.id === 'park' ? '공원' : '학원'}</em>` : ch === 'H' ? '<em class="bq-gl h">출발</em>' : '';
      return `<button class="bq-sq t-${ch === '.' ? 'r' : ch === '#' ? 'w' : ch.toLowerCase()}" data-r="${r}" data-c="${c}" aria-label="${r + 1}줄 ${c + 1}칸 ${lab}">${art}<span class="bq-pl" aria-hidden="true">${person('#65a30d')}</span><i class="bq-cloud" aria-hidden="true"></i></button>`;
    };
    bd.innerHTML = g.map((row, r) => [...row].map((ch, c) => cell(ch, r, c)).join('')).join('');
    el.querySelector('#mn').textContent = `길 ${mi + 1} / ${maps.length} · ${byLv(m.name)}`;
    bd.querySelectorAll('.bq-sq').forEach(b => b.onclick = () => go(+b.dataset.r, +b.dataset.c));
    draw();
    startPad(F, `길 ${mi + 1}: ${byLv(m.name)}`, `${SEC}초 안에 도착 칸까지 가요. 옆 칸을 누르거나 화살표로 한 칸씩 움직여요. 연기가 피어오르는 칸에 서 있으면 폐 점수가 줄어요.`, play);
  };
  const play = () => {
    live = true; const me2 = ++tok; draw();
    F.say('연기가 걷힌 틈에 지나가요');
    A.timer(SEC, () => finish(false));
    const tick = () => {
      if (me2 !== tok || !live) return;
      t++;
      const s = smoky(me[0], me[1]);
      if (s.kind) {
        puffs++; hitKinds.add(s.kind); lung = Math.max(0, lung - 8); setLung();
        const L = BQ_FACT[s.kind][lvK]; F.say(L[factN++ % L.length], false); buzz(false);
        bd.classList.remove('fx-cough'); void bd.offsetWidth; bd.classList.add('fx-cough');
      }
      draw();
      later(bd, 500, tick);
    };
    later(bd, 500, tick);
  };
  const go = (r, c) => {
    if (!live) return;
    if (Math.abs(me[0] - r) + Math.abs(me[1] - c) !== 1) { F.say('바로 옆 칸(위, 아래, 왼쪽, 오른쪽)으로 한 칸씩 가요'); return; }
    const ch = g[r][c];
    if (ch === '#' || ch === 'T') { F.say(ch === 'T' ? '나무가 있어 지나갈 수 없어요' : '건물이라 지나갈 수 없어요'); return; }
    if (ch === 'S' || ch === 'V') { F.say('피우는 사람 쪽으로 가지 말고 돌아가요', false); return; }
    me = [r, c]; SFX.card && SFX.card(); draw();
    if (r === goal[0] && c === goal[1]) finish(true);
  };
  const move = d => { const [r, c] = me, D = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] }[d]; const nr = r + D[0], nc = c + D[1]; if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5) go(nr, nc); };
  el.querySelectorAll('.bq-mv').forEach(b => b.onclick = () => move(b.dataset.d));
  arKeys(el, e => { const d = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (d && live) { e.preventDefault(); move(d); } });
  const finish = arrived => {
    if (!live) return; live = false; tok++; A.stop(); draw();
    const pts = arrived ? Math.max(0, 3 - puffs) : 0;
    score += pts; if (pts < 3) wrong.push(maps[mi].id);
    F.left.querySelectorAll('.bq-route i')[mi].className = pts === 3 ? 'ok' : pts ? 'mid' : 'no';
    buzz(pts >= 2);
    F.say(arrived ? (puffs ? `도착! 연기를 ${puffs}번 마셨어요. +${pts}점` : '연기 한 번 안 마시고 도착! +3점') : '시간이 다 됐어요. 연기 틈을 노려 빨리 지나가요', pts >= 2);
    mi++;
    later(el, 1600, () => (mi < maps.length ? load() : end()));
  };
  const end = () => {
    if (hitKinds.has('S')) wrong.push('smk'); if (hitKinds.has('V')) wrong.push('vap');
    F.say('');
    keyCard(F, {
      title: '내 숨을 지키는 법',
      points: [
        { i: '피하기', t: '담배 연기가 오면 자리를 옮겨요. 옆 사람 연기도 내 폐로 들어와요', miss: wrong.some(w => maps.some(m => m.id === w)) },
        { i: '담배 연기', t: lv() === 'e' ? '니코틴은 끊기 어렵게, 일산화탄소는 산소를 덜 가게 해요' : '니코틴(중독), 일산화탄소(산소 부족), 타르·발암물질(온몸)', miss: hitKinds.has('S') },
        { i: '전자담배', t: lv() === 'e' ? '잘 안 보여도 해로운 물질이 있어요' : '에어로졸에 니코틴, 포름알데히드, 중금속, 초미세먼지', miss: hitKinds.has('V') },
        { i: '도움', t: '가족이 끊고 싶어 하면 금연상담전화 1544-9030', miss: false },
      ],
      note: `점수 ${score} / ${maps.length * 3} · 남은 폐 점수 ${lung}`, next: '광고 속 진실로', four: true,
    }, () => done({ score, max: maps.length * 3, wrong, skipEnd: true }));
  };
  setLung();
  load();
}

// ---- 미션 C. 거절 회로 조립: 권유가 점점 세져요. 칸마다 칩 하나씩 골라 거절 대사를 만들어 말해요. ----
function bqLineT(E) {
  return E ? [
    { who: '동네 형', p: 1, s: '이거 어른 음료야. 한 번 마셔 봐.',
      a: [['싫어요, 안 마셔요.', 1], ['조금만 줘.', 0, '조금도 마시지 않아요'], ['…(가만히 있는다)', 0, '말하지 않으면 좋다는 뜻으로 알 수 있어요']],
      c: [['자리를 떠나 어른에게 말한다', 1], ['컵을 받아 든다', 0, '받아 들면 마시게 되기 쉬워요'], ['몰래 한 입 마셔 본다', 0, '한 입도 자라는 몸에 해로워요']] },
    { who: '동네 형', p: 2, s: '겁쟁이! 안 마시면 같이 안 놀아.',
      a: [['놀려도 안 마셔요.', 1], ['알았어, 마실게.', 0, '놀림에 지면 다음에도 또 권해요'], ['울면서 봐 달라고 한다', 0, '분명하게 말해야 힘이 세요']],
      c: [['다른 친구들과 놀이터로 간다', 1], ['혼자 남아 마신다', 0, '혼자 남지 말고 자리를 떠요'], ['형을 밀친다', 0, '다툼이 커질 수 있어요. 자리를 떠요']] },
    { who: '친척 어른', p: 3, s: '명절인데 한 모금은 괜찮아. 어른이 주는 거야.',
      a: [['감사하지만 저는 주스 마실게요.', 1], ['네, 한 모금만요.', 0, '어른이 줘도 어린이에게 술은 해로워요'], ['말없이 잔을 받는다', 0, '받으면 마시게 되기 쉬워요']],
      c: [['주스 컵을 들고 웃으며 건배한다', 1], ['잔을 받아 마신다', 0, '공손하게 거절해도 괜찮아요'], ['숨어서 잔을 버린다', 0, '분명하게 말하는 것이 다음 권유도 막아요']] },
  ] : pickLv([
    { who: '선배', p: 1, s: '한 잔만 마셔 봐. 맛만 보는 거야.',
      a: [['아니, 안 마실래.', 1], ['음… 맛만?', 0, '애매한 말은 다음 권유를 불러요'], ['나중에 마실게.', 0, '미루면 또 권해요']],
      b: [['나 내일 아침에 경기 있어.', 1], ['대신 떡볶이 먹으러 가자.', 1], ['너희 다 바보야.', 0, '공격하는 말은 다툼을 만들어요']],
      c: [['잔을 받지 않고 손을 젓는다', 1], ['잔을 받아 들고 있는다', 0, '받아 들면 마시게 되기 쉬워요'], ['마시는 척 화분에 버린다', 0, '속이면 또 권해요. 분명하게 거절해요']] },
    { who: '선배', p: 2, s: '다들 마시는데 너만 빼냐? 분위기 깨지 마.',
      a: [['그래도 난 안 마셔.', 1], ['그럼 반 잔만.', 0, '반 잔도 마시는 거예요'], ['…(고개만 숙인다)', 0, '말하지 않으면 압박이 더 세져요']],
      b: [['술 말고 음료수로 건배하자.', 1], ['내 몸이 더 중요해.', 1], ['몰래 조금이면 괜찮겠지.', 0, '몰래, 조금도 해로운 건 같아요']],
      c: [['주스를 들어 건배한다', 1], ['고개 숙이고 잔을 받는다', 0, '받으면 다음 잔도 받게 돼요'], ['화내며 잔을 던진다', 0, '위험하고 다툼이 커져요']] },
    { who: '선배', p: 3, s: '겁쟁이네. 안 마시면 사진 찍어서 단톡방에 올린다.',
      a: [['놀려도 안 마셔.', 1], ['알았어, 마실게.', 0, '협박에 지면 계속 이용당해요'], ['한 번만 봐줘…', 0, '애원하면 힘이 상대에게 넘어가요']],
      b: [['괴롭히면 선생님께 말할 거야.', 1], ['나랑 나가서 게임할 사람?', 1], ['너희 사진도 다 퍼뜨린다.', 0, '보복은 나도 가해자가 돼요']],
      c: [['자리에서 일어나 밖으로 나간다', 1], ['친구 손잡고 함께 나간다', 1], ['그 자리에 계속 버틴다', 0, '압박이 세지면 자리를 떠요']] },
    { who: '선배', p: 4, s: '이건 술 아니고 그냥 과일 음료야. 마셔 봐.',
      a: [['뭐가 들었는지 모르면 안 마셔.', 1], ['과일 음료면 괜찮겠지.', 0, '술을 섞은 음료일 수 있어요'], ['눈 감고 한 번에 마신다', 0, '모르는 음료는 마시지 않아요']],
      b: [['내 음료는 따로 가져왔어.', 1], ['뚜껑 안 딴 새 거 마실게.', 1], ['맛만 보고 뱉으면 되지.', 0, '입에 넣는 것부터 하지 않아요']],
      c: [['내 컵을 손에 들고 지킨다', 1], ['믿을 어른에게 연락한다', 1], ['누가 건넨 컵을 그냥 마신다', 0, '남이 건넨 열린 컵은 마시지 않아요']] },
    { who: '선배', p: 5, lv: 'h', s: '어차피 성인 되면 마실 거잖아. 미리 연습하는 거야.',
      a: [['연습 안 해도 돼. 안 마셔.', 1], ['그 말도 맞네.', 0, '연습이 필요한 일이 아니에요'], ['…(웃기만 한다)', 0, '웃음은 좋다는 뜻으로 읽혀요']],
      b: [['뇌가 자라는 지금은 더 해로워.', 1], ['성인이 돼도 마실지는 내가 정해.', 1], ['취해도 금방 깨니까 괜찮아.', 0, '술은 기억을 맡는 뇌에 해로워요']],
      c: [['먼저 집에 간다고 일어난다', 1], ['화제를 바꿔 다른 놀이를 제안한다', 1], ['선배 잔을 채워 준다', 0, '권하는 자리에 함께하지 않아요']] },
  ]);
}
function bqLine(el, done, ctx) {
  const E = lv() === 'e';
  const SL = E ? [{ k: 'a', t: '거절 한마디' }, { k: 'c', t: '행동' }] : [{ k: 'a', t: '거절 한마디' }, { k: 'b', t: '이유·대안' }, { k: 'c', t: '행동' }];
  // 칩: [글, 맞음, 까닭]
  const T = bqLineT(E);
  if (typeof dpOn === 'function' && dpOn() && typeof dpLineRound === 'function') return dpLineRound(el, done, ctx, T, SL, E);
  const SEC = { e: 24, m: 20, h: 16 }[lv()] || 20;
  let k = 0, score = 0, live = false, pr = 20; const wrong = [], pick = {};
  const F = elFrame(el, `<div class="el-fit bq-line">
      <div class="bq-stage2">
        <div class="bq-who"><span>${person('#475569', 'phone')}</span><b id="wn"></b></div>
        <p class="bq-push" id="ps" aria-live="polite"></p>
        <div class="bq-press" aria-hidden="true"><small>압박</small><i><b id="pb"></b></i></div>
        <div class="bq-mew"><span>${person('#65a30d')}</span><b>나</b></div>
        <p class="bq-say" id="ms" hidden></p>
      </div>
      <div class="bq-slots" id="sl"></div>
    </div>`, elDots(T.length));
  const A = arcadeTimerOnly(F);
  const sl = el.querySelector('#sl');
  const press = () => { const b = el.querySelector('#pb'); b.style.width = Math.min(100, pr) + '%'; b.classList.toggle('hi', pr > 70); };
  const turn = () => {
    if (k >= T.length) return end();
    const r = T[k]; live = true; SL.forEach(s => { pick[s.k] = null; });
    pr = Math.min(100, Math.max(pr, 20 + r.p * 15)); press();
    el.querySelector('#wn').textContent = r.who;
    const ps = el.querySelector('#ps'); ps.textContent = `"${r.s}"`; ps.className = 'bq-push in p' + Math.min(r.p, 4);
    el.querySelector('#ms').hidden = true;
    sl.innerHTML = SL.map(s => `<div class="bq-slot" role="group" aria-label="${s.t}"><b>${s.t}</b><div class="bq-chips">${shuffle(r[s.k].map((c, i) => ({ c, i }))).map(({ c, i }) => `<button class="bq-chip" data-s="${s.k}" data-i="${i}" aria-pressed="false">${esc(c[0])}</button>`).join('')}</div></div>`).join('');
    sl.querySelectorAll('.bq-chip').forEach(b => b.onclick = () => {
      if (!live) return;
      sl.querySelectorAll(`.bq-chip[data-s="${b.dataset.s}"]`).forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); pick[b.dataset.s] = +b.dataset.i; SFX.card && SFX.card();
      sayB.disabled = SL.some(s => pick[s.k] == null);
    });
    F.say(`칸마다 칩 하나씩 골라 ${SEC}초 안에 말해요`);
    const sayB = F.button('이렇게 말하기', () => speak(false)); sayB.disabled = true;
    A.timer(SEC, () => speak(true));
  };
  const speak = late => {
    if (!live) return; live = false; A.stop(); F.act.innerHTML = '';
    const r = T[k]; let good = 0, why = '';
    SL.forEach(s => {
      const i = pick[s.k], c = i == null ? null : r[s.k][i];
      sl.querySelectorAll(`.bq-chip[data-s="${s.k}"]`).forEach(b => { b.disabled = true; const cc = r[s.k][+b.dataset.i]; if (cc[1]) b.classList.add('right'); else if (+b.dataset.i === i) b.classList.add('miss'); });
      if (c && c[1]) good++; else { wrong.push(`t${k + 1}-${s.k}`); if (!why) why = c ? c[2] : `${s.t} 칸을 고르지 못했어요`; }
    });
    score += good;
    const words = SL.map(s => pick[s.k] == null ? '' : r[s.k][pick[s.k]][0]).filter(Boolean);
    const ms = el.querySelector('#ms'); ms.hidden = !words.length; ms.textContent = words.join(' ');
    const all = good === SL.length;
    pr = Math.max(5, pr + (all ? -35 : 15 - good * 5)); press();
    buzz(all);
    F.say(all ? (r.p >= 3 ? '압박이 세져도 거절 회로가 버텼어요!' : '분명한 거절! 압박이 줄었어요') : `${late ? '시간이 다 됐어요. ' : ''}${why}`, all);
    k++; elFill(F, k);
    F.button(k < T.length ? '다음 권유' : '정리하기', turn);
  };
  const end = () => {
    const miss = s => wrong.some(w => w.endsWith('-' + s));
    F.say('');
    keyCard(F, {
      title: E ? '거절 두 단계' : '거절 3단 콤보',
      points: [
        { i: '분명한 한마디', t: E ? '"싫어요, 안 마셔요." 짧고 분명하게' : '"아니, 안 마셔." 애매하게 미루지 않아요', miss: miss('a') },
        ...(E ? [] : [{ i: '이유·대안', t: '"내일 경기 있어", "대신 떡볶이 먹자"처럼 다른 길을 내밀어요', miss: miss('b') }]),
        { i: '행동', t: '잔을 받지 않고, 압박이 세지면 자리를 떠나요', miss: miss('c') },
        { i: '도움', t: E ? '계속 권하면 어른에게 알려요' : '협박하거나 괴롭히면 선생님께 알려요. 청소년상담 1388', miss: false },
      ],
      note: `점수 ${score} / ${T.length * SL.length}`, next: '캠프의 밤으로', four: true,
    }, () => done({ score, max: T.length * SL.length, wrong, skipEnd: true }));
  };
  startPad(F, '거절 회로 조립', `권유 ${T.length}번, 점점 세져요. 칸마다 칩 하나씩 골라 ${SEC}초 안에 "이렇게 말하기"를 눌러요.`, turn);
}

// ---- 미션 D. 미끼 문구 형광펜: 메시지 속 미끼 문구만 눌러 칠해요. 괜찮은 말을 칠하면 점수가 줄어요. ----
const BQ_LURES = [
  { id: 'study', from: '오픈채팅 「기말 대비방」 낯선 계정', lv: 'mh', seg: [
    ['기말고사 3주 남았죠?'], ['먹기만 하면 밤새 집중되는 약 있어요', 'ex', '먹기만 하면 성적이 오르는 약은 없어요. 과장된 말이에요'],
    ['처방전 없이 구해 드려요', 'rx', '처방이 필요한 약을 처방 없이 파는 것은 불법이고, 마약류일 수도 있어요'], ['부모님 모르게 비밀 택배로', 'secret', '숨기라는 말은 위험 신호예요'], ['궁금한 건 물어보세요'] ] },
  { id: 'diet', from: 'SNS 광고', lv: 'mh', seg: [
    ['한 달에 10kg 쏙!', 'ex', '빠르게 많이 빠진다는 말은 과장 광고예요'], ['해외 직구 다이어트약', 'unk', '해외 직구 약은 무엇이 들었는지 알 수 없어요. 금지 성분이 들어 있을 수 있어요'],
    ['병원 안 가도 OK', 'rx', '어떤 다이어트약은 마약류로 관리돼요. 의사 진료와 처방이 꼭 필요해요'], ['오늘 밤 12시까지만 반값', 'rush', '서두르게 만들어 생각할 틈을 빼앗아요'], ['봄 신상 운동복도 보러 오세요'] ] },
  { id: 'drink', from: { e: '학원 앞 모르는 어른', m: '학원 앞에서 받은 쪽지' }, seg: [
    ['학생 여러분 안녕하세요!'], [{ e: '머리가 좋아지는 음료 공짜로 마셔 봐요', m: '기억력 쑥쑥 집중력 음료 무료 시음' }, 'ex', '마시기만 하면 머리가 좋아지는 음료는 없어요. 모르는 사람이 주는 음료는 마시지 않아요'],
    ['그 자리에서 바로 마셔야 해요', 'rush', '바로 마시라고 서두르게 하는 것은 미끼예요'], ['부모님 전화번호를 적어 주세요', 'info', '모르는 사람에게 가족 연락처를 알려 주지 않아요'], ['오늘 날씨가 춥네요'] ] },
  { id: 'jelly', from: '놀이터에서 만난 모르는 언니', lv: 'e', seg: [
    ['놀이터에 친구들이 많네'], ['이 젤리 먹으면 키가 쑥쑥 커', 'ex', '먹기만 하면 키가 크는 젤리는 없어요'], ['엄마한테는 비밀이야', 'secret', '"비밀로 해"는 바로 어른에게 알려야 하는 말이에요'], ['공짜로 줄게', 'free', '모르는 사람이 공짜로 주는 것은 받지 않아요'] ] },
  { id: 'mood', from: { e: '동네 형', m: '친구가 보낸 메시지' }, seg: [
    [{ e: '오늘 축구 할래?', m: '주말에 같이 놀래?' }], [{ e: '어른 사탕인데 먹으면 기분이 엄청 좋아져', m: '기분이 붕 뜨는 젤리 구했어' }, 'mood', '기분을 바꾼다는 출처 모를 사탕·젤리는 마약류일 수 있어요'],
    ['딱 한 번은 괜찮대', 'once', '"한 번"이 다시 찾게 만드는 시작이 될 수 있어요'], ['친구 데려오면 공짜', 'free', '친구를 데려오게 해서 퍼뜨리려는 미끼예요', 'mh'], ['아무한테도 말하지 마', 'secret', '비밀로 하라는 말은 위험 신호예요'] ] },
  { id: 'coin', from: '「집중 젤리」 판매 계정', lv: 'h', seg: [
    ['수험생 응원합니다'], ['시험 전 집중 젤리, 효과 보장', 'ex', '효과를 "보장"하는 약이나 젤리는 과장이에요'], ['결제는 코인으로만', 'secret', '추적을 피하려는 결제는 불법 거래 신호예요'],
    ['대화방은 24시간 뒤 자동 삭제', 'secret', '기록을 지우려는 것도 불법 거래 신호예요'], ['성분은 묻지 마세요', 'unk', '무엇이 들었는지 숨기는 것은 가장 위험한 신호예요'] ] },
];
const BQ_LURE_CASES = [
  { id: 'l1', tag: '학원 앞', q: { e: '학원 앞에서 모르는 어른이 "머리 좋아지는 음료"라며 공짜로 마셔 보래요.', m: '학원 앞에서 모르는 어른이 "집중력 음료 무료 시음"이라며 음료를 건네요.' }, opts: [
    { t: '받지 않고 자리를 떠나 부모님이나 선생님께 알려요', ok: true, why: '모르는 사람이 주는 음료는 마시지 않아요. 이상하면 어른과 함께 112에 신고해요.' },
    { t: '공짜니까 마셔 봐요', why: '무엇이 들었는지 몰라요. 공짜는 미끼일 수 있어요.' },
    { t: '가방에 넣었다가 나중에 마셔요', why: '받지도 마시지도 않아요.' },
  ] },
  { id: 'l2', lv: 'mh', who: '친구', q: '오픈채팅에서 산 "공부약"을 먹은 친구가 가슴이 두근거리고 식은땀을 흘려요.', opts: [
    { t: '바로 선생님께 알리고 119에 전화해요', ok: true, why: '혼날 걱정보다 몸이 먼저예요. 무엇을 먹었는지 함께 알려요.' },
    { t: '혼날까 봐 비밀로 해 줘요', why: '숨기면 치료가 늦어져요.' },
    { t: '물을 많이 마시고 자라고 해요', why: '증상이 있으면 바로 어른과 119예요.' },
  ] },
  { id: 'l3', lv: 'mh', who: '친구', q: '"다이어트약을 끊고 싶은데 자꾸 생각나"라고 친구가 털어놓아요.', opts: [
    { t: '"1342에서 24시간 상담받을 수 있대. 보건 선생님께도 같이 가자"', ok: true, why: '마약류 중독 상담 1342는 24시간 열려 있어요. 의지만의 문제가 아니라 도움이 필요해요.' },
    { t: '"의지가 약해서 그래"', why: '의존은 혼자 이기기 어려워요. 도움을 받아요.' },
    { t: '"조금씩만 먹어"', why: '처방 없이 먹는 약은 줄여 먹는 것도 위험해요. 상담을 받아요.' },
  ] },
  { id: 'l4', lv: 'e', q: '모르는 사람이 준 사탕을 먹은 동생이 어지럽대요.', opts: [
    { t: '바로 어른에게 알리고 119에 전화해요', ok: true, why: '무엇을 먹었는지 모를 때는 바로 어른과 119예요.' },
    { t: '좀 쉬면 괜찮겠지 하고 둬요', why: '증상은 갑자기 나빠질 수 있어요.' },
    { t: '혼날까 봐 숨겨요', why: '숨기면 치료가 늦어져요.' },
  ] },
  { id: 'l5', lv: 'e', who: '친구', q: '친구가 "기분 좋아지는 사탕"을 같이 먹자며 비밀로 하래요.', opts: [
    { t: '먹지 않고 믿을 어른에게 말해요', ok: true, why: '비밀로 하라는 것은 어른에게 알려야 한다는 신호예요.' },
    { t: '친구니까 같이 먹어요', why: '친구 몸도 내 몸도 소중해요.' },
    { t: '비밀을 지켜 줘요', why: '위험한 비밀은 지키지 않아도 돼요.' },
  ] },
];
function bqLure(el, done, ctx) {
  if (typeof dpOn === 'function' && dpOn() && typeof dpLureRound === 'function') return dpLureRound(el, done, ctx);
  const M = pickLv(BQ_LURES).map(m => Object.assign({}, m, { seg: m.seg.filter(s => !s[3] || s[3].includes(lv())) }));
  let k = 0, score = 0, max = 0, live = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit bq-lure">
      <div class="bq-pen" aria-hidden="true"><i></i><b>형광펜</b></div>
      <div class="bq-msg" id="mg"></div>
      <ul class="bq-why" id="wy" hidden></ul>
    </div>`, elDots(M.length));
  const mg = el.querySelector('#mg'), wy = el.querySelector('#wy');
  const show = () => {
    if (k >= M.length) return cases();
    const m = M[k]; live = true; wy.hidden = true; wy.innerHTML = '';
    mg.className = 'bq-msg in';
    mg.innerHTML = `<p class="bq-from"><small>메시지 ${k + 1} / ${M.length}</small><b>${esc(byLv(m.from))}</b></p><p class="bq-text">${m.seg.map((s, i) => `<button class="bq-seg" data-i="${i}" aria-pressed="false">${esc(byLv(s[0]))}</button>`).join(' ')}</p>`;
    mg.querySelectorAll('.bq-seg').forEach(b => b.onclick = () => { if (!live) return; const on = b.classList.toggle('hl'); b.setAttribute('aria-pressed', on); SFX.card && SFX.card(); });
    F.say('마음을 흔드는 미끼 문구만 눌러 칠해요. 다시 누르면 지워져요');
    F.button('다 칠했어요', check);
  };
  const check = () => {
    if (!live) return; live = false; F.act.innerHTML = '';
    const m = M[k]; let hit = 0, fa = 0, n = 0; const notes = [];
    mg.querySelectorAll('.bq-seg').forEach(b => {
      const s = m.seg[+b.dataset.i], hl = b.classList.contains('hl'); b.disabled = true;
      if (s[1]) { n++; if (hl) { hit++; b.classList.add('right'); } else { b.classList.add('missed'); wrong.push(s[1]); } notes.push([hl, s[2]]); }
      else if (hl) { fa++; b.classList.add('miss'); }
    });
    const got = Math.max(0, hit - fa); score += got; max += n;
    if (fa) wrong.push('over');
    wy.hidden = false; wy.innerHTML = notes.map(([h, t]) => `<li class="${h ? 'ok' : 'no'}">${esc(t)}</li>`).join('') + (fa ? `<li class="no">미끼가 아닌 말까지 칠했어요 (−${fa})</li>` : '');
    buzz(got === n);
    F.say(got === n ? `미끼 ${n}개를 모두 찾았어요!` : `미끼 ${n}개 가운데 ${hit}개를 찾았어요${fa ? `, 괜찮은 말 ${fa}개를 칠했어요` : ''}. 점선이 놓친 미끼예요`, got === n);
    k++; elFill(F, k);
    F.button(k < M.length ? '다음 메시지' : '미끼를 받았을 때', show);
  };
  let extra = 0;
  const cases = () => { F.act.innerHTML = ''; mg.innerHTML = ''; wy.hidden = true; caseWave(F, { title: '미끼를 받았을 때', skin: 'paper', say: '진짜로 미끼가 왔어요. 알맞게 골라요', cases: BQ_LURE_CASES }, w => {
    score += w.score; wrong.push(...w.wrong); extra = w.max; end();
  }); };
  const end = () => {
    const has = (...t) => t.some(x => wrong.includes(x));
    F.say('');
    keyCard(F, {
      title: '미끼 문구 사전',
      points: [
        { i: '과장', t: '"먹기만 하면", "효과 보장", "키가 쑥쑥"은 지나친 말이에요', miss: has('ex', 'mood') },
        { i: lv() === 'e' ? '모르는 것' : '처방 없이', t: lv() === 'e' ? '모르는 사람이 주는 사탕, 젤리, 음료는 먹지 않아요' : '처방이 필요한 약을 처방 없이, 성분을 숨기고 파는 것은 위험해요', miss: has('rx', 'unk', 'free', 'l1', 'l4') },
        { i: '비밀·서두름', t: lv() === 'h' ? '"비밀로 해", "코인으로만", "대화방 자동 삭제"는 불법 거래의 위험 신호예요' : '"비밀로 해", "오늘만", "한 번은 괜찮아"는 위험 신호예요', miss: has('secret', 'rush', 'once', 'info', 'l5') },
        { i: '도움', t: lv() === 'e' ? '먹고 어지러우면 바로 어른과 119' : '마약류 상담 1342(24시간), 위급하면 119, 수상한 판매는 112', miss: has('l2', 'l3') },
      ],
      note: `점수 ${score} / ${max + extra}`, next: '결정의 순간으로', four: true,
    }, () => done({ score, max: max + extra, wrong, skipEnd: true }));
  };
  startPad(F, '미끼 문구 형광펜', `메시지 ${M.length}개. 미끼 문구만 눌러 칠하고 "다 칠했어요"를 눌러요. 괜찮은 말을 칠하면 점수가 줄어요.`, show);
}

// ---- 스테이지 장면 그림: 왼쪽 내 몸 지도(지킬 구역이 빛나요) + 오른쪽 장면 ----
function bqQuestArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const Z = { q1: ['stom', '#f59e0b', '배'], q2: ['lung', '#f472b6', '폐'], q3: ['brain', '#38bdf8', '뇌'], q4: ['heart', '#a855f7', '마음'] }[id] || ['stom', '#f59e0b', '배'];
  const zc = z => (z === Z[0] ? Z[1] : '#e5e7eb');
  const body = `<g transform="translate(14 14)">
    <rect x="-4" y="-4" width="96" height="156" rx="14" fill="#fff" opacity=".7" stroke="${K}" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M22 62 q-12 20 -8 44 M66 62 q12 20 8 44" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/><path d="M22 62 q-12 20 -8 44 M66 62 q12 20 8 44" fill="none" stroke="#ecfccb" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="20" y="52" width="48" height="74" rx="20" fill="#ecfccb" stroke="${K}" stroke-width="3"/>
    <path d="M30 124 v22 M58 124 v22" stroke="${K}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="44" cy="28" r="22" fill="#ecfccb" stroke="${K}" stroke-width="3"/>
    <path d="M32 26 q0-12 12-12 q12 0 12 12 q0 8-12 8 q-12 0-12-8z" fill="${zc('brain')}" stroke="${K}" stroke-width="2"/>
    <ellipse cx="35" cy="74" rx="8" ry="12" fill="${zc('lung')}" stroke="${K}" stroke-width="2"/><ellipse cx="53" cy="74" rx="8" ry="12" fill="${zc('lung')}" stroke="${K}" stroke-width="2"/>
    <path d="M44 100 l-7 -7 a4.5 4.5 0 0 1 7 -6 a4.5 4.5 0 0 1 7 6z" fill="${zc('heart')}" stroke="${K}" stroke-width="2"/>
    <ellipse cx="44" cy="112" rx="12" ry="7" fill="${zc('stom')}" stroke="${K}" stroke-width="2"/>
    <rect x="58" y="-2" width="34" height="20" rx="10" fill="${Z[1]}" stroke="${K}" stroke-width="2.5"/><text x="75" y="12.5" text-anchor="middle" font-family="Jua" font-size="11" fill="${K}">${Z[2]}</text></g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${body}${inner}</svg>`;
  if (id === 'q1') return wrap('#fef3c7', `<rect x="118" y="20" width="120" height="120" rx="8" fill="#fde68a" stroke="${K}" stroke-width="3"/><path d="M118 62 h120 M118 102 h120" stroke="${K}" stroke-width="2.5"/>
    <rect x="128" y="36" width="20" height="24" rx="3" fill="#fb923c" stroke="${K}" stroke-width="2"/><rect x="154" y="40" width="26" height="20" rx="2" fill="#93c5fd" stroke="${K}" stroke-width="2"/><rect x="190" y="34" width="16" height="26" rx="4" fill="#c4b5fd" stroke="${K}" stroke-width="2"/>
    <rect x="132" y="72" width="64" height="40" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="164" y="86" text-anchor="middle" font-family="Jua" font-size="9" fill="${K}">말랑 감기시럽</text><path d="M138 94 h52 M138 101 h40" stroke="#94a3b8" stroke-width="2"/>
    <g transform="translate(186 82)"><circle r="20" fill="#e0f2fe" fill-opacity=".7" stroke="${K}" stroke-width="4"/><path d="M14 14 l22 22" stroke="${K}" stroke-width="7" stroke-linecap="round"/><text y="4" text-anchor="middle" font-family="Jua" font-size="10" fill="#b91c1c">기한</text></g>
    ${P('#65a30d', '', 250, 64, .8)}<rect x="248" y="34" width="62" height="24" rx="12" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="279" y="50" text-anchor="middle" font-family="Jua" font-size="11" fill="${K}">미션 A</text>`,
    '미션 A 배 구역: 몸 지도의 배가 빛나고, 학생이 돋보기로 약 상자의 사용기한을 읽어요');
  if (id === 'q2') return wrap('#fce7f3', `<rect x="110" y="140" width="210" height="40" fill="#d6d3d1"/><path d="M110 140 h210" stroke="${K}" stroke-width="2.5"/>
    <rect x="236" y="40" width="70" height="12" rx="3" fill="#0ea5e9" stroke="${K}" stroke-width="2.5"/><path d="M244 52 v88 M298 52 v88" stroke="${K}" stroke-width="3"/><text x="271" y="49.5" text-anchor="middle" font-family="Jua" font-size="8" fill="#fff">정류장</text>
    ${P('#64748b', '', 262, 72, .7)}<path d="M262 92 q-14 -10 -30 -4 q-14 -18 -34 -6 q-18 -8 -26 8" fill="none" stroke="#94a3b8" stroke-width="10" stroke-linecap="round" opacity=".75"/>
    <g transform="translate(150 74)"><path d="M0 -22 l16 6 v14 q0 16 -16 24 q-16 -8 -16 -24 v-14z" fill="#bbf7d0" stroke="${K}" stroke-width="3"/><path d="M-6 0 l5 5 9 -11" fill="none" stroke="#15803d" stroke-width="3.5" stroke-linecap="round"/></g>
    ${P('#65a30d', '', 124, 86, .66)}<rect x="196" y="16" width="62" height="24" rx="12" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="227" y="32" text-anchor="middle" font-family="Jua" font-size="11" fill="${K}">미션 B</text>`,
    '미션 B 폐 구역: 몸 지도의 폐가 빛나고, 학생이 정류장의 담배 연기를 피해 돌아가요');
  if (id === 'q3') return wrap('#e0f2fe', `<rect x="110" y="122" width="210" height="58" fill="#c7d2fe"/><rect x="140" y="104" width="160" height="16" rx="4" fill="#fde68a" stroke="${K}" stroke-width="2.5"/>
    <rect x="170" y="86" width="12" height="18" rx="2" fill="#fbbf24" stroke="${K}" stroke-width="2"/><rect x="230" y="84" width="14" height="20" rx="2" fill="#f97316" stroke="${K}" stroke-width="2"/>
    ${P('#475569', '', 238, 40, .78)}${P('#65a30d', '', 132, 44, .78)}
    <g transform="translate(218 14)"><rect width="92" height="26" rx="13" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="46" y="17" text-anchor="middle" font-family="Jua" font-size="11" fill="${K}">"한 잔만 마셔 봐"</text></g>
    <g transform="translate(108 14)"><rect width="100" height="26" rx="13" fill="#bbf7d0" stroke="${K}" stroke-width="2.5"/><text x="50" y="17" text-anchor="middle" font-family="Jua" font-size="11" fill="${K}">"아니, 안 마셔!"</text></g>
    <path d="M150 150 h22 v-10 h20 v10 h24 M176 162 h40" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round"/><circle cx="216" cy="150" r="4" fill="#38bdf8"/>`,
    '미션 C 뇌 구역: 몸 지도의 뇌가 빛나고, 학생이 선배의 술 권유에 아니, 안 마셔라고 분명하게 말해요');
  return wrap('#f3e8ff', `<rect x="128" y="22" width="96" height="148" rx="14" fill="#1f1b4d"/><rect x="134" y="32" width="84" height="128" rx="6" fill="#fff"/>
    <rect x="140" y="42" width="72" height="22" rx="6" fill="#ede9fe"/><text x="176" y="57" text-anchor="middle" font-family="Jua" font-size="9" fill="${K}">시험 전 필수템!</text>
    <rect x="140" y="70" width="72" height="14" rx="3" fill="#fde047"/><text x="176" y="80.5" text-anchor="middle" font-family="Jua" font-size="8.5" fill="${K}">처방전 없이 OK</text>
    <rect x="140" y="90" width="72" height="14" rx="3" fill="#fde047"/><text x="176" y="100.5" text-anchor="middle" font-family="Jua" font-size="8.5" fill="${K}">부모님께 비밀</text>
    <path d="M144 114 h60 M144 124 h44" stroke="#cbd5e1" stroke-width="3"/>
    <g transform="translate(230 70) rotate(30)"><rect width="16" height="62" rx="4" fill="#facc15" stroke="${K}" stroke-width="2.5"/><path d="M0 0 l8 -14 l8 14z" fill="#fde047" stroke="${K}" stroke-width="2.5"/></g>
    <g transform="translate(262 120)"><rect width="50" height="32" rx="8" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="25" y="15" text-anchor="middle" font-family="Jua" font-size="12" fill="#7c3aed">1342</text><text x="25" y="27" text-anchor="middle" font-family="Jua" font-size="7.5" fill="${K}">24시간 상담</text></g>
    <rect x="250" y="16" width="62" height="24" rx="12" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="281" y="32" text-anchor="middle" font-family="Jua" font-size="11" fill="${K}">미션 D</text>`,
    '미션 D 마음 구역: 몸 지도의 마음이 빛나고, 휴대전화 속 미끼 문구에 형광펜이 칠해져 있어요. 옆에 마약류 상담 1342가 있어요');
}
