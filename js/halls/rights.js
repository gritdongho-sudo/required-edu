// 학생인권관: 계약서(규칙판) 조립 -> 권리 가르기 -> 월급날(중·고) 또는 학급 회의(초) -> 게시판 돋보기 -> 불공정 격추. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 가게는 가상입니다.
HALLS.push({
  id: 'rights', title: '권리 나침반', topic: '학생인권 (근로권 포함)', color: '#3d7bff', cs: '#1d4ed8', mark: '권',
  genre: '비법 카드와 6라운드: 조립, 권리 가르기, 월급날 또는 학급 회의, 게시판 돋보기, 불공정 격추, 결정의 순간',
  summary: '공정한 규칙과 계약을 맞추고, 권리를 해치는 말과 조건을 가려내요.',
  story: {
    e: '새 학기, 가상초등학교 4학년 1반이 우리 반 규칙판을 만들어요. 공정한 규칙 조각을 맞추고, 권리를 해치는 말과 규칙을 가려내요.',
    m: '방학 동안 가상 가게 「달빛분식」에서 주말 아르바이트를 하기로 했어요. 공정한 계약서를 조각으로 맞추고, 첫 2주 동안 생기는 일마다 권리 나침반으로 길을 찾아요.',
  },
  go: '첫 출근 준비하기',
  badge: '권리 항해사',
  help: ['1350', '1388', 'wee'],
  cards: [
    { t: '권리는 모두에게', b: '학생도 한 사람으로 존중받고, 차별받지 않고, 쉬고, 건강하게 지낼 권리가 있어요. 내 권리만큼 친구의 권리도 소중해요.' },
    { t: '의견을 말할 권리', b: '나와 관련된 일을 정할 때 내 생각을 말하고, 그 말을 들어 달라고 할 수 있어요. 규칙은 함께 정할수록 잘 지켜져요.' },
    { t: { e: '차별하지 않기', m: '일하는 청소년의 권리' }, b: { e: '성별, 성적, 피부색, 집안 형편으로 다르게 대하는 것은 차별이에요. 일기나 휴대폰처럼 내 사생활도 지켜져야 해요.', m: '18세 미만도 최저임금을 똑같이 받아요. 근로계약서를 써서 한 부를 받고, 부모님 동의서가 필요해요. 15세 미만이거나 중학교에 다니면 취직인허증도 있어야 해요. 밤 10시 넘는 일은 본인 동의와 고용노동부 인가가 있어야 해요.' } },
    { t: '혼자 참지 않기', b: { e: '억울한 일이 생기면 믿을 수 있는 어른, 상담 선생님, 1388에 이야기해요.', m: '억울한 일은 기록을 남기고 믿을 어른과 상의해요. 임금과 근로계약은 1350, 고민 상담은 1388에 물어요.' } },
  ],
  stages: [
    { id: 'build', label: '조립', title: { e: '우리 반 규칙판 조립하기', m: '근로계약서 조립하기' }, what: '빈칸마다 공정한 조각을 골라 끼워요.',
      run(el, done, ctx) { rightsBuild(el, done, ctx); } },
    { id: 'sort', label: '권리 가르기', title: '권리 가르기 게임', what: '들은 말이 한 장씩 와요. 시간 안에 권리 침해는 왼쪽, 괜찮은 말은 오른쪽으로 보내요.',
      run(el, done, ctx) { rightsSort(el, done, ctx); } },
    { id: 'pay', label: '월급날', title: '사장님, 월급이 안 들어왔어요', what: '월급이 밀렸을 때 알맞은 카드를 내밀어요.', lv: 'mh',
      run(el, done, ctx) { rightsPay(el, done, ctx); } },
    { id: 'meeting', label: '학급 회의', title: '우리 반 휴대폰 규칙 회의', what: '회의를 진행하며 모두의 권리를 지키는 규칙을 정해요.', lv: 'e',
      run(el, done, ctx) { rightsMeeting(el, done, ctx); } },
    { id: 'hunt', label: '게시판 돋보기', title: '게시판 돋보기', what: '게시판에서 권리를 해치는 종이를 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { rightsHunt(el, done, ctx); } },
    { id: 'shoot', label: '불공정 격추', title: { e: '불공정 규칙 격추', m: '불공정 조건 격추' }, what: '카드가 세 줄로 떨어져요. 권리를 해치는 것만 맞히고 공정한 것은 내려보내요.',
      run(el, done, ctx) { rightsShoot(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: { e: '결정의 순간: 우리 반의 한 주', m: '결정의 순간: 둘째 달 근무' }, what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, RIGHTS_DC[lv() === 'e' ? 'e' : 'm']); } },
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
    { k: '서류', o: [{ t: '계약서 한 부는 내가, 보호자 동의서 제출', ok: true }, { t: '계약서는 사장님만, 보호자에겐 비밀', ok: false, why: '계약서는 근로자도 한 부 받고, 만 18세 미만은 보호자 동의서가 필요해요. 중학생은 취직인허증도 있어야 해요' }] },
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
        { i: '서류', t: '계약서 한 부는 내가, 보호자 동의서도 함께. 중학생은 취직인허증도', miss: m(4) },
      ],
      four: true, note: `처음에 맞춘 칸 ${score} / ${slots.length}`, next: '권리 가르기로',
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
    later(el, 1500, () => caseWave(F, { title: '알바하며 생기는 일', skin: 'paper', say: '가게에서 생긴 일이에요. 내 권리에 맞게 골라요', cases: RIGHTS_PAY_CASES }, w => {
      score += w.score; wrong.push(...w.wrong); const n = turns.length + w.max;
      F.say('');
      const g = rightsGrade(ctx, score, n);
      keyCard(F, {
        title: '월급이 밀렸을 때',
        points: [
          { i: '임금', t: '정한 날에 전부. 장사가 안돼도 미룰 수 없어요', miss: missT.has(0) },
          { i: '증거', t: `계약서 한 부와 근무 기록${rec < days ? ' (오늘 기록은 ' + rec + '일)' : ''}`, miss: missT.has(1) || rec < days },
          { i: '도움', t: '보호자와 함께 1350 (평일 9~18시)', miss: missT.has(2) },
          { i: '다쳤을 때', t: '알바도 산재보험으로 치료비를 받을 수 있어요' },
        ],
        note: `맞힌 수 ${score} / ${n}`, next: '게시판 돋보기로',
      }, () => done(Object.assign({ score, max: n, wrong, skipEnd: true, summary: rec ? `기록 ${rec}일 덕분에 분명하게 말할 수 있었어요.` : '' }, g)));
    }));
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
  const end = () => caseWave(F, { title: '우리 반의 한 주', skin: 'note', say: '회의 뒤 한 주 동안 생긴 일이에요. 모두의 권리를 지키는 쪽을 골라요', cases: RIGHTS_MEET_CASES }, w => {
    score += w.score; wrong.push(...w.wrong); extra = w.max; fin();
  });
  let extra = 0;
  const fin = () => {
    F.say('');
    const n = turns.length + extra;
    const g = rightsGrade(ctx, score, n);
    keyCard(F, {
      title: '모두의 권리를 지키는 회의',
      points: [
        { i: '이유 먼저 듣기', t: '정하기 전에 양쪽 이유를 모아요', miss: wrong.includes('m1') },
        { i: '꼭 필요한 만큼만', t: '문제가 되는 행동만 줄여요', miss: wrong.includes('m2') },
        { i: '다시 고칠 길', t: '반대한 사람도 다시 말할 수 있어요', miss: wrong.includes('m3') },
        { i: '사생활', t: '일기, 휴대폰은 허락 없이 보지 않아요' },
      ],
      note: `맞힌 수 ${score} / ${n}`, next: '게시판 돋보기로',
    }, () => done(Object.assign({ score, max: n, wrong, skipEnd: true }, g)));
  };
  show();
}

// ---- 라운드를 늘린 부분: 권리 가르기, 게시판 돋보기, 결정의 순간 ----
function rightsSort(el, done, ctx) {
  sortRush(el, done, ctx, {
    cls: 'sr-rights', bins: ['권리 침해', '괜찮아요'], btns: ['권리 침해', '괜찮아요'],
    head: { e: '우리 반에서 들은 말', m: '달빛분식에서 들은 말' },
    items: [
      { from: '선생님', t: '발표가 어려운 사람은 준비되면 해도 돼요', left: false, why: '내 속도를 존중해 주는 말이에요', lv: 'e' },
      { from: '친구', t: '너는 여자니까 축구는 빠져', left: true, tag: 'disc', why: '성별로 끼워 주지 않는 것은 차별이에요', lv: 'e' },
      { from: '회장', t: '청소 당번은 시험 점수 낮은 사람만 하자', left: true, tag: 'disc', why: '성적으로 다르게 대하는 것은 차별이에요', lv: 'e' },
      { from: '짝', t: '네 일기장 몰래 읽었는데 반에 다 말할게', left: true, tag: 'priv', why: '일기를 몰래 읽고 알리는 것은 사생활 침해예요', lv: 'e' },
      { from: '선생님', t: '반 규칙은 다 같이 회의해서 정하자', left: false, why: '나와 관련된 일을 함께 정하는 것은 참여할 권리예요', lv: 'e' },
      { from: '친구', t: '몸이 안 좋으면 보건실 다녀와', left: false, why: '아플 때 쉬는 것은 건강할 권리예요', lv: 'e' },
      { from: '친구', t: '너네 집 형편 안 좋지? 모둠에서 빠져', left: true, tag: 'disc', why: '집안 형편으로 따돌리는 것은 차별이에요', lv: 'e' },
      { from: '선생님', t: '쉬는 시간에는 편하게 쉬어도 돼요', left: false, why: '쉬는 시간은 쉴 권리를 지키는 시간이에요', lv: 'e' },
      { from: '사장님', t: '근로계약서는 두 장 써서 한 장은 네가 가져', left: false, why: '근로계약서를 쓰고 한 부를 받는 것이 맞아요', lv: 'mh' },
      { from: '사장님', t: '학생이니까 시급은 최저임금보다 조금 덜 줄게', left: true, tag: 'wage', why: '학생도 최저임금을 똑같이 받아야 해요', lv: 'mh' },
      { from: '사장님', t: '4시간 일하면 30분은 꼭 쉬어', left: false, why: '4시간 일하면 30분 이상 쉬는 시간이 있어야 해요', lv: 'mh' },
      { from: '사장님', t: '그릇 깨면 월급에서 빼는 거 알지?', left: true, tag: 'wage', why: '임금은 정해진 만큼 모두 줘야 해요. 마음대로 빼면 안 돼요', lv: 'mh' },
      { from: '손님', t: '학생, 대답 똑바로 안 해? (반말과 욕)', left: true, tag: 'abuse', why: '손님의 욕설에서도 일하는 사람은 보호받아야 해요. 사장님께 알려요', lv: 'mh' },
      { from: '사장님', t: '부모님 동의서랑 가족관계증명서 받아 와', left: false, why: '18세 미만은 부모님 동의서와 증명서가 가게에 있어야 해요', lv: 'mh' },
      { from: '사장님', t: '오늘부터 밤 11시까지 마감해. 동의 같은 건 필요 없어', left: true, tag: 'night', why: '18세 미만은 밤 10시 넘은 일에 본인 동의와 고용노동부 인가가 필요해요', lv: 'mh' },
      { from: '동료', t: '힘든 일 있으면 같이 사장님께 말해 보자', left: false, why: '함께 말하는 것은 좋은 방법이에요', lv: 'mh' },
      { from: '사장님', t: '일하다 다치면 산재 처리하고 병원부터 가자', left: false, why: '일하다 다치면 산재보험으로 치료받을 수 있어요', lv: 'h' },
      { from: '사장님', t: '일주일에 20시간 일해도 알바는 주휴수당 없어', left: true, tag: 'wage', why: '주 15시간 이상 일하기로 하고 약속한 날을 다 나왔다면 주휴수당을 받을 수 있어요', lv: 'h' },
    ],
    sec: { e: 8, m: 6.5, h: 5.5 },
    title: '권리 가르기',
    intro: { e: '우리 반에서 들은 말이 한 장씩 와요. 권리를 해치는 말은 왼쪽, 괜찮은 말은 오른쪽으로 보내요. 카드를 손가락으로 밀어도 돼요.', m: '아르바이트하며 들은 말이 한 장씩 와요. 권리를 해치는 말은 왼쪽, 괜찮은 말은 오른쪽으로 보내요. 카드를 손가락으로 밀어도 돼요.' },
    say: '시간 안에 왼쪽이나 오른쪽으로 보내요',
    key: {
      title: { e: '존중과 권리 침해 가르기', m: '일터에서 지켜야 할 권리' },
      points: [
        { i: '차별', t: '성별, 성적, 집안 형편으로 다르게 대하면 차별이에요', miss: 'disc', lv: 'e' },
        { i: '사생활', t: '일기나 휴대폰을 몰래 보거나 알리면 안 돼요', miss: 'priv', lv: 'e' },
        { i: '참여', t: '나와 관련된 규칙은 함께 정해요', lv: 'e' },
        { i: '임금', t: '학생도 최저임금을 똑같이, 마음대로 빼지 않고 다 받아요', miss: 'wage', lv: 'mh' },
        { i: '쉬는 시간', t: '4시간에 30분, 8시간에 1시간 이상 쉬어요', lv: 'mh' },
        { i: '밤일', t: '18세 미만은 밤 10시~아침 6시 일에 동의와 인가가 필요해요', miss: 'night', lv: 'mh' },
        { i: '존중', t: '손님 욕설도 참지 말고 사장님께 알려요', miss: 'abuse', lv: 'mh' },
      ],
    },
    next: byLv({ e: '학급 회의로', m: '월급날로' }),
  });
}

function rightsHunt(el, done, ctx) {
  const K = '#1f1b4d', e = lv() === 'e';
  const bg = e
    ? `<rect width="400" height="250" fill="#fdf6e3"/><rect x="12" y="12" width="376" height="226" rx="8" fill="#c08a54" stroke="${K}" stroke-width="4"/><rect x="22" y="22" width="356" height="206" rx="4" fill="#e7c597"/>
       <text x="200" y="40" text-anchor="middle" font-family="Jua" font-size="15" fill="${K}">4학년 1반 게시판</text>`
    : `<rect width="400" height="250" fill="#fff7ed"/><rect y="186" width="400" height="64" fill="#e7c597"/><path d="M0 186h400" stroke="#a16207" stroke-width="3"/>
       <rect x="12" y="10" width="250" height="168" rx="6" fill="#fef3c7" stroke="${K}" stroke-width="3"/><text x="137" y="28" text-anchor="middle" font-family="Jua" font-size="13" fill="${K}">달빛분식 직원 게시판</text>
       <rect x="272" y="116" width="120" height="70" rx="4" fill="#f97316" stroke="${K}" stroke-width="3"/><text x="332" y="160" text-anchor="middle" font-family="Jua" font-size="16" fill="#fff">계산대</text>`;
  const O = e ? [
    { id: 'rank', x: 32, y: 50, w: 108, h: 56, label: '자리 배치 안내', art: huSign(32, 50, 108, 56, '#fff', [['자리 배치 안내', 12], ['시험 점수 1등부터', 10], ['창가 자리 먼저 고르기', 10]], { pin: '#ef4444' }) },
    { id: 'diary', x: 150, y: 52, w: 96, h: 54, label: '일기 공개 쪽지', art: huSign(150, 52, 96, 54, '#fde68a', [['○○의 일기 공개!', 11, '#b91c1c'], ['"나는 사실…"', 10], ['다 같이 읽어요 ㅋㅋ', 10]], { rot: -4, pin: '#3b82f6' }) },
    { id: 'only', x: 258, y: 50, w: 112, h: 56, label: '축구부 모집 종이', art: huSign(258, 50, 112, 56, '#dbeafe', [['점심 축구부 모집', 12], ['남자만 들어올 수 있음', 10, '#b91c1c']], { pin: '#22c55e' }) },
    { id: 'noask', x: 32, y: 120, w: 118, h: 58, label: '학급 규칙 종이', art: huSign(32, 120, 118, 58, '#fff', [['우리 반 규칙', 12], ['회의 없이 회장이 정함', 10, '#b91c1c'], ['불만 있으면 나가기', 10]], { rot: 3, pin: '#f59e0b' }) },
    { id: 'rest', x: 162, y: 120, w: 100, h: 58, label: '받아쓰기 안내', art: huSign(162, 120, 100, 58, '#fce7f3', [['받아쓰기 틀린 사람', 10], ['쉬는 시간 없음!', 12, '#b91c1c']], { pin: '#a855f7' }) },
    { id: 'lunch', x: 274, y: 118, w: 96, h: 50, label: '급식 차림표', art: huSign(274, 118, 96, 50, '#dcfce7', [['이번 주 급식', 11], ['월 카레 · 화 국수', 9.5]], { pin: '#ef4444' }) },
    { id: 'time', x: 40, y: 190, w: 140, h: 32, label: '시간표', art: huSign(40, 190, 140, 32, '#fff', [['시간표: 1교시 국어 · 2교시 수학', 9.5]]) },
    { id: 'book', x: 196, y: 186, w: 120, h: 36, label: '독서 행사 안내', art: huSign(196, 186, 120, 36, '#ede9fe', [['도서실 독서 행사', 10.5], ['누구나 참여해요', 9]], { rot: -2 }) },
  ] : [
    { id: 'wage', x: 22, y: 38, w: 112, h: 58, label: '시급 안내', art: huSign(22, 38, 112, 58, '#fff', [['알바 시급 안내', 12], ['학생은 수습이라', 10], ['시급을 깎아서 줌', 10.5, '#b91c1c']], { pin: '#ef4444' }) },
    { id: 'fine', x: 142, y: 36, w: 110, h: 58, label: '그릇 벌금 쪽지', art: huSign(142, 36, 110, 58, '#fde68a', [['그릇 깨면', 11], ['1개 5천 원', 11, '#b91c1c'], ['월급에서 뺌', 11]], { rot: 3, pin: '#3b82f6' }) },
    { id: 'break', x: 22, y: 104, w: 120, h: 66, label: '근무표', art: huSign(22, 104, 120, 66, '#dbeafe', [['주말 근무표', 12], ['오후 2시 ~ 밤 9시', 10], ['쉬는 시간 없음', 10.5, '#b91c1c']], { pin: '#22c55e' }) },
    { id: 'night', x: 150, y: 102, w: 104, h: 68, label: '마감조 공지', art: huSign(150, 102, 104, 68, '#fce7f3', [['고등학생 마감조', 11], ['밤 11시까지', 11, '#b91c1c'], ['동의서 필요 없음', 10]], { rot: -3, pin: '#a855f7' }) },
    { id: 'contract', x: 284, y: 124, w: 96, h: 38, label: '계산대 메모', art: huSign(284, 124, 96, 38, '#fef9c3', [['근로계약서?', 10.5], ['말로 하면 됨', 10.5, '#b91c1c']], { rot: 4 }) },
    { id: 'menu', x: 272, y: 12, w: 120, h: 92, label: '메뉴판', art: huSign(272, 12, 120, 92, '#1f2937', [['메뉴', 13, '#fde047'], ['떡볶이 · 김밥', 11, '#fff'], ['순대 · 어묵', 11, '#fff']], { center: true }) },
    { id: 'clean', x: 22, y: 196, w: 124, h: 40, label: '위생 점검표', art: huSign(22, 196, 124, 40, '#fff', [['위생 점검표', 11], ['냉장고 온도 확인 완료', 9.5]]) },
    { id: 'hand', x: 160, y: 196, w: 104, h: 40, label: '손 씻기 안내', art: huSign(160, 196, 104, 40, '#e0f2fe', [['손 씻기 30초', 11], ['일하기 전에 꼭!', 9.5]]) },
  ];
  const A = huArt(e ? '4학년 1반 게시판 그림' : '달빛분식 직원 게시판 그림', bg, O);
  const T = e ? {
    rank: { n: '성적 차별', t: '시험 점수로 자리를 먼저 고르게 하면 성적으로 차별하는 거예요.' },
    diary: { n: '사생활 침해', t: '남의 일기를 몰래 읽고 알리는 것은 사생활을 해쳐요.' },
    only: { n: '성별 차별', t: '하고 싶은 사람 누구나 함께할 수 있어야 해요.' },
    noask: { n: '참여할 권리', t: '모두가 지킬 규칙은 함께 의견을 나누고 정해요.' },
    rest: { n: '쉴 권리', t: '벌로 쉬는 시간을 빼앗으면 쉴 권리를 해쳐요.' },
  } : {
    wage: { n: '최저임금', t: '학생이라고 시급을 깎을 수 없어요. 최저임금은 모두에게 똑같아요.' },
    fine: { n: '임금 공제', t: '실수했다고 월급에서 마음대로 빼면 안 돼요. 임금은 정해진 만큼 다 줘야 해요.' },
    break: { n: '쉬는 시간', t: '4시간 일하면 30분 이상 쉬어야 해요. 7시간 내내 쉬는 시간이 없으면 안 돼요.' },
    night: { n: '밤일 제한', t: '18세 미만은 밤 10시 넘어 일할 때 본인 동의와 고용노동부 인가가 필요해요.' },
    contract: { n: '근로계약서', t: '근로계약서는 꼭 써서 한 부를 받아요. 말로만 하면 안 돼요.' },
  };
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, targets: T, noteTitle: '권리 노트',
    decoys: e ? { lunch: '급식 차림표는 평범한 안내예요.', time: '시간표는 문제가 없어요.', book: '누구나 참여하는 행사 안내예요.' }
      : { menu: '메뉴판은 문제가 없어요.', clean: '위생 점검은 꼭 필요한 일이에요.', hand: '손 씻기 안내는 좋은 안내예요.' },
    title: { e: '게시판 돋보기: 권리를 해치는 종이 찾기', m: '게시판 돋보기: 권리를 해치는 공지 찾기' },
    intro: { e: '우리 반 게시판에 권리를 해치는 종이 5장이 숨어 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.', m: '달빛분식 직원 게시판에 일하는 사람의 권리를 해치는 공지 5개가 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.' },
    say: '권리를 해치는 종이를 찾아 눌러요', sec: { e: 100, m: 80, h: 65 }, next: '다음 라운드로',
  });
}

