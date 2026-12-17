// 도박 예방관: 코인 기계 실험 -> 불법 도박 광고 걸러내기 -> 빚 눈덩이 멈추기. 한 화면 무대와 단계별 핵심 카드.
// 근거: 문화체육관광부 청소년 도박 예방 안내(1336, 찾아가는 예방교육), 국민콜 110 「도박문제 상담 1336」 안내(한국도박문제예방치유원). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'gamble', title: '확률 실험실', topic: '도박 예방', color: '#ca8a04', cs: '#854d0e', mark: '확',
  genre: '비법 카드와 6라운드: 코인 기계, 광고 돋보기, 알림 방어전, 빚 멈추기, 멈춤 타이머, 결정의 순간',
  summary: '실험용 코인으로 기계를 돌려 결과를 그래프로 보고, 휴대폰에 오는 불법 도박 광고를 걸러 내고, 불어나는 빚을 멈춰요.',
  story: {
    e: '가상초등학교 과학실에 "돌리면 코인이 두 배!"라는 기계가 들어왔어요. 진짜 돈 대신 실험용 코인으로, 이 기계가 누구 편인지 밝혀 봐요.',
    m: '가상중학교 과학실에 실험용 코인 기계가 들어왔어요. 요즘 반 친구들 휴대폰에 "쉽게 돈 버는 게임" 광고가 자주 온대요. 확률 탐정이 되어 속임수를 밝혀요.',
    h: '가상고등학교 동아리실에 실험용 코인 기계가 들어왔어요. 온라인 도박 광고와 대리입금이 친구들 사이로 번지고 있어요. 확률과 구조로 함정을 밝혀요.',
  },
  go: '실험실로',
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
    { id: 'hunt', label: '광고 돋보기', title: '광고 돋보기: 웹툰 속 도박 광고', what: '웹툰을 보다 뜬 광고에서 도박으로 끌어들이는 수상한 문구를 시간 안에 찾아 눌러요.',
      run(el, done, ctx) { gbHunt(el, done, ctx); } },
    { id: 'ads', label: '알림 방어전', title: '밤마다 오는 알림 방어전', what: '시간 안에 불법 도박 광고는 왼쪽으로 차단, 괜찮은 알림은 오른쪽으로 보내요.',
      run(el, done, ctx) { gbAds(el, done, ctx); } },
    { id: 'debt', label: '빚 멈추기', title: '불어나는 빚 눈덩이', what: '굴러오는 빚 눈덩이가 커지기 전에 사람을 누르거나 번호를 눌러 도움을 청해요.',
      run(el, done, ctx) { gbDebt(el, done, ctx); } },
    { id: 'stop', label: '멈춤 타이머', title: '충동 멈춤 타이머', what: '"한 판만 더" 생각이 커지는 시간이 흘러가요. 알맞은 때에 멈추고, 차단하고, 도움을 청해요.',
      run(el, done, ctx) { gbStop(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 친구가 보낸 링크', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, GAMBLE_DC); } },
  ],
  reflect: {
    e: '"돌리면 코인이 두 배!" 같은 말을 들으면 어떻게 할까요? 오늘 실험에서 알게 된 것과 함께 써 보세요.',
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
          note: `점수 ${score} / ${max} · 최고 ${A.best} 콤보`, next: '광고 돋보기로',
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
    F.say(''); cd.className = 'gb-card'; cd.innerHTML = `<p>${A.lives ? '알림을 다 정리했어요' : '하트를 다 썼어요'}</p>`;
    later(el, 600, () => keyCard(F, {
      title: '불법 도박 광고 알아보기',
      points: [
        { i: '미끼', t: '큰 보너스, 쉽고 빠른 돈, "학생도 OK"는 불법 광고 신호예요', miss: wrong.includes('missad') },
        { i: '거짓말', t: '"합법이니 걱정 마"라고 해도 돈을 걸면 도박이에요' },
        { i: '할 일', t: '열지 말고 차단·신고, 어른에게 알려요' },
        ...(lv() === 'e' ? [] : [{ i: '대리입금', t: '돈을 빌려준다는 광고는 불법 사채일 수 있어요' }]),
      ],
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보`, next: '빚 눈덩이 보기',
    }, () => done({ score, max: items.length, wrong, skipEnd: true })));
  };
  startPad(F, '알림 방어전', '밤마다 알림이 와요. 시간 안에 불법 도박 광고는 왼쪽(차단·신고), 괜찮은 알림은 오른쪽으로 보내요. 카드를 손가락으로 밀어도 돼요.', show);
}

function gbDebt(el, done, ctx) {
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
    F.say(A.lives ? '도와줄 사람이 셋이나 생겼어요. 눈덩이가 멈췄어요' : '하트를 다 썼어요. 그래도 지금이라도 도움을 청하면 멈출 수 있어요', !!A.lives);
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
    intro: { e: '웹툰을 보는데 광고가 떴어요. 도박으로 끌어들이는 수상한 문구 5곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 하트가 줄어요.', h: '웹툰을 보는데 광고가 떴어요. 도박으로 끌어들이는 수상한 문구 6곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 하트가 줄어요.' },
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
    intro: { e: '시간이 흘러가요. 표시가 초록 칸에 있을 때 알맞은 행동을 차례대로 눌러요. 틀리면 하트가 줄어요.', m: '시간 막대 위 표시가 움직여요. "한 판 더" 생각이 결제로 이어지기 전에 알맞은 행동을 차례대로 눌러요(숫자 키도 돼요). 틀리거나 때를 놓치면 하트가 줄어요.' },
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
