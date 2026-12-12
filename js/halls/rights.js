// 학생인권관 (근로권 포함): 계약서(규칙판) 조립 -> 나침반 시뮬레이션 -> 월급날 채팅(중·고) 또는 학급 회의(초). 모든 인물, 가게, 학교는 가상입니다.
HALLS.push({
  id: 'rights', title: '권리 나침반', topic: '학생인권 (근로권 포함)', color: '#3d7bff', cs: '#1d4ed8', mark: '권',
  genre: '조립 퍼즐과 나침반 시뮬레이션',
  summary: '공정한 계약서를 조각으로 맞추고, 첫 주에 생기는 일마다 나침반을 돌려 길을 정해요.',
  story: {
    e: '새 학기, 가상초등학교 4학년 1반이 우리 반 규칙판을 만들어요. 공정한 규칙 조각을 끼워 맞추고, 한 주 동안 생기는 일마다 권리 나침반을 돌려 길을 찾아요.',
    m: '방학 동안 가상 가게 「달빛분식」에서 주말 아르바이트를 하기로 했어요. 공정한 계약서를 조각으로 맞추고, 첫 2주 동안 생기는 일마다 권리 나침반을 돌려 길을 찾아요.',
  },
  go: '첫 출근 준비하기',
  badge: '권리 항해사',
  help: ['1350', '1388', 'wee'],
  stages: [
    { id: 'build', label: '조립', title: { e: '우리 반 규칙판 조립하기', m: '근로계약서 조립하기' }, what: '빈칸마다 공정한 조각을 골라 끼우고, 검토 도장을 받아요.',
      intro: { e: '빈칸을 누르고 알맞은 규칙 조각을 골라요. 다 채우면 검토를 눌러요.', m: '빈칸을 누르고 알맞은 조항 조각을 골라요. 다 채우면 검토를 눌러요. 만 18세 미만은 보호자 동의도 필요해요.' },
      run(el, done, ctx) { rightsBuild(el, done, ctx); } },
    { id: 'compass', label: '나침반', title: { e: '한 주 동안 생긴 일', m: '첫 2주 근무' }, what: '일이 생길 때마다 나침반을 돌려 내 행동을 정해요.',
      intro: '방향 버튼이나 키보드 화살표로 바늘을 돌리고, 정하기를 눌러요. 권리와 관계 계기판이 함께 움직여요.',
      run(el, done, ctx) { rightsCompass(el, done, ctx); } },
    { id: 'pay', label: '월급날', title: '사장님, 월급이 안 들어왔어요', what: '월급이 밀렸을 때 사장님과 대화하고, 도움받을 곳을 찾아요.', lv: 'mh',
      intro: '근무 기록이 있으면 대화에서 쓸 수 있어요.',
      run(el, done, ctx) { rightsPay(el, done, ctx); } },
    { id: 'meeting', label: '학급 회의', title: '우리 반 휴대폰 규칙 회의', what: '회의를 진행하며 모두의 권리를 지키는 규칙을 정해요.', lv: 'e',
      run(el, done, ctx) { runScenario(JSON.parse(JSON.stringify(RIGHTS_MEETING), (k, v) => typeof v === 'string' ? sub(v) : v), el, out => done(Object.assign({ score: { S: 3, A: 2, B: 1, C: 0 }[out.grade], max: 3, wrong: out.grade === 'S' ? [] : ['meeting'], skipEnd: true }, out))); } },
  ],
  reflect: {
    e: '우리 반에서 모두의 권리를 지키려면 어떤 약속이 필요할지 한 가지 써 보세요.',
    m: '오늘 체험한 장면 하나를 골라, 그 상황에서 지켜야 할 권리와 내가 할 행동을 써 보세요.',
    h: '일하는 청소년의 권리가 지켜지려면 본인, 사업주, 사회가 각각 무엇을 해야 할지 오늘 체험을 예로 들어 써 보세요.',
  },
});

