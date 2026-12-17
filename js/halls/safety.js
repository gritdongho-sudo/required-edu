// 안전·재난 대피관: 교실 화재 알리기 -> 대피 길 찾기 -> 지진과 운동장 집결. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'safety', title: '대피 작전 지도', topic: '안전교육·재난 대피 (화재·지진)', color: '#f59e0b', cs: '#b45309', mark: '대',
  genre: '비법 카드와 6라운드: 교실 점검, 불이야, 대피 길, 지진, 때 맞추기, 결정의 순간',
  summary: '교실에 불이 나고 땅이 흔들려요. 알리고, 길을 찾고, 몸을 지키고, 운동장에 모여요.',
  story: {
    e: '가상초등학교 3층 4학년 1반, 수학 시간에 복도에서 연기가 들어와요. 친구들을 지키며 밖으로 나가고, 다음 날 지진 훈련도 해요.',
    m: '가상중학교 3층 2학년 3반, 과학 시간에 복도에서 연기가 들어와요. 알리고, 몸을 낮추고, 안전한 길로 나가요. 다음 날엔 진짜 같은 지진 훈련이 기다려요.',
  },
  go: '교실 점검하기',
  badge: '대피 작전 대장',
  help: ['119', '112'],
  cards: [
    { t: '불이야! 알리기', b: '불이나 연기를 보면 "불이야!" 크게 외치고 비상벨을 눌러요. 그다음 119에 알려요.' },
    { t: '낮게, 입 막고', b: '연기는 위로 올라가요. 젖은 천이나 옷으로 코와 입을 막고 몸을 낮춰 벽을 짚으며 나가요.' },
    { t: '엘리베이터와 뜨거운 문', b: '불이 나면 엘리베이터는 타지 않고 계단으로 가요. 손잡이가 뜨거우면 열지 말고 다른 길로 가요.' },
    { t: '지진엔 몸 보호', b: '흔들릴 때는 책상 아래에서 머리를 보호해요. 흔들림이 멈추면 계단으로 운동장 같은 넓은 곳에 가요.' },
  ],
  stages: [
    { id: 'hunt', label: '교실 점검', title: '수업 전 교실 돋보기', what: '교실에서 불이 나면 위험해지는 곳을 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { safetyHunt(el, done, ctx); } },
    { id: 'alarm', label: '불이야', title: '교실로 연기가 들어와요', what: '불을 알리는 행동 세 가지를 누르고, 몸을 지키는 자세를 골라요.',
      run(el, done, ctx) { safetyAlarm(el, done, ctx); } },
    { id: 'route', label: '대피 길', title: '3층에서 운동장까지', what: '지도에서 한 칸씩 움직여요. 엘리베이터와 뜨거운 문을 조심해요.',
      run(el, done, ctx) { safetyRoute(el, done, ctx); } },
    { id: 'quake', label: '지진', title: '흔들흔들, 지진 훈련', what: '흔들릴 때 몸을 지키고, 멈추면 운동장으로 나가 인원을 확인해요.',
      run(el, done, ctx) { safetyQuake(el, done, ctx); } },
    { id: 'timing', label: '때 맞추기', title: '지금이 바로 그때!', what: '시간 막대가 흘러가요. 알맞은 때에 알맞은 행동을 순서대로 눌러요.',
      run(el, done, ctx) { sfTime(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 불과 흔들림', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, SAFETY_DC); } },
  ],
  reflect: {
    e: '우리 교실에서 불이 나면 어느 계단으로 나갈지 써 보세요. 지진이 나면 어디에 몸을 숨길지도 써요.',
    m: '오늘 대피에서 가장 헷갈렸던 순간 하나를 골라, 실제 상황에서는 어떻게 할지 써 보세요.',
    h: '화재와 지진 대피에서 "빨리"보다 "질서"가 중요한 이유를 오늘 체험을 예로 들어 써 보세요.',
  },
});

function safetyAlarm(el, done, ctx) {
  const acts = [
    { id: 'shout', n: '"불이야!" 외치기', ok: true, x: 18, y: 70, why: '큰 소리로 다른 사람에게 알려요' },
    { id: 'bell', n: '비상벨', ok: true, x: 20, y: 34, why: '화재경보 비상벨을 눌러 건물 전체에 알려요' },
    { id: 'call', n: '119 전화', ok: true, x: 42, y: 80, why: '침착하게 119에 신고해요' },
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
    later(el, 1400, () => caseWave(F, { title: '119 신고 전화', skin: 'call', sub: '119 상담 요원이 묻는 말에 답하고, 불 앞에서 할 일을 골라요.', say: '상담 요원의 질문에 알맞은 답을 골라요', cases: SAFETY_FIRE_CASES }, w => {
      wrong.push(...w.wrong); score += w.score;
      const max = 4 + w.max;
      F.say('');
      keyCard(F, {
        title: '불이 나면 먼저',
        points: [
          { i: '알리기', t: '"불이야!" 외치고 비상벨을 눌러요', miss: miss.has('act') },
          { i: '119', t: byLv({ e: '무슨 일인지, 어디인지, 갇힌 사람이 있는지 말해요. 119가 먼저 끊을 때까지 기다려요', m: '무슨 일, 정확한 위치, 갇힌 사람을 말하고 상담 요원이 끊을 때까지 기다려요' }), miss: w.wrong.some(x => /^c/.test(x)) },
          { i: '몸 먼저', t: '가방과 물건은 두고 나가요', miss: wrong.includes('bag') },
          { i: '자세', t: '낮은 자세로, 젖은 수건 등으로 코와 입을 막아요', miss: miss.has('pose') },
        ],
        note: `점수 ${score} / ${max}`, next: '대피 길 찾기',
      }, () => done({ score, max, wrong, skipEnd: true }));
    }));
  };
}

function safetyRoute(el, done, ctx) {
  const N = {
    cls: { n: '우리 교실', x: 10, y: 20, to: ['h1'] },
    h1: { n: '복도', x: 34, y: 20, to: ['cls', 'elev', 'h2'] },
    elev: { n: '엘리베이터', x: 34, y: 62, to: ['h1'], trap: true },
    h2: { n: '복도 끝', x: 60, y: 20, to: ['h1', 'hot', 'west'] },
    hot: { n: '동쪽 계단 문', x: 86, y: 20, to: ['h2'], hot: true },
    west: { n: '서쪽 계단', x: 60, y: 62, to: ['h2', 'exit'] },
    exit: { n: '1층 현관 → 운동장', x: 84, y: 80, to: ['west'], goal: true },
  };
  let at = 'cls', smoke = 10, moved = 0, elevTap = false, opened = false; const wrong = [];
  const lines = [];
  Object.entries(N).forEach(([k, v]) => v.to.forEach(t => { if (k < t) lines.push(`<line x1="${v.x}" y1="${v.y * .625}" x2="${N[t].x}" y2="${N[t].y * .625}"/>`); }));
  const F = elFrame(el, `<div class="el-fit sf-plan">
      <svg class="sf-lines" viewBox="0 0 100 62.5" aria-hidden="true">${lines.join('')}</svg>
      <div class="sf-fire" aria-hidden="true" style="left:92%;top:4%"></div>
      ${Object.entries(N).map(([k, v]) => `<button class="sf-node${v.trap ? ' trap' : ''}${v.hot ? ' hot' : ''}${v.goal ? ' goal' : ''}" data-n="${k}" style="left:${v.x}%;top:${v.y}%"><b>${esc(v.n)}</b></button>`).join('')}
      <div class="sf-tok" id="tk">${person('#f59e0b')}</div>
      <div class="sf-smokebar"><i id="sm"></i><span>연기</span></div>
      <div class="sf-dlg" id="dg" hidden></div>
    </div>`, `<span class="el-chip">이동 <b id="mv">0</b></span>`);
  const tk = el.querySelector('#tk'), dg = el.querySelector('#dg');
  const place = () => { tk.style.left = N[at].x + '%'; tk.style.top = N[at].y + '%'; el.querySelectorAll('.sf-node').forEach(b => b.classList.toggle('here', b.dataset.n === at)); };
  place();
  F.say('이웃한 칸을 눌러 한 칸씩 움직여요. 동쪽에서 불이 나고 있어요');
  const tick = () => { if (!el.isConnected || at === 'exit') return; smoke = Math.min(90, smoke + 6); el.querySelector('#sm').style.transform = `scaleX(${smoke / 100})`; later(el, 1500, tick); };
  tick();
  const go = k => { at = k; moved++; el.querySelector('#mv').textContent = moved; place(); };
  el.querySelectorAll('.sf-node').forEach(b => b.onclick = () => {
    const k = b.dataset.n;
    if (!dg.hidden || at === 'exit' || k === at) return;
    if (!N[at].to.includes(k)) { F.say('바로 옆으로 이어진 칸만 갈 수 있어요', false); return; }
    if (N[k].trap) {
      if (!elevTap) { elevTap = true; wrong.push('elev'); }
      b.classList.add('miss'); buzz(false);
      F.say('불이 나면 엘리베이터는 절대 타지 않아요. 멈추거나 연기가 차서 갇힐 수 있어요. 계단을 이용해요', false); return;
    }
    if (N[k].hot) {
      dg.hidden = false;
      dg.innerHTML = `<p><b>문손잡이를 살짝 대 보니 뜨거워요!</b></p><div class="fm-two"><button class="btn" data-o="1">문을 연다</button><button class="btn primary" data-o="0">다른 길을 찾는다</button></div>`;
      dg.querySelectorAll('[data-o]').forEach(o => o.onclick = () => {
        dg.hidden = true; dg.innerHTML = '';
        if (o.dataset.o === '1') { if (!opened) { opened = true; wrong.push('hot'); } b.classList.add('miss', 'flame'); buzz(false); F.say('문 너머에 불이 있어요! 손잡이가 뜨거우면 열지 말고 다른 길로 가요', false); }
        else { b.classList.add('shut'); buzz(true); F.say('잘했어요. 뜨거운 문은 열지 않아요. 서쪽 계단으로 가요', true); }
      });
      return;
    }
    go(k); buzz(true);
    if (k === 'west') F.say('계단으로 내려가요. 낮은 자세 그대로!', true);
    else if (N[k].goal) finish();
    else F.say(`${N[k].n}. 다음 칸을 골라요`);
  });
  const finish = () => {
    const score = 1 + (elevTap ? 0 : 1) + (opened ? 0 : 1);
    F.say('운동장에 도착했어요!', true);
    later(el, 1200, () => {
      F.say('');
      caseWave(F, { title: '대피하는 동안', skin: 'paper', sub: '밖으로 나가는 길에 생기는 일이에요. 알맞은 행동을 골라요.', cases: SAFETY_ROUTE_CASES }, w => {
        wrong.push(...w.wrong);
        const sc = score + w.score, max = 3 + w.max;
        keyCard(F, {
          title: '대피 길에서',
          points: [
            { i: '계단', t: '엘리베이터는 절대 타지 않고 계단으로 가요', miss: elevTap },
            { i: '뜨거운 문', t: '손잡이가 뜨거우면 열지 말고 다른 길을 찾아요', miss: opened },
            { i: '연기 속', t: '벽을 짚고 낮게, 초록색 피난구 유도등을 따라가요', miss: w.wrong.includes('r1') || w.wrong.includes('r2') },
            { i: '나온 뒤', t: '물건을 가지러 다시 들어가지 않아요', miss: w.wrong.includes('r5') },
          ],
          note: `점수 ${sc} / ${max} · ${moved}번 이동`, next: '지진 훈련으로',
        }, () => done({ score: sc, max, wrong, skipEnd: true }));
      });
    });
  };
}

function safetyQuake(el, done, ctx) {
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
  const A = huArt('교실 안전 점검 그림', bg, O);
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
    intro: '수업 전 교실을 점검해요. 불이 나면 위험해지는 곳 5곳을 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.',
    say: '위험한 곳을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '수업 시작',
  });
}

const SAFETY_DC = {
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
    { t: '가방으로 머리를 보호하고 건물, 전봇대, 간판에서 떨어진 넓은 곳으로 가요', ok: true, why: '밖에서는 떨어지는 간판과 유리, 쓰러지는 담장이 가장 위험해요. 공원이나 운동장 같은 넓은 곳이 안전해요.' },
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
    cls: 'tm-safety', pop: '딱 그때!',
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
    intro: { e: '시간 막대 위로 표시가 움직여요. 지금 무엇을 해야 할지 보고, 알맞은 단추를 순서대로 눌러요. 틀리면 하트가 줄어요.', m: '시간 막대 위 표시가 움직여요. 초록 칸일 때 해야 할 행동을 순서대로 눌러요(숫자 키도 돼요). 때를 놓치거나 틀리면 하트가 줄어요.' },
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
    next: '결정의 순간으로',
  });
}
