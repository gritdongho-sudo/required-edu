// 약물·흡연·음주 예방관: 우리 집 약장 정리 -> 광고 속 진실 긁기 -> 권유 거절 작전. 한 화면 무대와 단계별 핵심 카드.
// 상담: 마약류 중독 상담 1342(식품의약품안전처, 24시간), 금연상담전화 1544-9030(보건복지부). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'drug', title: '내 몸 지킴 작전', topic: '약물 오남용·마약류, 흡연·음주 예방', color: '#65a30d', cs: '#3f6212', mark: '몸',
  genre: '비법 카드와 6라운드: 약장 정리, 편의점 돋보기, 진실 긁기, 캠프의 밤, 약 시간표, 결정의 순간',
  summary: '집 약장에서 먹어도 되는 약과 안 되는 것을 가리고, 전자담배와 술 광고 속 진실을 긁어 보고, 권유를 거절해요.',
  story: {
    e: '감기 기운이 있는 하늘이가 집 약장을 열었어요. 동네에서는 달콤한 향 광고도 보이고, 캠프에서는 동네 형이 이상한 걸 권해요. 내 몸을 지키는 작전을 시작해요.',
    m: '시험 기간, 하늘이는 "공부 잘되는 약" 이야기를 들었어요. 편의점 앞 광고, 수련회 밤의 권유까지. 내 몸을 지키는 선택을 하나씩 해 봐요.',
    h: '수능을 앞둔 하늘이 주변에 "집중력 약", 과일향 전자담배, 술자리 권유가 다가와요. 정보를 따져 보고, 분명하게 거절하는 작전을 짜요.',
  },
  go: '작전 시작',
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
    { id: 'hunt', label: '편의점 돋보기', title: '편의점 돋보기', what: '편의점에서 청소년 건강을 해치는 것을 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { drHunt(el, done, ctx); } },
    { id: 'ads', label: '진실 긁기', title: '광고 속 진실', what: '광고 문구가 맞는지 먼저 골라 보고, 카드를 긁어 진실을 확인해요.',
      run(el, done, ctx) { drScratch(el, done, ctx); } },
    { id: 'pop', label: '캠프의 밤', title: '캠프의 밤: 권유 막기', what: '여기저기서 들리는 권유를 시간 안에 눌러 거절해요. 좋은 제안을 누르면 하트가 줄어요.',
      run(el, done, ctx) { drPop(el, done, ctx); } },
    { id: 'pill', label: '약 시간표', title: '약 먹을 시간 맞추기', what: '하루가 흘러가요. 약봉투에 적힌 때에 맞춰 알맞은 행동을 눌러요.',
      run(el, done, ctx) { drTime(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 하늘이의 한 달', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, DRUG_DC); } },
  ],
  reflect: {
    e: '누가 약이나 담배, 술을 권하면 뭐라고 말할까요? 오늘 배운 거절 방법으로 써 보세요.',
    m: '"한 번은 괜찮아"라는 말이 왜 위험한지, 오늘 긁어 본 진실과 함께 써 보세요.',
    h: '처방 없이 먹는 "집중력 약"이나 전자담배를 친구가 권할 때, 정보와 거절 기술을 함께 써서 내 대답을 적어 보세요.',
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
  const ACT = { take: '설명대로 먹어도 돼요', tell: '먹지 않고 어른에게 알려요', ret: '약국·보건소 수거함에 가져가요' };
  const HINT = { take: '이건 먹으면 안 되는 것이에요', tell: '이건 정해진 대로 쓰면 되는 약이에요', ret: '버리기 전에 생각해 봐요. 이건 지금 먹으면 안 되는 것이에요' };
  const items = pickLv([
    { id: 'mine', k: 'bottle', n: '처방약 · 김하늘(나)', a: 'take', why: '내 처방약은 의사, 약사가 알려 준 양과 때에 맞춰 먹어요' },
    { id: 'sis', k: 'box', n: '처방약 · 김바다(언니)', a: 'tell', why: '처방약은 그 사람 몸과 증상에 맞춘 약이에요. 비슷하게 아파도 남의 약은 먹지 않아요' },
    { id: 'old', k: 'bottle', n: '유통기한 지난 감기약', a: 'ret', why: '유통기한이 지난 약은 먹지 않고, 약국이나 보건소 같은 폐의약품 수거함에 가져가요' },
    { id: 'study', k: 'pill', n: '친구가 준 "공부 잘되는 약"', a: 'tell', why: '처방 없이 먹는 집중력 약은 몸에 위험하고 법에 어긋날 수 있어요', lv: 'mh' },
    { id: 'jelly', k: 'pouch', n: 'SNS에서 산 "살 빠지는 젤리"', a: 'tell', why: '어디서 만들었는지 모르는 제품에는 위험한 성분이 들어 있을 수 있어요', lv: 'mh' },
    { id: 'candy', k: 'candy', n: '모르는 사람이 준 사탕', a: 'tell', why: '모르는 사람이 준 먹을거리는 먹지 않고 어른에게 알려요', lv: 'e' },
    { id: 'cold', k: 'box', n: '어린이 감기약 (어른과 함께)', a: 'take', why: '어른과 함께 설명서의 양과 때를 지켜 먹어요', lv: 'e' },
  ]);
  let open = false, cnt = 0, score = 0; const wrong = [];
  const F = elFrame(el, `<div class="el-fit dr-bath">
      <div class="dr-tile" aria-hidden="true"></div>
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
      note: `점수 ${score} / ${items.length + extra} · 삼켰거나 쓰러지면 바로 119에 전화해요`, next: '편의점 돋보기로', four: true,
    }, () => done({ score, max: items.length + extra, wrong, skipEnd: true }));
  };
}

function drScratch(el, done, ctx) {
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
      note: `점수 ${score} / ${cards.length + extra}`, next: '캠프의 밤으로', four: true,
    }, () => done({ score, max: cards.length + extra, wrong, skipEnd: true }));
  };
}

function drRefuse(el, done, ctx) {
  const R = pickLv([
    { tag: 'clear', who: 'sr', s: byLv({ e: '이거 한 번 마셔 봐. 어른 음료야', m: '이거 한 번만 마셔 봐. 다들 하잖아' }), opts: [
      { t: '"아니, 난 안 마실래." 눈을 보고 분명하게 말한다', ok: true, why: '짧고 분명한 거절이 가장 힘이 세요' },
      { t: '"음... 그럼 한 모금만"', why: '한 모금이 다음 권유를 더 쉽게 만들어요' },
      { t: '아무 말 없이 웃기만 한다', why: '웃기만 하면 좋다는 뜻으로 받아들이기 쉬워요' }] },
    { tag: 'alt', who: 'sr', s: '겁쟁이냐? 안 하면 우리랑 못 놀아', opts: [
      { t: '"그래도 안 해. 대신 컵라면 먹자" 다른 걸 제안한다', ok: true, why: '거절하면서 다른 놀거리를 내밀면 분위기도 지켜요' },
      { t: '분위기 깨기 싫어서 받는다', why: '분위기보다 내 몸이 먼저예요' },
      { t: '화를 내며 욕을 한다', why: '다툼이 커질 수 있어요. 차분하고 분명하게 말해요' }] },
    { tag: 'leave', who: 'sr', s: '(전자담배를 내밀며) 아무도 모를 거야. 비밀로 해 줄게', lv: 'mh', opts: [
      { t: '"싫어. 나 먼저 갈게." 자리를 떠난다', ok: true, why: '계속 권하면 그 자리를 떠나는 것도 좋은 거절이에요' },
      { t: '비밀이라니까 한 번 해 본다', why: '"비밀로 해 줄게"가 바로 위험 신호예요' },
      { t: '일단 받아서 주머니에 넣어 둔다', why: '받아 두면 다음에 쓰게 되기 쉬워요. 받지 않아요' }] },
    { tag: 'emerg', who: 'fr', s: byLv({ e: '모르는 사람이 준 사탕을 먹은 준호가 어지럽다며 쓰러졌어요. 불러도 대답이 없어요', m: '술을 마신 준호가 쓰러져 불러도 대답이 없어요' }), opts: [
      { t: '바로 어른을 부르고 119에 신고한다', ok: true, why: '불러도 깨지 않으면 위험해요. 혼날 걱정보다 생명이 먼저예요' },
      { t: '혼날까 봐 그냥 재운다', why: '의식이 없으면 숨이 막힐 수 있어요. 바로 어른과 119' },
      { t: '억지로 물을 마시게 한다', why: '의식이 없을 때 억지로 먹이면 숨이 막힐 수 있어요' }] },
  ]);
  let k = 0, score = 0, pr = 60; const wrong = [];
  const F = elFrame(el, `<div class="el-fit dr-camp">
      <div class="dr-stars" aria-hidden="true"></div><div class="dr-tent" aria-hidden="true"></div><div class="dr-fire" aria-hidden="true"><i></i></div>
      <div class="dr-meter" aria-hidden="true"><small>압박</small><i><b id="pr"></b></i></div>
      <div class="dr-p me"><span>${person('#65a30d')}</span><b>나</b></div>
      <div class="dr-p sr"><span>${person('#475569', 'phone')}</span><b>${lv() === 'e' ? '동네 형' : '선배'}</b></div>
      <div class="dr-p fr"><span>${person('#f59e0b')}</span><b>준호</b></div>
      <p class="dr-bub" id="bb" hidden></p>
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, elDots(R.length));
  const pk = el.querySelector('#pk'), bb = el.querySelector('#bb');
  const meter = () => { const b = el.querySelector('#pr'); b.style.width = pr + '%'; b.classList.toggle('low', pr < 35); };
  meter();
  const round = () => {
    const r = R[k];
    bb.hidden = false; bb.className = 'dr-bub at-' + r.who; bb.textContent = r.who === 'fr' ? r.s : `"${r.s}"`;
    if (r.who === 'fr') el.querySelector('.dr-p.fr').classList.add('down');
    F.say(r.who === 'fr' ? '위급한 상황이에요. 어떻게 할까요?' : '거절 카드를 골라요');
    later(el, 700, () => pickAsk(F, pk, r.who === 'fr' ? '어떻게 할까요?' : '뭐라고 할까요?',
      r.opts.map(o => Object.assign({}, o, { onWrong: () => { pr = Math.min(100, pr + 15); meter(); } })), first => {
        if (first) score++; else wrong.push(r.tag);
        pr = Math.max(5, pr - 25); meter(); k++; elFill(F, k);
        later(el, 1300, () => k < R.length ? round() : end());
      }));
  };
  F.say('캠프의 밤, 모닥불 앞이에요');
  later(el, 900, round);
  const end = () => {
    bb.hidden = true; F.say('내 몸과 친구를 지켜 냈어요', true);
    const max = R.length;
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '흔들리지 않는 지킴이' }, { grade: 'A', title: '믿음직한 지킴이' }, { grade: 'B', title: '한 번 더 연습할 지킴이' }, { grade: 'C', title: '다시 작전을 짤 지킴이' }]);
    later(el, 1000, () => {
      F.say('');
      keyCard(F, {
        title: '거절 작전',
        points: [
          { i: '분명하게', t: '"아니, 안 해." 짧게, 눈을 보고, 이유는 길게 말하지 않아도 돼요', miss: wrong.includes('clear') },
          { i: '대신', t: '다른 놀거리를 내밀거나, 계속 권하면 자리를 떠나요', miss: wrong.includes('alt') || wrong.includes('leave') },
          { i: '위급할 때', t: '불러도 깨지 않으면 바로 어른과 119', miss: wrong.includes('emerg') },
        ],
        note: `점수 ${score} / ${max}`, next: '결말 보기',
      }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
    });
  };
}

// ---- 라운드를 늘린 부분: 편의점 돋보기, 권유 막기, 결정의 순간 ----
function drHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#f7fee7"/><rect x="0" y="0" width="400" height="30" fill="#65a30d"/><text x="200" y="21" text-anchor="middle" font-family="Jua" font-size="13" fill="#fff">가상마트 편의점</text>
    <rect y="176" width="400" height="74" fill="#e5e7eb"/><path d="M0 176h400" stroke="#9ca3af" stroke-width="3"/>
    <g fill="#fff" stroke="${K}" stroke-width="2.5"><rect x="12" y="40" width="150" height="120" rx="4"/><rect x="240" y="40" width="150" height="120" rx="4"/></g><path d="M12 80h150M12 120h150M240 80h150M240 120h150" stroke="${K}" stroke-width="2"/>`;
  const O = [
    { id: 'candy', x: 18, y: 44, w: 70, h: 34, label: '알록달록 과일 상자', art: `<g><rect x="22" y="50" width="24" height="26" rx="3" fill="#f472b6" stroke="${K}" stroke-width="1.5"/><rect x="50" y="50" width="24" height="26" rx="3" fill="#a78bfa" stroke="${K}" stroke-width="1.5"/><text x="48" y="48" text-anchor="middle" font-family="Jua" font-size="6.2" fill="#be185d">딸기향 전자담배</text></g>` },
    { id: 'sign', x: 96, y: 40, w: 64, h: 40, label: '계산대 뒤 표지', art: `<g>${huSign(98, 44, 60, 32, '#fee2e2', [['19세 미만', 6.5, '#b91c1c'], ['판매 금지', 7, '#b91c1c']], { center: true })}<rect x="104" y="40" width="48" height="30" rx="3" fill="#fbbf24" stroke="${K}" stroke-width="2" transform="rotate(-6 128 55)"/><text x="128" y="58" text-anchor="middle" font-family="Jua" font-size="6.5" fill="${K}" transform="rotate(-6 128 55)">행사 포스터</text></g>` },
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
    intro: '편의점 곳곳에 청소년 건강을 해치는 것 5가지가 숨어 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.',
    say: '건강을 해치는 것을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '광고 속 진실로',
  });
}

function drPop(el, done, ctx) {
  popRush(el, done, ctx, {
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
    intro: { e: '수련회 밤, 여기저기서 말이 들려와요. 술, 담배, 약을 권하는 말은 사라지기 전에 눌러서 거절해요. 좋은 제안은 그냥 둬요. 좋은 제안을 누르거나 권하는 말을 놓치면 하트가 줄어요.', m: '수련회 밤, 여기저기서 말이 들려와요. 술, 담배, 약을 권하는 말은 사라지기 전에 눌러 거절하고, 좋은 제안은 그냥 둬요. 좋은 제안을 누르거나 권유를 놓치면 하트가 줄어요.' },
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
    cls: 'tm-drug', pop: '시간 딱!',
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
    intro: { e: '하루가 흘러가요. 표시가 초록 칸에 있을 때 약봉투에 적힌 행동을 눌러요. 틀리면 하트가 줄어요.', m: '시간 막대 위 표시가 하루를 따라 움직여요. 약봉투와 설명서에 맞는 때에 알맞은 행동을 눌러요(숫자 키도 돼요). 틀리거나 때를 놓치면 하트가 줄어요.' },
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
    next: '결정의 순간으로',
  });
}
