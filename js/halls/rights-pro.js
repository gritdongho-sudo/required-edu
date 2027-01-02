// 권리 나침반(학생인권관) 새 디자인. body.skin-pro 일 때만 쓰여요. 판정과 점수는 rights.js 와 같아요.
// 장면 그림은 pro-scene.js(PV)와 gamble-pro.js 의 틀(gpFrame, gpPanel)을 씁니다. 모든 인물, 학교, 가게는 가상입니다.
const rpOn = () => typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on() && typeof gpFrame === 'function';
const RPV = {
  me: { shirt: '#52708a', pants: '#2f3540', tone: 1, style: 'short', hair: 1 },
  minji: { shirt: '#8a5a72', pants: '#3a3f48', tone: 0, style: 'long', hair: 1 },
  haneul: { shirt: '#5d7d68', pants: '#343a44', tone: 2, style: 'short', hair: 2 },
  bora: { shirt: '#a8683f', pants: '#2f3540', tone: 1, style: 'tail', hair: 0 },
  hajun: { shirt: '#6f7d5b', pants: '#2b2f36', tone: 1, style: 'short', hair: 3 },
  subin: { shirt: '#7a6b94', pants: '#2f3540', tone: 2, style: 'bob', hair: 0 },
  boss: { shirt: '#5a5f68', pants: '#2b2f36', tone: 0, style: 'short', hair: 2 },
  teacher: { shirt: '#3f4a5c', pants: '#2b2f36', tone: 0, style: 'bob', hair: 0 },
  council: { shirt: '#4d6a86', pants: '#2f3540', tone: 2, style: 'long', hair: 3 },
  senior: { shirt: '#3f5a4a', pants: '#24282e', tone: 1, style: 'short', hair: 0 },
  parent: { shirt: '#6b5a4a', pants: '#34302c', tone: 0, style: 'bob', hair: 3 },
  guest: { shirt: '#64748b', pants: '#2f3540', tone: 1, style: 'short', hair: 1 },
  kids: [
    { shirt: '#8a5a64', tone: 1, style: 'tail', hair: 1 }, { shirt: '#5d7d68', tone: 2, style: 'short', hair: 2 },
    { shirt: '#7a6b94', tone: 0, style: 'bob' }, { shirt: '#b08a4e', tone: 1, style: 'short' }, { shirt: '#4d6a86', tone: 2, style: 'long', hair: 3 },
    { shirt: '#6f7d5b', tone: 0, style: 'short', hair: 1 },
  ],
};
const rpT = (x, y, t, o = {}) => PV.text(x, y, esc(String(t)), Object.assign({ c: '#23262c' }, o));
const rpF = n => Math.round(n * 10) / 10;
const rpP = (pose, o) => PV.person(typeof pose === 'string' ? PV.POSE[pose] : pose, o);
const RSIT = Object.assign({}, PV.POSE.sit);
const rpMix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, t))).toString(16).padStart(2, '0')).join(''); };
// 띄어쓰기 단위로 한 줄에 n 글자 안팎이 되게 나눠요
const rpWrap = (t, n) => { const L = []; let c = ''; String(t).split(' ').forEach(w => { if (c && [...(c + ' ' + w)].length > n) { L.push(c); c = w; } else c = c ? c + ' ' + w : w; }); if (c) L.push(c); return L; };
// 말풍선: 가운데 x, 위쪽 y, 꼬리 끝 (tx, ty)
function rpBub(x, y, lines, o = {}) {
  const s = o.s || 8, lh = s * 1.38, w = Math.max(...lines.map(l => [...l].length)) * s * .94 + 18, h = lines.length * lh + 12;
  const X = Math.max(4 + w / 2, Math.min(396 - w / 2, x)), l = X - w / 2, r = X + w / 2, b = y + h;
  let tail = '';
  if (o.tx !== undefined) {
    if (o.ty > b) { const cx = Math.max(l + 10, Math.min(r - 10, o.tx)); tail = `<path d="M${rpF(cx - 5)} ${rpF(b - 1)} L${rpF(o.tx)} ${rpF(o.ty)} L${rpF(cx + 5)} ${rpF(b - 1)} Z" fill="#fbfaf7"/>`; }
    else { const sx = o.tx > r ? r - 1 : l + 1, cy = Math.max(y + 8, Math.min(b - 8, o.ty)); tail = `<path d="M${rpF(sx)} ${rpF(cy - 5)} L${rpF(o.tx)} ${rpF(o.ty)} L${rpF(sx)} ${rpF(cy + 5)} Z" fill="#fbfaf7"/>`; }
  }
  return `<g class="rp-bub"><rect x="${rpF(l)}" y="${rpF(y)}" width="${rpF(w)}" height="${rpF(h)}" rx="7" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/>${tail}
    ${lines.map((t, i) => rpT(X, y + 6 + lh * (i + .78), t, { s, c: o.c || '#23262c', w: o.w || 700 })).join('')}</g>`;
}
const rpNote = (txt, col = '#2f6b47') => `<g><rect x="104" y="12" width="192" height="20" rx="5" fill="#fbfaf7" opacity=".96"/>${rpT(200, 26, txt, { s: 8.2, c: col, w: 800 })}</g>`;

