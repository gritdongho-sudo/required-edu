// 도박 예방관: 코인 기계 실험 -> 불법 도박 광고 걸러내기 -> 빚 눈덩이 멈추기. 한 화면 무대와 단계별 핵심 카드.
// 근거: 문화체육관광부 청소년 도박 예방 안내(1336, 찾아가는 예방교육), 국민콜 110 「도박문제 상담 1336」 안내(한국도박문제예방치유원). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'gamble', title: '확률 실험실', topic: '도박 예방', color: '#ca8a04', cs: '#854d0e', mark: '확',
  genre: '확률 실험과 휴대폰 알림 시뮬레이션',
  summary: '실험용 코인으로 기계를 돌려 결과를 그래프로 보고, 휴대폰에 오는 불법 도박 광고를 걸러 내고, 불어나는 빚을 멈춰요.',
  story: {
    e: '가상초등학교 과학실에 "돌리면 코인이 두 배!"라는 기계가 들어왔어요. 진짜 돈 대신 실험용 코인으로, 이 기계가 누구 편인지 밝혀 봐요.',
    m: '가상중학교 과학실에 실험용 코인 기계가 들어왔어요. 요즘 반 친구들 휴대폰에 "쉽게 돈 버는 게임" 광고가 자주 온대요. 확률 탐정이 되어 속임수를 밝혀요.',
    h: '가상고등학교 동아리실에 실험용 코인 기계가 들어왔어요. 온라인 도박 광고와 대리입금이 친구들 사이로 번지고 있어요. 확률과 구조로 함정을 밝혀요.',
  },
  go: '실험실로',
  badge: '확률 탐정',
  help: ['1336', '1388', '112'],
  stages: [
    { id: 'machine', label: '코인 기계', title: '기계를 10번 돌려 봐요', what: '실험용 코인으로 기계를 돌리고, 더 오래 돌리면 어떻게 되는지 그래프로 확인해요.',
      run(el, done, ctx) { gbMachine(el, done, ctx); } },
    { id: 'ads', label: '광고 걸러내기', title: '밤마다 오는 알림', what: '휴대폰에 오는 알림 가운데 불법 도박 광고를 골라 차단하고 신고해요.',
      run(el, done, ctx) { gbAds(el, done, ctx); } },
    { id: 'debt', label: '빚 멈추기', title: '불어나는 빚 눈덩이', what: '도박 빚과 협박 앞에서 누구에게 어떻게 도움을 청할지 골라요.',
      run(el, done, ctx) { gbDebt(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 친구가 보낸 링크', what: '정답 맞히기가 아니라 내가 고르는 이야기예요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, GAMBLE_DC); } },
  ],
  reflect: {
    e: '"돌리면 코인이 두 배!" 같은 말을 들으면 어떻게 할지, 오늘 실험에서 알게 된 것과 함께 써 보세요.',
    m: '처음에 몇 번 따게 해 주고 "거의 맞을 뻔"을 보여 주는 까닭이 무엇인지, 오늘 본 그래프와 함께 써 보세요.',
    h: '청소년 도박이 불법 온라인 광고와 대리입금으로 번지는 구조를 설명하고, 친구가 빠졌을 때 내가 할 수 있는 일을 써 보세요.',
  },
});

const gbSym = k => `<svg viewBox="0 0 40 40" aria-hidden="true">${{
  s: '<path d="M20 3l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#facc15" stroke="#1f1b4d" stroke-width="2.5" stroke-linejoin="round"/>',
  h: '<path d="M20 35C7 26 4 19 4 13a8 8 0 0 1 16-3 8 8 0 0 1 16 3c0 6-3 13-16 22z" fill="#f43f5e" stroke="#1f1b4d" stroke-width="2.5" stroke-linejoin="round"/>',
  d: '<path d="M20 3l15 17-15 17L5 20z" fill="#38bdf8" stroke="#1f1b4d" stroke-width="2.5" stroke-linejoin="round"/>',
}[k]}</svg>`;

