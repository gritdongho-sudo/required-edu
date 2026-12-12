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
    { id: 'board', label: '게시판', title: '선거 게시판 정리', what: '규칙을 어긴 포스터를 떼고, 공약에 O X 도장을 찍어요.',
      intro: '규칙을 어긴 포스터를 눌러 떼요.',
      run(el, done, ctx) { electionBoard(el, done, ctx); } },
    { id: 'booth', label: '투표소', title: '투표소', what: '규칙을 어긴 사람을 찾고, 내 표를 직접 찍어 투표함에 넣어요.',
      intro: '규칙을 어긴 사람을 눌러 찾아요.',
      run(el, done, ctx) { electionBooth(el, done, ctx); } },
    { id: 'count', label: '개표', title: '개표 책상', what: '투표지를 보고 후보 상자나 무효 상자로 옮겨 세요.',
      intro: '투표지를 끌어 상자에 넣거나, 상자를 눌러요.',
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

function electionBoard(el, done) {
  const C = ELX.cands;
  const posters = pickLv([
    { id: 'c0', kind: 'cand', k: 0, s: '웃음 가득 학교' },
    { id: 'b1', kind: 'smear', bad: true, s: '3번 뽑으면 학교 망함', lab: '근거 없는 비방' },
    { id: 'c1', kind: 'cand', k: 1, s: '함께 만드는 학교' },
    { id: 'n0', kind: 'notice', s: '목요일 점심 · 강당' },
    { id: 'b2', kind: 'bribe', bad: true, s: '2번 찍으면 간식 쏜다', lab: '표를 대가로 선물: 매수' },
    { id: 'c2', kind: 'cand', k: 2, s: '목소리 들리는 학교' },
    { id: 'b3', kind: 'fake', bad: true, s: '투표 장소 음악실로 변경!!', lab: '도장 없는 가짜 공지' },
    { id: 'b4', kind: 'cover', bad: true, s: '1번 한별!!', lab: '다른 후보 포스터 가리기', lv: 'mh' },
  ]);
  const pledges = pickLv([
    { k: 0, t: '시험 없애기', ok: false, why: '시험은 학교가 정해요' },
    { k: 0, t: '매점 전부 반값', ok: false, why: '그만한 돈이 없어요', lv: 'mh' },
    { k: 1, t: '점심 체육관 개방', ok: true, why: '건의하고 요일만 정하면 돼요', lv: 'mh' },
    { k: 1, t: '우산 빌려주기', ok: true, why: '기부 우산과 반납 명부로 가능' },
    { k: 2, t: '회의 내용 공개', ok: true, why: '학생회가 바로 할 수 있어요', lv: 'mh' },
    { k: 2, t: '교실마다 새 에어컨', ok: false, why: '학교 예산이 필요해요' },
  ]);
  const badN = posters.filter(p => p.bad).length;
  const cover = posters.find(p => p.kind === 'cover');
  let found = 0, miss = 0; const wrong = [];
  const card = p => {
    if (p.kind === 'cand') { const c = C[p.k]; return `<span class="pc-num" style="background:${c.c}">${c.n}</span>${ELX.fig(c.c)}<b class="pc-name">${c.name}</b><span class="pc-s">${esc(p.s)}</span>`; }
    if (p.kind === 'notice') return `<b class="pc-name">투표 안내</b><span class="pc-s">${esc(p.s)}</span><span class="seal-ok">선관위</span>`;
    if (p.kind === 'fake') return `<b class="pc-name scrawl">급공지</b><span class="pc-s scrawl">${esc(p.s)}</span>`;
    if (p.kind === 'cover') return `<b class="pc-name">${esc(p.s)}</b>`;
    return `<span class="pc-s big">${esc(p.s)}</span>`;
  };
  el.innerHTML = `<div class="cork" id="ck">${posters.filter(p => p.kind !== 'cover').map(p => `<div class="pslot"><button class="poster-c k-${p.kind}" data-id="${p.id}" ${p.kind === 'cand' ? `data-k="${p.k}" style="--pcol:${C[p.k].c}"` : ''}>${card(p)}</button>${p.id === 'c2' && cover ? `<button class="poster-c k-cover" data-id="b4">${card(cover)}</button>` : ''}</div>`).join('')}</div>
    <div class="board-bar"><span class="found-dots" id="fd" aria-label="찾은 수">${'<i></i>'.repeat(badN)}</span><button class="btn primary" id="end1">다 뗐어요</button></div>
    <div class="fbz" role="status" aria-live="polite"></div>`;
  const f = el.querySelector('.fbz');
  const dots = () => el.querySelectorAll('#fd i').forEach((d, k) => d.classList.toggle('on', k < found));
  el.querySelectorAll('.poster-c').forEach(b => b.onclick = () => {
    const p = posters.find(x => x.id === b.dataset.id);
    if (p.bad) { found++; b.disabled = true; b.classList.add('torn'); dots(); buzz(true); f.innerHTML = explain(true, '떼었어요', p.lab); if (found === badN) later(el, 700, phase2); }
    else { miss++; wrong.push('keep-' + p.id); b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); buzz(false); f.innerHTML = explain(false, '그대로 둬요', p.kind === 'notice' ? '선관위 도장이 있는 진짜 공지예요' : '규칙을 지킨 포스터예요'); }
  });
  el.querySelector('#end1').onclick = () => {
    posters.filter(p => p.bad).forEach(p => { const b = el.querySelector(`[data-id="${p.id}"]`); if (!b.disabled) { wrong.push(p.id); b.disabled = true; b.classList.add('missed'); } });
    phase2();
  };

  const phase2 = () => {
    const e1 = el.querySelector('#end1'); if (!e1) return; e1.remove();
    el.querySelectorAll('.poster-c').forEach(b => b.disabled = true);
    el.querySelectorAll('.k-cand').forEach(b => {
      const k = +b.dataset.k;
      b.parentElement.insertAdjacentHTML('beforeend', pledges.filter(p => p.k === k).map(p => `<button class="note" data-t="${esc(p.t)}">${esc(p.t)}<i class="nm"></i></button>`).join(''));
    });
    f.innerHTML = '';
    el.querySelector('.board-bar').innerHTML = `<span class="hint">공약 쪽지에 도장 쾅!</span><div class="stamps" role="group" aria-label="도장 고르기"><button class="stp o" aria-pressed="true" data-v="1">O<small>지킬 수 있어요</small></button><button class="stp x" aria-pressed="false" data-v="0">X<small>어려워요</small></button></div><button class="btn primary" id="end2" disabled>확인</button>`;
    let tool = 1; const put = {};
    el.querySelectorAll('.stp').forEach(s => s.onclick = () => { tool = +s.dataset.v; el.querySelectorAll('.stp').forEach(x => x.setAttribute('aria-pressed', x === s)); });
    el.querySelectorAll('.note').forEach(n => n.onclick = () => {
      put[n.dataset.t] = tool; const m = n.querySelector('.nm'); m.textContent = tool ? 'O' : 'X'; m.className = 'nm ' + (tool ? 'o' : 'x');
      el.querySelector('#end2').disabled = Object.keys(put).length < pledges.length;
    });
    el.querySelector('#end2').onclick = () => {
      el.querySelector('#end2').remove();
      let ok = 0;
      el.querySelectorAll('.note').forEach(n => {
        const p = pledges.find(x => x.t === n.dataset.t), r = !!put[p.t] === p.ok; n.disabled = true;
        r ? ok++ : wrong.push('pl-' + p.t); n.classList.add(r ? 'right' : 'miss'); n.insertAdjacentHTML('beforeend', `<small class="nwhy">${esc(p.why)}</small>`);
      });
      const score = Math.max(0, found - miss) + ok;
      f.innerHTML = explain(ok === pledges.length, `공약 ${ok} / ${pledges.length}`, '좋은 공약은 학생회가 할 수 있고, 돈과 방법이 있어요.');
      nextBtn(f, '투표소로', () => done({ score, max: badN + pledges.length, wrong, summary: `포스터 ${found} / ${badN}, 공약 ${ok} / ${pledges.length}` }));
    };
  };
}

