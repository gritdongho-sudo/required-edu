// 장애인식개선관: 학교 지도 걷기(장벽 고치기) -> 말 고치기 -> 이어달리기 작전판. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'disability', title: '함께 걷는 길', topic: '장애인식개선', color: '#14b8a6', cs: '#0f766e', mark: '길',
  genre: '지도 걷기와 작전판 만들기',
  summary: '친구의 자리에서 학교 지도를 걸으며 막힌 곳을 고치고, 모두가 뛸 수 있는 이어달리기 규칙을 만들어요.',
  story: {
    e: '가상초등학교에 새 친구 서윤이가 왔어요. 서윤이는 휠체어를 타요. 교문에서 과학실까지 서윤이 자리에서 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
    m: '가상중학교 친구들과 과학실까지 가야 해요. 휠체어를 타는 서윤, 앞이 보이지 않는 도현의 자리에서 차례로 학교 지도를 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
    h: '가상고등학교 친구들과 과학실까지 가야 해요. 휠체어를 타는 서윤, 앞이 보이지 않는 도현, 소리를 듣기 어려운 하린의 자리에서 차례로 학교 지도를 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
  },
  go: '교문에서 출발하기',
  badge: '길 여는 사람',
  help: ['naapd', '1388', 'wee'],
  stages: [
    { id: 'map', label: '지도 걷기', title: '교문에서 과학실까지', what: '친구의 자리에서 지도를 걷고, 막힌 곳마다 알맞은 방법으로 고쳐요.',
      run(el, done, ctx) { disabilityMap(el, done, ctx); } },
    { id: 'words', label: '말 고치기', title: '말풍선 속 낱말 고치기', what: '문장에서 상처가 되는 낱말을 찾아 바꿔요.',
      run(el, done, ctx) { disabilityWords(el, done, ctx); } },
    { id: 'relay', label: '작전판', title: '반 대항 이어달리기 작전판', what: '규칙 카드 3장을 골라 모두가 뛰는 경기를 만들어요.',
      run(el, done, ctx) { disabilityRelay(el, done, ctx); } },
  ],
  reflect: {
    e: '서윤이 자리에서 학교를 걸어 보니 어땠는지, 우리 학교에서 고치고 싶은 곳 한 군데를 써 보세요.',
    m: '오늘 고친 장벽 하나를 골라, 그 장벽이 장애가 있는 친구와 없는 친구 모두에게 어떤 차이를 만드는지 써 보세요.',
    h: '장애를 "개인의 문제"가 아니라 "환경과 관계의 문제"로 볼 때 달라지는 점을 오늘 체험을 예로 들어 써 보세요.',
  },
});