// ---- 배경: 달빛분식 가게 ----
function rpShopBg(g, o = {}) {
  const n = o.night || 0, R = o.win !== 'left', wx = R ? 300 : 16, ww = 84;
  const sky = rpMix('#cfe1ea', '#17213a', n), bc = rpMix('#a7b8c2', '#262f47', n);
  const bld = [[0, 44], [16, 30], [30, 52], [50, 36], [66, 48]].map(([x, h], i) => `<rect x="${wx + 2 + x}" y="${112 - h}" width="15" height="${h}" fill="${bc}"/>${n > .35 ? [0, 1, 2].map(r => (i + r) % 2 ? `<rect x="${wx + 6 + x}" y="${118 - h + r * 11}" width="3" height="3" fill="#f3d48a" opacity="${rpF(n * .85)}"/>` : '').join('') : ''}`).join('');
  const clk = o.clock !== undefined ? (() => { const cx = o.clockX || (R ? 250 : 340), cy = 46, h = o.clock, a1 = ((h % 12) / 12 * 360 - 90) * Math.PI / 180, a2 = ((h % 1) * 360 - 90) * Math.PI / 180;
    return `<g class="rp-clk"><circle cx="${cx}" cy="${cy + 1.5}" r="17" fill="#000" opacity=".12"/><circle cx="${cx}" cy="${cy}" r="16" fill="#fbfaf6" stroke="#6a5a4a" stroke-width="2.4"/>
      ${[...Array(12).keys()].map(k => { const a = k * 30 * Math.PI / 180; return `<path d="M${rpF(cx + 12 * Math.sin(a))} ${rpF(cy - 12 * Math.cos(a))} L${rpF(cx + 14 * Math.sin(a))} ${rpF(cy - 14 * Math.cos(a))}" stroke="#6a5a4a" stroke-width="${k % 3 ? .8 : 1.6}"/>`; }).join('')}
      <path d="M${cx} ${cy} L${rpF(cx + 8 * Math.cos(a1))} ${rpF(cy + 8 * Math.sin(a1))}" stroke="#23262c" stroke-width="2.2" stroke-linecap="round"/><path d="M${cx} ${cy} L${rpF(cx + 12 * Math.cos(a2))} ${rpF(cy + 12 * Math.sin(a2))}" stroke="#23262c" stroke-width="1.2" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="1.6" fill="#a33a2e"/></g>`; })() : '';
  const menu = o.menu === false ? '' : `<g><rect x="${R ? 24 : 300}" y="18" width="${R ? 150 : 84}" height="76" rx="3" fill="#4a3b30"/><rect x="${R ? 28 : 304}" y="22" width="${R ? 142 : 76}" height="68" fill="#262a2a"/>
    ${rpT(R ? 99 : 342, 38, '달빛분식', { s: 10, c: '#f1e3b9', w: 800 })}${(R ? ['떡볶이', '김밥', '순대', '어묵'] : ['떡볶이', '김밥', '어묵']).map((m, i) => rpT(R ? 40 + (i % 2) * 70 : 316, R ? 56 + Math.floor(i / 2) * 16 : 54 + i * 12, m, { s: 7.6, c: '#e9e4da', w: 600, a: 'start' })).join('')}
    ${R ? [0, 1, 2, 3].map(i => `<path d="M${84 + (i % 2) * 70} ${53 + Math.floor(i / 2) * 16} h20" stroke="#8f8a7e" stroke-width=".8" stroke-dasharray="1.5 2"/>`).join('') : ''}</g>`;
  const lamp = x => `<path d="M${x} 0 V14" stroke="#6a5a4a" stroke-width="1"/><path d="M${x - 11} 24 Q${x} 10 ${x + 11} 24 Z" fill="#3b3f46"/><ellipse cx="${x}" cy="24" rx="6" ry="2" fill="#ffe7b0"/><ellipse cx="${x}" cy="70" rx="58" ry="52" fill="url(#${g}l)"/>`;
  return `<defs>
      <linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${rpMix('#efe6d6', '#d9cdb8', n * .6)}"/><stop offset="1" stop-color="${rpMix('#e2d5bf', '#c9bba3', n * .6)}"/></linearGradient>
      <linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a1907c"/><stop offset="1" stop-color="#7d6c5a"/></linearGradient>
      <radialGradient id="${g}l" cx=".5" cy=".2" r=".6"><stop offset="0" stop-color="#ffe3a8" stop-opacity="${rpF(.32 + n * .25)}"/><stop offset="1" stop-color="#ffe3a8" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="400" height="250" fill="url(#${g}w)"/><rect y="118" width="400" height="64" fill="#d9ccb4"/>
    ${[130, 146, 162].map(y => `<path d="M0 ${y} H400" stroke="#c7b79c" stroke-width=".7"/>`).join('')}${[...Array(20).keys()].map(i => `<path d="M${i * 20 + (i % 2) * 6} 118 V182" stroke="#c7b79c" stroke-width=".5"/>`).join('')}
    <path d="M0 182 H400 V250 H0 Z" fill="url(#${g}f)"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${i * 50} 182 L${i * 56 - 24} 250" stroke="#6f5f4f" stroke-opacity=".25"/>`).join('')}<path d="M0 206 H400 M0 230 H400" stroke="#6f5f4f" stroke-opacity=".16"/>
    <g><rect x="${wx - 4}" y="18" width="${ww + 8}" height="100" rx="2" fill="#6a5a4a"/><rect x="${wx}" y="22" width="${ww}" height="92" fill="${sky}"/>${n > .45 ? `<circle cx="${wx + 62}" cy="40" r="7" fill="#efe9cf" opacity="${rpF(n)}"/>` : ''}${bld}
      <path d="M${wx + ww / 2} 22 V114 M${wx} 66 H${wx + ww}" stroke="#6a5a4a" stroke-width="3"/><rect x="${wx}" y="22" width="${ww}" height="92" fill="#fff" opacity=".08"/></g>
    ${menu}${clk}${lamp(150)}${lamp(262)}`;
}
function rpCounter(g, x0 = 150, reg = true) {
  return `<g class="rp-ctr"><rect x="${x0}" y="132" width="${400 - x0}" height="8" fill="#c2a27c"/><rect x="${x0}" y="132" width="${400 - x0}" height="2" fill="#d8bd98"/>
    <rect x="${x0}" y="140" width="${400 - x0}" height="44" fill="#86654a"/><rect x="${x0}" y="140" width="${400 - x0}" height="4" fill="#5f4634" opacity=".6"/>
    ${[...Array(Math.ceil((400 - x0) / 50)).keys()].map(i => `<rect x="${x0 + 6 + i * 50}" y="148" width="40" height="30" rx="1.5" fill="none" stroke="#6f523c" stroke-width="1"/>`).join('')}
    ${reg ? `<g><rect x="346" y="112" width="40" height="20" rx="2" fill="#3b3f46"/><rect x="350" y="115" width="18" height="8" fill="#a9c7b6"/><rect x="372" y="115" width="10" height="14" rx="1" fill="#2a2d33"/><rect x="342" y="128" width="48" height="5" fill="#2a2d33"/></g>` : ''}
    <ellipse cx="${(x0 + 400) / 2}" cy="186" rx="${(400 - x0) / 2}" ry="3" fill="#2f2a24" opacity=".16"/></g>`;
}
// ---- 배경: 권리 상담소 ----
function rpOfficeBg(g) {
  const books = [[22, 64], [22, 104], [22, 144]].map(([x, y], r) => [...Array(9).keys()].map(i => { const h = 24 + (i * 7 + r * 3) % 9, c = ['#7d5b4b', '#46627a', '#8a7a52', '#5d7d68', '#8a5a64', '#6a6f78'][(i + r) % 6]; return `<rect x="${x + i * 7.6}" y="${y + 30 - h}" width="6.6" height="${h}" fill="${c}"/>`; }).join('')).join('');
  return `<defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece6dc"/><stop offset="1" stop-color="#ddd4c6"/></linearGradient>
      <linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b29473"/><stop offset="1" stop-color="#957656"/></linearGradient>
      <linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe1ea"/><stop offset="1" stop-color="#eef3ef"/></linearGradient>
      <radialGradient id="${g}l" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#fff1cf" stop-opacity=".45"/><stop offset="1" stop-color="#fff1cf" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#${g}w)"/><path d="M0 176 H400 V250 H0 Z" fill="url(#${g}f)"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${i * 66} 176 L${i * 72 - 30} 250" stroke="#7a5d42" stroke-opacity=".22"/>`).join('')}
    <rect x="0" y="170" width="400" height="6" fill="#c9bba6"/>
    <rect x="144" y="26" width="112" height="82" rx="2" fill="#8d7a66"/><rect x="148" y="30" width="104" height="74" fill="url(#${g}s)"/><ellipse cx="228" cy="96" rx="30" ry="18" fill="#93ad8a"/><ellipse cx="172" cy="100" rx="22" ry="12" fill="#a9bf9d"/>
    <path d="M200 30 V104 M148 66 H252" stroke="#8d7a66" stroke-width="3"/><path d="M148 104 L120 170 H280 L252 104 Z" fill="#fff6dc" opacity=".16"/>
    <g><rect x="16" y="46" width="84" height="126" fill="#8a6a4e"/><rect x="20" y="50" width="76" height="118" fill="#6f523c"/>${[88, 128].map(y => `<rect x="20" y="${y + 4}" width="76" height="4" fill="#8a6a4e"/>`).join('')}${books}</g>
    <g><rect x="262" y="22" width="92" height="22" rx="3" fill="#2f3a40"/>${rpT(308, 37, '권리 상담소', { s: 9, c: '#f1ead9', w: 800 })}
      <rect x="270" y="50" width="76" height="40" fill="#fbfaf6"/>${rpT(308, 62, '혼자 참지 않기', { s: 6.6, w: 800 })}${rpT(290, 78, '1388', { s: 6.6, c: '#4b5060' })}${rpT(326, 78, '1350', { s: 6.6, c: '#4b5060' })}<circle cx="308" cy="50" r="1.8" fill="#a33a2e"/></g>
    <g transform="translate(372 176)"><path d="M-12 0 L-9 -22 H9 L12 0 Z" fill="#a0785a"/><ellipse cx="-6" cy="-34" rx="9" ry="14" fill="#6f8f68"/><ellipse cx="6" cy="-38" rx="8" ry="16" fill="#5d7d58"/><ellipse cx="0" cy="-30" rx="7" ry="11" fill="#7d9c74"/></g>
    <ellipse cx="200" cy="60" rx="150" ry="90" fill="url(#${g}l)"/>`;
}
const rpDesk = (x0, x1, y = 150) => `<g class="rp-desk"><rect x="${x0}" y="${y}" width="${x1 - x0}" height="8" rx="1.5" fill="#a98562"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="2" fill="#c4a27c"/>
  <rect x="${x0 + 6}" y="${y + 8}" width="${x1 - x0 - 12}" height="${196 - y}" fill="#8a6a4e"/><rect x="${x0 + 6}" y="${y + 8}" width="${x1 - x0 - 12}" height="4" fill="#5f4634" opacity=".5"/>
  <ellipse cx="${(x0 + x1) / 2}" cy="206" rx="${(x1 - x0) / 2 + 6}" ry="4" fill="#2f2a24" opacity=".18"/></g>`;

// ---- 1-1. 권리 나침반: 책상 위 황동 나침반. 바늘이 관성을 갖고 돌아가 권리 이름을 가리켜요 ----
function rpDialFrame(el, R) {
  const g = 'rpd', CX = 264, CY = 128, RR = 84;
  const at8 = k => { const a = (k * 45 - 90) * Math.PI / 180; return [CX + (RR - 22) * Math.cos(a) * (k % 4 === 2 ? .94 : 1), CY + (RR - 22) * Math.sin(a)]; };
  const F = gpFrame(el, `<defs>
      <linearGradient id="${g}wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a7656"/><stop offset="1" stop-color="#7a5a40"/></linearGradient>
      <radialGradient id="${g}br" cx=".38" cy=".32" r=".8"><stop offset="0" stop-color="#ecd19a"/><stop offset=".55" stop-color="#c39a52"/><stop offset="1" stop-color="#85602a"/></radialGradient>
      <radialGradient id="${g}fc" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#fbf8ee"/><stop offset="1" stop-color="#e9e0cc"/></radialGradient>
      <linearGradient id="${g}gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <radialGradient id="${g}lt" cx=".25" cy=".1" r=".9"><stop offset="0" stop-color="#ffe9bf" stop-opacity=".45"/><stop offset="1" stop-color="#ffe9bf" stop-opacity="0"/></radialGradient>
      <filter id="${g}bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <rect width="400" height="250" fill="url(#${g}wd)"/>${[18, 52, 96, 148, 196, 232].map((y, i) => `<path d="M0 ${y} C120 ${y + (i % 2 ? 6 : -5)} 260 ${y + (i % 2 ? -6 : 5)} 400 ${y + 2}" stroke="#5f4634" stroke-opacity=".22" fill="none"/>`).join('')}
    <rect width="400" height="250" fill="url(#${g}lt)"/>
    <g transform="rotate(8 90 222)"><rect x="40" y="214" width="120" height="7" rx="2" fill="#d9b24a"/><path d="M160 214 L174 217.5 L160 221 Z" fill="#e7cfa6"/><path d="M170 216.4 L174 217.5 L170 218.6 Z" fill="#2a2d33"/><rect x="34" y="214" width="8" height="7" fill="#c99a8a"/></g>
    <ellipse cx="${CX + 8}" cy="${CY + 12}" rx="${RR + 6}" ry="${RR + 2}" fill="#1f160e" opacity=".42" filter="url(#${g}bl)"/>
    <circle cx="${CX}" cy="${CY}" r="${RR + 8}" fill="url(#${g}br)"/><circle cx="${CX}" cy="${CY}" r="${RR + 2}" fill="#6f4f22" opacity=".5"/><circle cx="${CX}" cy="${CY}" r="${RR}" fill="url(#${g}fc)"/>
    ${[...Array(64).keys()].map(k => { const a = k * 5.625 * Math.PI / 180, r0 = k % 8 ? RR - 5 : RR - 10; return `<path d="M${rpF(CX + r0 * Math.sin(a))} ${rpF(CY - r0 * Math.cos(a))} L${rpF(CX + (RR - 2) * Math.sin(a))} ${rpF(CY - (RR - 2) * Math.cos(a))}" stroke="#8a7456" stroke-width="${k % 8 ? .6 : 1.2}"/>`; }).join('')}
    <g opacity=".13">${[0, 1, 2, 3].map(k => `<path d="M${CX} ${CY - 40} L${CX + 8} ${CY} L${CX} ${CY + 40} L${CX - 8} ${CY} Z" fill="#5b4a33" transform="rotate(${k * 45} ${CX} ${CY})"/>`).join('')}</g>
    <g class="rpd-labs"></g><g class="rpd-ndl"></g>
    <circle cx="${CX}" cy="${CY}" r="6" fill="url(#${g}br)"/><circle cx="${CX}" cy="${CY}" r="2.2" fill="#5b4a33"/>
    <circle cx="${CX}" cy="${CY}" r="${RR}" fill="url(#${g}gl)" pointer-events="none"/>
    <g class="rpd-card"></g>`, '', 'rp-dial');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '책상 위 황동 나침반. 테두리 안에 권리 이름 여덟 개가 새겨져 있고, 왼쪽에 상황 쪽지가 놓여 있어요');
  const P = gpPanel(F, `<div class="rp-sr"><p id="cno"></p><p id="ctx" aria-live="polite"></p></div>
    <div class="rpd-pick">${R.map((r, k) => `<button type="button" class="rq-rl" data-k="${k}">${esc(r.n)}</button>`).join('')}</div>
    <div class="rpd-ctl"><button type="button" class="rq-turn" id="tl" aria-label="바늘 왼쪽으로">◀</button><button class="btn primary rq-lock" id="lk">고정</button><button type="button" class="rq-turn" id="tr" aria-label="바늘 오른쪽으로">▶</button></div><i id="ndl" hidden></i>`, 'rpd-pn');
  const ndl = P.querySelector('#ndl');
  let at = 0, tgt = 0, ang = 0, vel = 0, last = 0, snap = '';
  const drawLabs = () => {
    $('.rpd-labs').innerHTML = [...P.querySelectorAll('.rq-rl')].map((b, k) => {
      const [x, y] = at8(k), t = R[k].n, w = [...t].length * 6.8 + 10, on = b.classList.contains('on'), ok = b.classList.contains('right'), no = b.classList.contains('miss');
      const mk = ok ? `<circle cx="${rpF(x + w / 2)}" cy="${rpF(y - 8)}" r="5.4" fill="#2f6b47"/>${rpT(x + w / 2, y - 5.6, '✓', { s: 7, c: '#fff', w: 800 })}` : no ? `<circle cx="${rpF(x + w / 2)}" cy="${rpF(y - 8)}" r="5.4" fill="#a33a2e"/>${rpT(x + w / 2, y - 5.4, '!', { s: 7.4, c: '#fff', w: 800 })}` : '';
      return `<g>${on || ok || no ? `<rect x="${rpF(x - w / 2)}" y="${rpF(y - 8)}" width="${rpF(w)}" height="15" rx="3" fill="${ok ? '#e4efe6' : no ? '#f7e3df' : '#2d333b'}"${ok ? ' stroke="#2f6b47"' : no ? ' stroke="#a33a2e"' : ''} stroke-width="1"/>` : ''}${rpT(x, y + 2.6, t, { s: 6.8, c: on && !ok && !no ? '#fff' : '#3a2f22', w: 700 })}${mk}</g>`;
    }).join('');
  };
  const drawCard = () => {
    const no = P.querySelector('#cno').textContent, tx = P.querySelector('#ctx').textContent, L = rpWrap(tx, 10), h = 52 + L.length * 13;
    $('.rpd-card').innerHTML = tx ? `<g transform="rotate(-3 100 ${rpF(36 + h / 2)})"><rect x="44" y="30" width="118" height="${rpF(h)}" rx="2" fill="#1f160e" opacity=".25" transform="translate(3 4)"/><rect x="44" y="30" width="118" height="${rpF(h)}" rx="2" fill="#fbfaf6"/>
      <circle cx="103" cy="34" r="3" fill="#a33a2e"/>${rpT(54, 50, no, { s: 7, c: '#6b6f76', w: 700, a: 'start' })}${L.map((l, i) => rpT(54, 67 + i * 13, l, { s: 8.8, w: 700, a: 'start' })).join('')}
      <path d="M54 ${rpF(h + 14)} H152" stroke="#e3ddd1"/>${rpT(54, h + 25, '어떤 권리와 관련 있나요?', { s: 6.4, c: '#6b6f76', a: 'start' })}</g>` : '';
  };
  const sync = () => {
    const m = (ndl.style.transform.match(/rotate\((-?[\d.]+)deg\)/) || [])[1], n = m ? Math.round(+m / 45) : 0;
    let d = ((n - at) % 8 + 8) % 8; if (d > 4) d -= 8; tgt += d * 45; at = n;
    const k = [...P.querySelectorAll('.rq-rl')].map(b => b.className).join('|') + P.querySelector('#ctx').textContent + P.querySelector('#cno').textContent;
    if (k !== snap) { snap = k; drawLabs(); drawCard(); }
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    vel += ((tgt - ang) * 95 - vel * 10) * dt; ang += vel * dt;
    const a = ang + Math.sin(t * 5.3) * .5;
    $('.rpd-ndl').innerHTML = `<g transform="rotate(${rpF(a)} ${CX} ${CY})"><path d="M${CX} ${CY - 52} L${CX + 6} ${CY} L${CX} ${CY + 42} L${CX - 6} ${CY} Z" fill="#3a3f46"/><path d="M${CX} ${CY - 52} L${CX + 6} ${CY} L${CX - 6} ${CY} Z" fill="#a33a2e"/><path d="M${CX} ${CY - 52} L${CX + 6} ${CY} L${CX} ${CY} Z M${CX} ${CY + 42} L${CX + 6} ${CY} L${CX} ${CY} Z" fill="#000" opacity=".2"/></g>`;
  });
  return F;
}

// ---- 1-2. 짝 찾기: 나무 책상 위에 카드를 펼쳐 둬요 ----
function rpPairDress(el) {
  const fit = el.querySelector('.rq-pair'); if (!fit) return;
  fit.classList.add('rp-pair');
  fit.insertAdjacentHTML('afterbegin', `<svg class="rp-pair-bg" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
    <linearGradient id="rppw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9a7656"/><stop offset="1" stop-color="#76573e"/></linearGradient>
    <radialGradient id="rppl" cx=".3" cy="0" r="1"><stop offset="0" stop-color="#ffe9bf" stop-opacity=".4"/><stop offset="1" stop-color="#ffe9bf" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#rppw)"/>${[24, 70, 118, 166, 214].map((y, i) => `<path d="M0 ${y} C140 ${y + (i % 2 ? 5 : -4)} 260 ${y + (i % 2 ? -5 : 4)} 400 ${y}" stroke="#5f4634" stroke-opacity=".22" fill="none"/>`).join('')}<rect width="400" height="250" fill="url(#rppl)"/></svg>`);
}

