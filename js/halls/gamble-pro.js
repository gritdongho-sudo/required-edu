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
// phone: 손에 든 휴대폰 장면. 좁은 화면에서는 정사각형 틀에 휴대폰을 크게 보여 줘요
function gpFrame(el, inner, left, cls = '') {
  const narrow = typeof matchMedia === 'function' && matchMedia('(max-width: 620px)').matches, ph = /gp-phn/.test(cls);
  const vb = ph && narrow ? '75 0 250 250" preserveAspectRatio="xMidYMid meet' : '0 0 400 250" preserveAspectRatio="xMidYMid slice';
  const F = elFrame(el, `<div class="el-fit pv-fit gp-fit ${cls}"><svg class="pv-svg" data-calm="1" viewBox="${vb}" role="img">${inner}</svg></div>`, left);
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
  return `${PV.room({ board: false, cab: false, door: o.door !== false, window: o.window !== false })}
    ${o.board === false ? '' : `<rect x="${bx0 + 14}" y="58" width="64" height="16" rx="2" fill="#f3efe6"/>${PV.text(bx0 + 46, 69, o.board || '확률 실험실', { s: 8, c: '#4b4237', w: 700 })}`}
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
    <g class="pv-world">${gpLab({ board: false })}${gpMonitor(206, 58, 88, 60, '내 코인')}
      <ellipse class="gp-pool" cx="${MX}" cy="${MY - 4}" rx="90" ry="20" fill="url(#${g}pool)"/>
      <g transform="translate(${MX} ${MY}) scale(${MS})">${gpMachine(g)}</g>
      <g class="gp-me"></g><g class="gp-fly"></g>
    </g>`, `<span class="gb-count" id="ct">0 / ${N}번</span>`);
  F.svg.setAttribute('aria-label', '과학실 안의 코인 기계 앞에 내가 서 있어요. 벽 화면에 내 코인 변화가 그래프로 나와요');
  const svg = F.svg, $ = s => svg.querySelector(s);
  const me = PV.actor({ x: 236, y: 238, s: .8, flip: true, pose: 'idle', look: GPV.me });
  const btnW = [MX + 18 * MS, MY - 86 * MS];
  const ROLL = [0, 0, 0], SYM = ['h', 's', 'd'];
  [0, 1, 2].forEach(i => { svg.querySelector(`.gp-reel[data-i="${i}"]`).innerHTML = GP_SYM[SYM[i]](g); });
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
  const mon = () => gpMonitorSet(svg, 206, 58, 88, 60, hist.length > 1 ? hist : [100, 100], 40, 160, 100, `${coins}`);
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
    const draw = () => { k = Math.min(run.length, k + 4); gpMonitorSet(svg, 206, 58, 88, 60, run.slice(0, k), lo, hi, 1000, `${run[k - 1]}`); if (k < run.length) later(el, 40, draw); };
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

