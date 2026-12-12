// 학생인권관: 계약서(규칙판) 조립 -> 권리 나침반 -> 월급날(중·고) 또는 학급 회의(초). 한 화면 무대와 단계별 핵심 카드. 모든 인물과 가게는 가상입니다.
HALLS.push({
  id: 'rights', title: '권리 나침반', topic: '학생인권 (근로권 포함)', color: '#3d7bff', cs: '#1d4ed8', mark: '권',
  genre: '계약서 조립과 나침반 고르기',
  summary: '공정한 계약서를 조각으로 맞추고, 생기는 일마다 나침반으로 길을 골라요.',
  story: {
    e: '새 학기, 가상초등학교 4학년 1반이 우리 반 규칙판을 만들어요. 공정한 규칙 조각을 끼워 맞추고, 한 주 동안 생기는 일마다 권리 나침반으로 길을 찾아요.',
    m: '방학 동안 가상 가게 「달빛분식」에서 주말 아르바이트를 하기로 했어요. 공정한 계약서를 조각으로 맞추고, 첫 2주 동안 생기는 일마다 권리 나침반으로 길을 찾아요.',
  },
  go: '첫 출근 준비하기',
  badge: '권리 항해사',
  help: ['1350', '1388', 'wee'],
  stages: [
    { id: 'build', label: '조립', title: { e: '우리 반 규칙판 조립하기', m: '근로계약서 조립하기' }, what: '빈칸마다 공정한 조각을 골라 끼워요.',
      run(el, done, ctx) { rightsBuild(el, done, ctx); } },
    { id: 'compass', label: '나침반', title: { e: '한 주 동안 생긴 일', m: '첫 2주 근무' }, what: '일이 생길 때마다 나침반에서 내 행동을 골라요.',
      run(el, done, ctx) { rightsCompass(el, done, ctx); } },
    { id: 'pay', label: '월급날', title: '사장님, 월급이 안 들어왔어요', what: '월급이 밀렸을 때 알맞은 카드를 내밀어요.', lv: 'mh',
      run(el, done, ctx) { rightsPay(el, done, ctx); } },
    { id: 'meeting', label: '학급 회의', title: '우리 반 휴대폰 규칙 회의', what: '회의를 진행하며 모두의 권리를 지키는 규칙을 정해요.', lv: 'e',
      run(el, done, ctx) { rightsMeeting(el, done, ctx); } },
  ],
  reflect: {
    e: '우리 반에서 모두의 권리를 지키려면 어떤 약속이 필요할지 한 가지 써 보세요.',
    m: '오늘 체험한 장면 하나를 골라, 그 상황에서 지켜야 할 권리와 내가 할 행동을 써 보세요.',
    h: '일하는 청소년의 권리가 지켜지려면 본인, 사업주, 사회가 각각 무엇을 해야 할지 오늘 체험을 예로 들어 써 보세요.',
  },
});

// 앞 단계들의 점수를 모아 마지막 등급을 정해요.
function rightsGrade(ctx, sc, mx) {
  const R = ctx.results; let a = sc, b = mx;
  R.forEach(r => { a += r.score; b += r.max; });
  const p = b ? a / b : 1;
  return p >= .85 ? { grade: 'S', title: '균형의 항해사' } : p >= .65 ? { grade: 'A', title: '방향을 아는 사람' } : p >= .45 ? { grade: 'B', title: '흔들린 나침반' } : { grade: 'C', title: '다시 잡을 방향' };
}

