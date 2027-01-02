// 장애인식개선관 새 디자인: 빛과 깊이가 있는 장면. 휠체어를 타는 서윤, 흰지팡이로 걷는 도현, 소리를 듣기 어려운 하린이가 장면마다 함께 있어요.
// 인물과 학교는 모두 가상입니다. rights-pro.js(rpT, rpP, rpBub, rpWrap, rpPaper)와 gamble-pro.js(gpFrame, gpPanel)를 함께 써요.
const dsOn = () => typeof rpOn === 'function' && rpOn();
const DSV = {
  me: { shirt: '#52708a', pants: '#2f3540', tone: 1, style: 'short', hair: 1 },
  seo: { shirt: '#4f7f76', pants: '#2f3540', tone: 0, style: 'long', hair: 1 },
  doh: { shirt: '#8a6a44', pants: '#2b2f36', tone: 1, style: 'short', hair: 2 },
  har: { shirt: '#9a5a5e', pants: '#343a44', tone: 2, style: 'bob', hair: 0 },
  jian: { shirt: '#6a5d8c', pants: '#2f3540', tone: 1, style: 'tail', hair: 3 },
  minj: { shirt: '#5d6f84', pants: '#2b2f36', tone: 2, style: 'short', hair: 0 },
  staff: { shirt: '#3f4a5c', pants: '#2b2f36', tone: 0, style: 'bob', hair: 0 },
  kids: [
    { shirt: '#a8683f', pants: '#2f3540', tone: 1, style: 'tail', hair: 0 },
    { shirt: '#6f7d5b', pants: '#2b2f36', tone: 0, style: 'short', hair: 3 },
    { shirt: '#7a6b94', pants: '#2f3540', tone: 2, style: 'bob', hair: 1 },
    { shirt: '#5d7d68', pants: '#343a44', tone: 1, style: 'short', hair: 2 },
    { shirt: '#8a5a72', pants: '#3a3f48', tone: 0, style: 'long', hair: 1 },
    { shirt: '#64748b', pants: '#2f3540', tone: 2, style: 'short', hair: 0 },
  ],
};
const dsT = (x, y, t, o = {}) => rpT(x, y, t, o);
const dsF = n => Math.round(n * 10) / 10;

// ---- 휠체어: 앉은 사람 발이 (0, 0), 앞이 +x. 큰 바퀴 가운데 (-6, -26) ----
const DS_SIT = Object.assign({}, PV.POSE.sit, { chair: false, nh: [24, -54], fh: [20, -56] });
const DS_PUSH = Object.assign({}, PV.POSE.sit, { chair: false, tilt: 12, nh: [10, -40], fh: [6, -42] });
function dsWheelBack(rot = 0) {
  return `<circle cx="-2" cy="-27" r="24" fill="none" stroke="#2f343b" stroke-width="3" opacity=".55"/>
    <path d="M-16 -46 L-19 -90 M-19 -90 L-29 -92" stroke="#5d646e" stroke-width="3" stroke-linecap="round"/><rect x="-22" y="-86" width="7" height="34" rx="2" fill="#2f3540"/>
    <path d="M-16 -46 H22 M20 -46 L30 -10 M28 -8 H44" stroke="#5d646e" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="-5" r="5" fill="#2f343b"/><circle cx="31" cy="-5" r="2" fill="#9aa3ad"/>`;
}
function dsWheelFront(rot = 0) {
  return `<g transform="rotate(${dsF(rot)} -6 -26)"><circle cx="-6" cy="-26" r="24" fill="none" stroke="#3a3f46" stroke-width="3.6"/><circle cx="-6" cy="-26" r="19.5" fill="none" stroke="#a7afb8" stroke-width="1.3"/>
    ${[0, 30, 60, 90, 120, 150].map(a => `<path d="M${dsF(-6 + 21 * Math.cos(a * Math.PI / 180))} ${dsF(-26 + 21 * Math.sin(a * Math.PI / 180))} L${dsF(-6 - 21 * Math.cos(a * Math.PI / 180))} ${dsF(-26 - 21 * Math.sin(a * Math.PI / 180))}" stroke="#8d949c" stroke-width=".6"/>`).join('')}
    <circle cx="-6" cy="-26" r="3.4" fill="#5d646e"/></g><path d="M-14 -50 H14" stroke="#4b525b" stroke-width="3" stroke-linecap="round"/>`;
}
// 휠체어를 탄 사람 한 명 (멈춘 그림)
function dsChair(pose, o) {
  const s = o.scale || 1, fl = o.flip ? -1 : 1, tr = `translate(${dsF(o.x)} ${dsF(o.y)}) scale(${dsF(s * fl * 100) / 100} ${dsF(s * 100) / 100})`;
  return `<g class="ds-wc"><ellipse cx="${dsF(o.x)}" cy="${dsF(o.y)}" rx="${dsF(34 * s)}" ry="${dsF(4 * s)}" fill="#000" opacity=".16"/><g transform="${tr}">${dsWheelBack(o.rot)}</g>${rpP(pose || DS_SIT, o)}<g transform="${tr}">${dsWheelFront(o.rot)}</g></g>`;
}
// 낮은 무대와 길고 완만한 경사로(기울기 약 1:5). 앞쪽 계단은 늘 있고, 경사로는 ramp 일 때만
const DS_RP = { x0: 30, y0: 200, x1: 236, y1: 158 };
const dsRampY = x => x <= DS_RP.x0 ? DS_RP.y0 : x >= DS_RP.x1 ? DS_RP.y1 : DS_RP.y0 - (DS_RP.y0 - DS_RP.y1) * (x - DS_RP.x0) / (DS_RP.x1 - DS_RP.x0);
function dsStage(ramp, o = {}) {
  const { x0, y0, x1, y1 } = DS_RP;
  const rail = [60, 110, 160, 210].map(x => `<path d="M${x} ${dsF(dsRampY(x))} V${dsF(dsRampY(x) - 16)}" stroke="#8d949c" stroke-width="2"/>`).join('');
  return `<rect x="${x1}" y="${y1}" width="${400 - x1}" height="6" fill="#b89672"/><rect x="${x1}" y="${y1 + 6}" width="${400 - x1}" height="${y0 - y1 - 6}" fill="#8a6a4e"/>
    <path d="M300 200 V190 H312 V180 H324 V170 H336 V164 H348 V200 Z" fill="#b5a28a"/><path d="M300 190 H312 M312 180 H324 M324 170 H336" stroke="#e2d6c4" stroke-width="2"/>
    ${ramp ? `<path d="M${x0} ${y0} L${x1} ${y1} V${y1 + 8} L${x0 + 40} ${y0} Z" fill="#aeb3b8"/><path d="M${x0} ${y0} L${x1} ${y1}" stroke="#d9b24a" stroke-width="2.4"/>${rail}<path d="M60 ${dsF(dsRampY(60) - 16)} L${x1} ${y1 - 16}" stroke="#8d949c" stroke-width="2.4"/>` : ''}`;
}
// 앞을 보고 선 사람(코트를 등진 도우미). hands: 두 손 목표점(세계 좌표)
function dsFront(x, y, s, look, hands) {
  const sk = ['#f1cdb1', '#e4b794', '#f6dac6'][look.tone || 0], sk2 = ['#d9a98a', '#c99473', '#e0b69c'][look.tone || 0], hr = ['#2a2420', '#3d2b22', '#1d1b1e', '#4d3526'][look.hair || 0];
  const L = ([wx, wy]) => [(wx - x) / s, (wy - y) / s];
  const arm = (sx, h) => { const [hx, hy] = L(h), ex = (sx + hx) / 2 + (sx < 0 ? -6 : 6), ey = (-118 + hy) / 2 + 4; return `<path d="M${sx * .86} -117 Q${dsF(ex)} ${dsF(ey)} ${dsF(hx)} ${dsF(hy)}" stroke="${look.shirt}" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="${dsF(hx)}" cy="${dsF(hy)}" r="4.6" fill="${sk}"/>`; };
  const [h1, h2] = hands;
  return `<g transform="translate(${dsF(x)} ${dsF(y)}) scale(${s})"><ellipse cx="0" cy="1" rx="24" ry="4.5" fill="#000" opacity=".16"/>
    <path d="M-12 -80 L-11 -4 H-3 L-1 -78 M12 -80 L11 -4 H3 L1 -78" fill="${look.pants}"/><path d="M-12 -80 H12 L11 -4 H3 L0 -70 L-3 -4 H-11 Z" fill="${look.pants}"/>
    <ellipse cx="-8" cy="-2" rx="7" ry="3.6" fill="#2a2d33"/><ellipse cx="8" cy="-2" rx="7" ry="3.6" fill="#2a2d33"/>
    <path d="M-17 -124 Q0 -130 17 -124 L14 -80 H-14 Z" fill="${look.shirt}"/><path d="M8 -126 L17 -124 L14 -80 H8 Z" fill="#000" opacity=".08"/><rect x="-14" y="-84" width="28" height="7" fill="${look.pants}"/>
    <rect x="-4" y="-134" width="8" height="10" fill="${sk2}"/>
    ${arm(-17, h1)}${arm(17, h2)}
    <ellipse cx="0" cy="-148" rx="12.5" ry="14.5" fill="${sk}"/><ellipse cx="-12.6" cy="-146" rx="2.4" ry="3.6" fill="${sk2}"/><ellipse cx="12.6" cy="-146" rx="2.4" ry="3.6" fill="${sk2}"/>
    <path d="M-13.4 -148 Q-14 -165 0 -164 Q14 -165 13.4 -148 Q10 -157 0 -156 Q-9 -156 -13.4 -148 Z" fill="${hr}"/>
    <ellipse cx="-4.6" cy="-147" rx="1.2" ry="1.6" fill="#2b211c"/><ellipse cx="4.6" cy="-147" rx="1.2" ry="1.6" fill="#2b211c"/><path d="M-3 -139.5 H3" stroke="#9a5d4e" stroke-width="1.1" stroke-linecap="round"/></g>`;
}
// 움직이는 휠체어 사람 (PV.actor 에 wheel: true)
function dsDrawA(a, t) {
  if (a.op <= .02) return '';
  if (a.wheel) { const p = a._mv ? Object.assign({}, DS_PUSH, { nh: [8 + Math.sin(t * 6) * 6, -40], fh: [4 + Math.sin(t * 6) * 6, -42] }) : a.pose; const g = dsChair(typeof p === 'string' ? DS_SIT : p, Object.assign({ x: a.x, y: a.y, scale: a.s, flip: a.flip, rot: a.x * 3 }, a.look)); return a.op < .99 ? `<g opacity="${dsF(a.op)}">${g}</g>` : g; }
  const fig = PV.drawActor(a, t);
  return a.cane ? fig + dsCane(a, t) : fig;
}
// 흰지팡이: 손에서 앞쪽 땅으로
function dsCane(a, t = 0) {
  const s = a.s || a.scale || 1, fl = a.flip ? -1 : 1, sw = a._mv ? Math.sin(t * 5) * 8 : 0;
  const hx = a.x + fl * 14 * s, hy = a.y - 72 * s, tx = a.x + fl * (38 + sw) * s, ty = a.y - 1;
  const mx = hx + (tx - hx) * .8, my = hy + (ty - hy) * .8, nx = hx + (tx - hx) * .9, ny = hy + (ty - hy) * .9;
  return `<g class="ds-cane"><path d="M${dsF(hx)} ${dsF(hy)} L${dsF(tx)} ${dsF(ty)}" stroke="#f4f3ef" stroke-width="${dsF(2.6 * s)}" stroke-linecap="round"/><path d="M${dsF(mx)} ${dsF(my)} L${dsF(nx)} ${dsF(ny)}" stroke="#b0362b" stroke-width="${dsF(2.8 * s)}"/><path d="M${dsF(hx)} ${dsF(hy)} l${dsF(-fl * 3 * s)} ${dsF(-3 * s)}" stroke="#2a2d33" stroke-width="${dsF(3 * s)}" stroke-linecap="round"/></g>`;
}
const DS_CANE = Object.assign({}, PV.POSE.stand, { nh: [14, -72], head: 4 });
const dsCanePerson = (o, pose = DS_CANE) => rpP(pose, o) + dsCane({ x: o.x, y: o.y, s: o.scale, flip: o.flip });
// 보청기(하린): 머리 옆 작은 귀걸이 모양
const dsAid = (x, y, s, flip) => `<path d="M${dsF(x + (flip ? 5 : -5) * s)} ${dsF(y - 150 * s)} q${dsF((flip ? 4 : -4) * s)} ${dsF(4 * s)} 0 ${dsF(9 * s)}" stroke="#d9c8a8" stroke-width="${dsF(2.4 * s)}" fill="none" stroke-linecap="round"/>`;

