// 심폐소생술·응급처치관: 4분의 기적. 심장이 멈추면 처음 4분이 골든타임이에요. 생명 시계가 0:00부터 흘러가는 동안
// 네 스테이지(알리기·누르기·충격기·응급처치)를 지나요. 넷을 다 통과해야 배지예요.
// 기준: 질병관리청·대한심폐소생협회 「2025년 한국 심폐소생술 가이드라인」 브리핑(정책브리핑 2026.1.29: 성인 약 5cm, 분당 100~120회,
// 기도 막힘은 1세 이상 등 두드리기 5회 뒤 복부 밀어내기 5회, 1세 미만은 등 5회와 가슴 밀어내기 5회, 패드는 브래지어를 풀지 않고 위치만 옮겨 붙이기),
// 질병관리청 「가슴 뛰게 하는 4분」 캠페인(골든타임 4분), 소방청 응급처치 카드뉴스(기도 막힘·코피·지혈 2022.4.8, 화상 2025.5.29).
// 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'cpr', title: '두 손 생명 리듬', topic: '심폐소생술·응급처치', color: '#dc2626', cs: '#991b1b', mark: '생',
  genre: '4분의 기적: 4스테이지 9라운드 (알리기, 누르기, 충격기, 응급처치)',
  summary: '생명 시계가 흐르는 4분 동안 첫 구조자가 되어요. 콕 집어 신고하고, 리듬과 깊이를 맞춰 누르고, 패드를 붙이고, 응급 천막에서 피·화상·뼈·목 막힘까지 돌봐요.',
  concept: { e: '오늘 나는 4분의 기적을 만드는 첫 구조자예요', m: '심장이 멈추면 처음 4분이 골든타임! 오늘 나는 그 4분을 지키는 첫 구조자예요', h: '심장이 멈추면 처음 4분이 골든타임! 오늘 나는 그 4분을 지키는 첫 구조자예요' },
  story: {
    e: '토요일 가상초등학교 체육관. 생명 시계가 0:00에서 4:00까지 흘러가요. 알리기, 누르기, 충격기, 응급처치 스테이지 네 개를 모두 통과하면 생명 시계에 하트 네 개가 켜지고 배지를 받아요.',
    m: '토요일 가상중학교 체육관 농구 대회. 어른이 쓰러진 순간부터 생명 시계가 흘러요. 4분 안에 알리고, 누르고, 충격기를 붙이고, 오후에는 응급 천막을 지켜요. 스테이지 네 개를 모두 통과하면 배지를 받아요.',
    h: '토요일 가상고등학교 체육관 농구 대회. 어른이 쓰러진 순간부터 생명 시계가 흘러요. 4분 안에 알리고, 누르고, 충격기를 붙이고, 오후에는 응급 천막을 지켜요. 스테이지 네 개를 모두 통과하면 배지를 받아요. 선의의 응급처치를 보호하는 법 이야기도 나와요.',
  },
  go: '스테이지 1 시작',
  questPass: 0.6,
  // 스테이지 장면 그림. 그림 파일을 쓰려면 quest 항목에 img: 'img/cpr/q1.jpg' 처럼 넣어요 (없으면 아래 SVG).
  questArt: id => cqQuestArt(id),
  questArtPro: id => cqQuestPro(id),
  questHero: el => cqHero(el),
  badgeArtPro: () => CPRO.icon('cpr', '#e36a5f'),
  quest: [
    { id: 'q1', tag: '알리기', day: '0:00', art: 'q1', title: '쓰러진 순간', what: '체육관을 살펴 두고, 쓰러진 분의 반응을 확인하고, 콕 집어 119와 자동심장충격기를 부탁해요',
      story: { e: '운동하기 전에 체육관을 둘러봐요. 그런데 배드민턴을 치던 어른이 갑자기 쓰러졌어요! 생명 시계가 0:00부터 흐르기 시작해요.', m: '경기 전에 체육관을 둘러봐요. 그런데 농구를 하던 어른이 갑자기 쓰러졌어요! 생명 시계가 0:00부터 흐르기 시작해요.' },
      clear: '첫 하트! 119와 자동심장충격기가 오고 있어요. 이제 두 손으로 누를 차례예요.',
      cards: [
        { t: '골든타임 4분', b: '심장이 멈추면 처음 4분이 아주 중요해요. 구급차가 오기 전에 곁에 있는 사람이 바로 시작해야 해요.' },
        { t: '확인하고 콕 집기', b: '어깨를 두드리며 "괜찮으세요?" 물어요. 반응이 없으면 "빨간 모자 쓰신 분, 119에 신고해 주세요!"처럼 한 사람씩 콕 집어 부탁해요.' },
      ], rounds: ['hunt', 'call'] },
    { id: 'q2', tag: '누르기', day: '0:40', art: 'q2', title: '두 손 생명 리듬', what: '가슴 정중앙에 두 손을 겹치고, 박자와 깊이를 맞춰 소리 내어 세며 눌러요',
      story: { e: '119 상담 요원이 "가슴 가운데를 세게, 빠르게 누르세요"라고 알려 줘요. 박자에 맞춰 하나, 둘, 셋 세며 눌러요.', m: '스피커 너머로 119 상담 요원이 안내해요. 숨을 제대로 쉬지 않으니 바로 가슴압박이에요. 박자와 깊이를 맞추며 소리 내어 세요.' },
      clear: '두 번째 하트! 끊김 없이 눌러 피를 돌게 했어요. 저기 자동심장충격기가 도착했어요!',
      cards: [
        { t: '세게, 빠르게', b: { e: '가슴 정중앙을 두 손으로 분당 100~120회 빠르기로 세게 눌러요. 누른 뒤에는 가슴이 다 올라오게 떼요.', m: '가슴 정중앙을 약 5cm 깊이로, 분당 100~120회 빠르기로 눌러요. 누른 뒤에는 가슴이 다 올라오게 힘을 빼요.' } },
        { t: { e: '소리 내어 세기', m: '소리 내어 세기', h: '가슴압박 소생술' }, b: { e: '"하나, 둘, 셋…" 소리 내어 세면 박자도 맞고 옆 사람과 교대하기도 쉬워요. 지치면 2분쯤마다 바꿔요.', m: '"하나, 둘, 셋…" 소리 내어 세면 박자가 흔들리지 않아요. 인공호흡을 배우지 않았다면 가슴압박만 끊김 없이 해도 돼요.', h: '인공호흡을 배우지 않았거나 꺼려지면 가슴압박만 끊김 없이 이어 가요. 어린이는 4~5cm쯤 눌러요. 2분쯤마다 교대해요.' } },
      ], rounds: ['press', 'beat'] },
    { id: 'q3', tag: '충격기', day: '2:30', art: 'q3', title: '자동심장충격기 도착', what: '패드를 그림대로 붙이고, 기계 목소리를 듣고 바로 행동하고, 구급대에 넘겨요',
      story: { e: '친구가 자동심장충격기를 들고 뛰어왔어요. 4:00가 되기 전에 패드를 붙이고 기계가 하라는 대로 해요.', m: '자동심장충격기가 도착했어요. 생명 시계는 2:30. 4분이 지나기 전에 패드를 붙이고, 기계 목소리에 맞춰 움직여요.' },
      clear: '세 번째 하트! 4분 안에 충격기를 쓰고 구급대에 넘겼어요. 4분의 기적이에요.',
      cards: [
        { t: '패드는 그림대로', b: '전원을 켜고, 맨가슴에 패드를 그림대로 붙여요. 하나는 오른쪽 빗장뼈 아래, 하나는 왼쪽 젖꼭지 아래 옆구리예요. 젖었으면 닦고 붙여요.' },
        { t: '떨어지기, 그리고 다시 압박', b: '"분석 중"과 "충격"일 때는 아무도 몸에 닿지 않아요. 충격 뒤에는 바로 가슴압박을 다시 해요. 기계는 2분쯤마다 다시 분석해요.' },
      ], rounds: ['pads', 'voice', 'decide'] },
    { id: 'q4', tag: '응급처치', day: '4:00 뒤', art: 'q4', title: '응급 천막 지킴이', what: '다친 사람을 보고 알맞은 응급처치를 고르고, 목이 막힌 사람을 등 5번·배 5번으로 구해요',
      story: { e: '구급대가 어른을 병원으로 모셔 갔어요. 오후에는 응급 천막을 도와요. 피, 화상, 뼈, 목 막힘도 처음 몇 분이 중요해요.', m: '구급대가 어른을 병원으로 모셔 갔어요. 오후에는 대회 응급 천막 자원봉사! 베이고, 데고, 삐고, 목이 막힌 사람도 처음 몇 분이 중요해요.' },
      clear: '네 번째 하트! 심장이 멈췄을 때도, 다쳤을 때도 첫 몇 분을 지켜 냈어요.',
      cards: [
        { t: '피, 화상, 뼈', b: '피가 나면 깨끗한 천을 대고 꾹 눌러요. 데면 흐르는 찬물에 충분히 식히고 물집은 터뜨리지 않아요. 뼈를 다치면 움직이지 않게 받치고 억지로 펴지 않아요.' },
        { t: '목이 막히면', b: '기침을 세게 하면 계속 기침하게 해요. 말도 기침도 못 하면 등 두드리기 5번, 배 밀어내기 5번을 번갈아 해요. 반응이 없어지면 119와 가슴압박이에요.' },
      ], rounds: ['triage', 'choke'] },
  ],
  badge: '생명 리듬 지킴이',
  help: ['119'],
  cards: [
    { t: '확인하고 콕 집기', b: '어깨를 두드리며 "괜찮으세요?" 물어요. 반응이 없으면 한 사람씩 콕 집어 119와 자동심장충격기를 부탁해요.' },
    { t: '헐떡임도 압박', b: '반응이 없고 숨을 안 쉬거나 헐떡이면 바로 가슴압박을 시작해요. 물은 절대 먹이지 않아요.' },
    { t: { e: '세게, 빠르게', m: '세게, 빠르게, 끊김 없이' }, b: { e: '가슴 정중앙을 두 손으로 분당 100~120회 빠르기로 세게 눌러요. 지치면 친구와 바꿔요.', m: '가슴 정중앙을 약 5cm 깊이로, 분당 100~120회 눌러요. 2분쯤마다 교대하고 압박이 끊기지 않게 해요.' } },
    { t: '자동심장충격기', b: '켜고, 그림대로 패드를 붙이고, 분석과 충격 때는 모두 물러나요. 충격 뒤에는 바로 다시 가슴압박이에요.' },
  ],
  stages: [
    { id: 'hunt', label: '체육관 돋보기', title: '체육관 돋보기', what: '운동 전에 체육관에서 응급 상황에 필요한 것을 시간 안에 찾아 눌러요. 엉뚱한 곳은 기회가 줄어요.',
      run(el, done, ctx) { cprHunt(el, done, ctx); } },
    { id: 'call', label: '도움 요청', title: '사람이 쓰러졌어요', what: '쓰러진 분의 반응을 확인하고, 주변 사람을 콕 집어 119와 자동심장충격기를 부탁해요.',
      run(el, done, ctx) { cprCall(el, done, ctx); } },
    { id: 'press', label: '가슴압박', title: '두 손으로 리듬 맞추기', what: '누를 곳과 손 모양을 고르고, 박자에 맞춰 가슴을 눌러요.',
      run(el, done, ctx) { cprPress(el, done, ctx); } },
    { id: 'beat', label: '리듬 챌린지', title: '두 손 리듬 챌린지', what: '고리가 손에 닿는 순간 꾹 눌렀다 떼요. 박자(분당 100~120회)와 깊이(약 5cm)를 맞추고, 팔이 떨리면 친구와 재빨리 교대해요.',
      run(el, done, ctx) { cqBeat(el, done, ctx); } },
    { id: 'pads', label: '패드 붙이기', title: '패드 붙이기 작전', what: '누운 방향과 옷차림이 다른 사람들에게 패드 두 장을 그림대로 붙여요. 젖었으면 먼저 닦아요.',
      run(el, done, ctx) { cqPads(el, done, ctx); } },
    { id: 'voice', label: '기계 목소리', title: '기계 목소리 따라 하기', what: '자동심장충격기 안내 순서를 맞추고, 기계가 말하는 순간 알맞은 행동 단추를 바로 눌러요.',
      run(el, done, ctx) { cqVoice(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 공원에서 생긴 일', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, CPR_DC); } },
    { id: 'triage', label: '응급 천막', title: '응급 천막 분류 작전', what: '천막에 찾아온 사람을 보고, 시간 안에 알맞은 응급처치 단추를 눌러요. 틀리면 기회가 줄어요.',
      run(el, done, ctx) { cqTriage(el, done, ctx); } },
    { id: 'choke', label: '목 막힘 구조', title: '목에 걸렸어요!', what: '기침할 수 있는지 보고, 등 두드리기 5번과 배 밀어내기 5번을 정확히 세며 번갈아 해요.',
      run(el, done, ctx) { cqChoke(el, done, ctx); } },
  ],
  reflect: {
    e: '네 스테이지(알리기, 누르기, 충격기, 응급처치) 가운데 하나를 골라요. 그런 일이 생기면 내가 할 일을 순서대로 쓰고 그 까닭도 써 보세요.',
    m: '"4분의 기적" 가운데 가장 헷갈렸던 순간 하나를 골라, 실제로 우리 학교에서 그런 일이 생기면 내가 할 행동과 그 까닭을 써 보세요.',
    h: '응급 상황에서 사람들이 망설이는 까닭을 오늘 체험한 장면 하나와 함께 쓰고, 그 4분을 지키려면 나와 우리 학교에 무엇이 필요한지 써 보세요.',
  },
});

const cprBody = (extra = '', o = {}) => CPRO.on() ? `<svg class="cp-body cpro-body" viewBox="${CPRO.H_VB.join(' ')}" aria-hidden="true">${CPRO.torsoSide(o)}${extra}</svg>` : `<svg class="cp-body" viewBox="0 0 200 120" aria-hidden="true">
  <rect x="2" y="82" width="196" height="36" rx="6" fill="#c08a4d" opacity=".35"/>
  <path d="M40 60q0-26 30-26h70q30 0 30 26t-30 26H70q-30 0-30-26z" fill="#93c5fd" stroke="#1f1b4d" stroke-width="3"/>
  <circle cx="22" cy="60" r="16" fill="#ffe0c2" stroke="#1f1b4d" stroke-width="3"/><path d="M16 56h4M16 64h4" stroke="#1f1b4d" stroke-width="2.5" stroke-linecap="round"/>
  <path d="M70 36l-10-14M70 84l-10 14M150 36l14-10M150 84l14 10" stroke="#1f1b4d" stroke-width="7" stroke-linecap="round"/>${extra}</svg>`;

function cprCall(el, done, ctx) {
  const by = [{ id: 'red', n: '빨간 모자 학생', c: '#ef4444', pc: '#3d4656', po: { cap: '#b23a33' } }, { id: 'blue', n: '파란 티 어른', c: '#3b82f6', pc: '#4b6a93', po: {} }, { id: 'green', n: '초록 가방 학생', c: '#22c55e', pc: '#6b6f78', po: { bag: '#2f7d57' } }];
  const roles = { r119: '119에 신고해 주세요', raed: '자동심장충격기를 가져다주세요' };
  let checked = false, score = 0, shout = false; const given = {}, wrong = [];
  const F = elFrame(el, `<div class="el-fit cp-gym">
      <div class="cp-court" aria-hidden="true"></div>
      <div class="cp-aedbox" aria-hidden="true"><b>AED</b><small>자동심장충격기</small></div>
      <button class="cp-down" id="dn" aria-label="쓰러진 어른">${cprBody('', { cloth: 'shirt', tone: 1 })}<span class="cp-say" id="ds" hidden></span></button>
      ${by.map((b, k) => `<button class="cp-by" data-b="${b.id}" style="left:${12 + k * 30}%"><span>${CPRO.on() ? CPRO.bust(b.pc, b.po) : person(b.c)}</span><b>${esc(b.n)}</b><em hidden></em></button>`).join('')}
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
      note: `점수 ${sc} / ${mx}`, next: '다음으로',
    }, () => done({ score: sc, max: mx, wrong, skipEnd: true }));
  });
}

function cprPress(el, done, ctx) {
  const N = lv() === 'e' ? 20 : 30;
  const spots = [
    { id: 'mid', x: 45, y: 50, fx: 50, fy: 48, ok: true, why: '가슴 정중앙이에요' },
    { id: 'left', x: 45, y: 30, fx: 61, fy: 40, ok: false, why: '심장이 왼쪽이어도 누르는 곳은 가슴 정중앙이에요' },
    { id: 'belly', x: 70, y: 50, fx: 50, fy: 73, ok: false, why: '배를 누르면 심장을 짜 줄 수 없어요. 가슴 정중앙이에요' },
    { id: 'neck', x: 20, y: 50, fx: 50, fy: 21, ok: false, why: '목은 누르지 않아요. 가슴 정중앙이에요' },
  ];
  if (CPRO.on()) spots.forEach(p => { [p.x, p.y] = CPRO.hPct(p.fx, p.fy); });
  const hands = shuffle([
    { id: 'lock', t: '두 손을 겹쳐 깍지 끼기', ok: true },
    { id: 'finger', t: '손가락 두 개로 콕콕', ok: false },
    { id: 'fist', t: '주먹으로 두드리기', ok: false },
  ]);
  let score = 0, phase = 1, n = 0, times = [], spotMiss = false, anat = null; const wrong = [];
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
      if (CPRO.on() && typeof ANAT === 'object') {
        const top = el.querySelector('.cp-top');
        anat = ANAT.make(top);
        if (anat) top.classList.add('cp-anat');
      }
      F.say(`깍지 낀 손으로 박자에 맞춰 ${N}번 눌러요 (스페이스 키도 돼요)`, true);
      el.querySelector('#pu').focus({ preventScroll: true });
    });
  });
  const push = () => {
    if (phase !== 3) return;
    const t = performance.now(); times.push(t); n++;
    el.querySelector('#ct').textContent = n;
    const pu = el.querySelector('#pu'); pu.classList.remove('down'); void pu.offsetWidth; pu.classList.add('down');
    if (anat) { anat.depth(5.2); later(el, 170, () => anat && anat.depth(0)); }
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
        note: `점수 ${score} / ${max} · 내 평균 분당 ${avg}회`, next: '리듬 챌린지로',
      }, () => done({ score, max, wrong, skipEnd: true }));
    }));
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
  if (CPRO.on()) O.forEach(o => { o.art = `<g filter="url(#cpro-sh)">${CPRO.calm(o.art)}</g>`; });
  const A = huArt('체육관 그림', CPRO.on() ? CPRO.gym() : bg, O);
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
    intro: '운동 전에 체육관을 둘러봐요. 사람이 쓰러지면 꼭 필요한 것 5가지를 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.',
    say: '응급 상황에 필요한 것을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '경기 시작',
  });
}

const CPR_DC = {
  fig: n => CPRO.on() ? CPRO.bust(CPRO.mute(n.c || '#64748b'), { sad: /쓰러진/.test(n.who) }) : person(n.c || '#64748b', n.item || ''),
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
  { id: 'a4', tag: '패드 붙이기 전', lv: 'mh', q: '쓰러진 분이 여성이에요. 패드를 붙여야 해요.', opts: [
    { t: '브래지어를 풀거나 벗기지 않고, 위치만 옮긴 뒤 패드를 맨살에 그림대로 붙여요', ok: true, why: '2025년 한국 심폐소생술 가이드라인은 브래지어를 풀거나 벗기지 않고 위치만 옮겨, 가슴 조직을 피해 맨가슴에 패드를 붙이도록 안내해요. 망설이지 말고 바로 붙여요.' },
    { t: '여성이니 패드는 붙이지 않고 기다려요', why: '자동심장충격기는 누구에게나 필요해요. 망설이는 사이 시간이 흘러요.' },
    { t: '옷 위에 패드를 붙여요', why: '패드는 맨살에 붙여야 전기가 제대로 전달돼요.' },
  ] },
  { id: 'a3', tag: '구급대 도착', q: '구급대원이 도착했어요.', opts: [
    { t: '쓰러진 때와 지금까지 한 일을 알리고 구급대원에게 넘겨요', ok: true, why: '언제 쓰러졌는지, 압박과 충격을 몇 번 했는지 알리면 다음 치료에 도움이 돼요.' },
    { t: '아무 말 없이 자리를 떠요', why: '알고 있는 정보가 치료에 중요해요.' },
    { t: '구급대원이 와도 비켜 주지 않고 계속 눌러요', why: '구급대원이 오면 안내에 따라 넘겨줘요.' },
  ] },
];


// ===================== 4분의 기적: 새 라운드 (접두사 cpq-) =====================
// 생명 시계 칩. a초에서 b초까지 p(0~1)에 맞춰 흘러요. 4:00(240초)을 넘으면 색이 바뀌어요. F.left 끝에 붙어요.
function cqClock(F, a, b) {
  const s = document.createElement('span'); s.className = 'cpq-clock'; s.setAttribute('role', 'img');
  F.left.appendChild(s);
  const set = p => {
    const t = Math.round(a + (b - a) * Math.max(0, Math.min(1, p))), mm = Math.floor(t / 60), ss = String(t % 60).padStart(2, '0');
    s.innerHTML = `<i style="--p:${Math.min(1, t / 240).toFixed(3)}" aria-hidden="true"></i><b>${mm}:${ss}</b>`;
    s.classList.toggle('over', t >= 240);
    s.setAttribute('aria-label', `생명 시계 ${mm}분 ${Number(ss)}초`);
  };
  set(0);
  return { set, el: s };
}
// 우리말 수 세기: 1 하나, 10 열, 21 스물하나
const cqNum = n => ['', '열', '스물', '서른', '마흔'][Math.floor(n / 10) % 5] + ['', '하나', '둘', '셋', '넷', '다섯', '여섯', '일곱', '여덟', '아홉'][n % 10];
// 끌어다 놓기. 놓은 자리에 sel 대상이 있으면 onDrop(대상). 대상을 눌러도 같은 일이 되게 따로 연결해요.
function cqDrag(tok, sel, onDrop) {
  let sx = 0, sy = 0, on = false;
  tok.style.touchAction = 'none';
  // 끌어 놓은 뒤 따라오는 click 은 누르기로 치지 않아요
  tok.addEventListener('click', e => { if (tok._noClick) { tok._noClick = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  const reset = () => { on = false; tok.classList.remove('cpq-dragging'); tok.style.transform = ''; };
  tok.addEventListener('pointerdown', e => { if (tok.disabled) return; on = true; sx = e.clientX; sy = e.clientY; tok.classList.add('cpq-dragging'); try { tok.setPointerCapture(e.pointerId); } catch (x) {} });
  tok.addEventListener('pointermove', e => { if (on) tok.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px)`; });
  tok.addEventListener('pointerup', e => {
    if (!on) return;
    // 끌고 있는 조각이 손가락 바로 밑에 있으니, 끌었을 때는 잠깐 숨기고 그 아래를 봐요 (누르기는 예전 그대로)
    const moved = Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 8;
    if (moved) tok.style.visibility = 'hidden';
    const hit = document.elementFromPoint && document.elementFromPoint(e.clientX, e.clientY);
    if (moved) { tok.style.visibility = ''; tok._noClick = true; later(tok, 0, () => { tok._noClick = false; }); }
    reset();
    const t = hit && hit.closest && hit.closest(sel); if (t) onDrop(t);
  });
  tok.addEventListener('pointercancel', reset);
}