const RIGHTS_DC = {
  e: {
    bg: '#dbeafe', start: 'n1', steps: 5, timer: { e: 20 },
    meters: [{ id: 'me', label: '내 권리', color: '#3d7bff' }, { id: 'class', label: '반 분위기', color: '#f59e0b' }, { id: 'voice', label: '말하는 용기', color: '#22c55e' }],
    nodes: {
      n1: { who: '짝 민지', c: '#f472b6', item: 'phone', next: 'n2', text: '짝이 내 일기장을 몰래 사진 찍어 단톡방에 올리려고 해요.',
        choices: [
          { t: '"그건 내 비밀이야. 올리지 말고 지워 줘"라고 분명히 말한다', tag: 'good', fx: { me: 15, voice: 15 }, res: '민지가 사진을 지우고 미안하다고 했어요.', why: '내 일기와 사진은 내 것이에요. 싫다고 분명히 말해도 돼요.' },
          { t: '기분 나쁘지만 아무 말 하지 않는다', tag: 'mid', fx: { me: -10, voice: -5 }, res: '사진이 단톡방에 올라갔어요.', why: '말하기 어려우면 선생님께 도움을 청해도 돼요.' },
          { t: '나도 민지 물건을 몰래 찍어 올린다', tag: 'bad', fx: { class: -15, me: -5 }, res: '둘 다 속상한 싸움이 됐어요.', why: '복수는 또 다른 사생활 침해예요.' },
        ] },
      n2: { who: '회장', c: '#0ea5e9', next: 'n3', text: '회장이 "반 규칙은 내가 정할게. 회의는 귀찮아"라고 해요.',
        choices: [
          { t: '"우리 모두 지킬 규칙이니 회의해서 정하자"고 말한다', tag: 'good', fx: { class: 15, voice: 10 }, res: '선생님이 회의 시간을 만들어 주셨어요.', why: '나와 관련된 일에 의견을 말하는 것은 참여할 권리예요.' },
          { t: '선생님께만 몰래 불평한다', tag: 'mid', fx: { voice: -5 }, res: '규칙은 회장 마음대로 정해졌어요.', why: '반 친구들 앞에서 의견을 내 보는 것도 중요해요.' },
          { t: '"그럼 나도 마음대로 할래" 하고 규칙을 무시한다', tag: 'bad', fx: { class: -15, me: -5 }, res: '반이 시끄러워졌어요.', why: '규칙을 무시하기보다 함께 고치자고 말해요.' },
        ] },
      n3: { who: '하준', c: '#22c55e', item: 'sad', next: 'n4', text: '하준이가 "피부색이 다르다고 모둠에 안 끼워 줘"라며 속상해해요.',
        choices: [
          { t: '우리 모둠에 함께하자고 하고, 모둠 짜는 방법을 바꾸자고 선생님께 말씀드린다', tag: 'good', fx: { class: 15, me: 10 }, res: '하준이가 웃으며 모둠에 들어왔어요.', why: '피부색이나 사는 곳으로 끼워 주지 않는 것은 차별이에요.' },
          { t: '"속상했겠다" 위로만 하고 넘어간다', tag: 'mid', fx: { class: -5 }, res: '하준이는 오늘도 혼자 앉았어요.', why: '위로에 더해 함께할 방법을 찾아봐요.' },
          { t: '"원래 그런 거야"라고 말한다', tag: 'bad', fx: { class: -15, voice: -5 }, res: '하준이가 고개를 숙였어요.', why: '차별은 원래 그런 것이 아니라 고쳐야 할 일이에요.' },
        ] },
      n4: { who: '반 친구들', c: '#f97316', next: 'n5', text: '체육 시간, 배가 아픈데 친구들이 "빠지면 반 점수 깎여. 참고 뛰어"라고 해요.',
        choices: [
          { t: '선생님께 아프다고 말하고 보건실에 다녀온다', tag: 'good', fx: { me: 15, voice: 10 }, res: '보건 선생님이 쉬게 해 주셨어요.', why: '아플 때 쉬는 것은 건강할 권리예요.' },
          { t: '꾹 참고 뛴다', tag: 'mid', fx: { me: -15 }, res: '끝나고 더 아파졌어요.', why: '점수보다 내 몸이 먼저예요.' },
          { t: '빠진 다른 친구를 "꾀병"이라고 놀린다', tag: 'bad', fx: { class: -15 }, res: '그 친구가 울음을 참았어요.', why: '다른 사람의 건강할 권리도 존중해요.' },
        ] },
      n5: { who: '선생님', c: '#8b5cf6', next: null, text: '학급 회의에서 휴대폰 규칙을 정해요. "수업 중엔 무조건 걷자"와 "아예 자유"로 나뉘었어요.',
        choices: [
          { t: '양쪽 까닭을 듣고, 수업 중엔 가방에 두고 급할 땐 선생님께 말하자고 제안한다', tag: 'good', fx: { class: 15, voice: 10, me: 5 }, res: '모두 손을 들어 찬성했어요.', why: '서로의 까닭을 듣고 모두 지킬 수 있는 규칙을 찾는 것이 민주적인 회의예요.' },
          { t: '말 없이 다수결로 빨리 끝내자고 한다', tag: 'mid', fx: { class: -5 }, res: '규칙은 정했지만 불만이 남았어요.', why: '다수결 전에 서로의 의견을 충분히 들어요.' },
          { t: '회의가 지루하다며 엎드린다', tag: 'bad', fx: { voice: -15 }, res: '내 의견은 하나도 안 들어갔어요.', why: '참여하지 않으면 내 목소리도 빠져요.' },
        ] },
    },
    endings: [
      { min: 75, grade: 'S', title: '모두의 권리 지킴이', text: '내 권리도, 친구의 권리도 함께 지켰어요.' },
      { min: 58, grade: 'A', title: '든든한 반 친구', text: '대부분의 순간에 권리를 지켰어요. 망설인 장면만 다시 떠올려 봐요.' },
      { min: 40, grade: 'B', title: '아직은 조용한 목소리', text: '마음은 있었지만 말이 한 박자 늦었어요.' },
      { min: 0, grade: 'C', title: '다시 쓰는 한 주', text: '다시 해서 다른 결말을 찾아보세요.' },
    ],
    points: [
      { i: '사생활', t: '내 일기와 사진은 내 것. 싫다고 말해도 돼요' },
      { i: '차별 없이', t: '피부색, 성별, 성적으로 끼워 주지 않는 것은 차별이에요' },
      { i: '참여', t: '함께 지킬 규칙은 의견을 들으며 함께 정해요' },
    ],
  },
  m: {
    bg: '#fef3c7', start: 'n1', steps: 5, timer: { m: 16, h: 13 },
    meters: [{ id: 'pay', label: '일터 권리', color: '#3d7bff' }, { id: 'trust', label: '서로의 믿음', color: '#f59e0b' }, { id: 'me', label: '내 용기', color: '#22c55e' }],
    nodes: {
      n1: { who: '사장님', c: '#f97316', item: 'apron', next: 'n2', text: '둘째 달 월급날, 사장님이 "장사가 안 돼서 이번 달 월급은 다음 달에 같이 줄게"라고 해요.',
        choices: [
          { t: '정해진 날에 받아야 하는 월급이라고 정중히 말하고, 줄 날짜를 적어 달라고 한다', tag: 'good', fx: { pay: 15, trust: 5, me: 10 }, res: '사장님이 사흘 안에 주겠다고 적어 주셨어요.', why: '임금은 정해진 날에 정해진 만큼 다 받아야 해요. 약속은 글로 남겨요.' },
          { t: '알겠다고 하고 기다린다', tag: 'mid', fx: { pay: -10 }, res: '다음 달에도 반만 들어왔어요.', why: '미루는 것이 되풀이될 수 있어요. 날짜를 분명히 해 두어요.' },
          { t: '화가 나서 말없이 그날로 그만둔다', tag: 'bad', fx: { pay: -5, trust: -15 }, res: '받을 돈을 따질 기록도 챙기지 못했어요.', why: '근로계약서와 근무 기록을 챙기고, 1350에 상담해요.' },
        ] },
      n2: { who: '손님', c: '#64748b', next: 'n3', text: '주문이 늦었다며 손님이 반말과 욕설을 해요.',
        choices: [
          { t: '사장님께 바로 알리고, 응대를 바꿔 달라고 한다', tag: 'good', fx: { me: 15, pay: 10 }, res: '사장님이 대신 응대하고 나를 쉬게 했어요.', why: '손님의 폭언에서도 일하는 사람을 보호해야 해요.' },
          { t: '참고 웃으며 넘긴다', tag: 'mid', fx: { me: -10 }, res: '하루 종일 마음이 무거웠어요.', why: '혼자 참지 말고 알려요.' },
          { t: '똑같이 욕으로 맞선다', tag: 'bad', fx: { trust: -15, me: -5 }, res: '싸움이 커졌어요.', why: '맞서기보다 사장님께 알려 보호를 받아요.' },
        ] },
      n3: { who: '동료 수빈', c: '#a855f7', item: 'sad', next: 'n4', text: '수빈이가 "나한테는 쉬는 시간을 한 번도 안 줘"라고 털어놔요.',
        choices: [
          { t: '근무 기록을 함께 정리하고, 같이 사장님께 말하거나 1350에 상담해 보자고 한다', tag: 'good', fx: { pay: 15, trust: 5, me: 5 }, res: '다음 주부터 수빈이도 쉬는 시간이 생겼어요.', why: '쉬는 시간은 법으로 정해진 권리예요. 기록이 힘이 돼요.' },
          { t: '"알바는 원래 그래"라고 한다', tag: 'mid', fx: { pay: -10 }, res: '수빈이는 계속 참았어요.', why: '원래 그런 일은 없어요. 권리는 모두에게 있어요.' },
          { t: '사장님께 수빈이가 불평한다고 이른다', tag: 'bad', fx: { trust: -15, pay: -5 }, res: '수빈이와 사이가 멀어졌어요.', why: '동료의 고민은 함께 풀어 가요.' },
        ] },
      n4: { who: '사장님', c: '#f97316', item: 'apron', next: 'n5', text: { m: '사장님이 "다음 달부터 밤 11시 마감까지 해 줘"라고 해요. 나는 16살이에요.', h: '사장님이 "다음 달부터 밤 11시 마감까지 해 줘"라고 해요. 나는 17살이에요.' },
        choices: [
          { t: '18세 미만은 밤 10시 넘는 일에 본인 동의와 고용노동부 인가가 필요하다고 말하고, 원하지 않으면 거절한다', tag: 'good', fx: { pay: 15, me: 10 }, res: '사장님이 마감조를 어른 직원으로 바꿨어요.', why: '청소년의 밤일은 법으로 제한돼요. 싫으면 거절해도 돼요.' },
          { t: '부모님께 말하지 않고 그냥 한다', tag: 'mid', fx: { pay: -10, me: -5 }, res: '밤늦게 혼자 집에 오는 길이 무서웠어요.', why: '밤일은 동의와 인가가 필요한 일이에요. 부모님과 꼭 상의해요.' },
          { t: '"시급 더 주면 할게요" 하고 몰래 한다', tag: 'bad', fx: { pay: -15, trust: -5 }, res: '잠이 모자라 학교에서 졸았어요.', why: '돈보다 내 건강과 안전이 먼저예요.' },
        ] },
      n5: { who: '부모님', c: '#14b8a6', next: null, text: '알바를 그만두는 날, 마지막 월급이 일한 시간보다 적게 들어왔어요.',
        choices: [
          { t: '근로계약서와 근무 기록을 챙겨 사장님께 묻고, 안 되면 1350에 상담한다', tag: 'good', fx: { pay: 15, me: 10, trust: 5 }, res: '빠진 금액을 모두 받았어요.', why: '기록은 내 권리를 지키는 증거예요. 1350은 임금과 근로계약 상담을 해요.' },
          { t: '친구에게 하소연만 한다', tag: 'mid', fx: { pay: -10 }, res: '받을 돈을 그냥 잃었어요.', why: '하소연에서 멈추지 말고 상담을 받아 봐요.' },
          { t: 'SNS에 가게 욕을 올린다', tag: 'bad', fx: { trust: -15, me: -5 }, res: '오히려 내가 곤란해졌어요.', why: '감정적인 글보다 증거를 챙겨 정식으로 따져요.' },
        ] },
    },
    endings: [
      { min: 75, grade: 'S', title: '당당한 일하는 청소년', text: '내 권리를 알고, 동료와 함께 지켰어요.' },
      { min: 58, grade: 'A', title: '권리를 아는 알바생', text: '대부분 잘 지켰어요. 망설였던 장면을 다시 떠올려 봐요.' },
      { min: 40, grade: 'B', title: '참는 게 익숙한 알바생', text: '참는 순간이 많았어요. 기록하고 상담하는 법을 기억해요.' },
      { min: 0, grade: 'C', title: '다시 쓰는 근무 일지', text: '다시 해서 다른 결말을 찾아보세요.' },
    ],
    points: [
      { i: '임금', t: '정해진 날에 정해진 만큼 다 받아요. 약속은 글로' },
      { i: '보호', t: '손님 폭언, 쉬는 시간 없음은 참지 말고 알려요' },
      { i: '상담', t: '근로계약서와 근무 기록을 챙기고, 1350에 물어요' },
    ],
  },
};