// ---- 실험 1-2. 20명 시뮬레이터: 20명이 자기 코인 더미 옆에 서 있고, 판이 쌓일수록 더미가 줄어 금고로 가요 ----
function gpSimRound(el, done, ctx) {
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
    { tag: 'up10', q: '20명 가운데 코인이 처음(100)보다 늘어난 사람은 몇 명인가요? 장면에서 팔을 든 사람이나 아래 숫자를 봐요', opts: [{ t: `${n10}명`, ok: true, why: '짧게 하면 따는 사람도 나와요. 이 모습이 "나도 딸 수 있다"는 미끼가 돼요.' }, { t: '0명' }, { t: '20명 모두' }] },
    { run: 100, tip: '이번엔 판 수를 100판으로 바꿔 돌려요' },
    { tag: 'avg', q: '빨간 선(20명 평균)은 어떻게 움직였나요?', opts: [{ t: '시작선보다 아래로 내려갔어요', ok: true, why: '판이 쌓일수록 평균은 아래로 내려가요. 이길 확률이 절반보다 낮게 짜여 있기 때문이에요.' }, { t: '시작선보다 위로 올라갔어요' }, { t: '시작선 그대로예요' }] },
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
  // 두 줄로 선 20명. 뒷줄은 작고 뒤에 있어요. 자세와 방향을 조금씩 달리해요
  const POS = Array.from({ length: P }, (_, i) => {
    const back = i < 10, j = i % 10, d = back ? .46 : .14, u = .1 + j * (.8 / 9) + (back ? .02 : 0);
    return { x: PV.floorX(u, d), y: PV.floorY(d), s: PV.scaleAt(d) * (back ? .44 : .5), cs: PV.scaleAt(d) * .62, look: GPV.kids[(i * 3 + 1) % GPV.kids.length], flip: (i * 7) % 3 === 0, base: ['idle', 'arms', 'hip', 'stand', 'think'][(i * 5) % 5] };
  });
  const g = 'gps';
  const F = gpFrame(el, `<defs><linearGradient id="${g}gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cfe0e6" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#cfe0e6" stop-opacity=".45"/></linearGradient></defs>
    <g class="pv-world">${gpLab({ board: '20명 확률 실험', door: false })}
      <g class="gp-vault"><rect x="222" y="92" width="66" height="60" rx="3" fill="#6b7079"/><rect x="222" y="92" width="66" height="5" rx="2" fill="#8a9099"/>
        <rect x="228" y="100" width="54" height="46" rx="2" fill="#24272c"/><g class="gp-vc"></g>
        <path d="M288 98 L304 92 L304 154 L288 148 Z" fill="#7d838c"/><circle cx="297" cy="122" r="5" fill="#b9bec5"/><circle cx="297" cy="122" r="2" fill="#5b6068"/>
        <rect x="226" y="76" width="58" height="12" rx="2" fill="#f3efe6"/>${PV.text(255, 85, '운영자 금고', { s: 7.4, c: '#3f3a33', w: 700 })}
        <text class="gp-vn" x="255" y="164" text-anchor="middle" font-size="8" font-weight="700" fill="#6b4d12" font-family="Pretendard, system-ui, sans-serif"></text></g>
      <g class="gp-crowd"></g>
    </g>`, `<span class="gb-count" id="ct">미션 1 / ${S.length}</span>`);
  F.svg.setAttribute('aria-label', '과학실에 20명이 두 줄로 서 있고, 저마다 발 앞에 코인 더미가 있어요. 뒷벽에 운영자 금고가 있어요');
  const svg = F.svg, $s = s => svg.querySelector(s);
  let shown = 0;
  const drawCrowd = (n, fin) => {
    const html = POS.map((p, i) => {
      const c = paths[i][n], pose = n === 0 ? p.base : c > START + (fin ? 0 : 2) ? 'cheer' : c <= 0 ? 'floor' : c < START - 8 ? 'sad' : p.base;
      const stack = gpCoins(p.x + (p.flip ? -14 : 14) * p.s / .5, p.y, c / 10, p.cs);
      return stack + PV.person(pose, Object.assign({ x: p.x, y: p.y, scale: p.s, flip: p.flip, noShadow: false }, p.look));
    }).join('');
    $s('.gp-crowd').innerHTML = html;
    const v = Math.max(0, vault(n));
    $s('.gp-vc').innerHTML = Array.from({ length: Math.min(60, Math.round(v / 20)) }, (_, k) => `<ellipse cx="${gpF(234 + (k * 13) % 40 + (Math.floor(k / 4) % 2) * 3)}" cy="${gpF(142 - Math.floor(k / 4) * 2.2)}" rx="4.6" ry="1.8" fill="${k % 2 ? '#c89a2e' : '#ddb043'}"/>`).join('');
    $s('.gp-vn').textContent = n ? `+${vault(n)}코인` : '';
  };
  drawCrowd(0);
  const COL = ['#c98a2c', '#5f86a6', '#8a7aa8', '#5d9274', '#b56f7c'];
  gpPanel(F, `<div class="gp-sim">
      <div class="gp-plot"><p class="gp-ph"><b>20명 코인 그래프</b><span id="gn">아직 돌리지 않았어요</span></p>
        <svg id="gp" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true"></svg>
        <p class="gp-key"><i class="p"></i>한 사람 <i class="a"></i>20명 평균 <i class="s"></i>시작 100</p></div>
      <div class="gp-st3"><span><small>늘어난 사람</small><b id="su">-</b></span><span><small>평균 코인</small><b id="sa">-</b></span><span><small>운영자 금고</small><b id="sv">-</b></span></div>
      <p class="gp-rule">${esc(rule)}</p>
      <div class="gp-n"><span>판 수 <b id="nv">10</b>판</span><div class="gp-pre">${[10, 100, 500].map(n => `<button type="button" class="pv-op gq-pb" data-n="${n}">${n}판</button>`).join('')}</div></div>
      <div class="gq-ms gp-ms" id="ms" aria-live="polite"></div></div>`);
  const $ = s => el.querySelector(s), ms = $('#ms'), nv = $('#nv'), pbs = [...el.querySelectorAll('.gq-pb')];
  let k = 0, N = 10, busy = false, score = 0; const wrong = [];
  const setN = n => { N = n; nv.textContent = N; pbs.forEach(b => b.setAttribute('aria-pressed', +b.dataset.n === N ? 'true' : 'false')); };
  setN(10);
  pbs.forEach(b => b.onclick = () => { if (!busy) { setN(+b.dataset.n); SFX.mid(); } });
  const draw = (n, upto) => {
    const st = Math.max(1, Math.floor(n / 100)), idx = []; for (let i = 0; i <= upto; i += st) idx.push(i); if (idx[idx.length - 1] !== upto) idx.push(upto);
    let lo = START, hi = START; paths.forEach(p => { for (let i = 0; i <= n; i += st) { lo = Math.min(lo, p[i]); hi = Math.max(hi, p[i]); } });
    lo -= 4; hi += 4;
    const y = v => (58 - (v - lo) / (hi - lo) * 54).toFixed(1), x = i => (i / n * 100).toFixed(1);
    const line = (p, a) => `<polyline points="${idx.map(i => `${x(i)},${y(p[i])}`).join(' ')}" ${a}/>`;
    const av = idx.map(i => avg(i));
    $('#gp').innerHTML = `<line x1="0" x2="100" y1="${y(START)}" y2="${y(START)}" stroke="#2b2f36" stroke-width="1" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>
      ${paths.map((p, j) => line(p, `fill="none" stroke="${COL[j % COL.length]}" stroke-width="1" opacity=".6" vector-effect="non-scaling-stroke"`)).join('')}
      <polyline points="${idx.map((i, j) => `${x(i)},${y(av[j])}`).join(' ')}" fill="none" stroke="#c0392b" stroke-width="2.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>`;
  };
  const stats = n => {
    const v = vault(n);
    $('#su').textContent = `${up(n)} / ${P}명`; $('#sa').textContent = `${Math.round(avg(n))}코인`;
    $('#sv').textContent = `${v >= 0 ? '+' : ''}${v}코인`;
    $('#gn').textContent = `${n}판 돌린 결과`;
  };
  const run = () => {
    if (busy) return; const s = S[k];
    if (!s || !s.run) { F.say('아래 미션 질문에 먼저 답해요', false); return; }
    if (N !== s.run) { F.say(`판 수를 ${s.run}판으로 맞춰요`, false); return; }
    busy = true; F.act.innerHTML = ''; SFX.mid();
    ['#su', '#sa', '#sv'].forEach(q => { $(q).textContent = '…'; });
    F.say(`${N}판을 돌리는 중이에요. 코인 더미를 봐요`);
    PV.tween(svg, 1600, kk => { const m = Math.round(kk * N); if (m !== shown) { shown = m; drawCrowd(m); draw(N, Math.max(1, m)); } }, () => {
      busy = false; drawCrowd(N, true); stats(N); SFX.card(); k++; step();
    });
  };
  const step = () => {
    const s = S[k]; $('#ct').textContent = `미션 ${Math.min(k + 1, S.length)} / ${S.length}`;
    if (!s) return end();
    if (s.run) { ms.innerHTML = `<p class="gp-tip">${esc(s.tip)}</p>`; F.say(s.tip); F.button('실험 시작', run); return; }
    F.act.innerHTML = '';
    gqAsk(F, ms, s, ok => { if (ok) score++; else wrong.push(s.tag); k++; step(); });
  };
  const end = () => {
    ms.innerHTML = ''; F.say('');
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

// ---- 손에 든 휴대폰 장면: 밤 방 안, 스탠드 불빛, 두 손으로 쥔 휴대폰. 화면은 x 120~280, y 18~268 ----
const GP_SCR = { x: 120, y: 18, w: 160, h: 250 };
function gpPhoneScene(g, screen, o = {}) {
  const { x, y, w, h } = GP_SCR;
  return `<defs>
      <linearGradient id="${g}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#343c48"/><stop offset="1" stop-color="#232932"/></linearGradient>
      <radialGradient id="${g}lamp" cx=".14" cy=".5" r=".6"><stop offset="0" stop-color="#ffd08a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd08a" stop-opacity="0"/></radialGradient>
      <linearGradient id="${g}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a2740"/><stop offset="1" stop-color="#2d3e5a"/></linearGradient>
      <linearGradient id="${g}desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b5340"/><stop offset="1" stop-color="#4a392c"/></linearGradient>
      <linearGradient id="${g}skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9c2a4"/><stop offset="1" stop-color="#c99473"/></linearGradient>
      <radialGradient id="${g}glow" cx=".5" cy=".4" r=".6"><stop offset="0" stop-color="#cfe3ff" stop-opacity=".22"/><stop offset="1" stop-color="#cfe3ff" stop-opacity="0"/></radialGradient>
      <filter id="${g}dof" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.8"/></filter>
      <clipPath id="${g}clip"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/></clipPath>
      ${o.defs || ''}
    </defs>
    <g filter="url(#${g}dof)">
      <rect width="400" height="250" fill="url(#${g}wall)"/>
      <rect x="306" y="22" width="80" height="118" rx="2" fill="#4a4f57"/><rect x="310" y="26" width="72" height="110" fill="url(#${g}sky)"/><circle cx="360" cy="52" r="9" fill="#e9e6d8" opacity=".8"/>
      <path d="M346 26 V136 M310 80 H382" stroke="#4a4f57" stroke-width="3"/>
      <rect width="400" height="250" fill="url(#${g}lamp)"/>
      <path d="M22 70 L58 58 L66 80 L32 92 Z" fill="#d9cdb8"/><path d="M44 86 L40 196" stroke="#8d8578" stroke-width="3"/><ellipse cx="40" cy="198" rx="16" ry="4" fill="#5d564d"/>
      <path d="M0 196 H400 V250 H0 Z" fill="url(#${g}desk)"/><path d="M0 196 H400" stroke="#826650" stroke-width="2"/>
      <rect x="320" y="176" width="46" height="22" rx="2" fill="#8a4a3e"/><rect x="324" y="168" width="40" height="9" rx="2" fill="#4f6f95"/>
    </g>
    <ellipse cx="200" cy="200" rx="170" ry="80" fill="url(#${g}glow)"/>
    <path d="M60 250 C70 214 94 196 114 202 L120 250 Z" fill="url(#${g}skin)"/>
    <path d="M340 250 C330 214 306 196 286 202 L280 250 Z" fill="url(#${g}skin)"/>
    <rect x="${x - 8}" y="${y - 8}" width="${w + 16}" height="${h + 30}" rx="20" fill="#121418"/>
    <rect x="${x - 7}" y="${y - 7}" width="${w + 14}" height="${h + 28}" rx="19" fill="none" stroke="#3a3e45" stroke-width="1.2"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${o.bg || '#f6f4f0'}"/>
    <g clip-path="url(#${g}clip)" class="gp-scr-in">${screen}</g>
    <rect x="${x + w / 2 - 20}" y="${y + 4}" width="40" height="8" rx="4" fill="#121418"/>
    <path d="M${x + 6} ${y} L${x + 46} ${y} L${x + 6} ${y + 90} Z" fill="#fff" opacity=".05"/>
    <path d="M112 252 C102 226 98 194 108 176 C113 168 121 170 121 180 L121 206 C125 218 124 238 119 252 Z" fill="url(#${g}skin)"/>
    <path d="M288 252 C298 226 302 196 292 182 C287 175 279 178 279 188 L279 210 C275 222 276 240 281 252 Z" fill="url(#${g}skin)"/>
    <ellipse cx="114" cy="180" rx="3.4" ry="5" fill="#f0d2bd" transform="rotate(-12 114 180)"/><ellipse cx="286" cy="186" rx="3.4" ry="5" fill="#f0d2bd" transform="rotate(12 286 186)"/>
    <path d="M114 214 q4 6 2 14" stroke="#b98465" stroke-width=".8" fill="none" opacity=".6"/><path d="M286 218 q-4 6 -2 14" stroke="#b98465" stroke-width=".8" fill="none" opacity=".6"/>
    ${[140, 164].map(yy => `<path d="M288 ${yy} c5 0 7 3 7 7 s-2 8 -7 8" fill="#d3a386"/>`).join('')}`;
}

// 보물 상자 (가운데 아래 0,0, 폭 약 64)
const gpChest = (g, open) => `<g class="gp-chest">
  <ellipse cx="0" cy="3" rx="40" ry="6" fill="#000" opacity=".25"/>
  <path d="M-32 -30 H32 V-2 Q32 2 28 2 H-28 Q-32 2 -32 -2 Z" fill="url(#${g}wood)"/>
  <path d="M-32 -30 H32 V-24 H-32 Z" fill="#000" opacity=".15"/>
  <rect x="-34" y="-31" width="6" height="33" rx="1.5" fill="url(#${g}gold)"/><rect x="28" y="-31" width="6" height="33" rx="1.5" fill="url(#${g}gold)"/>
  <rect x="-6" y="-24" width="12" height="14" rx="2" fill="url(#${g}gold)"/><circle cx="0" cy="-17" r="2" fill="#5a3b12"/>
  <g class="gp-lid" transform="${open ? 'translate(0 -30) rotate(-38 -32 0) translate(0 30)' : ''}">
    <path d="M-34 -30 Q-34 -54 0 -56 Q34 -54 34 -30 Z" fill="url(#${g}wood2)"/>
    <path d="M-34 -30 Q-34 -54 0 -56 Q34 -54 34 -30" fill="none" stroke="url(#${g}gold)" stroke-width="3"/>
    <path d="M-6 -55.6 V-30 M6 -55.6 V-30" stroke="url(#${g}gold)" stroke-width="3"/>
  </g></g>`;
const gpChestDefs = g => `${gpSymDefs(g)}
  <linearGradient id="${g}wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2e"/><stop offset="1" stop-color="#5e3b1b"/></linearGradient>
  <linearGradient id="${g}wood2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a06c38"/><stop offset="1" stop-color="#744a24"/></linearGradient>
  <radialGradient id="${g}beam" cx=".5" cy="1" r=".8"><stop offset="0" stop-color="#ffe8a8" stop-opacity=".9"/><stop offset="1" stop-color="#ffe8a8" stop-opacity="0"/></radialGradient>`;
// 상자에서 나온 물건 그림
const GP_ITEM = {
  c: `<path d="M-2 -26 L2 -26 L3 4 L-3 4 Z" fill="#c8ced4"/><path d="M-2 -26 L0 -30 L2 -26 Z" fill="#e3e7ea"/><rect x="-9" y="4" width="18" height="3" rx="1.2" fill="#8a6a3a"/><rect x="-2" y="7" width="4" height="9" rx="1.2" fill="#5e4628"/>`,
  r: `<path d="M0 -24 L16 -18 V-4 Q16 10 0 18 Q-16 10 -16 -4 V-18 Z" fill="#4f7fa8"/><path d="M0 -24 L16 -18 V-4 Q16 10 0 18 Z" fill="#000" opacity=".14"/><path d="M0 -16 V10 M-9 -4 H9" stroke="#e3c46b" stroke-width="2.4"/>`,
  n: `<path d="M-16 6 Q-16 -14 0 -16 Q16 -14 16 6 Z" fill="#7a8896"/><rect x="-20" y="4" width="40" height="5" rx="2" fill="#5e6b78"/>`,
};

// ---- 실험 1-3. 뽑기 상자: 손에 든 휴대폰 속 게임, 확률표, 친구 100명 실험판 ----
function gpLootRound(el, done, ctx) {
  const SEQ = ['c', 'r', 'c', 'c', 'c', 'n', 'c', 'r', 'c', 'c'];
  const RES = { c: ['일반 칼', 'common'], r: ['희귀 방패', 'rare'], n: ['일반 모자', 'near'] };
  const T = pickLv([
    { p: 1, k: 10 }, { p: 1, k: 100 }, { p: 3, k: 30 }, { p: .5, k: 100, lv: 'h' },
  ]).map(t => Object.assign(t, { n: Math.round(100 * (1 - Math.pow(1 - t.p / 100, t.k))) }));
  const BK = [[0, 20], [21, 40], [41, 60], [61, 80], [81, 100]];
  const g = 'gpl', X = GP_SCR.x, W = GP_SCR.w, T2 = PV.text;
  const game = `<rect x="${X}" y="18" width="${W}" height="250" fill="url(#${g}bgg)"/>
    <rect x="${X}" y="18" width="${W}" height="30" fill="#1d1830" opacity=".7"/>
    ${T2(X + 10, 38, '가상 히어로즈', { s: 8.4, a: 'start', c: '#f3e9ff', w: 700 })}
    <g transform="translate(${X + W - 48} 28)"><rect width="40" height="14" rx="7" fill="#2c2446"/><path d="M8 3 L12 7 L8 11 L4 7 Z" fill="#7fd3f0"/><text class="gp-gem" x="27" y="10.4" text-anchor="middle" font-size="7.6" font-weight="700" fill="#fff" font-family="Pretendard, system-ui, sans-serif">100</text></g>
    <g class="gp-hype"><rect x="${X + 16}" y="58" width="${W - 32}" height="22" rx="4" fill="#f2b84a"/><text class="gp-hy" x="200" y="73" text-anchor="middle" font-size="8.6" font-weight="800" fill="#3b2406" font-family="Pretendard, system-ui, sans-serif">전설 확률 UP! 이번엔 꼭!</text></g>
    <ellipse class="gp-beam" cx="200" cy="170" rx="60" ry="70" fill="url(#${g}beam)" opacity="0"/>
    <g class="gp-ch" transform="translate(200 184)">${gpChest(g, false)}</g>
    <g class="gp-item" opacity="0"></g>
    <text class="gp-got" x="200" y="212" text-anchor="middle" font-size="8.4" font-weight="700" fill="#f3e9ff" font-family="Pretendard, system-ui, sans-serif">상자를 열어 봐요</text>
    <g class="gp-odds" transform="translate(0 120)" opacity="0"><rect x="${X + 8}" y="150" width="${W - 16}" height="92" rx="8" fill="#fbfaf7"/>
      ${T2(X + 20, 168, '확률 공개', { s: 8.4, a: 'start', c: '#1b1d22', w: 700 })}
      ${[['전설', '1%', '#c98a2c'], ['희귀', '20%', '#4f7fa8'], ['일반', '79%', '#6b7280']].map(([a, b, c], i) => `<rect x="${X + 20}" y="${178 + i * 19}" width="${W - 40}" height="15" rx="3" fill="#f1efeb"/>${T2(X + 28, 188.6 + i * 19, a, { s: 7.6, a: 'start', c, w: 700 })}${T2(X + W - 28, 188.6 + i * 19, b, { s: 8, a: 'end', c: '#1b1d22', w: 800 })}`).join('')}</g>
    <g class="gp-grid" opacity="0"><rect x="${X}" y="48" width="${W}" height="220" fill="#f6f4f0"/>
      <text class="gp-gl" x="200" y="66" text-anchor="middle" font-size="8" font-weight="700" fill="#1b1d22" font-family="Pretendard, system-ui, sans-serif">친구 100명 실험판</text>
      ${Array.from({ length: 100 }, (_, i) => { const cx = X + 20 + (i % 10) * 13.4, cy = 84 + Math.floor(i / 10) * 16.4; return `<g class="gp-dot" data-i="${i}"><circle cx="${gpF(cx)}" cy="${gpF(cy - 3)}" r="3" fill="#c9c4bb"/><path d="M${gpF(cx - 5)} ${gpF(cy + 5.6)} Q${gpF(cx)} ${gpF(cy - 1.6)} ${gpF(cx + 5)} ${gpF(cy + 5.6)} Z" fill="#c9c4bb"/></g>`; }).join('')}</g>`;
  const F = gpFrame(el, gpPhoneScene(g, game, { bg: '#2a2140', defs: `${gpChestDefs(g)}<linearGradient id="${g}bgg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2d5c"/><stop offset="1" stop-color="#1c1730"/></linearGradient>` }), `<span class="gb-count" id="ct">상자 0 / 10</span>`, 'gp-phn');
  F.svg.setAttribute('aria-label', '밤에 방에서 두 손으로 휴대폰을 들고 있어요. 휴대폰 게임 화면에 보물 상자와 "전설 확률 UP!" 광고가 보여요');
  const svg = F.svg, $s = s => svg.querySelector(s);
  let opened = 0, gem = 100, score = 0, max = 0, oddsSeen = false, wantOdds = false, opening = false; const wrong = [];
  const info = () => gpPanel(F, `<div class="gp-stats"><span><small>보석</small><b>${gem}</b></span><span><small>연 상자</small><b>${opened} / 10</b></span><span class="gp-res" id="nt">${opened ? esc(RES[SEQ[opened - 1]][0]) : '아직 열지 않았어요'}</span></div>
    <div class="gq-ms gp-ms" id="ms" hidden></div>`);
  info();
  PV.loop(svg, t => { const h = $s('.gp-hype'); if (h) h.setAttribute('transform', `translate(200 69) scale(${(1 + Math.sin(t * 5) * .025).toFixed(3)}) translate(-200 -69)`); });
  const openOne = () => {
    if (opened >= 10 || opening) return; opening = true;
    const r = SEQ[opened++], [name] = RES[r]; gem -= 10; SFX.mid();
    $s('.gp-gem').textContent = gem; el.querySelector('#ct').textContent = `상자 ${opened} / 10`;
    const ch = $s('.gp-ch'), it = $s('.gp-item'), beam = $s('.gp-beam');
    it.setAttribute('opacity', '0');
    PV.tween(svg, 420, k => { ch.setAttribute('transform', `translate(${gpF(200 + Math.sin(k * 40) * 2.4 * (1 - k))} 184)`); }, () => {
      ch.innerHTML = gpChest(g, true);
      const col = r === 'r' ? '#8ec3ee' : r === 'n' ? '#ffd58a' : '#f3e9ff';
      it.innerHTML = `<g transform="translate(200 134) scale(1.5)">${GP_ITEM[r]}</g>`;
      PV.tween(svg, 500, k => { it.setAttribute('opacity', gpF(k)); it.setAttribute('transform', `translate(0 ${gpF((1 - PV.ease(k)) * 30)})`); beam.setAttribute('opacity', gpF(k * (r === 'r' ? .9 : .5))); });
      const got = $s('.gp-got'); got.setAttribute('fill', col);
      got.textContent = r === 'n' ? `${name}… 전설 바로 옆 칸에서 멈췄어요` : `획득: ${name}`;
      $s('.gp-hy').textContent = opened >= 7 ? '거의 다 왔어요! 다음엔 꼭 전설!' : '전설 확률 UP! 이번엔 꼭!';
      F.say(r === 'n' ? '"아깝다!"가 또 나왔어요' : `${opened}번 열었어요`);
      info();
      later(el, 700, () => { ch.innerHTML = gpChest(g, false); beam.setAttribute('opacity', '0'); opening = false; if (opened >= 10) { F.act.innerHTML = ''; later(el, 300, fall); } });
    });
  };
  F.say('상자 열기를 눌러요. 무엇이 나오는지 봐요');
  F.button('상자 열기 · 보석 10', openOne);
  const ask = (o, tag, cb) => { max++; const ms = el.querySelector('#ms'); ms.hidden = false; gqAsk(F, ms, o, ok => { if (ok) score++; else wrong.push(tag); cb(); }); };
  const fall = () => ask({
    q: '10번 열었는데 전설이 안 나왔어요. 11번째에 전설이 나올 확률은?',
    opts: [{ t: '그대로예요', ok: true, why: '상자는 앞의 결과를 기억하지 않아요. 몇 번째든 확률은 같아요. "이번엔 꼭!"은 확률을 바꾸지 않아요.' }, { t: '안 나온 만큼 훨씬 높아져요', why: '그렇게 느껴지지만 착각이에요.' }, { t: '거의 100%예요' }],
  }, 'fall', odds);
  const odds = () => {
    el.querySelector('#ms').innerHTML = '<p class="gp-tip">"확률 보기"를 눌러 게임 속 진짜 확률을 확인해요</p>';
    wantOdds = true; F.say('"확률 보기"를 눌러요');
    F.button('확률 보기', showOdds);
  };
  const showOdds = () => {
    F.act.innerHTML = ''; SFX.card();
    const o = $s('.gp-odds');
    PV.tween(svg, 420, k => { o.setAttribute('opacity', gpF(Math.min(1, k * 2))); o.setAttribute('transform', `translate(0 ${gpF((1 - PV.ease(k)) * 120)})`); });
    if (!oddsSeen) { oddsSeen = true; if (wantOdds) later(el, 500, oddQ); }
  };
  const oddQ = () => ask(lv() === 'e' ? {
    q: '"전설 확률 UP!"이라는 글을 봤어요. 뽑기 전에 먼저 확인할 것은?',
    opts: [{ t: '확률표에 적힌 진짜 확률', ok: true, why: '큰 글씨 광고 대신 확률표를 봐요. 전설은 100번에 1번뿐이에요.' }, { t: '"이번엔 꼭!" 글자' }, { t: '친구가 뽑은 화면' }],
  } : {
    q: '우리나라에서 게임 뽑기(확률형 아이템) 확률은 어떻게 해야 할까요?',
    opts: [{ t: '게임 안, 누리집, 광고에 알아보기 쉽게 공개해야 해요', ok: true, why: '2024년 3월 22일부터 게임 회사는 뽑기 확률을 알아보기 쉽게 공개해야 해요. 뽑기 전에 확률부터 확인해요.' }, { t: '회사 비밀이라 숨겨도 돼요' }, { t: '돈을 많이 쓴 사람에게만 알려 줘요' }],
  }, 'odds', () => { const gr = $s('.gp-grid'); PV.tween(svg, 400, k => gr.setAttribute('opacity', gpF(k))); trial(0); });
  const dots = () => [...svg.querySelectorAll('.gp-dot')];
  const fill = n => {
    const D = dots(); D.forEach(d => d.querySelectorAll('circle,path').forEach(x => x.setAttribute('fill', '#c9c4bb')));
    const ord = shuffle(D.map((d, i) => i)).slice(0, n); let j = 0;
    const go = () => { const e = Math.min(n, j + 8); for (; j < e; j++) D[ord[j]].querySelectorAll('circle,path').forEach(x => x.setAttribute('fill', '#c98a2c')); if (j < n) later(el, 40, go); };
    go();
  };
  const trial = t => {
    if (t >= T.length) return cost();
    const x = T[t], Pp = String(x.p);
    dots().forEach(d => d.querySelectorAll('circle,path').forEach(z => z.setAttribute('fill', '#c9c4bb')));
    $s('.gp-gl').textContent = `실험 ${t + 1}: 전설 ${Pp}% · 100명이 ${x.k}번씩`;
    const why = `계산하면 약 ${x.n}명이에요. 100명 가운데 ${100 - x.n}명은 ${x.k}번을 뽑고도 전설을 못 얻어요.` + (lv() === 'h' ? ` (1 − ${(1 - x.p / 100).toFixed(3).replace(/0+$/, '')}^${x.k} ≈ ${(x.n / 100).toFixed(2)})` : '');
    ask({
      q: `전설 확률 ${Pp}%. 친구 100명이 각자 ${x.k}번씩 뽑으면, 전설을 하나라도 얻는 친구는 몇 명쯤일까요?`, keep: true,
      opts: BK.map(([a, b]) => { const ok = x.n >= a && x.n <= b; return { t: `${a}~${b}명`, ok, why: ok ? why : undefined }; }),
      onPick: () => fill(x.n), next: t + 1 < T.length ? '다음 실험' : '다음',
    }, 'odds' + t, () => trial(t + 1));
  };
  const cost = () => {
    const x = T.find(z => z.k === 100);
    dots().forEach(d => d.querySelectorAll('circle,path').forEach(z => z.setAttribute('fill', '#c9c4bb')));
    $s('.gp-gl').textContent = '뽑기에 드는 돈';
    ask({
      q: `한 번 뽑는 데 1,000원이라면, 100번 뽑는 데 드는 돈은? (그래도 100명 가운데 ${100 - x.n}명은 전설을 못 얻어요)`,
      opts: [{ t: '10만 원', ok: true, why: '1,000원 × 100번 = 10만 원이에요. 확률이 낮은 뽑기는 큰돈을 써도 못 얻을 수 있어요. 빌려서 뽑지 않고, 쓸 돈과 횟수를 미리 정해요.' }, { t: '1만 원' }, { t: '1천 원' }],
    }, 'cost', end);
  };
  const end = () => {
    el.querySelector('#ms').hidden = true; F.say('');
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

// ---- 실험 2-1. 광고 해부: 손에 든 휴대폰 속 광고에 이름표를 끌어다 붙여요 ----
function gpDissectRound(el, done, ctx) {
  const ads = pickLv(GQ_ADS).map(a => Object.assign({}, a, { zones: pickLv(a.zones) }));
  const L = GQ_LABELS, total = ads.reduce((n, a) => n + a.zones.length, 0);
  let ai = 0, sel = null, score = 0, left = 0, over = false, fixed = 0; const wrong = [], Z = {};
  const g = 'gpd', { x, y, w } = GP_SCR;
  const F = gpFrame(el, gpPhoneScene(g, `<foreignObject x="${x}" y="${y}" width="${w}" height="232"><div xmlns="http://www.w3.org/1999/xhtml" class="gp-ad" id="sp"></div></foreignObject>`, { bg: '#fbfaf8' }), `<span class="gb-count" id="ct">0 / ${total}</span>`, 'gp-phn');
  F.svg.setAttribute('aria-label', '밤에 두 손으로 든 휴대폰에 광고가 떠 있어요');
  const pn = gpPanel(F, `<p class="gp-ph"><b id="an">광고 1 / ${ads.length}</b><span>이름표를 광고에 끌어다 놓거나, 누른 뒤 광고를 눌러요</span></p>
    <div class="gp-lbs">${L.map(l => `<button type="button" class="gq-lb gp-lb" data-l="${l.id}" style="--lc:${l.c}"><b>${l.n}</b><small>${esc(byLv(l.d))}</small></button>`).join('')}</div>`, 'gp-dis');
  const sp = el.querySelector('#sp'), lbs = [...pn.querySelectorAll('.gq-lb')];
  const pickL = id => { sel = sel === id ? null : id; lbs.forEach(b => b.classList.toggle('sel', b.dataset.l === sel)); if (sel) { SFX.mid(); F.say(`"${L.find(l => l.id === sel).n}" 이름표를 들었어요. 광고에서 붙일 곳을 눌러요`); } };
  const show = () => {
    const a = ads[ai]; left = a.zones.length;
    el.querySelector('#an').textContent = `광고 ${ai + 1} / ${ads.length}`;
    const zb = z => `<button type="button" class="gq-zn gp-zn ${z.cls || ''}" data-z="${a.id}-${z.id}">${esc(byLv(z.t))}</button>`;
    const head = `<div class="gp-adh"><i aria-hidden="true"></i><span><b>${esc(a.who)}</b><small>${esc(a.sub)}</small></span></div>`;
    sp.className = 'gp-ad sk-' + a.skin;
    sp.innerHTML = `${head}<p class="gp-adt">${esc(a.title)}</p><div class="gp-zns">${a.zones.map(zb).join('')}</div>`;
    a.zones.forEach(z => { Z[`${a.id}-${z.id}`] = { z, tries: 0, done: false }; });
    sp.querySelectorAll('.gq-zn').forEach(b => b.onclick = () => { if (!sel) { F.say('먼저 아래 이름표를 골라요'); return; } place(b, sel); });
    F.say('이 광고는 어떤 장치로 끌어들일까요? 이름표를 붙여요');
  };
  const place = (b, lid) => {
    if (over) return;
    const st = Z[b.dataset.z]; if (!st || st.done) return;
    const lab = L.find(l => l.id === lid), right = L.find(l => l.id === st.z.id);
    sel = null; lbs.forEach(q => q.classList.remove('sel'));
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
    const has = id => wrong.some(q => q.endsWith('-' + id));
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

// ---- 실험 2-2. 광고 돋보기: 휴대폰으로 웹툰을 보다 뜬 광고에서 수상한 문구 찾기 ----
function gpHuntArt() {
  const { x, w } = GP_SCR, T = (xx, yy, t, s = 8, c = '#1b1d22', a = 'middle', wt = 600) => PV.text(xx, yy, t, { s, c, a, w: wt });
  const L = x + 8, R = x + w - 8, CW = w - 16;
  const line = (id, yy, t, o = {}) => ({ id, x: L - 2, y: yy - 10, w: CW + 4, h: o.h || 16, label: t, art: `<g><rect x="${L}" y="${yy - 9}" width="${CW}" height="${(o.h || 16) - 2}" rx="3" fill="${o.bg || '#fff'}"/>${T(x + w / 2, yy + 1.5, t, o.s || 7.2, o.c || '#1b1d22', 'middle', o.wt || 600)}</g>` });
  const g = 'gph';
  const toonFig = PV.person('phone', Object.assign({ x: x + 104, y: 92, scale: .34, flip: true }, GPV.doyun)) + PV.person('wave', Object.assign({ x: x + 44, y: 92, scale: .34 }, GPV.kids[1]));
  const bg = gpPhoneScene(g, `<rect x="${x}" y="18" width="${w}" height="250" fill="#fbfaf8"/>`, { bg: '#fbfaf8' });
  const O = [
    { id: 'title', x: x, y: 22, w: w, h: 20, label: '웹툰 제목', art: `<g><rect x="${x}" y="18" width="${w}" height="24" fill="#f1efeb"/>${T(x + 10, 34, '가상툰 · 우리 반 히어로 12화', 7, '#3b3f46', 'start', 600)}</g>` },
    { id: 'toon', x: L, y: 46, w: CW, h: 52, label: '웹툰 그림', art: `<g><rect x="${L}" y="46" width="${CW}" height="52" rx="3" fill="#e9eef2"/><rect x="${L}" y="82" width="${CW}" height="16" fill="#cfc6b6"/>${toonFig}<rect x="${L + 56}" y="50" width="82" height="15" rx="7" fill="#fff"/>${T(L + 97, 60, '내일 결승전 응원 가자!', 6.2, '#3b3f46')}</g>` },
    { id: 'adtag', x: L, y: 102, w: 24, h: 12, label: '광고 표시', art: `<g><rect x="${L}" y="103" width="${CW}" height="150" rx="4" fill="#191c22"/><rect x="${L + 4}" y="106" width="20" height="9" rx="2" fill="#5b6270"/>${T(L + 14, 112.6, '광고', 5.6, '#fff')}${T(x + w / 2, 128, '가상벳 · 스포츠 맞히기', 8.4, '#f2c15c', 'middle', 800)}</g>` },
    line('age', 146, '만 14세 이상 누구나 가입 OK', { bg: '#2a2e36', c: '#e9ecef' }),
    line('bonus', 166, '첫 충전 300% 보너스!', { bg: '#f2b84a', c: '#3b2406', s: 8.6, wt: 800 }),
    line('sure', 186, '원금 100% 보장, 무조건 수익', { bg: '#2a2e36', c: '#e9ecef' }),
    line('pay', 206, '문화상품권·기프티콘으로 바로 충전', { bg: '#2a2e36', c: '#e9ecef', s: 6.8 }),
    line('invite', 226, '친구 초대하면 1명당 1만 원', { bg: '#2a2e36', c: '#e9ecef' }),
  ];
  if (lv() === 'h') O.push(line('hurry', 246, '오늘만! 3분 뒤 마감', { bg: '#b23b30', c: '#fff', wt: 700 }));
  else O.push({ id: 'next', x: L, y: 238, w: CW, h: 16, label: '다음 화 보기', art: `<g><rect x="${L}" y="240" width="${CW}" height="13" rx="3" fill="#e4e0d9"/>${T(x + w / 2, 249, '다음 화 보기', 6.6, '#3b3f46')}</g>` });
  return { bg, O };
}
function gpHuntRound(el, done, ctx) {
  const T = {
    age: { n: '청소년 가입', t: '청소년은 어떤 도박에도 참여할 수 없어요. 청소년 가입을 내세우는 것부터 불법 사이트라는 신호예요.' },
    bonus: { n: '충전 보너스', t: '충전할수록 보너스를 준다는 것은 돈을 더 넣게 만드는 미끼예요.' },
    sure: { n: '무조건 수익', t: '도박에 "무조건 수익"은 없어요. 오래 할수록 운영하는 쪽이 이기게 되어 있어요.' },
    pay: { n: '상품권 충전', t: { e: '문화상품권이나 기프티콘으로 돈을 넣으라고 하면 의심해요. 청소년을 노리는 불법 도박에서 자주 쓰는 방법이에요.', m: '문화상품권이나 기프티콘으로 충전하게 하는 것은 청소년을 노리는 불법 도박에서 자주 보이는 방법이에요.' } },
    invite: { n: '친구 초대', t: '친구를 데려오면 돈을 준다는 것은 친구까지 끌어들이게 하는 방법이에요.' },
  };
  if (lv() === 'h') T.hurry = { n: '시간 재촉', t: '"3분 뒤 마감"처럼 재촉하면 생각할 틈 없이 누르게 돼요.' };
  const P = gpHuntArt(), A = huArt('밤에 두 손으로 든 휴대폰 화면. 웹툰 그림 아래 도박 광고가 떠 있어요', P.bg, P.O);
  A.scene = A.scene.replace('class="hu-art"', 'class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice"');
  const decoys = { title: '웹툰 제목은 평범한 화면이에요.', toon: '웹툰 그림은 문제가 없어요.', adtag: '"광고"라고 밝힌 표시는 정상이에요. 문제는 광고 내용이에요.', next: '다음 화 버튼은 평범한 웹툰 화면이에요.' };
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, targets: T, noteTitle: '수사 노트', decoys,
    title: '광고 돋보기: 웹툰 속 도박 광고',
    intro: { e: '웹툰을 보는데 광고가 떴어요. 도박으로 끌어들이는 수상한 문구 5곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 기회가 줄어요.', m: '웹툰을 보는데 광고가 떴어요. 도박으로 끌어들이는 수상한 문구 5곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 기회가 줄어요.', h: '웹툰을 보는데 광고가 떴어요. 도박으로 끌어들이는 수상한 문구 6곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 기회가 줄어요.' },
    say: '광고 속 수상한 문구를 찾아 눌러요', sec: { e: 90, m: 70, h: 60 }, next: '알림 방어전으로',
  });
}

// ---- 실험 3-1. 빚 그래프: 책상 위 날짜 카드 앞에 지폐 더미를 쌓아 빚 그래프를 만들어요 ----
function gpGraphRound(el, done, ctx) {
  const src = gqGraphData(), E = src.E, TOP = src.TOP, B = src.B, rules = src.rules;
  const val = B.map(b => b.fixed ? b.v : B[0].v);
  let score = 0, max = 0, checked = false; const wrong = [];
  const g = 'gpg', NOTE = 3.6, baseY = 214, colX = i => 118 + i * 44;
  const H = v => v * NOTE * (25 / TOP);
  const F = gpFrame(el, `<defs><linearGradient id="${g}top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b48a5c"/><stop offset="1" stop-color="#9a7048"/></linearGradient>
      <linearGradient id="${g}bill" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9fc2a4"/><stop offset=".5" stop-color="#c3dcc4"/><stop offset="1" stop-color="#9dbfa1"/></linearGradient>
      <radialGradient id="${g}lamp" cx=".78" cy=".1" r=".8"><stop offset="0" stop-color="#ffe3b0" stop-opacity=".4"/><stop offset="1" stop-color="#ffe3b0" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world">${PV.room({ board: false, cab: false, door: false })}
      <g><rect x="120" y="58" width="62" height="58" rx="2" fill="#f7f4ee"/><rect x="120" y="58" width="62" height="12" fill="#b2473b"/>${PV.text(151, 67, '이번 달', { s: 6.4, c: '#fff' })}
        ${Array.from({ length: 21 }, (_, i) => `<text x="${126 + (i % 7) * 8.2}" y="${80 + Math.floor(i / 7) * 11}" font-size="5.4" fill="#5b5f66" font-family="Pretendard, system-ui, sans-serif">${i + 1}</text>`).join('')}
        <circle cx="128" cy="78.4" r="3.6" fill="none" stroke="#b2473b" stroke-width=".8"/><circle cx="127" cy="100.4" r="3.6" fill="none" stroke="#b2473b" stroke-width=".8"/></g>
      <g class="gp-who"></g>
      <path d="M40 ${baseY + 4} L360 ${baseY + 4} L392 250 L8 250 Z" fill="url(#${g}top)"/><path d="M40 ${baseY + 4} H360" stroke="#c9a57a" stroke-width="2"/>
      <g class="gp-law"></g><g class="gp-stk"></g><g class="gp-ans"></g>
      ${B.map((b, i) => `<g><rect x="${colX(i) - 18}" y="${baseY + 8}" width="36" height="${b.s ? 22 : 14}" rx="2" fill="#f7f4ee"/>${PV.text(colX(i), baseY + 17, b.d, { s: 6.6, c: '#2b2f36', w: 700 })}${b.s ? PV.text(colX(i), baseY + 26, b.s, { s: 5.4, c: '#6b7280', w: 500 }) : ''}</g>`).join('')}
      <rect width="400" height="250" fill="url(#${g}lamp)" pointer-events="none"/>
      ${B.map((b, i) => b.fixed ? '' : `<rect class="gp-hit" data-i="${i}" x="${colX(i) - 20}" y="${baseY - H(TOP) - 6}" width="40" height="${H(TOP) + 8}" fill="transparent" style="cursor:ns-resize"/>`).join('')}
    </g>`, `<span class="gb-count">막대 ${B.length - 1}개</span>`);
  F.svg.setAttribute('aria-label', `책상 위에 날짜 카드 ${B.length}장이 있고, 카드마다 지폐 더미를 쌓아 빚 그래프를 만들어요. 뒤에 ${E ? '민재' : '민재'}가 서 있어요`);
  const svg = F.svg, $s = s => svg.querySelector(s);
  const who = PV.actor({ x: 330, y: 212, s: .62, flip: true, pose: 'think', look: GPV.minjae });
  let last = 0;
  PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; PV.stepActor(who, dt); $s('.gp-who').innerHTML = PV.drawActor(who, t); });
  const stack = (i, v) => {
    const x0 = colX(i), n = Math.round(v * 25 / TOP);
    let h = '';
    for (let k = 0; k < n; k++) { const yy = baseY - k * NOTE; h += `<path d="M${x0 - 16} ${yy} L${x0 + 14} ${yy} L${x0 + 17} ${yy - 3} L${x0 - 13} ${yy - 3} Z" fill="url(#${g}bill)" stroke="#6f9a76" stroke-width=".4"/>`; }
    if (n) { const yy = baseY - (n - 1) * NOTE - 3; h += `<path d="M${x0 - 13} ${yy} L${x0 + 17} ${yy} L${x0 + 14} ${yy + 3} L${x0 - 16} ${yy + 3} Z" fill="#d7e8d6"/><ellipse cx="${x0 + 1}" cy="${yy + 1.5}" rx="4" ry="1.2" fill="#8fb595"/>`; }
    return h + `<text x="${x0}" y="${gpF(baseY - Math.max(n, 1) * NOTE - 8)}" text-anchor="middle" font-size="8" font-weight="700" fill="#1b1d22" font-family="Pretendard, system-ui, sans-serif">${v}</text>`;
  };
  const paint = () => { $s('.gp-stk').innerHTML = B.map((b, i) => stack(i, val[i])).join(''); pn(); };
  const set = (i, v) => { if (checked || B[i].fixed) return; val[i] = Math.max(0, Math.min(TOP, v)); paint(); SFX.mid(); };
  svg.querySelectorAll('.gp-hit').forEach(r => r.addEventListener('pointerdown', e => {
    const i = +r.dataset.i, bb = r.getBoundingClientRect(); if (!bb.height) return;
    set(i, Math.round((1 - (e.clientY - bb.top - 6 * bb.height / (H(TOP) + 8)) / (bb.height * H(TOP) / (H(TOP) + 8))) * TOP));
  }));
  const pn = () => {
    const box = F.st.querySelector('.gp-pn');
    if (box && box.querySelector('.gp-ud')) { B.forEach((b, i) => { const s2 = box.querySelector(`.gp-ud[data-i="${i}"] b`); if (s2) s2.textContent = val[i]; }); }
  };
  gpPanel(F, `<div class="gp-graph"><p class="gp-ph"><b>${E ? '민재의 빚 장부' : '민재의 대리입금 장부'}</b><span>단위: 만 원</span></p>
    <ol class="gp-rules">${rules.map(r => `<li>${esc(r)}</li>`).join('')}</ol>
    <div class="gp-uds">${B.map((b, i) => b.fixed ? `<div class="gp-ud fx"><small>${b.d}</small><b>${b.v}</b><span>처음</span></div>` : `<div class="gp-ud" data-i="${i}"><small>${b.d}</small><button type="button" class="gp-u" data-i="${i}" data-d="1" aria-label="${b.d} 1만 원 올리기">+</button><b>${val[i]}</b><button type="button" class="gp-u" data-i="${i}" data-d="-1" aria-label="${b.d} 1만 원 내리기">−</button></div>`).join('')}</div>
    <div class="gq-ms gp-ms" id="ms" hidden></div></div>`);
  F.st.querySelectorAll('.gp-u').forEach(b => b.onclick = () => set(+b.dataset.i, val[+b.dataset.i] + +b.dataset.d));
  paint();
  F.say('장부를 읽고 +, −로 날짜별 빚 더미를 맞춰요. 장면의 더미를 눌러도 높이가 바뀌어요');
  F.button('그래프 맞춰 보기', () => {
    if (checked) return; checked = true; F.act.innerHTML = '';
    let ok = 0, ans = '';
    B.forEach((b, i) => {
      if (b.fixed) return; max++;
      const hit = val[i] === b.v; if (hit) { ok++; score++; } else wrong.push('bar' + i);
      const yy = baseY - Math.round(b.v * 25 / TOP) * NOTE;
      ans += `<path d="M${colX(i) - 20} ${gpF(yy)} H${colX(i) + 20}" stroke="${hit ? '#2f6b47' : '#b23b30'}" stroke-width="1.4" stroke-dasharray="3 2"/><rect x="${colX(i) - 16}" y="${gpF(yy - 34)}" width="32" height="12" rx="3" fill="${hit ? '#2f6b47' : '#b23b30'}"/>${PV.text(colX(i), gpF(yy - 25.6), hit ? '맞아요' : '다시 봐요', { s: 6.2, c: '#fff', w: 700 })}`;
      val[i] = b.v;
    });
    paint(); $s('.gp-ans').innerHTML = ans; buzz(ok === max);
    who.pose = 'sad';
    F.st.querySelector('.gp-rules').innerHTML = B.filter(b => !b.fixed).map(b => `<li><b>${b.d}</b> ${esc(b.how)}</li>`).join('');
    F.st.querySelectorAll('.gp-u').forEach(b => { b.disabled = true; });
    F.say(`막대 ${max}개 가운데 ${ok}개를 맞혔어요. 빚이 ${B[0].v}만 원에서 ${B[B.length - 1].v}만 원이 됐어요`, ok === max);
    if (!E) {
      const yy = baseY - 5.1 * 25 / TOP * NOTE;
      $s('.gp-law').innerHTML = `<path d="M90 ${gpF(yy)} H${colX(B.length - 1) + 24}" stroke="#2f7d57" stroke-width="1.2" stroke-dasharray="5 3"/><rect x="12" y="${gpF(yy - 14)}" width="78" height="26" rx="3" fill="#eef6f0"/>${PV.text(18, gpF(yy - 4), '법정 최고 이자로는', { s: 6.2, a: 'start', c: '#2f6b47', w: 700 })}${PV.text(18, gpF(yy + 6), '21일 뒤 약 5.1만 원', { s: 6.2, a: 'start', c: '#2f6b47', w: 700 })}`;
    }
    later(el, 900, q1);
  });
  const ask = (o, tag, cb) => { max++; const ms = el.querySelector('#ms'); ms.hidden = false; gqAsk(F, ms, o, ok => { if (ok) score++; else wrong.push(tag); cb(); }); };
  const q1 = () => ask(src.q1, E ? 'first' : 'legal', q2);
  const q2 = () => ask(src.q2, 'roll', end);
  const end = () => {
    el.querySelector('#ms').hidden = true; F.say('');
    const has = t => wrong.includes(t);
    keyCard(F, Object.assign({}, src.card(has), { note: `점수 ${score} / ${max}` }), () => done({ score, max, wrong, skipEnd: true }));
  };
}

// ---- 실험 3-2. 빚 눈덩이: 눈 덮인 언덕에서 빚 눈덩이가 굴러오고, 도움을 청할 때마다 곁에 사람이 늘어요 ----
function gpDebtRound(el, done, ctx) {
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
  const gg = 'gpb';
  const F = gpFrame(el, `<defs><linearGradient id="${gg}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#aebfcd"/><stop offset="1" stop-color="#dfe5ea"/></linearGradient>
      <linearGradient id="${gg}snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#d9e0e6"/></linearGradient>
      <radialGradient id="${gg}ball" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#e3e9ee"/><stop offset="1" stop-color="#b9c4cd"/></radialGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#${gg}sky)"/>
      <path d="M0 96 L60 88 L110 96 L170 84 L230 98 L300 90 L400 100 V150 H0 Z" fill="#c8d2da"/>
      <path d="M0 118 Q60 96 130 110 T260 100 T400 108 V170 H0 Z" fill="#c9d3db"/>
      ${[24, 62, 108, 176, 214, 238, 318, 352, 386].map((x, i) => { const h = 30 + (i * 11) % 18, b = 124 + (i * 7) % 10; return `<g opacity="${i % 2 ? .62 : .78}"><rect x="${x - 1.5}" y="${b - 4}" width="3" height="8" fill="#5d5046"/><path d="M${x} ${b - h} L${x + h * .32} ${b} H${x - h * .32} Z" fill="#5f7a6c"/><path d="M${x} ${b - h} L${x + h * .16} ${b - h * .5} Q${x} ${b - h * .42} ${x - h * .16} ${b - h * .5} Z" fill="#f4f7f9"/><path d="M${x - h * .3} ${b - 2} Q${x} ${b - 7} ${x + h * .3} ${b - 2}" fill="none" stroke="#f4f7f9" stroke-width="2"/></g>`; }).join('')}
      <g transform="translate(262 112)" opacity=".8"><rect x="0" y="0" width="34" height="22" fill="#b98f73"/><path d="M-4 1 L17 -14 L38 1 Z" fill="#f4f7f9"/><rect x="6" y="7" width="7" height="7" fill="#f3d58a"/><rect x="21" y="9" width="7" height="13" fill="#6e5546"/></g>
      <path d="M-10 70 C80 90 190 150 300 196 C340 212 370 222 410 226 V260 H-10 Z" fill="url(#${gg}snow)"/>
      <path d="M-10 70 C80 90 190 150 300 196 C340 212 370 222 410 226" fill="none" stroke="#fff" stroke-width="2"/>
      <path d="M0 236 H400 V250 H0 Z" fill="#cfd6dc"/>
      <g class="gp-trail"></g><g class="gp-ball"></g><g class="gp-ppl"></g>
    </g>`);
  F.svg.setAttribute('aria-label', '눈 덮인 언덕 아래에 민재가 휴대폰을 들고 서 있고, 언덕 위에서 빚이라고 적힌 눈덩이가 굴러와요');
  const svg = F.svg, $s = s => svg.querySelector(s);
  const mj = PV.actor({ x: 330, y: 238, s: .74, flip: true, pose: 'phone', look: GPV.minjae });
  const helpers = [];
  const HL = { tell: { n: '어른', look: GPV.mom, pose: 'point' }, police: { n: '경찰 112', look: { shirt: '#2f4763', pants: '#24282e', tone: 1, style: 'short', sleeve: 'long' }, pose: 'arms' }, call: { n: '상담 1336', look: { shirt: '#7d6a52', pants: '#3a3630', tone: 0, style: 'bob', hair: 2, sleeve: 'long' }, pose: 'phone' } };
  // 언덕 위 자리 (0~1): 곡선을 따라 굴러요
  const hill = u => { const t = .16 + u * .7, q = 1 - t; return [q ** 3 * -10 + 3 * q * q * t * 80 + 3 * q * t * t * 190 + t ** 3 * 300, q ** 3 * 70 + 3 * q * q * t * 90 + 3 * q * t * t * 150 + t ** 3 * 196]; };
  let pos = .04, rot = 0, last = 0, melt = 0;
  const target = () => Math.min(.86, .04 + (debt - 10) / 30 * .6 + k * .06);
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    const tg = target(); if (pos < tg) { pos = Math.min(tg, pos + dt * .06); rot += dt * 200; }
    const r = (16 + Math.min(1, (debt - 10) / 30) * 22) * (1 - melt), [bx, by] = hill(pos);
    $s('.gp-ball').innerHTML = r < 1 ? '' : `<g transform="translate(${gpF(bx)} ${gpF(by - r + 2)})"><ellipse cx="4" cy="${gpF(r - 1)}" rx="${gpF(r * .9)}" ry="${gpF(r * .22)}" fill="#000" opacity=".12"/>
      <circle r="${gpF(r)}" fill="url(#${gg}ball)"/><g transform="rotate(${gpF(rot)})" opacity=".35">${[0, 1, 2, 3, 4].map(i => `<path d="M${gpF(Math.cos(i * 1.3) * r * .6)} ${gpF(Math.sin(i * 1.3) * r * .6)} q3 2 6 0" stroke="#9aa8b4" stroke-width="1" fill="none"/>`).join('')}</g>
      <text y="-1" text-anchor="middle" font-size="${gpF(Math.max(6, r * .42))}" font-weight="800" fill="#7a2d26" font-family="Pretendard, system-ui, sans-serif">${debt}</text><text y="${gpF(r * .42)}" text-anchor="middle" font-size="${gpF(Math.max(4.4, r * .24))}" font-weight="600" fill="#5b6270" font-family="Pretendard, system-ui, sans-serif">만 원</text></g>`;
    if (melt > 0 && melt < 1) melt = Math.min(1, melt + dt * .5);
    PV.stepActor(mj, dt); helpers.forEach(h => PV.stepActor(h, dt));
    $s('.gp-ppl').innerHTML = [mj, ...helpers].sort((a, b) => a.y - b.y).map(a => PV.drawActor(a, t)).join('');
  });
  const A = arcade(F, { lives: 3 });
  const roll = () => { if (!rolling || over) return; debt++; if (debt % 3 === 0) SFX.mid(); later(el, RATE, roll); };
  const helper = key => {
    const h = HL[key], n = helpers.length;
    const a = PV.actor({ x: 430, y: 236 - n * 4, s: .72 - n * .02, flip: true, pose: h.pose, look: h.look });
    a.gx = 286 - n * 34; a.gy = 236 - n * 4; a.sp = 120; a.then = q => { q.pose = n === 0 ? 'point' : h.pose; q.flip = true; };
    helpers.push(a);
    mj.pose = 'idle';
  };
  const icon = look => `<svg viewBox="-24 -178 48 62" aria-hidden="true">${PV.figure('stand', Object.assign({ noShadow: true }, look))}</svg>`;
  const WLOOK = [GPV.mom, GPV.adult, { shirt: '#3d3f45', pants: '#22252a', tone: 1, style: 'short', hair: 2 }, { shirt: '#8a3d35', pants: '#2b2f36', tone: 0, style: 'short', hair: 1 }];
  const ask = () => {
    const c = Q[k]; first = true; dial = '';
    F.say(c.q);
    if (c.kind === 'who') {
      const box = gpPanel(F, `<div class="pv-pick pv-c2 gp-who2">${WHO.map((w, i) => `<button type="button" class="pv-op gb-pp" data-i="${i}"><span class="pv-ico">${icon(WLOOK[i])}</span>${esc(w.n)}</button>`).join('')}</div>`);
      box.querySelectorAll('.gb-pp').forEach(b => b.onclick = () => {
        if (over || Q[k].kind !== 'who' || !rolling) return;
        const w = WHO[+b.dataset.i];
        if (w.ok) { b.classList.add('right'); win(`${w.n}께 털어놓았어요. 혼자 끌어안지 않는 것이 첫걸음이에요`); }
        else { b.classList.add('miss'); b.disabled = true; fail(w.why); }
      });
    } else {
      const box = gpPanel(F, `<div class="gp-pad"><div class="gp-scr" id="sc">번호를 눌러요</div><div class="gp-keys">${pad.map(x => `<button type="button" class="gp-k" data-k="${x}">${x}</button>`).join('')}</div>
        <div class="gp-pk2"><button type="button" class="gp-k del" id="del">지우기</button><button type="button" class="gp-k call" id="call">전화 걸기</button></div></div>`);
      const sc = box.querySelector('#sc');
      box.querySelectorAll('.gp-keys .gp-k').forEach(b => b.onclick = () => { if (over || !rolling || Q[k].kind !== 'dial') return; if (dial.length < 6) dial += b.dataset.k; sc.textContent = dial; SFX.mid(); });
      box.querySelector('#del').onclick = () => { dial = dial.slice(0, -1); sc.textContent = dial || '번호를 눌러요'; };
      box.querySelector('#call').onclick = () => {
        if (over || !rolling || Q[k].kind !== 'dial') return;
        if (dial === c.num) { sc.textContent = `${c.num} 연결 (연습)`; win(c.key === 'police' ? '신고했어요. 겁주며 돈을 요구하는 것은 범죄예요' : '상담을 시작했어요. 1336은 무료예요'); }
        else { dial = ''; sc.textContent = '번호를 눌러요'; fail(c.hint); }
      };
    }
    rolling = true; mj.pose = 'phone'; later(el, RATE, roll);
    A.timer({ e: 20, m: 16, h: 13 }[lv()], () => { debt += 4; fail(c.hint || '시간이 다 됐어요. 혼자 끌어안으면 빚이 커져요', true); });
  };
  const fail = (why, timeout) => {
    buzz(false); if (first) wrong.push(Q[k].key); first = false; debt += 3; mj.pose = 'sad';
    F.say((timeout ? '시간 초과! ' : '') + why, false);
    if (!A.miss()) return end();
    if (timeout) next(false);
  };
  const next = ok => {
    rolling = false; A.stop(); if (ok) helper(Q[k].key); k++;
    if (k < Q.length) later(el, 1100, ask); else end();
  };
  const win = msg => { if (first) score++; A.hit(); buzz(true); F.say(msg, true); next(true); };
  const end = () => {
    if (over) return; over = true; rolling = false; A.stop();
    for (let j = k + 1; j < Q.length; j++) wrong.push(Q[j].key);
    PV.clearPick(F); const pb = F.st.querySelector('.gp-pn'); if (pb) pb.remove();
    melt = .01; mj.pose = A.lives ? 'idle' : 'sad';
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

// ---- 실험 4-1. 멈춤 브레이크: 길을 걷는 도윤이 앞으로 하루하루 표지판이 다가와요. 신호가 브레이크 칸에 오면 멈춰요 ----
function gpBrakeRound(el, done, ctx) {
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
  const gg = 'gpk';
  const F = gpFrame(el, `<defs><linearGradient id="${gg}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d9e4"/><stop offset="1" stop-color="#eef1ec"/></linearGradient>
      <linearGradient id="${gg}walk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8c2b6"/><stop offset="1" stop-color="#b3ac9f"/></linearGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#${gg}sky)"/>
      <g class="gp-far"></g><g class="gp-near"></g>
      <path d="M0 176 H400 V250 H0 Z" fill="url(#${gg}walk)"/><path d="M0 176 H400" stroke="#9b9487" stroke-width="2"/>
      <path d="M0 236 H400 V250 H0 Z" fill="#5d6168"/><path d="M0 236 H400" stroke="#d8d4cc" stroke-width="3"/>
      <g class="gp-tiles"></g>
      <g class="gp-zone"><rect x="56" y="184" width="104" height="46" rx="4" fill="#f2b84a" opacity=".16"/><rect x="56" y="184" width="104" height="46" rx="4" fill="none" stroke="#c98a2c" stroke-width="1.2" stroke-dasharray="5 3"/>${PV.text(108, 226, '브레이크 칸', { s: 7, c: '#8a5a0b', w: 700 })}</g>
      <g class="gp-dy"></g><g class="gp-sign"></g>
    </g>`);
  F.svg.setAttribute('aria-label', '도윤이가 길을 걸어가고, 오른쪽에서 하루하루 있었던 일이 적힌 표지판이 다가와요');
  const svg = F.svg, $s = s => svg.querySelector(s);
  let k = 0, x = 110, cur = null, signOn = false, answered = false, over = false, score = 0, fast = 1, mark = ''; const wrong = [];
  const dy = PV.actor({ x: 86, y: 222, s: .7, pose: 'idle', look: GPV.doyun });
  let scroll = 0, last = 0, walking = true, stopT = 0;
  const far = i => `<g>${[0, 1, 2, 3, 4, 5].map(j => { const bx = j * 90 + i; return `<rect x="${bx}" y="${70 + (j * 17) % 30}" width="70" height="${110 - (j * 17) % 30}" fill="#d9d2c6"/>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${bx + 10 + c * 20}" y="${84 + (j * 17) % 30 + r * 24}" width="12" height="14" fill="#a9bccb"/>`).join('')).join('')}`; }).join('')}</g>`;
  const wrap = t => { if (t.length <= 11) return [t]; let m = Math.floor(t.length / 2), i = t.lastIndexOf(' ', m + 3); if (i < 3) i = t.indexOf(' ', m); if (i < 0) i = m; return [t.slice(0, i).trim(), t.slice(i).trim()]; };
  const signSvg = () => {
    if (!signOn || !cur) return '';
    const sx = x / 100 * 400, L = wrap(byLv(cur.t)), w = 120, inZ = !answered && x <= ZB && x >= ZA;
    const bd = mark === 'stop' ? '#2f6b47' : mark === 'missed' || mark === 'oops' ? '#b23b30' : inZ ? '#c98a2c' : '#8d8a84';
    return `<g transform="translate(${gpF(sx)} 0)" class="gp-sg" role="button" tabindex="0" aria-label="${esc(byLv(cur.t))}" style="cursor:pointer">
      <path d="M-2 228 V150 M2 228 V150" stroke="#6d737b" stroke-width="2.4"/>
      <rect x="${-w / 2}" y="${L.length > 1 ? 104 : 116}" width="${w}" height="${L.length > 1 ? 46 : 34}" rx="4" fill="#fbfaf7" stroke="${bd}" stroke-width="${inZ || mark ? 2 : 1}"/>
      ${L.map((ln, j) => `<text x="0" y="${(L.length > 1 ? 123 : 137) + j * 14}" text-anchor="middle" font-size="9.4" font-weight="600" fill="#1b1d22" font-family="Pretendard, system-ui, sans-serif">${esc(ln)}</text>`).join('')}
      ${mark ? `<rect x="${-w / 2 + 6}" y="${L.length > 1 ? 92 : 104}" width="${mark === 'stop' ? 30 : 44}" height="14" rx="3" fill="${bd}"/>${PV.text(-w / 2 + (mark === 'stop' ? 21 : 28), L.length > 1 ? 102 : 114, mark === 'stop' ? '멈춤' : mark === 'pass' ? '지나감' : mark === 'missed' ? '놓침' : '아니에요', { s: 6.8, c: '#fff', w: 700 })}` : ''}
    </g>`;
  };
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    if (walking) scroll += dt * 30 * fast;
    $s('.gp-far').innerHTML = far(-(scroll * .3) % 90 - 90);
    $s('.gp-tiles').innerHTML = Array.from({ length: 12 }, (_, i) => { const tx = i * 40 - (scroll % 40); return `<path d="M${gpF(tx)} 176 L${gpF(tx - 14)} 236" stroke="#a39c8f" stroke-width="1"/>`; }).join('');
    dy.pose = walking ? PV.walkPose(t * 9) : stopT > 0 ? 'arms' : 'idle';
    if (stopT > 0) { stopT -= dt; if (stopT <= 0) walking = true; }
    $s('.gp-dy').innerHTML = PV.person(dy.pose, Object.assign({ x: dy.x, y: dy.y, scale: dy.s }, dy.look));
    $s('.gp-sign').innerHTML = signSvg();
  });
  svg.addEventListener('click', e => { if (e.target.closest('.gp-sg')) brake(); });
  const A = arcade(F, { lives: 3 });
  const spawn = () => {
    if (over) return;
    cur = Q[k]; answered = false; x = 110; mark = ''; signOn = true;
    el.querySelector('#ix').textContent = `${k + 1} / ${Q.length}`;
    tick();
  };
  const tick = () => {
    if (over || !signOn) return;
    x -= 130 * 60 / DUR * fast * (answered ? 3 : 1) * (walking ? 1 : .15);
    if (!answered && x < ZA) pass();
    if (x < END) { signOn = false; k++; if (k < Q.length && A.lives) later(el, 250, spawn); else fin(); return; }
    later(el, 60, tick);
  };
  const pass = () => {
    answered = true;
    if (cur.sig) { wrong.push(cur.id); A.soft(); SFX.bad(); mark = 'missed'; F.say(`놓쳤어요! "${byLv(cur.t)}" ${cur.why}`, false); fast = Math.min(1.5, fast + .08); }
    else { score++; mark = 'pass'; F.say('그건 괜찮은 일이에요. 잘 지나 보냈어요', true); }
  };
  const brake = () => {
    if (over || !signOn || answered) return;
    if (x > ZB) { F.say(cur.sig ? '조금 더 가까이 오면 눌러요' : '브레이크 칸에 온 표지판만 살펴요'); return; }
    answered = true;
    if (cur.sig) { score++; A.hit(); buzz(true); mark = 'stop'; walking = false; stopT = 1.1; F.say(`멈춤! ${cur.why}`, true); }
    else { wrong.push('over'); buzz(false); mark = 'oops'; F.say('그건 괜찮은 일이에요. 멈출 신호가 아니에요', false); if (!A.miss()) { over = true; later(el, 900, fin); } }
  };
  gpPanel(F, `<p class="gp-ph"><b>도윤이의 하루하루</b><span id="ix"></span></p>`);
  F.button('멈춤', brake);
  arKeys(el, e => { if (e.code === 'Space' || e.key === ' ' || e.key === 'Enter') { e.preventDefault(); brake(); } });
  const lane = { set innerHTML(v) { signOn = false; } };
  let finned = false;
  const fin = () => {
    if (finned) return; finned = true; over = true; A.stop(); lane.innerHTML = ''; F.say('');
    for (let j = k + (signOn ? 1 : 0); j < Q.length; j++) if (Q[j].sig) wrong.push(Q[j].id);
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

// ---- 결정의 순간 장면: 밤 내 방, 교실, 복도 벤치, 단톡방을 보는 친구들, 복도. 고른 대로 사람이 움직여요 ----
function gpNight() {
  return `<rect width="400" height="250" fill="#1d2433" opacity=".42"/><radialGradient id="gpdclamp" cx=".24" cy=".62" r=".5"><stop offset="0" stop-color="#ffd08a" stop-opacity=".5"/><stop offset="1" stop-color="#ffd08a" stop-opacity="0"/></radialGradient><rect width="400" height="250" fill="url(#gpdclamp)"/>`;
}
function gdcScene() {
  let svg = null, LP = null, S = null, last = 0;
  const K = GPV.kids, T = PV.text;
  const bed = `<path d="M262 230 L262 196 L388 186 L400 196 V240 Z" fill="#6b7f9e"/><path d="M262 196 L388 186 L372 176 L270 184 Z" fill="#c9d3de"/><rect x="330" y="172" width="40" height="12" rx="5" fill="#eef1f4"/>`;
  const lamp = (x, y) => `<path d="M${x} ${y} l-12 -30 h16 z" fill="#e7dcc6"/><path d="M${x - 2} ${y} v18" stroke="#8d8578" stroke-width="2"/>`;
  const counsel = `<rect x="238" y="86" width="44" height="82" fill="#8a7461"/><rect x="242" y="90" width="36" height="78" fill="#a58b72"/><circle cx="272" cy="130" r="2" fill="#e0d9cc"/><rect x="236" y="72" width="48" height="12" rx="2" fill="#f3efe6"/>${T(260, 81, '상담실', { s: 7, c: '#3f3a33', w: 700 })}`;
  const BG = {
    room: () => `${PV.room({ board: false, cab: false, door: true })}${PV.desk(.18, .2, { top: '#a98a64' })}${lamp(70, 178)}${bed}${gpNight()}`,
    class: () => `${PV.room({ boardText: '4교시 과학' })}${[[.2, .5], [.5, .5], [.8, .5]].map(([u, d]) => PV.desk(u, d)).join('')}`,
    hall: () => `${PV.room({ board: false, window: true, door: false, cab: false, lockers: true })}${counsel}<g><rect x="120" y="176" width="90" height="8" rx="2" fill="#9b7a58"/><path d="M126 184 v18 M204 184 v18" stroke="#6d737b" stroke-width="3"/></g>`,
  };
  const SETS = {
    n1: { bg: 'room', aria: '밤, 내 방. 나는 휴대폰을 보고 있어요', a: { me: { x: 180, y: 238, s: .82, pose: 'phone', look: GPV.me } } },
    n2a: { bg: 'room', aria: '며칠 뒤 밤, 내 방. 나는 책상 앞에 앉아 휴대폰을 보며 고개를 숙이고 있어요', a: { me: { x: PV.floorX(.18, .2) + 30, y: PV.floorY(.2), s: .8, pose: { hip: [0, -48], tilt: 18, head: 30, nf: [40, -4], ff: [36, -4], nh: [28, -86], fh: [24, -84], chair: true, item: 'phone' }, flip: true, look: GPV.me } } },
    n2b: { bg: 'class', aria: '수업 시간 교실. 도윤이가 책상 밑으로 휴대폰을 보고 있어요', a: { dy: { x: PV.floorX(.5, .5) + 22, y: PV.floorY(.5) + 4, s: PV.scaleAt(.5) * .82, pose: { hip: [0, -48], tilt: 24, head: 40, nf: [40, -4], ff: [36, -4], nh: [26, -64], fh: [22, -62], chair: true, item: 'phone' }, flip: true, look: GPV.doyun }, k1: { x: PV.floorX(.2, .5) + 22, y: PV.floorY(.5) + 4, s: PV.scaleAt(.5) * .82, pose: 'sit', flip: true, look: K[2] }, me: { x: 300, y: 240, s: .8, pose: 'idle', flip: true, look: GPV.me } } },
    n3: { bg: 'hall', aria: '복도 의자에 도윤이가 고개를 숙이고 앉아 있어요. 옆에 상담실 문이 있어요', a: { dy: { x: 164, y: 204, s: .62, pose: { hip: [0, -46], tilt: 20, head: 34, nf: [36, -4], ff: [30, -4], nh: [24, -58], fh: [20, -56] }, look: GPV.doyun }, me: { x: 84, y: 238, s: .8, pose: 'idle', look: GPV.me } } },
    n4: { bg: 'class', aria: '쉬는 시간 교실. 친구들이 휴대폰으로 반 단톡방을 보고 있어요', a: { k1: { x: 140, y: 214, s: .66, pose: 'phone', look: K[0] }, k2: { x: 204, y: 212, s: .64, pose: 'phone', flip: true, look: K[3] }, k3: { x: 252, y: 214, s: .65, pose: 'arms', flip: true, look: K[5] }, me: { x: 80, y: 240, s: .8, pose: 'phone', look: GPV.me } } },
    n5: { bg: 'hall', aria: '복도에서 같은 반 친구가 휴대폰 광고를 보여 주며 물어요', a: { fr: { x: 196, y: 236, s: .8, pose: 'phone', flip: true, look: K[4] }, me: { x: 120, y: 238, s: .8, pose: 'idle', look: GPV.me } } },
  };
  const build = id => {
    const st = SETS[id] || SETS.n1;
    svg.innerHTML = `<defs><radialGradient id="gdcg0"><stop offset="0" stop-color="#ffd77a" stop-opacity=".7"/><stop offset="1" stop-color="#ffd77a" stop-opacity="0"/></radialGradient><radialGradient id="gdcg1"><stop offset="0" stop-color="#ff6b5a" stop-opacity=".6"/><stop offset="1" stop-color="#ff6b5a" stop-opacity="0"/></radialGradient></defs><g class="pv-world">${BG[st.bg]()}<g class="gdc-act"></g><g class="gdc-fx"></g></g><rect class="gdc-dim" width="400" height="250" fill="#0d0f12" opacity="0" pointer-events="none"/>`;
    S = { id, a: {}, dim: 0, gdim: 0, glow: 0, fx: null };
    Object.entries(st.a).forEach(([k, o]) => { S.a[k] = PV.actor(Object.assign({}, o)); });
    svg.setAttribute('aria-label', st.aria);
  };
  const render = (t, dt) => {
    const order = Object.values(S.a).sort((p, q) => p.y - q.y);
    order.forEach(a => PV.stepActor(a, dt));
    svg.querySelector('.gdc-act').innerHTML = order.map(a => PV.drawActor(a, t)).join('');
    S.dim += (S.gdim - S.dim) * Math.min(1, dt * 2); svg.querySelector('.gdc-dim').setAttribute('opacity', gpF(S.dim * 100) / 100);
    if (S.fx) svg.querySelector('.gdc-fx').innerHTML = S.fx(t);
  };
  // 휴대폰 빛: 고른 것이 나쁘면 화면에서 금빛·붉은빛이 번쩍여요
  const glowAt = (a, col) => t => { const p = [a.x + (a.flip ? -1 : 1) * 16 * a.s, a.y - 128 * a.s]; return `<circle cx="${gpF(p[0])}" cy="${gpF(p[1])}" r="${gpF((22 + Math.sin(t * 8) * 4) * a.s)}" fill="url(#${col === '#e24b3c' ? 'gdcg1' : 'gdcg0'})"/>`; };
  const note = (x, y, txt, col = '#2f6b47') => () => `<g><rect x="${x - 40}" y="${y - 11}" width="80" height="16" rx="4" fill="#fbfaf7" opacity=".94"/>${T(x, y + .5, txt, { s: 7, c: col, w: 700 })}</g>`;
  return {
    mount(el) { svg = el; },
    show(id) { if (LP) LP.stop(); build(id); last = 0; LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); }); },
    react(id, c) {
      const a = S.a, me = a.me, good = c.tag === 'good', bad = c.tag === 'bad';
      if (id === 'n1') {
        if (good) { me.pose = 'stand'; Object.assign(me, { gx: 120, gy: 234, then: m => { m.pose = 'hip'; m.flip = false; S.fx = note(120, 100, '링크는 누르지 않아요'); } }); }
        else if (bad) { me.pose = 'phone'; S.gdim = .25; S.fx = glowAt(me, '#f2b84a'); later(svg, 1600, () => { me.pose = 'sad'; S.fx = glowAt(me, '#e24b3c'); }); }
        else { me.pose = 'stand'; me.flip = true; S.fx = note(180, 96, '답장 없이 내려놓았어요', '#5b6270'); }
      }
      if (id === 'n2a') {
        if (good) { me.pose = 'stand'; me.y = 236; Object.assign(me, { gx: 60, gy: 232, then: m => { m.pose = 'idle'; a.mom = PV.actor({ x: 20, y: 236, s: .84, pose: 'idle', look: GPV.mom, gx: 34 }); S.fx = note(60, 96, '부모님께 털어놓았어요'); } }); S.gdim = 0; }
        else { S.gdim = .3; S.fx = glowAt(me, '#e24b3c'); if (/빌려/.test(c.t)) later(svg, 1400, () => { S.fx = note(200, 96, '갚을 돈까지 생겼어요', '#a3463b'); }); }
      }
      if (id === 'n2b') {
        if (good) Object.assign(me, { gx: a.dy.x + 44, gy: a.dy.y + 2, gs: a.dy.s / .82 * .8 * .96, then: m => { m.pose = 'point'; m.flip = true; a.dy.pose = 'sit'; S.fx = note(a.dy.x, 110, '같이 상담실 가 볼래?'); } });
        else if (/빌려/.test(c.t)) Object.assign(me, { gx: a.dy.x + 40, gy: a.dy.y + 2, gs: a.dy.s / .82 * .8 * .96, then: m => { m.pose = PV.reachTo('reach', m, a.dy.x + 8, a.dy.y - 40 * a.dy.s); m.flip = true; S.fx = glowAt(a.dy, '#f2b84a'); } });
        else { a.k1.pose = 'sit'; a.k1.flip = false; me.pose = 'point'; a.dy.gop = .35; S.fx = note(150, 110, '소문이 퍼졌어요', '#a3463b'); }
      }
      if (id === 'n3') {
        if (good) { Object.assign(me, { gx: 150, gy: 206, gs: .64, then: m => { a.dy.pose = 'stand'; a.dy.wait = .3; Object.assign(a.dy, { gx: 266, gy: 176, gs: .5, sp: 50 }); Object.assign(m, { wait: .5, gx: 218, gy: 184, gs: .52, sp: 50 }); } }); }
        else if (/모아/.test(c.t)) { a.k1 = PV.actor({ x: -20, y: 236, s: .8, pose: 'idle', look: K[1], gx: 50 }); me.pose = PV.reachTo('reach', me, 150, 170); S.fx = note(164, 110, '빚은 잠깐 줄었지만...', '#a3463b'); }
        else { a.dy.pose = 'phone'; S.fx = glowAt(a.dy, '#e24b3c'); S.gdim = .2; }
      }
      if (id === 'n4') {
        if (good) { me.pose = 'wave'; a.k1.pose = 'cheer'; a.k2.pose = 'cheer'; a.k3.pose = 'hip'; S.fx = note(200, 110, '진 쪽이 응원가 부르기!'); }
        else if (bad) { a.k1.pose = 'point'; a.k2.pose = 'point'; a.k3.pose = 'arms'; S.fx = note(176, 110, '돈 문제로 다툼이 생겼어요', '#a3463b'); }
        else Object.assign(me, { gx: 24, gy: 230, gop: .3, pose: 'stand' });
      }
      if (id === 'n5') {
        if (good) { me.pose = 'point'; a.fr.pose = 'think'; S.fx = note(160, 100, '광고를 신고했어요'); }
        else if (bad) { me.pose = 'phone'; S.fx = glowAt(me, '#f2b84a'); S.gdim = .2; }
        else Object.assign(a.fr, { gx: 330, gy: 200, gs: .6, sp: 60 });
      }
    },
  };
}

