// 안전·재난 대피관: 나는 우리 반 안전 지휘관. 재난 대비 훈련의 날 하루를 네 스테이지(점검·화재·지진·우리 집)로 지나요. 넷을 다 통과해야 배지예요.
// 근거: 소방청 화재 대피 요령("불나면 대피 먼저" 캠페인, 문손잡이는 손등으로), 행정안전부 지진 국민행동요령, 소방청 소화기 점검(압력계 초록, 안전핀).
// 모든 인물, 학교, 동네는 가상입니다.
HALLS.push({
  id: 'safety', title: '대피 작전 지도', topic: '안전교육·재난 대피 (화재·지진)', color: '#f59e0b', cs: '#b45309', mark: '대',
  genre: '안전 지휘관 훈련 일지: 4스테이지 11라운드 (점검, 화재, 지진, 우리 집)',
  summary: '우리 반 안전 지휘관이 되어 재난 대비 훈련의 날을 보내요. 점검 순찰, 연기 피해 대피 지도, 문손잡이 확인, 지진 대피, 비상 배낭 싸기까지.',
  concept: { e: '오늘 나는 우리 반 안전 지휘관이에요', m: '오늘 나는 재난 대비 훈련을 이끄는 우리 반 안전 지휘관이에요', h: '오늘 나는 재난 대비 훈련을 이끄는 우리 반 안전 지휘관이에요' },
  story: {
    e: '아침 점검부터 불 훈련, 지진 훈련, 그리고 저녁 우리 집 준비까지. 스테이지 네 개를 모두 통과하면 훈련 일지에 완료 도장 네 개가 찍히고 배지를 받아요.',
    m: '아침 점검 순찰부터 화재 대피 훈련, 지진 대피 훈련, 그리고 저녁 우리 집 대비까지. 스테이지 네 개를 모두 통과하면 훈련 일지에 완료 도장 네 개가 찍히고 배지를 받아요.',
    h: '아침 점검 순찰부터 화재 대피 훈련, 지진 대피 훈련, 그리고 저녁 우리 집 대비까지. 스테이지 네 개를 모두 통과하면 훈련 일지에 완료 도장 네 개가 찍히고 배지를 받아요. 아파트 화재와 가족 대피 계획 이야기도 나와요.',
  },
  go: '스테이지 1 시작',
  questPass: 0.6,
  // 스테이지 장면 그림. 그림 파일을 쓰려면 quest 항목에 img: 'img/safety/q1.jpg' 처럼 넣어요 (없으면 아래 SVG).
  questArt: id => sqQuestArt(id),
  quest: [
    { id: 'q1', tag: '점검', day: '아침 8:40', art: 'q1', title: '훈련 전 점검 순찰', what: '교실을 살피고 소화기, 방화문, 비상구를 점검해요',
      story: { e: '훈련 날 아침이에요. 안전 지휘관 완장을 차고 교실과 복도를 돌며 고칠 곳을 찾아요.', m: '훈련 날 아침, 안전 지휘관 완장을 찼어요. 불이 나기 전에 고칠 곳을 찾는 게 첫 임무예요.' },
      clear: '첫 도장! 고칠 곳을 찾아 알렸으니 이제 화재 대피 훈련이에요.',
      cards: [
        { t: '소화기 점검', b: '압력계 바늘이 초록 칸에 있는지, 안전핀이 꽂혀 있는지 봐요. 소화기 앞은 늘 비워 둬요.' },
        { t: '방화문과 비상구', b: '방화문은 늘 닫혀 있어야 연기를 막아요. 비상구 앞에는 물건을 두지 않고, 초록 유도등이 켜져 있는지 봐요.' },
      ], rounds: ['hunt', 'patrol'] },
    { id: 'q2', tag: '화재', day: '2교시 10:20', art: 'q2', title: '화재 대피 훈련', what: '불을 알리고, 연기를 피해 대피 길을 찾고, 문손잡이를 확인해요',
      story: { e: '비상벨이 울려요! 복도에 연기가 퍼지기 시작해요. 친구들과 함께 안전하게 나가요.', m: '"불이야!" 훈련 경보가 울려요. 과학실 쪽에서 연기가 퍼져요. 우리 반을 이끌고 안전한 계단으로 나가요.' },
      clear: '두 번째 도장! 알리고, 낮게, 안전한 길로 나왔어요.',
      cards: [
        { t: '불나면 대피 먼저', b: '"불이야!" 외치고 비상벨을 눌러요. 불이 났는지 확인하러 가지 말고 먼저 대피해요. 안전한 곳에 나온 뒤 119에 알려요.' },
        { t: '연기 속에서', b: '젖은 수건으로 코와 입을 막고 몸을 낮춰 벽을 짚으며 가요. 엘리베이터는 타지 않아요. 문손잡이는 손등으로 먼저 대 봐요.' },
      ], rounds: ['alarm', 'smoke', 'door'] },
    { id: 'q3', tag: '지진', day: '4교시 11:50', art: 'q3', title: '지진 대피 훈련', what: '흔들릴 때 몸을 지키고, 멈추면 넓은 곳으로 나가요. 하굣길 지진도 연습해요',
      story: { e: '이번엔 지진 훈련이에요. 교실이 흔들리면 어디로 갈지, 멈추면 어떻게 나갈지 연습해요.', m: '이번엔 지진 훈련이에요. 흔들릴 때와 멈춘 뒤 할 일이 달라요. 때를 맞춰 움직여요.' },
      clear: '세 번째 도장! 흔들릴 땐 지키고, 멈춘 뒤엔 넓은 곳으로 나왔어요.',
      cards: [
        { t: '흔들릴 때', b: '책상 아래로 들어가 책상 다리를 꼭 잡고 머리를 보호해요. 창가와 넘어질 물건에서 떨어져요.' },
        { t: '멈춘 뒤', b: '계단으로 질서 있게 운동장처럼 넓은 곳으로 가요. 가방으로 머리를 보호하고 건물, 담장, 간판에서 떨어져 걸어요.' },
      ], rounds: ['quake', 'street', 'timing'] },
    { id: 'q4', tag: '우리집', day: '저녁 7:00', art: 'q4', title: '우리 집과 동네 대비', what: '비상 배낭을 싸고, 가족이 만날 장소를 정하고, 마지막 결정을 해요',
      story: { e: '집에 왔어요. 오늘 배운 것을 가족에게 알려 주고, 우리 집 비상 배낭도 함께 싸요.', m: '학교 훈련은 끝났지만 재난은 집에서도 와요. 가족과 비상 배낭을 싸고 대피 계획을 세워요.' },
      clear: '네 번째 도장! 학교에서도 집에서도 미리 준비했어요.',
      cards: [
        { t: '비상 배낭', b: '물과 먹을거리 3일분, 손전등, 휴대용 라디오, 건전지, 구급약, 비상연락처를 챙겨 현관 가까이에 둬요.' },
        { t: '가족 대피 계획', b: '흩어졌을 때 만날 넓은 장소와 다른 지역에 사는 친척 연락처를 가족이 함께 정해 둬요.' },
      ], rounds: ['bag', 'town', 'decide'] },
  ],
  badge: '대피 작전 대장',
  help: ['119', '112'],
  cards: [
    { t: '불이야! 알리기', b: '불이나 연기를 보면 "불이야!" 크게 외치고 비상벨을 눌러요. 대피한 뒤 안전한 곳에서 119에 알려요.' },
    { t: '낮게, 입 막고', b: '연기는 위로 올라가요. 젖은 천이나 옷으로 코와 입을 막고 몸을 낮춰 벽을 짚으며 나가요.' },
    { t: '엘리베이터와 뜨거운 문', b: '불이 나면 엘리베이터는 타지 않고 계단으로 가요. 손잡이가 뜨거우면 열지 말고 다른 길로 가요.' },
    { t: '지진엔 몸 보호', b: '흔들릴 때는 책상 아래에서 머리를 보호해요. 흔들림이 멈추면 계단으로 운동장 같은 넓은 곳에 가요.' },
  ],
  stages: [
    { id: 'hunt', label: '교실 돋보기', title: '수업 전 교실 돋보기', what: '교실에서 불이 나면 위험해지는 곳을 시간 안에 찾아 눌러요. 엉뚱한 곳은 기회가 줄어요.',
      run(el, done, ctx) { safetyHunt(el, done, ctx); } },
    { id: 'patrol', label: '점검 순찰', title: '소화기·방화문·비상구 순찰', what: '점검할 곳이 하나씩 나와요. 정상이면 "정상", 고칠 게 있으면 "고쳐요"를 눌러요.',
      run(el, done, ctx) { sqPatrol(el, done, ctx); } },
    { id: 'alarm', label: '불이야', title: '교실로 연기가 들어와요', what: '불을 알리는 행동 세 가지를 누르고, 몸을 지키는 자세를 고르고, 119 신고를 연습해요.',
      run(el, done, ctx) { safetyAlarm(el, done, ctx); } },
    { id: 'smoke', label: '대피 지도', title: '연기를 피해 계단까지', what: '한 칸 움직일 때마다 연기가 퍼져요. 몸을 낮추고 입을 막은 뒤, 연기가 짙지 않은 길로 계단까지 가요.',
      run(el, done, ctx) { sqSmoke(el, done, ctx); } },
    { id: 'door', label: '문손잡이', title: '이 문, 열어도 될까?', what: '문마다 손등으로 손잡이를 먼저 대 보고, 열지 다른 길로 갈지 시간 안에 정해요.',
      run(el, done, ctx) { sqDoor(el, done, ctx); } },
    { id: 'quake', label: '지진', title: '흔들흔들, 지진 훈련', what: '흔들릴 때 몸을 지키고, 멈추면 운동장으로 나가 인원을 확인해요.',
      run(el, done, ctx) { safetyQuake(el, done, ctx); } },
    { id: 'street', label: '하굣길 지진', title: '하굣길에 흔들려요', what: '머리를 보호하고, 유리 건물, 간판, 담장을 피해 공원까지 걸어가요. 도중에 여진이 와요.',
      run(el, done, ctx) { sqStreet(el, done, ctx); } },
    { id: 'timing', label: '때 맞추기', title: '지금이 바로 그때!', what: '시간 막대가 흘러가요. 불과 지진 상황에서 알맞은 때에 알맞은 행동을 순서대로 눌러요.',
      run(el, done, ctx) { sfTime(el, done, ctx); } },
    { id: 'bag', label: '비상 배낭', title: '우리 집 비상 배낭 싸기', what: '배낭에 무게 칸이 정해져 있어요. 꼭 필요한 것만 골라 담아요.',
      run(el, done, ctx) { sqBag(el, done, ctx); } },
    { id: 'town', label: '만날 장소', title: '우리 동네 대피 계획', what: '동네 지도에서 가족이 만날 곳을 고르고, 비상연락 카드를 채우고, 불 끄는 순서를 익혀요.',
      run(el, done, ctx) { sqTown(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 불과 흔들림', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, SAFETY_DC); } },
  ],
  reflect: {
    e: '네 훈련(점검, 불, 지진, 우리 집) 가운데 하나를 골라요. 진짜로 그런 일이 생기면 내가 할 행동 한 가지와 그 까닭을 써 보세요.',
    m: '네 훈련 가운데 가장 헷갈렸던 순간 하나를 골라, 실제 우리 학교나 집에서는 어떻게 할지 까닭과 함께 써 보세요.',
    h: '네 훈련 가운데 하나를 근거로, 재난 때 "빨리"보다 "미리 준비와 질서"가 왜 중요한지 오늘 체험을 예로 들어 써 보세요.',
  },
});

function safetyAlarm(el, done, ctx) {
  if (typeof PV === "object" && typeof CPRO === "object" && CPRO.on()) return safetyAlarmPro(el, done, ctx);
  const acts = [
    { id: 'shout', n: '"불이야!" 외치기', ok: true, x: 18, y: 70, why: '큰 소리로 다른 사람에게 알려요' },
    { id: 'bell', n: '비상벨', ok: true, x: 20, y: 34, why: '화재경보 비상벨을 눌러 건물 전체에 알려요' },
    { id: 'tell', n: '선생님께 알리기', ok: true, x: 42, y: 80, why: '가까운 선생님께 바로 알려 함께 대피해요' },
    { id: 'bag', n: '가방 챙기기', ok: false, x: 70, y: 74, why: '물건보다 몸이 먼저예요. 그대로 두고 나가요' },
    { id: 'look', n: '복도 구경', ok: false, x: 72, y: 28, why: '연기 쪽으로 가면 위험해요' },
  ];
  const poses = [
    { id: 'low', n: '낮은 자세로', ok: true },
    { id: 'towel', n: '젖은 수건으로 코와 입 막기', ok: true },
    { id: 'run', n: '고개 들고 빨리 뛰기', ok: false },
    { id: 'push', n: '앞사람 밀며 먼저 나가기', ok: false },
  ];
  let got = 0, score = 0, phase = 1; const wrong = [], miss = new Set();
  const F = elFrame(el, `<div class="el-fit sf-class">
      <div class="sf-smoke" aria-hidden="true"></div>
      <div class="sf-door" aria-hidden="true"><span>복도</span></div>
      <div class="sf-board" aria-hidden="true">과학</div>
      <div class="sf-me">${person('#f59e0b')}<b>나</b></div>
      ${acts.map(a => `<button class="sf-act${a.id === 'bell' ? ' bell' : ''}" data-a="${a.id}" style="left:${a.x}%;top:${a.y}%">${esc(a.n)}</button>`).join('')}
      <div class="sf-pose" id="ps" hidden><b>몸을 지키는 자세 두 가지</b>${poses.map(p => `<button class="sf-pt" aria-pressed="false" data-p="${p.id}">${esc(p.n)}</button>`).join('')}</div>
    </div>`, elDots(3));
  F.say('연기가 들어와요! 불을 알리는 행동 세 가지를 눌러요');
  el.querySelectorAll('.sf-act').forEach(b => b.onclick = () => {
    if (phase !== 1 || b.disabled) return;
    const a = acts.find(x => x.id === b.dataset.a); b.disabled = true; b.classList.add(a.ok ? 'right' : 'miss'); buzz(a.ok);
    F.say(a.why, a.ok);
    if (a.ok) { got++; elFill(F, got); } else { wrong.push(a.id); miss.add('act'); }
    if (got >= 3) {
      score += Math.max(0, 3 - wrong.length);
      phase = 2;
      later(el, 1200, () => {
        el.querySelector('#ps').hidden = false;
        F.say('이제 복도로 나가요. 몸을 지키는 자세 두 가지를 골라 켜요');
        F.button('이 자세로 나가기', check);
      });
    }
  });
  el.querySelectorAll('.sf-pt').forEach(b => b.onclick = () => { if (phase === 2) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
  const check = () => {
    let good = 0, bad = 0;
    el.querySelectorAll('.sf-pt').forEach(b => {
      const p = poses.find(x => x.id === b.dataset.p), on = b.getAttribute('aria-pressed') === 'true';
      if (p.ok && on) good++; if (!p.ok && on) bad++;
    });
    if (good < 2 || bad) {
      buzz(false); if (!miss.has('pose')) wrong.push('pose'); miss.add('pose');
      F.say(bad ? '뛰거나 밀면 넘어지고 연기를 더 마셔요. 다시 골라요' : '두 가지를 모두 켜요', false);
      return;
    }
    phase = 3; F.act.innerHTML = '';
    if (!miss.has('pose')) score++;
    el.querySelector('.sf-me').classList.add('low'); buzz(true);
    F.say('연기층 아래에는 맑은 공기가 있어요. 낮게, 코와 입을 막고!', true);
    later(el, 1400, () => caseWave(F, { title: '119 신고 연습', skin: 'call', sub: '운동장처럼 안전한 곳에 나온 뒤 119에 신고해요. 상담 요원이 묻는 말에 답하고, 불 앞에서 할 일도 골라요.', say: '상담 요원의 질문에 알맞은 답을 골라요', cases: SAFETY_FIRE_CASES }, w => {
      wrong.push(...w.wrong); score += w.score;
      const max = 4 + w.max;
      F.say('');
      keyCard(F, {
        title: '불이 나면 먼저',
        points: [
          { i: '알리기', t: '"불이야!" 외치고 비상벨을 누르고 선생님께 알려요', miss: miss.has('act') },
          { i: '119', t: byLv({ e: '밖으로 나온 뒤 무슨 일인지, 어디인지, 갇힌 사람이 있는지 말해요. 119가 끊어도 된다고 할 때까지 기다려요', m: '대피한 뒤 안전한 곳에서 무슨 일, 정확한 위치, 갇힌 사람을 말하고 상담 요원이 끊으라 할 때까지 기다려요' }), miss: w.wrong.some(x => /^c/.test(x)) },
          { i: '몸 먼저', t: '가방과 물건은 두고 나가요', miss: wrong.includes('bag') },
          { i: '자세', t: '낮은 자세로, 젖은 수건 등으로 코와 입을 막아요', miss: miss.has('pose') },
        ],
        note: `점수 ${score} / ${max}`, next: '대피 지도로',
      }, () => done({ score, max, wrong, skipEnd: true }));
    }));
  };
}

function safetyQuake(el, done, ctx) {
  if (typeof PV === "object" && typeof CPRO === "object" && CPRO.on()) return safetyQuakePro(el, done, ctx);
  const spots = [
    { id: 'desk', n: '책상 아래', ok: true, x: 40, y: 64, why: '책상 아래로 들어가 책상 다리를 꼭 잡아요' },
    { id: 'win', n: '창가', ok: false, x: 82, y: 30, why: '창문 유리가 깨질 수 있어요. 창가에서 멀어져요' },
    { id: 'door', n: '문으로 뛰기', ok: false, x: 14, y: 40, why: '흔들리는 동안 뛰어나가면 넘어지고 다쳐요. 흔들림이 멈추면 나가요' },
    { id: 'shelf', n: '사물함 옆', ok: false, x: 70, y: 66, why: '사물함과 물건이 넘어질 수 있어요' },
  ];
  const names = lv() === 'e' ? ['민지', '서준', '하윤', '지우', '도현'] : ['민지', '서준', '하윤', '지우', '도현', '예린'];
  const gone = names[2];
  const home = lv() === 'h';
  let score = 0, max = 0, phase = 1, r = null; const wrong = [], miss = new Set();
  const F = elFrame(el, `<div class="el-fit sf-quake">
      <div class="sf-room" id="rm">
        <div class="sf-win" aria-hidden="true"></div><div class="sf-shelf" aria-hidden="true"></div><div class="sf-desks" aria-hidden="true"><i></i><i></i><i></i></div>
        ${spots.map(s => `<button class="sf-spot" data-s="${s.id}" style="left:${s.x}%;top:${s.y}%">${esc(s.n)}</button>`).join('')}
      </div>
      <div class="sf-field" id="fd" hidden></div>
    </div>`, '<span class="el-chip" id="tm">흔들림</span>');
  const rm = el.querySelector('#rm'), fd = el.querySelector('#fd');
  rm.classList.add('shaking');
  F.say('흔들려요! 어디로 가서 몸을 지킬까요?');
  r = ring(F.left, 8, () => { if (phase !== 1) return; wrong.push('late'); miss.add('cover'); max++; stopShake('시간이 지났어요. 흔들리면 바로 책상 아래로!'); });
  el.querySelectorAll('.sf-spot').forEach(b => b.onclick = () => {
    if (phase !== 1) return;
    const s = spots.find(x => x.id === b.dataset.s); buzz(s.ok);
    if (!s.ok) { b.classList.add('miss'); b.disabled = true; if (!miss.has('cover')) { miss.add('cover'); wrong.push(s.id); } F.say(s.why, false); return; }
    b.classList.add('right'); max++; if (!miss.has('cover')) score++;
    r && r.stop(); stopShake(s.why);
  });
  const stopShake = msg => {
    phase = 2; rm.classList.remove('shaking'); el.querySelector('#tm') && (el.querySelector('#tm').textContent = '멈춤');
    F.say(msg + '. 흔들림이 멈췄어요', !miss.has('cover'));
    later(el, 1500, route);
  };
  const route = () => {
    const opts = shuffle([
      { t: '계단으로, 질서를 지키며 운동장으로', ok: true, why: '흔들림이 멈추면 질서를 지키며 운동장으로 대피해요' },
      { t: '엘리베이터로 빨리 내려가기', ok: false, why: '지진 때 엘리베이터를 타면 위험해요. 계단으로 가요' },
      { t: '교실에 그대로 있기', ok: false, why: '흔들림이 멈추면 넓은 운동장으로 나가요' },
    ]);
    F.say('어떻게 나갈까요?');
    const box = document.createElement('div'); box.className = 'sf-dlg'; box.innerHTML = `<p><b>흔들림이 멈췄어요</b></p>${opts.map(o => `<button class="sf-pt" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('')}`;
    rm.appendChild(box);
    box.querySelectorAll('[data-t]').forEach(b => b.onclick = () => {
      const o = opts.find(z => z.t === b.dataset.t); buzz(o.ok);
      if (o.ok) { max++; if (!miss.has('route')) score++; box.remove(); F.say(o.why, true); later(el, 1300, field); }
      else { b.classList.add('miss'); b.disabled = true; if (!miss.has('route')) { miss.add('route'); wrong.push('route'); } F.say(o.why, false); }
    });
  };
  const field = () => {
    phase = 3; rm.hidden = true; fd.hidden = false;
    fd.innerHTML = `<div class="sf-grass"><div class="sf-line">${names.filter(n => n !== gone).map((n, k) => `<span class="sf-kid">${person(['#ef4444', '#3b82f6', '#22c55e', '#a855f7', '#f97316'][k % 5])}<b>${esc(n)}</b></span>`).join('')}</div>
      <div class="sf-tea">${person('#64748b', 'paper')}<b>담임 선생님</b></div></div>
      <div class="sf-list"><b>우리 모둠 명단</b>${names.map(n => `<button class="sf-name" data-n="${esc(n)}">${esc(n)}</button>`).join('')}</div>`;
    F.say('운동장에 모였어요. 명단과 줄을 비교해 없는 친구를 눌러요');
    let tried = false;
    fd.querySelectorAll('.sf-name').forEach(b => b.onclick = () => {
      if (phase !== 3) return;
      const ok = b.dataset.n === gone; buzz(ok);
      if (!ok) { b.classList.add('here'); if (!tried) { tried = true; wrong.push('count'); } F.say(`${b.dataset.n}는 줄에 있어요. 다시 찾아봐요`, false); return; }
      b.classList.add('miss'); phase = 4; max++; if (!tried) score++;
      F.say(`${gone}가 없어요! 어떻게 할까요?`);
      const box = document.createElement('div'); box.className = 'sf-dlg';
      const o2 = shuffle([{ t: '바로 선생님께 알린다', ok: true }, { t: '내가 건물로 다시 들어가 찾는다', ok: false }, { t: '곧 오겠지, 기다린다', ok: false }]);
      box.innerHTML = o2.map(o => `<button class="sf-pt" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
      fd.appendChild(box);
      let first = true;
      box.querySelectorAll('[data-t]').forEach(x => x.onclick = () => {
        const o = o2.find(z => z.t === x.dataset.t); buzz(o.ok);
        if (!o.ok) { x.classList.add('miss'); x.disabled = true; if (first) { first = false; wrong.push('tell'); miss.add('tell'); } F.say('다시 건물로 들어가면 나도 위험해요. 없는 친구는 선생님께 바로 알려요', false); return; }
        max++; if (first) score++;
        box.remove(); F.say('선생님이 소방관에게 바로 알렸어요. 찾는 일은 어른과 구조대가 해요', true);
        later(el, 1500, home ? homeDrill : wave);
      });
    });
  };
  const homeDrill = () => {
    phase = 5; fd.innerHTML = '';
    const steps = [{ id: 'tbl', n: '튼튼한 탁자 아래로' }, { id: 'gas', n: '흔들림이 멈추면 전기와 가스 차단' }, { id: 'out', n: '문을 열어 출구 확보 후 밖으로' }];
    const extra = [{ id: 'elv', n: '엘리베이터로 내려가기' }, { id: 'win2', n: '창문 열고 밖 내다보기' }];
    let k = 0, err = false;
    fd.innerHTML = `<div class="sf-home"><b>주말에 집에서 지진이 나면? 순서대로 눌러요</b>${shuffle([...steps, ...extra]).map(s => `<button class="sf-pt" data-h="${s.id}">${esc(s.n)}</button>`).join('')}<ol id="hs"></ol></div>`;
    F.say('집에서는 이렇게! 할 일을 순서대로 눌러요');
    fd.querySelectorAll('[data-h]').forEach(b => b.onclick = () => {
      const ok = b.dataset.h === steps[k].id; buzz(ok);
      if (!ok) { if (!err) { err = true; wrong.push('home'); miss.add('home'); } b.classList.add('shake-it'); F.say(extra.some(e => e.id === b.dataset.h) ? '그건 위험해요' : '순서가 달라요. 먼저 할 일을 생각해요', false); later(b, 500, () => b.classList.remove('shake-it')); return; }
      b.disabled = true; b.classList.add('right'); fd.querySelector('#hs').insertAdjacentHTML('beforeend', `<li>${esc(steps[k].n)}</li>`); k++;
      if (k >= steps.length) { max++; if (!err) score++; later(el, 900, wave); }
    });
  };
  const wave = () => {
    fd.innerHTML = ''; fd.hidden = true; rm.hidden = false;
    caseWave(F, { title: '흔들림 그다음', skin: 'note', sub: '학교 밖과 집, 엘리베이터에서 지진을 만나면? 알맞은 행동을 골라요.', cases: SAFETY_QUAKE_CASES }, w => {
      wrong.push(...w.wrong); score += w.score; max += w.max;
      if (w.wrong.length) miss.add('wave');
      end();
    });
  };
  const end = () => {
    F.say('');
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '침착한 대피 대장' }, { grade: 'A', title: '믿음직한 안전 요원' }, { grade: 'B', title: '훈련이 더 필요한 대원' }, { grade: 'C', title: '다시 해 볼 대피 훈련' }]);
    keyCard(F, {
      title: '지진이 나면',
      points: pickLv([
        { i: '흔들릴 때', t: '책상 아래로 들어가 책상 다리를 꼭 잡아요', miss: miss.has('cover') },
        { i: '멈추면', t: '계단으로, 질서를 지키며 운동장으로. 엘리베이터는 타지 않아요', miss: miss.has('route') },
        { i: '모이면', t: '인원을 확인하고 없는 친구는 선생님께 바로 알려요', miss: miss.has('tell') || wrong.includes('count') },
        { i: '집에서', t: '탁자 아래 → 멈추면 전기·가스 차단 → 문 열어 출구 확보', miss: miss.has('home'), lv: 'h' },
        { i: '밖에서', t: '가방으로 머리를 보호하고 건물, 간판, 유리창에서 떨어진 넓은 곳으로 가요', miss: miss.has('wave') },
      ]),
      note: `점수 ${score} / ${max}`, next: '다음 라운드로',
    }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
  };
}

// ---- 라운드를 늘린 부분: 교실 점검 돋보기, 결정의 순간 ----
function safetyHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#fffbeb"/><rect y="160" width="400" height="90" fill="#d6b48a"/><path d="M0 160h400" stroke="#92400e" stroke-width="3"/>
    <rect x="120" y="22" width="150" height="72" rx="4" fill="#166534" stroke="${K}" stroke-width="3"/><text x="195" y="56" text-anchor="middle" font-family="Jua" font-size="11" fill="#fff">수업 전 안전 점검</text><text x="195" y="74" text-anchor="middle" font-family="Jua" font-size="8" fill="#bbf7d0">위험한 곳 5곳을 찾아요</text>`;
  const O = [
    { id: 'exit', x: 8, y: 30, w: 96, h: 132, label: '뒷문 비상구', art: `<g><rect x="16" y="40" width="70" height="120" fill="#e2e8f0" stroke="${K}" stroke-width="3"/><rect x="26" y="26" width="50" height="14" rx="2" fill="#16a34a" stroke="${K}" stroke-width="2"/><text x="51" y="37" text-anchor="middle" font-family="Jua" font-size="8" fill="#fff">비상구</text>
      <rect x="12" y="104" width="44" height="34" fill="#c08457" stroke="${K}" stroke-width="2"/><rect x="40" y="120" width="44" height="40" fill="#d4a373" stroke="${K}" stroke-width="2"/><text x="50" y="100" text-anchor="middle" font-family="Jua" font-size="7" fill="${K}">상자로 막힘</text></g>` },
    { id: 'door', x: 296, y: 46, w: 96, h: 116, label: '복도 방화문', art: `<g><rect x="306" y="50" width="76" height="110" fill="#94a3b8" stroke="${K}" stroke-width="3"/><path d="M344 50v110" stroke="${K}" stroke-width="2"/><text x="344" y="66" text-anchor="middle" font-family="Jua" font-size="7.5" fill="#fff">방화문</text><path d="M346 160l20-10v10z" fill="#a16207" stroke="${K}" stroke-width="2"/><text x="344" y="146" text-anchor="middle" font-family="Jua" font-size="7" fill="#fff">고임목으로 열어 둠</text></g>` },
    { id: 'plug', x: 214, y: 186, w: 86, h: 56, label: '바닥 콘센트', art: `<g><rect x="220" y="208" width="60" height="16" rx="3" fill="#fff" stroke="${K}" stroke-width="2"/><rect x="250" y="196" width="40" height="14" rx="3" fill="#fff" stroke="${K}" stroke-width="2"/>${[0, 1, 2, 3].map(i => `<path d="M${228 + i * 14} 208q-4-14 ${4 - i * 6}-20" stroke="${K}" stroke-width="2" fill="none"/>`).join('')}<text x="258" y="238" text-anchor="middle" font-family="Jua" font-size="7" fill="${K}">문어발 콘센트</text></g>` },
    { id: 'ext', x: 108, y: 168, w: 92, h: 74, label: '교실 앞 소화기 자리', art: `<g><rect x="126" y="178" width="16" height="40" rx="5" fill="#dc2626" stroke="${K}" stroke-width="2"/><rect x="114" y="196" width="80" height="44" rx="3" fill="#a3e635" stroke="${K}" stroke-width="2"/><text x="154" y="222" text-anchor="middle" font-family="Jua" font-size="7.5" fill="${K}">체육복 가방 더미</text></g>` },
    { id: 'heater', x: 300, y: 172, w: 92, h: 70, label: '전열기', art: `<g><rect x="316" y="186" width="44" height="40" rx="6" fill="#fb923c" stroke="${K}" stroke-width="2.5"/><path d="M324 196h28M324 206h28M324 216h28" stroke="#fde68a" stroke-width="3"/><path d="M364 190h24l-4 30h-16z" fill="#f1f5f9" stroke="${K}" stroke-width="2"/><text x="350" y="182" text-anchor="middle" font-family="Jua" font-size="7" fill="${K}">옆에 젖은 옷 말리기</text></g>` },
    { id: 'sign', x: 120, y: 100, w: 70, h: 50, label: '대피 안내도', art: huSign(122, 102, 66, 46, '#dcfce7', [['대피 안내도', 7.5, '#166534'], ['→ 중앙 계단', 6.5], ['→ 운동장', 6.5]], { pin: '#16a34a' }) },
    { id: 'bell', x: 200, y: 104, w: 46, h: 46, label: '비상벨', art: `<g><rect x="206" y="110" width="34" height="34" rx="4" fill="#ef4444" stroke="${K}" stroke-width="2.5"/><circle cx="223" cy="127" r="8" fill="#fee2e2" stroke="${K}" stroke-width="2"/></g>` },
    { id: 'clock', x: 250, y: 104, w: 44, h: 44, label: '시계', art: `<g><circle cx="272" cy="126" r="17" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M272 114v12l8 5" stroke="${K}" stroke-width="2.5" fill="none"/></g>` },
  ];
  const P = (typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on()) ? sfpHuntArt() : null;
  const A = P ? huArt('원근으로 그린 교실. 뒷문, 방화문, 대피 안내도, 비상벨, 시계, 소화기, 콘센트, 전열기가 보여요', P.bg, P.O) : huArt('교실 안전 점검 그림', bg, O);
  if (P) A.scene = A.scene.replace('class="hu-art"', 'class="hu-art pv-hu" data-calm="1"');
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, noteTitle: '안전 점검 노트',
    targets: {
      exit: { n: '막힌 비상구', t: '비상구 앞에 물건을 두면 불이 났을 때 나갈 수 없어요.' },
      door: { n: '열어 둔 방화문', t: '방화문은 늘 닫혀 있어야 연기와 불을 막아요. 고임목은 치워요.' },
      plug: { n: '문어발 콘센트', t: '한 콘센트에 여러 개를 꽂으면 과열되어 불이 날 수 있어요.' },
      ext: { n: '가려진 소화기', t: '소화기는 바로 꺼낼 수 있게 앞을 비워 둬요.' },
      heater: { n: '전열기 옆 빨래', t: '전열기 가까이에 옷이나 종이를 두면 불이 붙을 수 있어요.' },
    },
    decoys: { sign: '대피 안내도는 꼭 있어야 하는 거예요.', bell: '비상벨은 제자리에 잘 있어요.', clock: '시계는 문제가 없어요.' },
    title: '교실 돋보기: 불나기 전에 고칠 곳',
    intro: '수업 전 교실을 점검해요. 불이 나면 위험해지는 곳 5곳을 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.',
    say: '위험한 곳을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '점검 순찰로',
  });
}