// ---- 스테이지 2. 두 손 리듬 챌린지 ----
// 고리가 손 모양 단추로 줄어들어 닿는 순간 꾹 눌렀다 떼요(분당 110 박자). 누르는 순간으로 박자를, 누르고 있던 시간으로 깊이를 봐요.
// 톡 치면 얕고(5cm보다 덜), 너무 오래 누르면 가슴이 다 올라오지 못해요. 절반쯤 지나면 "2분" 교대가 와요. 스페이스 키를 눌렀다 떼도 돼요.
// 실제 깊이는 마네킹 실습으로 익혀요. 여기서는 "꾹 눌렀다 끝까지 떼는" 리듬을 연습해요.
function cqBeat(el, done, ctx) {
  const SPD = FAST ? 0.02 : 1, B = 60000 / 110 * SPD;
  const N = lv() === 'e' ? 24 : 30, SW = N / 2;
  // 깊이 판정: 누르고 있던 시간이 약 65ms(박자의 12%)보다 짧으면 얕음, 약 330ms(60%)보다 길면 너무 길게. 휴대폰에서 일부러 꾹 누르면 보통 넘는 값이에요.
  const okW = 0.36 * B, perfW = 0.2 * B, dLo = 0.12 * B, dHi = 0.6 * B;
  const T = new Array(N).fill(0), J = new Array(N).fill(null), downs = [], wrong = [];
  let seg = null, running = false, ended = false, downAt = null, downBeat = -1, lastPtr = -1e9, cnt = 0, swapOk = false, nextRing = 0;
  const now = () => performance.now();
  const F = elFrame(el, `<div class="el-fit cpq-beat cpq-anat">
      <div class="cpq-vis" id="av"><p class="cpq-call" id="cl" aria-live="polite">준비</p><button type="button" class="cpq-pause" id="ap" aria-pressed="false">그림 멈춤</button></div>
      <div class="cpq-side">
        <div class="cpq-padwrap"><button class="cpq-pad" id="pd" aria-label="가슴 누르기. 고리가 닿을 때 꾹 눌렀다 떼요"><span class="cpq-ring" id="rg" aria-hidden="true"></span><span class="cpq-light" id="lt" aria-hidden="true"></span><b id="ct">0</b><small>꾹 눌렀다 떼기</small></button>
          <p class="cpq-judge" id="jd" aria-live="polite"></p></div>
        <div class="cpq-stats">
          <div class="cpq-stat"><span>빠르기</span><b id="bp">-</b><small>분당 (100~120)</small></div>
          <div class="cpq-stat cpq-gauge"><span class="cpq-gt">깊이</span><div class="cpq-tube" aria-hidden="true"><i class="cpq-band"><em>5cm</em></i><b id="gv"></b></div><b class="cpq-gcm" id="gc">-</b></div>
        </div>
      </div>
    </div>`, '');
  const anat = typeof ANAT === 'object' ? ANAT.make(el.querySelector('#av')) : null;
  const apb = el.querySelector('#ap');
  if (apb) { if (!anat) apb.remove(); else apb.onclick = () => { const on = anat.pause(); apb.setAttribute('aria-pressed', on); apb.textContent = on ? '그림 다시 움직이기' : '그림 멈춤'; }; }
  const clock = cqClock(F, 40, 150);
  const $ = s => el.querySelector(s);
  const pd = $('#pd'), rg = $('#rg'), lt = $('#lt'), ct = $('#ct'), jd = $('#jd'), gv = $('#gv'), gc = $('#gc'), bp = $('#bp'), cl = $('#cl');
  const judge = (t, ok) => { jd.textContent = t; jd.className = 'cpq-judge' + (ok === true ? ' good' : ok === false ? ' bad' : ''); };
  const depthOf = h => (h < dLo ? 'shallow' : h > dHi ? 'long' : 'ok');
  const showDepth = (h, live) => {
    const cm = h < dLo ? 2 + 3 * h / dLo : h <= dHi ? 5 + (h - dLo) / (dHi - dLo) : 6.5;
    gv.style.transform = `scaleY(${Math.min(1, cm / 7).toFixed(3)})`;
    if (anat) anat.depth(live ? cm : 0);
    gv.className = live ? '' : depthOf(h);
    if (!live) gc.textContent = { shallow: '얕아요', ok: '약 5cm', long: '너무 길게' }[depthOf(h)];
  };
  const press = t => {
    downs.push(t);
    const k = Math.round((t - T[seg.from]) / B) + seg.from;
    if (k < seg.from) { judge('아직이에요. 고리가 닿을 때 눌러요', false); return -1; }
    if (k >= seg.to) { judge('한 박자에 한 번씩 눌러요', false); return -1; }
    if (J[k]) { judge(J[k].why === 'miss' ? '늦었어요. 다음 고리에 맞춰요' : '한 박자에 한 번씩 눌러요', false); return -1; }
    const d = t - T[k];
    if (Math.abs(d) > okW) { J[k] = { hit: false, why: d < 0 ? 'early' : 'late' }; judge(d < 0 ? '조금 빨라요' : '조금 느려요', false); return k; }
    const perfect = Math.abs(d) <= perfW;
    J[k] = { hit: true, perfect };
    cnt++; ct.textContent = cnt; cl.textContent = `"${cqNum(cnt)}!"`;
    judge(perfect ? '딱 맞아요!' : '좋아요', true);
    const g = downs.slice(-6), gaps = g.slice(1).map((v, i) => v - g[i]).filter(x => x < 1.6 * B);
    if (gaps.length >= 2) bp.textContent = Math.round(60000 * SPD / (gaps.reduce((a, b) => a + b, 0) / gaps.length));
    return k;
  };
  const release = (h, k) => {
    showDepth(h, false);
    if (k < 0 || !J[k]) return;
    J[k].depth = depthOf(h);
    if (J[k].depth === 'shallow') judge('더 깊게! 톡 말고 꾹 눌러요', false);
    else if (J[k].depth === 'long') judge('끝까지 떼요. 가슴이 다 올라오게', false);
  };
  const tick = () => {
    if (!running || ended) return;
    const t = now();
    let ring = false;
    while (nextRing < seg.to && t >= T[nextRing] - B) { nextRing++; ring = true; }
    if (ring) { rg.style.animationDuration = Math.max(1, Math.round(B)) + 'ms'; rg.classList.remove('go'); void rg.offsetWidth; rg.classList.add('go'); }
    const kk = Math.max(seg.from, Math.min(seg.to - 1, Math.round((t - T[seg.from]) / B) + seg.from));
    lt.classList.toggle('on', Math.abs(t - T[kk]) < 0.12 * B);
    if (downAt != null) showDepth(t - downAt, true);
    for (let i = seg.from; i < seg.to; i++) if (!J[i] && t > T[i] + okW) { J[i] = { hit: false, why: 'miss' }; judge('놓쳤어요! 고리를 따라와요', false); }
    clock.set((seg.from + Math.max(0, (t - T[seg.from]) / B)) / N);
    let all = true; for (let i = seg.from; i < seg.to; i++) if (!J[i]) { all = false; break; }
    if (all && downAt == null) { running = false; lt.classList.remove('on'); later(el, 350, () => (seg.to < N ? swap() : finish())); return; }
    later(el, 25, tick);
  };
  const startSeg = (from, to) => {
    seg = { from, to }; nextRing = from;
    const t0 = now() + B * 1.2;
    for (let i = from; i < to; i++) T[i] = t0 + (i - from) * B;
    running = true; judge('고리가 닿을 때 꾹!'); F.say(from ? '친구 손으로 이어서! 다시 "하나"부터 소리 내어 세요' : '고리가 손에 닿는 순간 꾹 눌렀다 떼요. 소리 내어 세요');
    pd.focus({ preventScroll: true });
    tick();
  };
  const up = () => { if (downAt == null) return; const h = now() - downAt; downAt = null; pd.classList.remove('down'); release(h, downBeat); downBeat = -1; };
  pd.addEventListener('pointerdown', e => {
    if (!running || downAt != null) return;
    const t = now(); lastPtr = t; downAt = t; downBeat = press(t); pd.classList.add('down');
    try { pd.setPointerCapture(e.pointerId); } catch (x) {}
  });
  pd.addEventListener('pointerup', up); pd.addEventListener('pointercancel', up);
  // 포인터 없이 눌린 경우(Enter 키 등)는 알맞은 깊이로 한 번 눌렀다고 봐요.
  pd.onclick = () => { if (!running || now() - lastPtr < 800) return; const k = press(now()); if (anat) { anat.depth(5.2); later(el, 160, () => release(0.35 * B, k)); } else release(0.35 * B, k); };
  const isSp = e => e.code === 'Space' || e.key === ' ' || e.key === 'Spacebar';
  const kd = e => {
    if (!el.isConnected) return off();
    if (!running || !isSp(e)) return;
    const t0 = e.target; if (t0 && t0.closest && t0.closest('input, textarea, select')) return;
    e.preventDefault();
    if (e.repeat || downAt != null) return;
    const t = now(); lastPtr = t; downAt = t; downBeat = press(t); pd.classList.add('down');
  };
  const ku = e => { if (!el.isConnected) return off(); if (!isSp(e) || downAt == null) return; e.preventDefault(); up(); };
  const off = () => { document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); };
  document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);

  const swap = () => {
    const fit = el.querySelector('.cpq-beat');
    const opts = shuffle([
      { id: 'go', t: '"하나, 둘, 셋 하면 바꾸자!" 친구와 재빨리 교대', ok: true, why: '친구가 바로 이어서 눌러요. 압박이 거의 끊기지 않았어요' },
      { id: 'alone', t: '힘들어도 혼자 계속 누르기', why: '지치면 깊이와 빠르기가 떨어져요. 2분쯤마다 교대해요' },
      { id: 'rest', t: '잠깐 쉬었다가 다시 누르기', why: '압박이 멈추면 뇌와 심장으로 가는 피도 멈춰요' },
    ]);
    const box = document.createElement('div'); box.className = 'cpq-swap'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '교대할 때');
    box.innerHTML = `<b>팔이 떨려요!</b><p>누르는 깊이가 얕아져요. 옆에 친구가 있어요.</p><div class="cpq-swt" aria-hidden="true"><i></i></div>${opts.map((o, i) => `<button class="cp-role" data-i="${i}">${esc(o.t)}</button>`).join('')}`;
    fit.appendChild(box);
    F.say('빨리 정해요! 압박이 끊기는 시간을 줄여요');
    const sec = { e: 8, m: 6, h: 5 }[lv()] || 6, NN = sec * 10, bar = box.querySelector('.cpq-swt i');
    let k = 0, over = false;
    const tk = () => { if (over) return; k++; bar.style.transform = `scaleX(${Math.max(0, 1 - k / NN)})`; if (k >= NN) pick(null); else later(box, 100, tk); };
    later(box, 100, tk);
    const pick = o => {
      if (over) return; over = true;
      swapOk = !!(o && o.ok); if (!swapOk) wrong.push('swap');
      buzz(swapOk);
      box.querySelectorAll('button').forEach(b => { b.disabled = true; if (opts[+b.dataset.i].ok) b.classList.add('right'); });
      const msg = o ? o.why : '망설이는 사이 압박이 끊겼어요. 2분쯤마다 "하나, 둘, 셋" 하고 바로 바꿔요';
      box.insertAdjacentHTML('beforeend', `<p class="cpq-swhy ${swapOk ? 'good' : 'bad'}">${esc(msg)}</p>`);
      F.say(msg, swapOk);
      later(el, swapOk ? 1400 : 2400, () => { box.remove(); cnt = 0; ct.textContent = '0'; cl.textContent = '친구 차례'; startSeg(SW, N); });
    };
    box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => pick(opts[+b.dataset.i]));
    box.querySelector('[data-i]').focus({ preventScroll: true });
  };

  const finish = () => {
    if (ended) return; ended = true; off(); clock.set(1);
    const hits = J.filter(x => x && x.hit).length, deep = J.filter(x => x && x.depth === 'ok').length;
    const lvl = r => (r >= 0.85 ? 3 : r >= 0.7 ? 2 : r >= 0.5 ? 1 : 0);
    const rs = lvl(hits / N), ds = lvl(deep / N);
    if (rs < 3) wrong.push('rate'); if (ds < 3) wrong.push('depth');
    const gaps = downs.slice(1).map((v, i) => v - downs[i]).filter(x => x < 1.6 * B);
    const bpm = gaps.length ? Math.round(60000 * SPD / (gaps.reduce((a, b) => a + b, 0) / gaps.length)) : 0;
    ctx.state.beatBpm = bpm;
    const score = rs + ds + (swapOk ? 1 : 0), max = 7;
    F.say('');
    keyCard(F, {
      title: '두 손 생명 리듬',
      points: [
        { i: '박자', t: `분당 100~120회, 고리에 맞춘 박자 ${hits} / ${N}`, miss: rs < 3 },
        { i: '깊이', t: byLv({ e: `꾹 눌렀다 끝까지 떼요. 깊이 맞춘 횟수 ${deep} / ${N}`, m: `약 5cm로 꾹, 누른 뒤에는 가슴이 다 올라오게. 깊이 맞춘 횟수 ${deep} / ${N}` }), miss: ds < 3 },
        { i: '세기', t: '"하나, 둘, 셋…" 소리 내어 세면 박자가 흔들리지 않아요' },
        { i: '교대', t: '2분쯤마다 "하나, 둘, 셋" 하고 재빨리 바꿔요', miss: !swapOk },
      ],
      note: `점수 ${score} / ${max} · 평균 분당 ${bpm || '-'}회 · 진짜 깊이는 실습 마네킹으로 익혀요`, next: '다음으로',
    }, () => done({ score, max, wrong, skipEnd: true, summary: `박자 ${hits} / ${N}, 깊이 ${deep} / ${N}` }));
  };

  F.say('고리가 손에 닿는 순간 꾹 눌렀다 떼요');
  startPad(F, '두 손 리듬 챌린지', byLv({
    e: `고리가 손 모양 단추에 닿을 때 꾹 눌렀다 떼요. "하나, 둘, 셋" 소리 내어 세요. ${N}번 누르는 중간에 교대가 와요.`,
    m: `고리가 닿는 순간 꾹 눌렀다 떼요. 톡 치면 얕고, 너무 오래 누르면 가슴이 올라오지 못해요. 소리 내어 세요. ${N}번 중간에 교대가 와요.`,
  }) + (kbFine() ? ' 스페이스 키를 눌렀다 떼도 돼요.' : ''), () => startSeg(0, SW));
}

