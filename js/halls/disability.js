// 장애인식개선관: 학교 지도 걷기(장벽 고치기) -> 말 고치기 -> 이어달리기 작전판. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'disability', title: '함께 걷는 길', topic: '장애인식개선', color: '#14b8a6', cs: '#0f766e', mark: '길',
  genre: '지도 탐험과 작전판 만들기',
  summary: '친구의 자리에서 학교 지도를 걸으며 막힌 곳을 고치고, 모두가 뛸 수 있는 이어달리기 규칙을 만들어요.',
  story: {
    e: '가상초등학교에 새 친구 서윤이가 왔어요. 서윤이는 휠체어를 타요. 교문에서 과학실까지 서윤이 자리에서 직접 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
    m: '가상중학교 친구들과 과학실까지 가야 해요. 휠체어를 타는 서윤, 앞이 보이지 않는 도현의 자리에서 차례로 학교 지도를 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
    h: '가상고등학교 친구들과 과학실까지 가야 해요. 휠체어를 타는 서윤, 앞이 보이지 않는 도현, 소리를 듣기 어려운 하린의 자리에서 차례로 학교 지도를 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
  },
  go: '교문에서 출발하기',
  badge: '길 여는 사람',
  help: ['naapd', '1388', 'wee'],
  stages: [
    { id: 'map', label: '지도 걷기', title: '교문에서 과학실까지', what: '친구의 자리에서 지도를 걷고, 막힌 곳마다 알맞은 방법으로 고쳐요.',
      intro: '화살표 버튼이나 키보드 화살표로 움직여요. 막힌 곳에 닿으면 고칠 방법을 골라요. 고치는 데 코인이 들어요.',
      run(el, done, ctx) { disabilityMap(el, done, ctx); } },
    { id: 'words', label: '말 고치기', title: '말풍선 속 낱말 고치기', what: '문장에서 상처가 되는 낱말을 찾아 눌러 바꿔요.',
      intro: '먼저 고칠 낱말을 누르고, 바꿀 말을 골라요.',
      run(el, done, ctx) { disabilityWords(el, done, ctx); } },
    { id: 'relay', label: '작전판', title: '반 대항 이어달리기 작전판', what: '규칙 카드 3장을 골라 모두가 뛰는 경기를 만들어요.',
      intro: '규칙 카드를 3장 골라요. 참여, 공정, 재미 계기판이 바로 움직여요.',
      run(el, done, ctx) { disabilityRelay(el, done, ctx); } },
  ],
  reflect: {
    e: '서윤이 자리에서 학교를 걸어 보니 어땠는지, 우리 학교에서 고치고 싶은 곳 한 군데를 써 보세요.',
    m: '오늘 고친 장벽 하나를 골라, 그 장벽이 장애가 있는 친구와 없는 친구 모두에게 어떤 차이를 만드는지 써 보세요.',
    h: '장애를 "개인의 문제"가 아니라 "환경과 관계의 문제"로 볼 때 달라지는 점을 오늘 체험을 예로 들어 써 보세요.',
  },
});