function rightsBuild(el, done, ctx) {
  const E = lv() === 'e';
  const slots = E ? [
    { k: '휴대폰', o: [{ t: '수업 시간엔 가방에 넣어요', ok: true }, { t: '사진은 선생님이 모두 확인해요', ok: false, why: '휴대폰 속 사진은 사생활이에요' }] },
    { k: '점수', o: [{ t: '점수는 본인에게만 알려요', ok: true }, { t: '낮은 점수 이름은 칠판에', ok: false, why: '점수와 이름을 함께 공개하면 친구가 상처받아요' }] },
    { k: '쉬는 시간', o: [{ t: '자유롭게 쉬고 놀아요', ok: true }, { t: '숙제 안 하면 쉬는 시간 없음', ok: false, why: '쉬고 놀 권리도 지켜져야 해요' }] },
    { k: '모둠', o: [{ t: '돌아가며 골고루 섞어요', ok: true }, { t: '키 작은 친구는 피구에서 빠져요', ok: false, why: '몸의 특징으로 빼면 차별이에요' }] },
    { k: '규칙 바꾸기', o: [{ t: '학급 회의에서 함께 바꿔요', ok: true }, { t: '반장이 혼자 정해요', ok: false, why: '모두가 의견을 낼 수 있어야 공정해요' }] },
  ] : [
    { k: '임금', o: [{ t: '최저임금 이상, 매월 10일 입금', ok: true }, { t: '첫 달은 수습이라 0원', ok: false, why: '수습 기간에도 일한 만큼 임금을 받아요' }, { t: '바쁜 날에만 시급', ok: false, why: '일한 시간만큼 임금을 받아야 해요' }] },
    { k: '근무 시간', o: [{ t: '토·일 오전 11시~오후 4시', ok: true }, { t: '토·일 오전 10시~밤 11시', ok: false, why: '만 18세 미만은 하루 7시간이 기본이고, 밤 10시 이후는 본인 동의와 노동부 인가가 둘 다 필요해요' }] },
    { k: '쉬는 시간', o: [{ t: '4시간 일하면 30분 이상 쉼', ok: true }, { t: '바쁜 날은 쉬지 않고 일함', ok: false, why: '4시간 일하면 30분 이상 쉬어야 해요' }] },
    { k: '임금에서 빼기', o: [{ t: '정한 날에 전부 준다', ok: true }, { t: '지각 1회 벌금 1만 원', ok: false, why: '벌금을 미리 정하는 계약은 금지예요' }, { t: '깬 그릇값은 월급에서', ok: false, why: '본인 동의 없이 임금에서 마음대로 빼면 안 돼요' }] },
    { k: '서류', o: [{ t: '계약서 한 부는 내가, 보호자 동의서 제출', ok: true }, { t: '계약서는 사장님만, 보호자에겐 비밀', ok: false, why: '계약서는 근로자도 한 부 받고, 만 18세 미만은 보호자 동의서가 필요해요' }] },
  ];
  let i = 0, score = 0; const wrong = [], missK = new Set();
  const F = elFrame(el, `<div class="el-fit r-desk">
      <div class="r-doc"><p class="r-dt">${E ? '우리 반 규칙판' : '근로계약서 <small>(학습용 가상 문서)</small>'}</p>
        <ol class="r-slots">${slots.map((s, k) => `<li class="r-slot" data-i="${k}"><b>${esc(s.k)}</b><span>?</span></li>`).join('')}</ol>
        <div class="r-sign"><span class="r-stamp" id="stp"></span><small>${E ? '우리 반 모두' : '근로자 서명'}</small></div></div>
      <div class="r-tray" id="tray" aria-live="polite"></div>
    </div>`, elDots(slots.length));
  const tray = el.querySelector('#tray');
  const show = () => {
    el.querySelectorAll('.r-slot').forEach((s, k) => s.classList.toggle('now', k === i));
    const s = slots[i];
    F.say(`"${s.k}" 칸에 들어갈 공정한 조각을 골라요`);
    tray.innerHTML = `<p class="r-tk">${esc(s.k)} 조각</p>` + shuffle(s.o).map(o => `<button class="r-piece" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
    tray.querySelectorAll('.r-piece').forEach(b => b.onclick = () => {
      const o = s.o.find(z => z.t === b.dataset.t), sl = el.querySelector(`.r-slot[data-i="${i}"]`);
      if (!o.ok) {
        b.disabled = true; b.classList.add('miss'); sl.classList.remove('shake'); void sl.offsetWidth; sl.classList.add('shake');
        if (!missK.has(i)) { missK.add(i); wrong.push('slot-' + i); }
        buzz(false); F.say(o.why, false); return;
      }
      if (!missK.has(i)) score++;
      sl.classList.add('filled'); sl.querySelector('span').textContent = o.t; buzz(true);
      F.say(missK.has(i) ? '이제 공정해요' : '공정한 조각이에요', true); elFill(F, i + 1);
      tray.querySelectorAll('.r-piece').forEach(x => x.disabled = true);
      i++;
      later(el, 800, () => i < slots.length ? show() : finish());
    });
  };
  const finish = () => {
    el.querySelectorAll('.r-slot').forEach(s => s.classList.remove('now'));
    tray.innerHTML = ''; el.querySelector('#stp').innerHTML = '<span class="okstamp">공정</span>';
    F.say(E ? '규칙판이 완성됐어요' : '서명하고 한 부를 받았어요', true);
    const m = k => missK.has(k);
    later(el, 900, () => keyCard(F, {
      title: E ? '모두의 권리를 지키는 규칙' : '일하기 전, 계약서에서 꼭 볼 것',
      points: E ? [
        { i: '사생활', t: '내 휴대폰, 내 점수는 나의 것', miss: m(0) || m(1) },
        { i: '쉴 권리', t: '쉬는 시간은 벌로 뺏지 않아요', miss: m(2) },
        { i: '차별 금지', t: '몸이나 배경으로 빼지 않아요', miss: m(3) },
        { i: '함께 정하기', t: '규칙은 모두가 의견을 내서 바꿔요', miss: m(4) },
      ] : [
        { i: '임금', t: '최저임금 이상, 정한 날에 전부. 벌금, 그릇값 공제는 안 돼요', miss: m(0) || m(3) },
        { i: '시간', t: '하루 7시간 기본, 밤 10시~아침 6시는 동의와 인가가 필요', miss: m(1) },
        { i: '쉬는 시간', t: '4시간 일하면 30분 이상', miss: m(2) },
        { i: '서류', t: '계약서 한 부는 내가, 보호자 동의서도 함께', miss: m(4) },
      ],
      four: true, note: `처음에 맞춘 칸 ${score} / ${slots.length}`, next: '나침반으로',
    }, () => done({ score, max: slots.length, wrong, skipEnd: true })));
  };
  show();
}

function rightsCompass(el, done, ctx) {
  const E = lv() === 'e';
  const events = E ? [
    { when: '월요일', who: '선생님', c: '#64748b', t: '네 일기, 반 친구들 앞에서 읽어 줄게', o: [
      { t: '"일기는 비밀이에요. 읽지 말아 주세요"', r: 20, b: 5, good: true },
      { t: '싫지만 가만히 있는다', r: -10, b: 0 },
      { t: '일기장을 찢어 버린다', r: -5, b: -15 },
      { t: '친구 일기도 읽자고 한다', r: -15, b: -5 } ], fb: '일기는 사생활이에요. 싫다고 차분히 말할 권리가 있어요' },
    { when: '수요일', who: '친구', c: '#f97316', item: 'phone', t: '(내 휴대폰 사진을 마음대로 넘겨 본다)', o: [
      { t: '"허락 없이 보지 마. 돌려줘"', r: 20, b: 5, good: true },
      { t: '친구 휴대폰도 몰래 본다', r: -15, b: -10 },
      { t: '웃으며 그냥 둔다', r: -10, b: 5 },
      { t: '소리 지르며 밀친다', r: -5, b: -20 } ], fb: '내 물건과 사진은 내가 정해요. 분명하게 말해요' },
    { when: '목요일', who: '모둠 친구', c: '#a855f7', t: '너는 전학 왔으니까 빠져', o: [
      { t: '"상관없어, 같이 할래" 하고 선생님께 알린다', r: 20, b: 5, good: true },
      { t: '혼자 다른 자리로 간다', r: -10, b: 0 },
      { t: '그 친구를 빼자고 한다', r: -15, b: -10 },
      { t: '울면서 집에 간다', r: -5, b: -5 } ], fb: '배경으로 빼는 건 차별이에요. 어른에게 알려도 돼요' },
  ] : pickLv([
    { when: '1주 토요일', who: '사장님', c: '#0ea5e9', item: 'apron', t: '오늘 바쁘니까 쉬지 말고 5시간 쭉 하자', o: [
      { t: '"4시간 일하면 30분 쉬어야 해요" 정중히 말한다', r: 20, b: 5, good: true },
      { t: '그냥 참고 일한다', r: -10, b: 5 },
      { t: '말없이 나가 버린다', r: 0, b: -20 },
      { t: '손님 앞에서 큰 소리로 따진다', r: 5, b: -20 } ], fb: '4시간에 30분 이상 쉬어야 해요. 정중하게 말하면 관계도 지켜요' },
    { when: '1주 일요일', who: '사장님', c: '#0ea5e9', item: 'apron', t: '깬 그릇값은 월급에서 뺀다', o: [
      { t: '"마음대로 빼면 안 돼요" 하고 보호자와 상의', r: 20, b: 0, good: true },
      { t: '죄송하다며 빼도 된다고 한다', r: -10, b: 5 },
      { t: '다른 그릇을 몰래 숨긴다', r: -15, b: -15 },
      { t: '바로 그만둔다고 한다', r: 0, b: -15 } ], fb: '동의 없이 임금에서 빼면 안 돼요. 혼자 정하지 말고 보호자와 상의해요' },
    { when: '2주 토요일', who: '사장님', c: '#0ea5e9', item: 'apron', t: '밤 11시까지 마감 도와줄래? 수당 줄게', o: [
      { t: '"동의와 인가가 없으면 10시 전에 가요"', r: 20, b: 0, good: true },
      { t: '수당 준다니까 남는다', r: -15, b: 10 },
      { t: '말없이 10시에 사라진다', r: 5, b: -15 },
      { t: '친구를 대신 불러 준다', r: -10, b: 0 } ], fb: '밤 10시~아침 6시 일은 본인 동의와 노동부 인가가 둘 다 있어야 해요' },
    { when: '2주 일요일', who: '손님', c: '#ef4444', t: '야! 음식 왜 이렇게 늦어!', lv: 'h', o: [
      { t: '사장님께 알리고 잠시 자리를 피한다', r: 20, b: 5, good: true },
      { t: '똑같이 소리 지른다', r: -5, b: -20 },
      { t: '울음 참고 계속 사과한다', r: -10, b: 0 },
      { t: '손님 사진을 SNS에 올린다', r: -10, b: -15 } ], fb: '일하는 사람도 폭언에서 보호받아요. 혼자 감당하지 말고 알려요' },
  ]);
  const dirs = ['n', 'e', 's', 'w'];
  let i = 0, score = 0, rec = 0, R = 50, B = 60; const wrong = [];
  const F = elFrame(el, `<div class="el-fit r-sea">
      <div class="r-ev" id="ev"></div>
      <div class="r-cp"><div class="r-rose" aria-hidden="true"><i class="r-needle" id="nd"></i><span>N</span></div>
        ${dirs.map((d, k) => `<button class="r-opt ${d}" data-k="${k}"></button>`).join('')}</div>
    </div>`, `<span class="r-mini"><i>권리</i><b><u id="mr" style="width:${R}%"></u></b></span><span class="r-mini b"><i>관계</i><b><u id="mb" style="width:${B}%"></u></b></span>`);
  const nd = el.querySelector('#nd'), opts = [...el.querySelectorAll('.r-opt')];
  let order = [], locked = false;
  const show = () => {
    const ev = events[i]; order = shuffle(ev.o); locked = false;
    el.querySelector('#ev').innerHTML = `<p class="r-when">${esc(ev.when)}</p><div class="r-who">${person(ev.c, ev.item || '')}<b>${esc(ev.who)}</b></div><p class="r-bub">${esc(ev.t)}</p>`;
    opts.forEach((b, k) => { b.textContent = order[k].t; b.disabled = false; b.className = `r-opt ${dirs[k]}`; });
    nd.style.transform = 'rotate(0deg)';
    F.act.innerHTML = ''; F.say('나침반에서 내 행동 하나를 눌러요');
  };
  opts.forEach((b, k) => b.onclick = () => {
    if (locked) return; locked = true;
    const ev = events[i], o = order[k];
    nd.style.transform = `rotate(${k * 90}deg)`;
    opts.forEach((x, j) => { x.disabled = true; if (order[j].good) x.classList.add('right'); });
    if (!o.good) b.classList.add('miss');
    R = Math.max(0, Math.min(100, R + o.r)); B = Math.max(0, Math.min(100, B + o.b));
    el.querySelector('#mr').style.width = R + '%'; el.querySelector('#mb').style.width = B + '%';
    o.good ? score++ : wrong.push('e' + (i + 1)); buzz(!!o.good);
    F.say(ev.fb, !!o.good);
    const go = () => { i++; i < events.length ? show() : end(); };
    if (E) F.button(i + 1 < events.length ? '다음 날' : '한 주 마치기', go);
    else {
      F.act.innerHTML = '<button class="btn primary" id="rc">기록하고 다음 날</button><button class="btn" id="nr">그냥 다음 날</button>';
      F.act.querySelector('#rc').onclick = () => { rec++; go(); };
      F.act.querySelector('#nr').onclick = go;
    }
  });
  const end = () => {
    ctx.state.records = rec; ctx.state.days = events.length;
    F.act.innerHTML = ''; F.say('');
    keyCard(F, {
      title: E ? '내 권리를 지키는 말' : '일하다 문제가 생기면',
      points: E ? [
        { i: '사생활', t: '일기, 휴대폰 사진은 허락 없이 보지 않아요', miss: wrong.includes('e1') || wrong.includes('e2') },
        { i: '차별 금지', t: '전학, 외모, 배경으로 빼지 않아요', miss: wrong.includes('e3') },
        { i: '분명하게 말하기', t: '싫다고 차분히 말하고, 어른에게 알려요', miss: score < events.length },
      ] : [
        { i: '정중하게 말하기', t: '법이 정한 기준을 차분히 말하면 관계도 지켜요', miss: score < events.length },
        { i: '혼자 정하지 않기', t: '보호자와 상의하고, 고용노동부 1350에 물어봐요', miss: wrong.includes('e2') },
        { i: '기록 남기기', t: '일한 날과 시간을 적어 두면 증거가 돼요', miss: rec < events.length },
      ],
      note: `좋은 방향 ${score} / ${events.length}${E ? '' : ` · 근무 기록 ${rec}일`}`, next: E ? '학급 회의로' : '월급날로',
    }, () => done({ score, max: events.length, wrong, skipEnd: true, summary: `권리 ${R}, 관계 ${B}` }));
  };
  show();
}

function rightsPay(el, done, ctx) {
  const rec = ctx.state.records || 0, days = ctx.state.days || 3;
  const tools = [
    { id: 'log', n: '근무 기록장', s: `${rec}일 기록` },
    { id: 'con', n: '근로계약서', s: '한 부 보관' },
    { id: 'help', n: '보호자와 1350', s: '고용노동부 상담' },
    { id: 'rev', n: '가게 리뷰 폭로', s: '' },
    { id: 'none', n: '그냥 참기', s: '' },
  ];
  const turns = [
    { boss: '이번 달은 장사가 안돼서 좀 늦어. 다음 달에 한꺼번에 줄게', ans: 'log',
      ok: rec ? `${rec}일 기록을 보여 주니 사장님이 날짜를 다시 확인해요` : '기록이 없어서 기억으로 날짜를 정리했어요. 다음엔 꼭 기록해요' },
    { boss: '알바가 무슨 계약서야. 그냥 말로 한 거잖아', ans: 'con', ok: '계약서 한 부가 있으니 임금 날짜를 바로 보여 줄 수 있어요' },
    { boss: '(일주일째 답장 없음)', ans: 'help', ok: '혼자 해결하지 않아도 돼요. 1350은 평일 9시~18시에 임금 상담을 받아요' },
  ];
  const whyNot = { rev: '위협이나 폭로는 오히려 내게 불리해질 수 있어요', none: '일한 돈은 그만둔 뒤에도 받을 권리가 있어요', log: '지금은 다른 카드가 더 알맞아요', con: '지금은 다른 카드가 더 알맞아요', help: '먼저 내가 가진 증거로 이야기해 봐요' };
  let t = 0, score = 0; const wrong = [], missT = new Set();
  const F = elFrame(el, `<div class="el-fit r-shop">
      <div class="r-boss">${person('#0ea5e9', 'apron')}<b>달빛분식 사장님</b><p class="r-bub" id="bb"></p></div>
      <div class="r-book" aria-label="통장"><small>내 통장</small><b id="bk">이번 달 임금 0원</b><span id="bs">입금 날짜: 매월 10일</span></div>
      <div class="r-tools">${tools.map(x => `<button class="r-tool" data-id="${x.id}"><b>${esc(x.n)}</b>${x.s ? `<small>${esc(x.s)}</small>` : ''}</button>`).join('')}</div>
    </div>`, elDots(turns.length));
  const show = () => {
    el.querySelector('#bb').textContent = turns[t].boss;
    el.querySelectorAll('.r-tool').forEach(b => { b.disabled = false; b.classList.remove('miss', 'right'); });
    F.say('어떤 카드를 내밀까요?');
  };
  el.querySelectorAll('.r-tool').forEach(b => b.onclick = () => {
    const T = turns[t], id = b.dataset.id;
    if (id !== T.ans) {
      b.disabled = true; b.classList.add('miss'); buzz(false);
      if (!missT.has(t)) { missT.add(t); wrong.push('t' + (t + 1)); }
      F.say(whyNot[id], false); return;
    }
    if (!missT.has(t)) score++;
    b.classList.add('right'); el.querySelectorAll('.r-tool').forEach(x => x.disabled = true); buzz(true);
    F.say(T.ok, true); elFill(F, t + 1);
    t++;
    if (t < turns.length) return later(el, 1500, show);
    el.querySelector('#bs').textContent = '1350 상담 예약 · 보호자와 함께';
    later(el, 1500, () => {
      F.say('');
      const g = rightsGrade(ctx, score, turns.length);
      keyCard(F, {
        title: '월급이 밀렸을 때',
        points: [
          { i: '임금', t: '정한 날에 전부. 장사가 안돼도 미룰 수 없어요', miss: missT.has(0) },
          { i: '증거', t: `계약서 한 부와 근무 기록${rec < days ? ' (오늘 기록은 ' + rec + '일)' : ''}`, miss: missT.has(1) || rec < days },
          { i: '도움', t: '보호자와 함께 1350 (평일 9~18시)', miss: missT.has(2) },
        ],
        note: `처음에 맞춘 카드 ${score} / ${turns.length}`, next: '결말 보기',
      }, () => done(Object.assign({ score, max: turns.length, wrong, skipEnd: true, summary: rec ? `기록 ${rec}일 덕분에 분명하게 말할 수 있었어요.` : '' }, g)));
    });
  });
  show();
}

function rightsMeeting(el, done, ctx) {
  const turns = [
    { q: '쉬는 시간 휴대폰, 금지할까? 자유롭게 쓸까?', o: [
      { t: '양쪽 이유를 먼저 듣고 칠판에 적자', good: true, fb: '이유를 먼저 모으면 감정보다 근거로 이야기해요' },
      { t: '빨리 다수결로 끝내자', good: false, fb: '빠르지만 소수 의견을 들을 기회가 사라져요' } ] },
    { q: '"몰래 사진 찍는 일이 있었어" / "가족 연락은 받아야 해"', o: [
      { t: '사진은 허락받을 때만, 가족 연락은 언제든', good: true, fb: '문제가 되는 행동만 꼭 필요한 만큼 제한했어요' },
      { t: '문제가 생겼으니 아예 금지', good: false, fb: '한 가지 문제로 모두 막으면 필요 이상으로 권리를 줄여요' } ] },
    { q: '"나는 반대했는데 왜 지켜야 해?"', o: [
      { t: '한 달 뒤에 다시 회의해서 고칠 수 있어', good: true, fb: '고칠 길이 열려 있으면 반대한 사람도 함께 지키기 쉬워요' },
      { t: '다수가 정했으니 그냥 따라', good: false, fb: '소수의 목소리를 다시 들을 길을 남겨 두는 게 민주적이에요' } ] },
  ];
  let t = 0, score = 0; const wrong = [];
  const F = elFrame(el, `<div class="el-fit r-meet">
      <div class="r-wb"><p class="r-wbt">학급 회의: 휴대폰 규칙</p><p class="r-q" id="q"></p><div class="r-notes" id="nt"></div></div>
      <div class="r-class">${['#f97316', '#22c55e', '#a855f7', '#0ea5e9'].map(c => person(c)).join('')}<span class="r-me">${person('#3d7bff', 'paper')}<b>나 (진행자)</b></span></div>
    </div>`, elDots(turns.length));
  const show = () => {
    const T = turns[t];
    el.querySelector('#q').textContent = T.q;
    el.querySelector('#nt').innerHTML = shuffle(T.o).map(o => `<button class="r-note" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
    F.say('진행자로서 붙일 쪽지를 골라요');
    el.querySelectorAll('.r-note').forEach(b => b.onclick = () => {
      const o = T.o.find(z => z.t === b.dataset.t);
      el.querySelectorAll('.r-note').forEach(x => { x.disabled = true; if (T.o.find(z => z.t === x.dataset.t).good) x.classList.add('right'); });
      if (!o.good) b.classList.add('miss');
      o.good ? score++ : wrong.push('m' + (t + 1)); buzz(o.good); F.say(o.fb, o.good); elFill(F, t + 1);
      F.button(t + 1 < turns.length ? '다음 안건' : '회의 마치기', () => { F.act.innerHTML = ''; t++; t < turns.length ? show() : end(); });
    });
  };
  const end = () => {
    F.say('');
    const g = rightsGrade(ctx, score, turns.length);
    keyCard(F, {
      title: '모두의 권리를 지키는 회의',
      points: [
        { i: '이유 먼저 듣기', t: '정하기 전에 양쪽 이유를 모아요', miss: wrong.includes('m1') },
        { i: '꼭 필요한 만큼만', t: '문제가 되는 행동만 줄여요', miss: wrong.includes('m2') },
        { i: '다시 고칠 길', t: '반대한 사람도 다시 말할 수 있어요', miss: wrong.includes('m3') },
      ],
      note: `좋은 진행 ${score} / ${turns.length}`, next: '결말 보기',
    }, () => done(Object.assign({ score, max: turns.length, wrong, skipEnd: true }, g)));
  };
  show();
}