function rightsBuild(el, done, ctx) {
  const slots = lv() === 'e' ? [
    { k: '휴대폰', o: [{ t: '수업 시간에는 휴대폰을 가방에 넣어요', ok: true }, { t: '휴대폰 사진은 선생님이 모두 확인해요', ok: false, why: '휴대폰 속 사진은 사생활이에요.' }] },
    { k: '점수', o: [{ t: '받아쓰기 점수는 본인에게만 알려 줘요', ok: true }, { t: '점수가 낮은 친구 이름은 칠판에 적어요', ok: false, why: '점수와 이름을 함께 공개하면 친구가 부끄럽고 속상해요.' }] },
    { k: '쉬는 시간', o: [{ t: '쉬는 시간에는 자유롭게 쉬고 놀아요', ok: true }, { t: '숙제를 안 하면 쉬는 시간이 없어요', ok: false, why: '쉬고 놀 권리도 지켜져야 해요.' }] },
    { k: '모둠', o: [{ t: '모둠은 돌아가며 골고루 섞어요', ok: true }, { t: '키가 작은 친구는 피구에서 빠져요', ok: false, why: '몸의 특징으로 친구를 빼면 차별이에요.' }] },
    { k: '규칙 바꾸기', o: [{ t: '규칙은 학급 회의에서 함께 바꿀 수 있어요', ok: true }, { t: '규칙은 반장이 혼자 정해요', ok: false, why: '모두가 의견을 낼 수 있어야 공정해요.' }] },
  ] : pickLv([
    { k: '임금', o: [{ t: '시간당 그해 최저임금 이상, 매월 10일 통장 입금', ok: true }, { t: '처음 한 달은 수습이라 임금이 없다', ok: false, why: '수습 기간에도 일한 만큼 임금을 받아요.' }, { t: '손님이 많은 날에만 시급을 준다', ok: false, why: '일한 시간만큼 임금을 받아야 해요.' }] },
    { k: '근무 시간', o: [{ t: '토·일 오전 11시~오후 4시', ok: true }, { t: '토·일 오전 10시~밤 11시', ok: false, why: '만 18세 미만은 하루 7시간이 기본 한도이고, 밤 10시 이후 일하려면 본인 동의와 고용노동부 인가가 둘 다 필요해요.' }] },
    { k: '쉬는 시간', o: [{ t: '4시간 일하면 30분 이상 쉰다', ok: true }, { t: '바쁜 날은 쉬는 시간 없이 일한다', ok: false, why: '4시간 일하면 30분 이상 쉬는 시간이 있어야 해요.' }] },
    { k: '임금에서 빼기', o: [{ t: '임금은 정한 날 전부 준다', ok: true }, { t: '지각 1회마다 벌금 1만 원을 뺀다', ok: false, why: '벌금을 미리 정해 두는 계약은 금지예요.' }, { t: '그릇을 깨면 그 값을 월급에서 뺀다', ok: false, why: '본인 동의 없이 임금에서 마음대로 빼면 안 돼요.' }] },
    { k: '보호자 동의', o: [{ t: '보호자 동의서와 가족관계증명서를 낸다', ok: true }, { t: '보호자에게는 알리지 않는다', ok: false, why: '만 18세 미만은 보호자 동의서가 있어야 일할 수 있어요.' }] },
    { k: '계약서 보관', o: [{ t: '계약서 한 부는 근로자가 가진다', ok: true }, { t: '계약서는 사장님만 보관한다', ok: false, why: '근로계약서는 근로자에게 한 부를 꼭 줘야 해요.' }] },
  ]);
  const put = {}; let checks = 0, firstOk = null; const wrong = [];
  const title = lv() === 'e' ? '우리 반 규칙판' : '근로계약서 (학습용 가상 문서)';
  el.innerHTML = `<div class="split wide"><div class="contract"><p class="doc-title">${esc(title)}</p><ol class="slots">${slots.map((s, i) => `<li><button class="slot" data-i="${i}" aria-expanded="false"><span class="sk">${esc(s.k)}</span><span class="sv">빈칸: 눌러서 조각 고르기</span></button></li>`).join('')}</ol>
    <div class="sign"><span class="stamp-spot" id="stp"></span><span>${lv() === 'e' ? '우리 반 모두' : '근로자 서명'}</span></div></div>
    <aside class="side"><div id="tray" class="tray"><p class="hint">왼쪽 빈칸을 먼저 눌러요.</p></div></aside></div>
    <div class="fbz" role="status" aria-live="polite"></div><div class="row-end"><button class="btn primary" id="chk" disabled>검토 받기</button></div>`;
  const tray = el.querySelector('#tray'), f = el.querySelector('.fbz'), chk = el.querySelector('#chk');
  const open = i => {
    el.querySelectorAll('.slot').forEach(b => b.setAttribute('aria-expanded', b.dataset.i == i));
    tray.innerHTML = `<p class="q">${esc(slots[i].k)} 조각</p>` + shuffle(slots[i].o).map(o => `<button class="btn piece" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
    tray.querySelectorAll('.piece').forEach(b => b.onclick = () => {
      put[i] = slots[i].o.find(o => o.t === b.dataset.t);
      const sl = el.querySelector(`.slot[data-i="${i}"]`); sl.classList.remove('bad'); sl.classList.add('filled'); sl.querySelector('.sv').textContent = put[i].t;
      const nx = slots.findIndex((_, j) => !put[j]);
      chk.disabled = Object.keys(put).length < slots.length;
      if (nx >= 0) open(nx); else tray.innerHTML = '<p class="hint">모두 채웠어요. 검토를 받아요.</p>';
    });
  };
  el.querySelectorAll('.slot').forEach(b => b.onclick = () => open(+b.dataset.i));
  open(0);
  chk.onclick = () => {
    checks++;
    const bad = slots.map((s, i) => [i, put[i]]).filter(([, p]) => !p.ok);
    if (firstOk === null) { firstOk = slots.length - bad.length; bad.forEach(([i]) => wrong.push('slot-' + i)); }
    el.querySelectorAll('.slot').forEach(b => b.classList.toggle('bad', !put[b.dataset.i].ok));
    if (bad.length) { buzz(false); f.innerHTML = explain(false, `빨간 칸 ${bad.length}개`, bad.map(([i, p]) => `${slots[i].k}: ${p.why}`).join(' ')); return; }
    buzz(true); chk.remove();
    el.querySelector('#stp').innerHTML = '<span class="okstamp">공정</span>';
    f.innerHTML = explain(true, '검토 통과', lv() === 'e' ? '모두의 권리를 지키면서 필요한 약속만 담았어요.' : '근로계약서는 일을 시작하기 전에 쓰고, 한 부는 내가 가져요.');
    nextBtn(f, lv() === 'e' ? '규칙판 걸기' : '서명하고 한 부 받기', () => done({ score: firstOk, max: slots.length, wrong, summary: `처음 검토에서 ${slots.length}칸 중 ${firstOk}칸이 공정했어요.` }));
  };
}

function rightsCompass(el, done, ctx) {
  const dirs = ['북', '동', '남', '서'];
  const events = lv() === 'e' ? [
    { when: '월요일', t: '선생님이 내 일기를 반 친구들 앞에서 읽어 주겠다고 해요.', o: [
      { t: '"일기는 제 비밀이라 읽지 말아 주세요"라고 말씀드린다', r: 20, b: 5, good: true },
      { t: '싫지만 그냥 가만히 있는다', r: -10, b: 0 },
      { t: '일기장을 빼앗아 찢어 버린다', r: -5, b: -15 },
      { t: '친구 일기도 같이 읽자고 한다', r: -15, b: -5 } ], fb: '일기는 사생활이에요. 싫다고 차분히 말할 권리가 있어요.' },
    { when: '수요일', t: '친구가 내 휴대폰을 가져가 사진을 마음대로 넘겨 봐요.', o: [
      { t: '"허락 없이 보지 마. 돌려줘"라고 분명히 말한다', r: 20, b: 5, good: true },
      { t: '친구 휴대폰도 몰래 본다', r: -15, b: -10 },
      { t: '웃으며 그냥 둔다', r: -10, b: 5 },
      { t: '소리를 지르며 밀친다', r: -5, b: -20 } ], fb: '내 물건과 사진은 내가 정해요. 분명하게 말하는 게 좋아요.' },
    { when: '목요일', t: '모둠 활동에서 "너는 전학 왔으니까 빠져"라는 말을 들었어요.', o: [
      { t: '"전학 온 것과 모둠 활동은 상관없어. 나도 같이 할래"라고 말하고 선생님께 알린다', r: 20, b: 5, good: true },
      { t: '혼자 다른 자리로 간다', r: -10, b: 0 },
      { t: '그 친구를 다른 모둠에서 빼자고 한다', r: -15, b: -10 },
      { t: '울면서 집에 간다', r: -5, b: -5 } ], fb: '출신이나 배경으로 빼는 건 차별이에요. 어른에게 알려도 돼요.' },
    { when: '금요일', t: '배가 많이 아픈데 "조금만 참아"라는 말을 들었어요.', o: [
      { t: '많이 아프다고 다시 말씀드리고 보건실에 간다', r: 20, b: 5, good: true },
      { t: '끝까지 참는다', r: -15, b: 0 },
      { t: '말없이 교실을 나간다', r: 0, b: -15 },
      { t: '친구에게 대신 말해 달라고 하고 계속 참는다', r: -5, b: 0 } ], fb: '건강은 무엇보다 먼저예요. 아프면 분명하게 말해요.' },
  ] : pickLv([
    { when: '1주 토요일', t: '사장님: "오늘 바쁘니까 쉬는 시간 없이 5시간 쭉 하자."', o: [
      { t: '"4시간 일하면 30분 쉬는 시간이 있어야 해요. 손님 적을 때 쉴게요"라고 정중히 말한다', r: 20, b: 5, good: true },
      { t: '그냥 참고 계속 일한다', r: -10, b: 5 },
      { t: '말없이 앞치마를 벗고 나가 버린다', r: 0, b: -20 },
      { t: '손님 앞에서 큰 소리로 따진다', r: 5, b: -20 } ], fb: '4시간 일하면 30분 이상 쉬는 시간이 있어야 해요. 정중하게 말하면 관계도 지켜요.' },
    { when: '1주 일요일', t: '설거지하다 그릇을 깼어요. 사장님: "그거 월급에서 뺀다."', o: [
      { t: '"일부러 깬 게 아니에요. 마음대로 빼시면 안 돼요"라고 말하고 보호자와 상의한다', r: 20, b: 0, good: true },
      { t: '죄송하다며 빼도 된다고 한다', r: -10, b: 5 },
      { t: '몰래 다른 그릇도 숨긴다', r: -15, b: -15 },
      { t: '바로 그만둔다고 한다', r: 0, b: -15 } ], fb: '본인 동의 없이 임금에서 마음대로 빼면 안 돼요. 혼자 정하지 말고 보호자와 상의해요.' },
    { when: '2주 토요일', t: '사장님: "오늘 밤 11시까지 마감 좀 도와줄래? 수당 줄게."', o: [
      { t: '"만 18세 미만은 밤 10시 이후에 일하려면 제 동의와 고용노동부 인가가 둘 다 있어야 해요. 오늘은 10시 전에 갈게요"라고 말한다', r: 20, b: 0, good: true },
      { t: '수당 준다니까 남는다', r: -15, b: 10 },
      { t: '아무 말 없이 10시에 사라진다', r: 5, b: -15 },
      { t: '친구를 대신 불러 준다', r: -10, b: 0 } ], fb: '밤 10시부터 아침 6시 사이 일은 청소년에게 특별히 제한돼요.' },
    { when: '2주 일요일', t: '손님이 반말로 소리를 지르며 음식이 늦다고 화를 내요.', o: [
      { t: '사장님께 바로 알리고 잠시 자리를 피한다', r: 20, b: 5, good: true },
      { t: '똑같이 소리를 지른다', r: -5, b: -20 },
      { t: '울음을 참고 계속 사과한다', r: -10, b: 0 },
      { t: '손님 사진을 찍어 SNS에 올린다', r: -10, b: -15 } ], fb: '일하는 사람도 폭언에서 보호받아야 해요. 혼자 감당하지 말고 알려요.' },
  ]);
  let i = 0, at = 0, score = 0, rec = 0; const wrong = [];
  el.innerHTML = `<div class="split wide"><div><div class="evcard" id="evc" aria-live="polite"></div>
      <div class="compass-box"><div class="compass" id="cp"><span class="n">북</span><span class="e">동</span><span class="s">남</span><span class="w">서</span><i class="needle"></i></div>
      <div class="cdirs">${dirs.map((d, k) => `<button class="btn small" data-d="${k}">${d}</button>`).join('')}</div></div></div>
    <aside class="side"><div id="mt"></div>${lv() === 'e' ? '' : '<label class="rec"><input type="checkbox" id="rc"> 오늘 일한 시간을 기록장에 적기</label><p class="hint">기록은 나중에 내 권리를 지키는 증거가 돼요.</p>'}</aside></div>
    <div id="opts" class="copts"></div><div class="fbz" role="status" aria-live="polite"></div>`;
  const mt = el.querySelector('#mt'), right = meter(mt, '권리 지킴', 50, 'var(--c)'), bond = meter(mt, '관계', 60, 'var(--ok)');
  const needle = el.querySelector('.needle'), f = el.querySelector('.fbz'), opts = el.querySelector('#opts');
  let order = [];
  const turn = k => { at = (k + 4) % 4; needle.style.transform = `rotate(${at * 90}deg)`; opts.querySelectorAll('.copt').forEach((o, j) => o.classList.toggle('on', j === at)); };
  el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => turn(+b.dataset.d));
  onKey(el, e => { if (!opts.querySelector('#go')) return; const m = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[e.key]; if (m !== undefined) { e.preventDefault(); turn(m); } });
  const show = () => {
    if (i >= events.length) return end();
    const ev = events[i]; order = shuffle(ev.o);
    el.querySelector('#evc').innerHTML = `<p class="when">${esc(ev.when)}</p><p>${esc(ev.t)}</p>`;
    opts.innerHTML = order.map((o, k) => `<button class="copt" data-k="${k}"><b>${dirs[k]}</b>${esc(o.t)}</button>`).join('') + '<div class="row-end"><button class="btn primary" id="go">이 방향으로 정하기</button></div>';
    opts.querySelectorAll('.copt').forEach(b => b.onclick = () => turn(+b.dataset.k));
    turn(Math.floor(Math.random() * 4));
    const rc = el.querySelector('#rc'); if (rc) rc.checked = false;
    opts.querySelector('#go').onclick = () => {
      const o = order[at]; right.add(o.r); bond.add(o.b); buzz(!!o.good);
      if (rc && rc.checked) rec++;
      o.good ? score++ : wrong.push('e' + (i + 1));
      opts.innerHTML = ''; f.innerHTML = explain(!!o.good, o.good ? '좋은 방향' : '다른 길도 있어요', ev.fb);
      nextBtn(f, i + 1 < events.length ? '다음 날로' : '한 주 마치기', () => { f.innerHTML = ''; i++; show(); });
    };
  };
  const end = () => {
    ctx.state.records = rec; ctx.state.days = events.length;
    const sum = right.v + bond.v;
    const g = sum >= 150 ? { grade: 'S', title: '균형의 항해사' } : sum >= 120 ? { grade: 'A', title: '방향을 아는 사람' } : sum >= 90 ? { grade: 'B', title: '흔들린 나침반' } : { grade: 'C', title: '다시 잡을 방향' };
    done(Object.assign({ score, max: events.length, wrong, summary: `권리 지킴 ${right.v}, 관계 ${bond.v}.${lv() === 'e' ? '' : ` 근무 기록 ${rec}일.`} ${g.title}` }, g));
  };
  show();
}

function rightsPay(el, done, ctx) {
  const rec = ctx.state.records || 0, days = ctx.state.days || 4;
  const turns = [
    { msgs: [['나', '(월급날 이틀 뒤)'], ['사장님', '요즘 장사가 안돼서 이번 달은 좀 늦어'], ['사장님', '다음 달에 한꺼번에 줄게']],
      choices: [
        { text: '네... 알겠습니다', good: false, fb: '불편한 마음은 이해해요. 하지만 그냥 넘기면 미뤄지는 일이 반복되기 쉬워요.' },
        { text: rec ? `제가 일한 ${rec}일 기록을 보내 드릴게요. 언제까지 주실 수 있는지 알려 주세요` : '제가 일한 날짜와 시간을 정리해 보내 드릴게요. 언제까지 주실 수 있는지 알려 주세요', good: true, fb: rec ? '근무 기록이 있어서 대화가 훨씬 분명해졌어요.' : '좋아요. 다음에는 일할 때마다 시간을 기록해 두면 더 든든해요.' },
        { text: '돈 안 주면 가게 리뷰에 다 쓸 거예요', good: false, fb: '화가 나는 게 당연하지만 위협하는 말은 오히려 내게 불리해질 수 있어요.' },
      ] },
    { msgs: [['사장님', '알바가 무슨 계약서야. 그냥 말로 한 거잖아']],
      choices: [
        { text: '처음에 계약서 쓰고 한 부 받았어요. 거기 임금 날짜가 있어요', good: true, fb: '맞아요. 계약서 한 부를 가지고 있으면 이럴 때 힘이 돼요.' },
        { text: '그럼 어쩔 수 없죠', good: false, fb: '계약서가 없더라도 근무표, 문자, 사진 같은 기록이 증거가 될 수 있어요.' },
      ] },
    { msgs: [['사장님', '(답장 없음. 일주일이 지남)']],
      choices: [
        { text: '보호자와 상의하고 1350(고용노동부)에 상담한다', good: true, fb: '혼자 해결하지 않아도 돼요. 1350은 평일 9시~18시에 임금 상담을 받아요.' },
        { text: '그만두고 잊어버린다', good: false, fb: '일한 돈은 그만둔 뒤에도 받을 권리가 있어요.' },
      ] },
  ];
  const head = document.createElement('div'); head.className = 'ledger';
  head.innerHTML = `<b>내 근무 기록장</b> ${Array.from({ length: days }, (_, k) => `<span class="${k < rec ? 'on' : ''}">${k + 1}</span>`).join('')} <small>${rec}일 기록</small>`;
  el.appendChild(head);
  const box = document.createElement('div'); el.appendChild(box);
  GAMES.chat({ room: '달빛분식 사장님', turns }, box, out => done(Object.assign(out, { summary: rec ? `기록 ${rec}일 덕분에 분명하게 말할 수 있었어요.` : '' })));
}

const RIGHTS_MEETING = {
  title: '우리 반 휴대폰 규칙',
  gauges: ['존중', '공정', '실천'],
  start: 's1',
  scenes: {
    s1: { text: '학급 회의 주제는 "쉬는 시간 휴대폰 사용"이에요. 몇몇은 완전히 금지하자고, 몇몇은 자유롭게 쓰자고 해요. 나는 회의 진행자예요.',
      choices: [
        { text: '양쪽 의견을 다 듣고 이유를 칠판에 적는다', eff: [1, 1, 0], next: 's2', note: '이유를 먼저 모으면 감정보다 근거로 이야기할 수 있어요.' },
        { text: '빨리 끝내려고 바로 다수결로 정한다', eff: [-1, 0, 1], next: 's2', note: '빠르지만 소수 의견이 왜 그런지 들을 기회가 사라져요.' },
      ] },
    s2: { text: '"쉬는 시간에 몰래 친구 사진을 찍는 일이 있었다"는 의견이 나왔어요. 한편 "가족 연락은 받아야 한다"는 의견도 있어요.',
      choices: [
        { text: '"사진은 친구가 허락할 때만, 가족 연락은 언제든"처럼 나누어 정하자고 한다', eff: [1, 1, 1], next: 's3', note: '문제가 되는 행동만 꼭 필요한 만큼 제한했어요.' },
        { text: '문제가 생겼으니 휴대폰을 아예 금지하자고 한다', eff: [0, -1, 1], next: 's3', note: '한 가지 문제 때문에 모든 사용을 막으면 필요 이상으로 권리를 제한해요.' },
      ] },
    s3: { text: '규칙이 정해졌어요. 한 친구가 "나는 반대했는데 왜 지켜야 해?"라고 해요.',
      choices: [
        { text: '"한 달 뒤에 다시 회의해서 고칠 수 있어"라고 알려 준다', eff: [1, 1, 1], next: null, note: '규칙을 고칠 길이 열려 있으면 반대한 사람도 함께 지키기 쉬워요.' },
        { text: '"다수가 정했으니 그냥 따라"라고 한다', eff: [-1, 0, 0], next: null, note: '다수결도 중요하지만, 소수의 목소리를 다시 들을 길을 남겨 두는 게 민주적이에요.' },
      ] },
  },
  endings: [
    { min: 5, grade: 'S', title: '균형의 진행자', text: '모두의 권리를 지키면서 꼭 필요한 만큼만 제한하는 규칙을 만들었어요.' },
    { min: 2, grade: 'A', title: '귀 기울이는 진행자', text: '여러 의견을 들었어요. 제한의 크기를 한 번 더 따져 보면 더 좋아요.' },
    { min: 0, grade: 'B', title: '서두른 진행자', text: '결정은 했지만 이유를 나누는 시간이 짧았어요.' },
    { min: -99, grade: 'C', title: '다시 회의가 필요해요', text: '권리를 제한할 땐 이유, 필요한 만큼, 공정한 절차를 기억해요.' },
  ],
};
