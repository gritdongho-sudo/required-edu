// 약물·흡연·음주 예방관: 우리 집 약장 정리 -> 광고 속 진실 긁기 -> 권유 거절 작전. 한 화면 무대와 단계별 핵심 카드.
// 상담: 마약류 중독 상담 1342(식품의약품안전처, 24시간), 금연상담전화 1544-9030(보건복지부). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'drug', title: '내 몸 지킴 작전', topic: '약물 오남용·마약류, 흡연·음주 예방', color: '#65a30d', cs: '#3f6212', mark: '몸',
  genre: '약장 정리, 긁는 카드, 거절 대화 시뮬레이션',
  summary: '집 약장에서 먹어도 되는 약과 안 되는 것을 가리고, 전자담배와 술 광고 속 진실을 긁어 보고, 권유를 거절해요.',
  story: {
    e: '감기 기운이 있는 하늘이가 집 약장을 열었어요. 동네에서는 달콤한 향 광고도 보이고, 캠프에서는 동네 형이 이상한 걸 권해요. 내 몸을 지키는 작전을 시작해요.',
    m: '시험 기간, 하늘이는 "공부 잘되는 약" 이야기를 들었어요. 편의점 앞 광고, 수련회 밤의 권유까지. 내 몸을 지키는 선택을 하나씩 해 봐요.',
    h: '수능을 앞둔 하늘이 주변에 "집중력 약", 과일향 전자담배, 술자리 권유가 다가와요. 정보를 따져 보고, 분명하게 거절하는 작전을 짜요.',
  },
  go: '작전 시작',
  badge: '내 몸 지킴이',
  help: ['1342', '1544-9030', '1388', '119'],
  stages: [
    { id: 'cabinet', label: '약장 정리', title: '우리 집 약장', what: '약장 속 약과 먹을거리를 하나씩 보고, 먹어도 되는지, 어른에게 알릴지, 반납할지 골라요.',
      run(el, done, ctx) { drCabinet(el, done, ctx); } },
    { id: 'ads', label: '진실 긁기', title: '광고 속 진실', what: '광고 문구가 맞는지 먼저 골라 보고, 카드를 긁어 진실을 확인해요.',
      run(el, done, ctx) { drScratch(el, done, ctx); } },
    { id: 'refuse', label: '거절 작전', title: '캠프의 밤', what: '권유가 올 때마다 거절 카드를 골라 압박을 이겨 내요.',
      run(el, done, ctx) { drRefuse(el, done, ctx); } },
  ],
  reflect: {
    e: '누가 약이나 담배, 술을 권하면 나는 뭐라고 말할지 오늘 배운 거절 방법으로 써 보세요.',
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
  const end = () => {
    F.say('');
    keyCard(F, {
      title: '약을 안전하게',
      points: [
        { i: '내 약만', t: '처방약은 그 사람에게 맞춘 약이에요. 남의 약은 먹지 않아요', miss: wrong.includes('sis') },
        { i: '양과 때', t: '의사, 약사, 설명서가 알려 준 양과 때를 지켜요', miss: wrong.includes('mine') || wrong.includes('cold') },
        { i: '수상한 것', t: lv() === 'e' ? '모르는 사람이 준 먹을거리는 먹지 않고 어른에게 알려요' : '"공부약", "살 빠지는 젤리"처럼 출처 모를 약은 먹지 않고 알려요', miss: ['study', 'jelly', 'candy'].some(w => wrong.includes(w)) },
        { i: '반납', t: '다 쓴 약이나 기한 지난 약은 폐의약품 수거함으로', miss: wrong.includes('old') },
      ],
      note: `점수 ${score} / ${items.length}`, next: '광고 속 진실로', four: true,
    }, () => done({ score, max: items.length, wrong, skipEnd: true }));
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
  el.querySelectorAll('.dr-coat').forEach(b => b.onclick = () => {
    const i = +b.dataset.c; rub[i] = (rub[i] || 0) + 1;
    b.style.setProperty('--o', (1 - rub[i] / 3).toFixed(2)); b.classList.add('rub');
    if (rub[i] < 3) return;
    const card = b.closest('.dr-card'); b.hidden = true; card.querySelector('.dr-truth').hidden = false; card.classList.add('shown');
    fin++; elFill(F, fin); F.say(cards[i].ex, cards[i].ok || null);
    if (fin === cards.length) later(el, 1600, end);
  });
  const end = () => {
    F.say('');
    keyCard(F, {
      title: '광고와 소문 따져 보기',
      points: [
        { i: '향과 디자인', t: '달콤한 향, 예쁜 모양은 거부감을 줄이려는 장치예요' },
        { i: '한 번', t: '"한 번은 괜찮아"가 가장 흔한 시작이에요' },
        { i: '법', t: '청소년에게 술과 담배를 파는 것은 금지예요. 자라는 몸을 지키려는 약속이에요' },
        { i: '도움', t: '끊고 싶다면 금연상담전화 1544-9030, 마약류 상담 1342(24시간)' },
      ],
      note: `점수 ${score} / ${cards.length}`, next: '캠프의 밤으로', four: true,
    }, () => done({ score, max: cards.length, wrong, skipEnd: true }));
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
