// 도박 예방관 새 디자인(skin-pro). 원근이 있는 과학실, 실제 모양의 코인 기계, 온몸이 보이는 사람으로 다시 그린 장면이에요.
// 고르는 버튼은 장면 밖(아래쪽이나 PC에서는 오른쪽)에 두고, 장면은 고른 대로 움직여요. 도박하는 방법은 다루지 않아요.
const gpOn = () => typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on();
const GPV = {
  me: { shirt: '#4f6f95', pants: '#2f3540', tone: 0, style: 'short' },
  doyun: { shirt: '#c9713a', pants: '#3a3f48', tone: 1, style: 'short', hair: 1 },
  minjae: { shirt: '#6b8a72', pants: '#343a44', tone: 2, style: 'bob', hair: 3 },
  kids: [
    { shirt: '#8a5a64', tone: 1, style: 'tail', hair: 1 }, { shirt: '#5d7d68', tone: 2, style: 'short', hair: 2 },
    { shirt: '#7a6b94', tone: 0, style: 'bob' }, { shirt: '#b08a4e', tone: 1, style: 'short' }, { shirt: '#4d6a86', tone: 2, style: 'long', hair: 3 },
    { shirt: '#9c6b4a', tone: 0, style: 'short', hair: 1 }, { shirt: '#5f7f8c', tone: 1, style: 'bob', hair: 2 },
  ],
  adult: { shirt: '#44506a', pants: '#2b2f36', tone: 2, style: 'short', hair: 2, sleeve: 'long' },
  mom: { shirt: '#8c6a7a', pants: '#3b3a44', tone: 0, style: 'bob', hair: 1, sleeve: 'long' },
};
const gpF = v => Math.round(v * 10) / 10;
function gpFrame(el, inner, left, cls = '') {
  const F = elFrame(el, `<div class="el-fit pv-fit gp-fit ${cls}"><svg class="pv-svg" data-calm="1" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img">${inner}</svg></div>`, left);
  F.svg = el.querySelector('.pv-svg');
  return F;
}
// 장면 밖 정보 상자 (숫자, 버튼, 질문). 고르기 상자와 같은 자리에 들어가요
function gpPanel(F, html, cls = '') {
  let box = F.st.querySelector('.gp-pn');
  if (!box) { box = document.createElement('div'); F.st.querySelector('.el-bar').insertBefore(box, F.act); }
  box.className = 'pv-pick gp-pn ' + cls;
  box.innerHTML = html;
  return box;
}

// ---- 그림 도구 ----
const GP_SYM = {
  s: (g) => `<path d="M0 -10 L2.9 -3.6 L9.8 -3.1 L4.6 1.5 L6.2 8.3 L0 4.7 L-6.2 8.3 L-4.6 1.5 L-9.8 -3.1 L-2.9 -3.6 Z" fill="url(#${g}gold)"/><path d="M0 -10 L2.9 -3.6 L0 -1 Z M-9.8 -3.1 L-2.9 -3.6 L0 -1 Z" fill="#fff" opacity=".28"/>`,
  h: (g) => `<path d="M0 8.6 C-9 2.6 -10.4 -2.6 -8.6 -6 C-6.6 -9.6 -1.8 -9.2 0 -5.4 C1.8 -9.2 6.6 -9.6 8.6 -6 C10.4 -2.6 9 2.6 0 8.6 Z" fill="url(#${g}red)"/><ellipse cx="-4.4" cy="-5" rx="2.4" ry="1.6" fill="#fff" opacity=".4"/>`,
  d: (g) => `<path d="M0 -10 L8.6 0 L0 10 L-8.6 0 Z" fill="url(#${g}blue)"/><path d="M0 -10 L8.6 0 L0 0 Z" fill="#fff" opacity=".3"/><path d="M0 10 L-8.6 0 L0 0 Z" fill="#000" opacity=".12"/>`,
};
const gpSymDefs = g => `<linearGradient id="${g}gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7d774"/><stop offset="1" stop-color="#c8911f"/></linearGradient>
  <linearGradient id="${g}red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8685a"/><stop offset="1" stop-color="#a82f27"/></linearGradient>
  <linearGradient id="${g}blue" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7cb9e3"/><stop offset="1" stop-color="#2f6f9e"/></linearGradient>`;