function electionBooth(el, done, ctx) {
  const people = pickLv([
    { id: 'camp', x: 1, y: 30, c: '#ef4444', item: 'sign', bub: '2번 찍어!', bad: true, lab: '투표소 안 선거운동 금지' },
    { id: 'wait', x: 12, y: 36, c: '#94a3b8', bub: '줄 서는 중' },
    { id: 'two', x: 24, y: 26, c: '#0ea5e9', item: 'two', bub: '한 장 더!', bad: true, lab: '평등: 한 사람 한 표' },
    { id: 'proxy', x: 36, y: 36, c: '#22c55e', item: 'paper', bub: '대신 찍어 줘', bad: true, lab: '직접: 내 표는 내가' },
    { id: 'peek', x: 46, y: 14, c: '#f97316', bub: '누구 찍나~', bad: true, lab: '비밀: 엿보기 금지' },
    { id: 'photo', x: 66, y: 12, c: '#a855f7', item: 'phone', bub: '찰칵', bad: true, lab: '비밀: 투표지 사진 금지', lv: 'mh' },
    { id: 'drop', x: 84, y: 12, c: '#facc15', item: 'paper', bub: '접어서 쏙' },
  ]);
  const badN = people.filter(p => p.bad).length;
  let found = 0, miss = 0, score = 0; const wrong = [];
  el.innerHTML = `<div class="ps" id="ps">
      <div class="ps-door"><span>입구</span></div>
      <button class="ps-desk" data-z="desk"><span>명부</span></button><div class="ps-staff">${ELX.fig('#8b5cf6', 'card')}</div>
      <button class="ps-booth" data-z="booth" style="left:50%"><span>기표소</span></button><button class="ps-booth" data-z="booth" style="left:64%"><span>기표소</span></button>
      <button class="ps-box" data-z="box" aria-label="투표함">${ELX.box}</button>
      ${people.map(p => `<button class="ps-p" data-id="${p.id}" style="left:${p.x}%;top:${p.y}%" aria-label="${esc(p.bub)}"><span class="bub">${esc(p.bub)}</span>${ELX.fig(p.c, p.item)}</button>`).join('')}
    </div>
    <div class="board-bar"><span class="found-dots" id="fd" aria-label="찾은 수">${'<i></i>'.repeat(badN)}</span><button class="btn primary" id="end1">다 찾았어요</button></div>
    <div class="hand" id="hand" aria-live="polite"></div><div class="fbz" role="status" aria-live="polite"></div>`;
  const ps = el.querySelector('#ps'), f = el.querySelector('.fbz'), hand = el.querySelector('#hand');
  el.querySelectorAll('.ps-p').forEach(b => b.onclick = () => {
    const p = people.find(x => x.id === b.dataset.id);
    b.disabled = true;
    if (p.bad) { found++; b.classList.add('caught'); b.insertAdjacentHTML('beforeend', `<span class="tag">${esc(p.lab)}</span>`); buzz(true); f.innerHTML = ''; }
    else { miss++; wrong.push('ok-' + p.id); b.classList.add('fine'); buzz(false); f.innerHTML = explain(null, '문제 없어요', p.bub); }
    el.querySelectorAll('#fd i').forEach((d, k) => d.classList.toggle('on', k < found));
    if (found === badN) later(el, 1200, vote);
  });
  el.querySelector('#end1').onclick = () => { people.filter(p => p.bad && !el.querySelector(`[data-id="${p.id}"]`).disabled).forEach(p => wrong.push(p.id)); vote(); };

  // 내 한 표: 명부 -> 기표소 -> 투표함
  let step = 0, myBallot = null;
  const say = (t, ok) => { f.innerHTML = explain(ok, ok ? '좋아요' : '잠깐!', t); };
  const vote = () => {
    if (!el.querySelector('#end1')) return;
    score = Math.max(0, found - miss);
    el.querySelector('.board-bar').innerHTML = '<span class="hint">이제 내 차례! 명부, 기표소, 투표함 순서로 눌러요</span>';
    el.querySelectorAll('.ps-p').forEach(b => b.remove());
    f.innerHTML = ''; ps.classList.add('mine');
    hand.innerHTML = '<span class="hand-l">내 손</span><span class="idc">학생증</span>';
    ps.querySelectorAll('[data-z]').forEach(z => z.onclick = () => {
      const k = z.dataset.z;
      if (step === 0) { if (k !== 'desk') return say('먼저 명부에서 본인 확인!', false); step = 1; z.classList.add('done'); hand.innerHTML = '<span class="hand-l">내 손</span><span class="paper-mini">투표지 1장</span>'; return say('학생증 확인, 서명하고 투표지 1장', true); }
      if (step === 1) { if (k !== 'booth') return say(k === 'box' ? '아직 안 찍었어요. 기표소로!' : '투표지는 이미 받았어요', false); return booth(); }
      if (step === 2) { if (k !== 'box') return say('투표함에 넣어요', false); return drop(z); }
    });
  };
  const booth = () => {
    const ov = document.createElement('div'); ov.className = 'booth-in'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', '기표소 안');
    ov.innerHTML = `<div class="bi-body">${ELX.ballot([], 'big live')}<p class="hint">도장 찍을 칸을 눌러요</p><div class="row-center" id="bb"></div></div>`;
    el.appendChild(ov); f.innerHTML = '';
    const marks = [], bal = ov.querySelector('.ballot'), bb = ov.querySelector('#bb');
    bal.querySelectorAll('.brow').forEach(r => {
      r.tabIndex = 0; r.setAttribute('role', 'button'); r.setAttribute('aria-label', r.textContent + ' 칸에 도장 찍기');
      const hit = e => {
        if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') return;
        if (bal.classList.contains('folded')) return;
        marks.push({ k: +r.dataset.k, t: 'stamp' }); r.querySelector('.bx').insertAdjacentHTML('beforeend', '<b class="mk">기표</b>');
        if (marks.length === 1) later(ov, 600, peek);
      };
      r.onclick = hit; r.onkeydown = hit;
    });
    const peek = () => {
      bb.innerHTML = `<div class="peeker">${ELX.fig('#f97316')}<span class="bub">뭐 찍었어? 보여 줘</span></div><button class="btn" id="hide">가리고 접기</button><button class="btn" id="show">보여 주기</button>`;
      bb.querySelector('#hide').onclick = () => finish(true);
      bb.querySelector('#show').onclick = () => finish(false);
    };
    const finish = hid => {
      const valid = marks.length === 1;
      if (valid) score++; else wrong.push('my-ballot');
      if (hid) score++; else wrong.push('show');
      bal.classList.add('folded'); bb.innerHTML = '';
      ov.querySelector('.bi-body').insertAdjacentHTML('beforeend', explain(valid && hid, !valid ? '두 칸 이상은 무효표' : hid ? '비밀을 지켰어요' : '비밀은 나만', !valid ? '한 칸에만 찍어야 세어져요' : hid ? '누구를 찍었는지는 나만 알아요' : '보여 줄 필요도, 보여 달라고 할 권리도 없어요'));
      myBallot = { k: valid ? marks[0].k : null };
      nextBtn(ov.querySelector('.bi-body'), '기표소 나가기', () => { ov.remove(); step = 2; hand.innerHTML = '<span class="hand-l">내 손</span><span class="paper-mini folded">접은 투표지</span>'; say('투표함에 넣어요', null); });
    };
  };
  const drop = z => {
    step = 3; hand.innerHTML = ''; z.classList.add('got'); score++;
    ctx.state.myBallot = myBallot;
    f.innerHTML = explain(true, '투표 완료', '보통, 평등, 직접, 비밀. 네 가지 원칙을 지켜 한 표를 냈어요.');
    nextBtn(f, '개표하러 가기', () => done({ score, max: badN + 3, wrong, summary: `찾은 장면 ${found} / ${badN}` }));
  };
}