// ---- 월급날·학급 회의 뒤에 덧붙인 상황 카드 ----
// 근거: 근로기준법 제36조(퇴직 후 14일 안 지급), 제43조(임금 전액 지급), 제70조(18세 미만 야간 근로는 본인 동의와 고용노동부 인가),
// 최저임금법(나이와 상관없이 적용), 산업재해보상보험법(아르바이트도 적용), 산업안전보건법 제41조(고객 폭언에서 근로자 보호).
const RIGHTS_PAY_CASES = [
  { id: 'w1', tag: '첫 출근', who: '사장님', q: '"학생은 최저임금 안 줘도 되는 거 알지?"', opts: [
    { t: '"18세 미만도 최저임금은 똑같이 받아요"', ok: true, why: '최저임금은 나이와 상관없이 모든 근로자에게 적용돼요.' },
    { t: '"아, 그렇군요" 하고 넘어가요', why: '잘못된 말을 그대로 두면 일한 만큼 받지 못해요.' },
    { t: '말없이 그날 그만둬요', why: '먼저 내 권리를 말하고, 어려우면 보호자와 1350에 물어요.' },
  ] },
  { id: 'w2', tag: '토요일 점심', who: '손님', q: '주문이 늦었다며 손님이 나에게 반말로 욕을 해요.', opts: [
    { t: '사장님께 알리고 잠시 자리를 피해요', ok: true, why: '사업주는 손님의 폭언에서 일하는 사람을 보호해야 해요. 참지 말고 바로 알려요.' },
    { t: '나도 똑같이 욕으로 받아쳐요', why: '다툼이 커지면 내가 더 다칠 수 있어요. 어른에게 넘겨요.' },
    { t: '내 잘못이니 끝까지 참아요', why: '욕설은 참아야 하는 일이 아니에요.' },
  ] },
  { id: 'w3', tag: '마감 청소', q: '뜨거운 국통을 옮기다 손을 데었어요. 사장님은 "알바는 산재 안 돼"라고 해요.', opts: [
    { t: '치료를 받고, 알바도 산재보험이 된다는 걸 보호자와 확인해요', ok: true, why: '아르바이트도 산재보험이 적용돼요. 일하다 다치면 치료비와 쉬는 동안의 돈을 받을 수 있어요.' },
    { t: '병원비는 내가 다 내요', why: '일하다 다친 것은 산재보험으로 처리할 수 있어요.' },
    { t: '다친 걸 숨기고 계속 일해요', why: '먼저 치료해요. 숨기면 나중에 증명하기 어려워요.' },
  ] },
  { id: 'w4', tag: '그만두는 날', who: '사장님', q: '"갑자기 그만두면 이번 달 월급은 없어."', opts: [
    { t: '"일한 날만큼은 주셔야 해요"라고 말하고, 안 되면 1350에 물어요', ok: true, why: '그만둬도 일한 만큼의 임금은 받을 권리가 있어요. 그만둔 뒤 14일 안에 주는 것이 원칙이에요.' },
    { t: '포기해요', why: '일한 돈은 내 돈이에요. 포기하지 않아도 돼요.' },
    { t: '가게 물건을 대신 가져와요', why: '그건 내가 잘못하는 일이 돼요. 정해진 절차로 받아요.' },
  ] },
  { id: 'w5', tag: '밤 9시 50분', who: '사장님', q: '"오늘 바쁘니 밤 11시까지 남아서 마감해 줘."', opts: [
    { t: '"밤 10시 넘는 일은 제 동의와 노동부 인가가 있어야 해요"라고 말해요', ok: true, why: '18세 미만은 밤 10시부터 아침 6시까지 일하려면 본인 동의와 고용노동부 인가가 모두 필요해요. 거절할 수 있어요.' },
    { t: '시키는 대로 남아요', why: '나를 보호하는 규칙이 있어요. 거절해도 괜찮아요.' },
    { t: '말없이 가방 챙겨 나가요', why: '규칙을 분명히 말하고 정해진 시간에 퇴근해요.' },
  ] },
];
const RIGHTS_MEET_CASES = [
  { id: 'k1', tag: '월요일', q: '선생님이 "일기 잘 쓴 사람 것을 읽어 줄게"라며 내 일기를 펴요. 나는 비밀 이야기를 썼어요.', opts: [
    { t: '"이건 읽지 말아 주세요"라고 공손하게 말해요', ok: true, why: '일기는 나의 사생활이에요. 원하지 않으면 공개하지 말아 달라고 말할 수 있어요.' },
    { t: '창피해도 그냥 참아요', why: '내 사생활을 지켜 달라고 말해도 괜찮아요.' },
    { t: '일기장을 빼앗아 던져요', why: '내 뜻은 공손하게 말로 전해요.' },
  ] },
  { id: 'k2', tag: '화요일 체육', who: '반 친구', q: '"여자애들은 느리니까 피구에서 빠져."', opts: [
    { t: '"성별로 빼는 건 차별이야. 다 같이 하자"', ok: true, why: '성별로 기회를 빼앗으면 차별이에요. 모두 함께할 방법을 찾아요.' },
    { t: '"맞아, 그게 이기기 쉬워"', why: '이기려고 친구를 빼는 것은 공정하지 않아요.' },
    { t: '나도 기분 나빠서 집에 가요', why: '말로 알리고 선생님께 도움을 청해요.' },
  ] },
  { id: 'k3', tag: '수요일', q: '전학 온 친구가 우리말이 서툴다고 몇몇이 말투를 흉내 내요.', opts: [
    { t: '"흉내 내지 마"라고 말하고, 그 친구와 함께 놀아요', ok: true, why: '어디서 왔는지, 말이 서툰지로 놀리는 것은 차별이에요. 곁에 있어 주면 큰 힘이 돼요.' },
    { t: '같이 웃어요', why: '웃음도 놀림에 힘을 보태요.' },
    { t: '못 본 척 지나가요', why: '말하기 어려우면 선생님께라도 알려요.' },
  ] },
  { id: 'k4', tag: '목요일', q: '짝이 내 휴대폰을 허락 없이 열어 사진을 넘겨 봐요.', opts: [
    { t: '"허락 없이 보지 마. 내 사생활이야"라고 말해요', ok: true, why: '휴대폰 속 사진과 메시지는 사생활이에요. 친구 것도 마찬가지예요.' },
    { t: '나도 짝의 휴대폰을 몰래 봐요', why: '똑같이 하면 둘 다 사생활을 해쳐요.' },
    { t: '친한 사이니까 괜찮아요', why: '친해도 허락은 필요해요.' },
  ] },
  { id: 'k5', tag: '금요일 회의', q: '말이 느린 친구가 의견을 말하는데 다들 "빨리 해" 하며 끊어요.', opts: [
    { t: '"끝까지 들어 보자"라고 말해요', ok: true, why: '모두가 의견을 말할 수 있어야 공정한 회의예요.' },
    { t: '시간이 없으니 다음 사람으로 넘어가요', why: '한 사람의 말할 기회도 소중해요.' },
    { t: '대신 내가 짐작해서 말해 줘요', why: '친구의 생각은 친구가 말하도록 기다려요.' },
  ] },
];

