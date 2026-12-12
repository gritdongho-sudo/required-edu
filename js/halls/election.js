// 선거·민주시민관: 내가 선관위원이 되어 공약 상담 -> 소문 감시 -> 투표소와 개표를 직접 치러요. 모든 인물, 후보, 학교는 가상입니다.
HALLS.push({
  id: 'election', title: '가상중 학생회 선거', topic: '선거·민주시민', color: '#8b5cf6', cs: '#6d28d9', mark: '표',
  genre: '모의 선거 직접 치르기',
  summary: '학생 선거관리위원이 되어 공약을 다듬고, 퍼지는 소문을 막고, 투표소와 개표를 직접 운영해요.',
  story: {
    e: '가상초등학교 전교 어린이회 선거가 열려요. 나는 학생 선거관리위원이에요. 후보의 공약 상담부터 선거 운동 기간 소문 감시, 투표일 투표소와 개표까지 내 손으로 치러요.',
    m: '가상중학교 학생회장 선거가 열려요. 나는 학생 선거관리위원이에요. 후보의 공약 상담부터 선거 운동 기간 소문 감시, 투표일 투표소와 개표까지 내 손으로 치러요.',
    h: '가상고등학교 학생회장 선거가 열려요. 나는 학생 선거관리위원이에요. 후보의 공약 상담부터 선거 운동 기간 소문 감시, 투표일 투표소와 개표까지 내 손으로 치러요. 우리 반에는 만 18세가 되어 실제 선거의 유권자인 친구도 있어요.',
  },
  go: '선관위 출근하기',
  badge: '한 표의 주인',
  help: ['1388', 'wee', 'nec'],
  stages: [
    { id: 'pledge', label: '공약 상담', title: '2번 후보 바다의 공약 만들기', what: '목표 카드와 방법 카드를 이어 붙여 공약 포스터를 완성하고 검토를 받아요.',
      intro: '목표를 고르면 방법 카드가 나와요. 매력 점수는 바로 보이지만, 지킬 수 있는지는 검토해야 알 수 있어요.',
      run(el, done, ctx) { electionPledge(el, done, ctx); } },
    { id: 'feed', label: '소문 감시', title: '선거 운동 기간 게시판', what: '시간 안에 올라오는 글을 공유, 멈춤, 신고 중 하나로 처리해요.',
      intro: { e: '글마다 시간이 있어요. 시간이 지나면 글이 그대로 퍼져요. "출처 보기"를 누르면 누가 올렸는지 보여요.', m: '글마다 시간이 있어요. 시간이 지나면 글이 그대로 퍼져요. "출처 보기"를 누르면 누가 올렸는지 보여요.' },
      run(el, done, ctx) { electionFeed(el, done, ctx); } },
    { id: 'day', label: '투표일', title: '투표소 운영과 개표', what: '줄 선 친구들의 상황을 원칙에 맞게 처리하고, 투표지를 하나씩 열어 세요.',
      intro: '먼저 투표소 책상에서 친구들을 맞이하고, 투표가 끝나면 개표를 시작해요.',
      run(el, done, ctx) { electionDay(el, done, ctx); } },
  ],
  reflect: {
    e: '선거관리위원이 되어 보니 한 표가 공정하게 세어지려면 무엇이 필요했는지 써 보세요.',
    m: '오늘 막은 소문이나 지킨 원칙 하나를 골라, 그것이 없었다면 선거 결과가 어떻게 달라졌을지 써 보세요.',
    h: '학생회 선거에서 겪은 일을 실제 선거와 비교해, 유권자로서 내가 지켜야 할 것 한 가지를 써 보세요.',
  },
});