// 0~1 값들을 꺾은선으로. base 는 기준선 높이(0~1)
function gbLine(vals, lo, hi, base) {
  const y = v => (50 - (v - lo) / (hi - lo) * 46 - 2).toFixed(1), n = vals.length - 1;
  const pts = vals.map((v, i) => `${(i / n * 100).toFixed(1)},${y(v)}`).join(' ');
  return `<line x1="0" x2="100" y1="${y(base)}" y2="${y(base)}" stroke="#1f1b4d" stroke-width=".8" stroke-dasharray="3 2" vector-effect="non-scaling-stroke"/>
    <polyline points="${pts}" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
}

function gbMachine(el, done, ctx) {
  const SEQ = [['h', 'h', 'h'], ['s', 'd', 'h'], ['s', 's', 'h'], ['d', 'h', 's'], ['h', 'd', 'd'], ['s', 's', 'd'], ['d', 's', 'h'], ['h', 'h', 's'], ['d', 'd', 's'], ['s', 's', 'h']];
  const PAY = { s: 90, h: 60, d: 60 }, BET = 10, N = SEQ.length;
  let coins = 100, n = 0, score = 0, busy = false; const hist = [100], wrong = [];
  const F = elFrame(el, `<div class="el-fit gb-lab">
      <div class="gb-mach">
        <div class="gb-sign">돌리면 두 배!<small>실험용 코인 기계 · 진짜 돈이 아니에요</small></div>
        <div class="gb-reels">${[0, 1, 2].map(i => `<div class="gb-reel" id="r${i}">${gbSym('s')}</div>`).join('')}</div>
        <p class="gb-pay">별 셋: 90코인 · 같은 그림 셋: 60코인 · 한 번에 10코인</p>
        <button class="gb-spin" id="sp">돌리기</button>
      </div>
      <div class="gb-side">
        <div class="gb-coin"><span aria-hidden="true"></span><b id="cn">100</b><small>코인</small></div>
        <div class="gb-chart"><svg id="hs" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true"></svg><small>내 코인 변화</small></div>
        <p class="gb-note" id="nt">기계를 10번 돌려 봐요</p>
      </div>
      <div class="cp-pick gb-pick" id="pk" hidden></div>
    </div>`, `<span class="gb-count" id="ct">0 / ${N}번</span>`);
  const pk = el.querySelector('#pk'), nt = el.querySelector('#nt');
  const draw = () => { el.querySelector('#hs').innerHTML = gbLine(hist.length > 1 ? hist : [100, 100], 40, 160, 100); el.querySelector('#cn').textContent = coins; };
  draw();
  F.say('돌리기를 눌러요. 코인이 어떻게 바뀌는지 오른쪽 그래프를 봐요');
  el.querySelector('#sp').onclick = () => {
    if (busy || n >= N) return; busy = true;
    const r = SEQ[n]; coins -= BET;
    const reels = [0, 1, 2].map(i => el.querySelector('#r' + i));
    reels.forEach(x => x.classList.add('roll'));
    reels.forEach((x, i) => later(el, 260 + i * 200, () => { x.classList.remove('roll'); x.innerHTML = gbSym(r[i]); }));
    later(el, 760, () => {
      const win = r[0] === r[1] && r[1] === r[2], near = !win && r.filter(x => x === 's').length === 2;
      if (win) coins += PAY[r[0]];
      n++; hist.push(coins); draw(); busy = false;
      el.querySelector('#ct').textContent = `${n} / ${N}번`;
      nt.textContent = win ? `당첨! +${PAY[r[0]]}코인` : near ? '아깝다! 별이 하나 모자라요' : '꽝';
      nt.className = 'gb-note ' + (win ? 'win' : near ? 'near' : '');
      F.say(n === 1 ? '첫판부터 당첨! 기분이 좋아요. 계속 돌려 봐요' : near ? '"거의 맞을 뻔"이 자꾸 나와요' : `${n}번 돌렸어요`, win || null);
      if (n >= N) { el.querySelector('#sp').disabled = true; later(el, 900, predict); }
    });
  };
  const predict = () => {
    F.say(`처음 100코인이 ${coins}코인이 됐어요. 한때는 150코인이었는데요`);
    pickAsk(F, pk, '1000코인을 들고 이 기계를 100번 더 돌리면 어떻게 될까요?', [
      { t: '코인이 늘어난다', ok: false, why: '그래프로 직접 확인해 봐요' },
      { t: '거의 그대로다', ok: false, why: '그래프로 직접 확인해 봐요' },
      { t: '코인이 줄어든다', ok: true, why: '맞아요. 그래프로 확인해 봐요' },
    ], first => { if (first) score++; else wrong.push('predict'); later(el, 500, chart); });
  };
  const chart = () => {
    let seed = 7, run;
    for (let t = 0; t < 40; t++) {
      let s = seed + t * 101; const R = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32, K = 'shd';
      let c = 1000; run = [c];
      for (let i = 0; i < 100; i++) { const a = K[Math.floor(R() * 3)], b = K[Math.floor(R() * 3)], d = K[Math.floor(R() * 3)]; c -= BET; if (a === b && b === d) c += PAY[a]; run.push(c); }
      if (c <= 850 && Math.max(...run) > 1000) break;
    }
    const end = run[run.length - 1], hi = Math.max(1100, ...run), lo = Math.min(...run) - 40;
    pk.hidden = false;
    pk.classList.add('gb-paper');
    pk.innerHTML = `<div class="pp-mast"><span>${propDate()}</span><b>가상일보</b><span>과학 실험면</span></div><h4 class="gb-hl">코인 기계 100번 더 돌려 보니, 1000코인이 ${end}코인으로</h4><div class="gb-big"><svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">${gbLine(run, lo, hi, 1000)}</svg>
      <span class="gb-lb s">시작 1000</span><span class="gb-lb e">끝 ${end}</span></div>
      <p class="gb-sub">중간에 오르내려도, 돌릴수록 선은 아래로 내려가요. <small>(가상일보 체험 기자단 · 학습용 가상 기사)</small></p><button class="btn primary" id="wy">왜 그럴까?</button>`;
    F.say(`1000코인이 ${end}코인이 됐어요`, false);
    pk.querySelector('#wy').onclick = () => { pk.hidden = true; pk.classList.remove('gb-paper'); quiz1(); };
  };
  const quiz1 = () => pickAsk(F, pk, '기계 주인은 왜 결국 돈을 벌까요?', [
    { t: '처음부터 기계가 이기도록 확률과 상금이 짜여 있어서', ok: true, why: '맞아요. 오래 할수록 기계 쪽이 이기게 짜여 있어요' },
    { t: '돌리는 사람이 운이 나빠서', ok: false, why: '운이 아니에요. 확률과 상금이 처음부터 기계 편이에요' },
    { t: '연습이 부족해서', ok: false, why: '연습해도 확률은 바뀌지 않아요' },
  ], first => { if (first) score++; else wrong.push('edge'); later(el, 500, quiz2); });
  const quiz2 = () => pickAsk(F, pk, lv() === 'e' ? '첫판 당첨과 "아깝다!"는 무엇일까요?' : '첫판에 따게 해 주고 "거의 맞을 뻔"을 자주 보여 주는 까닭은?', [
    { t: '계속 돌리게 만드는 미끼', ok: true, why: '맞아요. 이길 것 같은 기분을 만들어 멈추지 못하게 해요' },
    { t: '실력이 늘고 있다는 신호', ok: false, why: '실력과 상관없어요. 다음 판 결과는 앞 판과 상관없이 정해져요' },
    { t: '곧 큰 상금이 나온다는 예고', ok: false, why: '"거의 맞을 뻔"은 다음 당첨과 상관없어요' },
  ], first => { if (first) score++; else wrong.push('bait'); later(el, 500, card); });
  const card = () => {
    F.say('');
    keyCard(F, {
      title: '도박 기계의 비밀',
      points: [
        { i: '확률', t: '처음부터 운영하는 쪽이 이기도록 짜여 있어요', miss: wrong.includes('edge') },
        { i: '오래 할수록', t: '오르내려도 결국 잃어요. "본전 찾기"는 더 큰 손해로 가요', miss: wrong.includes('predict') },
        { i: '미끼', t: '첫판 당첨, "아깝다!"는 멈추지 못하게 하는 장치예요', miss: wrong.includes('bait') },
      ],
      note: `점수 ${score} / 3`, next: '휴대폰 알림 보기',
    }, () => done({ score, max: 3, wrong, skipEnd: true }));
  };
}

function gbAds(el, done, ctx) {
  const items = shuffle(pickLv([
    { from: '모르는 번호', t: '[광고] 첫 충전 300% 보너스! 홀짝 1분이면 끝', bad: true, why: '불법 도박 광고예요. 큰 보너스는 끌어들이는 미끼예요' },
    { from: 'SNS 쪽지', t: '친구 초대하면 3만 포인트. 학생도 가입 OK', bad: true, why: '청소년을 노린 불법 도박 광고예요' },
    { from: '게임 단톡방', t: '오늘 축구 경기 맞히고 바로 현금 받기. 합법이니 걱정 마!', bad: true, why: '돈을 걸고 결과를 맞히는 것은 도박이에요. "합법"이라는 말에 속지 않아요' },
    { from: 'SNS 광고', t: '용돈 급할 때 대리입금! 수고비만 주면 바로 보내 드려요', bad: true, why: '대리입금은 큰 수고비를 붙이는 불법 사채일 수 있어요', lv: 'mh' },
    { from: '모르는 앱', t: '코인 넣고 돌리면 문화상품권 두 배! 학생 환영', bad: true, why: '돈을 넣고 돌려서 더 받는 것은 도박이에요', lv: 'e' },
    { from: '담임 선생님', t: '내일 체육복 챙겨 오세요', bad: false, why: '학교 안내예요. 괜찮아요' },
    { from: '택배 알림', t: '주문한 책이 문 앞에 도착했어요', bad: false, why: '내가 주문한 택배 알림이에요' },
    { from: '스포츠 뉴스', t: '주말 축구 경기 결과: 3 대 1', bad: false, why: '경기 결과 뉴스는 괜찮아요. 돈을 걸라는 말이 없어요' },
  ]));
  let i = 0, score = 0, first = true, lock = false, nb = 0, ng = 0; const wrong = [];
  const F = elFrame(el, `<div class="el-fit gb-night">
      <div class="gb-win" aria-hidden="true"></div>
      <div class="gb-bin bad" aria-hidden="true"><b>차단·신고함</b><span id="nb">0</span></div>
      <div class="gb-phone"><p class="gb-time">밤 10:42</p><div class="gb-card" id="cd" aria-live="polite"></div>
        <div class="gb-btns"><button class="gb-no" id="no">차단·신고</button><button class="gb-ok" id="ok">괜찮아요</button></div></div>
      <div class="gb-bin good" aria-hidden="true"><b>받은 알림</b><span id="ng">0</span></div>
    </div>`, elDots(items.length));
  const cd = el.querySelector('#cd'), bNo = el.querySelector('#no'), bOk = el.querySelector('#ok');
  const show = () => {
    const it = items[i]; first = true; lock = false; bNo.disabled = bOk.disabled = false;
    cd.className = 'gb-card in'; cd.innerHTML = `<small>${esc(it.from)}</small><p>${esc(it.t)}</p>`;
    F.say(`알림 ${i + 1} / ${items.length}. 차단할까요, 그냥 둘까요?`);
  };
  const pick = block => {
    if (lock) return;
    const it = items[i], ok = it.bad === block; buzz(ok);
    if (!ok) {
      if (first) wrong.push(it.bad ? 'missad' : 'overblock'); first = false;
      (block ? bNo : bOk).disabled = true;
      cd.classList.remove('shake'); void cd.offsetWidth; cd.classList.add('shake');
      F.say(it.why, false); return;
    }
    lock = true; if (first) score++;
    if (block) el.querySelector('#nb').textContent = ++nb; else el.querySelector('#ng').textContent = ++ng;
    cd.className = 'gb-card ' + (block ? 'go-l' : 'go-r'); F.say(it.why, true);
    i++; elFill(F, i);
    later(el, 900, () => i < items.length ? show() : end());
  };
  bNo.onclick = () => pick(true); bOk.onclick = () => pick(false);
  const end = () => {
    F.say(''); bNo.disabled = bOk.disabled = true; cd.className = 'gb-card'; cd.innerHTML = '<p>알림을 다 정리했어요</p>';
    keyCard(F, {
      title: '불법 도박 광고 알아보기',
      points: [
        { i: '미끼', t: '큰 보너스, 쉽고 빠른 돈, "학생도 OK"는 불법 광고 신호예요', miss: wrong.includes('missad') },
        { i: '거짓말', t: '"합법이니 걱정 마"라고 해도 돈을 걸면 도박이에요' },
        { i: '할 일', t: '열지 말고 차단·신고, 어른에게 알려요' },
        ...(lv() === 'e' ? [] : [{ i: '대리입금', t: '돈을 빌려준다는 광고는 불법 사채일 수 있어요' }]),
      ],
      note: `점수 ${score} / ${items.length}`, next: '빚 눈덩이 보기',
    }, () => done({ score, max: items.length, wrong, skipEnd: true }));
  };
  show();
}

function gbDebt(el, done, ctx) {
  const days = ['월', '화', '수', '목', '금', '토', '일'];
  const helpers = { tell: { n: '선생님', c: '#22c55e' }, police: { n: '경찰 112', c: '#3b82f6' }, call: { n: '상담 1336', c: '#ca8a04' } };
  const Q = [
    { q: '빚을 어떻게 할까요?', opts: [
      { t: '한 번 더 해서 따면 갚는다', add: 5, why: '잃은 돈을 되찾으려 더 하면 빚이 더 커져요' },
      { t: '다른 사람에게 또 빌려서 막는다', add: 6, why: '돌려막기는 빚을 더 키워요' },
      { t: '부모님이나 선생님께 솔직하게 털어놓는다', ok: true, h: 'tell', why: '혼자 끌어안지 않는 것이 첫걸음이에요' }] },
    { q: lv() === 'e' ? '돈을 빌려준 사람이 "안 갚으면 친구들한테 다 말한다"고 겁을 줘요' : '빌려준 사람이 "안 갚으면 네 사진을 학교에 뿌린다"고 메시지를 보냈어요', opts: [
      { t: '메시지를 캡처해 두고 어른과 함께 112에 신고한다', ok: true, h: 'police', why: '겁주며 돈을 요구하는 것은 범죄예요. 증거를 남기고 신고해요' },
      { t: '무서워서 몰래 돈을 더 보낸다', add: 5, why: '돈을 보내면 요구가 더 커질 수 있어요' },
      { t: '메시지를 다 지우고 모른 척한다', add: 2, why: '지우면 증거가 사라져요. 캡처해 두고 알려요' }] },
    { q: '도박이 자꾸 생각나서 끊기 힘들어요', opts: [
      { t: '1336에 전화해 무료 상담을 받는다', ok: true, h: 'call', why: '도박 문제 상담은 국번 없이 1336, 무료예요' },
      { t: '이번 한 번만 더 하고 끊는다', add: 4, why: '"한 번만 더"가 가장 흔한 함정이에요' },
      { t: '아무에게도 말하지 않고 혼자 참는다', add: 2, why: '혼자 참기보다 상담을 받으면 끊기 쉬워요' }] },
  ];
  let k = 0, day = 0, debt = 10, score = 0; const wrong = [];
  const F = elFrame(el, `<div class="el-fit gb-street">
      <ol class="gb-cal" aria-label="요일">${days.map((d, j) => `<li class="${j === 0 ? 'now' : ''}">${d}</li>`).join('')}</ol>
      <div class="gb-ball" id="bl" aria-hidden="true"><b id="db">10</b><small>만 원</small></div>
      <div class="gb-me"><span>${person('#ca8a04', 'phone')}</span><b>민재</b></div>
      <div class="gb-helps" id="hp" aria-label="도와줄 사람"></div>
      <div class="cp-pick gb-pick" id="pk" hidden></div>
    </div>`, '<span class="gb-debt">빚 눈덩이</span>');
  const pk = el.querySelector('#pk');
  const paint = () => {
    el.querySelectorAll('.gb-cal li').forEach((li, j) => li.className = j < day ? 'past' : j === day ? 'now' : '');
    el.querySelector('#db').textContent = debt;
    el.querySelector('#bl').style.setProperty('--s', Math.min(1.9, .7 + (debt - 10) / 22).toFixed(2));
  };
  F.say(byLv({ e: '민재는 코인 기계에서 잃은 돈을 메우려고 SNS에서 모르는 사람에게 10만 원을 빌렸어요. 늦으면 날마다 돈이 붙는대요',
    m: '민재는 도박으로 잃은 돈을 메우려고 SNS 대리입금으로 10만 원을 빌렸어요. 하루 늦을 때마다 "지각비"가 붙는대요' }));
  paint();
  const ask = () => {
    const c = Q[k];
    pickAsk(F, pk, c.q, c.opts.map(o => Object.assign({}, o, { onWrong: () => { debt += o.add; day = Math.min(6, day + 1); paint(); } })), (first, o) => {
      if (first) score++; else wrong.push(['tell', 'police', 'call'][k]);
      const hp = el.querySelector('#hp'), h = helpers[o.h];
      hp.insertAdjacentHTML('beforeend', `<span class="gb-help"><span>${person(h.c)}</span><b>${esc(h.n)}</b></span>`);
      k++; day = Math.min(6, day + 1); paint();
      later(el, 1300, () => k < Q.length ? ask() : end());
    });
  };
  later(el, 1500, ask);
  const end = () => {
    el.querySelector('#bl').classList.add('melt');
    F.say('도와줄 사람이 셋이나 생겼어요. 이제 혼자가 아니에요', true);
    const max = 3;
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '확률을 꿰뚫은 탐정' }, { grade: 'A', title: '함정을 알아챈 탐정' }, { grade: 'B', title: '한 번 더 살펴볼 탐정' }, { grade: 'C', title: '다시 실험할 탐정' }]);
    later(el, 1200, () => {
      F.say('');
      keyCard(F, {
        title: '빚과 협박은 혼자 풀지 않아요',
        points: [
          { i: '털어놓기', t: '더 하거나 또 빌리지 말고, 믿을 만한 어른에게 말해요', miss: wrong.includes('tell') },
          { i: '협박', t: '메시지를 지우지 말고 캡처해 두고 112에 신고해요', miss: wrong.includes('police') },
          { i: '1336', t: '도박 문제 상담. 국번 없이, 무료. 전화는 9시~22시', miss: wrong.includes('call') },
        ],
        note: `점수 ${score} / ${max} · 빚은 ${debt}만 원에서 멈췄어요`, next: '결정의 순간으로',
      }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
    });
  };
}

// 결정의 순간: 친구가 보낸 도박 링크. 선택에 따라 다른 장면으로 가요.
const GAMBLE_DC = {
  bg: '#fef9c3', start: 'n1',
  meters: [{ id: 'wallet', label: '내 용돈', color: '#ca8a04' }, { id: 'friend', label: '친구 관계', color: '#ec4899' }, { id: 'life', label: '잠과 공부', color: '#6366f1' }],
  nodes: {
    n1: { who: '도윤', c: '#f97316', item: 'phone',
      text: { e: '친구 도윤이가 링크를 보냈어요. "이 게임 하면 진짜 돈 준대! 나 어제 3만 원 받았어. 너도 해 봐"', m: '도윤이가 링크를 보냈어요. "축구 경기 맞히면 바로 현금! 나 어제 3만 원 땀. 너도 해 봐"' },
      choices: [
        { t: '링크를 눌러 가입한다', tag: 'bad', fx: { wallet: -15, life: -10 }, next: 'n2a', res: '첫 판에 5천 원을 땄어요. 자꾸 생각이 나요.', why: '첫 당첨은 계속하게 만드는 미끼예요. 청소년이 돈을 거는 온라인 도박 사이트는 불법이에요.' },
        { t: '"돈 걸고 맞히는 건 도박이야. 난 안 할래"라고 답한다', tag: 'good', fx: { wallet: 10, life: 5, friend: -5 }, next: 'n2b', res: '도윤이가 "쳇"이라고 했지만 더 권하지 않았어요.', why: '분명하게 거절하는 것이 첫 번째 방패예요. 광고 링크는 차단하고 신고해요.' },
        { t: '링크는 누르지 않고 답장도 하지 않는다', tag: 'mid', fx: { wallet: 5 }, next: 'n2b', res: '나는 안전했지만, 도윤이는 계속 그 사이트를 해요.', why: '잘했어요. 다음엔 왜 위험한지 친구에게도 말해 줄 수 있어요.' },
      ] },
    n2a: { who: '나', c: '#65a30d', item: 'phone', next: 'n3',
      text: '사흘 뒤, 2만 원을 잃었어요. "한 번만 더 하면 본전을 찾을 것 같은데..."',
      choices: [
        { t: '바로 그만두고 앱을 지운 뒤 부모님께 털어놓는다', tag: 'good', fx: { wallet: 20, life: 15 }, res: '부모님이 놀랐지만 함께 방법을 찾자고 했어요.', why: '빨리 멈추고 털어놓을수록 피해가 작아요.' },
        { t: '본전을 찾으려고 더 건다', tag: 'bad', fx: { wallet: -20, life: -10 }, res: '이틀 만에 5만 원을 더 잃었어요.', why: '잃은 돈을 되찾으려 더 거는 "본전 생각"이 가장 흔한 함정이에요.' },
        { t: '친구에게 돈을 빌려서 한 번만 더 한다', tag: 'bad', fx: { wallet: -15, friend: -10 }, res: '돈도 잃고, 친구에게 갚을 돈까지 생겼어요.', why: '빌려서 하는 도박은 빚과 다툼으로 번져요.' },
      ] },
    n2b: { who: '도윤', c: '#f97316', next: 'n3',
      text: '몇 주 뒤, 도윤이가 수업 시간에도 몰래 경기 결과를 봐요. "점심값 5천 원만 빌려줘. 곧 따서 갚을게."',
      choices: [
        { t: '"요즘 걱정돼. 상담 선생님께 같이 가 볼래?"라고 말한다', tag: 'good', fx: { friend: 10, life: 5, wallet: 5 }, res: '도윤이가 잠깐 망설이다 "생각해 볼게"라고 했어요.', why: '비난 대신 걱정을 전하면 친구가 마음을 열기 쉬워요.' },
        { t: '친구니까 돈을 빌려준다', tag: 'bad', fx: { wallet: -10, friend: 5 }, res: '도윤이는 그 돈으로 또 걸었어요.', why: '도박하는 친구에게 돈을 빌려주면 도박을 더 오래 하게 될 수 있어요.' },
        { t: '반 친구들에게 "도윤이 도박한대"라고 말한다', tag: 'bad', fx: { friend: -15 }, res: '도윤이가 더 숨기 시작했어요.', why: '소문은 도움이 아니라 상처예요. 걱정은 본인과 어른에게 전해요.' },
      ] },
    n3: { who: '도윤', c: '#f97316', item: 'sad', next: 'n4',
      text: '도윤이가 털어놓아요. "빚이 30만 원이야. 부모님이 알면 끝이야. 비밀로 해 줘."',
      choices: [
        { t: '"혼자 해결하긴 어려워. 1336에 상담하고 어른께 같이 말하자"', tag: 'good', fx: { friend: 10, life: 10, wallet: 10 }, res: '도윤이와 함께 상담 선생님을 찾아갔어요.', why: '도박 문제 상담은 국번 없이 1336, 무료예요. 친구를 지키는 비밀은 "털어놓기"예요.' },
        { t: '비밀을 지키고 친구들끼리 돈을 모아 준다', tag: 'bad', fx: { wallet: -15, friend: 5 }, res: '빚은 잠깐 줄었지만 한 달 뒤 더 커졌어요.', why: '빚을 대신 막아 주면 도박이 멈추지 않아요. 어른의 도움이 필요해요.' },
        { t: '"한 번 크게 따서 갚으면 되잖아"라고 말한다', tag: 'bad', fx: { wallet: -10, life: -10, friend: -5 }, res: '도윤이는 큰돈을 걸었다가 빚이 두 배가 됐어요.', why: '도박 빚을 도박으로 갚을 수는 없어요. 확률은 처음부터 운영하는 쪽 편이에요.' },
      ] },
    n4: { who: '반 친구', c: '#a855f7', item: 'phone',
      text: { e: '주말 축구 결승전. 반 단톡방에 "용돈 걸고 이길 팀 맞히기 하자!"가 올라왔어요.', m: '주말 축구 결승전. 반 단톡방에 "한 명당 만 원씩 걸고 우승팀 맞히기 하자!"가 올라왔어요.' },
      choices: [
        { t: '"돈 말고, 진 쪽이 응원가 부르기 어때?"라고 제안한다', tag: 'good', fx: { friend: 10, wallet: 10, life: 5 }, res: '다들 "그게 더 재밌겠다"며 응원가를 골랐어요.', why: '돈을 걸지 않아도 경기는 충분히 재밌어요.' },
        { t: '적은 돈이니 괜찮다며 참여한다', tag: 'bad', fx: { wallet: -10, life: -5 }, res: '진 친구들 사이에 돈 문제로 다툼이 생겼어요.', why: '적은 돈이라도 돈을 걸고 결과를 맞히는 놀이는 도박 습관으로 이어질 수 있어요.' },
        { t: '조용히 단톡방에서 빠진다', tag: 'mid', fx: { wallet: 5 }, res: '나는 빠졌지만 내기는 그대로 열렸어요.', why: '빠진 것도 좋아요. 다른 놀이를 제안하면 친구들도 함께 지킬 수 있어요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '도박 방패', text: '나도 지키고, 흔들리는 친구 손도 잡았어요. 확률 탐정의 결말이에요.' },
    { min: 58, grade: 'A', title: '든든한 브레이크', text: '대부분의 순간에 멈출 줄 알았어요. 흔들렸던 장면만 다시 떠올려 봐요.' },
    { min: 40, grade: 'B', title: '흔들린 몇 주', text: '미끼에 끌린 순간이 있었어요. "본전 생각"이 들 때가 멈출 때예요.' },
    { min: 0, grade: 'C', title: '다시 해 볼 실험', text: '돈과 시간, 친구까지 잃은 결말이에요. 다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '미끼', t: '첫 당첨, "나 어제 땀"은 끌어들이는 미끼예요' },
    { i: '본전 생각', t: '잃은 돈을 되찾으려 더 걸 때가 바로 멈출 때예요' },
    { i: '1336', t: '나나 친구가 빠졌다면 1336(무료)과 어른에게 털어놓아요' },
  ],
};
