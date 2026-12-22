// 가정폭력·아동학대 예방관: 하루 장면에서 신호 찾기 -> 쪽지 답장 -> 도움 지도. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'family', title: '안전한 집 신호', topic: '가정폭력·아동학대 예방', color: '#ec4899', cs: '#be185d', mark: '집',
  genre: '비법 카드와 6라운드: 교실 돋보기, 비밀 가르기, 쪽지 답장, 도움 지도, 도움 청할 때, 결정의 순간',
  summary: '친구의 하루에서 걱정 신호를 찾고, 쪽지에 답장하고, 상황에 맞는 도움 창구로 이어요.',
  story: {
    e: '가상초등학교 4학년 1반 하린이가 요즘 조금 달라 보여요. 하린이의 하루에서 걱정 신호를 찾아요. 쪽지에 답장하고, 도와줄 어른에게 이어 줘요.',
    m: '가상중학교 2학년 3반 하린이가 요즘 달라 보여요. 하린이의 하루에서 걱정 신호를 찾고, 하린이가 건넨 쪽지에 답장하고, 상황에 맞는 도움 창구로 이어 줘요.',
  },
  go: '아침 교실로',
  badge: '안전 신호 지킴이',
  help: ['112', '1388', '1366', 'wee'],
  cards: [
    { t: '아동학대란', b: { e: '때리는 것만 학대가 아니에요. 겁주거나 무시하는 말도 아이를 해쳐요. 밥과 보살핌을 주지 않는 것도 학대예요. 집에서 어른끼리 때리는 모습을 보게 하는 것도 그래요.', m: '때리는 것만이 아니에요. 겁주고 무시하는 말, 밥과 보살핌을 주지 않는 것, 집안 폭력을 보게 하는 것도 아이를 해치는 일이에요.' } },
    { t: '내 탓이 아니에요', b: '맞을 만한 잘못은 없어요. 어른이 아이를 해치는 것은 어른의 잘못이에요.' },
    { t: '지킬 비밀, 알릴 비밀', b: '기쁜 비밀은 지켜 줘요. 누군가 다치거나 위험한 비밀은 "비밀로 해 줘"라고 해도 믿을 어른에게 알려요.' },
    { t: '도움 창구', b: { e: '지금 위험하면 112, 마음이 힘들면 1388, 학교에서는 담임·상담 선생님이 도와줘요.', m: '지금 위험하면 112, 이야기할 곳은 1388, 가족 안의 폭력 상담은 1366(24시간). 학교에서는 담임·상담 선생님이 도와줘요.' } },
  ],
  stages: [
    { id: 'hunt', label: '교실 돋보기', title: '하린이 자리 돋보기', what: '하린이 자리에서 걱정 신호를 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { familyHunt(el, done, ctx); } },
    { id: 'sort', label: '비밀 가르기', title: '비밀 가르기 게임', what: '친구의 비밀이 한 장씩 와요. 시간 안에 알릴 비밀은 왼쪽, 지켜도 되는 비밀은 오른쪽으로 보내요.',
      run(el, done, ctx) { familySort(el, done, ctx); } },
    { id: 'note', label: '쪽지 답장', title: '하린이가 건넨 쪽지', what: '쪽지의 빈칸마다 알맞은 말을 붙여 답장을 완성해요.',
      run(el, done, ctx) { familyNote(el, done, ctx); } },
    { id: 'map', label: '도움 지도', title: '누구에게 알릴까요?', what: '상황 카드를 보고 동네 지도에서 알맞은 곳을 눌러요.',
      run(el, done, ctx) { familyMap(el, done, ctx); } },
    { id: 'time', label: '도움 청할 때', title: '도움을 청하는 때', what: '하린이와 보내는 며칠이 흘러가요. 알맞은 때에 알맞은 행동을 눌러 하린이를 도움으로 이어요.',
      run(el, done, ctx) { fmTime(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 하린이와 일주일', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, FAMILY_DC); } },
  ],
  reflect: {
    e: '친구가 "집에 가기 무서워"라고 말하면 나는 어떻게 할지 한 가지 써 보세요.',
    m: '친구가 집에서 겪는 일을 털어놓으며 비밀로 해 달라고 할 때, 왜 어른에게 알려야 하는지 써 보세요.',
    h: '가정 안의 폭력이 "남의 집 일"이 아닌 이유를, 주변 사람이 할 수 있는 일과 함께 써 보세요.',
  },
});

const FM_ICON = {
  snow: '<svg viewBox="0 0 40 40"><path d="M20 4v32M6 12l28 16M6 28l28-16" stroke="#60a5fa" stroke-width="4" stroke-linecap="round"/></svg>',
  shirt: '<svg viewBox="0 0 40 40"><path d="M12 6l-9 7 5 6 4-3v19h16V16l4 3 5-6-9-7c-2 4-14 4-16 0z" fill="#fde68a" stroke="#1f1b4d" stroke-width="3" stroke-linejoin="round"/></svg>',
  glasses: '<svg viewBox="0 0 40 40"><circle cx="11" cy="22" r="8" fill="#e0f2fe" stroke="#1f1b4d" stroke-width="3"/><circle cx="29" cy="22" r="8" fill="#e0f2fe" stroke="#1f1b4d" stroke-width="3"/><path d="M19 22h2" stroke="#1f1b4d" stroke-width="3"/></svg>',
  bread: '<svg viewBox="0 0 40 40"><path d="M6 20q0-10 14-10t14 10v12H6z" fill="#fbbf24" stroke="#1f1b4d" stroke-width="3"/><path d="M12 18q3-3 6 0M22 18q3-3 6 0" stroke="#92400e" stroke-width="2.5" fill="none"/></svg>',
  tray: '<svg viewBox="0 0 40 40"><rect x="3" y="12" width="34" height="20" rx="4" fill="#cbd5e1" stroke="#1f1b4d" stroke-width="3"/><circle cx="13" cy="22" r="5" fill="#fff" stroke="#1f1b4d" stroke-width="2"/><rect x="21" y="17" width="11" height="10" rx="2" fill="#fca5a5" stroke="#1f1b4d" stroke-width="2"/></svg>',
  flinch: '<svg viewBox="0 0 40 40"><path d="M8 10l6 6M32 10l-6 6M20 4v8" stroke="#c8203f" stroke-width="4" stroke-linecap="round"/><path d="M10 30q10-10 20 0" stroke="#1f1b4d" stroke-width="3" fill="none"/></svg>',
  ball: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#fb923c" stroke="#1f1b4d" stroke-width="3"/><path d="M5 20h30M20 5v30M9 9q11 11 0 22M31 9q-11 11 0 22" stroke="#1f1b4d" stroke-width="2" fill="none"/></svg>',
  clock: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#fff" stroke="#1f1b4d" stroke-width="3"/><path d="M20 10v10l7 5" stroke="#1f1b4d" stroke-width="3" stroke-linecap="round" fill="none"/></svg>',
  moon: '<svg viewBox="0 0 40 40"><path d="M26 6a14 14 0 1 0 8 22A12 12 0 0 1 26 6z" fill="#fde68a" stroke="#1f1b4d" stroke-width="3"/><path d="M6 8l3 3M9 8l-3 3" stroke="#1f1b4d" stroke-width="2"/></svg>',
};

function familySpot(el, done) {
  const scenes = [
    { id: 'am', name: '아침 교실', bg: 'fm-am', spots: pickLv([
      { k: 'shirt', x: 30, y: 40, t: '창밖엔 눈이 오는데 하린이는 얇은 반팔만 입었어요. 겉옷이 없대요', sign: true, why: '계절에 맞지 않는 옷이 자주 보이면 돌봄을 받지 못하는 신호일 수 있어요' },
      { k: 'glasses', x: 70, y: 46, t: '짝꿍이 새 안경을 썼다고 자랑해요', sign: false, why: '평범한 하루의 모습이에요' },
      { k: 'flinch', x: 50, y: 22, t: '선생님이 큰 소리로 출석을 부르자 하린이가 깜짝 놀라 몸을 움츠려요', sign: true, why: '어른의 큰 소리나 손짓에 지나치게 겁을 내는 모습도 신호일 수 있어요', lv: 'mh' },
    ]) },
    { id: 'lunch', name: '점심 급식실', bg: 'fm-lunch', spots: [
      { k: 'tray', x: 28, y: 50, t: '하린이가 급식을 허겁지겁 먹어요. 어제 저녁도 아침도 못 먹었대요', sign: true, why: '자주 굶는 모습은 돌봄을 받지 못하는 신호일 수 있어요' },
      { k: 'bread', x: 58, y: 34, t: '남은 빵을 몰래 가방에 넣어요. 집에 먹을 게 없대요', sign: true, why: '먹을 것을 챙겨 가는 일이 반복되면 어른에게 알려요' },
      { k: 'ball', x: 80, y: 58, t: '친구들이 점심시간 피구 약속을 잡아요', sign: false, why: '평범한 하루의 모습이에요' },
    ] },
    { id: 'pm', name: '방과 후 교문', bg: 'fm-pm', spots: pickLv([
      { k: 'clock', x: 30, y: 34, t: '모두 집에 가는데 하린이는 "집에 가기 싫어"라며 해가 질 때까지 남아 있어요', sign: true, why: '집에 가기를 무서워하거나 피하는 모습도 신호예요' },
      { k: 'moon', x: 68, y: 26, t: '"밤마다 집에서 어른들이 싸우는 소리 때문에 잠을 못 자"라고 해요', sign: true, why: '가정폭력을 보고 듣는 것도 아이에게 큰 상처가 돼요', lv: 'mh' },
      { k: 'ball', x: 76, y: 62, t: '태권도 학원 차를 기다리며 줄넘기를 해요', sign: false, why: '평범한 하루의 모습이에요', lv: 'e' },
    ]) },
  ];
  let si = 0, score = 0, max = 0; const wrong = [], missed = [];
  const F = elFrame(el, `<div class="el-fit fm-day"><div class="fm-scene" id="sc"></div><div class="fm-pop" id="pp" hidden></div></div>`, '<ol class="el-steps" id="stp"></ol>');
  const sc = el.querySelector('#sc'), pp = el.querySelector('#pp');
  const steps = () => { el.querySelector('#stp').innerHTML = scenes.map((s, k) => `<li class="${k < si ? 'done' : k === si ? 'now' : ''}">${esc(s.name)}</li>`).join(''); };
  const show = () => {
    const s = scenes[si]; steps(); let left = s.spots.length;
    sc.className = 'fm-scene ' + s.bg;
    sc.innerHTML = `<div class="fm-bgart" aria-hidden="true"></div><div class="fm-kid">${person('#ec4899', 'sad')}<b>하린</b></div>` +
      s.spots.map((p, k) => `<button class="fm-spot" data-k="${k}" style="left:${p.x}%;top:${p.y}%" aria-label="반짝이는 곳 ${k + 1}"><span class="fm-ic">${FM_ICON[p.k]}</span></button>`).join('');
    F.say(`${s.name}: 반짝이는 곳 ${left}개를 눌러 살펴봐요`);
    sc.querySelectorAll('.fm-spot').forEach(b => b.onclick = () => {
      if (b.disabled || !pp.hidden) return;
      const p = s.spots[+b.dataset.k];
      pp.hidden = false;
      pp.innerHTML = `<div class="fm-card"><span class="fm-ic big">${FM_ICON[p.k]}</span><p>${esc(p.t)}</p><div class="fm-two"><button class="btn" data-a="1">걱정 신호</button><button class="btn" data-a="0">평범한 일</button></div></div>`;
      pp.querySelectorAll('[data-a]').forEach(a => a.onclick = () => {
        const ok = (a.dataset.a === '1') === p.sign; max++;
        ok ? score++ : (wrong.push(`${s.id}-${b.dataset.k}`), p.sign && missed.push(p));
        b.disabled = true; b.classList.add(p.sign ? 'sig' : 'calm', ok ? 'right' : 'miss'); buzz(ok);
        pp.hidden = true; pp.innerHTML = '';
        F.say(p.why, ok); left--;
        if (!left) later(el, 1300, () => { si++; si < scenes.length ? show() : end(); });
      });
    });
  };
  const end = () => {
    steps(); F.say('');
    keyCard(F, {
      title: '걱정 신호 알아채기',
      points: [
        { i: '돌봄', t: '계절에 맞지 않는 옷, 자주 굶음은 돌봄을 받지 못하는 신호일 수 있어요', miss: missed.some(p => ['shirt', 'tray', 'bread'].includes(p.k)) },
        { i: '두려움', t: '집에 가기를 무서워하거나 어른 앞에서 지나치게 겁을 내요', miss: missed.some(p => ['clock', 'flinch'].includes(p.k)) },
        lv() === 'e' ? { i: '살피기', t: '한 번의 일보다 신호가 이어지는지 살피고 어른에게 말해요' } : { i: '보고 듣기', t: '집 안 폭력을 보고 듣는 것도 학대이고 상처예요', miss: missed.some(p => p.k === 'moon') },
      ],
      note: `맞힌 판단 ${score} / ${max}`, next: '쪽지 열어 보기',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
  show();
}

function familyNote(el, done, ctx) {
  const note = lv() === 'e' ? '사실 집에서 자꾸 혼나고 맞아. 내가 말을 안 들어서 그런가 봐. 아무한테도 말하지 마. 선생님이 알면 더 혼날 것 같아.' : '사실 집에 가기 무서워. 어른들이 소리 지르고 물건을 던질 때가 많아. 내가 잘못해서 그런 걸까? 아무한테도 말하지 마. 알려지면 더 심해질 것 같아.';
  const blanks = [
    { q: '첫마디', opts: [
      { t: '말해 줘서 고마워', ok: true, why: '털어놓은 용기를 먼저 알아줘요' },
      { t: '진짜야? 지어낸 거 아니지?', ok: false, why: '의심하면 다시 말하기 어려워져요' },
      { t: '너희 집 원래 엄하잖아', ok: false, why: '폭력은 엄한 것과 달라요. 참을 일이 아니에요' } ] },
    { q: '마음 풀어 주기', opts: [
      { t: '네 잘못이 아니야', ok: true, why: '어떤 이유로도 폭력은 맞는 사람 탓이 아니에요' },
      { t: '말을 잘 들으면 괜찮아질 거야', ok: false, why: '아이 탓으로 돌리는 말이에요' },
      { t: '다들 그렇게 살아', ok: false, why: '폭력은 당연한 일이 아니에요' } ] },
    { q: '비밀 약속', opts: [
      { t: '너를 지키려면 어른 도움이 필요해. 내가 같이 가 줄게', ok: true, why: '위험한 비밀은 지키지 않아도 돼요. 함께 어른에게 가요' },
      { t: '알았어, 나만 알고 있을게', ok: false, why: '혼자 알고 있으면 아무도 하린이를 지켜 줄 수 없어요' },
      { t: '내가 너희 부모님께 따질게', ok: false, why: '직접 따지면 하린이와 내가 더 위험해질 수 있어요' } ] },
  ];
  let bi = 0, score = 0; const wrong = [], picked = [];
  const F = elFrame(el, `<div class="el-fit fm-desk">
      <div class="fm-note in"><b>하린이의 쪽지</b><p>${esc(note)}</p></div>
      <div class="fm-note out"><b>나의 답장</b><p id="rep">${blanks.map((b, k) => `<span class="fm-blank" data-b="${k}">${esc(b.q)}</span>`).join(' ')}</p></div>
      <div class="fm-stickers" id="stk"></div>
    </div>`, elDots(blanks.length));
  const stk = el.querySelector('#stk');
  const ask = () => {
    const b = blanks[bi];
    el.querySelectorAll('.fm-blank').forEach((x, k) => x.classList.toggle('now', k === bi));
    F.say(`빈칸 "${b.q}"에 붙일 말을 골라요`);
    stk.innerHTML = shuffle(b.opts).map(o => `<button class="fm-stk" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
    stk.querySelectorAll('.fm-stk').forEach(x => x.onclick = () => {
      const o = b.opts.find(z => z.t === x.dataset.t);
      stk.querySelectorAll('.fm-stk').forEach(z => z.disabled = true);
      const slot = el.querySelector(`.fm-blank[data-b="${bi}"]`);
      slot.textContent = o.t; slot.classList.remove('now'); slot.classList.add(o.ok ? 'right' : 'miss');
      o.ok ? score++ : wrong.push('b' + bi); picked.push(o.ok); buzz(o.ok);
      F.say(o.why, o.ok); elFill(F, bi + 1);
      if (!o.ok) later(el, 1500, () => { slot.textContent = b.opts.find(z => z.ok).t; slot.classList.replace('miss', 'fixed'); });
      bi++;
      later(el, 1900, () => bi < blanks.length ? ask() : end());
    });
  };
  const end = () => {
    stk.innerHTML = '';
    caseWave(F, { title: '답장 그다음', skin: 'note', say: '하린이에게 답장한 뒤 생기는 일이에요. 알맞게 골라요', cases: FAMILY_NOTE_CASES }, w => {
      score += w.score; wrong.push(...w.wrong); extra = w.max; fin();
    });
  };
  let extra = 0;
  const fin = () => {
    F.say('');
    ctx.state.note = score;
    keyCard(F, {
      title: '털어놓은 친구에게',
      points: [
        { i: '고마워', t: '먼저 믿어 주고 용기를 알아줘요', miss: !picked[0] },
        { i: '네 잘못 아냐', t: '폭력은 어떤 이유로도 맞는 사람 탓이 아니에요', miss: !picked[1] },
        { i: '같이 가기', t: '위험한 비밀은 약속하지 않아요. 함께 믿을 어른에게 가요', miss: !picked[2] },
        { i: '퍼뜨리지 않기', t: '친구 이야기와 사진은 단톡방에 올리지 않아요. 알릴 사람은 도와줄 어른뿐이에요' },
      ],
      note: `점수 ${score} / ${blanks.length + extra}`, next: '도움 지도 펼치기',
    }, () => done({ score, max: blanks.length + extra, wrong, skipEnd: true }));
  };
  ask();
}

function familyMap(el, done, ctx) {
  const places = [
    { id: 'school', n: '학교', sub: '담임·상담 선생님', x: 34, y: 6, c: '#fde68a' },
    { id: '112', n: '경찰', sub: '112', x: 68, y: 6, c: '#bfdbfe' },
    { id: '1388', n: '청소년상담', sub: '1388', x: 34, y: 68, c: '#bbf7d0' },
    { id: '1366', n: '여성긴급전화', sub: '1366', x: 68, y: 68, c: '#fbcfe8', lv: 'mh' },
    { id: 'sns', n: '반 단톡방', sub: '모두에게 알리기', x: 51, y: 37, c: '#e5e7eb' },
  ].filter(p => !p.lv || p.lv.includes(lv()));
  const cases = pickLv([
    { t: '지금 집에서 고함과 물건 깨지는 소리가 나요. 너무 무서워요', ok: ['112'], why: '지금 위험하면 바로 112에 전화해요' },
    { t: '학교에서 믿을 수 있는 어른에게 이야기하고 싶어요', ok: ['school'], why: '담임 선생님이나 상담 선생님은 아이를 지키는 방법을 함께 찾아 줘요' },
    { t: '밤늦게 마음이 너무 힘들어서 누군가와 이야기하고 싶어요', ok: ['1388'], why: '청소년상담 1388은 24시간 전화와 문자로 이야기를 들어 줘요' },
    { t: '엄마가 집에서 폭력을 당하는 걸 봤어요. 엄마를 도울 곳을 찾고 싶어요', ok: ['1366', '112'], why: '여성긴급전화 1366은 365일 24시간 가정폭력 상담을 해요. 위급하면 112에 전화해요', lv: 'mh' },
    { t: '하린이가 추운 날에도 며칠째 얇은 옷만 입고, 급식을 허겁지겁 먹어요', ok: ['school'], why: byLv({ e: '밥, 옷, 씻기 같은 돌봄을 받지 못하는 것도 학대 신호예요. 선생님께 알리면 하린이를 살펴 줘요', m: '돌봄을 받지 못하는 것(방임)도 학대 신호예요. 선생님께 알리면 하린이를 살펴 줘요' }) },
    { t: '친구 팔에 멍이 자꾸 보여요. 물어보면 매번 "넘어졌어"라고만 해요', ok: ['school', '112'], why: byLv({ e: '상처가 자꾸 생기면 걱정 신호예요. 확실하지 않아도 선생님께 알려요. 선생님은 학대가 걱정되면 꼭 신고해서 아이를 지켜야 하는 어른이에요', m: '반복되는 상처는 걱정 신호예요. 확신이 없어도 선생님께 알려요. 선생님은 아동학대 신고 의무가 있는 어른이에요' }) },
    { t: '밤에 집에서 쫓겨나 갈 곳이 없어요', ok: ['112', '1388'], why: '지금 안전한 곳이 없으면 112에 전화해요. 1388도 쉴 곳과 도움을 함께 찾아 줘요' },
  ]);
  let ci = 0, score = 0, firstTry = true; const wrong = [], miss = [];
  const F = elFrame(el, `<div class="el-fit fm-town">
      <svg class="fm-roads" viewBox="0 0 160 100" preserveAspectRatio="none" aria-hidden="true"><path d="M52 50H160M106 0V100" stroke="#94a3b8" stroke-width="9"/><path d="M52 50H160M106 0V100" stroke="#fff" stroke-width="1.2" stroke-dasharray="4 4"/></svg>
      ${places.map(p => `<button class="fm-place" data-p="${p.id}" style="left:${p.x}%;top:${p.y}%;--pc:${p.c}"><span class="fm-roof"></span><b>${esc(p.n)}</b><small>${esc(p.sub)}</small></button>`).join('')}
      <div class="fm-case" id="cs"><span class="fm-kid sm">${person('#ec4899', 'sad')}</span><p id="ct"></p></div>
    </div>`, `<span class="el-chip">상황 <b id="cn">1</b> / ${cases.length}</span>`);
  const show = () => {
    firstTry = true;
    el.querySelector('#ct').textContent = cases[ci].t; el.querySelector('#cn').textContent = ci + 1;
    el.querySelectorAll('.fm-place').forEach(b => b.classList.remove('right', 'miss'));
    F.say('이 상황에 맞는 곳을 지도에서 눌러요');
  };
  el.querySelectorAll('.fm-place').forEach(b => b.onclick = () => {
    if (ci >= cases.length) return;
    const c = cases[ci], ok = c.ok.includes(b.dataset.p);
    b.classList.add(ok ? 'right' : 'miss'); buzz(ok);
    if (!ok) {
      if (firstTry) { wrong.push('case' + ci); miss.push(c); firstTry = false; }
      F.say(b.dataset.p === 'sns' ? '모두에게 알리면 친구가 더 다치고 비밀이 퍼져요. 도와줄 수 있는 곳을 골라요' : '다른 곳이 더 알맞아요. 다시 골라 봐요', false);
      return;
    }
    if (firstTry) score++;
    F.say(c.why, true); ci++;
    later(el, 1700, () => ci < cases.length ? show() : end());
  });
  const end = () => {
    F.say('');
    const g = endGrade(ctx, score, cases.length, [{ grade: 'S', title: '빈틈없는 안전망' }, { grade: 'A', title: '믿음직한 친구' }, { grade: 'B', title: '한 걸음 더 필요해요' }, { grade: 'C', title: '다시 살펴볼 신호' }]);
    keyCard(F, {
      title: '도움 창구 기억하기',
      points: pickLv([
        { i: '112', t: '지금 위험할 때 전화해요. 아동학대 신고도 112로 해요', miss: miss.some(c => c.ok[0] === '112') },
        { i: '선생님', t: '담임·상담 선생님은 아이를 지키는 방법을 함께 찾아요', miss: miss.some(c => c.ok[0] === 'school') },
        { i: '1388', t: '청소년상담, 24시간 전화와 문자', miss: miss.some(c => c.ok[0] === '1388') },
        { i: '1366', t: '여성긴급전화, 가정폭력 상담 365일 24시간', miss: miss.some(c => c.ok[0] === '1366'), lv: 'mh' },
      ]),
      note: `점수 ${score} / ${cases.length} · 단톡방이나 SNS에 퍼뜨리지 않아요`, next: '다음 라운드로',
    }, () => done(Object.assign({ score, max: cases.length, wrong, skipEnd: true }, g)));
  };
  show();
}

// ---- 라운드를 늘린 부분: 교실 돋보기, 비밀 가르기, 결정의 순간 ----
function familyHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#fdf2f8"/><rect y="0" width="400" height="150" fill="#fef3c7"/><rect x="250" y="18" width="120" height="76" rx="4" fill="#bae6fd" stroke="${K}" stroke-width="3"/><path d="M310 18v76M250 56h120" stroke="${K}" stroke-width="2.5"/>
    <g fill="#e0f2fe" stroke="${K}" stroke-width="1.5"><path d="M262 34l6 8M276 30l5 9M330 32l6 8"/></g><text x="310" y="110" text-anchor="middle" font-family="Jua" font-size="9" fill="#64748b">창밖엔 눈이 와요</text>
    <rect y="150" width="400" height="100" fill="#d6b48a"/><path d="M0 150h400" stroke="#92400e" stroke-width="3"/>
    <rect x="18" y="20" width="96" height="60" rx="4" fill="#166534" stroke="${K}" stroke-width="3"/><text x="66" y="54" text-anchor="middle" font-family="Jua" font-size="11" fill="#fff">오늘의 날씨: 영하 5도</text>`;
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
  const A = huArt('하린이 자리 그림', bg, O);
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, noteTitle: '걱정 신호 노트',
    targets: {
      coat: { n: '날씨에 맞지 않는 옷', t: { e: '추운 날에도 반팔만 입는 일이 계속되나요? 집에서 돌봄을 못 받는다는 신호일 수 있어요.', m: '추운 날 반팔처럼 계절에 맞지 않는 옷이 계속되면 돌봄을 못 받는 신호일 수 있어요.' } },
      bruise: { n: '가린 멍', t: '설명하기 어려운 멍을 자꾸 가리면 걱정 신호예요. 혼자 캐묻지 말고 어른에게 알려요.' },
      hungry: { n: '늘 배고픔', t: '급식을 몰래 챙기거나 늘 배고파하면 집에서 밥을 못 먹을 수 있어요.' },
      late: { n: '잦은 지각과 결석', t: '이유 없이 자주 빠지면 집에 어려운 일이 있을 수 있어요.' },
      scared: { n: '집이 무섭다는 말', t: '"집에 가기 무서워"는 꼭 어른에게 전해야 할 신호예요.' },
    },
    decoys: { pencil: '필통은 걱정 신호가 아니에요.', book: '교과서는 걱정 신호가 아니에요.', clock: '시계는 걱정 신호가 아니에요.' },
    title: '교실 돋보기: 하린이의 걱정 신호',
    intro: '하린이 자리에 걱정 신호 5가지가 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요. 신호는 혼자 판단하지 말고 어른에게 이어 주는 거예요.',
    say: '걱정 신호를 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '비밀 가르기로',
  });
}

function familySort(el, done, ctx) {
  sortRush(el, done, ctx, {
    cls: 'sr-family', bins: ['어른에게 알려요', '지켜도 돼요'], btns: ['알려요', '지켜요'],
    head: '친구가 "비밀이야" 하고 말한 것',
    items: [
      { from: '하린', t: '아빠가 때려서 생긴 멍이야. 아무한테도 말하지 마', left: true, tag: 'hurt', why: '몸을 다치게 하는 일은 꼭 어른에게 알려야 하는 비밀이에요' },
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
    next: '쪽지 열어 보기',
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
    { t: '비밀을 지키고, 평소처럼 하린이와 지내요', ok: true, why: '선생님은 아동학대를 알게 되면 신고해야 하는 어른이에요. 나는 소문내지 않고 좋은 친구로 곁에 있으면 돼요.' },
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
    cls: 'tm-family', pop: '고마워!',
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
    intro: { e: '하린이와 보내는 며칠이 흘러가요. 표시가 초록 칸에 있을 때 알맞은 행동을 차례대로 눌러요. 틀리면 하트가 줄어요.', m: '시간 막대 위 표시가 하린이와 보내는 며칠을 따라 움직여요. 알맞은 때에 알맞은 행동을 차례대로 눌러요(숫자 키도 돼요). 틀리거나 때를 놓치면 하트가 줄어요.' },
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
    next: '결정의 순간으로',
  });
}
