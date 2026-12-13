// 가정폭력·아동학대 예방관: 하루 장면에서 신호 찾기 -> 쪽지 답장 -> 도움 지도. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'family', title: '안전한 집 신호', topic: '가정폭력·아동학대 예방', color: '#ec4899', cs: '#be185d', mark: '집',
  genre: '숨은 신호 찾기와 도움 지도',
  summary: '친구의 하루에서 걱정 신호를 찾고, 쪽지에 답장하고, 상황에 맞는 도움 창구로 이어요.',
  story: {
    e: '가상초등학교 4학년 1반 하린이가 요즘 조금 달라 보여요. 하린이의 하루를 살펴 걱정 신호를 찾고, 하린이가 건넨 쪽지에 답장하고, 도와줄 어른에게 이어 줘요.',
    m: '가상중학교 2학년 3반 하린이가 요즘 달라 보여요. 하린이의 하루에서 걱정 신호를 찾고, 하린이가 건넨 쪽지에 답장하고, 상황에 맞는 도움 창구로 이어 줘요.',
  },
  go: '아침 교실로',
  badge: '안전 신호 지킴이',
  help: ['112', '1388', '1366', 'wee'],
  stages: [
    { id: 'spot', label: '신호 찾기', title: '하린이의 하루', what: '아침, 점심, 방과 후 장면에서 반짝이는 곳을 눌러 걱정 신호인지 판단해요.',
      run(el, done, ctx) { familySpot(el, done, ctx); } },
    { id: 'note', label: '쪽지 답장', title: '하린이가 건넨 쪽지', what: '쪽지의 빈칸마다 알맞은 말을 붙여 답장을 완성해요.',
      run(el, done, ctx) { familyNote(el, done, ctx); } },
    { id: 'map', label: '도움 지도', title: '누구에게 알릴까요?', what: '상황 카드를 보고 동네 지도에서 알맞은 곳을 눌러요.',
      run(el, done, ctx) { familyMap(el, done, ctx); } },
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
    stk.innerHTML = ''; F.say('');
    ctx.state.note = score;
    keyCard(F, {
      title: '털어놓은 친구에게',
      points: [
        { i: '고마워', t: '먼저 믿어 주고 용기를 알아줘요', miss: !picked[0] },
        { i: '네 잘못 아냐', t: '폭력은 어떤 이유로도 맞는 사람 탓이 아니에요', miss: !picked[1] },
        { i: '같이 가기', t: '위험한 비밀은 약속하지 않아요. 함께 믿을 어른에게 가요', miss: !picked[2] },
      ],
      note: `점수 ${score} / ${blanks.length}`, next: '도움 지도 펼치기',
    }, () => done({ score, max: blanks.length, wrong, skipEnd: true }));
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
    { t: '지금 집에서 고함과 물건 깨지는 소리가 나요. 너무 무서워요', ok: ['112'], why: '지금 위험하면 바로 112예요' },
    { t: '학교에서 믿을 수 있는 어른에게 이야기하고 싶어요', ok: ['school'], why: '담임 선생님이나 상담 선생님은 아이를 지키는 방법을 함께 찾아 줘요' },
    { t: '밤늦게 마음이 너무 힘들어서 누군가와 이야기하고 싶어요', ok: ['1388'], why: '청소년상담 1388은 24시간 전화와 문자로 이야기를 들어 줘요' },
    { t: '엄마가 집에서 폭력을 당하는 걸 봤어요. 엄마를 도울 곳을 찾고 싶어요', ok: ['1366', '112'], why: '여성긴급전화 1366은 365일 24시간 가정폭력 상담을 해요. 위급하면 112예요', lv: 'mh' },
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
        { i: '112', t: '지금 위험할 때. 아동학대 신고도 112예요', miss: miss.some(c => c.ok[0] === '112') },
        { i: '선생님', t: '담임·상담 선생님은 아이를 지키는 방법을 함께 찾아요', miss: miss.some(c => c.ok[0] === 'school') },
        { i: '1388', t: '청소년상담, 24시간 전화와 문자', miss: miss.some(c => c.ok[0] === '1388') },
        { i: '1366', t: '여성긴급전화, 가정폭력 상담 365일 24시간', miss: miss.some(c => c.ok[0] === '1366'), lv: 'mh' },
      ]),
      note: `점수 ${score} / ${cases.length} · 단톡방이나 SNS에 퍼뜨리지 않아요`, next: '결말 보기',
    }, () => done(Object.assign({ score, max: cases.length, wrong, skipEnd: true }, g)));
  };
  show();
}