// ---- 바깥 축제장 배경: 하늘, 학교 건물, 만국기, 운동장 ----
function dsFest(g, o = {}) {
  const gy = o.gy || 168;
  return `<defs><linearGradient id="${g}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9d3e1"/><stop offset="1" stop-color="#e9efe9"/></linearGradient>
      <linearGradient id="${g}gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8c7a9"/><stop offset="1" stop-color="#c4ae8b"/></linearGradient>
      <linearGradient id="${g}bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7dccb"/><stop offset="1" stop-color="#d6c9b4"/></linearGradient>
      <radialGradient id="${g}sn" cx=".8" cy="0" r=".9"><stop offset="0" stop-color="#fff1cf" stop-opacity=".55"/><stop offset="1" stop-color="#fff1cf" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#${g}sk)"/>
    <path d="M0 ${gy - 44} Q40 ${gy - 60} 80 ${gy - 46} T170 ${gy - 48} T260 ${gy - 44} T400 ${gy - 50} V${gy} H0 Z" fill="#8fa88c" opacity=".55"/>
    ${o.building === false ? '' : `<rect x="${o.bx || 40}" y="${gy - 112}" width="${o.bw || 320}" height="112" fill="url(#${g}bd)"/><rect x="${o.bx || 40}" y="${gy - 116}" width="${o.bw || 320}" height="6" fill="#bfae94"/>
    ${[...Array(Math.floor((o.bw || 320) / 40)).keys()].map(i => [0, 1].map(r => `<rect x="${(o.bx || 40) + 12 + i * 40}" y="${gy - 100 + r * 44}" width="22" height="26" fill="#a9c1cc"/><path d="M${(o.bx || 40) + 23 + i * 40} ${gy - 100 + r * 44} v26" stroke="#e7dccb" stroke-width="1.4"/>`).join('')).join('')}`}
    <path d="M0 ${gy} H400 V250 H0 Z" fill="url(#${g}gd)"/>${[gy + 18, gy + 44, gy + 72].map(y => `<path d="M0 ${y} H400" stroke="#b39c78" stroke-opacity=".35"/>`).join('')}
    ${o.flags === false ? '' : `<path d="M0 10 Q100 28 200 12 T400 14" fill="none" stroke="#6b5a4a" stroke-width="1"/>${[...Array(16).keys()].map(i => { const x = 12 + i * 25, y = 14 + Math.sin(i * .8) * 4 + (i % 8 < 4 ? i % 4 * 2 : (8 - i % 8) * 2); return `<path d="M${x - 6} ${dsF(y)} l6 11 l6 -11 z" fill="${['#c9675c', '#d9b24a', '#5f8fb4', '#6f9a6a'][i % 4]}"/>`; }).join('')}`}
    <rect width="400" height="250" fill="url(#${g}sn)" pointer-events="none"/>`;
}
// 회의실 탁자 (앞에서 본 긴 탁자)
const dsTable = (x0, x1, y) => `<g><rect x="${x0}" y="${y}" width="${x1 - x0}" height="9" rx="2" fill="#a98562"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="2.4" fill="#c4a27c"/><rect x="${x0 + 6}" y="${y + 9}" width="${x1 - x0 - 12}" height="30" fill="#8a6a4e"/><path d="M${x0 + 6} ${y + 24} H${x1 - 6}" stroke="#6f523c" stroke-opacity=".5"/></g>`;
// SVG 안 그림을 눌러도 숨은 버튼이 눌리게 (키보드: Tab 으로 가서 Enter, Space)
function dsTapTo(svg, P, attr, sel) {
  let down = null;
  const hit = e => { const g = e.target.closest && e.target.closest(`[${attr}]`); return g ? g.getAttribute(attr) : null; };
  const go = v => { const b = P.querySelector(sel(v)); if (b && !b.disabled) b.click(); };
  svg.addEventListener('pointerdown', e => { down = hit(e); });
  svg.addEventListener('click', e => { const v = hit(e) || down; down = null; if (v) go(v); });
  svg.addEventListener('keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const v = hit(e); if (v) { e.preventDefault(); go(v); } });
}

// ======== 스테이지 1. 말 ========

// ---- 1-1. 회의실 말 고치기: 준비위원회 탁자. 말한 사람 말풍선 속 낱말을 눌러 바꿔요 ----
function dsWordsFrame(el, left) {
  const g = 'dsw';
  const F = gpFrame(el, `<g class="pv-world">${PV.room({ cab: false, board: true, boardText: '', window: true })}
      <g><rect x="150" y="66" width="100" height="16" rx="2" fill="#f1ead9"/>${dsT(200, 77.4, '모두의 축제 준비위원회', { s: 6.6, c: '#3b2c20', w: 800 })}</g>
      <g class="dsw-back"></g>${dsTable(130, 352, 176)}<g class="dsw-front"></g><g class="dsw-bub"></g></g>`, left, 'ds-words');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '준비위원회 회의실. 긴 탁자에 서윤, 도현, 하린이가 앉아 있고, 한 친구가 일어나 말해요');
  const P = gpPanel(F, `<div class="rp-sr"><div id="sp"></div><div id="bub"></div></div><div class="dsw-reps" id="rep"></div>`, 'dsw-pn');
  const SPK = [DSV.kids[0], DSV.kids[1], DSV.minj, DSV.kids[2], DSV.kids[3]];
  const spk = PV.actor({ x: 352, y: 246, s: .86, flip: true, pose: 'point', look: SPK[0] });
  const har = PV.actor({ x: 222, y: 204, s: .62, pose: Object.assign({}, PV.POSE.sit, { head: 6 }), look: DSV.har });
  const doh = PV.actor({ x: 280, y: 204, s: .62, pose: Object.assign({}, PV.POSE.sit, { head: 10 }), flip: true, look: DSV.doh });
  let who = -1, seen = '', last = 0, fixT = 0;
  const words = () => [...P.querySelectorAll('.d-word')].map(b => ({ t: b.textContent, k: b.dataset.k, found: b.classList.contains('found'), nope: b.classList.contains('nope'), fixed: b.classList.contains('fixedw'), dis: b.disabled }));
  const bub = () => {
    const W = words(); if (!W.length) return '';
    const S = 9.6, gap = 6, ws = W.map(w => [...w.t].length * S * .98 + 14), tot = ws.reduce((a, b) => a + b, 0) + gap * (W.length - 1);
    const rows = tot > 280 ? 2 : 1, per = Math.ceil(W.length / rows);
    let out = '', y0 = rows === 2 ? 30 : 38, bw = 0;
    const lines = [...Array(rows).keys()].map(r => W.slice(r * per, r * per + per).map((w, i) => ({ w, wd: ws[r * per + i] })));
    lines.forEach(L => { bw = Math.max(bw, L.reduce((a, b) => a + b.wd, 0) + gap * (L.length - 1)); });
    const bx = 200 - bw / 2 - 12, bh = rows * 26 + 14;
    out += `<path d="M${dsF(bx + 10)} ${y0 - 14} H${dsF(bx + bw + 14)} Q${dsF(bx + bw + 24)} ${y0 - 14} ${dsF(bx + bw + 24)} ${y0 - 4} V${dsF(y0 - 14 + bh - 10)} Q${dsF(bx + bw + 24)} ${dsF(y0 - 14 + bh)} ${dsF(bx + bw + 14)} ${dsF(y0 - 14 + bh)} H${dsF(bx + bw - 16)} L${dsF(bx + bw + 4)} ${dsF(y0 + bh + 6)} L${dsF(bx + bw - 30)} ${dsF(y0 - 14 + bh)} H${dsF(bx + 10)} Q${dsF(bx)} ${dsF(y0 - 14 + bh)} ${dsF(bx)} ${dsF(y0 - 14 + bh - 10)} V${y0 - 4} Q${dsF(bx)} ${y0 - 14} ${dsF(bx + 10)} ${y0 - 14} Z" fill="#fbfaf7"/>`;
    lines.forEach((L, r) => {
      let x = 200 - (L.reduce((a, b) => a + b.wd, 0) + gap * (L.length - 1)) / 2;
      L.forEach(({ w, wd }) => {
        const y = y0 + r * 26, cx = x + wd / 2;
        const fill = w.fixed ? '#e6f1e8' : w.found ? '#f7e3df' : w.nope ? '#efede8' : '#f3efe6', col = w.fixed ? '#24523a' : w.found ? '#a33a2e' : w.nope ? '#9a958c' : '#23262c';
        const tap = !w.dis && !w.fixed;
        out += `<g${tap ? ` data-wk="${w.k}" role="button" tabindex="0" aria-label="${esc(w.t)} 누르기" class="dsw-w"` : ''}><rect x="${dsF(x)}" y="${y - 12}" width="${dsF(wd)}" height="21" rx="4" fill="${fill}"${tap ? ' stroke="#b9b1a2" stroke-dasharray="2 2"' : ''}/>${dsT(cx, y + 3, w.t, { s: S, c: col, w: w.found || w.fixed ? 800 : 700 })}${w.found && !w.fixed ? `<path d="M${dsF(x + 6)} ${y - 1} H${dsF(x + wd - 6)}" stroke="#a33a2e" stroke-width="1.4"/>` : ''}</g>`;
        x += wd + gap;
      });
    });
    return out;
  };
  const sync = () => {
    const sp = P.querySelector('#sp').innerHTML, W = words(), k = sp.length + '|' + W.map(w => w.t + w.found + w.nope + w.fixed).join(',');
    if (k === seen) return;
    const prevSp = seen.split('|')[0]; seen = k;
    if (String(sp.length) !== prevSp || !W.some(w => w.found)) { if (!W.some(w => w.found || w.fixed)) { who = (who + 1) % SPK.length; spk.look = SPK[who]; spk.pose = 'point'; har.pose = Object.assign({}, PV.POSE.sit, { head: 6 }); doh.pose = Object.assign({}, PV.POSE.sit, { head: 10 }); } }
    if (W.some(w => w.fixed)) { spk.pose = 'idle'; har.pose = Object.assign({}, PV.POSE.sit, { head: -4, nh: [30, -70] }); fixT = performance.now(); }
    else if (W.some(w => w.found)) { spk.pose = Object.assign({}, PV.POSE.think, { head: 14 }); har.pose = Object.assign({}, PV.POSE.sit, { head: 18, tilt: 10 }); }
    $('.dsw-bub').innerHTML = bub();
  };
  dsTapTo(svg, P, 'data-wk', k => `.d-word[data-k="${k}"]`);
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'disabled'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    [spk, har, doh].forEach(a => PV.stepActor(a, dt));
    const nod = fixT && performance.now() - fixT < 900 ? Math.sin((performance.now() - fixT) / 90) * 5 : 0;
    if (nod) doh.pose = Object.assign({}, PV.POSE.sit, { head: 10 + nod });
    $('.dsw-back').innerHTML = PV.drawActor(har, t) + PV.drawActor(doh, t) + dsAid(har.x, har.y, har.s, false)
      + rpP(Object.assign({}, PV.POSE.sit, { head: 4 }), { x: 166, y: 204, scale: .62, ...DSV.kids[4] });
    $('.dsw-front').innerHTML = dsChair(Object.assign({}, DS_SIT, { head: 4 }), { x: 104, y: 232, scale: .72, ...DSV.seo }) + PV.drawActor(spk, t) + `<g transform="translate(236 178)"><rect x="-12" y="-6" width="24" height="6" rx="1" fill="#fbfaf6" transform="rotate(-5)"/><rect x="18" y="-8" width="16" height="8" rx="1" fill="#f4e7b8"/></g>`;
  });
  return F;
}

// ---- 1-2. 쉬운 안내문: 벽에 붙인 안내문 초안. 카드를 고르고 줄을 누르면 글이 바뀌고, 꾸미기를 켜면 안내문 모습이 바뀌어요 ----
function dsPosterFrame(el, lines, inner, left) {
  const g = 'dsp', X0 = 92, X1 = 308, Y0 = 12, N = lines.length, RH = Math.min(30, 170 / N), RY = 44;
  const F = gpFrame(el, `<g class="pv-world">${PV.room({ cab: false, board: false, window: true, door: false })}
      <g class="dsp-paper"></g><g class="dsp-me"></g></g>`, left, 'ds-poster');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '회의실 벽에 붙은 축제 안내문 초안. 어려운 줄을 쉬운 글로 바꾸고 읽기 쉽게 꾸며요');
  const P = gpPanel(F, `<div class="rp-sr">${inner.pp}</div>${inner.tr}`, 'dsp-pn');
  P.addEventListener('pointerdown', e => { if (e.target.closest('.dq-card')) e.stopPropagation(); }, true);
  const me = PV.actor({ x: 344, y: 246, s: .86, flip: true, pose: 'idle', look: DSV.me });
  const doh = { x: 56, y: 246, s: .82 };
  let seen = '', last = 0;
  const ICON = { time: 'clock', rain: 'rain', coupon: 'tick', lift: 'lift', ask: 'ask', sign: 'sign', rest: 'rest', seat: 'wc' };
  const ico = (k, x, y) => {
    const c = '#46627a';
    return `<g transform="translate(${dsF(x)} ${dsF(y)})">${{
      clock: `<circle r="6" fill="#fff" stroke="${c}" stroke-width="1.4"/><path d="M0 -3.6 V0 L2.6 1.6" stroke="${c}" stroke-width="1.2" fill="none"/>`,
      rain: `<path d="M-6 0 Q0 -8 6 0 Z" fill="${c}"/><path d="M0 0 V5 q0 2 -2 2" stroke="${c}" stroke-width="1.2" fill="none"/>`,
      tick: `<rect x="-6" y="-4" width="12" height="8" rx="1.4" fill="#f4e7b8" stroke="#b08a4e"/><path d="M-2 -4 V4" stroke="#b08a4e" stroke-dasharray="1.4 1.2"/>`,
      lift: `<rect x="-5" y="-6" width="10" height="12" rx="1" fill="#fff" stroke="${c}" stroke-width="1.2"/><path d="M-2.4 -1 L0 -3.6 L2.4 -1 M-2.4 1 L0 3.6 L2.4 1" stroke="${c}" stroke-width="1.1" fill="none"/>`,
      ask: `<circle r="6" fill="#fff" stroke="${c}" stroke-width="1.4"/>${dsT(0, 3, '?', { s: 8, c, w: 800 })}`,
      sign: `<path d="M-5 4 V-3 q0 -2 2 -2 q2 0 2 2 V-5 q0 -2 2 -2 q2 0 2 2 V1 q2 -2 3 0 L2 6 H-3 Z" fill="#e8c9a6" stroke="#8a6a4e" stroke-width=".8"/>`,
      rest: `<path d="M-6 4 H6 M-5 4 V-1 H5 V4 M-5 -1 Q0 -7 5 -1" stroke="${c}" stroke-width="1.3" fill="none"/>`,
      wc: `<circle cx="1" cy="1.6" r="4.2" fill="none" stroke="${c}" stroke-width="1.3"/><circle cx="-1" cy="-6" r="1.6" fill="${c}"/><path d="M-1 -4 V0 H3 L4 4" stroke="${c}" stroke-width="1.3" fill="none"/>`,
    }[k] || ''}</g>`;
  };
  const paper = () => {
    const pp = P.querySelector('#pp'), on = k => pp && pp.classList.contains('f-' + k), sel = P.querySelector('.dq-card.dq-sel');
    const big = on('big'), pic = on('pic'), bold = on('bold'), more = on('more'), eng = on('eng'), gray = on('gray'), br = on('braille');
    const rows = [...P.querySelectorAll('.dq-line')].map((b, i) => {
      const y = RY + i * RH, fixed = b.classList.contains('fixed'), shake = b.classList.contains('dq-shake'), easy = b.querySelector('span').textContent, hard = b.querySelector('s').textContent;
      const s = fixed ? (big ? 9.4 : 8.2) : 7.6, tx = fixed ? easy : hard, L = rpWrap(tx, big ? 19 : 23).slice(0, 2), col = gray ? '#a6a49e' : fixed ? '#1f2a36' : '#4b5058';
      const xl = X0 + (pic && fixed ? 26 : 14), dx = shake ? 2 : 0;
      return `<g${fixed ? '' : ` data-ln="${b.dataset.l}" role="button" tabindex="0" aria-label="${esc(hard)} 줄에 붙이기" class="dsp-ln"`} transform="translate(${dx} 0)">
        <rect x="${X0 + 6}" y="${dsF(y - 2)}" width="${X1 - X0 - 12}" height="${dsF(RH - 3)}" rx="3" fill="${fixed ? '#eef5ef' : sel ? '#f6efdc' : '#fff'}" ${fixed ? '' : sel ? 'stroke="#b08a4e" stroke-dasharray="3 2"' : 'stroke="#e6e0d4"'}/>
        ${pic && fixed ? ico(ICON[b.dataset.l], X0 + 16, y + RH / 2 - 2) : ''}
        ${L.map((l, j) => dsT(xl, dsF(y + (L.length === 1 ? RH / 2 + s * .34 - 1 : 9 + j * (s + 2.6))), l, { s, c: col, w: fixed && bold && j === 0 ? 800 : fixed ? 600 : 500, a: 'start' })).join('')}
        ${fixed ? `<circle cx="${X1 - 14}" cy="${dsF(y + RH / 2 - 1.5)}" r="4.6" fill="#2f6b47"/>${dsT(X1 - 14, dsF(y + RH / 2 + 1), '✓', { s: 6.4, c: '#fff', w: 800 })}` : ''}</g>`;
    }).join('');
    const foot = RY + N * RH + 4;
    return `<g transform="rotate(-1 200 130)"><rect x="${X0 + 4}" y="${Y0 + 5}" width="${X1 - X0}" height="232" rx="2" fill="#1f160e" opacity=".2"/><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="232" rx="2" fill="#fbfaf6"/>
      <rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="24" fill="#4f7f76"/>${dsT(200, Y0 + 16, eng ? 'ALL FES 안내 (D-21)' : '모두의 축제 안내문', { s: big ? 11 : 9.6, c: '#fff', w: 800 })}
      ${rows}
      ${more ? [...Array(5).keys()].map(i => dsT(X0 + 12, foot + 6 + i * 5, '※ 세부 사항은 추후 공지 예정이며 변경될 수 있으니 참고 바랍니다 ※ 문의 사항은', { s: 3.8, c: '#a09a90', a: 'start' })).join('') : ''}
      ${br ? `<g transform="translate(${X0 + 12} ${Y0 + 212})"><rect width="92" height="14" rx="2" fill="#efe9dc"/>${[...Array(12).keys()].map(i => [0, 1, 2].map(r => (i * 7 + r * 3) % 5 < 3 ? `<circle cx="${6 + i * 7 + (r % 2) * 2.4}" cy="${4 + r * 3}" r="1" fill="#8a7a62"/>` : '').join('')).join('')}</g>
        <g transform="translate(${X1 - 40} ${Y0 + 212})"><rect width="28" height="14" rx="3" fill="#2f3a40"/><path d="M7 5 h3 l4 -3 v10 l-4 -3 h-3 z" fill="#f1ead9"/><path d="M17 4 q3 3 0 6 M20 2 q5 5 0 10" stroke="#f1ead9" stroke-width="1" fill="none"/></g>` : ''}
      ${dsT(X1 - 14, Y0 + 228, '가상중학교 학생회', { s: 5.6, c: '#8a8f96', a: 'end' })}</g>`;
  };
  const sync = () => {
    const k = [...P.querySelectorAll('.dq-line,.dq-card,.dq-fmt')].map(b => b.className + b.disabled + (b.getAttribute('aria-pressed') || '')).join('|') + (P.querySelector('#pp') || {}).className;
    if (k === seen) return; seen = k;
    $('.dsp-paper').innerHTML = paper();
    const sel = P.querySelector('.dq-card.dq-sel');
    me.pose = sel ? PV.reachTo('stand', me, X1 - 6, 120) : P.querySelectorAll('.dq-line.fixed').length === N ? 'arms' : 'idle';
  };
  dsTapTo(svg, P, 'data-ln', l => `.dq-line[data-l="${l}"]`);
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'disabled', 'aria-pressed'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    PV.stepActor(me, dt);
    $('.dsp-me').innerHTML = PV.drawActor(me, t) + rpP(Object.assign({}, PV.POSE.idle, { head: -8 }), { x: doh.x, y: doh.y, scale: doh.s, ...DSV.har }) + dsAid(doh.x, doh.y, doh.s, false);
  });
  sync();
  return F;
}

