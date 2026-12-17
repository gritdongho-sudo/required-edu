// 장애인식개선관: 학교 지도 걷기(장벽 고치기) -> 말 고치기 -> 이어달리기 작전판. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'disability', title: '함께 걷는 길', topic: '장애인식개선', color: '#14b8a6', cs: '#0f766e', mark: '길',
  genre: '비법 카드와 6라운드: 지도 걷기, 응원석 말 잡기, 작전판, 축제장 돋보기, 장벽 치우기, 결정의 순간',
  summary: '친구의 자리에서 학교 지도를 걸으며 막힌 곳을 고치고, 모두가 뛸 수 있는 이어달리기 규칙을 만들어요.',
  story: {
    e: '가상초등학교에 새 친구 서윤이가 왔어요. 서윤이는 휠체어를 타요. 교문에서 과학실까지 서윤이 자리에서 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
    m: '가상중학교 친구들과 과학실까지 가야 해요. 휠체어를 타는 서윤, 앞이 보이지 않는 도현의 자리에서 차례로 학교 지도를 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
    h: '가상고등학교 친구들과 과학실까지 가야 해요. 휠체어를 타는 서윤, 앞이 보이지 않는 도현, 소리를 듣기 어려운 하린의 자리에서 차례로 학교 지도를 걸어 보고, 막힌 곳을 고쳐 길을 열어요.',
  },
  go: '교문에서 출발하기',
  badge: '길 여는 사람',
  help: ['naapd', '1388', 'wee'],
  cards: [
    { t: '장애는 환경에서 커져요', b: '계단뿐인 입구, 자막 없는 방송처럼 막힌 환경이 장애를 더 크게 만들어요. 환경을 바꾸면 모두가 함께할 수 있어요.' },
    { t: '먼저 묻고 도와요', b: '도움이 필요해 보여도 "도와줄까?" 하고 먼저 물어요. 원하는 방법으로 돕고, 괜찮다고 하면 존중해요.' },
    { t: '바른 말 쓰기', b: { e: '"장애우" 말고 "장애인", "정상인" 말고 "비장애인"이라고 해요. 다르게 걷는 것은 이상한 것이 아니에요.', m: '"장애우" 말고 "장애인", "정상인" 말고 "비장애인"이라고 해요. "벙어리 냉가슴", "눈먼 돈"처럼 장애를 빗댄 말도 쓰지 않아요.' } },
    { t: '함께 만드는 규칙', b: '빼 주는 것은 배려가 아니라 배제예요. 규칙과 방법을 바꿔 모두가 선수로 뛰게 해요.' },
  ],
  stages: [
    { id: 'map', label: '지도 걷기', title: '교문에서 과학실까지', what: '친구의 자리에서 지도를 걷고, 막힌 곳마다 알맞은 방법으로 고쳐요.',
      run(el, done, ctx) { disabilityMap(el, done, ctx); } },
    { id: 'pop', label: '응원석', title: '응원석 말 잡기', what: '떠오르는 말풍선 가운데 편견이 담긴 말만 시간 안에 눌러 막아요. 좋은 응원을 누르면 하트가 줄어요.',
      run(el, done, ctx) { disabilityPop(el, done, ctx); } },
    { id: 'relay', label: '작전판', title: '반 대항 이어달리기 작전판', what: '규칙 카드 3장을 골라 모두가 뛰는 경기를 만들어요.',
      run(el, done, ctx) { disabilityRelay(el, done, ctx); } },
    { id: 'hunt', label: '축제장 돋보기', title: '축제장 돋보기', what: '학교 축제장에서 함께 즐기지 못하게 막는 곳을 시간 안에 찾아 눌러요.',
      run(el, done, ctx) { disabilityHunt(el, done, ctx); } },
    { id: 'clear', label: '장벽 치우기', title: '길 위의 장벽 치우기', what: '떨어지는 카드 가운데 장벽과 차별 행동만 맞혀 치우고, 모두에게 편한 시설과 배려는 그냥 보내요.',
      run(el, done, ctx) { disabilityClear(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 축제 주간', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, DISABILITY_DC); } },
  ],
  reflect: {
    e: '서윤이 자리에서 학교를 걸어 보니 어땠나요? 우리 학교에서 고치고 싶은 곳 한 군데를 써 보세요.',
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
    later(el, 800, () => caseWave(F, { title: '길에서 만난 순간', skin: 'note', say: '학교 안팎에서 만난 순간이에요. 존중하는 행동을 골라요', cases: DIS_MAP_CASES }, w => {
      score += w.score; max += w.max; wrong.push(...w.wrong);
      F.say('');
      keyCard(F, {
        title: '막힌 길을 여는 방법',
        points: [
          { i: '장벽은 환경에', t: '계단, 무거운 문, 방송만 있는 안내가 길을 막아요' },
          { i: '모두에게 좋은 길', t: '경사로, 자동문, 자막은 모두가 편해요 (유니버설 디자인)', miss: wrong.length > 0 },
          { i: '혼자 움직일 수 있게', t: '매번 들어 주기보다 길 자체를 고쳐요', miss: wrong.length > 0 },
          { i: '먼저 묻기', t: '돕기 전에 "도와줄까?" 묻고, 원하는 방법으로 도와요', miss: w.wrong.length > 0 },
        ],
        four: true, note: `맞힌 수 ${score} / ${max} · 남은 코인 ${coins}${budget ? ' · 예산 추가 요청' : ''}`, next: '응원석으로',
      }, () => done({ score, max, wrong, skipEnd: true, summary: `장벽 ${fixed.size}곳을 고쳤어요.` }));
    }));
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
      caseWave(F, { title: '경기 날', skin: 'chat', say: '경기 날 생긴 일이에요. 모두가 즐기는 쪽을 골라요', cases: DIS_RELAY_CASES }, w => {
        F.say('');
        keyCard(F, { title: `${g.title}`, points: pts, four: pts.length === 4, note: `참여 ${P} · 공정 ${Fa} · 재미 ${J} · 경기 날 ${w.score} / ${w.max}`, next: '축제장 돋보기로' },
          () => done(Object.assign({ score: good + w.score, max: pick + w.max, wrong: bad.map(c => 'card-' + c.id).concat(w.wrong), skipEnd: true, summary: `참여 ${P}, 공정 ${Fa}, 재미 ${J}` }, g)));
      });
    });
  };
  calc();
}

