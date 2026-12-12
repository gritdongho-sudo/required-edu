// 선거·민주시민관: 그림으로 치르는 모의 선거. 게시판 정리 -> 투표소 -> 개표. 모든 인물, 후보, 학교는 가상입니다.
HALLS.push({
  id: 'election', title: '우리 학교 선거날', topic: '선거·민주시민', color: '#8b5cf6', cs: '#6d28d9', mark: '표',
  genre: '그림으로 치르는 모의 선거',
  summary: '선거 게시판을 정리하고, 투표소에서 내 표를 직접 찍고, 개표 책상에서 표를 세요.',
  story: {
    e: '전교 어린이회 선거 날이 다가와요. 게시판을 살피고, 투표소에서 직접 한 표를 찍고, 개표까지 해 봐요.',
    m: '학생회장 선거 주간이에요. 게시판을 살피고, 투표소에서 직접 한 표를 찍고, 개표까지 해 봐요.',
    h: '학생회장 선거 주간이에요. 게시판을 살피고, 투표소에서 직접 한 표를 찍고, 개표까지 해 봐요. 끝에는 만 18세 유권자 이야기가 기다려요.',
  },
  go: '게시판 보러 가기',
  badge: '한 표의 주인',
  help: ['1388', 'wee', 'nec'],
  stages: [
    { id: 'board', label: '게시판', title: '선거 게시판 정리', what: '규칙을 어긴 포스터를 떼고, 공약에 O X를 골라요.',
      run(el, done, ctx) { electionBoard(el, done, ctx); } },
    { id: 'booth', label: '투표소', title: '투표소', what: '규칙을 어긴 사람을 찾고, 내 표를 직접 찍어 투표함에 넣어요.',
      run(el, done, ctx) { electionBooth(el, done, ctx); } },
    { id: 'count', label: '개표', title: '개표 책상', what: '투표지를 보고 후보 상자나 무효 상자로 옮겨 세요.',
      run(el, done, ctx) { electionCount(el, done, ctx); } },
  ],
  reflect: {
    e: '투표소에서 지켜야 할 약속 한 가지와 그 까닭을 써 보세요.',
    m: '오늘 뗀 포스터나 찾은 장면 하나를 골라, 그대로 두었다면 선거가 어떻게 달라졌을지 써 보세요.',
    h: '무효표 몇 장, 가짜 공지 한 장이 결과를 바꿀 수 있다는 점에서, 유권자로서 내가 지킬 것 한 가지를 써 보세요.',
  },
});

const ELX = {
  cands: [{ n: 1, name: '한별', c: '#f97316' }, { n: 2, name: '바다', c: '#0ea5e9' }, { n: 3, name: '누리', c: '#22c55e' }],
  fig(c, item = '') {
    const it = {
      paper: '<rect x="40" y="46" width="15" height="19" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/>',
      two: '<rect x="36" y="44" width="15" height="19" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/><rect x="42" y="49" width="15" height="19" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/>',
      phone: '<rect x="40" y="38" width="12" height="20" rx="3" fill="#1f1b4d"/><circle cx="46" cy="43" r="2" fill="#ffd23f"/>',
      sign: '<line x1="50" y1="30" x2="50" y2="70" stroke="#1f1b4d" stroke-width="3"/><rect x="36" y="6" width="28" height="24" rx="3" fill="#ffd23f" stroke="#1f1b4d" stroke-width="2.5"/><text x="50" y="23" text-anchor="middle" font-size="12" font-family="Jua">2번</text>',
      card: '<rect x="38" y="48" width="18" height="12" rx="2" fill="#dbeafe" stroke="#1f1b4d" stroke-width="2.5"/>',
    }[item] || '';
    return `<svg viewBox="0 0 64 96" class="fig" aria-hidden="true"><path d="M10 94 V56 q0-18 22-18 q22 0 22 18 V94" fill="${c}" stroke="#1f1b4d" stroke-width="3"/><circle cx="32" cy="22" r="14" fill="#ffe0c2" stroke="#1f1b4d" stroke-width="3"/><circle cx="27" cy="22" r="2" fill="#1f1b4d"/><circle cx="37" cy="22" r="2" fill="#1f1b4d"/><path d="M27 29 q5 4 10 0" fill="none" stroke="#1f1b4d" stroke-width="2.5" stroke-linecap="round"/>${it}</svg>`;
  },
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

// 한 화면 무대. 그림 장면은 무대 크기에 맞춰 줄고, 아래 막대에 한 줄 안내와 버튼이 있어요.
function elFrame(el, scene, left) {
  el.innerHTML = `<div class="el-stage"><div class="el-scene">${scene}</div>
    <div class="el-bar"><div class="el-left">${left || ''}</div><p class="el-say" role="status" aria-live="polite"></p><div class="el-act"></div></div></div>`;
  const g = el.closest('.game');
  if (g && typeof g.scrollIntoView === 'function') { try { g.scrollIntoView({ block: 'start' }); } catch (e) {} }
  const st = el.querySelector('.el-stage'), sayEl = st.querySelector('.el-say');
  return {
    st, scene: st.querySelector('.el-scene'), left: st.querySelector('.el-left'), act: st.querySelector('.el-act'),
    say(t, ok) { sayEl.className = 'el-say' + (ok === true ? ' good' : ok === false ? ' bad' : ''); sayEl.textContent = t; },
    button(label, fn) { this.act.innerHTML = ''; const b = document.createElement('button'); b.className = 'btn primary'; b.textContent = label; b.onclick = fn; this.act.appendChild(b); return b; },
  };
}
const elDots = n => `<span class="found-dots" aria-label="찾은 수">${'<i></i>'.repeat(n)}</span>`;
const elFill = (F, n) => F.left.querySelectorAll('.found-dots i').forEach((d, k) => d.classList.toggle('on', k < n));

// 단계마다 나오는 핵심 카드. 무대 위에 덮여요.
function keyCard(F, o, onNext) {
  const k = document.createElement('div'); k.className = 'keycard'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', '핵심 정리');
  k.innerHTML = `<div class="kc-in${o.wide ? ' wide' : ''}"><p class="kc-tag">핵심 정리</p><h3>${esc(o.title)}</h3>${o.extra || ''}
    <ul class="kc-pts${o.four ? ' four' : ''}">${o.points.map(p => `<li class="${p.miss ? 'miss' : ''}"><b>${esc(p.i)}</b><span>${esc(p.t)}</span></li>`).join('')}</ul>
    <div class="kc-foot"><p class="kc-score">${esc(o.note || '')}</p></div></div>`;
  F.st.appendChild(k);
  nextBtn(k.querySelector('.kc-foot'), o.next, onNext);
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
        { i: '떼요', t: badN > 2 ? '근거 없는 비방, 표를 대가로 한 선물(매수), 도장 없는 가짜 공지' : '근거 없는 비방, 표를 대가로 한 선물(매수)', miss: found < badN },
        { i: '둬요', t: '규칙을 지킨 후보 포스터와 선관위 도장이 있는 안내', miss: miss > 0 },
        { i: '좋은 공약', t: '학생회가 할 수 있고, 돈과 방법이 있는 약속', miss: ok < pledges.length },
      ],
      note: `점수 ${score} / ${max}`, next: '투표소로',
    }, () => done({ score, max, wrong, skipEnd: true, summary: `포스터 ${found} / ${badN}, 공약 ${ok} / ${pledges.length}` }));
  };
}