// ======== 스테이지 2. 길 ========

// ---- 2-1. 축제장 돋보기: 운동장 축제장. 계단뿐인 무대 앞에 서윤이, 점자블록 위 자전거 앞에 도현이가 있어요 ----
function dsHuntRound() {
  const g = 'dsh';
  const seat = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-6" y="-14" width="12" height="3" rx="1" fill="#c9852c"/><rect x="-6" y="-24" width="3" height="12" rx="1" fill="#b57628"/><path d="M-5 -11 V0 M5 -11 V0" stroke="#6d737b" stroke-width="1.4"/></g>`;
  const O = [
    { id: 'stair', x: 14, y: 70, w: 128, h: 100, label: '공연 무대와 계단', art: `<g>
      <rect x="28" y="76" width="112" height="20" rx="2" fill="#4f7f76"/>${dsT(84, 90, '축제 무대', { s: 9.4, c: '#fff', w: 800 })}
      <path d="M30 96 V112 M138 96 V112" stroke="#6d737b" stroke-width="2"/><rect x="30" y="112" width="110" height="8" fill="#b89672"/><rect x="30" y="120" width="110" height="48" fill="#8a6a4e"/><path d="M30 134 H140 M30 150 H140" stroke="#6f523c" stroke-opacity=".5"/>
      <path d="M14 168 H22 V156 H26 V144 H30 V132" fill="none" stroke="#6b5a4a" stroke-width="1"/><path d="M14 168 V156 H22 V144 H26 V132 H30 V168 Z" fill="#b5a28a"/><path d="M14 156 H22 M22 144 H26 M26 132 H30" stroke="#e2d6c4" stroke-width="1.6"/>
      ${rpP(Object.assign({}, PV.POSE.cheer, { nh: [20, -170], fh: [30, -120] }), { x: 126, y: 112, scale: .44, ...DSV.kids[4] })}</g>` },
    { id: 'seat', x: 150, y: 100, w: 106, h: 66, label: '관람석 의자', art: `<g>${dsT(203, 108, '관람석', { s: 7, c: '#4b4238', w: 800 })}
      ${[0, 1, 2].map(r => [0, 1, 2, 3, 4, 5].map(c => seat(162 + c * 16 + r * 2, 130 + r * 16, .9 + r * .08)).join('')).join('')}</g>` },
    { id: 'small', x: 262, y: 28, w: 64, h: 62, label: '작은 글씨 안내판', art: `<g><path d="M280 90 V74 M308 90 V74" stroke="#6d737b" stroke-width="2"/><rect x="264" y="30" width="60" height="46" rx="2" fill="#fbfaf6" stroke="#8a7a62" stroke-width="1"/>
      ${dsT(294, 40, '공연 순서', { s: 6.4, w: 800 })}${['1 밴드 2 댄스 3 합창', '4 마술 5 연극 6 사물놀이', '7 시상 8 마무리 ※ 순서 변동'].map((l, i) => dsT(294, 50 + i * 7, l, { s: 3.6, c: '#6b6f76' })).join('')}</g>` },
    { id: 'sound', x: 334, y: 26, w: 60, h: 70, label: '안내 방송 스피커와 화면', art: `<g><rect x="338" y="30" width="52" height="32" rx="2" fill="#23272e"/><rect x="341" y="33" width="46" height="26" fill="#2f3a44"/>${dsT(364, 49, '자막 없음', { s: 6, c: '#8d99a6' })}
      <path d="M364 62 V72" stroke="#6d737b" stroke-width="2"/><path d="M350 74 h10 l9 -7 v24 l-9 -7 h-10 z" fill="#5d646e"/><path d="M374 74 q6 5 0 10 M379 70 q10 9 0 18" stroke="#5d646e" stroke-width="1.6" fill="none"/></g>` },
    { id: 'food', x: 264, y: 112, w: 72, h: 56, label: '먹거리 부스', art: `<g><path d="M262 124 L270 112 H330 L338 124 Z" fill="#c9675c"/>${[0, 1, 2].map(i => `<path d="M${276 + i * 20} 112 l-4 12 h8 z" fill="#fbfaf6" opacity=".8"/>`).join('')}<path d="M268 124 V164 M332 124 V164" stroke="#8a6a4e" stroke-width="2"/><rect x="266" y="146" width="68" height="20" fill="#a98562"/>${dsT(300, 159, '떡꼬치 · 주스', { s: 6.6, c: '#fff', w: 700 })}</g>` },
    { id: 'balloon', x: 344, y: 104, w: 48, h: 64, label: '풍선', art: `<g><path d="M360 134 Q358 150 362 168 M378 130 Q380 150 376 168" stroke="#6d737b" stroke-width=".8" fill="none"/><ellipse cx="360" cy="122" rx="10" ry="13" fill="#d9776c"/><ellipse cx="378" cy="118" rx="10" ry="13" fill="#6f9ec4"/><ellipse cx="356" cy="117" rx="3" ry="4" fill="#fff" opacity=".35"/><ellipse cx="374" cy="113" rx="3" ry="4" fill="#fff" opacity=".35"/></g>` },
    { id: 'tree', x: 40, y: 176, w: 66, h: 66, label: '나무', art: `<g><ellipse cx="73" cy="240" rx="22" ry="4" fill="#000" opacity=".14"/><path d="M70 240 V206 M76 240 V206" stroke="#6a4f3a" stroke-width="4"/><circle cx="73" cy="196" r="22" fill="#6f9a6a"/><circle cx="62" cy="190" r="12" fill="#86b07e"/><circle cx="86" cy="200" r="11" fill="#5d8758"/></g>` },
    { id: 'block', x: 150, y: 186, w: 104, h: 60, label: '점자블록 위 자전거', art: `<g><path d="M0 226 H400" stroke="none"/><rect x="0" y="220" width="400" height="12" fill="#d9b24a"/>${[...Array(40).keys()].map(i => `<path d="M${4 + i * 10} 223 v6" stroke="#b8912e" stroke-width="1.6"/>`).join('')}
      <g transform="translate(202 226)"><circle cx="-22" cy="-10" r="13" fill="none" stroke="#2f343b" stroke-width="2.6"/><circle cx="22" cy="-10" r="13" fill="none" stroke="#2f343b" stroke-width="2.6"/><path d="M-22 -10 L-6 -30 H14 L22 -10 M-6 -30 L-10 -38 H-18 M12 -30 L16 -38" stroke="#a33a2e" stroke-width="2.6" fill="none" stroke-linejoin="round"/><path d="M-6 -30 L2 -10 L-22 -10" stroke="#a33a2e" stroke-width="2.2" fill="none"/></g></g>` },
  ];
  const art = `${dsFest(g, { gy: 168, bx: 160, bw: 240 })}${O.filter(o => o.id === 'block').map(o => o.art).join('')}${O.filter(o => o.id !== 'block').map(o => o.art).join('')}
    ${dsChair(Object.assign({}, DS_SIT, { head: -16, tilt: -2 }), { x: 122, y: 204, scale: .6, flip: true, ...DSV.seo })}
    ${dsCanePerson({ x: 262, y: 246, scale: .66, flip: true, ...DSV.doh })}`;
  const scene = `<svg viewBox="0 0 400 250" class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice" role="img" aria-label="학교 축제장. 계단뿐인 무대 앞에 휠체어를 탄 서윤이가, 점자블록 위 자전거 앞에 흰지팡이를 든 도현이가 있어요">${art}</svg>`.replace(/<text /g, '<text data-fit="1" ');
  const spots = O.map(o => ({ id: o.id, x: +(o.x / 4).toFixed(2), y: +(o.y / 2.5).toFixed(2), w: +(o.w / 4).toFixed(2), h: +(o.h / 2.5).toFixed(2), label: o.label }));
  return { scene, spots };
}

