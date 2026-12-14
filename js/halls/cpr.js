// 심폐소생술관: 반응 확인과 도움 요청 -> 가슴압박 리듬 -> 자동심장충격기. 한 화면 무대와 단계별 핵심 카드.
// 기준: 질병관리청·대한심폐소생협회 「2025년 한국 심폐소생술 가이드라인」 브리핑(2026.1.29). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'cpr', title: '두 손 생명 리듬', topic: '심폐소생술·응급처치', color: '#dc2626', cs: '#991b1b', mark: '생',
  genre: '비법 카드와 5라운드: 체육관 돋보기, 도움 요청, 가슴압박, 자동심장충격기, 결정의 순간',
  summary: '체육관에서 어른이 쓰러졌어요. 반응을 확인하고, 119와 자동심장충격기를 부탁하고, 리듬에 맞춰 가슴을 눌러요.',
  story: {
    e: '방과 후 가상초등학교 체육관, 배드민턴을 치던 동네 어른이 갑자기 쓰러졌어요. 연습용 마네킹으로 배운 대로 생명을 잇는 순서를 해 봐요.',
    m: '토요일 가상중학교 체육관, 농구를 하던 동네 어른이 갑자기 쓰러졌어요. 구급차가 오기 전까지, 배운 순서대로 생명을 이어요.',
  },
  go: '체육관 둘러보기',
  badge: '생명 리듬 지킴이',
  help: ['119'],
  cards: [
    { t: '확인하고 콕 집기', b: '어깨를 두드리며 "괜찮으세요?" 물어요. 반응이 없으면 한 사람씩 콕 집어 119와 자동심장충격기를 부탁해요.' },
    { t: '헐떡임도 압박', b: '반응이 없고 숨을 안 쉬거나 헐떡이면 바로 가슴압박을 시작해요. 물은 절대 먹이지 않아요.' },
    { t: { e: '세게, 빠르게', m: '세게, 빠르게, 끊김 없이' }, b: { e: '가슴 정중앙을 두 손으로 분당 100~120회 빠르기로 세게 눌러요. 지치면 친구와 바꿔요.', m: '가슴 정중앙을 약 5cm 깊이로, 분당 100~120회 눌러요. 2분쯤마다 교대하고 압박이 끊기지 않게 해요.' } },
    { t: '자동심장충격기', b: '켜고, 그림대로 패드를 붙이고, 분석과 충격 때는 모두 물러나요. 충격 뒤에는 바로 다시 가슴압박이에요.' },
  ],
  stages: [
    { id: 'hunt', label: '체육관 돋보기', title: '체육관 돋보기', what: '운동 전에 체육관에서 응급 상황에 필요한 것을 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { cprHunt(el, done, ctx); } },
    { id: 'call', label: '도움 요청', title: '사람이 쓰러졌어요', what: '쓰러진 분의 반응을 확인하고, 주변 사람을 콕 집어 119와 자동심장충격기를 부탁해요.',
      run(el, done, ctx) { cprCall(el, done, ctx); } },
    { id: 'press', label: '가슴압박', title: '두 손으로 리듬 맞추기', what: '누를 곳과 손 모양을 고르고, 박자에 맞춰 가슴을 눌러요.',
      run(el, done, ctx) { cprPress(el, done, ctx); } },
    { id: 'aed', label: '자동심장충격기', title: '자동심장충격기가 도착했어요', what: '전원, 패드, 분석, 충격, 다시 가슴압박. 기계 안내를 따라 순서대로 눌러요.',
      run(el, done, ctx) { cprAed(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 공원에서 생긴 일', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, CPR_DC); } },
  ],
  reflect: {
    e: '사람이 쓰러진 것을 보면 내가 가장 먼저 할 일 두 가지를 순서대로 써 보세요.',
    m: '"누가 119 좀 불러 주세요"보다 한 사람을 콕 집어 부탁하는 것이 좋은 까닭을 오늘 체험과 함께 써 보세요.',
    h: '응급 상황에서 주변 사람이 망설이게 되는 이유와, 그 망설임을 줄이려면 무엇이 필요한지 써 보세요.',
  },
});

const cprBody = (extra = '') => `<svg class="cp-body" viewBox="0 0 200 120" aria-hidden="true">
  <rect x="2" y="82" width="196" height="36" rx="6" fill="#c08a4d" opacity=".35"/>
  <path d="M40 60q0-26 30-26h70q30 0 30 26t-30 26H70q-30 0-30-26z" fill="#93c5fd" stroke="#1f1b4d" stroke-width="3"/>
  <circle cx="22" cy="60" r="16" fill="#ffe0c2" stroke="#1f1b4d" stroke-width="3"/><path d="M16 56h4M16 64h4" stroke="#1f1b4d" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M70 36l-10-14M70 84l-10 14M150 36l14-10M150 84l14 10" stroke="#1f1b4d" stroke-width="7" stroke-linecap="round"/>${extra}</svg>`;

function cprCall(el, done, ctx) {
  const by = [{ id: 'red', n: '빨간 모자 학생', c: '#ef4444' }, { id: 'blue', n: '파란 티 어른', c: '#3b82f6' }, { id: 'green', n: '초록 가방 학생', c: '#22c55e' }];
  const roles = { r119: '119에 신고해 주세요', raed: '자동심장충격기를 가져다주세요' };
  let checked = false, score = 0, shout = false; const given = {}, wrong = [];
  const F = elFrame(el, `<div class="el-fit cp-gym">
      <div class="cp-court" aria-hidden="true"></div>
      <div class="cp-aedbox" aria-hidden="true"><b>AED</b><small>자동심장충격기</small></div>
      <button class="cp-down" id="dn" aria-label="쓰러진 어른">${cprBody()}<span class="cp-say" id="ds" hidden></span></button>
      ${by.map((b, k) => `<button class="cp-by" data-b="${b.id}" style="left:${12 + k * 30}%"><span>${person(b.c)}</span><b>${esc(b.n)}</b><em hidden></em></button>`).join('')}
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, `<button class="btn small" id="sh">"누가 좀 도와주세요!"</button>`);
  F.say('쓰러진 분을 눌러 반응을 확인해요');
  const pk = el.querySelector('#pk');
  el.querySelector('#dn').onclick = () => {
    if (checked) return; checked = true; score++; buzz(true);
    const ds = el.querySelector('#ds'); ds.hidden = false; ds.textContent = '"괜찮으세요?" 어깨를 두드려도 반응이 없어요';
    F.say('반응이 없고 숨을 제대로 쉬지 않아요. 주변 사람을 콕 집어 부탁해요', true);
  };
  el.querySelector('#sh').onclick = () => {
    if (!checked) { F.say('먼저 쓰러진 분의 반응을 확인해요', false); return; }
    if (!shout) { shout = true; wrong.push('shout'); }
    buzz(false); F.say('"누가"라고 하면 모두 서로 미루기 쉬워요. 한 사람을 콕 집어 부탁해요', false);
  };
  el.querySelectorAll('.cp-by').forEach(b => b.onclick = () => {
    if (!checked) { buzz(false); F.say('먼저 쓰러진 분의 반응을 확인해요', false); if (!wrong.includes('order')) wrong.push('order'); return; }
    if (b.classList.contains('given') || !pk.hidden) return;
    const who = by.find(x => x.id === b.dataset.b);
    pk.hidden = false;
    pk.innerHTML = `<p><b>${esc(who.n)}</b>에게 뭐라고 할까요?</p>${Object.entries(roles).filter(([k]) => !given[k]).map(([k, t]) => `<button class="cp-role" data-r="${k}">"${esc(who.n)}, ${esc(t)}"</button>`).join('')}<button class="btn small" data-r="x">닫기</button>`;
    pk.querySelectorAll('[data-r]').forEach(r => r.onclick = () => {
      pk.hidden = true; pk.innerHTML = '';
      if (r.dataset.r === 'x') return;
      given[r.dataset.r] = who.id; score++; buzz(true);
      b.classList.add('given'); const em = b.querySelector('em'); em.hidden = false; em.textContent = r.dataset.r === 'r119' ? '119 신고 중' : 'AED 가지러 감';
      F.say(r.dataset.r === 'r119' ? `${who.n}가 119에 전화해요. 119 상담 요원이 할 일을 안내해 줘요` : `${who.n}가 자동심장충격기를 가지러 뛰어가요`, true);
      if (given.r119 && given.raed) later(el, 1600, end);
    });
  });
  const end = () => {
    F.say('');
    const sc = Math.max(0, score - (shout ? 1 : 0)), mx = 3;
    keyCard(F, {
      title: '쓰러진 사람을 보면',
      points: [
        { i: '반응 확인', t: '어깨를 두드리며 "괜찮으세요?" 반응과 숨을 살펴요', miss: wrong.includes('order') },
        { i: '119', t: '한 사람을 콕 집어 "119에 신고해 주세요"', miss: shout },
        { i: '충격기', t: '다른 한 사람에게 "자동심장충격기를 가져다주세요"' },
      ],
      note: `점수 ${sc} / ${mx}`, next: '가슴압박 시작',
    }, () => done({ score: sc, max: mx, wrong, skipEnd: true }));
  };
}

function cprPress(el, done, ctx) {
  const N = lv() === 'e' ? 20 : 30;
  const spots = [
    { id: 'mid', x: 45, y: 50, ok: true, why: '가슴 정중앙이에요' },
    { id: 'left', x: 45, y: 30, ok: false, why: '심장이 왼쪽이어도 누르는 곳은 가슴 정중앙이에요' },
    { id: 'belly', x: 70, y: 50, ok: false, why: '배를 누르면 심장을 짜 줄 수 없어요. 가슴 정중앙이에요' },
    { id: 'neck', x: 20, y: 50, ok: false, why: '목은 누르지 않아요. 가슴 정중앙이에요' },
  ];
  const hands = shuffle([
    { id: 'lock', t: '두 손을 겹쳐 깍지 끼기', ok: true },
    { id: 'finger', t: '손가락 두 개로 콕콕', ok: false },
    { id: 'fist', t: '주먹으로 두드리기', ok: false },
  ]);
  let score = 0, phase = 1, n = 0, times = [], spotMiss = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit cp-mat">
      <div class="cp-top">${cprBody()}
        ${spots.map(s => `<button class="cp-spot" data-s="${s.id}" style="left:${s.x}%;top:${s.y}%" aria-label="누를 곳 후보"></button>`).join('')}
        <div class="cp-hands" id="hd" hidden></div>
      </div>
      <div class="cp-rhythm" id="rh" hidden>
        <div class="cp-beat" aria-hidden="true"><i></i><small>박자 (분당 110)</small></div>
        <button class="cp-push" id="pu" aria-label="가슴 누르기"><b id="ct">0</b><small>/ ${N}</small></button>
        <div class="cp-rate"><div class="cp-scale"><span class="ok"></span><i id="nd"></i></div><b id="bp">-</b><small>분당 횟수</small></div>
      </div>
    </div>`, '<ol class="el-steps" id="stp"><li class="now">누를 곳</li><li>손 모양</li><li>리듬</li></ol>');
  const setStep = k => el.querySelectorAll('#stp li').forEach((li, i) => li.className = i < k ? 'done' : i === k ? 'now' : '');
  F.say('어디를 눌러야 할까요? 몸 위의 동그라미 하나를 눌러요');
  el.querySelectorAll('.cp-spot').forEach(b => b.onclick = () => {
    if (phase !== 1) return;
    const s = spots.find(x => x.id === b.dataset.s); buzz(s.ok);
    if (!s.ok) { b.classList.add('miss'); if (!spotMiss) { spotMiss = true; wrong.push('spot'); } F.say(s.why, false); return; }
    b.classList.add('right'); if (!spotMiss) score++; phase = 2; setStep(1);
    F.say(s.why + '. 손 모양은?', true);
    const hd = el.querySelector('#hd'); hd.hidden = false;
    let hm = false;
    hd.innerHTML = hands.map(h => `<button class="cp-hand" data-h="${h.id}">${esc(h.t)}</button>`).join('');
    hd.querySelectorAll('.cp-hand').forEach(x => x.onclick = () => {
      const h = hands.find(z => z.id === x.dataset.h); buzz(h.ok);
      if (!h.ok) { x.classList.add('miss'); x.disabled = true; if (!hm) { hm = true; wrong.push('hand'); } F.say('힘이 고르게 실리도록 두 손을 겹쳐 깍지 껴요', false); return; }
      if (!hm) score++;
      hd.hidden = true; phase = 3; setStep(2); el.querySelector('#rh').hidden = false;
      F.say(`깍지 낀 손으로 박자에 맞춰 ${N}번 눌러요 (스페이스 키도 돼요)`, true);
      el.querySelector('#pu').focus({ preventScroll: true });
    });
  });
  const push = () => {
    if (phase !== 3) return;
    const t = performance.now(); times.push(t); n++;
    el.querySelector('#ct').textContent = n;
    const pu = el.querySelector('#pu'); pu.classList.remove('down'); void pu.offsetWidth; pu.classList.add('down');
    if (times.length >= 3) {
      const recent = times.slice(-5), gaps = recent.slice(1).map((v, i) => v - recent[i]);
      const bpm = Math.round(60000 / (gaps.reduce((a, b) => a + b, 0) / gaps.length));
      el.querySelector('#bp').textContent = bpm;
      el.querySelector('#nd').style.left = Math.max(0, Math.min(100, (bpm - 60) / 120 * 100)) + '%';
      F.say(bpm < 100 ? '조금 더 빠르게!' : bpm > 120 ? '조금 천천히! 끝까지 눌렀다 떼요' : '좋아요, 이 리듬!', bpm >= 100 && bpm <= 120);
    }
    if (n >= N) finish();
  };
  el.querySelector('#pu').onclick = push;
  onKey(el, e => { if (phase === 3 && (e.code === 'Space' || e.key === ' ')) { e.preventDefault(); push(); } });
  const finish = () => {
    phase = 4;
    const gaps = times.slice(1).map((v, i) => v - times[i]);
    const avg = gaps.length ? Math.round(60000 / (gaps.reduce((a, b) => a + b, 0) / gaps.length)) : 0;
    const rs = avg >= 100 && avg <= 120 ? 2 : avg >= 90 && avg <= 130 ? 1 : 0;
    if (rs < 2) wrong.push('rate'); score += rs;
    ctx.state.bpm = avg;
    F.say(`평균 분당 ${avg}회`, rs === 2);
    later(el, 1300, () => {
      F.say('');
      keyCard(F, {
        title: '가슴압박',
        points: [
          { i: '어디', t: '가슴 정중앙', miss: spotMiss },
          { i: '손', t: '두 손을 겹쳐 깍지 끼고, 주로 쓰는 손을 아래에', miss: wrong.includes('hand') },
          { i: '빠르기', t: '분당 100~120회, 멈추지 않고 꾸준히', miss: rs < 2 },
          { i: '깊이', t: '성인은 약 5cm 깊이로 눌러요' },
        ],
        note: `점수 ${score} / 4 · 내 평균 분당 ${avg}회`, next: '자동심장충격기 받기',
      }, () => done({ score, max: 4, wrong, skipEnd: true }));
    });
  };
}

function cprAed(el, done, ctx) {
  const pads = [{ id: 'p1', x: 40, y: 33 }, { id: 'p2', x: 62, y: 66 }];
  const fakes = [{ id: 'f1', x: 76, y: 50 }, { id: 'f2', x: 40, y: 66 }];
  let step = 0, score = 0, placed = 0, padMiss = false; const wrong = [], miss = new Set();
  const names = ['전원', '패드', '분석', '충격', '다시 압박'];
  const F = elFrame(el, `<div class="el-fit cp-aed">
      <div class="cp-top sm">${cprBody()}
        ${[...pads, ...fakes].map(p => `<button class="cp-pad-spot" data-p="${p.id}" style="left:${p.x}%;top:${p.y}%" aria-label="패드 붙일 곳 후보"></button>`).join('')}</div>
      <div class="cp-dev">
        <div class="cp-scr" id="sc" aria-live="polite">전원 버튼을 누르세요</div>
        <div class="cp-pic" aria-hidden="true"><svg viewBox="0 0 60 40"><circle cx="7" cy="20" r="5" fill="#ffe0c2" stroke="#1f1b4d" stroke-width="2"/><rect x="13" y="7" width="44" height="26" rx="10" fill="#fff" stroke="#1f1b4d" stroke-width="2"/><rect x="21" y="10" width="8" height="6" fill="#dc2626"/><rect x="33" y="24" width="8" height="6" fill="#dc2626"/></svg><small>패드 그림</small></div>
        <button class="cp-pow" id="pw">전원</button>
        <button class="cp-shock" id="sk" disabled>충격</button>
      </div>
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, `<ol class="el-steps" id="stp">${names.map((n, i) => `<li class="${i === 0 ? 'now' : ''}">${n}</li>`).join('')}</ol>`);
  const sc = el.querySelector('#sc'), pk = el.querySelector('#pk');
  const setStep = k => { step = k; el.querySelectorAll('#stp li').forEach((li, i) => li.className = i < k ? 'done' : i === k ? 'now' : ''); };
  F.say('도착한 자동심장충격기를 열었어요. 기계 안내를 따라 해요');
  el.querySelector('#pw').onclick = () => {
    if (step !== 0) return;
    score++; buzz(true); el.querySelector('#pw').classList.add('on'); setStep(1);
    sc.textContent = '패드를 그림처럼 붙이세요';
    F.say('패드 그림을 보고 맨가슴의 알맞은 두 곳을 눌러 붙여요', true);
  };
  el.querySelector('#sk').onclick = () => {
    if (step !== 3) { buzz(false); if (!miss.has('order')) { miss.add('order'); wrong.push('order'); } F.say('아직이에요. 기계가 충격하라고 안내할 때 눌러요', false); return; }
    score++; buzz(true); el.querySelector('#sk').disabled = true; el.querySelector('.cp-aed').classList.add('flash');
    sc.textContent = '충격했습니다. 바로 가슴압박을 하세요';
    setStep(4); later(el, 900, afterShock);
  };
  el.querySelectorAll('.cp-pad-spot').forEach(b => b.onclick = () => {
    if (step === 0) { buzz(false); if (!miss.has('order')) { miss.add('order'); wrong.push('order'); } F.say('먼저 전원을 켜요', false); return; }
    if (step !== 1 || b.classList.contains('placed')) return;
    const ok = pads.some(p => p.id === b.dataset.p); buzz(ok);
    if (!ok) { b.classList.add('miss'); if (!padMiss) { padMiss = true; wrong.push('pad'); } F.say('패드에 그려진 위치와 달라요. 그림을 다시 봐요', false); return; }
    b.classList.add('placed'); placed++;
    if (placed === 2) {
      if (!padMiss) score++;
      setStep(2); sc.textContent = '심장 리듬 분석 중입니다. 환자에게서 떨어지세요';
      F.say('기계가 분석해요. 어떻게 할까요?');
      pk.hidden = false;
      const opts = shuffle([{ t: '"모두 떨어지세요!" 손을 뗀다', ok: true }, { t: '계속 가슴을 누른다', ok: false }, { t: '몸을 흔들어 깨운다', ok: false }]);
      let first = true;
      pk.innerHTML = opts.map(o => `<button class="cp-role" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
      pk.querySelectorAll('[data-t]').forEach(x => x.onclick = () => {
        const o = opts.find(z => z.t === x.dataset.t); buzz(o.ok);
        if (!o.ok) { x.classList.add('miss'); x.disabled = true; if (first) { first = false; wrong.push('clear'); miss.add('clear'); } F.say('분석하고 충격할 때는 아무도 환자에게 닿지 않아야 해요', false); return; }
        if (first) score++;
        pk.hidden = true; pk.innerHTML = ''; setStep(3);
        sc.textContent = '충격이 필요합니다. 깜빡이는 충격 버튼을 누르세요';
        const sk = el.querySelector('#sk'); sk.disabled = false; sk.classList.add('ready');
        F.say('모두 떨어졌어요. 깜빡이는 충격 버튼을 눌러요', true);
      });
    } else F.say('하나 더 붙여요', true);
  });
  const afterShock = () => {
    pk.hidden = false;
    const opts = shuffle([{ t: '바로 가슴압박을 다시 한다', ok: true }, { t: '깨어날 때까지 지켜본다', ok: false }, { t: '패드를 떼고 쉰다', ok: false }]);
    let first = true;
    pk.innerHTML = opts.map(o => `<button class="cp-role" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
    F.say('충격한 다음에는?');
    pk.querySelectorAll('[data-t]').forEach(x => x.onclick = () => {
      const o = opts.find(z => z.t === x.dataset.t); buzz(o.ok);
      if (!o.ok) { x.classList.add('miss'); x.disabled = true; if (first) { first = false; wrong.push('resume'); miss.add('resume'); } F.say('충격 뒤에는 바로 가슴압박을 이어 가요. 패드는 붙인 채로 둬요', false); return; }
      if (first) score++;
      pk.hidden = true; pk.innerHTML = ''; setStep(5);
      F.say('구급대가 도착할 때까지 가슴압박과 기계 안내를 이어 가요. 저 멀리 구급차 소리가 들려요!', true);
      later(el, 1600, end);
    });
  };
  const end = () => {
    F.say('');
    const max = 5;
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '생명을 이은 두 손' }, { grade: 'A', title: '믿음직한 첫 구조자' }, { grade: 'B', title: '한 번 더 연습할 구조자' }, { grade: 'C', title: '다시 배울 생명 리듬' }]);
    keyCard(F, {
      title: '자동심장충격기 순서',
      points: [
        { i: '전원', t: '먼저 전원을 켜고 기계 안내를 따라요', miss: miss.has('order') },
        { i: '패드', t: '맨가슴에, 패드에 그려진 위치대로 두 장', miss: padMiss },
        { i: '떨어지기', t: '분석과 충격 때는 아무도 몸에 닿지 않아요', miss: miss.has('clear') },
        { i: '다시 압박', t: '충격 뒤 바로 가슴압박. 구급대가 올 때까지 이어요', miss: miss.has('resume') },
      ],
      note: `점수 ${score} / ${max} · 1세 이상 어린이에게도 쓸 수 있어요`, next: '결정의 순간으로',
    }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
  };
}

// ---- 5라운드로 늘린 부분: 체육관 돋보기, 결정의 순간 ----
function cprHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#fef2f2"/><rect y="150" width="400" height="100" fill="#e9c38f"/><path d="M0 150h400" stroke="#92400e" stroke-width="3"/><ellipse cx="200" cy="205" rx="60" ry="24" fill="none" stroke="#fff" stroke-width="3"/><path d="M200 150v100" stroke="#fff" stroke-width="3"/>
    <text x="200" y="20" text-anchor="middle" font-family="Jua" font-size="11" fill="#991b1b">운동 전에 체육관을 둘러봐요</text>`;
  const O = [
    { id: 'aed', x: 14, y: 40, w: 70, h: 92, label: '벽에 달린 초록 상자', art: `<g><rect x="20" y="50" width="58" height="72" rx="6" fill="#16a34a" stroke="${K}" stroke-width="3"/><path d="M49 66l-8 16h10l-6 16 16-20H51l6-12z" fill="#fef08a" stroke="${K}" stroke-width="1.5"/><text x="49" y="114" text-anchor="middle" font-family="Jua" font-size="8.5" fill="#fff">AED</text></g>` },
    { id: 'addr', x: 92, y: 30, w: 96, h: 56, label: '체육관 위치 표지', art: huSign(94, 32, 92, 52, '#dbeafe', [['가상중학교 체육관', 7.5, '#1e3a8a'], ['가상시 하늘로 12', 7], ['(신고할 때 말할 위치)', 5.5, '#64748b']], { pin: '#2563eb' }) },
    { id: 'kit', x: 196, y: 36, w: 64, h: 54, label: '흰 상자', art: `<g><rect x="202" y="44" width="52" height="40" rx="5" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M228 52v24M216 64h24" stroke="#dc2626" stroke-width="6"/></g>` },
    { id: 'exit', x: 326, y: 30, w: 68, h: 118, label: '체육관 문', art: `<g><rect x="332" y="44" width="56" height="104" fill="#cbd5e1" stroke="${K}" stroke-width="3"/><rect x="338" y="30" width="44" height="12" rx="2" fill="#16a34a" stroke="${K}" stroke-width="2"/><text x="360" y="40" text-anchor="middle" font-family="Jua" font-size="7" fill="#fff">비상구</text><text x="360" y="100" text-anchor="middle" font-family="Jua" font-size="6.5" fill="${K}">구급대 들어올 길</text></g>` },
    { id: 'phone', x: 268, y: 40, w: 52, h: 70, label: '벽 전화와 안내문', art: `<g><rect x="276" y="44" width="34" height="46" rx="4" fill="#fde68a" stroke="${K}" stroke-width="2.5"/><rect x="283" y="52" width="20" height="10" rx="2" fill="#fff" stroke="${K}" stroke-width="1.5"/><text x="293" y="102" text-anchor="middle" font-family="Jua" font-size="6.5" fill="${K}">비상 연락: 119</text></g>` },
    { id: 'ball', x: 120, y: 176, w: 50, h: 50, label: '농구공', art: `<g><circle cx="145" cy="200" r="18" fill="#fb923c" stroke="${K}" stroke-width="2.5"/><path d="M127 200h36M145 182v36" stroke="${K}" stroke-width="1.5"/></g>` },
    { id: 'score', x: 140, y: 96, w: 120, h: 48, label: '점수판', art: `<g><rect x="146" y="100" width="108" height="40" rx="4" fill="#1e293b" stroke="${K}" stroke-width="2.5"/><text x="200" y="127" text-anchor="middle" font-family="Jua" font-size="15" fill="#facc15">12 : 10</text></g>` },
    { id: 'water', x: 280, y: 180, w: 48, h: 56, label: '물병', art: `<g><rect x="294" y="190" width="20" height="40" rx="5" fill="#bae6fd" stroke="${K}" stroke-width="2.5"/><rect x="298" y="182" width="12" height="9" fill="#0ea5e9" stroke="${K}" stroke-width="2"/></g>` },
  ];
  const A = huArt('체육관 그림', bg, O);
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, noteTitle: '응급 준비 노트',
    targets: {
      aed: { n: '자동심장충격기 위치', t: '어디 있는지 미리 알아 두면 쓰러진 사람에게 몇 분 더 빨리 가져올 수 있어요.' },
      addr: { n: '내가 있는 곳 주소', t: '119에 신고할 때 가장 먼저 묻는 것이 위치예요.' },
      kit: { n: '구급함', t: '다쳤을 때 쓸 붕대와 소독약이 들어 있어요.' },
      exit: { n: '구급대가 들어올 문', t: '구급대원이 들어올 문을 미리 알고 열어 두거나 안내해요.' },
      phone: { n: '비상 연락 방법', t: '휴대폰이 없을 때 쓸 전화와 연락처를 알아 둬요.' },
    },
    decoys: { ball: '농구공은 응급 준비와 상관없어요.', score: '점수판은 응급 준비와 상관없어요.', water: '쓰러져 반응이 없는 사람에게 물을 먹이면 안 돼요.' },
    title: '체육관 돋보기: 응급 상황에 필요한 것',
    intro: '운동 전에 체육관을 둘러봐요. 사람이 쓰러지면 꼭 필요한 것 5가지를 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.',
    say: '응급 상황에 필요한 것을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '경기 시작',
  });
}