function electionBooth(el, done, ctx) {
  const people = pickLv([
    { id: 'camp', x: 2, y: 30, c: '#ef4444', item: 'sign', bub: '2번 찍어!', bad: true, lab: '투표소 안에서 선거운동은 안 돼요', p: '공정' },
    { id: 'wait', x: 14, y: 36, c: '#94a3b8', bub: '전학 왔는데 나도 돼?', ok: '문제 없어요. 보통: 자격이 있으면 누구나 투표해요' },
    { id: 'two', x: 30, y: 30, c: '#0ea5e9', item: 'two', bub: '한 장 더!', bad: true, lab: '평등: 한 사람에 한 표예요', p: '평등' },
    { id: 'proxy', x: 40, y: 50, c: '#22c55e', item: 'paper', bub: '대신 찍어 줘', bad: true, lab: '직접: 내 표는 내가 찍어요', p: '직접' },
    { id: 'peek', x: 46, y: 12, c: '#f97316', bub: '누구 찍나~', bad: true, lab: '비밀: 남의 표를 엿보면 안 돼요', p: '비밀' },
    { id: 'photo', x: 72, y: 12, c: '#a855f7', item: 'phone', bub: '찰칵', bad: true, lab: '비밀: 투표지 사진도 안 돼요', p: '비밀', lv: 'mh' },
    { id: 'drop', x: 86, y: 14, c: '#facc15', item: 'paper', bub: '접어서 쏙', ok: '문제 없어요. 접어서 넣으면 비밀이 지켜져요' },
  ]);
  const bads = people.filter(p => p.bad), badN = bads.length;
  let found = 0, miss = 0, score = 0, hid = false, voting = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit ps" id="ps">
      <div class="ps-door"><span>입구</span></div>
      <button class="ps-desk" data-z="desk"><span>명부</span></button><div class="ps-staff">${ELX.fig('#8b5cf6', 'card')}</div>
      <button class="ps-booth" data-z="booth" style="left:52%"><span>기표소</span></button><button class="ps-booth" data-z="booth" style="left:66%"><span>기표소</span></button>
      <button class="ps-box" data-z="box" aria-label="투표함">${ELX.box}</button>
      ${people.map(p => `<button class="ps-p" data-id="${p.id}" style="left:${p.x}%;top:${p.y}%" aria-label="${esc(p.bub)}"><span class="bub">${esc(p.bub)}</span>${ELX.fig(p.c, p.item)}</button>`).join('')}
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
    later(el, 700, () => keyCard(F, {
      title: '선거의 4원칙', four: true,
      points: [
        { i: '보통', t: '자격이 있으면 누구나 투표해요', miss: wrong.includes('ok-wait') },
        { i: '평등', t: '한 사람에 한 표, 모두 같은 무게', miss: missed.has('평등') },
        { i: '직접', t: '내 표는 내가 직접 찍어요', miss: missed.has('직접') },
        { i: '비밀', t: '누구에게도 안 보여 줘요', miss: missed.has('비밀') || !hid },
      ],
      note: `점수 ${score} / ${badN + 2}`, next: '개표하러 가기',
    }, () => done({ score, max: badN + 2, wrong, skipEnd: true, summary: `찾은 장면 ${found} / ${badN}` })));
  };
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
      points, note: `개표 ${score} / ${ballots.length}`, next: '결말 보기',
    }, () => done(Object.assign({ score, max: ballots.length, wrong, skipEnd: true, summary: `개표 ${score} / ${ballots.length}` }, g)));
  };
  show();
}
