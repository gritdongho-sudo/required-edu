// 도박 예방관: 확률 실험실. 실험 노트 네 장(확률·광고 해부·빚 그래프·멈춤)을 차례로 해요. 넷을 다 통과해야 배지예요.
// 근거: 문화체육관광부 청소년 도박 예방 안내(1336, 찾아가는 예방교육), 국민콜 110 「도박문제 상담 1336」 안내(한국도박문제예방치유원),
// 법제처 찾기쉬운생활법령(이자제한법 최고 이자율 연 20%), 정책브리핑 「확률형 아이템 정보 공개 의무화」(게임산업법 시행령, 2024.3.22 시행).
// 모든 인물, 게임, 광고, 장소는 가상입니다. 도박하는 방법은 다루지 않아요.
HALLS.push({
  id: 'gamble', title: '확률 실험실', topic: '도박 예방', color: '#ca8a04', cs: '#854d0e', mark: '확',
  genre: '확률 실험실: 실험 노트 4장 9라운드 (확률, 광고 해부, 빚 그래프, 멈춤)',
  summary: '확률 연구원이 되어 실험 노트 네 장을 채워요. 코인 기계와 시뮬레이터, 뽑기 확률, 광고 해부, 빚 그래프, 멈춤 버튼까지.',
  concept: { e: '오늘 나는 과학실의 꼬마 확률 연구원이에요', m: '오늘 나는 확률 실험실 연구원이에요', h: '오늘 나는 확률 실험실 연구원이에요' },
  story: {
    e: '가상초등학교 과학실에 "돌리면 두 배!" 기계가 들어왔어요. 진짜 돈 대신 실험용 코인으로 실험 네 개를 해요. 실험 노트 네 장에 확인 도장을 받으면 배지를 받아요.',
    m: '가상중학교 과학실에 실험용 코인 기계가 들어왔어요. 요즘 친구들 휴대폰에는 "쉽게 돈 버는 게임" 광고와 대리입금 글이 자주 와요. 확률, 광고, 빚, 멈춤까지 실험 네 개로 속임수를 밝혀요.',
    h: '가상고등학교 과학실에 실험용 코인 기계가 들어왔어요. 불법 온라인 도박 광고와 대리입금이 친구들 사이로 번지고 있어요. 하우스 엣지부터 빚 그래프까지 실험 네 개로 구조를 밝혀요.',
  },
  go: '실험 1 시작',
  questPass: 0.6,
  questArt: id => gqQuestArt(id),
  quest: [
    { id: 'q1', tag: '확률', day: '실험 1', art: 'q1', title: '확률 실험: 기계는 누구 편?', what: '기계를 돌리고, 20명을 시뮬레이션하고, 뽑기 확률을 계산해요',
      story: { e: '실험용 코인으로 기계를 돌려 봐요. 친구 20명이 함께 하면 어떻게 될까요? 게임 뽑기 상자의 확률도 들여다봐요.', m: '실험용 코인으로 기계를 돌린 뒤, 20명이 몇백 판씩 하면 어떻게 되는지 시뮬레이터로 확인해요. 게임 뽑기 확률도 계산해요.' },
      clear: '실험 1 확인 도장! 오래 할수록 운영하는 쪽이 이긴다는 것을 그래프로 봤어요.',
      cards: [
        { t: '기계는 누구 편?', b: '도박 기계와 사이트는 오래 할수록 운영하는 쪽이 돈을 벌도록 짜여 있어요. 짧게는 따는 사람도 나오지만, 그것이 미끼예요.' },
        { t: { e: '확률은 기억하지 않아요', m: '확률은 기억하지 않아요', h: '하우스 엣지' }, b: { e: '열 번 꽝이 나와도 다음 판 확률은 그대로예요. "이번엔 꼭!"은 확률을 바꾸지 않아요.', m: '열 번 꽝이 나와도 다음 판 확률은 그대로예요. "이번엔 꼭!"은 확률을 바꾸지 않아요.', h: '건 돈 가운데 평균적으로 운영자 몫이 되는 비율이에요. 판이 쌓일수록 실제 결과가 이 비율에 가까워져요.' } },
      ], rounds: ['machine', 'sim', 'loot'] },
    { id: 'q2', tag: '해부', day: '실험 2', art: 'q2', title: '광고 해부', what: '광고에 이름표를 붙여 해부하고, 숨은 문구를 찾아요',
      story: '실험대 위에 SNS 광고, 대리입금 글, 게임 내기방 화면이 올라왔어요. 어떤 장치로 사람을 끌어들이는지 해부해요.',
      clear: '실험 2 확인 도장! 미끼, 거짓 약속, 숨긴 조건, 재촉을 가려냈어요.',
      cards: [
        { t: '광고 속 네 장치', b: '공짜·보너스 미끼, "무조건 수익" 같은 거짓 약속, 작은 글씨에 숨긴 조건, "오늘만!" 재촉. 하나라도 보이면 멈춰요.' },
        { t: '청소년과 도박', b: { e: '청소년은 돈을 거는 어떤 도박에도 참여할 수 없어요. "누구나 가입", "상품권 충전" 광고는 불법 사이트의 신호예요.', m: '허가 없는 온라인 도박 사이트는 불법이고, 청소년은 복권이나 스포츠 베팅처럼 허가된 것도 할 수 없어요. "학생도 가입", "상품권 충전"은 불법 사이트 신호예요.', h: '허가 없는 온라인 도박 사이트는 불법이고, 운영자뿐 아니라 이용한 사람도 처벌받을 수 있어요. 청소년은 복권이나 스포츠 베팅처럼 허가된 것도 할 수 없어요.' } },
      ], rounds: ['dissect', 'hunt'] },
    { id: 'q3', tag: '빚', day: '실험 3', art: 'q3', title: '빚 그래프', what: '대리입금 빚 그래프를 그리고, 불어나는 빚 눈덩이를 멈춰요',
      story: { e: '민재가 "조금만 더 갚으면 돼"라는 말에 돈을 빌렸어요. 빚이 어떻게 커지는지 막대그래프로 그려 보고 멈출 방법을 찾아요.', m: '민재가 SNS 대리입금으로 5만 원을 빌렸어요. 날마다 빚이 얼마가 되는지 그래프로 그려 보고, 눈덩이를 멈출 사람을 찾아요.' },
      clear: '실험 3 확인 도장! 빚은 혼자 끌어안지 않고 털어놓아야 멈춘다는 것을 알았어요.',
      cards: [
        { t: '대리입금이란?', b: { e: '돈을 대신 넣어 주고 짧은 기간 뒤 훨씬 많이 갚으라는 거예요. 늦으면 돈이 더 붙고 겁주는 연락이 오기도 해요.', m: '돈을 대신 보내 주고 며칠 뒤 큰 "수고비"를 붙여 받는 거예요. 법이 정한 최고 이자(1년에 20%)를 훨씬 넘는 불법 사채예요.' } },
        { t: '돌려막기', b: '빚을 갚으려고 다른 곳에서 또 빌리면 빚이 빚을 낳아요. 혼자 막으려 하지 말고 어른에게 털어놓아요.' },
      ], rounds: ['graph', 'debt'] },
    { id: 'q4', tag: '멈춤', day: '실험 4', art: 'q4', title: '멈춤 실험', what: '도박 문제 신호에 브레이크를 밟고, 멈출 때를 잡고, 마지막 결정을 내려요',
      story: '마지막 실험이에요. 친구 도윤이의 하루하루에서 위험 신호를 잡아 멈추고, "한 판만 더"를 이기는 방법을 찾아요.',
      clear: '실험 4 확인 도장! 실험 노트 네 장을 모두 채웠어요.',
      cards: [
        { t: '도박 문제 신호', b: '잃은 돈을 되찾으려 또 하기, 점점 더 많이 걸기, 숨기거나 거짓말하기, 돈 빌리기, 안 하면 짜증 나기, 잠과 공부 놓치기.' },
        { t: '본전 생각과 도움', b: { e: '잃은 돈을 되찾고 싶을 때가 바로 멈출 때예요. 부모님, 선생님, 1336(무료 상담)에 털어놓아요.', m: '잃은 돈을 되찾으려 더 걸 때가 멈출 때예요. 어른과 1336(무료, 9~22시)에 털어놓으면 함께 멈출 방법을 찾아요.' } },
      ], rounds: ['brake', 'decide'] },
  ],
  badge: '확률 탐정',
  help: ['1336', '1388', '112'],
  cards: [
    { t: '기계는 누구 편?', b: '도박 기계와 사이트는 오래 할수록 운영하는 쪽이 돈을 벌도록 만들어져 있어요. 처음 몇 번 따는 것은 계속하게 만드는 미끼예요.' },
    { t: '거의 맞을 뻔', b: '"아깝다!"를 일부러 자주 보여 주면 한 번만 더 하고 싶어져요. 아깝게 진 것도 그냥 진 거예요.' },
    { t: '청소년과 도박', b: { e: '청소년은 돈을 거는 어떤 도박에도 참여할 수 없어요. "누구나 가입", "상품권 충전" 광고는 불법 사이트의 신호예요.', m: '허가 없이 운영되는 온라인 도박 사이트는 불법이고, 청소년은 복권이나 스포츠 베팅처럼 허가된 것도 할 수 없어요. "누구나 가입", "상품권 충전"은 불법 사이트의 신호예요.' } },
    { t: '본전 생각과 도움', b: { e: '잃은 돈을 되찾고 싶어 더 걸고 싶을 때가 바로 멈출 때예요. 빌린 돈이나 빚은 혼자 해결하려 하지 말아요. 부모님, 선생님, 1336(무료 상담)에 털어놓아요.', m: '잃은 돈을 되찾으려 더 걸 때가 멈출 때예요. 대리입금이나 빚은 혼자 막으려 하지 말고 부모님, 선생님, 1336(무료 상담)에 털어놓아요.' } },
  ],
  stages: [
    { id: 'machine', label: '코인 기계', title: '기계를 10번 돌려 봐요', what: '기계를 돌리고, 100번 뒤 코인을 막대로 예상한 다음, 화면에 번쩍이는 미끼를 잡아요.',
      run(el, done, ctx) { gbMachine(el, done, ctx); } },
    { id: 'sim', label: '20명 시뮬레이터', title: '20명 확률 시뮬레이터', what: '판 수를 바꿔 가며 20명의 코인 그래프를 돌려 보고, 결과를 읽어요.',
      run(el, done, ctx) { gqSim(el, done, ctx); } },
    { id: 'loot', label: '뽑기 상자', title: '뽑기 상자 확률 실험', what: '뽑기 상자를 열어 보고, 확률표를 확인하고, 100명 가운데 몇 명이 전설을 얻을지 계산해요.',
      run(el, done, ctx) { gqLoot(el, done, ctx); } },
    { id: 'dissect', label: '광고 해부', title: '광고 해부대', what: '이름표(미끼, 거짓 약속, 숨긴 조건, 재촉, 끌어들이기)를 끌어다 광고의 알맞은 곳에 붙여요.',
      run(el, done, ctx) { gqDissect(el, done, ctx); } },
    { id: 'hunt', label: '광고 돋보기', title: '광고 돋보기: 웹툰 속 도박 광고', what: '웹툰을 보다 뜬 광고에서 도박으로 끌어들이는 수상한 문구를 시간 안에 찾아 눌러요.',
      run(el, done, ctx) { gbHunt(el, done, ctx); } },
    { id: 'ads', label: '알림 방어전', title: '밤마다 오는 알림 방어전', what: '시간 안에 불법 도박 광고는 왼쪽으로 차단, 괜찮은 알림은 오른쪽으로 보내요.',
      run(el, done, ctx) { gbAds(el, done, ctx); } },
    { id: 'graph', label: '빚 그래프', title: '빚 그래프 그리기', what: '대리입금 조건을 읽고 날짜별 빚 막대를 올려 그래프를 완성해요.',
      run(el, done, ctx) { gqGraph(el, done, ctx); } },
    { id: 'debt', label: '빚 멈추기', title: '불어나는 빚 눈덩이', what: '굴러오는 빚 눈덩이가 커지기 전에 사람을 누르거나 번호를 눌러 도움을 청해요.',
      run(el, done, ctx) { gbDebt(el, done, ctx); } },
    { id: 'brake', label: '멈춤 브레이크', title: '멈춤 브레이크 실험', what: '도윤이의 하루가 길 위 표지판으로 다가와요. 도박 문제 신호가 브레이크 칸에 오면 멈춤을 눌러요.',
      run(el, done, ctx) { gqBrake(el, done, ctx); } },
    { id: 'stop', label: '멈춤 타이머', title: '충동 멈춤 타이머', what: '"한 판만 더" 생각이 커지는 시간이 흘러가요. 알맞은 때에 멈추고, 차단하고, 도움을 청해요.',
      run(el, done, ctx) { gbStop(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 친구가 보낸 링크', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, GAMBLE_DC); } },
  ],
  reflect: {
    e: '네 실험 가운데 하나를 골라요. 그 실험에서 알게 된 것과, "돌리면 두 배!" 같은 말을 들으면 할 행동을 써 보세요.',
    m: '네 실험(확률, 광고 해부, 빚 그래프, 멈춤) 가운데 하나를 골라, 그래프나 광고에서 본 근거를 들어 내가 도박을 멀리할 까닭과 행동 한 가지를 써 보세요.',
    h: '네 실험 가운데 하나를 근거로, 청소년이 불법 도박과 대리입금에 빠지는 구조를 설명하고 나나 친구가 멈추기 위해 할 수 있는 일을 써 보세요.',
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
  if (typeof gpOn === 'function' && gpOn()) return gpMachineRound(el, done, ctx);
  const SEQ = [['h', 'h', 'h'], ['s', 'd', 'h'], ['s', 's', 'h'], ['d', 'h', 's'], ['h', 'd', 'd'], ['s', 's', 'd'], ['d', 's', 'h'], ['h', 'h', 's'], ['d', 'd', 's'], ['s', 's', 'h']];
  const PAY = { s: 90, h: 60, d: 60 }, BET = 10, N = SEQ.length;
  let coins = 100, n = 0, score = 0, busy = false, guess = 1000; const hist = [100], wrong = [];
  const F = elFrame(el, `<div class="el-fit gb-lab">
      <div class="gb-mach">
        <div class="gb-sign">돌리면 두 배!<small>실험용 코인 기계 · 진짜 돈이 아니에요</small></div>
        <div class="gb-reels">${[0, 1, 2].map(i => `<div class="gb-reel" id="r${i}">${gbSym('s')}</div>`).join('')}</div>
        <p class="gb-pay">별 셋: 90코인 · 같은 그림 셋: 60코인 · 한 번에 10코인</p>
        <button class="gb-spin" id="sp">돌리기</button>
        <div class="gb-flashes" id="fl" aria-live="polite"></div>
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
    const r = SEQ[n]; coins -= BET; SFX.mid();
    const reels = [0, 1, 2].map(i => el.querySelector('#r' + i));
    reels.forEach(x => x.classList.add('roll'));
    reels.forEach((x, i) => later(el, 260 + i * 200, () => { x.classList.remove('roll'); x.innerHTML = gbSym(r[i]); }));
    later(el, 760, () => {
      const win = r[0] === r[1] && r[1] === r[2], near = !win && r.filter(x => x === 's').length === 2;
      if (win) { coins += PAY[r[0]]; SFX.win(); }
      n++; hist.push(coins); draw(); busy = false;
      el.querySelector('#ct').textContent = `${n} / ${N}번`;
      nt.textContent = win ? `당첨! +${PAY[r[0]]}코인` : near ? '아깝다! 별이 하나 모자라요' : '꽝';
      nt.className = 'gb-note ' + (win ? 'win' : near ? 'near' : '');
      F.say(n === 1 ? '첫판부터 당첨! 기분이 좋아요. 계속 돌려 봐요' : near ? '"거의 맞을 뻔"이 자꾸 나와요' : `${n}번 돌렸어요`, win || null);
      if (n >= N) { el.querySelector('#sp').disabled = true; later(el, 900, predict); }
    });
  };
  // 예상하기: 막대를 밀어 100번 뒤 코인을 예상해요
  const predict = () => {
    F.say(`처음 100코인이 ${coins}코인이 됐어요. 이제 1000코인으로 100번 더 돌리면?`);
    pk.hidden = false; pk.classList.add('gb-guess');
    pk.innerHTML = `<p>1000코인으로 100번 더 돌리면 몇 코인이 남을까요? 막대를 밀어 예상해요</p>
      <div class="gb-gv"><b id="gv">1000</b><small>코인</small></div>
      <input type="range" id="gr" min="0" max="2000" step="50" value="1000" aria-label="예상 코인">
      <div class="gb-gl"><span>0</span><span>1000 (그대로)</span><span>2000</span></div>
      <button class="btn primary" id="gk">예상 확정</button>`;
    const gr = pk.querySelector('#gr'), gv = pk.querySelector('#gv');
    gr.oninput = () => { guess = +gr.value; gv.textContent = guess; gv.className = guess < 1000 ? 'down' : guess > 1000 ? 'up' : ''; };
    pk.querySelector('#gk').onclick = () => { pk.classList.remove('gb-guess'); pk.hidden = true; chart(); };
  };
  const chart = () => {
    let seed = 7, run;
    for (let t = 0; t < 40; t++) {
      let s = seed + t * 101; const R = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32, K = 'shd';
      let c = 1000; run = [c];
      for (let i = 0; i < 100; i++) { const a = K[Math.floor(R() * 3)], b = K[Math.floor(R() * 3)], d = K[Math.floor(R() * 3)]; c -= BET; if (a === b && b === d) c += PAY[a]; run.push(c); }
      if (c <= 850 && Math.max(...run) > 1000) break;
    }
    const end = run[run.length - 1], ok = guess < 1000, close = Math.abs(guess - end) <= 150;
    if (ok) { score++; if (close) score++; } else wrong.push('predict');
    if (!close) wrong.push('far');
    const hi = Math.max(1100, guess + 60, ...run), lo = Math.min(guess - 60, ...run) - 40;
    const gy = (50 - (guess - lo) / (hi - lo) * 46 - 2).toFixed(1);
    pk.hidden = false; pk.classList.add('gb-paper');
    pk.innerHTML = `<div class="pp-mast"><span>${propDate()}</span><b>가상일보</b><span>과학 실험면</span></div><h4 class="gb-hl">코인 기계 100번 더 돌려 보니, 1000코인이 ${end}코인으로</h4><div class="gb-big"><svg viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">${gbLine(run, lo, hi, 1000)}<line x1="0" x2="100" y1="${gy}" y2="${gy}" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3" vector-effect="non-scaling-stroke"/></svg>
      <span class="gb-lb s">시작 1000</span><span class="gb-lb e">끝 ${end}</span><span class="gb-lb g">내 예상 ${guess}</span></div>
      <p class="gb-sub">${ok ? (close ? '예상이 딱 맞았어요!' : '줄어든다는 예상은 맞았어요.') : '예상과 달리 코인이 줄었어요.'} 중간에 오르내려도, 돌릴수록 선은 아래로 내려가요. <small>(가상일보 체험 기자단 · 학습용 가상 기사)</small></p><button class="btn primary" id="wy">미끼 잡으러 가기</button>`;
    ok ? SFX.good() : SFX.bad();
    F.say(`내 예상 ${guess}, 실제 ${end}코인`, ok);
    pk.querySelector('#wy').onclick = () => { pk.hidden = true; pk.classList.remove('gb-paper'); lure(); };
  };
  // 미끼 잡기: 기계 화면에 뜨는 말 가운데 계속 돌리게 만드는 미끼만 눌러요
  const lure = () => {
    const L = pickLv([
      { t: '첫판부터 당첨!', bait: true }, { t: '아깝다! 별 하나 차이', bait: true }, { t: '지금은 행운 타임!', bait: true }, { t: '곧 잭팟이 터져요', bait: true },
      { t: '잃은 만큼 다시 딸 수 있어요', bait: true, lv: 'mh' }, { t: '오늘 운 좋은 날!', bait: true, lv: 'h' },
      { t: '한 판에 10코인' }, { t: '결과: 꽝' }, { t: `남은 코인 ${coins}` }, { t: '돌린 횟수 10번' }, { t: '기계 점검 시간', lv: 'mh' },
    ]);
    const q = shuffle(L), life = { e: 2000, m: 1600, h: 1250 }[lv()];
    let k = 0, live = 0, got = 0, fine = 0, over = false;
    const A = arcade(F, { lives: 3 }), fl = el.querySelector('#fl');
    el.querySelector('.gb-mach').classList.add('lure');
    const settle = () => { live--; if (!live && k >= q.length) fin(); };
    const pop = () => {
      if (over || k >= q.length) return;
      const x = q[k++], b = document.createElement('button');
      b.className = 'gb-fl'; b.textContent = x.t; b.style.setProperty('--fx', (8 + Math.random() * 54) + '%'); b.style.setProperty('--fy', (12 + Math.random() * 56) + '%');
      fl.appendChild(b); live++; let f = false;
      b.onclick = () => {
        if (f || over) return; f = true; b.disabled = true;
        if (x.bait) { got++; A.hit(); buzz(true); b.classList.add('caught'); F.say(`미끼 잡았어요: ${x.t}`, true); }
        else { A.miss(); buzz(false); b.classList.add('oops'); wrong.push('fact'); F.say('그건 사실 안내예요. 미끼가 아니에요', false); if (!A.lives) fin(); }
        later(el, 450, () => b.remove()); settle();
      };
      later(b, life, () => {
        if (f || over) return; f = true;
        if (x.bait) { A.soft(); SFX.bad(); wrong.push('bait'); F.say(`놓쳤어요. "${x.t}"도 미끼예요`, false); } else fine++;
        b.remove(); settle();
      });
      later(el, life * .62, pop);
    };
    const fin = () => {
      if (over) return; over = true; A.stop(); fl.innerHTML = ''; el.querySelector('.gb-mach').classList.remove('lure');
      score += got + fine;
      const max = 2 + q.length;
      later(el, 700, () => {
        F.say('');
        keyCard(F, {
          title: '도박 기계의 비밀',
          points: [
            { i: '확률', t: '처음부터 운영하는 쪽이 이기도록 짜여 있어요', miss: wrong.includes('predict') },
            { i: '오래 할수록', t: '오르내려도 결국 잃어요. "본전 찾기"는 더 큰 손해로 가요', miss: wrong.includes('far') },
            { i: '미끼', t: '첫판 당첨, "아깝다!", "행운 타임"은 멈추지 못하게 하는 장치예요', miss: wrong.includes('bait') },
          ],
          note: `점수 ${score} / ${max} · 최고 ${A.best} 콤보`, next: '시뮬레이터로',
        }, () => done({ score, max, wrong, skipEnd: true }));
      });
    };
    startPad(F, '미끼 잡기', '기계 화면에 말이 번쩍 떴다 사라져요. 계속 돌리게 만드는 미끼만 눌러 잡아요. 사실 안내는 누르지 않아요.', pop);
  };
}

function gbAds(el, done, ctx) {
  const items = shuffle(pickLv([
    { from: '모르는 번호', t: '[광고] 첫 충전 300% 보너스! 홀짝 1분이면 끝', bad: true, why: '불법 도박 광고예요. 큰 보너스는 끌어들이는 미끼예요' },
    { from: 'SNS 쪽지', t: '친구 초대하면 3만 포인트. 학생도 가입 OK', bad: true, why: '청소년을 노린 불법 도박 광고예요' },
    { from: '게임 단톡방', t: '오늘 축구 경기 맞히고 바로 현금 받기. 합법이니 걱정 마!', bad: true, why: '돈을 걸고 결과를 맞히는 것은 도박이에요. "합법"이라는 말에 속지 않아요' },
    { from: 'SNS 광고', t: '용돈 급할 때 대리입금! 수고비만 주면 바로 보내 드려요', bad: true, why: '대리입금은 큰 수고비를 붙이는 불법 사채일 수 있어요', lv: 'mh' },
    { from: '모르는 앱', t: '코인 넣고 돌리면 문화상품권 두 배! 학생 환영', bad: true, why: '돈을 넣고 돌려서 더 받는 것은 도박이에요', lv: 'e' },
    { from: '익명 쪽지', t: '그래프 게임, 터지기 전에 빼면 10배!', bad: true, why: '돈을 걸고 운에 맡기는 게임은 도박이에요', lv: 'h' },
    { from: '담임 선생님', t: '내일 체육복 챙겨 오세요', bad: false, why: '학교 안내예요. 괜찮아요' },
    { from: '택배 알림', t: '주문한 책이 문 앞에 도착했어요', bad: false, why: '내가 주문한 택배 알림이에요' },
    { from: '스포츠 뉴스', t: '주말 축구 경기 결과: 3 대 1', bad: false, why: '경기 결과 뉴스는 괜찮아요. 돈을 걸라는 말이 없어요' },
    { from: '엄마', t: '저녁 먹고 들어와', bad: false, why: '가족 메시지예요', lv: 'mh' },
  ]));
  const SEC = { e: 7, m: 5.5, h: 4.5 }[lv()];
  let i = 0, score = 0, lock = true, nb = 0, ng = 0, over = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit gb-night">
      <div class="gb-win" aria-hidden="true"></div>
      <div class="gb-bin bad" aria-hidden="true"><b>차단·신고함</b><span id="nb">0</span></div>
      <div class="gb-phone"><p class="gb-time">밤 10:42 <small id="ix"></small></p><div class="gb-card" id="cd" aria-live="polite"></div>
        <div class="gb-btns"><button class="gb-no" id="no" disabled>← 차단·신고</button><button class="gb-ok" id="ok" disabled>괜찮아요 →</button></div></div>
      <div class="gb-bin good" aria-hidden="true"><b>받은 알림</b><span id="ng">0</span></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const cd = el.querySelector('#cd'), bNo = el.querySelector('#no'), bOk = el.querySelector('#ok');
  const show = () => {
    const it = items[i]; lock = false; bNo.disabled = bOk.disabled = false;
    cd.className = 'gb-card in'; cd.style.transform = ''; cd.innerHTML = `<small>${esc(it.from)}</small><p>${esc(it.t)}</p>`;
    el.querySelector('#ix').textContent = `${i + 1} / ${items.length}`;
    SFX.mid();
    A.timer(Math.max(2.5, SEC - i * .15), () => pick(null));
  };
  const pick = block => {
    if (lock || over) return; lock = true; A.stop(); bNo.disabled = bOk.disabled = true;
    const it = items[i], ok = block !== null && it.bad === block;
    if (ok) {
      score++; A.hit(); buzz(true);
      if (block) el.querySelector('#nb').textContent = ++nb; else el.querySelector('#ng').textContent = ++ng;
      cd.className = 'gb-card ' + (block ? 'go-l' : 'go-r'); F.say(it.why, true);
    } else {
      wrong.push(it.bad ? 'missad' : 'overblock'); buzz(false); A.miss();
      cd.className = 'gb-card shake'; F.say((block === null ? '시간 초과! ' : '') + it.why, false);
    }
    i++;
    later(el, ok ? 750 : 1600, () => (i < items.length && A.lives) ? show() : end());
  };
  bNo.onclick = () => pick(true); bOk.onclick = () => pick(false);
  onKey(el, e => { if (lock || over) return; if (e.key === 'ArrowLeft') pick(true); if (e.key === 'ArrowRight') pick(false); });
  // 손가락으로 밀기: 왼쪽은 차단, 오른쪽은 괜찮아요
  let sx = null;
  cd.addEventListener('pointerdown', e => { if (!lock) { sx = e.clientX; cd.setPointerCapture && cd.setPointerCapture(e.pointerId); } });
  cd.addEventListener('pointermove', e => { if (sx !== null) cd.style.transform = `translateX(${e.clientX - sx}px) rotate(${(e.clientX - sx) / 20}deg)`; });
  cd.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; cd.style.transform = ''; if (Math.abs(dx) > 60) pick(dx < 0); });
  const end = () => {
    if (over) return; over = true; A.stop();
    for (let k = i; k < items.length; k++) wrong.push(items[k].bad ? 'missad' : 'overblock');
    F.say(''); cd.className = 'gb-card'; cd.innerHTML = `<p>${A.lives ? '알림을 다 정리했어요' : '기회를 다 썼어요'}</p>`;
    later(el, 600, () => keyCard(F, {
      title: '불법 도박 광고 알아보기',
      points: [
        { i: '미끼', t: '큰 보너스, 쉽고 빠른 돈, "학생도 OK"는 불법 광고 신호예요', miss: wrong.includes('missad') },
        { i: '거짓말', t: '"합법이니 걱정 마"라고 해도 돈을 걸면 도박이에요' },
        { i: '할 일', t: '열지 말고 차단·신고, 어른에게 알려요' },
        ...(lv() === 'e' ? [] : [{ i: '대리입금', t: '돈을 빌려준다는 광고는 불법 사채일 수 있어요' }]),
      ],
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보`, next: '다음 라운드로',
    }, () => done({ score, max: items.length, wrong, skipEnd: true })));
  };
  startPad(F, '알림 방어전', '밤마다 알림이 와요. 시간 안에 불법 도박 광고는 왼쪽(차단·신고), 괜찮은 알림은 오른쪽으로 보내요. 카드를 손가락으로 밀어도 돼요.', show);
}

function gbDebt(el, done, ctx) {
  if (typeof gpOn === 'function' && gpOn()) return gpDebtRound(el, done, ctx);
  const pad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  const Q = [
    { kind: 'who', q: byLv({ e: '빚이 생겼어요. 누구에게 털어놓을까요? 사람을 눌러요', m: '빚이 불어나요. 누구에게 털어놓을까요? 사람을 눌러요' }), key: 'tell' },
    { kind: 'dial', num: '112', q: byLv({ e: '"안 갚으면 친구들한테 다 말한다"는 협박 메시지! 캡처해 두고 경찰에 신고해요', m: '"안 갚으면 네 사진을 뿌린다"는 협박 메시지! 캡처해 두고 경찰에 신고해요' }), key: 'police', hint: '협박은 범죄예요. 경찰 신고는 112' },
    { kind: 'dial', num: '1336', q: '도박이 자꾸 생각나서 끊기 힘들어요. 도박 문제 상담 번호로 전화해요', key: 'call', hint: '도박 문제 상담은 국번 없이 1336, 무료예요' },
  ];
  const WHO = [
    { n: '부모님', c: '#22c55e', ok: true }, { n: '담임 선생님', c: '#3b82f6', ok: true, item: 'paper' },
    { n: '대리입금 업자', c: '#64748b', why: '또 빌리면 빚이 더 커져요', item: 'phone' }, { n: '도박하는 선배', c: '#ef4444', why: '"한 번 더 해서 갚자"는 함정이에요', item: 'phone' },
  ];
  const RATE = { e: 1400, m: 1100, h: 900 }[lv()];
  let k = 0, debt = 10, score = 0, first = true, dial = '', rolling = false, over = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit gb-street gb-roll">
      <svg class="gb-hill" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 18 L100 52 L100 60 L0 60z" fill="#e2e8f0" stroke="#1f1b4d" stroke-width=".8"/></svg>
      <div class="gb-ball" id="bl" aria-hidden="true"><b id="db">10</b><small>만 원</small></div>
      <div class="gb-me"><span>${person('#ca8a04', 'phone')}</span><b>민재</b></div>
      <div class="gb-task" id="tk"><p id="tq"></p><div class="gb-who" id="wh" hidden>${WHO.map((w, i) => `<button class="gb-pp" data-i="${i}"><span>${person(w.c, w.item || '')}</span><b>${w.n}</b></button>`).join('')}</div>
        <div class="gb-pad" id="pd" hidden><div class="gb-scr" id="sc">번호를 눌러요</div><div class="gb-keys">${pad.map(x => `<button class="gb-key" data-k="${x}">${x}</button>`).join('')}</div><div class="gb-dbtn"><button id="del">지우기</button><button id="call" class="go">통화</button></div></div></div>
      <div class="gb-helps" id="hp" aria-label="도와줄 사람"></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const paint = () => {
    el.querySelector('#db').textContent = debt;
    const p = Math.min(1, (debt - 10) / 30);
    el.querySelector('#bl').style.setProperty('--s', (.7 + p * 1.1).toFixed(2));
    const t = Math.min(1, (k + (debt % 6) / 6) / Q.length);
    el.querySelector('#bl').style.setProperty('--px', (12 + t * 48).toFixed(1) + '%');
    el.querySelector('#bl').style.setProperty('--py', (32 + t * 28).toFixed(1) + '%');
  };
  const roll = () => { if (!rolling || over) return; debt++; paint(); if (debt % 3 === 0) SFX.mid(); later(el, RATE, roll); };
  paint();
  const helper = key => {
    const h = { tell: { n: '어른', c: '#22c55e' }, police: { n: '경찰 112', c: '#3b82f6' }, call: { n: '상담 1336', c: '#ca8a04' } }[key];
    el.querySelector('#hp').insertAdjacentHTML('beforeend', `<span class="gb-help"><span>${person(h.c)}</span><b>${esc(h.n)}</b></span>`);
  };
  const ask = () => {
    const c = Q[k]; first = true; dial = '';
    el.querySelector('#tq').textContent = c.q; F.say(c.q);
    el.querySelector('#wh').hidden = c.kind !== 'who'; el.querySelector('#pd').hidden = c.kind !== 'dial';
    el.querySelector('#sc').textContent = '번호를 눌러요';
    rolling = true; later(el, RATE, roll);
    A.timer({ e: 20, m: 16, h: 13 }[lv()], () => { debt += 4; paint(); fail(c.hint || '시간이 다 됐어요. 혼자 끌어안으면 빚이 커져요', true); });
  };
  const fail = (why, timeout) => {
    buzz(false); if (first) wrong.push(Q[k].key); first = false; debt += 3; paint();
    F.say((timeout ? '시간 초과! ' : '') + why, false);
    if (!A.miss()) return end();
    if (timeout) next(false);
  };
  const next = ok => {
    rolling = false; A.stop(); if (ok) helper(Q[k].key); k++;
    if (k < Q.length) later(el, 1100, ask); else end();
  };
  const win = msg => { if (first) score++; A.hit(); buzz(true); F.say(msg, true); next(true); };
  el.querySelectorAll('.gb-pp').forEach(b => b.onclick = () => {
    if (over || Q[k].kind !== 'who' || !rolling) return;
    const w = WHO[+b.dataset.i];
    if (w.ok) { b.classList.add('right'); win(`${w.n}께 털어놓았어요. 혼자 끌어안지 않는 것이 첫걸음이에요`); }
    else { b.classList.add('miss'); b.disabled = true; fail(w.why); }
  });
  const sc = el.querySelector('#sc');
  el.querySelectorAll('.gb-key').forEach(b => b.onclick = () => { if (over || !rolling || Q[k].kind !== 'dial') return; if (dial.length < 6) dial += b.dataset.k; sc.textContent = dial; SFX.mid(); });
  el.querySelector('#del').onclick = () => { dial = dial.slice(0, -1); sc.textContent = dial || '번호를 눌러요'; };
  el.querySelector('#call').onclick = () => {
    if (over || !rolling || Q[k].kind !== 'dial') return;
    const c = Q[k];
    if (dial === c.num) { sc.textContent = `${c.num} 연결 (연습)`; win(c.key === 'police' ? '신고했어요. 겁주며 돈을 요구하는 것은 범죄예요' : '상담을 시작했어요. 1336은 무료예요'); }
    else { dial = ''; sc.textContent = '번호를 눌러요'; fail(c.hint); }
  };
  const end = () => {
    if (over) return; over = true; rolling = false; A.stop();
    for (let j = k + 1; j < Q.length; j++) wrong.push(Q[j].key);
    el.querySelector('#tk').hidden = true;
    el.querySelector('#bl').classList.add('melt');
    F.say(A.lives ? '도와줄 사람이 셋이나 생겼어요. 눈덩이가 멈췄어요' : '기회를 다 썼어요. 그래도 지금이라도 도움을 청하면 멈출 수 있어요', !!A.lives);
    const max = 3;
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '확률을 꿰뚫은 탐정' }, { grade: 'A', title: '함정을 알아챈 탐정' }, { grade: 'B', title: '한 번 더 살펴볼 탐정' }, { grade: 'C', title: '다시 실험할 탐정' }]);
    later(el, 1200, () => caseWave(F, { title: '눈덩이 그다음', skin: 'phone', say: '휴대폰으로 유혹과 협박이 와요. 알맞게 골라요', cases: GB_DEBT_CASES }, w => {
      score += w.score; wrong.push(...w.wrong); const mx = max + w.max;
      F.say('');
      keyCard(F, {
        title: '빚과 협박은 혼자 풀지 않아요',
        points: [
          { i: '털어놓기', t: '더 하거나 또 빌리지 말고, 믿을 만한 어른에게 말해요', miss: wrong.includes('tell') },
          { i: '협박', t: '메시지를 지우지 말고 캡처해 두고 112에 신고해요', miss: wrong.includes('police') },
          { i: '1336', t: '도박 문제 상담. 국번 없이, 무료. 전화는 9시~22시', miss: wrong.includes('call') },
          { i: '내 계좌', t: '통장이나 계좌는 빌려주지도 팔지도 않아요. 범죄에 쓰여요', miss: wrong.includes('b2') },
        ],
        four: true, note: `점수 ${score} / ${mx} · 빚은 ${debt}만 원에서 멈췄어요`, next: '다음 라운드로',
      }, () => done(Object.assign({ score, max: mx, wrong, skipEnd: true }, g)));
    }));
  };
  startPad(F, '빚 눈덩이 멈추기', '시간이 갈수록 빚 눈덩이가 굴러오며 커져요. 알맞은 사람을 누르거나 번호를 눌러 빨리 도움을 청해요.', ask);
}