// ---- 체험관 첫 화면: 과학실 코인 기계. 돌릴 때마다 벽 화면의 코인 선이 오르내리다 결국 내려가요 ----
if (typeof HERO === 'object') HERO.gamble = cover => {
  if (!cover || typeof PV !== 'object' || !HERO.mount) return;
  const g = 'gph0', MX = 150, MY = 232, MS = .86;
  // 한 판에 10코인, 가끔 당첨. 오래 할수록 줄어드는 정해진 흐름
  const RUN = [100]; [0, 0, 60, 0, 0, 0, 0, 0, 60, 0, 0, 0, 0, 0, 0, 0, 60, 0, 0, 0, 0, 0, 0, 0, 0, 0].forEach(w => RUN.push(RUN[RUN.length - 1] - 10 + w));
  const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="과학실 코인 기계 앞에서 학생이 버튼을 누르고, 벽 화면의 코인 그래프가 오르내리다 점점 내려가는 그림">
    <defs>${gpMachineDefs(g)}</defs>${gpLab({ board: false })}${gpMonitor(206, 58, 88, 60, '내 코인')}
    <g transform="translate(${MX} ${MY}) scale(${MS})">${gpMachine(g)}</g><g class="who"></g></svg>`;
  HERO.mount(cover, { svg, title: '오래 할수록, 코인은 줄어요', sub: '가끔 당첨되어 선이 오르지만, 판이 쌓일수록 기계를 만든 쪽이 이기도록 짜여 있어요', period: 13, still: .8, tick(s, k) {
    const n = Math.min(RUN.length - 1, Math.floor(k * 1.08 * (RUN.length - 1)));
    gpMonitorSet(s, 206, 58, 88, 60, RUN.slice(0, n + 1).concat(n ? [] : [100]), 0, 170, 100, String(RUN[n]));
    const ph = (k * 1.08 * (RUN.length - 1)) % 1, press = ph < .18;
    const me = { x: 240, y: 238, s: .8, flip: true };
    const pose = press ? PV.reachTo('reach', me, MX + 18 * MS, MY - 86 * MS) : (RUN[n] > RUN[Math.max(0, n - 1)] ? 'cheer' : 'idle');
    s.querySelector('.who').innerHTML = PV.person(pose, Object.assign({ x: me.x, y: me.y, scale: me.s, flip: true }, GPV.me));
    const spin = ph < .55;
    s.querySelectorAll('.gp-reel').forEach((r, i) => {
      if (spin && ph < .25 + i * .1) { const yy = ((k * 9000 + i * 9) % 24) - 12; r.setAttribute('transform', `translate(0 ${gpF(yy)})`); r.setAttribute('filter', `url(#${g}vblur)`); if (!r.dataset.roll) { r.dataset.roll = 1; r.innerHTML = ['s', 'h', 'd', 's'].map((q, j) => `<g transform="translate(0 ${(j - 1) * 24})">${GP_SYM[q](g)}</g>`).join(''); } }
      else { if (r.dataset.roll || r.dataset.n !== String(n)) { delete r.dataset.roll; r.dataset.n = n; r.removeAttribute('transform'); r.removeAttribute('filter'); const win = RUN[n] > RUN[Math.max(0, n - 1)]; r.innerHTML = GP_SYM[win ? 'h' : 'shd'[(n + i * 2) % 3]](g); } }
    });
  } });
};