// ---- 2-2. 배치도: 운동장을 비스듬히 본 축제장. 도구를 놓으면 그 자리가 바뀌고, 다 고치면 셋이 한 바퀴 돌아요 ----
const DS_SPOT = { stage: [78, 112, .9], hall2: [200, 74, .78], screen: [322, 112, .9], gate: [70, 212, 1.02], seat: [200, 160, .94], rest: [330, 204, 1], booth: [200, 238, 1.04] };
function dsVig(id, fixed, t) {
  const W = '#a98562', F = '#8a6a4e', ok = fixed;
  const V = {
    stage: () => `<rect x="-40" y="-20" width="56" height="5" fill="#b89672"/><rect x="-40" y="-15" width="56" height="15" fill="${F}"/><rect x="-38" y="-38" width="52" height="12" rx="1.5" fill="#4f7f76"/>${dsT(-12, -29, '무대', { s: 6.4, c: '#fff', w: 800 })}
      ${ok ? `<path d="M16 -20 L76 0 H60 L16 -14 Z" fill="#aeb3b8"/><path d="M16 -20 L76 0" stroke="#d9b24a" stroke-width="2"/><path d="M30 -15 V-25 M50 -8 V-18 M70 -2 V-12 M28 -25 L72 -11" stroke="#8d949c" stroke-width="1.4"/>` : `<path d="M16 0 V-5 H21 V-10 H26 V-15 H16 Z" fill="#b5a28a"/><path d="M16 -5 H21 M21 -10 H26" stroke="#e2d6c4" stroke-width="1.4"/>`}`,
    hall2: () => `<rect x="-34" y="-56" width="68" height="56" fill="#e0d4c0"/><path d="M-34 -28 H34" stroke="#bfae94" stroke-width="2"/><rect x="-26" y="-50" width="14" height="16" fill="#a9c1cc"/><rect x="12" y="-50" width="14" height="16" fill="#a9c1cc"/>${dsT(0, -38, '2층 체험관', { s: 5.6, c: '#3b2c20', w: 800 })}
      ${ok ? `<rect x="-10" y="-24" width="20" height="24" fill="#c9ced4"/><path d="M0 -24 V0" stroke="#9aa3ad"/><rect x="12" y="-22" width="16" height="10" rx="1" fill="#2f6b47"/>${dsT(20, -14.6, '승강기', { s: 4.2, c: '#fff', w: 700 })}` : `<path d="M-30 0 V-6 H-24 V-12 H-18 V-18 H-12 V-24" fill="none" stroke="#8a7a62" stroke-width="2"/><rect x="4" y="-20" width="26" height="9" rx="1" fill="#fbfaf6"/>${dsT(17, -13.8, '계단으로', { s: 4.4, c: '#8a2f24', w: 700 })}`}`,
    screen: () => `<rect x="-32" y="-52" width="64" height="38" rx="2" fill="#23272e"/><rect x="-29" y="-49" width="58" height="32" fill="${ok ? '#2f3a44' : '#2a3038'}"/>
      ${ok ? `<rect x="-24" y="-28" width="48" height="8" fill="#000" opacity=".5"/>${dsT(0, -22, '3시: 합창 시작해요', { s: 5, c: '#f2d06b', w: 700 })}` : dsT(0, -31, '(소리로만)', { s: 5.4, c: '#7d8894' })}
      <path d="M0 -14 V0" stroke="#6d737b" stroke-width="2"/><path d="M26 -10 h6 l6 -5 v16 l-6 -5 h-6 z" fill="#5d646e"/>${ok ? '' : `<path d="M42 -12 q4 4 0 8 M46 -15 q8 7 0 14" stroke="#5d646e" stroke-width="1.3" fill="none"/>`}`,
    gate: () => `<rect x="-42" y="-44" width="8" height="44" fill="#9aa3ad"/><rect x="34" y="-44" width="8" height="44" fill="#9aa3ad"/><path d="M-42 -44 H42" stroke="#6f9a6a" stroke-width="6"/>${dsT(0, -49, '정문', { s: 5.6, c: '#3b2c20', w: 800 })}
      <path d="M-26 0 L-8 -40 H8 L26 0 Z" fill="#cdbfa6"/>${ok ? `<path d="M-2 0 L0 -40 L2 0 Z" fill="#d9b24a"/><path d="M-6 0 L-1 -40 M6 0 L1 -40" stroke="#d9b24a" stroke-width="2"/>` : `<path d="M-6 0 L-3 -14 M6 0 L3 -14 M-1.6 -28 L-1 -40 M1.6 -28 L1 -40" stroke="#d9b24a" stroke-width="3"/>`}`,
    seat: () => `${[0, 1].map(r => [...Array(7).keys()].map(c => ok && r === 1 && (c === 3 || c === 4) ? '' : `<g transform="translate(${-36 + c * 12 + r * 2} ${-20 + r * 14})"><rect x="-4.6" y="-10" width="9" height="2.4" fill="#c9852c"/><rect x="-4.6" y="-18" width="2.4" height="9" fill="#b57628"/><path d="M-4 -8 V0 M4 -8 V0" stroke="#6d737b" stroke-width="1.2"/></g>`).join('')).join('')}
      ${ok ? `<g transform="translate(7 -8)"><rect x="-11" y="-9" width="22" height="16" rx="2" fill="#46627a"/><circle cx="1" cy="1" r="4.4" fill="none" stroke="#fff" stroke-width="1.3"/><circle cx="-1" cy="-5" r="1.5" fill="#fff"/><path d="M-1 -3 V1 H3 L4 4" stroke="#fff" stroke-width="1.3" fill="none"/></g>` : ''}${dsT(0, -38, '관람석', { s: 5.6, c: '#3b2c20', w: 800 })}`,
    rest: () => ok ? `<path d="M-30 0 L0 -40 L30 0 Z" fill="#6f9a6a"/><path d="M0 -40 V0" stroke="#4f7a4c"/><path d="M-8 0 Q0 -14 8 0 Z" fill="#3f5a3c"/>${dsT(0, -44, '조용한 쉼터', { s: 5.6, c: '#24523a', w: 800 })}`
      : `${[-18, 0, 18].map((x, i) => rpP(PV.POSE.cheer, { x, y: 0, scale: .22, ...DSV.kids[i] })).join('')}${t == null ? '' : [0, 1, 2].map(i => `<path d="M${-34 + i * 4} ${-30 - i * 2} q${-6} ${8} 0 16 M${34 - i * 4} ${-30 - i * 2} q6 8 0 16" stroke="#c9675c" stroke-width="1.3" fill="none" opacity="${dsF(.5 + .5 * Math.sin(t * 8 + i))}"/>`).join('')}${dsT(0, -44, '시끄러운 한가운데', { s: 5.2, c: '#8a2f24', w: 700 })}`,
    booth: () => `<path d="M-34 -42 L-28 -50 H28 L34 -42 Z" fill="#c9675c"/><path d="M-30 -42 V0 M30 -42 V0" stroke="#8a6a4e" stroke-width="2"/>${ok ? `<rect x="-30" y="-26" width="28" height="26" fill="${W}"/><rect x="-2" y="-14" width="32" height="14" fill="#b89672"/><path d="M-2 -14 V0" stroke="#6f523c"/>` : `<rect x="-30" y="-26" width="60" height="26" fill="${W}"/>`}${dsT(0, -31, '먹거리', { s: 5.6, c: '#fff', w: 800 })}`,
  };
  return (V[id] || (() => ''))();
}
function dsBuildFrame(el, SP, inner, left) {
  const g = 'dsb';
  const F = gpFrame(el, `<g class="pv-world">${dsFest(g, { gy: 76, bx: 110, bw: 180, flags: true })}
      <path d="M0 76 H400 V250 H0 Z" fill="#cdbb9b" opacity=".35"/><path d="M40 250 L160 80 M360 250 L240 80" stroke="#f2ece0" stroke-width="2" opacity=".5"/>
      <g class="dsb-spots"></g><g class="dsb-noise" pointer-events="none"></g><g class="dsb-walk"></g></g>`, left, 'ds-build');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '비스듬히 내려다본 학교 축제장. 무대, 관람석, 정문 길, 방송 화면처럼 고칠 곳이 흩어져 있어요');
  const P = gpPanel(F, `<div class="rp-sr">${inner.map}</div>${inner.box}`, 'dsb-pn');
  P.addEventListener('pointerdown', e => { if (e.target.closest('.dq-tool')) e.stopPropagation(); }, true);
  const trio = [
    PV.actor({ x: -30, y: 244, s: .52, wheel: true, pose: DS_SIT, look: DSV.seo, sp: 70 }),
    PV.actor({ x: -60, y: 246, s: .52, cane: true, pose: DS_CANE, look: DSV.doh, sp: 70 }),
    PV.actor({ x: -90, y: 246, s: .52, pose: 'idle', look: DSV.har, sp: 70 }),
  ];
  let seen = '', last = 0, okN = 0, shakeT = {};
  const draw = t => {
    const sel = P.querySelector('.dq-tool.dq-sel');
    return [...P.querySelectorAll('.dq-spot')].sort((a, b) => (DS_SPOT[a.dataset.s] || [0, 0])[1] - (DS_SPOT[b.dataset.s] || [0, 0])[1]).map(b => {
      const id = b.dataset.s, [x, y, s] = DS_SPOT[id] || [200, 150, .9], fixed = b.classList.contains('fixed'), good = b.classList.contains('dq-ok');
      if (b.classList.contains('dq-shake')) { b.classList.remove('dq-shake'); shakeT[id] = t; }
      const dx = shakeT[id] && t - shakeT[id] < .45 ? Math.sin((t - shakeT[id]) * 60) * 2.4 : 0;
      const nm = b.querySelector('b').textContent, put = b.querySelector('.dq-put').textContent;
      const tag = `<g transform="translate(0 12)"><rect x="${dsF(-[...nm].length * 3.6 - 6)}" y="-8" width="${dsF([...nm].length * 7.2 + 12)}" height="13" rx="3" fill="${fixed ? '#e4efe6' : '#fbfaf7'}"${!fixed && sel ? ' stroke="#b08a4e" stroke-dasharray="3 2"' : ''}/>${dsT(0, 1.6, nm, { s: 7, c: fixed ? '#24523a' : '#23262c', w: 700 })}</g>`;
      return `<g transform="translate(${dsF(x + dx)} ${y}) scale(${s})"${fixed ? '' : ` data-sp="${id}" role="button" tabindex="0" aria-label="${esc(nm)}: ${esc(b.querySelector('small').textContent)}" class="dsb-spot"`}>
        <ellipse cx="0" cy="1" rx="46" ry="6" fill="#000" opacity=".1"/>${dsVig(id, fixed, null)}${tag}
        ${fixed ? `<g transform="translate(36 -46)"><circle r="7" fill="#2f6b47"/>${dsT(0, 2.6, '✓', { s: 8, c: '#fff', w: 800 })}</g>${put ? `<g transform="translate(0 28)"><rect x="${dsF(-[...put].length * 3 - 5)}" y="-7" width="${dsF([...put].length * 6 + 10)}" height="11" rx="2" fill="#2f6b47"/>${dsT(0, 1.2, put, { s: 6, c: '#fff', w: 700 })}</g>` : ''}` : ''}
        ${good ? `<circle r="52" fill="none" stroke="#2f6b47" stroke-width="1.4" opacity=".5"/>` : ''}</g>`;
    }).join('');
  };
  const sync = () => {
    const bs = [...P.querySelectorAll('.dq-spot')], n = bs.filter(b => b.classList.contains('dq-ok')).length;
    if (n > okN) {
      const b = bs.filter(b => b.classList.contains('dq-ok'))[n - 1], [x, y, s] = DS_SPOT[b.dataset.s] || [200, 150, .9];
      trio.forEach((a, i) => Object.assign(a, { gx: x - 30 - i * 22, gy: Math.min(248, y + 22), gs: .4 + s * .16 }));
      okN = n;
    }
  };
  dsTapTo(svg, P, 'data-sp', s => `.dq-spot[data-s="${s}"]`);
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    const k = [...P.querySelectorAll('.dq-spot,.dq-tool')].map(b => b.className + b.textContent).join('|');
    if (k !== seen) { seen = k; $('.dsb-spots').innerHTML = draw(t); }
    const rs = P.querySelector('.dq-spot[data-s="rest"]:not(.fixed)'), [rx, ry, rsc] = DS_SPOT.rest;
    $('.dsb-noise').innerHTML = rs ? `<g transform="translate(${rx} ${ry}) scale(${rsc})">${[0, 1, 2].map(i => `<path d="M${-34 + i * 4} ${-30 - i * 2} q-6 8 0 16 M${34 - i * 4} ${-30 - i * 2} q6 8 0 16" stroke="#c9675c" stroke-width="1.3" fill="none" opacity="${dsF(.5 + .5 * Math.sin(t * 8 + i))}"/>`).join('')}</g>` : '';
    trio.forEach(a => PV.stepActor(a, dt));
    $('.dsb-walk').innerHTML = okN ? trio.slice().sort((p, q) => p.y - q.y).map(a => dsDrawA(a, t)).join('') : '';
  });
  return F;
}