function disabilityMap(el, done, ctx) {
  const P = { w: { n: '서윤', d: '휠체어를 타요', c: '#14b8a6' }, v: { n: '도현', d: '흰지팡이로 걸어요', c: '#f59e0b' }, d: { n: '하린', d: '소리를 듣기 어려워요', c: '#ef4444' } };
  const order = byLv({ e: ['w'], m: ['w', 'v'], h: ['w', 'v', 'd'] });
  const map = ['S.a.....', '#######e', '...b....', '.#######', '..c..d.G'];
  const path = [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [7, 0], [7, 1], [7, 2], [6, 2], [5, 2], [4, 2], [3, 2], [2, 2], [1, 2], [0, 2], [0, 3], [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4]];
  const B = {
    a: { at: '현관 계단', t: '현관 앞에 계단 세 칸이 있어요', who: ['w'], o: [
      { t: '경사로를 놓는다', cost: 3, ok: true, why: '경사로는 휠체어, 유모차, 짐수레 모두에게 편해요' },
      { t: '친구들이 매번 들어 옮긴다', cost: 1, ok: false, why: '매번 남의 힘에 기대야 하고 다칠 수 있어요' },
      { t: '"계단 주의" 안내판', cost: 1, ok: false, why: '안내판은 계단을 없애 주지 않아요' } ] },
    e: { at: '무거운 문', t: '무거운 여닫이문이라 혼자 열기 어려워요', who: ['w'], o: [
      { t: '버튼 자동문으로 바꾼다', cost: 3, ok: true, why: '손이 바쁜 사람, 힘이 약한 사람 모두 쉽게 드나들어요' },
      { t: '문을 늘 열어 둔다', cost: 0, ok: false, why: '추위와 안전 문제로 오래 못 가요' },
      { t: '문 앞에서 기다리게 한다', cost: 0, ok: false, why: '기다려야만 지나갈 수 있다면 길이 막힌 거예요' } ] },
    b: { at: '점자블록', t: '점자블록 위에 자전거와 화분이 있어요', who: ['v'], o: [
      { t: '치우고 "블록 위 물건 금지" 약속', cost: 1, ok: true, why: '점자블록은 앞이 보이지 않는 사람의 길이에요' },
      { t: '점자블록을 떼어 낸다', cost: 2, ok: false, why: '길을 알려 주는 표시가 사라져요' },
      { t: '자전거에 경고 스티커', cost: 1, ok: false, why: '보이지 않으면 스티커도 소용없어요' } ] },
    c: { at: '엘리베이터', t: '버튼이 높고, 점자와 음성 안내가 없어요', who: ['w', 'v'], o: [
      { t: '버튼을 낮추고 점자, 음성 안내', cost: 3, ok: true, why: '한 번 고치면 여러 친구에게 길이 열려요' },
      { t: '선생님만 쓰게 한다', cost: 0, ok: false, why: '꼭 필요한 사람이 쓸 수 없게 돼요' },
      { t: '큰 글씨 안내만 붙인다', cost: 1, ok: false, why: '버튼 높이와 점자 문제는 그대로예요' } ] },
    d: { at: '방송 안내', t: '"수업 장소가 2층으로 바뀌었어요" 방송만 나와요', who: ['d'], o: [
      { t: '화면 자막과 문자로도 알린다', cost: 2, ok: true, why: '소리와 글자로 함께 알리면 모두에게 전해져요' },
      { t: '방송 소리를 더 키운다', cost: 1, ok: false, why: '듣기 어려운 사람에게는 크기만 키워도 안 전해져요' },
      { t: '친구가 대신 듣고 전한다', cost: 0, ok: false, why: '매번 누군가에 기대면 혼자 움직일 수 없어요' } ] },
  };
  const icon = { a: '계단', e: '문', b: '블록', c: '승강기', d: '방송' };
  let coins = byLv({ e: 12, m: 14, h: 16 }), pi = 0, at = 0, score = 0, max = 0, budget = false; const wrong = [], fixed = new Set(), tried = new Set();
  const F = elFrame(el, `<div class="el-fit d-map">
      <div class="d-grid">${map.map((r, j) => [...r].map((ch, i) => `<div class="d-cell ${ch === '#' ? 'wall' : B[ch] ? 'bar' : 'road'}${ch === 'S' ? ' start' : ch === 'G' ? ' goal' : ''}" data-x="${i}" data-y="${j}" data-ch="${ch}">${ch === 'S' ? '<small>교문</small>' : ch === 'G' ? '<small>과학실</small>' : B[ch] ? `<small>${icon[ch]}</small>` : ''}</div>`).join('')).join('')}
        <span class="d-av" id="av"></span></div>
    </div>`, '<span class="el-chip" id="who"></span><span class="el-chip">코인 <b id="cn"></b></span>');
  const fit = el.querySelector('.d-map'), av = el.querySelector('#av');
  const cell = ch => el.querySelector(`.d-cell[data-ch="${ch}"]`);
  const put = () => { const [x, y] = path[at]; av.style.left = (x * 12.5) + '%'; av.style.top = (y * 20) + '%'; };
  const who = () => {
    const p = P[order[pi]]; av.style.setProperty('--pc', p.c); av.textContent = p.n.slice(0, 1);
    el.querySelector('#who').innerHTML = `<i style="background:${p.c}"></i>${esc(p.n)} ${pi + 1}/${order.length}`;
    el.querySelector('#cn').textContent = coins;
    F.say(`${p.n}: ${p.d}. 걷기를 눌러 출발해요`);
    F.button('걷기', walk);
  };
  const walk = () => {
    F.act.innerHTML = ''; const me = order[pi];
    const stepOn = () => {
      if (at + 1 >= path.length) return arrive();
      const [nx, ny] = path[at + 1], ch = map[ny][nx];
      if (B[ch] && B[ch].who.includes(me) && !fixed.has(ch)) return block(ch);
      at++; put(); later(el, 160, stepOn);
    };
    F.say('걷는 중…'); stepOn();
  };
  const block = ch => {
    const b = B[ch], key = order[pi] + ch; cell(ch).classList.add('hit'); buzz(false);
    if (!tried.has(key)) { tried.add(key); max++; }
    F.say(`막혔어요: ${b.t}`, false);
    const ov = document.createElement('div'); ov.className = 'd-fix';
    ov.innerHTML = `<p class="d-ft">${esc(b.at)}</p><p class="d-fd">${esc(b.t)}</p><div class="d-fo">${shuffle(b.o).map(o => `<button class="d-opt" data-t="${esc(o.t)}">${esc(o.t)}<small>코인 ${o.cost}</small></button>`).join('')}</div>`;
    fit.appendChild(ov);
    ov.querySelectorAll('.d-opt').forEach(btn => btn.onclick = () => {
      const o = b.o.find(z => z.t === btn.dataset.t);
      if (!o.ok) {
        btn.disabled = true; btn.classList.add('miss'); buzz(false);
        if (!wrong.includes(key)) wrong.push(key);
        coins = Math.max(0, coins - o.cost); el.querySelector('#cn').textContent = coins;
        F.say(o.why + (o.cost ? ` (코인 ${o.cost}개를 썼어요)` : ''), false); return;
      }
      if (o.cost > coins) { budget = true; coins = 0; } else coins -= o.cost;
      el.querySelector('#cn').textContent = coins;
      if (!wrong.includes(key)) score++;
      fixed.add(ch); cell(ch).classList.remove('hit'); cell(ch).classList.add('fixed'); ov.remove(); buzz(true);
      F.say(o.why + (b.who.length > 1 ? '. 다른 친구에게도 열려요' : ''), true);
      F.button('계속 걷기', walk);
    });
  };
  const arrive = () => {
    const p = P[order[pi]];
    F.say(`${p.n}가 과학실에 도착했어요`, true); buzz(true);
    if (pi + 1 < order.length) return F.button(`다음 친구: ${P[order[pi + 1]].n}`, () => { pi++; at = 0; put(); who(); });
    ctx.state.coins = coins; ctx.state.fixed = fixed.size;
    F.act.innerHTML = '';
    later(el, 800, () => {
      F.say('');
      keyCard(F, {
        title: '막힌 길을 여는 방법',
        points: [
          { i: '장벽은 환경에', t: '계단, 무거운 문, 방송만 있는 안내가 길을 막아요' },
          { i: '모두에게 좋은 길', t: '경사로, 자동문, 자막은 모두가 편해요 (유니버설 디자인)', miss: wrong.length > 0 },
          { i: '혼자 움직일 수 있게', t: '매번 들어 주기보다 길 자체를 고쳐요', miss: wrong.length > 0 },
        ],
        note: `처음에 고친 곳 ${score} / ${max} · 남은 코인 ${coins}${budget ? ' · 예산 추가 요청' : ''}`, next: '말 고치기로',
      }, () => done({ score, max, wrong, skipEnd: true, summary: `장벽 ${fixed.size}곳을 고쳤어요.` }));
    });
  };
  put(); who();
}