// ---- 스테이지 그림 (체험관 지도와 스테이지 안내에 쓰여요) ----
function gpQuestPro(id) {
  const wrap = (inner, label) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
  if (id === 'q1') {
    const g = 'gq1', line = [100, 90, 80, 140, 130, 120, 110, 100, 160, 150, 140, 130, 120, 110, 100, 90, 80, 70, 60];
    const pts = line.map((v, i) => `${gpF(210 + i / (line.length - 1) * 80)},${gpF(72 + (1 - (v - 40) / 130) * 40)}`).join(' ');
    return wrap(`<defs>${gpMachineDefs(g)}</defs>${gpLab({ board: false })}${gpMonitor(206, 58, 88, 60, '내 코인').replace('points=""', `points="${pts}"`)}
      <g transform="translate(150 232) scale(.86)">${gpMachine(g)}</g>${PV.person('think', Object.assign({ x: 240, y: 238, scale: .8, flip: true }, GPV.me))}`, '실험 1: 과학실 코인 기계와 내려가는 코인 그래프');
  }
  if (id === 'q2') {
    const g = 'gq2', X = GP_SCR.x, W = GP_SCR.w;
    const ad = `<rect x="${X}" y="18" width="${W}" height="250" fill="#fbfaf8"/>
      <rect x="${X + 10}" y="50" width="${W - 20}" height="40" rx="5" fill="#fdf3dc"/>${PV.text(200, 75, '가입만 해도 3만 포인트!', { s: 10, c: '#8a2a1f', w: 800 })}
      ${[['이기는 공식 공개 · 원금 보장', '#1b1d22'], ['오늘 밤 12시 마감!', '#2f6f9e'], ['※ 10만 원 충전 뒤에만 사용', '#6b7280']].map(([t, c], i) => `<rect x="${X + 10}" y="${100 + i * 30}" width="${W - 20}" height="22" rx="4" fill="#fff" stroke="#d9d5ce"/>${PV.text(200, 115 + i * 30, t, { s: 7.6, c, w: 600 })}`).join('')}
      ${[['미끼', '#f59e0b', 48], ['거짓 약속', '#ef4444', 98], ['재촉', '#0ea5e9', 128]].map(([t, c, yy]) => `<rect x="${X + W - 50}" y="${yy}" width="42" height="12" rx="3" fill="${c}"/>${PV.text(X + W - 29, yy + 8.6, t, { s: 6.4, c: '#fff', w: 700 })}`).join('')}`;
    return wrap(gpPhoneScene(g, ad, { bg: '#fbfaf8' }), '실험 2: 손에 든 휴대폰 속 도박 광고에 이름표를 붙인 모습');
  }
  if (id === 'q3') {
    const vals = [5, 7, 10, 14, 20];
    const bills = vals.map((v, i) => { const x0 = 118 + i * 44; let h = ''; for (let k = 0; k < Math.round(v * 1.1); k++) { const yy = 214 - k * 4; h += `<path d="M${x0 - 16} ${yy} L${x0 + 14} ${yy} L${x0 + 17} ${yy - 3} L${x0 - 13} ${yy - 3} Z" fill="#b5d2b8" stroke="#6f9a76" stroke-width=".4"/>`; } return h + PV.text(x0, 214 - Math.round(v * 1.1) * 4 - 8, String(v), { s: 9, c: '#1b1d22', w: 700 }); }).join('');
    return wrap(`${PV.room({ board: false, cab: false, door: false })}<path d="M40 218 L360 218 L392 250 L8 250 Z" fill="#a98058"/>${bills}${PV.person('sad', Object.assign({ x: 336, y: 214, scale: .62, flip: true }, GPV.minjae))}`, '실험 3: 날짜별로 높아지는 빚 지폐 더미');
  }
  return wrap(`<rect width="400" height="250" fill="#d6e2ea"/>${[0, 1, 2, 3, 4].map(j => `<rect x="${j * 90 - 20}" y="${70 + (j * 17) % 30}" width="70" height="${110 - (j * 17) % 30}" fill="#d9d2c6"/>`).join('')}
    <path d="M0 176 H400 V250 H0 Z" fill="#bdb6a9"/><path d="M0 236 H400 V250 H0 Z" fill="#5d6168"/>
    <g transform="translate(250 0)"><path d="M-2 228 V150 M2 228 V150" stroke="#6d737b" stroke-width="2.4"/><rect x="-60" y="110" width="120" height="40" rx="4" fill="#fbfaf7" stroke="#2f6b47" stroke-width="2"/>${PV.text(0, 127, '잃은 돈 찾으려고', { s: 9, c: '#1b1d22' })}${PV.text(0, 141, '또 했어', { s: 9, c: '#1b1d22' })}<rect x="-54" y="98" width="30" height="14" rx="3" fill="#2f6b47"/>${PV.text(-39, 108, '멈춤', { s: 7, c: '#fff', w: 700 })}</g>
    ${PV.person('arms', Object.assign({ x: 120, y: 222, scale: .72 }, GPV.doyun))}`, '실험 4: 길을 걷던 도윤이가 위험 신호 표지판 앞에서 멈춘 모습');
}
if (typeof HALLS === 'object') { const H = HALLS.find(h => h.id === 'gamble'); if (H) H.questArtPro = id => gpQuestPro(id); }