// ---- 2-3. 장벽 치우기 배경: 동네 길. 가게, 점자블록, 저상버스 정류장 ----
function dsClearDeco() {
  const g = 'dsc';
  const shop = (x, w, c, nm) => `<rect x="${x}" y="58" width="${w}" height="110" fill="${c}"/><rect x="${x}" y="58" width="${w}" height="20" fill="#2f3a40"/>${dsT(x + w / 2, 72, nm, { s: 8, c: '#f1ead9', w: 800 })}<rect x="${x + 8}" y="88" width="${w - 16}" height="56" fill="#b9cdd6"/><path d="M${x + w / 2} 88 v56" stroke="#e7e0d2" stroke-width="2"/><rect x="${x + w / 2 - 10}" y="144" width="20" height="24" fill="#6b5a4a"/>`;
  return `<svg class="sh-deco ds-shd" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3d7e3"/><stop offset="1" stop-color="#eef1ea"/></linearGradient></defs>
    <rect width="400" height="250" fill="url(#${g}s)"/>${shop(0, 96, '#e2d6c2', '편의점')}${shop(104, 96, '#dccab0', '분식')}${shop(208, 96, '#d6c6b4', '영화관')}${shop(312, 88, '#e0d2bd', '약국')}
    <rect y="168" width="400" height="40" fill="#cfc6b6"/><rect y="186" width="400" height="9" fill="#d9b24a"/>${[...Array(40).keys()].map(i => `<path d="M${4 + i * 10} 188 v5" stroke="#b8912e" stroke-width="1.4"/>`).join('')}
    <rect y="208" width="400" height="42" fill="#6b6f74"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${250 + i * 24}" y="208" width="12" height="42" fill="#e9e6df" opacity=".85"/>`).join('')}
    ${dsChair(DS_SIT, { x: 60, y: 196, scale: .5, ...DSV.seo })}${dsCanePerson({ x: 160, y: 198, scale: .5, ...DSV.doh })}
    <rect width="400" height="250" fill="#f4efe6" opacity=".14"/></svg>`;
}

// ======== 스테이지 3. 규칙 ========

// ---- 3-1. 이어달리기 작전판: 운동장 트랙. 고른 규칙 카드가 트랙에 바로 보이고, 경기 시작이면 넷이 달려요 ----
function dsRelayFrame(el, trackHtml, cardsHtml, left) {
  const g = 'dsr', X0 = 70, X1 = 340, SX = k => 100 + k * 60, LY = k => 222 - k * 24, LS = k => .65 - k * .07;
  const F = gpFrame(el, `<g class="pv-world">${dsFest(g, { gy: 118, building: false, flags: true })}
      <g><path d="M0 92 H400 V118 H0 Z" fill="#9a8f82"/>${[0, 1, 2].map(r => `<path d="M0 ${96 + r * 7} H400" stroke="#b8ad9f" stroke-width="3"/>`).join('')}
        ${[...Array(18).keys()].map(i => rpP(i % 3 ? 'idle' : 'cheer', { x: 12 + i * 22, y: 104 + (i % 2) * 6, scale: .16, ...DSV.kids[i % 6] })).join('')}</g>
      <path d="M0 136 H400 V250 H0 Z" fill="#b5654f"/>${[0, 1, 2, 3, 4].map(k => `<path d="M0 ${138 + k * 24} H400" stroke="#f2ece0" stroke-width="${dsF(1 + k * .3)}" opacity=".8"/>`).join('')}
      ${[0, 1, 2, 3].map(k => `<path d="M${SX(k) - 20} ${234 - k * 24} L${SX(k) - 19} ${210 - k * 24}" stroke="#fbfaf6" stroke-width="3"/>`).join('')}${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<rect x="${X1 - 4 + (i % 2) * 4}" y="${136 + i * 12.7}" width="4" height="12.7" fill="${i % 2 ? '#23262c' : '#fbfaf6'}"/><rect x="${X1 + (i % 2 ? -4 : 4)}" y="${136 + i * 12.7}" width="4" height="12.7" fill="${i % 2 ? '#fbfaf6' : '#23262c'}"/>`).join('')}
      <g class="dsr-deco"></g><g class="dsr-run"></g><g class="dsr-fx"></g></g>`, left, 'ds-relay');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '운동장 이어달리기 트랙. 서윤, 도현, 하린, 내가 출발선에 있고, 고른 규칙 카드가 트랙에 나타나요');
  const P = gpPanel(F, `<div class="rp-sr">${trackHtml}</div>${cardsHtml}`, 'dsr-pn');
  const tr = P.querySelector('#tr');
  const seo = PV.actor({ x: SX(0), y: LY(0), s: LS(0), wheel: true, pose: DS_SIT, look: DSV.seo, sp: 120 });
  const doh = PV.actor({ x: SX(1), y: LY(1), s: LS(1), pose: 'idle', look: DSV.doh, sp: 120 });
  const gui = PV.actor({ x: SX(1) - 14, y: LY(1) + 4, s: LS(1), pose: 'idle', look: DSV.kids[3], sp: 120 });
  const har = PV.actor({ x: SX(2), y: LY(2), s: LS(2), pose: 'idle', look: DSV.har, sp: 120 });
  const me = PV.actor({ x: SX(3), y: LY(3), s: LS(3), pose: 'idle', look: DSV.me, sp: 120 });
  const starter = PV.actor({ x: 54, y: 238, s: .62, pose: 'idle', look: DSV.staff });
  let on = new Set(), running = false, runT = 0, last = 0, seen = '';
  const deco = () => {
    let s = '';
    if (on.has('len')) [[0, .45], [1, .62], [2, .38], [3, .55]].forEach(([k, u]) => { const x = SX(k) + (X1 - SX(k)) * u, y = LY(k) - 4; s += `<path d="M${dsF(x - 4)} ${y} L${dsF(x)} ${y - 10} L${dsF(x + 4)} ${y} Z" fill="#e58a3a"/>`; });
    if (on.has('touch')) [0, 1, 2, 3].forEach(k => { const x = SX(k) + (X1 - SX(k)) * .5, y = LY(k) - 18; s += `<g transform="translate(${x} ${y}) scale(${LS(k) * 1.6})"><path d="M-4 4 V-3 q0 -1.6 1.4 -1.6 q1.4 0 1.4 1.6 V-5 q0 -1.6 1.4 -1.6 q1.4 0 1.4 1.6 V0 q1.6 -1.6 2.6 0 L2 6 H-3 Z" fill="#f4e7b8" stroke="#b08a4e" stroke-width=".7"/></g>`; });
    if (on.has('win')) s += `<g transform="translate(${X1 + 18} ${LY(0) - 4})"><path d="M-6 -16 H6 V-10 Q6 -4 0 -4 Q-6 -4 -6 -10 Z" fill="#d9b24a"/><rect x="-1.4" y="-4" width="2.8" height="4" fill="#b8912e"/><rect x="-5" y="0" width="10" height="2.4" fill="#8a6a2e"/></g><g><rect x="${X1 - 22}" y="${LY(0) - 40}" width="52" height="13" rx="2" fill="#a33a2e"/>${dsT(X1 + 4, LY(0) - 31, '1등 미리 정함', { s: 6, c: '#fff', w: 700 })}</g>`;
    if (on.has('name')) s += `<g><rect x="230" y="74" width="120" height="15" rx="2" fill="#fbfaf6"/>${dsT(290, 84.6, '팀 이름: 반장 마음대로', { s: 6.8, c: '#8a2f24', w: 700 })}</g>`;
    if (on.has('try')) s += `<g><rect x="150" y="74" width="70" height="15" rx="2" fill="#e4efe6"/>${dsT(185, 84.6, '구간 바꿔 연습', { s: 6.6, c: '#24523a', w: 700 })}</g>`;
    return s;
  };
  const place = () => {
    const out = on.has('out');
    if (!running) {
      Object.assign(seo, out ? { x: 372, y: 128, s: .4, flip: true } : { x: SX(0), y: LY(0), s: LS(0), flip: false });
      seo.pose = out ? Object.assign({}, DS_SIT, { nh: [20, -118], fh: [16, -60] }) : DS_SIT;
    }
    starter.pose = on.has('sig') ? Object.assign({}, PV.POSE.wave, { nh: [24, -170] }) : Object.assign({}, PV.POSE.point, { nh: [30, -150] });
  };
  const sync = () => {
    on = new Set([...P.querySelectorAll('.d-rc')].filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.id));
    const k = [...on].sort().join(',') + tr.className;
    if (k === seen) return; seen = k;
    place(); $('.dsr-deco').innerHTML = deco();
    if (tr.classList.contains('run') && !running) {
      running = true; runT = performance.now() / 1000;
      const sp = k => 120 * (on.has('len') ? 1 : [.78, .9, 1, 1.12][k]);
      const END = 440;
      if (!on.has('out')) Object.assign(seo, { gx: END, sp: sp(0) });
      Object.assign(doh, { gx: END, sp: sp(1) }); Object.assign(gui, { gx: END - 14, sp: sp(1) });
      Object.assign(har, { gx: END, sp: sp(2), wait: on.has('sig') ? 0 : .35 }); Object.assign(me, { gx: END, sp: sp(3) });
    }
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, attributes: true, attributeFilter: ['aria-pressed', 'class'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    [seo, doh, gui, har, me, starter].forEach(a => PV.stepActor(a, dt));
    const tether = doh.op > .1 ? `<path d="M${dsF(gui.x + 10 * gui.s)} ${dsF(gui.y - 74 * gui.s)} Q${dsF((gui.x + doh.x) / 2)} ${dsF(doh.y - 60 * doh.s)} ${dsF(doh.x - 4 * doh.s)} ${dsF(doh.y - 76 * doh.s)}" stroke="#d9b24a" stroke-width="1.2" fill="none"/>` : '';
    const flag = on.has('sig') ? (() => { const hx = starter.x + 24 * starter.s, hy = starter.y - 170 * starter.s; return `<g><path d="M${dsF(hx)} ${dsF(hy + 4)} V${dsF(hy - 24)}" stroke="#6d737b" stroke-width="1.6"/><path d="M${dsF(hx)} ${dsF(hy - 24)} h18 l-3 6 l3 6 h-18 Z" fill="#2f6b47"/></g>`; })() : '';
    $('.dsr-run').innerHTML = PV.drawActor(starter, t) + flag + [seo, gui, doh, har, me].sort((p, q) => p.y - q.y).map(a => dsDrawA(a, t)).join('') + tether + dsAid(har.x, har.y, har.s, har.flip);
    const rt = running ? t - (runT - (performance.now() / 1000 - t)) : 0;
    $('.dsr-fx').innerHTML = running && !on.has('sig') && performance.now() / 1000 - runT < .8 ? `<g><rect x="40" y="80" width="44" height="18" rx="3" fill="#fbfaf6"/>${dsT(62, 93, '탕!', { s: 11, c: '#a33a2e', w: 800 })}</g>` : running && on.has('sig') && performance.now() / 1000 - runT < .8 ? `<g><rect x="40" y="80" width="44" height="18" rx="3" fill="#fbfaf6"/>${dsT(62, 93, '깃발!', { s: 10, c: '#2f6b47', w: 800 })}</g>` : '';
  });
  sync();
  return F;
}

// ---- 3-2. 모두의 보치아: 체육관 코트. 흰 표적공과 빨간 공이 코트 위로 굴러가요. 지안이 차례엔 홈통 방향과 높이가 장면에서 바로 바뀌어요 ----
function dsBocciaFrame(el, inner, left) {
  const g = 'dsbo', NY = 226, FY = 80, NX0 = 86, NX1 = 314, FX0 = 146, FX1 = 254;
  const at = (l, b) => { const d = Math.max(0, Math.min(1, b / 100)), y = NY - (NY - FY) * d, x0 = NX0 + (FX0 - NX0) * d, x1 = NX1 + (FX1 - NX1) * d; return [x0 + (x1 - x0) * (l / 100), y, 7.2 - d * 3.4]; };
  const F = gpFrame(el, `<defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6ddd0"/><stop offset="1" stop-color="#d6cbbb"/></linearGradient><linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b58a"/><stop offset="1" stop-color="#c49a6c"/></linearGradient>
      <radialGradient id="${g}b" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#e88a7e"/><stop offset="1" stop-color="#9c2f25"/></radialGradient><radialGradient id="${g}j" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cfcac0"/></radialGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#${g}w)"/>${[40, 120, 200, 280, 360].map(x => `<rect x="${x - 26}" y="14" width="52" height="40" fill="#c9d8df"/><path d="M${x} 14 V54 M${x - 26} 34 H${x + 26}" stroke="#a7a093" stroke-width="2"/>`).join('')}
      <rect x="150" y="58" width="100" height="14" rx="2" fill="#2f3a40"/>${dsT(200, 68, '모두의 보치아', { s: 7, c: '#f1ead9', w: 800 })}
      <path d="M0 76 H400 V250 H0 Z" fill="url(#${g}f)"/>${[96, 130, 170, 214].map(y => `<path d="M0 ${y} H400" stroke="#b58a5c" stroke-opacity=".35"/>`).join('')}
      <path d="M${NX0} ${NY} L${FX0} ${FY} H${FX1} L${NX1} ${NY} Z" fill="#cfa06e" stroke="#f4efe6" stroke-width="2"/>
      ${[1, 2, 3, 4].map(i => { const a = at(i * 20, 0), b = at(i * 20, 100); return `<path d="M${dsF(a[0])} ${NY} L${dsF(b[0])} ${FY}" stroke="#f4efe6" stroke-width="1" opacity=".55"/>`; }).join('')}
      <path d="M${NX0 + 6} ${NY - 12} H${NX1 - 6}" stroke="#f4efe6" stroke-width="1.4" stroke-dasharray="6 4"/>
      <g class="dsbo-balls"></g><g class="dsbo-ppl"></g><g class="dsbo-gauge"></g><g class="dsbo-fx"></g></g>`, left, 'ds-boc');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '체육관 보치아 코트. 흰 표적공을 향해 빨간 공을 굴려요. 지안이 차례에는 지안이가 홈통을 쓰고, 나는 코트를 등진 도우미가 돼요');
  const P = gpPanel(F, `<div class="rp-sr">${inner.court}</div>${inner.ctl}`, 'dsbo-pn');
  const ct = P.querySelector('#ct');
  const cur = new Map(); let last = 0;
  const pct = (e, k) => parseFloat(e.style[k]) || 0;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    const jk = P.querySelector('#jk'), [jx, jy, jr] = at(pct(jk, 'left'), pct(jk, 'bottom'));
    const balls = [...ct.querySelectorAll('.dq-ball')];
    balls.forEach(b => { const tb = pct(b, 'bottom'), c = cur.get(b); if (c == null) cur.set(b, 2); else cur.set(b, c + (tb - c) * Math.min(1, dt * 3.2)); });
    $('.dsbo-balls').innerHTML = `<ellipse cx="${dsF(jx)}" cy="${dsF(jy + jr * .7)}" rx="${dsF(jr)}" ry="${dsF(jr * .3)}" fill="#000" opacity=".2"/><circle cx="${dsF(jx)}" cy="${dsF(jy)}" r="${dsF(jr * .8)}" fill="url(#${g}j)"/>`
      + balls.map(b => { const [x, y, r] = at(pct(b, 'left'), cur.get(b) || 2), old = b.classList.contains('old'); return `<g opacity="${old ? .45 : 1}"><ellipse cx="${dsF(x)}" cy="${dsF(y + r * .7)}" rx="${dsF(r)}" ry="${dsF(r * .3)}" fill="#000" opacity=".2"/><circle cx="${dsF(x)}" cy="${dsF(y)}" r="${dsF(r)}" fill="url(#${g}b)"/></g>`; }).join('');
    const rd = P.querySelector('#rd'), rh = P.querySelector('#rh'), ramp = !!rd, back = !P.querySelector('#bk').hidden;
    const DIR = ['왼쪽으로 두 칸', '왼쪽으로 한 칸', '가운데', '오른쪽으로 한 칸', '오른쪽으로 두 칸'];
    let ppl = '';
    if (ramp) {
      const d = Math.max(0, DIR.indexOf(rd.textContent)), h = parseInt(rh.textContent, 10) || 3;
      const bx = 200 + (d - 2) * 16, by = 236, tx = 200 + (d - 2) * 7, ty = 200 - h * 5;
      ppl += dsChair(Object.assign({}, DS_SIT, { head: -8, nh: [40, -64], fh: [34, -60] }), { x: 146, y: 248, scale: .74, ...DSV.jian });
      ppl += `<g><path d="M${dsF(tx - 5)} ${dsF(ty)} L${dsF(bx - 7)} ${by} M${dsF(tx + 5)} ${dsF(ty)} L${dsF(bx + 7)} ${by}" stroke="#6d737b" stroke-width="3"/><path d="M${dsF(tx - 4)} ${dsF(ty)} L${dsF(bx - 6)} ${by} L${dsF(bx + 6)} ${by} L${dsF(tx + 4)} ${dsF(ty)} Z" fill="#d9b24a"/><path d="M${dsF(tx)} ${dsF(ty)} L${dsF(bx)} ${by}" stroke="#b8912e"/>
        <path d="M${dsF(tx - 6)} ${dsF(ty + 20)} L${dsF(tx - 10)} 246 M${dsF(tx + 6)} ${dsF(ty + 20)} L${dsF(tx + 10)} 246" stroke="#8d949c" stroke-width="2"/>${[1, 2, 3, 4, 5].map(i => `<path d="M${dsF(tx + 12)} ${246 - i * 9} h4" stroke="${i <= h ? '#2f6b47' : '#c9c2b4'}" stroke-width="2.4"/>`).join('')}</g>`;
      const hx = tx + 58; ppl += dsFront(hx, 250, .8, DSV.me, back ? [[tx + 6, ty + 10], [hx + 20, 194]] : [[hx - 20, 194], [hx + 20, 194]]);
      ppl += back ? `<g><rect x="226" y="84" width="104" height="26" rx="4" fill="#fbfaf7"/>${dsT(278, 95, '도우미는 코트를 등지고', { s: 6.6, c: '#3b2c20', w: 700 })}${dsT(278, 105, '선수 말대로만 맞춰요', { s: 6.6, c: '#3b2c20', w: 700 })}</g>` : '';
    } else {
      const thrown = balls.some(b => !b.classList.contains('old') && b.classList.contains('mine'));
      ppl += rpP(Object.assign({}, PV.POSE.sit, thrown ? { tilt: 20, nh: [54, -60], head: -12 } : { nh: [-6, -40 + Math.sin(t * 3) * 4], head: -8 }), { x: 150, y: 248, scale: .8, ...DSV.me });
      ppl += dsChair(Object.assign({}, DS_SIT, { head: -6, nh: [26, -110], fh: [20, -56] }), { x: 344, y: 246, scale: .62, flip: true, ...DSV.jian });
      const nd = P.querySelector('#nd'), tg = P.querySelector('.dq-tgt');
      if (nd) {
        const gy0 = 222, gy1 = 86, y = v => gy0 - (gy0 - gy1) * v / 100, tb = tg ? pct(tg, 'bottom') : 0, th = tg ? pct(tg, 'height') : 0;
        $('.dsbo-gauge').innerHTML = `<g><rect x="40" y="${gy1 - 6}" width="22" height="${gy0 - gy1 + 12}" rx="6" fill="#2f3540"/><rect x="45" y="${gy1}" width="12" height="${gy0 - gy1}" rx="3" fill="#e9e2d4"/>
          <rect x="43" y="${dsF(y(tb + th))}" width="16" height="${dsF(y(tb) - y(tb + th))}" rx="2" fill="#6f9a6a"/><rect x="38" y="${dsF(y(pct(nd, 'bottom')) - 2)}" width="26" height="4" rx="2" fill="#a33a2e"/>${dsT(51, gy0 + 18, '힘', { s: 7.4, c: '#23262c', w: 800 })}</g>`;
      }
    }
    if (ramp || !P.querySelector('#nd')) $('.dsbo-gauge').innerHTML = '';
    const say = P.querySelector('.dq-say');
    $('.dsbo-fx').innerHTML = ramp && say ? rpBub(150, 104, rpWrap(say.textContent.replace(/^"|"$/g, ''), 16).map((l, i, a) => (i === 0 ? '"' : '') + l + (i === a.length - 1 ? '"' : '')), { s: 7.6, tx: 140, ty: 170 }) : '';
    $('.dsbo-ppl').innerHTML = ppl;
  });
  return F;
}