// ---- 2-1. 들은 말 가르기: 학생회실. 뒤에서 누군가 말하면, 말이 카드가 되어 책상 위 두 상자 가운데 하나로 들어가요 ----
function rpSortRound(el, done, ctx, G) {
  const items = shuffle(pickLv(G.items)), SEC = byLv(G.sec) || 6;
  let i = 0, score = 0, lock = true, over = false, nl = 0, nr = 0; const wrong = [];
  const g = 'rps', BL = 116, BR = 284, BY = 214;
  const look = G.look || ((who, k) => /선생님/.test(who) ? RPV.teacher : /선배/.test(who) ? RPV.senior : /회장|학생회/.test(who) ? RPV.council : /짝/.test(who) ? RPV.minji : RPV.kids[k % RPV.kids.length]);
  const box = (x, lab, mk, id) => `<g><rect x="${x - 44}" y="${BY - 40}" width="88" height="40" rx="2" fill="#c7a883"/><rect x="${x - 44}" y="${BY - 40}" width="88" height="5" fill="#a9865f"/><g class="rps-stk" data-b="${id}"></g>
    <rect x="${x - 44}" y="${BY - 24}" width="88" height="24" fill="#b8966f"/><rect x="${x - 38}" y="${BY - 21}" width="76" height="17" rx="2" fill="#fbfaf6"/>
    ${rpT(x - 4, BY - 9, lab, { s: 7.8, w: 800 })}<circle cx="${x + 28}" cy="${BY - 12.5}" r="5.6" fill="${id === 'l' ? '#a33a2e' : '#2f6b47'}"/>${rpT(x + 28, BY - 10, mk, { s: 7, c: '#fff', w: 800 })}</g>`;
  const F = gpFrame(el, `<g class="pv-world">${PV.room({ cab: false, boardText: G.board || ' ' })}
      <g class="rps-who"></g>
      <rect x="40" y="${BY}" width="320" height="8" rx="1.5" fill="#a98562"/><rect x="48" y="${BY + 8}" width="304" height="30" fill="#8a6a4e"/><rect x="48" y="${BY + 8}" width="304" height="4" fill="#5f4634" opacity=".5"/>
      ${box(BL, G.bins[0], '!', 'l')}${box(BR, G.bins[1], '✓', 'r')}<g class="rps-fx"></g></g>`, '', 'rp-sort');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', G.aria || '학생회실. 뒤쪽에 선 사람이 말하고, 앞 책상에 "권리 침해" 상자와 "괜찮아요" 상자가 놓여 있어요');
  const A = arcade(F, { lives: 3 });
  const P = gpPanel(F, `<p class="rps-ix"><span id="ix"></span><span>들은 말을 알맞은 상자로 보내요</span></p><div class="rp-sr" id="cd" aria-live="polite"></div>
    <div class="rps-btns"><button type="button" class="rps-b l" id="bl" disabled><i aria-hidden="true">←</i><b>${esc(G.btns[0])}</b><em id="nl">0</em></button><button type="button" class="rps-b r" id="br" disabled><b>${esc(G.btns[1])}</b><em id="nr">0</em><i aria-hidden="true">→</i></button></div>`, 'rps-pn');
  const bL = P.querySelector('#bl'), bR = P.querySelector('#br'), cd = P.querySelector('#cd');
  const SX = PV.floorX(.5, .6), SY = PV.floorY(.6), SS = PV.scaleAt(.6);
  let who = null, fly = null, bub = '', last = 0;
  const card = (x, y, r = 0, o = 1) => `<g transform="translate(${rpF(x)} ${rpF(y)}) rotate(${rpF(r)})" opacity="${rpF(o)}"><rect x="-13" y="-9" width="26" height="18" rx="1.5" fill="#fffdf6" stroke="#d6cfc2" stroke-width=".6"/><path d="M-8 -3 h14 M-8 1 h16 M-8 5 h9" stroke="#8d8578" stroke-width="1"/></g>`;
  const stack = (id, n) => { const x = id === 'l' ? BL : BR; $(`.rps-stk[data-b="${id}"]`).innerHTML = Array.from({ length: Math.min(n, 7) }, (_, j) => `<rect x="${x - 34 + (j % 2) * 2}" y="${BY - 28 - j * 3}" width="68" height="6" rx="1" fill="${j % 2 ? '#f4efe4' : '#fffdf6'}" stroke="#d6cfc2" stroke-width=".5" transform="rotate(${(j % 3 - 1) * 3} ${x} ${BY - 25 - j * 3})"/>`).join(''); };
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    if (who) PV.stepActor(who, dt);
    $('.rps-who').innerHTML = who ? PV.drawActor(who, t) : '';
    let fx = bub;
    if (fly) {
      const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / .6), e = PV.ease(p);
      const x = fly.sx + (fly.tx - fly.sx) * e, y = fly.sy + (fly.ty - fly.sy) * e - Math.sin(p * Math.PI) * 30;
      if (p < 1) fx += card(x, y, p * 300, 1);
      else if (!fly.ok) { const q = Math.min(1, (t - fly.t0 - .6) / .6); fx += card(fly.tx + q * (fly.tx < 200 ? -30 : 30), fly.ty + q * q * (244 - fly.ty), 20 + q * 100, 1 - q * .4); if (q >= 1) fly = null; }
      else fly = null;
    }
    $('.rps-fx').innerHTML = fx;
  });
  const show = () => {
    const it = items[i]; lock = false; bL.disabled = bR.disabled = false;
    const fr = byLv(it.from) || '', txt = byLv(it.t);
    who = PV.actor({ x: SX - 30, y: SY, s: SS, pose: 'idle', look: look(fr, i) });
    Object.assign(who, { gx: SX, sp: 60, then: a => { a.pose = Object.assign({}, PV.POSE.idle, { nh: [28, -112], head: -4 }); } });
    const L = rpWrap(txt, 13);
    bub = rpBub(304, 54, [fr ? fr + ':' : '', ...L].filter(Boolean), { s: 8.2, tx: SX + 10, ty: SY - 152 * SS });
    cd.textContent = `${fr ? fr + ': ' : ''}${txt}`;
    P.querySelector('#ix').textContent = `${i + 1} / ${items.length}`;
    SFX.mid(); F.say(byLv(G.say) || '시간 안에 골라요');
    A.timer(Math.max(2.5, SEC - i * .15), () => pick(null));
  };
  const pick = left => {
    if (lock || over) return; lock = true; A.stop(); bL.disabled = bR.disabled = true;
    const it = items[i], ok = left !== null && !!it.left === left, to = left === null ? (it.left ? 'l' : 'r') : (left ? 'l' : 'r');
    fly = { sx: 304, sy: 74, tx: to === 'l' ? BL : BR, ty: BY - 38, ok }; bub = '';
    if (ok) {
      score++; A.hit(); buzz(true);
      if (left) { P.querySelector('#nl').textContent = ++nl; later(el, 600, () => stack('l', nl)); } else { P.querySelector('#nr').textContent = ++nr; later(el, 600, () => stack('r', nr)); }
      F.say(byLv(it.why), true);
    } else { wrong.push(it.tag || (it.left ? 'L' : 'R')); buzz(false); A.miss(); F.say((left === null ? '시간 초과! ' : '') + byLv(it.why), false); }
    if (who) who.pose = ok ? 'idle' : 'sad';
    i++;
    later(el, ok ? 900 : 1900, () => (i < items.length && A.lives) ? show() : end());
  };
  bL.onclick = () => pick(true); bR.onclick = () => pick(false);
  const keysOff = arKeys(el, e => { if (lock || over) return; if (e.key === 'ArrowLeft') { e.preventDefault(); pick(true); } if (e.key === 'ArrowRight') { e.preventDefault(); pick(false); } });
  const end = () => {
    if (over) return; over = true; A.stop(); keysOff();
    for (let k = i; k < items.length; k++) wrong.push(items[k].tag || (items[k].left ? 'L' : 'R'));
    F.say(''); who = null; bub = '';
    later(el, 600, () => keyCard(F, {
      title: byLv(G.key.title),
      points: pickLv(G.key.points).map(p => ({ i: p.i, t: byLv(p.t), miss: !!p.miss && wrong.includes(p.miss) })),
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보`, next: G.next || '다음으로',
    }, () => done({ score, max: items.length, wrong, skipEnd: true })));
  };
  startPad(F, byLv(G.title), byLv(G.intro).replace(' 카드를 손가락으로 밀어도 돼요.', ''), show);
}

// ---- 2-2. 게시판 돋보기: 초등은 복도 게시판, 중·고는 달빛분식 직원 게시판 ----
const rpPaper = (x, y, w, h, fill, lines, o = {}) => {
  const cx = x + w / 2, top = y + (h - lines.reduce((a, l) => a + (l[1] || 9) * 1.3, 0)) / 2;
  let yy = top;
  return `<g transform="rotate(${o.rot || 0} ${rpF(cx)} ${rpF(y + h / 2)})"><rect x="${x + 2}" y="${y + 3}" width="${w}" height="${h}" rx="1" fill="#1f160e" opacity=".18"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${fill}"/>
    ${lines.map(([t, s = 9, c]) => { yy += s * 1.3; return rpT(o.left ? x + 8 : cx, yy - s * .28, t, { s, c: c || (o.dark ? '#f2ecde' : '#2a2d33'), w: s >= 10 ? 800 : 600, a: o.left ? 'start' : 'middle' }); }).join('')}
    ${o.pin ? `<circle cx="${rpF(cx)}" cy="${y + 4}" r="3" fill="${o.pin}"/><circle cx="${rpF(cx - .8)}" cy="${y + 3.2}" r="1" fill="#fff" opacity=".6"/>` : ''}${o.tape ? `<rect x="${rpF(cx - 12)}" y="${y - 4}" width="24" height="8" fill="#efe6c8" opacity=".85" transform="rotate(-4 ${rpF(cx)} ${y})"/>` : ''}</g>`;
};
function rpHuntArt(e) {
  const g = e ? 'rphe' : 'rphm';
  const cork = (x, y, w, h) => `<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="3" fill="#8a6446"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c9a574"/>${[...Array(40).keys()].map(k => `<circle cx="${x + (k * 53) % w}" cy="${y + (k * 37) % h}" r=".9" fill="#a8845a"/>`).join('')}`;
  if (e) {
    const O = [
      { id: 'rank', x: 30, y: 32, w: 108, h: 56, label: '자리 배치 안내', art: rpPaper(30, 32, 108, 56, '#fbfaf6', [['자리 배치 안내', 10], ['시험 점수 1등부터', 8.4], ['창가 자리 먼저 고르기', 8.4]], { pin: '#a33a2e' }) },
      { id: 'diary', x: 150, y: 34, w: 98, h: 54, label: '일기 공개 쪽지', art: rpPaper(150, 34, 98, 54, '#f4e7b8', [['○○의 일기 공개!', 9.4, '#8a2f24'], ['"나는 사실…"', 8.4], ['다 같이 읽어요 ㅋㅋ', 8.4]], { rot: -3, pin: '#46627a' }) },
      { id: 'only', x: 262, y: 32, w: 108, h: 56, label: '축구부 모집 종이', art: rpPaper(262, 32, 108, 56, '#e3ebef', [['점심 축구부 모집', 10], ['남자만 들어올 수 있음', 8.4, '#8a2f24']], { pin: '#5d7d58' }) },
      { id: 'noask', x: 30, y: 102, w: 116, h: 58, label: '학급 규칙 종이', art: rpPaper(30, 102, 116, 58, '#fbfaf6', [['우리 반 규칙', 10], ['회의 없이 회장이 정함', 8.4, '#8a2f24'], ['불만 있으면 나가기', 8.4]], { rot: 2, pin: '#c9852c' }) },
      { id: 'rest', x: 160, y: 104, w: 102, h: 56, label: '받아쓰기 안내', art: rpPaper(160, 104, 102, 56, '#f3e3e6', [['받아쓰기 틀린 사람', 8.6], ['쉬는 시간 없음!', 10, '#8a2f24']], { pin: '#7a6b94' }) },
      { id: 'lunch', x: 276, y: 102, w: 90, h: 46, label: '급식 차림표', art: rpPaper(276, 102, 90, 46, '#e6efe3', [['이번 주 급식', 9.4], ['월 카레 · 화 국수', 8]], { pin: '#a33a2e' }) },
      { id: 'time', x: 34, y: 170, w: 140, h: 26, label: '시간표', art: rpPaper(34, 170, 140, 26, '#fbfaf6', [['시간표: 1교시 국어 · 2교시 수학', 8]], { tape: 1 }) },
      { id: 'book', x: 190, y: 168, w: 118, h: 30, label: '독서 행사 안내', art: rpPaper(190, 168, 118, 30, '#ece6f0', [['도서실 독서 행사', 8.8], ['누구나 참여해요', 7.6]], { rot: -2, tape: 1 }) },
    ];
    const art = `<defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ebe6dd"/><stop offset="1" stop-color="#dcd4c6"/></linearGradient><radialGradient id="${g}l" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fff3d6" stop-opacity=".4"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="250" fill="url(#${g}w)"/><path d="M0 210 H400 V250 H0 Z" fill="#a1805d"/><path d="M0 210 H400" stroke="#7c6a58" stroke-width="3" stroke-opacity=".4"/>
      ${cork(20, 20, 360, 184)}<rect x="150" y="203" width="100" height="15" rx="2" fill="#c39a52"/><rect x="152" y="205" width="96" height="11" rx="1.5" fill="#d9b874"/>${rpT(200, 213.6, '4학년 1반 게시판', { s: 7.6, w: 800, c: '#3b2c20' })}${O.map(o => o.art).join('')}
      ${rpP('stand', { x: 360, y: 250, scale: .5, flip: true, ...RPV.kids[1] })}${rpP(Object.assign({}, PV.POSE.point, { nh: [40, -128] }), { x: 334, y: 252, scale: .52, flip: true, ...RPV.kids[0] })}
      <rect width="400" height="250" fill="url(#${g}l)" pointer-events="none"/>`;
    return { art, O };
  }
  const O = [
    { id: 'wage', x: 24, y: 30, w: 112, h: 58, label: '시급 안내', art: rpPaper(24, 30, 112, 58, '#fbfaf6', [['알바 시급 안내', 10], ['학생은 수습이라', 8.4], ['시급을 깎아서 줌', 8.8, '#8a2f24']], { pin: '#a33a2e' }) },
    { id: 'fine', x: 146, y: 28, w: 110, h: 58, label: '그릇 벌금 쪽지', art: rpPaper(146, 28, 110, 58, '#f4e7b8', [['그릇 깨면', 9.4], ['1개 5천 원', 9.4, '#8a2f24'], ['월급에서 뺌', 9.4]], { rot: 3, pin: '#46627a' }) },
    { id: 'break', x: 24, y: 100, w: 118, h: 66, label: '근무표', art: rpPaper(24, 100, 118, 66, '#e3ebef', [['주말 근무표', 10], ['오후 2시 ~ 밤 9시', 8.6], ['쉬는 시간 없음', 8.8, '#8a2f24']], { pin: '#5d7d58' }) },
    { id: 'night', x: 152, y: 98, w: 104, h: 68, label: '마감조 공지', art: rpPaper(152, 98, 104, 68, '#f3e3e6', [['고등학생 마감조', 9.4], ['밤 11시까지', 9.4, '#8a2f24'], ['동의서 필요 없음', 8.6]], { rot: -3, pin: '#7a6b94' }) },
    { id: 'contract', x: 290, y: 100, w: 92, h: 32, label: '계산대 메모', art: rpPaper(290, 100, 92, 32, '#f6efc4', [['근로계약서?', 8.8], ['말로 하면 됨', 8.8, '#8a2f24']], { rot: 4, tape: 1 }) },
    { id: 'menu', x: 276, y: 12, w: 116, h: 80, label: '메뉴판', art: `<g><rect x="276" y="12" width="116" height="80" rx="3" fill="#4a3b30"/><rect x="280" y="16" width="108" height="72" fill="#262a2a"/>${rpT(334, 34, '메뉴', { s: 10, c: '#f1e3b9', w: 800 })}${rpT(334, 54, '떡볶이 · 김밥', { s: 8.6, c: '#e9e4da' })}${rpT(334, 72, '순대 · 어묵', { s: 8.6, c: '#e9e4da' })}</g>` },
    { id: 'clean', x: 22, y: 196, w: 120, h: 40, label: '위생 점검표', art: rpPaper(22, 196, 120, 40, '#fbfaf6', [['위생 점검표', 9.4], ['냉장고 온도 확인 완료', 8]], { tape: 1 }) },
    { id: 'hand', x: 156, y: 196, w: 104, h: 40, label: '손 씻기 안내', art: rpPaper(156, 196, 104, 40, '#e3eef0', [['손 씻기 30초', 9.4], ['일하기 전에 꼭!', 8]], { tape: 1 }) },
  ];
  const art = `<defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe6d6"/><stop offset="1" stop-color="#e2d5bf"/></linearGradient><radialGradient id="${g}l" cx=".3" cy="0" r=".9"><stop offset="0" stop-color="#ffe3a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe3a8" stop-opacity="0"/></radialGradient></defs><rect width="400" height="250" fill="url(#${g}w)"/><rect y="186" width="400" height="64" fill="#d9ccb4"/>${[200, 216, 232].map(y => `<path d="M0 ${y} H400" stroke="#c7b79c" stroke-width=".7"/>`).join('')}
    ${cork(18, 16, 246, 160)}<rect x="88" y="170" width="106" height="15" rx="2" fill="#c39a52"/><rect x="90" y="172" width="102" height="11" rx="1.5" fill="#d9b874"/>${rpT(141, 180.6, '달빛분식 직원 게시판', { s: 7.4, w: 800, c: '#3b2c20' })}
    ${rpCounter(g, 270, true)}<rect x="330" y="120" width="16" height="12" rx="2" fill="#e9e4da"/>
    ${rpP(Object.assign({}, PV.POSE.bend, { nh: [36, -30], fh: [28, -34] }), { x: 350, y: 250, scale: .6, flip: true, ...RPV.subin })}
    ${O.map(o => o.art).join('')}<rect width="400" height="250" fill="url(#${g}l)" pointer-events="none"/>`;
  return { art, O };
}
function rpHuntRound(e) {
  const P = rpHuntArt(e), V0 = 0, VW = 400;
  const scene = `<svg viewBox="${V0} 0 ${VW} 250" class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${e ? '복도 게시판. 종이가 여러 장 붙어 있고, 친구 둘이 게시판을 보고 있어요' : '달빛분식 가게 안. 직원 게시판에 공지가 붙어 있고, 동료가 계산대를 닦고 있어요'}">${P.art}</svg>`.replace(/<text /g, '<text data-fit="1" ');
  const spots = P.O.map(o => ({ id: o.id, x: +((o.x - V0) / VW * 100).toFixed(2), y: +(o.y / 2.5).toFixed(2), w: +(o.w / VW * 100).toFixed(2), h: +(o.h / 2.5).toFixed(2), label: o.label }));
  return { scene, spots };
}

// ---- 2-3. 학급 회의: 칠판 앞 진행자인 나, 앉은 친구들. 고른 쪽지가 옆 벽 회의 메모판에 쌓여요 ----
function rpMeetFrame(el, left) {
  const D = .42, U = [.22, .42, .62, .82], K = [RPV.kids[0], RPV.kids[3], RPV.kids[2], RPV.kids[5]];
  const seat = i => ({ x: PV.floorX(U[i], D + .05) + 10 * PV.scaleAt(D), y: PV.floorY(D + .05), s: PV.scaleAt(D + .05) * .94 });
  const F = gpFrame(el, `<g class="pv-world">${PV.room({ cab: false, door: false, boardText: ' ' })}<g class="rpm-q"></g>
      <g><rect x="12" y="62" width="70" height="92" rx="2" fill="#8a6446"/><rect x="16" y="66" width="62" height="84" fill="#c9a574"/>${rpT(47, 78, '회의 메모', { s: 7, w: 800, c: '#4b3a2c' })}<g class="rpm-notes"></g></g>
      <g class="rpm-kids"></g>${U.map(u => PV.desk(u, D)).join('')}<g class="rpm-me"></g><g class="rpm-fx"></g></g>`, left, 'rp-meet');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '학급 회의 시간. 내가 칠판 앞에서 회의를 진행하고, 친구 넷이 앉아 있어요. 옆 벽에 회의 메모판이 있어요');
  gpPanel(F, `<div class="rp-sr"><p class="r-q" id="q"></p></div><div class="r-notes rpm-pick" id="nt"></div>`, 'rpm-pn');
  const P = F.st.querySelector('.rpm-pn'), q = P.querySelector('#q'), nt = P.querySelector('#nt');
  const kids = K.map((lk, i) => { const s = seat(i); return PV.actor({ x: s.x, y: s.y, s: s.s, pose: Object.assign({}, RSIT), look: lk }); });
  const me = PV.actor({ x: 86, y: 240, s: .86, pose: PV.reachTo('stand', { x: 86, y: 240, s: .86 }, 136, 100), look: RPV.me });
  const notes = []; let fx = null, last = 0, seen = '';
  const drawQ = () => { const L = rpWrap(q.textContent, 15); $('.rpm-q').innerHTML = `<rect x="128" y="68" width="144" height="52" fill="#35504a"/>` + L.map((l, i) => rpT(200, 86 + i * 12 - (L.length - 1) * 6, l, { s: 8.6, c: '#eef3ee', w: 700 })).join(''); };
  const drawNotes = () => { $('.rpm-notes').innerHTML = notes.map((n, i) => { const L = rpWrap(n.t, 7).slice(0, 3); return `<g transform="rotate(${[-3, 2, -1][i % 3]} 47 ${98 + i * 22})"><rect x="21" y="${84 + i * 22}" width="52" height="${8 + L.length * 7}" fill="${n.ok ? '#f6efc4' : '#f3e3e6'}"/>${L.map((l, k) => rpT(47, 91 + i * 22 + k * 7, l, { s: 5.4, w: 700 })).join('')}</g>`; }).join(''); };
  const react = () => {
    const bs = [...nt.querySelectorAll('.r-note')]; if (!bs.length || !bs[0].disabled) return;
    const miss = bs.find(b => b.classList.contains('miss')), ok = !miss, pick = miss || bs.find(b => b.classList.contains('right'));
    if (!pick || notes.some(n => n.q === q.textContent)) return;
    notes.push({ q: q.textContent, t: pick.textContent, ok }); drawNotes();
    if (ok) { me.flip = true; me.pose = PV.reachTo('stand', me, 62, 112); } else { me.flip = false; me.pose = 'think'; }
    if (ok) { [0, 2, 3].forEach((k, j) => later(svg, 200 + j * 180, () => { kids[k].pose = Object.assign({}, RSIT, { nh: [14, -168] }); })); fx = rpBub(336, 66, ['"좋아, 그렇게 하자"'], { s: 7.6, c: '#2f6b47', tx: kids[3].x + 4, ty: kids[3].y - 128 * kids[3].s }); }
    else { kids[1].pose = Object.assign({}, RSIT, { head: 30, tilt: 14 }); kids[3].pose = Object.assign({}, RSIT, { head: -10, nh: [20, -120] }); fx = rpBub(336, 66, ['"내 의견은요?"'], { s: 7.6, c: '#a33a2e', tx: kids[3].x + 4, ty: kids[3].y - 128 * kids[3].s }); }
  };
  const sync = () => {
    const k = q.textContent + '|' + [...nt.querySelectorAll('.r-note')].map(b => b.className + b.disabled).join(',');
    if (k === seen) return; seen = k;
    drawQ();
    const bs = nt.querySelectorAll('.r-note');
    if (bs.length && !bs[0].disabled) { fx = null; me.flip = false; me.pose = PV.reachTo('stand', me, 136, 100); kids.forEach((a, i) => { a.pose = Object.assign({}, RSIT, { head: i % 2 ? -4 : 4 }); }); }
    else react();
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'disabled'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    kids.forEach(a => PV.stepActor(a, dt)); PV.stepActor(me, dt);
    $('.rpm-kids').innerHTML = kids.map(a => PV.drawActor(a, t)).join('');
    $('.rpm-me').innerHTML = PV.drawActor(me, t);
    $('.rpm-fx').innerHTML = fx || '';
  });
  return F;
}

// ---- 3-1. 조립: 근로계약서(초등은 우리 반 규칙판)를 사이에 두고 사장님(선생님)과 내가 서 있어요 ----
function rpBuildFrame(el, E, slots, left) {
  const g = 'rpb', X0 = 104, X1 = 296, Y0 = 14, RH = 36, RY = 50;
  const doc = `<div class="r-doc"><ol class="r-slots">${slots.map((s, k) => `<li class="r-slot" data-i="${k}"><b>${esc(s.k)}</b><span>?</span></li>`).join('')}</ol><div class="r-sign"><span class="r-stamp" id="stp"></span></div></div>`;
  const bg = E ? PV.room({ cab: false, board: false, door: false }) : rpShopBg(g, { menu: false, win: 'right' }) + rpCounter(g, 150, false);
  const F = gpFrame(el, `<g class="pv-world">${bg}
      ${E ? rpP(PV.reachTo('stand', { x: 352, y: 246, s: .82, flip: true }, 292, 150), { x: 352, y: 246, scale: .82, flip: true, ...RPV.teacher }) : rpP(PV.reachTo('stand', { x: 352, y: 246, s: .82, flip: true }, 292, 160), { x: 352, y: 246, scale: .82, flip: true, ...RPV.boss })}
      <g transform="rotate(-1.2 200 130)"><rect x="${X0 + 4}" y="${Y0 + 5}" width="${X1 - X0}" height="228" rx="2" fill="#1f160e" opacity=".22"/><rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="228" rx="2" fill="#fbfaf6"/>
        ${rpT(200, Y0 + 20, E ? '우리 반 규칙판' : '근로계약서', { s: 11, w: 800 })}${E ? '' : rpT(200, Y0 + 31, '학습용 가상 문서', { s: 6, c: '#8a8f96' })}
        <g class="rpb-rows"></g>
        <path d="M${X0 + 14} 218 H${X1 - 14}" stroke="#e3ddd1"/>${rpT(X1 - 60, 232, E ? '우리 반 모두' : '근로자 서명', { s: 6.6, c: '#6b6f76' })}<g class="rpb-stamp"></g></g>
      <g class="rpb-me"></g></g>`, left, 'rp-build');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', E ? '교실. 우리 반 규칙판을 사이에 두고 선생님과 내가 서 있어요' : '달빛분식. 근로계약서를 사이에 두고 사장님과 내가 서 있어요');
  const P = gpPanel(F, `<div class="rp-sr" aria-hidden="true">${doc}</div><div class="r-tray rpb-tray" id="tray" aria-live="polite"></div>`, 'rpb-pn');
  const me = PV.actor({ x: 52, y: 248, s: .84, pose: 'idle', look: RPV.me });
  const shake = {}; let last = 0, stampAt = 0, seen = '';
  const rows = t => [...P.querySelectorAll('.r-slot')].map((s, k) => {
    const y = RY + k * RH, now = s.classList.contains('now'), fill = s.classList.contains('filled'), txt = s.querySelector('span').textContent;
    const dx = shake[k] && t - shake[k] < .45 ? Math.sin((t - shake[k]) * 60) * 2.4 : 0, L = fill ? rpWrap(txt, 14).slice(0, 2) : [];
    const bad = shake[k] && t - shake[k] < 2.4 && !fill;
    return `<g transform="translate(${rpF(dx)} 0)">${now ? `<rect x="${X0 + 8}" y="${y - 2}" width="${X1 - X0 - 16}" height="${RH - 4}" rx="3" fill="#f4ecd6" stroke="#b08a4e" stroke-width="1" stroke-dasharray="3 2"/>` : ''}
      ${rpT(X0 + 16, y + 16, s.querySelector('b').textContent, { s: 7.4, w: 800, a: 'start' })}<path d="M${X0 + 66} ${y + 27} H${X1 - 22}" stroke="#cfc8ba" stroke-width=".8"/>
      ${fill ? L.map((l, i) => rpT(X0 + 70, y + 13 + i * 10 + (L.length === 1 ? 5 : 0), l, { s: 7.6, c: '#2a3b4f', w: 600, a: 'start' })).join('') + `<circle cx="${X1 - 16}" cy="${y + 15}" r="5" fill="#2f6b47"/>${rpT(X1 - 16, y + 17.6, '✓', { s: 6.6, c: '#fff', w: 800 })}` : rpT(X0 + 70, y + 20, now ? '어떤 조각이 공정할까요?' : '?', { s: now ? 7 : 8, c: '#9a9488', w: 600, a: 'start' })}
      ${bad ? `<circle cx="${X1 - 16}" cy="${y + 15}" r="5" fill="#a33a2e"/>${rpT(X1 - 16, y + 17.8, '!', { s: 7, c: '#fff', w: 800 })}` : ''}</g>`;
  }).join('');
  const sync = () => {
    const t = performance.now() / 1000;
    P.querySelectorAll('.r-slot').forEach((s, k) => { if (s.classList.contains('shake')) { s.classList.remove('shake'); shake[k] = t; } });
    const now = [...P.querySelectorAll('.r-slot')].findIndex(s => s.classList.contains('now'));
    if (now >= 0) me.pose = PV.reachTo('stand', me, X0 + 12, RY + now * RH + 16);
    if (P.querySelector('#stp').innerHTML && !stampAt) { stampAt = t; me.pose = 'arms'; }
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] });
  PV.loop(svg, () => {
    const t = performance.now() / 1000, dt = Math.min(.05, t - last); last = t;
    PV.stepActor(me, dt);
    const k = [...P.querySelectorAll('.r-slot')].map(s => s.className + s.textContent).join('|') + Object.values(shake).map(v => t - v < 2.4 ? 1 : 0).join('') + (stampAt && t - stampAt < .6 ? t : stampAt);
    if (k !== seen) { seen = k; $('.rpb-rows').innerHTML = rows(t); }
    if (stampAt) { const p = Math.min(1, (t - stampAt) / .35), s = 1.6 - .6 * PV.ease(p); $('.rpb-stamp').innerHTML = `<g transform="translate(${X1 - 44} 226) rotate(-12) scale(${rpF(s)})" opacity="${rpF(Math.min(1, p * 2))}"><circle r="15" fill="none" stroke="#a33a2e" stroke-width="2.4"/><circle r="11.5" fill="none" stroke="#a33a2e" stroke-width=".8"/>${rpT(0, 3.4, '공정', { s: 9, c: '#a33a2e', w: 800 })}</g>`; }
    $('.rpb-me').innerHTML = PV.drawActor(me, t);
  });
  return F;
}