const SAFETY_DC = {
  scene: () => (typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on()) ? sdcScene() : null,
  bg: '#fffbeb', start: 'n1', steps: 5, timer: { e: 18, m: 13, h: 10 },
  meters: [{ id: 'fast', label: '빠른 판단', color: '#f59e0b' }, { id: 'safe', label: '안전', color: '#16a34a' }, { id: 'team', label: '함께 대피', color: '#0ea5e9' }],
  nodes: {
    n1: { who: '나', c: '#f59e0b', next: 'n2', text: '화장실에 갔다가 복도 끝에서 타는 냄새와 연기를 봤어요.',
      choices: [
        { t: '"불이야!" 크게 외치고 비상벨을 누른 뒤, 가까운 선생님께 알린다', tag: 'good', fx: { fast: 15, team: 10 }, res: '경보가 울리고 대피가 시작됐어요.', why: '먼저 알려야 모두가 빨리 대피할 수 있어요.' },
        { t: '어디서 나는지 확인하러 연기 쪽으로 간다', tag: 'bad', fx: { safe: -15 }, res: '연기를 마셔 콜록거렸어요.', why: '연기는 몇 번만 마셔도 위험해요. 다가가지 않아요.' },
        { t: '교실로 돌아가 친구에게만 조용히 말한다', tag: 'mid', fx: { fast: -10 }, res: '다른 반은 한참 뒤에 알았어요.', why: '큰 소리와 비상벨로 모두에게 알려요.' },
      ] },
    n2: { who: '친구', c: '#0ea5e9', next: 'n3', text: '친구가 "엘리베이터 타면 금방 내려가!" 하며 버튼을 눌러요.',
      choices: [
        { t: '"불날 땐 엘리베이터 안 돼. 계단으로 가자"며 손을 잡고 계단으로 간다', tag: 'good', fx: { safe: 15, team: 10 }, res: '둘 다 계단으로 안전하게 내려갔어요.', why: '불이 나면 엘리베이터가 멈추거나 연기가 들어올 수 있어요.' },
        { t: '친구는 두고 나 혼자 계단으로 간다', tag: 'mid', fx: { team: -10 }, res: '친구가 엘리베이터 앞에서 머뭇거렸어요.', why: '알면 함께 데려가요.' },
        { t: '같이 엘리베이터를 탄다', tag: 'bad', fx: { safe: -15 }, res: '엘리베이터가 층 사이에서 멈췄어요.', why: '불이 나면 엘리베이터는 타지 않아요.' },
      ] },
    n3: { who: '나', c: '#f59e0b', next: 'n4', text: '계단으로 가는 문 앞이에요. 손등을 대 보니 손잡이가 뜨거워요.',
      choices: [
        { t: '문을 열지 않고, 낮은 자세로 다른 계단으로 간다', tag: 'good', fx: { safe: 15, fast: 5 }, res: '반대쪽 계단으로 무사히 나왔어요.', why: '손잡이가 뜨거우면 문 너머에 불이 있어요. 다른 길로 가요.' },
        { t: '살짝 열어 확인한다', tag: 'bad', fx: { safe: -15 }, res: '뜨거운 연기가 확 밀려왔어요.', why: '뜨거운 문은 열지 않아요.' },
        { t: '문 앞에 서서 누가 오기를 기다린다', tag: 'mid', fx: { fast: -10 }, res: '연기가 점점 짙어졌어요.', why: '다른 대피 길을 바로 찾아요.' },
      ] },
    n4: { who: '급식실', c: '#64748b', next: 'n5', text: '다음 날 점심시간, 급식실이 흔들리기 시작해요. 식판이 미끄러져요.',
      choices: [
        { t: '식탁 아래로 들어가 머리를 보호하고, 흔들림이 멈추면 계단으로 운동장에 간다', tag: 'good', fx: { safe: 15, fast: 5 }, res: '떨어진 그릇에 다치지 않았어요.', why: '흔들릴 땐 몸을 보호하고, 멈추면 넓은 곳으로 대피해요.' },
        { t: '흔들리는 중에 출구로 뛰어간다', tag: 'bad', fx: { safe: -15 }, res: '넘어져 무릎을 다쳤어요.', why: '흔들리는 동안 뛰면 넘어지거나 물건에 맞아요.' },
        { t: '그 자리에 서서 휴대폰으로 찍는다', tag: 'bad', fx: { safe: -10, fast: -5 }, res: '조명이 흔들리며 떨어질 뻔했어요.', why: '촬영보다 몸 보호가 먼저예요.' },
      ] },
    n5: { who: '담임 선생님', c: '#16a34a', next: null, text: '운동장에 모였는데 짝 민서가 안 보여요.',
      choices: [
        { t: '바로 선생님께 "민서가 없어요"라고 알리고 내 자리에서 기다린다', tag: 'good', fx: { team: 15, safe: 10 }, res: '선생님이 구조대에 알려 민서를 찾았어요.', why: '인원 확인은 선생님이 하고, 찾는 일은 구조대가 해요.' },
        { t: '민서를 찾으러 건물로 다시 들어간다', tag: 'bad', fx: { safe: -15 }, res: '나까지 찾아야 하는 사람이 됐어요.', why: '대피한 뒤에는 절대 다시 들어가지 않아요.' },
        { t: '먼저 나갔겠지 하고 기다린다', tag: 'mid', fx: { team: -10 }, res: '민서를 찾는 데 시간이 오래 걸렸어요.', why: '없는 사람은 바로 알려야 해요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '대피 작전 대장', text: '알리고, 피하고, 함께 나왔어요.' },
    { min: 58, grade: 'A', title: '침착한 대피자', text: '대부분 잘 판단했어요. 헷갈린 장면을 다시 봐요.' },
    { min: 40, grade: 'B', title: '아슬아슬 대피', text: '위험한 선택이 있었어요.' },
    { min: 0, grade: 'C', title: '다시 하는 훈련', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '알리기', t: '"불이야!" 외치고 비상벨' },
    { i: '길 고르기', t: '엘리베이터 말고 계단, 뜨거운 문은 열지 않기' },
    { i: '모인 뒤', t: '없는 사람은 선생님께, 다시 들어가지 않기' },
  ],
};

// ---- 라운드마다 덧붙인 상황 카드 (상황 카드 몰아치기) ----
// 근거: 소방청·국민재난안전포털의 화재·지진 국민행동요령. 학교와 주소는 가상입니다.
const SAFETY_FIRE_CASES = [
  { id: 'c1', tag: '119 상담 요원', who: '"119입니다. 무슨 일이세요?"', q: '가장 먼저 무엇이라고 말할까요?', opts: [
    { t: '"가상중학교 3층 복도에 불이 났어요"', ok: true, why: '무슨 일이 어디에서 났는지부터 또박또박 말해야 출동이 빨라져요.' },
    { t: '"빨리요! 빨리 와 주세요!"', why: '급한 마음은 알지만 무슨 일인지, 어디인지 모르면 출동할 수 없어요.' },
    { t: '말없이 전화를 끊어요', why: '끊으면 다시 연락하느라 시간이 늦어져요.' },
  ] },
  { id: 'c2', tag: '119 상담 요원', who: '"정확한 위치가 어디예요?"', q: '학교 주소를 모르면 어떻게 할까요?', opts: [
    { t: '학교 이름과 근처 큰 건물이나 간판을 말해요', ok: true, why: '주소를 모르면 학교 이름, 근처의 큰 건물, 간판, 도로 이름처럼 찾기 쉬운 표시를 말해요.' },
    { t: '"학교요"라고만 말해요', why: '어느 학교인지 알 수 없어요.' },
    { t: '주소를 찾을 때까지 신고를 미뤄요', why: '신고는 미루지 않아요. 아는 만큼 바로 말해요.' },
  ] },
  { id: 'c3', tag: '119 상담 요원', who: '"다치거나 갇힌 사람이 있나요?"', q: '옆 반 친구가 아직 안 보여요.', opts: [
    { t: '"3층에 아직 못 나온 친구가 있는 것 같아요"', ok: true, why: '갇힌 사람이 있을 수 있다는 말은 구조에 아주 중요해요. 아는 대로 알려요.' },
    { t: '"잘 모르겠어요" 하고 끊어요', why: '확실하지 않아도 걱정되는 점을 말하면 구조대가 확인해요.' },
    { t: '친구를 찾으러 3층으로 다시 올라가요', why: '다시 들어가면 나도 위험해져요. 찾는 일은 구조대가 해요.' },
  ] },
  { id: 'c4', tag: '119 상담 요원', q: '할 말을 다 했어요. 전화는 언제 끊을까요?', opts: [
    { t: '상담 요원이 끊어도 된다고 할 때까지 기다려요', ok: true, why: '상담 요원이 더 물어보거나 안내할 수 있어요. 먼저 끊지 않아요.' },
    { t: '말을 다 했으니 바로 끊어요', why: '추가 질문이나 대피 안내를 놓칠 수 있어요.' },
    { t: '친구에게 전화기를 넘기고 뛰어가요', why: '전화는 상담 요원의 안내가 끝날 때까지 이어 가요.' },
  ] },
  { id: 'c5', tag: '불 앞에서', q: '내 옷소매에 불이 붙었어요!', lv: 'e', opts: [
    { t: '멈추고, 눕고, 얼굴을 가리고 굴러요', ok: true, why: '뛰면 불이 더 커져요. 그 자리에 멈춰 엎드려 얼굴을 손으로 가리고 굴러서 꺼요.' },
    { t: '물을 찾아 복도로 뛰어요', why: '뛰면 바람 때문에 불이 더 커져요.' },
    { t: '손으로 계속 털어요', why: '손을 다칠 수 있고 잘 꺼지지 않아요.' },
  ] },
  { id: 'c6', tag: '불 앞에서', q: '휴지통에서 작은 불이 났고 선생님이 소화기를 들었어요. 소화기 쓰는 순서는?', lv: 'mh', opts: [
    { t: '안전핀 뽑기 → 호스를 불 쪽으로 → 손잡이 꽉 쥐기 → 빗자루 쓸듯 뿌리기', ok: true, why: '소화기는 핀, 호스, 손잡이, 쓸기 순서예요. 불이 천장까지 번지면 끄지 말고 바로 대피해요.' },
    { t: '손잡이 쥐기 → 안전핀 뽑기 → 불꽃 끝에 뿌리기', why: '안전핀을 먼저 뽑아야 하고, 불꽃이 아니라 불의 뿌리 쪽을 향해 쓸듯 뿌려요.' },
    { t: '불이 커져도 끝까지 혼자 끄기', why: '불이 커지면 끄기보다 대피가 먼저예요.' },
  ] },
];
const SAFETY_ROUTE_CASES = [
  { id: 'r1', tag: '복도', q: '연기가 가득해서 앞이 잘 안 보여요.', opts: [
    { t: '한 손으로 벽을 짚고 낮은 자세로 출구 쪽으로 가요', ok: true, why: '연기 아래쪽 공기가 비교적 맑아요. 벽을 짚으면 방향을 잃지 않아요.' },
    { t: '숨을 참고 똑바로 서서 뛰어요', why: '연기는 위로 차올라요. 서서 뛰면 연기를 더 마시고 넘어져요.' },
    { t: '연기가 빠질 때까지 복도에서 기다려요', why: '연기는 빠지기보다 더 차올라요. 바로 출구로 가요.' },
  ] },
  { id: 'r2', tag: '천장 표지', q: '초록색 바탕에 달리는 사람 그림이 있는 표시등이 보여요. 무슨 뜻일까요?', opts: [
    { t: '비상구, 피난 방향을 알려 줘요', ok: true, why: '초록색 피난구 유도등은 밖으로 나가는 비상구와 방향을 알려 줘요. 연기 속에서도 잘 보이게 불이 켜져 있어요.' },
    { t: '들어가면 안 되는 곳이에요', why: '출입 금지 표시가 아니라 대피 길을 알려 주는 표시예요.' },
    { t: '화장실 위치예요', why: '화장실 표시가 아니에요.' },
  ] },
  { id: 'r3', tag: '계단', q: '계단에 친구들이 한꺼번에 몰렸어요.', opts: [
    { t: '밀지 않고 앞사람과 거리를 두며 걸어 내려가요', ok: true, why: '밀거나 뛰면 넘어져 더 큰 사고가 나요. 빠르게, 하지만 질서 있게 내려가요.' },
    { t: '앞사람을 밀어서 먼저 내려가요', why: '한 명이 넘어지면 뒤따르는 사람이 줄줄이 다쳐요.' },
    { t: '난간을 타고 미끄러져 내려가요', why: '떨어져 크게 다칠 수 있어요.' },
  ] },
  { id: 'r4', tag: '막힌 길', q: '아래층 계단까지 연기와 불로 막혔어요.', lv: 'mh', opts: [
    { t: '옥상이나 연기가 없는 방으로 가서 문을 닫고 문틈을 젖은 천으로 막은 뒤 119에 위치를 알려요', ok: true, why: '아래로 갈 수 없으면 연기를 막고 구조를 기다려요. 창문으로 옷을 흔들어 위치를 알리는 것도 도움이 돼요.' },
    { t: '연기를 뚫고 그대로 내려가요', why: '짙은 연기 속에서는 몇 번 숨만 쉬어도 쓰러질 수 있어요.' },
    { t: '창문에서 뛰어내려요', why: '높은 곳에서 뛰어내리면 크게 다쳐요. 구조를 기다려요.' },
  ] },
  { id: 'r4e', tag: '문 앞', q: '닫힌 문 너머로 나가야 해요. 문을 열기 전에?', lv: 'e', opts: [
    { t: '손등으로 문손잡이를 살짝 대 보고, 뜨거우면 열지 않아요', ok: true, why: '손잡이가 뜨거우면 문 너머에 불이 있을 수 있어요. 다른 길로 가요.' },
    { t: '세게 발로 차서 열어요', why: '문 너머에 불이 있으면 불길이 덮쳐 와요.' },
    { t: '문을 활짝 열고 고개를 내밀어요', why: '연기와 불이 한꺼번에 들어올 수 있어요.' },
  ] },
  { id: 'r5', tag: '운동장', q: '밖으로 나왔는데 휴대폰을 교실에 두고 왔어요.', opts: [
    { t: '다시 들어가지 않고 선생님 곁에서 기다려요', ok: true, why: '한번 나온 건물에는 다시 들어가지 않아요. 물건보다 생명이 먼저예요.' },
    { t: '얼른 뛰어가서 가져와요', why: '불은 몇 분 만에 크게 번져요. 다시 들어가면 갇힐 수 있어요.' },
    { t: '친구에게 대신 가져다 달라고 해요', why: '친구도 위험해져요.' },
  ] },
];
const SAFETY_QUAKE_CASES = [
  { id: 'q1', tag: '운동장으로', q: '흔들림이 멈췄어요. 운동장까지 걸어갈 때 머리 위가 걱정돼요.', opts: [
    { t: '가방이나 책으로 머리를 보호하고, 건물과 유리창에서 떨어져 걸어요', ok: true, why: '건물 벽, 유리창, 간판에서 물건이 떨어질 수 있어요. 머리를 보호하며 넓은 곳으로 가요.' },
    { t: '건물 벽에 바짝 붙어서 걸어요', why: '벽 가까이는 떨어지는 유리와 벽돌에 맞기 쉬워요.' },
    { t: '머리 보호는 필요 없어요', why: '흔들림이 멈춰도 떨어지는 물건이 있을 수 있어요.' },
  ] },
  { id: 'q2', tag: '하굣길', q: '길을 걷는데 땅이 흔들려요.', opts: [
    { t: '가방으로 머리를 보호하고 건물, 담장, 간판에서 떨어진 넓은 곳으로 가요', ok: true, why: '밖에서는 떨어지는 간판과 유리, 무너지는 담장이 위험해요. 공원이나 운동장 같은 넓은 곳으로 가요.' },
    { t: '가까운 건물 담장 밑에 웅크려요', why: '담장은 지진 때 무너지기 쉬워요.' },
    { t: '집까지 힘껏 뛰어가요', why: '흔들릴 때 뛰면 넘어지고, 길에서 물건에 맞을 수 있어요.' },
  ] },
  { id: 'q3', tag: '엘리베이터 안', q: '엘리베이터를 타고 있는데 흔들려요.', opts: [
    { t: '모든 층 버튼을 눌러 먼저 열리는 층에서 내린 뒤 계단으로 가요', ok: true, why: '지진 때 엘리베이터는 멈출 수 있어요. 가장 먼저 열리는 층에서 내려 계단을 써요. 갇히면 비상 버튼으로 구조를 요청해요.' },
    { t: '꼭대기 층까지 그대로 타고 가요', why: '도중에 멈춰 갇힐 수 있어요.' },
    { t: '문을 억지로 열고 뛰어내려요', why: '층과 층 사이에서 억지로 나오면 크게 다칠 수 있어요.' },
  ] },
  { id: 'q4', tag: '조금 뒤', q: '큰 흔들림이 끝나고 다들 교실로 돌아가자고 해요.', opts: [
    { t: '여진이 올 수 있으니 안내가 있을 때까지 넓은 곳에서 기다려요', ok: true, why: '큰 지진 뒤에는 작은 흔들림(여진)이 이어질 수 있어요. 건물 안전을 확인하고 안내가 나올 때까지 기다려요.' },
    { t: '멈췄으니 바로 교실로 들어가요', why: '여진으로 금 간 건물이 더 망가질 수 있어요.' },
    { t: '혼자 집으로 가요', why: '인원 확인이 안 되면 모두가 나를 찾느라 위험해져요.' },
  ] },
  { id: 'q5', tag: '소문', q: '단톡방에 "1시간 뒤 더 큰 지진 온대!"라는 글이 퍼져요.', lv: 'mh', opts: [
    { t: '재난문자, 라디오, 공공기관 안내를 확인하고 소문은 퍼뜨리지 않아요', ok: true, why: '지진은 언제 올지 정확히 예측할 수 없어요. 공식 안내를 따르고 확인되지 않은 소문은 나누지 않아요.' },
    { t: '친구들에게 빨리 전달해요', why: '근거 없는 소문은 공포와 혼란을 키워요.' },
    { t: '무서우니 집 안 장롱 속에 숨어요', why: '소문보다 공식 안내를 따르는 것이 먼저예요.' },
  ] },
];

// 때 맞추기 (타이밍). 소방청 소화기 사용법, 행정안전부 지진 행동요령을 바탕으로 한 가상 상황입니다.
function sfTime(el, done, ctx) {
  const ELEV = { id: 'elev', t: '엘리베이터 타기', why: '불이 나거나 땅이 흔들리면 엘리베이터는 타지 않아요' };
  timeRush(el, done, ctx, {
    cls: 'tm-safety', pop: '딱 그때!', scene: (typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on()) ? sfpTimeScene : null,
    rounds: [
      { lv: 'mh', tag: 'ext', who: '과학실, 쓰레기통', q: '쓰레기통에서 작은 불이 났어요. 불이 천장에 닿기 전이라면 소화기로 끌 수 있어요.',
        sec: { m: 12, h: 10 },
        segs: [{ id: 'small', a: 0, b: .7, t: '작은 불', tone: 'go' }, { id: 'big', a: .7, b: 1, t: '천장 가까이', tone: 'stop' }],
        acts: [
          { id: 'shout', t: '"불이야!" 외치기', why: '먼저 "불이야!" 외쳐 주변에 알려요' },
          { id: 'pin', t: '안전핀 뽑기', why: '안전핀은 이미 뽑았어요. 다음 순서를 해요' },
          { id: 'nozzle', t: '바람을 등지고 노즐을 불 쪽으로', why: '안전핀부터 뽑아야 소화기가 나와요' },
          { id: 'squeeze', t: '손잡이 꽉 쥐고 쓸듯이 뿌리기', why: '안전핀을 뽑고 노즐을 불 쪽으로 향한 다음 뿌려요' },
          ELEV,
        ],
        steps: [
          { act: 'shout', seg: ['small'], ok: '좋아요. 주변 사람들이 알았어요', when: '불이 커지면 끄지 말고 대피해요' },
          { act: 'pin', seg: ['small'], ok: '안전핀을 뽑았어요', when: '불이 천장 가까이 번지면 소화기 대신 대피해요' },
          { act: 'nozzle', seg: ['small'], ok: '노즐이 불 아래쪽을 향해요', when: '불이 천장 가까이 번지면 소화기 대신 대피해요' },
          { act: 'squeeze', seg: ['small'], ok: '작은 불을 껐어요! 선생님께 바로 알려요', when: '불이 천장 가까이 번지면 소화기 대신 대피해요' },
        ],
        late: '불이 천장 가까이 번졌어요. 이때는 끄지 말고 바로 대피해요' },
      { lv: 'e', tag: 'alarm', who: '3층 교실', q: '쓰레기통에서 연기가 나요. 연기가 퍼지기 전에 알려요.',
        sec: { e: 10 },
        segs: [{ id: 'early', a: 0, b: .7, t: '연기가 조금', tone: 'go' }, { id: 'late', a: .7, b: 1, t: '연기 가득', tone: 'stop' }],
        acts: [
          { id: 'shout', t: '"불이야!" 외치기', why: '먼저 "불이야!" 크게 외쳐요' },
          { id: 'bell', t: '비상벨 누르기', why: '"불이야!" 외친 다음 비상벨을 눌러요' },
          { id: 'hide', t: '책상 밑에 숨기', why: '불이 나면 숨지 말고 알리고 나가요' },
          ELEV,
        ],
        steps: [
          { act: 'shout', seg: ['early'], ok: '모두가 들었어요', when: '연기가 가득하기 전에 빨리 알려요' },
          { act: 'bell', seg: ['early'], ok: '학교 전체에 알렸어요!', when: '연기가 가득하기 전에 빨리 알려요' },
        ],
        late: '연기가 가득해졌어요. 알리기는 빠를수록 좋아요' },
      { tag: 'evac', who: '3층 복도', q: '불이 커져 천장까지 번졌어요. 연기가 복도를 채우기 전에 나가요.',
        sec: { e: 12, m: 10, h: 8.5 },
        segs: [{ id: 'now', a: 0, b: .65, t: '연기 위쪽', tone: 'go' }, { id: 'full', a: .65, b: 1, t: '연기 가득', tone: 'stop' }],
        acts: [
          { id: 'bell', t: '"불이야!" 외치고 비상벨 누르기', why: '먼저 "불이야!" 외치고 비상벨을 눌러요' },
          { id: 'low', t: '코와 입 막고 몸 낮추기', why: '알린 다음, 코와 입을 막고 몸을 낮춰요' },
          { id: 'stairs', t: '계단으로 대피하기', why: '알리고, 몸을 낮춘 다음 계단으로 나가요' },
          { id: 'ext', t: '소화기로 끄기', why: '불이 천장까지 번지면 끄지 말고 대피해요' },
          { id: 'bag', t: '가방 챙기기', why: '물건은 두고 몸만 빠져나가요' },
          ELEV,
        ],
        steps: [
          { act: 'bell', seg: ['now'], ok: '학교 전체에 알렸어요', when: '연기가 가득해지기 전에 빨리 움직여요' },
          { act: 'low', seg: ['now'], ok: '연기를 덜 마셔요', when: '연기가 가득해지기 전에 빨리 움직여요' },
          { act: 'stairs', seg: ['now'], ok: '계단으로 운동장까지 나갔어요!', when: '연기가 가득해지기 전에 빨리 움직여요' },
        ],
        late: '연기가 복도를 채웠어요. 불이 크면 망설이지 말고 바로 움직여요' },
      { tag: 'quake', who: '2층 교실, 지진', q: '교실이 흔들려요. 흔들리는 동안과 멈춘 다음에 할 일이 달라요.',
        sec: { e: 11.5, m: 9.5, h: 8 },
        segs: [{ id: 'shake', a: 0, b: .5, t: '흔들리는 중', tone: 'stop' }, { id: 'calm', a: .5, b: 1, t: '흔들림 멈춤', tone: 'go' }],
        acts: [
          { id: 'desk', t: '책상 아래 들어가 다리 꽉 잡기', why: '흔들릴 때는 책상 아래에서 머리를 지켜요' },
          { id: 'out', t: '머리 보호하며 계단으로 운동장 가기', why: '흔들림이 멈춘 다음에 밖으로 나가요' },
          { id: 'count', t: '운동장에서 반 친구들 확인', why: '운동장에 도착한 다음 인원을 확인해요' },
          { id: 'window', t: '창가로 가서 밖 보기', why: '창문 유리가 깨질 수 있어요. 창가에서 멀어져요' },
          ELEV,
        ],
        steps: [
          { act: 'desk', seg: ['shake'], ok: '책상 아래에서 머리를 지켰어요', when: '흔들림이 멈췄어요. 이제 책상에서 나와 운동장으로 가요' },
          { act: 'out', seg: ['calm'], ok: '흔들림이 멈춘 뒤 계단으로 나갔어요', when: '흔들리는 동안 움직이면 다쳐요. 멈출 때까지 기다려요' },
          { act: 'count', seg: ['calm'], ok: '모두 무사해요!', when: '흔들림이 멈춘 다음에 해요' },
        ],
        late: '시간이 지났어요. 흔들릴 땐 몸을 지키고, 멈추면 넓은 곳으로 가요' },
    ],
    title: '지금이 바로 그때!',
    intro: { e: '시간 막대 위로 표시가 움직여요. 지금 무엇을 해야 할지 보고, 알맞은 단추를 순서대로 눌러요. 틀리면 기회가 줄어요.', m: '시간 막대 위 표시가 움직여요. 초록 칸일 때 해야 할 행동을 순서대로 눌러요(숫자 키도 돼요). 때를 놓치거나 틀리면 기회가 줄어요.' },
    say: '알맞은 때에 알맞은 행동을 눌러요',
    key: {
      title: '때를 맞춘 행동',
      points: [
        { i: '소화기', t: '작은 불일 때만: 안전핀, 노즐, 손잡이 순서. 천장에 닿으면 대피', miss: 'ext', lv: 'mh' },
        { i: '알리기', t: '"불이야!" 외치고 비상벨을 눌러요', miss: 'alarm', lv: 'e' },
        { i: '대피', t: '알리고, 코와 입을 막고 몸을 낮춰 계단으로 나가요', miss: 'evac' },
        { i: '지진', t: '흔들릴 땐 책상 아래, 멈추면 계단으로 운동장', miss: 'quake' },
        { i: '엘리베이터', t: '불이 나도, 땅이 흔들려도 타지 않아요' },
      ],
    },
    next: '스테이지 결과로',
  });
}

// ==== 4스테이지 안전 지휘관 훈련: 새 라운드 (점검 순찰, 대피 지도, 문손잡이, 비상 배낭, 만날 장소) ====
// 근거: 소방청 소화기 점검(압력계 바늘 초록, 안전핀 고정), 소방청 화재 대피 요령(2024, 문손잡이는 손등으로, 엘리베이터 금지, 갇히면 위치 알리기),
// 행정안전부 지진 국민행동요령(넓은 곳으로, 담장·간판 주의), 구청 재난안전과 비상용품(3일분, 현관 가까이) 안내. 장소와 사람은 모두 가상입니다.

// 무대 위 고르기 상자. 처음에 맞히면 cb(true). 틀린 답은 까닭을 보이고 막아요.
function sqAsk(F, host, q, opts, cb) {
  const box = document.createElement('div'); box.className = 'sf-dlg sq-ask';
  const list = shuffle(opts); let first = true;
  box.innerHTML = `<p><b>${esc(q)}</b></p>${list.map((o, i) => `<button class="sf-pt" data-i="${i}">${esc(o.t)}</button>`).join('')}`;
  host.appendChild(box);
  box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const o = list[+b.dataset.i]; buzz(!!o.ok);
    if (!o.ok) { b.classList.add('miss'); b.disabled = true; first = false; F.say(o.why, false); return; }
    box.remove(); F.say(o.why, true); cb(first);
  });
  const f = box.querySelector('button'); if (f) f.focus({ preventScroll: true });
}

// 점검 순찰 그림: ext(소화기: g 바늘 'g'|'r', pin), fdoor(방화문: open), exit(비상구: box, lit), hyd(소화전: chair)
function sqPatrolArt(kind, st) {
  const K = '#1f1b4d';
  const wrap = inner => `<svg viewBox="0 0 200 150" class="sq-pv" aria-hidden="true"><rect width="200" height="150" fill="#f1f5f9"/><rect y="120" width="200" height="30" fill="#e2d3b5"/><path d="M0 120h200" stroke="${K}" stroke-width="2.5"/>${inner}</svg>`;
  const P = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1)).join(' ');
  const arc = (cx, cy, r, a0, a1, c) => `<path d="M${P(cx, cy, r, a0)} A${r} ${r} 0 0 1 ${P(cx, cy, r, a1)}" fill="none" stroke="${c}" stroke-width="7"/>`;
  if (kind === 'ext') {
    const ang = st.g === 'g' ? -90 : -150;
    return wrap(`<path d="M84 46 q-26 8 -22 52" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
      <rect x="76" y="44" width="44" height="76" rx="14" fill="#dc2626" stroke="${K}" stroke-width="3"/>
      <rect x="82" y="74" width="32" height="24" rx="3" fill="#fff" stroke="${K}" stroke-width="2"/><text x="98" y="90" text-anchor="middle" font-family="Jua" font-size="9" fill="${K}">소화기</text>
      <rect x="88" y="32" width="20" height="14" rx="2" fill="#94a3b8" stroke="${K}" stroke-width="2.5"/><path d="M106 34 l24 -10" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
      ${st.pin ? `<circle cx="116" cy="40" r="5.5" fill="none" stroke="#eab308" stroke-width="3"/><path d="M110 40 h-6" stroke="#eab308" stroke-width="3"/>` : `<circle cx="160" cy="114" r="5.5" fill="none" stroke="#eab308" stroke-width="3"/><path d="M154 114 h-8" stroke="#eab308" stroke-width="3"/><text x="160" y="104" text-anchor="middle" font-family="Jua" font-size="8" fill="${K}">빠진 핀</text>`}
      <circle cx="98" cy="58" r="6" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M104 56 L136 40" stroke="${K}" stroke-width="1.5" stroke-dasharray="3 2"/>
      <circle cx="160" cy="42" r="27" fill="#fff" stroke="${K}" stroke-width="3"/>${arc(160, 46, 18, -170, -118, '#ef4444')}${arc(160, 46, 18, -118, -62, '#22c55e')}${arc(160, 46, 18, -62, -10, '#ef4444')}
      <path d="M160 46 L${P(160, 46, 17, ang)}" stroke="${K}" stroke-width="3" stroke-linecap="round"/><circle cx="160" cy="46" r="3" fill="${K}"/><text x="160" y="62" text-anchor="middle" font-family="Jua" font-size="7.5" fill="${K}">압력계</text>`);
  }
  if (kind === 'fdoor') return wrap(`<rect x="52" y="14" width="96" height="106" fill="#cbd5e1" stroke="${K}" stroke-width="3"/>
    ${st.open ? `<rect x="58" y="20" width="84" height="100" fill="#334155"/><path d="M58 20 L30 8 L30 132 L58 120z" fill="#94a3b8" stroke="${K}" stroke-width="3"/><text x="44" y="70" text-anchor="middle" font-family="Jua" font-size="8" fill="#fff" transform="rotate(-90 44 70)">방화문</text>
      <path d="M58 120 l18 -10 v10z" fill="#a16207" stroke="${K}" stroke-width="2.5"/><text x="96" y="114" font-family="Jua" font-size="9" fill="#fde68a">고임목</text><path d="M120 40 q10 -14 22 -6 q8 -12 18 -2" fill="none" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>`
      : `<rect x="58" y="20" width="84" height="100" fill="#94a3b8" stroke="${K}" stroke-width="2.5"/><text x="100" y="44" text-anchor="middle" font-family="Jua" font-size="12" fill="#fff">방화문</text><rect x="126" y="66" width="6" height="22" rx="2" fill="${K}"/><text x="100" y="64" text-anchor="middle" font-family="Jua" font-size="8" fill="#e2e8f0">항상 닫아 두세요</text>`}`);
  if (kind === 'exit') return wrap(`<rect x="66" y="40" width="68" height="80" fill="#e2e8f0" stroke="${K}" stroke-width="3"/><path d="M100 40v80" stroke="${K}" stroke-width="2"/>
    <rect x="70" y="14" width="60" height="20" rx="3" fill="${st.lit ? '#16a34a' : '#64748b'}" stroke="${K}" stroke-width="2.5"/>${st.lit ? `<rect x="66" y="10" width="68" height="28" rx="5" fill="none" stroke="#86efac" stroke-width="3" opacity=".8"/>` : ''}
    <circle cx="84" cy="20" r="2.6" fill="#fff"/><path d="M84 23 l-2 6 l-3 3 M82 29 l4 3 M83 25 l4 1" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><text x="110" y="28" text-anchor="middle" font-family="Jua" font-size="10" fill="#fff">비상구</text>
    ${st.box ? `<rect x="54" y="84" width="44" height="36" fill="#c08457" stroke="${K}" stroke-width="2.5"/><rect x="92" y="94" width="46" height="26" fill="#d4a373" stroke="${K}" stroke-width="2.5"/><rect x="70" y="62" width="34" height="22" fill="#d4a373" stroke="${K}" stroke-width="2.5"/>` : ''}`);
  return wrap(`<rect x="64" y="26" width="72" height="88" rx="4" fill="#dc2626" stroke="${K}" stroke-width="3"/><rect x="72" y="34" width="56" height="20" rx="3" fill="#fff" stroke="${K}" stroke-width="2"/><text x="100" y="49" text-anchor="middle" font-family="Jua" font-size="11" fill="#dc2626">소화전</text>
    <circle cx="100" cy="82" r="16" fill="#fee2e2" stroke="${K}" stroke-width="2.5"/><circle cx="100" cy="82" r="6" fill="#dc2626" stroke="${K}" stroke-width="2"/>
    ${st.chair ? `<path d="M70 120 v-26 h40 v26 M70 94 v-22 M110 108 h12 v12" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/><rect x="66" y="90" width="48" height="8" rx="2" fill="#2563eb" stroke="${K}" stroke-width="2"/>` : ''}`);
}