// 결정의 순간: 친구가 보낸 도박 링크. 선택에 따라 다른 장면으로 가요.
const GAMBLE_DC = {
  scene: () => (typeof gpOn === 'function' && gpOn()) ? gdcScene() : null,
  bg: '#fef9c3', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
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
    n4: { who: '반 친구', c: '#a855f7', item: 'phone', next: 'n5',
      text: { e: '주말 축구 결승전. 반 단톡방에 "용돈 걸고 이길 팀 맞히기 하자!"가 올라왔어요.', m: '주말 축구 결승전. 반 단톡방에 "한 명당 만 원씩 걸고 우승팀 맞히기 하자!"가 올라왔어요.' },
      choices: [
        { t: '"돈 말고, 진 쪽이 응원가 부르기 어때?"라고 제안한다', tag: 'good', fx: { friend: 10, wallet: 10, life: 5 }, res: '다들 "그게 더 재밌겠다"며 응원가를 골랐어요.', why: '돈을 걸지 않아도 경기는 충분히 재밌어요.' },
        { t: '적은 돈이니 괜찮다며 참여한다', tag: 'bad', fx: { wallet: -10, life: -5 }, res: '진 친구들 사이에 돈 문제로 다툼이 생겼어요.', why: '적은 돈이라도 돈을 걸고 결과를 맞히는 놀이는 도박 습관으로 이어질 수 있어요.' },
        { t: '조용히 단톡방에서 빠진다', tag: 'mid', fx: { wallet: 5 }, res: '나는 빠졌지만 내기는 그대로 열렸어요.', why: '빠진 것도 좋아요. 다른 놀이를 제안하면 친구들도 함께 지킬 수 있어요.' },
      ] },
    n5: { who: '나', c: '#65a30d', item: 'phone',
      text: { e: 'SNS에 "용돈 급할 때 바로 빌려줌! 일주일 뒤 조금만 더 갚으면 끝"이라는 광고가 떴어요. 같은 반 친구가 "이거 해 볼까?" 하고 물어요.', m: 'SNS에 "대리입금 해 드려요. 5만 원 빌리면 일주일 뒤 7만 원, 늦으면 하루 1만 원씩"이라는 글이 떴어요. 같은 반 친구가 "이거 해 볼까?" 하고 물어요.' },
      choices: [
        { t: { e: '"빌린 것보다 훨씬 많이 갚아야 해. 하지 말고 어른께 말하자"라고 하고 글을 신고한다', m: '"수고비가 너무 커서 빚이 금방 불어나. 하지 말고 어른께 말하자"라고 하고 글을 신고한다' }, tag: 'good', fx: { wallet: 10, friend: 10, life: 5 }, res: '친구가 빌리지 않았고, 선생님이 반 전체에 조심하라고 알렸어요.', why: { e: '이런 돈은 빌린 것보다 훨씬 많이 갚아야 해서 빚이 금방 불어나요. 못 갚으면 겁주는 연락이 오기도 해요.', m: '대리입금은 짧은 기간에 큰 수고비를 붙여 빚을 키우고, 못 갚으면 협박으로 번지기도 해요.' } },
        { t: '나는 안 하지만 친구 일이니 말리지 않는다', tag: 'mid', fx: { friend: -5 }, res: '친구는 돈을 빌렸고, 일주일 뒤 갚을 돈이 걱정이에요.', why: '나를 지킨 것은 좋아요. 친구에게도 왜 위험한지 말해 주면 더 좋아요.' },
        { t: '급할 때 쓰면 편하겠다며 연락처를 저장해 둔다', tag: 'bad', fx: { wallet: -15, life: -10 }, res: '며칠 뒤 정말 돈이 급해 연락하고 말았어요.', why: '"급할 때만"이 빚 눈덩이의 시작이에요. 급한 돈 문제는 어른과 먼저 이야기해요.' },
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

// 광고 돋보기: 웹툰을 보다 뜬 불법 도박 광고에서 수상한 문구 찾기. 광고 밖 웹툰 화면과 "광고" 표시는 괜찮은 곳이에요.
function gbHunt(el, done, ctx) {
  if (typeof gpOn === 'function' && gpOn()) return gpHuntRound(el, done, ctx);
  const T = {
    age: { n: '청소년 가입', t: '청소년은 어떤 도박에도 참여할 수 없어요. 청소년 가입을 내세우는 것부터 불법 사이트라는 신호예요.' },
    bonus: { n: '충전 보너스', t: '충전할수록 보너스를 준다는 것은 돈을 더 넣게 만드는 미끼예요.' },
    sure: { n: '무조건 수익', t: '도박에 "무조건 수익"은 없어요. 오래 할수록 운영하는 쪽이 이기게 되어 있어요.' },
    pay: { n: '상품권 충전', t: { e: '문화상품권이나 기프티콘으로 돈을 넣으라고 하면 의심해요. 청소년을 노리는 불법 도박에서 자주 쓰는 방법이에요.', m: '문화상품권이나 기프티콘으로 충전하게 하는 것은 청소년을 노리는 불법 도박에서 자주 보이는 방법이에요.' } },
    invite: { n: '친구 초대', t: '친구를 데려오면 돈을 준다는 것은 친구까지 끌어들이게 하는 방법이에요.' },
  };
  if (lv() === 'h') T.hurry = { n: '시간 재촉', t: '"3분 뒤 마감"처럼 재촉하면 생각할 틈 없이 누르게 돼요.' };
  const sp = (id, txt, cls) => `<button class="hu-spot hw-${cls || 'tx'}" data-id="${id}">${txt}</button>`;
  const scene = `<div class="hw" role="group" aria-label="웹툰 화면과 광고">
    <div class="hw-top">${sp('title', '가상툰 · 우리 반 히어로 12화', 'title')}<span aria-hidden="true">···</span></div>
    <div class="hw-body">
      ${sp('toon', `<span class="hw-panel">${person('#22c55e', '')}${person('#f97316', 'phone')}<i class="hw-bub">내일 결승전 응원 가자!</i></span>`, 'toon')}
      <div class="hw-ad">${sp('adtag', '광고', 'adtag')}
        <p class="hw-brand">가상벳 <small>스포츠 맞히기</small></p>
        ${sp('age', '만 14세 이상 누구나 가입 OK')}
        ${sp('bonus', '첫 충전 300% 보너스!', 'big')}
        ${sp('sure', '원금 100% 보장, 무조건 수익')}
        ${sp('pay', '문화상품권·기프티콘으로 바로 충전')}
        ${sp('invite', '친구 초대하면 1명당 1만 원')}
        ${T.hurry ? sp('hurry', '오늘만! 3분 뒤 마감', 'hurry') : ''}
      </div>
    </div>
    <div class="hw-bot">${sp('cmt', '댓글 1,284', 'btn')}${sp('next', '다음 화 보기', 'btn')}</div>
  </div>`;
  hunt(el, done, ctx, {
    scene, targets: T, cls: 'hu-page', noteTitle: '수사 노트',
    decoys: { title: '웹툰 제목은 평범한 화면이에요.', toon: '웹툰 그림은 문제가 없어요.', adtag: '"광고"라고 밝힌 표시는 정상이에요. 문제는 광고 내용이에요.', cmt: '댓글 수는 평범한 웹툰 화면이에요.', next: '다음 화 버튼은 평범한 웹툰 화면이에요.' },
    title: '광고 돋보기: 웹툰 속 도박 광고',
    intro: { e: '웹툰을 보는데 광고가 떴어요. 도박으로 끌어들이는 수상한 문구 5곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 기회가 줄어요.', m: '웹툰을 보는데 광고가 떴어요. 도박으로 끌어들이는 수상한 문구 5곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 기회가 줄어요.', h: '웹툰을 보는데 광고가 떴어요. 도박으로 끌어들이는 수상한 문구 6곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 기회가 줄어요.' },
    say: '광고 속 수상한 문구를 찾아 눌러요', sec: { e: 90, m: 70, h: 60 }, next: '알림 방어전으로',
  });
}

// ---- 빚 멈추기 뒤에 덧붙인 상황 카드 ----
// 근거: 사행산업통합감독위원회·한국도박문제예방치유원 청소년 도박 예방 자료(1336), 전자금융거래법(통장·계좌 등 접근매체 양도 금지),
// 이자제한법(최고 이자율 연 20%), 경찰청 대리입금 주의 안내.
const GB_DEBT_CASES = [
  { id: 'b1', tag: '문자', q: '"[이벤트] 첫 충전 100% 보너스! 지금 가입하면 3만 원 지급" 링크가 왔어요.', opts: [
    { t: '링크를 누르지 않고 지우고 차단해요', ok: true, why: '청소년을 노리는 불법 도박 광고예요. 보너스는 끌어들이는 미끼예요.' },
    { t: '보너스만 받고 바로 나와요', why: '가입하는 순간 개인정보가 넘어가고 미끼에 걸려요.' },
    { t: '친구들 단톡방에 공유해요', why: '친구까지 위험해져요.' },
  ] },
  { id: 'b2', who: '모르는 계정', q: { e: '"네 통장 잠깐 빌려주면 하루에 5만 원 줄게."', m: '"네 통장 계좌 잠깐 빌려주면 하루에 5만 원 줄게."' }, opts: [
    { t: '거절하고 어른에게 알려요', ok: true, why: { e: '빌려준 통장은 도박 돈이나 남을 속여 빼앗은 돈을 옮기는 데 쓰여요. 빌려준 사람도 벌을 받을 수 있어요.', m: '빌려준 계좌는 도박이나 사기 돈을 옮기는 데 쓰이고, 빌려준 사람도 처벌받을 수 있어요.' } },
    { t: '하루만 빌려줘요', why: '하루만이어도 범죄에 쓰일 수 있어요.' },
    { t: { e: '내 통장 말고 동생 통장을 알려 줘요', m: '내 계좌 말고 동생 계좌를 알려 줘요' }, why: { e: '누구의 통장이든 빌려주면 안 돼요.', m: '누구의 계좌든 빌려주면 안 돼요.' } },
  ] },
  { id: 'b3', who: '돈 빌려준 사람', q: '"내일까지 못 갚으면 네 사진이랑 학교 SNS에 뿌린다."', opts: [
    { t: '메시지를 캡처해 두고 보호자와 함께 112에 신고해요', ok: true, why: '돈을 받으려고 겁주는 것은 범죄예요. 증거를 남기고 혼자 갚으려 하지 말아요.' },
    { t: '다른 데서 돈을 빌려 갚아요', why: '빚이 빚을 낳아요. 어른과 112에 알려요.' },
    { t: '무서워서 메시지를 다 지워요', why: '지우면 증거가 사라져요.' },
  ] },
  { id: 'b4', who: '도박을 끊은 친구', q: '"요즘 너무 심심해. 딱 한 번만 다시 해 볼까?"', opts: [
    { t: '"같이 다른 거 하자. 힘들면 1336에 같이 전화해 보자"', ok: true, why: '끊은 뒤 다시 하고 싶은 마음은 흔해요. 다른 활동과 상담이 다시 빠지는 것을 막아 줘요.' },
    { t: '"딱 한 번은 괜찮지"', why: '"딱 한 번"이 다시 빠지는 시작이 돼요.' },
    { t: '"넌 의지가 약해"라고 해요', why: '탓하기보다 함께 버틸 방법을 찾아요.' },
  ] },
  { id: 'b5', tag: '계산해 봐요', q: '대리입금 5만 원에 일주일 수고비 2만 원. 이게 이자라면 어느 정도일까요?', lv: 'mh', opts: [
    { t: '일주일에 40%로, 법이 정한 최고 이자율(연 20%)보다 훨씬 높아요', ok: true, why: '2만 원을 5만 원으로 나누면 40%, 이게 겨우 일주일 이자예요. 법은 1년에 20%를 넘는 이자를 받지 못하게 해요.' },
    { t: '1년에 40% 정도라 조금 비싼 편이에요', why: '40%는 1년이 아니라 일주일 만에 붙는 거예요.' },
    { t: '친구 사이 수고비라 이자가 아니에요', why: '이름을 수고비라 붙여도 빌린 돈에 붙는 돈이에요.' },
  ] },
  { id: 'b5e', tag: '게임', q: '게임에서 "확률 뽑기 한 번 더! 이번엔 꼭 나와요"라는 창이 떠요. 용돈은 이미 다 썼어요.', lv: 'e', opts: [
    { t: '창을 닫고 게임을 멈춘 뒤 보호자와 이야기해요', ok: true, why: '"이번엔 꼭"이라는 말은 확률을 바꾸지 않아요. 용돈을 넘겨 쓰지 않아요.' },
    { t: '부모님 카드로 한 번만 더 해요', why: '허락 없이 쓰면 안 돼요. 한 번이 여러 번이 돼요.' },
    { t: '친구에게 빌려서 해요', why: '빌린 돈으로 뽑기를 하면 빚이 생겨요.' },
  ] },
];

// 충동 멈춤 타이머(타이밍). 인물, 계정, 앱은 모두 가상이에요.
function gbStop(el, done, ctx) {
  const MORE = { id: 'more', t: '본전 찾게 한 판 더', why: '잃은 것을 되찾으려 더 걸 때가 바로 멈출 때예요' };
  const BORROW = { id: 'borrow', t: '친구에게 돈 빌려 한 번 더', why: '빌린 돈으로 다시 하면 빚과 걱정만 커져요' };
  timeRush(el, done, ctx, {
    cls: 'tm-gamble', pop: '멈춤 성공!',
    rounds: [
      { tag: 'chase', who: { e: '과학실, 코인 기계', m: '밤 10시, 내 휴대폰' },
        q: { e: '실험용 코인을 기계에 다 잃었어요. "한 번만 더 하면 되찾을 것 같아!" 생각이 점점 커져요.', m: '게임 속 뽑기에 용돈을 계속 썼는데 원하는 건 안 나왔어요. "한 번만 더 하면 본전"이라는 생각이 점점 커져요.' },
        sec: { e: 12, m: 10, h: 9 },
        segs: [{ id: 'lose', a: 0, b: .35, t: '방금 잃음', tone: 'go' }, { id: 'urge', a: .35, b: .72, t: '충동 커짐', tone: 'go' }, { id: 'deep', a: .72, b: 1, t: { e: '또 넣음', m: '또 결제' }, tone: 'stop' }],
        acts: [
          { id: 'off', t: { e: '손 떼고 기계에서 물러나기', m: '멈추고 앱 끄기' }, why: '먼저 멈춰요. 화면을 끄면 생각도 잠시 쉬어요' },
          { id: 'other', t: '밖에 나가 몸 움직이기', why: '먼저 멈춘 다음 다른 활동으로 마음을 돌려요' },
          MORE,
          { id: 'next', t: { e: '친구 코인 빌려서 넣기', m: '용돈 미리 당겨 쓰기' }, why: { e: '빌려서 하면 잃는 것만 커져요', m: '다음 달 용돈까지 쓰면 잃는 것만 커져요' } },
        ],
        steps: [
          { act: 'off', seg: ['lose', 'urge'], ok: '멈췄어요! 잃은 건 잃은 거예요', when: { e: '코인을 또 넣기 전에 멈춰요', m: '"한 판 더"가 결제로 이어지기 전에 멈춰요' } },
          { act: 'other', seg: ['lose', 'urge'], ok: '몸을 움직이니 생각이 가라앉았어요', when: '충동이 커지기 전에 다른 활동으로 바꿔요' },
        ],
        late: '또 해 버렸어요. "본전 생각"이 들 때가 바로 멈출 때예요' },
      { tag: 'loan', who: { e: '저녁, 게임 채팅', m: '저녁 8시, SNS 메시지' },
        q: { e: '용돈을 다 썼어요. 잠시 뒤 게임 채팅에 모르는 사람이 "돈 빌려줄게. 나중에 조금만 더 갚으면 돼"라고 보내요.', m: '용돈이 다 떨어졌어요. 잠시 뒤 모르는 계정에서 "급하면 대리입금 해 드려요. 수고비만 주세요" 메시지가 와요.' },
        sec: { e: 13.5, m: 11, h: 9.5 },
        segs: [{ id: 'empty', a: 0, b: .42, t: '돈 떨어짐', tone: 'go' }, { id: 'dm', a: .42, b: .8, t: { e: '채팅 옴', m: 'DM 도착' }, tone: 'go' }, { id: 'late', a: .8, b: 1, t: '밤', tone: 'calm' }],
        acts: [
          { id: 'off', t: '멈추고 휴대폰 내려놓기', why: '먼저 멈춰요. 돈이 떨어진 바로 그때가 멈출 때예요' },
          { id: 'block', t: { e: '차단하고 어른께 알리기', m: '계정 차단하고 신고하기' }, why: '먼저 멈추고, 메시지가 오면 바로 차단하고 신고해요' },
          { id: 'take', t: { e: '빌려서 한 번 더 하기', m: '대리입금 받고 한 판 더' }, why: { e: '모르는 사람이 빌려주는 돈은 훨씬 많이 갚으라고 할 수 있어요', m: '대리입금은 큰 수고비가 붙는 불법 사채일 수 있어요. 빚이 금방 불어나요' } },
          BORROW,
        ],
        steps: [
          { act: 'off', seg: ['empty'], ok: '휴대폰을 내려놨어요', when: '돈이 떨어진 바로 그때 멈춰요' },
          { act: 'block', seg: ['dm'], ok: { e: '차단하고 엄마께 알렸어요!', m: '대리입금 계정을 차단하고 신고했어요!' }, when: '먼저 멈추고, 메시지가 온 그때 바로 차단해요' },
        ],
        late: { e: '밤이 깊었어요. 돈을 빌려준다는 메시지는 답하지 말고 차단하고 어른께 알려요', m: '밤이 깊었어요. 대리입금 메시지는 답하지 말고 바로 차단하고 신고해요' } },
      { tag: 'help', who: '다음 날 쉬는 시간, 도윤이',
        q: { e: '도윤이가 "자꾸 그 기계 생각이 나. 엄마한테 말하기 무서워"라고 해요.', m: '도윤이가 "어제 또 했어. 잃은 거 찾으려고. 부모님께 말하기 무서워"라고 해요.' },
        sec: { e: 13.5, m: 11, h: 10 },
        segs: [{ id: 'now', a: 0, b: .5, t: '쉬는 시간', tone: 'go' }, { id: 'after', a: .5, b: .85, t: '방과 후', tone: 'go' }, { id: 'night', a: .85, b: 1, t: '밤', tone: 'calm' }],
        acts: [
          { id: 'listen', t: '끝까지 들어 주기', why: '먼저 도윤이 이야기를 끝까지 들어 줘요' },
          { id: 'adult', t: { e: '선생님께 같이 가기', m: '상담 선생님께 같이 가거나 1336에 같이 전화하기' }, why: '먼저 들어 준 다음 어른에게 함께 가요' },
          { id: 'win', t: '"한 번 더 해서 갚아" 하기', why: '본전을 찾으려 할수록 더 잃어요' },
          { id: 'lend', t: '내 돈 빌려주기', why: '돈을 빌려주면 다시 하게 될 수 있어요. 어른과 상담이 필요해요' },
        ],
        steps: [
          { act: 'listen', seg: ['now'], ok: '도윤이가 "들어 줘서 고마워"라고 했어요', when: '도윤이가 말할 때 바로 들어 줘요' },
          { act: 'adult', seg: ['now', 'after'], ok: { e: '선생님이 도윤이를 함께 도와주기로 했어요', m: '상담 선생님과 함께 1336 상담을 시작했어요' }, when: '그날 학교에 있을 때 어른에게 이어 줘요' },
        ],
        late: '하루가 지났어요. 친구의 고민은 미루지 말고 그날 어른에게 이어 줘요' },
      { tag: 'bet', who: { e: '쉬는 시간, 교실 뒤', m: '방과 후, 친구 집' },
        q: { e: '친구들이 딱지치기를 하다가 "진 사람이 천 원씩 내기!"라고 해요. 다들 나를 쳐다봐요.', m: '친구들이 휴대폰 게임을 하다가 "한 판에 5천 원씩 내기 하자!"고 해요. 지면 "두 배로 한 판 더"가 나올 분위기예요.' },
        sec: { e: 12, m: 10, h: 8.5 },
        segs: [{ id: 'ask', a: 0, b: .4, t: '내기 제안', tone: 'go' }, { id: 'play', a: .4, b: .75, t: '게임 중', tone: 'go' }, { id: 'up', a: .75, b: 1, t: { e: '돈 오감', m: '판 커짐' }, tone: 'stop' }],
        acts: [
          { id: 'no', t: '"돈 거는 건 안 할래" 말하기', why: '먼저 내기 말이 나올 때 돈은 걸지 않겠다고 분명하게 말해요' },
          { id: 'swap', t: '"진 사람이 다음 판 심판 보기" 제안하기', why: '돈은 안 건다고 말한 다음, 돈 없는 벌칙을 제안해요' },
          { id: 'fun', t: '돈 없이 끝까지 같이 놀기', why: '돈 없는 벌칙으로 정한 다음, 게임을 즐겨요' },
          { id: 'small', t: '"천 원쯤은 괜찮아" 하고 끼기', why: '적은 돈이라도 돈을 걸고 승부를 내면 도박 습관이 시작될 수 있어요' },
          { id: 'double', t: '"이기면 두 배!" 판 키우기', why: '판을 키우면 잃는 돈도, 친구끼리 다툼도 커져요' },
          { id: 'owe', t: '돈 없으니 친구에게 빌려서 끼기', why: '빌려서 하는 내기는 빚과 다툼으로 번져요' },
        ],
        steps: [
          { act: 'no', seg: ['ask'], ok: '분명하게 말했어요. 돈을 걸면 놀이가 도박처럼 변해요', when: '게임이 벌써 시작됐어요. 다음엔 내기 말이 나올 때 바로 말해요' },
          { act: 'swap', seg: ['ask', 'play'], ok: '"그게 더 웃기겠다!" 다들 돈 없이 하기로 했어요', when: '돈이 오가기 전에 다른 벌칙을 제안해요' },
          { act: 'fun', seg: ['play'], ok: '돈 없이도 승부는 충분히 재밌었어요', when: '벌칙을 정한 다음 게임하는 동안 즐겨요' },
        ],
        late: { e: '돈이 오가고 다툼이 생겼어요. 내기 말이 나올 때 "돈은 빼자"고 말해요', m: '판이 커지고 돈 때문에 다툼이 생겼어요. 내기 말이 나올 때 "돈은 빼자"고 말해요' } },
    ],
    title: '충동 멈춤 타이머',
    intro: { e: '시간이 흘러가요. 표시가 초록 칸에 있을 때 알맞은 행동을 차례대로 눌러요. 틀리면 기회가 줄어요.', m: '시간 막대 위 표시가 움직여요. "한 판 더" 생각이 결제로 이어지기 전에 알맞은 행동을 차례대로 눌러요(숫자 키도 돼요). 틀리거나 때를 놓치면 기회가 줄어요.' },
    say: '본전 생각이 들 때가 멈출 때예요',
    key: {
      title: '멈출 때를 알아요',
      points: [
        { i: '본전 생각', t: '잃은 것을 되찾고 싶을 때가 바로 멈출 때예요', miss: 'chase' },
        { i: '다른 활동', t: '화면을 끄고 몸을 움직이면 충동이 가라앉아요', miss: 'chase' },
        { i: '빌려준다는 말', t: { e: '돈 빌려준다는 모르는 사람은 차단하고 어른께 알려요', m: '돈 빌려준다는 메시지는 답하지 말고 차단, 신고해요' }, miss: 'loan' },
        { i: '돈 거는 내기', t: '적은 돈이라도 걸지 않아요. 돈 대신 다른 벌칙으로 즐겨요', miss: 'bet' },
        { i: '털어놓기', t: { e: '혼자 참지 말고 부모님, 선생님께 말해요. 1336도 있어요', m: '혼자 참지 말고 어른과 1336(무료, 9~22시)에 털어놓아요' }, miss: 'help' },
      ],
    },
    next: '결정의 순간으로',
  });
}

// ===================== 4스테이지 확률 실험실 (gq-) =====================
// 같은 씨앗이면 늘 같은 결과가 나오는 난수. 실험을 다시 해도 그래프가 같아서 질문의 정답이 흔들리지 않아요.
function gqRng(seed) { let s = seed >>> 0; return () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32; }

// 미션 질문 상자. o = { q, opts:[{t, ok, why}], keep(순서 그대로), next, onPick(ok) }. 처음 고른 답으로 채점하고 까닭을 보여요.
function gqAsk(F, box, o, cb) {
  const list = o.keep ? o.opts.slice() : shuffle(o.opts);
  box.hidden = false;
  box.innerHTML = `<p class="gq-q">${esc(o.q)}</p><div class="gq-ops${o.keep ? ' row' : ''}">${list.map((x, i) => `<button class="gq-op" data-i="${i}">${esc(x.t)}</button>`).join('')}</div><p class="gq-why" hidden></p><div class="gq-nx"></div>`;
  F.say(o.say || '알맞은 답을 골라요');
  let over = false;
  box.querySelectorAll('.gq-op').forEach(b => b.onclick = () => {
    if (over) return; over = true;
    const x = list[+b.dataset.i], ok = !!x.ok, right = list.find(z => z.ok);
    buzz(ok);
    box.querySelectorAll('.gq-op').forEach((c, j) => { c.disabled = true; if (list[j].ok) c.classList.add('right'); else if (c === b) c.classList.add('miss'); });
    const w = box.querySelector('.gq-why'); w.hidden = false; w.className = 'gq-why ' + (ok ? 'good' : 'bad');
    w.textContent = (ok ? '' : `${x.why ? x.why + ' ' : ''}정답은 "${right.t}". `) + (right.why || '');
    F.say(ok ? '맞아요!' : '정답과 까닭을 읽어 봐요', ok);
    if (o.onPick) o.onPick(ok);
    const nb = document.createElement('button'); nb.className = 'btn primary'; nb.textContent = o.next || '다음';
    nb.onclick = () => cb(ok); box.querySelector('.gq-nx').appendChild(nb); nb.focus({ preventScroll: true });
  });
}

// ---- 실험 1-2. 20명 확률 시뮬레이터: 판 수 막대를 바꿔 돌리고, 그래프를 읽어요 ----
function gqSim(el, done, ctx) {
  if (typeof gpOn === 'function' && gpOn()) return gpSimRound(el, done, ctx);
  const P = 20, MAX = 500, START = 100, WIN = .45;
  let paths = [];
  const up = n => paths.filter(p => p[n] > START).length;
  const avg = n => paths.reduce((a, p) => a + p[n], 0) / P;
  for (let sd = 1; sd < 400; sd++) {
    const R = gqRng(sd * 7919 + 13);
    paths = Array.from({ length: P }, () => { let c = START; const a = [c]; for (let i = 0; i < MAX; i++) { if (c > 0) c += R() < WIN ? 1 : -1; a.push(c); } return a; });
    if (up(10) >= 3 && up(10) <= 8 && up(500) <= 1 && up(100) < up(10) && avg(100) < START - 3) break;
  }
  const vault = n => P * START - paths.reduce((a, p) => a + p[n], 0);
  const n10 = up(10), n500 = up(500), v500 = vault(500);
  const rule = byLv({
    e: '20명이 실험용 코인 100개씩 들고 시작해요. 한 판에 1코인을 걸고, 이기면 2코인을 받아요. 이길 확률은 100번에 45번이에요.',
    m: '20명이 100코인씩 들고 시작해요. 한 판에 1코인, 이기면 건 코인의 두 배를 받아요. 이길 확률은 45%, 절반보다 조금 낮게 짜여 있어요.',
  });
  const S = [
    { run: 10, tip: '판 수를 10판으로 맞추고 "실험 시작"을 눌러요' },
    { tag: 'up10', q: '20명 가운데 코인이 처음(100)보다 늘어난 사람은 몇 명인가요? 그래프 아래 숫자를 봐요', opts: [{ t: `${n10}명`, ok: true, why: '짧게 하면 따는 사람도 나와요. 이 모습이 "나도 딸 수 있다"는 미끼가 돼요.' }, { t: '0명' }, { t: '20명 모두' }] },
    { run: 100, tip: '이번엔 판 수를 100판으로 바꿔 돌려요' },
    { tag: 'avg', q: '굵은 빨간 선(20명 평균)은 어떻게 움직였나요?', opts: [{ t: '시작선보다 아래로 내려갔어요', ok: true, why: '판이 쌓일수록 평균은 아래로 내려가요. 이길 확률이 절반보다 낮게 짜여 있기 때문이에요.' }, { t: '시작선보다 위로 올라갔어요' }, { t: '시작선 그대로예요' }] },
    { tag: 'predict', q: '판 수를 500판으로 늘리면, 코인이 늘어난 사람은 어떻게 될까요? 먼저 예상해요', opts: [{ t: '거의 없어져요', ok: true, why: '오래 할수록 거의 모두 잃어요. 실험으로 확인해 봐요.' }, { t: '더 많아져요', why: '오래 하면 따는 사람이 늘 것 같지만 반대예요.' }, { t: '그대로예요' }], next: '500판 실험하러' },
    { run: 500, tip: '판 수를 500판으로 맞추고 돌려 예상을 확인해요' },
    { tag: 'up500', q: '500판 뒤 코인이 늘어난 사람은 몇 명인가요?', opts: [{ t: `${n500}명`, ok: true, why: `10판일 때는 ${n10}명이었는데, 500판 뒤에는 ${n500}명이에요. 오래 할수록 거의 모두 잃어요.` }, { t: `${n10}명` }, { t: '20명 모두' }] },
    { tag: 'vault', q: '500판 뒤 운영자 금고는 어떻게 됐나요?', opts: [{ t: `${v500}코인 늘었어요`, ok: true, why: '20명이 잃은 코인이 모두 운영자 금고로 가요. 그래서 운영하는 쪽은 결국 이겨요.' }, { t: '줄었어요' }, { t: '그대로예요' }] },
    lv() === 'e'
      ? { tag: 'ev', q: '이렇게 짜인 게임을 오래 하면 결국 누가 이길까요?', opts: [{ t: '운영하는 쪽', ok: true, why: '운영하는 쪽은 처음부터 이기도록 확률을 짜 놓아요.' }, { t: '운이 좋은 사람' }, { t: '끝까지 버틴 사람' }] }
      : { tag: 'ev', q: '이 게임은 10코인을 걸면 평균 9코인이 돌아오게 짜여 있어요. 100코인을 걸면 평균 몇 코인을 잃을까요?', opts: [{ t: '10코인', ok: true, why: '걸 때마다 평균 10%를 잃어요. 이렇게 평균을 내다보는 값을 기댓값이라고 해요.' }, { t: '0코인' }, { t: '50코인' }] },
  ];
  if (lv() === 'h') S.push({ tag: 'edge', q: '건 돈의 평균 10%가 운영자 몫이 되는 것을 하우스 엣지라고 해요. 20명이 1코인씩 500판 하면 운영자 몫은 대략?', opts: [{ t: '약 1,000코인', ok: true, why: `20명 × 500판 = 1만 코인을 걸었고, 그 10%예요. 실제 금고 ${v500}코인과 비교해 봐요.` }, { t: '약 100코인' }, { t: '0코인' }] });
  const QN = S.filter(s => !s.run).length;
  const F = elFrame(el, `<div class="el-fit gq-sim">
      <div class="gq-board">
        <p class="gq-bh"><b>20명 코인 그래프</b><span id="gn">아직 돌리지 않았어요</span></p>
        <div class="gq-plot"><svg id="gp" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"></svg><i class="gq-cur" id="gc" hidden></i>
          <span class="gq-key"><i class="p"></i>한 사람 <i class="a"></i>20명 평균 <i class="s"></i>시작 100</span></div>
        <div class="gq-stats"><span class="gq-st"><small>늘어난 사람</small><b id="su">-</b></span><span class="gq-st"><small>평균 코인</small><b id="sa">-</b></span><span class="gq-st vault"><small>운영자 금고</small><b id="sv">-</b></span></div>
      </div>
      <div class="gq-ctl">
        <p class="gq-rule">${esc(rule)}</p>
        <div class="gq-n"><p>판 수 <b id="nv">10</b>판</p><input type="range" id="nr" min="10" max="500" step="10" value="10" aria-label="판 수">
          <div class="gq-pre">${[10, 100, 500].map(n => `<button class="gq-pb" data-n="${n}">${n}판</button>`).join('')}</div></div>
        <button class="gq-run" id="run">실험 시작</button>
        <div class="gq-ms" id="ms" aria-live="polite"></div>
      </div></div>`, `<span class="gb-count" id="ct">미션 1 / ${S.length}</span>`);
  const $ = s => el.querySelector(s), ms = $('#ms'), runB = $('#run'), nr = $('#nr'), nv = $('#nv'), pbs = [...el.querySelectorAll('.gq-pb')];
  let k = 0, N = 10, busy = false, score = 0; const wrong = [];
  const setN = n => { N = Math.max(10, Math.min(MAX, Math.round(n / 10) * 10)); nv.textContent = N; nr.value = N; pbs.forEach(b => b.classList.toggle('on', +b.dataset.n === N)); };
  setN(10);
  nr.oninput = () => { if (!busy) setN(+nr.value); };
  pbs.forEach(b => b.onclick = () => { if (!busy) { setN(+b.dataset.n); SFX.mid(); } });
  const COL = ['#f59e0b', '#38bdf8', '#a78bfa', '#34d399', '#f472b6'];
  const draw = n => {
    const st = Math.max(1, Math.floor(n / 100)), idx = []; for (let i = 0; i <= n; i += st) idx.push(i); if (idx[idx.length - 1] !== n) idx.push(n);
    let lo = START, hi = START; paths.forEach(p => idx.forEach(i => { lo = Math.min(lo, p[i]); hi = Math.max(hi, p[i]); }));
    lo -= 4; hi += 4;
    const y = v => (58 - (v - lo) / (hi - lo) * 54).toFixed(1), x = i => (i / n * 100).toFixed(1);
    const line = (p, a) => `<polyline points="${idx.map(i => `${x(i)},${y(p[i])}`).join(' ')}" ${a}/>`;
    const av = idx.map(i => avg(i)), avP = `<polyline points="${idx.map((i, j) => `${x(i)},${y(av[j])}`).join(' ')}" fill="none" stroke="#dc2626" stroke-width="3.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
    $('#gp').innerHTML = `<line x1="0" x2="100" y1="${y(START)}" y2="${y(START)}" stroke="#1f1b4d" stroke-width="1.4" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>
      ${paths.map((p, j) => line(p, `fill="none" stroke="${COL[j % COL.length]}" stroke-width="1.2" opacity=".75" vector-effect="non-scaling-stroke"`)).join('')}${avP}`;
    const c = $('#gc'); c.hidden = false; c.classList.remove('go'); void c.offsetWidth; c.classList.add('go');
  };
  const stats = n => {
    const v = vault(n);
    $('#su').textContent = `${up(n)} / ${P}명`; $('#sa').textContent = `${Math.round(avg(n))}코인`;
    $('#sv').textContent = `${v >= 0 ? '+' : ''}${v}코인`; $('#sv').parentNode.classList.toggle('up', v > 0);
    $('#gn').textContent = `${n}판 돌린 결과`;
  };
  runB.onclick = () => {
    if (busy) return; const s = S[k];
    if (!s || !s.run) { F.say('오른쪽 아래 미션 질문에 먼저 답해요', false); return; }
    if (N !== s.run) { F.say(`판 수를 ${s.run}판으로 맞춰요`, false); return; }
    busy = true; runB.disabled = true; runB.classList.remove('go'); SFX.mid(); el.querySelector('.gq-sim').classList.add('ran');
    ['#su', '#sa', '#sv'].forEach(q => { $(q).textContent = '…'; });
    draw(N); F.say(`${N}판을 돌리는 중이에요`);
    later(el, 1500, () => { busy = false; runB.disabled = false; stats(N); SFX.card(); k++; step(); });
  };
  const step = () => {
    const s = S[k]; $('#ct').textContent = `미션 ${Math.min(k + 1, S.length)} / ${S.length}`;
    if (!s) return end();
    const box = el.querySelector('.gq-sim'); box.classList.toggle('asking', !s.run);
    if (s.run) { ms.innerHTML = `<p class="gq-tip">${esc(s.tip)}</p>`; runB.classList.add('go'); F.say(s.tip); return; }
    gqAsk(F, ms, s, ok => { if (ok) score++; else wrong.push(s.tag); k++; step(); });
  };
  const end = () => {
    ms.innerHTML = ''; F.say(''); el.querySelector('.gq-sim').classList.remove('asking');
    const has = t => wrong.includes(t);
    keyCard(F, {
      title: '20명 실험 결과', four: true,
      points: [
        { i: '짧게는', t: '따는 사람도 나와요. 그 모습이 "나도 딸 수 있다"는 미끼예요', miss: has('up10') },
        { i: '오래 할수록', t: '평균선은 아래로, 늘어난 사람은 거의 없어져요', miss: has('avg') || has('predict') || has('up500') },
        { i: '운영자 금고', t: '모두가 잃은 코인이 운영하는 쪽으로 쌓여요', miss: has('vault') },
        { i: lv() === 'h' ? '하우스 엣지' : '기댓값', t: lv() === 'h' ? '건 돈의 일정 비율이 처음부터 운영자 몫으로 짜여 있어요' : '걸 때마다 평균적으로 잃게 짜여 있어요', miss: has('ev') || has('edge') },
      ],
      note: `점수 ${score} / ${QN}`, next: '다음 라운드로',
    }, () => done({ score, max: QN, wrong, skipEnd: true }));
  };
  step();
}

// ---- 실험 1-3. 뽑기 상자: 직접 열어 보고, 확률표를 보고, 친구 100명 판으로 계산해요 ----
const gqChest = '<svg viewBox="0 0 80 64" aria-hidden="true"><rect x="6" y="26" width="68" height="34" rx="5" fill="#a16207" stroke="#1f1b4d" stroke-width="3.5"/><path d="M6 30q0-22 34-22t34 22z" fill="#ca8a04" stroke="#1f1b4d" stroke-width="3.5"/><rect x="34" y="24" width="12" height="16" rx="3" fill="#fde047" stroke="#1f1b4d" stroke-width="3"/><path d="M6 44h68" stroke="#1f1b4d" stroke-width="3"/></svg>';
function gqLoot(el, done, ctx) {
  if (typeof gpOn === 'function' && gpOn()) return gpLootRound(el, done, ctx);
  const SEQ = ['c', 'r', 'c', 'c', 'c', 'n', 'c', 'r', 'c', 'c'];
  const RES = { c: ['일반 칼', 'common'], r: ['희귀 방패', 'rare'], n: ['일반 모자', 'near'] };
  const T = pickLv([
    { p: 1, k: 10 }, { p: 1, k: 100 }, { p: 3, k: 30 }, { p: .5, k: 100, lv: 'h' },
  ]).map(t => Object.assign(t, { n: Math.round(100 * (1 - Math.pow(1 - t.p / 100, t.k))) }));
  const BK = [[0, 20], [21, 40], [41, 60], [61, 80], [81, 100]];
  const F = elFrame(el, `<div class="el-fit gq-loot">
      <div class="gq-game">
        <p class="gq-gt"><b>가상 히어로즈</b><span>보석 <i id="gem">100</i></span></p>
        <p class="gq-hype" id="hy">전설 확률 UP! 이번엔 꼭!</p>
        <button class="gq-chest" id="ch">${gqChest}<span>상자 열기 · 보석 10</span></button>
        <p class="gq-got" id="got" aria-live="polite">상자를 10번 열어 봐요</p>
        <button class="gq-odds" id="od">확률 보기</button>
        <div class="gq-table" id="tb" hidden><p>확률 공개</p><ul><li class="lg"><b>전설</b>1%</li><li><b>희귀</b>20%</li><li><b>일반</b>79%</li></ul></div>
      </div>
      <div class="gq-lab">
        <p class="gq-gl" id="gl">친구 100명 실험판</p>
        <div class="gq-grid" id="gd" aria-hidden="true">${'<i></i>'.repeat(100)}</div>
        <div class="gq-ms" id="ms" hidden></div>
      </div></div>`, `<span class="gb-count" id="ct">상자 0 / 10</span>`);
  const $ = s => el.querySelector(s), ms = $('#ms'), dots = [...el.querySelectorAll('.gq-grid i')];
  let opened = 0, gem = 100, score = 0, max = 0, oddsSeen = false, wantOdds = false; const wrong = [];
  const ask = (o, tag, cb) => { max++; gqAsk(F, ms, o, ok => { if (ok) score++; else wrong.push(tag); cb(); }); };
  F.say('상자 열기를 눌러요. 무엇이 나오는지 봐요');
  $('#ch').onclick = () => {
    if (opened >= 10) return;
    const r = SEQ[opened++], [name, cls] = RES[r]; gem -= 10; SFX.mid();
    $('#gem').textContent = gem; $('#ct').textContent = `상자 ${opened} / 10`;
    const g = $('#got'); g.className = 'gq-got ' + cls;
    g.textContent = r === 'n' ? `획득: ${name}… 앗! 전설 바로 옆 칸에서 멈췄어요` : `획득: ${name}`;
    const ch = $('#ch'); ch.classList.remove('shk'); void ch.offsetWidth; ch.classList.add('shk');
    $('#hy').textContent = opened >= 7 ? '거의 다 왔어요! 다음엔 꼭 전설!' : '전설 확률 UP! 이번엔 꼭!';
    F.say(r === 'n' ? '"아깝다!"가 또 나왔어요' : `${opened}번 열었어요`);
    if (opened >= 10) { $('#ch').disabled = true; later(el, 700, () => { el.querySelector('.gq-loot').classList.add('done'); fall(); }); }
  };
  const fall = () => ask({
    q: '10번 열었는데 전설이 안 나왔어요. 11번째에 전설이 나올 확률은?',
    opts: [{ t: '그대로예요', ok: true, why: '상자는 앞의 결과를 기억하지 않아요. 몇 번째든 확률은 같아요. "이번엔 꼭!"은 확률을 바꾸지 않아요.' }, { t: '안 나온 만큼 훨씬 높아져요', why: '그렇게 느껴지지만 착각이에요.' }, { t: '거의 100%예요' }],
  }, 'fall', odds);
  const odds = () => {
    ms.innerHTML = '<p class="gq-tip">왼쪽 아래 "확률 보기"를 눌러 진짜 확률을 확인해요</p>'; ms.hidden = false;
    wantOdds = true; $('#od').classList.add('go'); F.say('"확률 보기"를 눌러요');
    if (oddsSeen) later(el, 300, oddQ);
  };
  $('#od').onclick = () => {
    $('#tb').hidden = false; $('#od').classList.remove('go'); SFX.card();
    if (!oddsSeen) { oddsSeen = true; if (wantOdds) later(el, 400, oddQ); }
  };
  const oddQ = () => ask(lv() === 'e' ? {
    q: '"전설 확률 UP!"이라는 글을 봤어요. 뽑기 전에 먼저 확인할 것은?',
    opts: [{ t: '확률표에 적힌 진짜 확률', ok: true, why: '큰 글씨 광고 대신 확률표를 봐요. 전설은 100번에 1번뿐이에요.' }, { t: '"이번엔 꼭!" 글자' }, { t: '친구가 뽑은 화면' }],
  } : {
    q: '우리나라에서 게임 뽑기(확률형 아이템) 확률은 어떻게 해야 할까요?',
    opts: [{ t: '게임 안, 누리집, 광고에 알아보기 쉽게 공개해야 해요', ok: true, why: '2024년 3월 22일부터 게임 회사는 뽑기 확률을 알아보기 쉽게 공개해야 해요. 뽑기 전에 확률부터 확인해요.' }, { t: '회사 비밀이라 숨겨도 돼요' }, { t: '돈을 많이 쓴 사람에게만 알려 줘요' }],
  }, 'odds', () => trial(0));
  const fill = n => {
    dots.forEach(d => d.className = '');
    const ord = shuffle(dots.map((d, i) => i)).slice(0, n); let j = 0;
    const go = () => { const end = Math.min(n, j + 8); for (; j < end; j++) dots[ord[j]].className = 'on'; if (j < n) later(el, 40, go); else dots.forEach(d => { if (!d.className) d.className = 'no'; }); };
    go();
  };
  const trial = t => {
    if (t >= T.length) return cost();
    const x = T[t], P = String(x.p);
    dots.forEach(d => d.className = '');
    $('#gl').textContent = `실험 ${t + 1}: 전설 ${P}% · 100명이 ${x.k}번씩`;
    const why = `계산하면 약 ${x.n}명이에요. 100명 가운데 ${100 - x.n}명은 ${x.k}번을 뽑고도 전설을 못 얻어요.` + (lv() === 'h' ? ` (1 − ${(1 - x.p / 100).toFixed(3).replace(/0+$/, '')}^${x.k} ≈ ${(x.n / 100).toFixed(2)})` : '');
    ask({
      q: `전설 확률 ${P}%. 친구 100명이 각자 ${x.k}번씩 뽑으면, 전설을 하나라도 얻는 친구는 몇 명쯤일까요?`, keep: true,
      opts: BK.map(([a, b]) => { const ok = x.n >= a && x.n <= b; return { t: `${a}~${b}명`, ok, why: ok ? why : undefined }; }),
      onPick: () => fill(x.n), next: t + 1 < T.length ? '다음 실험' : '다음',
    }, 'odds' + t, () => trial(t + 1));
  };
  const cost = () => {
    const x = T.find(z => z.k === 100);
    dots.forEach(d => d.className = '');
    $('#gl').textContent = '뽑기에 드는 돈';
    ask({
      q: `한 번 뽑는 데 1,000원이라면, 100번 뽑는 데 드는 돈은? (그래도 100명 가운데 ${100 - x.n}명은 전설을 못 얻어요)`,
      opts: [{ t: '10만 원', ok: true, why: '1,000원 × 100번 = 10만 원이에요. 확률이 낮은 뽑기는 큰돈을 써도 못 얻을 수 있어요. 빌려서 뽑지 않고, 쓸 돈과 횟수를 미리 정해요.' }, { t: '1만 원' }, { t: '1천 원' }],
    }, 'cost', end);
  };
  const end = () => {
    ms.hidden = true; F.say('');
    const has = t => wrong.some(w => w.startsWith(t));
    keyCard(F, {
      title: '뽑기 상자의 비밀', four: true,
      points: [
        { i: '기억 못 해요', t: '열 번 꽝이어도 다음 판 확률은 그대로예요. "이번엔 꼭!"은 미끼예요', miss: has('fall') },
        { i: '확률표 먼저', t: lv() === 'e' ? '큰 글씨 광고 말고 확률표의 숫자를 봐요' : '뽑기 확률은 공개해야 해요. 뽑기 전에 확률표를 확인해요', miss: wrong.includes('odds') },
        { i: '낮은 확률', t: '100번을 뽑아도 못 얻는 사람이 많아요', miss: wrong.some(w => /^odds\d/.test(w)) },
        { i: '돈 계산', t: '돈을 내고 운에 맡기는 뽑기는 도박과 닮았어요. 빌려서 뽑지 않아요', miss: has('cost') },
      ],
      note: `점수 ${score} / ${max}`, next: '실험 1 결과 보기',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
}

// ---- 실험 2-1. 광고 해부대: 이름표를 끌어다(또는 골라 눌러) 광고의 알맞은 곳에 붙여요 ----
const GQ_LABELS = [
  { id: 'bait', n: '미끼', d: { e: '공짜·보너스로 꾀어요', m: '공짜·보너스로 끌어들여요' }, c: '#f59e0b' },
  { id: 'lie', n: '거짓 약속', d: '"무조건", "보장"은 거짓말', c: '#ef4444' },
  { id: 'hide', n: '숨긴 조건', d: '작은 글씨 속 진짜 조건', c: '#8b5cf6' },
  { id: 'rush', n: '재촉', d: '생각할 틈을 안 줘요', c: '#0ea5e9' },
  { id: 'pull', n: '끌어들이기', d: '친구까지 데려오게 해요', c: '#22c55e' },
];
const GQ_ADS = [
  { id: 'a1', skin: 'sns', who: '가상캐시_공식', sub: '광고 · 추천 게시물', title: '가상캐시 스포츠 맞히기', zones: [
    { id: 'bait', t: '가입만 해도 3만 포인트!', cls: 'big', why: '공짜 포인트로 가입하게 만드는 미끼예요' },
    { id: 'lie', t: { e: '이기는 방법 공개 · 절대 안 잃어요', m: '이기는 공식 공개 · 원금 100% 보장' }, why: '도박에 "보장"은 없어요. 거짓 약속이에요' },
    { id: 'hide', t: '※ 포인트는 10만 원을 충전한 뒤에만 쓸 수 있어요', cls: 'tiny', why: '진짜 조건은 작은 글씨에 숨겨 둬요' },
    { id: 'rush', t: '오늘 밤 12시 마감!', cls: 'chip', why: '생각할 틈 없이 누르게 재촉해요' },
  ] },
  { id: 'a2', skin: 'dm', lv: 'mh', who: '모르는 계정', sub: '메시지 요청', title: '학생 대리입금', zones: [
    { id: 'bait', t: '용돈 급할 때 10분 안에 바로 입금!', cls: 'big', why: '급한 마음을 노린 미끼예요' },
    { id: 'hide', t: '※ 하루 늦을 때마다 1만 원씩 더', cls: 'tiny', why: '늦으면 빚이 불어나는 조건을 작게 숨겼어요' },
    { id: 'pull', t: '친구 소개하면 수고비 깎아 줌', why: '친구까지 빚으로 끌어들이게 해요' },
  ] },
  { id: 'a3', skin: 'chat', who: '가상 히어로즈', sub: '아이템 내기방', title: '아이템 걸고 한 판', zones: [
    { id: 'bait', t: '레어 아이템 걸고 이기면 두 배!', cls: 'big', why: '두 배로 불어난다는 말로 걸게 만드는 미끼예요' },
    { id: 'pull', t: '친구 3명 데려오면 입장 공짜', why: '친구까지 끌어들이게 해요' },
    { id: 'rush', t: '3자리 남음! 곧 시작', cls: 'chip', lv: 'e', why: '서두르게 만들어 생각할 틈을 없애요' },
    { id: 'hide', t: '※ 진 아이템은 돌려받을 수 없어요', cls: 'tiny', why: '잃으면 끝이라는 조건을 작게 숨겼어요' },
  ] },
];
// 끌어다 놓기와 누르기를 함께 받아요. 조금이라도 끌면 누르기로 치지 않아요.
function gqDrag(btn, sel, onDrop) {
  let sx = 0, sy = 0, on = false;
  btn.style.touchAction = 'none';
  const reset = () => { on = false; btn.classList.remove('dragging'); btn.style.transform = ''; };
  btn.addEventListener('pointerdown', e => { on = true; btn._moved = false; sx = e.clientX; sy = e.clientY; try { btn.setPointerCapture(e.pointerId); } catch (x) {} });
  btn.addEventListener('pointermove', e => {
    if (!on) return; const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) + Math.abs(dy) > 8) { btn._moved = true; btn.classList.add('dragging'); btn.style.transform = `translate(${dx}px, ${dy}px) rotate(-3deg)`; }
  });
  btn.addEventListener('pointerup', e => {
    if (!on) return; const moved = btn._moved; if (!moved) { reset(); return; }
    // 끌고 있는 이름표가 손가락 바로 밑에 있으니, 잠깐 숨기고 그 아래 무엇이 있는지 봐요
    btn.style.visibility = 'hidden';
    const hit = document.elementFromPoint && document.elementFromPoint(e.clientX, e.clientY);
    btn.style.visibility = ''; reset();
    const t = hit && hit.closest && hit.closest(sel); if (t) onDrop(t);
  });
  btn.addEventListener('pointercancel', reset);
}
function gqDissect(el, done, ctx) {
  if (typeof gpOn === 'function' && gpOn()) return gpDissectRound(el, done, ctx);
  const ads = pickLv(GQ_ADS).map(a => Object.assign({}, a, { zones: pickLv(a.zones) }));
  const L = GQ_LABELS, total = ads.reduce((n, a) => n + a.zones.length, 0);
  let ai = 0, sel = null, score = 0, left = 0, over = false; const wrong = [], Z = {};
  const F = elFrame(el, `<div class="el-fit gq-dis">
      <div class="gq-table2"><p class="gq-th"><b id="an">광고 1 / ${ads.length}</b><span>해부대</span></p><div class="gq-spec" id="sp"></div></div>
      <div class="gq-tray"><p class="gq-trh">이름표</p><div class="gq-lbs">${L.map(l => `<button class="gq-lb" data-l="${l.id}" style="--lc:${l.c}"><b>${l.n}</b><small>${esc(byLv(l.d))}</small></button>`).join('')}</div>
        <p class="gq-hint">이름표를 끌어다 광고에 놓거나, 이름표를 누른 뒤 광고의 그 부분을 눌러요</p></div>
    </div>`, `<span class="gb-count" id="ct">0 / ${total}</span>`);
  const sp = el.querySelector('#sp'), lbs = [...el.querySelectorAll('.gq-lb')];
  let fixed = 0;
  const pickL = id => { sel = sel === id ? null : id; lbs.forEach(b => b.classList.toggle('sel', b.dataset.l === sel)); if (sel) { SFX.mid(); F.say(`"${L.find(l => l.id === sel).n}" 이름표를 들었어요. 광고에서 붙일 곳을 눌러요`); } };
  const show = () => {
    const a = ads[ai]; left = a.zones.length;
    el.querySelector('#an').textContent = `광고 ${ai + 1} / ${ads.length}`;
    const zb = z => `<button class="gq-zn ${z.cls || ''}" data-z="${a.id}-${z.id}">${esc(byLv(z.t))}</button>`;
    const head = `<p class="gq-sh"><i aria-hidden="true"></i><span><b>${esc(a.who)}</b><small>${esc(a.sub)}</small></span></p>`;
    sp.className = 'gq-spec sk-' + a.skin; sp.innerHTML = `${head}<p class="gq-st2">${esc(a.title)}</p><div class="gq-zns">${a.zones.map(zb).join('')}</div>`;
    a.zones.forEach(z => { Z[`${a.id}-${z.id}`] = { z, tries: 0, done: false }; });
    sp.querySelectorAll('.gq-zn').forEach(b => b.onclick = () => { if (!sel) { F.say('먼저 오른쪽 이름표를 골라요'); return; } place(b, sel); });
    F.say('이 광고는 어떤 장치로 끌어들일까요? 이름표를 붙여요');
  };
  const place = (b, lid) => {
    if (over) return;
    const st = Z[b.dataset.z]; if (!st || st.done) return;
    const lab = L.find(l => l.id === lid), right = L.find(l => l.id === st.z.id);
    pickL(null); sel = null; lbs.forEach(x => x.classList.remove('sel'));
    if (lid === st.z.id) {
      st.done = true; if (!st.tries) score++; buzz(true);
      b.classList.add('stuck'); b.style.setProperty('--lc', lab.c); b.insertAdjacentHTML('afterbegin', `<b class="gq-tag">${lab.n}</b>`);
      F.say(`${lab.n}: ${st.z.why}`, true);
    } else {
      st.tries++; if (st.tries === 1) wrong.push(b.dataset.z); buzz(false);
      b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope');
      if (st.tries >= 2) {
        st.done = true; b.classList.add('stuck', 'shown'); b.style.setProperty('--lc', right.c); b.insertAdjacentHTML('afterbegin', `<b class="gq-tag">${right.n}</b>`);
        F.say(`이곳은 "${right.n}"이에요. ${st.z.why}`, false);
      } else { F.say(`"${lab.n}" 이름표는 여기에 맞지 않아요. 다시 살펴봐요`, false); return; }
    }
    fixed++; el.querySelector('#ct').textContent = `${fixed} / ${total}`;
    if (--left <= 0) { ai++; later(el, 1300, () => ai < ads.length ? show() : end()); }
  };
  lbs.forEach(b => {
    b.onclick = () => { if (b._moved) { b._moved = false; return; } pickL(b.dataset.l); };
    gqDrag(b, '.gq-zn', t => place(t, b.dataset.l));
  });
  const end = () => {
    if (over) return; over = true; F.say('');
    const has = id => wrong.some(w => w.endsWith('-' + id));
    keyCard(F, {
      title: '광고 해부 결과', four: true,
      points: [
        { i: '미끼', t: '공짜 포인트, 두 배, 바로 입금은 끌어들이는 미끼예요', miss: has('bait') },
        { i: '거짓 약속', t: '"무조건", "보장", "절대 안 잃어요"는 거짓말이에요', miss: has('lie') },
        { i: '숨긴 조건', t: '진짜 조건은 작은 글씨에 있어요. 끝까지 읽어요', miss: has('hide') },
        { i: '재촉·끌어들이기', t: '"오늘만", "친구 데려오면"은 생각을 막고 친구까지 끌어들여요', miss: has('rush') || has('pull') },
      ],
      note: `처음에 맞힌 곳 ${score} / ${total}`, next: '광고 돋보기로',
    }, () => done({ score, max: total, wrong, skipEnd: true }));
  };
  show();
}

// ---- 실험 3-1. 빚 그래프: 조건을 읽고 날짜별 빚 막대를 올려 그래프를 완성해요 ----
// 빚 그래프 자료 (예전 그림과 새 그림이 함께 써요)
function gqGraphData() {
  const E = lv() === 'e', TOP = E ? 15 : 25;
  const B = E ? [
    { d: '빌린 날', v: 1, fixed: true },
    { d: '7일째', s: '갚기로 한 날', v: 2, how: '일주일 뒤 두 배, 2만 원' },
    { d: '10일째', s: '3일 늦음', v: 5, how: '2만 원 + 3일 × 1만 원 = 5만 원' },
    { d: '14일째', s: '7일 늦음', v: 9, how: '2만 원 + 7일 × 1만 원 = 9만 원' },
    { d: '21일째', s: '또 빌려 갚음', v: 12, how: '9만 원을 또 빌려 갚았더니 일주일 뒤 3만 원이 붙어 12만 원' },
  ] : [
    { d: '빌린 날', v: 5, fixed: true },
    { d: '7일째', s: '갚기로 한 날', v: 7, how: '5만 원 + 수고비 2만 원 = 7만 원' },
    { d: '10일째', s: '3일 늦음', v: 10, how: '7만 원 + 3일 × 1만 원 = 10만 원' },
    { d: '14일째', s: '7일 늦음', v: 14, how: '7만 원 + 7일 × 1만 원 = 14만 원' },
    { d: '21일째', s: '또 빌려 갚음', v: 20, how: '14만 원을 또 빌려 갚았더니 일주일 뒤 수고비 6만 원이 붙어 20만 원' },
  ];
  const rules = E
    ? ['게임 채팅에서 모르는 사람에게 1만 원을 빌렸어요', '7일째에 두 배인 2만 원을 갚기로 했어요', '늦으면 하루에 1만 원씩 더 붙어요', '14일째, 갚으려고 다른 사람에게 9만 원을 또 빌렸어요. 거기는 일주일 뒤 3만 원을 더 받아요']
    : ['SNS 대리입금으로 5만 원을 빌렸어요', '7일째에 수고비 2만 원을 붙여 7만 원을 갚기로 했어요', '늦으면 하루에 1만 원씩 더 붙어요', '14일째, 갚으려고 다른 곳에서 14만 원을 또 빌렸어요. 거기는 일주일 뒤 수고비 6만 원을 받아요'];
  const q1 = E ? {
    q: '빚이 날마다 커질 때 가장 먼저 할 일은?',
    opts: [{ t: '부모님이나 선생님께 털어놓기', ok: true, why: '혼자 끌어안을수록 빚은 커져요. 어른과 함께 멈출 방법을 찾아요.' }, { t: '몰래 다른 데서 빌려 갚기' }, { t: '게임으로 따서 갚기' }],
  } : {
    q: '같은 5만 원을 1년 동안 빌려도, 법이 허락하는 이자는 최대 얼마일까요?',
    opts: [{ t: '1만 원 (1년에 20%)', ok: true, why: '이자제한법은 1년에 20%가 넘는 이자를 받지 못하게 해요. 대리입금은 일주일 만에 40%를 붙여, 법이 정한 최고 이자를 훨씬 넘어요. 점선이 그 차이예요.' }, { t: '2만 원 (일주일에 40%)' }, { t: '정해진 것이 없어요' }],
  };
  const q2 = {
    q: '21일째 막대를 봐요. 빚을 갚으려고 또 빌리는 "돌려막기"를 하면 어떻게 되나요?',
    opts: [{ t: '빚이 더 커져요', ok: true, why: '빌린 곳만 바뀌고 수고비가 또 붙어요. 빚이 빚을 낳아요.' }, { t: '빚이 사라져요' }, { t: '빚이 그대로예요' }],
  };
  const card = has => ({
      title: '빚 그래프가 알려 준 것', four: true,
      points: [
        { i: '수고비', t: E ? '빌린 것보다 훨씬 많이 갚아야 해요' : '일주일에 40%, 법이 정한 최고 이자(1년 20%)를 훨씬 넘어요', miss: has('bar1') || has('legal') },
        { i: '늦으면', t: '하루하루 돈이 붙어 빚이 금방 불어나요', miss: has('bar2') || has('bar3') },
        { i: '돌려막기', t: '또 빌려 갚으면 빚이 빚을 낳아요', miss: has('bar4') || has('roll') },
        { i: '털어놓기', t: '혼자 갚으려 하지 말고 어른에게 말해요. 겁주는 연락은 112에 신고해요', miss: has('first') },
      ],
      next: '빚 눈덩이 멈추러',
    });
  return { E, TOP, B, rules, q1, q2, card };
}
function gqGraph(el, done, ctx) {
  if (typeof gpOn === 'function' && gpOn()) return gpGraphRound(el, done, ctx);
  const E = lv() === 'e', TOP = E ? 15 : 25;
  const B = E ? [
    { d: '빌린 날', v: 1, fixed: true },
    { d: '7일째', s: '갚기로 한 날', v: 2, how: '일주일 뒤 두 배, 2만 원' },
    { d: '10일째', s: '3일 늦음', v: 5, how: '2만 원 + 3일 × 1만 원 = 5만 원' },
    { d: '14일째', s: '7일 늦음', v: 9, how: '2만 원 + 7일 × 1만 원 = 9만 원' },
    { d: '21일째', s: '또 빌려 갚음', v: 12, how: '9만 원을 또 빌려 갚았더니 일주일 뒤 3만 원이 붙어 12만 원' },
  ] : [
    { d: '빌린 날', v: 5, fixed: true },
    { d: '7일째', s: '갚기로 한 날', v: 7, how: '5만 원 + 수고비 2만 원 = 7만 원' },
    { d: '10일째', s: '3일 늦음', v: 10, how: '7만 원 + 3일 × 1만 원 = 10만 원' },
    { d: '14일째', s: '7일 늦음', v: 14, how: '7만 원 + 7일 × 1만 원 = 14만 원' },
    { d: '21일째', s: '또 빌려 갚음', v: 20, how: '14만 원을 또 빌려 갚았더니 일주일 뒤 수고비 6만 원이 붙어 20만 원' },
  ];
  const rules = E
    ? ['게임 채팅에서 모르는 사람에게 1만 원을 빌렸어요', '7일째에 두 배인 2만 원을 갚기로 했어요', '늦으면 하루에 1만 원씩 더 붙어요', '14일째, 갚으려고 다른 사람에게 9만 원을 또 빌렸어요. 거기는 일주일 뒤 3만 원을 더 받아요']
    : ['SNS 대리입금으로 5만 원을 빌렸어요', '7일째에 수고비 2만 원을 붙여 7만 원을 갚기로 했어요', '늦으면 하루에 1만 원씩 더 붙어요', '14일째, 갚으려고 다른 곳에서 14만 원을 또 빌렸어요. 거기는 일주일 뒤 수고비 6만 원을 받아요'];
  const val = B.map(b => b.fixed ? b.v : B[0].v);
  let score = 0, max = 0, checked = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit gq-graph">
      <div class="gq-led"><p class="gq-lh">${E ? '민재의 빚 장부' : '민재의 대리입금 장부'}</p><div class="gq-ms" id="ms" hidden></div><ol class="gq-rules">${rules.map(r => `<li>${esc(r)}</li>`).join('')}</ol></div>
      <div class="gq-chart"><p class="gq-ch"><b>빚 그래프</b><small>단위: 만 원</small></p>
        <div class="gq-cols">${B.map((b, i) => `<div class="gq-col${b.fixed ? ' fixed' : ''}" data-i="${i}">
          <div class="gq-trk" data-i="${i}"><i class="gq-lw" hidden style="bottom:${(5 / TOP * 100).toFixed(1)}%"></i><i class="gq-ans" hidden></i><span class="gq-bar"><b class="gq-v"></b></span></div>
          <p class="gq-d"><b>${b.d}</b>${b.s ? `<small>${b.s}</small>` : ''}</p>
          ${b.fixed ? '<p class="gq-fx">처음</p>' : `<div class="gq-ud"><button class="gq-u" data-i="${i}" data-d="1" aria-label="${b.d} 1만 원 올리기">▲</button><button class="gq-u" data-i="${i}" data-d="-1" aria-label="${b.d} 1만 원 내리기">▼</button></div>`}
        </div>`).join('')}</div>
        <p class="gq-law" id="law" hidden><i></i>법정 최고 이자(1년 20%)로 셈하면 21일 뒤에도 약 5만 1천 원</p>
        <button class="btn primary gq-chk" id="ck">그래프 맞춰 보기</button>
      </div></div>`, `<span class="gb-count">막대 ${B.length - 1}개</span>`);
  const $ = s => el.querySelector(s), ms = $('#ms');
  const paint = () => B.forEach((b, i) => {
    const c = el.querySelector(`.gq-col[data-i="${i}"]`);
    c.querySelector('.gq-bar').style.height = (val[i] / TOP * 100) + '%';
    c.querySelector('.gq-v').textContent = val[i];
  });
  const set = (i, v) => { if (checked || B[i].fixed) return; val[i] = Math.max(0, Math.min(TOP, v)); paint(); SFX.mid(); };
  el.querySelectorAll('.gq-u').forEach(b => b.onclick = () => set(+b.dataset.i, val[+b.dataset.i] + +b.dataset.d));
  el.querySelectorAll('.gq-trk').forEach(t => t.addEventListener('pointerdown', e => {
    const i = +t.dataset.i, r = t.getBoundingClientRect(); if (!r.height || B[i].fixed) return;
    set(i, Math.round((1 - (e.clientY - r.top) / r.height) * TOP));
  }));
  paint();
  F.say('장부를 읽고 ▲▼로 날짜별 빚 막대를 맞춰요. 막대를 눌러도 높이가 바뀌어요');
  $('#ck').onclick = () => {
    if (checked) return; checked = true; $('#ck').hidden = true;
    let ok = 0;
    B.forEach((b, i) => {
      if (b.fixed) return; max++;
      const c = el.querySelector(`.gq-col[data-i="${i}"]`), hit = val[i] === b.v;
      c.classList.add(hit ? 'ok' : 'no'); if (hit) { ok++; score++; } else wrong.push('bar' + i);
      const a = c.querySelector('.gq-ans'); a.hidden = false; a.style.bottom = (b.v / TOP * 100) + '%'; a.textContent = `${b.v}`;
      val[i] = b.v;
    });
    paint(); buzz(ok === max);
    $('.gq-rules').innerHTML = B.filter(b => !b.fixed).map(b => `<li><b>${b.d}</b> ${esc(b.how)}</li>`).join('');
    F.say(`막대 ${max}개 가운데 ${ok}개를 맞혔어요. 빚이 ${B[0].v}만 원에서 ${B[B.length - 1].v}만 원이 됐어요`, ok === max);
    if (!E) { $('#law').hidden = false; el.querySelectorAll('.gq-lw').forEach(w => { w.hidden = false; }); }
    later(el, 900, q1);
  };
  const ask = (o, tag, cb) => { max++; gqAsk(F, ms, o, ok => { if (ok) score++; else wrong.push(tag); cb(); }); };
  const q1 = () => ask(E ? {
    q: '빚이 날마다 커질 때 가장 먼저 할 일은?',
    opts: [{ t: '부모님이나 선생님께 털어놓기', ok: true, why: '혼자 끌어안을수록 빚은 커져요. 어른과 함께 멈출 방법을 찾아요.' }, { t: '몰래 다른 데서 빌려 갚기' }, { t: '게임으로 따서 갚기' }],
  } : {
    q: '같은 5만 원을 1년 동안 빌려도, 법이 허락하는 이자는 최대 얼마일까요?',
    opts: [{ t: '1만 원 (1년에 20%)', ok: true, why: '이자제한법은 1년에 20%가 넘는 이자를 받지 못하게 해요. 대리입금은 일주일 만에 40%를 붙여, 법이 정한 최고 이자를 훨씬 넘어요. 점선이 그 차이예요.' }, { t: '2만 원 (일주일에 40%)' }, { t: '정해진 것이 없어요' }],
  }, E ? 'first' : 'legal', q2);
  const q2 = () => ask({
    q: '21일째 막대를 봐요. 빚을 갚으려고 또 빌리는 "돌려막기"를 하면 어떻게 되나요?',
    opts: [{ t: '빚이 더 커져요', ok: true, why: '빌린 곳만 바뀌고 수고비가 또 붙어요. 빚이 빚을 낳아요.' }, { t: '빚이 사라져요' }, { t: '빚이 그대로예요' }],
  }, 'roll', end);
  const end = () => {
    ms.hidden = true; F.say('');
    const has = t => wrong.includes(t);
    keyCard(F, {
      title: '빚 그래프가 알려 준 것', four: true,
      points: [
        { i: '수고비', t: E ? '빌린 것보다 훨씬 많이 갚아야 해요' : '일주일에 40%, 법이 정한 최고 이자(1년 20%)를 훨씬 넘어요', miss: has('bar1') || has('legal') },
        { i: '늦으면', t: '하루하루 돈이 붙어 빚이 금방 불어나요', miss: has('bar2') || has('bar3') },
        { i: '돌려막기', t: '또 빌려 갚으면 빚이 빚을 낳아요', miss: has('bar4') || has('roll') },
        { i: '털어놓기', t: '혼자 갚으려 하지 말고 어른에게 말해요. 겁주는 연락은 112에 신고해요', miss: has('first') },
      ],
      note: `점수 ${score} / ${max}`, next: '빚 눈덩이 멈추러',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
}

// ---- 실험 4-1. 멈춤 브레이크: 길 위 표지판 가운데 도박 문제 신호가 브레이크 칸에 오면 멈춤을 눌러요 ----
function gqBrake(el, done, ctx) {
  if (typeof gpOn === 'function' && gpOn()) return gpBrakeRound(el, done, ctx);
  const SIG = pickLv([
    { id: 'chase', t: '잃은 돈 찾으려고 또 했어', why: '잃은 돈을 되찾으려 또 하는 것, 대표적인 신호예요' },
    { id: 'more', t: { e: '처음엔 코인 1개, 오늘은 10개 걸었어', m: '처음엔 천 원, 오늘은 만 원 걸었어' }, why: '점점 더 많이 거는 것도 신호예요' },
    { id: 'hide', t: '부모님께 문제집 산다고 하고 돈 받았어', why: '숨기고 거짓말하는 것도 신호예요' },
    { id: 'borrow', t: '친구한테 돈 빌려서 했어', why: '돈을 빌려서 하는 것도 신호예요' },
    { id: 'crave', t: '안 하니까 짜증 나고 계속 생각나', why: '안 하면 짜증 나고 자꾸 생각나는 것도 신호예요', lv: 'mh' },
    { id: 'life', t: '새벽까지 하다가 지각했어', why: '잠과 공부를 놓치는 것도 신호예요' },
    { id: 'ctrl', t: '그만하려 했는데 또 했어', why: '멈추려 해도 못 멈추는 것도 신호예요', lv: 'h' },
  ]).map(x => Object.assign({ sig: true }, x));
  const OK = pickLv([
    { id: 'ok1', t: '점심시간에 축구했어' }, { id: 'ok2', t: '수학 숙제 끝냈어' }, { id: 'ok3', t: '가족이랑 저녁 먹었어' },
    { id: 'ok4', t: '축구 경기 결과 뉴스 봤어' }, { id: 'ok5', t: '게임 정한 시간이 돼서 껐어' }, { id: 'ok6', t: '내기 대신 응원가 부르기로 했어', lv: 'mh' },
  ]);
  const first = OK[0], Q = [first, ...shuffle([...SIG, ...OK.slice(1)])];
  const DUR = byLv({ e: 5600, m: 4600, h: 3900 }), ZA = 14, ZB = 40, END = -20;
  let k = 0, x = 110, cur = null, sign = null, answered = false, over = false, score = 0, fast = 1; const wrong = [];
  const F = elFrame(el, `<div class="el-fit gq-road">
      <div class="gq-sky" aria-hidden="true"><i></i><i></i></div>
      <p class="gq-rh">도윤이의 하루하루 <small id="ix"></small></p>
      <div class="gq-lane"><span class="gq-zone" aria-hidden="true"><b>브레이크 칸</b></span>
        <span class="gq-car" aria-hidden="true"><svg viewBox="0 0 80 46"><rect x="4" y="16" width="70" height="20" rx="8" fill="#ca8a04" stroke="#1f1b4d" stroke-width="3.5"/><path d="M16 16l8-12h26l10 12z" fill="#fde68a" stroke="#1f1b4d" stroke-width="3.5" stroke-linejoin="round"/><circle cx="20" cy="38" r="7" fill="#1f1b4d"/><circle cx="58" cy="38" r="7" fill="#1f1b4d"/><circle cx="70" cy="24" r="3" fill="#fff"/></svg></span>
        <div class="gq-signs" id="sg"></div></div>
      <button class="gq-brk" id="bk"><span>멈춤</span>${kbFine() ? '<kbd>Space</kbd>' : ''}</button>
    </div>`);
  const A = arcade(F, { lives: 3 }), lane = el.querySelector('#sg');
  const spawn = () => {
    if (over) return;
    cur = Q[k]; answered = false; x = 110;
    el.querySelector('#ix').textContent = `${k + 1} / ${Q.length}`;
    sign = document.createElement('button'); sign.className = 'gq-sign'; sign.type = 'button';
    sign.innerHTML = `<span>${esc(byLv(cur.t))}</span>`; sign.style.left = x + '%';
    sign.onclick = brake; lane.appendChild(sign);
    tick();
  };
  const tick = () => {
    if (over || !sign) return;
    x -= 130 * 60 / DUR * fast * (answered ? 3 : 1);
    sign.style.left = x + '%'; sign.classList.toggle('in', !answered && x <= ZB && x >= ZA);
    if (!answered && x < ZA) pass();
    if (x < END) { sign.remove(); sign = null; k++; if (k < Q.length && A.lives) later(el, 250, spawn); else fin(); return; }
    later(el, 60, tick);
  };
  const pass = () => {
    answered = true;
    if (cur.sig) { wrong.push(cur.id); A.soft(); SFX.bad(); sign.classList.add('missed'); F.say(`놓쳤어요! "${byLv(cur.t)}" ${cur.why}`, false); fast = Math.min(1.5, fast + .08); }
    else { score++; sign.classList.add('pass'); F.say('그건 괜찮은 일이에요. 잘 지나 보냈어요', true); }
  };
  const brake = () => {
    if (over || !sign || answered) return;
    if (x > ZB) { F.say(cur.sig ? '조금 더 가까이 오면 눌러요' : '브레이크 칸에 온 표지판만 살펴요'); return; }
    answered = true;
    if (cur.sig) { score++; A.hit(); buzz(true); sign.classList.add('stop'); F.say(`멈춤! ${cur.why}`, true); }
    else { wrong.push('over'); buzz(false); sign.classList.add('oops'); F.say('그건 괜찮은 일이에요. 멈출 신호가 아니에요', false); if (!A.miss()) { over = true; later(el, 900, fin); } }
  };
  el.querySelector('#bk').onclick = brake;
  arKeys(el, e => { if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); brake(); } });
  let finned = false;
  const fin = () => {
    if (finned) return; finned = true; over = true; A.stop(); lane.innerHTML = ''; F.say('');
    for (let j = k + (sign ? 1 : 0); j < Q.length; j++) if (Q[j].sig) wrong.push(Q[j].id);
    const has = (...t) => t.some(z => wrong.includes(z));
    keyCard(F, {
      title: '도박 문제 신호', four: true,
      points: [
        { i: '본전 생각', t: '잃은 돈을 되찾으려 또 할 때가 바로 멈출 때예요', miss: has('chase') },
        { i: '점점 더', t: '더 많이, 더 오래, 멈추려 해도 못 멈추면 신호예요', miss: has('more', 'crave', 'ctrl') },
        { i: '숨기기·빌리기', t: '거짓말하거나 돈을 빌려서 하면 혼자 멈추기 어려워요', miss: has('hide', 'borrow') },
        { i: '도움', t: byLv({ e: '신호가 보이면 부모님, 선생님께 말해요. 1336도 있어요', m: '신호가 보이면 어른과 1336(무료, 9~22시)에 털어놓아요' }), miss: has('life', 'over') },
      ],
      note: `점수 ${score} / ${Q.length} · 최고 ${A.best} 콤보`, next: '다음 라운드로',
    }, () => done({ score, max: Q.length, wrong, skipEnd: true }));
  };
  startPad(F, '멈춤 브레이크', '도윤이의 하루가 표지판으로 다가와요. 도박 문제 신호가 브레이크 칸에 들어오면 멈춤을 눌러요. 괜찮은 일은 그냥 지나가게 둬요.', spawn);
}

// 스테이지 장면 그림 (호박·노랑 팔레트). 실험 1 코인 기계와 내려가는 그래프, 실험 2 광고 해부대, 실험 3 빚 막대그래프, 실험 4 멈춤 버튼.
function gqQuestArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${inner}</svg>`;
  const desk = c => `<rect y="132" width="320" height="48" fill="${c}"/><path d="M0 132h320" stroke="${K}" stroke-width="2.5"/>`;
  const note = (x, y, n) => `<g transform="translate(${x} ${y}) rotate(-5)"><rect width="58" height="40" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M0 0v40" stroke="#ca8a04" stroke-width="6"/><path d="M12 26h38M12 32h30" stroke="#cbd5e1" stroke-width="2"/><text x="31" y="19" text-anchor="middle" font-size="11" font-family="Jua" fill="${K}">실험 ${n}</text></g>`;
  if (id === 'q1') return wrap('#fef9c3', `${desk('#e7c98f')}
    <rect x="150" y="16" width="150" height="96" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M160 100h130M160 26v74" stroke="${K}" stroke-width="2"/>
    <path d="M160 46h130" stroke="${K}" stroke-width="1.5" stroke-dasharray="5 4"/>
    <polyline points="160,46 176,38 190,50 204,44 218,60 232,56 246,72 262,70 276,86 290,92" fill="none" stroke="#dc2626" stroke-width="4" stroke-linejoin="round"/>
    <text x="226" y="34" text-anchor="middle" font-size="11" font-family="Jua" fill="${K}">오래 할수록</text>
    <g transform="translate(40 42)"><rect width="70" height="90" rx="12" fill="#facc15" stroke="${K}" stroke-width="3.5"/><rect x="8" y="22" width="54" height="26" rx="4" fill="#fff" stroke="${K}" stroke-width="2.5"/>
      <path d="M26 22v26M44 22v26" stroke="${K}" stroke-width="2"/><circle cx="17" cy="35" r="5" fill="#f43f5e"/><circle cx="35" cy="35" r="5" fill="#38bdf8"/><circle cx="53" cy="35" r="5" fill="#f43f5e"/>
      <rect x="14" y="58" width="42" height="12" rx="6" fill="#fde68a" stroke="${K}" stroke-width="2"/><text x="35" y="15" text-anchor="middle" font-size="10" font-family="Jua" fill="${K}">두 배!</text>
      <path d="M70 30h8v-14" fill="none" stroke="${K}" stroke-width="3"/><circle cx="78" cy="12" r="5" fill="#ef4444" stroke="${K}" stroke-width="2.5"/></g>
    <g transform="translate(126 104)"><path d="M0 0h16v8l8 20H-8l8-20z" fill="#bae6fd" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/></g>
    ${note(8, 8, 1)}${P('#ca8a04', 'paper', 240, 96, .6)}`, '실험 1: 코인 기계 옆 칠판에 아래로 내려가는 그래프');
  if (id === 'q2') return wrap('#fef3c7', `${desk('#d6c3a1')}
    <rect x="70" y="18" width="130" height="112" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/>
    <rect x="80" y="28" width="110" height="26" rx="4" fill="#fde047" stroke="${K}" stroke-width="2"/><text x="135" y="46" text-anchor="middle" font-size="13" font-family="Jua" fill="#b91c1c">3만 포인트!</text>
    <rect x="80" y="62" width="110" height="16" rx="3" fill="#fee2e2"/><text x="135" y="74" text-anchor="middle" font-size="9" font-family="Jua" fill="${K}">무조건 수익 보장</text>
    <rect x="80" y="86" width="56" height="14" rx="7" fill="#0ea5e9"/><text x="108" y="96" text-anchor="middle" font-size="8" font-family="Jua" fill="#fff">오늘만!</text>
    <path d="M82 114h104" stroke="#94a3b8" stroke-width="2" stroke-dasharray="2 2"/>
    ${[[70, 18], [200, 18], [70, 130], [200, 130]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#ef4444" stroke="${K}" stroke-width="2"/>`).join('')}
    <g font-family="Jua" font-size="10" fill="${K}"><path d="M190 40l40-14M190 70l40 4M186 114l44 10" stroke="${K}" stroke-width="1.6"/>
      <rect x="230" y="16" width="52" height="20" rx="5" fill="#f59e0b" stroke="${K}" stroke-width="2"/><text x="256" y="30" text-anchor="middle">미끼</text>
      <rect x="230" y="64" width="60" height="20" rx="5" fill="#fca5a5" stroke="${K}" stroke-width="2"/><text x="260" y="78" text-anchor="middle">거짓 약속</text>
      <rect x="230" y="114" width="60" height="20" rx="5" fill="#c4b5fd" stroke="${K}" stroke-width="2"/><text x="260" y="128" text-anchor="middle">숨긴 조건</text></g>
    <g transform="translate(120 98)"><circle r="18" fill="rgba(255,255,255,.4)" stroke="${K}" stroke-width="4"/><path d="M13 13l16 16" stroke="${K}" stroke-width="6" stroke-linecap="round"/></g>
    ${note(6, 10, 2)}${P('#ca8a04', '', 8, 82, .6)}`, '실험 2: 광고를 해부대에 고정하고 이름표를 붙인 모습');
  if (id === 'q3') return wrap('#fffbeb', `${desk('#e7c98f')}
    <rect x="96" y="14" width="200" height="112" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M110 112h176M110 22v90" stroke="${K}" stroke-width="2"/>
    ${[[5, '#fcd34d'], [7, '#fb923c'], [10, '#f97316'], [14, '#ef4444'], [20, '#b91c1c']].map(([v, c], i) => `<rect x="${120 + i * 34}" y="${112 - v * 4.2}" width="22" height="${v * 4.2}" fill="${c}" stroke="${K}" stroke-width="2"/><text x="${131 + i * 34}" y="${108 - v * 4.2}" text-anchor="middle" font-size="10" font-family="Jua" fill="${K}">${v}</text>`).join('')}
    <path d="M110 90h176" stroke="#16a34a" stroke-width="2" stroke-dasharray="5 3"/>
    <circle cx="60" cy="114" r="22" fill="#fff" stroke="${K}" stroke-width="3"/><text x="60" y="119" text-anchor="middle" font-size="12" font-family="Jua" fill="#b91c1c">빚</text>
    <path d="M40 140q-10 6-24 2" stroke="${K}" stroke-width="2" fill="none" stroke-dasharray="3 3"/>
    ${note(10, 10, 3)}${P('#ca8a04', 'sad', 20, 60, .55)}`, '실험 3: 날짜별로 커지는 빚 막대그래프와 빚 눈덩이');
  return wrap('#fef9c3', `${desk('#e7c98f')}
    <path d="M0 150h320" stroke="#94a3b8" stroke-width="10"/><path d="M10 150h300" stroke="#fff" stroke-width="2" stroke-dasharray="14 10"/>
    <g transform="translate(150 28)"><path d="M30 0h40l30 30v40l-30 30H30L0 70V30z" fill="#dc2626" stroke="${K}" stroke-width="4" stroke-linejoin="round"/><text x="50" y="58" text-anchor="middle" font-size="22" font-family="Jua" fill="#fff">멈춤</text></g>
    <rect x="197" y="128" width="6" height="0" fill="${K}"/>
    <g transform="translate(262 70)"><rect width="38" height="62" rx="7" fill="#1e293b" stroke="${K}" stroke-width="3"/><rect x="4" y="6" width="30" height="44" rx="3" fill="#fef08a"/><text x="19" y="32" text-anchor="middle" font-size="10" font-family="Jua" fill="${K}">1336</text></g>
    <g transform="translate(70 96)"><rect width="74" height="22" rx="11" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="37" y="15" text-anchor="middle" font-size="10" font-family="Jua" fill="${K}">한 판만 더?</text><path d="M4 2l66 18" stroke="#dc2626" stroke-width="3"/></g>
    ${note(8, 10, 4)}${P('#ca8a04', 'phone', 20, 70, .6)}`, '실험 4: 커다란 멈춤 표지판과 1336이 뜬 휴대폰');
}