function disabilityMap(el, done, ctx) {
  const P = { w: { n: '서윤', d: '휠체어를 타요', c: '#14b8a6' }, v: { n: '도현', d: '앞이 보이지 않아 흰지팡이로 걸어요', c: '#f59e0b' }, d: { n: '하린', d: '소리를 듣기 어려워요', c: '#ef4444' } };
  const order = byLv({ e: ['w'], m: ['w', 'v'], h: ['w', 'v', 'd'] });
  const map = ['S.a.....', '#######e', '...b....', '.#######', '..c..d.G'];
  const W = 8, H = 5;
  const B = {
    a: { at: '현관 앞', t: '현관 앞에 계단 세 칸이 있어요.', who: ['w'], o: [
      { t: '경사로를 놓는다', cost: 3, ok: true, why: '경사로는 휠체어, 유모차, 짐수레 모두에게 편해요.' },
      { t: '친구들이 매번 휠체어를 들어 옮긴다', cost: 1, ok: false, why: '매번 남의 힘에 기대야 하고 다칠 수 있어요. 길 자체를 고쳐야 해요.' },
      { t: '"계단 주의" 안내판을 붙인다', cost: 1, ok: false, why: '안내판은 계단을 없애 주지 않아요.' } ] },
    e: { at: '현관 문', t: '무거운 여닫이문이라 혼자 열기 어려워요.', who: ['w'], o: [
      { t: '버튼을 누르면 열리는 자동문으로 바꾼다', cost: 3, ok: true, why: '손이 바쁜 사람, 힘이 약한 사람 모두 쉽게 드나들어요.' },
      { t: '문을 항상 활짝 열어 둔다', cost: 0, ok: false, why: '겨울 추위와 안전 문제로 오래 가지 못해요.' },
      { t: '문 앞에서 기다리라고 한다', cost: 0, ok: false, why: '기다려야만 지나갈 수 있다면 길이 막힌 거예요.' } ] },
    b: { at: '복도', t: '점자블록 위에 자전거와 화분이 놓여 있어요.', who: ['v'], o: [
      { t: '물건을 치우고 "점자블록 위 물건 금지" 약속을 정한다', cost: 1, ok: true, why: '점자블록은 앞이 보이지 않는 사람의 길이에요. 위에 아무것도 두지 않아요.' },
      { t: '점자블록을 떼어 낸다', cost: 2, ok: false, why: '길을 알려 주는 표시가 사라져요.' },
      { t: '자전거에 경고 스티커를 붙인다', cost: 1, ok: false, why: '보이지 않으면 스티커도 소용없어요.' } ] },
    c: { at: '엘리베이터', t: '엘리베이터 버튼이 높고, 점자나 음성 안내가 없어요.', who: ['w', 'v'], o: [
      { t: '버튼을 낮추고 점자와 음성 안내를 더한다', cost: 3, ok: true, why: '한 번 고치면 휠체어를 탄 사람과 앞이 보이지 않는 사람 모두에게 길이 열려요.' },
      { t: '엘리베이터를 선생님만 쓰게 한다', cost: 0, ok: false, why: '꼭 필요한 사람이 쓸 수 없게 돼요.' },
      { t: '버튼 옆에 큰 글씨 안내를 붙인다', cost: 1, ok: false, why: '버튼 높이와 점자 문제는 그대로예요.' } ] },
    d: { at: '과학실 앞', t: '"수업 장소가 2층으로 바뀌었어요"라는 안내가 방송으로만 나와요.', who: ['d'], o: [
      { t: '방송과 함께 화면 자막과 문자로도 알린다', cost: 2, ok: true, why: '소리와 글자로 함께 알리면 시끄러운 곳에 있던 사람에게도 전해져요.' },
      { t: '방송 소리를 더 크게 키운다', cost: 1, ok: false, why: '소리를 듣기 어려운 사람에게는 크기만 키워도 전해지지 않아요.' },
      { t: '친구가 대신 듣고 알려 주게 한다', cost: 0, ok: false, why: '매번 누군가에 기대야 하면 혼자 움직일 수 없어요.' } ] },
  };
  let coins = byLv({ e: 12, m: 14, h: 16 }), pi = 0, x = 0, y = 0, steps = 0, score = 0, max = 0; const wrong = [], fixed = new Set(), tried = new Set();
  el.innerHTML = `<div class="split wide"><div><div class="who" id="who"></div><div class="grid-map" id="gm" style="--w:${W}">${map.map((r, j) => [...r].map((ch, i) => `<div class="cell ${ch === '#' ? 'wall' : B[ch] ? 'bar' : ''}${ch === 'S' ? ' start' : ch === 'G' ? ' goal' : ''}" data-x="${i}" data-y="${j}" data-ch="${ch}">${ch === 'S' ? '<small>교문</small>' : ch === 'G' ? '<small>과학실</small>' : B[ch] ? `<small>${esc(B[ch].at)}</small>` : ''}</div>`).join('')).join('')}<span class="avatar" id="av"></span></div>
    <div class="pad"><button class="btn" data-m="0,-1" aria-label="위로">↑</button><button class="btn" data-m="-1,0" aria-label="왼쪽으로">←</button><button class="btn" data-m="0,1" aria-label="아래로">↓</button><button class="btn" data-m="1,0" aria-label="오른쪽으로">→</button></div></div>
    <aside class="side"><p class="coins">코인 <b id="cn">${coins}</b></p><p class="hint">걸음 <b id="st">0</b></p><div id="fix" aria-live="polite"></div></aside></div><div class="fbz" role="status" aria-live="polite"></div>`;
  const av = el.querySelector('#av'), fix = el.querySelector('#fix'), f = el.querySelector('.fbz');
  const cell = (i, j) => el.querySelector(`.cell[data-x="${i}"][data-y="${j}"]`);
  const put = () => { av.style.transform = `translate(${x * 100}%, ${y * 100}%)`; el.querySelector('#st').textContent = steps; };
  const who = () => { const p = P[order[pi]]; av.style.setProperty('--pc', p.c); av.textContent = p.n.slice(0, 1); el.querySelector('#who').innerHTML = `<b style="background:${p.c}">${esc(p.n)}</b> ${esc(p.d)} <small>(${pi + 1} / ${order.length})</small>`; };
  let busy = false;
  const move = (dx, dy) => {
    if (busy) return;
    const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H) return;
    const ch = map[ny][nx]; if (ch === '#') return;
    const me = order[pi];
    if (B[ch] && B[ch].who.includes(me) && !fixed.has(ch)) return block(ch, nx, ny);
    x = nx; y = ny; steps++; put();
    if (ch === 'G') arrive();
  };
  const block = (ch, nx, ny) => {
    busy = true; const b = B[ch]; cell(nx, ny).classList.add('hit'); buzz(false);
    const key = order[pi] + ch; if (!tried.has(key)) { tried.add(key); max++; }
    fix.innerHTML = `<div class="op-say"><b>${esc(b.at)}: 막혔어요</b><p>${esc(b.t)}</p></div>` + shuffle(b.o).map(o => `<button class="btn piece" data-t="${esc(o.t)}">${esc(o.t)} <small>코인 ${o.cost}</small></button>`).join('');
    fix.querySelectorAll('.piece').forEach(btn => btn.onclick = () => {
      const o = b.o.find(z => z.t === btn.dataset.t);
      let extra = '';
      if (o.cost > coins) {
        if (!o.ok) { f.innerHTML = explain(false, '코인이 모자라요', '다른 방법을 골라요.'); return; }
        extra = ' 코인이 모자라 학교에 예산을 더 요청했어요. 처음부터 알맞게 고치면 아낄 수 있어요.'; coins = 0;
      } else coins -= o.cost;
      el.querySelector('#cn').textContent = coins;
      if (o.ok) {
        fixed.add(ch); cell(nx, ny).classList.add('fixed'); cell(nx, ny).classList.remove('hit'); fix.innerHTML = '';
        if (!wrong.includes(key)) score++;
        f.innerHTML = explain(true, '길이 열렸어요', o.why + (b.who.length > 1 ? ' 한 번 고친 길은 다른 친구에게도 열려 있어요.' : '') + extra); busy = false; buzz(true);
      } else { if (!wrong.includes(key)) wrong.push(key); btn.disabled = true; btn.classList.add('mine'); f.innerHTML = explain(false, '아직 막혀 있어요', o.why); }
    });
  };
  const arrive = () => {
    busy = true; fix.innerHTML = '';
    const p = P[order[pi]];
    f.innerHTML = explain(true, `${p.n}이가 과학실에 도착했어요`, `${steps}걸음. 코인 ${coins}개가 남았어요.`);
    nextBtn(f, pi + 1 < order.length ? `다음 친구: ${P[order[pi + 1]].n}` : '지도 걷기 마치기', () => {
      f.innerHTML = '';
      if (pi + 1 < order.length) { pi++; x = 0; y = 0; steps = 0; who(); put(); busy = false; return; }
      ctx.state.coins = coins; ctx.state.fixed = fixed.size;
      done({ score, max, wrong, summary: `장벽 ${fixed.size}곳을 고쳤어요. 코인 ${coins}개가 남았어요.` });
    });
  };
  el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { const [dx, dy] = b.dataset.m.split(',').map(Number); move(dx, dy); });
  onKey(el, e => { const m = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (m && !['TEXTAREA', 'INPUT'].includes(document.activeElement.tagName)) { e.preventDefault(); move(...m); } });
  who(); put();
}