// 스테이지 1. 점검 순찰: 점검할 곳이 하나씩 나와요. 정상이면 1, 고칠 게 있으면 2. 고칠 곳은 맞히면 고친 모습으로 바뀌어요.
function sqPatrol(el, done, ctx) {
  const items = shuffle(pickLv([
    { id: 'g-ok', kind: 'ext', st: { g: 'g', pin: 1 }, ok: true, n: '2층 복도 소화기', why: '압력계 바늘이 초록 칸에 있고 안전핀도 꽂혀 있어요. 정상이에요.' },
    { id: 'g-low', kind: 'ext', st: { g: 'r', pin: 1 }, fixed: { g: 'g', pin: 1 }, n: '과학실 앞 소화기', why: '압력계 바늘이 초록 칸 밖에 있어요. 선생님께 알려 바꿔 달라고 해요.' },
    { id: 'pin', kind: 'ext', st: { g: 'g', pin: 0 }, fixed: { g: 'g', pin: 1 }, n: '계단 옆 소화기', why: '안전핀이 빠져 있어요. 안전핀은 꽂혀 있어야 해요. 선생님께 알려요.', lv: 'mh' },
    { id: 'door-open', kind: 'fdoor', st: { open: 1 }, fixed: { open: 0 }, n: '계단 방화문', why: '고임목으로 열어 둔 방화문은 연기를 못 막아요. 고임목을 치우고 닫아요.' },
    { id: 'door-ok', kind: 'fdoor', st: { open: 0 }, ok: true, n: '복도 끝 방화문', why: '방화문이 닫혀 있어요. 불이 나면 연기와 불을 막아 줘요.' },
    { id: 'exit-box', kind: 'exit', st: { box: 1, lit: 1 }, fixed: { box: 0, lit: 1 }, n: '뒤쪽 비상구', why: '비상구 앞에 상자가 쌓여 있어요. 나가는 길은 늘 비워 둬요.' },
    { id: 'exit-dark', kind: 'exit', st: { box: 0, lit: 0 }, fixed: { box: 0, lit: 1 }, n: '1층 비상구 유도등', why: '초록 유도등이 꺼져 있어요. 연기 속에서 길을 알려 주는 등이라 선생님께 알려요.', lv: 'mh' },
    { id: 'exit-ok', kind: 'exit', st: { box: 0, lit: 1 }, ok: true, n: '중앙 계단 비상구', why: '길이 비어 있고 유도등이 켜져 있어요. 정상이에요.' },
    { id: 'hyd', kind: 'hyd', st: { chair: 1 }, fixed: { chair: 0 }, n: '복도 소화전', why: '소화전 문 앞을 막으면 불이 났을 때 바로 쓸 수 없어요. 의자를 치워요.', lv: 'mh' },
  ]));
  let i = 0, score = 0, busy = true; const wrong = [], miss = new Set();
  if (typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on()) return sqPatrolPro(el, done, ctx, items);
  const F = elFrame(el, `<div class="el-fit sq-patrol">
      <div class="sq-clip"><b class="sq-clip-h">안전 점검표</b><ol>${items.map((it, k) => `<li data-k="${k}"><span>${esc(it.n)}</span><i></i></li>`).join('')}</ol></div>
      <div class="sq-view"><p class="sq-vn" id="vn"></p><div class="sq-vart" id="va"></div><span class="sq-fixed" id="vf" hidden>고침</span>
        <div class="sq-vbtn"><button class="sq-ok" data-v="1"><b aria-hidden="true">1</b>정상</button><button class="sq-fix" data-v="0"><b aria-hidden="true">2</b>고쳐요</button></div></div>
    </div>`, `<span class="el-chip" id="pc">1 / ${items.length}</span>`);
  const show = () => {
    if (i >= items.length) return end();
    busy = false; const it = items[i];
    el.querySelector('#vn').textContent = it.n;
    el.querySelector('#va').innerHTML = sqPatrolArt(it.kind, it.st);
    el.querySelector('#vf').hidden = true;
    el.querySelectorAll('.sq-clip li').forEach((li, k) => li.classList.toggle('now', k === i));
    el.querySelector('#pc').textContent = `${i + 1} / ${items.length}`;
    el.querySelectorAll('.sq-vbtn button').forEach(b => b.disabled = false);
    F.say(i === 0 ? byLv({ e: '그림을 잘 보고 정상인지, 고칠 게 있는지 눌러요', m: '압력계, 안전핀, 문, 물건까지 자세히 보고 정해요' }) : '다음 점검 장소예요');
  };
  const pick = v => {
    if (busy || i >= items.length) return; busy = true;
    const it = items[i], ok = v === !!it.ok;
    el.querySelectorAll('.sq-vbtn button').forEach(b => b.disabled = true);
    const li = el.querySelector(`.sq-clip li[data-k="${i}"]`); li.classList.add(ok ? 'right' : 'miss'); li.querySelector('i').textContent = it.ok ? '정상' : '고침';
    buzz(ok);
    if (ok) score++; else { wrong.push(it.id); miss.add(it.kind); }
    if (!it.ok) { el.querySelector('#va').innerHTML = sqPatrolArt(it.kind, it.fixed); el.querySelector('#vf').hidden = false; }
    F.say((ok ? '맞아요. ' : '다시 봐요. ') + it.why, ok);
    i++; later(el, ok ? 1400 : 2600, show);
  };
  el.querySelectorAll('.sq-vbtn button').forEach(b => b.onclick = () => pick(b.dataset.v === '1'));
  const offKeys = arKeys(el, e => { const n = keyNum(e); if (n === 1 || n === 2) { e.preventDefault(); pick(n === 1); } });
  const end = () => {
    offKeys(); F.say('');
    keyCard(F, {
      title: '순찰에서 본 것',
      points: pickLv([
        { i: '소화기', t: byLv({ e: '압력계 바늘이 초록 칸에 있어야 해요. 앞을 비워 둬요', m: '압력계 바늘은 초록 칸, 안전핀은 꽂힌 채로. 앞은 늘 비워 둬요' }), miss: miss.has('ext') },
        { i: '방화문', t: '늘 닫혀 있어야 연기를 막아요. 고임목으로 열어 두지 않아요', miss: miss.has('fdoor') },
        { i: '비상구', t: '앞에 물건을 두지 않고, 초록 유도등이 켜져 있는지 봐요', miss: miss.has('exit') },
        { i: '소화전', t: '문 앞을 막지 않아요', miss: miss.has('hyd'), lv: 'mh' },
        { i: '알리기', t: '고장이나 막힌 곳을 보면 선생님께 바로 알려요' },
      ]),
      note: `점수 ${score} / ${items.length}`, next: '스테이지 결과로',
    }, () => done({ score, max: items.length, wrong, skipEnd: true }));
  };
  show();
}

// 스테이지 2. 대피 지도: 위에서 내려다본 3층 복도. 한 칸 움직일 때마다 과학실에서 연기가 퍼져요.
// 옅은 연기는 몸을 낮추고 입을 막아야 지나가고, 짙은 연기와 엘리베이터는 들어가지 않아요. 방향키로도 움직여요.
function sqSmoke(el, done, ctx) {
  const MAP = ['###M##F', '#......', 'S.#V##.', '....#..', '##....E'];
  const RN = MAP.length, CN = MAP[0].length, L = lv();
  const SP = { e: .55, m: .75, h: .9 }[L] || .75, GAP = { e: 4, m: 3.2, h: 3 }[L] || 3.2, BASE = 3.2, MAXT = 22;
  const at = (r, c) => (MAP[r] || '')[c];
  const open = (r, c) => { const t = at(r, c); return !!t && t !== '#' && t !== 'F'; };
  const key = (r, c) => r * CN + c;
  // 연기 거리: 과학실 문 앞(1,6)에서 복도를 따라 몇 칸인지. 문이 닫힌 엘리베이터와 우리 교실은 빼요.
  const D = {}, Q = [[1, 6]]; D[key(1, 6)] = 0;
  while (Q.length) {
    const [r, c] = Q.shift();
    [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dr, dc]) => {
      const nr = r + dr, nc = c + dc, t = at(nr, nc);
      if (!open(nr, nc) || t === 'V' || t === 'M' || D[key(nr, nc)] != null) return;
      D[key(nr, nc)] = D[key(r, c)] + 1; Q.push([nr, nc]);
    });
  }
  let pr = 0, pc = 3, t = 0, low = false, towel = false, prep = null, elev = false, over = false, moved = 0;
  const wrong = [];
  const lvAt = (r, c) => { const d = D[key(r, c)]; if (d == null) return 0; const f = BASE + SP * t; return d <= f - GAP ? 2 : d <= f ? 1 : 0; };
  const label = { M: '우리 반', S: '서쪽 계단', E: '동쪽 계단', V: '엘리베이터' };
  const cells = MAP.map((row, r) => [...row].map((ch, c) => ch === '#' ? '<div class="sq-wall" aria-hidden="true"></div>'
    : ch === 'F' ? '<div class="sq-cell sq-F"><b>과학실</b><span class="sq-flame" aria-hidden="true"></span></div>'
    : `<button class="sq-cell${ch !== '.' ? ' sq-' + ch : ''}" data-r="${r}" data-c="${c}" aria-label="${label[ch] || '복도'}">${label[ch] ? `<b>${label[ch]}</b>` : ''}</button>`).join('')).join('');
  const F = elFrame(el, `<div class="el-fit sq-smoke"><div class="sq-grid" style="--cols:${CN};--rows:${RN}">${cells}</div><div class="sq-me" id="me">${person('#f59e0b')}</div>
      <div class="sq-legend" aria-hidden="true"><span class="l1">옅은 연기</span><span class="l2">짙은 연기</span></div></div>`, '');
  const A = arcade(F, { lives: 3 });
  F.left.insertAdjacentHTML('beforeend', '<span class="el-chip" id="mv">이동 0</span>');
  F.act.innerHTML = '<button class="sq-tg" id="tLow" aria-pressed="false">몸 낮추기</button><button class="sq-tg" id="tTow" aria-pressed="false">젖은 수건</button>';
  if (typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on()) {
    const box = el.querySelector('.sq-smoke'); box.classList.add('pv-smk'); box.insertAdjacentHTML('afterbegin', sfpPlan(MAP));
    el.querySelector('#me').innerHTML = sfpTop();
    F.act.querySelectorAll('.sq-tg').forEach(b => b.classList.add('pv-op'));
  }
  const paint = () => {
    el.querySelectorAll('.sq-cell[data-r]').forEach(b => {
      const r = +b.dataset.r, c = +b.dataset.c, s = lvAt(r, c);
      b.classList.toggle('s1', s === 1); b.classList.toggle('s2', s === 2);
      b.classList.toggle('nb', !over && Math.abs(r - pr) + Math.abs(c - pc) === 1);
      b.classList.toggle('here', r === pr && c === pc);
      b.setAttribute('aria-label', `${label[at(r, c)] || '복도'}${s === 2 ? ', 짙은 연기' : s === 1 ? ', 옅은 연기' : ''}${r === pr && c === pc ? ', 내 위치' : ''}`);
    });
    const me = el.querySelector('#me'); me.style.left = ((pc + .5) / CN * 100) + '%'; me.style.top = ((pr + .5) / RN * 100) + '%';
    me.classList.toggle('low', low);
    el.querySelector('#mv').textContent = `이동 ${moved}`;
  };
  const tg = (id, set, msg) => { el.querySelector(id).onclick = e => { if (over) return; const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); set(on); paint(); F.say(on ? msg : '다시 풀었어요. 연기 속에서는 켜 둬요', on ? true : undefined); }; };
  tg('#tLow', v => { low = v; }, '몸을 낮췄어요. 연기는 위로 올라가서 아래쪽 공기가 비교적 맑아요');
  tg('#tTow', v => { towel = v; }, '젖은 수건으로 코와 입을 막았어요');
  const hurt = msg => { const l = A.miss(); F.say(msg, false); if (l <= 0 && !over) stuck('기회를 모두 썼어요'); };
  const trapped = () => [[1, 0], [-1, 0], [0, 1], [0, -1]].every(([dr, dc]) => { const r = pr + dr, c = pc + dc; return !open(r, c) || at(r, c) === 'V' || lvAt(r, c) === 2; });
  const move = (r, c) => {
    if (over) return;
    if (Math.abs(r - pr) + Math.abs(c - pc) !== 1) { F.say('바로 옆 칸만 갈 수 있어요', false); return; }
    if (!open(r, c)) return;
    const ch = at(r, c);
    if (ch === 'V') { if (!elev) { elev = true; wrong.push('elev'); } buzz(false); hurt('불이 나면 엘리베이터는 타지 않아요. 멈추거나 연기가 들어와 갇힐 수 있어요'); return; }
    const s = lvAt(r, c);
    if (s === 2) { if (!wrong.includes('dense')) wrong.push('dense'); buzz(false); hurt('짙은 연기예요! 들어가지 말고 다른 길을 찾아요'); return; }
    if (prep === null) { prep = low && towel; if (!prep) wrong.push('prep'); }
    pr = r; pc = c; t++; moved++;
    paint();
    if (s === 1 && !(low && towel)) { if (!wrong.includes('bare')) wrong.push('bare'); buzz(false); hurt('연기를 마셨어요! "몸 낮추기"와 "젖은 수건"을 켜고 움직여요'); if (over) return; }
    else buzz(true);
    if (ch === 'S' || ch === 'E') return arrive(ch);
    if (lvAt(pr, pc) === 2) { hurt('내가 있는 곳까지 연기가 짙어졌어요. 서둘러요'); if (over) return; }
    if (t >= MAXT) return stuck('너무 오래 걸려 연기가 복도를 가득 채웠어요');
    if (trapped()) return stuck('사방이 짙은 연기로 막혔어요');
    if (!(s === 1 && !(low && towel))) F.say(s === 1 ? '옅은 연기 속이에요. 낮게, 벽을 짚고 계속 가요' : ch === 'M' ? '교실로 돌아왔어요. 그사이 연기가 퍼져요' : '좋아요. 다음 칸을 골라요');
  };
  el.querySelectorAll('.sq-cell[data-r]').forEach(b => b.onclick = () => move(+b.dataset.r, +b.dataset.c));
  arKeys(el, e => { const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (d && !over) { e.preventDefault(); move(pr + d[0], pc + d[1]); } });
  const arrive = ch => {
    over = true; A.stop(); paint(); F.act.innerHTML = '';
    const west = ch === 'S';
    if (!west) wrong.push('east');
    F.say(west ? '서쪽 계단에 닿았어요! 낮은 자세 그대로 1층까지 내려가 운동장으로 가요' : '동쪽 계단에 닿았어요. 불과 가까운 쪽이라 연기가 차기 쉬워요. 불에서 먼 계단이 더 안전해요', west);
    later(el, 1600, () => wave(west ? 3 : 2));
  };
  const stuck = msg => {
    if (over) return; over = true; A.stop(); paint(); F.act.innerHTML = '';
    F.say(msg, false);
    later(el, 900, () => sqAsk(F, el.querySelector('.sq-smoke'), '더 나아갈 수 없어요. 어떻게 할까요?', [
      { t: '연기가 없는 방에 들어가 문을 닫고, 문틈을 젖은 천으로 막은 뒤 119에 내 위치를 알려요', ok: true, why: '아래로 갈 수 없으면 연기를 막고 위치를 알려 구조를 기다려요. 창밖으로 옷을 흔들어 알릴 수도 있어요' },
      { t: '창문에서 뛰어내려요', why: '뛰어내리면 크게 다쳐요. 위치를 알리고 구조를 기다려요' },
      { t: '숨을 참고 짙은 연기 속을 달려요', why: '짙은 연기는 몇 번만 마셔도 쓰러질 수 있어요' },
    ], first => { if (!first) wrong.push('rescue'); wave(first ? 1 : 0); }));
  };
  const wave = base => {
    const sc0 = base + A.lives + (prep ? 1 : 0) + (elev ? 0 : 1), max0 = 8;
    F.say('');
    caseWave(F, { title: '대피하는 동안', skin: 'paper', sub: '밖으로 나가는 길에 생기는 일이에요. 알맞은 행동을 골라요.', cases: SAFETY_ROUTE_CASES.filter(c => c.id !== 'r1' && c.id !== 'r4e') }, w => {
      wrong.push(...w.wrong);
      const score = sc0 + w.score, max = max0 + w.max;
      keyCard(F, {
        title: '연기 속 대피 길',
        points: [
          { i: '먼저 자세', t: '나가기 전에 몸을 낮추고 젖은 수건으로 코와 입을 막아요', miss: wrong.includes('prep') || wrong.includes('bare') },
          { i: '길 고르기', t: '짙은 연기와 불에서 먼 계단으로. 엘리베이터는 절대 타지 않아요', miss: wrong.includes('elev') || wrong.includes('east') || wrong.includes('dense') },
          { i: '막히면', t: '연기 없는 방에서 문을 닫고 문틈을 막은 뒤 119에 위치를 알려요', miss: wrong.includes('rescue') || w.wrong.includes('r4') },
          { i: '나온 뒤', t: '초록 유도등을 따라 질서 있게, 나온 뒤엔 다시 들어가지 않아요', miss: w.wrong.some(x => /^r[235]$/.test(x)) },
        ],
        note: `점수 ${score} / ${max} · ${moved}번 이동`, next: '문손잡이 확인으로',
      }, () => done({ score, max, wrong, skipEnd: true }));
    });
  };
  paint();
  F.say('과학실에 불이 났어요! "몸 낮추기"와 "젖은 수건"을 먼저 켜고, 옆 칸을 눌러 계단까지 가요. 한 칸 갈 때마다 연기가 퍼져요');
}

// 문 그림. rev 이면 손잡이 온도를 보여 줘요.
function sqDoorArt(d, rev) {
  if (typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on()) return sfpDoorArt(d, rev);
  const K = '#1f1b4d', hot = rev && d.hot;
  return `<svg viewBox="0 0 160 190" class="sq-dsvg" aria-hidden="true"><rect width="160" height="190" fill="#e2e8f0"/><rect y="172" width="160" height="18" fill="#cbd5e1"/><path d="M0 172h160" stroke="${K}" stroke-width="2.5"/>
    <rect x="30" y="16" width="100" height="156" fill="${K}"/><rect x="36" y="22" width="88" height="148" fill="${d.fire ? '#94a3b8' : '#c08457'}" stroke="${K}" stroke-width="2.5"/>
    ${d.fire ? '<text x="80" y="50" text-anchor="middle" font-family="Jua" font-size="12" fill="#fff">방화문</text>' : '<rect x="48" y="34" width="64" height="40" rx="3" fill="#bae6fd" stroke="#1f1b4d" stroke-width="2"/>'}
    ${hot ? '<path d="M50 96 q6 -8 0 -16 M70 92 q6 -8 0 -16 M90 96 q6 -8 0 -16" stroke="#f97316" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="108" cy="104" r="16" fill="#fb923c" opacity=".55"/>' : ''}
    <rect x="98" y="100" width="22" height="7" rx="3.5" fill="${hot ? '#ef4444' : rev ? '#60a5fa' : '#facc15'}" stroke="${K}" stroke-width="2"/><circle cx="102" cy="103.5" r="5" fill="${hot ? '#ef4444' : rev ? '#60a5fa' : '#facc15'}" stroke="${K}" stroke-width="2"/>
    <rect x="36" y="168" width="88" height="4" fill="#0f172a"/>
    ${d.smoke ? '<g fill="#64748b" opacity=".8"><ellipse cx="52" cy="168" rx="14" ry="6"/><ellipse cx="80" cy="164" rx="18" ry="7"/><ellipse cx="110" cy="168" rx="14" ry="6"/><ellipse cx="66" cy="156" rx="10" ry="5" opacity=".7"/><ellipse cx="96" cy="152" rx="11" ry="5" opacity=".6"/></g>' : ''}
  </svg>`;
}