// 코인 기계: 앞면 가운데 아래가 (0, 0). 키 약 196, 폭 92. 오른쪽 옆면이 보여요
function gpMachine(g, o = {}) {
  const T = PV.text;
  return `<g class="gp-mach">
    <ellipse cx="6" cy="2" rx="62" ry="7" fill="#000" opacity=".2"/>
    <path d="M46 -196 L62 -188 L62 -6 L46 0 Z" fill="url(#${g}side)"/>
    <rect x="-46" y="-196" width="92" height="196" rx="3" fill="url(#${g}body)"/>
    <rect x="-46" y="-196" width="92" height="30" rx="3" fill="#1d2025"/>
    <rect class="gp-mq-glow" x="-44" y="-194" width="88" height="26" rx="3" fill="#f5b74a" opacity=".35" filter="url(#${g}soft)"/>
    <rect x="-42" y="-192" width="84" height="22" rx="2" fill="url(#${g}mq)"/>
    ${T(0, -177, o.sign || '돌리면 두 배!', { s: 11, w: 800, c: '#4a2a06' })}
    <g class="gp-bulbs">${Array.from({ length: 9 }, (_, i) => `<circle class="gp-bulb" data-i="${i}" cx="${-40 + i * 10}" cy="-167" r="1.6" fill="#ffe6a6"/>`).join('')}</g>
    <rect x="-40" y="-162" width="80" height="66" rx="3" fill="#121418"/>
    <rect class="gp-scr" x="-38" y="-160" width="76" height="62" rx="2" fill="url(#${g}scr)"/>
    ${[0, 1, 2].map(i => `<g transform="translate(${-24 + i * 24} -128)"><rect x="-10.5" y="-17" width="21" height="34" rx="2" fill="url(#${g}reel)"/>
      <svg x="-10.5" y="-17" width="21" height="34" viewBox="-10.5 -17 21 34" overflow="hidden"><g class="gp-reel" data-i="${i}">${GP_SYM.s(g)}</g></svg>
      <rect x="-10.5" y="-17" width="21" height="8" fill="url(#${g}rsh)"/><rect x="-10.5" y="9" width="21" height="8" fill="url(#${g}rsh2)"/></g>`).join('')}
    <path d="M-38 -104 L38 -104" stroke="#e24b3c" stroke-width=".8" opacity=".55"/>
    <path d="M-34 -160 L-6 -160 L-30 -98 L-38 -98 Z" fill="#fff" opacity=".06"/>
    <g class="gp-led"></g>
    <path d="M-46 -92 L46 -92 L52 -80 L-52 -80 Z" fill="url(#${g}deck)"/>
    <ellipse class="gp-btn" cx="18" cy="-86" rx="8.5" ry="3.6" fill="#c2352b"/><ellipse cx="18" cy="-87.4" rx="6.4" ry="2.3" fill="#e8594a"/><ellipse cx="16" cy="-88" rx="2.6" ry=".9" fill="#fff" opacity=".5"/>
    <rect x="-28" y="-89" width="12" height="3" rx="1.2" fill="#0d0f12"/>${T(-22, -81.5, '코인', { s: 4.6, c: '#c9ccd1', w: 500 })}
    <rect x="-52" y="-80" width="104" height="3" fill="#15171b"/>
    <rect x="-40" y="-72" width="80" height="26" rx="2" fill="#23262c"/>
    ${T(0, -62, '별 셋 90 · 같은 그림 셋 60', { s: 5.6, c: '#e9d9b0', w: 600 })}${T(0, -53, '한 번에 10코인 · 실험용 코인', { s: 5, c: '#a7acb4', w: 500 })}
    <rect x="-24" y="-36" width="48" height="16" rx="3" fill="#0f1114"/><path d="M-24 -26 h48 v6 h-48 z" fill="#2a2d33"/>
    <g class="gp-tray">${[-12, -4, 5, 13].map((x, i) => `<ellipse cx="${x}" cy="${-24 + (i % 2)}" rx="4.4" ry="1.6" fill="#d7a93a"/>`).join('')}</g>
    <rect x="-46" y="-8" width="92" height="8" fill="#15171b"/>
  </g>`;
}
function gpMachineDefs(g) {
  return `${gpSymDefs(g)}
    <linearGradient id="${g}body" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2f343c"/><stop offset=".55" stop-color="#434a54"/><stop offset="1" stop-color="#353a42"/></linearGradient>
    <linearGradient id="${g}side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2e35"/><stop offset="1" stop-color="#1e2126"/></linearGradient>
    <linearGradient id="${g}mq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe29a"/><stop offset="1" stop-color="#f0a83a"/></linearGradient>
    <linearGradient id="${g}scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262a31"/><stop offset="1" stop-color="#1a1d22"/></linearGradient>
    <linearGradient id="${g}reel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d4c9"/><stop offset=".5" stop-color="#fbf8f1"/><stop offset="1" stop-color="#d4cfc4"/></linearGradient>
    <linearGradient id="${g}rsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="${g}rsh2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    <linearGradient id="${g}deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a616b"/><stop offset="1" stop-color="#3a3f47"/></linearGradient>
    <filter id="${g}soft" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="${g}vblur" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="0 2.6"/></filter>`;
}
// 벽에 걸린 화면: 제목과 꺾은선. x, y 는 왼쪽 위
function gpMonitor(x, y, w, h, title) {
  return `<g class="gp-mon"><rect x="${x - 3}" y="${y - 3}" width="${w + 6}" height="${h + 6}" rx="3" fill="#24272d"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#101317"/>
    <path d="M${x} ${y + h * .5} H${x + w}" stroke="#8d96a3" stroke-width=".6" stroke-dasharray="3 2" class="gp-mbase"/>
    ${PV.text(x + 5, y + 9, title, { s: 6.4, a: 'start', c: '#c9d0d8', w: 600 })}<text class="gp-mval" x="${x + w - 5}" y="${y + 10}" text-anchor="end" font-size="8" font-weight="700" fill="#f2c15c" font-family="Pretendard, system-ui, sans-serif"></text>
    <polyline class="gp-mline" points="" fill="none" stroke="#e8594a" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M${x + w * .55} ${y} L${x + w * .8} ${y} L${x + w * .45} ${y + h} L${x + w * .2} ${y + h} Z" fill="#fff" opacity=".04"/></g>`;
}
function gpMonitorSet(svg, x, y, w, h, vals, lo, hi, base, label) {
  const yy = v => gpF(y + 14 + (1 - (v - lo) / (hi - lo)) * (h - 20)), n = Math.max(1, vals.length - 1);
  svg.querySelector('.gp-mline').setAttribute('points', vals.map((v, i) => `${gpF(x + 4 + i / n * (w - 8))},${yy(v)}`).join(' '));
  const b = svg.querySelector('.gp-mbase'); b.setAttribute('d', `M${x} ${yy(base)} H${x + w}`);
  svg.querySelector('.gp-mval').textContent = label;
}
// 과학실: 원근 교실에 칠판과 뒤쪽 실험대
function gpLab(o = {}) {
  const { bx0, by1 } = PV.RM;
  return `${PV.room({ boardText: o.board || '확률 실험', cab: false, door: o.door !== false, window: o.window !== false })}
    <g class="gp-bench"><rect x="${bx0 + 6}" y="${by1 - 30}" width="96" height="30" fill="#6f665c"/><rect x="${bx0 + 4}" y="${by1 - 34}" width="100" height="5" fill="#3d3f44"/>
      <path d="M${bx0 + 20} ${by1 - 34} v-14 h6 v14 M${bx0 + 17} ${by1 - 48} h12" stroke="#cdd6da" stroke-width="1.4" fill="none"/><path d="M${bx0 + 40} ${by1 - 34} l4 -12 h6 l4 12 z" fill="#b9d5c4" opacity=".8"/>
      <rect x="${bx0 + 62}" y="${by1 - 44}" width="14" height="10" rx="2" fill="#d9a94a" opacity=".85"/><path d="M${bx0 + 14} ${by1 - 24} h80 M${bx0 + 14} ${by1 - 12} h80" stroke="#5d554c" stroke-width="1"/></g>`;
}
// 동전 더미 (x, y 바닥, n 개)
const gpCoins = (x, y, n, s = 1) => Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => `<ellipse cx="${gpF(x + Math.sin(i * 2.1) * .8 * s)}" cy="${gpF(y - i * 2.1 * s)}" rx="${gpF(6 * s)}" ry="${gpF(2.1 * s)}" fill="${i % 2 ? '#c89a2e' : '#ddb043'}" stroke="#9c7420" stroke-width="${gpF(.4 * s)}"/>`).join('');

