// 장애인식개선관: 나는 「모두의 축제」 준비위원. 축제까지 3주 동안 네 스테이지(말, 길, 규칙, 소통)를 지나요. 넷을 다 통과해야 배지예요.
// 모든 인물, 학교, 가게는 가상입니다.
// 근거: 보건복지부·한국장애인개발원 장애인 인식개선 교육 자료(유형별 에티켓), 장애인복지법 제40조(보조견),
//       장애인차별금지법 제4조 제1항 제3호(정당한 편의 제공 거부도 차별), 한국수화언어법 제1조, 국제패럴림픽위원회 보치아 소개(BC3 홈통과 도우미).
HALLS.push({
  id: 'disability', title: '함께 걷는 길', topic: '장애인식개선', color: '#14b8a6', cs: '#0f766e', mark: '길',
  genre: '모두의 축제 준비위원회: 4스테이지 10라운드 (말, 길, 규칙, 소통)',
  summary: '「모두의 축제」 준비위원이 되어 3주 동안 안내문, 축제장 길, 경기 규칙, 축제 날 소통을 바꿔요. 쉬운 글 고치기, 편의시설 배치, 보치아, 그림판 주문 부스까지.',
  concept: { e: '나는 우리 학교 「모두의 축제」 준비위원이에요', m: '나는 「모두의 축제」 준비위원회 위원이에요', h: '나는 「모두의 축제」 준비위원회 위원이에요' },
  story: {
    e: '축제까지 3주! 휠체어를 타는 서윤, 앞이 보이지 않는 도현, 소리를 듣기 어려운 하린이와 우리 반 모두가 함께 즐길 축제를 준비해요. 스테이지 네 개를 통과하면 준비 수첩에 도장 네 개가 찍히고 배지를 받아요.',
    m: '축제까지 3주. 휠체어를 타는 서윤, 앞이 보이지 않는 도현, 소리를 듣기 어려운 하린이, 그리고 축제에 올 모든 손님이 함께 즐길 축제를 준비해요. 스테이지 네 개를 모두 통과하면 준비 수첩에 도장 네 개가 찍히고 배지를 받아요.',
    h: '축제까지 3주. 휠체어를 타는 서윤, 앞이 보이지 않는 도현, 소리를 듣기 어려운 하린이, 그리고 축제에 올 모든 손님이 함께 즐길 축제를 준비해요. 스테이지 네 개를 모두 통과하면 준비 수첩에 도장 네 개가 찍히고 배지를 받아요. 장애인차별금지법의 "정당한 편의" 이야기도 나와요.',
  },
  go: '스테이지 1 시작',
  questPass: 0.6,
  questArt: id => disQuestArt(id),
  quest: [
    { id: 'q1', tag: '말', day: 'D-21', art: 'q1', title: '첫 회의: 안내문 만들기', what: '상처 주는 말을 고치고, 축제 안내문을 쉬운 글로 바꿔요',
      story: '준비위원회 첫 회의예요. 축제 안내문 초안을 받았어요. 누구나 읽고 기분 상하지 않는 안내문으로 고쳐요.',
      clear: '첫 도장! 말과 글이 바뀌었으니 이제 축제장 길을 살피러 가요.',
      cards: [
        { t: '바른 말 쓰기', b: { e: '"장애우" 말고 "장애인", "정상인" 말고 "비장애인"이라고 해요. 장애를 빗대어 놀리는 말도 쓰지 않아요.', m: '"장애우" 말고 "장애인", "정상인" 말고 "비장애인"이라고 해요. "벙어리장갑", "결정 장애"처럼 장애를 빗댄 말도 바꿔 써요.' } },
        { t: '쉬운 글', b: { e: '한 문장에 한 가지만, 쉬운 낱말로, 짧게 써요. 그림을 함께 넣으면 더 잘 읽혀요.', m: '한 문장에 한 가지 내용, 쉬운 낱말, 짧은 문장, 그림을 함께 쓰면 발달장애가 있는 사람, 어린이, 한국어를 배우는 사람 모두 잘 읽어요.' } },
      ], rounds: ['words', 'poster'] },
    { id: 'q2', tag: '길', day: 'D-14', art: 'q2', title: '축제장 길과 공간 고치기', what: '막힌 곳을 찾고, 배치도에 편의시설을 놓고, 동네 길의 장벽을 치워요',
      story: '축제장을 둘러봐요. 누군가는 들어오지도, 보지도, 듣지도 못하는 곳이 있어요. 찾아서 고치고, 홍보 전단을 돌리러 동네 길에도 나가요.',
      clear: '두 번째 도장! 축제장 길이 모두에게 열렸어요.',
      cards: [
        { t: '장애는 환경에서 커져요', b: '계단뿐인 입구, 자막 없는 방송처럼 막힌 환경이 장애를 더 크게 만들어요. 환경을 바꾸면 모두가 함께할 수 있어요.' },
        { t: '모두를 위한 디자인', b: { e: '처음부터 누구나 쓰기 쉽게 만들어요. 경사로는 휠체어, 유모차, 짐수레 모두에게 편해요.', m: '처음부터 누구나 쓰기 쉽게 만드는 것을 유니버설 디자인이라고 해요. 경사로는 휠체어, 유모차, 짐수레 모두에게 편해요.' } },
      ], rounds: ['hunt', 'build', 'clear'] },
    { id: 'q3', tag: '규칙', day: 'D-7', art: 'q3', title: '반 대항 경기 규칙 만들기', what: '모두가 뛰는 작전을 짜고, 보치아를 함께 하고, 응원석의 말을 지켜요',
      story: '축제에서 반 대항 경기를 해요. 누구도 빠지지 않고 선수로 뛰도록 규칙을 함께 만들어요.',
      clear: '세 번째 도장! 모두가 선수인 경기를 만들었어요.',
      cards: [
        { t: '함께 만드는 규칙', b: '빼 주는 것은 배려가 아니라 배제예요. 규칙과 방법을 바꿔 모두가 선수로 뛰게 해요.' },
        { t: '먼저 묻고 도와요', b: '도움이 필요해 보여도 "도와줄까?" 하고 먼저 물어요. 어떻게 할지는 본인이 정해요. 괜찮다고 하면 존중해요.' },
      ], rounds: ['relay', 'boccia', 'pop'] },
    { id: 'q4', tag: '소통', day: '축제 날', art: 'q4', title: '축제 날 먹거리 부스', what: '여러 방법으로 말하는 손님의 주문을 받고, 축제 날 순간마다 정해요',
      story: '드디어 축제 날! 우리 반 먹거리 부스를 맡았어요. 그림판, 글, 말로 주문하는 손님 모두에게 맞는 방법으로 소통해요.',
      clear: '네 번째 도장! 3주 동안 모두의 축제를 만들어 냈어요.',
      cards: [
        { t: '본인에게 직접', b: '옆 사람 말고 본인에게 말을 걸어요. 말이 느리거나, 그림판이나 글로 말하면 끝까지 기다려요.' },
        { t: { e: '여러 가지 말하는 방법', m: '여러 가지 소통 방법', h: '정당한 편의' }, b: { e: '수어, 글, 그림판, 자막으로도 말을 주고받아요. 그 사람에게 맞는 방법을 함께 찾아요.', m: '수어, 필담(글), 그림 의사소통판, 자막, 음성 안내처럼 방법은 여러 가지예요. 본인에게 맞는 방법을 물어봐요.', h: '장애인차별금지법은 장애인이 똑같이 참여하는 데 필요한 시설, 도구, 서비스(정당한 편의)를 정당한 이유 없이 주지 않는 것도 차별로 봐요.' } },
      ], rounds: ['order', 'decide'] },
  ],
  badge: '길 여는 사람',
  help: ['naapd', '1388', 'wee'],
  cards: [
    { t: '장애는 환경에서 커져요', b: '계단뿐인 입구, 자막 없는 방송처럼 막힌 환경이 장애를 더 크게 만들어요. 환경을 바꾸면 모두가 함께할 수 있어요.' },
    { t: '먼저 묻고 도와요', b: '도움이 필요해 보여도 "도와줄까?" 하고 먼저 물어요. 원하는 방법으로 돕고, 괜찮다고 하면 존중해요.' },
    { t: '바른 말 쓰기', b: { e: '"장애우" 말고 "장애인", "정상인" 말고 "비장애인"이라고 해요. 다르게 걷는 것은 이상한 것이 아니에요.', m: '"장애우" 말고 "장애인", "정상인" 말고 "비장애인"이라고 해요. "벙어리 냉가슴", "눈먼 돈"처럼 장애를 빗댄 말도 쓰지 않아요.' } },
    { t: '함께 만드는 규칙', b: '빼 주는 것은 배려가 아니라 배제예요. 규칙과 방법을 바꿔 모두가 선수로 뛰게 해요.' },
  ],
  stages: [
    { id: 'words', label: '말 고치기', title: '회의실 말 고치기', what: '회의 중에 나온 문장에서 상처가 되는 낱말을 찾아 누르고, 알맞은 말로 바꿔요.',
      run(el, done, ctx) { disabilityWords(el, done, ctx); } },
    { id: 'poster', label: '쉬운 안내문', title: '축제 안내문을 쉬운 글로', what: '쉬운 글 카드를 골라 어려운 줄에 붙이고, 읽기 쉽게 꾸며요. 어려운 말, 낮추는 말 카드는 붙이지 않아요.',
      run(el, done, ctx) { disabilityPoster(el, done, ctx); } },
    { id: 'hunt', label: '축제장 돋보기', title: '축제장 돋보기', what: '학교 축제장에서 함께 즐기지 못하게 막는 곳을 시간 안에 찾아 눌러요.',
      run(el, done, ctx) { disabilityHunt(el, done, ctx); } },
    { id: 'build', label: '배치도', title: '축제장 배치도 고치기', what: '도구 상자에서 편의시설을 골라 막힌 곳에 놓아요. 예산 코인을 아껴 써요.',
      run(el, done, ctx) { disabilityBuild(el, done, ctx); } },
    { id: 'clear', label: '장벽 치우기', title: '동네 길의 장벽 치우기', what: '떨어지는 카드 가운데 장벽과 차별 행동만 맞혀 치우고, 모두에게 편한 시설과 배려는 그냥 보내요.',
      run(el, done, ctx) { disabilityClear(el, done, ctx); } },
    { id: 'relay', label: '작전판', title: '반 대항 이어달리기 작전판', what: '규칙 카드 3장을 골라 모두가 뛰는 경기를 만들어요.',
      run(el, done, ctx) { disabilityRelay(el, done, ctx); } },
    { id: 'boccia', label: '보치아', title: '모두의 보치아', what: '힘 막대를 보고 때 맞춰 공을 굴리고, 홈통 도우미가 되어 선수가 말한 대로 홈통을 맞춰요.',
      run(el, done, ctx) { disabilityBoccia(el, done, ctx); } },
    { id: 'pop', label: '응원석', title: '응원석 말 잡기', what: '떠오르는 말풍선 가운데 편견이 담긴 말만 시간 안에 눌러 막아요. 좋은 응원을 누르면 기회가 줄어요.',
      run(el, done, ctx) { disabilityPop(el, done, ctx); } },
    { id: 'order', label: '주문 부스', title: '먹거리 부스 주문 받기', what: '그림판, 글, 말로 주문하는 손님에게 맞는 방법으로 묻고, 주문대로 쟁반을 채워 건네요.',
      run(el, done, ctx) { disabilityOrder(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 축제 주간', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, DISABILITY_DC); } },
  ],
  reflect: {
    e: '축제 준비에서 내가 고친 것 하나를 골라요. 그것을 고치니 누가 무엇을 새로 할 수 있게 됐는지 써 보세요.',
    m: '오늘 고친 장벽 하나를 골라, 그 장벽이 장애가 있는 친구와 없는 친구 모두에게 어떤 차이를 만드는지 써 보세요.',
    h: '장애를 "개인의 문제"가 아니라 "환경과 관계의 문제"로 볼 때 달라지는 점을 오늘 체험을 예로 들어 써 보세요.',
  },
});

function disabilityWords(el, done) {
  const S2 = pickLv([
    { k: 'have', w: ['서윤이는', '장애를 앓고 있어'], bad: 1, o: [{ t: '장애가 있어', ok: true }, { t: '장애로 고생해', ok: false }, { t: '불쌍해', ok: false }], why: '장애는 앓는 병이 아니에요. "장애가 있다"고 말해요' },
    { k: 'non', w: ['장애인과', '정상인이', '함께 달렸다'], bad: 1, o: [{ t: '비장애인이', ok: true }, { t: '일반인이', ok: false }, { t: '보통 사람이', ok: false }], why: '"정상"의 반대는 "비정상"이 돼요. "비장애인"이라고 해요' },
    { k: 'met', w: ['겨울엔', '벙어리장갑이', '따뜻해'], bad: 1, o: [{ t: '손모아장갑이', ok: true }, { t: '말없는장갑이', ok: false }, { t: '그냥장갑이', ok: false }], why: '말을 못 하는 사람을 낮춰 부르던 말이 들어 있어요' },
    { k: 'met', w: ['너무 많아서', '결정 장애가 왔어'], bad: 1, o: [{ t: '고르기가 어려워', ok: true }, { t: '결정 바보가 됐어', ok: false }, { t: '결정 장애인 됐어', ok: false }], why: '"장애"를 부족하다는 뜻으로 쓰면 장애가 있는 사람을 낮춰요', lv: 'mh' },
    { k: 'met', w: ['그 기사는', '외눈박이 시선으로', '쓰였다'], bad: 1, o: [{ t: '한쪽으로 치우친 시선으로', ok: true }, { t: '눈 하나로', ok: false }, { t: '애꾸눈 시선으로', ok: false }], why: '신체 특징을 "치우침"의 비유로 쓰지 않아요', lv: 'h' },
  ]);
  const speak = ['#a855f7', '#0ea5e9', '#f97316', '#22c55e', '#ef4444'];
  let i = 0, score = 0; const wrong = [], missK = new Set();
  const F = typeof dsOn === 'function' && dsOn() ? dsWordsFrame(el, elDots(S2.length)) : elFrame(el, `<div class="el-fit d-talk">
      <div class="d-sp" id="sp"></div><div class="d-bub" id="bub"></div><div class="d-reps" id="rep"></div>
    </div>`, elDots(S2.length));
  const show = () => {
    const s = S2[i]; let miss = 0;
    el.querySelector('#sp').innerHTML = person(speak[i % speak.length]);
    const bub = el.querySelector('#bub'), rep = el.querySelector('#rep'); rep.innerHTML = '';
    bub.innerHTML = s.w.map((w, k) => `<button class="d-word" data-k="${k}">${esc(w)}</button>`).join(' ');
    F.act.innerHTML = ''; F.say('상처가 되는 낱말을 눌러요');
    bub.querySelectorAll('.d-word').forEach(b => b.onclick = () => {
      if (+b.dataset.k !== s.bad) { miss++; b.classList.add('nope'); b.disabled = true; F.say('그 낱말은 괜찮아요. 다른 낱말을 찾아봐요', false); return; }
      b.classList.add('found'); bub.querySelectorAll('.d-word').forEach(x => x.disabled = true);
      F.say('무엇으로 바꿀까요?');
      rep.innerHTML = shuffle(s.o).map(o => `<button class="d-rep" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
      rep.querySelectorAll('.d-rep').forEach(r => r.onclick = () => {
        const o = s.o.find(z => z.t === r.dataset.t), ok = o.ok && miss === 0;
        rep.querySelectorAll('.d-rep').forEach(x => { x.disabled = true; if (s.o.find(z => z.t === x.dataset.t).ok) x.classList.add('right'); });
        if (!o.ok) r.classList.add('miss');
        b.textContent = s.o.find(z => z.ok).t; b.classList.add('fixedw');
        ok ? score++ : (wrong.push('w' + (i + 1)), missK.add(s.k)); buzz(o.ok); elFill(F, i + 1);
        F.say(s.why, o.ok);
        const nx = () => { i++; i < S2.length ? show() : end(); };
        if (o.ok) later(el, 1700, nx); else F.button(i + 1 < S2.length ? '다음 문장' : '정리 보기', nx);
      });
    });
  };
  const end = () => {
    F.act.innerHTML = ''; F.say('');
    keyCard(F, {
      title: '존중하는 말',
      points: [
        { i: '장애가 "있다"', t: '장애는 앓는 병이 아니에요', miss: missK.has('have') },
        { i: '비장애인', t: '"정상인", "일반인" 대신 써요', miss: missK.has('non') },
        { i: '비유로 쓰지 않기', t: '벙어리, 결정 장애, 외눈박이처럼 낮추는 비유를 바꿔요', miss: missK.has('met') },
      ],
      note: `바로 고친 문장 ${score} / ${S2.length}`, next: '안내문 고치러 가기',
    }, () => done({ score, max: S2.length, wrong, skipEnd: true }));
  };
  show();
}

function disabilityRelay(el, done) {
  const cards = pickLv([
    { id: 'len', t: '구간 거리를 다르게, 각자 맞는 구간 고르기', p: 30, f: 10, j: 10, good: true },
    { id: 'touch', t: '바통 대신 손바닥 터치도 인정', p: 15, f: 10, j: 5, good: true },
    { id: 'sig', t: '출발 신호를 소리와 깃발로 함께', p: 15, f: 10, j: 0, good: true, lv: 'mh' },
    { id: 'out', t: '서윤이는 응원만 맡기', p: -40, f: -10, j: -10, good: false, why: '빼 주는 건 배려가 아니라 배제예요' },
    { id: 'win', t: '휠체어 친구 팀은 무조건 1등', p: 5, f: -30, j: -15, good: false, why: '결과를 정해 주면 특혜가 되고 재미도 사라져요' },
    { id: 'name', t: '팀 이름은 반장이 혼자 정하기', p: -5, f: -5, j: 0, good: false, why: '경기 규칙과 상관없고, 함께 정하는 게 좋아요' },
    { id: 'try', t: '연습 때 서로의 구간을 한 번씩 뛰어 보기', p: 10, f: 5, j: 15, good: true, lv: 'e' },
  ]);
  const pick = 3, on = new Set(), runners = [['서윤', '#14b8a6'], ['도현', '#f59e0b'], ['하린', '#ef4444'], ['나', '#3d7bff']];
  const trH = `<div class="d-track" id="tr">${runners.map(([n, c], k) => `<span class="d-lane" style="--k:${k}"><i class="d-run" style="--pc:${c}">${n.slice(0, 1)}</i></span>`).join('')}<i class="d-fin"></i></div>`;
  const rcH = `<div class="d-cards">${shuffle(cards).map(c => `<button class="d-rc" aria-pressed="false" data-id="${c.id}">${esc(c.t)}</button>`).join('')}</div>`;
  const rlL = `<span class="r-mini"><i>참여</i><b><u id="mp"></u></b></span><span class="r-mini b"><i>공정</i><b><u id="mf"></u></b></span><span class="r-mini c"><i>재미</i><b><u id="mj"></u></b></span>`;
  const F = typeof dsOn === 'function' && dsOn() ? dsRelayFrame(el, trH, rcH, rlL) : elFrame(el, `<div class="el-fit d-field">${trH}${rcH}</div>`, rlL);
  let P = 40, Fa = 50, J = 50;
  const clamp = v => Math.max(0, Math.min(100, v));
  const calc = () => {
    P = 40; Fa = 50; J = 50; on.forEach(id => { const c = cards.find(z => z.id === id); P += c.p; Fa += c.f; J += c.j; });
    P = clamp(P); Fa = clamp(Fa); J = clamp(J);
    el.querySelector('#mp').style.width = P + '%'; el.querySelector('#mf').style.width = Fa + '%'; el.querySelector('#mj').style.width = J + '%';
    F.say(on.size < pick ? `규칙 카드를 ${pick - on.size}장 더 골라요` : '이 작전으로 경기를 시작해요');
    if (on.size === pick) F.button('경기 시작', start); else F.act.innerHTML = '';
  };
  el.querySelectorAll('.d-rc').forEach(b => b.onclick = () => {
    const id = b.dataset.id;
    if (on.has(id)) on.delete(id); else { if (on.size >= pick) return; on.add(id); }
    b.setAttribute('aria-pressed', on.has(id)); calc();
  });
  const start = () => {
    F.act.innerHTML = ''; el.querySelectorAll('.d-rc').forEach(b => b.disabled = true);
    const chosen = cards.filter(c => on.has(c.id)), good = chosen.filter(c => c.good).length, bad = chosen.filter(c => !c.good);
    el.querySelectorAll('.d-rc').forEach(b => { const c = cards.find(z => z.id === b.dataset.id); if (on.has(c.id)) b.classList.add(c.good ? 'right' : 'miss'); });
    const tr = el.querySelector('#tr'); tr.classList.add('run'); if (on.has('out')) tr.classList.add('left-out');
    F.say(bad.length ? bad[0].why : '모두가 자기 자리에서 뛰었어요', !bad.length);
    later(el, 1700, () => {
      const sum = P + Fa + J;
      const g = sum >= 230 ? { grade: 'S', title: '모두가 뛴 경기' } : sum >= 190 ? { grade: 'A', title: '거의 모두의 경기' } : sum >= 150 ? { grade: 'B', title: '누군가 빠진 경기' } : { grade: 'C', title: '다시 짤 작전' };
      F.say('');
      const pts = [
        { i: '빼지 않기', t: '응원만 맡기는 건 배제예요. 모두 뛰게 해요', miss: on.has('out') },
        { i: '같은 기회', t: '거리, 넘겨주기, 신호를 바꿔 누구나 참여해요', miss: good < pick },
        { i: '결과는 공정하게', t: '1등을 정해 주지 않고 실력으로 겨뤄요', miss: on.has('win') },
      ];
      if (lv() !== 'e') pts.push({ i: '유니버설 디자인', t: '처음부터 모두를 생각해 규칙을 만들어요' });
      caseWave(F, { title: '경기 날', skin: 'chat', say: '경기 날 생긴 일이에요. 모두가 즐기는 쪽을 골라요', cases: DIS_RELAY_CASES }, w => {
        F.say('');
        keyCard(F, { title: `${g.title}`, points: pts, four: pts.length === 4, note: `참여 ${P} · 공정 ${Fa} · 재미 ${J} · 경기 날 ${w.score} / ${w.max}`, next: '보치아 하러 가기' },
          () => done(Object.assign({ score: good + w.score, max: pick + w.max, wrong: bad.map(c => 'card-' + c.id).concat(w.wrong), skipEnd: true, summary: `참여 ${P}, 공정 ${Fa}, 재미 ${J}` }, g)));
      });
    });
  };
  calc();
}

// ---- 라운드를 늘린 부분: 응원석 말 잡기, 축제장 돋보기, 결정의 순간 ----
function disabilityPop(el, done, ctx) {
  (typeof dsOn === 'function' && dsOn() ? dsPopRound : popRush)(el, done, ctx, {
    cls: 'pr-dis', labs: ['막은 말', '지나간 좋은 말'], pop: '막았다!',
    deco: `<svg class="pr-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="250" fill="#ccfbf1"/><path d="M0 170h400v80H0z" fill="#86efac"/><path d="M0 170h400" stroke="#15803d" stroke-width="3"/><path d="M20 210h360" stroke="#fff" stroke-width="4" stroke-dasharray="14 10"/><g fill="#99f6e4" stroke="#1f1b4d" stroke-width="2"><rect x="0" y="20" width="400" height="22"/><rect x="0" y="60" width="400" height="22"/><rect x="0" y="100" width="400" height="22"/></g></svg>`,
    items: [
      { who: '관중석', t: '장애우들도 이어달리기 나왔네', hit: true, tag: 'name', why: '"장애우" 대신 "장애인"이라고 말해요' },
      { who: '관중석', t: '정상인 팀이 당연히 이기겠지', hit: true, tag: 'name', why: '"정상인" 대신 "비장애인"이라고 말해요' },
      { who: '관중석', t: '휠체어 타는데 무슨 달리기야', hit: true, tag: 'bias', why: '할 수 없을 거라 단정하는 것은 편견이에요' },
      { who: '관중석', t: '앞이 안 보이는데 불쌍하다', hit: true, tag: 'bias', why: '불쌍하게 보는 것도 편견이에요. 함께 응원해요' },
      { who: '관중석', t: '쟤네 반은 벙어리 냉가슴이네', hit: true, tag: 'meta', why: '장애를 빗댄 말은 쓰지 않아요', lv: 'mh' },
      { who: '관중석', t: '눈먼 돈 생긴 것처럼 신났네', hit: true, tag: 'meta', why: '장애를 빗댄 말은 쓰지 않아요', lv: 'mh' },
      { who: '관중석', t: '쟤는 왜 저렇게 걸어? 이상해', hit: true, tag: 'bias', why: '다르게 걷는 것은 이상한 것이 아니에요', lv: 'e' },
      { who: '친구', t: '서윤아 파이팅! 바퀴 소리 멋지다', hit: false, why: '함께 응원하는 좋은 말이에요' },
      { who: '친구', t: '도와줄까? 먼저 물어보자', hit: false, why: '도움은 먼저 묻는 것이 좋아요' },
      { who: '친구', t: '수어로 응원하는 법 배워 왔어', hit: false, why: '모두에게 닿는 응원이에요' },
      { who: '친구', t: '같이 뛸 수 있게 규칙 바꾸자', hit: false, why: '모두가 참여하는 방법을 찾는 말이에요' },
      { who: '친구', t: '전광판에 자막도 켜 주세요', hit: false, why: '소리를 듣기 어려운 친구도 함께 볼 수 있어요', lv: 'mh' },
    ],
    life: { e: 5.5, m: 4.5, h: 3.8 }, gap: { e: 1.8, m: 1.5, h: 1.3 },
    title: '응원석 말 잡기',
    intro: '축제 반 대항 경기 응원석에서 말풍선이 떠올라요. 편견이나 차별이 담긴 말은 사라지기 전에 눌러 막고, 좋은 응원은 그냥 둬요. 좋은 말을 누르거나 나쁜 말을 놓치면 기회가 줄어요.',
    say: '편견이 담긴 말만 눌러 막아요',
    key: {
      title: '응원석에서 막은 말',
      points: [
        { i: '바른 이름', t: '"장애우", "정상인" 대신 "장애인", "비장애인"', miss: 'name' },
        { i: '편견', t: '할 수 없다고 단정하거나 불쌍하게 보는 것도 편견이에요', miss: 'bias' },
        { i: '빗댄 말', t: '"벙어리 냉가슴", "눈먼 돈"처럼 장애를 빗댄 말은 쓰지 않아요', miss: 'meta', lv: 'mh' },
        { i: '좋은 응원', t: '먼저 묻고, 모두에게 닿는 방법으로 함께 응원해요' },
      ],
    },
    next: '다음으로',
  });
}

function disabilityHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#e0f2fe"/><rect y="168" width="400" height="82" fill="#d6d3d1"/><path d="M0 168h400" stroke="#78716c" stroke-width="3"/>
    <path d="M0 6l40 14 40-14 40 14 40-14 40 14 40-14 40 14 40-14 40 14 40-14" fill="none" stroke="#f472b6" stroke-width="2.5"/>
    <g fill="#facc15" stroke="${K}" stroke-width="1.5"><path d="M20 10l8 10h-16z"/><path d="M100 10l8 10h-16z"/><path d="M180 10l8 10h-16z"/><path d="M260 10l8 10h-16z"/><path d="M340 10l8 10h-16z"/></g>
    <rect x="132" y="232" width="168" height="10" fill="#fde047" stroke="${K}" stroke-width="2"/>`;
  const O = [
    { id: 'stair', x: 14, y: 70, w: 128, h: 100, label: '공연 무대와 계단', art: `<g><rect x="30" y="74" width="110" height="64" rx="4" fill="#a78bfa" stroke="${K}" stroke-width="3"/><text x="85" y="104" text-anchor="middle" font-family="Jua" font-size="14" fill="#fff">축제 무대</text>
      <path d="M14 168h16v-10h-8v-10h8v-10" fill="#e7e5e4" stroke="${K}" stroke-width="2.5"/><path d="M30 138h-16v30" fill="none" stroke="${K}" stroke-width="2.5"/><text x="10" y="132" font-family="Jua" font-size="8" fill="${K}">계단뿐</text></g>` },
    { id: 'block', x: 150, y: 186, w: 104, h: 60, label: '점자블록 위 자전거', art: `<g><rect x="150" y="216" width="104" height="14" fill="#fde047" stroke="${K}" stroke-width="2"/><path d="M158 223h88" stroke="#ca8a04" stroke-width="2" stroke-dasharray="4 4"/>
      <circle cx="176" cy="222" r="14" fill="none" stroke="${K}" stroke-width="3"/><circle cx="224" cy="222" r="14" fill="none" stroke="${K}" stroke-width="3"/><path d="M176 222l18-22h22l8 22M194 200l-4-8h-8M212 200l4-8" fill="none" stroke="#ef4444" stroke-width="3"/></g>` },
    { id: 'small', x: 262, y: 28, w: 64, h: 62, label: '작은 글씨 안내판', art: huSign(262, 28, 64, 62, '#fff', [['공연 순서', 7], ['1. 밴드 2. 댄스 3. 합창', 4.5], ['4. 마술 5. 연극', 4.5], ['※ 글씨만 있음', 5, '#94a3b8']]) },
    { id: 'sound', x: 334, y: 26, w: 60, h: 70, label: '안내 방송 스피커와 화면', art: `<g><rect x="338" y="30" width="52" height="34" rx="4" fill="#1e293b" stroke="${K}" stroke-width="2.5"/><text x="364" y="51" text-anchor="middle" font-family="Jua" font-size="8" fill="#94a3b8">자막 없음</text>
      <path d="M350 70h12l10-8v28l-10-8h-12z" fill="#64748b" stroke="${K}" stroke-width="2"/><path d="M378 70q6 6 0 12M383 66q10 10 0 20" fill="none" stroke="${K}" stroke-width="2"/></g>` },
    { id: 'seat', x: 150, y: 100, w: 106, h: 66, label: '관람석 의자', art: `<g>${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${156 + c * 19}" y="${106 + r * 19}" width="15" height="15" rx="3" fill="#fb923c" stroke="${K}" stroke-width="1.8"/>`).join('')).join('')}<text x="203" y="100" text-anchor="middle" font-family="Jua" font-size="8" fill="${K}">관람석 (빈틈 없음)</text></g>` },
    { id: 'food', x: 264, y: 112, w: 72, h: 56, label: '먹거리 부스', art: huSign(264, 112, 72, 56, '#fef3c7', [['먹거리', 11], ['떡꼬치 · 주스', 8.5]], { center: true }) },
    { id: 'balloon', x: 344, y: 104, w: 48, h: 64, label: '풍선', art: `<g><path d="M360 136v32M376 134v34" stroke="${K}" stroke-width="1.5"/><ellipse cx="360" cy="122" rx="11" ry="14" fill="#f472b6" stroke="${K}" stroke-width="2"/><ellipse cx="378" cy="118" rx="11" ry="14" fill="#60a5fa" stroke="${K}" stroke-width="2"/></g>` },
    { id: 'tree', x: 40, y: 176, w: 66, h: 66, label: '나무', art: `<g><rect x="68" y="210" width="10" height="30" fill="#92400e" stroke="${K}" stroke-width="2"/><circle cx="73" cy="198" r="22" fill="#4ade80" stroke="${K}" stroke-width="2.5"/></g>` },
  ];
  const A = huArt('학교 축제장 그림', bg, O);
  const T = {
    stair: { n: '계단뿐인 무대', t: '경사로가 없으면 휠체어를 타는 친구는 무대에 오를 수 없어요.' },
    block: { n: '막힌 점자블록', t: '점자블록 위에 물건을 두면 흰지팡이로 걷는 친구의 길이 끊겨요.' },
    small: { n: '글씨만 작은 안내', t: '큰 글씨, 그림, 점자를 함께 쓰면 더 많은 사람이 읽어요.' },
    sound: { n: '소리로만 하는 안내', t: '자막이나 수어가 없으면 소리를 듣기 어려운 친구는 안내를 놓쳐요.' },
    seat: { n: '휠체어 자리 없음', t: '관람석에 휠체어가 들어갈 빈자리를 남겨 둬요.' },
  };
  hunt(el, done, ctx, Object.assign({
    scene: A.scene, spots: A.spots, targets: T, noteTitle: '장벽 노트',
    decoys: { food: '먹거리 부스는 문제가 없어요.', balloon: '풍선 장식은 괜찮아요.', tree: '나무 그늘은 쉬어 가기 좋아요.' },
    title: '축제장 돋보기: 함께 즐기지 못하게 막는 곳',
    intro: '학교 축제장에 누군가는 함께 즐기지 못하는 장벽 5곳이 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.',
    say: '함께 즐기지 못하게 막는 곳을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '배치도 고치러 가기',
  }, typeof dsOn === 'function' && dsOn() ? Object.assign({ cls: 'rp-hu', popNote: true }, dsHuntRound()) : {}));
}

const DISABILITY_DC = {
  scene: () => (typeof dsOn === 'function' && dsOn() && typeof dsDcScene === 'function') ? dsDcScene() : null,
  bg: '#ccfbf1', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
  meters: [{ id: 'join', label: '함께하기', color: '#14b8a6' }, { id: 'respect', label: '존중', color: '#8b5cf6' }, { id: 'change', label: '환경 바꾸기', color: '#f59e0b' }],
  nodes: {
    n1: { who: '서윤', c: '#14b8a6', next: 'n2', text: '축제 날, 휠체어를 타는 서윤이가 무대에서 노래하고 싶어 해요. 그런데 무대엔 계단뿐이에요.',
      choices: [
        { t: '학생회에 경사로를 놓거나 무대 앞 공연 자리를 만들자고 함께 제안한다', tag: 'good', fx: { change: 15, join: 10 }, res: '학생회가 경사로를 빌려 왔어요.', why: '문제는 서윤이가 아니라 계단뿐인 무대예요. 환경을 바꾸면 함께할 수 있어요.' },
        { t: '"다음에 하면 되지"라고 달랜다', tag: 'mid', fx: { join: -10 }, res: '서윤이는 객석에서 구경만 했어요.', why: '다음으로 미루기보다 지금 바꿀 방법을 찾아봐요.' },
        { t: '"그럼 넌 보기만 해"라고 말한다', tag: 'bad', fx: { join: -15, respect: -10 }, res: '서윤이가 조용히 자리를 떴어요.', why: '함께할 권리를 빼앗는 말이에요.' },
      ] },
    n2: { who: '도현', c: '#f59e0b', next: 'n3', text: '앞이 보이지 않는 도현이가 급식실까지 같이 가 달라고 해요.',
      choices: [
        { t: '"내 팔꿈치 잡을래?" 하고 도현이가 원하는 방법을 묻고 반 걸음 앞에서 걷는다', tag: 'good', fx: { respect: 15, join: 10 }, res: '도현이가 편하게 따라왔어요.', why: '도울 때는 먼저 묻고 원하는 방식으로 도와요.' },
        { t: '말없이 팔을 잡아끌고 간다', tag: 'mid', fx: { respect: -10 }, res: '도현이가 깜짝 놀랐어요.', why: '갑자기 몸을 끌면 놀라고 위험해요. 먼저 말을 걸어요.' },
        { t: '장난으로 흰지팡이를 숨긴다', tag: 'bad', fx: { respect: -15, join: -10 }, res: '도현이가 그 자리에서 움직이지 못했어요.', why: '흰지팡이는 도현이의 눈과 같아요. 절대 장난치지 않아요.' },
      ] },
    n3: { who: '하린', c: '#ef4444', next: 'n4', text: { e: '모둠 회의에서 다들 빨리 말해서 소리를 듣기 어려운 하린이가 못 따라와요.', m: '모둠 회의에서 다들 한꺼번에 말해서 소리를 듣기 어려운 하린이가 못 따라와요.' },
      choices: [
        { t: '한 사람씩 얼굴을 보며 말하고, 정한 것은 종이에 적어 보여 주자고 한다', tag: 'good', fx: { join: 15, change: 10 }, res: '하린이가 좋은 의견을 냈어요.', why: '말하는 방법만 바꿔도 모두가 참여할 수 있어요.' },
        { t: '회의가 끝나고 결과만 알려 준다', tag: 'mid', fx: { join: -5 }, res: '하린이는 의견을 낼 기회가 없었어요.', why: '결과만이 아니라 과정에도 함께해요.' },
        { t: '"알아서 따라와"라고 한다', tag: 'bad', fx: { join: -15, respect: -10 }, res: '하린이가 모둠에서 멀어졌어요.', why: '함께할 방법을 찾는 것이 모둠의 몫이에요.' },
      ] },
    n4: { who: '민재', c: '#0ea5e9', item: 'phone', next: 'n5', text: '민재가 단톡방에 장애를 빗댄 별명으로 다른 친구를 놀려요.',
      choices: [
        { t: '"그 말은 장애를 낮추는 말이야. 쓰지 말자"라고 말한다', tag: 'good', fx: { respect: 15 }, res: '민재가 메시지를 지웠어요.', why: '장애를 놀림거리로 쓰는 말은 차별이에요.' },
        { t: '그냥 못 본 척한다', tag: 'mid', fx: { respect: -5 }, res: '별명이 계속 쓰였어요.', why: '작은 말 한마디가 분위기를 바꿔요.' },
        { t: '웃음 이모티콘을 보낸다', tag: 'bad', fx: { respect: -15, join: -5 }, res: '다른 친구들도 따라 썼어요.', why: '웃음도 차별에 함께하는 신호가 돼요.' },
      ] },
    n5: { who: '반 친구들', c: '#f97316', next: null, text: '축제 반 대항 피구 연습에서 "서윤이는 빼자"는 말이 나와요.',
      choices: [
        { t: '굴려서 던지기, 구역 나누기처럼 모두가 할 수 있게 규칙을 바꾸자고 한다', tag: 'good', fx: { join: 15, change: 15 }, res: '새 규칙으로 더 신나는 경기가 됐어요.', why: '규칙을 바꾸면 모두가 함께 뛸 수 있어요.' },
        { t: '서윤이에게 심판만 맡기자고 한다', tag: 'mid', fx: { join: -5 }, res: '서윤이는 경기에 나서지 못했어요.', why: '선수로 함께할 방법부터 찾아봐요.' },
        { t: '"맞아, 빼자"에 동의한다', tag: 'bad', fx: { join: -15, respect: -10 }, res: '서윤이가 혼자 교실로 돌아갔어요.', why: '빼는 것은 가장 쉬운 차별이에요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '길 여는 사람', text: '환경을 바꾸고 함께하는 방법을 찾았어요.' },
    { min: 58, grade: 'A', title: '함께 걷는 친구', text: '대부분 함께했어요. 망설인 장면을 다시 떠올려 봐요.' },
    { min: 40, grade: 'B', title: '아직은 구경꾼', text: '마음은 있었지만 행동이 늦었어요.' },
    { min: 0, grade: 'C', title: '다시 걷는 길', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '환경 바꾸기', t: '막힌 곳을 고치면 장애는 줄어들어요' },
    { i: '먼저 묻기', t: '도울 땐 묻고, 원하는 방식으로' },
    { i: '함께 규칙', t: '빼지 말고 모두가 할 수 있게 바꿔요' },
  ],
};

// ---- 배치도·작전판 뒤에 덧붙인 상황 카드 ----
// 근거: 보건복지부·한국장애인개발원 장애인 인식개선 교육 자료의 장애 유형별 에티켓(안내 보행, 안내견, 수어·필담), 장애인복지법 제40조(보조견).
const DIS_MAP_CASES = [
  { id: 'g1', tag: '복도', who: '도현 (앞이 보이지 않아요)', q: '도현이가 처음 가는 음악실을 찾고 있어요.', opts: [
    { t: '"도와줄까?" 묻고, 원하면 내 팔꿈치 위를 잡게 하고 반 걸음 앞에서 걸어요', ok: true, why: '안내할 때는 먼저 묻고, 내 팔을 잡게 해서 내가 반 걸음 앞에서 걸어요.' },
    { t: '말없이 도현이 팔을 잡아끌어요', why: '갑자기 잡아끌면 놀라고 위험해요. 먼저 물어요.' },
    { t: '"저기 저쪽이야" 하고 손가락으로 가리켜요', why: '보이지 않으니 "왼쪽으로 열 걸음"처럼 말로 알려 줘요.' },
  ] },
  { id: 'g2', tag: '경사로 앞', who: '서윤 (휠체어를 타요)', q: '서윤이가 가파른 경사로 앞에서 잠깐 멈췄어요.', opts: [
    { t: '"밀어 줄까?" 먼저 묻고, 괜찮다고 하면 기다려요', ok: true, why: '휠체어는 몸의 일부와 같아요. 허락 없이 밀지 않아요.' },
    { t: '바로 뒤에서 휠체어를 밀어요', why: '허락 없이 밀면 놀라고 위험할 수 있어요.' },
    { t: '서윤이 대신 다른 길을 혼자 정해 줘요', why: '어디로 갈지는 서윤이가 정해요.' },
  ] },
  { id: 'g3', tag: '급식실', who: '하린 (소리를 듣기 어려워요)', q: '하린이에게 내일 일정이 바뀌었다고 알려 줘야 해요.', opts: [
    { t: '얼굴을 마주 보고 천천히 말하거나 휴대폰에 글로 써서 보여 줘요', ok: true, why: '입 모양이 보이게 말하거나 글, 수어로 전하면 잘 통해요.' },
    { t: '뒤에서 큰 소리로 외쳐요', why: '크게 말해도 들리지 않을 수 있어요. 얼굴을 보며 전해요.' },
    { t: '"나중에 다른 친구가 알려 주겠지" 하고 넘어가요', why: '정보에서 빠지는 것도 차별이 될 수 있어요.' },
  ] },
  { id: 'g4', tag: '교문 앞', q: '안내견과 함께 걷는 분이 지나가요. 강아지가 너무 귀여워요.', opts: [
    { t: '부르거나 만지지 않고 길을 비켜 줘요', ok: true, why: '안내견은 일하는 중이에요. 부르거나 만지거나 먹이를 주면 안내에 방해가 돼요.' },
    { t: '"멍멍아" 부르며 쓰다듬어요', why: '안내견이 집중을 잃으면 함께 걷는 분이 위험해요.' },
    { t: '간식을 줘요', why: '먹이를 주면 안내견이 일에 집중하지 못해요.' },
  ] },
  { id: 'g5', tag: '자전거 거치대', q: '바닥의 노란 점자블록 위에 자전거가 세워져 있어요.', opts: [
    { t: '자전거를 옆으로 옮기고 블록 위에는 아무것도 두지 않아요', ok: true, why: '점자블록은 앞이 보이지 않는 사람의 길이에요. 막으면 부딪히거나 길을 잃어요.' },
    { t: '내 자전거도 그 옆에 세워요', why: '점자블록 위는 비워 둬요.' },
    { t: '잠깐이니 그대로 둬요', why: '잠깐이라도 부딪힐 수 있어요.' },
  ] },
];
const DIS_RELAY_CASES = [
  { id: 'j1', tag: '작전 회의', who: '반 친구', q: '"서윤이 있으면 우리 팀 질 것 같아."', opts: [
    { t: '"같이 작전 짜서 이길 방법을 찾자"', ok: true, why: '팀은 함께 뛰고 함께 이겨요. 각자 잘하는 구간을 나누면 돼요.' },
    { t: '"그럼 서윤이는 빼자"', why: '빼 주는 것은 배제예요.' },
    { t: '못 들은 척해요', why: '편견이 담긴 말에는 다른 생각을 말해 줘요.' },
  ] },
  { id: 'j2', tag: '출발선', who: '하린', q: '하린이가 출발 총소리를 듣지 못해 늦게 출발했어요.', opts: [
    { t: '깃발이나 손 신호를 함께 쓰자고 심판에게 말해요', ok: true, why: '소리와 눈으로 보는 신호를 함께 쓰면 모두 같은 때 출발해요.' },
    { t: '"집중을 안 해서 그래"라고 말해요', why: '하린이 탓이 아니라 신호 방법이 문제예요.' },
    { t: '하린이 구간만 기록을 빼요', why: '방법을 바꾸면 하린이도 똑같이 겨룰 수 있어요.' },
  ] },
  { id: 'j3', tag: '응원석', q: '서윤이 차례에 누군가 "장애가 있는데 뛰다니 대단하다!"라고 외쳐요.', opts: [
    { t: '다른 선수처럼 "서윤아, 힘내!"라고 똑같이 응원해요', ok: true, why: '장애를 앞세운 지나친 칭찬보다 한 선수로 똑같이 응원하는 게 존중이에요.' },
    { t: '더 크게 "불쌍한데 잘한다!"라고 외쳐요', why: '불쌍하다는 말은 동정이에요. 선수로 대해요.' },
    { t: '응원하지 않아요', why: '서윤이도 우리 팀 선수예요.' },
  ] },
  { id: 'j4', tag: '도현의 구간', who: '도현', q: '도현이가 직선 구간을 혼자 뛰기 어려워해요.', lv: 'mh', opts: [
    { t: '끈을 함께 잡고 옆에서 뛰는 가이드 러너를 해 줘요', ok: true, why: '패럴림픽 육상에서도 앞이 보이지 않는 선수는 끈으로 연결된 가이드 러너와 함께 뛰어요.' },
    { t: '도현이 구간을 내가 대신 뛰어요', why: '대신 뛰면 도현이의 기회가 사라져요.' },
    { t: '"조심해!"라고만 외쳐요', why: '어디로 어떻게 가는지 함께 알려 줘야 해요.' },
  ] },
  { id: 'j4e', tag: '경기 뒤', who: '서윤', q: '"다음엔 나도 첫 번째 주자 하고 싶어."', lv: 'e', opts: [
    { t: '"좋아! 같이 연습하자"', ok: true, why: '서윤이도 원하는 자리를 고를 수 있어요.' },
    { t: '"넌 마지막이 편하잖아"', why: '무엇이 편한지는 서윤이가 정해요.' },
    { t: '"선생님이 안 된대"라고 지어내요', why: '함께 방법을 찾아요.' },
  ] },
  { id: 'j5', tag: '결승선', who: '반 친구', q: '우리 팀이 2등을 하자 한 친구가 "서윤이 때문이야"라고 해요.', opts: [
    { t: '"우리 모두 함께 뛰었어. 다음 작전을 같이 짜자"', ok: true, why: '결과는 팀 모두의 것이에요. 한 사람 탓으로 돌리지 않아요.' },
    { t: '"맞아, 다음엔 서윤이 빼자"', why: '빼는 것은 배제예요.' },
    { t: '서윤이를 피해요', why: '탓하는 말이 들릴 때 곁에 있어 주는 게 힘이 돼요.' },
  ] },
];

// 장벽 치우기(슈팅). 축제 홍보하러 나간 동네 길에서 만나는 장벽과 차별 행동만 맞혀 치워요. 인물, 가게, 장소는 모두 가상입니다.
function disabilityClear(el, done, ctx) {
  shooter(el, done, ctx, {
    labs: ['치운 장벽', '지나간 좋은 길'], pop: '치웠다!', gun: '치우기',
    deco: typeof dsOn === 'function' && dsOn() ? dsClearDeco() : `<svg class="sh-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="dicg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f766e"/><stop offset="1" stop-color="#134e4a"/></linearGradient></defs><rect width="400" height="250" fill="url(#dicg)"/><g fill="#99f6e4" opacity=".22"><rect x="18" y="40" width="70" height="60" rx="4"/><rect x="300" y="30" width="80" height="70" rx="4"/><rect x="150" y="60" width="90" height="40" rx="4"/></g><g fill="#fde047" opacity=".35"><rect x="0" y="214" width="400" height="10"/></g><path d="M0 238h400" stroke="#5eead4" stroke-width="2" stroke-dasharray="12 10" opacity=".4"/></svg>`,
    items: [
      { who: '식당 입구', t: '"강아지는 안 돼요" 안내견 손님을 막아요', hit: true, tag: 'dog', why: '안내견은 식당, 가게, 버스에 함께 들어갈 수 있어요. 막으면 안 되고, 법으로도 금지돼 있어요' },
      { who: '영화관', t: '2층 상영관 가는 길이 계단뿐이에요', hit: true, tag: 'barrier', why: '경사로나 승강기가 있어야 휠체어를 타는 사람도 영화를 봐요' },
      { who: '인도', t: '점자블록 위에 세워 둔 킥보드', hit: true, tag: 'barrier', why: '점자블록은 앞이 보이지 않는 사람의 길이에요. 위에는 아무것도 두지 않아요' },
      { who: '분식집', t: '손이 닿지 않게 높은 주문 화면만 있어요', hit: true, tag: 'barrier', why: '낮은 화면, 음성 안내, 직원 도움이 함께 있어야 누구나 주문해요' },
      { who: '횡단보도', t: '흰지팡이 든 사람의 팔을 말없이 잡아끌어요', hit: true, tag: 'ask', why: '먼저 "도와드릴까요?" 묻고, 원하는 방법으로 도와요' },
      { who: '버스 정류장', t: '휠체어 승객을 보고도 그냥 출발하는 버스', hit: true, tag: 'bias', why: '휠체어를 타는 사람도 버스를 탈 수 있어야 해요. 저상버스는 경사판을 내려 태워요', lv: 'mh' },
      { who: '안내 창구', t: '휠체어 손님 대신 옆 사람에게만 말해요', hit: true, tag: 'bias', why: '본인에게 직접 말해요. 무엇을 할지는 본인이 정해요', lv: 'mh' },
      { who: '박물관', t: '설명 영상에 자막도 수어도 없어요', hit: true, tag: 'barrier', why: '자막과 수어가 있으면 소리를 듣기 어려운 사람도 함께 봐요', lv: 'h' },
      { who: '놀이터', t: '"위험하니까 넌 구경만 해" 하고 빼 버려요', hit: true, tag: 'bias', why: '할 수 있는지는 본인에게 묻고, 함께 놀 방법을 찾아요', lv: 'e' },
      { who: '편의점', t: '입구에 턱만 있고 경사로가 없어요', hit: true, tag: 'barrier', why: '작은 턱도 휠체어를 타는 사람에게는 벽이에요. 경사로를 놓아요' },
      { who: '학원 상담', t: '"장애가 있으면 등록은 어려워요"', hit: true, tag: 'bias', why: '장애를 이유로 배울 기회를 막으면 차별이에요', lv: 'mh' },
      { who: '정류장', t: '바닥이 낮은 버스가 경사판을 내려요', hit: false, why: '저상버스는 휠체어, 유모차, 어르신 모두에게 편해요' },
      { who: '친구', t: '"도와드릴까요?" 먼저 묻기', hit: false, why: '돕기 전에 묻는 것이 존중이에요' },
      { who: '박물관', t: '큰 글씨와 그림이 함께 있는 안내판', hit: false, why: '더 많은 사람이 쉽게 읽어요' },
      { who: '영화관', t: '한글 자막과 화면 해설이 나오는 상영', hit: false, why: '모두가 함께 보는 영화예요' },
      { who: '식당', t: '"안내견과 함께 오세요" 안내 스티커', hit: false, why: '안내견과 함께 오는 손님을 반기는 표시예요' },
      { who: '횡단보도', t: '소리로 신호를 알려 주는 버튼', hit: false, why: '앞이 보이지 않는 사람도 건널 때를 알 수 있어요', lv: 'e' },
      { who: '버스 안', t: '다음 정류장을 소리와 글자로 알려요', hit: false, why: '보이지 않는 사람도, 듣기 어려운 사람도 내릴 곳을 알아요' },
      { who: '안내 창구', t: '필담용 메모판을 준비해 둬요', hit: false, why: '글로 주고받으면 듣기 어려운 사람도 편하게 물어요', lv: 'mh' },
      { who: '회사', t: '휠체어 높이에 맞춘 책상을 둬요', hit: false, why: '일하는 환경을 맞추면 누구나 실력을 보여요', lv: 'h' },
    ],
    fall: { e: 8, m: 6.5, h: 5.5 }, gap: { e: 2.4, m: 2, h: 1.7 },
    title: '길 위의 장벽 치우기',
    intro: { e: '축제 홍보 전단을 돌리러 동네 길에 나왔어요. 카드가 떨어져요. 아래 치우기 단추를 누르면 그 줄 맨 아래 카드를 맞혀요. 막힌 곳과 차별하는 행동만 치우고, 모두에게 편한 것은 그냥 내려보내요.', m: '축제 홍보 전단을 돌리러 나온 동네 길에 카드가 세 줄로 떨어져요. 치우기 단추(또는 숫자 1, 2, 3)를 누르면 그 줄 맨 아래 카드를 맞혀요. 장벽과 차별 행동만 치우고, 편의시설과 배려는 내려보내요. 틀리면 기회가 줄어요.' },
    say: '장벽과 차별 행동만 골라 치워요',
    key: {
      title: '모두가 다니는 길',
      points: [
        { i: '막힌 시설', t: '계단뿐인 길, 높은 주문 화면, 막힌 점자블록은 고쳐야 할 장벽이에요', miss: 'barrier' },
        { i: '안내견', t: '안내견은 식당, 가게, 버스에 함께 들어가요. 막으면 안 돼요', miss: 'dog' },
        { i: '먼저 묻기', t: '말없이 잡아끌지 말고 "도와드릴까요?" 먼저 물어요', miss: 'ask' },
        { i: '차별 행동', t: '태우지 않기, 빼 버리기, 본인 대신 정하기는 차별이에요. 본인에게 직접 물어요', miss: 'bias' },
        { i: '모두에게 편한 길', t: '저상버스, 자막, 큰 글씨 안내는 모두에게 편해요' },
      ],
    },
    next: '다음으로',
  });
}

// ======== 모두의 축제 준비위원회: 새 라운드 (쉬운 안내문, 배치도, 보치아, 주문 부스) ========

// 카드(도구)를 눌러 고른 뒤 칸을 누르면 놓여요. 마우스로는 끌어다 놓아도 돼요(dragTo, election.js).
function dqPick(root, cardSel, slotSel, onPlace, onNoSel) {
  let sel = null;
  const unsel = () => { if (sel) { sel.classList.remove('dq-sel'); sel.setAttribute('aria-pressed', 'false'); } sel = null; };
  const api = {
    clear: unsel,
    bindCard(c) {
      c.addEventListener('click', () => {
        if (c.disabled || !c.isConnected) return;
        if (sel === c) return unsel();
        unsel(); sel = c; c.classList.add('dq-sel'); c.setAttribute('aria-pressed', 'true'); SFX.card();
      });
      // 끌어 놓기는 마우스에서만 켜요. 휴대폰에서는 카드 목록을 손가락으로 밀어 넘겨야 해서 누르고 고르기만 써요.
      if (kbFine()) dragTo(c, slotSel, t => { if (!c.disabled && c.isConnected && !t.disabled) { unsel(); onPlace(c, t); } });
    },
  };
  root.querySelectorAll(cardSel).forEach(api.bindCard);
  root.querySelectorAll(slotSel).forEach(s => s.addEventListener('click', () => {
    if (s.disabled) return;
    if (!sel) return onNoSel && onNoSel(s);
    const c = sel; unsel(); onPlace(c, s);
  }));
  return api;
}

// ---- 1. 쉬운 안내문: 어려운 줄에 알맞은 쉬운 글 카드를 붙이고, 읽기 쉽게 꾸며요 ----
function disabilityPoster(el, done) {
  const L = pickLv([
    { id: 'time', hard: '축제는 금요일 13시에 개최될 예정입니다', easy: '축제는 금요일 오후 1시에 시작해요.', bad: '금일 13:00 개회 예정', badWhy: '"금일", "개회"는 어려운 말이에요', kind: 'hard' },
    { id: 'rain', hard: '우천 시 일정이 순연될 수 있음', easy: '비가 오면 다음 날로 미뤄요.', bad: '강우 시 순연 가능', badWhy: '"강우", "순연"은 어려운 말이에요', kind: 'hard' },
    { id: 'coupon', hard: '먹거리 부스 이용 시 교환권 지참 요망', easy: '먹거리를 사려면 쿠폰을 가져와요.', lv: 'e' },
    { id: 'lift', hard: '거동 불편자는 본관 승강기 이용 요망', easy: '엘리베이터는 본관 1층에 있어요. 누구나 타요.', bad: '장애우는 엘리베이터를 이용하세요', badWhy: '"장애우" 대신 "장애인"이라고 써요. 엘리베이터는 누구나 타요', kind: 'word' },
    { id: 'ask', hard: '문의 사항은 학생회실로 내방 바람', easy: '궁금하면 학생회실에 와서 물어봐요.' },
    { id: 'sign', hard: '공연 시 자막 및 수어 통역 제공', easy: '공연에는 자막과 수어 통역이 있어요.', bad: '공연 때 수화 통역이 있습니다', badWhy: '"수화"보다 "수어"라고 해요. 한국수어는 국어와 동등한 자격을 가진 농인의 고유한 언어예요', kind: 'word', lv: 'mh' },
    { id: 'rest', hard: '감각 과민 학생을 위한 휴게 공간 별도 운영', easy: '시끄러워서 쉬고 싶으면 도서관 쉼터에 가요.', lv: 'mh' },
    { id: 'seat', hard: '휠체어 사용자 관람석은 전방 좌측에 배치됨', easy: '휠체어 자리는 무대 앞 왼쪽에 있어요.', bad: '장애자석은 앞쪽 왼편에 비치', badWhy: '"장애자"는 옛날 말이에요. "장애인", "휠체어 사용자"라고 써요', kind: 'word', lv: 'h' },
  ]);
  const cards = shuffle([
    ...L.map(l => ({ id: 'e-' + l.id, line: l.id, t: l.easy, ok: true })),
    ...L.filter(l => l.bad).map(l => ({ id: 'b-' + l.id, line: l.id, t: l.bad, ok: false, why: l.badWhy, kind: l.kind })),
  ]);
  const FMT = pickLv([
    { id: 'pic', t: '낱말 옆에 그림 붙이기', ok: true, why: '그림이 있으면 뜻을 더 빨리 알아요' },
    { id: 'big', t: '글씨 크게, 줄 사이 넓게', ok: true, why: '큰 글씨와 넓은 줄 간격은 눈이 불편한 사람에게도 잘 보여요' },
    { id: 'bold', t: '꼭 알아야 할 말만 굵게', ok: true, why: '중요한 것이 한눈에 보여요' },
    { id: 'more', t: '빈 곳에 설명을 빽빽하게 더 넣기', ok: false, why: '글이 많으면 오히려 읽기 어려워요' },
    { id: 'eng', t: '멋있게 영어 줄임말 쓰기', ok: false, why: '줄임말은 모르는 사람이 많아요' },
    { id: 'braille', t: '점자 안내문과 음성 안내도 함께 두기', ok: true, why: '앞이 보이지 않는 사람도 내용을 알 수 있어요', lv: 'mh' },
    { id: 'gray', t: '연한 회색 글씨로 세련되게', ok: false, why: '글씨와 바탕 색 차이가 커야 잘 보여요', lv: 'h' },
  ]);
  const fixed = new Set(), missed = new Set(), badUsed = new Set(); const wrong = [];
  let fmtOn = false, fmtOk = 0;
  const ppH = `<div class="dq-pp" id="pp"><p class="dq-pt"><b>모두의 축제</b> 안내문 <small>초안</small></p>
        <ol class="dq-lines">${L.map(l => `<li><button class="dq-line" data-l="${l.id}"><s>${esc(l.hard)}</s><span></span></button></li>`).join('')}</ol>
        <p class="dq-pfoot">가상중학교 학생회 · 모두의 축제 준비위원회</p></div>`;
  const trH = `<div class="dq-tray" id="tr"><p class="dq-th">쉬운 글 카드 <small>골라서 줄에 붙여요</small></p>
        <div class="dq-cards">${cards.map(c => `<button class="dq-card" data-c="${c.id}" aria-pressed="false">${esc(c.t)}</button>`).join('')}</div></div>`;
  const pnL = `<span class="el-chip">고친 줄 <b id="pn">0</b> / ${L.length}</span>`;
  const F = typeof dsOn === 'function' && dsOn() ? dsPosterFrame(el, L, { pp: ppH, tr: trH }, pnL) : elFrame(el, `<div class="el-fit dq-poster">${ppH}${trH}</div>`, pnL);
  F.say('카드를 고른 뒤, 같은 뜻의 어려운 줄을 눌러 붙여요');
  const pk = dqPick(el, '.dq-card', '.dq-line', (cb, lb) => {
    const c = cards.find(x => x.id === cb.dataset.c), l = L.find(x => x.id === lb.dataset.l);
    if (fixed.has(l.id)) return F.say('그 줄은 벌써 쉬운 글로 바꿨어요', false);
    if (!c.ok) {
      cb.disabled = true; cb.classList.add('miss', 'dq-gone'); badUsed.add(c.kind || 'hard');
      if (!missed.has(l.id)) { missed.add(l.id); wrong.push('p-' + l.id); }
      wrong.push('bad-' + c.line); buzz(false);
      return F.say(c.why + '. 이 카드는 버려요', false);
    }
    if (c.line !== l.id) {
      if (!missed.has(l.id)) { missed.add(l.id); wrong.push('p-' + l.id); }
      lb.classList.remove('dq-shake'); void lb.offsetWidth; lb.classList.add('dq-shake'); buzz(false);
      return F.say('뜻이 다른 줄이에요. 이 카드와 같은 뜻의 줄을 찾아요', false);
    }
    fixed.add(l.id); cb.disabled = true; cb.classList.add('dq-gone');
    lb.disabled = true; lb.classList.add('fixed'); lb.querySelector('span').textContent = l.easy;
    el.querySelector('#pn').textContent = fixed.size; buzz(true);
    F.say(missed.has(l.id) ? '붙였어요. 짧고 쉬운 말이 됐어요' : '딱 맞아요! 짧고 쉬운 말이 됐어요', true);
    if (fixed.size === L.length) later(el, 900, fmt);
  }, () => F.say('먼저 오른쪽에서 쉬운 글 카드를 골라요', false));

  const fmt = () => {
    if (fmtOn) return; fmtOn = true; pk.clear();
    const tr = el.querySelector('#tr'), on = new Set();
    tr.innerHTML = `<p class="dq-th">읽기 쉽게 꾸미기 <small>도움이 되는 것만 켜요</small></p><div class="dq-fmts">${FMT.map(f => `<button class="dq-fmt" data-f="${f.id}" aria-pressed="false"><i aria-hidden="true"></i>${esc(f.t)}</button>`).join('')}</div>`;
    F.left.innerHTML = '<span class="el-chip">꾸미기</span>';
    F.say('안내문을 더 읽기 쉽게 만드는 것만 켜고 "완성"을 눌러요');
    const pp = el.querySelector('#pp');
    tr.querySelectorAll('.dq-fmt').forEach(b => b.onclick = () => {
      const id = b.dataset.f; on.has(id) ? on.delete(id) : on.add(id);
      b.setAttribute('aria-pressed', on.has(id)); pp.classList.toggle('f-' + id, on.has(id)); SFX.card();
    });
    F.button('안내문 완성', () => {
      F.act.innerHTML = '';
      tr.querySelectorAll('.dq-fmt').forEach(b => {
        const f = FMT.find(x => x.id === b.dataset.f), r = on.has(f.id) === f.ok; b.disabled = true;
        if (r) fmtOk++; else wrong.push('fmt-' + f.id);
        b.classList.add(r ? 'right' : 'miss'); b.insertAdjacentHTML('beforeend', `<small>${esc(f.why)}</small>`);
      });
      buzz(fmtOk === FMT.length);
      F.say(fmtOk === FMT.length ? '읽기 쉬운 안내문이 완성됐어요' : '빨간 칸의 까닭을 읽어 봐요', fmtOk === FMT.length);
      F.button('정리 보기', finish);
    });
  };
  const finish = () => {
    F.act.innerHTML = ''; F.say('');
    const lineOk = L.length - missed.size, score = lineOk + fmtOk, max = L.length + FMT.length;
    const pts = [
      { i: '짧고 쉽게', t: '한 문장에 한 가지, 쉬운 낱말로 써요', miss: missed.size > 0 },
      { i: '바른 말', t: byLv({ e: '"장애우" 대신 "장애인"이라고 써요', m: '"장애우", "장애자" 대신 "장애인", "수화" 대신 "수어"라고 써요' }), miss: badUsed.has('word') },
      { i: '보기 쉽게', t: '그림, 큰 글씨, 굵은 핵심. 빽빽한 글과 줄임말은 빼요', miss: fmtOk < FMT.length },
    ];
    if (lv() !== 'e') pts.push({ i: '모두에게 좋은 글', t: '쉬운 글은 발달장애가 있는 사람, 어린이, 한국어를 배우는 사람 모두에게 좋아요' });
    keyCard(F, { title: '누구나 읽는 안내문', points: pts, four: pts.length === 4, note: `바로 고친 줄 ${lineOk} / ${L.length} · 꾸미기 ${fmtOk} / ${FMT.length}`, next: '스테이지 결과 보기' },
      () => done({ score, max, wrong, skipEnd: true, summary: `쉬운 글 ${lineOk} / ${L.length}` }));
  };
}

// ---- 2. 배치도: 도구 상자에서 편의시설을 골라 막힌 곳에 놓아요. 코인을 아껴요 ----
function disabilityBuild(el, done, ctx) {
  const SP = pickLv([
    { id: 'hall2', n: '2층 체험관', p: '"계단으로 오세요" 안내뿐', need: 'lift', ic: '2층' },
    { id: 'screen', n: '강당 안내 방송', p: '소리로만 안내해요', need: 'caption', ic: '방송' },
    { id: 'stage', n: '야외 무대', p: '계단 세 칸뿐이에요', need: 'ramp', ic: '무대' },
    { id: 'gate', n: '정문 길', p: '점자블록이 중간에 끊겨요', need: 'block', ic: '정문' },
    { id: 'rest', n: '운동장 한가운데', p: '하루 종일 시끄럽고 쉴 곳이 없어요', need: 'quiet', ic: '소음', lv: 'mh' },
    { id: 'seat', n: '관람석', p: '의자만 빽빽해요', need: 'wseat', ic: '객석' },
    { id: 'booth', n: '먹거리 부스', p: '주문대가 어른 가슴 높이예요', need: 'low', ic: '부스', lv: 'h' },
  ]);
  const TL = pickLv([
    { id: 'ramp', t: '경사로', cost: 3, why: '휠체어도, 유모차도 무대에 올라요' },
    { id: 'block', t: '점자블록 잇기', cost: 2, why: '흰지팡이로 걷는 사람이 길을 잃지 않아요' },
    { id: 'lift', t: '엘리베이터 안내 표지', cost: 1, why: '계단 말고도 갈 수 있는 길을 알려 줘요' },
    { id: 'caption', t: '자막 화면', cost: 2, why: '소리를 듣기 어려운 사람도 안내를 봐요' },
    { id: 'wseat', t: '휠체어석 비우기', cost: 2, why: '휠체어를 탄 채 친구와 나란히 봐요' },
    { id: 'quiet', t: '조용한 쉼터', cost: 2, why: '소리에 예민한 사람이 잠시 쉬었다가 다시 즐겨요', lv: 'mh' },
    { id: 'low', t: '낮은 주문대', cost: 2, why: '휠체어 사용자도, 어린이도 직접 주문해요', lv: 'h' },
    { id: 'warn', t: '"계단 주의" 표지판', cost: 1, bad: true, why: '표지판은 막힌 길을 열어 주지 않아요' },
    { id: 'tape', t: '"출입 금지" 띠', cost: 1, bad: true, why: '막으면 아무도 함께할 수 없어요' },
    { id: 'loud', t: '스피커 소리 더 키우기', cost: 1, bad: true, why: '소리를 키워도 듣기 어려운 사람에게는 안 전해져요', lv: 'mh' },
  ]);
  const cells = SP.length % 3 ? SP.length + 3 - SP.length % 3 : SP.length;
  let coins = SP.reduce((a, s) => a + TL.find(t => t.id === s.need).cost, 0) + byLv({ e: 4, m: 3, h: 2 }), extra = false;
  const fixed = new Set(), missed = new Set(); const wrong = [];
  const mapH = `<div class="dq-map" style="--rows:${cells / 3}">${SP.map(s => `<button class="dq-spot" data-s="${s.id}"><em>${esc(s.ic)}</em><b>${esc(s.n)}</b><small>${esc(s.p)}</small><i class="dq-put"></i></button>`).join('')}${'<span class="dq-grass" aria-hidden="true"></span>'.repeat(cells - SP.length)}</div>`;
  const boxH = `<div class="dq-box"><p class="dq-th">도구 상자 <small>골라서 막힌 곳에 놓아요</small></p>
        <div class="dq-tools">${shuffle(TL).map(t => `<button class="dq-tool" data-t="${t.id}" aria-pressed="false"><b>${esc(t.t)}</b><small>코인 ${t.cost}</small></button>`).join('')}</div></div>`;
  const bdL = `<span class="el-chip">코인 <b id="cn">${coins}</b></span><span class="el-chip">고친 곳 <b id="fx">0</b> / ${SP.length}</span>`;
  const F = typeof dsOn === 'function' && dsOn() ? dsBuildFrame(el, SP, { map: mapH, box: boxH }, bdL) : elFrame(el, `<div class="el-fit dq-plan">${mapH}${boxH}</div>`, bdL);
  const pay = n => { if (n > coins) { extra = true; coins = 0; } else coins -= n; el.querySelector('#cn').textContent = coins; };
  F.say('도구를 고른 뒤 막힌 곳을 눌러 놓아요');
  dqPick(el, '.dq-tool', '.dq-spot', (tb, sb) => {
    const t = TL.find(x => x.id === tb.dataset.t), s = SP.find(x => x.id === sb.dataset.s);
    if (fixed.has(s.id)) return F.say('거기는 벌써 고쳤어요', false);
    if (t.bad || t.id !== s.need) {
      pay(t.cost); buzz(false);
      if (!missed.has(s.id)) { missed.add(s.id); wrong.push('s-' + s.id); }
      if (t.bad) { tb.disabled = true; tb.classList.add('dq-gone'); wrong.push('t-' + t.id); }
      sb.classList.remove('dq-shake'); void sb.offsetWidth; sb.classList.add('dq-shake');
      return F.say(t.bad ? `${t.why}. 코인 ${t.cost}개를 썼어요` : `${s.n}의 문제와 맞지 않아요. 코인 ${t.cost}개를 썼어요`, false);
    }
    pay(t.cost); fixed.add(s.id); buzz(true);
    tb.disabled = true; tb.classList.add('dq-gone');
    sb.disabled = true; sb.classList.add('fixed'); sb.querySelector('.dq-put').textContent = t.t;
    el.querySelector('#fx').textContent = fixed.size;
    F.say(t.why + (extra ? ' (예산이 모자라 학생회에 더 요청했어요)' : ''), true);
    if (fixed.size === SP.length) later(el, 900, walk);
  }, sb => { const s = SP.find(x => x.id === sb.dataset.s); F.say(`${s.n}: ${s.p}. 도구 상자에서 맞는 도구를 먼저 골라요`, false); });
  const walk = () => {
    F.say('서윤, 도현, 하린이와 함께 축제장을 한 바퀴 점검해요', true);
    const sp = [...el.querySelectorAll('.dq-spot')];
    sp.forEach((b, k) => later(el, 260 * (k + 1), () => b.classList.add('dq-ok')));
    later(el, 260 * sp.length + 900, () => caseWave(F, { title: '점검하며 만난 순간', skin: 'note', say: '점검하다 만난 순간이에요. 존중하는 행동을 골라요', cases: DIS_MAP_CASES }, w => {
      const sc = SP.length - missed.size + w.score, mx = SP.length + w.max;
      wrong.push(...w.wrong); F.say('');
      ctx.state.coins = coins;
      keyCard(F, {
        title: '모두에게 열린 축제장',
        points: [
          { i: '막힌 곳에 맞는 도구', t: '계단엔 경사로, 소리 안내엔 자막, 끊긴 길엔 점자블록', miss: missed.size > 0 },
          { i: '표지판으로 끝내지 않기', t: '"주의", "출입 금지"는 길을 열어 주지 않아요', miss: wrong.some(x => /^t-/.test(x)) },
          { i: '모두에게 좋은 길', t: '경사로와 자막은 유모차, 다친 친구, 시끄러운 곳의 사람 모두에게 편해요' },
          { i: '먼저 묻기', t: '돕기 전에 "도와줄까?" 묻고, 원하는 방법으로 도와요', miss: w.wrong.length > 0 },
        ],
        four: true, note: `점수 ${sc} / ${mx} · 남은 코인 ${coins}${extra ? ' · 예산 추가 요청' : ''}`, next: '동네 길로 나가기',
      }, () => done({ score: sc, max: mx, wrong, skipEnd: true, summary: `고친 곳 ${fixed.size}곳, 남은 코인 ${coins}` }));
    }));
  };
}

// ---- 3. 보치아: 내 차례엔 힘 막대로 때 맞춰 굴리고, 지안이 차례엔 홈통 도우미가 되어 말한 대로만 맞춰요 ----
function disabilityBoccia(el, done, ctx) {
  const N = 6, tol = byLv({ e: 11, m: 8, h: 6 }), period = byLv({ e: 2400, m: 1900, h: 1500 });
  const turns = ['self', 'ramp', 'self', 'ramp', 'self', 'ramp'];
  const lanes = [10, 30, 50, 70, 90], dirName = ['왼쪽으로 두 칸', '왼쪽으로 한 칸', '가운데', '오른쪽으로 한 칸', '오른쪽으로 두 칸'];
  let k = 0, score = 0, selfMiss = 0, rampMiss = 0, jack = { l: 2, y: 60 }; const wrong = [];
  const ctH = `<div class="dq-court" id="ct"><div class="dq-lanes">${lanes.map(() => '<i></i>').join('')}</div><span class="dq-jack" id="jk"></span><div class="dq-back" id="bk" hidden><b>도우미는 코트를 등지고 서요</b><span>지안이가 말한 대로만 홈통을 맞춰요</span></div><span class="dq-throw">던지는 곳</span></div>`;
  const bcL = `<span class="el-chip" id="tn"></span><span class="el-chip">점수 <b id="sc">0</b></span>`;
  const F = typeof dsOn === 'function' && dsOn() ? dsBocciaFrame(el, { court: ctH, ctl: '<div class="dq-ctl" id="cl"></div>' }, bcL) : elFrame(el, `<div class="el-fit dq-boc">${ctH}<div class="dq-ctl" id="cl"></div></div>`, bcL);
  const ct = el.querySelector('#ct'), cl = el.querySelector('#cl');
  const putJack = () => { const j = el.querySelector('#jk'); j.style.left = lanes[jack.l] + '%'; j.style.bottom = jack.y + '%'; };
  const ball = (l, y, c, mine) => {
    const b = document.createElement('span'); b.className = 'dq-ball' + (mine ? ' mine' : ''); b.style.setProperty('--bc', c);
    b.style.left = lanes[l] + '%'; b.style.bottom = '2%'; ct.appendChild(b);
    later(el, 40, () => { b.style.bottom = y + '%'; });
    return b;
  };
  const next = () => {
    if (k >= N) return finish();
    F.act.innerHTML = '';
    ct.querySelectorAll('.dq-ball').forEach(b => b.classList.add('old'));
    el.querySelector('#tn').textContent = `공 ${k + 1} / ${N}`;
    if (k % 2 === 0) { jack = { l: 1 + Math.floor(Math.random() * 3), y: 40 + Math.floor(Math.random() * 36) }; putJack(); }
    turns[k] === 'self' ? self() : ramp();
  };
  const self = () => {
    el.querySelector('#bk').hidden = true;
    cl.innerHTML = `<p class="dq-who">${person('#3d7bff')}<b>내 차례</b><span>힘 막대가 표적공(흰 공) 높이에 오면 굴려요</span></p>
      <div class="dq-pow" aria-hidden="true"><i class="dq-tgt" style="bottom:${jack.y - tol}%;height:${tol * 2}%"></i><i class="dq-ndl" id="nd"></i></div>
      <button class="btn primary dq-go" id="go">굴리기</button>`;
    F.say('표적공에 가깝게! 막대가 초록 띠에 올 때 "굴리기"' + (kbFine() ? ' (스페이스)' : ''));
    const nd = el.querySelector('#nd'), t0 = Date.now(); let on = true, pos = 0, tick = 0;
    const loop = () => {
      if (!on) return;
      tick++; const ph = FAST ? (tick * 0.137) % 2 : ((Date.now() - t0) / period) % 2;
      pos = ph < 1 ? ph * 100 : (2 - ph) * 100; nd.style.bottom = pos + '%';
      later(el, 30, loop);
    };
    loop();
    const off = arKeys(el, e => { if (e.code === 'Space' || e.key === ' ') { e.preventDefault(); go(); } });
    const go = () => {
      if (!on) return; on = false; off();
      el.querySelector('#go').disabled = true;
      const y = Math.max(4, Math.min(96, pos)), d = Math.abs(y - jack.y), ok = d <= tol;
      ball(jack.l, y, '#ef4444', true);
      ok ? score++ : (selfMiss++, wrong.push('self' + k)); el.querySelector('#sc').textContent = score;
      later(el, 650, () => { buzz(ok); F.say(ok ? '표적공 바로 옆! 1점' : y < jack.y ? '조금 짧았어요. 다음엔 조금 늦게 눌러 봐요' : '조금 길었어요. 다음엔 조금 빨리 눌러 봐요', ok); k++; F.button(k < N ? '다음 공' : '정리 보기', next); });
    };
    el.querySelector('#go').onclick = go;
  };
  const ramp = () => {
    el.querySelector('#bk').hidden = false;
    const want = { d: Math.floor(Math.random() * 5), h: 1 + Math.floor(Math.random() * 5) };
    const set = { d: 2, h: 3 };
    const say = `홈통 방향은 ${dirName[want.d]}, 높이는 ${want.h}칸으로 해 줘.`;
    cl.innerHTML = `<p class="dq-who">${person('#a855f7')}<b>지안 (홈통을 써요)</b><span class="dq-say">"${esc(say)}"</span></p>
      <div class="dq-rmp"><div class="dq-rrow"><span>방향</span><button class="dq-arw" data-a="d-" aria-label="홈통을 왼쪽으로">◀</button><b id="rd"></b><button class="dq-arw" data-a="d+" aria-label="홈통을 오른쪽으로">▶</button></div>
        <div class="dq-rrow"><span>높이</span><button class="dq-arw" data-a="h-" aria-label="홈통을 낮게">▼</button><b id="rh"></b><button class="dq-arw" data-a="h+" aria-label="홈통을 높게">▲</button></div></div>
      <button class="btn primary dq-go" id="go">다 맞췄어요</button>`;
    F.say('나는 홈통 도우미예요. 지안이가 말한 대로 방향과 높이를 맞춰요' + (kbFine() ? ' (화살표 키)' : ''));
    const paint = () => { el.querySelector('#rd').textContent = dirName[set.d]; el.querySelector('#rh').textContent = set.h + '칸'; };
    const adj = a => { if (a === 'd-') set.d = Math.max(0, set.d - 1); if (a === 'd+') set.d = Math.min(4, set.d + 1); if (a === 'h-') set.h = Math.max(1, set.h - 1); if (a === 'h+') set.h = Math.min(5, set.h + 1); paint(); SFX.card(); };
    cl.querySelectorAll('.dq-arw').forEach(b => b.onclick = () => adj(b.dataset.a));
    const off = arKeys(el, e => { const m = { ArrowLeft: 'd-', ArrowRight: 'd+', ArrowDown: 'h-', ArrowUp: 'h+' }[e.key]; if (m) { e.preventDefault(); adj(m); } });
    paint();
    el.querySelector('#go').onclick = () => {
      off(); cl.querySelectorAll('button').forEach(b => b.disabled = true);
      const ok = set.d === want.d && set.h === want.h;
      el.querySelector('#bk').hidden = true;
      ball(set.d, 8 + set.h * 16, '#ef4444');
      ok ? score++ : (rampMiss++, wrong.push('ramp' + k)); el.querySelector('#sc').textContent = score;
      later(el, 650, () => {
        buzz(ok);
        F.say(ok ? '지안이가 말한 그대로! 공은 지안이가 정한 곳으로 굴러갔어요. 1점' : `지안이는 "${dirName[want.d]}, ${want.h}칸"이라고 했어요. 어디로 굴릴지는 선수가 정해요`, ok);
        k++; F.button(k < N ? '다음 공' : '정리 보기', next);
      });
    };
  };
  const finish = () => {
    F.act.innerHTML = ''; F.say('');
    keyCard(F, {
      title: '모두의 보치아',
      points: [
        { i: '보치아', t: '패럴림픽 종목이에요. 공을 표적공(흰 공)에 가깝게 던지거나 굴려 겨뤄요' },
        { i: '홈통과 도우미', t: '공을 던지기 어려운 선수는 홈통을 쓰고, 도우미는 코트를 등진 채 선수 말대로만 맞춰요', miss: rampMiss > 0 },
        { i: '정하는 사람은 선수', t: '어디로, 얼마나 굴릴지는 선수가 정해요. 도우미가 대신 정하지 않아요', miss: rampMiss > 0 },
        { i: '방법이 달라도 한 경기', t: '손으로든 홈통으로든 모두 같은 경기의 선수예요', miss: selfMiss > 2 },
      ],
      four: true, note: `점수 ${score} / ${N} · 내 공 ${3 - selfMiss} / 3 · 홈통 ${3 - rampMiss} / 3`, next: '응원석으로',
    }, () => done({ score, max: N, wrong, skipEnd: true, summary: `보치아 ${score} / ${N}` }));
  };
  next();
}

// ---- 4. 주문 부스: 손님에게 맞는 방법으로 묻고, 주문대로 쟁반을 채워 건네요 ----
const DQ_MENU = [
  { id: 'tk', n: '떡꼬치' }, { id: 'js', n: '주스' }, { id: 'ct', n: '솜사탕' }, { id: 'wt', n: '물' },
];
function dqIcon(id) {
  const K = '#1f1b4d';
  const g = {
    tk: `<path d="M8 32L32 8" stroke="#92400e" stroke-width="3"/>${[0, 1, 2].map(i => `<circle cx="${14 + i * 6}" cy="${26 - i * 6}" r="5" fill="#ef4444" stroke="${K}" stroke-width="2"/>`).join('')}`,
    js: `<path d="M12 10h16l-2 24H14z" fill="#fb923c" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/><path d="M22 10l4-6" stroke="${K}" stroke-width="2.5"/><path d="M13 17h14" stroke="#fff" stroke-width="2"/>`,
    ct: `<circle cx="20" cy="15" r="11" fill="#f9a8d4" stroke="${K}" stroke-width="2.5"/><path d="M20 26v11" stroke="#92400e" stroke-width="3"/>`,
    wt: `<rect x="14" y="10" width="12" height="25" rx="4" fill="#bae6fd" stroke="${K}" stroke-width="2.5"/><rect x="16" y="5" width="8" height="6" rx="1.5" fill="#38bdf8" stroke="${K}" stroke-width="2"/>`,
    me: `<circle cx="20" cy="13" r="7" fill="#fde68a" stroke="${K}" stroke-width="2.5"/><path d="M8 36q0-13 12-13t12 13z" fill="#60a5fa" stroke="${K}" stroke-width="2.5"/>`,
    please: `<path d="M8 26q6-8 12-6l10-2q4 1 2 4l-8 2 10 0q3 2 0 4l-14 4q-8 1-12-6z" fill="#fde68a" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>`,
    n1: `<circle cx="20" cy="20" r="6" fill="${K}"/>`,
    n2: `<circle cx="13" cy="20" r="6" fill="${K}"/><circle cx="27" cy="20" r="6" fill="${K}"/>`,
  }[id] || '';
  return `<svg viewBox="0 0 40 40" class="dq-ic" aria-hidden="true">${g}</svg>`;
}
const DQ_WORD = { tk: '떡꼬치', js: '주스', ct: '솜사탕', wt: '물', me: '나', please: '주세요', n1: '1개', n2: '2개' };
function disabilityOrder(el, done, ctx) {
  const G = pickLv([
    { id: 'aac1', who: '그림 의사소통판으로 말하는 손님', c: '#a855f7', mode: 'aac', msg: ['me', 'tk', 'n2', 'please'], want: { tk: 2 } },
    { id: 'deaf', who: '소리를 듣기 어려운 손님', c: '#ef4444', mode: 'note', note: '주스 2개 주세요', want: { js: 2 }, tag: 'way',
      pre: { q: '손님이 귀를 가리키며 고개를 저어요. 어떻게 주문을 받을까요?', opts: [
        { t: '메모판을 내밀어 글로 주고받아요', ok: true, why: '글(필담)로 주고받으면 잘 통해요. 수어를 안다면 수어도 좋아요' },
        { t: '더 크게 소리쳐요', why: '크게 말해도 안 들릴 수 있어요. 글이나 수어로 전해요' },
        { t: '뒤에 선 손님에게 대신 물어요', why: '본인에게 직접 물어요' }] } },
    { id: 'wheel', who: '휠체어를 탄 손님과 함께 온 친구', c: '#14b8a6', mode: 'voice', say: '솜사탕 하나랑 물 하나요.', want: { ct: 1, wt: 1 }, tag: 'direct',
      pre: { q: '누구에게 주문을 물을까요?', opts: [
        { t: '손님 눈을 보며 "무엇을 드릴까요?"', ok: true, why: '주문하는 사람은 손님이에요. 본인에게 직접 말해요' },
        { t: '함께 온 친구에게 "이분 뭐 드세요?"', why: '옆 사람이 아니라 본인에게 물어요' },
        { t: '아무 말 없이 기다려요', why: '다른 손님처럼 똑같이 인사하고 물어요' }] } },
    { id: 'blind', who: '흰지팡이를 든 손님', c: '#f59e0b', mode: 'voice', say: '떡꼬치 하나 주세요.', want: { tk: 1 }, tag: 'way',
      pre: { q: '"메뉴가 뭐가 있어요?"', opts: [
        { t: '메뉴와 값을 하나씩 말로 읽어 드려요', ok: true, why: '보이지 않으니 말로 하나씩 알려 드려요' },
        { t: '"저기 메뉴판 보세요"라고 해요', why: '보이지 않으니 말로 알려 드려요' },
        { t: '말없이 손님 손을 잡고 메뉴판 앞으로 끌고 가요', why: '허락 없이 몸을 끌면 놀라고 위험해요' }] } },
    { id: 'aac0', who: '그림 의사소통판으로 말하는 손님', c: '#22c55e', mode: 'aac', msg: ['ct', 'n1', 'please'], want: { ct: 1 }, lv: 'e' },
    { id: 'aac2', who: '그림 의사소통판으로 말하는 손님', c: '#22c55e', mode: 'aac', msg: ['js', 'n1', 'tk', 'n1', 'please'], want: { js: 1, tk: 1 }, lv: 'mh' },
    { id: 'slow', who: '말이 느리고 발음이 또렷하지 않은 손님', c: '#0ea5e9', mode: 'voice', say: '물… 두… 개… 요.', want: { wt: 2 }, lv: 'mh', tag: 'wait',
      pre: { q: '손님이 천천히 말을 시작했어요.', opts: [
        { t: '끝까지 기다리고, 못 알아들으면 다시 말해 달라고 해요', ok: true, why: '재촉하지 않고 끝까지 들어요. 다시 묻는 건 실례가 아니에요' },
        { t: '말을 끊고 짐작해서 대신 말해요', why: '짐작해서 대신 말하지 않아요. 끝까지 기다려요' },
        { t: '알아들은 척 아무거나 줘요', why: '모르면 다시 물어보는 게 존중이에요' }] } },
    { id: 'sign', who: '수어로 말하는 손님', c: '#f97316', mode: 'note', note: '떡꼬치 1개, 주스 1개요', want: { tk: 1, js: 1 }, lv: 'h', tag: 'way',
      pre: { q: '손님이 수어로 인사해요. 나는 수어를 몰라요.', opts: [
        { t: '메모판을 가리키며 글로 이야기하자고 해요', ok: true, why: '서로 통하는 방법을 찾아요. 글로 주고받으면 정확해요' },
        { t: '손짓을 크게 흉내 내며 웃어요', why: '흉내는 놀림으로 느껴질 수 있어요' },
        { t: '"말로 하세요"라고 해요', why: '수어도 하나의 언어예요. 서로 통하는 방법을 찾아요' }] } },
  ]);
  const wantTxt = w => Object.keys(w).map(id => `${DQ_MENU.find(m => m.id === id).n} ${w[id]}개`).join(', ');
  let gi = 0, score = 0, max = 0, early = false; const wrong = [], missT = new Set();
  const guH = `<div class="dq-guest"><span class="dq-gfig" id="gf"></span><div class="dq-gtalk"><small id="gw"></small><div class="dq-gmsg" id="gm"></div></div><div class="dq-pre" id="pr" hidden></div></div>`;
  const coH = `<div class="dq-counter"><p class="dq-th">메뉴 <small>눌러서 쟁반에 담아요</small></p>
        <div class="dq-menu">${DQ_MENU.map(m => `<button class="dq-mi" data-m="${m.id}" disabled>${dqIcon(m.id)}<b>${m.n}</b></button>`).join('')}</div>
        <p class="dq-th">쟁반 <small>누르면 하나 빼요</small></p><div class="dq-tray2" id="ty"></div></div>`;
  const orL = `<span class="el-chip" id="gc"></span><span class="el-chip">점수 <b id="sc">0</b></span>`;
  const F = typeof dsOn === 'function' && dsOn() ? dsOrderFrame(el, { sr: '<span class="dq-gfig" id="gf"></span><small id="gw"></small><div class="dq-gmsg" id="gm"></div>', pre: '<div class="dq-pre" id="pr" hidden></div>', counter: coH }, orL) : elFrame(el, `<div class="el-fit dq-booth">${guH}${coH}</div>`, orL);
  let tray = {}, ready = false, talking = false, tries = 0, preOk = true;
  const paintTray = () => {
    const ty = el.querySelector('#ty'), ks = Object.keys(tray).filter(k => tray[k] > 0);
    ty.innerHTML = ks.length ? ks.map(id => `<button class="dq-ti" data-m="${id}" aria-label="${DQ_MENU.find(m => m.id === id).n} 하나 빼기">${dqIcon(id)}<b>×${tray[id]}</b></button>`).join('') : '<span class="dq-empty">비어 있어요</span>';
    ty.querySelectorAll('.dq-ti').forEach(b => b.onclick = () => { tray[b.dataset.m]--; paintTray(); SFX.card(); });
  };
  el.querySelectorAll('.dq-mi').forEach(b => b.onclick = () => { if (!ready) return; const id = b.dataset.m; tray[id] = Math.min(3, (tray[id] || 0) + 1); paintTray(); SFX.card(); });
  const menuOn = on => el.querySelectorAll('.dq-mi').forEach(b => b.disabled = !on);
  const show = () => {
    if (gi >= G.length) return finish();
    const g = G[gi]; tray = {}; ready = false; talking = false; tries = 0; preOk = true; early = false; paintTray(); menuOn(false);
    el.querySelector('#gc').textContent = `손님 ${gi + 1} / ${G.length}`;
    el.querySelector('#gf').innerHTML = person(g.c);
    el.querySelector('#gw').textContent = g.who;
    const gm = el.querySelector('#gm'); gm.className = 'dq-gmsg'; gm.innerHTML = '<p>(손님이 부스 앞에 왔어요)</p>';
    F.act.innerHTML = '';
    if (g.pre) {
      max++;
      const pr = el.querySelector('#pr');
      F.say('어떻게 할지 골라요');
      pickAsk(F, pr, g.pre.q, g.pre.opts.map(o => Object.assign({}, o, { onWrong: () => { if (preOk) { preOk = false; wrong.push('pre-' + g.id); missT.add(g.tag); } } })), first => { if (first) score++; el.querySelector('#sc').textContent = score; later(el, 500, () => talk(g)); });
    } else talk(g);
  };
  const talk = g => {
    const gm = el.querySelector('#gm'); ready = true; menuOn(true); max++;
    F.button('건네기', () => give(g));
    if (g.mode === 'voice') { gm.innerHTML = `<p class="dq-voice">"${esc(g.say)}"</p>`; F.say('손님이 말한 대로 쟁반에 담고 건네요'); }
    else if (g.mode === 'note') { gm.className = 'dq-gmsg memo'; gm.innerHTML = `<p class="dq-memo">${esc(g.note)}</p>`; F.say('메모를 읽고 쟁반에 담아요'); }
    else {
      gm.className = 'dq-gmsg aac'; gm.innerHTML = '<div class="dq-aac" id="aa"></div>'; talking = true;
      F.say('손님이 그림판을 하나씩 누르고 있어요. 끝까지 지켜봐요');
      const aa = gm.querySelector('#aa');
      g.msg.forEach((w, i) => later(el, 900 * (i + 1), () => {
        if (G[gi] !== g) return;
        aa.insertAdjacentHTML('beforeend', `<span class="dq-sym">${dqIcon(w)}<b>${DQ_WORD[w]}</b></span>`);
        if (i === g.msg.length - 1) { talking = false; F.say('말이 끝났어요. 그림판을 읽고 쟁반에 담아요'); }
      }));
    }
  };
  const give = g => {
    if (talking) {
      if (!early) { early = true; wrong.push('early-' + g.id); missT.add('wait'); }
      buzz(false); return F.say('아직 말하는 중이에요. 끝까지 기다려요', false);
    }
    const ks = new Set([...Object.keys(tray).filter(k => tray[k] > 0), ...Object.keys(g.want)]);
    const ok = [...ks].every(k => (tray[k] || 0) === (g.want[k] || 0));
    if (!ok) {
      tries++; buzz(false);
      if (tries === 1) { wrong.push('o-' + g.id); missT.add('order'); }
      if (tries < 2) return F.say('주문과 달라요. 손님 말을 다시 봐요', false);
      tray = Object.assign({}, g.want); paintTray();
      F.say(`손님 주문은 "${wantTxt(g.want)}"였어요. 고쳐서 건넸어요`, false);
    } else {
      if (tries === 0 && !early) score++;
      buzz(true); F.say(early ? '주문은 맞아요. 다음엔 끝까지 기다려요' : '주문 그대로! 손님이 웃으며 받아 갔어요', !early);
    }
    el.querySelector('#sc').textContent = score;
    ready = false; menuOn(false); F.act.innerHTML = '';
    later(el, 1300, () => { gi++; show(); });
  };
  const finish = () => {
    F.act.innerHTML = ''; F.say(''); menuOn(false);
    keyCard(F, {
      title: '축제 날 소통 노트',
      points: [
        { i: '본인에게 직접', t: '옆 사람 말고 손님에게 직접 물어요', miss: missT.has('direct') },
        { i: '끝까지 기다리기', t: '그림판, 느린 말도 끝까지 보고 들어요. 모르면 다시 물어요', miss: missT.has('wait') },
        { i: '맞는 방법 찾기', t: byLv({ e: '글로 쓰기, 그림판, 말로 읽어 주기처럼 통하는 방법을 써요', m: '필담, 그림 의사소통판, 메뉴 읽어 주기처럼 그 사람에게 통하는 방법을 써요' }), miss: missT.has('way') },
        { i: '정확하게', t: '주문을 확인하고 그대로 건네요', miss: missT.has('order') },
      ],
      four: true, note: `점수 ${score} / ${max}`, next: '결정의 순간으로',
    }, () => done({ score, max, wrong, skipEnd: true, summary: `손님 ${G.length}명` }));
  };
  show();
}

// 스테이지 장면 그림 (준비 수첩 표지)
function disQuestArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${inner}</svg>`;
  const floor = c => `<rect y="138" width="320" height="42" fill="${c}"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>`;
  const flags = `<path d="M0 8q40 14 80 0t80 0 80 0 80 0" fill="none" stroke="${K}" stroke-width="2"/>${[20, 60, 100, 140, 180, 220, 260, 300].map((x, i) => `<path d="M${x - 7} ${9 + (i % 2) * 3}l7 12 7-12z" fill="${['#f472b6', '#facc15', '#60a5fa', '#4ade80'][i % 4]}" stroke="${K}" stroke-width="1.5"/>`).join('')}`;
  if (id === 'q1') return wrap('#ccfbf1', `${floor('#99f6e4')}
    <rect x="196" y="22" width="104" height="114" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><text x="248" y="44" text-anchor="middle" font-family="Jua" font-size="15" fill="#0f766e">모두의 축제</text>
    ${[0, 1, 2, 3].map(k => `<rect x="208" y="${54 + k * 18}" width="14" height="12" rx="2" fill="${['#fde68a', '#bae6fd', '#fbcfe8', '#bbf7d0'][k]}" stroke="${K}" stroke-width="1.5"/><path d="M228 ${60 + k * 18}h${56 - k * 8}" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>`).join('')}
    <path d="M232 66l46 0" stroke="#ef4444" stroke-width="2.5"/><path d="M196 136l-10 20M300 136l10 20" stroke="${K}" stroke-width="3"/>
    <rect x="20" y="16" width="56" height="44" rx="5" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="20" y="16" width="56" height="12" rx="4" fill="#ef4444" stroke="${K}" stroke-width="3"/><text x="48" y="52" text-anchor="middle" font-family="Jua" font-size="18" fill="${K}">D-21</text>
    <rect x="30" y="112" width="150" height="14" rx="6" fill="#c08457" stroke="${K}" stroke-width="3"/><rect x="44" y="126" width="8" height="14" fill="${K}"/><rect x="160" y="126" width="8" height="14" fill="${K}"/>
    <rect x="70" y="100" width="28" height="14" rx="2" fill="#fef3c7" stroke="${K}" stroke-width="2"/><path d="M74 105h20M74 109h14" stroke="#94a3b8" stroke-width="1.5"/>
    ${P('#14b8a6', 'paper', 34, 52, .7)}${P('#f59e0b', '', 96, 50, .7)}${P('#ef4444', 'card', 140, 52, .7)}`, '축제 준비위원회 첫 회의 장면');
  if (id === 'q2') return wrap('#e0f2fe', `${flags}${floor('#d6d3d1')}
    <rect x="150" y="56" width="150" height="62" rx="4" fill="#a78bfa" stroke="${K}" stroke-width="3"/><text x="225" y="92" text-anchor="middle" font-family="Jua" font-size="16" fill="#fff">축제 무대</text>
    <path d="M150 118L84 138h66z" fill="#fcd34d" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><path d="M92 132l50-12" stroke="${K}" stroke-width="2" stroke-dasharray="5 4"/>
    <rect x="0" y="150" width="320" height="12" fill="#fde047" stroke="${K}" stroke-width="2"/><path d="M6 156h308" stroke="#ca8a04" stroke-width="2.5" stroke-dasharray="6 6"/>
    <rect x="20" y="30" width="70" height="44" rx="4" fill="#1e293b" stroke="${K}" stroke-width="3"/><path d="M30 58h50M34 66h42" stroke="#fde047" stroke-width="3.5" stroke-linecap="round"/><text x="55" y="46" text-anchor="middle" font-family="Jua" font-size="10" fill="#94a3b8">자막</text>
    <rect x="104" y="28" width="34" height="34" rx="4" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M114 40l7-7 7 7M114 50l7 7 7-7" fill="none" stroke="#0f766e" stroke-width="3"/>
    ${P('#14b8a6', '', 40, 82, .62)}${P('#f59e0b', '', 230, 118, .5)}`, '경사로와 점자블록, 자막 화면이 있는 축제장');
  if (id === 'q3') return wrap('#dcfce7', `${flags}${floor('#86efac')}
    <rect x="40" y="34" width="240" height="98" rx="4" fill="#e7e5e4" stroke="${K}" stroke-width="3"/><path d="M40 108h240M160 34v74" stroke="#fff" stroke-width="3"/><path d="M160 108l-14 24h28z" fill="none" stroke="#fff" stroke-width="2.5"/>
    <circle cx="160" cy="62" r="7" fill="#fff" stroke="${K}" stroke-width="2.5"/>${[[142, 70, '#ef4444'], [176, 54, '#3b82f6'], [150, 84, '#ef4444'], [190, 76, '#3b82f6']].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="8" fill="${c}" stroke="${K}" stroke-width="2.5"/>`).join('')}
    <path d="M60 150l46-28" stroke="${K}" stroke-width="12" stroke-linecap="round"/><path d="M60 150l46-28" stroke="#fbbf24" stroke-width="7" stroke-linecap="round"/><path d="M66 158l6-12M96 140l6-12" stroke="${K}" stroke-width="3"/>
    ${P('#a855f7', '', 108, 104, .62)}${P('#3d7bff', '', 216, 104, .62)}`, '보치아 경기장과 홈통');
  return wrap('#fff7ed', `${flags}${floor('#fed7aa')}
    <path d="M40 30h240l-12 22H52z" fill="#f472b6" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M${52 + k * 36} 52l6-22h18l-6 22z" fill="#fff" opacity=".85"/>`).join('')}
    <rect x="52" y="52" width="216" height="8" fill="${K}"/><rect x="60" y="98" width="200" height="40" rx="4" fill="#c08457" stroke="${K}" stroke-width="3"/>
    <rect x="76" y="66" width="64" height="30" rx="4" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="108" y="86" text-anchor="middle" font-family="Jua" font-size="12" fill="${K}">메뉴</text>
    <rect x="186" y="62" width="70" height="44" rx="5" fill="#fff" stroke="${K}" stroke-width="3"/>${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${192 + (k % 3) * 21}" y="${68 + Math.floor(k / 3) * 18}" width="16" height="14" rx="2" fill="${['#fde68a', '#fbcfe8', '#bae6fd', '#bbf7d0', '#fed7aa', '#ddd6fe'][k]}" stroke="${K}" stroke-width="1.5"/>`).join('')}
    ${P('#14b8a6', 'apron', 136, 66, .6)}${P('#a855f7', '', 266, 96, .6)}${P('#ef4444', 'paper', 10, 96, .6)}`, '축제 날 먹거리 부스와 그림 의사소통판');
}