// ---- 5라운드로 늘린 부분: 응원석 말 잡기, 축제장 돋보기, 결정의 순간 ----
function disabilityPop(el, done, ctx) {
  popRush(el, done, ctx, {
    cls: 'pr-dis', labs: ['막은 말', '지나간 좋은 말'], pop: '막았다!',
    deco: `<svg class="pr-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="250" fill="#ccfbf1"/><path d="M0 170h400v80H0z" fill="#86efac"/><path d="M0 170h400" stroke="#15803d" stroke-width="3"/><path d="M20 210h360" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><g fill="#99f6e4" stroke="#1f1b4d" stroke-width="2"><rect x="0" y="20" width="400" height="22"/><rect x="0" y="60" width="400" height="22"/><rect x="0" y="100" width="400" height="22"/></g></svg>`,
    items: [
      { who: '관중석', t: '장애우들도 이어달리기 나왔네', hit: true, tag: 'name', why: '"장애우" 대신 "장애인"이라고 말해요' },
      { who: '관중석', t: '정상인 팀이 당연히 이기겠지', hit: true, tag: 'name', why: '"정상인" 대신 "비장애인"이라고 말해요' },
      { who: '관중석', t: '휠체어 타는데 무슨 달리기야', hit: true, tag: 'bias', why: '할 수 없을 거라 단정하는 것은 편견이에요' },
      { who: '관중석', t: '앞이 안 보이는데 불쌍하다', hit: true, tag: 'bias', why: '불쌍하게 보는 것도 편견이에요. 함께 응원해요' },
      { who: '관중석', t: '쟤네 반은 벙어리 냉가슴이네', hit: true, tag: 'meta', why: '장애를 빗댄 말은 쓰지 않아요', lv: 'mh' },
      { who: '관중석', t: '눈먼 돈 생긴 것처럼 신났네', hit: true, tag: 'meta', why: '장애를 빗댄 말은 쓰지 않아요', lv: 'mh' },
      { who: '관중석', t: '쟤는 왜 저렇게 걸어? 이상해', hit: true, tag: 'bias', why: '다르게 걷는 것은 이상한 것이 아니에요', lv: 'e' },
      { who: '친구', t: '서윤아 파이팅! 바퀴 소리 멋지다', hit: false, why: '함께 응원하는 좋은 말이에요' },
      { who: '친구', t: '도와줄까? 먼저 물어보자', hit: false, why: '도움은 먼저 묻는 것이 좋아요' },
      { who: '친구', t: '수어로 응원하는 법 배워 왔어', hit: false, why: '모두에게 닿는 응원이에요' },
      { who: '친구', t: '같이 뛸 수 있게 규칙 바꾸자', hit: false, why: '모두가 참여하는 방법을 찾는 말이에요' },
      { who: '친구', t: '전광판에 자막도 켜 주세요', hit: false, why: '소리를 듣기 어려운 친구도 함께 볼 수 있어요', lv: 'mh' },
    ],
    life: { e: 5.5, m: 4.5, h: 3.8 }, gap: { e: 1.8, m: 1.5, h: 1.3 },
    title: '응원석 말 잡기',
    intro: '체육대회 응원석에서 말풍선이 떠올라요. 편견이나 차별이 담긴 말은 사라지기 전에 눌러 막고, 좋은 응원은 그냥 둬요. 좋은 말을 누르거나 나쁜 말을 놓치면 하트가 줄어요.',
    say: '편견이 담긴 말만 눌러 막아요',
    key: {
      title: '응원석에서 막은 말',
      points: [
        { i: '바른 이름', t: '"장애우", "정상인" 대신 "장애인", "비장애인"', miss: 'name' },
        { i: '편견', t: '할 수 없다고 단정하거나 불쌍하게 보는 것도 편견이에요', miss: 'bias' },
        { i: '빗댄 말', t: '"벙어리 냉가슴", "눈먼 돈"처럼 장애를 빗댄 말은 쓰지 않아요', miss: 'meta', lv: 'mh' },
        { i: '좋은 응원', t: '먼저 묻고, 모두에게 닿는 방법으로 함께 응원해요' },
      ],
    },
    next: '작전판으로',
  });
}

function disabilityHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#e0f2fe"/><rect y="168" width="400" height="82" fill="#d6d3d1"/><path d="M0 168h400" stroke="#78716c" stroke-width="3"/>
    <path d="M0 6l40 14 40-14 40 14 40-14 40 14 40-14 40 14 40-14 40 14 40-14" fill="none" stroke="#f472b6" stroke-width="2.5"/>
    <g fill="#facc15" stroke="${K}" stroke-width="1.5"><path d="M20 10l8 10h-16z"/><path d="M100 10l8 10h-16z"/><path d="M180 10l8 10h-16z"/><path d="M260 10l8 10h-16z"/><path d="M340 10l8 10h-16z"/></g>
    <rect x="132" y="232" width="168" height="10" fill="#fde047" stroke="${K}" stroke-width="2"/>`;
  const O = [
    { id: 'stair', x: 14, y: 70, w: 128, h: 100, label: '공연 무대와 계단', art: `<g><rect x="30" y="74" width="110" height="64" rx="4" fill="#a78bfa" stroke="${K}" stroke-width="3"/><text x="85" y="104" text-anchor="middle" font-family="Jua" font-size="14" fill="#fff">축제 무대</text>
      <path d="M14 168h16v-10h-8v-10h8v-10" fill="#e7e5e4" stroke="${K}" stroke-width="2.5"/><path d="M30 138h-16v30" fill="none" stroke="${K}" stroke-width="2.5"/><text x="20" y="128" font-family="Jua" font-size="8" fill="${K}">계단뿐</text></g>` },
    { id: 'block', x: 150, y: 186, w: 104, h: 60, label: '점자블록 위 자전거', art: `<g><rect x="150" y="216" width="104" height="14" fill="#fde047" stroke="${K}" stroke-width="2"/><path d="M158 223h88" stroke="#ca8a04" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="176" cy="222" r="14" fill="none" stroke="${K}" stroke-width="3"/><circle cx="224" cy="222" r="14" fill="none" stroke="${K}" stroke-width="3"/><path d="M176 222l18-22h22l8 22M194 200l-4-8h-8M212 200l4-8" fill="none" stroke="#ef4444" stroke-width="3"/></g>` },
    { id: 'small', x: 262, y: 28, w: 64, h: 62, label: '작은 글씨 안내판', art: huSign(262, 28, 64, 62, '#fff', [['공연 순서', 7], ['1. 밴드 2. 댄스 3. 합창', 4.5], ['4. 마술 5. 연극', 4.5], ['※ 글씨만 있음', 5, '#94a3b8']]) },
    { id: 'sound', x: 334, y: 26, w: 60, h: 70, label: '안내 방송 스피커와 화면', art: `<g><rect x="338" y="30" width="52" height="34" rx="4" fill="#1e293b" stroke="${K}" stroke-width="2.5"/><text x="364" y="51" text-anchor="middle" font-family="Jua" font-size="8" fill="#94a3b8">자막 없음</text>
      <path d="M350 70h12l10-8v28l-10-8h-12z" fill="#64748b" stroke="${K}" stroke-width="2"/><path d="M378 70q6 6 0 12M383 66q10 10 0 20" fill="none" stroke="${K}" stroke-width="2"/></g>` },
    { id: 'seat', x: 150, y: 100, w: 106, h: 66, label: '관람석 의자', art: `<g>${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${156 + c * 19}" y="${106 + r * 19}" width="15" height="15" rx="3" fill="#fb923c" stroke="${K}" stroke-width="1.8"/>`).join('')).join('')}<text x="203" y="100" text-anchor="middle" font-family="Jua" font-size="8" fill="${K}">관람석 (빈틈 없음)</text></g>` },
    { id: 'food', x: 264, y: 112, w: 72, h: 56, label: '먹거리 부스', art: huSign(264, 112, 72, 56, '#fef3c7', [['먹거리', 11], ['떡꼬치 · 주스', 8.5]], { center: true }) },
    { id: 'balloon', x: 344, y: 104, w: 48, h: 64, label: '풍선', art: `<g><path d="M360 136v32M376 134v34" stroke="${K}" stroke-width="1.5"/><ellipse cx="360" cy="122" rx="11" ry="14" fill="#f472b6" stroke="${K}" stroke-width="2"/><ellipse cx="378" cy="118" rx="11" ry="14" fill="#60a5fa" stroke="${K}" stroke-width="2"/></g>` },
    { id: 'tree', x: 40, y: 176, w: 66, h: 66, label: '나무', art: `<g><rect x="68" y="210" width="10" height="30" fill="#92400e" stroke="${K}" stroke-width="2"/><circle cx="73" cy="198" r="22" fill="#4ade80" stroke="${K}" stroke-width="2.5"/></g>` },
  ];
  const A = huArt('학교 축제장 그림', bg, O);
  const T = {
    stair: { n: '계단뿐인 무대', t: '경사로가 없으면 휠체어를 타는 친구는 무대에 오를 수 없어요.' },
    block: { n: '막힌 점자블록', t: '점자블록 위에 물건을 두면 흰지팡이로 걷는 친구의 길이 끊겨요.' },
    small: { n: '글씨만 작은 안내', t: '큰 글씨, 그림, 점자를 함께 쓰면 더 많은 사람이 읽어요.' },
    sound: { n: '소리로만 하는 안내', t: '자막이나 수어가 없으면 소리를 듣기 어려운 친구는 안내를 놓쳐요.' },
    seat: { n: '휠체어 자리 없음', t: '관람석에 휠체어가 들어갈 빈자리를 남겨 둬요.' },
  };
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, targets: T, noteTitle: '장벽 노트',
    decoys: { food: '먹거리 부스는 문제가 없어요.', balloon: '풍선 장식은 괜찮아요.', tree: '나무 그늘은 쉬어 가기 좋아요.' },
    title: '축제장 돋보기: 함께 즐기지 못하게 막는 곳',
    intro: '학교 축제장에 누군가는 함께 즐기지 못하는 장벽 5곳이 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.',
    say: '함께 즐기지 못하게 막는 곳을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '다음 라운드로',
  });
}

