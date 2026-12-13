// 안전·재난 대피관: 교실 화재 알리기 -> 대피 길 찾기 -> 지진과 운동장 집결. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'safety', title: '대피 작전 지도', topic: '안전교육·재난 대피 (화재·지진)', color: '#f59e0b', cs: '#b45309', mark: '대',
  genre: '불이야! 흔들흔들! 실전 대피',
  summary: '교실에 불이 나고 땅이 흔들려요. 알리고, 길을 찾고, 몸을 지키고, 운동장에 모여요.',
  story: {
    e: '가상초등학교 3층 4학년 1반, 수학 시간에 복도에서 연기가 들어와요. 친구들을 지키며 밖으로 나가고, 다음 날 지진 훈련도 해요.',
    m: '가상중학교 3층 2학년 3반, 과학 시간에 복도에서 연기가 들어와요. 알리고, 몸을 낮추고, 안전한 길로 나가요. 다음 날엔 진짜 같은 지진 훈련이 기다려요.',
  },
  go: '수업 시작',
  badge: '대피 작전 대장',
  help: ['119', '112'],
  stages: [
    { id: 'alarm', label: '불이야', title: '교실로 연기가 들어와요', what: '불을 알리는 행동 세 가지를 누르고, 몸을 지키는 자세를 골라요.',
      run(el, done, ctx) { safetyAlarm(el, done, ctx); } },
    { id: 'route', label: '대피 길', title: '3층에서 운동장까지', what: '지도에서 한 칸씩 움직여요. 엘리베이터와 뜨거운 문을 조심해요.',
      run(el, done, ctx) { safetyRoute(el, done, ctx); } },
    { id: 'quake', label: '지진', title: '흔들흔들, 지진 훈련', what: '흔들릴 때 몸을 지키고, 멈추면 운동장으로 나가 인원을 확인해요.',
      run(el, done, ctx) { safetyQuake(el, done, ctx); } },
  ],
  reflect: {
    e: '우리 교실에서 불이 나면 어느 계단으로 나갈지, 그리고 지진이 나면 어디에 몸을 숨길지 써 보세요.',
    m: '오늘 대피에서 가장 헷갈렸던 순간 하나를 골라, 실제 상황에서는 어떻게 할지 써 보세요.',
    h: '화재와 지진 대피에서 "빨리"보다 "질서"가 중요한 이유를 오늘 체험을 예로 들어 써 보세요.',
  },
});

function safetyAlarm(el, done, ctx) {
  const acts = [
    { id: 'shout', n: '"불이야!" 외치기', ok: true, x: 18, y: 70, why: '큰 소리로 다른 사람에게 알려요' },
    { id: 'bell', n: '비상벨', ok: true, x: 84, y: 30, why: '화재경보 비상벨을 눌러 건물 전체에 알려요' },
    { id: 'call', n: '119 전화', ok: true, x: 46, y: 78, why: '침착하게 119에 신고해요' },
    { id: 'bag', n: '가방 챙기기', ok: false, x: 66, y: 74, why: '물건보다 몸이 먼저예요. 그대로 두고 나가요' },
    { id: 'look', n: '복도 구경', ok: false, x: 64, y: 22, why: '연기 쪽으로 가면 위험해요' },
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
    later(el, 1400, () => {
      F.say('');
      keyCard(F, {
        title: '불이 나면 먼저',
        points: [
          { i: '알리기', t: '"불이야!" 외치고 비상벨을 눌러요', miss: miss.has('act') },
          { i: '119', t: '침착하게 119에 신고해요' },
          { i: '몸 먼저', t: '가방과 물건은 두고 나가요', miss: wrong.includes('bag') },
          { i: '자세', t: '낮은 자세로, 젖은 수건 등으로 코와 입을 막아요', miss: miss.has('pose') },
        ],
        note: `점수 ${score} / 4`, next: '대피 길 찾기',
      }, () => done({ score, max: 4, wrong, skipEnd: true }));
    });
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
    exit: { n: '1층 현관 → 운동장', x: 86, y: 80, to: ['west'], goal: true },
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
      keyCard(F, {
        title: '대피 길에서',
        points: [
          { i: '계단', t: '엘리베이터는 절대 타지 않고 계단으로 가요', miss: elevTap },
          { i: '뜨거운 문', t: '손잡이가 뜨거우면 열지 말고 다른 길을 찾아요', miss: opened },
          { i: '밖으로', t: '불과 반대쪽 계단으로 내려가 운동장으로 나가요' },
        ],
        note: `점수 ${score} / 3 · ${moved}번 이동`, next: '지진 훈련으로',
      }, () => done({ score, max: 3, wrong, skipEnd: true }));
    });
  };
}

function safetyQuake(el, done, ctx) {
  const spots = [
    { id: 'desk', n: '책상 아래', ok: true, x: 40, y: 64, why: '책상 아래로 들어가 책상 다리를 꼭 잡아요' },
    { id: 'win', n: '창가', ok: false, x: 82, y: 30, why: '창문 유리가 깨질 수 있어요. 창가에서 멀어져요' },
    { id: 'door', n: '문으로 뛰기', ok: false, x: 10, y: 40, why: '흔들리는 동안 뛰어나가면 넘어지고 다쳐요. 흔들림이 멈추면 나가요' },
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
        later(el, 1500, home ? homeDrill : end);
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
      if (k >= steps.length) { max++; if (!err) score++; later(el, 900, end); }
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
      ]),
      note: `점수 ${score} / ${max}`, next: '결말 보기',
    }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
  };
}