// ---- 3-3. 응원석 말 잡기: 반 대항 경기 관람석. 말한 사람 머리 위에 번호가 떠요 ----
const DS_STAND = [[90, 221, .6, false], [128, 190, .54, false], [176, 159, .48, false], [236, 159, .48, true], [282, 190, .54, true], [312, 221, .6, true]];
function dsPopRound(el, done, ctx, G) {
  const items = shuffle(pickLv(G.items)), N = items.length, LIFE = byLv(G.life) || 4.5, GAP = byLv(G.gap) || 1.5;
  const used = new Array(6).fill(null);
  let t = 0, k = 0, fin = 0, score = 0, over = false, n1 = 0, n2 = 0; const wrong = [], live = [];
  const g = 'dspp';
  const F = gpFrame(el, `${dsFest(g, { gy: 120, building: false, flags: true })}
    <path d="M0 96 H400 V120 H0 Z" fill="#b5654f"/><path d="M0 100 H400 M0 112 H400" stroke="#f2ece0" opacity=".7"/>
    ${[0, 1, 2, 3].map(r => `<path d="M${10 + r * 26} ${132 + r * 28} H${390 - r * 26} V${148 + r * 28} H${10 + r * 26} Z" fill="${r % 2 ? '#a9a196' : '#bdb5a9'}"/><path d="M${10 + r * 26} ${148 + r * 28} H${390 - r * 26}" stroke="#7d756a" stroke-width="1.4"/>`).join('')}
    <rect x="150" y="40" width="100" height="22" rx="2" fill="#2f3a40"/>${dsT(200, 55, '2반 : 5반', { s: 9, c: '#f1d27a', w: 800 })}
    <g class="dspp-back"></g><g class="dspp-front"></g><g class="dspp-tags"></g>`, '', 'dp-pop');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '반 대항 경기 날 운동장 관람석. 계단식 의자에 사람들이 앉아 있어요');
  const A = arcade(F, { lives: 3 });
  const bar = el.querySelector('.ar-time i'), barBox = el.querySelector('.ar-time');
  const P = gpPanel(F, `<p class="dp-ptal"><span><b id="p1">0</b> ${esc(G.labs[0])}</span><span><b id="p2">0</b> ${esc(G.labs[1])}</span><span id="pk">0 / ${N}</span></p><div class="dp-pl" id="pf" aria-live="polite"></div>`, 'dp-ppn');
  const pf = P.querySelector('#pf');
  const SITB = Object.assign({}, PV.POSE.sit, { chair: false });
  const ppl = DS_STAND.map(([x, y, s, flip], i) => PV.actor({ x, y, s, flip, op: 0, gop: 0, pose: SITB, look: DSV.kids[i] }));
  const tags = new Array(6).fill(null);
  let last = 0;
  PV.loop(svg, tt => {
    const dt = Math.min(.05, tt - last); last = tt;
    ppl.forEach((a, i) => { PV.stepActor(a, dt); const L = used[i]; a.pose = L && !L.done ? Object.assign({}, SITB, { nh: 'mouth', head: -8 }) : Object.assign({}, SITB, { nh: [24, -56 + Math.sin(tt * 3 + i) * 3] }); });
    $('.dspp-back').innerHTML = [2, 3, 1, 4].map(i => PV.drawActor(ppl[i], tt)).join('') + dsChair(Object.assign({}, DS_SIT, { nh: [20, -118], fh: [16, -60] }), { x: 362, y: 246, scale: .56, flip: true, ...DSV.seo });
    $('.dspp-front').innerHTML = [0, 5].map(i => PV.drawActor(ppl[i], tt)).join('');
    $('.dspp-tags').innerHTML = tags.map((gg, i) => {
      if (!gg) return '';
      const a = ppl[i], hx = a.x, hy = a.y - 104 * a.s - 14, c = gg === 'on' ? '#fbfaf6' : gg === 'got' ? '#e3f1e6' : '#f7e3df', tx = gg === 'on' ? String(i + 1) : gg === 'got' ? '✓' : '!';
      return `<g transform="translate(${dsF(hx)} ${dsF(hy)})"><path d="M-10 -9 H10 Q13 -9 13 -6 V5 Q13 8 10 8 H3 L0 13 L-3 8 H-10 Q-13 8 -13 5 V-6 Q-13 -9 -10 -9 Z" fill="${c}"/>${dsT(0, 3.6, tx, { s: 10, c: gg === 'on' ? '#23262c' : gg === 'got' ? '#2f6b47' : '#a33a2e', w: 800 })}</g>`;
    }).join('');
  });
  const settle = (L, how) => {
    if (L.done) return; L.done = true; fin++;
    P.querySelector('#pk').textContent = `${fin} / ${N}`;
    const it = L.it, b = L.b, a = ppl[L.slot], s = L.slot;
    if (how === 'tap' && it.hit) { score++; A.hit(); buzz(true); FX.pop(true, byLv(G.pop) || '막았다!'); P.querySelector('#p1').textContent = ++n1; b.className = 'dp-pit got'; tags[s] = 'got'; F.say(byLv(it.why), true); }
    else if (how === 'tap') { wrong.push(it.tag || 'x'); buzz(false); A.miss(); b.className = 'dp-pit oops'; tags[s] = 'bad'; F.say(byLv(it.why), false); }
    else if (it.hit) { wrong.push(it.tag || 'slip'); buzz(false); A.miss(); b.className = 'dp-pit slip'; tags[s] = 'bad'; F.say('놓쳤어요. ' + byLv(it.why), false); }
    else { score++; P.querySelector('#p2').textContent = ++n2; b.className = 'dp-pit pass'; tags[s] = null; }
    b.disabled = true;
    later(b, 900, () => { b.remove(); if (used[s] === L) { used[s] = null; tags[s] = null; a.gop = 0; } });
    if (!A.lives || fin >= N) end();
  };
  const spawn = () => {
    const free = used.map((u, s) => (u ? -1 : s)).filter(s => s >= 0);
    if (!free.length) return false;
    const slot = free[Math.floor(Math.random() * free.length)], it = items[k++];
    const who = byLv(it.who || '');
    Object.assign(ppl[slot], { look: /친구/.test(who) ? DSV.kids[(slot + 2) % 6] : DSV.kids[slot], gop: 1, op: .2 });
    const b = document.createElement('button'); b.className = 'dp-pit in'; b.dataset.s = slot;
    b.innerHTML = `<em>${slot + 1}</em><span><small>${esc(who)}</small>${esc(byLv(it.t))}</span><i class="pr-ttl"><b></b></i>`;
    const L = { it, b, slot, born: t, done: false }; used[slot] = L; live.push(L); tags[slot] = 'on';
    b.onclick = () => { if (!over) settle(L, 'tap'); };
    pf.appendChild(b); SFX.mid();
    return true;
  };
  let next = 0;
  const TOTAL = (N - 1) * GAP + LIFE + .5;
  const tick = () => {
    if (over || !svg.isConnected) return;
    t = +(t + .1).toFixed(1);
    if (k < N && t >= next) { if (spawn()) next = t + GAP; }
    live.forEach(L => { if (L.done) return; const r = Math.max(0, 1 - (t - L.born) / LIFE); const lb = L.b.querySelector('.pr-ttl b'); if (lb) lb.style.transform = `scaleX(${r})`; if (r <= 0) settle(L, 'gone'); });
    if (bar) { const r = Math.max(0, 1 - t / TOTAL); bar.style.transform = `scaleX(${r})`; barBox.classList.toggle('low', r < .3); }
    if (!over) later(svg, 100, tick);
  };
  const end = () => {
    if (over) return; over = true;
    live.forEach(L => { if (!L.done) { L.done = true; L.b.disabled = true; } });
    for (let q = k; q < N; q++) if (items[q].hit) wrong.push(items[q].tag || 'slip');
    F.say(A.lives ? '끝까지 해냈어요!' : '기회를 다 썼어요');
    later(el, 700, () => keyCard(F, {
      title: byLv(G.key.title),
      points: pickLv(G.key.points).map(p => ({ i: p.i, t: byLv(p.t), miss: !!p.miss && wrong.includes(p.miss) })),
      note: `점수 ${score} / ${N} · 최고 ${A.best} 콤보`, next: G.next || '다음으로',
    }, () => done({ score, max: N, wrong, skipEnd: true })));
  };
  F.say(byLv(G.say) || '');
  startPad(F, byLv(G.title), byLv(G.intro).replace('말풍선이 떠올라요', '말이 들려와요. 말한 사람 머리 위에 번호가 뜨고, 말은 장면 아래 목록에 떠요'), () => { barBox.hidden = false; tick(); });
}

// ======== 스테이지 4. 소통 ========

