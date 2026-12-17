// 심폐소생술관: 반응 확인과 도움 요청 -> 가슴압박 리듬 -> 자동심장충격기. 한 화면 무대와 단계별 핵심 카드.
// 기준: 질병관리청·대한심폐소생협회 「2025년 한국 심폐소생술 가이드라인」 브리핑(2026.1.29). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'cpr', title: '두 손 생명 리듬', topic: '심폐소생술·응급처치', color: '#dc2626', cs: '#991b1b', mark: '생',
  genre: '비법 카드와 6라운드: 체육관 돋보기, 도움 요청, 가슴압박, 자동심장충격기, 순서 맞추기, 결정의 순간',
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
    { id: 'order', label: '순서 맞추기', title: '자동심장충격기(AED) 순서 맞추기', what: '시간 막대 위 표시를 보고, 지금 해야 할 행동을 알맞은 때에 순서대로 눌러요.',
      run(el, done, ctx) { cprTime(el, done, ctx); } },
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
  const end = () => caseWave(F, { title: '119와 통화하며', skin: 'call', sub: '119 상담 요원과 통화하고, 주변의 말도 판단해요.', say: '상담 요원의 안내와 주변 말에 알맞게 답해요', cases: CPR_CALL_CASES }, w => {
    wrong.push(...w.wrong);
    F.say('');
    const sc = Math.max(0, score - (shout ? 1 : 0)) + w.score, mx = 3 + w.max;
    keyCard(F, {
      title: '쓰러진 사람을 보면',
      points: [
        { i: '반응 확인', t: '어깨를 두드리며 "괜찮으세요?" 반응과 숨을 살펴요', miss: wrong.includes('order') },
        { i: '119', t: '한 사람을 콕 집어 "119에 신고해 주세요"', miss: shout },
        { i: '충격기', t: '다른 한 사람에게 "자동심장충격기를 가져다주세요"' },
        { i: '통화', t: '스피커를 켜고 상담 요원 안내대로. 헐떡임도 심정지 신호, 물은 먹이지 않아요', miss: w.wrong.length > 0 },
      ],
      note: `점수 ${sc} / ${mx}`, next: '가슴압박 시작',
    }, () => done({ score: sc, max: mx, wrong, skipEnd: true }));
  });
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
    later(el, 1300, () => caseWave(F, { title: '압박하는 동안', skin: 'paper', sub: '가슴압박을 이어 가는 동안 생기는 일이에요.', cases: CPR_PRESS_CASES }, w => {
      wrong.push(...w.wrong); score += w.score;
      const max = 4 + w.max;
      F.say('');
      keyCard(F, {
        title: '가슴압박',
        points: [
          { i: '어디', t: '가슴 정중앙', miss: spotMiss },
          { i: '손', t: '두 손을 겹쳐 깍지 끼고, 주로 쓰는 손을 아래에', miss: wrong.includes('hand') },
          { i: '빠르기', t: '분당 100~120회, 멈추지 않고 꾸준히', miss: rs < 2 },
          { i: '깊이', t: '성인은 약 5cm 깊이로, 누른 뒤 가슴이 다 올라오게' },
          { i: '이어 가기', t: '지치면 교대하고, 숨을 제대로 쉬고 움직일 때까지 멈추지 않아요', miss: w.wrong.length > 0 },
        ],
        note: `점수 ${score} / ${max} · 내 평균 분당 ${avg}회`, next: '자동심장충격기 받기',
      }, () => done({ score, max, wrong, skipEnd: true }));
    }));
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
      later(el, 1600, wave);
    });
  };
  let extra = 0;
  const wave = () => caseWave(F, { title: '충격기와 함께', skin: 'paper', sub: '자동심장충격기를 쓰며 생기는 일이에요.', cases: CPR_AED_CASES }, w => {
    wrong.push(...w.wrong); score += w.score; extra = w.max; if (w.wrong.length) miss.add('wave'); end();
  });
  const end = () => {
    F.say('');
    const max = 5 + extra;
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '생명을 이은 두 손' }, { grade: 'A', title: '믿음직한 첫 구조자' }, { grade: 'B', title: '한 번 더 연습할 구조자' }, { grade: 'C', title: '다시 배울 생명 리듬' }]);
    keyCard(F, {
      title: '자동심장충격기 순서',
      points: [
        { i: '전원', t: '먼저 전원을 켜고 기계 안내를 따라요', miss: miss.has('order') },
        { i: '패드', t: '맨가슴에, 패드에 그려진 위치대로 두 장', miss: padMiss },
        { i: '떨어지기', t: '분석과 충격 때는 아무도 몸에 닿지 않아요', miss: miss.has('clear') },
        { i: '다시 압박', t: '충격 뒤 바로 가슴압박. 구급대가 올 때까지 이어요', miss: miss.has('resume') },
        { i: '젖은 가슴', t: '물기와 땀은 닦고 패드를 붙여요. 2분마다 다시 분석할 때도 떨어져요', miss: miss.has('wave') },
      ],
      note: `점수 ${score} / ${max} · 1세 이상 어린이에게도 쓸 수 있어요`, next: '다음 라운드로',
    }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
  };
}

