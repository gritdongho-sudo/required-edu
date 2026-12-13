// 심폐소생술관: 반응 확인과 도움 요청 -> 가슴압박 리듬 -> 자동심장충격기. 한 화면 무대와 단계별 핵심 카드.
// 기준: 질병관리청·대한심폐소생협회 「2025년 한국 심폐소생술 가이드라인」 브리핑(2026.1.29). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'cpr', title: '두 손 생명 리듬', topic: '심폐소생술·응급처치', color: '#dc2626', cs: '#991b1b', mark: '생',
  genre: '체육관 응급 상황 시뮬레이션',
  summary: '체육관에서 어른이 쓰러졌어요. 반응을 확인하고, 119와 자동심장충격기를 부탁하고, 리듬에 맞춰 가슴을 눌러요.',
  story: {
    e: '방과 후 가상초등학교 체육관, 배드민턴을 치던 동네 어른이 갑자기 쓰러졌어요. 연습용 마네킹으로 배운 대로 생명을 잇는 순서를 해 봐요.',
    m: '토요일 가상중학교 체육관, 농구를 하던 동네 어른이 갑자기 쓰러졌어요. 구급차가 오기 전까지, 배운 순서대로 생명을 이어요.',
  },
  go: '체육관으로',
  badge: '생명 리듬 지킴이',
  help: ['119'],
  stages: [
    { id: 'call', label: '도움 요청', title: '사람이 쓰러졌어요', what: '쓰러진 분의 반응을 확인하고, 주변 사람을 콕 집어 119와 자동심장충격기를 부탁해요.',
      run(el, done, ctx) { cprCall(el, done, ctx); } },
    { id: 'press', label: '가슴압박', title: '두 손으로 리듬 맞추기', what: '누를 곳과 손 모양을 고르고, 박자에 맞춰 가슴을 눌러요.',
      run(el, done, ctx) { cprPress(el, done, ctx); } },
    { id: 'aed', label: '자동심장충격기', title: '자동심장충격기가 도착했어요', what: '전원, 패드, 분석, 충격, 다시 가슴압박. 기계 안내를 따라 순서대로 눌러요.',
      run(el, done, ctx) { cprAed(el, done, ctx); } },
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
      note: `점수 ${score} / ${max} · 1세 이상 어린이에게도 쓸 수 있어요`, next: '결말 보기',
    }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
  };
}