// 스테이지 2. 문손잡이: 문마다 먼저 손등으로 손잡이를 대 보고(1단계), 열지 다른 길로 갈지 정해요(2단계). 시간 막대가 다 줄면 기회가 줄어요. 키보드 1·2.
function sqDoor(el, done, ctx) {
  const list = shuffle(pickLv([
    { id: 'd1', n: '교실 뒷문', hot: 0, smoke: 0 },
    { id: 'd2', n: '동쪽 계단 문', hot: 1, smoke: 0 },
    { id: 'd3', n: '음악실 문', hot: 0, smoke: 1 },
    { id: 'd4', n: '서쪽 계단 방화문', hot: 0, smoke: 0, fire: 1 },
    { id: 'd5', n: '과학실 문', hot: 1, smoke: 1 },
    { id: 'd6', n: '도서실 문', hot: 0, smoke: 0, lv: 'mh' },
    { id: 'd7', n: '화장실 문', hot: 1, smoke: 0, lv: 'mh' },
  ]));
  const SEC = byLv({ e: 14, m: 10, h: 8 });
  let i = 0, ph = 0, score = 0, ended = false, cur = []; const wrong = [], miss = new Set();
  const F = elFrame(el, `<div class="el-fit sq-doors"><div class="sq-dwrap"><p class="sq-dn" id="dn"></p><div class="sq-door" id="dr"></div>
      <div class="sq-therm" id="th" hidden><i></i><b></b></div></div><div class="sq-dbtn" id="db"></div></div>`, '');
  const A = arcade(F, { lives: 3 });
  F.left.insertAdjacentHTML('beforeend', `<span class="el-chip" id="dc">문 1 / ${list.length}</span>`);
  const PRO2 = typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on();
  if (PRO2) { const db = el.querySelector('#db'); db.className = 'pv-pick pv-c2'; el.querySelector('.sq-doors').classList.add('pv-dr'); F.st.querySelector('.el-bar').insertBefore(db, F.act); }
  const btns = arr => {
    cur = arr; const db = el.querySelector('#db');
    db.innerHTML = arr.map((b, k) => PRO2 ? `<button class="pv-op" data-k="${k}"><span>${k + 1} · ${esc(b.t)}</span></button>` : `<button class="sq-db" data-k="${k}"><b aria-hidden="true">${k + 1}</b>${esc(b.t)}</button>`).join('');
    db.querySelectorAll('button').forEach(x => x.onclick = () => { const f = cur[+x.dataset.k]; if (f) f.fn(); });
  };
  const clear = () => { cur = []; el.querySelector('#db').innerHTML = ''; };
  arKeys(el, e => { const n = keyNum(e); if (n && cur[n - 1] && !ended) { e.preventDefault(); cur[n - 1].fn(); } });
  const reveal = d => {
    el.querySelector('#dr').innerHTML = sqDoorArt(d, true);
    const th = el.querySelector('#th'); th.hidden = false; th.className = 'sq-therm ' + (d.hot ? 'hot' : 'cool'); th.querySelector('b').textContent = d.hot ? '뜨거워요' : '차가워요';
  };
  const show = () => {
    if (ended) return;
    if (i >= list.length) return end();
    const d = list[i]; ph = 1;
    el.querySelector('#dn').textContent = d.n;
    el.querySelector('#dr').className = 'sq-door';
    el.querySelector('#dr').innerHTML = sqDoorArt(d, false);
    el.querySelector('#th').hidden = true;
    el.querySelector('#dc').textContent = `문 ${i + 1} / ${list.length}`;
    F.say('문을 열기 전에 먼저 어떻게 할까요?');
    btns(shuffle([{ t: '손등으로 손잡이를 살짝 대 보기', fn: () => check(true) }, { t: '손바닥으로 손잡이를 꽉 잡고 열기', fn: () => check(false) }]));
    A.timer(SEC, timeout);
  };
  const check = good => {
    if (ph !== 1) return; ph = 2; const d = list[i];
    reveal(d);
    if (!good) {
      wrong.push('palm'); miss.add('palm');
      if (d.hot) { buzz(false); A.stop(); clear(); return burn('앗, 뜨거워요! 손바닥을 데었어요. 손잡이는 손등으로 먼저 살짝 대 봐요'); }
      buzz(false); F.say('이번엔 괜찮았지만, 손잡이는 손등으로 먼저 대 봐요. 이제 정해요', false);
    } else { score++; buzz(true); F.say(d.hot ? '손잡이가 뜨거워요! 이제 정해요' : d.smoke ? '손잡이는 차가워요. 그런데 문틈을 봐요! 이제 정해요' : '손잡이가 차가워요. 문틈도 살피고 정해요', true); }
    btns(shuffle([{ t: '조심히 열고 지나가기', fn: () => pass(true) }, { t: '열지 않고 다른 길로 가기', fn: () => pass(false) }]));
  };
  const pass = open => {
    if (ph !== 2) return; ph = 3; A.stop(); clear();
    const d = list[i], bad = !!(d.hot || d.smoke), ok = open !== bad;
    if (ok) {
      score++; A.hit(); buzz(true);
      el.querySelector('#dr').classList.add(open ? 'sq-opened' : 'sq-skip');
      F.say(open ? (d.fire ? '안전해요. 지나간 뒤 방화문은 다시 닫혀 있어야 연기를 막아요' : '문 너머가 안전해요. 조심히 지나가요') : d.hot ? '맞아요. 손잡이가 뜨거우면 문 너머에 불이 있을 수 있어요' : '맞아요. 문틈으로 연기가 새어 나오면 그쪽은 연기가 차 있어요', true);
      return next(1500);
    }
    wrong.push(d.id); buzz(false);
    if (open) {
      miss.add(d.hot ? 'hot' : 'smoke');
      const l = A.miss();
      F.say(d.hot ? '문을 열자 뜨거운 연기와 불길이 밀려와요! 뜨거운 문은 열지 않아요' : '문을 열자 연기가 쏟아져 들어와요! 문틈 연기도 위험 신호예요', false);
      if (l <= 0) return gameOver();
    } else { miss.add('skip'); A.soft(); F.say('이 문은 손잡이도 차갑고 연기도 없어요. 안전한 길을 놓치면 대피가 늦어져요', false); }
    next(2600);
  };
  const next = n => { i++; later(el, n, show); };
  const burn = msg => { ph = 3; const l = A.miss(); F.say(msg, false); if (l <= 0) return gameOver(); next(2600); };
  const timeout = () => {
    if (ph === 3 || ended) return; ph = 3; clear();
    wrong.push('slow'); miss.add('slow'); reveal(list[i]);
    const l = A.miss(); F.say('망설이는 사이 연기가 짙어졌어요. 확인하고 빨리 정해요', false);
    if (l <= 0) return gameOver();
    next(2400);
  };
  const gameOver = () => { ended = true; A.stop(); clear(); F.say('기회를 모두 썼어요. 남은 문은 다시 도전에서 연습해요', false); later(el, 1700, end); };
  const end = () => {
    ended = true; clear(); F.say('');
    const max = list.length * 2;
    keyCard(F, {
      title: '문 앞에서',
      points: [
        { i: '손등으로', t: '문을 열기 전에 손등으로 손잡이를 살짝 대 봐요', miss: miss.has('palm') },
        { i: '뜨거우면', t: '문 너머에 불이 있을 수 있어요. 열지 말고 다른 길로', miss: miss.has('hot') },
        { i: '문틈 연기', t: '손잡이가 차가워도 문틈으로 연기가 나오면 열지 않아요', miss: miss.has('smoke') },
        { i: '빠르게', t: '차갑고 연기가 없으면 조심히 열고 지나가요. 망설이면 연기가 차요', miss: miss.has('skip') || miss.has('slow') },
      ],
      note: `점수 ${score} / ${max}`, next: '스테이지 결과로',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
  startPad(F, '이 문, 열어도 될까?', byLv({ e: '문이 하나씩 나와요. 먼저 손등으로 손잡이를 대 보고, 열지 다른 길로 갈지 골라요.', m: '문이 하나씩 나와요. 시간 막대가 줄기 전에 손잡이를 확인하고, 열지 다른 길로 갈지 정해요. 숫자 키 1, 2도 돼요.' }), show);
}

// 비상 배낭 물건 그림 (작은 아이콘)
function sqIcon(id) {
  const K = '#1f1b4d', s = (inner, c = '#fff') => `<svg viewBox="0 0 48 48" class="sq-ic" aria-hidden="true"><rect x="2" y="2" width="44" height="44" rx="10" fill="${c}"/>${inner}</svg>`;
  const I = {
    water: s(`<rect x="17" y="12" width="14" height="28" rx="5" fill="#7dd3fc" stroke="${K}" stroke-width="2.5"/><rect x="20" y="7" width="8" height="6" rx="1.5" fill="#2563eb" stroke="${K}" stroke-width="2"/><path d="M17 22h14" stroke="#fff" stroke-width="2"/>`, '#e0f2fe'),
    food: s(`<rect x="10" y="18" width="16" height="20" rx="2" fill="#fbbf24" stroke="${K}" stroke-width="2.5"/><path d="M10 24h16" stroke="${K}" stroke-width="2"/><rect x="26" y="14" width="13" height="24" rx="2" fill="#fde68a" stroke="${K}" stroke-width="2.5"/><circle cx="30" cy="20" r="1.4" fill="${K}"/><circle cx="35" cy="26" r="1.4" fill="${K}"/><circle cx="30" cy="31" r="1.4" fill="${K}"/>`, '#fef3c7'),
    light: s(`<rect x="10" y="20" width="20" height="9" rx="3" fill="#475569" stroke="${K}" stroke-width="2.5"/><path d="M30 18 l8 -4 v20 l-8 -4z" fill="#facc15" stroke="${K}" stroke-width="2.5"/><path d="M40 20 l4 -2 M40 28 l4 2" stroke="#eab308" stroke-width="2.5"/>`, '#f1f5f9'),
    radio: s(`<rect x="8" y="16" width="32" height="22" rx="4" fill="#f97316" stroke="${K}" stroke-width="2.5"/><circle cx="18" cy="27" r="6" fill="#fff" stroke="${K}" stroke-width="2"/><rect x="27" y="21" width="9" height="4" rx="1" fill="#fff" stroke="${K}" stroke-width="1.5"/><path d="M14 16 l14 -9" stroke="${K}" stroke-width="2.5"/>`, '#ffedd5'),
    aid: s(`<rect x="9" y="14" width="30" height="24" rx="4" fill="#fff" stroke="${K}" stroke-width="2.5"/><rect x="19" y="10" width="10" height="5" rx="1.5" fill="none" stroke="${K}" stroke-width="2"/><path d="M24 19v14M17 26h14" stroke="#ef4444" stroke-width="5"/>`, '#fee2e2'),
    batt: s(`<rect x="9" y="17" width="26" height="14" rx="3" fill="#22c55e" stroke="${K}" stroke-width="2.5"/><rect x="35" y="21" width="4" height="6" rx="1" fill="${K}"/><path d="M20 20 l-3 5 h6 l-3 5" stroke="#fff" stroke-width="2" fill="none"/>`, '#dcfce7'),
    card: s(`<rect x="8" y="13" width="32" height="22" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M13 20h16M13 25h20M13 30h12" stroke="#94a3b8" stroke-width="2.2"/><circle cx="34" cy="19" r="2.5" fill="#ef4444"/>`, '#ede9fe'),
    whistle: s(`<path d="M10 22 h20 a8 8 0 1 1 -8 8 h-12z" fill="#facc15" stroke="${K}" stroke-width="2.5"/><circle cx="30" cy="30" r="3" fill="#fff" stroke="${K}" stroke-width="1.5"/><path d="M10 22 l-3 -6" stroke="${K}" stroke-width="2"/>`, '#fef9c3'),
    mask: s(`<path d="M12 18 q12 -6 24 0 v10 q-12 10 -24 0z" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M12 20 q-6 2 -4 8 M36 20 q6 2 4 8" stroke="${K}" stroke-width="2" fill="none"/><path d="M16 22h16M16 26h16" stroke="#cbd5e1" stroke-width="1.8"/>`, '#e0f2fe'),
    blanket: s(`<path d="M10 14 h28 l-4 22 h-20z" fill="#cbd5e1" stroke="${K}" stroke-width="2.5"/><path d="M14 20 l20 4 M13 27 l21 4" stroke="#fff" stroke-width="2"/>`, '#f8fafc'),
    clothes: s(`<path d="M16 12 l-8 6 l4 6 l4 -2 v16 h16 v-16 l4 2 l4 -6 l-8 -6 q-4 4 -8 0z" fill="#60a5fa" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`, '#dbeafe'),
    copy: s(`<rect x="12" y="9" width="22" height="30" rx="2" fill="#fff" stroke="${K}" stroke-width="2.5"/><rect x="16" y="13" width="22" height="28" rx="2" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M20 21h13M20 26h13M20 31h9" stroke="#94a3b8" stroke-width="2"/>`, '#f1f5f9'),
    meds: s(`<rect x="13" y="16" width="22" height="22" rx="4" fill="#fff" stroke="${K}" stroke-width="2.5"/><rect x="11" y="10" width="26" height="7" rx="2" fill="#a855f7" stroke="${K}" stroke-width="2.5"/><path d="M19 27h10" stroke="#a855f7" stroke-width="4" stroke-linecap="round"/>`, '#f3e8ff'),
    game: s(`<rect x="7" y="16" width="34" height="18" rx="8" fill="#334155" stroke="${K}" stroke-width="2.5"/><path d="M15 21v8M11 25h8" stroke="#fff" stroke-width="2.5"/><circle cx="31" cy="23" r="2" fill="#f87171"/><circle cx="35" cy="27" r="2" fill="#60a5fa"/>`, '#e2e8f0'),
    pot: s(`<path d="M9 20 h30 v12 q0 6 -6 6 h-18 q-6 0 -6 -6z" fill="#94a3b8" stroke="${K}" stroke-width="2.5"/><path d="M5 22h4M39 22h4" stroke="${K}" stroke-width="3"/><path d="M16 20 q8 -8 16 0" fill="#cbd5e1" stroke="${K}" stroke-width="2.5"/>`, '#f1f5f9'),
    doll: s(`<circle cx="24" cy="28" r="11" fill="#d4a373" stroke="${K}" stroke-width="2.5"/><circle cx="15" cy="15" r="5" fill="#d4a373" stroke="${K}" stroke-width="2.5"/><circle cx="33" cy="15" r="5" fill="#d4a373" stroke="${K}" stroke-width="2.5"/><circle cx="24" cy="18" r="8" fill="#d4a373" stroke="${K}" stroke-width="2.5"/><circle cx="21" cy="17" r="1.3" fill="${K}"/><circle cx="27" cy="17" r="1.3" fill="${K}"/>`, '#fef3c7'),
    glass: s(`<path d="M20 8 h8 v8 q6 4 6 10 v14 h-20 v-14 q0 -6 6 -10z" fill="#86efac" stroke="${K}" stroke-width="2.5" opacity=".9"/><path d="M19 26 h10" stroke="#fff" stroke-width="2"/>`, '#dcfce7'),
    laptop: s(`<rect x="11" y="12" width="26" height="18" rx="2" fill="#93c5fd" stroke="${K}" stroke-width="2.5"/><path d="M6 34 h36 l-3 4 h-30z" fill="#94a3b8" stroke="${K}" stroke-width="2.5"/>`, '#e0f2fe'),
    books: s(`<rect x="9" y="30" width="30" height="7" rx="1.5" fill="#ef4444" stroke="${K}" stroke-width="2.2"/><rect x="11" y="23" width="28" height="7" rx="1.5" fill="#3b82f6" stroke="${K}" stroke-width="2.2"/><rect x="9" y="16" width="27" height="7" rx="1.5" fill="#22c55e" stroke="${K}" stroke-width="2.2"/>`, '#f1f5f9'),
    sack: `<svg viewBox="0 0 80 80" class="sq-sackart" aria-hidden="true"><path d="M26 18 q14 -14 28 0" fill="none" stroke="${K}" stroke-width="4"/><path d="M14 30 q0 -12 14 -12 h24 q14 0 14 12 v34 q0 8 -8 8 h-36 q-8 0 -8 -8z" fill="#f97316" stroke="${K}" stroke-width="3.5"/><rect x="24" y="40" width="32" height="20" rx="5" fill="#fdba74" stroke="${K}" stroke-width="3"/><path d="M24 48h32" stroke="${K}" stroke-width="2.5"/><text x="40" y="34" text-anchor="middle" font-family="Jua" font-size="9" fill="#fff">비상</text></svg>`,
  };
  return I[id] || s('');
}

// 스테이지 4. 비상 배낭: 배낭에 무게 칸이 정해져 있어요. 물건을 눌러 넣고 빼요. 꼭 필요한 것만 담으면 딱 맞아요.
function sqBag(el, done, ctx) {
  const items = pickLv([
    { id: 'water', n: '생수', w: 3, ok: true },
    { id: 'food', n: '비상식량', w: 2, ok: true },
    { id: 'light', n: '손전등', w: 1, ok: true },
    { id: 'radio', n: '휴대용 라디오', w: 1, ok: true },
    { id: 'aid', n: '구급약', w: 1, ok: true },
    { id: 'batt', n: '건전지·보조배터리', w: 1, ok: true },
    { id: 'card', n: '비상연락처 카드', w: 1, ok: true },
    { id: 'whistle', n: '호루라기', w: 1, ok: true, lv: 'mh' },
    { id: 'mask', n: '마스크', w: 1, ok: true, lv: 'mh' },
    { id: 'blanket', n: '은박 담요', w: 1, ok: true, lv: 'mh' },
    { id: 'clothes', n: '여벌 옷·양말', w: 2, ok: true, lv: 'h' },
    { id: 'meds', n: '평소 먹는 약', w: 1, ok: true, lv: 'h' },
    { id: 'copy', n: '중요 서류 사본', w: 1, ok: true, lv: 'h' },
    { id: 'game', n: '게임기', w: 2, why: '게임기는 재난 때 꼭 필요한 물건이 아니에요' },
    { id: 'pot', n: '큰 냄비', w: 4, why: '큰 냄비는 무겁고 자리만 차지해요' },
    { id: 'doll', n: '커다란 인형', w: 3, why: '큰 인형은 무거워요. 아끼는 물건은 작고 가벼운 것 하나면 충분해요', lv: 'e' },
    { id: 'glass', n: '유리병 음료', w: 3, why: '유리병은 깨질 수 있고 무거워요. 물은 생수로 챙겨요' },
    { id: 'laptop', n: '노트북', w: 3, why: '노트북은 무겁고 꼭 필요하지 않아요', lv: 'mh' },
    { id: 'books', n: '참고서 묶음', w: 3, why: '책 묶음은 무겁고 재난 때 쓰지 않아요', lv: 'mh' },
  ]);
  const ess = items.filter(x => x.ok), cap = ess.reduce((a, x) => a + x.w, 0) + 1;
  if (typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on()) return sqBagPro(el, done, ctx, items, ess, cap);
  const inBag = new Set(); let finished = false; const wrong = [];
  const used = () => [...inBag].reduce((a, id) => a + items.find(x => x.id === id).w, 0);
  const F = elFrame(el, `<div class="el-fit sq-bag">
      <div class="sq-shelf">${shuffle(items).map(x => `<button class="sq-item" data-id="${x.id}" aria-pressed="false" aria-label="${esc(x.n)}, 무게 ${x.w}">${sqIcon(x.id)}<b>${esc(x.n)}</b><span class="sq-w" aria-hidden="true">${'<i></i>'.repeat(x.w)}</span></button>`).join('')}</div>
      <div class="sq-pack">${sqIcon('sack')}<p class="sq-bl" id="bl">비어 있어요</p><div class="sq-cap"><span>무게</span><div class="sq-cells" id="bc">${'<i></i>'.repeat(cap)}</div><em id="bn">0 / ${cap}</em></div></div>
    </div>`, '<span class="el-chip">눌러서 넣고 빼요</span>');
  const upd = () => {
    const u = used();
    el.querySelectorAll('#bc i').forEach((c, k) => c.classList.toggle('on', k < u));
    el.querySelector('#bn').textContent = `${u} / ${cap}`;
    el.querySelector('#bl').textContent = inBag.size ? `${inBag.size}개 담았어요` : '비어 있어요';
    if (finished) return;
    F.act.innerHTML = '';
    if (inBag.size) F.button('배낭 다 쌌어요', check);
  };
  el.querySelectorAll('.sq-item').forEach(b => b.onclick = () => {
    if (finished) return;
    const x = items.find(z => z.id === b.dataset.id);
    if (inBag.has(x.id)) { inBag.delete(x.id); b.setAttribute('aria-pressed', 'false'); F.say(`뺐어요: ${x.n}`); }
    else {
      if (used() + x.w > cap) { buzz(false); F.say('배낭이 너무 무거워요. 꼭 필요하지 않은 것을 빼요', false); b.classList.remove('sq-nope'); void b.offsetWidth; b.classList.add('sq-nope'); return; }
      inBag.add(x.id); b.setAttribute('aria-pressed', 'true'); SFX.card(); F.say(`넣었어요: ${x.n}`);
    }
    upd();
  });
  const check = () => {
    if (finished) return; finished = true; F.act.innerHTML = '';
    const got = ess.filter(x => inBag.has(x.id)), lack = ess.filter(x => !inBag.has(x.id)), junk = items.filter(x => !x.ok && inBag.has(x.id));
    lack.forEach(x => wrong.push('no-' + x.id)); junk.forEach(x => wrong.push('junk-' + x.id));
    el.querySelectorAll('.sq-item').forEach(b => { const x = items.find(z => z.id === b.dataset.id); b.disabled = true; if (x.ok && inBag.has(x.id)) b.classList.add('right'); else if (x.ok) b.classList.add('sq-need'); else if (inBag.has(x.id)) b.classList.add('miss'); });
    let score = Math.max(0, got.length - junk.length);
    const perfect = !junk.length && !lack.length;
    F.say(perfect ? '꼭 필요한 것만 딱 맞게 담았어요!' : junk.length ? junk[0].why : `빠진 것: ${lack.map(x => x.n).join(', ')}`, perfect);
    later(el, junk.length || lack.length ? 2600 : 1500, () => sqAsk(F, el.querySelector('.sq-bag'), '다 싼 배낭은 어디에 둘까요?', [
      { t: '현관 가까이, 바로 들고 나갈 수 있는 곳', ok: true, why: '급할 때 바로 들고 나가도록 현관처럼 가지고 나가기 쉬운 곳에 둬요' },
      { t: '옷장 맨 안쪽 깊은 곳', why: '급할 때 꺼내기 어려워요. 가지고 나가기 쉬운 곳에 둬요' },
      { t: '지하 창고', why: '재난 때 가지러 가기 어렵고 위험할 수 있어요' },
    ], first => {
      if (first) score++; else wrong.push('place');
      const max = ess.length + 1, has = id => !lack.some(x => x.id === id);
      F.say('');
      keyCard(F, {
        title: '우리 집 비상 배낭',
        points: pickLv([
          { i: '물·먹을거리', t: '물과 바로 먹을 수 있는 음식, 3일(72시간)분', miss: !has('water') || !has('food') },
          { i: '빛과 소식', t: '손전등, 휴대용 라디오, 건전지와 보조배터리', miss: !has('light') || !has('radio') || !has('batt') },
          { i: '몸과 연락', t: byLv({ e: '구급약과 비상연락처 카드', m: '구급약, 비상연락처 카드, 호루라기, 마스크, 은박 담요', h: '구급약과 평소 먹는 약, 비상연락처, 호루라기, 중요 서류 사본' }), miss: lack.some(x => !['water', 'food', 'light', 'radio', 'batt'].includes(x.id)) },
          { i: '빼요', t: '게임기, 큰 냄비처럼 무겁고 꼭 필요하지 않은 것', miss: junk.length > 0 },
          { i: '두는 곳', t: '현관처럼 들고 나가기 쉬운 곳에, 가족 수만큼', miss: !first },
        ]),
        note: `점수 ${score} / ${max}`, next: '다음 라운드로',
      }, () => done({ score, max, wrong, skipEnd: true }));
    }));
  };
  upd();
  F.say(`배낭 무게는 ${cap}칸까지예요. 재난 때 꼭 필요한 것을 눌러 담아요`);
}

// 동네 지도 그림
function sqTownArt() {
  const K = '#1f1b4d';
  return `<svg viewBox="0 0 400 250" class="sq-map" role="img" aria-label="우리 동네 지도"><rect width="400" height="250" fill="#e7e5e4"/>
    <path d="M0 124 h400 M200 0 v250" stroke="#a8a29e" stroke-width="22"/><path d="M0 124 h400 M200 0 v250" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>
    <rect x="14" y="12" width="128" height="96" rx="10" fill="#86efac" stroke="${K}" stroke-width="3"/>${[[40, 40], [70, 70], [110, 38], [118, 84]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11" fill="#22c55e" stroke="${K}" stroke-width="2.5"/><rect x="${x - 2}" y="${y + 9}" width="4" height="8" fill="#92400e"/>`).join('')}
    <rect x="154" y="10" width="34" height="100" fill="#d6d3d1"/><path d="M154 14 v94" stroke="#78716c" stroke-width="9"/>${[0, 1, 2, 3, 4].map(k => `<path d="M150 ${20 + k * 18} h8" stroke="${K}" stroke-width="1.5"/>`).join('')}
    <rect x="212" y="12" width="172" height="96" fill="#fde68a" stroke="${K}" stroke-width="3"/>${[0, 1, 2].map(k => `<rect x="${222 + k * 54}" y="22" width="46" height="18" rx="3" fill="${['#f472b6', '#60a5fa', '#f97316'][k]}" stroke="${K}" stroke-width="2.5"/><rect x="${226 + k * 54}" y="52" width="38" height="46" fill="#bae6fd" stroke="${K}" stroke-width="2"/>`).join('')}
    <rect x="14" y="140" width="108" height="98" fill="#d6d3d1" stroke="${K}" stroke-width="3"/><path d="M38 238 v-42 h60 v42" fill="#57534e" stroke="${K}" stroke-width="3"/><path d="M44 206 h48 M44 216 h48 M44 226 h48" stroke="#a8a29e" stroke-width="3"/><text x="68" y="168" text-anchor="middle" font-family="Jua" font-size="13" fill="${K}">지하상가</text>
    <rect x="132" y="140" width="56" height="98" fill="#bfdbfe" stroke="${K}" stroke-width="3"/>${[0, 1, 2, 3].map(k => `<path d="M132 ${160 + k * 20} h56" stroke="#fff" stroke-width="2"/>`).join('')}<path d="M160 140 v98" stroke="#fff" stroke-width="2"/>
    <rect x="212" y="140" width="172" height="98" rx="8" fill="#fcd34d" stroke="${K}" stroke-width="3"/><rect x="232" y="158" width="132" height="62" rx="30" fill="none" stroke="#fff" stroke-width="3"/><rect x="342" y="146" width="34" height="22" fill="#fff" stroke="${K}" stroke-width="2"/>
    <g transform="translate(176 104)"><path d="M0 14 l24 -18 l24 18 v20 h-48z" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="18" y="20" width="12" height="14" fill="#f97316" stroke="${K}" stroke-width="2"/></g>
  </svg>`;
}

// 스테이지 4. 만날 장소: 동네 지도에서 가족이 만날 곳 두 곳을 고르고, 비상연락 카드를 채우고, 불 끄는 순서를 익혀요.
function sqTown(el, done, ctx) {
  const spots = pickLv([
    { id: 'park', n: '넓은 공원', ok: true, x: 3.5, y: 5, w: 32, h: 38, why: '건물과 떨어진 넓은 곳이라 만나기 좋아요' },
    { id: 'wall', n: '담장 옆길', x: 37.5, y: 4, w: 10, h: 40, why: '지진 때 담장이 무너질 수 있어요. 담장 옆은 피해요' },
    { id: 'sign', n: '간판 많은 상가 앞', x: 53, y: 5, w: 43, h: 38, why: '간판과 유리창이 떨어질 수 있어요' },
    { id: 'under', n: '지하상가', x: 3.5, y: 56, w: 27, h: 39, why: '지하나 건물 안보다 바깥의 넓은 곳이 만나기 좋아요' },
    { id: 'glass', n: '유리 건물 앞', x: 33, y: 56, w: 14, h: 39, why: '깨진 유리가 떨어질 수 있어요', lv: 'mh' },
    { id: 'field', n: '학교 운동장', ok: true, x: 53, y: 56, w: 43, h: 39, why: '넓고 가족 모두가 아는 곳이라 만나기 좋아요' },
  ]);
  const card = pickLv([
    { id: 'fam', t: '가족 휴대폰 번호', ok: true },
    { id: 'far', t: '다른 지역에 사는 친척 번호', ok: true, lv: 'mh' },
    { id: 'meet', t: '만날 장소', ok: true },
    { id: 'emg', t: '119 · 112', ok: true },
    { id: 'pw', t: '휴대폰 잠금 비밀번호' },
    { id: 'game', t: '게임 아이디와 비밀번호' },
    { id: 'door', t: '우리 집 현관 비밀번호', lv: 'mh' },
  ]);
  const kid = lv() === 'e';
  const steps = [{ id: 'pin', t: '안전핀 뽑기' }, { id: 'aim', t: '호스를 불 쪽으로 향하기' }, { id: 'grip', t: '손잡이를 꽉 쥐기' }, { id: 'sweep', t: '빗자루로 쓸듯이 뿌리기' }];
  let s1 = 0, bad1 = 0, got = 0, s2 = 0, s3 = 0, ph = 1; const wrong = [], miss = new Set(), picked = [];
  const PRO3 = typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on();
  const F = elFrame(el, `<div class="el-fit sq-town${PRO3 ? ' pv-town' : ''}">${PRO3 ? sfpTownArt() : sqTownArt()}
      ${spots.map(p => `<button class="sq-spot" data-id="${p.id}" style="left:${p.x}%;top:${p.y}%;width:${p.w}%;height:${p.h}%"><b>${esc(p.n)}</b></button>`).join('')}
      <span class="sq-home" aria-hidden="true">우리 집</span>
      <div class="sq-panel" id="pn" hidden></div></div>`, elDots(2));
  F.say('지진이 나서 가족이 흩어졌어요. 다시 만날 장소로 알맞은 곳 두 곳을 눌러요');
  el.querySelectorAll('.sq-spot').forEach(b => b.onclick = () => {
    if (ph !== 1 || b.disabled) return;
    const p = spots.find(x => x.id === b.dataset.id); b.disabled = true; buzz(!!p.ok);
    if (p.ok) { got++; picked.push(p.n); b.classList.add('right'); elFill(F, got); F.say(p.why, true); if (got >= 2) { ph = 0; later(el, 1300, cardPhase); } }
    else { bad1++; wrong.push(p.id); miss.add('meet'); b.classList.add('miss'); F.say(p.why, false); }
  });
  const pn = el.querySelector('#pn');
  if (PRO3) { pn.classList.add('pv-pn'); F.st.querySelector('.el-bar').insertBefore(pn, F.act); }
  const cardPhase = () => {
    ph = 2; s1 = Math.max(0, 2 - bad1);
    F.left.innerHTML = '<span class="el-chip">비상연락 카드</span>';
    pn.hidden = false;
    pn.innerHTML = `<p class="sq-ph"><b>우리 가족 비상연락 카드</b>지갑이나 가방에 넣고 다닐 카드예요. 적을 것만 눌러 켜요.</p>
      <div class="sq-chips">${shuffle(card).map(c => `<button class="sq-chip" data-id="${c.id}" aria-pressed="false">${esc(c.id === 'meet' ? `만날 장소: ${picked[0] || '넓은 공원'}` : c.t)}</button>`).join('')}</div>`;
    pn.querySelectorAll('.sq-chip').forEach(b => b.onclick = () => { if (ph === 2) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
    F.say('카드에 적어 둘 것만 골라요. 다 고르면 "카드 완성"을 눌러요');
    F.button('카드 완성', () => {
      if (ph !== 2) return; ph = 0; F.act.innerHTML = '';
      pn.querySelectorAll('.sq-chip').forEach(b => {
        const c = card.find(x => x.id === b.dataset.id), on = b.getAttribute('aria-pressed') === 'true', r = on === !!c.ok;
        b.disabled = true; b.classList.add(r ? 'right' : 'miss');
        if (r) s2++; else { wrong.push('card-' + c.id); miss.add(c.ok ? 'cardlack' : 'cardpw'); }
      });
      const ok = s2 === card.length; buzz(ok);
      F.say(ok ? '딱 맞아요. 연락처와 만날 장소는 적고, 비밀번호는 적지 않아요' : miss.has('cardpw') ? '비밀번호는 잃어버리면 위험해서 카드에 적지 않아요' : '다른 지역 친척 번호처럼 연락이 닿을 번호와 만날 장소는 꼭 적어요', ok);
      later(el, ok ? 1500 : 2600, firePhase);
    });
  };
  const firePhase = () => {
    pn.innerHTML = '';
    if (kid) {
      F.left.innerHTML = '<span class="el-chip">집에서 불이 나면</span>';
      pn.hidden = !PRO3;
      return sqAsk(F, PRO3 ? pn : el.querySelector('.sq-town'), '집에서 작은 불이 났어요. 어린이는 어떻게 할까요?', [
        { t: '"불이야!" 외치고 어른에게 알린 뒤 밖으로 대피해요', ok: true, why: '어린이는 혼자 불을 끄려 하지 말고, 알리고 대피해요' },
        { t: '혼자 소화기로 끝까지 꺼요', why: '혼자 끄려다 대피가 늦어질 수 있어요. 어른에게 알리고 대피해요' },
        { t: '무서우니 내 방 옷장에 숨어요', why: '숨으면 구조대가 찾기 어려워요. 밖으로 대피해요' },
      ], first => { if (first) s3 = 1; else { wrong.push('kid'); miss.add('fire'); } end(); });
    }
    ph = 3; let k = 0, err = false;
    F.left.innerHTML = '<span class="el-chip">소화기 순서</span>';
    pn.innerHTML = `<p class="sq-ph"><b>부엌에서 작은 불이 났어요</b>불이 천장에 닿기 전이에요. 소화기 쓰는 순서대로 눌러요.</p>
      <div class="sq-steps">${shuffle(steps).map(s => `<button class="sf-pt" data-s="${s.id}">${esc(s.t)}</button>`).join('')}</div><ol class="sq-ord" id="od"></ol>`;
    F.say('소화기 쓰는 순서대로 눌러요');
    pn.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
      if (ph !== 3 || b.disabled) return;
      const ok = b.dataset.s === steps[k].id; buzz(ok);
      if (!ok) { if (!err) { err = true; wrong.push('ext-' + steps[k].id); miss.add('fire'); } b.classList.remove('shake-it'); void b.offsetWidth; b.classList.add('shake-it'); F.say(k === 0 ? '안전핀부터 뽑아야 손잡이가 눌려요' : '순서가 달라요. 다음 차례를 생각해요', false); return; }
      if (!err) s3++; err = false;
      b.disabled = true; b.classList.add('right'); pn.querySelector('#od').insertAdjacentHTML('beforeend', `<li>${esc(steps[k].t)}</li>`); k++;
      if (k >= steps.length) { ph = 0; F.say('작은 불을 껐어요! 불이 천장까지 번지면 끄지 말고 바로 대피해요', true); later(el, 1500, end); }
    });
  };
  const end = () => {
    F.say('');
    const score = s1 + s2 + s3, max = 2 + card.length + (kid ? 1 : steps.length);
    keyCard(F, {
      title: '우리 가족 대피 계획',
      points: pickLv([
        { i: '만날 장소', t: '공원, 운동장처럼 넓은 곳. 담장, 간판, 유리 건물 옆은 피해요', miss: miss.has('meet') },
        { i: '연락 카드', t: byLv({ e: '가족 번호와 만날 장소를 적어요. 비밀번호는 적지 않아요', m: '가족 번호, 다른 지역 친척 번호, 만날 장소를 적어요. 비밀번호는 적지 않아요' }), miss: miss.has('cardlack') || miss.has('cardpw') },
        { i: '집에서 불', t: '"불이야!" 외치고 어른에게 알린 뒤 대피해요. 혼자 불을 끄려 하지 않아요', miss: miss.has('fire'), lv: 'e' },
        { i: '소화기', t: byLv({ m: '안전핀 → 호스를 불 쪽으로 → 손잡이 꽉 → 쓸듯이. 천장까지 번지면 대피', h: '안전핀 → 호스 → 손잡이 → 쓸듯이. 실내에서는 대피할 문을 등지고 서요. 천장까지 번지면 대피' }), miss: miss.has('fire'), lv: 'mh' },
        { i: '함께 정하기', t: byLv({ e: '가족과 함께 대피 길과 만날 곳을 미리 정해요', m: '가족 회의로 대피 길과 만날 곳을 미리 정하고 함께 걸어 봐요', h: '아파트라면 불이 난 곳과 연기를 살펴서 대피해요. 우리 집 대피 길을 가족이 함께 정해요' }) },
      ]),
      note: `점수 ${score} / ${max}`, next: '결정의 순간으로',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
}

// 스테이지 장면 그림 (320×180)
function sqQuestArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${inner}</svg>`;
  const floor = c => `<rect y="138" width="320" height="42" fill="${c}"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>`;
  // 몸을 웅크린 사람. towel 이면 코와 입을 수건으로 막고 앞으로 가요, 아니면 두 손으로 머리를 감싸요.
  const crouch = (x, y, c, towel) => `<ellipse cx="${x}" cy="${y}" rx="15" ry="10" fill="${c}" stroke="${K}" stroke-width="2.5"/><circle cx="${x + (towel ? 14 : 0)}" cy="${y - 12}" r="8.5" fill="#ffe0c2" stroke="${K}" stroke-width="2.5"/><path d="M${x + (towel ? 7 : -8)} ${y - 18} q${towel ? 7 : 8} -7 ${towel ? 15 : 16} 0" fill="#2b2140" stroke="${K}" stroke-width="2"/>${towel ? `<rect x="${x + 15}" y="${y - 12}" width="11" height="7" rx="2" fill="#7dd3fc" stroke="${K}" stroke-width="1.8"/>` : `<path d="M${x - 9} ${y - 10} q9 -16 18 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`}`;
  const exitSign = (x, y) => `<rect x="${x}" y="${y}" width="52" height="18" rx="3" fill="#16a34a" stroke="${K}" stroke-width="2.5"/><circle cx="${x + 11}" cy="${y + 6}" r="2.4" fill="#fff"/><path d="M${x + 11} ${y + 9} l-2 5 l-3 2 M${x + 9} ${y + 14} l4 3" stroke="#fff" stroke-width="1.8" fill="none"/><text x="${x + 34}" y="${y + 13}" text-anchor="middle" font-family="Jua" font-size="9" fill="#fff">비상구</text>`;
  if (id === 'q1') return wrap('#fef3c7', `${floor('#e7c9a0')}
    <rect x="20" y="30" width="70" height="108" fill="#94a3b8" stroke="${K}" stroke-width="3"/><path d="M55 30v108" stroke="${K}" stroke-width="2"/><text x="55" y="52" text-anchor="middle" font-family="Jua" font-size="11" fill="#fff">방화문</text>
    ${exitSign(208, 16)}<rect x="210" y="40" width="48" height="98" fill="#e2e8f0" stroke="${K}" stroke-width="3"/>
    <rect x="112" y="86" width="20" height="44" rx="7" fill="#dc2626" stroke="${K}" stroke-width="2.5"/><circle cx="122" cy="96" r="4" fill="#fff" stroke="${K}" stroke-width="1.5"/><path d="M116 86 v-6 h12 v6" fill="#94a3b8" stroke="${K}" stroke-width="2"/>
    <circle cx="290" cy="40" r="14" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M290 32v8l5 4" stroke="${K}" stroke-width="2" fill="none"/>
    ${P('#f59e0b', 'paper', 140, 50, .86)}<rect x="152" y="86" width="20" height="7" rx="2" fill="#facc15" stroke="${K}" stroke-width="1.5"/><text x="162" y="92" text-anchor="middle" font-family="Jua" font-size="5.5" fill="${K}">안전</text>
    ${P('#0ea5e9', '', 262, 62, .74)}`, '아침 점검 순찰: 안전 지휘관이 점검표를 들고 방화문, 소화기, 비상구를 살펴요');
  if (id === 'q2') return wrap('#e2e8f0', `${floor('#cbd5e1')}
    <path d="M0 0 h320 v58 q-40 14 -80 4 q-40 -12 -80 2 q-40 12 -80 0 q-40 -10 -80 4z" fill="#64748b" opacity=".55"/><path d="M0 0 h320 v36 q-50 10 -100 0 q-60 -10 -120 4 q-50 8 -100 -2z" fill="#475569" opacity=".5"/>
    ${exitSign(30, 66)}<path d="M60 92 h40 l-8 -6 M100 92 l-8 6" stroke="#16a34a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M282 60 q12 -24 4 -44 q18 14 14 40 q10 -8 8 -22 q14 20 0 40z" fill="#f97316" stroke="${K}" stroke-width="2.5"/><path d="M288 60 q4 -14 0 -24 q10 10 6 24z" fill="#fde047"/>
    <rect x="270" y="60" width="44" height="78" fill="#a16207" stroke="${K}" stroke-width="3"/>
    ${crouch(70, 128, '#f59e0b', 1)}${crouch(120, 129, '#ef4444', 1)}${crouch(166, 128, '#22c55e', 1)}${crouch(212, 129, '#3b82f6', 1)}`, '화재 대피 훈련: 연기 아래로 몸을 낮추고 코와 입을 막은 친구들이 초록 비상구 쪽으로 나가요');
  if (id === 'q3') return wrap('#fef9c3', `${floor('#d6b48a')}
    <rect x="96" y="14" width="128" height="50" rx="3" fill="#166534" stroke="${K}" stroke-width="3"/><text x="160" y="44" text-anchor="middle" font-family="Jua" font-size="14" fill="#fff">지진 대피 훈련</text>
    <rect x="252" y="20" width="52" height="48" fill="#bfdbfe" stroke="#8a5a2b" stroke-width="4"/><path d="M278 20v48" stroke="#8a5a2b" stroke-width="3"/>
    ${crouch(72, 128, '#ef4444')}${crouch(172, 128, '#f59e0b')}${crouch(272, 128, '#22c55e')}
    ${[40, 140, 240].map(x => `<rect x="${x}" y="104" width="64" height="10" rx="2" fill="#c08457" stroke="${K}" stroke-width="2.5"/><path d="M${x + 6} 114 v24 M${x + 58} 114 v24" stroke="${K}" stroke-width="4"/>`).join('')}
    <path d="M14 70 q6 -6 0 -12 M24 74 q8 -8 0 -18 M306 96 q-6 -6 0 -12 M296 100 q-8 -8 0 -18" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`, '지진 대피 훈련: 흔들리는 교실에서 친구들이 책상 아래에 들어가 머리를 보호해요');
  return wrap('#1e1b4b', `<circle cx="276" cy="32" r="16" fill="#fef9c3"/><circle cx="268" cy="28" r="14" fill="#1e1b4b"/>${[[40, 20], [120, 34], [200, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#fef9c3"/>`).join('')}
    <rect y="138" width="320" height="42" fill="#78716c"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>
    <path d="M60 140 v-62 l70 -42 l70 42 v62z" fill="#fde68a" stroke="${K}" stroke-width="3"/><rect x="112" y="92" width="36" height="48" fill="#a16207" stroke="${K}" stroke-width="3"/><rect x="74" y="88" width="28" height="24" fill="#fef08a" stroke="${K}" stroke-width="2.5"/><rect x="160" y="88" width="28" height="24" fill="#fef08a" stroke="${K}" stroke-width="2.5"/>
    <g transform="translate(150 106) scale(.42)">${sqIcon('sack').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>
    <rect x="222" y="74" width="80" height="56" rx="4" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M230 120 q20 -30 40 -10 q14 10 26 -16" stroke="#16a34a" stroke-width="3" fill="none" stroke-dasharray="5 4"/><circle cx="292" cy="92" r="6" fill="#ef4444" stroke="${K}" stroke-width="2"/><text x="262" y="86" text-anchor="middle" font-family="Jua" font-size="8" fill="${K}">만날 곳</text>
    ${P('#f59e0b', '', 18, 70, .72)}${P('#64748b', 'paper', 196, 64, .78)}`, '우리 집 대비: 저녁에 가족이 비상 배낭과 동네 대피 지도를 준비해요');
}

// 스테이지 3. 하굣길 지진: 위에서 내려다본 동네 길. 흔들림이 멈춘 뒤 가방으로 머리를 보호하고 공원까지 걸어가요.
// 유리 건물, 간판, 담장 옆은 피해요. 가는 도중 여진이 한 번 와요. 방향키로도 움직여요.
function sqStreet(el, done, ctx) {
  const MAP = ['S..GG..', 'WW..G.#', '##.##.#', 'NN....Y', '###N.YY'];
  const RN = MAP.length, CN = MAP[0].length, LIMIT = 30;
  const at = (r, c) => (MAP[r] || '')[c];
  const HZ = { W: '유리 건물 앞이에요. 깨진 유리가 떨어질 수 있어요', N: '간판이 떨어질 수 있어요. 간판 아래는 피해요', G: '담장은 무너질 수 있어요. 담장 옆은 피해요' };
  const label = { S: '학교 정문', W: '유리 건물', N: '간판', G: '담장', Y: '공원' };
  let pr = 0, pc = 0, head = false, headFirst = null, moved = 0, tries = 0, over = false, after = false, afterOk = false, busy = false;
  const wrong = [], hit = new Set();
  const cells = MAP.map((row, r) => [...row].map((ch, c) => ch === '#' ? '<div class="sq-wall sq-bld" aria-hidden="true"></div>'
    : `<button class="sq-cell sq-t-${ch === '.' ? 'road' : ch}" data-r="${r}" data-c="${c}" aria-label="${label[ch] || '길'}">${label[ch] ? `<b>${label[ch]}</b>` : ''}</button>`).join('')).join('');
  const F = elFrame(el, `<div class="el-fit sq-smoke sq-street"><div class="sq-grid" style="--cols:${CN};--rows:${RN}">${cells}</div><div class="sq-me" id="me">${person('#f59e0b')}</div></div>`, '<span class="el-chip" id="mv">이동 0</span>');
  F.act.innerHTML = '<button class="sq-tg" id="tHead" aria-pressed="false">가방으로 머리 보호</button>';
  if (typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on()) {
    const box = el.querySelector('.sq-street'); box.classList.add('pv-smk', 'pv-st'); box.insertAdjacentHTML('afterbegin', sfpStreetPlan(MAP));
    el.querySelector('#me').innerHTML = sfpTop() + '<i class="sp-bag" aria-hidden="true"></i>';
    F.act.querySelectorAll('.sq-tg').forEach(b => b.classList.add('pv-op'));
  }
  const paint = () => {
    el.querySelectorAll('.sq-cell[data-r]').forEach(b => {
      const r = +b.dataset.r, c = +b.dataset.c;
      b.classList.toggle('nb', !over && Math.abs(r - pr) + Math.abs(c - pc) === 1);
      b.classList.toggle('here', r === pr && c === pc);
    });
    const me = el.querySelector('#me'); me.style.left = ((pc + .5) / CN * 100) + '%'; me.style.top = ((pr + .5) / RN * 100) + '%';
    me.classList.toggle('head', head);
    el.querySelector('#mv').textContent = `이동 ${moved}`;
  };
  el.querySelector('#tHead').onclick = e => { if (over) return; const b = e.currentTarget, on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); head = on; paint(); F.say(on ? '가방으로 머리를 보호했어요. 떨어지는 물건에서 머리를 지켜요' : '머리 보호를 풀었어요. 공원까지는 계속 보호해요', on ? true : undefined); };
  const move = (r, c) => {
    if (over || busy) return;
    if (Math.abs(r - pr) + Math.abs(c - pc) !== 1) { F.say('바로 옆 칸만 갈 수 있어요', false); return; }
    const ch = at(r, c); if (!ch || ch === '#') return;
    if (HZ[ch]) { tries++; if (!hit.has(ch)) { hit.add(ch); wrong.push('hz-' + ch); } buzz(false); const b = el.querySelector(`.sq-cell[data-r="${r}"][data-c="${c}"]`); if (b) { b.classList.remove('sq-warn'); void b.offsetWidth; b.classList.add('sq-warn'); } F.say(HZ[ch], false); return; }
    if (headFirst === null) { headFirst = head; if (!head) wrong.push('head'); }
    pr = r; pc = c; moved++; buzz(true); paint();
    if (ch === 'Y') return finish(true);
    if (!head) F.say('머리 위에서 물건이 떨어질 수 있어요. "가방으로 머리 보호"를 켜요', false);
    else F.say('좋아요. 넓은 길 가운데로 가요');
    if (moved === 4 && !after) aftershock();
    else if (moved >= LIMIT) finish(false);
  };
  const aftershock = () => {
    after = true; busy = true;
    el.querySelector('.sq-street').classList.add('sq-shake');
    F.say('다시 흔들려요! 여진이에요', false);
    later(el, 700, () => sqAsk(F, el.querySelector('.sq-street'), '길 위에서 여진이 와요. 어떻게 할까요?', [
      { t: '가방으로 머리를 보호하고, 건물과 담장에서 떨어진 채 흔들림이 멈추길 기다려요', ok: true, why: '밖에서는 머리를 보호하고 떨어지거나 무너질 것에서 멀리 있어요. 멈추면 다시 넓은 곳으로 가요' },
      { t: '가까운 건물 안으로 뛰어 들어가요', why: '흔들리는 동안 뛰면 넘어지고, 건물 쪽에서는 유리와 간판이 떨어질 수 있어요' },
      { t: '담장에 기대어 몸을 지탱해요', why: '담장은 지진 때 무너지기 쉬워요' },
    ], first => { afterOk = first; if (!first) wrong.push('after'); el.querySelector('.sq-street').classList.remove('sq-shake'); busy = false; F.say('흔들림이 멈췄어요. 공원까지 계속 가요'); }));
  };
  const finish = reached => {
    over = true; busy = true; paint(); F.act.innerHTML = '';
    if (!reached) wrong.push('lost');
    F.say(reached ? '공원에 도착했어요! 넓은 곳에서 가족에게 연락하고 재난문자와 안내를 확인해요' : '길을 오래 헤맸어요. 어른의 안내를 받아 공원에 도착했어요', reached);
    const score = (headFirst ? 1 : 0) + Math.max(0, 3 - tries) + (afterOk ? 1 : 0) + (reached ? 2 : 1), max = 7;
    later(el, 1500, () => {
      F.say('');
      keyCard(F, {
        title: '밖에서 지진을 만나면',
        points: [
          { i: '머리 보호', t: '가방이나 손으로 머리를 보호하며 걸어요', miss: wrong.includes('head') },
          { i: '피할 곳', t: '유리 건물, 간판, 담장 옆에서 떨어져 걸어요', miss: tries > 0 },
          { i: '여진', t: '다시 흔들리면 그 자리에서 머리를 보호하고 멈출 때까지 기다려요', miss: wrong.includes('after') },
          { i: '갈 곳', t: '공원, 운동장 같은 넓은 곳으로 가요', miss: !reached },
        ],
        note: `점수 ${score} / ${max} · ${moved}번 이동`, next: '때 맞추기로',
      }, () => done({ score, max, wrong, skipEnd: true }));
    });
  };
  el.querySelectorAll('.sq-cell[data-r]').forEach(b => b.onclick = () => move(+b.dataset.r, +b.dataset.c));
  arKeys(el, e => { const d = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (d && !over) { e.preventDefault(); move(pr + d[0], pc + d[1]); } });
  paint();
  F.say('하굣길에 땅이 흔들렸다가 멈췄어요. 먼저 머리를 보호하고, 위험한 곳을 피해 공원까지 가요');
}

// ---- 새 디자인(skin-pro): 원근 교실, 온몸 사람, 장면 밖 고르기 ----
const SFP = {
  me: { shirt: '#b98a4e', pants: '#2f3540', tone: 0, style: 'short' },
  kids: [{ shirt: '#6b7f9e', tone: 1, style: 'bob' }, { shirt: '#5d7d68', tone: 2, style: 'tail', hair: 1 }, { shirt: '#8a5a64', tone: 0, style: 'short', hair: 2 }, { shirt: '#7a6b94', tone: 1, style: 'long', hair: 3 }],
  teacher: { shirt: '#44506a', pants: '#2b2f36', tone: 2, style: 'short', hair: 2, sleeve: 'long' },
};
function sfpFrame(el, inner, left, cls = '') {
  const F = elFrame(el, `<div class="el-fit pv-fit ${cls}"><svg class="pv-svg" data-calm="1" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img">${inner}</svg></div>`, left);
  F.svg = el.querySelector('.pv-svg');
  return F;
}

function safetyAlarmPro(el, done, ctx) {
  const acts = [
    { id: 'shout', n: '"불이야!" 크게 외치기', ok: true, why: '큰 소리로 다른 사람에게 알려요' },
    { id: 'bell', n: '비상벨 누르기', ok: true, why: '비상벨을 눌러 건물 전체에 알려요' },
    { id: 'tell', n: '선생님께 알리기', ok: true, why: '가까운 선생님께 바로 알려 함께 대피해요' },
    { id: 'bag', n: '가방부터 챙기기', ok: false, why: '물건보다 몸이 먼저예요. 그대로 두고 나가요' },
    { id: 'look', n: '복도에 나가 구경하기', ok: false, why: '연기 쪽으로 가면 위험해요' },
  ];
  const poses = [
    { id: 'low', n: '낮은 자세로', ok: true },
    { id: 'towel', n: '젖은 수건으로 코와 입 막기', ok: true },
    { id: 'run', n: '고개 들고 빨리 뛰기', ok: false },
    { id: 'push', n: '앞사람 밀며 먼저 나가기', ok: false },
  ];
  let got = 0, score = 0, phase = 1; const wrong = [], miss = new Set();
  const S = { smoke: .15, alarm: 0, shout: 0, teacher: -1, me: 'idle', meX: 236, walk: 0, look: 0, kidsUp: 0 };
  const kidAt = [[.2, .46], [.5, .46], [.8, .46]];
  const F = sfpFrame(el, `<defs>${PV.smokeDefs()}<radialGradient id="sfa-glow"><stop offset="0" stop-color="#ff5a45" stop-opacity=".9"/><stop offset="1" stop-color="#ff5a45" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world">${PV.room({ boardText: '과학' })}
      <g class="sfa-bell"><path d="M80 104 L92 101 V117 L80 120 Z" fill="#b8322b"/><circle cx="86" cy="110.5" r="3.6" fill="#e9e3da"/><circle class="sfa-lamp" cx="86" cy="96" r="3" fill="#ff8a6b"/><circle class="sfa-halo" cx="86" cy="100" r="40" fill="url(#sfa-glow)" opacity="0"/></g>
      ${kidAt.map(([u, d]) => PV.desk(u, d)).join('')}
      <g class="sfa-kids"></g>
      <g class="sfa-bag"><path d="M-14 0 C-15 -16 -12 -24 0 -25 C12 -24 15 -16 14 0 Z" fill="#3f5874"/><path d="M-9 -12 h18 v9 h-18 z" fill="#33495f"/><path d="M-6 -25 C-6 -31 6 -31 6 -25" fill="none" stroke="#2c3e52" stroke-width="2.4"/></g>
      <g class="sfa-who"></g><g class="sfa-tea"></g>
      ${PV.smoke(18)}
      <text class="sfa-clear" x="206" y="150" text-anchor="middle" font-size="9" font-weight="600" fill="#f6f3ee" opacity="0" font-family="Pretendard, system-ui, sans-serif">연기층 아래에 맑은 공기</text>
    </g>
    <rect class="sfa-red" width="400" height="250" fill="#ff3b2f" opacity="0" pointer-events="none"/>
    <g class="sfa-shout" opacity="0"><path d="M240 118 l14 -8 M242 128 l16 -2 M240 138 l14 6" stroke="#f3efe8" stroke-width="2.4" stroke-linecap="round"/></g>`, elDots(3));
  F.svg.setAttribute('aria-label', '연기가 문 위로 들어오는 과학실. 나와 친구들, 벽의 비상벨이 보여요');
  const svg = F.svg, $ = s => svg.querySelector(s);
  // 가방은 앞 책상 위에
  $('.sfa-bag').setAttribute('transform', 'translate(300 246) scale(1.5)');
  const drawKids = t => {
    $('.sfa-kids').innerHTML = kidAt.map(([u, d], i) => {
      const x = PV.floorX(u, d) + 24 * PV.scaleAt(d), y = PV.floorY(d) + 4, s = PV.scaleAt(d) * .8;
      const up = S.kidsUp > i * .3;
      const pose = up ? (S.me === 'crouch' ? PV.walkPose(t * 7 + i, true) : 'idle') : 'sit';
      return PV.person(pose, Object.assign({ x: up ? x - 24 * s : x, y, scale: s, flip: true }, SFP.kids[i]));
    }).join('');
  };
  const drawMe = t => {
    let pose = S.me;
    if (S.me === 'crouch' && S.walk) pose = PV.walkPose(t * 8, true);
    else if (S.me === 'shout') pose = 'shout';
    else if (S.me === 'reach') pose = { hip: [0, -84], tilt: 4, head: -14, nf: [6, -4], ff: [-6, -4], nh: [-64, -120], fh: [-4, -78] };
    const flip = S.me === 'reach' || S.look || (S.me === 'crouch' && S.walk);
    $('.sfa-who').innerHTML = PV.person(pose, Object.assign({ x: S.meX, y: 244, scale: .8, flip: S.me === 'reach' ? false : flip }, SFP.me));
  };
  const drawTea = t => {
    if (S.teacher < 0) { $('.sfa-tea').innerHTML = ''; return; }
    const k = Math.min(1, S.teacher), x = PV.lerp(440, 356, PV.ease(k));
    const pose = k < 1 ? PV.walkPose(t * 7) : { hip: [0, -84], tilt: 2, head: -2, nf: [6, -4], ff: [-6, -4], nh: [34, -118], fh: [-4, -78] };
    $('.sfa-tea').innerHTML = PV.person(pose, Object.assign({ x, y: 242, scale: .84, flip: true }, SFP.teacher));
  };
  let last = 0;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    if (phase < 3) S.smoke = Math.min(phase === 1 ? .55 : .75, S.smoke + dt * .02);
    PV.smokeTo(svg, S.smoke * 110, t);
    if (S.alarm) { const f = (Math.sin(t * 9) + 1) / 2; $('.sfa-red').setAttribute('opacity', (f * .12).toFixed(3)); $('.sfa-halo').setAttribute('opacity', f.toFixed(2)); $('.sfa-lamp').setAttribute('fill', f > .5 ? '#ff3b2f' : '#ff9a7e'); }
    if (S.shout > 0) { S.shout = Math.max(0, S.shout - dt * .6); $('.sfa-shout').setAttribute('opacity', Math.min(1, S.shout * 2).toFixed(2)); $('.sfa-shout').setAttribute('transform', `translate(${S.meX - 206} -6)`); }
    if (S.teacher >= 0 && S.teacher < 1) S.teacher = Math.min(1, S.teacher + dt * .7);
    if (S.me === 'crouch' && S.walk) S.meX = Math.max(60, S.meX - dt * 26);
    drawKids(t); drawMe(t); drawTea(t);
  });
  F.say('연기가 들어와요! 불을 알리는 행동 세 가지를 골라요');
  const box = PV.pick(F, acts.map(a => ({ k: a.id, t: esc(a.n) })));
  box.querySelectorAll('.pv-op').forEach(b => b.onclick = () => {
    if (phase !== 1 || b.disabled) return;
    const a = acts.find(x => x.id === b.dataset.k); b.disabled = true; b.classList.add(a.ok ? 'right' : 'miss'); buzz(a.ok);
    F.say(a.why, a.ok);
    if (a.id === 'shout') { S.me = 'shout'; S.shout = 1.4; S.kidsUp = 1; later(el, 1500, () => { if (S.me === 'shout') S.me = 'idle'; }); }
    if (a.id === 'bell') { S.me = 'reach'; S.meX = 150; later(el, 700, () => { S.alarm = 1; }); later(el, 1500, () => { if (S.me === 'reach') S.me = 'idle'; }); }
    if (a.id === 'tell') S.teacher = 0;
    if (a.id === 'bag') { const bg = $('.sfa-bag'); bg.style.transition = 'opacity .4s'; bg.style.opacity = '.45'; S.smoke += .1; }
    if (a.id === 'look') { S.look = 1; S.smoke += .12; later(el, 1400, () => { S.look = 0; }); }
    if (a.ok) { got++; elFill(F, got); } else { wrong.push(a.id); miss.add('act'); }
    if (got >= 3) {
      score += Math.max(0, 3 - wrong.length);
      phase = 2;
      later(el, 1200, () => {
        const tb = PV.pick(F, poses.map(p => ({ k: p.id, t: esc(p.n) })), { toggle: true, title: '몸을 지키는 자세 두 가지', cols: 2 });
        tb.querySelectorAll('.pv-op').forEach(x => x.onclick = () => { if (phase === 2) x.setAttribute('aria-pressed', x.getAttribute('aria-pressed') !== 'true'); });
        F.say('이제 복도로 나가요. 몸을 지키는 자세 두 가지를 골라 켜요');
        F.button('이 자세로 나가기', check);
      });
    }
  });
  const check = () => {
    let good = 0, bad = 0;
    F.st.querySelectorAll('.pv-op').forEach(b => {
      const p = poses.find(x => x.id === b.dataset.k), on = b.getAttribute('aria-pressed') === 'true';
      if (!p) return; if (p.ok && on) good++; if (!p.ok && on) bad++;
    });
    if (good < 2 || bad) {
      buzz(false); if (!miss.has('pose')) wrong.push('pose'); miss.add('pose');
      F.say(bad ? '뛰거나 밀면 넘어지고 연기를 더 마셔요. 다시 골라요' : '두 가지를 모두 켜요', false);
      return;
    }
    phase = 3; F.act.innerHTML = ''; PV.clearPick(F);
    if (!miss.has('pose')) score++;
    S.me = 'crouch'; S.walk = 1; S.kidsUp = 1; buzz(true);
    $('.sfa-clear').setAttribute('opacity', '1');
    F.say('연기층 아래에는 맑은 공기가 있어요. 낮게, 코와 입을 막고!', true);
    later(el, 2600, () => caseWave(F, { title: '119 신고 연습', skin: 'call', sub: '운동장처럼 안전한 곳에 나온 뒤 119에 신고해요. 상담 요원이 묻는 말에 답하고, 불 앞에서 할 일도 골라요.', say: '상담 요원의 질문에 알맞은 답을 골라요', cases: SAFETY_FIRE_CASES }, w => {
      wrong.push(...w.wrong); score += w.score;
      const max = 4 + w.max;
      F.say('');
      keyCard(F, {
        title: '불이 나면 먼저',
        points: [
          { i: '알리기', t: '"불이야!" 외치고 비상벨을 누르고 선생님께 알려요', miss: miss.has('act') },
          { i: '119', t: byLv({ e: '밖으로 나온 뒤 무슨 일인지, 어디인지, 갇힌 사람이 있는지 말해요. 119가 끊어도 된다고 할 때까지 기다려요', m: '대피한 뒤 안전한 곳에서 무슨 일, 정확한 위치, 갇힌 사람을 말하고 상담 요원이 끊으라 할 때까지 기다려요' }), miss: w.wrong.some(x => /^c/.test(x)) },
          { i: '몸 먼저', t: '가방과 물건은 두고 나가요', miss: wrong.includes('bag') },
          { i: '자세', t: '낮은 자세로, 젖은 수건 등으로 코와 입을 막아요', miss: miss.has('pose') },
        ],
        note: `점수 ${score} / ${max}`, next: '대피 지도로',
      }, () => done({ score, max, wrong, skipEnd: true }));
    }));
  };
}