const DISABILITY_DC = {
  bg: '#ccfbf1', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
  meters: [{ id: 'join', label: '함께하기', color: '#14b8a6' }, { id: 'respect', label: '존중', color: '#8b5cf6' }, { id: 'change', label: '환경 바꾸기', color: '#f59e0b' }],
  nodes: {
    n1: { who: '서윤', c: '#14b8a6', next: 'n2', text: '축제 날, 휠체어를 타는 서윤이가 무대에서 노래하고 싶어 해요. 그런데 무대엔 계단뿐이에요.',
      choices: [
        { t: '학생회에 경사로를 놓거나 무대 앞 공연 자리를 만들자고 함께 제안한다', tag: 'good', fx: { change: 15, join: 10 }, res: '학생회가 경사로를 빌려 왔어요.', why: '문제는 서윤이가 아니라 계단뿐인 무대예요. 환경을 바꾸면 함께할 수 있어요.' },
        { t: '"다음에 하면 되지"라고 달랜다', tag: 'mid', fx: { join: -10 }, res: '서윤이는 객석에서 구경만 했어요.', why: '다음으로 미루기보다 지금 바꿀 방법을 찾아봐요.' },
        { t: '"그럼 넌 보기만 해"라고 말한다', tag: 'bad', fx: { join: -15, respect: -10 }, res: '서윤이가 조용히 자리를 떴어요.', why: '함께할 권리를 빼앗는 말이에요.' },
      ] },
    n2: { who: '도현', c: '#f59e0b', next: 'n3', text: '앞이 보이지 않는 도현이가 급식실까지 같이 가 달라고 해요.',
      choices: [
        { t: '"내 팔꿈치 잡을래?" 하고 도현이가 원하는 방법을 묻고 반 걸음 앞에서 걷는다', tag: 'good', fx: { respect: 15, join: 10 }, res: '도현이가 편하게 따라왔어요.', why: '도울 때는 먼저 묻고 원하는 방식으로 도와요.' },
        { t: '말없이 팔을 잡아끌고 간다', tag: 'mid', fx: { respect: -10 }, res: '도현이가 깜짝 놀랐어요.', why: '갑자기 몸을 끌면 놀라고 위험해요. 먼저 말을 걸어요.' },
        { t: '장난으로 흰지팡이를 숨긴다', tag: 'bad', fx: { respect: -15, join: -10 }, res: '도현이가 그 자리에서 움직이지 못했어요.', why: '흰지팡이는 도현이의 눈과 같아요. 절대 장난치지 않아요.' },
      ] },
    n3: { who: '하린', c: '#ef4444', next: 'n4', text: { e: '모둠 회의에서 다들 빨리 말해서 소리를 듣기 어려운 하린이가 못 따라와요.', m: '모둠 회의에서 다들 한꺼번에 말해서 소리를 듣기 어려운 하린이가 못 따라와요.' },
      choices: [
        { t: '한 사람씩 얼굴을 보며 말하고, 정한 것은 종이에 적어 보여 주자고 한다', tag: 'good', fx: { join: 15, change: 10 }, res: '하린이가 좋은 의견을 냈어요.', why: '말하는 방법만 바꿔도 모두가 참여할 수 있어요.' },
        { t: '회의가 끝나고 결과만 알려 준다', tag: 'mid', fx: { join: -5 }, res: '하린이는 의견을 낼 기회가 없었어요.', why: '결과만이 아니라 과정에도 함께해요.' },
        { t: '"알아서 따라와"라고 한다', tag: 'bad', fx: { join: -15, respect: -10 }, res: '하린이가 모둠에서 멀어졌어요.', why: '함께할 방법을 찾는 것이 모둠의 몫이에요.' },
      ] },
    n4: { who: '민재', c: '#0ea5e9', item: 'phone', next: 'n5', text: '민재가 단톡방에 장애를 빗댄 별명으로 다른 친구를 놀려요.',
      choices: [
        { t: '"그 말은 장애를 낮추는 말이야. 쓰지 말자"라고 말한다', tag: 'good', fx: { respect: 15 }, res: '민재가 메시지를 지웠어요.', why: '장애를 놀림거리로 쓰는 말은 차별이에요.' },
        { t: '그냥 못 본 척한다', tag: 'mid', fx: { respect: -5 }, res: '별명이 계속 쓰였어요.', why: '작은 말 한마디가 분위기를 바꿔요.' },
        { t: '웃음 이모티콘을 보낸다', tag: 'bad', fx: { respect: -15, join: -5 }, res: '다른 친구들도 따라 썼어요.', why: '웃음도 차별에 함께하는 신호가 돼요.' },
      ] },
    n5: { who: '반 친구들', c: '#f97316', next: null, text: '체육대회 피구 연습에서 "서윤이는 빼자"는 말이 나와요.',
      choices: [
        { t: '굴려서 던지기, 구역 나누기처럼 모두가 할 수 있게 규칙을 바꾸자고 한다', tag: 'good', fx: { join: 15, change: 15 }, res: '새 규칙으로 더 신나는 경기가 됐어요.', why: '규칙을 바꾸면 모두가 함께 뛸 수 있어요.' },
        { t: '서윤이에게 심판만 맡기자고 한다', tag: 'mid', fx: { join: -5 }, res: '서윤이는 경기에 나서지 못했어요.', why: '선수로 함께할 방법부터 찾아봐요.' },
        { t: '"맞아, 빼자"에 동의한다', tag: 'bad', fx: { join: -15, respect: -10 }, res: '서윤이가 혼자 교실로 돌아갔어요.', why: '빼는 것은 가장 쉬운 차별이에요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '길 여는 사람', text: '환경을 바꾸고 함께하는 방법을 찾았어요.' },
    { min: 58, grade: 'A', title: '함께 걷는 친구', text: '대부분 함께했어요. 망설인 장면을 다시 떠올려 봐요.' },
    { min: 40, grade: 'B', title: '아직은 구경꾼', text: '마음은 있었지만 행동이 늦었어요.' },
    { min: 0, grade: 'C', title: '다시 걷는 길', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '환경 바꾸기', t: '막힌 곳을 고치면 장애는 줄어들어요' },
    { i: '먼저 묻기', t: '도울 땐 묻고, 원하는 방식으로' },
    { i: '함께 규칙', t: '빼지 말고 모두가 할 수 있게 바꿔요' },
  ],
};

// ---- 지도 걷기·작전판 뒤에 덧붙인 상황 카드 ----
// 근거: 보건복지부·한국장애인개발원 장애인 인식개선 교육 자료의 장애 유형별 에티켓(안내 보행, 안내견, 수어·필담), 장애인복지법 제40조(보조견).
const DIS_MAP_CASES = [
  { id: 'g1', tag: '복도', who: '도현 (앞이 보이지 않아요)', q: '도현이가 처음 가는 음악실을 찾고 있어요.', opts: [
    { t: '"도와줄까?" 묻고, 원하면 내 팔꿈치 위를 잡게 하고 반 걸음 앞에서 걸어요', ok: true, why: '안내할 때는 먼저 묻고, 내 팔을 잡게 해서 내가 반 걸음 앞에서 걸어요.' },
    { t: '말없이 도현이 팔을 잡아끌어요', why: '갑자기 잡아끌면 놀라고 위험해요. 먼저 물어요.' },
    { t: '"저기 저쪽이야" 하고 손가락으로 가리켜요', why: '보이지 않으니 "왼쪽으로 열 걸음"처럼 말로 알려 줘요.' },
  ] },
  { id: 'g2', tag: '경사로 앞', who: '서윤 (휠체어를 타요)', q: '서윤이가 가파른 경사로 앞에서 잠깐 멈췄어요.', opts: [
    { t: '"밀어 줄까?" 먼저 묻고, 괜찮다고 하면 기다려요', ok: true, why: '휠체어는 몸의 일부와 같아요. 허락 없이 밀지 않아요.' },
    { t: '바로 뒤에서 휠체어를 밀어요', why: '허락 없이 밀면 놀라고 위험할 수 있어요.' },
    { t: '서윤이 대신 다른 길을 혼자 정해 줘요', why: '어디로 갈지는 서윤이가 정해요.' },
  ] },
  { id: 'g3', tag: '급식실', who: '하린 (소리를 듣기 어려워요)', q: '하린이에게 내일 일정이 바뀌었다고 알려 줘야 해요.', opts: [
    { t: '얼굴을 마주 보고 천천히 말하거나 휴대폰에 글로 써서 보여 줘요', ok: true, why: '입 모양이 보이게 말하거나 글, 수어로 전하면 잘 통해요.' },
    { t: '뒤에서 큰 소리로 외쳐요', why: '크게 말해도 들리지 않을 수 있어요. 얼굴을 보며 전해요.' },
    { t: '"나중에 다른 친구가 알려 주겠지" 하고 넘어가요', why: '정보에서 빠지는 것도 차별이 될 수 있어요.' },
  ] },
  { id: 'g4', tag: '교문 앞', q: '안내견과 함께 걷는 분이 지나가요. 강아지가 너무 귀여워요.', opts: [
    { t: '부르거나 만지지 않고 길을 비켜 줘요', ok: true, why: '안내견은 일하는 중이에요. 부르거나 만지거나 먹이를 주면 안내에 방해가 돼요.' },
    { t: '"멍멍아" 부르며 쓰다듬어요', why: '안내견이 집중을 잃으면 함께 걷는 분이 위험해요.' },
    { t: '간식을 줘요', why: '먹이를 주면 안내견이 일에 집중하지 못해요.' },
  ] },
  { id: 'g5', tag: '자전거 거치대', q: '바닥의 노란 점자블록 위에 자전거가 세워져 있어요.', opts: [
    { t: '자전거를 옆으로 옮기고 블록 위에는 아무것도 두지 않아요', ok: true, why: '점자블록은 앞이 보이지 않는 사람의 길이에요. 막으면 부딪히거나 길을 잃어요.' },
    { t: '내 자전거도 그 옆에 세워요', why: '점자블록 위는 비워 둬요.' },
    { t: '잠깐이니 그대로 둬요', why: '잠깐이라도 부딪힐 수 있어요.' },
  ] },
];
const DIS_RELAY_CASES = [
  { id: 'j1', tag: '작전 회의', who: '반 친구', q: '"서윤이 있으면 우리 팀 질 것 같아."', opts: [
    { t: '"같이 작전 짜서 이길 방법을 찾자"', ok: true, why: '팀은 함께 뛰고 함께 이겨요. 각자 잘하는 구간을 나누면 돼요.' },
    { t: '"그럼 서윤이는 빼자"', why: '빼 주는 것은 배제예요.' },
    { t: '못 들은 척해요', why: '편견이 담긴 말에는 다른 생각을 말해 줘요.' },
  ] },
  { id: 'j2', tag: '출발선', who: '하린', q: '하린이가 출발 총소리를 듣지 못해 늦게 출발했어요.', opts: [
    { t: '깃발이나 손 신호를 함께 쓰자고 심판에게 말해요', ok: true, why: '소리와 눈으로 보는 신호를 함께 쓰면 모두 같은 때 출발해요.' },
    { t: '"집중을 안 해서 그래"라고 말해요', why: '하린이 탓이 아니라 신호 방법이 문제예요.' },
    { t: '하린이 구간만 기록을 빼요', why: '방법을 바꾸면 하린이도 똑같이 겨룰 수 있어요.' },
  ] },
  { id: 'j3', tag: '응원석', q: '서윤이 차례에 누군가 "장애가 있는데 뛰다니 대단하다!"라고 외쳐요.', opts: [
    { t: '다른 선수처럼 "서윤아, 힘내!"라고 똑같이 응원해요', ok: true, why: '장애를 앞세운 지나친 칭찬보다 한 선수로 똑같이 응원하는 게 존중이에요.' },
    { t: '더 크게 "불쌍한데 잘한다!"라고 외쳐요', why: '불쌍하다는 말은 동정이에요. 선수로 대해요.' },
    { t: '응원하지 않아요', why: '서윤이도 우리 팀 선수예요.' },
  ] },
  { id: 'j4', tag: '도현의 구간', who: '도현', q: '도현이가 직선 구간을 혼자 뛰기 어려워해요.', lv: 'mh', opts: [
    { t: '끈을 함께 잡고 옆에서 뛰는 가이드 러너를 해 줘요', ok: true, why: '패럴림픽 육상에서도 앞이 보이지 않는 선수는 끈으로 연결된 가이드 러너와 함께 뛰어요.' },
    { t: '도현이 구간을 내가 대신 뛰어요', why: '대신 뛰면 도현이의 기회가 사라져요.' },
    { t: '"조심해!"라고만 외쳐요', why: '어디로 어떻게 가는지 함께 알려 줘야 해요.' },
  ] },
  { id: 'j4e', tag: '경기 뒤', who: '서윤', q: '"다음엔 나도 첫 번째 주자 하고 싶어."', lv: 'e', opts: [
    { t: '"좋아! 같이 연습하자"', ok: true, why: '서윤이도 원하는 자리를 고를 수 있어요.' },
    { t: '"넌 마지막이 편하잖아"', why: '무엇이 편한지는 서윤이가 정해요.' },
    { t: '"선생님이 안 된대"라고 지어내요', why: '함께 방법을 찾아요.' },
  ] },
  { id: 'j5', tag: '결승선', who: '반 친구', q: '우리 팀이 2등을 하자 한 친구가 "서윤이 때문이야"라고 해요.', opts: [
    { t: '"우리 모두 함께 뛰었어. 다음 작전을 같이 짜자"', ok: true, why: '결과는 팀 모두의 것이에요. 한 사람 탓으로 돌리지 않아요.' },
    { t: '"맞아, 다음엔 서윤이 빼자"', why: '빼는 것은 배제예요.' },
    { t: '서윤이를 피해요', why: '탓하는 말이 들릴 때 곁에 있어 주는 게 힘이 돼요.' },
  ] },
];

// 6라운드: 길 위의 장벽 치우기(슈팅). 동네 체험학습 길에서 만나는 장벽과 차별 행동만 맞혀 치워요. 인물, 가게, 장소는 모두 가상입니다.
function disabilityClear(el, done, ctx) {
  shooter(el, done, ctx, {
    labs: ['치운 장벽', '지나간 좋은 길'], pop: '치웠다!', gun: '치우기',
    deco: `<svg class="sh-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="dicg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f766e"/><stop offset="1" stop-color="#134e4a"/></linearGradient></defs><rect width="400" height="250" fill="url(#dicg)"/><g fill="#99f6e4" opacity=".22"><rect x="18" y="40" width="70" height="60" rx="4"/><rect x="300" y="30" width="80" height="70" rx="4"/><rect x="150" y="60" width="90" height="40" rx="4"/></g><g fill="#fde047" opacity=".35"><rect x="0" y="214" width="400" height="10"/></g><path d="M0 238h400" stroke="#5eead4" stroke-width="2" stroke-dasharray="12 10" opacity=".4"/></svg>`,
    items: [
      { who: '식당 입구', t: '"강아지는 안 돼요" 안내견 손님을 막아요', hit: true, tag: 'dog', why: '안내견은 식당, 가게, 버스에 함께 들어갈 수 있어요. 막으면 안 되고, 법으로도 금지돼 있어요' },
      { who: '영화관', t: '2층 상영관 가는 길이 계단뿐이에요', hit: true, tag: 'barrier', why: '경사로나 승강기가 있어야 휠체어를 타는 사람도 영화를 봐요' },
      { who: '인도', t: '점자블록 위에 세워 둔 킥보드', hit: true, tag: 'barrier', why: '점자블록은 앞이 보이지 않는 사람의 길이에요. 위에는 아무것도 두지 않아요' },
      { who: '분식집', t: '손이 닿지 않게 높은 주문 화면만 있어요', hit: true, tag: 'barrier', why: '낮은 화면, 음성 안내, 직원 도움이 함께 있어야 누구나 주문해요' },
      { who: '횡단보도', t: '흰지팡이 든 사람의 팔을 말없이 잡아끌어요', hit: true, tag: 'ask', why: '먼저 "도와드릴까요?" 묻고, 원하는 방법으로 도와요' },
      { who: '버스 정류장', t: '휠체어 승객을 보고도 그냥 출발하는 버스', hit: true, tag: 'bias', why: '휠체어를 타는 사람도 버스를 탈 수 있어야 해요. 저상버스는 경사판을 내려 태워요', lv: 'mh' },
      { who: '안내 창구', t: '휠체어 손님 대신 옆 사람에게만 말해요', hit: true, tag: 'bias', why: '본인에게 직접 말해요. 무엇을 할지는 본인이 정해요', lv: 'mh' },
      { who: '박물관', t: '설명 영상에 자막도 수어도 없어요', hit: true, tag: 'barrier', why: '자막과 수어가 있으면 소리를 듣기 어려운 사람도 함께 봐요', lv: 'h' },
      { who: '놀이터', t: '"위험하니까 넌 구경만 해" 하고 빼 버려요', hit: true, tag: 'bias', why: '할 수 있는지는 본인에게 묻고, 함께 놀 방법을 찾아요', lv: 'e' },
      { who: '편의점', t: '입구에 턱만 있고 경사로가 없어요', hit: true, tag: 'barrier', why: '작은 턱도 휠체어를 타는 사람에게는 벽이에요. 경사로를 놓아요' },
      { who: '학원 상담', t: '"장애가 있으면 등록은 어려워요"', hit: true, tag: 'bias', why: '장애를 이유로 배울 기회를 막으면 차별이에요', lv: 'mh' },
      { who: '정류장', t: '바닥이 낮은 버스가 경사판을 내려요', hit: false, why: '저상버스는 휠체어, 유모차, 어르신 모두에게 편해요' },
      { who: '친구', t: '"도와드릴까요?" 먼저 묻기', hit: false, why: '돕기 전에 묻는 것이 존중이에요' },
      { who: '박물관', t: '큰 글씨와 그림이 함께 있는 안내판', hit: false, why: '더 많은 사람이 쉽게 읽어요' },
      { who: '영화관', t: '한글 자막과 화면 해설이 나오는 상영', hit: false, why: '모두가 함께 보는 영화예요' },
      { who: '식당', t: '"안내견과 함께 오세요" 안내 스티커', hit: false, why: '안내견과 함께 오는 손님을 반기는 표시예요' },
      { who: '횡단보도', t: '소리로 신호를 알려 주는 버튼', hit: false, why: '앞이 보이지 않는 사람도 건널 때를 알 수 있어요', lv: 'e' },
      { who: '버스 안', t: '다음 정류장을 소리와 글자로 알려요', hit: false, why: '보이지 않는 사람도, 듣기 어려운 사람도 내릴 곳을 알아요' },
      { who: '안내 창구', t: '필담용 메모판을 준비해 둬요', hit: false, why: '글로 주고받으면 듣기 어려운 사람도 편하게 물어요', lv: 'mh' },
      { who: '회사', t: '휠체어 높이에 맞춘 책상을 둬요', hit: false, why: '일하는 환경을 맞추면 누구나 실력을 보여요', lv: 'h' },
    ],
    fall: { e: 8, m: 6.5, h: 5.5 }, gap: { e: 2.4, m: 2, h: 1.7 },
    title: '길 위의 장벽 치우기',
    intro: { e: '체험학습 날, 동네 길에 카드가 떨어져요. 아래 치우기 단추를 누르면 그 줄 맨 아래 카드를 맞혀요. 막힌 곳과 차별하는 행동만 치우고, 모두에게 편한 것은 그냥 내려보내요.', m: '동네 체험학습 길에 카드가 세 줄로 떨어져요. 치우기 단추(또는 숫자 1, 2, 3)를 누르면 그 줄 맨 아래 카드를 맞혀요. 장벽과 차별 행동만 치우고, 편의시설과 배려는 내려보내요. 틀리면 하트가 줄어요.' },
    say: '장벽과 차별 행동만 골라 치워요',
    key: {
      title: '모두가 다니는 길',
      points: [
        { i: '막힌 시설', t: '계단뿐인 길, 높은 주문 화면, 막힌 점자블록은 고쳐야 할 장벽이에요', miss: 'barrier' },
        { i: '안내견', t: '안내견은 식당, 가게, 버스에 함께 들어가요. 막으면 안 돼요', miss: 'dog' },
        { i: '먼저 묻기', t: '말없이 잡아끌지 말고 "도와드릴까요?" 먼저 물어요', miss: 'ask' },
        { i: '차별 행동', t: '태우지 않기, 빼 버리기, 본인 대신 정하기는 차별이에요. 본인에게 직접 물어요', miss: 'bias' },
        { i: '모두에게 편한 길', t: '저상버스, 자막, 큰 글씨 안내는 모두에게 편해요' },
      ],
    },
    next: '결정의 순간으로',
  });
}