function disabilityWords(el, done) {
  const S2 = pickLv([
    { w: ['서윤이는', '장애를 앓고 있어.'], bad: 1, o: [{ t: '장애가 있어.', ok: true }, { t: '장애로 고생해.', ok: false }, { t: '불쌍해.', ok: false }], why: '장애는 앓는 병이 아니에요. "장애가 있다"고 말해요.' },
    { w: ['장애인과', '정상인이', '함께 달렸다.'], bad: 1, o: [{ t: '비장애인이', ok: true }, { t: '일반인이', ok: false }, { t: '보통 사람이', ok: false }], why: '"정상"의 반대는 "비정상"이 돼요. 장애가 없는 사람은 "비장애인"이라고 해요.' },
    { w: ['겨울엔', '벙어리장갑이', '따뜻해.'], bad: 1, o: [{ t: '손모아장갑이', ok: true }, { t: '말없는장갑이', ok: false }, { t: '그냥장갑이', ok: false }], why: '말을 못 하는 사람을 낮춰 부르던 말이 들어 있어요. "손모아장갑"이라고 바꿔 불러요.' },
    { w: ['도현이는', '장애에도 불구하고', '달리기를 잘해!'], bad: 1, o: [{ t: '정말', ok: true }, { t: '장애를 이겨 내고', ok: false }, { t: '불쌍하지만', ok: false }], why: '장애를 이겨 내야 할 것으로만 보면 그 사람의 실력이 가려져요. 그냥 잘한다고 말해요.' },
    { w: ['너무 많아서', '결정 장애가 왔어.'], bad: 1, o: [{ t: '고르기가 어려워.', ok: true }, { t: '결정 바보가 됐어.', ok: false }, { t: '결정 장애인 됐어.', ok: false }], why: '"장애"를 부족하다는 뜻으로 쓰면 장애가 있는 사람을 낮추게 돼요.', lv: 'mh' },
    { w: ['그 기사는', '외눈박이 시선으로', '쓰였다.'], bad: 1, o: [{ t: '한쪽으로 치우친 시선으로', ok: true }, { t: '눈 하나로', ok: false }, { t: '애꾸눈 시선으로', ok: false }], why: '신체 특징을 "치우침"의 비유로 쓰지 않아요.', lv: 'h' },
  ]);
  let i = 0, score = 0; const wrong = [];
  el.innerHTML = `<div id="mt"></div><div class="say" id="say"></div><div id="rep"></div><div class="fbz" role="status" aria-live="polite"></div>`;
  const resp = meter(el.querySelector('#mt'), '존중', 50);
  const say = el.querySelector('#say'), rep = el.querySelector('#rep'), f = el.querySelector('.fbz');
  let miss = 0;
  const show = () => {
    if (i >= S2.length) return done({ score, max: S2.length, wrong, summary: `존중 계기판 ${resp.v}` });
    const s = S2[i]; miss = 0; f.innerHTML = ''; rep.innerHTML = '';
    say.innerHTML = `<p class="count">${i + 1} / ${S2.length}</p><p class="bubble">${s.w.map((w, k) => `<button class="word" data-k="${k}">${esc(w)}</button>`).join(' ')}</p>`;
    say.querySelectorAll('.word').forEach(b => b.onclick = () => {
      if (+b.dataset.k !== s.bad) { miss++; b.classList.add('nope'); f.innerHTML = explain(null, '그 낱말은 괜찮아요', '다른 낱말을 찾아봐요.'); return; }
      b.classList.add('found');
      say.querySelectorAll('.word').forEach(x => x.disabled = true);
      rep.innerHTML = `<p class="q">무엇으로 바꿀까요?</p><div class="opts">${shuffle(s.o).map(o => `<button class="btn reply" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('')}</div>`;
      rep.querySelectorAll('.reply').forEach(r => r.onclick = () => {
        const o = s.o.find(z => z.t === r.dataset.t), ok = o.ok && miss === 0;
        b.textContent = s.o.find(z => z.ok).t; b.classList.add('fixedw');
        ok ? score++ : wrong.push('w' + (i + 1)); resp.add(o.ok ? (miss ? 6 : 12) : -10); buzz(o.ok);
        rep.innerHTML = ''; f.innerHTML = explain(o.ok, o.ok ? '바뀌었어요' : '이렇게 바꿔요', s.why);
        nextBtn(f, '다음 문장', () => { i++; show(); });
      });
    });
  };
  show();
}

function disabilityRelay(el, done) {
  const cards = pickLv([
    { t: '구간 거리를 다르게 하고, 각자 맞는 구간을 고른다', p: 30, f: 10, j: 10, good: true },
    { t: '바통 대신 손바닥 터치도 넘겨주기로 인정한다', p: 15, f: 10, j: 5, good: true },
    { t: '출발 신호를 소리와 깃발로 함께 준다', p: 15, f: 10, j: 0, good: true, lv: 'mh' },
    { t: '서윤이는 응원만 맡는다', p: -40, f: -10, j: -10, good: false, why: '빼 주는 건 배려가 아니라 배제예요.' },
    { t: '휠체어를 탄 친구가 있는 팀에 무조건 1등 점수를 준다', p: 5, f: -30, j: -15, good: false, why: '결과를 정해 주면 존중이 아니라 특혜가 되고, 경기의 재미도 사라져요.' },
    { t: '팀 이름은 반장이 혼자 정한다', p: -5, f: -5, j: 0, good: false, why: '경기 규칙과 상관없고, 함께 정하는 게 좋아요.' },
    { t: '연습 시간에 팀원 모두가 서로의 구간을 한 번씩 뛰어 본다', p: 10, f: 5, j: 15, good: true, lv: 'e' },
  ]);
  const pick = 3, on = new Set();
  el.innerHTML = `<div class="split wide"><div class="rcards">${shuffle(cards).map(c => `<button class="rcard" aria-pressed="false" data-t="${esc(c.t)}">${esc(c.t)}</button>`).join('')}</div>
    <aside class="side"><div id="mt"></div><p class="hint">고른 카드 <b id="pk">0</b> / ${pick}</p></aside></div>
    <div class="track-run" id="tr" aria-hidden="true">${['서윤', '도현', '하린', '나'].map((n, k) => `<span class="runner" style="--k:${k}">${n.slice(0, 1)}</span>`).join('')}<i class="finish"></i></div>
    <div class="fbz" role="status" aria-live="polite"></div><div class="row-end"><button class="btn primary" id="go" disabled>경기 시작</button></div>`;
  const mt = el.querySelector('#mt'), P = meter(mt, '참여', 40), F = meter(mt, '공정', 50, 'var(--brand)'), J = meter(mt, '재미', 50, 'var(--sun)');
  const go = el.querySelector('#go'), f = el.querySelector('.fbz');
  const calc = () => { let p = 40, fa = 50, j = 50; on.forEach(t => { const c = cards.find(z => z.t === t); p += c.p; fa += c.f; j += c.j; }); P.set(p); F.set(fa); J.set(j); el.querySelector('#pk').textContent = on.size; go.disabled = on.size !== pick; };
  el.querySelectorAll('.rcard').forEach(b => b.onclick = () => {
    const t = b.dataset.t;
    if (on.has(t)) on.delete(t); else { if (on.size >= pick) return; on.add(t); }
    b.setAttribute('aria-pressed', on.has(t)); calc();
  });
  go.onclick = () => {
    go.remove(); el.querySelectorAll('.rcard').forEach(b => b.disabled = true);
    const chosen = cards.filter(c => on.has(c.t)), good = chosen.filter(c => c.good).length;
    el.querySelector('#tr').classList.add('run');
    later(el, 1600, () => {
      const sum = P.v + F.v + J.v;
      const g = sum >= 230 ? { grade: 'S', title: '모두가 뛴 경기' } : sum >= 190 ? { grade: 'A', title: '거의 모두의 경기' } : sum >= 150 ? { grade: 'B', title: '누군가 빠진 경기' } : { grade: 'C', title: '다시 짤 작전' };
      f.innerHTML = explain(good === pick, g.title, chosen.filter(c => !c.good).map(c => c.why).join(' ') || '모두가 자기 자리에서 뛸 수 있고, 경기도 공정하고 재미있어요. 이렇게 처음부터 모두를 생각해 만드는 걸 "유니버설 디자인"이라고 해요.');
      nextBtn(f, '결말 보기', () => done(Object.assign({ score: good, max: pick, wrong: chosen.filter(c => !c.good).map(c => 'card-' + cards.indexOf(c)), summary: `참여 ${P.v}, 공정 ${F.v}, 재미 ${J.v}` }, g)));
    });
  };
  calc();
}