// ---- 4-1. 먹거리 부스: 부스 안에서 본 손님. 그림판은 손님이 한 칸씩 눌러 보여 주고, 쟁반에 담은 것이 계산대 위에 놓여요 ----
const DS_WORDTXT = { 떡꼬치: 'tk', 주스: 'js', 솜사탕: 'ct', 물: 'wt', 나: 'me', 주세요: 'please', '1개': 'n1', '2개': 'n2' };
function dsFood(id, x, y, s = 1) {
  const d = {
    tk: `<path d="M-10 8 L10 -12" stroke="#8a6a4e" stroke-width="1.6"/>${[0, 1, 2].map(i => `<circle cx="${-5 + i * 5}" cy="${3 - i * 5}" r="4.2" fill="#c9553f"/><circle cx="${-6 + i * 5}" cy="${2 - i * 5}" r="1.3" fill="#fff" opacity=".35"/>`).join('')}`,
    js: `<path d="M-6 -10 H6 L4.6 10 H-4.6 Z" fill="#e58a3a"/><path d="M-6 -10 H6" stroke="#fbfaf6" stroke-width="1.4"/><path d="M1 -10 L4 -16" stroke="#3a3f46" stroke-width="1.2"/>`,
    ct: `<circle cx="0" cy="-5" r="8" fill="#eab5c6"/><circle cx="-3" cy="-8" r="3" fill="#f6d6e0"/><path d="M0 3 V12" stroke="#8a6a4e" stroke-width="1.6"/>`,
    wt: `<rect x="-4.6" y="-10" width="9.2" height="20" rx="3" fill="#bcd8e6"/><rect x="-3" y="-13" width="6" height="4" rx="1" fill="#5f8fb4"/>`,
    me: `<circle cx="0" cy="-5" r="4.6" fill="#e8c9a6"/><path d="M-8 10 Q-8 0 0 0 Q8 0 8 10 Z" fill="#52708a"/>`,
    please: `<path d="M-9 4 Q-4 -4 2 -2 L9 -4 Q11 -2 8 0 L3 1 H9 Q11 3 8 4 L-2 8 Q-7 9 -9 4 Z" fill="#e8c9a6" stroke="#8a6a4e" stroke-width=".7"/>`,
    n1: `<circle r="4" fill="#2f3540"/>`, n2: `<circle cx="-5" r="4" fill="#2f3540"/><circle cx="5" r="4" fill="#2f3540"/>`,
  }[id] || '';
  return `<g transform="translate(${dsF(x)} ${dsF(y)}) scale(${s})">${d}</g>`;
}
function dsOrderFrame(el, inner, left) {
  const g = 'dso';
  const F = gpFrame(el, `<defs><linearGradient id="${g}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9efe9"/><stop offset="1" stop-color="#d8cdb9"/></linearGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#${g}b)"/>${dsFest(g, { gy: 150, bx: 0, bw: 400, flags: false })}
      <g class="dso-guest"></g>
      <path d="M-4 0 H404 V26 H-4 Z" fill="#c9675c"/>${[...Array(12).keys()].map(i => `<path d="M${i * 36} 0 h18 v26 h-18 z" fill="#fbfaf6" opacity=".85"/>`).join('')}<path d="M-4 26 Q14 36 32 26 T68 26 T104 26 T140 26 T176 26 T212 26 T248 26 T284 26 T320 26 T356 26 T392 26 T428 26" fill="#c9675c"/>
      <path d="M14 26 V250 M386 26 V250" stroke="#8a6a4e" stroke-width="6"/>
      <g><rect x="22" y="50" width="70" height="62" rx="2" fill="#2f3a40"/>${dsT(57, 64, '메뉴', { s: 8, c: '#f1d27a', w: 800 })}${['떡꼬치 1천', '주스 1천', '솜사탕 5백', '물 5백'].map((m, i) => dsT(57, 76 + i * 10, m, { s: 6.4, c: '#e9e4da' })).join('')}</g>
      <rect x="0" y="178" width="400" height="72" fill="#a98562"/><rect x="0" y="178" width="400" height="6" fill="#c4a27c"/><path d="M0 206 H400" stroke="#8a6a4e" stroke-opacity=".5"/>
      <g><rect x="140" y="174" width="120" height="12" rx="3" fill="#6f523c"/><rect x="144" y="172" width="112" height="9" rx="2" fill="#8a6a4e"/></g><g class="dso-tray"></g><g class="dso-fx"></g></g>`, left, 'ds-order');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '축제 날 먹거리 부스 안에서 본 모습. 계산대 너머로 손님이 와서 주문해요');
  const P = gpPanel(F, `<div class="rp-sr">${inner.sr}</div>${inner.pre}${inner.counter}`, 'dso-pn');
  let guest = null, pal = null, kind = '', seen = '', gno = '', last = 0, happy = 0;
  const kindOf = w => /휠체어/.test(w) ? 'wheel' : /흰지팡이/.test(w) ? 'blind' : /그림 의사소통판/.test(w) ? 'aac' : /수어/.test(w) ? 'sign' : /소리를/.test(w) ? 'deaf' : 'slow';
  const LOOK = { wheel: DSV.seo, blind: DSV.doh, aac: DSV.jian, sign: DSV.kids[5], deaf: DSV.har, slow: DSV.kids[1] };
  const newGuest = () => {
    kind = kindOf(P.querySelector('#gw').textContent);
    guest = PV.actor({ x: -40, y: 236, s: .82, pose: 'idle', look: LOOK[kind], wheel: kind === 'wheel', cane: kind === 'blind', sp: 110 });
    if (kind === 'wheel') guest.pose = DS_SIT;
    if (kind === 'blind') guest.pose = DS_CANE;
    Object.assign(guest, { gx: 196, then: a => { a.pose = kind === 'wheel' ? DS_SIT : kind === 'blind' ? DS_CANE : 'idle'; } });
    pal = kind === 'wheel' ? PV.actor({ x: -90, y: 236, s: .82, pose: 'idle', look: DSV.kids[2], sp: 110, gx: 290 }) : null;
    happy = 0;
  };
  const board = (syms, x, y) => `<g transform="translate(${x} ${y})"><rect x="-4" y="-4" width="${syms.length * 26 + 8}" height="36" rx="4" fill="#2f3540"/><rect x="0" y="0" width="${Math.max(1, syms.length) * 26}" height="28" rx="2" fill="#fbfaf6"/>
    ${syms.map((w, i) => `<g transform="translate(${i * 26 + 13} 0)"><rect x="-11" y="2" width="22" height="24" rx="2" fill="#f3efe6" stroke="#d6cfc0"/>${dsFood(DS_WORDTXT[w], 0, 11, .8)}${dsT(0, 24, w, { s: 4.6, c: '#23262c', w: 700 })}</g>`).join('')}</g>`;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    const gc = (P.closest('.el-stage') || el).querySelector('#gc'), no = gc ? gc.textContent : '';
    if (no !== gno) { gno = no; newGuest(); }
    if (!guest) return;
    PV.stepActor(guest, dt); if (pal) PV.stepActor(pal, dt);
    const gm = P.querySelector('#gm'), voice = gm.querySelector('.dq-voice'), memo = gm.querySelector('.dq-memo'), syms = [...gm.querySelectorAll('.dq-sym b')].map(b => b.textContent);
    const arrived = !guest._mv && guest.gx == null;
    if (arrived && !happy) {
      if (kind === 'aac' && syms.length) guest.pose = PV.reachTo('stand', guest, guest.x + 40, guest.y - 110);
      else if (kind === 'deaf' && !memo) guest.pose = Object.assign({}, PV.POSE.stand, { nh: [8, -150], head: 4 });
      else if (memo) guest.pose = PV.reachTo('stand', guest, guest.x + 46, guest.y - 112);
      else if (kind === 'sign') guest.pose = Object.assign({}, PV.POSE.stand, { nh: [26, -118 + Math.sin(t * 6) * 6], fh: [20, -112 - Math.sin(t * 6) * 6] });
    }
    const ty = [...P.querySelectorAll('#ty .dq-ti')].map(b => [b.dataset.m, parseInt((b.querySelector('b') || {}).textContent.replace(/\D/g, ''), 10) || 1]);
    $('.dso-tray').innerHTML = ty.map(([m, n], i) => [...Array(n).keys()].map(j => dsFood(m, 158 + i * 28 + j * 8, 164 - j * 2, .9)).join('')).join('');
    let fx = '';
    if (arrived && voice) fx += rpBub(Math.min(300, guest.x + 76), 60, rpWrap(voice.textContent, 14), { s: 8, tx: guest.x + 10, ty: guest.y - 150 * guest.s });
    if (arrived && memo) fx += `<g transform="translate(${dsF(guest.x + 30)} 92) rotate(-4)"><rect x="0" y="0" width="84" height="38" rx="2" fill="#fbfaf6"/><rect x="0" y="0" width="84" height="6" fill="#d9b24a"/>${rpWrap(memo.textContent, 9).map((l, i) => dsT(42, 20 + i * 11, l, { s: 8, c: '#23262c', w: 700 })).join('')}</g>`;
    if (arrived && kind === 'aac') fx += board(syms, Math.min(276, guest.x + 30), 78);
    $('.dso-guest').innerHTML = [guest, pal].filter(Boolean).sort((p, q) => p.y - q.y).map(a => dsDrawA(a, t)).join('') + (kind === 'deaf' ? dsAid(guest.x, guest.y, guest.s, guest.flip) : '');
    $('.dso-fx').innerHTML = fx;
    const k = P.querySelector('#sc') ? '' : ''; if (k) seen = k;
  });
  const sc = (P.closest('.el-stage') || el).querySelector('#sc');
  if (sc && typeof MutationObserver === 'function') { let v = sc.textContent; new MutationObserver(() => { if (sc.textContent !== v) { v = sc.textContent; if (guest) { happy = 1; guest.pose = guest.wheel ? Object.assign({}, DS_SIT, { nh: [20, -120] }) : guest.cane ? Object.assign({}, DS_CANE, { head: -10, fh: [10, -150] }) : 'cheer'; } } }).observe(sc, { childList: true, characterData: true, subtree: true }); }
  return F;
}

// ---- 4-2. 결정의 순간: 장면마다 다른 곳. 고른 대로 서윤, 도현, 하린이와 친구들이 움직여요 ----
function dsDcScene() {
  let svg = null, LP = null, S = null, last = 0;
  const g = 'dsd';
  const stage = (ramp) => `${dsStage(ramp)}<rect x="276" y="54" width="112" height="22" rx="2" fill="#4f7f76"/>${dsT(332, 69, '축제 무대', { s: 9, c: '#fff', w: 800 })}<path d="M282 76 V158 M382 76 V158" stroke="#6d737b" stroke-width="2"/>`;
  const BG = {
    stage: () => dsFest(g, { gy: 200, bx: 20, bw: 200 }),
    hall: () => `${PV.room({ cab: false, board: false, window: true, door: true, lockers: true })}<rect x="150" y="62" width="100" height="16" rx="2" fill="#2f3a40"/>${dsT(200, 73.4, '급식실 →', { s: 7.4, c: '#f1ead9', w: 800 })}<path d="M0 238 H400" stroke="#d9b24a" stroke-width="8" opacity=".8"/>`,
    meet: () => PV.room({ cab: false, boardText: '모둠 회의' }),
    chat: () => `<rect width="400" height="250" fill="#2a3040"/><rect x="0" y="180" width="400" height="70" fill="#3a3630"/><rect x="290" y="40" width="80" height="60" fill="#46506a"/><circle cx="330" cy="62" r="9" fill="#efe9cf" opacity=".8"/>`,
    gym: () => `<defs><linearGradient id="${g}gy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6ddd0"/><stop offset="1" stop-color="#d6cbbb"/></linearGradient></defs><rect width="400" height="250" fill="url(#${g}gy)"/>${[40, 120, 200, 280, 360].map(x => `<rect x="${x - 26}" y="26" width="52" height="58" fill="#c9d8df"/><path d="M${x} 26 V84 M${x - 26} 55 H${x + 26}" stroke="#a7a093" stroke-width="2"/>`).join('')}<path d="M0 150 H400 V250 H0 Z" fill="#c99a6a"/><path d="M200 150 V250 M40 250 L80 150 M360 250 L320 150" stroke="#f2ece0" stroke-width="2" opacity=".7"/>`,
  };
  const SETS = {
    n1: { bg: 'stage', aria: '축제 무대 앞. 휠체어를 탄 서윤이가 계단뿐인 무대를 올려다봐요', a: { seo: { x: 180, y: 236, s: .8, flip: false, wheel: true, pose: Object.assign({}, DS_SIT, { head: -18, tilt: -2 }), look: DSV.seo }, me: { x: 90, y: 240, s: .84, pose: 'idle', look: DSV.me } }, over: () => stage(S.ramp) },
    n2: { bg: 'hall', aria: '학교 복도. 흰지팡이를 든 도현이가 급식실에 같이 가 달라고 해요', a: { doh: { x: 256, y: 238, s: .84, flip: true, cane: true, pose: DS_CANE, look: DSV.doh }, me: { x: 150, y: 240, s: .84, pose: 'idle', look: DSV.me } } },
    n3: { bg: 'meet', aria: '교실 모둠 회의. 친구들이 한꺼번에 말하고, 하린이가 따라가기 어려워해요', a: { k1: { x: 130, y: 236, s: .74, pose: Object.assign({}, PV.POSE.sit, { nh: 'mouth' }), look: DSV.kids[0] }, k2: { x: 196, y: 236, s: .74, pose: Object.assign({}, PV.POSE.sit, { nh: [40, -110] }), look: DSV.kids[3] }, har: { x: 272, y: 238, s: .76, flip: true, pose: Object.assign({}, PV.POSE.sit, { head: 22, tilt: 10 }), look: DSV.har }, me: { x: 340, y: 240, s: .8, flip: true, pose: PV.POSE.sit, look: DSV.me } }, table: true },
    n4: { bg: 'chat', aria: '밤, 내 방. 휴대폰 단톡방에 민재가 장애를 빗댄 별명을 올렸어요', a: { me: { x: 86, y: 240, s: .86, pose: 'phone', look: DSV.me } }, phone: true },
    n5: { bg: 'gym', aria: '체육관 피구 연습. 누군가 서윤이는 빼자고 해요', a: { k1: { x: 292, y: 226, s: .72, flip: true, pose: 'point', look: DSV.kids[5] }, k2: { x: 352, y: 224, s: .7, flip: true, pose: 'arms', look: DSV.kids[1] }, seo: { x: 120, y: 236, s: .78, wheel: true, pose: DS_SIT, look: DSV.seo }, me: { x: 190, y: 240, s: .82, pose: 'idle', look: DSV.me } } },
  };
  const CH = { good: ['나', '그 말은 장애를 낮추는 말이야. 쓰지 말자'], mid: null, bad: ['나', 'ㅋㅋㅋ'] };
  const phone = () => {
    const L = [['민재', '(친구 별명을 장애에 빗대 부름) ㅋㅋ', 0], ...(S.chat || [])];
    return `<g transform="translate(176 20)"><rect width="168" height="214" rx="16" fill="#1b1d22"/><rect x="8" y="14" width="152" height="186" rx="6" fill="#eef0f3"/><rect x="8" y="14" width="152" height="20" fill="#d9dde3"/>${dsT(84, 28, '2반 단톡방', { s: 7.4, c: '#23262c', w: 800 })}
      ${L.map(([w, tx, mine], i) => { const y = 44 + i * 34, ls = rpWrap(tx, 13).slice(0, 2), wd = Math.max(...ls.map(l => [...l].length)) * 6.6 + 14, x = mine ? 152 - wd : 16; return `<g>${mine ? '' : dsT(18, y + 4, w, { s: 5.6, c: '#6b6f76', a: 'start' })}<rect x="${dsF(x)}" y="${y + 7}" width="${dsF(wd)}" height="${ls.length * 10 + 8}" rx="6" fill="${mine ? '#f1d27a' : tx === '삭제된 메시지예요' ? '#e3e6ea' : '#fff'}"/>${ls.map((l, j) => dsT(x + 7, y + 17 + j * 10, l, { s: 6.6, c: tx === '삭제된 메시지예요' ? '#8a8f96' : '#23262c', a: 'start' })).join('')}</g>`; }).join('')}</g>`;
  };
  const build = id => {
    const st = SETS[id] || SETS.n1;
    svg.innerHTML = `<g class="pv-world">${BG[st.bg]()}<g class="dsd-over"></g><g class="dsd-act"></g>${st.table ? dsTable(96, 360, 180) : ''}<g class="dsd-front"></g><g class="dsd-fx"></g></g><rect class="dsd-dim" width="400" height="250" fill="#0d0f12" opacity="0" pointer-events="none"/>`;
    S = { id, st, a: {}, dim: 0, gdim: 0, fx: null, ramp: false, chat: [], note: false };
    Object.entries(st.a).forEach(([k, o]) => { S.a[k] = PV.actor(Object.assign({ sp: 70 }, o)); });
    svg.setAttribute('aria-label', st.aria);
  };
  const render = (t, dt) => {
    const all = Object.values(S.a).sort((p, q) => p.y - q.y);
    all.forEach(a => PV.stepActor(a, dt));
    svg.querySelector('.dsd-over').innerHTML = S.st.over ? S.st.over(t) : '';
    if (S.st.table) { svg.querySelector('.dsd-act').innerHTML = all.map(a => dsDrawA(a, t)).join('') + (S.a.har ? dsAid(S.a.har.x, S.a.har.y, S.a.har.s, S.a.har.flip) : ''); svg.querySelector('.dsd-front').innerHTML = S.note ? `<g transform="translate(220 176) rotate(-4)"><rect x="-22" y="-10" width="44" height="14" fill="#fbfaf6"/>${dsT(0, -1, '정한 것: 역할 나누기', { s: 4.6, c: '#23262c', w: 700 })}</g>` : ''; }
    else { svg.querySelector('.dsd-act').innerHTML = all.map(a => dsDrawA(a, t)).join(''); svg.querySelector('.dsd-front').innerHTML = S.st.phone ? phone() : ''; }
    S.dim += (S.gdim - S.dim) * Math.min(1, dt * 2); svg.querySelector('.dsd-dim').setAttribute('opacity', dsF(S.dim));
    svg.querySelector('.dsd-fx').innerHTML = S.fx ? S.fx(t) : '';
  };
  const talk = (a, txt, col = '#2f6b47') => () => rpBub(Math.min(300, Math.max(100, a.x + (a.x < 200 ? 70 : -10))), Math.max(36, a.y - 178 * a.s - 14), rpWrap(txt, 16), { s: 7.8, c: col, tx: a.x, ty: a.y - 150 * a.s });
  const SAY = {
    n1: { good: '"경사로를 놓자고 같이 말해 보자"', mid: '"다음에 하면 되지"', bad: '"그럼 넌 보기만 해"' },
    n2: { good: '"내 팔꿈치 잡을래?"', mid: '…', bad: '…' },
    n3: { good: '"한 사람씩 말하고, 정한 건 적자"', mid: '"끝나고 알려 줄게"', bad: '"알아서 따라와"' },
    n5: { good: '"굴려서 던지기로 바꾸자"', mid: '"서윤이는 심판 하자"', bad: '"맞아, 빼자"' },
  };
  return {
    mount(el) { svg = el; },
    show(id) { if (LP) LP.stop(); build(id); last = 0; LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); }); },
    react(id, c) {
      const tag = c.tag, good = tag === 'good', bad = tag === 'bad', col = good ? '#2f6b47' : bad ? '#a33a2e' : '#8a5a0b', A = S.a, me = A.me;
      const line = (SAY[id] || {})[tag];
      if (me && id !== 'n3' && id !== 'n4') me.pose = good ? 'arms' : bad ? 'shout' : 'idle';
      if (me && id === 'n3') me.pose = Object.assign({}, PV.POSE.sit, good ? { nh: [30, -130] } : bad ? { nh: 'mouth' } : {});
      S.fx = line && line !== '…' && me ? talk(me, line, col) : null;
      if (id === 'n1') later(svg, 1200, () => { if (good) { S.ramp = true; Object.assign(A.seo, { gx: 44, gy: dsRampY(44), gs: .7, sp: 60, then: a => { Object.assign(a, { gx: 236, gy: DS_RP.y1, gs: .66, sp: 34, then: b => { Object.assign(b, { gx: 322, sp: 30, then: c => { c.pose = Object.assign({}, DS_SIT, { nh: [20, -120] }); } }); } }); } }); } else if (bad) Object.assign(A.seo, { gx: -60, sp: 50 }); else A.seo.pose = Object.assign({}, DS_SIT, { head: 24, tilt: 12 }); });
      if (id === 'n2') { if (good) { me.pose = Object.assign({}, PV.POSE.stand, { fh: [-14, -96] }); later(svg, 900, () => { Object.assign(A.doh, { gx: me.x - 46, flip: false, sp: 50, then: d => { d.flip = false; d.pose = Object.assign({}, DS_CANE, { fh: [22, -98] }); Object.assign(me, { gx: 310, sp: 34 }); Object.assign(d, { gx: 264, sp: 34 }); } }); }); } else if (tag === 'mid') { me.pose = PV.reachTo('stand', me, A.doh.x - 14, A.doh.y - 100); A.doh.pose = Object.assign({}, PV.POSE.sad, { head: -14, nh: [10, -120] }); A.doh.cane = true; } else { A.doh.cane = false; A.doh.pose = Object.assign({}, PV.POSE.sad, { nh: [14, -90], fh: [10, -90] }); } }
      if (id === 'n3') later(svg, 1100, () => { if (good) { S.note = true; A.har.pose = Object.assign({}, PV.POSE.sit, { nh: [30, -150], head: -8 }); S.fx = talk(A.har, '"그럼 나는 포스터를 맡을게"', '#23262c'); } else if (bad) { Object.assign(A.har, { gx: 430, sp: 50 }); } else A.har.pose = Object.assign({}, PV.POSE.sit, { head: 30, tilt: 16 }); });
      if (id === 'n4') { S.chat = good ? [['나', '그 말은 장애를 낮추는 말이야. 쓰지 말자', 1]] : bad ? [['나', 'ㅋㅋㅋ', 1]] : []; me.pose = good ? 'phone' : bad ? Object.assign({}, PV.POSE.phone, { head: -6 }) : Object.assign({}, PV.POSE.phone, { head: 20 }); later(svg, 1300, () => { if (good) S.chat = [['민재', '삭제된 메시지예요', 0], ['나', '그 말은 장애를 낮추는 말이야. 쓰지 말자', 1], ['민재', '미안, 지웠어', 0]]; else if (bad) S.chat = [['나', 'ㅋㅋㅋ', 1], ['준서', 'ㅋㅋㅋㅋ', 0], ['보라', '(같은 별명) ㅋㅋ', 0]]; else S.chat = [['준서', '(같은 별명) 또 쓰네', 0]]; }); }
      if (id === 'n5') later(svg, 1200, () => { if (good) { Object.assign(A.seo, { gx: 150, sp: 40 }); A.k1.pose = 'cheer'; A.k2.pose = 'idle'; S.fx = () => `<g><circle cx="${dsF(260 - (performance.now() / 20) % 80)}" cy="232" r="7" fill="#c9553f"/></g>`; } else if (bad) Object.assign(A.seo, { gx: -60, sp: 50 }); else { A.seo.pose = Object.assign({}, DS_SIT, { nh: [20, -100], head: 10 }); } });
      later(svg, 1300, () => { if (bad) S.gdim = .2; else if (!good) S.gdim = .1; });
    },
  };
}