// ---- 라운드를 늘린 부분: 체육관 돋보기, 결정의 순간 ----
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
        { t: '물은 주지 않고, 바로 가슴 정중앙을 세게 빠르게 누르기 시작한다', tag: 'good', fx: { right: 15, fast: 10 }, res: '가슴압박이 바로 시작됐어요.', why: '반응이 없고 숨이 이상하면 심장이 멈춘 것으로 보고 바로 눌러요. 헐떡임도 정상 호흡이 아니에요.' },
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

// ---- 라운드마다 덧붙인 상황 카드 ----
// 근거: 질병관리청·대한심폐소생협회 한국 심폐소생술 가이드라인(일반인 기본소생술), 응급의료법 제5조의2(선의의 응급의료 면책).
const CPR_CALL_CASES = [
  { id: 'k1', tag: '119 상담 요원', who: '"119입니다. 무슨 일이세요?"', q: '무엇이라고 말할까요?', opts: [
    { t: '"가상중학교 체육관에서 어른이 쓰러졌는데 반응이 없고 숨을 제대로 안 쉬어요"', ok: true, why: { e: '어디에서, 누가, 깨워도 반응이 없는지, 숨을 제대로 쉬는지 말하면 상담 요원이 심장이 멈춘 것을 바로 알고 도와줄 수 있어요.', m: '어디에서, 누가, 반응과 숨 상태를 함께 말하면 상담 요원이 바로 심정지를 알아채고 안내할 수 있어요.' } },
    { t: '"사람이 이상해요"', why: '어디인지, 반응이 있는지 알 수 없어요.' },
    { t: '"잠깐만요, 확인하고 다시 걸게요"', why: '끊지 말고 통화하며 확인해요. 1분 1초가 중요해요.' },
  ] },
  { id: 'k2', tag: '119 상담 요원', who: '"휴대폰을 스피커로 켜고 바닥에 내려놓으세요"', q: '왜 그렇게 할까요?', opts: [
    { t: '두 손으로 가슴을 누르면서 상담 요원의 안내를 계속 들으려고', ok: true, why: '스피커를 켜면 두 손이 자유로워요. 상담 요원이 누르는 빠르기와 방법을 전화로 알려 줘요.' },
    { t: '통화를 녹음하려고', why: '녹음이 목적이 아니에요. 손을 쓰면서 안내를 듣기 위해서예요.' },
    { t: '전화가 무거워서', why: '안내를 들으면서 두 손으로 압박하기 위해서예요.' },
  ] },
  { id: 'k3', tag: '119 상담 요원', who: '"숨을 쉬나요?"', q: '쓰러진 분이 가끔 "컥, 컥" 헐떡이듯 숨을 쉬어요.', opts: [
    { t: '숨을 제대로 쉬지 않는 것으로 보고 바로 가슴압박을 시작해요', ok: true, why: '헐떡이는 숨은 심장이 멈췄을 때 자주 나오는 신호예요. 정상 호흡이 아니니 바로 압박해요.' },
    { t: '숨을 쉬니까 괜찮다고 보고 기다려요', why: '헐떡임은 정상 호흡이 아니에요. 기다리면 늦어요.' },
    { t: '얼굴에 물을 뿌려 깨워요', why: '깨우기보다 가슴압박이 먼저예요.' },
  ] },
  { id: 'k4', tag: '주변 사람', who: '"물 좀 먹여 봐!"', q: '옆에서 누가 이렇게 외쳐요.', opts: [
    { t: '"의식이 없으면 물을 먹이면 안 돼요" 하고 압박을 이어요', ok: true, why: '의식이 없는 사람에게 물을 먹이면 기도가 막힐 수 있어요.' },
    { t: '입을 벌려 조금씩 물을 넣어요', why: '숨길로 넘어가 더 위험해져요.' },
    { t: '압박을 멈추고 물을 가지러 가요', why: '압박이 끊기면 뇌와 심장으로 가는 피가 멈춰요.' },
  ] },
  { id: 'k5', tag: '119 상담 요원', q: '인공호흡을 배운 적이 없어요. 어떻게 할까요?', lv: 'mh', opts: [
    { t: '가슴압박만이라도 끊김 없이 이어 가요', ok: true, why: '인공호흡을 배우지 않았다면 가슴압박만 하는 소생술도 생명을 살려요. 압박을 멈추지 않는 것이 가장 중요해요.' },
    { t: '인공호흡을 못 하니 아무것도 하지 않아요', why: '가슴압박만 해도 생존 가능성이 크게 높아져요.' },
    { t: '인터넷에서 방법을 찾아본 뒤 시작해요', why: '찾는 동안 시간이 흘러요. 상담 요원 안내대로 바로 압박해요.' },
  ] },
  { id: 'k5e', tag: '다가가기 전', q: '쓰러진 분 옆에 농구공과 의자가 굴러다녀요.', lv: 'e', opts: [
    { t: '주변이 안전한지 보고, 걸리는 물건을 치운 뒤 다가가요', ok: true, why: '구조하는 사람도 안전해야 해요. 넘어질 물건을 치우고 시작해요.' },
    { t: '물건은 그대로 두고 바로 뛰어들어요', why: '내가 걸려 넘어지면 도울 사람이 줄어요.' },
    { t: '무서우니 그냥 지나가요', why: '어른을 부르고 119에 알리는 것만으로도 큰 도움이 돼요.' },
  ] },
];
const CPR_PRESS_CASES = [
  { id: 'p1', tag: '한 번 누른 뒤', q: '누른 다음 손은 어떻게 할까요?', opts: [
    { t: '손은 가슴에 댄 채 힘을 빼서 가슴이 끝까지 올라오게 해요', ok: true, why: '가슴이 다 올라와야 심장에 피가 다시 차요. 손은 떼지 않아 위치가 흐트러지지 않게 해요.' },
    { t: '손을 높이 들었다가 내리쳐요', why: '위치가 흐트러지고 다칠 수 있어요.' },
    { t: '누른 채로 힘을 계속 주고 있어요', why: '가슴이 올라오지 못하면 심장에 피가 차지 않아요.' },
  ] },
  { id: 'p2', tag: '2분쯤 지났어요', q: '팔이 너무 아프고 힘이 빠져요.', opts: [
    { t: '옆 사람에게 교대를 부탁하고, 바꿀 때 멈춤을 짧게 해요', ok: true, why: '지치면 깊이와 빠르기가 떨어져요. 2분쯤마다 교대하되 압박이 오래 끊기지 않게 해요.' },
    { t: '조금 쉬었다가 다시 시작해요', why: '압박이 멈추면 뇌로 가는 피가 끊겨요.' },
    { t: '살살 천천히 눌러요', why: '약하고 느린 압박은 효과가 적어요. 교대가 답이에요.' },
  ] },
  { id: 'p3', tag: '누르는 중', q: '가슴에서 "뚝" 하는 느낌이 났어요.', opts: [
    { t: '놀라도 멈추지 않고 정중앙을 계속 눌러요', ok: true, why: '압박 중에 갈비뼈가 다칠 수 있지만, 멈추면 생명이 더 위험해져요. 위치만 다시 확인하고 이어 가요.' },
    { t: '다칠까 봐 멈춰요', why: '심장이 멈춘 상태에서는 압박을 멈추는 것이 훨씬 위험해요.' },
    { t: '배 쪽으로 옮겨 눌러요', why: '누르는 곳은 언제나 가슴 정중앙이에요.' },
  ] },
  { id: 'p4', tag: '구급차 오기 전', q: '쓰러진 분이 몸을 움직이고 숨을 제대로 쉬기 시작했어요.', opts: [
    { t: '압박을 멈추고 옆으로 눕혀 숨을 지켜보며 구급대를 기다려요', ok: true, why: { e: '숨을 제대로 쉬고 몸을 움직이면 누르기를 멈춰요. 숨길이 막히지 않게 옆으로 눕히고 계속 지켜봐요.', m: '정상적으로 숨 쉬고 움직이면 압박을 멈추고, 숨길이 막히지 않게 옆으로 눕혀 계속 지켜봐요.' } },
    { t: '집에 가도 된다고 일으켜 세워요', why: '다시 쓰러질 수 있어요. 구급대가 올 때까지 지켜봐요.' },
    { t: '숨을 쉬어도 계속 세게 눌러요', why: '제대로 숨 쉬고 움직이면 압박을 멈추고 지켜봐요.' },
  ] },
  { id: 'p5', tag: '마음속 걱정', q: '"잘못 눌러 다치게 하면 내가 책임져야 하나?" 걱정돼요.', lv: 'mh', opts: [
    { t: '선의로 한 응급처치는 법이 보호해요. 망설이지 말고 눌러요', ok: true, why: '응급의료법은 선의로 응급처치를 한 사람에게 고의나 큰 잘못이 없으면 책임을 묻지 않거나 줄여 줘요.' },
    { t: '책임이 무서우니 하지 않아요', why: '망설이는 동안 생존 가능성이 빠르게 줄어요. 법도 돕는 사람을 보호해요.' },
    { t: '보호자 허락을 받은 뒤에 해요', why: '허락을 기다릴 시간이 없어요. 바로 시작해요.' },
  ] },
  { id: 'p5e', tag: '누르는 세기', q: '아저씨가 아플까 봐 살살 누르고 싶어요.', lv: 'e', opts: [
    { t: '두 팔을 쭉 펴고 몸무게를 실어 세게 눌러요', ok: true, why: '심장에서 피를 짜내려면 세게 눌러야 해요. 팔을 펴고 어깨가 손 바로 위에 오게 해요.' },
    { t: '손가락으로 살살 눌러요', why: '너무 약하면 피가 돌지 않아요.' },
    { t: '팔을 구부려 톡톡 눌러요', why: '팔을 구부리면 힘이 실리지 않아요.' },
  ] },
];
const CPR_AED_CASES = [
  { id: 'a1', tag: '패드 붙이기 전', q: '쓰러진 분의 가슴이 땀과 물로 젖어 있어요.', opts: [
    { t: '수건이나 옷으로 물기를 닦고 패드를 붙여요', ok: true, why: '젖어 있으면 패드가 잘 붙지 않고 전기가 엉뚱한 곳으로 흐를 수 있어요.' },
    { t: '젖은 채로 그냥 붙여요', why: '물기 때문에 충격이 제대로 전달되지 않을 수 있어요.' },
    { t: '마를 때까지 기다려요', why: '기다리면 늦어요. 빨리 닦고 붙여요.' },
  ] },
  { id: 'a2', tag: '2분 뒤', q: '기계가 또 "심장 리듬을 분석 중입니다"라고 말해요.', opts: [
    { t: '다시 손을 떼고 모두 떨어진 뒤 안내를 따라요', ok: true, why: '자동심장충격기는 2분쯤마다 다시 분석해요. 그때마다 아무도 몸에 닿지 않아야 정확해요.' },
    { t: '이미 한 번 했으니 무시하고 계속 눌러요', why: '누르는 동안에는 기계가 리듬을 제대로 읽지 못해요.' },
    { t: '패드를 떼고 새로 붙여요', why: '패드는 구급대가 올 때까지 붙인 채로 둬요.' },
  ] },
  { id: 'a3', tag: '구급대 도착', q: '구급대원이 도착했어요.', opts: [
    { t: '쓰러진 때와 지금까지 한 일을 알리고 구급대원에게 넘겨요', ok: true, why: '언제 쓰러졌는지, 압박과 충격을 몇 번 했는지 알리면 다음 치료에 도움이 돼요.' },
    { t: '아무 말 없이 자리를 떠요', why: '알고 있는 정보가 치료에 중요해요.' },
    { t: '구급대원이 와도 비켜 주지 않고 계속 눌러요', why: '구급대원이 오면 안내에 따라 넘겨줘요.' },
  ] },
];