// 운동장: 학교 건물, 흙바닥, 줄 선 친구들과 선생님
function sfpField(names) {
  const g = 'sff';
  const bld = `<rect x="40" y="40" width="320" height="92" fill="#d8cfc1"/><rect x="40" y="40" width="320" height="8" fill="#bfb4a4"/>
    ${Array.from({ length: 3 }, (_, r) => Array.from({ length: 10 }, (_, c) => `<rect x="${52 + c * 31}" y="${56 + r * 24}" width="20" height="14" fill="#9fb6c4"/>`).join('')).join('')}
    <rect x="186" y="100" width="28" height="32" fill="#6e6257"/><rect x="170" y="32" width="60" height="12" fill="#c7bcad"/>`;
  return `<defs><linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d3e2"/><stop offset="1" stop-color="#e8eff0"/></linearGradient>
      <linearGradient id="${g}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdb391"/><stop offset="1" stop-color="#b3946f"/></linearGradient></defs>
    <rect width="400" height="140" fill="url(#${g}s)"/>${bld}
    <path d="M0 150 C80 138 140 136 200 136 C260 136 320 138 400 150 V250 H0 Z" fill="#7f9a6a"/>
    <path d="M0 132 H400 V250 H0 Z" fill="url(#${g}g)"/>
    <ellipse cx="200" cy="205" rx="230" ry="52" fill="none" stroke="#efe8dc" stroke-width="3" opacity=".7"/>
    <g class="sff-line"></g><g class="sff-tea"></g>`;
}