// 불공정 격추: 떨어지는 규칙 후보(초)와 사장님 말·계약 조건(중·고) 가운데 권리를 해치는 것만 맞혀요. 사람, 가게, 학교는 모두 가상입니다.
// 최저임금은 해마다 바뀌어 금액과 연도는 적지 않아요.
// 근거: 근로기준법 제43조·제68조(임금은 본인에게 직접, 통화로 전액, 매월 1회 이상 정한 날), 제48조(임금명세서), 제54조(휴게시간 자유 이용), 제69조(18세 미만 1일 7시간, 합의 시 1시간 연장), 산업재해보상보험법(과실과 상관없이 적용).
function rightsShoot(el, done, ctx) {
  shooter(el, done, ctx, {
    cls: 'sh-rights', labs: ['격추한 불공정', '통과한 공정'], pop: '격추!', gun: '격추',
    deco: `<svg class="sh-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="rtsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e3a8a"/><stop offset="1" stop-color="#1d4ed8"/></linearGradient></defs><rect width="400" height="250" fill="url(#rtsg)"/><g fill="none" stroke="#bfdbfe" stroke-width="2" opacity=".25"><circle cx="200" cy="125" r="70"/><path d="M200 45v160M120 125h160"/><path d="M200 70l14 55-14 55-14-55z" fill="#bfdbfe"/></g></svg>`,
    items: [
      // 초등: 우리 반 규칙 후보
      { lv: 'e', who: '규칙 후보', t: '받아쓰기 틀린 개수 모두 앞에서 발표', hit: true, tag: 'priv', why: '점수는 나의 정보예요. 모두 앞에서 알리면 상처가 돼요' },
      { lv: 'e', who: '규칙 후보', t: '사물함은 회장이 마음대로 열어 봐요', hit: true, tag: 'priv', why: '내 사물함은 내 허락 없이 열면 안 돼요' },
      { lv: 'e', who: '규칙 후보', t: '과학 실험 조장은 남자만 해요', hit: true, tag: 'disc', why: '성별로 기회를 막으면 차별이에요' },
      { lv: 'e', who: '규칙 후보', t: '전학 온 친구는 회의 때 말하지 않기', hit: true, tag: 'disc', why: '누구나 의견을 말할 권리가 있어요' },
      { lv: 'e', who: '규칙 후보', t: '떠들면 쉬는 시간 내내 벽 보고 서기', hit: true, tag: 'rest', why: '벌로 쉬는 시간을 빼앗거나 창피를 주면 안 돼요' },
      { lv: 'e', who: '규칙 후보', t: '배가 아파도 체육은 끝까지 뛰기', hit: true, tag: 'rest', why: '아프면 선생님께 말하고 쉬어야 해요' },
      { lv: 'e', who: '규칙 후보', t: '반장이 친구 휴대폰 문자 검사하기', hit: true, tag: 'priv', why: '내 문자는 내 사생활이에요. 허락 없이 보면 안 돼요' },
      { lv: 'e', who: '규칙 후보', t: '규칙을 바꾸려면 회의 때 의견 내기', hit: false, why: '규칙을 함께 정하는 공정한 방법이에요' },
      { lv: 'e', who: '규칙 후보', t: '남의 일기장은 허락받고 봐요', hit: false, why: '친구의 사생활을 지키는 규칙이에요' },
      { lv: 'e', who: '규칙 후보', t: '모둠 친구는 제비뽑기로 정해요', hit: false, why: '모두에게 같은 기회를 주는 방법이에요' },
      { lv: 'e', who: '규칙 후보', t: '다른 생각도 끝까지 들어 줘요', hit: false, why: '서로의 의견을 존중하는 규칙이에요' },
      { lv: 'e', who: '규칙 후보', t: '쉬는 시간엔 하고 싶은 놀이 하기', hit: false, why: '쉬고 놀 권리를 지키는 규칙이에요' },
      { lv: 'e', who: '규칙 후보', t: '1인 1역할은 돌아가며 맡아요', hit: false, why: '모두가 같은 몫을 나누는 공정한 규칙이에요' },
      // 중·고: 달빛분식 사장님 말과 계약 조건
      { lv: 'mh', who: '사장님', t: '계약서는 다음 주에 쓰자. 오늘부터 일해', hit: true, tag: 'paper', why: '근로계약서는 일을 시작하기 전에 써서 한 부를 받아요' },
      { lv: 'mh', who: '사장님', t: '처음 2주는 일 배우는 기간이라 돈은 없어', hit: true, tag: 'wage', why: '일을 배우는 기간에도 일한 시간만큼 임금을 받아요' },
      { lv: 'mh', who: '사장님', t: '네 월급은 부모님 통장으로 넣을게', hit: true, tag: 'wage', why: '임금은 일한 나에게 직접 줘요. 부모님도 대신 받을 수 없어요' },
      { lv: 'mh', who: '사장님', t: '이번 달 월급은 가게 쿠폰으로 줄게', hit: true, tag: 'wage', why: '임금은 돈으로 줘야 해요. 쿠폰이나 물건으로 대신할 수 없어요' },
      { lv: 'mh', who: '사장님', t: '네가 미끄러진 거니 병원비는 네가 내', hit: true, tag: 'injury', why: '내 실수로 다쳐도 일하다 다쳤다면 아르바이트생도 산재보험으로 치료받아요' },
      { lv: 'm', who: '사장님', t: '손님한테 혼났으니 무릎 꿇고 빌어', hit: true, tag: 'respect', why: '일하는 사람도 존중받아야 해요. 모욕을 주는 요구는 믿을 어른과 상의해요' },
      { lv: 'mh', who: '사장님', t: '월급은 석 달 모아서 한 번에 줄게', hit: true, tag: 'wage', why: '임금은 매달 한 번 이상, 정한 날에 받아요' },
      { lv: 'mh', who: '사장님', t: '쉬는 시간에도 손님 오면 바로 나와', hit: true, tag: 'break', why: '쉬는 시간은 일에서 벗어나 내 마음대로 써요' },
      { lv: 'h', who: '사장님', t: '방학이니까 하루 9시간씩 나와 줘', hit: true, tag: 'hours', why: '18세 미만은 하루 7시간이 기본이에요. 서로 합의해도 1시간까지만 늘릴 수 있어요' },
      { lv: 'mh', who: '사장님', t: '월급날엔 일한 시간 적힌 명세서 줄게', hit: false, why: '임금명세서로 일한 시간과 받은 돈을 확인해요' },
      { lv: 'mh', who: '사장님', t: '쉬는 30분은 밖에 나가 쉬어도 돼', hit: false, why: '쉬는 시간은 내가 자유롭게 쓸 수 있어요' },
      { lv: 'mh', who: '사장님', t: '튀김기 쓰기 전에 안전 교육부터', hit: false, why: '안전 교육은 일하는 사람을 지켜요' },
      { lv: 'mh', who: '사장님', t: '출퇴근 시간은 기록표에 같이 적자', hit: false, why: '일한 시간 기록은 임금을 지키는 증거가 돼요' },
      { lv: 'mh', who: '사장님', t: '시험 기간엔 근무 줄여 줄게', hit: false, why: '학생의 사정을 배려하는 좋은 약속이에요' },
      { lv: 'mh', who: '사장님', t: '일 시작 전에 계약서 같이 읽고 쓰자', hit: false, why: '일하기 전에 계약서를 함께 읽고 써서 한 부를 받아요' },
      { lv: 'mh', who: '사장님', t: '밤 10시 전에는 꼭 퇴근시켜 줄게', hit: false, why: '18세 미만은 밤 10시~아침 6시 일에 본인 동의와 노동부 인가가 필요해요' },
      { lv: 'h', who: '사장님', t: '약속한 날 다 나와서 주휴수당 넣었어', hit: false, why: '주 15시간 이상 일하기로 하고 약속한 날을 다 나오면 주휴수당을 받을 수 있어요' },
    ],
    fall: { e: 8, m: 6.5, h: 5.5 }, gap: { e: 2.4, m: 2, h: 1.7 },
    title: { e: '불공정 규칙 격추', m: '불공정 조건 격추' },
    intro: { e: '우리 반 규칙 후보가 세 줄로 떨어져요. 아래 격추 단추를 누르면 그 줄 맨 아래 카드를 맞혀요. 권리를 해치는 규칙만 맞히고, 공정한 규칙은 그냥 내려보내요.', m: '사장님 말과 계약 조건이 세 줄로 떨어져요. 격추 단추(또는 숫자 1, 2, 3)를 누르면 그 줄 맨 아래 카드를 맞혀요. 법과 권리를 어기는 것만 맞히고 공정한 것은 내려보내요. 틀리면 하트가 줄어요.' },
    say: { e: '권리를 해치는 규칙만 맞혀요', m: '권리를 어기는 조건만 맞혀요' },
    key: {
      title: { e: '모두의 권리를 지키는 규칙 고르기', m: '일하기 전에 걸러 낼 조건' },
      points: [
        { i: '사생활', t: '점수, 사물함, 일기, 휴대폰은 허락 없이 보거나 알리지 않아요', miss: 'priv', lv: 'e' },
        { i: '차별 금지', t: '남자인지 여자인지, 전학 왔는지로 기회와 말할 차례를 막지 않아요', miss: 'disc', lv: 'e' },
        { i: '쉼과 건강', t: '벌로 쉬는 시간을 뺏지 않고, 아프면 쉬어요', miss: 'rest', lv: 'e' },
        { i: '함께 정하기', t: '규칙은 모두가 의견을 내서 정하고 바꿔요', lv: 'e' },
        { i: '계약서', t: '일을 시작하기 전에 쓰고 한 부를 받아요', miss: 'paper', lv: 'mh' },
        { i: '임금', t: '배우는 기간에도 일한 만큼, 돈으로, 나에게 직접, 매달 받아요', miss: 'wage', lv: 'mh' },
        { i: '다쳤을 때', t: '내 실수여도 일하다 다치면 산재보험으로 치료받아요', miss: 'injury', lv: 'mh' },
        { i: '쉬는 시간', t: '쉬는 시간은 일에서 벗어나 자유롭게 써요', miss: 'break', lv: 'mh' },
        { i: '존중', t: '일하는 사람에게 모욕을 주면 안 돼요', miss: 'respect', lv: 'm' },
        { i: '일하는 시간', t: '18세 미만은 하루 7시간 기본, 합의해도 1시간까지만 더', miss: 'hours', lv: 'h' },
        { i: '물어보기', t: '헷갈리면 1350(고용노동부)에 물어요', lv: 'mh' },
      ],
    },
    next: '결정의 순간으로',
  });
}
