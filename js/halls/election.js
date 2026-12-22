// 선거·민주시민관: 그림으로 치르는 모의 선거. 게시판 정리 -> 투표소 -> 개표. 모든 인물, 후보, 학교는 가상입니다.
HALLS.push({
  id: 'election', title: '우리 학교 선거날', topic: '선거·민주시민', color: '#8b5cf6', cs: '#6d28d9', mark: '표',
  genre: '비법 카드와 6라운드: 게시판 돋보기, 선거운동 가르기, 투표소, 개표, 선거 일정 지키기, 결정의 순간',
  summary: '선거 게시판을 정리하고, 투표소에서 내 표를 직접 찍고, 개표 책상에서 표를 세요.',
  story: {
    e: '전교 어린이회 선거 날이 다가와요. 게시판을 살피고, 투표소에서 직접 한 표를 찍고, 개표까지 해 봐요.',
    m: '학생회장 선거 주간이에요. 게시판을 살피고, 투표소에서 직접 한 표를 찍고, 개표까지 해 봐요.',
    h: '학생회장 선거 주간이에요. 게시판을 살피고, 투표소에서 직접 한 표를 찍고, 개표까지 해 봐요. 끝에는 만 18세 유권자 이야기가 기다려요.',
  },
  go: '게시판 보러 가기',
  badge: '한 표의 주인',
  help: ['1388', 'wee', 'nec'],
  cards: [
    { t: '선거 4원칙', b: '보통(누구나), 평등(한 사람 한 표), 직접(내가 직접), 비밀(누구를 뽑았는지 비밀). 학생회 선거도 같은 원칙을 지켜요.' },
    { t: '공약 따져 보기', b: '좋은 공약은 할 수 있는 일이고, 방법과 예산이 있어요. 듣기 좋은 말보다 지킬 수 있는지 물어봐요.' },
    { t: '공정한 선거운동', b: '물건으로 표를 사거나, 거짓 소문을 퍼뜨리거나, 포스터를 훼손하면 안 돼요. 이상한 일은 선거관리위원회에 알려요.' },
    { t: { e: '한 표의 힘', m: '한 표의 힘', h: '만 18세 유권자' }, b: { e: '내 한 표가 학교를 바꿔요. 결과가 나오면 받아들이고, 공약을 지키는지 함께 지켜봐요.', m: '내 한 표가 학교를 바꿔요. 결과가 나오면 받아들이고, 공약을 지키는지 함께 지켜봐요.', h: '만 18세부터 대통령, 국회의원, 지방선거에 투표할 수 있어요. 고3도 선거일에 만 18세면 유권자예요.' } },
  ],
  stages: [
    { id: 'hunt', label: '게시판 돋보기', title: '선거 게시판 돋보기', what: '게시판에서 규칙을 어긴 것을 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { electionHunt(el, done, ctx); } },
    { id: 'sort', label: '선거운동 가르기', title: '선거운동 가르기 게임', what: '들은 말이 한 장씩 와요. 시간 안에 규칙 위반은 왼쪽, 공정한 말은 오른쪽으로 보내요.',
      run(el, done, ctx) { electionSort(el, done, ctx); } },
    { id: 'booth', label: '투표소', title: '투표소', what: '규칙을 어긴 사람을 찾고, 내 표를 직접 찍어 투표함에 넣어요.',
      run(el, done, ctx) { electionBooth(el, done, ctx); } },
    { id: 'count', label: '개표', title: '개표 책상', what: '투표지를 보고 후보 상자나 무효 상자로 옮겨 세요.',
      run(el, done, ctx) { electionCount(el, done, ctx); } },
    { id: 'time', label: '선거 일정', title: '선거 일정 지키기', what: '시간 막대가 선거 일정을 따라 움직여요. 알맞은 때에 알맞은 일을 순서대로 눌러요.',
      run(el, done, ctx) { electionTime(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 선거 주간', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, ELECTION_DC); } },
  ],
  reflect: {
    e: '투표소에서 지켜야 할 약속 한 가지와 그 까닭을 써 보세요.',
    m: '오늘 뗀 포스터나 찾은 장면 하나를 골라, 그대로 두었다면 선거가 어떻게 달라졌을지 써 보세요.',
    h: '무효표 몇 장, 가짜 공지 한 장이 결과를 바꿀 수 있다는 점에서, 유권자로서 내가 지킬 것 한 가지를 써 보세요.',
  },
});

const ELX = {
  cands: [{ n: 1, name: '한별', c: '#f97316' }, { n: 2, name: '바다', c: '#0ea5e9' }, { n: 3, name: '누리', c: '#22c55e' }],
  fig: (c, item) => person(c, item),
  box: '<svg viewBox="0 0 100 90" aria-hidden="true"><rect x="8" y="24" width="84" height="62" rx="6" fill="#ede9fe" stroke="#1f1b4d" stroke-width="3"/><rect x="4" y="12" width="92" height="16" rx="4" fill="#c4b5fd" stroke="#1f1b4d" stroke-width="3"/><rect x="30" y="17" width="40" height="6" rx="2" fill="#1f1b4d"/><text x="50" y="64" text-anchor="middle" font-size="16" font-family="Jua" fill="#1f1b4d">투표함</text></svg>',
  // 투표지 한 장. marks: [{k:칸, t:'stamp'|'smudge'|'line'|'pen'}]
  ballot(marks = [], cls = '') {
    const m = k => marks.filter(x => x.k === k).map(x => x.t === 'pen' ? '<b class="pen">V</b>' : `<b class="mk${x.t === 'smudge' ? ' smudge' : ''}${x.t === 'line' ? ' edge' : ''}">기표</b>`).join('');
    return `<div class="ballot ${cls}"><p class="b-top">학생회장 투표지</p>${ELX.cands.map((c, k) => `<div class="brow" data-k="${k}"><span><i class="bn" style="background:${c.c}">${c.n}</i>${c.name}</span><i class="bx">${m(k)}</i></div>`).join('')}</div>`;
  },
};

// 끌어다 놓기. 놓은 자리에 sel 대상이 있으면 onDrop(대상). 대상을 눌러도 같은 일이 되게 따로 연결해요.
function dragTo(card, sel, onDrop) {
  let sx = 0, sy = 0, on = false;
  card.style.touchAction = 'none';
  const reset = () => { on = false; card.classList.remove('dragging'); card.style.transform = ''; };
  card.addEventListener('pointerdown', e => { on = true; sx = e.clientX; sy = e.clientY; card.classList.add('dragging'); try { card.setPointerCapture(e.pointerId); } catch (x) {} });
  card.addEventListener('pointermove', e => { if (on) card.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px) rotate(-3deg)`; });
  card.addEventListener('pointerup', e => {
    if (!on) return; reset();
    const hit = document.elementFromPoint && document.elementFromPoint(e.clientX, e.clientY);
    const t = hit && hit.closest(sel); if (t) onDrop(t);
  });
  card.addEventListener('pointercancel', reset);
}

function electionBoard(el, done) {
  const C = ELX.cands;
  const posters = pickLv([
    { id: 'c0', kind: 'cand', k: 0, s: '웃음 가득 학교' },
    { id: 'b1', kind: 'smear', bad: true, s: '3번 뽑으면 학교 망함', lab: '근거 없는 비방이에요' },
    { id: 'c1', kind: 'cand', k: 1, s: '함께 만드는 학교' },
    { id: 'n0', kind: 'notice', s: '목요일 점심 · 강당' },
    { id: 'b2', kind: 'bribe', bad: true, s: '2번 찍으면 간식 쏜다', lab: '표를 대가로 선물: 매수예요' },
    { id: 'c2', kind: 'cand', k: 2, s: '목소리 들리는 학교' },
    { id: 'b3', kind: 'fake', bad: true, s: '투표 장소 음악실로 변경!!', lab: '선관위 도장 없는 가짜 공지예요', lv: 'mh' },
  ]);
  const pledges = pickLv([
    { k: 0, t: '시험 없애기', ok: false, why: '시험은 학교가 정해요. 학생회가 약속할 수 없어요' },
    { k: 1, t: '우산 빌려주기', ok: true, why: '기부 우산과 반납 명부로 학생회가 할 수 있어요' },
    { k: 2, t: '교실마다 새 에어컨', ok: false, why: '큰 학교 예산이 필요해요', lv: 'e' },
    { k: 2, t: '회의 내용 공개', ok: true, why: '회의록을 게시판에 붙이면 바로 할 수 있어요', lv: 'mh' },
  ]);
  const badN = posters.filter(p => p.bad).length;
  let found = 0, miss = 0, ok = 0, stage2 = false; const wrong = [];
  const card = p => {
    if (p.kind === 'cand') { const c = C[p.k]; return `<span class="pc-num" style="background:${c.c}">${c.n}</span>${ELX.fig(c.c)}<b class="pc-name">${c.name}</b><span class="pc-s">${esc(p.s)}</span>`; }
    if (p.kind === 'notice') return `<b class="pc-name">투표 안내</b><span class="pc-s">${esc(p.s)}</span><span class="seal-ok">선관위</span>`;
    if (p.kind === 'fake') return `<b class="pc-name scrawl">급공지</b><span class="pc-s scrawl">${esc(p.s)}</span>`;
    return `<span class="pc-s big">${esc(p.s)}</span>`;
  };
  const F = elFrame(el, `<div class="el-fit cork" style="--cols:${posters.length > 6 ? 4 : 3}">${posters.map(p => `<div class="pslot"><button class="poster-c k-${p.kind}" data-id="${p.id}"${p.kind === 'cand' ? ` data-k="${p.k}" style="--pcol:${C[p.k].c}"` : ''}>${card(p)}</button></div>`).join('')}</div>`, elDots(badN));
  F.say('규칙을 어긴 포스터를 눌러 떼요');
  F.button('다 뗐어요', () => {
    posters.filter(p => p.bad).forEach(p => { const b = el.querySelector(`[data-id="${p.id}"]`); if (!b.disabled) { wrong.push(p.id); b.disabled = true; b.classList.add('missed'); } });
    phase2();
  });
  el.querySelectorAll('.poster-c').forEach(b => b.onclick = () => {
    if (stage2) return;
    const p = posters.find(x => x.id === b.dataset.id);
    if (p.bad) { found++; b.disabled = true; b.classList.add('torn'); elFill(F, found); buzz(true); F.say('떼었어요. ' + p.lab, true); if (found === badN) later(el, 900, phase2); }
    else { miss++; wrong.push('keep-' + p.id); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); buzz(false); F.say(p.kind === 'notice' ? '그대로 둬요. 선관위 도장이 있는 진짜 공지예요' : '그대로 둬요. 규칙을 지킨 후보 포스터예요', false); }
  });

  const phase2 = () => {
    if (stage2) return; stage2 = true;
    F.act.innerHTML = ''; F.left.innerHTML = '<span class="el-chip">공약 고르기</span>';
    el.querySelectorAll('.poster-c').forEach(b => b.disabled = true);
    F.say('쪽지마다 O나 X를 눌러요. 학생회가 정말 할 수 있으면 O');
    pledges.forEach(p => {
      el.querySelector(`.k-cand[data-k="${p.k}"]`).parentElement.insertAdjacentHTML('beforeend', `<div class="note" data-t="${esc(p.t)}"><span class="nt">${esc(p.t)}</span><span class="ox"><button class="o" data-v="1" aria-label="${esc(p.t)}: 할 수 있어요">O</button><button class="x" data-v="0" aria-label="${esc(p.t)}: 어려워요">X</button></span><i class="nm"></i></div>`);
    });
    let n = 0;
    el.querySelectorAll('.note').forEach(nt => nt.querySelectorAll('.ox button').forEach(b => b.onclick = () => {
      const p = pledges.find(x => x.t === nt.dataset.t), v = b.dataset.v === '1', r = v === p.ok;
      nt.querySelectorAll('.ox button').forEach(x => x.disabled = true);
      nt.classList.add(r ? 'right' : 'miss');
      const m = nt.querySelector('.nm'); m.textContent = v ? 'O' : 'X'; m.className = 'nm ' + (v ? 'o' : 'x');
      r ? ok++ : wrong.push('pl-' + p.t); buzz(r);
      F.say((r ? '맞아요. ' : '다시 봐요. ') + p.why, r);
      if (++n === pledges.length) later(el, 1200, finish);
    }));
  };

  const finish = () => {
    const score = Math.max(0, found - miss) + ok, max = badN + pledges.length;
    F.say('');
    keyCard(F, {
      title: '선거 게시판에서 배운 것',
      points: [
        { i: '떼요', t: badN > 2 ? byLv({ e: '근거 없이 헐뜯는 말, 표를 얻으려고 주는 선물, 도장 없는 가짜 공지', m: '근거 없는 비방, 표를 대가로 한 선물(매수), 도장 없는 가짜 공지' }) : byLv({ e: '근거 없이 헐뜯는 말, 표를 얻으려고 주는 선물', m: '근거 없는 비방, 표를 대가로 한 선물(매수)' }), miss: found < badN },
        { i: '둬요', t: '규칙을 지킨 후보 포스터와 선관위 도장이 있는 안내', miss: miss > 0 },
        { i: '좋은 공약', t: '학생회가 할 수 있고, 돈과 방법이 있는 약속', miss: ok < pledges.length },
      ],
      note: `점수 ${score} / ${max}`, next: '투표소로',
    }, () => done({ score, max, wrong, skipEnd: true, summary: `포스터 ${found} / ${badN}, 공약 ${ok} / ${pledges.length}` }));
  };
}

function electionBooth(el, done, ctx) {
  const people = pickLv([
    { id: 'camp', x: 9, y: 8, px: 14, py: 6, cl: '', c: '#ef4444', item: 'sign', bub: '2번 찍어!', bad: true, lab: '투표소 안에서 선거운동은 안 돼요', p: '공정' },
    { id: 'wait', x: 10, y: 50, px: 4, py: 66, cl: ' pl', c: '#94a3b8', bub: '전학 왔는데 나도 돼?', ok: '문제 없어요. 보통: 자격이 있으면 누구나 투표해요' },
    { id: 'two', x: 34, y: 36, px: 40, py: 46, cl: '', c: '#0ea5e9', item: 'two', bub: '한 장 더!', bad: true, lab: '평등: 한 사람에 한 표예요', p: '평등' },
    { id: 'proxy', x: 44, y: 64, px: 32, py: 70, cl: '', c: '#22c55e', item: 'paper', bub: '대신 찍어 줘', bad: true, lab: '직접: 내 표는 내가 찍어요', p: '직접' },
    { id: 'peek', x: 45.5, y: 14, px: 36, py: 18, cl: '', c: '#f97316', bub: '누구 찍나~', bad: true, lab: '비밀: 남의 표를 엿보면 안 돼요', p: '비밀' },
    { id: 'photo', x: 69, y: 28, px: 78.5, py: 24, cl: '', c: '#a855f7', item: 'phone', bub: '찰칵', bad: true, lab: '비밀: 투표지 사진도 안 돼요', p: '비밀', lv: 'mh' },
    { id: 'drop', x: 86, y: 34, px: 86, py: 66, cl: ' pr', c: '#facc15', item: 'paper', bub: '접어서 쏙', ok: '문제 없어요. 접어서 넣으면 비밀이 지켜져요' },
  ]);
  const bads = people.filter(p => p.bad), badN = bads.length;
  let found = 0, miss = 0, score = 0, hid = false, voting = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit ps" id="ps">
      <div class="ps-door"><span>입구</span></div>
      <button class="ps-desk" data-z="desk"><span>명부</span></button><div class="ps-staff">${ELX.fig('#8b5cf6', 'card')}</div>
      <button class="ps-booth b1" data-z="booth"><span>기표소</span></button><button class="ps-booth b2" data-z="booth"><span>기표소</span></button>
      <button class="ps-box" data-z="box" aria-label="투표함">${ELX.box}</button>
      ${people.map(p => `<button class="ps-p${p.cl}" data-id="${p.id}" style="--x:${p.x};--y:${p.y};--px:${p.px};--py:${p.py}" aria-label="${esc(p.bub)}"><span class="bub">${esc(p.bub)}</span>${ELX.fig(p.c, p.item)}</button>`).join('')}
    </div>`, elDots(badN));
  const ps = el.querySelector('#ps');
  F.say(`규칙을 어긴 사람 ${badN}명을 눌러 찾아요`);
  F.button('다 찾았어요', () => { bads.filter(p => !el.querySelector(`[data-id="${p.id}"]`).disabled).forEach(p => wrong.push(p.id)); vote(); });
  el.querySelectorAll('.ps-p').forEach(b => b.onclick = () => {
    const p = people.find(x => x.id === b.dataset.id);
    b.disabled = true;
    if (p.bad) { found++; b.classList.add('caught'); b.insertAdjacentHTML('beforeend', `<span class="tag">${esc(p.p)}</span>`); buzz(true); F.say(p.lab, true); }
    else { miss++; wrong.push('ok-' + p.id); b.classList.add('fine'); buzz(false); F.say(p.ok, false); }
    elFill(F, found);
    if (found === badN) later(el, 1200, vote);
  });

  // 내 한 표: 명부 -> 기표소 -> 투표함
  let step = 0, myBallot = null;
  const steps = ['명부', '기표소', '투표함'];
  const showSteps = () => { F.left.innerHTML = `<ol class="el-steps">${steps.map((t, k) => `<li class="${k < step ? 'done' : k === step ? 'now' : ''}">${t}</li>`).join('')}</ol>`; ps.dataset.step = step; };
  const vote = () => {
    if (voting) return; voting = true;
    score = Math.max(0, found - miss);
    F.act.innerHTML = '';
    el.querySelectorAll('.ps-p').forEach(b => b.remove());
    ps.classList.add('mine'); showSteps();
    F.say('이제 내 차례! 먼저 명부에서 본인 확인을 해요');
    ps.querySelectorAll('[data-z]').forEach(z => z.onclick = () => {
      const k = z.dataset.z;
      if (step === 0) { if (k !== 'desk') return F.say('먼저 명부에서 본인 확인!', false); step = 1; showSteps(); return F.say('확인 끝. 투표지 1장을 받았어요. 기표소로 가요', true); }
      if (step === 1) { if (k !== 'booth') return F.say(k === 'box' ? '아직 안 찍었어요. 기표소로!' : '투표지는 이미 받았어요', false); return booth(); }
      if (step === 2) { if (k !== 'box') return F.say('접은 투표지를 투표함에 넣어요', false); return drop(z); }
    });
  };
  const booth = () => {
    const ov = document.createElement('div'); ov.className = 'booth-in'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', '기표소 안');
    ov.innerHTML = `<div class="bi-body"><div class="bi-ballot">${ELX.ballot([], 'big live')}</div><div class="bi-side" id="bb"><p class="bi-say">뽑고 싶은 후보 칸을 한 번 눌러 도장을 찍어요</p></div></div>`;
    F.st.appendChild(ov); F.say('');
    const bal = ov.querySelector('.ballot'), bb = ov.querySelector('#bb');
    let stamped = false;
    bal.querySelectorAll('.brow').forEach(r => {
      r.tabIndex = 0; r.setAttribute('role', 'button'); r.setAttribute('aria-label', r.textContent + ' 칸에 도장 찍기');
      const hit = e => {
        if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
        if (stamped) return; stamped = true;
        myBallot = { k: +r.dataset.k };
        r.querySelector('.bx').insertAdjacentHTML('beforeend', '<b class="mk">기표</b>');
        bal.querySelectorAll('.brow').forEach(x => { x.removeAttribute('role'); x.tabIndex = -1; });
        bb.innerHTML = '<p class="bi-say">쾅! 한 칸에 하나, 유효한 표예요</p>';
        later(ov, 700, peek);
      };
      r.onclick = hit; r.onkeydown = hit;
    });
    const peek = () => {
      bb.innerHTML = `<div class="peeker">${ELX.fig('#f97316')}<span class="bub">뭐 찍었어? 보여 줘</span></div><div class="bi-btns"><button class="btn" id="hide">가리고 접기</button><button class="btn" id="show">보여 주기</button></div>`;
      bb.querySelector('#hide').onclick = () => fold(true);
      bb.querySelector('#show').onclick = () => fold(false);
    };
    const fold = h => {
      hid = h; if (h) score++; else wrong.push('show');
      bal.classList.add('folded');
      bb.innerHTML = `<p class="bi-say ${h ? 'good' : 'bad'}">${h ? '비밀을 지켰어요. 누구를 찍었는지는 나만 알아요' : '비밀선거예요. 보여 줄 필요도, 보여 달라고 할 권리도 없어요'}</p>`;
      nextBtn(bb, '기표소 나가기', () => { ov.remove(); step = 2; showSteps(); F.say('접은 투표지를 투표함에 넣어요'); });
    };
  };
  const drop = z => {
    if (step !== 2) return;
    step = 3; showSteps(); z.classList.add('got'); score++;
    ctx.state.myBallot = myBallot;
    F.say('투표 완료!', true);
    const missed = new Set();
    wrong.forEach(w => { const p = bads.find(x => x.id === w); if (p) missed.add(p.p); });
    later(el, 700, () => caseWave(F, { title: '투표 날 생긴 일', skin: 'paper', say: '투표소 안팎에서 생긴 일이에요. 선거 원칙에 맞게 골라요', cases: EL_BOOTH_CASES }, w => { score += w.score; wrong.push(...w.wrong); bx = w.max; keyCard(F, {
      title: '선거의 4원칙', four: true,
      points: [
        { i: '보통', t: '자격이 있으면 누구나 투표해요', miss: wrong.includes('ok-wait') },
        { i: '평등', t: '한 사람에 한 표, 모두 같은 무게', miss: missed.has('평등') },
        { i: '직접', t: '내 표는 내가 직접 찍어요', miss: missed.has('직접') },
        { i: '비밀', t: '누구에게도 안 보여 줘요', miss: missed.has('비밀') || !hid },
      ],
      note: `점수 ${score} / ${badN + 2 + bx}`, next: '개표하러 가기',
    }, () => done({ score, max: badN + 2 + bx, wrong, skipEnd: true, summary: `찾은 장면 ${found} / ${badN}` })); }));
  };
  let bx = 0;
}

function electionCount(el, done, ctx) {
  const C = ELX.cands;
  const why = { two: '두 칸에 찍어서 무효', line: '선에 걸쳐서 무효', blank: '아무 데도 안 찍어서 무효', pen: '정해진 도장이 아니라서 무효' };
  const raw = pickLv([
    { m: [{ k: 1, t: 'stamp' }] }, { m: [{ k: 1, t: 'smudge' }] }, { m: [{ k: 1, t: 'stamp' }], lv: 'e' },
    { m: [{ k: 0, t: 'stamp' }] }, { m: [{ k: 2, t: 'stamp' }] },
    { m: [{ k: 0, t: 'stamp' }, { k: 2, t: 'stamp' }], inv: 'two' }, { m: [], inv: 'blank' },
    { m: [{ k: 1, t: 'line' }], inv: 'line', lv: 'mh' }, { m: [{ k: 2, t: 'smudge' }], lv: 'mh' },
    { m: [{ k: 2, t: 'pen' }], inv: 'pen', lv: 'h' },
  ]);
  const my = ctx.state.myBallot; if (my && my.k !== null) raw.push({ m: [{ k: my.k, t: 'stamp' }], mine: true });
  const ballots = shuffle(raw);
  const real = [0, 0, 0, 0], mine = [0, 0, 0, 0];
  ballots.forEach(b => { real[b.inv ? 3 : b.m[0].k]++; });
  let i = 0, score = 0, busy = false; const wrong = [];
  const trays = [...C.map((c, k) => ({ k, label: `${c.n}번 ${c.name}`, c: c.c })), { k: 3, label: '무효', c: '#9a95c2' }];
  const F = elFrame(el, `<div class="el-fit count-table"><div class="ct-stage" id="cs"></div>
      <div class="trays">${trays.map(t => `<button class="tray-b" data-k="${t.k}" style="--tc:${t.c}"><span class="pile" id="pile${t.k}"></span><b>${t.label}</b><em id="n${t.k}">0</em></button>`).join('')}</div></div>`,
    '<span class="el-chip" id="left"></span>');
  const cs = el.querySelector('#cs');
  const show = () => {
    if (i >= ballots.length) return result();
    busy = false;
    el.querySelector('#left').textContent = `남은 투표지 ${ballots.length - i}장`;
    cs.innerHTML = ELX.ballot(ballots[i].m, 'unfold drag') + (ballots[i].mine ? '<span class="my-tag">내 표!</span>' : '');
    dragTo(cs.querySelector('.ballot'), '.tray-b', t => put(+t.dataset.k));
  };
  F.say('투표지를 보고 맞는 상자를 눌러요. 한 칸에 도장 하나면 그 후보 표예요');
  const put = k => {
    if (busy || i >= ballots.length) return; busy = true;
    const b = ballots[i], ans = b.inv ? 3 : b.m[0].k, ok = k === ans;
    mine[k]++; ok ? score++ : wrong.push('b-' + (b.inv || 'v'));
    el.querySelector('#n' + k).textContent = mine[k];
    el.querySelector('#pile' + k).insertAdjacentHTML('beforeend', '<i></i>');
    buzz(ok);
    const reason = b.inv ? why[b.inv] : b.m[0].t === 'smudge' ? '번졌어도 한 칸 안이면 유효' : '한 칸에 도장 하나, 유효';
    F.say(ok ? '맞아요. ' + reason : `${b.inv ? '무효표예요' : C[ans].n + '번 표예요'}. ${reason}`, ok);
    i++; later(el, ok ? 650 : 1600, show);
  };
  el.querySelectorAll('.tray-b').forEach(t => t.onclick = () => put(+t.dataset.k));
  const result = () => {
    el.querySelector('#left').textContent = '개표 끝';
    const top = Math.max(real[0], real[1], real[2]), win = [0, 1, 2].filter(k => real[k] === top);
    const sorted = real.slice(0, 3).sort((a, b) => b - a), gap = sorted[0] - sorted[1];
    const same = mine.every((v, k) => v === real[k]);
    const scale = Math.max(top, real[3], 1);
    const bars = C.map((c, k) => `<div class="tbar"><span>${c.n}번</span><i><b style="background:${c.c};transform:scaleX(${real[k] / scale})"></b></i><em>${real[k]}</em></div>`).join('') + `<div class="tbar bad"><span>무효</span><i><b style="transform:scaleX(${real[3] / scale})"></b></i><em>${real[3]}</em></div>`;
    const myWin = my && my.k !== null && win.length === 1 && win[0] === my.k && gap <= 1;
    const one = win.length > 1 ? '동점이에요. 한 표만 더 있었어도 결과가 갈렸어요' : myWin ? '내 한 표가 없었다면 동점이었어요' : gap <= 2 ? `겨우 ${gap}표 차이. 한 표가 결과를 정해요` : '한 표, 한 표가 모여 결과가 돼요';
    const all = (ctx.results || []).reduce((a, r) => [a[0] + (r.score || 0), a[1] + (r.max || 0)], [score, ballots.length]);
    const pct = all[1] ? all[0] / all[1] : 0;
    const g = pct >= .85 ? { grade: 'S', title: '공정한 선거 지킴이' } : pct >= .7 ? { grade: 'A', title: '꼼꼼한 유권자' } : pct >= .5 ? { grade: 'B', title: '아슬아슬한 선거' } : { grade: 'C', title: '다시 치를 선거' };
    F.say('');
    const points = [
      { i: '유효', t: '한 칸에 도장 하나. 조금 번져도 칸 안이면 세어요', miss: wrong.includes('b-v') },
      { i: '무효', t: '두 칸, 빈 칸, 선 걸침, 다른 도구는 세지 않아요', miss: wrong.some(w => w !== 'b-v') },
      { i: '한 표', t: one },
    ];
    if (lv() === 'h') points.push({ i: '만 18세', t: '실제 선거의 유권자예요. 신분증 챙기고 내 투표소를 확인해요' });
    keyCard(F, {
      title: win.length > 1 ? '결과: 동점!' : `결과: ${C[win[0]].n}번 ${C[win[0]].name} 당선`, wide: true,
      extra: `<div class="kc-res">${win.length > 1 ? '' : `<div class="kc-win">${ELX.fig(C[win[0]].c)}<p class="gap"><b>${gap}표</b> 차이 · 무효 <b>${real[3]}장</b></p></div>`}<div class="tally">${bars}</div><p class="kc-mine ${same ? 'good' : 'bad'}">${same ? '내가 센 결과도 똑같아요' : '내가 센 결과와 달라요. 몇 장만 틀려도 당선자가 바뀔 수 있어요'}</p></div>`,
      points, note: `개표 ${score} / ${ballots.length}`, next: '다음 라운드로',
    }, () => done(Object.assign({ score, max: ballots.length, wrong, skipEnd: true, summary: `개표 ${score} / ${ballots.length}` }, g)));
  };
  show();
}

// ---- 라운드를 늘린 부분: 게시판 돋보기, 선거운동 가르기, 결정의 순간 ----
function electionHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#ede9fe"/><rect x="10" y="12" width="380" height="226" rx="8" fill="#c08457" stroke="${K}" stroke-width="3"/><rect x="20" y="22" width="360" height="206" rx="4" fill="#e7c9a0"/>
    <text x="200" y="40" text-anchor="middle" font-family="Jua" font-size="13" fill="#7c2d12">${lv() === 'e' ? '전교 어린이회 선거 게시판' : '학생회장 선거 게시판'}</text>`;
  const poster = (x, y, w, h, c, n, name, line, o = {}) => huSign(x, y, w, h, '#fff', [[`기호 ${n}번`, 8, c], [name, 13, c], [line, 6.5, '#334155']], Object.assign({ pin: c, center: true }, o));
  const O = [
    { id: 'torn', x: 28, y: 50, w: 78, h: 86, label: '찢어진 포스터', art: `<g>${poster(30, 52, 74, 82, '#0ea5e9', 2, '바다', '급식 의견함 만들기')}<path d="M62 52l10 22-8 14 12 18-6 28h40V52z" fill="#e7c9a0" stroke="${K}" stroke-width="1.5"/><path d="M62 52l10 22-8 14 12 18-6 28" fill="none" stroke="#94a3b8" stroke-width="2"/></g>` },
    { id: 'fake', x: 116, y: 48, w: 84, h: 70, label: '사퇴 공지 종이', art: huSign(118, 50, 80, 66, '#fef9c3', [['[긴급 공지]', 8, '#dc2626'], ['기호 3번 누리', 7.5], ['후보 사퇴함', 7.5], ['※ 붙인 사람', 8, '#64748b'], ['   이름 없음', 8, '#64748b']], { pin: '#dc2626', rot: -3 }) },
    { id: 'gift', x: 210, y: 48, w: 82, h: 78, label: '쿠폰 약속 포스터', art: huSign(212, 50, 78, 74, '#ffedd5', [['기호 1번 한별', 7.5, '#f97316'], ['나 뽑으면', 8], ['매점 쿠폰', 11, '#ea580c'], ['한 장씩 줄게!', 7.5]], { pin: '#f97316', rot: 2 }) },
    { id: 'slur', x: 300, y: 50, w: 74, h: 84, label: '낙서가 있는 포스터', art: `<g>${poster(302, 52, 70, 80, '#22c55e', 3, '누리', '체육대회 종목 투표')}<path d="M308 98l56 24M310 120q20-14 50 2" stroke="#dc2626" stroke-width="3" fill="none"/><text x="337" y="112" text-anchor="middle" font-family="Jua" font-size="11" fill="#dc2626" stroke="#fff" stroke-width="2.5" paint-order="stroke">거짓말쟁이</text></g>` },
    { id: 'impossible', x: 28, y: 146, w: 92, h: 76, label: '시험 공약 포스터', art: huSign(30, 148, 88, 72, '#fff', [['기호 2번 바다', 7.5, '#0ea5e9'], ['당선되면', 7.5], ['시험 없애기!', 11, '#0369a1'], ['숙제도 없애기', 7]], { pin: '#0ea5e9' }) },
    { id: 'nec', x: 132, y: 140, w: 86, h: 82, label: '선거관리위원회 안내', art: huSign(134, 142, 82, 78, '#f1f5f9', [['선거관리위원회', 7.5, '#6d28d9'], ['투표일: 금요일', 6.5], ['장소: 각 교실', 6.5], ['신분 확인 후 투표', 6.5]], { pin: '#6d28d9' }) },
    { id: 'good', x: 228, y: 140, w: 74, h: 82, label: '도서실 공약 포스터', art: poster(230, 142, 70, 78, '#f97316', 1, '한별', '도서실 점심 개방') },
    { id: 'event', x: 310, y: 144, w: 64, h: 76, label: '축제 포스터', art: huSign(312, 146, 60, 72, '#fce7f3', [['가을 축제', 10, '#be185d'], ['동아리 공연', 6.5], ['다음 달', 6.5]], { pin: '#ec4899', rot: -2, center: true }) },
  ];
  const A = huArt('선거 게시판 그림', bg, O);
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, noteTitle: '선거 규칙 노트',
    targets: {
      torn: { n: '찢어진 포스터', t: '다른 후보의 포스터를 찢거나 떼는 것은 선거를 방해하는 행동이에요.' },
      fake: { n: '가짜 사퇴 공지', t: '누가 붙였는지 모르는 공지는 선거관리위원회에 확인해요. 거짓 정보는 표를 흔들어요.' },
      gift: { n: '쿠폰으로 표 얻기', t: '물건이나 돈을 주고 표를 얻으려 하면 안 돼요. 표는 공약을 보고 줘요.' },
      slur: { n: '후보 비방 낙서', t: '근거 없이 후보를 욕하는 낙서는 공정한 선거를 해쳐요.' },
      impossible: { n: '지킬 수 없는 공약', t: '시험은 학생회가 없앨 수 없어요. 할 수 있는 일인지 따져 봐요.' },
    },
    decoys: { nec: '선거관리위원회의 안내는 꼭 봐야 할 정보예요.', good: '실천할 수 있는 좋은 공약이에요.', event: '선거와 상관없는 행사 포스터예요.' },
    title: '게시판 돋보기: 선거 규칙을 어긴 것',
    intro: { e: '선거 게시판에 규칙을 어기거나 투표하는 사람을 속이는 것 5가지가 숨어 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.', m: '선거 게시판에 규칙을 어기거나 유권자를 속이는 것 5가지가 숨어 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.' },
    say: '규칙을 어긴 것을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '선거운동 가르기로',
  });
}

function electionSort(el, done, ctx) {
  sortRush(el, done, ctx, {
    cls: 'sr-elect', bins: ['규칙 위반', '공정해요'], btns: ['규칙 위반', '공정해요'],
    head: '선거 주간에 들은 말',
    items: [
      { from: '후보', t: '제 공약은 도서실 점심 개방이에요. 예산은 학생회비로 해요', left: false, why: '할 수 있는 방법까지 밝힌 좋은 공약이에요' },
      { from: '선배', t: '1번 찍으면 내가 떡볶이 쏠게', left: true, tag: 'buy', why: '먹을 것이나 물건으로 표를 얻으면 안 돼요' },
      { from: '단톡방', t: '3번 후보가 전학 간대. 출처는 모름', left: true, tag: 'fake', why: '출처 없는 소문은 퍼뜨리지 말고 확인해요' },
      { from: '친구', t: '누구 뽑았는지 투표지 사진 찍어서 보여 줘', left: true, tag: 'secret', why: '누구를 뽑았는지는 비밀이에요. 보여 달라고 하면 안 돼요' },
      { from: '후보', t: '토론회에서 질문 받겠습니다. 날카롭게 물어 주세요', left: false, why: '질문에 답하며 공약을 검증받는 공정한 모습이에요' },
      { from: '반장', t: '우리 반은 다 같이 2번 찍기로 하자. 안 찍으면 알지?', left: true, tag: 'force', why: '누구를 뽑을지 강요하면 안 돼요. 내 표는 내가 정해요' },
      { from: '선관위', t: '투표 시간은 점심시간까지예요. 꼭 투표해요', left: false, why: '투표를 알리는 안내예요' },
      { from: '친구', t: '네가 대신 내 표도 찍어 줘', left: true, tag: 'direct', why: '표는 본인이 직접 찍어야 해요' },
      { from: '후보', t: '상대 후보 공약은 이런 점이 아쉬워요', left: false, why: '근거를 들어 공약을 비교하는 것은 괜찮아요' },
      { from: '친구', t: '쟤는 성적 낮으니까 표 두 장 안 줘도 돼', left: true, tag: 'equal', why: '누구나 한 표씩 똑같이 가져요', lv: 'e' },
      { from: '선배', t: '1학년은 잘 모르니까 투표 안 해도 돼', left: true, tag: 'equal', why: '학년과 상관없이 모두 한 표를 가져요', lv: 'mh' },
      { from: 'SNS', t: '2번 후보가 욕하는 영상 (AI로 만든 가짜 영상)', left: true, tag: 'fake', why: '딥페이크로 후보를 속이는 것은 공직선거에서 처벌받아요', lv: 'h' },
      { from: '선배', t: '만 18세가 됐으니 국회의원 선거에 처음 투표해', left: false, why: '만 18세부터 선거권이 있어요', lv: 'h' },
    ],
    sec: { e: 8, m: 6.5, h: 5.5 },
    title: '선거운동 가르기',
    intro: '선거 주간에 들은 말이 한 장씩 와요. 선거 규칙을 어긴 말은 왼쪽, 공정한 말은 오른쪽으로 보내요. 카드를 손가락으로 밀어도 돼요.',
    say: '시간 안에 왼쪽이나 오른쪽으로 보내요',
    key: {
      title: '선거 4원칙과 공정한 선거운동',
      points: [
        { i: '보통·평등', t: '누구나 한 표씩 똑같이 가져요', miss: 'equal' },
        { i: '직접·비밀', t: '내 표는 내가 찍고, 누구를 뽑았는지는 비밀이에요', miss: 'secret' },
        { i: '매수 금지', t: '물건이나 먹을 것으로 표를 얻지 않아요', miss: 'buy' },
        { i: '거짓 정보', t: '출처 없는 소문과 가짜 영상은 퍼뜨리지 않아요', miss: 'fake' },
      ],
    },
    next: '투표소로',
  });
}

const ELECTION_DC = {
  bg: '#ede9fe', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
  meters: [{ id: 'fair', label: '공정', color: '#8b5cf6' }, { id: 'think', label: '따져 보기', color: '#0ea5e9' }, { id: 'trust', label: '믿음', color: '#22c55e' }],
  nodes: {
    n1: { who: '선배', c: '#f97316', next: 'n2', text: '선배가 "1번 한별이 뽑으면 매점 쿠폰 줄게" 하며 쿠폰을 내밀어요.',
      choices: [
        { t: '"표는 공약 보고 정할게요" 하고 받지 않고, 선거관리위원회에 알린다', tag: 'good', fx: { fair: 15, trust: 10 }, res: '선관위가 모든 후보에게 규칙을 다시 알렸어요.', why: '물건으로 표를 사려는 것은 공정한 선거를 무너뜨려요.' },
        { t: '쿠폰만 받고 투표는 마음대로 한다', tag: 'mid', fx: { fair: -10 }, res: '쿠폰이 반 전체에 돌기 시작했어요.', why: '받는 순간 매수에 함께하게 돼요.' },
        { t: '쿠폰을 받고 1번을 찍기로 한다', tag: 'bad', fx: { fair: -15, think: -10 }, res: '공약을 보지 않고 표가 정해졌어요.', why: '내 표를 쿠폰과 바꾼 거예요.' },
      ] },
    n2: { who: '단톡방', c: '#64748b', item: 'phone', next: 'n3', text: '"3번 누리가 사퇴했대!"라는 메시지가 단톡방에 올라왔어요. 출처는 없어요.',
      choices: [
        { t: '퍼뜨리지 않고 선관위 공지나 누리에게 직접 확인한다', tag: 'good', fx: { think: 15, fair: 10 }, res: '가짜 소문이었어요. 정정 공지가 올라왔어요.', why: '출처 없는 소문은 확인하기 전에 퍼뜨리지 않아요.' },
        { t: '읽고 그냥 넘어간다', tag: 'mid', fx: { think: -5 }, res: '소문이 다른 반까지 퍼졌어요.', why: '아는 사람이 바로잡을 수 있어요.' },
        { t: '"헐 진짜?" 하며 다른 방에 옮긴다', tag: 'bad', fx: { fair: -15, trust: -10 }, res: '누리를 뽑으려던 친구들이 표를 바꿨어요.', why: '거짓 정보가 선거 결과를 바꿀 수 있어요.' },
      ] },
    n3: { who: '토론회 사회자', c: '#8b5cf6', next: 'n4', text: { e: '후보 토론회에서 질문할 기회가 생겼어요.', m: '후보 토론회에서 질문할 기회가 생겼어요. 2번 바다의 공약은 "시험 없애기"예요.' },
      choices: [
        { t: { e: '"그 공약은 어떻게 지킬 건가요?"라고 방법을 묻는다', m: '"학생회가 시험을 없앨 수 있나요? 어떤 방법인가요?"라고 묻는다' }, tag: 'good', fx: { think: 15, trust: 5 }, res: '후보가 공약을 고쳐 말했어요.', why: '실천할 수 있는지 묻는 것이 공약을 따지는 방법이에요.' },
        { t: '"재밌는 공약이네요" 하고 박수를 친다', tag: 'mid', fx: { think: -5 }, res: '지킬 수 없는 공약이 그대로 남았어요.', why: '박수보다 질문이 공약을 단단하게 해요.' },
        { t: '"너 공부 못하지?"라고 놀린다', tag: 'bad', fx: { fair: -10, trust: -10 }, res: '토론회 분위기가 험해졌어요.', why: '공약이 아니라 사람을 공격하는 것은 토론이 아니에요.' },
      ] },
    n4: { who: '친구', c: '#0ea5e9', item: 'phone', next: 'n5', text: '투표 날, 친구가 "누구 찍었는지 투표지 사진 찍어 와"라고 해요.',
      choices: [
        { t: '"누구 뽑았는지는 비밀이야"라고 말하고 혼자 기표소에 들어간다', tag: 'good', fx: { fair: 15, trust: 5 }, res: '내 표를 지켰어요.', why: '비밀선거는 누구도 내 선택을 강요하지 못하게 지켜 줘요.' },
        { t: '말로만 알려 준다', tag: 'mid', fx: { fair: -5 }, res: '친구가 다른 친구들에게도 물어보기 시작했어요.', why: '비밀은 말로도 지켜요.' },
        { t: '투표지 사진을 찍어 보낸다', tag: 'bad', fx: { fair: -15 }, res: '"인증 안 하면 안 끼워 줘"라는 말이 돌았어요.', why: '인증을 요구하면 표를 강요하게 돼요.' },
      ] },
    n5: { who: '개표 결과', c: '#22c55e', next: null, text: '내가 뽑은 후보가 떨어졌어요. 친구들이 "다시 하자, 부정선거야"라고 해요.',
      choices: [
        { t: '결과를 받아들이고, 당선된 후보가 공약을 지키는지 함께 지켜보자고 한다', tag: 'good', fx: { trust: 15, think: 10 }, res: '학생회 공약 점검표가 만들어졌어요.', why: '결과를 존중하고 감시하는 것도 민주시민의 몫이에요.' },
        { t: '아무 말 없이 관심을 끊는다', tag: 'mid', fx: { trust: -5 }, res: '공약이 잊혀 갔어요.', why: '선거 뒤에도 관심이 이어져야 해요.' },
        { t: '근거 없이 "부정선거"라는 글을 올린다', tag: 'bad', fx: { trust: -15, fair: -10 }, res: '학교가 시끄러워지고 믿음이 무너졌어요.', why: '문제가 있다면 근거를 갖고 선관위에 이의를 내요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '한 표의 주인', text: '공정하게 따지고, 결과도 지켜보는 유권자예요.' },
    { min: 58, grade: 'A', title: '믿음직한 유권자', text: '대부분 잘 지켰어요. 흔들린 장면을 다시 봐요.' },
    { min: 40, grade: 'B', title: '흔들리는 한 표', text: '쿠폰, 소문, 인증 요구에 흔들렸어요.' },
    { min: 0, grade: 'C', title: '다시 치르는 선거', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '매수 거절', t: '내 표는 공약을 보고 정해요' },
    { i: '확인 먼저', t: '출처 없는 소문은 퍼뜨리지 않아요' },
    { i: '결과 존중', t: '받아들이고 공약을 지켜봐요' },
  ],
};

// ---- 투표소 뒤에 덧붙인 상황 카드 ----
// 근거: 중앙선거관리위원회 선거 4원칙 안내, 공직선거법 제166조의2(기표한 투표지 촬영 금지), 제113조(기부행위 금지), 제157조(투표 보조).
const EL_BOOTH_CASES = [
  { id: 'e1', tag: '투표 끝', who: '친구', q: '"누구 찍었어? 투표지 사진 찍어서 보여 줘."', opts: [
    { t: '"비밀이야"라고 말하고 찍지 않아요', ok: true, why: '비밀선거예요. 실제 선거에서도 기표한 투표지를 사진으로 찍으면 안 돼요.' },
    { t: '친한 친구니까 보여 줘요', why: '누구에게도 보여 줄 필요가 없어요.' },
    { t: '거꾸로 다른 친구 표를 물어봐요', why: '남의 표를 묻는 것도 비밀선거를 흔들어요.' },
  ] },
  { id: 'e2', tag: '투표소 앞', q: '한 후보가 투표소 앞에서 "잘 부탁해" 하며 사탕을 나눠 줘요.', opts: [
    { t: '받지 않고 선거관리위원회 선생님께 알려요', ok: true, why: { e: '표를 얻으려고 물건을 주는 것은 공정하지 않아요. 실제 선거에서는 이렇게 물건을 주는 것을 법으로 막고 있어요.', m: '표를 얻으려고 물건을 주는 것은 공정하지 않아요. 실제 선거에서는 법으로 금지된 기부행위예요.' } },
    { t: '사탕은 받고 표는 내 마음대로 해요', why: '받는 것만으로도 공정한 선거를 흔들어요.' },
    { t: '다른 후보에게도 사탕을 달라고 해요', why: '모든 후보가 물건 대신 공약으로 겨뤄야 해요.' },
  ] },
  { id: 'e3', who: '친구', q: '"나 오늘 늦게 와. 내 표도 네가 대신 찍어 줘."', opts: [
    { t: '"투표는 직접 해야 해"라고 하고, 투표 시간을 알려 줘요', ok: true, why: '직접선거예요. 내 표는 내가 직접 찍어요.' },
    { t: '친구 이름으로 한 장 더 받아 찍어요', why: '한 사람이 두 표를 내면 평등선거도 깨져요.' },
    { t: '친구가 좋아할 후보를 골라 찍어 줘요', why: '친구 마음을 대신 정할 수 없어요.' },
  ] },
  { id: 'e4', tag: '기표소 앞', who: '팔을 다친 친구', q: '"도장을 혼자 찍기 어려워. 도와줄 수 있어?"', opts: [
    { t: '선거관리 선생님께 알리고, 친구가 말한 칸에만 찍어 줘요', ok: true, why: '혼자 투표하기 어려운 사람은 도움을 받을 수 있어요. 돕는 사람은 본인이 고른 대로만 찍고 비밀을 지켜요.' },
    { t: '내가 좋다고 생각하는 후보에 찍어 줘요', why: '도와줄 때도 선택은 친구가 해요.' },
    { t: '"그럼 투표하지 마"라고 해요', why: '누구나 투표할 수 있게 돕는 것이 보통선거예요.' },
  ] },
  { id: 'e5', tag: '결과 발표', who: '친구', q: '"내가 뽑은 후보 떨어졌어. 새 회장 말은 무시할 거야."', opts: [
    { t: '"결과는 존중하고, 공약을 잘 지키는지 함께 지켜보자"', ok: true, why: '결과를 받아들이고, 당선자가 약속을 지키는지 살피고 의견을 내는 것도 민주 시민의 몫이에요.' },
    { t: '"맞아, 다시 뽑자고 우기자"', why: '정해진 절차로 나온 결과는 존중해요.' },
    { t: '"선거 같은 거 의미 없어"', why: '다음 선거와 학생회 활동에서 내 목소리를 낼 수 있어요.' },
  ] },
];

// 6라운드: 선거 일정 지키기(타이밍). 학생회 선거의 후보 등록, 선거운동, 투표, 개표, 당선 뒤를 때에 맞춰 해요. 인물과 학교는 모두 가상입니다.
function electionTime(el, done, ctx) {
  const SNACK = { id: 'snack', t: '과자 나눠 주며 "나 뽑아 줘"', why: '어느 때라도 먹을 것이나 물건으로 표를 얻으면 안 돼요. 공약으로 겨뤄요' };
  timeRush(el, done, ctx, {
    pop: '때 맞춤!',
    rounds: [
      { tag: 'cand', who: { e: '어린이회장 후보 하윤', m: '학생회장 후보 하윤' }, q: { e: '하윤이가 어린이회장 후보로 나가요. 선거 일정에 맞춰 준비해요.', m: '하윤이가 학생회장 후보로 나가요. 선거관리위원회 일정에 맞춰 준비해요.' },
        sec: { e: 13.5, m: 11, h: 9.5 },
        segs: [{ id: 'reg', a: 0, b: .4, t: '후보 등록', tone: 'go' }, { id: 'camp', a: .4, b: 1, t: '선거운동', tone: 'go' }],
        acts: [
          { id: 'register', t: '후보 등록 서류 내기', why: '후보 등록은 등록 기간에 먼저 해요' },
          { id: 'poster', t: '정해진 게시판에 포스터 붙이기', why: '포스터는 후보 등록을 마친 뒤 붙여요' },
          { id: 'speech', t: '공약 발표하기', why: '이번 일정은 포스터를 붙인 다음 공약 발표회예요' },
          { id: 'cover', t: '다른 후보 포스터 위에 덮어 붙이기', why: '다른 후보의 포스터를 가리거나 떼면 선거를 방해하는 거예요' },
          SNACK,
        ],
        steps: [
          { act: 'register', seg: ['reg'], ok: '등록 기간 안에 후보가 됐어요', when: '후보 등록 기간이 지났어요. 등록은 정해진 기간에만 받아요' },
          { act: 'poster', seg: ['camp'], ok: '정해진 게시판에 포스터를 붙였어요', when: '선거운동은 후보 등록을 마치고 선거운동 기간에 시작해요' },
          { act: 'speech', seg: ['camp'], ok: '공약을 발표했어요!', when: '공약 발표는 선거운동 기간에 해요' },
        ],
        late: '선거운동 기간이 끝났어요. 정해진 기간 안에 준비해요' },
      { tag: 'voter', who: '유권자 지우', q: '나는 투표하는 사람이에요. 공약을 따져 보고, 투표일에 직접 투표해요.',
        sec: { e: 12, m: 10, h: 8.5 },
        segs: [{ id: 'camp', a: 0, b: .5, t: '선거운동', tone: 'go' }, { id: 'day', a: .5, b: 1, t: '투표일', tone: 'go' }],
        acts: [
          { id: 'ask', t: '토론회에서 후보에게 질문하기', why: '먼저 토론회에서 공약을 따져 봐요' },
          { id: 'vote', t: '본인 확인하고 직접 투표하기', why: '공약을 따져 본 다음 투표일에 투표해요' },
          { id: 'peek', t: '옆 기표소 엿보기', why: '비밀선거예요. 남의 표를 보지 않아요' },
          { id: 'twice', t: '친구 몫까지 한 장 더 찍기', why: '평등선거예요. 한 사람은 한 표, 본인 표만 직접 찍어요' },
          { id: 'skip', t: '"어차피 똑같아" 투표 안 하기', why: '내 한 표가 결과를 바꿀 수 있어요' },
          SNACK,
        ],
        steps: [
          { act: 'ask', seg: ['camp'], ok: '질문에 답하는 걸 듣고 공약을 비교했어요', when: '토론회는 선거운동 기간에 열려요. 투표일엔 투표를 해요' },
          { act: 'vote', seg: ['day'], ok: '내 손으로 직접, 비밀로 한 표!', when: '아직 선거운동 기간이에요. 투표는 투표일에 해요' },
        ],
        late: '투표 시간이 끝났어요. 투표일에는 꼭 투표해요' },
      { tag: 'count', who: '개표 도우미', q: '선거관리위원회와 함께 개표를 도와요. 순서와 때를 지켜요.',
        sec: { e: 13.5, m: 11, h: 9.5 },
        segs: [{ id: 'day', a: 0, b: .3, t: '투표 중', tone: 'stop' }, { id: 'count', a: .3, b: .75, t: '개표 중', tone: 'go' }, { id: 'result', a: .75, b: 1, t: '결과 발표', tone: 'go' }],
        acts: [
          { id: 'open', t: '투표함 열기', why: '투표가 끝난 다음 투표함을 열어요' },
          { id: 'tally', t: '후보별로 세고 한 번 더 확인', why: '투표함을 연 다음 표를 세요' },
          { id: 'announce', t: '선거관리위원회가 결과 발표', why: '모든 표를 센 다음 발표해요' },
          { id: 'rumor', t: '"1번이 이겼대" 단톡방에 먼저 올리기', why: '개표가 끝나기 전 짐작은 소문이 돼요. 공식 발표를 기다려요' },
          { id: 'drop', t: '마음에 안 드는 표 빼놓기', why: '유효한 표는 모두 그대로 세요. 표를 빼면 공정한 선거가 무너져요' },
        ],
        steps: [
          { act: 'open', seg: ['count'], ok: '투표가 끝난 뒤 투표함을 열었어요', when: '투표가 끝나기 전에는 투표함을 열지 않아요' },
          { act: 'tally', seg: ['count'], ok: '모든 표를 세고 다시 확인했어요', when: '표는 개표 시간에 빠짐없이 세요' },
          { act: 'announce', seg: ['result'], ok: '정확한 결과가 발표됐어요!', when: '모든 표를 다 센 다음에 발표해요' },
        ],
        late: '시간이 지났어요. 투표 마감, 개표, 발표 순서를 지켜요' },
      { lv: 'mh', tag: 'after', who: '선거가 끝난 뒤', q: '내가 뽑은 후보가 떨어졌어요. 결과를 받아들이고, 당선자가 일하는 동안 지켜봐요.',
        sec: { m: 10, h: 8.5 },
        segs: [{ id: 'result', a: 0, b: .4, t: '결과 발표', tone: 'go' }, { id: 'term', a: .4, b: 1, t: '임기 중', tone: 'go' }],
        acts: [
          { id: 'accept', t: '결과를 받아들이고 당선 축하하기', why: '먼저 정해진 절차로 나온 결과를 받아들여요' },
          { id: 'check', t: '공약 지키는지 살피고 의견 내기', why: '결과를 받아들인 다음 공약을 지켜봐요' },
          { id: 'redo', t: '"다시 뽑자" 우기기', why: '정해진 절차로 나온 결과는 존중해요. 이상한 점은 근거를 들어 선거관리위원회에 물어요' },
          { id: 'blame', t: '상대 후보 뽑은 친구 탓하기', why: '누구를 뽑았든 같은 학교 친구예요. 투표는 각자의 자유예요' },
        ],
        steps: [
          { act: 'accept', seg: ['result'], ok: '결과를 존중했어요', when: '결과가 나오면 바로 받아들이고 축하해요' },
          { act: 'check', seg: ['term'], ok: '공약 점검표를 만들어 학생회에 의견을 냈어요!', when: '공약 점검은 당선자가 일을 시작한 다음에 해요' },
        ],
        late: '시간이 지났어요. 결과 존중, 그다음 공약 지켜보기예요' },
    ],
    title: '선거 일정 지키기',
    intro: { e: '시간 막대 위로 표시가 움직여요. 지금이 선거 일정의 어느 때인지 보고, 알맞은 단추를 순서대로 눌러요. 틀리면 하트가 줄어요.', m: '시간 막대 위 표시가 선거 일정을 따라 움직여요. 지금 칸에 맞는 일을 순서대로 눌러요(숫자 키도 돼요). 때가 틀리거나 규칙을 어기면 하트가 줄어요.' },
    say: '지금 때에 맞는 일을 눌러요',
    key: {
      title: '선거는 때와 순서가 있어요',
      points: [
        { i: '후보', t: '등록 기간에 등록하고, 선거운동은 정해진 기간에만 해요', miss: 'cand' },
        { i: '유권자', t: '선거운동 기간엔 공약을 따져 보고, 투표일엔 직접, 비밀로 투표해요', miss: 'voter' },
        { i: '개표', t: '투표가 끝난 뒤 열고, 다 센 다음 발표해요. 그 전 소문은 퍼뜨리지 않아요', miss: 'count' },
        { i: '선거 뒤', t: '결과를 받아들이고, 공약을 지키는지 지켜봐요', miss: 'after', lv: 'mh' },
        { i: '언제나', t: '물건으로 표를 얻거나 남의 표를 엿보지 않아요', lv: 'e' },
      ],
    },
    next: '결정의 순간으로',
  });
}