// 순서 맞추기 (타이밍). 질병관리청·대한심폐소생협회 가이드라인의 일반인 심폐소생술·자동심장충격기 순서를 바탕으로 한 가상 상황이에요. 인물과 장소는 모두 가상입니다.
function cprTime(el, done, ctx) {
  const CPR = { id: 'cpr', t: '가슴압박 하기', why: '분석하거나 충격할 때는 아무도 몸에 손대지 않아요. 충격 뒤에 바로 다시 눌러요' };
  const CLEAR = { id: 'clear', t: '"모두 떨어지세요!" 손 떼기', why: '기계가 "분석 중"이라고 안내할 때 모두 물러나요' };
  timeRush(el, done, ctx, {
    cls: 'tm-cpr', pop: '생명 리듬!',
    rounds: [
      { tag: 'call', who: '가상공원 산책길', q: { e: '어른이 갑자기 쓰러졌어요. 숨을 이상하게 헐떡여요. 1분 1초가 급해요.', m: '어른이 갑자기 쓰러져 움직이지 않아요. 숨을 끊어지듯 헐떡여요. 1분 1초가 급해요.' },
        sec: { e: 17, m: 14, h: 12 },
        segs: [{ id: 'now', a: 0, b: .78, t: '지금 바로', tone: 'go' }, { id: 'late', a: .78, b: 1, t: '늦어져요', tone: 'stop' }],
        acts: [
          { id: 'check', t: '어깨 두드리며 "괜찮으세요?"', why: '먼저 어깨를 두드리며 반응을 확인해요' },
          { id: 'c119', t: '"파란 티 입은 분, 119 신고해 주세요!"', why: '반응을 확인한 다음, 한 사람을 콕 집어 119 신고를 부탁해요' },
          { id: 'caed', t: '"초록 가방 학생, 자동심장충격기 가져와 줘!"', why: '119 신고를 부탁한 다음, 다른 한 사람에게 자동심장충격기를 부탁해요' },
          { id: 'press', t: '바로 가슴압박 시작', why: '반응을 확인하고 119와 자동심장충격기를 부탁한 다음 바로 눌러요' },
          { id: 'anyone', t: '"누가 119 좀 불러 주세요!"', why: '"누가"라고 하면 서로 미뤄요. 한 사람을 콕 집어 부탁해요' },
          { id: 'water', t: '물 먹이기', why: '반응이 없는 사람에게 물을 먹이면 숨길이 막힐 수 있어요' },
        ],
        steps: [
          { act: 'check', seg: ['now'], ok: '반응이 없어요. 도움을 부탁해요', when: '망설이면 늦어져요. 바로 다가가 확인해요' },
          { act: 'c119', seg: ['now'], ok: '파란 티 어른이 119에 전화해요', when: '망설이면 늦어져요. 바로 부탁해요' },
          { act: 'caed', seg: ['now'], ok: '초록 가방 학생이 자동심장충격기를 가지러 뛰어가요', when: '망설이면 늦어져요. 바로 부탁해요' },
          { act: 'press', seg: ['now'], ok: { e: '가슴 정중앙을 세게, 빠르게 눌러요!', m: '가슴 정중앙을 약 5cm 깊이, 분당 100~120회로 눌러요!' }, when: '헐떡이는 숨은 제대로 된 숨이 아니에요. 바로 눌러요' },
        ],
        late: '시간이 많이 흘렀어요. 반응 확인, 콕 집어 부탁, 가슴압박을 망설이지 말고 바로 해요' },
      { tag: 'aed', who: '자동심장충격기 도착', q: { e: '친구가 자동심장충격기를 가져왔어요. 기계 목소리를 잘 듣고 순서대로 해요.', m: '자동심장충격기가 도착했어요. 기계 안내에 맞춰, 가슴압박이 끊기는 시간을 줄이며 순서대로 해요.' },
        sec: { e: 18, m: 15, h: 13 },
        segs: [
          { id: 'set', a: 0, b: .34, t: '켜고 붙이기', tone: 'go' }, { id: 'ana', a: .34, b: .56, t: '분석 중', tone: 'stop' },
          { id: 'shock', a: .56, b: .76, t: '충격 필요', tone: 'go' }, { id: 'after', a: .76, b: 1, t: '충격 후', tone: 'go' },
        ],
        acts: [
          { id: 'power', t: '전원 켜기', why: '먼저 전원을 켜야 기계가 안내해 줘요' },
          { id: 'pads', t: '패드 그림대로 맨가슴에 붙이기', why: '전원을 켠 다음 패드를 붙여요' },
          CLEAR,
          { id: 'shockb', t: '충격 버튼 누르기', why: '모두 떨어진 것을 확인하고, 기계가 "충격이 필요합니다"라고 할 때 눌러요' },
          CPR,
          { id: 'rough', t: '패드 아무 데나 빨리 붙이기', why: { e: '패드에 그려진 그림대로 붙여요. 하나는 오른쪽 가슴 위쪽, 하나는 왼쪽 옆구리 쪽이에요', m: '패드에 그려진 그림대로, 오른쪽 빗장뼈 아래와 왼쪽 가슴 아래 옆구리 쪽에 붙여요' } },
        ],
        steps: [
          { act: 'power', seg: ['set'], ok: '"패드를 붙이세요" 안내가 나와요', when: '도착하자마자 바로 켜요' },
          { act: 'pads', seg: ['set'], ok: '패드를 붙였어요. 기계가 분석을 시작해요', when: '켠 다음 바로 붙여요' },
          { act: 'clear', seg: ['ana'], ok: '모두 물러났어요. 기계가 심장 리듬을 읽어요', when: '기계가 "분석 중"이라고 할 때 모두 떨어지세요!' },
          { act: 'shockb', seg: ['shock'], ok: '충격했어요! 이제 바로 다음 할 일은?', when: '기계가 "충격이 필요합니다"라고 할 때 눌러요' },
          { act: 'cpr', seg: ['after'], ok: '충격 뒤 바로 가슴압박을 이어 가요!', when: '충격이 끝난 다음 바로 다시 눌러요' },
        ],
        late: '기계 안내를 놓쳤어요. 전원, 패드, 떨어지기, 충격, 바로 다시 가슴압박 순서예요' },
      { tag: 'wet', who: '가상시 수영장 앞', q: { e: '수영장에서 나온 어른이 쓰러졌어요. 가슴이 물에 젖어 있어요.', m: '수영장 앞에서 어른이 쓰러졌어요. 친구가 가슴압박을 하는 중이고, 가슴이 물에 흠뻑 젖어 있어요.' },
        sec: { e: 16, m: 13, h: 11 },
        segs: [{ id: 'wset', a: 0, b: .6, t: '켜고 붙이기', tone: 'go' }, { id: 'wana', a: .6, b: 1, t: '분석 중', tone: 'stop' }],
        acts: [
          { id: 'power', t: '전원 켜기', why: '먼저 전원을 켜요' },
          { id: 'dry', t: '수건으로 가슴 물기 닦기', why: '전원을 켠 다음, 패드를 붙이기 전에 물기를 닦아요' },
          { id: 'pads', t: '패드 그림대로 붙이기', why: '가슴의 물기를 먼저 닦고 붙여요' },
          CLEAR,
          { id: 'wetpad', t: '젖은 채로 바로 패드 붙이기', why: '물기가 있으면 패드가 잘 붙지 않고 충격이 제대로 전달되지 않아요. 닦고 붙여요' },
          { id: 'keep', t: '분석 중에도 계속 누르기', why: '분석할 때 몸을 건드리면 기계가 심장 리듬을 제대로 읽지 못해요' },
        ],
        steps: [
          { act: 'power', seg: ['wset'], ok: '기계가 켜졌어요', when: '도착하자마자 바로 켜요' },
          { act: 'dry', seg: ['wset'], ok: '가슴의 물기를 닦았어요', when: '패드를 붙이기 전에 닦아요' },
          { act: 'pads', seg: ['wset'], ok: '패드를 붙였어요. 분석을 시작해요', when: '물기를 닦은 다음 바로 붙여요' },
          { act: 'clear', seg: ['wana'], ok: '모두 물러났어요. 잘했어요!', when: '기계가 "분석 중"이라고 할 때 모두 떨어지세요!' },
        ],
        late: '시간이 지났어요. 젖은 가슴은 닦고, 패드를 붙인 뒤 분석 때는 모두 떨어져요' },
      { lv: 'mh', tag: 'swap', who: '2분 뒤', q: '가슴압박을 2분쯤 하니 팔이 지쳤어요. 자동심장충격기가 다시 분석한다고 해요.',
        sec: { m: 13, h: 11 },
        segs: [{ id: 'go1', a: 0, b: .32, t: '압박 중', tone: 'calm' }, { id: 'ana', a: .32, b: .64, t: '다시 분석', tone: 'stop' }, { id: 'go2', a: .64, b: 1, t: '압박 계속', tone: 'go' }],
        acts: [
          CLEAR,
          { id: 'swap', t: '친구와 압박할 사람 바꾸기', why: '분석하는 동안 바꿀 준비를 하면 압박이 덜 끊겨요' },
          { id: 'cpr', t: '바로 가슴압박 이어 가기', why: '분석 중에는 모두 떨어져요. 분석이 끝나고 "충격이 필요하지 않습니다"라고 하면 바로 이어 눌러요' },
          { id: 'stop', t: '충격이 없으니 압박 멈추기', why: '충격이 필요 없다고 해도, 숨을 제대로 쉬거나 구급대가 올 때까지 가슴압박을 이어요' },
          { id: 'peel', t: '패드 떼어 내기', why: '패드는 붙인 채로 둬요. 기계가 2분마다 다시 분석해요' },
          { id: 'shockb', t: '충격 버튼 누르기', why: '기계가 충격이 필요하다고 안내할 때만 눌러요' },
        ],
        steps: [
          { act: 'clear', seg: ['ana'], ok: '"충격이 필요하지 않습니다. 가슴압박을 계속하세요"', when: '지금은 계속 눌러요. 기계가 "분석 중"이라고 할 때 떨어져요' },
          { act: 'swap', seg: ['ana', 'go2'], ok: '힘이 남은 친구가 이어서 눌러요', when: '분석하는 틈에 바꾸면 압박이 덜 끊겨요' },
          { act: 'cpr', seg: ['go2'], ok: '압박이 끊기지 않았어요! 구급대가 올 때까지 이어요', when: '분석이 끝난 다음 바로 눌러요' },
        ],
        late: '압박이 오래 끊겼어요. 분석 때 떨어지고, 사람을 바꾸고, 바로 다시 눌러요' },
    ],
    title: '자동심장충격기 순서 맞추기',
    intro: { e: '시간 막대 위로 표시가 움직여요. 지금 무엇을 해야 할지 보고 알맞은 단추를 순서대로 눌러요. 틀리면 하트가 줄어요.', m: '시간 막대 위 표시가 움직여요. 기계 안내(초록, 빨강 칸)에 맞춰 할 일을 순서대로 눌러요(숫자 키도 돼요). 때를 놓치거나 틀리면 하트가 줄어요.' },
    say: '알맞은 때에 알맞은 행동을 눌러요',
    key: {
      title: '생명을 잇는 순서',
      points: [
        { i: '콕 집기', t: '반응 확인, 한 사람씩 콕 집어 119와 자동심장충격기, 바로 가슴압박', miss: 'call' },
        { i: '충격기 순서', t: '전원, 패드, 분석 땐 모두 떨어지기, 충격, 바로 다시 가슴압박', miss: 'aed' },
        { i: '젖은 가슴', t: '물기를 닦고 패드를 그림대로 붙여요', miss: 'wet' },
        { i: '2분마다', t: '다시 분석할 때 떨어지고, 그 틈에 압박할 사람을 바꿔요', miss: 'swap', lv: 'mh' },
        { i: '가슴압박', t: { e: '가슴 정중앙을 분당 100~120회, 세게 빠르게', m: '가슴 정중앙, 약 5cm 깊이, 분당 100~120회, 끊김 없이' } },
      ],
    },
    next: '결정의 순간으로',
  });
}