// ---- 3-2. 근무표 고치기: 가게 벽 근무표 막대, 시계, 창밖 하늘이 끝나는 시각을 따라 바뀌어요 ----
function rpShiftFrame(el, ruleHtml, left) {
  const g = 'rpsf', BX0 = 116, BX1 = 288, X = h => BX0 + (h - 6) / 18 * (BX1 - BX0);
  const F = gpFrame(el, `<g class="pv-world"><g class="rpsf-bg"></g><g class="rpsf-boss"></g>${rpCounter(g, 236, true)}<g class="rpsf-board"></g><g class="rpsf-me"></g><g class="rpsf-fx"></g></g>`, left, 'rp-shift');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '달빛분식. 벽에 근무표 막대가 걸려 있고, 계산대 뒤에서 사장님이 근무를 부탁해요. 창밖 하늘은 끝나는 시각에 따라 어두워져요');
  const P = gpPanel(F, `<div class="rp-sr"><p id="dy"></p><p id="rb"></p><div class="rq-tl"><div class="rq-blk" id="blk"><i class="rq-brk" id="brk"></i></div></div></div>
    <div class="rpsf-rule">${ruleHtml}</div>
    <div class="rq-ctls rpsf-ctl">
      <div class="rq-ct"><small>시작</small><button class="rq-st" data-f="s" data-d="-1" aria-label="시작 30분 앞당기기">−</button><b id="vs"></b><button class="rq-st" data-f="s" data-d="1" aria-label="시작 30분 늦추기">+</button></div>
      <div class="rq-ct"><small>끝</small><button class="rq-st" data-f="e" data-d="-1" aria-label="끝 30분 앞당기기">−</button><b id="ve"></b><button class="rq-st" data-f="e" data-d="1" aria-label="끝 30분 늦추기">+</button></div>
      <div class="rq-ct"><small>쉬는 시간</small><button class="rq-bk" id="bk"></button></div>
      <p class="rq-sum" id="sum" aria-live="polite"></p></div>`, 'rpsf-pn');
  const blk = P.querySelector('#blk'), brk = P.querySelector('#brk');
  const boss = PV.actor({ x: 330, y: 184, s: .62, flip: true, pose: 'idle', look: RPV.boss });
  const me = PV.actor({ x: 92, y: 248, s: .9, pose: 'think', look: RPV.me });
  let cur = { s: 10, e: 18, b: 0 }, nShow = 0, last = 0, seen = '', bgKey = '', talk = '';
  const read = () => {
    const l = parseFloat(blk.style.left) || 0, w = parseFloat(blk.style.width) || 0, bw = parseFloat(brk.style.width) || 0;
    const s = Math.round((6 + l / 100 * 18) * 2) / 2, e = Math.round((6 + (l + w) / 100 * 18) * 2) / 2;
    return { s, e, b: Math.round(bw / 100 * (e - s) * 60 / 30) * 30 };
  };
  const board = () => {
    const c = cur, late = c.e > 22, work = c.e - c.s - c.b / 60, long = work > 7;
    const bx = X(c.s), ex = X(Math.min(c.e, 22)), lx = X(c.e), bw = c.b / 60 / (c.e - c.s) * (lx - bx), mid = (bx + lx) / 2;
    return `<g><rect x="104" y="14" width="196" height="74" rx="3" fill="#6a5a4a"/><rect x="108" y="18" width="188" height="66" fill="#fbfaf6"/>
      ${rpT(202, 30, P.querySelector('#dy').textContent || '근무 요청', { s: 7.6, w: 800 })}
      <rect x="${X(22)}" y="38" width="${rpF(X(24) - X(22))}" height="20" fill="#2b3347"/><circle cx="${rpF(X(23) + 3)}" cy="43" r="2.4" fill="#efe9cf"/>
      <rect x="${BX0}" y="38" width="${BX1 - BX0}" height="20" fill="none" stroke="#cfc8ba"/>
      ${[6, 10, 14, 18, 22, 24].map(h => `<path d="M${rpF(X(h))} 58 v3" stroke="#8a8f96"/>${rpT(X(h), 69, h, { s: 6.2, c: '#6b6f76' })}`).join('')}
      <rect x="${rpF(bx)}" y="41" width="${rpF(ex - bx)}" height="14" rx="1.5" fill="${long ? '#b08a4e' : '#5b7a64'}"/>${late ? `<rect x="${rpF(ex)}" y="41" width="${rpF(lx - ex)}" height="14" fill="#a33a2e"/>` : ''}
      ${bw ? `<rect x="${rpF(mid - bw / 2)}" y="41" width="${rpF(bw)}" height="14" fill="#e9e2d4"/><path d="M${rpF(mid - bw / 2)} 55 l${rpF(bw)} -14" stroke="#b5ab98" stroke-width=".8"/>` : ''}
      ${rpT(202, 80, `일하는 시간 ${Math.floor(work)}시간${work % 1 ? ' 30분' : ''}`, { s: 6.8, c: long ? '#8a5a0b' : '#4b5060', w: 700 })}
      ${late ? `<circle cx="${rpF(Math.min(X(24) - 2, lx))}" cy="33" r="5" fill="#a33a2e"/>${rpT(Math.min(X(24) - 2, lx), 35.6, '!', { s: 7, c: '#fff', w: 800 })}` : ''}${long ? `<circle cx="${rpF(bx + 5)}" cy="33" r="5" fill="#b08a4e"/>${rpT(bx + 5, 35.6, '!', { s: 7, c: '#fff', w: 800 })}` : ''}</g>`;
  };
  const sync = () => {
    cur = read();
    const rb = P.querySelector('#rb').textContent, k = [cur.s, cur.e, cur.b, rb, P.querySelector('#dy').textContent].join('|');
    if (k === seen) return;
    if (seen.split('|')[3] !== rb) { nShow++; talk = rb; boss.pose = 'point'; later(svg, 1400, () => { boss.pose = 'idle'; }); }
    seen = k;
    const night = Math.max(0, Math.min(1, (cur.e - 17) / 5)), bk = rpF(night) + '|' + cur.e;
    if (bk !== bgKey) { bgKey = bk; $('.rpsf-bg').innerHTML = rpShopBg(g, { menu: false, win: 'left', night, clock: cur.e, clockX: 338 }); }
    $('.rpsf-board').innerHTML = board();
    me.pose = cur.e > 22 ? Object.assign({}, PV.POSE.sad, { nh: 'mouth' }) : cur.e - cur.s - cur.b / 60 > 7 ? 'sad' : 'think';
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['style', 'class'] });
  $('.rpsf-bg').innerHTML = rpShopBg(g, { menu: false, win: 'left', clock: 18, clockX: 338 });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    PV.stepActor(boss, dt); PV.stepActor(me, dt);
    $('.rpsf-boss').innerHTML = PV.drawActor(boss, t);
    $('.rpsf-me').innerHTML = PV.drawActor(me, t);
    $('.rpsf-fx').innerHTML = talk ? rpBub(236, 96, rpWrap(talk, 15), { s: 7.6, tx: 318, ty: 100 }) : '';
  });
  return F;
}