function electionPledge(el, done, ctx) {
  const need = byLv({ e: 2, m: 3, h: 3 });
  const goals = pickLv([
    { t: '점심시간 체육관 개방 늘리기', ap: 20, ok: true, m: [
      { t: '학년별 개방 요일을 정해 학교에 건의하고, 한 달 뒤 이용 인원을 공개', ok: true, why: '학생회가 할 수 있는 건의이고, 어떻게 확인할지까지 정했어요.' },
      { t: '학생회가 체육관 열쇠를 직접 맡아 매일 연다', ok: false, why: '시설 관리와 안전은 학교가 맡아요. 학생회 권한 밖이에요.' } ] },
    { t: '급식에 매일 치킨 나오게 하기', ap: 30, ok: false, why: '급식은 영양 기준과 예산으로 정해져요. "급식 건의함을 만들어 한 달에 한 번 영양 선생님께 전달"처럼 바꾸면 지킬 수 있어요.', m: [
      { t: '급식실에 매일 요청하러 간다', ok: false }, { t: '전교생 서명을 받아 요구한다', ok: false } ] },
    { t: '복도 분실물 함 만들기', ap: 10, ok: true, m: [
      { t: '학생회 예산으로 상자를 두고, 매주 금요일 주인 찾기 게시', ok: true, why: '돈, 장소, 확인 방법이 모두 정해져 있어요.' },
      { t: '주인이 없는 물건은 학생회가 팔아 예산으로 쓴다', ok: false, why: '남의 물건을 팔 수는 없어요.' } ] },
    { t: '시험 없애기', ap: 35, ok: false, why: '평가는 교육과정에 따라 학교가 정해요. 학생회 권한 밖이에요.', m: [
      { t: '교장 선생님께 시험을 없애 달라고 한다', ok: false }, { t: '시험 날 모두 결석한다', ok: false } ] },
    { t: '비 오는 날 우산 빌려주기', ap: 15, ok: true, m: [
      { t: '기부받은 우산으로 시작하고, 반납 명부로 관리', ok: true, why: '시작할 방법과 관리 방법이 구체적이에요.' },
      { t: '비 올 때마다 학생회가 새 우산을 사서 나눠 준다', ok: false, why: '예산이 금방 바닥나요. 계속 지키기 어려워요.' } ] },
    { t: '학생회 회의 내용 공개하기', ap: 10, ok: true, lv: 'mh', m: [
      { t: '회의 다음 날 게시판에 요약을 올린다', ok: true, why: '언제, 어디에 올릴지 정했어요. 지켰는지 누구나 확인할 수 있어요.' },
      { t: '궁금한 사람만 학생회실에 와서 묻게 한다', ok: false, why: '공개라고 하기 어려워요.' } ] },
  ]);
  const made = [];
  el.innerHTML = `<div class="split wide"><div><p class="q">목표 카드</p><div class="chips" id="gl">${goals.map((g, k) => `<button class="chip" data-k="${k}" aria-pressed="false">${esc(g.t)}</button>`).join('')}</div><div id="ml"></div></div>
    <aside class="side"><div class="poster"><p class="poster-top">기호 2번 바다</p><ol id="pl"></ol><p class="hint" id="pc">공약 0 / ${need}</p></div><div id="mt"></div></aside></div>
    <div class="fbz" role="status" aria-live="polite"></div>`;
  const mt = el.querySelector('#mt'), A = meter(mt, '매력', 20, 'var(--sun)'), R = meter(mt, '지킬 수 있음', 0, 'var(--brand)');
  R.box = mt.lastChild; R.box.querySelector('em').textContent = '?';
  const ml = el.querySelector('#ml'), pl = el.querySelector('#pl'), f = el.querySelector('.fbz');
  el.querySelectorAll('#gl .chip').forEach(b => b.onclick = () => {
    if (made.length >= need) return;
    el.querySelectorAll('#gl .chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    const g = goals[+b.dataset.k];
    ml.innerHTML = `<p class="q">"${esc(g.t)}"를 어떻게 할까요?</p><div class="opts">${shuffle(g.m).map(m => `<button class="btn reply" data-t="${esc(m.t)}">${esc(m.t)}</button>`).join('')}</div>`;
    ml.querySelectorAll('.reply').forEach(r => r.onclick = () => {
      const m = g.m.find(z => z.t === r.dataset.t);
      made.push({ g, m }); b.disabled = true; b.classList.add('off'); b.setAttribute('aria-pressed', 'false'); ml.innerHTML = '';
      A.add(g.ap); pl.insertAdjacentHTML('beforeend', `<li class="pin"><b>${esc(g.t)}</b><small>${esc(m.t)}</small></li>`);
      el.querySelector('#pc').textContent = `공약 ${made.length} / ${need}`;
      if (made.length === need) {
        el.querySelectorAll('#gl .chip').forEach(x => x.disabled = true);
        nextBtn(f, '선관위 검토 받기', review);
      }
    });
  });
  const review = () => {
    f.innerHTML = '';
    let score = 0; const wrong = [];
    pl.querySelectorAll('li').forEach((li, k) => {
      const { g, m } = made[k], ok = g.ok && m.ok;
      ok ? score++ : wrong.push('p-' + goals.indexOf(g));
      li.classList.add(ok ? 'pass' : 'redo');
      li.insertAdjacentHTML('beforeend', `<span class="okstamp ${ok ? '' : 'bad'}">${ok ? '통과' : '보완'}</span><p class="why">${esc(ok ? m.why : (g.ok ? m.why : g.why))}</p>`);
    });
    R.set(score / need * 100);
    ctx.state.pledge = score;
    f.innerHTML = explain(score === need, score === need ? '모두 지킬 수 있는 공약이에요' : '매력과 실현은 달라요',
      '매력 점수가 높은 공약일수록 학생회가 지키기 어려운 경우가 많아요. 좋은 공약은 "할 수 있는 일인가, 돈과 시간은 어떻게, 어떻게 확인하나"에 답해요.');
    nextBtn(f, '다음으로', () => done({ score, max: need, wrong, summary: `매력 ${A.v}, 지킬 수 있음 ${R.v}` }));
  };
}

function electionFeed(el, done, ctx) {
  const sec = byLv({ e: 20, m: 14, h: 10 });
  const posts = pickLv([
    { id: 'f1', who: '학생회 선관위', t: '투표는 목요일 점심시간, 강당에서 해요. 학생증을 가져오세요.', src: '학생회 선관위 공식 게시판', ans: 'ok', why: '공식 게시판에 올라온 안내예요. 친구들에게 알려도 돼요.' },
    { id: 'f2', who: '익명', t: '[급함] 투표 장소가 3층 음악실로 바뀌었대요! 빨리 퍼뜨려 주세요', src: '올린 사람 없음. 공식 게시판에는 그대로 강당이에요.', ans: 'stop', why: '"급하게 퍼뜨려"는 가짜 정보의 단골 표현이에요. 공식 게시판과 다르면 퍼뜨리지 말고 선관위에 알려요.' },
    { id: 'f3', who: '익명 캡처', t: '1번 한별은 거짓말쟁이라 절대 뽑으면 안 됨 ㅋㅋ', src: '출처 없는 캡처', ans: 'report', why: '근거 없이 후보를 깎아내리는 글이에요. 공유하지 말고 신고해요.' },
    { id: 'f4', who: '2학년 친구', t: '3번 누리 공약이 작년 회장 공약이랑 거의 같대', src: '친구의 말. 아직 비교해 본 사람은 없어요.', ans: 'stop', why: '사실인지 모르는 말이에요. 두 공약을 직접 비교하기 전에는 퍼뜨리지 않아요.' },
    { id: 'f5', who: '학생회 선관위', t: '후보 토론회 영상을 게시판에 올렸어요. 공약을 비교해 보세요.', src: '학생회 선관위 공식 게시판', ans: 'ok', why: '후보를 비교할 수 있는 공식 자료예요.' },
    { id: 'f6', who: '익명', t: '2번 바다 찍으면 매점 쿠폰 준대 ㅋㅋ 인증하면 바로 줌', src: '출처 없음', ans: 'report', why: '표를 대가로 무언가를 준다는 건 선거를 망치는 일이에요. 사실이든 아니든 선관위에 알려요.', lv: 'mh' },
    { id: 'f7', who: '익명', t: '[편집 영상] 1번 후보가 "학교 싫다"고 말하는 장면', src: '앞뒤가 잘린 영상. 원본은 "학교 싫다는 친구가 없게 하겠다"였어요.', ans: 'report', why: '앞뒤를 잘라 뜻을 바꾼 영상이에요. 원본을 찾아보고 신고해요.', lv: 'h' },
  ]);
  const acts = [{ k: 'ok', t: '공유해도 돼요' }, { k: 'stop', t: '확인 전엔 멈춤' }, { k: 'report', t: '허위·비방 신고' }];
  let i = 0, score = 0; const wrong = [];
  el.innerHTML = `<div class="split wide"><div class="feed" id="fd" aria-live="polite"></div><aside class="side"><div id="mt"></div><p class="hint">퍼진 글 <b id="sp">0</b></p></aside></div><div class="fbz" role="status" aria-live="polite"></div>`;
  const T = meter(el.querySelector('#mt'), '선거 신뢰도', 70), fd = el.querySelector('#fd'), f = el.querySelector('.fbz');
  let spread = 0;
  const next = () => {
    f.innerHTML = '';
    if (i >= posts.length) { ctx.state.trust = T.v; return done({ score, max: posts.length, wrong, summary: `선거 신뢰도 ${T.v}, 퍼진 글 ${spread}개` }); }
    const p = posts[i];
    fd.insertAdjacentHTML('afterbegin', `<article class="post drop" id="pp"><div class="post-h"><b>${esc(p.who)}</b><span class="ring-row" id="rr"></span></div><p>${esc(p.t)}</p>
      <button class="btn ghost src">출처 보기</button><p class="srcinfo" hidden>${esc(p.src)}</p><div class="opts">${acts.map(a => `<button class="btn reply" data-k="${a.k}">${a.t}</button>`).join('')}</div></article>`);
    const card = fd.querySelector('#pp'); card.removeAttribute('id');
    const rr = card.querySelector('#rr'); rr.removeAttribute('id');
    card.querySelector('.src').onclick = e => { e.target.remove(); card.querySelector('.srcinfo').hidden = false; };
    let over = false;
    const finish = k => {
      if (over) return; over = true; t.stop();
      card.querySelectorAll('button').forEach(b => b.disabled = true); card.querySelector('.srcinfo').hidden = false;
      const ok = k === p.ans;
      if (ok) { score++; T.add(p.ans === 'ok' ? 5 : 8); } else wrong.push(p.id);
      if (!k) { spread++; el.querySelector('#sp').textContent = spread; T.add(p.ans === 'ok' ? -2 : -15); card.classList.add('spread'); }
      else if (!ok) T.add(k === 'ok' ? -15 : -5);
      if (k) card.querySelector(`[data-k="${k}"]`).classList.add('mine');
      card.classList.add(ok ? 'right' : 'miss'); buzz(ok);
      f.innerHTML = explain(ok, !k ? '시간이 지나 글이 퍼졌어요' : ok ? '알맞게 처리했어요' : '이렇게 처리해요', `${acts.find(a => a.k === p.ans).t}: ${p.why}`);
      i++; nextBtn(f, i < posts.length ? '다음 글' : '감시 마치기', next);
    };
    const t = ring(rr, sec, () => finish(null));
    card.querySelectorAll('.reply').forEach(b => b.onclick = () => finish(b.dataset.k));
  };
  next();
}

function electionDay(el, done, ctx) {
  const P = [{ k: 'univ', t: '보통' }, { k: 'eq', t: '평등' }, { k: 'dir', t: '직접' }, { k: 'sec', t: '비밀' }, { k: 'free', t: '자유' }];
  const line = pickLv([
    { id: 'd1', who: '민서', say: '저 지난주에 전학 왔는데, 투표 못 하죠?', ans: 'univ', why: '보통선거: 자격이 있으면 누구나 투표해요. 투표용지를 드려요.' },
    { id: 'd2', who: '건우', say: '제 친구 것까지 제가 대신 찍어 줄게요.', ans: 'dir', why: '직접선거: 투표는 본인이 직접 해요. 친구가 직접 와야 해요.' },
    { id: 'd3', who: '서아', say: '아까 투표했는데 한 장 더 주세요. 한 번 더 할래요.', ans: 'eq', why: '평등선거: 누구나 한 표, 같은 무게예요. 명부에 이미 표시돼 있어요.' },
    { id: 'd4', who: '태오', say: '(기표소 가림막 틈으로 친구가 누굴 찍는지 보고 있어요)', ans: 'sec', why: '비밀선거: 누구를 찍었는지 남이 볼 수 없어야 해요. 떨어져 달라고 안내해요.' },
    { id: 'd5', who: '하윤', say: '동아리 선배가 2번 안 찍으면 동아리에서 뺀대요...', ans: 'free', why: '자유선거: 투표는 강요받지 않아요. 선관위 선생님께 알리고 하윤이가 마음대로 찍게 해요.' },
    { id: 'd6', who: '도윤', say: '투표하고 인증샷 찍어서 반 단톡에 올리래요.', ans: 'sec', why: '비밀선거: 누구를 찍었는지 보여 줄 필요도, 보여 달라고 할 권리도 없어요.', lv: 'mh' },
  ]);
  // 투표지: 1번 한별, 2번 바다, 3번 누리. mark: 0,1,2 = 그 칸에 도장 / two / line / blank / name
  const ballots = shuffle(pickLv([
    { mark: 1 }, { mark: 0 }, { mark: 1 }, { mark: 2 }, { mark: 'two' }, { mark: 1 }, { mark: 0 }, { mark: 'blank' },
    { mark: 'line', lv: 'mh' }, { mark: 2, lv: 'mh' }, { mark: 'name', lv: 'h' }, { mark: 1, lv: 'h' },
  ]));
  const why = { two: '두 칸에 찍었어요. 누구를 뽑았는지 알 수 없어 무효예요.', line: '도장이 두 칸에 걸쳐 있어 누구인지 알 수 없어요. 무효예요.', blank: '아무 칸에도 찍지 않았어요. 무효예요.', name: '투표지에 글씨를 써서 누가 썼는지 드러날 수 있어요. 무효예요.' };
  const names = ['1번 한별', '2번 바다', '3번 누리'];
  let score = 0; const wrong = [];
  const total = line.length + ballots.length;
  el.innerHTML = `<div id="part"></div><div class="fbz" role="status" aria-live="polite"></div>`;
  const part = el.querySelector('#part'), f = el.querySelector('.fbz');

  // 1부: 투표소
  let qi = 0;
  const booth = () => {
    f.innerHTML = '';
    if (qi >= line.length) return countStart();
    const v = line[qi];
    part.innerHTML = `<p class="q">투표소 책상 <small>${qi + 1} / ${line.length}</small></p>
      <div class="queue" aria-hidden="true">${line.slice(qi).map((x, k) => `<span class="voter${k === 0 ? ' now' : ''}">${esc(x.who.slice(0, 1))}</span>`).join('')}<span class="desk-tag">선관위</span></div>
      <div class="op-say"><b>${esc(v.who)}</b><p>${esc(v.say)}</p></div><p class="hint">어떤 선거 원칙과 관련 있나요?</p>
      <div class="chips">${P.map(p => `<button class="chip pr" data-k="${p.k}">${p.t}</button>`).join('')}</div>`;
    part.querySelectorAll('.pr').forEach(b => b.onclick = () => {
      part.querySelectorAll('.pr').forEach(x => x.disabled = true);
      const ok = b.dataset.k === v.ans; ok ? score++ : wrong.push(v.id); b.classList.add('mine'); buzz(ok);
      part.querySelector(`.pr[data-k="${v.ans}"]`).classList.add('right');
      f.innerHTML = explain(ok, ok ? '원칙대로 처리했어요' : '이 원칙이에요', v.why);
      qi++; nextBtn(f, qi < line.length ? '다음 친구' : '투표 마감, 개표 시작', booth);
    });
  };

  // 2부: 개표
  let bi = 0; const tally = [0, 0, 0], bad = { n: 0 };
  const countStart = () => {
    part.innerHTML = `<p class="q">개표 <small id="bc"></small></p><p class="hint">가상 선관위 규칙: 한 칸에만 도장이 있으면 유효, 그 밖에는 무효예요.</p>
      <div class="split wide"><div><div id="bl"></div><div class="opts"><button class="btn reply" data-v="1">유효</button><button class="btn reply" data-v="0">무효</button></div></div>
      <aside class="side"><div class="tally" id="ty">${names.map((n, k) => `<div class="tbar"><span>${n}</span><i><b data-k="${k}"></b></i><em data-k="${k}">0</em></div>`).join('')}<div class="tbar bad"><span>무효</span><i><b data-k="x"></b></i><em data-k="x">0</em></div></div></aside></div>`;
    part.querySelectorAll('[data-v]').forEach(b => b.onclick = () => judge(b.dataset.v === '1'));
    showBallot();
  };
  const showBallot = () => {
    f.innerHTML = '';
    const b = ballots[bi], m = b.mark;
    part.querySelector('#bc').textContent = `${bi + 1} / ${ballots.length}`;
    part.querySelector('#bl').innerHTML = `<div class="ballot unfold" role="img" aria-label="투표지 ${bi + 1}"><p class="b-top">가상중 학생회장 투표지</p>${names.map((n, k) => `<div class="brow"><span>${n}</span><i class="bx">${m === k || (m === 'two' && k < 2) ? '<b class="mk">기표</b>' : ''}${m === 'line' && k === 0 ? '<b class="mk edge">기표</b>' : ''}</i></div>`).join('')}${m === 'name' ? '<p class="scrib">누리 화이팅!</p>' : ''}</div>`;
    part.querySelectorAll('[data-v]').forEach(x => x.disabled = false);
  };
  const judge = said => {
    const b = ballots[bi], m = b.mark, valid = typeof m === 'number';
    part.querySelectorAll('[data-v]').forEach(x => x.disabled = true);
    const ok = said === valid; ok ? score++ : wrong.push('b-' + m); buzz(ok);
    const k = valid ? m : 'x'; if (valid) tally[m]++; else bad.n++;
    const max = Math.max(...tally, bad.n, 1);
    part.querySelectorAll('.tbar b').forEach(x => { const v = x.dataset.k === 'x' ? bad.n : tally[+x.dataset.k]; x.style.transform = `scaleX(${v / max})`; });
    part.querySelector(`.tally em[data-k="${k}"]`).textContent = valid ? tally[m] : bad.n;
    f.innerHTML = explain(ok, valid ? `유효: ${names[m]}` : '무효표', valid ? '한 칸에만 도장이 있어요.' : why[m]);
    bi++; nextBtn(f, bi < ballots.length ? '다음 투표지' : '결과 발표', bi < ballots.length ? showBallot : announce);
  };
  const announce = () => {
    const top = Math.max(...tally), win = tally.map((v, k) => v === top ? names[k] : null).filter(Boolean);
    const trust = ctx.state.trust ?? 70;
    const pts = score / total * 60 + trust * 0.4;
    const g = pts >= 85 ? { grade: 'S', title: '공정한 선거 지킴이' } : pts >= 70 ? { grade: 'A', title: '꼼꼼한 선관위원' } : pts >= 50 ? { grade: 'B', title: '아슬아슬한 선거' } : { grade: 'C', title: '다시 치를 선거' };
    part.innerHTML = `<div class="result-board"><p class="b-top">당선 발표</p><p class="winner">${win.length > 1 ? '동점: ' + win.map(esc).join(', ') : esc(win[0]) + ' 당선'}</p><p class="hint">유효 ${tally.reduce((a, b) => a + b, 0)}표, 무효 ${bad.n}표, 선거 신뢰도 ${trust}</p></div>`;
    f.innerHTML = explain(g.grade === 'S' || g.grade === 'A', g.title, '원칙을 지킨 투표소와 정확한 개표가 있어야 결과를 모두가 믿을 수 있어요.' + (lv() === 'h' ? ' 실제 선거는 만 18세부터 투표할 수 있어요.' : ''));
    nextBtn(f, '결말 보기', () => done(Object.assign({ score, max: total, wrong, summary: `투표소와 개표 ${score} / ${total}` }, g)));
  };
  booth();
}