// ---- 실험 1-1. 코인 기계 ----
function gpMachineRound(el, done, ctx) {
  const SEQ = [['h', 'h', 'h'], ['s', 'd', 'h'], ['s', 's', 'h'], ['d', 'h', 's'], ['h', 'd', 'd'], ['s', 's', 'd'], ['d', 's', 'h'], ['h', 'h', 's'], ['d', 'd', 's'], ['s', 's', 'h']];
  const PAY = { s: 90, h: 60, d: 60 }, BET = 10, N = SEQ.length;
  let coins = 100, n = 0, score = 0, busy = false, guess = 1000; const hist = [100], wrong = [];
  const g = 'gpm', MX = 146, MY = 232, MS = .86;
  const F = gpFrame(el, `<defs>${gpMachineDefs(g)}<radialGradient id="${g}pool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".45"/><stop offset="1" stop-color="#ffcf6b" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world">${gpLab()}${gpMonitor(214, 62, 80, 52, '내 코인')}
      <ellipse class="gp-pool" cx="${MX}" cy="${MY - 4}" rx="90" ry="20" fill="url(#${g}pool)"/>
      <g transform="translate(${MX} ${MY}) scale(${MS})">${gpMachine(g)}</g>
      <g class="gp-me"></g><g class="gp-fly"></g>
    </g>`, `<span class="gb-count" id="ct">0 / ${N}번</span>`);
  F.svg.setAttribute('aria-label', '과학실 안의 코인 기계 앞에 내가 서 있어요. 벽 화면에 내 코인 변화가 그래프로 나와요');
  const svg = F.svg, $ = s => svg.querySelector(s);
  const me = PV.actor({ x: 236, y: 238, s: .8, flip: true, pose: 'idle', look: GPV.me });
  const btnW = [MX + 18 * MS, MY - 86 * MS];
  const ROLL = [0, 0, 0], SYM = ['s', 's', 's'];
  let flash = 0, last = 0, lure = null;
  const setReel = (i, k) => { SYM[i] = k; svg.querySelector(`.gp-reel[data-i="${i}"]`).innerHTML = GP_SYM[k](g); };
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    PV.stepActor(me, dt);
    $('.gp-me').innerHTML = PV.drawActor(me, t);
    [0, 1, 2].forEach(i => {
      const r = svg.querySelector(`.gp-reel[data-i="${i}"]`);
      if (ROLL[i]) { const y = ((t * 420 + i * 9) % 24) - 12; r.setAttribute('transform', `translate(0 ${gpF(y)})`); r.setAttribute('filter', `url(#${g}vblur)`); if (!r.dataset.roll) { r.dataset.roll = 1; r.innerHTML = ['s', 'h', 'd', 's'].map((k, j) => `<g transform="translate(0 ${(j - 1) * 24})">${GP_SYM[k](g)}</g>`).join(''); } }
      else if (r.dataset.roll) { delete r.dataset.roll; r.removeAttribute('transform'); r.removeAttribute('filter'); r.innerHTML = GP_SYM[SYM[i]](g); }
    });
    svg.querySelectorAll('.gp-bulb').forEach(b => { const i = +b.dataset.i; b.setAttribute('fill', (Math.floor(t * (flash ? 10 : 3)) + i) % 3 === 0 ? '#fff3c4' : '#c98f2c'); });
    $('.gp-mq-glow').setAttribute('opacity', gpF(.3 + (flash ? .4 : .1) * (1 + Math.sin(t * 8)) / 2));
    if (flash) flash = Math.max(0, flash - dt);
    if (lure) lure(t, dt);
  });
  const mon = () => gpMonitorSet(svg, 214, 62, 80, 52, hist.length > 1 ? hist : [100, 100], 40, 160, 100, `${coins}`);
  mon();
  // 장면 밖: 코인 수, 돌리기 버튼, 결과
  const info = () => gpPanel(F, `<div class="gp-stats"><span><small>내 코인</small><b id="cn">${coins}</b></span><span><small>돌린 횟수</small><b>${n} / ${N}</b></span><span class="gp-res" id="nt">${n ? '' : '아직 돌리지 않았어요'}</span></div>`);
  info();
  F.say('돌리기를 눌러요. 코인이 어떻게 바뀌는지 벽 화면 그래프를 봐요');
  const spin = () => {
    if (busy || n >= N) return; busy = true;
    const r = SEQ[n]; coins -= BET; SFX.mid();
    me.pose = PV.reachTo('reach', me, btnW[0], btnW[1]);
    later(el, 260, () => { me.pose = 'idle'; });
    $('.gp-tray').style.opacity = '.3';
    ROLL[0] = ROLL[1] = ROLL[2] = 1;
    [0, 1, 2].forEach(i => later(el, 380 + i * 240, () => { ROLL[i] = 0; setReel(i, r[i]); }));
    later(el, 1000, () => {
      const win = r[0] === r[1] && r[1] === r[2], near = !win && r.filter(x => x === 's').length === 2;
      if (win) { coins += PAY[r[0]]; SFX.win(); flash = 1.6; $('.gp-tray').style.opacity = '1'; }
      n++; hist.push(coins); mon(); busy = false;
      el.querySelector('#ct').textContent = `${n} / ${N}번`;
      info();
      const nt = el.querySelector('#nt');
      nt.textContent = win ? `당첨 +${PAY[r[0]]}코인` : near ? '아깝다! 별이 하나 모자라요' : '꽝';
      nt.className = 'gp-res ' + (win ? 'win' : near ? 'near' : '');
      if (win) me.pose = 'cheer'; else if (near) me.pose = 'think'; else me.pose = 'idle';
      later(el, 900, () => { if (!busy) me.pose = 'idle'; });
      F.say(n === 1 ? '첫판부터 당첨! 기분이 좋아요. 계속 돌려 봐요' : near ? '"거의 맞을 뻔"이 자꾸 나와요' : `${n}번 돌렸어요`, win || null);
      if (n >= N) { F.act.innerHTML = ''; later(el, 900, predict); }
    });
  };
  F.button('돌리기', spin);
  const predict = () => {
    me.pose = 'think';
    F.say(`처음 100코인이 ${coins}코인이 됐어요. 이제 1000코인으로 100번 더 돌리면?`);
    const pk = gpPanel(F, `<div class="gb-guess gp-guess"><p>1000코인으로 100번 더 돌리면 몇 코인이 남을까요? 막대를 밀어 예상해요</p>
      <div class="gb-gv"><b id="gv">1000</b><small>코인</small></div>
      <input type="range" id="gr" min="0" max="2000" step="50" value="1000" aria-label="예상 코인">
      <div class="gb-gl"><span>0</span><span>1000 (그대로)</span><span>2000</span></div></div>`);
    const gr = pk.querySelector('#gr'), gv = pk.querySelector('#gv');
    gr.oninput = () => { guess = +gr.value; gv.textContent = guess; gv.className = guess < 1000 ? 'down' : guess > 1000 ? 'up' : ''; };
    F.button('예상 확정', () => { F.act.innerHTML = ''; chart(); });
  };
  const chart = () => {
    let run;
    for (let tr = 0; tr < 40; tr++) {
      let s = 7 + tr * 101; const R = () => (s = (s * 1664525 + 1013904223) >>> 0) / 2 ** 32, K = 'shd';
      let c = 1000; run = [c];
      for (let i = 0; i < 100; i++) { const a = K[Math.floor(R() * 3)], b = K[Math.floor(R() * 3)], d = K[Math.floor(R() * 3)]; c -= BET; if (a === b && b === d) c += PAY[a]; run.push(c); }
      if (c <= 850 && Math.max(...run) > 1000) break;
    }
    const end = run[run.length - 1], ok = guess < 1000, close = Math.abs(guess - end) <= 150;
    if (ok) { score++; if (close) score++; } else wrong.push('predict');
    if (!close) wrong.push('far');
    // 벽 화면에 100번 그래프를 천천히 그려요
    let k = 0;
    const lo = Math.min(guess, ...run) - 60, hi = Math.max(1100, guess + 60, ...run);
    const draw = () => { k = Math.min(run.length, k + 4); gpMonitorSet(svg, 214, 62, 80, 52, run.slice(0, k), lo, hi, 1000, `${run[k - 1]}`); if (k < run.length) later(el, 40, draw); };
    draw();
    me.pose = 'arms';
    gpPanel(F, `<div class="gp-result"><p class="gp-rh">100번 더 돌려 보니</p>
      <div class="gp-nums"><span><small>시작</small><b>1000</b></span><span><small>끝</small><b class="down">${end}</b></span><span><small>내 예상</small><b>${guess}</b></span></div>
      <p class="gp-rt">${ok ? (close ? '예상이 딱 맞았어요!' : '줄어든다는 예상은 맞았어요.') : '예상과 달리 코인이 줄었어요.'} 중간에 오르내려도, 돌릴수록 선은 아래로 내려가요.</p></div>`);
    ok ? SFX.good() : SFX.bad();
    F.say(`내 예상 ${guess}, 실제 ${end}코인. 벽 화면 선을 봐요`, ok);
    later(el, 1200, () => F.button('왜 그럴까?', () => { F.act.innerHTML = ''; lureGame(); }));
  };
  // 미끼 잡기: 기계 화면에 뜨는 말 가운데 계속 돌리게 만드는 미끼만 눌러요
  const lureGame = () => {
    const L = pickLv([
      { t: '첫판부터 당첨!', bait: true }, { t: '아깝다! 별 하나 차이', bait: true }, { t: '지금은 행운 타임!', bait: true }, { t: '곧 잭팟이 터져요', bait: true },
      { t: '잃은 만큼 다시 딸 수 있어요', bait: true, lv: 'mh' }, { t: '오늘 운 좋은 날!', bait: true, lv: 'h' },
      { t: '한 판에 10코인' }, { t: '결과: 꽝' }, { t: `남은 코인 ${coins}` }, { t: '돌린 횟수 10번' }, { t: '기계 점검 시간', lv: 'mh' },
    ]);
    const q = shuffle(L), life = { e: 2000, m: 1600, h: 1250 }[lv()];
    let k = 0, live = 0, got = 0, fine = 0, over = false;
    const A = arcade(F, { lives: 3 });
    me.pose = 'idle';
    // 기계 화면 안 세 줄에 번쩍여요. 줄 하나에 말 하나
    const slots = [null, null, null], led = $('.gp-led');
    const paint = () => {
      led.innerHTML = slots.map((x, i) => x ? `<g class="gp-lm${x.st ? ' ' + x.st : ''}" data-s="${i}" role="button" tabindex="0" aria-label="${esc(x.t)}">
        <rect x="-37" y="${-158 + i * 20}" width="74" height="18" rx="2" fill="${x.st === 'caught' ? '#2f6b47' : x.st === 'oops' ? '#7a2d26' : '#1b1207'}" opacity=".94"/>
        <rect x="-37" y="${-158 + i * 20}" width="74" height="18" rx="2" fill="none" stroke="#f2b84a" stroke-width=".7" opacity="${gpF(.5 + .5 * Math.sin(x.age * 12))}"/>
        <text x="0" y="${-146 + i * 20}" text-anchor="middle" font-size="${x.t.length > 9 ? 6.4 : 7.4}" font-weight="700" fill="#ffd77a" font-family="Pretendard, system-ui, sans-serif">${esc(x.t)}</text></g>` : '').join('');
    };
    lure = (t, dt) => { let ch = false; slots.forEach(x => { if (x) { x.age += dt; ch = true; } }); if (ch) paint(); };
    led.addEventListener('click', e => { const gEl = e.target.closest('.gp-lm'); if (gEl) tap(+gEl.dataset.s); });
    led.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const gEl = e.target.closest('.gp-lm'); if (gEl) { e.preventDefault(); tap(+gEl.dataset.s); } } });
    const settle = () => { live--; if (!live && k >= q.length) fin(); };
    const tap = i => {
      const x = slots[i]; if (!x || x.f || over) return; x.f = true;
      if (x.bait) { got++; A.hit(); buzz(true); x.st = 'caught'; F.say(`미끼 잡았어요: ${x.t}`, true); }
      else { A.miss(); buzz(false); x.st = 'oops'; wrong.push('fact'); F.say('그건 사실 안내예요. 미끼가 아니에요', false); if (!A.lives) fin(); }
      paint(); later(el, 450, () => { if (slots[i] === x) { slots[i] = null; paint(); } }); settle();
    };
    const pop = () => {
      if (over || k >= q.length) return;
      const free = slots.map((x, i) => x ? -1 : i).filter(i => i >= 0);
      if (!free.length) { later(el, 300, pop); return; }
      const i = free[Math.floor(Math.random() * free.length)], x = Object.assign({ age: 0, f: false }, q[k++]);
      slots[i] = x; live++; flash = .8; paint();
      later(el, life, () => {
        if (x.f || over) return; x.f = true;
        if (x.bait) { A.soft(); SFX.bad(); wrong.push('bait'); F.say(`놓쳤어요. "${x.t}"도 미끼예요`, false); } else fine++;
        if (slots[i] === x) { slots[i] = null; paint(); } settle();
      });
      later(el, life * .62, pop);
    };
    const fin = () => {
      if (over) return; over = true; A.stop(); lure = null; slots.fill(null); paint();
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
    gpPanel(F, `<p class="gp-tip">기계 화면에 뜨는 말 가운데, 계속 돌리게 만드는 <b>미끼</b>만 눌러요. 사실 안내는 누르지 않아요.</p>`);
    startPad(F, '미끼 잡기', '기계 화면에 말이 번쩍 떴다 사라져요. 계속 돌리게 만드는 미끼만 눌러 잡아요. 사실 안내는 누르지 않아요.', pop);
  };
}