// ---- 4-1. 권리 상담소 순서 카드: 책상 건너편 손님이 고민을 말하고, 순서가 맞으면 일어서서 고개를 끄덕여요 ----
function rpOrderFrame(el) {
  const g = 'rpo';
  const F = gpFrame(el, `<g class="pv-world">${rpOfficeBg(g)}<g class="rpo-guest"></g><g class="rpo-me"></g>${rpDesk(168, 330, 150)}
      <g><rect x="200" y="140" width="26" height="10" rx="1" fill="#fbfaf6" transform="rotate(-4 213 145)"/><rect x="236" y="138" width="8" height="12" rx="1" fill="#46627a"/><path d="M262 148 L286 144" stroke="#2a2d33" stroke-width="2" stroke-linecap="round"/></g>
      <g class="rpo-fx"></g></g>`, '<span class="el-chip" id="oc"></span>', 'rp-order');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '권리 상담소. 책상 건너편에 손님이 앉아 고민을 말하고, 내가 상담을 맡아요');
  const P = gpPanel(F, `<div class="rp-sr"><p class="rq-gno" id="gno"></p><div id="gf"></div><b id="gw"></b><p id="gq"></p></div>
    <div class="rq-desk rpo-desk"><p class="rq-dh">상담소 순서 카드 <small>먼저 할 일이 위로</small></p><ol class="rq-list" id="ls"></ol></div>`, 'rpo-pn');
  const me = PV.actor({ x: 316, y: 196, s: .8, flip: true, pose: Object.assign({}, RSIT, { nh: [30, -74], fh: [26, -78] }), look: RPV.me });
  let guest = null, fx = '', seen = '', last = 0;
  const sync = () => {
    const no = P.querySelector('#gno').textContent, q = P.querySelector('#gq').textContent, w = P.querySelector('#gw').textContent;
    const lis = [...P.querySelectorAll('#ls li')], chk = lis.some(l => /right|miss/.test(l.className)), all = chk && lis.every(l => l.classList.contains('right'));
    const k = [no, q, chk, all].join('|'); if (k === seen) return; seen = k;
    const idx = /손님 2/.test(no) ? 1 : 0, lk = idx ? RPV.bora : RPV.haneul;
    if (!guest || guest.look !== lk) { guest = PV.actor({ x: 40, y: 200, s: .8, pose: 'idle', look: lk }); Object.assign(guest, { gx: 118, sp: 70, then: a => { a.pose = Object.assign({}, RSIT, { head: 14, nh: [30, -74], fh: [26, -76] }); a.y = 200; } }); }
    const name = `<g><rect x="152" y="6" width="${[...no].length * 6.6 + 14}" height="16" rx="3" fill="#2f3a40"/>${rpT(159, 17.4, no, { s: 7, c: '#f1ead9', w: 700, a: 'start' })}</g>`;
    if (!chk) fx = name + rpBub(150, 34, [w, ...rpWrap(q, 14)], { s: 7.8, tx: 124, ty: 104 });
    else if (all) { guest.pose = Object.assign({}, PV.POSE.cheer, { nh: [20, -150], fh: [8, -90] }); guest.y = 204; fx = name + rpBub(150, 40, ['"이제 무엇부터 할지', '알겠어요. 고마워요!"'], { s: 7.8, c: '#2f6b47', tx: 124, ty: 98 }); }
    else { guest.pose = Object.assign({}, RSIT, { head: 24, tilt: 12, nh: 'mouth' }); fx = name + rpBub(150, 40, ['"음, 그 순서로 하면', '될까요?"'], { s: 7.8, c: '#8a5a0b', tx: 124, ty: 104 }); }
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    PV.stepActor(me, dt); if (guest) PV.stepActor(guest, dt);
    $('.rpo-guest').innerHTML = guest ? `<g><rect x="96" y="160" width="40" height="6" rx="1.5" fill="#6f523c"/><path d="M100 166 V198 M132 166 V198" stroke="#4d3a2b" stroke-width="3"/><rect x="92" y="120" width="6" height="46" rx="2" fill="#6f523c"/></g>` + PV.drawActor(guest, t) : '';
    $('.rpo-me').innerHTML = PV.drawActor(me, t);
    $('.rpo-fx').innerHTML = fx;
  });
  return F;
}