function safetyQuakePro(el, done, ctx) {
  const spots = [
    { id: 'desk', n: '책상 아래로 들어가기', ok: true, why: '책상 아래로 들어가 책상 다리를 꼭 잡아요' },
    { id: 'win', n: '창가로 가기', ok: false, why: '창문 유리가 깨질 수 있어요. 창가에서 멀어져요' },
    { id: 'door', n: '문으로 뛰어나가기', ok: false, why: '흔들리는 동안 뛰어나가면 넘어지고 다쳐요. 흔들림이 멈추면 나가요' },
    { id: 'shelf', n: '사물함 옆에 서기', ok: false, why: '사물함과 물건이 넘어질 수 있어요' },
  ];
  const names = lv() === 'e' ? ['민지', '서준', '하윤', '지우', '도현'] : ['민지', '서준', '하윤', '지우', '도현', '예린'];
  const gone = names[2];
  const home = lv() === 'h';
  let score = 0, max = 0, phase = 1, r = null; const wrong = [], miss = new Set();
  const S = { amp: 3.2, me: 'idle', meX: 150, goX: 150, kids: 'idle', fall: 0, crack: 0, out: 0 };
  const kidAt = [[.2, .5], [.5, .5], [.8, .5]];
  const F = sfpFrame(el, `<defs>${PV.smokeDefs()}</defs><g class="pv-world">${PV.room({ boardText: '지진 대피 훈련' })}
      <g class="sfq-crack" opacity="0"><path d="M352 86 l-10 14 l6 8 l-12 16 M352 86 l8 18 l-4 12 M344 100 l-14 -4" stroke="#fdfdfd" stroke-width="1.2" fill="none"/></g>
      <g class="sfq-books"><rect x="276" y="102" width="8" height="10" fill="#a9483d"/><rect x="286" y="104" width="12" height="8" fill="#4f6f95"/></g>
      <g class="sfq-kids"></g><g class="sfq-me"></g>
      <g class="sfq-fd">${PV.desk(.62, .1)}</g>
    </g>`, '<span class="el-chip" id="tm">흔들림</span>');
  F.svg.setAttribute('aria-label', '흔들리는 교실. 천장 전등이 흔들리고 사물함 위 책이 떨어져요');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.querySelector('.pv-cabtop') && svg.querySelectorAll('.pv-cab rect:nth-last-child(-n+2)').forEach(x => x.remove());
  const drawKids = t => {
    $('.sfq-kids').innerHTML = kidAt.map(([u, d], i) => {
      const x = PV.floorX(u, d), y = PV.floorY(d) + 2, s = PV.scaleAt(d) * .8;
      let pose = S.kids, px = x + 8 * s;
      if (S.kids === 'duck') { pose = 'duck'; px = x - 6 * s; }
      if (S.out) { pose = PV.walkPose(t * 7 + i); px = x - S.out * (120 + i * 30); }
      const fig = PV.person(pose, Object.assign({ x: px, y, scale: s, flip: S.kids !== 'duck' || S.out }, SFP.kids[i]));
      return (S.kids === 'duck' && !S.out) ? fig + PV.desk(u, d) : PV.desk(u, d) + fig;
    }).join('');
  };
  const drawMe = t => {
    let pose = S.me;
    const moving = Math.abs(S.goX - S.meX) > 1;
    if (moving) pose = PV.walkPose(t * 10);
    const flip = S.goX < S.meX || S.out;
    if (S.out) pose = PV.walkPose(t * 8);
    const x = S.me === 'duck' && !S.out ? PV.floorX(.62, .1) - 8 : S.meX - S.out * 180;
    $('.sfq-me').innerHTML = PV.person(pose, Object.assign({ x, y: S.me === 'duck' && !S.out ? PV.floorY(.1) - 2 : 246, scale: .8, flip: S.me === 'duck' && !S.out ? false : flip }, SFP.me));
    // 책상 아래에 들어가면 앞 책상이 사람 위에 그려져요
    const fd = $('.sfq-fd'); if (S.me === 'duck' && !S.out && fd.nextSibling !== null) svg.querySelector('.pv-world').appendChild(fd);
  };
  let last = 0;
  const LP = PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    PV.shake(svg, t, S.amp);
    if (Math.abs(S.goX - S.meX) > 1) S.meX += Math.sign(S.goX - S.meX) * Math.min(Math.abs(S.goX - S.meX), dt * 90);
    if (S.fall < 1 && S.amp > 0) { S.fall = Math.min(1, S.fall + dt * .5); $('.sfq-books').setAttribute('transform', `translate(${(S.fall * 14).toFixed(1)} ${(PV.ease(S.fall) * 56).toFixed(1)}) rotate(${(S.fall * 70).toFixed(0)} 284 108)`); }
    if (S.crack) $('.sfq-crack').setAttribute('opacity', '1');
    if (S.outGo) S.out = Math.min(1.6, S.out + dt * .5);
    drawKids(t); drawMe(t);
  });
  F.say('흔들려요! 어디에서 몸을 지킬까요?');
  r = ring(F.left, 8, () => { if (phase !== 1) return; wrong.push('late'); miss.add('cover'); max++; stopShake('시간이 지났어요. 흔들리면 바로 책상 아래로!'); });
  const box = PV.pick(F, spots.map(s => ({ k: s.id, t: esc(s.n) })));
  box.querySelectorAll('.pv-op').forEach(b => b.onclick = () => {
    if (phase !== 1) return;
    const s = spots.find(x => x.id === b.dataset.k); buzz(s.ok);
    if (!s.ok) {
      b.classList.add('miss'); b.disabled = true; if (!miss.has('cover')) { miss.add('cover'); wrong.push(s.id); } F.say(s.why, false);
      if (s.id === 'win') { S.goX = 320; later(el, 900, () => { S.crack = 1; S.goX = 150; }); }
      if (s.id === 'door') { S.goX = 70; later(el, 1100, () => { S.goX = 150; }); }
      if (s.id === 'shelf') { S.goX = 262; later(el, 1100, () => { S.goX = 150; }); }
      return;
    }
    b.classList.add('right'); max++; if (!miss.has('cover')) score++;
    S.me = 'duck'; S.kids = 'duck';
    r && r.stop(); later(el, 1600, () => stopShake(s.why));
  });
  const stopShake = msg => {
    phase = 2; S.amp = 0; PV.shake(svg, 0, 0); if (S.me !== 'duck') { S.me = 'duck'; S.kids = 'duck'; }
    const tm = el.querySelector('#tm'); if (tm) tm.textContent = '멈춤';
    F.say(msg + '. 흔들림이 멈췄어요', !miss.has('cover'));
    later(el, 1500, route);
  };
  const route = () => {
    const opts = shuffle([
      { k: 'stairs', t: '계단으로, 질서를 지키며 운동장으로', ok: true, why: '흔들림이 멈추면 질서를 지키며 운동장으로 대피해요' },
      { k: 'elv', t: '엘리베이터로 빨리 내려가기', ok: false, why: '지진 때 엘리베이터를 타면 위험해요. 계단으로 가요' },
      { k: 'stay', t: '교실에 그대로 있기', ok: false, why: '흔들림이 멈추면 넓은 운동장으로 나가요' },
    ]);
    F.say('흔들림이 멈췄어요. 어떻게 나갈까요?');
    const bx = PV.pick(F, opts);
    bx.querySelectorAll('.pv-op').forEach(b => b.onclick = () => {
      const o = opts.find(z => z.k === b.dataset.k); buzz(o.ok);
      if (o.ok) { max++; if (!miss.has('route')) score++; b.classList.add('right'); F.say(o.why, true); S.kids = 'idle'; S.me = 'idle'; S.outGo = 1; later(el, 2400, field); }
      else { b.classList.add('miss'); b.disabled = true; if (!miss.has('route')) { miss.add('route'); wrong.push('route'); } F.say(o.why, false); }
    });
  };
  const field = () => {
    phase = 3; PV.clearPick(F); LP.stop();
    svg.innerHTML = sfpField(names);
    svg.setAttribute('aria-label', '운동장에 모인 우리 모둠과 담임 선생님');
    const present = names.filter(n => n !== gone);
    svg.querySelector('.sff-line').innerHTML = present.map((n, k) => {
      const x = 96 + k * 46, y = 222, s = .56;
      return PV.person('stand', Object.assign({ x, y, scale: s }, SFP.kids[k % 4], k === 0 ? SFP.me : {})) + `<text x="${x + 4}" y="${y + 14}" text-anchor="middle" font-size="9" font-weight="600" fill="#3b3a37" font-family="Pretendard, system-ui, sans-serif">${esc(n)}</text>`;
    }).join('');
    svg.querySelector('.sff-tea').innerHTML = PV.person({ hip: [0, -84], tilt: 4, head: 10, nf: [6, -4], ff: [-6, -4], nh: [16, -104], fh: [12, -100] }, Object.assign({ x: 346, y: 228, scale: .64, flip: true }, SFP.teacher)) + `<rect x="324" y="154" width="12" height="16" rx="1.5" fill="#f4f1ea" transform="rotate(-12 330 162)"/>`;
    F.say('운동장에 모였어요. 명단과 줄을 비교해 없는 친구를 눌러요');
    let tried = false;
    const nb = PV.pick(F, names.map(n => ({ k: n, t: esc(n) })), { cols: 3, title: '우리 모둠 명단' });
    nb.querySelectorAll('.pv-op').forEach(b => b.onclick = () => {
      if (phase !== 3) return;
      const ok = b.dataset.k === gone; buzz(ok);
      if (!ok) { b.classList.add('here'); b.disabled = true; if (!tried) { tried = true; wrong.push('count'); } F.say(`${b.dataset.k}는 줄에 있어요. 다시 찾아봐요`, false); return; }
      b.classList.add('right'); phase = 4; max++; if (!tried) score++;
      later(el, 700, () => {
        F.say(`${gone}가 없어요! 어떻게 할까요?`);
        const o2 = shuffle([{ k: 't', t: '바로 선생님께 알린다', ok: true }, { k: 'b', t: '내가 건물로 다시 들어가 찾는다', ok: false }, { k: 'w', t: '곧 오겠지, 기다린다', ok: false }]);
        const tb = PV.pick(F, o2);
        let first = true;
        tb.querySelectorAll('.pv-op').forEach(x => x.onclick = () => {
          const o = o2.find(z => z.k === x.dataset.k); buzz(o.ok);
          if (!o.ok) { x.classList.add('miss'); x.disabled = true; if (first) { first = false; wrong.push('tell'); miss.add('tell'); } F.say('다시 건물로 들어가면 나도 위험해요. 없는 친구는 선생님께 바로 알려요', false); return; }
          max++; if (first) score++;
          x.classList.add('right'); F.say('선생님이 소방관에게 바로 알렸어요. 찾는 일은 어른과 구조대가 해요', true);
          later(el, 1500, home ? homeDrill : wave);
        });
      });
    });
  };
  const homeDrill = () => {
    phase = 5;
    const steps = [{ k: 'tbl', t: '튼튼한 탁자 아래로' }, { k: 'gas', t: '흔들림이 멈추면 전기와 가스 차단' }, { k: 'out', t: '문을 열어 출구 확보 후 밖으로' }];
    const extra = [{ k: 'elv', t: '엘리베이터로 내려가기' }, { k: 'win2', t: '창문 열고 밖 내다보기' }];
    let k = 0, err = false;
    F.say('주말에 집에서 지진이 나면? 할 일을 순서대로 눌러요');
    const hb = PV.pick(F, shuffle([...steps, ...extra]), { title: '집에서 할 일 순서' });
    hb.querySelectorAll('.pv-op').forEach(b => b.onclick = () => {
      const ok = b.dataset.k === steps[k].k; buzz(ok);
      if (!ok) { if (!err) { err = true; wrong.push('home'); miss.add('home'); } F.say(extra.some(e => e.k === b.dataset.k) ? '그건 위험해요' : '순서가 달라요. 먼저 할 일을 생각해요', false); return; }
      b.disabled = true; b.classList.add('right'); b.querySelector('span').textContent = `${k + 1}. ${steps[k].t}`; k++;
      if (k >= steps.length) { max++; if (!err) score++; later(el, 900, wave); }
    });
  };
  const wave = () => {
    PV.clearPick(F);
    caseWave(F, { title: '흔들림 그다음', skin: 'note', sub: '학교 밖과 집, 엘리베이터에서 지진을 만나면? 알맞은 행동을 골라요.', cases: SAFETY_QUAKE_CASES }, w => {
      wrong.push(...w.wrong); score += w.score; max += w.max;
      if (w.wrong.length) miss.add('wave');
      end();
    });
  };
  const end = () => {
    F.say('');
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '침착한 대피 대장' }, { grade: 'A', title: '믿음직한 안전 요원' }, { grade: 'B', title: '훈련이 더 필요한 대원' }, { grade: 'C', title: '다시 해 볼 대피 훈련' }]);
    keyCard(F, {
      title: '지진이 나면',
      points: pickLv([
        { i: '흔들릴 때', t: '책상 아래로 들어가 책상 다리를 꼭 잡아요', miss: miss.has('cover') },
        { i: '멈추면', t: '계단으로, 질서를 지키며 운동장으로. 엘리베이터는 타지 않아요', miss: miss.has('route') },
        { i: '모이면', t: '인원을 확인하고 없는 친구는 선생님께 바로 알려요', miss: miss.has('tell') || wrong.includes('count') },
        { i: '집에서', t: '탁자 아래 → 멈추면 전기·가스 차단 → 문 열어 출구 확보', miss: miss.has('home'), lv: 'h' },
        { i: '밖에서', t: '가방으로 머리를 보호하고 건물, 간판, 유리창에서 떨어진 넓은 곳으로 가요', miss: miss.has('wave') },
      ]),
      note: `점수 ${score} / ${max}`, next: '다음 라운드로',
    }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
  };
}

// 비상 배낭(새 디자인): 현관에 걸린 저울에 배낭이 매달려 있어요. 담을수록 배낭이 불룩해지고 저울 바늘이 돌아가요
function sqBagPro(el, done, ctx, items, ess, cap) {
  const inBag = []; let finished = false; const wrong = [];
  const used = () => inBag.reduce((a, id) => a + items.find(x => x.id === id).w, 0);
  const F = sfpFrame(el, `<defs><linearGradient id="sqb-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e3d8"/><stop offset="1" stop-color="#ddd5c7"/></linearGradient>
      <linearGradient id="sqb-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b08d69"/><stop offset="1" stop-color="#95734f"/></linearGradient>
      <linearGradient id="sqb-bag" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a3f2c"/><stop offset=".5" stop-color="#b65a3f"/><stop offset="1" stop-color="#93452f"/></linearGradient></defs>
    <rect width="400" height="200" fill="url(#sqb-wall)"/><rect y="196" width="400" height="54" fill="url(#sqb-floor)"/><rect y="192" width="400" height="6" fill="#cfc4b3"/>
    <g><rect x="24" y="40" width="92" height="156" fill="#8d6e55"/><rect x="30" y="46" width="80" height="150" fill="#a3826a"/><circle cx="100" cy="124" r="3" fill="#d8cdb8"/>
      <text x="70" y="34" text-anchor="middle" font-size="10" font-weight="600" fill="#6b5d50" font-family="Pretendard, system-ui, sans-serif">현관</text></g>
    <g><rect x="140" y="150" width="70" height="46" rx="2" fill="#b9a48a"/><rect x="140" y="150" width="70" height="6" fill="#cdbba2"/>${PV.obj('water', 160, 150, .55)}${PV.obj('light', 190, 150, .55)}</g>
    <path d="M300 0 V18" stroke="#8a8780" stroke-width="2"/><rect x="290" y="14" width="20" height="6" rx="2" fill="#7a7770"/>
    <g class="sqb-scale"></g><g class="sqb-bag"></g>
    <text class="sqb-num" x="250" y="40" text-anchor="end" font-size="12" font-weight="700" fill="#2b2f36" font-family="Pretendard, system-ui, sans-serif">0 / ${cap}</text>
    <text x="250" y="52" text-anchor="end" font-size="8" fill="#6b7280" font-family="Pretendard, system-ui, sans-serif">무게 칸</text>
    <g class="sqb-fly"></g>`, '<span class="el-chip">눌러서 넣고 빼요</span>');
  F.svg.setAttribute('aria-label', '현관 옆 저울에 비상 배낭이 걸려 있어요. 담을수록 배낭이 무거워져요');
  const svg = F.svg, $ = s => svg.querySelector(s);
  let shown = 0;
  const draw = () => {
    const k = Math.min(1.3, shown / cap), over = used() > cap;
    const spring = 16 + k * 26, top = 22 + spring + 16;
    let z = ''; for (let i = 0; i < 7; i++) z += ` L${i % 2 ? 294 : 306} ${(22 + (i + 1) * spring / 8).toFixed(1)}`;
    const ang = -70 + k * 130;
    $('.sqb-scale').innerHTML = `<path d="M300 20${z} L300 ${(22 + spring).toFixed(1)}" fill="none" stroke="#6f6c66" stroke-width="1.6"/>
      <circle cx="300" cy="${(22 + spring + 8).toFixed(1)}" r="9" fill="#f2efe8" stroke="#8a8780" stroke-width="1.4"/>
      <path d="M300 ${(22 + spring + 8).toFixed(1)} l${(Math.sin(ang * Math.PI / 180) * 7).toFixed(1)} ${(-Math.cos(ang * Math.PI / 180) * 7).toFixed(1)}" stroke="${over ? '#c0392b' : '#2b2f36'}" stroke-width="1.6" stroke-linecap="round"/>
      <path d="M300 ${(22 + spring + 17).toFixed(1)} v6" stroke="#6f6c66" stroke-width="2"/>`;
    const w = 62 + k * 18, h = 64 + k * 10, y0 = top + 6, sag = k * 9;
    const peek = inBag.slice(-4).map((id, i) => PV.obj(id, 300 - 18 + i * 12, y0 + 14 - i % 2 * 3, .42)).join('');
    $('.sqb-bag').innerHTML = `<path d="M288 ${y0} C288 ${y0 - 12} 312 ${y0 - 12} 312 ${y0}" fill="none" stroke="#6b3020" stroke-width="3.4"/>
      <g clip-path="inset(0)">${peek}</g>
      <path d="M${300 - w / 2} ${y0 + 10} C${300 - w / 2 - sag} ${y0 + h * .5} ${300 - w / 2 - sag * 1.4} ${y0 + h} ${300 - w / 2 + 6} ${y0 + h} L${300 + w / 2 - 6} ${y0 + h} C${300 + w / 2 + sag * 1.4} ${y0 + h} ${300 + w / 2 + sag} ${y0 + h * .5} ${300 + w / 2} ${y0 + 10} C${300 + w / 4} ${y0 + 14 + k * 4} ${300 - w / 4} ${y0 + 14 + k * 4} ${300 - w / 2} ${y0 + 10} Z" fill="url(#sqb-bag)"/>
      <path d="M${300 - w / 2 + 6} ${y0 + h * .55} h${w - 12} v${h * .32} q0 6 -6 6 h${-(w - 24)} q-6 0 -6 -6 z" fill="#8d3f2b"/>
      <path d="M${300 - w / 2 + 6} ${y0 + h * .55 + 7} h${w - 12}" stroke="#6b3020" stroke-width="1.2"/>
      <text x="300" y="${(y0 + h * .45).toFixed(1)}" text-anchor="middle" font-size="8" font-weight="700" fill="#f3e6dc" font-family="Pretendard, system-ui, sans-serif">비상</text>
      <ellipse cx="300" cy="${(y0 + h + 3).toFixed(1)}" rx="${(w / 2).toFixed(1)}" ry="3" fill="#000" opacity="${(.06 + k * .08).toFixed(2)}"/>`;
    $('.sqb-num').textContent = `${used()} / ${cap}`; $('.sqb-num').setAttribute('fill', over ? '#c0392b' : '#2b2f36');
  };
  const anim = () => { const target = used(); const st = shown; PV.tween(svg, 420, k => { shown = st + (target - st) * PV.ease(k); draw(); }); };
  const fly = (id, back) => {
    const fl = $('.sqb-fly');
    PV.tween(svg, 420, k => { const e = PV.ease(k), x = back ? PV.lerp(300, 200, e) : PV.lerp(200, 300, e), y = back ? PV.lerp(70, 250, e) : PV.lerp(250, 80, e) - Math.sin(e * Math.PI) * 40; fl.innerHTML = PV.obj(id, x, y, .6); }, () => { fl.innerHTML = ''; });
  };
  const upd = () => {
    if (finished) return;
    F.act.innerHTML = '';
    if (inBag.length) F.button('배낭 다 쌌어요', check);
  };
  F.say(`배낭 무게는 ${cap}칸까지예요. 재난 때 꼭 필요한 것을 골라 담아요`);
  const box = PV.pick(F, shuffle(items).map(x => ({ k: x.id, t: esc(x.n), ico: PV.objIcon(x.id), sub: '무게 ' + x.w })), { toggle: true, cols: 2 });
  box.classList.add('pv-inv');
  box.querySelectorAll('.pv-op').forEach(b => b.onclick = () => {
    if (finished) return;
    const x = items.find(z => z.id === b.dataset.k);
    const at = inBag.indexOf(x.id);
    if (at >= 0) { inBag.splice(at, 1); b.setAttribute('aria-pressed', 'false'); F.say(`뺐어요: ${x.n}`); fly(x.id, true); }
    else {
      if (used() + x.w > cap) { buzz(false); F.say('배낭이 너무 무거워요. 꼭 필요하지 않은 것을 빼요', false); const bg = $('.sqb-bag'); bg.style.transition = 'transform .12s'; bg.style.transformOrigin = '300px 40px'; bg.style.transform = 'rotate(4deg)'; later(el, 140, () => { bg.style.transform = 'rotate(-4deg)'; }); later(el, 280, () => { bg.style.transform = ''; }); return; }
      inBag.push(x.id); b.setAttribute('aria-pressed', 'true'); SFX.card(); F.say(`넣었어요: ${x.n}`); fly(x.id);
    }
    anim(); upd();
  });
  draw(); upd();
  const check = () => {
    if (finished) return; finished = true; F.act.innerHTML = '';
    const has = id => inBag.includes(id);
    const got = ess.filter(x => has(x.id)), lack = ess.filter(x => !has(x.id)), junk = items.filter(x => !x.ok && has(x.id));
    lack.forEach(x => wrong.push('no-' + x.id)); junk.forEach(x => wrong.push('junk-' + x.id));
    box.querySelectorAll('.pv-op').forEach(b => { const x = items.find(z => z.id === b.dataset.k); b.disabled = true; b.removeAttribute('aria-pressed'); if (x.ok && has(x.id)) b.classList.add('right'); else if (x.ok) b.classList.add('need'); else if (has(x.id)) b.classList.add('miss'); else b.classList.add('skip'); });
    let score = Math.max(0, got.length - junk.length);
    const perfect = !junk.length && !lack.length;
    F.say(perfect ? '꼭 필요한 것만 딱 맞게 담았어요!' : junk.length ? junk[0].why : `빠진 것: ${lack.map(x => x.n).join(', ')}`, perfect);
    later(el, junk.length || lack.length ? 2600 : 1500, () => {
      const opts = [
        { k: 'door', t: '현관 가까이, 바로 들고 나갈 수 있는 곳', ok: true, why: '급할 때 바로 들고 나가도록 현관처럼 가지고 나가기 쉬운 곳에 둬요' },
        { k: 'closet', t: '옷장 맨 안쪽 깊은 곳', why: '급할 때 꺼내기 어려워요. 가지고 나가기 쉬운 곳에 둬요' },
        { k: 'base', t: '지하 창고', why: '재난 때 가지러 가기 어렵고 위험할 수 있어요' },
      ];
      F.say('다 싼 배낭은 어디에 둘까요?');
      let first = true;
      const pb = PV.pick(F, opts);
      pb.querySelectorAll('.pv-op').forEach(b => b.onclick = () => {
        const o = opts.find(z => z.k === b.dataset.k); buzz(!!o.ok);
        if (!o.ok) { b.classList.add('miss'); b.disabled = true; first = false; F.say(o.why, false); return; }
        b.classList.add('right'); F.say(o.why, true);
        const bg = $('.sqb-bag'), sc = $('.sqb-scale');
        PV.tween(svg, 900, k => { const e = PV.ease(k); bg.setAttribute('transform', `translate(${(-170 * e).toFixed(1)} ${(60 * e).toFixed(1)})`); sc.setAttribute('opacity', (1 - e).toFixed(2)); });
        later(el, 1400, () => {
          PV.clearPick(F);
          if (first) score++; else wrong.push('place');
          const max = ess.length + 1, hasE = id => !lack.some(x => x.id === id);
          F.say('');
          keyCard(F, {
            title: '우리 집 비상 배낭',
            points: pickLv([
              { i: '물·먹을거리', t: '물과 바로 먹을 수 있는 음식, 3일(72시간)분', miss: !hasE('water') || !hasE('food') },
              { i: '빛과 소식', t: '손전등, 휴대용 라디오, 건전지와 보조배터리', miss: !hasE('light') || !hasE('radio') || !hasE('batt') },
              { i: '몸과 연락', t: byLv({ e: '구급약과 비상연락처 카드', m: '구급약, 비상연락처 카드, 호루라기, 마스크, 은박 담요', h: '구급약과 평소 먹는 약, 비상연락처, 호루라기, 중요 서류 사본' }), miss: lack.some(x => !['water', 'food', 'light', 'radio', 'batt'].includes(x.id)) },
              { i: '빼요', t: '게임기, 큰 냄비처럼 무겁고 꼭 필요하지 않은 것', miss: junk.length > 0 },
              { i: '두는 곳', t: '현관처럼 들고 나가기 쉬운 곳에, 가족 수만큼', miss: !first },
            ]),
            note: `점수 ${score} / ${max}`, next: '다음 라운드로',
          }, () => done({ score, max, wrong, skipEnd: true }));
        });
      });
    });
  };
}