// ---- 첫 화면: 축제까지 3주. 회의실 안내문 → 축제장 경사로 → 보치아 → 축제 날 부스 ----
if (typeof HERO === 'object') HERO.disability = cover => {
  if (!cover || typeof PV !== 'object' || !HERO.mount) return;
  const Z = [['D-21 · 말', '안내문을 쉬운 글로'], ['D-14 · 길', '계단 옆에 경사로'], ['D-7 · 규칙', '모두가 뛰는 보치아'], ['축제 날 · 소통', '그림판으로 주문해요']];
  const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="모두의 축제 준비. 휠체어를 탄 서윤이가 경사로로 무대에 오르고, 흰지팡이를 든 도현이와 하린이가 함께 축제장을 걸어요">
    <g class="bg"></g><g class="fx"></g><g class="who"></g><g class="lab"></g></svg>`;
  let bz = -1;
  HERO.mount(cover, { svg, title: '모두의 축제 준비위원회', sub: '말, 길, 규칙, 소통을 바꿔 서윤, 도현, 하린이와 모두가 함께 즐기는 축제를 만들어요', period: 16, still: .35, tick(s, k) {
    const zi = Math.min(3, Math.floor(k * 4)), ph = (k * 4) % 1, t = k * 16;
    if (zi !== bz) { bz = zi; s.querySelector('.bg').innerHTML = dsFest('dsh' + zi, { gy: 200, bx: 20, bw: 240, flags: zi > 0 }); }
    let who = '', fx = '';
    if (zi === 0) {
      fx = `<g transform="translate(74 74)"><rect width="120" height="92" fill="#fbfaf6"/>${dsT(60, 16, '모두의 축제', { s: 10, c: '#23262c', w: 800 })}${['토요일 10시', '운동장', '누구나 와요'].map((l, i) => `<g opacity="${ph > i * .25 ? 1 : .2}"><circle cx="14" cy="${34 + i * 18}" r="5" fill="#d9b24a"/>${dsT(26, 38 + i * 18, l, { s: 8.6, c: '#23262c', w: 700, a: 'start' })}</g>`).join('')}</g>`;
      who = rpP(PV.reachTo('stand', { x: 218, y: 238, s: .86, flip: true }, 190, 140), { x: 218, y: 238, scale: .86, flip: true, ...DSV.me }) + dsChair(DS_SIT, { x: 40, y: 240, scale: .84, ...DSV.seo });
    } else if (zi === 1) {
      const u = Math.min(1, ph * 1.25), cx = 44 + 236 * u;
      fx = dsStage(true);
      who = dsChair(DS_SIT, { x: cx, y: dsRampY(cx), scale: .7 - .04 * u, rot: t * 3, ...DSV.seo }) + dsCanePerson({ x: 266 + ph * 14, y: 248, scale: .8 }, DS_CANE);
    } else if (zi === 2) {
      const bx = 160 + 60 * Math.min(1, ph * 1.6), by = 228 - 40 * Math.min(1, ph * 1.6);
      fx = `<ellipse cx="220" cy="190" rx="90" ry="14" fill="#cfa06e"/><circle cx="226" cy="186" r="4.4" fill="#fbfaf6"/><circle cx="${dsF(bx)}" cy="${dsF(by)}" r="5" fill="#a33a2e"/>`;
      who = dsChair(Object.assign({}, DS_SIT, { nh: [40, -64] }), { x: 120, y: 244, scale: .8, ...DSV.jian }) + rpP(ph > .7 ? 'cheer' : 'idle', { x: 240, y: 242, scale: .84, flip: true, ...DSV.me });
    } else {
      fx = `<path d="M-4 14 H290 V34 H-4 Z" fill="#c9675c"/>${[...Array(9).keys()].map(i => `<path d="M${i * 34} 14 h17 v20 h-17 z" fill="#fbfaf6" opacity=".85"/>`).join('')}<rect x="0" y="174" width="290" height="8" fill="#c4a27c"/><rect x="0" y="182" width="290" height="68" fill="#a98562"/><path d="M0 206 H290" stroke="#8a6a4e" stroke-opacity=".5"/><g transform="translate(128 80)"><rect x="-4" y="-4" width="86" height="36" rx="4" fill="#2f3540"/><rect width="78" height="28" rx="2" fill="#fbfaf6"/>${['떡꼬치', '주세요'].map((w, i) => `<g transform="translate(${i * 39 + 19} 0)" opacity="${ph > .2 + i * .3 ? 1 : .2}"><rect x="-17" y="2" width="34" height="24" rx="2" fill="#f3efe6"/>${dsFood(DS_WORDTXT[w], 0, 11, .9)}${dsT(0, 24, w, { s: 5, c: '#23262c', w: 700 })}</g>`).join('')}</g>`;
      who = rpP(PV.reachTo('stand', { x: 120, y: 236, s: .84 }, 146, 112), { x: 120, y: 236, scale: .84, ...DSV.jian }) + rpP(ph > .7 ? PV.reachTo('stand', { x: 252, y: 240, s: .84, flip: true }, 212, 168) : 'idle', { x: 252, y: 240, scale: .84, flip: true, ...DSV.me }) + (ph > .7 ? dsFood('tk', 208, 168, 1.2) : '');
    }
    s.querySelector('.who').innerHTML = who; s.querySelector('.fx').innerHTML = fx;
    s.querySelector('.lab').innerHTML = Z.map(([n, tt], i) => { const on = i === zi; return `<g transform="translate(292 ${52 + i * 40})" opacity="${on ? 1 : .5}"><rect x="0" y="0" width="100" height="32" rx="6" fill="${on ? '#1b1d22' : '#fbfaf7'}"/>${dsT(10, 14, n, { s: 8, c: on ? '#fff' : '#23262c', w: 800, a: 'start' })}${dsT(10, 26, tt, { s: 6.2, c: on ? '#d8dbe0' : '#6b6f76', a: 'start' })}</g>`; }).join('');
  } });
};

// ---- 스테이지 그림 ----
function dsQuestPro(id) {
  const wrap = (inner, label) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
  if (id === 'q1') return wrap(`${PV.room({ cab: false, boardText: '준비위원회 첫 회의' })}${dsTable(70, 330, 190)}${rpP(PV.POSE.sit, { x: 110, y: 232, scale: .76, ...DSV.har })}${dsAid(110, 232, .76)}${dsCanePerson({ x: 180, y: 232, scale: .76 }, Object.assign({}, PV.POSE.sit, { head: -6 }))}${dsChair(DS_SIT, { x: 270, y: 234, scale: .76, flip: true, ...DSV.seo })}
    <g transform="translate(160 150) rotate(-3)"><rect width="80" height="34" fill="#fbfaf6"/>${dsT(40, 14, '축제 안내문', { s: 7.4, c: '#23262c', w: 800 })}${dsT(40, 26, '쉬운 글로 고치기', { s: 6, c: '#6b6f76' })}</g>`, 'D-21 말: 회의실 탁자에 둘러앉은 하린, 도현, 서윤이와 축제 안내문');
  if (id === 'q2') return wrap(`${dsFest('dsq2', { gy: 200, bx: 20, bw: 200 })}${dsStage(true)}${dsChair(DS_SIT, { x: 150, y: dsRampY(150), scale: .68, ...DSV.seo })}${dsCanePerson({ x: 250, y: 240, scale: .84 }, DS_CANE)}`, 'D-14 길: 서윤이가 새로 놓은 경사로로 무대에 오르고 도현이가 점자블록을 따라 걸어요');
  if (id === 'q3') return wrap(`<rect width="400" height="250" fill="#e3dacd"/><path d="M0 120 H400 V250 H0 Z" fill="#c99a6a"/><path d="M90 236 L150 126 H250 L310 236 Z" fill="#cfa06e" stroke="#f4efe6" stroke-width="2"/><circle cx="204" cy="150" r="4" fill="#fff"/><circle cx="196" cy="160" r="5" fill="#a33a2e"/><circle cx="216" cy="146" r="4.4" fill="#a33a2e"/>
    <path d="M174 200 L196 240 M180 200 L204 240" stroke="#d9b24a" stroke-width="3"/>${dsChair(Object.assign({}, DS_SIT, { nh: [40, -64] }), { x: 140, y: 246, scale: .8, ...DSV.jian })}${dsFront(228, 248, .8, DSV.me, [[180, 208], [246, 192]])}`, 'D-7 규칙: 체육관 보치아 코트에서 지안이가 홈통으로 공을 굴리고 내가 도우미를 해요');
  return wrap(`${dsFest('dsq4', { gy: 150, bx: 0, bw: 400, flags: true })}<path d="M-4 0 H404 V26 H-4 Z" fill="#c9675c"/>${[...Array(12).keys()].map(i => `<path d="M${i * 36} 0 h18 v26 h-18 z" fill="#fbfaf6" opacity=".85"/>`).join('')}
    ${rpP(PV.reachTo('stand', { x: 150, y: 236, s: .84 }, 188, 122), { x: 150, y: 236, scale: .84, ...DSV.jian })}<g transform="translate(176 104)"><rect x="-4" y="-4" width="60" height="36" rx="4" fill="#2f3540"/><rect width="52" height="28" rx="2" fill="#fbfaf6"/>${dsFood('tk', 13, 12, .8)}${dsFood('please', 39, 12, .8)}</g>
    ${dsChair(DS_SIT, { x: 290, y: 238, scale: .8, flip: true, ...DSV.seo })}<rect x="0" y="198" width="400" height="52" fill="#a98562"/>${dsFood('tk', 180, 188, 1.1)}${dsFood('js', 210, 188, 1.1)}`, '축제 날 소통: 먹거리 부스에서 지안이가 그림판으로 떡꼬치를 주문해요');
}
if (typeof HALLS === 'object') { const H = HALLS.find(h => h.id === 'disability'); if (H) H.questArtPro = id => dsQuestPro(id); }