// ---- 4-2. 불공정 격추 배경: 저녁 가게(중·고), 교실 뒤 게시판(초등) ----
function rpShootDeco(e) {
  const g = e ? 'rpse' : 'rpsm';
  const inner = e ? `${PV.room({ cab: false, door: false, boardText: '우리 반 규칙 후보' })}${PV.desk(.2, .5)}${PV.desk(.5, .5)}${PV.desk(.8, .5)}`
    : `${rpShopBg(g, { night: .7, menu: true, win: 'right', clock: 21.5, clockX: 236 })}${rpP('idle', { x: 300, y: 184, scale: .6, flip: true, ...RPV.boss })}${rpCounter(g, 190, true)}`;
  return `<svg class="sh-deco rp-shd" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${inner}<rect width="400" height="250" fill="#f4efe6" opacity=".18"/></svg>`;
}

// ---- 4-3. 결정의 순간: 장면마다 다른 곳, 선택대로 사람들이 움직여요 ----
function rdcScene(kind) {
  let svg = null, LP = null, S = null, last = 0;
  const E = kind === 'e', g = 'rdc';
  const BG = {
    class: () => PV.room({ cab: false, boardText: '쉬는 시간' }) + PV.desk(.25, .6) + PV.desk(.75, .6),
    meet: () => PV.room({ cab: false, boardText: '학급 회의' }),
    gym: () => `<defs><linearGradient id="${g}gy" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6ddd0"/><stop offset="1" stop-color="#d6cbbb"/></linearGradient></defs><rect width="400" height="250" fill="url(#${g}gy)"/>
      ${[40, 120, 200, 280, 360].map(x => `<rect x="${x - 26}" y="26" width="52" height="58" fill="#c9d8df"/><path d="M${x} 26 V84 M${x - 26} 55 H${x + 26}" stroke="#a7a093" stroke-width="2"/>`).join('')}
      <path d="M0 150 H400 V250 H0 Z" fill="#c99a6a"/><path d="M0 196 H400" stroke="#f2ece0" stroke-width="2" opacity=".7"/><ellipse cx="200" cy="200" rx="60" ry="14" fill="none" stroke="#f2ece0" stroke-width="2" opacity=".7"/>`,
    shop: () => rpShopBg(g, { menu: true, win: 'right', clock: 15 }),
    shopN: () => rpShopBg(g, { menu: true, win: 'right', night: .85, clock: 21.5 }),
    home: () => `<defs><linearGradient id="${g}hm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e1d4"/><stop offset="1" stop-color="#d8ccbb"/></linearGradient></defs><rect width="400" height="250" fill="url(#${g}hm)"/>
      <rect x="250" y="30" width="96" height="70" rx="2" fill="#6a5a4a"/><rect x="254" y="34" width="88" height="62" fill="#e6d7b8"/><path d="M298 34 V96 M254 65 H342" stroke="#6a5a4a" stroke-width="3"/>
      <path d="M0 190 H400 V250 H0 Z" fill="#b89c80"/><g><rect x="30" y="140" width="150" height="46" rx="6" fill="#62738a"/><rect x="30" y="128" width="40" height="24" rx="6" fill="#d8dce2"/></g>`,
  };
  const sit = (o = {}) => Object.assign({}, RSIT, o);
  const SETS = E ? {
    n1: { bg: 'class', aria: '쉬는 시간 교실. 짝 민지가 내 일기장을 휴대폰으로 찍으려 해요', a: { mj: { x: 232, y: 236, s: .84, flip: true, pose: 'phone', look: RPV.minji }, me: { x: 150, y: 238, s: .84, pose: 'idle', look: RPV.me } }, over: () => `<g transform="translate(196 190) rotate(-6)"><rect x="-14" y="-10" width="28" height="20" rx="1.5" fill="#c9a06a"/><rect x="-12" y="-8" width="24" height="16" fill="#fbf4e2"/><path d="M-9 -3 h18 M-9 1 h16 M-9 5 h12" stroke="#a89c86" stroke-width=".8"/></g>` },
    n2: { bg: 'meet', aria: '교실. 회장이 칠판 앞에서 "규칙은 내가 정할게"라고 해요', a: { hj: { x: 150, y: 222, s: .76, pose: 'point', look: RPV.council }, k1: { x: 250, y: 236, s: .76, pose: sit(), flip: true, look: RPV.kids[3] }, me: { x: 318, y: 240, s: .8, pose: sit(), flip: true, look: RPV.me } } },
    n3: { bg: 'class', aria: '교실. 하준이가 혼자 서서 속상해하고, 뒤에서 모둠 친구들이 모여 있어요', a: { hj: { x: 250, y: 236, s: .82, flip: true, pose: 'sad', look: RPV.hajun }, k1: { x: 80, y: 206, s: .64, pose: 'idle', look: RPV.kids[0] }, k2: { x: 110, y: 206, s: .64, pose: 'idle', flip: true, look: RPV.kids[1] }, me: { x: 170, y: 240, s: .84, pose: 'idle', look: RPV.me } } },
    n4: { bg: 'gym', aria: '체육관. 배가 아픈 나에게 친구들이 참고 뛰라고 해요', a: { k1: { x: 260, y: 228, s: .78, flip: true, pose: 'point', look: RPV.kids[5] }, k2: { x: 310, y: 226, s: .76, flip: true, pose: 'arms', look: RPV.kids[2] }, me: { x: 160, y: 236, s: .82, pose: Object.assign({}, PV.POSE.sad, { nh: [8, -86], fh: [2, -88] }), look: RPV.me } } },
    n5: { bg: 'meet', aria: '학급 회의. 선생님 앞에서 휴대폰 규칙을 두고 의견이 둘로 나뉘었어요', a: { tc: { x: 112, y: 200, s: .64, pose: 'point', look: RPV.teacher }, k1: { x: 180, y: 236, s: .76, pose: sit(), look: RPV.kids[0] }, k2: { x: 250, y: 236, s: .76, pose: sit(), flip: true, look: RPV.kids[4] }, me: { x: 322, y: 240, s: .8, pose: sit(), flip: true, look: RPV.me } } },
  } : {
    n1: { bg: 'shop', aria: '월급날 오후 달빛분식. 사장님이 월급을 다음 달에 주겠다고 해요', a: { bs: { x: 270, y: 184, s: .62, flip: true, pose: 'arms', look: RPV.boss }, me: { x: 160, y: 244, s: .86, pose: 'idle', look: RPV.me } }, ctr: 200 },
    n2: { bg: 'shop', aria: '가게 계산대. 손님이 주문이 늦었다며 큰 소리를 내요', a: { cu: { x: 110, y: 244, s: .88, pose: 'shout', look: RPV.guest }, me: { x: 290, y: 184, s: .62, flip: true, pose: 'sad', look: RPV.me } }, ctr: 220 },
    n3: { bg: 'shop', aria: '가게 뒤쪽. 동료 수빈이가 쉬는 시간을 한 번도 못 받았다고 털어놔요', a: { sb: { x: 230, y: 242, s: .84, flip: true, pose: 'sad', look: RPV.subin }, me: { x: 150, y: 244, s: .84, pose: 'idle', look: RPV.me } } },
    n4: { bg: 'shopN', aria: '밤 9시 반 달빛분식. 사장님이 다음 달부터 밤 11시 마감까지 해 달라고 해요', a: { bs: { x: 272, y: 184, s: .62, flip: true, pose: 'point', look: RPV.boss }, me: { x: 150, y: 244, s: .86, pose: 'think', look: RPV.me } }, ctr: 200 },
    n5: { bg: 'home', aria: '집 거실. 마지막 월급이 일한 시간보다 적게 들어온 것을 보고, 부모님과 이야기해요', a: { pa: { x: 250, y: 238, s: .84, flip: true, pose: 'idle', look: RPV.parent }, me: { x: 160, y: 240, s: .84, pose: 'phone', look: RPV.me } } },
  };
  const talk = (a, txt, col = '#2f6b47') => () => rpBub(Math.min(310, Math.max(100, a.x + (S && S.st && S.st.ctr && a.y > 200 ? -10 : a.x < 200 ? 70 : 20))), Math.max(36, a.y - 178 * a.s - 20), rpWrap(txt, 16), { s: 7.8, c: col, tx: a.x, ty: a.y - 158 * a.s });
  const build = id => {
    const st = SETS[id] || SETS.n1;
    svg.innerHTML = `<g class="pv-world">${BG[st.bg]()}<g class="rdc-act"></g>${st.ctr ? rpCounter(g, st.ctr, true) : ''}<g class="rdc-front"></g><g class="rdc-over"></g><g class="rdc-fx"></g></g><rect class="rdc-dim" width="400" height="250" fill="#0d0f12" opacity="0" pointer-events="none"/>`;
    S = { id, st, a: {}, dim: 0, gdim: 0, fx: null, over: st.over || null };
    Object.entries(st.a).forEach(([k, o]) => { S.a[k] = PV.actor(Object.assign({}, o)); });
    svg.setAttribute('aria-label', st.aria);
  };
  const render = (t, dt) => {
    const all = Object.values(S.a).sort((p, q) => p.y - q.y);
    all.forEach(a => PV.stepActor(a, dt));
    const back = S.st.ctr ? all.filter(a => a.y < 200) : all, front = S.st.ctr ? all.filter(a => a.y >= 200) : [];
    svg.querySelector('.rdc-act').innerHTML = back.map(a => PV.drawActor(a, t)).join('');
    svg.querySelector('.rdc-front').innerHTML = front.map(a => PV.drawActor(a, t)).join('');
    svg.querySelector('.rdc-over').innerHTML = S.over ? S.over(t) : '';
    S.dim += (S.gdim - S.dim) * Math.min(1, dt * 2); svg.querySelector('.rdc-dim').setAttribute('opacity', rpF(S.dim));
    svg.querySelector('.rdc-fx').innerHTML = S.fx ? S.fx(t) : '';
  };
  const other = () => Object.entries(S.a).filter(([k]) => k !== 'me').map(([, a]) => a)[0];
  const SAY = E ? {
    n1: { good: '"그건 내 비밀이야. 지워 줘"', mid: '…', bad: '"나도 네 거 찍을 거야"' },
    n2: { good: '"다 같이 회의해서 정하자"', mid: '…', bad: '"그럼 나도 마음대로 할래"' },
    n3: { good: '"우리 모둠에 같이 하자"', mid: '"속상했겠다"', bad: '"원래 그런 거야"' },
    n4: { good: '"선생님, 배가 아파요"', mid: '…', bad: '"쟤 꾀병이래"' },
    n5: { good: '"양쪽 까닭부터 들어 보자"', mid: '"빨리 다수결 하자"', bad: '…' },
  } : {
    n1: { good: '"정한 날에 받는 월급이에요. 날짜를 적어 주세요"', mid: '"네, 기다릴게요"', bad: '"그만둘래요"' },
    n2: { good: '"사장님, 응대를 바꿔 주세요"', mid: '"…죄송합니다"', bad: '"왜 반말하세요!"' },
    n3: { good: '"근무 기록부터 같이 정리하자"', mid: '"알바는 원래 그래"', bad: '…' },
    n4: { good: '"밤 10시 넘는 일은 동의와 인가가 필요해요"', mid: '"네, 할게요"', bad: '"시급 더 주면 할게요"' },
    n5: { good: '"계약서랑 근무 기록 챙겨서 물어볼게요"', mid: '"그냥 친구한테 말할래"', bad: '"SNS에 올려야지"' },
  };
  const REP = E ? {
    n1: { good: '"미안, 지울게"', bad: '"흥, 맘대로 해"' },
    n2: { good: '"좋아, 회의로 정하자"', bad: '"그럼 회의는 없어"' },
    n3: { good: '"고마워, 같이 할래"', mid: '"응…"' },
    n4: { good: '"얼른 선생님께 가"', bad: '"진짜 아픈 거야?"' },
    n5: { good: '"좋은 방법이야"', mid: '"먼저 까닭을 들어 볼까?"' },
  } : {
    n1: { good: '"그래, 사흘 안에 줄게"', mid: '"고맙다, 나중에 줄게"', bad: '"어, 잠깐만…"' },
    n2: { good: '"…제가 너무했네요"', mid: '"빨리 좀 해요!"', bad: '"뭐라고요?"' },
    n3: { good: '"고마워, 같이 정리하자"', mid: '"그런가…"' },
    n4: { good: '"그렇구나, 10시 전까지만 하자"', mid: '"고맙다, 잘 부탁해"', bad: '"그래, 조금 더 줄게"' },
    n5: { good: '"같이 가 보자"', mid: '"어른께도 꼭 말하자"', bad: '"올리기 전에 먼저 확인하자"' },
  };
  const paper = () => `<g><path d="M204 139 L238 139 L244 133 L210 133 Z" fill="#fbfaf6" stroke="#cfc6b6" stroke-width=".6"/><path d="M212 135.5 H236 M210 137.2 H230" stroke="#9aa0a8" stroke-width=".7"/><path d="M246 137 l12 -2" stroke="#3a3f46" stroke-width="1.6" stroke-linecap="round"/><path d="M224 140 V150" stroke="#e9dcc4" stroke-width=".8"/><rect x="198" y="150" width="52" height="19" rx="3" fill="#fbfaf6" stroke="#cfc6b6" stroke-width=".6"/>${rpT(224, 158, '월급 약속', { s: 5.6, w: 800, c: '#23262c' })}${rpT(224, 166, '사흘 안에', { s: 5.2, c: '#2f6b47', w: 700 })}</g>`;
  return {
    mount(el) { svg = el; },
    show(id) { if (LP) LP.stop(); build(id); last = 0; LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); }); },
    react(id, c) {
      const me = S.a.me, o = other(), tag = c.tag, good = tag === 'good', bad = tag === 'bad', col = good ? '#2f6b47' : bad ? '#a33a2e' : '#8a5a0b';
      const line = (SAY[id] || {})[tag] || '…';
      if (me) { me.pose = good ? (me.pose && me.pose.chair ? sit({ nh: [14, -168] }) : 'arms') : bad ? (me.pose && me.pose.chair ? sit({ head: -10 }) : 'shout') : (me.pose && me.pose.chair ? sit({ head: 24, tilt: 12 }) : 'sad'); }
      S.fx = line !== '…' && me ? talk(me, line, col) : null;
      if (id === 'n1' && E) S.over = good ? null : S.over;
      later(svg, 1300, () => {
        if (o) o.pose = good ? (o.pose && o.pose.chair ? sit({ head: -6 }) : 'idle') : bad ? (o.pose && o.pose.chair ? sit({ head: 20 }) : 'arms') : (o.pose && o.pose.chair ? sit() : 'idle');
        if (good && o && !(o.pose && o.pose.chair) && me && !(me.pose && me.pose.chair)) Object.assign(o, { gx: o.x + (me.x - o.x) * .35, sp: 50 });
        const r = (REP[id] || {})[tag]; S.fx = r && o ? talk(o, r, '#23262c') : null;
        if (good && id === 'n1' && !E) S.over = paper;
        if (bad) S.gdim = .2; else if (!good) S.gdim = .1;
      });
    },
  };
}