function disabilityWords(el, done) {
  const S2 = pickLv([
    { k: 'have', w: ['서윤이는', '장애를 앓고 있어'], bad: 1, o: [{ t: '장애가 있어', ok: true }, { t: '장애로 고생해', ok: false }, { t: '불쌍해', ok: false }], why: '장애는 앓는 병이 아니에요. "장애가 있다"고 말해요' },
    { k: 'non', w: ['장애인과', '정상인이', '함께 달렸다'], bad: 1, o: [{ t: '비장애인이', ok: true }, { t: '일반인이', ok: false }, { t: '보통 사람이', ok: false }], why: '"정상"의 반대는 "비정상"이 돼요. "비장애인"이라고 해요' },
    { k: 'met', w: ['겨울엔', '벙어리장갑이', '따뜻해'], bad: 1, o: [{ t: '손모아장갑이', ok: true }, { t: '말없는장갑이', ok: false }, { t: '그냥장갑이', ok: false }], why: '말을 못 하는 사람을 낮춰 부르던 말이 들어 있어요' },
    { k: 'met', w: ['너무 많아서', '결정 장애가 왔어'], bad: 1, o: [{ t: '고르기가 어려워', ok: true }, { t: '결정 바보가 됐어', ok: false }, { t: '결정 장애인 됐어', ok: false }], why: '"장애"를 부족하다는 뜻으로 쓰면 장애가 있는 사람을 낮춰요', lv: 'mh' },
    { k: 'met', w: ['그 기사는', '외눈박이 시선으로', '쓰였다'], bad: 1, o: [{ t: '한쪽으로 치우친 시선으로', ok: true }, { t: '눈 하나로', ok: false }, { t: '애꾸눈 시선으로', ok: false }], why: '신체 특징을 "치우침"의 비유로 쓰지 않아요', lv: 'h' },
  ]);
  const speak = ['#a855f7', '#0ea5e9', '#f97316', '#22c55e', '#ef4444'];
  let i = 0, score = 0; const wrong = [], missK = new Set();
  const F = elFrame(el, `<div class="el-fit d-talk">
      <div class="d-sp" id="sp"></div><div class="d-bub" id="bub"></div><div class="d-reps" id="rep"></div>
    </div>`, elDots(S2.length));
  const show = () => {
    const s = S2[i]; let miss = 0;
    el.querySelector('#sp').innerHTML = person(speak[i % speak.length]);
    const bub = el.querySelector('#bub'), rep = el.querySelector('#rep'); rep.innerHTML = '';
    bub.innerHTML = s.w.map((w, k) => `<button class="d-word" data-k="${k}">${esc(w)}</button>`).join(' ');
    F.act.innerHTML = ''; F.say('상처가 되는 낱말을 눌러요');
    bub.querySelectorAll('.d-word').forEach(b => b.onclick = () => {
      if (+b.dataset.k !== s.bad) { miss++; b.classList.add('nope'); b.disabled = true; F.say('그 낱말은 괜찮아요. 다른 낱말을 찾아봐요', false); return; }
      b.classList.add('found'); bub.querySelectorAll('.d-word').forEach(x => x.disabled = true);
      F.say('무엇으로 바꿀까요?');
      rep.innerHTML = shuffle(s.o).map(o => `<button class="d-rep" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
      rep.querySelectorAll('.d-rep').forEach(r => r.onclick = () => {
        const o = s.o.find(z => z.t === r.dataset.t), ok = o.ok && miss === 0;
        rep.querySelectorAll('.d-rep').forEach(x => { x.disabled = true; if (s.o.find(z => z.t === x.dataset.t).ok) x.classList.add('right'); });
        if (!o.ok) r.classList.add('miss');
        b.textContent = s.o.find(z => z.ok).t; b.classList.add('fixedw');
        ok ? score++ : (wrong.push('w' + (i + 1)), missK.add(s.k)); buzz(o.ok); elFill(F, i + 1);
        F.say(s.why, o.ok);
        const nx = () => { i++; i < S2.length ? show() : end(); };
        if (o.ok) later(el, 1700, nx); else F.button(i + 1 < S2.length ? '다음 문장' : '정리 보기', nx);
      });
    });
  };
  const end = () => {
    F.act.innerHTML = ''; F.say('');
    keyCard(F, {
      title: '존중하는 말',
      points: [
        { i: '장애가 "있다"', t: '장애는 앓는 병이 아니에요', miss: missK.has('have') },
        { i: '비장애인', t: '"정상인", "일반인" 대신 써요', miss: missK.has('non') },
        { i: '비유로 쓰지 않기', t: '벙어리, 결정 장애, 외눈박이처럼 낮추는 비유를 바꿔요', miss: missK.has('met') },
      ],
      note: `바로 고친 문장 ${score} / ${S2.length}`, next: '작전판으로',
    }, () => done({ score, max: S2.length, wrong, skipEnd: true }));
  };
  show();
}

function disabilityRelay(el, done) {
  const cards = pickLv([
    { id: 'len', t: '구간 거리를 다르게, 각자 맞는 구간 고르기', p: 30, f: 10, j: 10, good: true },
    { id: 'touch', t: '바통 대신 손바닥 터치도 인정', p: 15, f: 10, j: 5, good: true },
    { id: 'sig', t: '출발 신호를 소리와 깃발로 함께', p: 15, f: 10, j: 0, good: true, lv: 'mh' },
    { id: 'out', t: '서윤이는 응원만 맡기', p: -40, f: -10, j: -10, good: false, why: '빼 주는 건 배려가 아니라 배제예요' },
    { id: 'win', t: '휠체어 친구 팀은 무조건 1등', p: 5, f: -30, j: -15, good: false, why: '결과를 정해 주면 특혜가 되고 재미도 사라져요' },
    { id: 'name', t: '팀 이름은 반장이 혼자 정하기', p: -5, f: -5, j: 0, good: false, why: '경기 규칙과 상관없고, 함께 정하는 게 좋아요' },
    { id: 'try', t: '연습 때 서로의 구간을 한 번씩 뛰어 보기', p: 10, f: 5, j: 15, good: true, lv: 'e' },
  ]);
  const pick = 3, on = new Set(), runners = [['서윤', '#14b8a6'], ['도현', '#f59e0b'], ['하린', '#ef4444'], ['나', '#3d7bff']];
  const F = elFrame(el, `<div class="el-fit d-field">
      <div class="d-track" id="tr">${runners.map(([n, c], k) => `<span class="d-lane" style="--k:${k}"><i class="d-run" style="--pc:${c}">${n.slice(0, 1)}</i></span>`).join('')}<i class="d-fin"></i></div>
      <div class="d-cards">${shuffle(cards).map(c => `<button class="d-rc" aria-pressed="false" data-id="${c.id}">${esc(c.t)}</button>`).join('')}</div>
    </div>`, `<span class="r-mini"><i>참여</i><b><u id="mp"></u></b></span><span class="r-mini b"><i>공정</i><b><u id="mf"></u></b></span><span class="r-mini c"><i>재미</i><b><u id="mj"></u></b></span>`);
  let P = 40, Fa = 50, J = 50;
  const clamp = v => Math.max(0, Math.min(100, v));
  const calc = () => {
    P = 40; Fa = 50; J = 50; on.forEach(id => { const c = cards.find(z => z.id === id); P += c.p; Fa += c.f; J += c.j; });
    P = clamp(P); Fa = clamp(Fa); J = clamp(J);
    el.querySelector('#mp').style.width = P + '%'; el.querySelector('#mf').style.width = Fa + '%'; el.querySelector('#mj').style.width = J + '%';
    F.say(on.size < pick ? `규칙 카드를 ${pick - on.size}장 더 골라요` : '이 작전으로 경기를 시작해요');
    if (on.size === pick) F.button('경기 시작', start); else F.act.innerHTML = '';
  };
  el.querySelectorAll('.d-rc').forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    if (on.has(id)) on.delete(id); else { if (on.size >= pick) return; on.add(id); }
    b.setAttribute('aria-pressed', on.has(id)); calc();
  });
  const start = () => {
    F.act.innerHTML = ''; el.querySelectorAll('.d-rc').forEach(b => b.disabled = true);
    const chosen = cards.filter(c => on.has(c.id)), good = chosen.filter(c => c.good).length, bad = chosen.filter(c => !c.good);
    el.querySelectorAll('.d-rc').forEach(b => { const c = cards.find(z => z.id === b.dataset.id); if (on.has(c.id)) b.classList.add(c.good ? 'right' : 'miss'); });
    const tr = el.querySelector('#tr'); tr.classList.add('run'); if (on.has('out')) tr.classList.add('left-out');
    F.say(bad.length ? bad[0].why : '모두가 자기 자리에서 뛰었어요', !bad.length);
    later(el, 1700, () => {
      const sum = P + Fa + J;
      const g = sum >= 230 ? { grade: 'S', title: '모두가 뛴 경기' } : sum >= 190 ? { grade: 'A', title: '거의 모두의 경기' } : sum >= 150 ? { grade: 'B', title: '누군가 빠진 경기' } : { grade: 'C', title: '다시 짤 작전' };
      F.say('');
      const pts = [
        { i: '빼지 않기', t: '응원만 맡기는 건 배제예요. 모두 뛰게 해요', miss: on.has('out') },
        { i: '같은 기회', t: '거리, 넘겨주기, 신호를 바꿔 누구나 참여해요', miss: good < pick },
        { i: '결과는 공정하게', t: '1등을 정해 주지 않고 실력으로 겨뤄요', miss: on.has('win') },
      ];
      if (lv() !== 'e') pts.push({ i: '유니버설 디자인', t: '처음부터 모두를 생각해 규칙을 만들어요' });
      keyCard(F, { title: `${g.title}`, points: pts, four: pts.length === 4, note: `참여 ${P} · 공정 ${Fa} · 재미 ${J}`, next: '결말 보기' },
        () => done(Object.assign({ score: good, max: pick, wrong: bad.map(c => 'card-' + c.id), skipEnd: true, summary: `참여 ${P}, 공정 ${Fa}, 재미 ${J}` }, g)));
    });
  };
  calc();
}
