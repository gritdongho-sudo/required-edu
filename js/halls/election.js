// 선거·민주시민관: 나는 학생 선거관리위원. 선거 주간을 네 스테이지(알기·찾기·대응·실천)로 지나요. 넷을 다 통과해야 배지예요.
// 모든 인물, 후보, 학교는 가상입니다.
HALLS.push({
  id: 'election', title: '우리 학교 선거날', topic: '선거·민주시민', color: '#8b5cf6', cs: '#6d28d9', mark: '표',
  genre: '선거관리위원 수첩: 4스테이지 11라운드 (알기, 찾기, 대응, 실천)',
  summary: '학생 선거관리위원이 되어 선거 주간 네 스테이지를 지나요. 원칙 도장, 게시판 수사, 명부 확인, 개표, 공약 점검, 학급 회의까지.',
  concept: { e: '오늘 나는 전교 어린이회 선거관리위원이에요', m: '오늘 나는 학생회장 선거의 선거관리위원이에요', h: '오늘 나는 학생회장 선거의 선거관리위원이에요' },
  story: {
    e: '월요일 첫 회의부터 투표 날, 그리고 선거 다음 달까지. 스테이지 네 개를 모두 통과하면 수첩에 도장 네 개가 찍히고 배지를 받아요.',
    m: '월요일 첫 회의부터 투표 날, 그리고 선거 다음 달까지. 스테이지 네 개를 모두 통과하면 선관위원 수첩에 도장 네 개가 찍히고 배지를 받아요.',
    h: '월요일 첫 회의부터 투표 날, 그리고 선거 다음 달까지. 스테이지 네 개를 모두 통과하면 선관위원 수첩에 도장 네 개가 찍히고 배지를 받아요. 만 18세 유권자 이야기도 나와요.',
  },
  go: '스테이지 1 시작',
  questPass: 0.6,
  // 스테이지 장면 그림. 그림 파일을 쓰려면 quest 항목에 img: 'img/election/q1.jpg' 처럼 넣어요 (없으면 아래 SVG).
  questArt: id => elQuestArt(id),
  quest: [
    { id: 'q1', tag: '알기', day: '월요일', art: 'q1', title: '선관위 첫 회의', what: '선거 4원칙 도장을 찍고 선거 일정을 지켜요',
      story: '선거관리위원으로 뽑혔어요. 첫 회의에서 공정한 선거의 약속과 일정을 익혀요.',
      clear: '첫 도장! 원칙과 일정을 알았으니 이제 게시판을 살피러 가요.',
      cards: [
        { t: '선거 4원칙', b: '보통(누구나), 평등(한 사람 한 표), 직접(내가 직접), 비밀(누구를 뽑았는지 비밀). 학생회 선거도 같은 원칙을 지켜요.' },
        { t: '선거관리위원회가 하는 일', b: '일정을 정해 알리고, 규칙을 안내하고, 투표와 개표를 관리해요. 어느 후보 편도 들지 않아요.' },
      ], rounds: ['stamp', 'time'] },
    { id: 'q2', tag: '찾기', day: '화요일', art: 'q2', title: '게시판과 선거운동', what: '게시판을 수사하고, 반칙 포스터를 떼고, 들은 말을 가려요',
      story: '선거운동이 시작됐어요. 복도 게시판과 단톡방에 반칙이 숨어 있어요. 찾아서 바로잡아요.',
      clear: '두 번째 도장! 반칙과 지킬 수 없는 공약을 가려냈어요.',
      cards: [
        { t: '공약 따져 보기', b: '좋은 공약은 학생회가 할 수 있는 일이고, 방법과 예산이 있어요. 듣기 좋은 말보다 지킬 수 있는지 물어봐요.' },
        { t: '공정한 선거운동', b: '물건으로 표를 사거나, 거짓 소문을 퍼뜨리거나, 포스터를 훼손하면 안 돼요. 이상한 일은 선거관리위원회에 알려요.' },
      ], rounds: ['hunt', 'board', 'sort'] },
    { id: 'q3', tag: '대응', day: '금요일', art: 'q3', title: '투표 날', what: '명부를 확인하고, 투표소를 지키고, 흔들리는 순간에 정해요',
      story: '드디어 투표 날! 명부 담당을 맡았어요. 투표소에서 생기는 일에 원칙대로 대응해요.',
      clear: '세 번째 도장! 투표소의 원칙을 지켜 냈어요.',
      cards: [
        { t: '투표소 순서', b: '명부에서 본인 확인, 서명, 투표지 1장 받기, 기표소에서 혼자 찍기, 접어서 투표함에 넣기.' },
        { t: { e: '비밀 지키기', m: '비밀 지키기', h: '만 18세 유권자' }, b: { e: '누구를 찍었는지 보여 주지도, 물어보지도 않아요. 투표지 사진도 찍지 않아요.', m: '누구를 찍었는지 보여 주지도, 물어보지도 않아요. 실제 선거에서는 기표한 투표지를 찍으면 안 돼요.', h: '선거일에 만 18세면 대통령, 국회의원, 지방선거에 투표해요. 고3도 유권자가 될 수 있어요. 기표한 투표지 촬영은 금지예요.' } },
      ], rounds: ['roll', 'booth', 'decide'] },
    { id: 'q4', tag: '실천', day: '다음 달', art: 'q4', title: '개표와 그다음', what: '표를 세고, 공약을 점검하고, 학급 회의를 공정하게 이끌어요',
      story: '투표가 끝났어요. 표를 정확히 세고, 당선된 뒤에도 공약을 지키는지 살피고, 우리 반 회의도 민주적으로 이끌어 봐요.',
      clear: '네 번째 도장! 선거 전부터 선거 뒤까지 모두 해냈어요.',
      cards: [
        { t: '유효표와 무효표', b: '한 칸에 도장 하나면 유효해요. 두 칸, 빈칸, 선 걸침, 다른 도구로 찍은 표는 세지 않아요.' },
        { t: '선거가 끝난 뒤', b: '결과를 존중하고, 공약을 지키는지 근거를 갖고 살펴요. 회의에서는 다수결로 정하되 소수 의견도 담아요.' },
      ], rounds: ['count', 'pledge', 'meeting'] },
  ],
  badge: '한 표의 주인',
  help: ['1388', 'wee', 'nec'],
  cards: [
    { t: '선거 4원칙', b: '보통(누구나), 평등(한 사람 한 표), 직접(내가 직접), 비밀(누구를 뽑았는지 비밀). 학생회 선거도 같은 원칙을 지켜요.' },
    { t: '공약 따져 보기', b: '좋은 공약은 할 수 있는 일이고, 방법과 예산이 있어요. 듣기 좋은 말보다 지킬 수 있는지 물어봐요.' },
    { t: '공정한 선거운동', b: '물건으로 표를 사거나, 거짓 소문을 퍼뜨리거나, 포스터를 훼손하면 안 돼요. 이상한 일은 선거관리위원회에 알려요.' },
    { t: { e: '한 표의 힘', m: '한 표의 힘', h: '만 18세 유권자' }, b: { e: '내 한 표가 학교를 바꿔요. 결과가 나오면 받아들이고, 공약을 지키는지 함께 지켜봐요.', m: '내 한 표가 학교를 바꿔요. 결과가 나오면 받아들이고, 공약을 지키는지 함께 지켜봐요.', h: '만 18세부터 대통령, 국회의원, 지방선거에 투표할 수 있어요. 고3도 선거일에 만 18세면 유권자예요.' } },
  ],
  stages: [
    { id: 'stamp', label: '원칙 도장', title: '원칙 도장 쾅!', what: '장면 카드마다 지켜진 선거 원칙 도장을 시간 안에 찍어요.',
      run(el, done, ctx) { electionStamp(el, done, ctx); } },
    { id: 'board', label: '포스터 정리', title: '게시판 정리와 공약 따지기', what: '반칙 포스터를 떼고, 공약 쪽지마다 할 수 있는지 O, X를 붙여요.',
      run(el, done, ctx) { electionBoard(el, done, ctx); } },
    { id: 'roll', label: '명부 확인', title: '선거인명부 확인', what: '학생증과 명부를 견줘 보고 투표지를 줄지, 돌려보낼지 정해요.',
      run(el, done, ctx) { electionRoll(el, done, ctx); } },
    { id: 'pledge', label: '공약 지킴이', title: '공약 지킴이', what: '몇 달 동안 들어온 소식을 공약 칸에 넣고, 소문은 버리고, 멈춘 공약에 할 일을 골라요.',
      run(el, done, ctx) { electionPledge(el, done, ctx); } },
    { id: 'meeting', label: '학급 회의', title: '학급 회의 진행하기', what: '덜 말한 친구에게 먼저 발언권을 주고, 다수결 뒤 소수 의견을 담아요.',
      run(el, done, ctx) { electionMeeting(el, done, ctx); } },
    { id: 'hunt', label: '게시판 돋보기', title: '선거 게시판 돋보기', what: '게시판에서 규칙을 어긴 것을 시간 안에 찾아 눌러요. 엉뚱한 곳은 기회가 줄어요.',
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
    e: '네 장면 가운데 하나를 골라요. 그때 내가 지킨 약속 한 가지와 그 까닭을 써 보세요.',
    m: '네 장면 가운데 가장 기억에 남는 것 하나를 골라, 우리 학교 선거에서 내가 할 행동 한 가지와 그 까닭을 써 보세요.',
    h: '네 장면 가운데 하나를 근거로, 선거 전, 투표 날, 선거 뒤 가운데 한 때에 유권자로서 내가 할 일을 까닭과 함께 써 보세요.',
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
  // 끌어 놓은 뒤 따라오는 click 은 누르기로 치지 않아요
  card.addEventListener('click', e => { if (card._noClick) { card._noClick = false; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  const reset = () => { on = false; card.classList.remove('dragging'); card.style.transform = ''; };
  card.addEventListener('pointerdown', e => { on = true; sx = e.clientX; sy = e.clientY; card.classList.add('dragging'); try { card.setPointerCapture(e.pointerId); } catch (x) {} });
  card.addEventListener('pointermove', e => { if (on) card.style.transform = `translate(${e.clientX - sx}px, ${e.clientY - sy}px) rotate(-3deg)`; });
  card.addEventListener('pointerup', e => {
    if (!on) return;
    // 끌고 있는 카드가 손가락 바로 밑에 있으니, 끌었을 때는 잠깐 숨기고 그 아래를 봐요 (누르기는 예전 그대로)
    const moved = Math.abs(e.clientX - sx) + Math.abs(e.clientY - sy) > 8;
    if (moved) card.style.visibility = 'hidden';
    const hit = document.elementFromPoint && document.elementFromPoint(e.clientX, e.clientY);
    if (moved) { card.style.visibility = ''; card._noClick = true; later(card, 0, () => { card._noClick = false; }); }
    reset();
    const t = hit && hit.closest && hit.closest(sel); if (t) onDrop(t);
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
  const BRD = `<div class="el-fit cork" style="--cols:${posters.length > 6 ? 4 : 3}">${posters.map(p => `<div class="pslot"><button class="poster-c k-${p.kind}" data-id="${p.id}"${p.kind === 'cand' ? ` data-k="${p.k}" style="--pcol:${C[p.k].c}"` : ''}>${card(p)}</button></div>`).join('')}</div>`;
  const F = typeof elOn === 'function' && elOn() ? elBoardFrame(el, BRD, elDots(badN), posters) : elFrame(el, BRD, elDots(badN));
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
  const PS = `<div class="el-fit ps" id="ps">
      <div class="ps-door"><span>입구</span></div>
      <button class="ps-desk" data-z="desk"><span>명부</span></button><div class="ps-staff">${ELX.fig('#8b5cf6', 'card')}</div>
      <button class="ps-booth b1" data-z="booth"><span>기표소</span></button><button class="ps-booth b2" data-z="booth"><span>기표소</span></button>
      <button class="ps-box" data-z="box" aria-label="투표함">${ELX.box}</button>
      ${people.map(p => `<button class="ps-p${p.cl}" data-id="${p.id}" style="--x:${p.x};--y:${p.y};--px:${p.px};--py:${p.py}" aria-label="${esc(p.bub)}"><span class="bub">${esc(p.bub)}</span>${ELX.fig(p.c, p.item)}</button>`).join('')}
    </div>`;
  const F = typeof elOn === 'function' && elOn() ? elBoothFrame(el, PS, elDots(badN), people) : elFrame(el, PS, elDots(badN));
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
  const CT = `<div class="el-fit count-table"><div class="ct-stage" id="cs"></div>
      <div class="trays">${trays.map(t => `<button class="tray-b" data-k="${t.k}" style="--tc:${t.c}"><span class="pile" id="pile${t.k}"></span><b>${t.label}</b><em id="n${t.k}">0</em></button>`).join('')}</div></div>`;
  const CL = '<span class="el-chip" id="left"></span>';
  const F = typeof elOn === 'function' && elOn() ? elCountFrame(el, CT, CL) : elFrame(el, CT, CL);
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
    ctx.state.winner = win.length === 1 ? win[0] : null;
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
      extra: `<div class="kc-res">${win.length > 1 ? '' : `<div class="kc-win">${typeof elOn === 'function' && elOn() ? `<svg viewBox="-20 -176 40 40" width="56" height="56" aria-hidden="true">${elP('stand', Object.assign({ x: -2, y: 0, scale: 1 }, ELV.cand[win[0]]))}</svg>` : ELX.fig(C[win[0]].c)}<p class="gap"><b>${gap}표</b> 차이 · 무효 <b>${real[3]}장</b></p></div>`}<div class="tally">${bars}</div><p class="kc-mine ${same ? 'good' : 'bad'}">${same ? '내가 센 결과도 똑같아요' : '내가 센 결과와 달라요. 몇 장만 틀려도 당선자가 바뀔 수 있어요'}</p></div>`,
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
  const A = typeof elOn === 'function' && elOn() ? elHuntArt() : huArt('선거 게시판 그림', bg, O);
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
    intro: { e: '선거 게시판에 규칙을 어기거나 투표하는 사람을 속이는 것 5가지가 숨어 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.', m: '선거 게시판에 규칙을 어기거나 유권자를 속이는 것 5가지가 숨어 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.' },
    say: '규칙을 어긴 것을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '선거운동 가르기로',
  });
}

function electionSort(el, done, ctx) {
  const PRO = typeof elOn === 'function' && elOn() && typeof rpSortRound === 'function';
  (PRO ? rpSortRound : sortRush)(el, done, ctx, {
    aria: '선거관리위원회 교실. 뒤쪽에 선 사람이 말하고, 앞 책상에 "규칙 위반" 상자와 "공정해요" 상자가 놓여 있어요', board: '선거 주간',
    look: PRO ? (who, k) => /선관위/.test(who) ? ELV.staff : /후보/.test(who) ? ELV.cand[k % 3] : /선배/.test(who) ? RPV.senior : /반장/.test(who) ? RPV.council : ELV.kids[k % ELV.kids.length] : null,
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
    pop: '때 맞춤!', scene: (typeof elOn === 'function' && elOn()) ? elTimeScene : null,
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
    intro: { e: '시간 막대 위로 표시가 움직여요. 지금이 선거 일정의 어느 때인지 보고, 알맞은 단추를 순서대로 눌러요. 틀리면 기회가 줄어요.', m: '시간 막대 위 표시가 선거 일정을 따라 움직여요. 지금 칸에 맞는 일을 순서대로 눌러요(숫자 키도 돼요). 때가 틀리거나 규칙을 어기면 기회가 줄어요.' },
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

// ---- 4스테이지 선거관: 새 라운드 (원칙 도장, 선거인명부 확인, 공약 지킴이, 학급 회의) ----
// 스테이지 장면 그림 (SVG). 모든 인물과 학교는 가상이에요.
function elQuestArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${inner}</svg>`;
  const floor = c => `<rect y="138" width="320" height="42" fill="${c}"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>`;
  if (id === 'q1') return wrap('#ede9fe', `${floor('#ddd6fe')}
    <rect x="22" y="18" width="84" height="62" rx="5" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M22 32h84" stroke="${K}" stroke-width="2.5"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${30 + (k % 3) * 24}" y="${40 + Math.floor(k / 3) * 18}" width="18" height="12" rx="2" fill="${k === 4 ? '#fca5a5' : '#e0e7ff'}" stroke="${K}" stroke-width="1.5"/>`).join('')}
    <rect x="70" y="112" width="180" height="16" rx="6" fill="#c08457" stroke="${K}" stroke-width="3"/><rect x="86" y="128" width="8" height="12" fill="${K}"/><rect x="226" y="128" width="8" height="12" fill="${K}"/>
    <rect x="140" y="86" width="40" height="28" rx="4" fill="#c4b5fd" stroke="${K}" stroke-width="3"/><rect x="150" y="90" width="20" height="4" rx="2" fill="${K}"/>
    <rect x="100" y="104" width="26" height="8" rx="2" fill="#fde68a" stroke="${K}" stroke-width="2"/><circle cx="206" cy="106" r="6" fill="#f87171" stroke="${K}" stroke-width="2"/>
    ${P('#8b5cf6', 'card', 40, 70, .78)}${P('#0ea5e9', 'paper', 236, 70, .78)}${P('#f97316', '', 112, 52, .62)}${P('#22c55e', '', 178, 52, .62)}`, '선거관리위원회 회의 장면');
  if (id === 'q2') return wrap('#fef3c7', `${floor('#fde68a')}
    <rect x="30" y="16" width="260" height="104" rx="8" fill="#c08457" stroke="${K}" stroke-width="3"/><rect x="40" y="26" width="240" height="84" rx="4" fill="#e7c9a0"/>
    ${[['#fb923c', 50, 32, -3], ['#38bdf8', 104, 36, 2], ['#4ade80', 158, 30, -2], ['#fde047', 214, 36, 3]].map(([c, x, y, r]) => `<g transform="rotate(${r} ${x + 22} ${y + 30})"><rect x="${x}" y="${y}" width="44" height="58" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="${x + 22}" cy="${y + 20}" r="10" fill="${c}" stroke="${K}" stroke-width="2"/><rect x="${x + 8}" y="${y + 36}" width="28" height="5" rx="2" fill="${c}"/><rect x="${x + 8}" y="${y + 45}" width="20" height="4" rx="2" fill="#cbd5e1"/><circle cx="${x + 22}" cy="${y + 3}" r="3" fill="#dc2626"/></g>`).join('')}
    <g transform="rotate(8 250 90)"><rect x="236" y="74" width="34" height="26" rx="2" fill="#fecaca" stroke="${K}" stroke-width="2" stroke-dasharray="4 2"/></g>
    ${P('#8b5cf6', '', 60, 90, .78)}${P('#f97316', 'phone', 132, 96, .72)}${P('#0ea5e9', '', 200, 92, .76)}`, '선거 게시판 앞 장면');
  if (id === 'q3') return wrap('#e0f2fe', `${floor('#bae6fd')}
    <rect x="18" y="90" width="84" height="18" rx="4" fill="#c08457" stroke="${K}" stroke-width="3"/><rect x="28" y="80" width="30" height="12" rx="2" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M32 85h22M32 89h16" stroke="#94a3b8" stroke-width="1.5"/>
    ${[150, 196].map(x => `<rect x="${x}" y="40" width="40" height="98" rx="3" fill="#ddd6fe" stroke="${K}" stroke-width="3"/><path d="M${x + 4} 46 q8 40 0 88 M${x + 14} 46 q8 40 0 88" stroke="#a78bfa" stroke-width="2" fill="none"/><rect x="${x - 2}" y="34" width="44" height="8" rx="3" fill="#8b5cf6" stroke="${K}" stroke-width="2.5"/>`).join('')}
    <rect x="252" y="96" width="50" height="42" rx="5" fill="#ede9fe" stroke="${K}" stroke-width="3"/><rect x="248" y="88" width="58" height="12" rx="3" fill="#c4b5fd" stroke="${K}" stroke-width="3"/><rect x="266" y="91" width="30" height="5" rx="2" fill="${K}"/>
    ${P('#64748b', 'card', 20, 56, .7)}${P('#22c55e', 'card', 74, 70, .7)}${P('#f97316', '', 104, 74, .66)}${P('#0ea5e9', 'paper', 226, 74, .66)}`, '투표소 장면');
  return wrap('#dcfce7', `${floor('#bbf7d0')}
    <rect x="200" y="16" width="100" height="70" rx="5" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M200 30h100" stroke="${K}" stroke-width="2.5"/>${[0, 1, 2].map(k => `<rect x="210" y="${38 + k * 15}" width="10" height="10" rx="2" fill="${k < 2 ? '#86efac' : '#fff'}" stroke="${K}" stroke-width="2"/>${k < 2 ? `<path d="M212 ${43 + k * 15}l3 3 5-6" stroke="${K}" stroke-width="2" fill="none"/>` : ''}<rect x="226" y="${41 + k * 15}" width="${60 - k * 10}" height="5" rx="2" fill="#cbd5e1"/>`).join('')}
    <rect x="20" y="108" width="170" height="20" rx="6" fill="#4d7c5f" stroke="${K}" stroke-width="3"/>${[34, 82, 130].map((x, k) => `<rect x="${x}" y="98" width="40" height="12" rx="2" fill="${['#fb923c', '#38bdf8', '#4ade80'][k]}" stroke="${K}" stroke-width="2.5"/><rect x="${x + 6}" y="92" width="28" height="7" fill="#fff" stroke="${K}" stroke-width="1.5"/>`).join('')}
    ${P('#8b5cf6', 'paper', 30, 46, .7)}${P('#0ea5e9', '', 120, 50, .66)}<g transform="translate(228 92)">${P('#f97316', '', 0, 0, .58)}</g><path d="M266 92 l8 -18" stroke="${K}" stroke-width="5" stroke-linecap="round"/><circle cx="275" cy="72" r="5" fill="#ffe0c2" stroke="${K}" stroke-width="2"/>`, '개표와 학생회 회의 장면');
}

// 스테이지 1. 원칙 도장: 장면 카드가 줄을 타고 와요. 지켜진 원칙 도장(보통·평등·직접·비밀)을 시간 안에 찍어요. 키보드 1~4.
function electionStamp(el, done, ctx) {
  const PR = [{ id: 'bo', n: '보통', c: '#f97316', t: '누구나' }, { id: 'pe', n: '평등', c: '#0ea5e9', t: '한 사람 한 표' }, { id: 'jk', n: '직접', c: '#22c55e', t: '내가 직접' }, { id: 'bi', n: '비밀', c: '#8b5cf6', t: '아무도 몰라요' }];
  const items = shuffle(pickLv([
    { p: 'bo', t: { e: '전학 온 지 일주일 된 친구도 투표해요', m: '전학 온 지 일주일 된 민서도 명부에 이름이 있어 투표해요' }, ic: 'new' },
    { p: 'bo', t: '성적이나 학년과 상관없이 모든 학생이 투표해요', ic: 'all' },
    { p: 'bo', t: { e: '팔을 다친 친구도 투표할 수 있게 도와줘요', m: '휠체어를 타는 친구도 들어올 수 있게 투표소를 1층에 열어요' }, ic: 'help' },
    { p: 'pe', t: '한 사람에게 투표지는 딱 한 장만 줘요', ic: 'one' },
    { p: 'pe', t: { e: '반장이라고 표를 두 장 주지 않아요', m: '학생회 임원도 1학년도 똑같이 한 표예요' }, ic: 'one' },
    { p: 'pe', t: '이미 투표한 사람에게 투표지를 또 주지 않아요', ic: 'sign', lv: 'mh' },
    { p: 'jk', t: '친구 대신 투표지를 찍어 주지 않아요', ic: 'self' },
    { p: 'jk', t: { e: '내 표는 내가 직접 투표함에 넣어요', m: '명부에서 본인인지 확인한 뒤 투표지를 줘요' }, ic: 'card' },
    { p: 'jk', t: '"내 몫까지 넣어 줘" 부탁을 거절해요', ic: 'self', lv: 'mh' },
    { p: 'bi', t: '기표소 커튼을 치고 혼자 찍어요', ic: 'booth' },
    { p: 'bi', t: '도장을 찍은 투표지는 접어서 넣어요', ic: 'fold' },
    { p: 'bi', t: '누구를 찍었는지 묻지도, 말하지도 않아요', ic: 'shh', lv: 'mh' },
    { p: 'bi', t: '기표한 투표지를 사진으로 찍지 않아요', ic: 'cam', lv: 'h' },
    { p: 'pe', t: '사는 곳, 재산과 상관없이 표의 무게는 같아요', ic: 'one', lv: 'h' },
  ]));
  const SEC = byLv({ e: 9, m: 7, h: 6 });
  let i = 0, score = 0, lock = true, over = false; const wrong = [], miss = new Set();
  const STB = `<div class="el-fit stb">
      <div class="stb-belt"><div class="stb-track" aria-hidden="true"></div><div class="stb-card" id="sc" aria-live="polite"></div><p class="stb-ix" id="ix"></p></div>
      <div class="stb-pads">${PR.map((p, k) => `<button class="stb-pad" data-p="${p.id}" style="--sc:${p.c}" disabled><span class="stb-ink">${p.n}</span><small>${p.t}</small>${kbFine() ? `<kbd>${k + 1}</kbd>` : ''}</button>`).join('')}</div>
    </div>`;
  const F = typeof elOn === 'function' && elOn() ? elStampFrame(el, STB) : elFrame(el, STB);
  const A = arcade(F, { lives: 3 });
  const sc = el.querySelector('#sc'), pads = [...el.querySelectorAll('.stb-pad')];
  const show = () => {
    const it = items[i]; lock = false; pads.forEach(b => b.disabled = false);
    sc.className = 'stb-card in'; sc.dataset.ic = it.ic; sc.innerHTML = `<p>${esc(byLv(it.t))}</p>`;
    el.querySelector('#ix').textContent = `${i + 1} / ${items.length}`;
    F.say('이 장면이 지키는 선거 원칙 도장을 찍어요');
    A.timer(Math.max(3.5, SEC - i * .12), () => hit(null));
  };
  const hit = pid => {
    if (lock || over) return; lock = true; A.stop(); pads.forEach(b => b.disabled = true);
    const it = items[i], ok = pid === it.p, pr = PR.find(p => p.id === it.p);
    if (ok) { score++; A.hit(); buzz(true); F.say(`쾅! ${pr.n}: ${pr.t}`, true); }
    else { A.miss(); buzz(false); wrong.push('st-' + it.p); miss.add(it.p); F.say(`${pid === null ? '시간 초과! ' : ''}이 장면은 ${pr.n}선거예요. ${pr.t}`, false); }
    sc.insertAdjacentHTML('beforeend', `<b class="stb-mark" style="--sc:${pr.c}">${pr.n}</b>`);
    sc.classList.add(ok ? 'good' : 'bad');
    i++; later(el, ok ? 900 : 1900, () => (i < items.length && A.lives) ? show() : end());
  };
  pads.forEach(b => b.onclick = () => hit(b.dataset.p));
  const off = arKeys(el, e => { const n = keyNum(e); if (n >= 1 && n <= 4) { e.preventDefault(); hit(PR[n - 1].id); } });
  const end = () => {
    if (over) return; over = true; A.stop(); off();
    for (let k = i; k < items.length; k++) { wrong.push('st-' + items[k].p); miss.add(items[k].p); }
    F.say('');
    keyCard(F, { title: '선거 4원칙 도장', four: true,
      points: PR.map(p => ({ i: p.n, t: { bo: '자격이 있으면 누구나 투표해요', pe: '누구나 한 표, 표의 무게는 같아요', jk: '내 표는 내가 직접 찍어요', bi: '누구를 뽑았는지는 나만 알아요' }[p.id], miss: miss.has(p.id) })),
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보`, next: '다음 라운드로' },
      () => done({ score, max: items.length, wrong, skipEnd: true }));
  };
  startPad(F, '원칙 도장 쾅!', '장면 카드가 하나씩 와요. 그 장면이 지키는 선거 원칙 도장을 시간 안에 눌러요. 틀리면 기회가 줄어요.', show);
}

// 스테이지 3. 선거인명부 확인: 나는 투표소 명부 담당. 학생증과 명부를 견줘 보고 투표지를 줄지, 돌려보낼지 정해요.
function electionRoll(el, done, ctx) {
  const cls = byLv({ e: '5학년 2반', m: '2학년 3반', h: '2학년 3반' });
  const roll = [
    { no: '01', name: '강하늘' }, { no: '02', name: '김도윤', signed: true }, { no: '03', name: '박서연' }, { no: '04', name: '이준호' },
    { no: '05', name: '정민지' }, { no: '06', name: '최유나', signed: true }, { no: '07', name: '한지우' }, { no: '08', name: '윤서진', newbie: true },
  ];
  const R = { none: '명부에 없어요', twice: '이미 투표했어요', proxy: '본인이 아니에요', id: '학생증이 달라요' };
  const voters = pickLv([
    { name: '강하늘', no: '01', c: '#f97316', say: '투표하러 왔어요', ok: true },
    { name: '김도윤', no: '02', c: '#0ea5e9', say: '저 아직 안 했어요!', ok: false, r: 'twice', why: '명부에 이미 서명이 있어요. 한 사람은 한 표(평등)예요' },
    { name: '박서연', no: '03', c: '#22c55e', say: '안녕하세요', ok: true },
    { name: '오세훈', no: '09', cls: { e: '5학년 4반', m: '2학년 5반', h: '2학년 5반' }, c: '#a855f7', say: '옆 반인데 여기서 해도 되죠?', ok: false, r: 'none', why: '이 반 명부에 없어요. 자기 반 투표소로 안내해요' },
    { name: '윤서진', no: '08', c: '#facc15', say: '전학 와서 처음이에요', ok: true, why: '명부 맨 아래에 이름이 있어요. 자격이 있으면 누구나 투표해요(보통)' },
    { name: '이준호', no: '04', c: '#64748b', say: '준호가 바빠서 제가 대신 왔어요', proxy: '정아린', ok: false, r: 'proxy', why: '학생증의 얼굴과 이름이 본인이 아니에요. 투표는 본인이 직접(직접)' },
    { name: '정민지', no: '05', c: '#ec4899', say: '투표지 주세요', ok: true },
    { name: '최유나', no: '06', c: '#14b8a6', say: '아까 잘못 찍어서 한 장 더요', ok: false, r: 'twice', why: '이미 투표했어요. 다시 받을 수 없어요', lv: 'mh' },
    { name: '한지우', no: '17', c: '#84cc16', say: '저 한지우예요', ok: false, r: 'id', why: '명부의 한지우는 07번이에요. 학생증 번호가 달라 선생님께 확인을 부탁해요', lv: 'h' },
  ]);
  const queue = shuffle(voters.slice(1)); queue.unshift(voters[0]);
  const SEC = byLv({ e: 16, m: 13, h: 11 });
  let i = 0, score = 0, lock = true, over = false; const wrong = [], miss = new Set();
  const rollHtml = () => roll.map(r => `<li class="${r.signed ? 'sg' : ''}${r.newbie ? ' nb' : ''}" data-no="${r.no}"><span>${r.no}</span><b>${r.name}</b><i>${r.signed ? '서명' : ''}</i></li>`).join('');
  const RL = `<div class="el-fit rl">
      <div class="rl-book"><p class="rl-h">선거인명부 · ${cls}</p><ol id="rb">${rollHtml()}</ol></div>
      <div class="rl-desk"><p class="rl-q" id="rq"></p><div class="rl-who" id="rw"></div>
        <div class="rl-act" id="ra"><button class="btn primary" id="give" disabled>투표지 주기</button><button class="btn" id="back" disabled>돌려보내기</button></div>
        <div class="rl-why" id="ry" hidden></div></div>
    </div>`;
  const F = typeof elOn === 'function' && elOn() ? elRollFrame(el, RL) : elFrame(el, RL);
  const A = arcade(F, { lives: 3 });
  const rw = el.querySelector('#rw'), give = el.querySelector('#give'), back = el.querySelector('#back'), ry = el.querySelector('#ry');
  const show = () => {
    const v = queue[i]; lock = false; give.disabled = back.disabled = false; ry.hidden = true; ry.innerHTML = '';
    el.querySelector('#rq').textContent = `기다리는 사람 ${queue.length - i}명`;
    const faceName = v.proxy || v.name;
    rw.className = 'rl-who in';
    rw.innerHTML = `<div class="rl-fig">${ELX.fig(v.c)}<span class="bub">${esc(v.say)}</span></div>
      <div class="rl-card" aria-label="학생증"><p>가상학교 학생증</p><div class="rl-photo" style="background:${v.proxy ? '#cbd5e1' : v.c}">${v.proxy ? '?' : ''}</div><dl><div><dt>이름</dt><dd>${esc(v.name)}</dd></div><div><dt>번호</dt><dd>${esc(v.cls ? byLv(v.cls) : cls)} ${esc(v.no)}번</dd></div></dl>${v.proxy ? `<small>들고 온 사람: ${esc(faceName)}</small>` : ''}</div>`;
    F.say('학생증과 명부를 견줘 보고 정해요');
    A.timer(Math.max(6, SEC - i * .3), () => judge(null));
  };
  const judge = (giveIt, reason) => {
    if (lock || over) return; lock = true; A.stop(); give.disabled = back.disabled = true;
    const v = queue[i];
    const ok = giveIt === null ? false : giveIt ? v.ok : (!v.ok && reason === v.r);
    if (ok) {
      score++; A.hit(); buzz(true);
      if (giveIt) { const li = el.querySelector(`#rb li[data-no="${v.no}"]`); if (li) { li.classList.add('sg', 'now'); li.querySelector('i').textContent = '서명'; } }
      F.say(giveIt ? (v.why || '본인 확인 끝. 명부에 서명받고 투표지 1장') : v.why, true);
    } else {
      A.miss(); buzz(false); wrong.push('rl-' + (v.r || 'ok')); miss.add(v.r || 'ok');
      F.say((giveIt === null ? '시간 초과! ' : '') + (v.ok ? (v.why || '명부에 있고 아직 안 했어요. 투표지를 줘야 해요') : v.why), false);
    }
    rw.classList.add(ok ? 'good' : 'bad');
    i++; later(el, ok ? 1100 : 2200, () => (i < queue.length && A.lives) ? show() : end());
  };
  give.onclick = () => judge(true);
  back.onclick = () => {
    if (lock || over) return;
    give.disabled = back.disabled = true; ry.hidden = false;
    ry.innerHTML = `<p>왜 돌려보내요?</p>${Object.entries(R).filter(([k]) => k !== 'id' || lv() === 'h').map(([k, t]) => `<button class="cp-role" data-r="${k}">${t}</button>`).join('')}`;
    ry.querySelectorAll('[data-r]').forEach(b => b.onclick = () => judge(false, b.dataset.r));
  };
  const end = () => {
    if (over) return; over = true; A.stop();
    for (let k = i; k < queue.length; k++) wrong.push('rl-' + (queue[k].r || 'ok'));
    F.say('');
    keyCard(F, { title: '명부 확인에서 배운 것',
      points: [
        { i: '보통', t: '명부에 있으면 전학생도 누구나 투표해요', miss: miss.has('ok') },
        { i: '평등', t: '서명이 있으면 이미 한 표를 낸 거예요', miss: miss.has('twice') },
        { i: '직접', t: '학생증의 얼굴과 이름이 본인인지 봐요', miss: miss.has('proxy') || miss.has('id') },
        { i: '안내', t: '다른 반 학생은 자기 투표소로 안내해요', miss: miss.has('none') },
      ], four: true, note: `점수 ${score} / ${queue.length}`, next: '투표소로' },
      () => done({ score, max: queue.length, wrong, skipEnd: true }));
  };
  startPad(F, '명부 담당 선관위원', '줄 선 친구가 학생증을 내밀어요. 명부의 이름, 번호, 서명을 보고 투표지를 줄지, 돌려보낼지 정해요. 돌려보낼 때는 까닭도 골라요.', show);
}

// 스테이지 4. 공약 지킴이: 당선된 회장의 공약 3개. 몇 달 동안 들어온 소식 카드를 맞는 공약 칸에 넣고, 출처 없는 소문은 버려요.
function electionPledge(el, done, ctx) {
  const PL = [{ id: 'u', t: '우산 빌려주기', c: '#0ea5e9' }, { id: 'f', t: '급식 의견함', c: '#f97316' }, { id: 'r', t: '회의 내용 공개', c: '#22c55e' }];
  const news = pickLv([
    { m: '3월', k: 'u', src: '학생회 게시판 사진', t: '현관에 우산 대여함 설치! 30개', st: 'go' },
    { m: '3월', k: 'trash', src: '단톡방 · 출처 모름', t: '"회장이 의견함 다 버렸대 ㅋ"', why: '누가 봤는지, 언제인지 없는 소문이에요' },
    { m: '4월', k: 'f', src: '영양 선생님 안내문', t: '의견함 1위 메뉴, 금요일 급식에 나와요', st: 'go' },
    { m: '4월', k: 'r', src: '학생회 게시판', t: '4월 학생회 회의록 게시', st: 'go' },
    { m: '5월', k: 'u', src: '학생회 공지', t: '우산 12개가 아직 안 돌아왔어요', st: 'slow' },
    { m: '5월', k: 'trash', src: 'SNS 익명 계정', t: '"학생회 회의 사실 안 한대"', why: '익명 계정의 출처 없는 글이에요. 회의록으로 확인해요', lv: 'mh' },
    { m: '6월', k: 'r', src: '게시판 사진', t: '5월, 6월 회의록이 안 올라왔어요', st: 'stop' },
    { m: '6월', k: 'f', src: '학생회 회의록', t: '의견함 결과를 매달 첫 주에 알리기로 함', st: 'go', lv: 'mh' },
  ]);
  let i = 0, score = 0, busy = true; const wrong = [], got = { u: [], f: [], r: [] };
  const PGH = `<div class="el-fit pg">
      <div class="pg-top"><div class="pg-feed"><p class="pg-h">들어온 소식 <small id="pn"></small></p><div class="pg-slot" id="pc"></div></div>
        <button class="pg-trash" data-k="trash"><svg viewBox="0 0 40 40" aria-hidden="true"><rect x="9" y="12" width="22" height="24" rx="3" fill="#e2e8f0" stroke="#1f1b4d" stroke-width="3"/><rect x="6" y="7" width="28" height="6" rx="2" fill="#94a3b8" stroke="#1f1b4d" stroke-width="3"/><path d="M16 18v13M24 18v13" stroke="#1f1b4d" stroke-width="2.5"/></svg><b>소문은 버리기</b></button></div>
      <div class="pg-cols">${PL.map(p => `<button class="pg-col" data-k="${p.id}" style="--pc:${p.c}"><b>${p.t}</b><ul id="pl-${p.id}"></ul></button>`).join('')}</div>
    </div>`, PGL = `<span class="el-chip">${ctx.state.winner != null ? `당선자 ${ELX.cands[ctx.state.winner].name}의 공약` : '새 학생회의 공약'}</span>`;
  const F = typeof elOn === 'function' && elOn() ? elPledgeFrame(el, PGH, PGL, PL) : elFrame(el, PGH, PGL);
  const pc = el.querySelector('#pc');
  const show = () => {
    if (i >= news.length) return result();
    busy = false; const n = news[i];
    el.querySelector('#pn').textContent = `${i + 1} / ${news.length}`;
    pc.innerHTML = `<div class="pg-card in"><span class="pg-m">${n.m}</span><small>${esc(n.src)}</small><p>${esc(n.t)}</p></div>`;
    dragTo(pc.firstElementChild, '.pg-col, .pg-trash', t => put(t.dataset.k));
    F.say('소식 카드를 맞는 공약 칸에 넣어요. 출처 없는 소문은 버려요');
  };
  const put = k => {
    if (busy || i >= news.length) return; busy = true;
    const n = news[i], ok = k === n.k;
    if (ok) {
      score++; buzz(true);
      if (k !== 'trash') { got[k].push(n); el.querySelector('#pl-' + k).insertAdjacentHTML('beforeend', `<li class="st-${n.st}">${n.m} ${esc(n.t)}</li>`); }
      F.say(k === 'trash' ? '버렸어요. ' + n.why : `${PL.find(p => p.id === k).t} 공약의 소식이에요. 출처: ${n.src}`, true);
    } else {
      buzz(false); wrong.push('pg-' + n.k);
      F.say(n.k === 'trash' ? '이건 소문이에요. ' + n.why : `이 소식은 "${PL.find(p => p.id === n.k).t}" 공약 이야기예요`, false);
      if (n.k !== 'trash') { got[n.k].push(n); el.querySelector('#pl-' + n.k).insertAdjacentHTML('beforeend', `<li class="st-${n.st}">${n.m} ${esc(n.t)}</li>`); }
    }
    pc.firstElementChild.className = 'pg-card ' + (ok ? 'go' : 'shake');
    i++; later(el, ok ? 900 : 1900, show);
  };
  el.querySelectorAll('.pg-col, .pg-trash').forEach(b => b.onclick = () => put(b.dataset.k));
  // 마지막: 멈춘 공약을 보고 내가 할 일 고르기 (여러 개)
  const result = () => {
    F.say('');
    const ov = document.createElement('div'); ov.className = 'booth-in pg-act'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', '내가 할 일');
    const acts = shuffle([
      { id: 'ask', t: '학생회 건의함에 "회의록은 언제 올라와요?" 질문 남기기', ok: true },
      { id: 'see', t: '학생회 회의 참관을 신청해 직접 보기', ok: true },
      { id: 'blame', t: '"공약 사기꾼" 글을 익명으로 올리기', ok: false, why: '근거 없이 사람을 공격하면 대화가 막혀요' },
      { id: 'quit', t: '"원래 그렇지" 하고 관심 끊기', ok: false, why: '관심이 끊기면 공약도 잊혀요' },
      { id: 'cheer', t: '잘 지킨 우산 공약은 "고마워요" 하고 알려 주기', ok: true },
    ]);
    ov.innerHTML = `<div class="bi-body pg-final"><p class="bi-say"><b>6월 점검:</b> 회의록 공개 공약이 5월부터 멈췄어요. 내가 할 일을 <b>모두</b> 골라요.</p>
      <div class="pg-opts">${acts.map(a => `<button class="cp-role" data-a="${a.id}" aria-pressed="false">${esc(a.t)}</button>`).join('')}</div>
      <div class="row-end"><button class="btn primary" id="pgo">다 골랐어요</button></div></div>`;
    F.st.appendChild(ov);
    const sel = new Set();
    ov.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const a = b.dataset.a; sel.has(a) ? sel.delete(a) : sel.add(a); b.classList.toggle('on', sel.has(a)); b.setAttribute('aria-pressed', sel.has(a)); });
    ov.querySelector('#pgo').onclick = () => {
      let pts = 0;
      acts.forEach(a => { const on = sel.has(a.id), b = ov.querySelector(`[data-a="${a.id}"]`); b.disabled = true; if (on === a.ok) pts++; else wrong.push('act-' + a.id); b.classList.add(a.ok ? 'right' : on ? 'miss' : 'dim'); });
      score += pts;
      ov.querySelector('#pgo').remove();
      const bad = acts.filter(a => !a.ok && sel.has(a.id));
      ov.querySelector('.pg-final').insertAdjacentHTML('beforeend', `<p class="bi-say ${bad.length ? 'bad' : 'good'}">${bad.length ? esc(bad.map(a => a.why).join(' ')) : '근거를 들고 묻고, 직접 보고, 잘한 일은 알려 줘요. 이것이 선거 뒤 유권자의 일이에요.'}</p>`);
      nextBtn(ov.querySelector('.pg-final'), '정리 보기', () => { ov.remove(); fin(); });
    };
  };
  const fin = () => keyCard(F, { title: '선거가 끝나도 유권자는 일해요',
    points: [
      { i: '확인', t: '사진, 회의록, 공지처럼 출처가 있는 소식으로 공약을 살펴요', miss: wrong.some(w => w.startsWith('pg-') && w !== 'pg-trash') },
      { i: '소문 거르기', t: '출처 없는 글은 공약 점검의 근거가 되지 못해요', miss: wrong.includes('pg-trash') },
      { i: '참여', t: '멈춘 공약은 묻고, 참관하고, 잘한 일은 알려 줘요', miss: wrong.some(w => w.startsWith('act-')) },
    ], note: `점수 ${score} / ${news.length + 5}`, next: '다음 라운드로' },
    () => done({ score, max: news.length + 5, wrong, skipEnd: true }));
  later(el, 10, show);
}

// 스테이지 4. 학급 회의: 나는 회의 진행자. 손 든 친구 가운데 아직 말 안 한 친구에게 먼저 발언권을 줘요. 손 안 들고 소리치는 친구는 기다리게 해요.
function electionMeeting(el, done, ctx) {
  const kids = [
    { n: '서윤', c: '#f97316' }, { n: '도현', c: '#0ea5e9' }, { n: '하린', c: '#22c55e' }, { n: '지호', c: '#a855f7' },
    { n: '예준', c: '#ef4444' }, { n: '수아', c: '#14b8a6' }, { n: '민재', c: '#eab308' }, { n: '나은', c: '#ec4899' },
  ];
  const said = kids.map(() => 0);
  const lines = ['피구는 다 같이 할 수 있어요', '발야구는 공 무서운 친구도 해요', '두 종목 다 하면 시간이 모자라요', '조를 섞으면 공평해요', '규칙을 미리 연습해요', '응원단도 만들어요', '쉬는 시간도 넣어요', '반 대표가 아닌 사람도 뛰어요', '안전 규칙을 정해요', '종목은 투표로 정해요'];
  const TURNS = byLv({ e: 6, m: 8, h: 9 }), SEC = byLv({ e: 10, m: 8, h: 7 });
  let t = 0, score = 0, lock = true, over = false, li = 0; const wrong = [];
  // 회의 전에 이미 많이 말한 친구를 만들어 둬요
  said[1] = 2; said[4] = 1;
  const MTH = `<div class="el-fit mt">
      <div class="mt-board"><b>안건: 체육대회 우리 반 종목</b><span id="mtn"></span></div>
      <div class="mt-room">${kids.map((k, n) => `<button class="mt-kid" data-n="${n}" disabled><span class="mt-hand" aria-hidden="true"><svg viewBox="0 0 24 30"><path d="M6 28V12a2 2 0 0 1 4 0v-8a2 2 0 0 1 4 0v8-6a2 2 0 0 1 4 0v10l2-3a2 2 0 0 1 3 2l-5 9v4z" fill="#ffe0c2" stroke="#1f1b4d" stroke-width="2" stroke-linejoin="round"/></svg></span><span class="mt-shout" aria-hidden="true">!!</span>${ELX.fig(k.c)}<b>${k.n}</b><i class="mt-cnt" id="mc${n}">${said[n]}</i><span class="bub"></span></button>`).join('')}</div>
      <p class="mt-tip">숫자는 오늘 말한 횟수예요</p>
    </div>`;
  const F = typeof elOn === 'function' && elOn() ? elMeetFrame(el, MTH, kids) : elFrame(el, MTH);
  const A = arcade(F, { lives: 3 });
  const btns = [...el.querySelectorAll('.mt-kid')];
  let raised = [], shouter = -1;
  const turn = () => {
    if (t >= TURNS || !A.lives) return vote();
    lock = false;
    btns.forEach(b => { b.classList.remove('up', 'yell', 'talk', 'good', 'bad'); b.disabled = true; b.querySelector('.bub').textContent = ''; });
    // 손 든 친구에 많이 말한 친구와 덜 말한 친구가 섞이게 해요 (고르는 까닭이 생기도록)
    const byTalk = shuffle(kids.map((_, n) => n)).sort((a, b) => said[b] - said[a]);
    const top = said[byTalk[0]] > said[byTalk[byTalk.length - 1]] ? [byTalk[0]] : [];
    const pool = [...top, ...shuffle(byTalk.filter(n => !top.includes(n)))];
    raised = shuffle(pool.slice(0, byLv({ e: 2, m: 3, h: 3 })));
    // 셋째 판부터 가끔 손 안 들고 소리치는 친구
    shouter = t >= 2 && t % 2 === 0 ? pool.find(n => !raised.includes(n)) : -1;
    // 아직 말 안 한 친구가 손을 들게 섞어요 (공정한 답이 늘 있도록)
    raised.forEach(n => { btns[n].classList.add('up'); btns[n].disabled = false; btns[n].setAttribute('aria-label', `${kids[n].n}, 손 들었어요, 말한 횟수 ${said[n]}번`); });
    if (shouter >= 0) { const b = btns[shouter]; b.classList.add('yell'); b.disabled = false; b.querySelector('.bub').textContent = '내 말 좀 들어!'; b.setAttribute('aria-label', `${kids[shouter].n}, 손 안 들고 소리쳐요`); }
    el.querySelector('#mtn').textContent = `발언 ${t + 1} / ${TURNS}`;
    F.say('손 든 친구 가운데 덜 말한 친구에게 발언권을 줘요');
    A.timer(SEC, () => pick(-1));
  };
  const pick = n => {
    if (lock || over) return; lock = true; A.stop();
    btns.forEach(b => b.disabled = true);
    const min = Math.min(...raised.map(k => said[k]));
    let ok = false, msg = '';
    if (n === -1) { msg = '시간 초과! 손 든 친구가 오래 기다렸어요'; wrong.push('mt-late'); }
    else if (n === shouter) { msg = `${kids[n].n}는 손을 들고 차례를 기다려야 해요. 소리친 사람이 먼저 말하면 불공평해요`; wrong.push('mt-shout'); }
    else if (said[n] > min) { const q = raised.find(k => said[k] === min); msg = `${kids[q].n}는 아직 ${min}번 말했어요. 덜 말한 친구에게 먼저 기회를 줘요`; wrong.push('mt-fair'); }
    else { ok = true; msg = `${kids[n].n}: "${lines[li++ % lines.length]}"`; }
    if (ok) { score++; A.hit(); buzz(true); said[n]++; el.querySelector('#mc' + n).textContent = said[n]; btns[n].classList.add('talk'); btns[n].querySelector('.bub').textContent = lines[(li - 1) % lines.length]; }
    else { A.miss(); buzz(false); if (n >= 0) btns[n].classList.add('bad'); }
    F.say(msg, ok);
    t++; later(el, ok ? 1300 : 2200, turn);
  };
  btns.forEach(b => b.onclick = () => pick(+b.dataset.n));
  // 다수결과 소수 의견
  const vote = () => {
    if (over) return; over = true; A.stop();
    F.say('');
    const ov = document.createElement('div'); ov.className = 'booth-in'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', '표결');
    ov.innerHTML = `<div class="bi-body mt-vote"><p class="bi-say"><b>표결 결과</b> 피구 <b>17표</b>, 발야구 <b>9표</b>. 피구로 정해졌어요. 발야구를 원한 친구들이 서운해해요. 진행자인 나는?</p><div class="pk" id="mpk"></div></div>`;
    F.st.appendChild(ov);
    const pk = ov.querySelector('#mpk');
    const opts = [
      { t: '피구로 정하고, 공이 무서운 친구를 위해 "부드러운 공 쓰기" 의견을 규칙에 넣자고 해요', ok: true, why: '다수결로 정하되, 소수 의견도 들어서 함께 할 방법을 찾아요' },
      { t: '"많은 쪽이 이겼으니 끝"이라고 말하고 회의를 닫아요', why: '다수결만 있고 소수 의견 존중이 빠졌어요', onWrong: () => wrong.push('mt-minor') },
      { t: '서운한 친구가 있으니 표결을 없던 일로 해요', why: '정해진 절차로 나온 결과는 존중해요', onWrong: () => wrong.push('mt-minor') },
    ];
    pickAsk(F, pk, '어떻게 마무리할까요?', opts, first => {
      if (first) score++;
      later(el, 900, () => { ov.remove(); keyCard(F, { title: '공정한 회의 진행',
        points: [
          { i: '고른 발언', t: '덜 말한 친구에게 먼저 기회를 줘요', miss: wrong.includes('mt-fair') },
          { i: '차례 지키기', t: '손을 들고 기다린 사람이 먼저예요', miss: wrong.includes('mt-shout') },
          { i: '다수결과 소수', t: '많은 쪽으로 정하고, 적은 쪽 의견도 담아요', miss: wrong.includes('mt-minor') },
        ], note: `점수 ${score} / ${TURNS + 1}`, next: '다음으로' },
        () => done({ score, max: TURNS + 1, wrong, skipEnd: true })); });
    });
  };
  startPad(F, '학급 회의 진행자', '손 든 친구를 눌러 발언권을 줘요. 숫자는 오늘 말한 횟수예요. 덜 말한 친구가 먼저, 손 안 들고 소리치는 친구는 기다리게 해요.', turn);
}