// ---- 스테이지 그림 ----
function rqQuestPro(id) {
  const wrap = (inner, label) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
  const rose = (x, y, r, dir) => { const a = { N: 0, E: 90, S: 180, W: 270 }[dir]; return `<g transform="translate(${x} ${y})"><circle r="${r + 4}" fill="#c39a52"/><circle r="${r}" fill="#fbf8ee"/><g transform="rotate(${a})"><path d="M0 ${-r + 5} L5 0 L0 ${r - 5} L-5 0 Z" fill="#3a3f46"/><path d="M0 ${-r + 5} L5 0 L-5 0 Z" fill="#a33a2e"/></g><circle r="2.4" fill="#5b4a33"/>${rpT(0, -r - 8, { N: '북쪽', E: '동쪽', S: '남쪽', W: '서쪽' }[dir], { s: 8, w: 800, c: '#23262c' })}</g>`; };
  if (id === 'q1') return wrap(`${PV.room({ cab: false, boardText: '권리와 책임은 한 쌍' })}${PV.desk(.3, .5)}${PV.desk(.7, .5)}
    ${rpP(RSIT, { x: PV.floorX(.3, .54) + 8, y: PV.floorY(.54), scale: PV.scaleAt(.54) * .94, ...RPV.kids[0] })}${PV.desk(.3, .5)}
    ${rpP(Object.assign({}, PV.POSE.carry, { nh: [20, -102], fh: [14, -100] }), { x: 200, y: 244, scale: .9, ...RPV.me })}<g transform="translate(222 152)"><circle r="9" fill="#c39a52"/><circle r="7" fill="#fbf8ee"/><path d="M0 -5 L2 0 L0 5 L-2 0 Z" fill="#a33a2e"/></g>
    ${rpP('wave', { x: 316, y: 240, scale: .84, flip: true, ...RPV.minji })}${rose(52, 212, 18, 'N')}`, '북쪽 교실: 나침반을 든 내가 교실에 들어서고, 짝 민지가 손을 흔들어요');
  if (id === 'q2') return wrap(`${PV.room({ cab: false, boardText: '학생회실' })}<rect x="90" y="186" width="220" height="8" rx="2" fill="#a98562"/><rect x="98" y="194" width="204" height="40" fill="#8a6a4e"/>
    ${rpP(RSIT, { x: 140, y: 214, scale: .66, ...RPV.council })}${rpP(Object.assign({}, RSIT, { nh: [14, -168] }), { x: 262, y: 214, scale: .66, flip: true, ...RPV.kids[2] })}<rect x="90" y="186" width="220" height="8" rx="2" fill="#a98562"/><rect x="98" y="194" width="204" height="40" fill="#8a6a4e"/>
    ${rpP('point', { x: 200, y: 246, scale: .9, ...RPV.me })}${rpBub(300, 60, ['"내 의견도', '말할게요"'], { s: 8, c: '#2f6b47', tx: 268, ty: 118 })}${rose(52, 212, 18, 'E')}`, '동쪽 학생회실: 회의 탁자에서 손을 들고 의견을 말해요');
  if (id === 'q3') return wrap(`${rpShopBg('rq3', { menu: true, win: 'right', clock: 15 })}${rpP('point', { x: 270, y: 184, scale: .62, flip: true, ...RPV.boss })}${rpCounter('rq3', 190, true)}
    ${rpP(Object.assign({}, PV.POSE.carry, { nh: [24, -104], fh: [18, -100] }), { x: 150, y: 246, scale: .9, ...RPV.me })}<g transform="translate(176 146) rotate(-6)"><rect x="-14" y="-18" width="28" height="36" fill="#fbfaf6"/><path d="M-9 -10 h18 M-9 -4 h18 M-9 2 h14 M-9 8 h16" stroke="#8d8578" stroke-width=".9"/></g>${rose(52, 212, 18, 'S')}`, '남쪽 달빛분식: 일을 시작하기 전에 근로계약서를 먼저 받아 들어요');
  if (id === 'q3e') return wrap(`${PV.room({ cab: false, board: false, boardText: '' })}<rect x="126" y="60" width="148" height="92" rx="2" fill="#8a6446"/><rect x="130" y="64" width="140" height="84" fill="#c9a574"/>${rpT(200, 78, '우리 반 규칙판', { s: 8.6, w: 800, c: '#3b2c20' })}
    ${['사진은 허락받고', '쉬는 시간은 쉬어요', '모둠은 골고루'].map((t, i) => rpPaper(140, 86 + i * 20, 120, 16, i % 2 ? '#f6efc4' : '#fbfaf6', [[t, 7.2]], { rot: i % 2 ? 1.5 : -1 })).join('')}
    ${rpP(PV.reachTo('stand', { x: 100, y: 240, s: .86 }, 140, 120), { x: 100, y: 240, scale: .86, ...RPV.me })}${rpP('cheer', { x: 310, y: 240, scale: .82, flip: true, ...RPV.kids[1] })}${rose(352, 60, 16, 'S')}`, '남쪽 우리 반 규칙판: 함께 정한 규칙 종이를 붙여요');
  return wrap(`${rpOfficeBg('rq4')}${rpP(RSIT, { x: 118, y: 200, scale: .8, ...RPV.bora })}${rpP(Object.assign({}, RSIT, { nh: [30, -74] }), { x: 316, y: 196, scale: .8, flip: true, ...RPV.me })}${rpDesk(168, 330, 150)}
    ${rpBub(150, 40, ['"월급이 안 들어왔어요"'], { s: 8, tx: 124, ty: 104 })}${rose(360, 214, 16, 'W')}`, '서쪽 권리 상담소: 고민을 가진 손님과 책상을 사이에 두고 상담해요');
}
if (typeof HALLS === 'object') { const H = HALLS.find(h => h.id === 'rights'); if (H) H.questArtPro = id => rqQuestPro(id); }
if (typeof RIGHTS_DC === 'object') ['e', 'm'].forEach(k => { RIGHTS_DC[k].scene = () => (rpOn() ? rdcScene(k) : null); });