// 교실 돋보기(새 디자인): 원근 교실에 실제 모양의 물건을 놓아요. 찾는 자리(id)는 예전과 같아요
function sfpHuntArt() {
  const T = (x, y, t, s = 8, c = '#3b3a37', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="600" fill="${c}" font-family="Pretendard, system-ui, sans-serif">${t}</text>`;
  const box = (x, y, w, h, c) => `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/><path d="M${x} ${y} l6 -5 h${w} l-6 5 z" fill="${PV.shade(c, 1.12)}"/><path d="M${x + w} ${y} l6 -5 v${h} l-6 5 z" fill="${PV.shade(c, .82)}"/><path d="M${x + w / 2} ${y} v${h * .45}" stroke="#b89a6a" stroke-width="3" opacity=".55"/></g>`;
  const bg = `${PV.room({ board: false })}
    <rect x="192" y="96" width="54" height="34" rx="1.5" fill="#35504a"/><rect x="192" y="129" width="54" height="3" fill="#a89a86"/>${T(219, 110, '수업 전', 7, '#dfe8e2')}${T(219, 121, '안전 점검', 7, '#dfe8e2')}`;
  const O = [
    { id: 'exit', x: 20, y: 48, w: 92, h: 172, label: '뒷문 비상구', art: `<g><rect x="34" y="40" width="28" height="9" rx="1" fill="#2f7d57" transform="skewY(-13) translate(0 9)"/>${T(49, 57, '비상구', 6.5, '#fff')}
      ${box(34, 176, 38, 32, '#c39b6b')}${box(58, 192, 40, 26, '#b38a5b')}${box(40, 150, 30, 26, '#cfa978')}</g>` },
    { id: 'door', x: 244, y: 78, w: 60, h: 94, label: '복도 방화문', art: `<g><rect x="250" y="90" width="50" height="78" fill="#8f979e"/><rect x="252" y="92" width="22" height="76" fill="#a3abb2"/><rect x="274" y="92" width="24" height="76" fill="#3c4147"/>
      <path d="M274 92 L290 98 V164 L274 168 Z" fill="#b3bac0"/><rect x="258" y="82" width="34" height="8" rx="1" fill="#b8322b"/>${T(275, 88.5, '방화문', 6, '#fff')}<path d="M286 168 l12 -6 v6 z" fill="#8a6a3c"/></g>` },
    { id: 'sign', x: 104, y: 86, w: 50, h: 42, label: '대피 안내도', art: `<g><rect x="108" y="90" width="42" height="32" fill="#f5f2ea"/><rect x="108" y="90" width="42" height="7" fill="#2f7d57"/>${T(129, 95.6, '대피 안내도', 5, '#fff')}<path d="M112 102 h34 v16 h-34 z M124 102 v16 M136 110 h10" fill="none" stroke="#8d949b" stroke-width="1"/><path d="M118 114 l8 -6 l8 4" fill="none" stroke="#c0392b" stroke-width="1.4"/></g>` },
    { id: 'bell', x: 158, y: 96, w: 30, h: 30, label: '비상벨', art: `<g><rect x="163" y="100" width="20" height="20" rx="2" fill="#b8322b"/><circle cx="173" cy="110" r="5.6" fill="#ece6dc"/><circle cx="173" cy="110" r="2.2" fill="#b8322b"/></g>` },
    { id: 'clock', x: 208, y: 52, w: 28, h: 28, label: '시계', art: `<g><circle cx="222" cy="66" r="11" fill="#f8f6f1"/><circle cx="222" cy="66" r="11" fill="none" stroke="#5b5f66" stroke-width="1.6"/><path d="M222 59 v7 l5 3" stroke="#2b2f36" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>` },
    { id: 'ext', x: 96, y: 176, w: 100, h: 72, label: '교실 앞 소화기 자리', art: `<g><rect x="112" y="186" width="14" height="40" rx="6" fill="#c63a2f"/><rect x="112" y="186" width="5" height="40" rx="3" fill="#e05a4c" opacity=".7"/><path d="M114 186 v-5 h10 v5 M124 182 q10 -2 8 14" fill="none" stroke="#2b2f36" stroke-width="2"/>
      <path d="M100 246 C98 226 114 212 132 214 C150 212 160 224 158 246 Z" fill="#5d7d68"/><path d="M132 246 C132 222 150 212 168 216 C186 218 194 232 190 246 Z" fill="#4f6f95"/><path d="M110 226 q16 -6 30 0" stroke="#3f5d4a" stroke-width="2" fill="none"/>${T(150, 240, '체육복 가방', 6.5, '#f3efe8')}</g>` },
    { id: 'plug', x: 206, y: 200, w: 92, h: 48, label: '바닥 콘센트', art: `<g><path d="M218 232 l42 -4 l4 8 l-42 4 z" fill="#eeebe4"/><path d="M252 222 l34 -3 l3 7 l-34 3 z" fill="#e2ded6"/>
      ${[0, 1, 2, 3].map(i => `<rect x="${224 + i * 9}" y="${226 - i * .8}" width="6" height="6" fill="#2b2f36"/><path d="M${227 + i * 9} ${226 - i * .8} C${224 + i * 9} ${212 - i * 3} ${214 + i * 14} ${206} ${204 + i * 22} ${200 + i * 2}" stroke="#2b2f36" stroke-width="1.6" fill="none"/>`).join('')}
      ${[0, 1, 2].map(i => `<rect x="${258 + i * 9}" y="${217 - i * .8}" width="6" height="6" fill="#3b4048"/>`).join('')}<path d="M262 236 C262 244 236 246 226 242" stroke="#2b2f36" stroke-width="1.6" fill="none"/>${T(250, 247, '문어발 콘센트', 6.5, '#3b3a37')}</g>` },
    { id: 'heater', x: 300, y: 170, w: 96, h: 78, label: '전열기', art: `<g><rect x="308" y="196" width="40" height="42" rx="5" fill="#d9d4cb"/><rect x="313" y="202" width="30" height="24" rx="3" fill="#2b2f36"/>${[0, 1, 2, 3].map(i => `<rect x="316" y="${205 + i * 5}" width="24" height="2.4" fill="#ff8a4c" opacity="${.7 + i * .05}"/>`).join('')}
      <path d="M352 178 V240 M390 178 V240 M352 184 H390" stroke="#9aa0a7" stroke-width="2"/><path d="M356 184 h14 v26 l-4 3 h-6 l-4 -3 z" fill="#8aa6c2"/><path d="M372 184 h16 v34 h-16 z" fill="#d7c39a"/><path d="M356 198 h14" stroke="#7593b0"/>${T(350, 176, '빨래 말리는 중', 6.5, '#3b3a37')}</g>` },
  ];
  return { bg, O };
}

// 점검 순찰(새 디자인): 복도 벽 앞에 실제 모양의 소화기·방화문·비상구·소화전, 옆에 점검표를 든 나
function sfpPatrolArt(kind, st) {
  const T = (x, y, t, s = 9, c = '#fff', w = 700) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="${w}" fill="${c}" font-family="Pretendard, system-ui, sans-serif">${t}</text>`;
  const floorL = Array.from({ length: 9 }, (_, i) => `<path d="M${i * 60 - 40} 250 L${200 + (i - 4) * 14} 176" stroke="#8c7b66" stroke-opacity=".25"/>`).join('') + [190, 208, 230].map(y => `<path d="M0 ${y} H400" stroke="#8c7b66" stroke-opacity=".2"/>`).join('');
  const base = `<defs><linearGradient id="spw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e5de"/><stop offset="1" stop-color="#d8d2c7"/></linearGradient>
      <linearGradient id="spf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9bba6"/><stop offset="1" stop-color="#b3a38c"/></linearGradient>
      <linearGradient id="spr" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a62c24"/><stop offset=".45" stop-color="#d9473b"/><stop offset="1" stop-color="#9e2a22"/></linearGradient>
      <radialGradient id="spg"><stop offset="0" stop-color="#7bdc9a" stop-opacity=".7"/><stop offset="1" stop-color="#7bdc9a" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="176" fill="url(#spw)"/><rect y="176" width="400" height="74" fill="url(#spf)"/>${floorL}<rect y="170" width="400" height="6" fill="#bdb3a4"/>
    <rect x="0" y="0" width="400" height="14" fill="#f3f0ea"/><rect x="60" y="4" width="70" height="5" rx="2" fill="#fffbe9"/><rect x="270" y="4" width="70" height="5" rx="2" fill="#fffbe9"/>`;
  const me = PV.person('carry', Object.assign({ x: 336, y: 244, scale: .8, flip: true }, SFP.me)) + `<rect x="312" y="150" width="16" height="21" rx="1.5" fill="#f4f1ea" transform="rotate(-8 320 160)"/><rect x="315" y="148" width="10" height="4" rx="1" fill="#8d9096" transform="rotate(-8 320 160)"/>`;
  const P = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)].map(v => v.toFixed(1)).join(' ');
  const arc = (cx, cy, r, a0, a1, c, w = 7) => `<path d="M${P(cx, cy, r, a0)} A${r} ${r} 0 0 1 ${P(cx, cy, r, a1)}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  let art = '';
  if (kind === 'ext') {
    const ang = st.g === 'g' ? -90 : -152;
    art = `<rect x="128" y="176" width="70" height="6" rx="2" fill="#000" opacity=".12"/>
      <path d="M150 92 C128 104 126 150 140 172" fill="none" stroke="#25282d" stroke-width="5" stroke-linecap="round"/>
      <rect x="144" y="88" width="44" height="88" rx="15" fill="url(#spr)"/><rect x="150" y="120" width="32" height="30" rx="3" fill="#f3efe6"/>${T(166, 135, '소화기', 8, '#a62c24')}${T(166, 145, 'ABC', 6.5, '#6b6f76', 600)}
      <rect x="156" y="72" width="20" height="18" rx="3" fill="#a3aab1"/><path d="M174 76 l28 -10" stroke="#3a3e44" stroke-width="6" stroke-linecap="round"/><path d="M160 72 l-4 -8 h18" stroke="#3a3e44" stroke-width="4" fill="none"/>
      <circle cx="166" cy="98" r="6" fill="#f7f5ef"/><path d="M166 98 L${P(166, 98, 5, ang)}" stroke="#25282d" stroke-width="1.4"/>
      ${st.pin ? `<circle cx="182" cy="80" r="5" fill="none" stroke="#e0b93a" stroke-width="2.6"/><path d="M177 80 h-6" stroke="#e0b93a" stroke-width="2.6"/>` : `<circle cx="226" cy="238" r="5" fill="none" stroke="#e0b93a" stroke-width="2.6"/><path d="M221 238 h-8" stroke="#e0b93a" stroke-width="2.6"/>${T(226, 228, '빠진 안전핀', 7.5, '#3b3a37', 600)}`}
      <path d="M172 96 L242 62" stroke="#5b5f66" stroke-width="1" stroke-dasharray="3 3"/>
      <circle cx="270" cy="60" r="40" fill="#fbfaf6"/><circle cx="270" cy="60" r="40" fill="none" stroke="#5b5f66" stroke-width="2"/>
      ${arc(270, 66, 26, -170, -118, '#d0584b')}${arc(270, 66, 26, -118, -62, '#3f9e66')}${arc(270, 66, 26, -62, -10, '#d0584b')}
      <path d="M270 66 L${P(270, 66, 25, ang)}" stroke="#25282d" stroke-width="2.6" stroke-linecap="round"/><circle cx="270" cy="66" r="3" fill="#25282d"/>${T(270, 86, '압력계', 8, '#3b3a37', 600)}`;
  } else if (kind === 'fdoor') {
    art = st.open
      ? `<rect x="118" y="30" width="150" height="146" fill="#8f979e"/><rect x="124" y="36" width="69" height="140" fill="#a3abb2"/><rect x="193" y="36" width="69" height="140" fill="#2b2f35"/>
         <path d="M193 36 L232 48 V168 L193 176 Z" fill="#b6bdc3"/><path d="M262 36 V176" stroke="#7b838a"/>${T(158, 60, '방화문', 11, '#fff')}
         <path d="M226 172 l22 -10 v10 z" fill="#8a6a3c"/>${T(252, 196, '고임목', 9, '#3b3a37', 600)}<path d="M240 188 l-6 -14" stroke="#3b3a37" stroke-width="1"/>`
      : `<rect x="118" y="30" width="150" height="146" fill="#8f979e"/><rect x="124" y="36" width="68" height="140" fill="#a3abb2"/><rect x="194" y="36" width="68" height="140" fill="#9ba3aa"/>
         <rect x="168" y="104" width="50" height="5" rx="2" fill="#6b7279"/>${T(193, 62, '방화문', 12, '#fff')}${T(193, 78, '항상 닫아 두세요', 8, '#eef0f2', 600)}`;
  } else if (kind === 'exit') {
    art = `<rect x="128" y="50" width="124" height="126" fill="#c9ced2"/><rect x="134" y="56" width="56" height="120" fill="#dfe3e6"/><rect x="190" y="56" width="56" height="120" fill="#d7dbde"/><rect x="182" y="110" width="4" height="18" rx="1.5" fill="#7b838a"/><rect x="194" y="110" width="4" height="18" rx="1.5" fill="#7b838a"/>
      ${st.lit ? `<ellipse cx="190" cy="34" rx="62" ry="22" fill="url(#spg)"/>` : ''}<rect x="150" y="22" width="80" height="24" rx="2" fill="${st.lit ? '#2f9e62' : '#6f7479'}"/>
      <circle cx="166" cy="29" r="2.6" fill="#fff"/><path d="M166 32 l-2 6 l-3 3 M164 38 l4 3 M165 34 l4 1" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>${T(200, 38, '비상구', 11, st.lit ? '#fff' : '#c9cdd1')}
      ${st.box ? `<g><rect x="118" y="132" width="54" height="44" fill="#c39b6b"/><path d="M118 132 l8 -6 h54 l-8 6 z" fill="#d3ad7e"/><rect x="164" y="146" width="60" height="30" fill="#b38a5b"/><path d="M164 146 l8 -6 h60 l-8 6 z" fill="#c49a6a"/><rect x="132" y="104" width="44" height="28" fill="#cfa978"/><path d="M132 104 l8 -6 h44 l-8 6 z" fill="#dcb98a"/></g>` : ''}`;
  } else {
    art = `<rect x="136" y="56" width="110" height="116" rx="3" fill="url(#spr)"/><rect x="146" y="66" width="90" height="22" rx="2" fill="#f3efe6"/>${T(191, 82, '소화전', 12, '#a62c24')}
      <circle cx="191" cy="128" r="26" fill="#2b2f35"/><circle cx="191" cy="128" r="20" fill="#c9473b"/><circle cx="191" cy="128" r="7" fill="#8a2a22"/><rect x="232" y="108" width="6" height="26" rx="2" fill="#7a1f19"/>
      ${st.chair ? `<g><path d="M150 236 V196 M206 236 V196 M150 196 V160" stroke="#596069" stroke-width="5" stroke-linecap="round"/><rect x="144" y="190" width="70" height="10" rx="3" fill="#4f6f95"/><rect x="144" y="156" width="12" height="40" rx="3" fill="#4f6f95"/></g>` : ''}`;
  }
  return base + art + me;
}

function sqPatrolPro(el, done, ctx, items) {
  let i = 0, score = 0, busy = true; const wrong = [], miss = new Set();
  const F = sfpFrame(el, '', `<span class="el-chip" id="pc">1 / ${items.length}</span>`);
  const svg = F.svg;
  const box = PV.pick(F, [{ k: '1', t: '1 · 정상이에요' }, { k: '0', t: '2 · 고칠 게 있어요' }], { cols: 2 });
  const btns = box.querySelectorAll('.pv-op');
  const show = () => {
    if (i >= items.length) return end();
    busy = false; const it = items[i];
    svg.innerHTML = sfpPatrolArt(it.kind, it.st);
    svg.setAttribute('aria-label', `점검 장소: ${it.n}`);
    el.querySelector('#pc').textContent = `${i + 1} / ${items.length}`;
    btns.forEach(b => { b.disabled = false; b.classList.remove('right', 'miss'); });
    F.say(`${it.n}. ` + (i === 0 ? byLv({ e: '그림을 잘 보고 정상인지, 고칠 게 있는지 골라요', m: '압력계, 안전핀, 문, 물건까지 자세히 보고 정해요' }) : '자세히 보고 정해요'));
  };
  const pick = v => {
    if (busy || i >= items.length) return; busy = true;
    const it = items[i], ok = v === !!it.ok;
    btns.forEach(b => { b.disabled = true; if ((b.dataset.k === '1') === v) b.classList.add(ok ? 'right' : 'miss'); });
    buzz(ok);
    if (ok) score++; else { wrong.push(it.id); miss.add(it.kind); }
    if (!it.ok) { const g = svg; PV.tween(g, 500, k => { g.style.opacity = String(1 - Math.sin(k * Math.PI) * .6); }, () => { g.style.opacity = ''; }); later(el, 250, () => { svg.innerHTML = sfpPatrolArt(it.kind, it.fixed) + '<g><rect x="46" y="22" width="64" height="24" rx="4" fill="#2f7d57"/><text x="78" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="Pretendard, system-ui, sans-serif">고친 뒤</text></g>'; }); }
    F.say((ok ? '맞아요. ' : '다시 봐요. ') + it.why, ok);
    i++; later(el, ok ? 1500 : 2800, show);
  };
  btns.forEach(b => b.onclick = () => pick(b.dataset.k === '1'));
  const offKeys = arKeys(el, e => { const n = keyNum(e); if (n === 1 || n === 2) { e.preventDefault(); pick(n === 1); } });
  const end = () => {
    offKeys(); F.say(''); PV.clearPick(F);
    keyCard(F, {
      title: '순찰에서 본 것',
      points: pickLv([
        { i: '소화기', t: byLv({ e: '압력계 바늘이 초록 칸에 있어야 해요. 앞을 비워 둬요', m: '압력계 바늘은 초록 칸, 안전핀은 꽂힌 채로. 앞은 늘 비워 둬요' }), miss: miss.has('ext') },
        { i: '방화문', t: '늘 닫혀 있어야 연기를 막아요. 고임목으로 열어 두지 않아요', miss: miss.has('fdoor') },
        { i: '비상구', t: '앞에 물건을 두지 않고, 초록 유도등이 켜져 있는지 봐요', miss: miss.has('exit') },
        { i: '소화전', t: '문 앞을 막지 않아요', miss: miss.has('hyd'), lv: 'mh' },
        { i: '알리기', t: '고장이나 막힌 곳을 보면 선생님께 바로 알려요' },
      ]),
      note: `점수 ${score} / ${items.length}`, next: '스테이지 결과로',
    }, () => done({ score, max: items.length, wrong, skipEnd: true }));
  };
  show();
}

// 대피 지도(새 디자인): 위에서 본 실제 건물 평면. 벽은 두께가 있고, 계단은 계단참, 과학실에는 불빛이 비쳐요
function sfpPlan(MAP) {
  const S = 100, RN = MAP.length, CN = MAP[0].length;
  let g = `<defs><pattern id="spt" width="25" height="25" patternUnits="userSpaceOnUse"><rect width="25" height="25" fill="#e3ddd2"/><path d="M25 0 V25 H0" fill="none" stroke="#cfc7b9" stroke-width="1.2"/></pattern>
    <pattern id="spwd" width="100" height="12" patternUnits="userSpaceOnUse"><rect width="100" height="12" fill="#b99a74"/><path d="M0 12 H100 M40 0 V12" stroke="#a5865f" stroke-width="1"/></pattern>
    <radialGradient id="spfire"><stop offset="0" stop-color="#ffb15c"/><stop offset=".45" stop-color="#e8622f" stop-opacity=".85"/><stop offset="1" stop-color="#e8622f" stop-opacity="0"/></radialGradient></defs>
    <rect width="${CN * S}" height="${RN * S}" fill="url(#spt)"/>`;
  const T = (x, y, t, c = '#fff') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="17" font-weight="700" fill="${c}" font-family="Pretendard, system-ui, sans-serif">${t}</text>`;
  MAP.forEach((row, r) => [...row].forEach((ch, c) => {
    const x = c * S, y = r * S;
    if (ch === '#') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#6f7277"/><rect x="${x + 4}" y="${y + 4}" width="${S - 8}" height="${S - 8}" fill="#85888d"/><rect x="${x + 4}" y="${y + 4}" width="${S - 8}" height="10" fill="#979a9f"/>`;
    if (ch === 'F') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="url(#spwd)"/><circle cx="${x + 50}" cy="${y + 55}" r="62" fill="url(#spfire)" class="sp-glow"/><path class="sp-flame" d="M${x + 40} ${y + 80} C${x + 30} ${y + 60} ${x + 46} ${y + 52} ${x + 44} ${y + 34} C${x + 56} ${y + 46} ${x + 62} ${y + 40} ${x + 60} ${y + 26} C${x + 74} ${y + 44} ${x + 72} ${y + 66} ${x + 62} ${y + 80} Z" fill="#f08a3c"/>`;
    if (ch === 'M') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="url(#spwd)"/>${[0, 1].map(i => [0, 1].map(j => `<rect x="${x + 18 + j * 38}" y="${y + 38 + i * 26}" width="26" height="14" rx="2" fill="#d7c29f"/>`).join('')).join('')}`;
    if (ch === 'S' || ch === 'E') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#cfd3d6"/>${Array.from({ length: 7 }, (_, i) => `<rect x="${x + 10}" y="${y + 20 + i * 10}" width="${S - 20}" height="8" fill="${i % 2 ? '#b7bcc0' : '#c3c8cc'}"/>`).join('')}<rect x="${x + 22}" y="${y + 4}" width="56" height="13" rx="2" fill="#2f9e62"/>`;
    if (ch === 'V') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#b3b8bd"/><rect x="${x + 14}" y="${y + 14}" width="34" height="72" fill="#9aa0a6"/><rect x="${x + 52}" y="${y + 14}" width="34" height="72" fill="#a6acb2"/>`;
  }));
  // 복도 벽 쪽 초록 유도등
  g += `<rect x="108" y="96" width="20" height="8" rx="2" fill="#4fc47f"/><rect x="408" y="296" width="20" height="8" rx="2" fill="#4fc47f"/>`;
  return `<svg class="sp-plan" viewBox="0 0 ${CN * S} ${RN * S}" preserveAspectRatio="none" aria-hidden="true" data-calm="1">${g}</svg>`;
}
const sfpTop = (color = '#b98a4e') => `<svg viewBox="-20 -20 40 40" class="sp-tok" aria-hidden="true"><ellipse cx="0" cy="3" rx="15" ry="9" fill="#000" opacity=".18"/><ellipse cx="0" cy="0" rx="14" ry="8" fill="${color}"/><circle cx="0" cy="-1" r="6.6" fill="#2a2420"/><path d="M-4 -6 a6 6 0 0 1 8 0" fill="#e4b794"/></svg>`;

// 문손잡이(새 디자인): 복도의 실제 문. 확인하면 쪼그려 앉은 내가 손등을 손잡이에 대요. 뜨거운 문은 틈이 붉게 빛나고, 연기 문은 아래 틈으로 연기가 새요
function sfpDoorArt(d, rev, noMe) {
  const hot = rev && d.hot;
  const T = (x, y, t, s = 11, c = '#fff') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="700" fill="${c}" font-family="Pretendard, system-ui, sans-serif">${t}</text>`;
  const puffs = d.smoke ? `<g filter="url(#sdb)" class="sd-smk">${[0, 1, 2, 3, 4].map(i => `<ellipse class="sd-p" style="animation-delay:${-i * .6}s" cx="${140 + i * 26}" cy="200" rx="26" ry="10" fill="#585c63" opacity=".75"/>`).join('')}</g>` : '';
  const me = rev && !noMe ? PV.person({ hip: [-10, -58], tilt: 30, head: -18, nf: [18, -4], ff: [-22, -4], nh: [52, -106], fh: [24, -60], cloth: true }, Object.assign({ x: 272, y: 240, scale: .86, flip: true }, SFP.me)) : '';
  return `<svg viewBox="0 0 400 250" class="sq-dsvg pv-dsvg" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-calm="1"><defs>
      <linearGradient id="sdw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8e3da"/><stop offset="1" stop-color="#d5cec2"/></linearGradient>
      <linearGradient id="sdd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${d.fire ? '#8f979e' : '#9a7a5e'}"/><stop offset=".5" stop-color="${d.fire ? '#a7afb6' : '#b48f6e'}"/><stop offset="1" stop-color="${d.fire ? '#8f979e' : '#9a7a5e'}"/></linearGradient>
      <radialGradient id="sdh"><stop offset="0" stop-color="#ff6a3d" stop-opacity=".9"/><stop offset="1" stop-color="#ff6a3d" stop-opacity="0"/></radialGradient>
      <filter id="sdb" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <rect width="400" height="190" fill="url(#sdw)"/><rect y="186" width="400" height="64" fill="#b9ab96"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${i * 60 - 40} 250 L${160 + i * 10} 188" stroke="#9c8f7c" stroke-opacity=".35"/>`).join('')}<path d="M0 206 H400 M0 228 H400" stroke="#9c8f7c" stroke-opacity=".25"/><rect y="184" width="400" height="5" fill="#a89c8a"/>
    <path d="M0 0 L56 20 V196 L0 250 Z" fill="#cdc6ba"/><rect x="0" y="0" width="400" height="12" fill="#f1eee8"/><rect x="170" y="3" width="60" height="5" rx="2" fill="#fffbe9"/>
    <rect x="300" y="40" width="44" height="14" rx="2" fill="#2f9e62"/><text x="322" y="50.5" text-anchor="middle" font-size="8" font-weight="700" fill="#fff" font-family="Pretendard, system-ui, sans-serif">비상구 →</text>
    <rect x="70" y="136" width="12" height="32" rx="5" fill="#c63a2f"/><rect x="68" y="168" width="16" height="4" fill="#000" opacity=".12"/>
    <rect x="128" y="26" width="124" height="162" fill="#6d5b4c"/><rect x="136" y="32" width="108" height="154" fill="url(#sdd)"/>
    ${d.fire ? T(190, 62, '방화문', 13) + T(190, 78, '항상 닫아 두세요', 8, '#eef0f2') : `<rect x="152" y="46" width="76" height="46" rx="2" fill="#aebfca"/><path d="M152 46 l76 46" stroke="#fff" stroke-opacity=".3" stroke-width="6"/>`}
    <rect x="136" y="184" width="108" height="3" fill="#1f1d1b"/>
    ${hot ? `<rect x="130" y="182" width="120" height="8" fill="url(#sdh)"/><path d="M134 32 v154 M246 32 v154" stroke="#ff7a45" stroke-width="2.5" opacity=".7"/><circle cx="216" cy="120" r="22" fill="url(#sdh)"/>` : ''}
    <rect x="206" y="114" width="26" height="8" rx="4" fill="${hot ? '#d94a2b' : '#c9c2b2'}"/><circle cx="210" cy="118" r="6" fill="${hot ? '#e0553a' : '#d6d0c2'}"/>
    ${puffs}${me}
  </svg>`;
}

// 하굣길(새 디자인): 위에서 본 동네 길. 유리 건물, 간판, 담장, 공원 나무가 실제 모양이에요
function sfpStreetPlan(MAP) {
  const S = 100, RN = MAP.length, CN = MAP[0].length;
  let g = `<defs><pattern id="sst" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="#8d9096"/><circle cx="12" cy="18" r="1" fill="#7e8187"/><circle cx="36" cy="40" r="1.2" fill="#9a9da2"/></pattern>
    <pattern id="sbr" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#a86a52"/><path d="M0 12 H24 M12 0 V6 M0 6 H24 M6 6 V12 M18 6 V12" stroke="#8a5442" stroke-width="1.2"/></pattern>
    <linearGradient id="sgl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#cfe3ee"/><stop offset=".5" stop-color="#9fc0d3"/><stop offset="1" stop-color="#d9ebf2"/></linearGradient></defs>
    <rect width="${CN * S}" height="${RN * S}" fill="url(#sst)"/>`;
  MAP.forEach((row, r) => [...row].forEach((ch, c) => {
    const x = c * S, y = r * S;
    if (ch === '.' || ch === 'S') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#c9c3b8"/><path d="M${x} ${y + 50} H${x + S}" stroke="#d9d4cb" stroke-width="2" stroke-dasharray="14 10"/>`;
    if (ch === '#') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#a7a39b"/><rect x="${x + 6}" y="${y + 6}" width="${S - 12}" height="${S - 12}" fill="#b9b5ad"/><rect x="${x + 20}" y="${y + 22}" width="24" height="16" fill="#9a968e"/><rect x="${x + 56}" y="${y + 56}" width="18" height="18" fill="#9a968e"/>`;
    if (ch === 'W') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="url(#sgl)"/><path d="M${x + 33} ${y} V${y + S} M${x + 66} ${y} V${y + S}" stroke="#eef5f8" stroke-width="3"/><path d="M${x + 8} ${y + 80} L${x + 40} ${y + 10}" stroke="#fff" stroke-opacity=".5" stroke-width="6"/>`;
    if (ch === 'G') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#c9c3b8"/><rect x="${x}" y="${y + 36}" width="${S}" height="28" fill="url(#sbr)"/><rect x="${x}" y="${y + 36}" width="${S}" height="5" fill="#c48470"/>`;
    if (ch === 'N') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#c9c3b8"/><rect x="${x + 10}" y="${y + 12}" width="80" height="30" rx="3" fill="${['#c24a3e', '#2f6f9a', '#d19a2a'][(r + c) % 3]}"/><rect x="${x + 14}" y="${y + 44}" width="72" height="8" fill="#000" opacity=".16"/>`;
    if (ch === 'Y') g += `<rect x="${x}" y="${y}" width="${S}" height="${S}" fill="#86a76a"/>${[[28, 30, 18], [72, 66, 22]].map(([a, b, rr]) => `<circle cx="${x + a + 4}" cy="${y + b + 5}" r="${rr}" fill="#000" opacity=".15"/><circle cx="${x + a}" cy="${y + b}" r="${rr}" fill="#5f8a4c"/><circle cx="${x + a - 5}" cy="${y + b - 5}" r="${rr * .55}" fill="#78a35f"/>`).join('')}`;
    if (ch === 'S') g += `<rect x="${x + 6}" y="${y + 6}" width="14" height="14" fill="#8d7d6c"/><rect x="${x + 80}" y="${y + 6}" width="14" height="14" fill="#8d7d6c"/><path d="M${x + 20} ${y + 13} H${x + 80}" stroke="#6b5d50" stroke-width="3" stroke-dasharray="6 4"/>`;
  }));
  return `<svg class="sp-plan" viewBox="0 0 ${CN * S} ${RN * S}" preserveAspectRatio="none" aria-hidden="true" data-calm="1">${g}</svg>`;
}