// ---- 스테이지 3. 패드 붙이기 작전 ----
// 위에서 내려다본 몸 그림. 사람마다 누운 방향과 옷차림이 달라요. 맨가슴을 만들고(젖었으면 닦고, 옷이면 젖히고), 1번·2번 패드를 그림대로 붙여요.
// 1번은 환자의 오른쪽 빗장뼈 아래, 2번은 환자의 왼쪽 젖꼭지 아래 옆구리. 마주 보면 환자의 오른쪽은 내 왼쪽이에요.
// 패드를 끌어다 놓거나, 몸에서 붙일 곳을 눌러요.
const CQ_SPOTS = [
  { id: 'rcol', x: 36, y: 33, n: '환자의 오른쪽 빗장뼈 아래' }, { id: 'lcol', x: 64, y: 33, n: '환자의 왼쪽 빗장뼈 아래' }, { id: 'mid', x: 50, y: 47, n: '가슴 한가운데' },
  { id: 'rside', x: 28, y: 60, n: '환자의 오른쪽 옆구리' }, { id: 'lside', x: 72, y: 60, n: '환자의 왼쪽 젖꼭지 아래 옆구리' }, { id: 'belly', x: 50, y: 76, n: '배' },
];
function cqPadArt(c, st) {
  if (CPRO.on()) {
    const cloth = c.prep === 'open' ? (st.prep ? 'open' : 'shirt') : '';
    return `<svg viewBox="0 0 100 100" class="cpq-pb cpro-pb" aria-hidden="true"><rect x="0" y="0" width="100" height="100" rx="8" fill="${c.floor ? '#1d2630' : '#1b1f26'}"/>${CPRO.torsoTop({ cloth, wet: c.prep === 'towel' && !st.prep, tone: c.id === 'side' ? 1 : c.id === 'pool' ? 2 : 0 })}</svg>`;
  }
  const K = '#1f1b4d', skin = '#ffe0c2';
  const drops = c.prep === 'towel' && !st.prep ? [[40, 40], [58, 52], [46, 62], [64, 38], [36, 56], [54, 70]].map(([x, y]) => `<path class="cpq-drop" d="M${x} ${y - 4} q3 4 0 6 q-3 -2 0 -6z" fill="#38bdf8" stroke="${K}" stroke-width=".8"/>`).join('') : '';
  const shirt = c.prep === 'open' && !st.prep ? `<path d="M23 26 q27 -9 54 0 l5 62 q-32 7 -64 0z" fill="#60a5fa" stroke="${K}" stroke-width="2.5"/><path d="M42 24 q8 8 16 0" fill="none" stroke="${K}" stroke-width="2"/><path d="M50 32 v50" stroke="#3b82f6" stroke-width="2" stroke-dasharray="3 3"/>` : '';
  const open = c.prep === 'open' && st.prep ? `<path d="M23 26 l6 2 l-2 60 l-9 -1z M77 26 l-6 2 l2 60 l9 -1z" fill="#60a5fa" stroke="${K}" stroke-width="2"/>` : '';
  return `<svg viewBox="0 0 100 100" class="cpq-pb" aria-hidden="true">
    <rect x="1" y="1" width="98" height="98" rx="10" fill="${c.floor || '#fde7c7'}"/>
    <path d="M26 30 q-11 20 -9 50 M74 30 q11 20 9 50" fill="none" stroke="${K}" stroke-width="10" stroke-linecap="round"/><path d="M26 30 q-11 20 -9 50 M74 30 q11 20 9 50" fill="none" stroke="${skin}" stroke-width="6" stroke-linecap="round"/>
    <path d="M26 25 q24 -8 48 0 l4 62 q-28 6 -56 0z" fill="${skin}" stroke="${K}" stroke-width="2.5"/>
    <path d="M50 27 q-9 -1 -19 3 M50 27 q9 -1 19 3" fill="none" stroke="#c79a7a" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="39" cy="47" r="1.4" fill="#c2847a"/><circle cx="61" cy="47" r="1.4" fill="#c2847a"/><circle cx="50" cy="72" r="1.2" fill="#c2847a"/>
    <rect x="45" y="15" width="10" height="11" fill="${skin}" stroke="${K}" stroke-width="2"/>
    <circle cx="50" cy="11" r="9" fill="${skin}" stroke="${K}" stroke-width="2.5"/><path d="M41 10 q9 -10 18 0" fill="#2b2140" stroke="${K}" stroke-width="1.8"/>
    <path d="M47 13 h1.5 M52 13 h1.5" stroke="${K}" stroke-width="1.4" stroke-linecap="round"/>
    ${shirt}${open}${drops}</svg>`;
}
function cqPadIcon(which) {
  if (CPRO.on()) {
    const p = which === 1 ? [30, 29] : [63, 50];
    return `<svg viewBox="12 0 76 76" class="cpq-pi cpro-pi" aria-hidden="true">${CPRO.torsoTop({})}<rect x="${p[0]}" y="${p[1]}" width="12" height="9" rx="1.6" fill="#f1ede6" stroke="#2b2f36" stroke-width=".8"/><path d="M${p[0] + 3} ${p[1] + 4.5}h6" stroke="#b8433b" stroke-width="1.2"/></svg>`;
  }
  const K = '#1f1b4d', p = which === 1 ? [10, 9] : [24, 21];
  return `<svg viewBox="0 0 40 34" class="cpq-pi" aria-hidden="true"><rect x="1" y="1" width="38" height="32" rx="7" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M9 8 q11 -4 22 0 l2 22 q-13 3 -26 0z" fill="#ffe0c2" stroke="${K}" stroke-width="1.6"/><circle cx="20" cy="5" r="3.4" fill="#ffe0c2" stroke="${K}" stroke-width="1.4"/><rect x="${p[0]}" y="${p[1]}" width="8" height="6" rx="1.5" fill="#dc2626" stroke="${K}" stroke-width="1.2"/></svg>`;
}
function cqPads(el, done, ctx) {
  const cases = pickLv([
    { id: 'base', rot: 0, say: { e: '맨가슴이에요. 1번 패드부터 그림대로 붙여요', m: '맨가슴이 드러나 있어요. 1번 패드부터 그림대로 붙여요' } },
    { id: 'wet', rot: 0, prep: 'towel', say: '수돗가 옆에서 쓰러졌어요. 가슴이 땀과 물로 젖어 있어요', floor: '#cfe8f7' },
    { id: 'side', rot: -90, say: '머리가 왼쪽에 있어요. 환자의 오른쪽이 어디인지 잘 봐요', floor: '#e7d3b5' },
    { id: 'shirt', rot: 90, prep: 'open', say: '머리가 오른쪽에 있고, 티셔츠를 입고 있어요' },
    { id: 'pool', rot: 180, prep: 'towel', say: '수영장 앞이에요. 머리가 아래쪽에 있고, 가슴이 젖어 있어요', floor: '#bfe3f2', lv: 'mh' },
  ]);
  const why = {
    lcol: '거기는 환자의 왼쪽 위예요. 1번 패드는 환자의 오른쪽 빗장뼈 아래예요',
    mid: '가슴 한가운데(가슴압박 자리)가 아니에요. 패드 그림을 다시 봐요',
    rside: '환자의 오른쪽 옆구리가 아니에요. 2번 패드는 환자의 왼쪽 젖꼭지 아래 옆구리예요',
    belly: '배는 아니에요. 패드는 가슴에 붙여요',
    lside: '그 자리는 2번 패드 자리예요. 1번 패드 그림을 봐요: 오른쪽 빗장뼈 아래',
    rcol: '1번 패드는 이미 붙였어요',
  };
  let i = 0, score = 0, st = null, busy = false; const wrong = [], missAt = new Set();
  const F = elFrame(el, `<div class="el-fit cpq-pads">
      <div class="cpq-pstage"><div class="cpq-pbox" id="pb"></div><p class="cpq-head" id="hd"></p></div>
      <div class="cpq-pside">
        <p class="cpq-pno" id="pn"></p>
        <div class="cpq-tools"><button class="cpq-tool" data-t="towel"><span aria-hidden="true">≋</span>수건으로 닦기</button><button class="cpq-tool" data-t="open"><span aria-hidden="true">⇆</span>옷 젖히기</button></div>
        <div class="cpq-toks">${[1, 2].map(n => `<button class="cpq-ptok" data-n="${n}">${cqPadIcon(n)}<b>${n}번 패드</b><small>${n === 1 ? '오른쪽 빗장뼈 아래' : '왼쪽 옆구리'}</small></button>`).join('')}</div>
      </div>
    </div>`, '');
  const clock = cqClock(F, 150, 180);
  const pb = el.querySelector('#pb');
  const miss = (tag, msg) => {
    st.miss = true; missAt.add(tag); if (!wrong.includes(tag)) wrong.push(tag);
    buzz(false); F.say(msg, false);
  };
  const paint = () => {
    const c = cases[i];
    pb.style.setProperty('--rot', c.rot + 'deg');
    const PX = CPRO.on() ? { rside: [37, 57], lside: [63, 57] } : {};
    pb.innerHTML = cqPadArt(c, st) + CQ_SPOTS.map(s => `<button class="cpq-spot${st.on[s.id] ? ' on' : ''}" data-s="${s.id}" style="left:${(PX[s.id] || [s.x])[0]}%;top:${(PX[s.id] || [0, s.y])[1]}%" aria-label="붙일 곳 후보: ${s.n}${st.on[s.id] ? `, ${st.on[s.id]}번 패드 붙임` : ''}">${st.on[s.id] ? `<i>${st.on[s.id]}</i>` : ''}</button>`).join('');
    pb.querySelectorAll('.cpq-spot').forEach(b => b.onclick = () => put(b.dataset.s, b));
    el.querySelectorAll('.cpq-ptok').forEach(t => { const n = +t.dataset.n; t.disabled = n <= st.placed || n !== st.placed + 1; t.classList.toggle('now', n === st.placed + 1); t.classList.toggle('used', n <= st.placed); });
  };
  const show = () => {
    const c = cases[i]; st = { prep: false, placed: 0, miss: false, on: {} }; busy = false;
    el.querySelector('#pn').textContent = `사람 ${i + 1} / ${cases.length}`;
    el.querySelector('#hd').textContent = { 0: '머리: 위', 90: '머리: 오른쪽', '-90': '머리: 왼쪽', 180: '머리: 아래' }[c.rot];
    paint();
    F.say(byLv(c.say));
    clock.set(i / cases.length);
  };
  const put = (sid, btn) => {
    if (busy) return;
    const c = cases[i];
    if (c.prep && !st.prep) return miss('prep', c.prep === 'towel' ? '젖은 채로 붙이면 패드가 잘 붙지 않아요. 먼저 수건으로 닦아요' : '패드는 옷 위가 아니라 맨가슴에 붙여요. 먼저 옷을 젖혀요');
    const target = st.placed === 0 ? 'rcol' : 'lside';
    if (st.on[sid]) return;
    if (sid !== target) {
      if (btn) { btn.classList.remove('cpq-no'); void btn.offsetWidth; btn.classList.add('cpq-no'); }
      return miss('spot', why[sid] + (c.rot ? '. 머리 쪽을 위로 두고 생각해 봐요' : ''));
    }
    st.placed++; st.on[sid] = st.placed; buzz(true); SFX.card();
    paint();
    if (st.placed === 1) return F.say('1번 패드를 붙였어요. 이제 2번 패드!', true);
    busy = true;
    if (!st.miss) score++; else wrong.push('p-' + c.id);
    F.say(st.miss ? '두 장 모두 붙였어요. 헷갈린 곳을 기억해요' : '딱 맞게 붙였어요! "분석 중입니다" 소리가 나요', !st.miss);
    later(el, 1300, () => { i++; if (i < cases.length) show(); else wave(); });
  };
  el.querySelectorAll('.cpq-tool').forEach(b => b.onclick = () => {
    if (busy) return;
    const c = cases[i], t = b.dataset.t;
    if (c.prep === t && !st.prep) { st.prep = true; buzz(true); paint(); return F.say(t === 'towel' ? '물기를 닦았어요. 이제 패드를 붙여요' : '옷을 젖혀 맨가슴을 드러냈어요. 이제 패드를 붙여요', true); }
    if (c.prep === t) return F.say('이미 했어요. 패드를 붙여요');
    if (st.placed) return F.say('패드를 이어서 붙여요');
    miss('tool', c.prep === 'towel' ? '옷이 아니라 물기가 문제예요. 수건으로 닦아요' : c.prep === 'open' ? '먼저 옷을 젖혀 맨가슴을 드러내요' : t === 'towel' ? '가슴이 젖지 않았어요. 바로 붙여도 돼요' : '이미 맨가슴이에요. 바로 붙여요');
  });
  el.querySelectorAll('.cpq-ptok').forEach(t => {
    t.onclick = () => { if (!busy) F.say('아래 몸 그림에서 붙일 곳을 눌러요. 패드를 끌어다 놓아도 돼요'); };
    cqDrag(t, '.cpq-spot', sp => put(sp.dataset.s, sp));
  });
  const wave = () => {
    clock.set(1);
    caseWave(F, { title: '패드를 붙인 뒤', skin: 'paper', sub: '패드를 붙이고 나서 생기는 일이에요.', say: '자동심장충격기 안내에 알맞게 골라요', cases: CPR_AED_CASES.filter(x => x.id !== 'a1') }, w => {
      score += w.score; wrong.push(...w.wrong);
      const max = cases.length + w.max;
      F.say('');
      keyCard(F, {
        title: '패드는 그림대로',
        points: [
          { i: '1번', t: '환자의 오른쪽 빗장뼈 아래', miss: missAt.has('spot') },
          { i: '2번', t: '환자의 왼쪽 젖꼭지 아래, 옆구리 쪽', miss: missAt.has('spot') },
          { i: '맨가슴', t: '젖었으면 닦고, 옷은 젖혀 맨살에 붙여요', miss: missAt.has('prep') || missAt.has('tool') },
          { i: '방향', t: '마주 보면 환자의 오른쪽은 내 왼쪽. 머리 쪽을 먼저 봐요', miss: wrong.some(w => /^p-(side|shirt|pool)$/.test(w)) },
          { i: '붙인 채로', t: '2분쯤마다 다시 분석해요. 그때마다 모두 떨어지고, 구급대가 올 때까지 패드는 그대로', miss: w.wrong.length > 0 },
        ],
        note: `점수 ${score} / ${max}`, next: '기계 목소리 듣기',
      }, () => done({ score, max, wrong, skipEnd: true }));
    });
  };
  show();
}