// ---- 첫 화면: 나침반 바늘이 북, 동, 남, 서로 돌 때마다 장소가 바뀌어요 ----
if (typeof HERO === 'object') HERO.rights = cover => {
  if (!cover || typeof PV !== 'object' || !HERO.mount) return;
  const Z = [['북쪽 · 교실', '권리 이름 알기'], ['동쪽 · 학생회실', '함께 정하기'], ['남쪽 · 달빛분식', '일하는 청소년의 권리'], ['서쪽 · 상담소', '혼자 참지 않기']];
  const bgs = [PV.room({ cab: false, boardText: '권리와 책임은 한 쌍' }) + PV.desk(.62, .4), PV.room({ cab: false, boardText: '학생회실' }), rpShopBg('rph', { menu: true, win: 'right', clock: 15 }) + rpCounter('rph', 190, true), rpOfficeBg('rpho') + rpDesk(150, 290, 150)];
  const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="권리 나침반. 바늘이 북쪽 교실, 동쪽 학생회실, 남쪽 가게, 서쪽 상담소를 차례로 가리켜요">
    ${bgs.map((b, i) => `<g class="rph-bg" data-i="${i}" opacity="${i ? 0 : 1}">${b}</g>`).join('')}<g class="who"></g><g class="cmp"></g><g class="lab"></g></svg>`;
  HERO.mount(cover, { svg, title: '권리 나침반 여행', sub: '교실, 학생회실, 아르바이트 가게, 권리 상담소에서 내 권리와 친구의 권리를 지켜요', period: 16, still: .1, tick(s, k) {
    const zi = Math.min(3, Math.floor(k * 4)), ph = (k * 4) % 1;
    s.querySelectorAll('.rph-bg').forEach((b, i) => { const o = i === zi ? Math.min(1, ph * 5) : i === (zi + 3) % 4 ? Math.max(0, 1 - ph * 5) : 0; b.setAttribute('opacity', rpF(o)); });
    const walk = Math.min(1, ph * 1.6), mx = 60 + walk * 120, step = ph < .62;
    const mePose = step ? PV.walkPose(ph * 26, false) : zi === 1 ? 'point' : zi === 2 ? Object.assign({}, PV.POSE.carry, { nh: [24, -104], fh: [18, -100] }) : zi === 3 ? 'idle' : 'wave';
    let who = rpP(mePose, { x: mx, y: 238, scale: .9, ...RPV.me });
    if (zi === 0) who = rpP(RSIT, { x: PV.floorX(.62, .44) + 8, y: PV.floorY(.44), scale: PV.scaleAt(.44) * .94, ...RPV.minji }) + PV.desk(.62, .4) + who;
    if (zi === 1) who = rpP(Object.assign({}, RSIT, { nh: [14, -168] }), { x: 262, y: 214, scale: .66, flip: true, ...RPV.council }) + `<rect x="200" y="186" width="150" height="8" rx="2" fill="#a98562"/><rect x="208" y="194" width="134" height="40" fill="#8a6a4e"/>` + who;
    if (zi === 2) who = rpP('point', { x: 290, y: 184, scale: .62, flip: true, ...RPV.boss }) + rpCounter('rph', 190, true) + who + (step ? '' : `<g transform="translate(206 146) rotate(-6)"><rect x="-14" y="-18" width="28" height="36" fill="#fbfaf6"/><path d="M-9 -10 h18 M-9 -4 h18 M-9 2 h14" stroke="#8d8578" stroke-width=".9"/></g>`);
    if (zi === 3) who = rpP(Object.assign({}, RSIT, { nh: [30, -74] }), { x: 270, y: 196, scale: .8, flip: true, ...RPV.teacher }) + rpDesk(150, 290, 150) + who;
    s.querySelector('.who').innerHTML = who;
    const tgt = zi * 90 + (ph < .12 ? -90 * (1 - ph / .12) * (1 - ph / .12) : 0) + Math.sin(k * 60) * 1.2;
    s.querySelector('.cmp').innerHTML = `<g transform="translate(336 196)"><circle r="30" fill="#000" opacity=".15" transform="translate(2 3)"/><circle r="30" fill="#c39a52"/><circle r="26" fill="#fbf8ee"/>
      ${['북', '동', '남', '서'].map((d, i) => rpT(19 * Math.sin(i * Math.PI / 2), -19 * Math.cos(i * Math.PI / 2) + 2.8, d, { s: 7, w: 800, c: i === zi ? '#a33a2e' : '#5b4a33' })).join('')}
      <g transform="rotate(${rpF(tgt)})"><path d="M0 -15 L4 0 L0 15 L-4 0 Z" fill="#3a3f46"/><path d="M0 -15 L4 0 L-4 0 Z" fill="#a33a2e"/></g><circle r="2" fill="#5b4a33"/></g>`;
    s.querySelector('.lab').innerHTML = Z.map(([n, tt], i) => { const on = i === zi; return `<g transform="translate(12 ${30 + i * 36})" opacity="${on ? 1 : .55}"><rect width="104" height="30" rx="6" fill="${on ? '#1b1d22' : '#fbfaf7'}"/>${rpT(9, 13, n, { s: 7.6, c: on ? '#fff' : '#23262c', w: 800, a: 'start' })}${rpT(9, 24, tt, { s: 6, c: on ? '#d8dbe0' : '#6b6f76', a: 'start' })}</g>`; }).join('');
  } });
};