// 때 맞추기(새 디자인): 시간 막대 위에 실제 장면. 불이 자라고, 연기가 내려오고, 교실이 흔들려요. 맞게 누를 때마다 내 자세가 바뀌어요
function sfpTimeScene(fit) {
  fit.classList.add('pv-tm');
  fit.insertAdjacentHTML('afterbegin', `<svg class="tm-pv" viewBox="0 30 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="지금 상황 그림" data-calm="1"><defs>${PV.smokeDefs()}
    <radialGradient id="stf"><stop offset="0" stop-color="#ffd27a"/><stop offset=".5" stop-color="#f07a34"/><stop offset="1" stop-color="#d9452a" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world">${PV.room({ boardText: '' })}<g class="st-desk"></g>
      <g class="st-bell"><path d="M80 104 L92 101 V117 L80 120 Z" fill="#b8322b"/><circle cx="86" cy="110.5" r="3.6" fill="#e9e3da"/></g>
      <g class="st-can"><path d="M110 246 L106 214 H134 L130 246 Z" fill="#7b838a"/><rect x="104" y="210" width="32" height="6" rx="2" fill="#8f979e"/></g>
      <g class="st-fire" transform="translate(120 214)"><ellipse cx="0" cy="-20" rx="26" ry="34" fill="url(#stf)" opacity=".8"/><path class="st-fl" d="M-12 0 C-18 -18 -4 -26 -6 -44 C4 -32 10 -38 8 -56 C22 -36 20 -14 12 0 Z" fill="#f08a3c"/><path d="M-5 0 C-8 -10 0 -16 -1 -26 C6 -18 8 -10 5 0 Z" fill="#ffd27a"/></g>
      <g class="st-spray"></g><g class="st-me"></g>${PV.smoke(14)}</g>
    <rect class="st-red" width="400" height="250" fill="#ff3b2f" opacity="0"/></svg>`);
  const svg = fit.querySelector('.tm-pv'), $ = s => svg.querySelector(s);
  let tag = '', k = 0, P = 0, seg = null, walk = 0, fire = 1, alarm = 0;
  const me = t => {
    let pose = 'idle', x = 230, flip = true;
    if (tag === 'ext') { pose = k >= 3 ? { hip: [0, -84], tilt: 10, head: -6, nf: [12, -4], ff: [-8, -4], nh: [30, -86], fh: [22, -100] } : k >= 1 ? (k === 1 ? 'shout' : 'carry') : 'idle'; x = 200; }
    if (tag === 'alarm') { pose = k >= 2 ? { hip: [0, -84], tilt: 4, head: -14, nf: [6, -4], ff: [-6, -4], nh: [64, -120], fh: [-4, -78] } : k >= 1 ? 'shout' : 'idle'; x = k >= 2 ? 150 : 230; }
    if (tag === 'evac') { pose = k >= 3 ? PV.walkPose(t * 8, true) : k >= 2 ? 'crouch' : k >= 1 ? 'shout' : 'idle'; x = k >= 3 ? Math.max(40, 230 - walk) : 230; }
    if (tag === 'quake') { pose = k === 1 ? 'duck' : k >= 2 ? PV.walkPose(t * 7) : 'idle'; x = k === 1 ? PV.floorX(.62, .12) - 6 : k >= 2 ? Math.max(40, 200 - walk) : 200; flip = k !== 1; }
    const pp = typeof pose === 'string' ? pose : pose;
    const flipEff = tag === 'alarm' && k >= 2 ? true : flip;
    $('.st-me').innerHTML = PV.person(pp, Object.assign({ x, y: tag === 'quake' && k === 1 ? PV.floorY(.12) - 2 : 244, scale: .8, flip: flipEff }, SFP.me))
      + (tag === 'ext' && k >= 2 ? `<g transform="translate(${x - 22} 178)"><rect x="-5" y="0" width="10" height="26" rx="4" fill="#c63a2f"/><path d="M0 0 v-5" stroke="#2b2f36" stroke-width="3"/></g>` : '');
  };
  let last = 0;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    const shaking = tag === 'quake' && seg && seg.id === 'shake';
    PV.shake(svg, t, shaking ? 3 : 0);
    const smokeD = tag === 'evac' ? 30 + P * 120 : tag === 'alarm' ? 10 + P * 80 : tag === 'ext' ? 10 + P * 40 : 0;
    PV.smokeTo(svg, smokeD, t);
    $('.pv-smoke').style.display = tag === 'quake' ? 'none' : '';
    const showFire = tag === 'ext' || tag === 'alarm';
    $('.st-fire').style.display = showFire ? '' : 'none'; $('.st-can').style.display = showFire ? '' : 'none';
    if (showFire) { const h = tag === 'alarm' ? .35 : fire * (.45 + P * 1.4); $('.st-fire').setAttribute('transform', `translate(120 214) scale(${(.7 + h * .5).toFixed(2)} ${h.toFixed(2)})`); }
    if (tag === 'ext' && k >= 4) fire = Math.max(0, fire - dt * 1.2);
    $('.st-spray').innerHTML = tag === 'ext' && k >= 4 && fire > 0 ? `<path d="M176 160 L132 190 L140 214 Z" fill="#f4f6f8" opacity=".75" filter="url(#pvblur)"/>` : '';
    if (alarm) $('.st-red').setAttribute('opacity', ((Math.sin(t * 9) + 1) / 2 * .1).toFixed(3));
    if ((tag === 'evac' && k >= 3) || (tag === 'quake' && k >= 2)) walk += dt * 40;
    me(t);
  });
  return {
    start(R) { tag = R.tag; k = 0; P = 0; walk = 0; fire = 1; alarm = 0; $('.st-red').setAttribute('opacity', 0); $('.st-desk').innerHTML = tag === 'quake' ? PV.desk(.62, .12) : ''; if (tag === 'quake') svg.querySelector('.pv-world').appendChild($('.st-desk')); },
    tick(p, s) { P = p; seg = s; },
    step(kk, id) { k = kk; if (id === 'bell') alarm = 1; },
  };
}

// 동네 지도(새 디자인): 비스듬히 내려다본 실제 동네. 길, 건널목, 나무 그림자, 벽돌 담장, 간판 상가, 지하상가 입구, 유리 건물, 운동장 트랙
function sfpTownArt() {
  const T = (x, y, t, s = 9, c = '#2b2f36') => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="700" fill="${c}" font-family="Pretendard, system-ui, sans-serif">${t}</text>`;
  const tree = (x, y, r) => `<ellipse cx="${x + 4}" cy="${y + r * .7}" rx="${r}" ry="${r * .45}" fill="#000" opacity=".16"/><circle cx="${x}" cy="${y}" r="${r}" fill="#5f8a4c"/><circle cx="${x - r * .35}" cy="${y - r * .35}" r="${r * .5}" fill="#79a460"/>`;
  return `<svg viewBox="0 0 400 250" class="sq-map pv-map" role="img" aria-label="비스듬히 내려다본 우리 동네" data-calm="1"><defs>
      <pattern id="stb" width="12" height="6" patternUnits="userSpaceOnUse"><rect width="12" height="6" fill="#a86a52"/><path d="M0 6 H12 M6 0 V3 M0 3 H12 M3 3 V6 M9 3 V6" stroke="#8a5442" stroke-width=".8"/></pattern>
      <linearGradient id="stg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4e6ef"/><stop offset=".5" stop-color="#9fc0d3"/><stop offset="1" stop-color="#d9ebf2"/></linearGradient></defs>
    <rect width="400" height="250" fill="#cfc9be"/>
    <path d="M0 113 h400 v22 h-400 z M189 0 h22 v250 h-22 z" fill="#7f8389"/><path d="M0 124 h400 M200 0 v250" stroke="#e9e6df" stroke-width="1.6" stroke-dasharray="10 8"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="${166 + i * 0}" y="${114 + i * 4.4}" width="0" height="0"/><rect x="${213}" y="${114 + i * 4.4}" width="16" height="2.4" fill="#eceae4"/><rect x="${171}" y="${114 + i * 4.4}" width="16" height="2.4" fill="#eceae4"/>`).join('')}
    <rect x="14" y="12" width="128" height="96" rx="8" fill="#8fb272"/>${tree(40, 40, 12)}${tree(72, 74, 14)}${tree(112, 36, 11)}${tree(120, 86, 10)}<path d="M20 98 C60 80 90 60 136 56" stroke="#d9cfb9" stroke-width="5" fill="none"/>
    <rect x="152" y="12" width="30" height="96" fill="#c9c3b8"/><rect x="156" y="14" width="10" height="94" fill="url(#stb)"/><rect x="156" y="14" width="10" height="3" fill="#c48470"/>
    <rect x="212" y="12" width="172" height="96" fill="#d9d3c8"/>${[0, 1, 2].map(k => `<rect x="${220 + k * 56}" y="18" width="50" height="60" fill="${['#e9e2d6', '#e2dccf', '#ebe5da'][k]}"/><rect x="${222 + k * 56}" y="22" width="46" height="14" rx="2" fill="${['#c24a3e', '#2f6f9a', '#d19a2a'][k]}"/><rect x="${224 + k * 56}" y="44" width="42" height="30" fill="#a9c3d2"/><rect x="${224 + k * 56}" y="78" width="42" height="4" fill="#000" opacity=".12"/>`).join('')}
    <rect x="14" y="140" width="108" height="98" fill="#bdb7ad"/><path d="M40 238 v-38 h56 v38" fill="#4f5358"/>${[0, 1, 2, 3].map(k => `<path d="M42 ${208 + k * 8} h52" stroke="#8d9196" stroke-width="3"/>`).join('')}<rect x="36" y="190" width="64" height="10" rx="2" fill="#2f6f9a"/>${T(68, 198, '지하상가 입구', 7, '#fff')}
    <rect x="130" y="140" width="52" height="98" fill="url(#stg)"/>${[0, 1, 2, 3].map(k => `<path d="M130 ${160 + k * 20} h52" stroke="#eef5f8" stroke-width="2"/>`).join('')}<path d="M156 140 v98" stroke="#eef5f8" stroke-width="2"/><path d="M136 230 L160 150" stroke="#fff" stroke-opacity=".45" stroke-width="6"/>
    <rect x="212" y="140" width="172" height="98" fill="#c7a77f"/><rect x="230" y="156" width="136" height="66" rx="33" fill="none" stroke="#efe8dc" stroke-width="2.6"/><rect x="242" y="168" width="112" height="42" rx="21" fill="#86a76a"/><rect x="346" y="146" width="32" height="16" fill="#e8e1d4"/>
    <g transform="translate(178 104)"><path d="M0 14 l22 -16 l22 16 v18 h-44z" fill="#f3efe6"/><path d="M-3 15 l25 -19 l25 19" fill="none" stroke="#a0473a" stroke-width="4"/><rect x="17" y="20" width="10" height="12" fill="#8d6e55"/></g>
  </svg>`;
}


// 결정의 순간(새 디자인): 장면마다 실제 공간을 그리고, 고른 행동대로 사람이 움직여요
function sdcScene() {
  let svg = null, LP = null, S = null, last = 0, t0 = 0;
  const f1 = v => Math.round(v * 10) / 10;
  const A = (o) => Object.assign({ x: 0, y: 240, s: .8, gx: null, gy: null, gs: null, op: 1, gop: 1, pose: 'idle', flip: false, sp: 90, crouch: false, wait: 0, then: null }, o);
  // 사람을 목표 자리로 옮겨요. 움직이는 동안은 걷는 자세예요
  const step = (a, dt, t) => {
    if (a.wait > 0) { a.wait -= dt; return false; }
    let moving = false;
    if (a.gx != null) {
      const dx = a.gx - a.x, dy = (a.gy ?? a.y) - a.y, d = Math.hypot(dx, dy);
      if (d > 1) { const k = Math.min(1, dt * a.sp / d); a.x += dx * k; a.y += dy * k; if (a.gs != null) a.s += (a.gs - a.s) * k; a.flip = dx < -.3 ? true : dx > .3 ? false : a.flip; moving = true; }
      else { a.x = a.gx; a.y = a.gy ?? a.y; if (a.gs != null) a.s = a.gs; a.gx = a.gy = a.gs = null; if (a.then) { const f = a.then; a.then = null; f(a); } }
    }
    if (Math.abs(a.gop - a.op) > .01) a.op += Math.sign(a.gop - a.op) * Math.min(Math.abs(a.gop - a.op), dt * 1.2);
    return moving;
  };
  const drawA = (a, t, look) => {
    if (a.op <= .02) return '';
    const mv = a._mv, pose = mv ? PV.walkPose(t * (a.crouch ? 8 : 10) + a.x * .01, a.crouch) : a.pose;
    const fig = PV.person(pose, Object.assign({ x: a.x, y: a.y, scale: a.s, flip: a.flip }, look));
    return a.op < .99 ? `<g opacity="${f1(a.op)}">${fig}</g>` : fig;
  };
  const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 9}" font-weight="${o.w || 600}" fill="${o.c || '#fff'}" font-family="Pretendard, system-ui, sans-serif">${t}</text>`;

  // ---- 장면 배경 ----
  const BG = {
    n1: () => `${PV.room({ board: false, window: false, door: false, cab: false })}
      <rect x="168" y="84" width="64" height="84" fill="#3b3733"/><rect x="168" y="84" width="64" height="84" fill="url(#sdcfire)"/>
      <path d="M96 44 V168 M304 44 V168" stroke="#c9c1b4" stroke-width="2"/>
      <path d="M22 236 L22 74 L58 66 L58 190 Z" fill="#8f7560"/><path d="M22 74 L58 66 V190" fill="none" stroke="#6a5546" stroke-width="2"/>
      <path d="M26 56 L54 50 L54 62 L26 68 Z" fill="#3f6f9a"/>${txt(40, 63, '화장실', { s: 6 })}
      <path d="M72 204 L72 96 L90 92 L90 176 Z" fill="#9a7e68"/>
      <g class="sdc-bell"><path d="M338 112 L352 110 L352 132 L338 133 Z" fill="#c63a2f"/><circle cx="345" cy="121" r="4" fill="#e9e2d6"/><circle class="sdc-bellglow" cx="345" cy="121" r="16" fill="#ff5a3c" opacity="0"/></g>
      <path d="M358 176 L366 175 L366 204 L358 206 Z" fill="#c63a2f"/>
      <path d="M320 60 L348 56 L348 66 L320 70 Z" fill="#2f9e62"/>${txt(334, 66, '비상구 →', { s: 5.5 })}`,
    n2: () => `${PV.room({ board: false, window: false, door: false, cab: false })}
      <rect x="128" y="70" width="80" height="98" fill="#8e959b"/><rect x="134" y="76" width="68" height="92" fill="#2c3137"/>
      <g class="sdc-el"><rect class="sdc-l" x="134" y="76" width="34" height="92" fill="url(#sdcmet)"/><rect class="sdc-r" x="168" y="76" width="34" height="92" fill="url(#sdcmet)"/></g>
      <rect x="150" y="56" width="36" height="12" rx="2" fill="#1f2328"/><text class="sdc-ind" x="168" y="65" text-anchor="middle" font-size="8" font-weight="700" fill="#f2b440" font-family="Pretendard, system-ui, sans-serif">3</text>
      <rect x="216" y="112" width="8" height="16" rx="2" fill="#b7bdc2"/><circle class="sdc-btn" cx="220" cy="119" r="2.4" fill="#e6e1d7"/>
      <rect x="244" y="86" width="44" height="82" fill="#6d5b4c"/><rect x="248" y="90" width="36" height="78" fill="#9a7a5e"/><circle cx="278" cy="130" r="2" fill="#d6d0c2"/>
      <rect x="244" y="70" width="44" height="12" rx="2" fill="#2f9e62"/>${txt(266, 79, '계단 →', { s: 7 })}
      ${txt(168, 48, '불이 나면 엘리베이터 사용 금지', { s: 5.5, c: '#5b6270', w: 500 })}
      <rect class="sdc-dim" width="400" height="250" fill="#0d0f12" opacity="0"/>`,
    n3: () => sfpDoorArt({ hot: true, fire: true, smoke: true }, true, true).replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '')
      + `<rect class="sdc-gap" x="136" y="32" width="0" height="154" fill="#2a2320"/><rect class="sdc-gapf" x="136" y="32" width="0" height="154" fill="url(#sdcfire)"/>`,
    n4: () => `${PV.room({ board: false, cab: false })}
      <rect x="112" y="58" width="96" height="34" rx="2" fill="#f4efe4"/>${txt(160, 71, '오늘의 급식', { s: 8, c: '#5b4a3a', w: 700 })}<path d="M124 80 h40 M124 86 h56" stroke="#b9ab96" stroke-width="2"/>
      <rect x="104" y="128" width="196" height="40" fill="#b9bfc4"/><rect x="104" y="124" width="196" height="6" fill="#d9dde0"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${116 + i * 36}" y="116" width="26" height="8" rx="2" fill="#c8ced3"/>`).join('')}
      <g class="sdc-tb2">${sdcTable(.16, .84, .58)}</g>`,
    n5: () => sfpField([]),
  };
  function sdcTable(u0, u1, d, trays) {
    const y = PV.floorY(d), s = PV.scaleAt(d), x0 = PV.floorX(u0, d), x1 = PV.floorX(u1, d), h = 56 * s, dp = 26 * s, top = '#d8cfc0';
    const k = ((x0 + x1) / 2 - 200) / 200 * 6 * s;
    const legs = [x0 + 6 * s, x1 - 6 * s, (x0 + x1) / 2].map(x => `<path d="M${f1(x)} ${f1(y)} v${f1(-h)}" stroke="#7d848d" stroke-width="${f1(3 * s)}"/>`).join('');
    const tr = trays ? Array.from({ length: trays }, (_, i) => { const tx = x0 + (i + .5) * (x1 - x0) / trays; return `<g class="sdc-tray" data-i="${i}" data-x="${f1(tx)}"><rect x="${f1(tx - 14 * s)}" y="${f1(y - h - dp * .5)}" width="${f1(28 * s)}" height="${f1(9 * s)}" rx="${f1(2 * s)}" fill="#9fb0bc"/><circle cx="${f1(tx - 6 * s)}" cy="${f1(y - h - dp * .32)}" r="${f1(3 * s)}" fill="#f1efe8"/><rect x="${f1(tx + 1 * s)}" y="${f1(y - h - dp * .45)}" width="${f1(9 * s)}" height="${f1(4 * s)}" fill="#c9843e"/></g>`; }).join('') : '';
    return `${legs}<path d="M${f1(x0)} ${f1(y - h)} L${f1(x1)} ${f1(y - h)} L${f1(x1 - 5 * s - k)} ${f1(y - h - dp * .6)} L${f1(x0 + 5 * s - k)} ${f1(y - h - dp * .6)} Z" fill="${top}"/><rect x="${f1(x0)}" y="${f1(y - h)}" width="${f1(x1 - x0)}" height="${f1(4 * s)}" fill="#a99f8f"/>${tr}`;
  }
  const FALL = { hip: [0, -16], tilt: 86, head: 84, nf: [54, -3], ff: [48, -6], nh: [70, -4], fh: [62, -12] };
  const CALL = Object.assign({}, PV.POSE.phone);

  const build = (id) => {
    const defs = `<defs>${PV.smokeDefs()}<radialGradient id="sdcfire" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#ff7a3d" stop-opacity=".85"/><stop offset=".55" stop-color="#c2452a" stop-opacity=".35"/><stop offset="1" stop-color="#c2452a" stop-opacity="0"/></radialGradient>
      <linearGradient id="sdcmet" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a7aeb4"/><stop offset=".5" stop-color="#cfd4d8"/><stop offset="1" stop-color="#a0a7ad"/></linearGradient></defs>`;
    const smk = ['n1', 'n2', 'n3'].includes(id) ? PV.smoke(14) : '';
    svg.innerHTML = `${defs}<g class="pv-world">${BG[id]()}<g class="sdc-act"></g><g class="sdc-front"></g></g>${smk}<rect class="sdc-flash" width="400" height="250" fill="#ff3b2f" opacity="0" pointer-events="none"/>`;
    S = { id, smoke: 0, gsmoke: 0, amp: 0, flash: 0, el: 0, gel: 0, dim: 0, gap: 0, ggap: 0, a: {}, lampDrop: 0, trays: 0 };
    const me = SFP.me, K = SFP.kids, T = SFP.teacher;
    if (id === 'n1') { S.smoke = S.gsmoke = 46; S.a.me = A({ x: 128, y: 240, s: .8, look: me }); svg.setAttribute('aria-label', '학교 복도. 복도 끝에서 연기가 나오고 벽에 비상벨이 있어요'); }
    if (id === 'n2') { S.smoke = S.gsmoke = 24; S.a.fr = A({ x: 196, y: 206, s: .6, pose: 'reach', look: K[0] }); S.a.me = A({ x: 96, y: 240, s: .8, look: me }); svg.setAttribute('aria-label', '엘리베이터 앞. 친구가 버튼을 누르고, 오른쪽에 계단 문이 있어요'); }
    if (id === 'n3') { S.smoke = S.gsmoke = 20; S.a.me = A({ x: 272, y: 240, s: .86, flip: true, pose: { hip: [-10, -58], tilt: 30, head: -18, nf: [18, -4], ff: [-22, -4], nh: [52, -106], fh: [24, -60], cloth: true }, look: me }); svg.setAttribute('aria-label', '계단 문 앞. 문틈이 붉고 손잡이가 뜨거워요. 나는 낮은 자세로 손등을 대 봐요'); }
    if (id === 'n4') {
      S.amp = 2.4; S.trays = 1;
      S.a.k1 = A({ x: PV.floorX(.3, .58), y: PV.floorY(.58) + 2, s: PV.scaleAt(.58) * .78, pose: 'sit', look: K[1] });
      S.a.k2 = A({ x: PV.floorX(.66, .58), y: PV.floorY(.58) + 2, s: PV.scaleAt(.58) * .78, pose: 'sit', flip: true, look: K[3] });
      S.a.me = A({ x: 300, y: 244, s: .8, pose: 'carry', flip: true, look: me });
      svg.setAttribute('aria-label', '흔들리는 급식실. 전등이 흔들리고 식판이 미끄러져요');
    }
    if (id === 'n5') {
      const xs = [96, 136, 216, 256, 296];
      xs.forEach((x, i) => { S.a['k' + i] = A({ x, y: 198, s: .5, pose: 'stand', look: K[i % 4] }); });
      S.a.te = A({ x: 340, y: 204, s: .56, pose: 'carry', flip: true, look: Object.assign({ item: 'clip' }, T) });
      S.a.me = A({ x: 66, y: 244, s: .8, look: me });
      svg.setAttribute('aria-label', '운동장에 반 친구들이 줄을 섰어요. 줄 가운데가 한 자리 비어 있고, 선생님이 명단을 들고 있어요');
    }
  };
  const render = (t, dt) => {
    const $ = s => svg.querySelector(s);
    if (S.amp) PV.shake(svg, t, S.amp);
    if (Math.abs(S.gsmoke - S.smoke) > .5) S.smoke += Math.sign(S.gsmoke - S.smoke) * Math.min(Math.abs(S.gsmoke - S.smoke), dt * 60);
    if (svg.querySelector('.pv-smoke')) PV.smokeTo(svg, S.smoke, t);
    const fl = $('.sdc-flash'); if (fl) fl.setAttribute('opacity', S.flash ? f1((.5 + .5 * Math.sin(t * 7)) * .3) : '0');
    const bg = $('.sdc-bellglow'); if (bg) bg.setAttribute('opacity', S.flash ? f1(.4 + .4 * Math.sin(t * 7)) : '0');
    if (S.id === 'n2') {
      S.el += (S.gel - S.el) * Math.min(1, dt * 2.2);
      $('.sdc-l').setAttribute('transform', `translate(${f1(-31 * S.el)} 0)`); $('.sdc-r').setAttribute('transform', `translate(${f1(31 * S.el)} 0)`);
      $('.sdc-dim').setAttribute('opacity', S.dim ? f1(.18 + .14 * (Math.sin(t * 19) > .3 ? 1 : 0)) : '0');
    }
    if (S.id === 'n3') {
      S.gap += (S.ggap - S.gap) * Math.min(1, dt * 3);
      $('.sdc-gap').setAttribute('width', f1(S.gap)); $('.sdc-gapf').setAttribute('width', f1(S.gap));
    }
    let act = '', front = '';
    const order = Object.values(S.a).sort((p, q) => p.y - q.y);
    order.forEach(a => { a._mv = step(a, dt, t); });
    if (S.id === 'n4') {
      const me = S.a.me, under = me.pose === 'duck', tb = sdcTable(.08, .6, .1, 3);
      act = order.filter(a => a !== me).map(a => drawA(a, t, a.look)).join('');
      front = under ? drawA(me, t, me.look) + tb : tb + drawA(me, t, me.look);
      if (S.lampDrop) { const L = svg.querySelector('.pv-lamp[data-i="0"]'); if (L) L.style.transform = `translateY(${f1(Math.min(1, S.lampDrop) * 40)}px) rotate(${f1(Math.sin(t * 6) * 20)}deg)`; S.lampDrop += dt * .8; }
    } else order.forEach(a => { act += drawA(a, t, a.look); });
    $('.sdc-act').innerHTML = act; $('.sdc-front').innerHTML = front;
    if (S.trays) svg.querySelectorAll('.sdc-tray').forEach(g => { const i = +g.dataset.i; g.setAttribute('transform', `translate(${f1(Math.sin(t * 5 + i * 1.7) * 6 * S.amp / 2.4)} 0)`); });
  };

  return {
    mount(el) { svg = el; },
    show(id) {
      if (LP) LP.stop();
      build(id); last = 0;
      LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); });
    },
    react(id, c) {
      const a = S.a, me = a.me, good = c.tag === 'good', bad = c.tag === 'bad';
      if (id === 'n1') {
        if (good) { me.pose = 'shout'; S.flash = 0; me.wait = .9; Object.assign(me, { gx: 316, gy: 238, then: m => { m.pose = 'reach'; S.flash = 1; } }); }
        else if (bad) Object.assign(me, { gx: 196, gy: 182, gs: .46, sp: 50, then: m => { m.pose = 'bend'; S.gsmoke = 150; } });
        else Object.assign(me, { gx: 62, gy: 222, gs: .7, gop: 0, sp: 70 });
        if (!good) S.gsmoke = Math.max(S.gsmoke, 90);
      }
      if (id === 'n2') {
        if (good) { Object.assign(me, { gx: 166, gy: 212, gs: .64, then: m => { a.fr.pose = 'idle'; a.fr.wait = .2; Object.assign(a.fr, { gx: 276, gy: 184, gs: .54, sp: 60 }); Object.assign(m, { wait: .35, gx: 252, gy: 188, gs: .56, sp: 60 }); } }); }
        else if (bad) { S.gel = 1; Object.assign(me, { gx: 168, gy: 208, gs: .62, then: m => { a.fr.pose = 'idle'; Object.assign(a.fr, { gx: 160, gy: 178, gs: .5, gop: 0, sp: 40 }); Object.assign(m, { gx: 176, gy: 178, gs: .5, gop: 0, sp: 40, then: () => { S.gel = 0; S.dim = 1; const ind = svg.querySelector('.sdc-ind'); if (ind) ind.textContent = '멈춤'; } }); } }); }
        else { a.fr.pose = 'reach'; Object.assign(me, { gx: 260, gy: 180, gs: .5, gop: 0, sp: 80 }); }
      }
      if (id === 'n3') {
        if (good) { me.crouch = true; me.pose = 'crouch'; Object.assign(me, { gx: 40, gy: 240, gop: 0, sp: 60 }); }
        else if (bad) { S.ggap = 34; S.gsmoke = 170; me.pose = 'bend'; me.flip = false; me.x = 250; }
        else { me.pose = 'stand'; S.gsmoke = 110; }
      }
      if (id === 'n4') {
        if (good) { Object.assign(me, { gx: PV.floorX(.34, .1) - 4, gy: PV.floorY(.1) - 2, gs: .8, then: m => { m.pose = 'duck'; m.flip = false; } }); a.k1.pose = 'duck'; a.k2.pose = 'duck'; }
        else if (/휴대폰|찍/.test(c.t)) { me.pose = 'phone'; S.lampDrop = .01; S.amp = 3.2; }
        else { me.sp = 160; Object.assign(me, { gx: 74, gy: 240, then: m => { m.pose = FALL; m.flip = false; S.amp = 3; } }); }
      }
      if (id === 'n5') {
        if (good) Object.assign(me, { gx: 300, gy: 238, then: m => { m.pose = 'point'; m.flip = false; a.te.pose = CALL; } });
        else if (bad) Object.assign(me, { gx: 200, gy: 138, gs: .3, sp: 70, gop: 0 });
        else { me.pose = 'stand'; a.k1.flip = true; a.k2.pose = 'idle'; }
      }
    },
  };
}

// 스테이지 그림(새 디자인): 점검, 화재, 지진, 우리 집
function sqQuestPro(id) {
  const W = (inner, label) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
  const me = SFP.me, K = SFP.kids;
  if (id === 'q1') return W(`${PV.room({ boardText: '안전 점검' })}<g><rect x="70" y="176" width="14" height="40" rx="6" fill="#c63a2f"/><rect x="73" y="170" width="8" height="8" rx="2" fill="#2b2f36"/></g>
    ${PV.person('point', Object.assign({ x: 150, y: 240, scale: .8, flip: true, item: 'clip' }, me))}${PV.desk(.62, .32)}`, '스테이지 1: 교실을 점검하며 소화기를 가리키는 나');
  if (id === 'q2') return W(`<defs>${PV.smokeDefs()}</defs>${PV.room({ board: false, window: false, door: false, cab: false })}
    <rect x="176" y="96" width="48" height="72" fill="#56655c"/><rect x="172" y="78" width="56" height="14" rx="2" fill="#2f9e62"/>${PV.text(200, 88, '비상구', { s: 8.5, w: 700 })}
    ${PV.person(PV.walkPose(1.2, true), Object.assign({ x: 160, y: 236, scale: .8 }, me))}<g class="q2s">${PV.smoke(10)}</g>`.replace(/cy="10"/g, 'cy="62"').replace('V10 H-30 Z', 'V66 H-30 Z'), '스테이지 2: 연기 아래로 낮게 비상구를 향하는 나');
  if (id === 'q3') return W(`${PV.room({ boardText: '지진 대피' })}
    ${PV.person('duck', Object.assign({ x: PV.floorX(.3, .25) + 6, y: PV.floorY(.25) - 2, scale: .7 }, me))}${PV.person('duck', Object.assign({ x: PV.floorX(.7, .25) + 6, y: PV.floorY(.25) - 2, scale: .7, flip: true }, K[1]))}
    ${PV.desk(.3, .25)}${PV.desk(.7, .25)}`, '스테이지 3: 책상 아래로 몸을 숨긴 친구들');
  return W(`<rect width="400" height="250" fill="#e9e3d8"/><path d="M0 190 H400 V250 H0 Z" fill="#c9b79c"/>
    <g transform="translate(200 206)"><path d="M-40 0 C-44 -50 -36 -74 0 -76 C36 -74 44 -50 40 0 Z" fill="#3f5874"/><path d="M-26 -34 h52 v24 h-52 z" fill="#33495f"/><path d="M-16 -76 C-16 -92 16 -92 16 -76" fill="none" stroke="#2c3e52" stroke-width="5"/></g>
    ${[['water', 66], ['food', 122], ['light', 280], ['radio', 334], ['aid', 250]].map(([k, x]) => PV.obj(k, x, k === 'aid' ? 246 : 232, 1.1)).join('')}`, '스테이지 4: 비상 배낭과 물, 음식, 손전등, 라디오, 구급상자');
}
HALLS.find(h => h.id === 'safety').questArtPro = id => (typeof PV === 'object' ? sqQuestPro(id) : '');