function electionCount(el, done, ctx) {
  const C = ELX.cands;
  const why = { two: '두 칸에 찍었어요', line: '두 칸에 걸쳤어요', blank: '아무 데도 안 찍었어요', pen: '정해진 도장이 아니에요' };
  const raw = pickLv([
    { m: [{ k: 1, t: 'stamp' }] }, { m: [{ k: 0, t: 'stamp' }] }, { m: [{ k: 2, t: 'stamp' }] }, { m: [{ k: 1, t: 'stamp' }] },
    { m: [{ k: 0, t: 'stamp' }, { k: 2, t: 'stamp' }], inv: 'two' }, { m: [{ k: 1, t: 'smudge' }] }, { m: [{ k: 2, t: 'stamp' }] },
    { m: [], inv: 'blank' }, { m: [{ k: 0, t: 'stamp' }] },
    { m: [{ k: 1, t: 'line' }], inv: 'line', lv: 'mh' }, { m: [{ k: 2, t: 'smudge' }], lv: 'mh' }, { m: [{ k: 0, t: 'stamp' }], lv: 'mh' },
    { m: [{ k: 2, t: 'pen' }], inv: 'pen', lv: 'h' }, { m: [{ k: 1, t: 'stamp' }], lv: 'h' },
  ]);
  const my = ctx.state.myBallot; if (my) raw.push(my.k === null ? { m: [{ k: 0, t: 'stamp' }, { k: 1, t: 'stamp' }], inv: 'two' } : { m: [{ k: my.k, t: 'stamp' }] });
  const ballots = shuffle(raw);
  const real = [0, 0, 0, 0], mine = [0, 0, 0, 0];
  ballots.forEach(b => { real[b.inv ? 3 : b.m[0].k]++; });
  let i = 0, score = 0, busy = false; const wrong = [];
  const trays = [...C.map((c, k) => ({ k, label: `${c.n}번 ${c.name}`, c: c.c })), { k: 3, label: '무효', c: '#9a95c2' }];
  el.innerHTML = `<div class="count-table"><div class="ct-stage" id="cs"></div>
      <div class="trays">${trays.map(t => `<button class="tray-b" data-k="${t.k}" style="--tc:${t.c}"><span class="pile" id="pile${t.k}"></span><b>${t.label}</b><em id="n${t.k}">0</em></button>`).join('')}</div></div>
    <p class="count" id="left"></p><div class="fbz" role="status" aria-live="polite"></div>`;
  const cs = el.querySelector('#cs'), f = el.querySelector('.fbz');
  const show = () => {
    if (i >= ballots.length) return result();
    busy = false; f.innerHTML = '';
    el.querySelector('#left').textContent = `남은 투표지 ${ballots.length - i}장`;
    cs.innerHTML = ELX.ballot(ballots[i].m, 'unfold drag');
    dragTo(cs.querySelector('.ballot'), '.tray-b', t => put(+t.dataset.k));
  };
  const put = k => {
    if (busy || i >= ballots.length) return; busy = true;
    const b = ballots[i], ans = b.inv ? 3 : b.m[0].k, ok = k === ans;
    mine[k]++; ok ? score++ : wrong.push('b-' + (b.inv || 'v'));
    el.querySelector('#n' + k).textContent = mine[k];
    el.querySelector('#pile' + k).insertAdjacentHTML('beforeend', '<i></i>');
    buzz(ok);
    f.innerHTML = explain(ok, ok ? '맞아요' : (b.inv ? '무효표예요' : `${C[ans].n}번 표예요`), b.inv ? why[b.inv] : b.m[0].t === 'smudge' ? '번졌어도 한 칸 안이면 유효' : '한 칸에 도장 하나, 유효');
    i++; later(el, ok ? 650 : 1500, show);
  };
  el.querySelectorAll('.tray-b').forEach(t => t.onclick = () => put(+t.dataset.k));
  const result = () => {
    const top = Math.max(real[0], real[1], real[2]), win = [0, 1, 2].filter(k => real[k] === top);
    const sorted = real.slice(0, 3).sort((a, b) => b - a), gap = sorted[0] - sorted[1];
    const mTop = Math.max(mine[0], mine[1], mine[2]), mWin = [0, 1, 2].filter(k => mine[k] === mTop);
    const same = mWin.join() === win.join();
    const scale = Math.max(top, mTop, real[3], mine[3], 1);
    const bars = arr => C.map((c, k) => `<div class="tbar"><span>${c.n}번</span><i><b style="background:${c.c};transform:scaleX(${arr[k] / scale})"></b></i><em>${arr[k]}</em></div>`).join('') + `<div class="tbar bad"><span>무효</span><i><b style="transform:scaleX(${arr[3] / scale})"></b></i><em>${arr[3]}</em></div>`;
    el.innerHTML = `<div class="result-board">${typeof ART !== 'undefined' && ART.confetti ? ART.confetti(14) : ''}<div class="winner-card">${win.length > 1 ? '<b class="winner">동점! 다시 투표해요</b>' : `${ELX.fig(C[win[0]].c)}<b class="winner">${C[win[0]].n}번 ${C[win[0]].name} 당선</b>`}</div>
        ${win.length > 1 ? '' : `<p class="gap"><b>${gap}표</b> 차이 · 무효 <b>${real[3]}장</b></p>`}
        <div class="tally-two"><div class="tally"><p class="q">바른 개표</p>${bars(real)}</div><div class="tally"><p class="q">내가 센 결과</p>${bars(mine)}</div></div></div>
      ${lv() === 'h' ? '<div class="voter18"><b>만 18세</b><span>실제 선거의 유권자예요. 대통령, 국회의원, 지방선거에서 투표할 수 있어요.</span><span class="v18-i">신분증 챙기기</span><span class="v18-i">사전투표</span><span class="v18-i">내 투표소 확인</span></div>' : ''}
      <div class="fbz" role="status" aria-live="polite"></div>`;
    const all = (ctx.results || []).reduce((a, r) => [a[0] + (r.score || 0), a[1] + (r.max || 0)], [score, ballots.length]);
    const pct = all[1] ? all[0] / all[1] : 0;
    const g = pct >= .85 ? { grade: 'S', title: '공정한 선거 지킴이' } : pct >= .7 ? { grade: 'A', title: '꼼꼼한 유권자' } : pct >= .5 ? { grade: 'B', title: '아슬아슬한 선거' } : { grade: 'C', title: '다시 치를 선거' };
    const ff = el.querySelector('.fbz');
    ff.innerHTML = explain(same, same ? '정확하게 셌어요' : '센 결과가 달라요', same ? (my && my.k !== null && win.length === 1 && win[0] === my.k && gap <= 1 ? '내 한 표가 없었다면 동점이었어요. 한 표가 결과를 정해요.' : gap <= 2 ? `겨우 ${gap}표 차이. 한 표가 결과를 정해요.` : '한 표, 한 표가 모여 결과가 돼요.') : '표 몇 장을 잘못 세면 당선자가 바뀔 수도 있어요.');
    nextBtn(ff, '결말 보기', () => done(Object.assign({ score, max: ballots.length, wrong, summary: `개표 ${score} / ${ballots.length}` }, g)));
  };
  show();
}