// ---- 스테이지 3. 기계 목소리 따라 하기 ----
// 1부: 자동심장충격기가 할 말을 순서대로 맞춰요. 2부: 기계가 말하는 순간 알맞은 행동 단추(떨어지기, 충격, 가슴압박)를 시간 안에 눌러요. 키보드 1~3.
// 기계마다 말은 조금 달라요. 순서와 뜻은 같아요.
function cqVoice(el, done, ctx) {
  const lines = pickLv([
    { id: 'pads', t: '"패드를 환자의 맨가슴에 붙이세요"' },
    { id: 'ana', t: '"심장 리듬을 분석 중입니다. 환자에게서 떨어지세요"' },
    { id: 'chg', t: '"심장충격이 필요합니다. 충전 중입니다"', lv: 'mh' },
    { id: 'shock', t: '"심장충격 버튼을 누르세요"' },
    { id: 'cpr', t: '"즉시 가슴압박을 시작하세요"' },
  ]);
  const script = pickLv([
    { s: '"심장 리듬을 분석 중입니다. 환자에게서 떨어지세요"', a: 'clear', why: '분석할 때는 아무도 몸에 닿지 않아요' },
    { s: '"심장충격이 필요합니다. 충전 중입니다. 환자에게서 떨어지세요"', a: 'clear', why: '충전 중에도 모두 떨어져 있어요', lv: 'mh' },
    { s: '"심장충격 버튼을 누르세요"', a: 'shock', why: '모두 떨어진 것을 보고, 기계가 누르라고 할 때 충격 버튼을 눌러요' },
    { s: '"즉시 가슴압박을 시작하세요"', a: 'cpr', why: '충격 뒤에는 바로 가슴압박을 다시 해요' },
    { s: '(2분 뒤) "심장 리듬을 분석 중입니다. 환자에게서 떨어지세요"', a: 'clear', why: '2분쯤마다 다시 분석해요. 그때마다 떨어져요' },
    { s: '"심장충격이 필요하지 않습니다. 가슴압박을 계속하세요"', a: 'cpr', why: '충격이 필요 없다고 해도 구급대가 올 때까지 가슴압박을 이어 가요' },
  ]);
  const acts = [{ id: 'clear', t: '손 떼고 물러나기' }, { id: 'shock', t: '충격 버튼 누르기' }, { id: 'cpr', t: '가슴압박 하기' }];
  let k = 0, s1 = 0, slotMiss = false, s2 = 0, j = 0, live = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit cpq-voice">
      <div class="cpq-dev"><span class="cpq-spk" aria-hidden="true"></span><p class="cpq-scr" id="sc" aria-live="polite">전원을 켰어요</p><span class="cpq-dlogo">AED</span></div>
      <div class="cpq-vright" id="vr">
        <ol class="cpq-slots" id="sl">${lines.map((x, n) => `<li data-n="${n}"><i>${n + 1}</i><span>?</span></li>`).join('')}</ol>
        <div class="cpq-vtray" id="vt">${shuffle(lines.slice()).map(x => `<button class="cpq-vcard" data-id="${x.id}">${esc(x.t)}</button>`).join('')}</div>
      </div>
    </div>`, '');
  let clock = cqClock(F, 150, 180);
  const sc = el.querySelector('#sc');
  F.say('전원을 켰어요. 기계가 할 말을 순서대로 눌러요');
  el.querySelectorAll('.cpq-vcard').forEach(b => b.onclick = () => {
    if (b.disabled) return;
    const want = lines[k];
    if (b.dataset.id !== want.id) {
      buzz(false); slotMiss = true; if (!wrong.includes('v-' + want.id)) wrong.push('v-' + want.id);
      b.classList.remove('cpq-no'); void b.offsetWidth; b.classList.add('cpq-no');
      return F.say(k === 0 ? '전원을 켠 다음 기계는 먼저 패드를 붙이라고 해요' : `아직 아니에요. 지금은 ${k + 1}번째 안내예요`, false);
    }
    if (!slotMiss) s1++; slotMiss = false;
    buzz(true); b.disabled = true; b.classList.add('used');
    const li = el.querySelector(`#sl li[data-n="${k}"]`); li.classList.add('on'); li.querySelector('span').textContent = want.t.replace(/"/g, '');
    sc.textContent = want.t.replace(/"/g, ''); sc.classList.remove('talk'); void sc.offsetWidth; sc.classList.add('talk');
    k++; clock.set(k / lines.length * 0.5);
    if (k < lines.length) return F.say('맞아요. 다음 안내는?', true);
    F.say('순서를 다 맞췄어요! 이제 진짜처럼 들어요', true);
    later(el, 1100, phase2);
  });
  const phase2 = () => {
    const vr = el.querySelector('#vr');
    vr.innerHTML = `<div class="cpq-acts">${acts.map((a, n) => `<button class="cpq-act cpq-a-${a.id}" data-a="${a.id}"><kbd>${n + 1}</kbd>${cqActIcon(a.id)}<b>${esc(a.t)}</b></button>`).join('')}</div>`;
    sc.textContent = '기계 목소리를 들어요';
    const A = arcade(F, { lives: 3 });
    clock = cqClock(F, 180, 240); clock.set(0);
    const sec = { e: 7, m: 5, h: 4 }[lv()] || 5;
    const ask = () => {
      if (j >= script.length) return end();
      const it = script[j]; live = true;
      sc.textContent = it.s.replace(/"/g, ''); sc.classList.remove('talk'); void sc.offsetWidth; sc.classList.add('talk');
      F.say(`안내 ${j + 1} / ${script.length}: 지금 할 일은?`);
      A.timer(sec, () => answer(null));
    };
    const answer = a => {
      if (!live) return; live = false; A.stop();
      const it = script[j], ok = a === it.a;
      el.querySelectorAll('.cpq-act').forEach(b => b.classList.toggle('right', b.dataset.a === it.a));
      if (ok) { s2++; A.hit(); buzz(true); F.say(it.why, true); }
      else { A.miss(); wrong.push('r-' + j); buzz(false); F.say((a ? '' : '시간이 지났어요. ') + it.why, false); }
      j++; clock.set(j / script.length);
      later(el, ok ? 1000 : 2200, () => { el.querySelectorAll('.cpq-act').forEach(b => b.classList.remove('right')); ask(); });
    };
    el.querySelectorAll('.cpq-act').forEach(b => b.onclick = () => answer(b.dataset.a));
    arKeys(el, e => { const n = keyNum(e); if (n >= 1 && n <= 3 && live) { e.preventDefault(); answer(acts[n - 1].id); } });
    startPad(F, '듣고 바로 행동!', `기계가 말하면 ${sec}초 안에 알맞은 단추를 눌러요.${kbFine() ? ' 숫자 1~3 키도 돼요.' : ''}`, ask);
  };
  const end = () => {
    const score = s1 + s2, max = lines.length + script.length;
    sc.textContent = '구급대원이 도착했어요';
    F.say('');
    keyCard(F, {
      title: '기계 목소리대로',
      points: [
        { i: '켜고 붙이기', t: '전원을 켜면 기계가 패드를 붙이라고 안내해요', miss: wrong.includes('v-pads') },
        { i: '떨어지기', t: '"분석 중", "충전 중"일 때는 아무도 몸에 닿지 않아요', miss: wrong.some(w => /^v-(ana|chg)$/.test(w)) || script.some((x, n) => x.a === 'clear' && wrong.includes('r-' + n)) },
        { i: '충격', t: '모두 떨어진 것을 보고, 누르라고 할 때 충격 버튼', miss: wrong.includes('v-shock') || script.some((x, n) => x.a === 'shock' && wrong.includes('r-' + n)) },
        { i: '다시 압박', t: '충격 뒤에도, 충격이 필요 없다고 해도 바로 가슴압박', miss: wrong.includes('v-cpr') || script.some((x, n) => x.a === 'cpr' && wrong.includes('r-' + n)) },
      ],
      note: `점수 ${score} / ${max} · 기계마다 말은 조금 달라도 순서는 같아요`, next: '다음으로',
    }, () => done({ score, max, wrong, skipEnd: true, summary: `순서 ${s1} / ${lines.length}, 반응 ${s2} / ${script.length}` }));
  };
}
function cqActIcon(id) {
  if (CPRO.on()) return CPRO.icon(id === 'clear' ? 'clear' : id === 'shock' ? 'shock' : 'push');
  const K = '#1f1b4d';
  if (id === 'clear') return `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M12 30 v-14 q0 -3 3 -3 q3 0 3 3 v-6 q0 -3 3 -3 q3 0 3 3 v6 q0 -3 3 -3 q3 0 3 3 v12 q0 8 -9 8 h-3 q-6 0 -9 -6z" fill="#ffe0c2" stroke="${K}" stroke-width="2.2"/></svg>`;
  if (id === 'shock') return `<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16" fill="#f97316" stroke="${K}" stroke-width="2.5"/><path d="M22 7 l-9 15 h7 l-3 11 l10 -15 h-7z" fill="#fef08a" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  return `<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse cx="20" cy="24" rx="13" ry="9" fill="#ffd2ad" stroke="${K}" stroke-width="2.2"/><ellipse cx="20" cy="19" rx="11" ry="7" fill="#ffe0c2" stroke="${K}" stroke-width="2.2"/><path d="M20 3 v8 M15 6 l5 5 l5 -5" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

// ---- 스테이지 4. 응급 천막 분류 작전 ----
// 천막에 사람이 한 명씩 와요. 시간 막대가 줄기 전에 알맞은 응급처치 단추를 눌러요. 틀리거나 늦으면 기회가 줄어요. 키보드 1~6.
// 근거: 소방청 응급처치 카드뉴스(지혈·코피·기도 막힘), 소방청 「화상, 응급처치의 중요성」(찬물로 식히기, 물집 터뜨리지 않기).
const CQ_TOOLS = [
  { id: 'press', t: '깨끗한 천으로 꾹 누르기', c: '#fecaca' },
  { id: 'cool', t: '흐르는 찬물에 식히기', c: '#bae6fd' },
  { id: 'still', t: '움직이지 않게 받치기', c: '#fde68a' },
  { id: 'nose', t: '고개 숙이고 콧방울 누르기', c: '#fbcfe8' },
  { id: 'choke', t: '등 5번 · 배 5번', c: '#ddd6fe' },
  { id: 'cpr', t: '119 · 가슴압박 · 충격기', c: '#bbf7d0' },
];
function cqToolIcon(id) {
  if (CPRO.on()) return CPRO.icon(id);
  const K = '#1f1b4d', s = inner => `<svg viewBox="0 0 40 40" aria-hidden="true">${inner}</svg>`;
  return {
    press: s(`<rect x="8" y="14" width="24" height="16" rx="3" fill="#fff" stroke="${K}" stroke-width="2.2"/><path d="M12 19h16M12 24h16" stroke="#cbd5e1" stroke-width="2"/><path d="M20 4 v8 M16 8 l4 4 l4 -4" fill="none" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/>`),
    cool: s(`<path d="M8 10 h16 v6 h-4 v-2 h-12z" fill="#94a3b8" stroke="${K}" stroke-width="2"/><path d="M22 18 q3 6 0 10 M18 20 q3 6 0 10" stroke="#38bdf8" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="20" cy="34" rx="12" ry="3" fill="#bae6fd" stroke="${K}" stroke-width="1.6"/>`),
    still: s(`<rect x="6" y="15" width="28" height="10" rx="5" fill="#ffe0c2" stroke="${K}" stroke-width="2.2"/><rect x="5" y="11" width="30" height="4" rx="1.5" fill="#c08457" stroke="${K}" stroke-width="1.6"/><rect x="5" y="25" width="30" height="4" rx="1.5" fill="#c08457" stroke="${K}" stroke-width="1.6"/><path d="M12 9 v22 M28 9 v22" stroke="#fff" stroke-width="3"/>`),
    nose: s(`<circle cx="20" cy="18" r="11" fill="#ffe0c2" stroke="${K}" stroke-width="2.2"/><path d="M20 15 v6 q-3 1 -2 2" fill="none" stroke="${K}" stroke-width="1.8"/><path d="M14 22 q-4 4 -2 10 M26 22 q4 4 2 10" fill="none" stroke="${K}" stroke-width="2.4" stroke-linecap="round"/><path d="M20 26 v6" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>`),
    choke: s(`<circle cx="15" cy="10" r="6" fill="#ffe0c2" stroke="${K}" stroke-width="2"/><path d="M10 34 v-12 q0 -6 5 -6 q5 0 5 6 v12z" fill="#a78bfa" stroke="${K}" stroke-width="2"/><path d="M28 14 q6 4 0 8 M31 11 q9 7 0 14" fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round"/><text x="30" y="36" text-anchor="middle" font-family="Jua" font-size="9" fill="${K}">5·5</text>`),
    cpr: s(`<path d="M20 34 C6 25 4 18 4 13 a8 8 0 0 1 16 -3 a8 8 0 0 1 16 3 c0 5 -2 12 -16 21z" fill="#ef4444" stroke="${K}" stroke-width="2.2"/><path d="M8 19 h7 l3 -5 l4 10 l3 -5 h7" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>`),
  }[id] || s('');
}
function cqTriage(el, done, ctx) {
  const cards = shuffle(pickLv([
    { id: 'cut', who: '요리 동아리 선배', c: '#f97316', q: '떡볶이 재료를 썰다 손가락을 베였어요. 피가 계속 나요.', a: 'press', why: '깨끗한 천이나 거즈를 두껍게 대고 직접 꾹 눌러요. 다친 곳을 심장보다 높이 들어요.' },
    { id: 'burn', who: '응원단 친구', c: '#0ea5e9', q: '뜨거운 컵라면 국물이 손등에 쏟아져 빨갛고 따가워요.', a: 'cool', why: '흐르는 찬물에 충분히 오래 식혀요. 화상 자리를 바로 식힐수록 덜 다쳐요.' },
    { id: 'wrist', who: '농구 선수', c: '#22c55e', q: '넘어지며 손을 짚었는데 손목이 붓고 이상하게 휘었어요.', a: 'still', why: '억지로 펴거나 맞추지 않고, 움직이지 않게 받쳐 고정해요. 어른께 알리고 병원이나 119의 도움을 받아요.' },
    { id: 'nose', who: '초등학생 관중', c: '#a855f7', q: '공에 얼굴을 맞아 코피가 나요.', a: 'nose', why: '앉아서 고개를 앞으로 숙이고 콧방울을 꾹 눌러요. 피는 삼키지 말고 뱉어요.' },
    { id: 'choke', who: '할아버지 관중', c: '#64748b', q: '떡을 드시다 목을 움켜쥐어요. 말도 기침도 못 해요.', a: 'choke', why: '119를 부탁하고, 등 두드리기 5번과 배 밀어내기 5번을 나올 때까지 번갈아 해요.' },
    { id: 'arrest', who: '줄넘기하던 어른', c: '#dc2626', q: '갑자기 쓰러져 불러도 반응이 없고 숨을 헐떡여요.', a: 'cpr', why: '콕 집어 119와 자동심장충격기를 부탁하고, 바로 가슴압박을 시작해요. 헐떡임은 정상 호흡이 아니에요.' },
    { id: 'blister', who: '푸드트럭 직원', c: '#eab308', q: '기름이 튀어 팔에 물집이 잡혔어요.', a: 'cool', why: '찬물에 오래 식히고, 물집은 터뜨리지 않아요. 깨끗한 거즈로 덮어요.', lv: 'mh' },
    { id: 'ankle', who: '축구 선수', c: '#14b8a6', q: '발목을 접질려 붓고 발을 디딜 수 없어요.', a: 'still', why: '걷게 하지 말고 움직이지 않게 받쳐요. 억지로 돌려 보지 않아요.' },
    { id: 'knee', who: '달리기 선수', c: '#ec4899', q: '넘어져 무릎이 크게 까지고 피가 흘러요.', a: 'press', why: '깨끗한 거즈를 대고 꾹 눌러 피를 멈춰요. 다친 곳을 심장보다 높이 들어요.', lv: 'h' },
  ]));
  let k = 0, score = 0, live = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit cpq-tent">
      <div class="cpq-tflap" aria-hidden="true"><span>응급 천막</span></div>
      <div class="cpq-tcard" id="tc" aria-live="polite"></div>
      <div class="cpq-tools2">${CQ_TOOLS.map((t, n) => `<button class="cpq-tl" data-a="${t.id}" style="--tc:${t.c}"><kbd>${n + 1}</kbd>${cqToolIcon(t.id)}<b>${esc(t.t)}</b></button>`).join('')}</div>
    </div>`, '');
  const A = arcade(F, { lives: 3 });
  const tc = el.querySelector('#tc');
  const sec = { e: 14, m: 10, h: 8 }[lv()] || 10;
  const show = () => {
    if (k >= cards.length) return end();
    const c = cards[k]; live = true;
    tc.className = 'cpq-tcard in';
    tc.innerHTML = `<span class="cpq-tfig">${CPRO.on() ? CPRO.bust({ cut: '#8a5a44', burn: '#4b6a93', wrist: '#3f6f58' }[c.id] || '#5a6b86', { sad: 1 }) : person(c.c, 'sad')}</span><div><small>${k + 1} / ${cards.length} · ${esc(c.who)}</small><p>${esc(c.q)}</p></div>`;
    F.say('알맞은 응급처치 단추를 눌러요');
    el.querySelectorAll('.cpq-tl').forEach(b => b.classList.remove('right', 'wrong'));
    A.timer(sec, () => pick(null));
  };
  const pick = (a, btn) => {
    if (!live) return; live = false; A.stop();
    const c = cards[k], ok = a === c.a;
    el.querySelectorAll('.cpq-tl').forEach(b => b.classList.toggle('right', b.dataset.a === c.a));
    if (btn && !ok) btn.classList.add('wrong');
    tc.classList.add(ok ? 'ok' : 'no');
    if (ok) { score++; A.hit(); buzz(true); F.say(c.why, true); }
    else { A.miss(); wrong.push(c.id); buzz(false); F.say(`${a ? '' : '시간이 지났어요. '}정답: ${CQ_TOOLS.find(t => t.id === c.a).t}. ${c.why}`, false); }
    k++; later(el, ok ? 1500 : 2800, show);
  };
  el.querySelectorAll('.cpq-tl').forEach(b => b.onclick = () => pick(b.dataset.a, b));
  arKeys(el, e => { const n = keyNum(e); if (n >= 1 && n <= CQ_TOOLS.length && live) { e.preventDefault(); pick(CQ_TOOLS[n - 1].id, el.querySelectorAll('.cpq-tl')[n - 1]); } });
  const end = () => {
    const max = cards.length, has = id => cards.some(c => c.a === id && wrong.includes(c.id));
    F.say('');
    keyCard(F, {
      title: '응급 천막에서 배운 것',
      points: [
        { i: '피', t: '깨끗한 천을 대고 꾹 눌러요. 심장보다 높이', miss: has('press') },
        { i: '화상', t: '흐르는 찬물에 충분히 식히고, 물집은 그대로', miss: has('cool') },
        { i: '뼈·관절', t: '억지로 펴지 않고 움직이지 않게 받쳐요', miss: has('still') },
        { i: '코피', t: '고개를 앞으로 숙이고 콧방울을 눌러요', miss: has('nose') },
        { i: '목 막힘·쓰러짐', t: '등 5번·배 5번 / 119·가슴압박·충격기', miss: has('choke') || has('cpr') },
      ],
      note: `점수 ${score} / ${max} · 크게 다쳤거나 헷갈리면 어른께 알리고 119에 물어요`, next: '다음으로',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
  startPad(F, '응급 천막 분류 작전', `${cards.length}명이 차례로 와요. ${sec}초 안에 알맞은 응급처치를 골라요.${kbFine() ? ' 숫자 1~6 키도 돼요.' : ''}`, show);
}

// ---- 스테이지 4. 목에 걸렸어요! (기도 막힘) ----
// 2025 가이드라인: 1세 이상은 (앞으로 숙이게 하고 손꿈치로 등 위쪽 날개뼈 부분을, 정책브리핑 2026.1.29 시연) 등 두드리기 5회, 효과가 없으면 복부 밀어내기(하임리히법) 5회를 나올 때까지 반복. 의식이 없어지면 심폐소생술.
// 1세 미만 영아는 복부 밀어내기를 하지 않고 등 두드리기 5회와 가슴 밀어내기 5회를 번갈아요(중·고등 퀴즈로만 나와요).
// 정확히 5번 세고 바꾸는 것이 이 판의 핵심이에요. 몸 그림의 알맞은 곳을 눌러 세요.
function cqChokeArt(view) {
  if (CPRO.on()) return CPRO.standing({ view: view === 'back' ? 'back' : 'front', pose: view === 'back' ? 'down' : 'throat', color: '#5d5a7a' }).replace('class="cpro-fig"', 'class="cpq-cb cpro-fig"').replace('viewBox="0 0 64 96"', 'viewBox="-18 -6 100 120"');
  const K = '#1f1b4d', skin = '#ffe0c2', shirt = '#a78bfa';
  const legs = `<rect x="38" y="84" width="10" height="30" rx="3" fill="#334155" stroke="${K}" stroke-width="2.5"/><rect x="52" y="84" width="10" height="30" rx="3" fill="#334155" stroke="${K}" stroke-width="2.5"/>`;
  if (view === 'back') return `<svg viewBox="0 0 100 120" class="cpq-cb" aria-hidden="true">${legs}
    <path d="M28 40 q-8 16 -6 34 M72 40 q8 16 6 34" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M28 40 q-8 16 -6 34 M72 40 q8 16 6 34" fill="none" stroke="${shirt}" stroke-width="5" stroke-linecap="round"/>
    <path d="M26 42 q0 -12 24 -12 q24 0 24 12 l-2 44 h-44z" fill="${shirt}" stroke="${K}" stroke-width="2.5"/>
    <path d="M38 38 q4 10 0 16 M62 38 q-4 10 0 16" fill="none" stroke="#7c5bd6" stroke-width="2"/>
    <rect x="45" y="20" width="10" height="12" fill="${skin}" stroke="${K}" stroke-width="2"/><circle cx="50" cy="14" r="11" fill="#2b2140" stroke="${K}" stroke-width="2.5"/>
    <circle cx="38.5" cy="15" r="2.6" fill="${skin}" stroke="${K}" stroke-width="1.5"/><circle cx="61.5" cy="15" r="2.6" fill="${skin}" stroke="${K}" stroke-width="1.5"/></svg>`;
  return `<svg viewBox="0 0 100 120" class="cpq-cb" aria-hidden="true">${legs}
    <path d="M26 42 q0 -12 24 -12 q24 0 24 12 l-2 44 h-44z" fill="${shirt}" stroke="${K}" stroke-width="2.5"/>
    <path d="M28 40 q-4 -8 14 -16 M72 40 q4 -8 -14 -16" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="M28 40 q-4 -8 14 -16 M72 40 q4 -8 -14 -16" fill="none" stroke="${shirt}" stroke-width="5" stroke-linecap="round"/>
    <rect x="45" y="20" width="10" height="10" fill="${skin}" stroke="${K}" stroke-width="2"/>
    <circle cx="42" cy="25" r="3.4" fill="${skin}" stroke="${K}" stroke-width="1.8"/><circle cx="58" cy="25" r="3.4" fill="${skin}" stroke="${K}" stroke-width="1.8"/>
    <circle cx="50" cy="13" r="11" fill="${skin}" stroke="${K}" stroke-width="2.5"/><path d="M39 12 q-1 -12 11 -12 q12 0 11 12 q-3 -6 -11 -6 q-8 0 -11 6z" fill="#2b2140" stroke="${K}" stroke-width="2"/>
    <path d="M44 13 l3 2 M56 13 l-3 2" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/><ellipse cx="50" cy="19" rx="2.6" ry="2" fill="${K}"/>
    <circle cx="50" cy="51" r="1.3" fill="#7c5bd6"/><path d="M47 40 l3 3 l3 -3" fill="none" stroke="#7c5bd6" stroke-width="1.6"/></svg>`;
}
function cqChoke(el, done, ctx) {
  let score = 0, phase = 'ask', cnt = 0, cycle = 1; const wrong = [], miss = new Set();
  const F = elFrame(el, `<div class="el-fit cpq-choke">
      <div class="cpq-cscene"><div class="cpq-cfig" id="cf"></div><p class="cpq-cbub" id="cb" hidden></p></div>
      <div class="cpq-cside"><p class="cpq-ctitle" id="ct">떡꼬치 가게 앞</p><div class="cpq-ccount" id="cc" hidden><b id="cn">0</b><small id="cs">/ 5</small></div><ol class="cpq-csteps" id="st"><li>기침 확인</li><li>등 5번</li><li>배 5번</li><li>반복</li></ol></div>
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, '');
  const cf = el.querySelector('#cf'), cb = el.querySelector('#cb'), cc = el.querySelector('#cc'), cn = el.querySelector('#cn'), cs = el.querySelector('#cs'), pk = el.querySelector('#pk');
  const bub = t => { cb.hidden = !t; cb.textContent = t || ''; };
  const step = n => el.querySelectorAll('#st li').forEach((li, i) => li.className = i < n ? 'done' : i === n ? 'now' : '');
  const mark = (tag, ok) => { if (ok) score++; else { miss.add(tag); if (!wrong.includes(tag)) wrong.push(tag); } };
  const BACK = [{ id: 'neck', n: '목', x: 50, y: 20, why: '목을 치면 위험해요. 등 위쪽 날개뼈(어깨뼈) 부분이에요' }, { id: 'blade', n: '등 위쪽 날개뼈(어깨뼈) 부분', x: 50, y: 38, ok: true }, { id: 'low', n: '허리', x: 50, y: 64, why: '허리가 아니라 등 위쪽 날개뼈(어깨뼈) 부분이에요' }];
  const BELLY = [{ id: 'chest', n: '가슴 한가운데', x: 50, y: 37, why: '거기는 가슴압박 자리예요. 배 밀어내기는 명치와 배꼽 사이예요' }, { id: 'mid', n: '명치와 배꼽 사이', x: 50, y: 46, ok: true }, { id: 'under', n: '배꼽 아래', x: 50, y: 64, why: '배꼽 아래가 아니라 명치와 배꼽 사이예요' }];
  if (CPRO.on()) { // 새 그림(서 있는 사람)의 실제 자리에 맞춰요
    const Y = { neck: 30, blade: 43, low: 72, chest: 44, mid: 58, under: 73 };
    [...BACK, ...BELLY].forEach(p => { if (Y[p.id] != null) p.y = Y[p.id]; });
  }
  // 몸 그림과 누를 곳. kind: back(등 두드리기), belly(배 밀어내기). onDone(): 5번 세고 바꾸기 단추를 눌렀을 때.
  const body = (kind, onDone, stopAt) => {
    const S = kind === 'back' ? BACK : BELLY, name = kind === 'back' ? '등 두드리기' : '배 밀어내기';
    let spotMiss = false, countMiss = false; cnt = 0;
    cf.className = 'cpq-cfig ' + kind;
    cf.innerHTML = cqChokeArt(kind === 'back' ? 'back' : 'front') + S.map(s => `<button class="cpq-cspot" data-s="${s.id}" style="left:${s.x}%;top:${s.y}%" aria-label="${name} 할 곳 후보: ${s.n}"></button>`).join('');
    cc.hidden = false; cn.textContent = '0'; cs.textContent = '/ 5 ' + name;
    F.say(kind === 'back' ? '몸을 앞으로 숙이게 하고, 손꿈치(손바닥 아래쪽)로 등을 5번 세게 두드려요. 어디일까요?' : '뒤에서 감싸 안고, 주먹을 쥐어 배를 위로 5번 세게 밀어 올려요. 어디일까요?');
    F.button(kind === 'back' ? '배 밀어내기로 바꾸기' : (stopAt === 'loop' ? '다시 등 두드리기로' : '다 했어요'), () => {
      if (cnt < 5) { if (!countMiss) { countMiss = true; } buzz(false); return F.say(`아직 ${cnt}번이에요. 5번을 다 채우고 바꿔요`, false); }
      F.act.innerHTML = ''; cc.hidden = true; onDone({ spotMiss, countMiss });
    });
    cf.querySelectorAll('.cpq-cspot').forEach(b => b.onclick = () => {
      const s = S.find(x => x.id === b.dataset.s);
      if (!s.ok) { spotMiss = true; buzz(false); b.classList.remove('cpq-no'); void b.offsetWidth; b.classList.add('cpq-no'); return F.say(s.why, false); }
      cnt++; cn.textContent = cnt; b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); SFX.card();
      if (cnt > 5) { countMiss = true; buzz(false); return F.say('5번이 넘었어요. 5번 하고 바로 바꿔요', false); }
      if (typeof stopAt === 'number' && cnt === stopAt) { F.act.innerHTML = ''; cc.hidden = true; return onDone({ spotMiss, countMiss, out: true }); }
      F.say(cnt === 5 ? '5번! 이제 바꿔요' : `${cqNum(cnt)}!`, cnt === 5 ? true : undefined);
    });
  };
  const ask = (q, opts, cb2) => { cc.hidden = true; pickAsk(F, pk, q, opts, cb2); };

  // 사람 1: 떡꼬치를 먹던 친구
  const caseA = () => {
    step(0); cf.className = 'cpq-cfig'; cf.innerHTML = cqChokeArt('front'); bub('(목을 움켜쥐며) 컥…!');
    ask('친구가 떡꼬치를 먹다 갑자기 목을 움켜쥐어요. 먼저 어떻게 할까요?', [
      { t: '"목에 뭐가 걸렸어? 기침해 봐!" 하고 묻는다', ok: true, why: '먼저 묻고, 기침을 할 수 있는지 봐요' },
      { t: '바로 등을 마구 세게 친다', why: '먼저 묻고 기침할 수 있는지 봐요. 세게 기침할 수 있으면 기침이 가장 좋아요' },
      { t: '괜찮아질 때까지 기다린다', why: '숨길이 완전히 막히면 몇 분 안에 위험해져요. 바로 확인해요' },
    ], first => {
      mark('askA', first); bub('콜록! 콜록! 콜록!');
      ask('친구가 세게 기침을 하고 있어요.', [
        { t: '"계속 기침해!" 하고 곁에서 지켜본다', ok: true, why: '세게 기침할 수 있으면 기침이 가장 좋아요. 곁에서 지켜봐요' },
        { t: '바로 배를 세게 밀어 올린다', why: '세게 기침할 수 있을 때는 기침이 먼저예요. 기침을 못 하게 되면 그때 등과 배예요' },
        { t: '손가락을 입에 깊이 넣어 꺼낸다', why: '보이지 않는 것을 손가락으로 찾으면 더 깊이 밀려 들어갈 수 있어요' },
      ], first2 => {
        mark('cough', first2); bub('(기침 소리가 멈추고, 말도 못 해요)');
        ask('이제 기침도 말도 못 해요! 얼굴이 빨개져요.', [
          { t: '"초록 조끼 분, 119에 신고해 주세요!" 부탁하고 바로 등 두드리기', ok: true, why: '콕 집어 신고를 부탁하고, 기다리지 말고 바로 시작해요' },
          { t: '"누가 119 좀!" 외치고 기다린다', why: '"누가"라고 하면 서로 미뤄요. 콕 집어 부탁하고 바로 시작해요' },
          { t: '119 신고만 하고 구급차를 기다린다', why: '신고는 다른 사람에게 부탁하고, 기다리는 동안 바로 등과 배를 번갈아 해요' },
        ], first3 => {
          mark('callA', first3); bub(''); step(1);
          body('back', r1 => {
            mark('bspot', !r1.spotMiss); mark('bcount', !r1.countMiss); step(2);
            body('belly', r2 => {
              mark('aspot', !r2.spotMiss); mark('acount', !r2.countMiss); step(3);
              bub('(아직 안 나왔어요…)');
              ask('등 5번, 배 5번을 했는데 아직 안 나왔어요.', [
                { t: '나올 때까지 등 5번, 배 5번을 다시 번갈아 한다', ok: true, why: '나올 때까지, 또는 반응이 없어질 때까지 번갈아 반복해요' },
                { t: '손가락을 목 깊이 넣어 꺼낸다', why: '보이지 않는 것을 손가락으로 찾으면 더 깊이 들어갈 수 있어요' },
                { t: '이제 멈추고 구급대를 기다린다', why: '멈추지 않아요. 나올 때까지 번갈아 반복해요' },
              ], first4 => {
                mark('repeat', first4); bub('');
                body('back', () => {
                  bub('퉤! 떡이 튀어나왔어요! "하아… 고마워"'); buzz(true);
                  F.say('세 번째 두드림에 떡이 나왔어요! 그래도 병원에서 꼭 확인받아요', true);
                  later(el, 1800, caseB);
                }, 3);
              });
            }, 'loop');
          });
        });
      });
    });
  };
  // 사람 2: 사탕을 먹던 초등학생
  const caseB = () => {
    el.querySelector('#ct').textContent = '응급 천막 옆';
    step(1); cf.className = 'cpq-cfig kid'; cf.innerHTML = cqChokeArt('front'); bub('(사탕을 먹다 목을 움켜쥐어요)');
    ask('초등학생이 사탕을 먹다 목이 막혔어요. 말도 기침도 못 해요. 어떻게 할까요?', [
      { t: '어른과 같은 방법: 등 5번, 배 5번을 번갈아', ok: true, why: '1세 이상 어린이는 어른과 같은 방법이에요. 119도 부탁해요' },
      { t: '어린이니까 배만 살살 문질러 준다', why: '살살 문지르면 나오지 않아요. 등 5번, 배 5번이에요' },
      { t: '거꾸로 들고 흔든다', why: '다칠 수 있어요. 등 5번, 배 5번을 번갈아 해요' },
    ], first => {
      mark('kid', first); bub('(몸이 축 늘어지고, 불러도 반응이 없어요)');
      ask('번갈아 하는 중에 아이가 축 늘어지고 반응이 없어요!', [
        { t: '바닥에 눕히고 119에 알린 뒤 바로 가슴압박을 시작한다', ok: true, why: '반응이 없어지면 심폐소생술이에요. 바로 가슴압박을 시작해요' },
        { t: '세운 채로 배를 계속 민다', why: '반응이 없어지면 눕히고 가슴압박이에요' },
        { t: '깨어날 때까지 지켜본다', why: '기다리면 늦어요. 바로 가슴압박이에요' },
      ], first2 => {
        mark('limp', first2); bub(''); step(4);
        if (lv() === 'e') return end();
        ask('하나 더! 1세가 안 된 아기의 목이 막히면?', [
          { t: '배는 밀지 않고, 등 두드리기 5번과 가슴 밀어내기 5번을 번갈아 해요', ok: true, why: '1세 미만 아기는 배 밀어내기를 하지 않아요. 등 5번과 가슴 5번을 번갈아 해요' },
          { t: '어른처럼 배를 세게 밀어 올려요', why: '1세 미만 아기는 배 밀어내기를 하지 않아요' },
          { t: '아기는 아무것도 하면 안 돼요', why: '119를 부르고, 등 5번과 가슴 5번을 번갈아 해요' },
        ], first3 => { mark('baby', first3); end(); });
      });
    });
  };
  const end = () => {
    const max = lv() === 'e' ? 10 : 11;
    F.say('');
    keyCard(F, {
      title: '목이 막혔을 때',
      points: pickLv([
        { i: '기침', t: '세게 기침하면 "계속 기침해!" 하고 지켜봐요', miss: miss.has('askA') || miss.has('cough') },
        { i: '119', t: '말도 기침도 못 하면 콕 집어 119를 부탁하고 바로 시작', miss: miss.has('callA') },
        { i: '등 5번', t: '몸을 앞으로 숙이게 하고 손바닥 아래쪽(손꿈치)으로 등 위쪽 날개뼈 부분을 5번', miss: miss.has('bspot') || miss.has('bcount') },
        { i: '배 5번', t: '뒤에서 감싸 안고 명치와 배꼽 사이를 위로 5번', miss: miss.has('aspot') || miss.has('acount') },
        { i: '반복', t: '나올 때까지 번갈아. 반응이 없어지면 눕히고 가슴압박', miss: miss.has('repeat') || miss.has('limp') },
        { i: '아기', t: '1세 미만은 배 대신 등 5번과 가슴 5번', miss: miss.has('baby'), lv: 'mh' },
      ]),
      note: `점수 ${score} / ${max}`, next: '다음으로',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
  caseA();
}

// ---- 스테이지 그림 (생명 시계가 있는 장면 4개) ----
function cqQuestArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${inner}</svg>`;
  const floor = c => `<rect y="138" width="320" height="42" fill="${c}"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>`;
  // 생명 시계: 4분 고리에서 p만큼 빨갛게 차요
  const watch = (x, y, txt, p) => {
    const r = 24, L = 2 * Math.PI * r;
    return `<g transform="translate(${x} ${y})"><rect x="-7" y="-${r + 12}" width="14" height="8" rx="2" fill="#94a3b8" stroke="${K}" stroke-width="2.5"/><circle r="${r + 5}" fill="#fff" stroke="${K}" stroke-width="3"/>
      <circle r="${r}" fill="none" stroke="#fee2e2" stroke-width="7"/><circle r="${r}" fill="none" stroke="#dc2626" stroke-width="7" stroke-dasharray="${(L * p).toFixed(1)} ${L.toFixed(1)}" transform="rotate(-90)"/>
      <text y="6" text-anchor="middle" font-family="Jua" font-size="15" fill="${K}">${txt}</text></g>`;
  };
  const lying = (x, y) => `<g transform="translate(${x} ${y})"><path d="M0 0 q0 -14 16 -14 h64 q16 0 16 14 t-16 14 h-64 q-16 0 -16 -14z" fill="#93c5fd" stroke="${K}" stroke-width="3"/><circle cx="-12" cy="0" r="11" fill="#ffe0c2" stroke="${K}" stroke-width="3"/><path d="M-16 -3 h4 M-16 4 h4" stroke="${K}" stroke-width="2" stroke-linecap="round"/><rect x="96" y="-6" width="34" height="12" rx="5" fill="#334155" stroke="${K}" stroke-width="2.5"/></g>`;
  if (id === 'q1') return wrap('#fde8d0', `${floor('#e7c08f')}
    <path d="M0 150 h320 M40 138 v42 M280 138 v42" stroke="#fff" stroke-width="2.5"/>
    <rect x="16" y="40" width="34" height="46" rx="5" fill="#16a34a" stroke="${K}" stroke-width="3"/><path d="M33 52 l-6 12 h7 l-4 12 12 -15 h-7 l4 -9z" fill="#fef08a" stroke="${K}" stroke-width="1.5"/>
    ${lying(126, 132)}${P('#dc2626', '', 70, 72, .74)}
    ${P('#ef4444', 'phone', 226, 52, .66)}<rect x="252" y="30" width="34" height="18" rx="9" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="269" y="43" text-anchor="middle" font-family="Jua" font-size="11" fill="#dc2626">119</text>
    ${watch(290, 96, '0:00', 0.01)}`, '쓰러진 순간: 학생이 쓰러진 어른의 어깨를 두드리고, 다른 사람이 119에 전화해요. 생명 시계는 0:00이에요');
  if (id === 'q2') return wrap('#fee2e2', `${floor('#fecaca')}
    ${lying(118, 132)}
    <g transform="translate(120 70)"><path d="M0 50 l10 -40 h22 l10 40" fill="#dc2626" stroke="${K}" stroke-width="3"/><circle cx="21" cy="-2" r="12" fill="#ffe0c2" stroke="${K}" stroke-width="3"/><ellipse cx="21" cy="56" rx="14" ry="8" fill="#ffe0c2" stroke="${K}" stroke-width="3"/><path d="M14 56 v-46 M28 56 v-46" stroke="${K}" stroke-width="3"/></g>
    <path d="M20 40 h30 l8 -16 l10 32 l8 -16 h24" fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round"/>
    <text x="64" y="80" text-anchor="middle" font-family="Jua" font-size="16" fill="${K}">하나, 둘, 셋…</text>
    <rect x="200" y="22" width="56" height="26" rx="13" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="228" y="40" text-anchor="middle" font-family="Jua" font-size="12" fill="${K}">분당 110</text>
    ${watch(286, 96, '0:40', 40 / 240)}`, '두 손 생명 리듬: 학생이 두 팔을 펴고 가슴 정중앙을 누르며 하나, 둘, 셋 소리 내어 세요. 생명 시계는 0:40이에요');
  if (id === 'q3') return wrap('#dcfce7', `${floor('#bbf7d0')}
    ${lying(110, 132)}
    <rect x="98" y="114" width="12" height="9" rx="2" fill="#dc2626" stroke="${K}" stroke-width="2"/><rect x="164" y="126" width="12" height="9" rx="2" fill="#dc2626" stroke="${K}" stroke-width="2"/>
    <g transform="translate(30 70)"><rect width="56" height="46" rx="8" fill="#16a34a" stroke="${K}" stroke-width="3"/><rect x="8" y="7" width="40" height="15" rx="3" fill="#ecfccb" stroke="${K}" stroke-width="2"/><circle cx="18" cy="33" r="7" fill="#22c55e" stroke="${K}" stroke-width="2"/><circle cx="39" cy="33" r="7" fill="#f97316" stroke="${K}" stroke-width="2"/><path d="M56 28 q30 10 50 42 M56 34 q50 10 80 52" fill="none" stroke="${K}" stroke-width="2"/></g>
    <g transform="translate(46 30)"><rect width="110" height="26" rx="13" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="55" y="17" text-anchor="middle" font-family="Jua" font-size="11" fill="${K}">"모두 떨어지세요!"</text></g>
    ${P('#22c55e', '', 214, 66, .7)}
    ${watch(286, 96, '2:30', 150 / 240)}`, '자동심장충격기 도착: 패드 두 장을 붙이고, 기계가 모두 떨어지라고 말해요. 생명 시계는 2:30이에요');
  return wrap('#e0f2fe', `${floor('#d6d3d1')}
    <path d="M40 138 v-70 l90 -40 l90 40 v70" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M40 68 h180" stroke="${K}" stroke-width="2.5"/><path d="M118 48 h24 M130 36 v24" stroke="#dc2626" stroke-width="8"/>
    <rect x="62" y="86" width="44" height="30" rx="4" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M84 92 v18 M75 101 h18" stroke="#dc2626" stroke-width="5"/>
    <g transform="translate(118 92)"><path d="M0 0 h18 v6 h-5 v-3 h-13z" fill="#94a3b8" stroke="${K}" stroke-width="2"/><path d="M14 10 q3 6 0 10" stroke="#38bdf8" stroke-width="3" fill="none"/></g>
    <rect x="150" y="96" width="44" height="12" rx="6" fill="#ffe0c2" stroke="${K}" stroke-width="2.5"/><path d="M160 96 v12 M184 96 v12" stroke="#c08457" stroke-width="4"/>
    ${P('#0ea5e9', 'sad', 228, 74, .62)}${P('#dc2626', 'paper', 262, 70, .66)}
    ${watch(286, 40, '4:00', 1)}`, '응급 천막 지킴이: 구급함, 흐르는 물, 부목이 있는 천막에서 다친 사람을 돌봐요');
}

// 차분한 스킨(skin-pro)의 스테이지 그림: 어두운 모니터 판에 심장 리듬 선 하나(도형 만화 대신).
// q1 멈춘 심장(평평한 선), q2 가슴압박 파형, q3 떨리는 리듬 -> 충격 -> 회복, q4 안정된 리듬.
function cqQuestPro(id) {
  const W = 320, H = 180, mid = 104;
  const seg = [];
  let x = 14;
  const pt = (dx, y) => { x += dx; seg.push(`${x.toFixed(1)},${y.toFixed(1)}`); };
  seg.push(`${x},${mid}`);
  const beat = (a = 1) => { pt(10, mid); pt(4, mid - 4 * a); pt(4, mid); pt(5, mid); pt(3, mid + 6 * a); pt(4, mid - 46 * a); pt(4, mid + 14 * a); pt(4, mid); pt(10, mid); pt(6, mid - 8 * a); pt(8, mid); };
  if (id === 'q1') { for (let i = 0; i < 24; i++) pt(12, mid + Math.sin(i * 1.7) * 1.2); }
  else if (id === 'q2') { pt(16, mid); for (let i = 0; i < 9; i++) { pt(8, mid - 30); pt(8, mid + 4); pt(16, mid); } }
  else if (id === 'q3') { for (let i = 0; i < 12; i++) pt(7, mid + Math.sin(i * 2.3) * 12 + Math.cos(i * 5.1) * 6); pt(3, mid - 70); pt(3, mid + 40); pt(6, mid); pt(14, mid); beat(0.8); beat(0.8); }
  else { beat(); beat(); beat(); beat(); }
  const grid = [];
  for (let gx = 20; gx < W; gx += 20) grid.push(`<path d="M${gx} 0V${H}"/>`);
  for (let gy = 20; gy < H; gy += 20) grid.push(`<path d="M0 ${gy}H${W}"/>`);
  const label = { q1: '심장이 멈췄어요', q2: '가슴압박으로 피를 보내요', q3: '충격 뒤 리듬이 돌아와요', q4: '숨과 맥박이 돌아왔어요' }[id] || '';
  return `<svg class="cq-pro" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <rect width="${W}" height="${H}" fill="#12151a"/>
    <g stroke="#ffffff" stroke-opacity=".05" stroke-width="1">${grid.join('')}</g>
    <polyline points="${seg.join(' ')}" fill="none" stroke="#ea5a4c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>
    <text x="24" y="${H - 30}" fill="#ffffff" fill-opacity=".62" font-size="12" font-weight="600">${label}</text>
  </svg>`;
}

// 체험관 첫 화면: 가슴압박이 피를 돌게 하는 모습을 분당 110회 박자로 보여 줘요 (새 디자인에서만)
function cqHero(cover) {
  if (typeof ANAT !== 'object' || !cover) return;
  const box = document.createElement('figure');
  box.className = 'cpr-hero';
  box.innerHTML = '<div class="cpr-hero-c"></div><figcaption><b>가슴을 누르면 피가 돌아요</b><span>분당 100~120회, 약 5cm 깊이로 누를 때의 몸 안 모습</span></figcaption>';
  cover.parentNode.insertBefore(box, cover);
  const a = ANAT.make(box.querySelector('.cpr-hero-c'));
  if (!a) { box.remove(); return; }
  const rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (rm) { a.depth(0); return; }
  const t = setInterval(() => {
    if (!box.isConnected) { clearInterval(t); return; }
    a.depth(5.2); setTimeout(() => a.depth(0), 190);
  }, 545);
}