const CPR_DC = {
  bg: '#fef2f2', start: 'n1', steps: 5, timer: { e: 18, m: 13, h: 10 },
  meters: [{ id: 'fast', label: '빠르기', color: '#dc2626' }, { id: 'right', label: '정확', color: '#0ea5e9' }, { id: 'team', label: '함께', color: '#16a34a' }],
  nodes: {
    n1: { who: '주변 사람들', c: '#64748b', next: 'n2', text: '공원에서 어른이 쓰러졌어요. 사람들이 모여 서서 웅성거리기만 해요.',
      choices: [
        { t: '"빨간 모자 쓰신 분, 119에 신고해 주세요! 파란 옷 학생은 자동심장충격기 가져와 줘!"라고 콕 집어 부탁한다', tag: 'good', fx: { team: 15, fast: 10 }, res: '두 사람이 바로 움직였어요.', why: '여러 명에게 말하면 서로 미뤄요. 한 사람씩 콕 집어 부탁해요.' },
        { t: '"누가 119 좀 불러 주세요!"라고 외친다', tag: 'mid', fx: { team: -5, fast: -5 }, res: '다들 서로 쳐다보기만 했어요.', why: '누군가 하겠지 하는 마음이 생겨요. 콕 집어요.' },
        { t: '누군가 하겠지 하고 지켜본다', tag: 'bad', fx: { fast: -15, team: -10 }, res: '몇 분이 그냥 지나갔어요.', why: '심장이 멈추면 1분 1초가 중요해요.' },
      ] },
    n2: { who: '쓰러진 어른', c: '#93c5fd', next: 'n3', text: { e: '불러도 대답이 없고, 숨을 이상하게 헐떡여요. 옆 사람이 "물 좀 먹여 봐" 해요.', m: '어깨를 두드려도 반응이 없고, 숨을 끊어지듯 헐떡여요. 옆 사람이 "물 좀 먹여 봐" 해요.' },
      choices: [
        { t: '물은 주지 않고, 바로 가슴 정중앙을 세게 빠르게 누르기 시작한다', tag: 'good', fx: { right: 15, fast: 10 }, res: '가슴압박이 바로 시작됐어요.', why: '반응이 없고 숨이 이상하면 심장이 멈춘 거예요. 헐떡임도 정상 호흡이 아니에요.' },
        { t: '물을 조금 먹인다', tag: 'bad', fx: { right: -15 }, res: '물이 기도로 넘어갔어요.', why: '반응이 없는 사람에게 물을 먹이면 숨이 막힐 수 있어요.' },
        { t: '숨을 쉬니까 괜찮다며 기다린다', tag: 'mid', fx: { fast: -10, right: -5 }, res: '얼굴색이 점점 나빠졌어요.', why: '헐떡이는 숨은 정상 호흡이 아니에요. 바로 눌러요.' },
      ] },
    n3: { who: '친구', c: '#16a34a', next: 'n4', text: '2분쯤 누르니 팔이 너무 아파 깊이가 얕아져요. 옆에 친구가 있어요.',
      choices: [
        { t: '"하나, 둘, 셋 하면 바꾸자" 하고 친구와 재빨리 교대한다', tag: 'good', fx: { team: 15, right: 10 }, res: '압박이 멈추지 않고 이어졌어요.', why: '2분쯤마다 교대하면 끊기지 않고 깊게 누를 수 있어요.' },
        { t: '힘들어도 혼자 계속 누른다', tag: 'mid', fx: { right: -10 }, res: '누르는 깊이가 점점 얕아졌어요.', why: '지치면 효과가 떨어져요. 교대해요.' },
        { t: '잠깐 쉬었다가 다시 누른다', tag: 'bad', fx: { fast: -15 }, res: '1분 넘게 압박이 멈췄어요.', why: '압박이 멈추면 뇌로 가는 피도 멈춰요.' },
      ] },
    n4: { who: '자동심장충격기', c: '#16a34a', next: 'n5', text: '"심장 리듬을 분석 중입니다. 환자에게서 떨어지세요." 친구가 계속 누르려고 해요.',
      choices: [
        { t: '"모두 물러나세요!" 외치고 아무도 닿지 않게 한다', tag: 'good', fx: { right: 15, team: 5 }, res: '분석이 정확하게 끝났어요.', why: '분석과 충격 중에는 누구도 몸에 닿으면 안 돼요.' },
        { t: '친구가 계속 누르게 둔다', tag: 'bad', fx: { right: -15 }, res: '"분석 중 움직임"이라며 다시 분석해요.', why: '누르면 기계가 리듬을 잘못 읽어요.' },
        { t: '패드를 떼고 다시 붙인다', tag: 'mid', fx: { fast: -10 }, res: '시간이 더 걸렸어요.', why: '패드는 붙인 채로, 몸에서 손만 떼요.' },
      ] },
    n5: { who: '구급대원', c: '#dc2626', next: null, text: '구급대원이 도착했어요. "지금까지 상황 알려 주세요."',
      choices: [
        { t: '구급대원이 이어받을 때까지 누르며, 쓰러진 시각과 충격 횟수를 알린다', tag: 'good', fx: { team: 15, right: 10 }, res: '구급대원이 끊김 없이 이어받았어요.', why: '구급대원이 손을 넣을 때까지 멈추지 않고, 본 것을 그대로 알려요.' },
        { t: '구급대원을 보자마자 손을 떼고 물러난다', tag: 'mid', fx: { fast: -10 }, res: '압박이 잠깐 끊겼어요.', why: '이어받을 때까지 계속 눌러요.' },
        { t: '아무 말 없이 자리를 뜬다', tag: 'bad', fx: { team: -15 }, res: '구급대원이 상황을 다시 알아내야 했어요.', why: '내가 본 시간과 상황이 다음 치료에 쓰여요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '생명 리듬 지킴이', text: '부탁하고, 누르고, 이어 줬어요.' },
    { min: 58, grade: 'A', title: '든든한 첫 대응자', text: '대부분 정확했어요. 헷갈린 장면을 다시 봐요.' },
    { min: 40, grade: 'B', title: '망설인 손', text: '시간을 놓친 장면이 있어요.' },
    { min: 0, grade: 'C', title: '다시 하는 연습', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '콕 집기', t: '한 사람씩 119와 자동심장충격기를 부탁해요' },
    { i: '헐떡임도 압박', t: '반응 없고 숨이 이상하면 바로 눌러요' },
    { i: '끊지 않기', t: '2분 교대, 분석 땐 물러나기, 구급대원에게 넘길 때까지' },
  ],
};
