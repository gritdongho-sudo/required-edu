// 안전한 집 신호(가정폭력·아동학대 예방관) 새 디자인. 상담실 「마음 우체국」과 교실, 복도, 밤의 내 방이 한 장면 안에서 천천히 움직여요.
// 이 주제를 실제로 겪는 학생이 있을 수 있어요. 움직임은 느리고 조용하게, 폭력이나 다친 장면은 그리지 않아요. 도움 번호는 js/help.js 의 확인된 번호만 써요.
// 모든 인물과 학교는 가상입니다.
const fmOn = () => typeof rpOn === 'function' && rpOn();
const FMV = {
  me: { shirt: '#5f7a6a', pants: '#2f3540', tone: 1, style: 'short', hair: 1 },
  harin: { shirt: '#9a6f7e', pants: '#343a46', tone: 0, style: 'long', hair: 2 },
  harinS: { shirt: '#9a6f7e', pants: '#343a46', tone: 0, style: 'long', hair: 2, sleeve: 'short' },
  tc: { shirt: '#6d6a8e', pants: '#2b2f36', tone: 2, style: 'bob', hair: 0, sleeve: 'long' },
  hr: { shirt: '#4f6a86', pants: '#2b2f36', tone: 1, style: 'short', hair: 3, sleeve: 'long' },
  mom: { shirt: '#8a7a5c', pants: '#3a3f46', tone: 1, style: 'bob', hair: 1, sleeve: 'long' },
  kids: [
    { shirt: '#5d7d68', pants: '#2b2f36', tone: 2, style: 'short', hair: 2, sleeve: 'long' }, { shirt: '#7a6b94', pants: '#343a44', tone: 0, style: 'bob', sleeve: 'long' },
    { shirt: '#b08a4e', pants: '#2f3540', tone: 1, style: 'short', sleeve: 'long' }, { shirt: '#4d6a86', pants: '#2b2f36', tone: 2, style: 'tail', hair: 3, sleeve: 'long' },
  ],
};
const fmT = (x, y, t, o = {}) => rpT(x, y, t, o);
const fmF = n => rpF(n);
const fmP = (pose, o) => rpP(pose, o);
const FM_SIT = Object.assign({}, PV.POSE.sit, { chair: false });
const fmSit = (o = {}) => Object.assign({}, FM_SIT, o);

// 작은 말풍선: 가운데 x, 위쪽 y. tx,ty 는 꼬리 끝
function fmTag(x, y, txt, o = {}) {
  const s = o.s || 7.6, w = [...txt].length * s * .95 + 14, h = s + 10;
  const cx = Math.min((o.hi || 396) - w / 2, Math.max((o.lo || 4) + w / 2, x));
  const tail = o.tx !== undefined ? `<path d="M${fmF(o.tx - 3)} ${fmF(y + h - .5)} L${fmF(o.tx)} ${fmF(o.ty)} L${fmF(o.tx + 3)} ${fmF(y + h - .5)} Z" fill="#fbfaf7"/>` : '';
  return `<g><rect x="${fmF(cx - w / 2)}" y="${fmF(y)}" width="${fmF(w)}" height="${fmF(h)}" rx="5" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".7"/>${tail}${fmT(cx, y + h / 2 + s * .36, txt, { s, c: o.c || '#23262c', w: 700 })}</g>`;
}
const fmSay = (a, txt, col) => fmTag(a.x, a.y - 178 * (a.s || a.scale || 1) - 16, txt, { c: col, tx: a.x + 4, ty: a.y - 170 * (a.s || a.scale || 1) });
const fmNote = (txt, col = '#2f6b47') => `<g><rect x="96" y="10" width="208" height="20" rx="5" fill="#fbfaf7" opacity=".96" stroke="#d9d3c8" stroke-width=".6"/>${fmT(200, 24, txt, { s: 8.2, c: col, w: 800 })}</g>`;

// ---- 소품 ----
// 편지 봉투: 가운데 (x, y)
function fmEnv(x, y, s = 1, r = 0, o = {}) {
  return `<g transform="translate(${fmF(x)} ${fmF(y)}) rotate(${fmF(r)}) scale(${s})"><rect x="-13" y="-8.5" width="26" height="17" rx="1.5" fill="#1f160e" opacity=".12" transform="translate(1 1.5)"/><rect x="-13" y="-8.5" width="26" height="17" rx="1.5" fill="${o.c || '#fbf6ea'}" stroke="#d8cdb8" stroke-width=".6"/><path d="M-13 -8 L0 1.5 L13 -8" fill="none" stroke="#cdbfa6" stroke-width=".8"/>${o.seal ? '<circle cx="0" cy="1.5" r="2.6" fill="#b5544a"/>' : ''}${o.stamp ? `<rect x="6" y="-6.4" width="5" height="6" fill="${o.stamp}"/>` : ''}</g>`;
}
// 나무 책상(옆모습). 윗면 y
const fmDesk = (x0, x1, y, o = {}) => `<g><rect x="${x0}" y="${y}" width="${x1 - x0}" height="8" rx="1.5" fill="#a07e5e"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="2.2" fill="#bf9d78"/><rect x="${x0 + 6}" y="${y + 8}" width="${x1 - x0 - 12}" height="${o.h || 40}" fill="#86674c"/><path d="M${x0 + 6} ${y + 24} H${x1 - 6}" stroke="#76593f" stroke-width="1"/></g>`;
// 스탠드 조명. 갓 가운데 (x, y)
const fmLamp = (x, y, g, on = 1) => `<g><radialGradient id="${g}lg" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#ffe6b0" stop-opacity="${.55 * on}"/><stop offset="1" stop-color="#ffe6b0" stop-opacity="0"/></radialGradient><path d="M${x - 46} ${y + 80} L${x - 6} ${y + 4} L${x + 6} ${y + 4} L${x + 46} ${y + 80} Z" fill="url(#${g}lg)"/><path d="M${x + 2} ${y + 4} L${x + 14} ${y + 46} L${x + 4} ${y + 80}" stroke="#4a4f57" stroke-width="2" fill="none"/><path d="M${x - 11} ${y + 5} L${x - 6} ${y - 7} L${x + 8} ${y - 7} L${x + 13} ${y + 5} Z" fill="#c9a86a"/><ellipse cx="${x + 4}" cy="${y + 81}" rx="9" ry="2.4" fill="#4a4f57"/></g>`;
// 우체통: 아래 가운데 (x, y). o.lab, o.sub, o.c, o.shut, o.glow
function fmPost(x, y, s = 1, o = {}) {
  const c = o.c || '#b5544a';
  return `<g transform="translate(${fmF(x)} ${fmF(y)}) scale(${s})"><ellipse cx="0" cy="1" rx="22" ry="3.4" fill="#000" opacity=".16"/>
    ${o.glow ? `<ellipse cx="0" cy="-44" rx="32" ry="40" fill="#fff3d0" opacity="${fmF(o.glow * .6)}"/>` : ''}
    <rect x="-3" y="-20" width="6" height="20" fill="#4a4f57"/><path d="M-18 -20 V-66 Q-18 -80 0 -80 Q18 -80 18 -66 V-20 Z" fill="${c}"/><path d="M12 -20 V-68 Q12 -76 6 -79 Q18 -76 18 -66 V-20 Z" fill="#000" opacity=".12"/>
    <rect x="-11" y="-66" width="22" height="3.4" rx="1.2" fill="#2b2f36"/><rect x="-14" y="-56" width="28" height="${o.sub ? 24 : 16}" rx="2" fill="#fbfaf6"/>
    ${fmT(0, -45, o.lab || '', { s: (o.lab || '').length > 3 ? 7 : 8.4, w: 800 })}${o.sub ? fmT(0, -36, o.sub, { s: 5, c: '#5b6270' }) : ''}
    ${o.shut ? `<g><rect x="-18" y="-72" width="36" height="52" rx="3" fill="#6f747b" opacity=".92"/>${[0, 1, 2, 3, 4, 5].map(k => `<path d="M-18 ${-66 + k * 8} H18" stroke="#585d64" stroke-width="1.2"/>`).join('')}<rect x="-15" y="-52" width="30" height="13" rx="2" fill="#fbfaf6"/>${fmT(0, -43, '문 닫힘', { s: 6.6, c: '#3a3f46', w: 800 })}</g>` : ''}</g>`;
}
// 건물 한 채: 아래 가운데가 아닌 왼쪽 아래 (x, y). 앞면, 오른쪽 옆면, 지붕, 창틀, 그림자를 그려 깊이를 줘요
function fmBldg(x, y, w, h, o = {}) {
  const d = o.d ?? 14, wall = o.wall || '#d9cdb9', side = o.side || '#b9a98f', n = o.night, g = o.g;
  const top = y - h;
  let s = `<path d="M${x + w} ${y} L${x + w + 40} ${y + 10} L${x + 36} ${y + 10} L${x} ${y} Z" fill="#000" opacity="${n ? .18 : .1}"/>`;
  s += `<path d="M${x + w} ${top} L${x + w + d} ${top - d * .45} V${y - d * .45} L${x + w} ${y} Z" fill="${side}"/>`;
  s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="${wall}"/>`;
  if (g) s += `<rect x="${x}" y="${top}" width="${w}" height="${h}" fill="url(#${g}lt)"/>`;
  if (o.roof === 'gable') {
    const rc = o.roofC || '#8a6e58';
    s += `<path d="M${x - 6} ${top + 2} L${x + w / 2} ${top - h * .32} L${x + w + 6} ${top + 2} Z" fill="${rc}"/><path d="M${x + w / 2} ${top - h * .32} L${x + w / 2 + d} ${top - h * .32 - d * .45} L${x + w + 6 + d} ${top + 2 - d * .45} L${x + w + 6} ${top + 2} Z" fill="${rc}" opacity=".78"/><path d="M${x - 6} ${top + 2} H${x + w + 6}" stroke="#000" stroke-opacity=".18" stroke-width="2"/>`;
  } else s += `<rect x="${x - 2}" y="${top - 5}" width="${w + 4}" height="6" fill="${o.roofC || '#9c8a74'}"/><path d="M${x + w + 2} ${top - 5} L${x + w + 2 + d} ${top - 5 - d * .45} V${top + 1 - d * .45} L${x + w + 2} ${top + 1} Z" fill="${o.roofC || '#9c8a74'}" opacity=".75"/>`;
  const cols = o.cols || 0, rows = o.rows || 0, ww = o.ww || 16, wh = o.wh || 14;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const gx = x + (w - cols * ww) / (cols + 1) * (c + 1) + ww * c, gy = top + (o.wy || 12) + r * (wh + (o.wg || 12));
    const lit = n && ((r * 3 + c * 5 + (o.seed || 0)) % 4 !== 0);
    s += `<rect x="${fmF(gx - 1.5)}" y="${fmF(gy - 1.5)}" width="${ww + 3}" height="${wh + 3}" fill="#000" opacity=".14"/><rect x="${fmF(gx)}" y="${fmF(gy)}" width="${ww}" height="${wh}" fill="${lit ? '#f1cf7e' : (n ? '#3c4253' : '#bcd3de')}"/>`;
    if (!lit) s += `<path d="M${fmF(gx)} ${fmF(gy + wh)} L${fmF(gx + ww * .55)} ${fmF(gy)} H${fmF(gx + ww)} V${fmF(gy + wh * .3)} L${fmF(gx + ww * .3)} ${fmF(gy + wh)} Z" fill="#fff" opacity="${n ? .06 : .35}"/>`;
    s += `<path d="M${fmF(gx + ww / 2)} ${fmF(gy)} V${fmF(gy + wh)}" stroke="#000" stroke-opacity=".18" stroke-width="1"/><rect x="${fmF(gx - 2)}" y="${fmF(gy + wh + 1)}" width="${ww + 4}" height="2" fill="#000" opacity=".12"/>`;
  }
  if (o.door) { const dx = x + w / 2 - 11; s += `<rect x="${dx - 3}" y="${y - 40}" width="28" height="40" fill="#000" opacity=".12"/><rect x="${dx}" y="${y - 37}" width="22" height="37" fill="${o.doorC || '#7d6250'}"/><rect x="${dx + 3}" y="${y - 33}" width="16" height="12" fill="${n ? '#e8c978' : '#c9dde6'}" opacity=".8"/><circle cx="${dx + 18}" cy="${y - 17}" r="1.4" fill="#e2d2b8"/><rect x="${dx - 5}" y="${y}" width="32" height="3" fill="#a9998a"/>`; }
  return `<g>${s}</g>`;
}
// 벽 선반: 칸마다 봉투가 꽂혀 있어요
function fmShelf(x, y, cols = 3, rows = 3, fill = []) {
  const cw = 32, ch = 26;
  let s = `<rect x="${x - 4}" y="${y - 4}" width="${cols * cw + 8}" height="${rows * ch + 8}" rx="2" fill="#7f6249"/>`;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const X = x + c * cw, Y = y + r * ch, k = r * cols + c;
    s += `<rect x="${X + 1}" y="${Y + 1}" width="${cw - 2}" height="${ch - 2}" fill="#5e4633"/>`;
    if (fill[k] !== false && (fill[k] || (k * 7) % 3 !== 1)) s += `<rect x="${X + 5}" y="${Y + 9}" width="${cw - 10}" height="${ch - 11}" rx="1" fill="${['#fbf6ea', '#f1e5cc', '#eef1f4'][k % 3]}" transform="rotate(${(k % 3 - 1) * 4} ${X + cw / 2} ${Y + ch - 2})"/>`;
  }
  return s;
}
// 창밖 계절. sea 0 봄 1 여름 2 가을 3 겨울. t 는 초
function fmWinBox(g, x, y, w, h, sea, t = 0, night = false) {
  const SKY = night ? ['#263049', '#3b4763'] : [['#d7e7ee', '#f1f1e6'], ['#bcd9e8', '#e9f1ea'], ['#e6d8c2', '#f3ebdc'], ['#cfd7df', '#eef1f3']][sea];
  let fx = '';
  const fall = (n, col, sz, sp, sway) => Array.from({ length: n }, (_, i) => { const p = ((t * sp + i * .37) % 1), xx = x + ((i * 53) % w) + Math.sin(t * .8 + i) * sway, yy = y + p * h; return `<ellipse cx="${fmF(xx)}" cy="${fmF(yy)}" rx="${sz}" ry="${fmF(sz * .7)}" fill="${col}" opacity=".9"/>`; }).join('');
  if (sea === 0) fx = `<path d="M${x - 4} ${y + 20} C${x + 30} ${y + 24} ${x + 50} ${y + 14} ${x + w * .7} ${y + 8}" stroke="#6b5140" stroke-width="3" fill="none"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${fmF(x + 8 + i * w * .11)}" cy="${fmF(y + 18 - i * 1.6 + (i % 2) * 5)}" r="${4 + (i % 2)}" fill="#f1c7cf"/>`).join('')}${fall(5, '#f4cfd6', 1.6, .05, 6)}`;
  if (sea === 1) fx = `<circle cx="${x + w - 18}" cy="${y + 16}" r="10" fill="#fff3c4" opacity=".9"/><ellipse cx="${x + 22}" cy="${y + h - 8}" rx="34" ry="26" fill="#7fa36a"/><ellipse cx="${x + 46}" cy="${y + h}" rx="28" ry="20" fill="#6a9158"/>`;
  if (sea === 2) fx = `<ellipse cx="${x + 24}" cy="${y + h - 6}" rx="32" ry="24" fill="#c98a4e"/><ellipse cx="${x + 52}" cy="${y + h + 2}" rx="26" ry="18" fill="#b5703c"/>${fall(5, '#c9793f', 2, .06, 10)}`;
  if (sea === 3) fx = `<path d="M${x} ${y + h - 10} Q${x + w / 2} ${y + h - 18} ${x + w} ${y + h - 8} V${y + h} H${x} Z" fill="#f4f6f8"/>${fall(12, '#ffffff', 1.5, .04, 4)}`;
  if (night) fx = `<circle cx="${x + w - 20}" cy="${y + 18}" r="7" fill="#eeeacb"/>${[0, 1, 2, 3].map(i => `<circle cx="${x + 12 + i * 19}" cy="${y + 10 + (i % 2) * 14}" r=".9" fill="#eeeacb"/>`).join('')}` + (sea === 3 ? fall(10, '#e6ecf4', 1.4, .04, 4) : '');
  return `<defs><linearGradient id="${g}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SKY[0]}"/><stop offset="1" stop-color="${SKY[1]}"/></linearGradient><clipPath id="${g}wc"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath></defs>
    <rect x="${x - 5}" y="${y - 5}" width="${w + 10}" height="${h + 10}" rx="2" fill="#e9e4da"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${g}sk)"/><g clip-path="url(#${g}wc)">${fx}</g>
    <path d="M${x + w / 2} ${y} V${y + h} M${x} ${y + h / 2} H${x + w}" stroke="#e9e4da" stroke-width="3"/><rect x="${x - 7}" y="${y + h + 4}" width="${w + 14}" height="4" rx="1" fill="#d6cfc2"/>`;
}
// 상담실 「마음 우체국」 벽과 바닥. 창(계절)은 따로 그려요
function fmOffice(g, o = {}) {
  return `<defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eee7dc"/><stop offset="1" stop-color="#e0d6c6"/></linearGradient><linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bda083"/><stop offset="1" stop-color="#a88a6a"/></linearGradient><radialGradient id="${g}v" cx=".3" cy=".1" r=".95"><stop offset="0" stop-color="#fff4da" stop-opacity=".45"/><stop offset="1" stop-color="#fff4da" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#${g}w)"/><rect y="186" width="400" height="6" fill="#cbbfac"/><path d="M0 192 H400 V250 H0 Z" fill="url(#${g}f)"/><path d="M0 214 H400 M0 236 H400" stroke="#9c7f61" stroke-opacity=".25"/>
    ${o.shelf === false ? '' : `<rect x="26" y="20" width="100" height="16" rx="2" fill="#fbfaf6"/>${fmT(76, 31.6, '마음 우체국', { s: 8, w: 800 })}${fmShelf(28, 46, 3, 3, o.fill || [])}`}
    ${o.plant === false ? '' : `<g><path d="M${o.px || 146} 192 h20 l-3 -22 h-14 Z" fill="#b9744a"/><path d="M${(o.px || 146) + 10} 170 C${(o.px || 146)} 156 ${(o.px || 146) - 4} 146 ${(o.px || 146) + 2} 138 C${(o.px || 146) + 8} 148 ${(o.px || 146) + 10} 158 ${(o.px || 146) + 10} 170 M${(o.px || 146) + 10} 170 C${(o.px || 146) + 20} 154 ${(o.px || 146) + 26} 150 ${(o.px || 146) + 24} 140 C${(o.px || 146) + 16} 148 ${(o.px || 146) + 12} 158 ${(o.px || 146) + 10} 170" fill="#6f9a5e"/></g>`}
    <rect width="400" height="250" fill="url(#${g}v)"/>`;
}

// ---- 첫 화면: 마음 우체국의 네 계절 ----
const FM_Z = [['봄 · 알아채기', '걱정 신호를 읽어요'], ['여름 · 마음', '마음에 이름표'], ['가을 · 도움', '열린 도움 우체통'], ['겨울 · 곁에서', '함께 가는 답장']];
function fmZone(zi, ph, t) {
  let fx = '', who = '';
  if (zi === 0) {
    const n = Math.min(3, Math.floor(ph * 4.2)), L = ['계절에 안 맞는 옷', '잦은 지각과 결석', '"집에 가기 싫어"'];
    fx = `${fmDesk(126, 262, 184)}<g transform="translate(136 104)"><rect x="2" y="3" width="96" height="74" rx="2" fill="#1f160e" opacity=".14"/><rect width="96" height="74" rx="2" fill="#fbfaf6"/><rect x="38" y="-4" width="20" height="7" rx="2" fill="#8a6a4e"/>${fmT(48, 15, '하린이 걱정 신호', { s: 7.4, w: 800 })}
      ${L.map((l, i) => `<g>${fmT(10, 32 + i * 14, l, { s: 6.4, a: 'start', c: '#3a3f46' })}${i < n ? `<path d="M80 ${28 + i * 14} l3 3 l6 -6" stroke="#2f6b47" stroke-width="1.6" fill="none"/>` : `<rect x="80" y="${24 + i * 14}" width="8" height="8" fill="none" stroke="#c9c2b4" stroke-width=".8"/>`}</g>`).join('')}</g>`;
    const M = { x: 278, y: 240, s: .84, flip: true }, px = 236, py = 130 + Math.min(2, n) * 14 + Math.sin(t * 2) * 1.5;
    who = fmP(PV.reachTo('stand', M, px, py), { x: M.x, y: M.y, scale: M.s, flip: true, ...FMV.me });
  } else if (zi === 1) {
    const T = [['무서워', '#b8aecb'], ['외로워', '#a9bccd'], ['걱정돼', '#aec4ad'], ['내 탓 같아', '#d7b1a8']], n = Math.min(4, 1 + Math.floor(ph * 4));
    fx = `<path d="M150 84 Q214 100 280 84" stroke="#8d8578" stroke-width="1.2" fill="none"/>` + T.slice(0, n).map(([tx, c], i) => { const x = 164 + i * 30, sw = Math.sin(t * 1.2 + i) * 3; return `<g transform="translate(${x} ${88 + Math.sin(i * 1.7) * 3}) rotate(${fmF(sw)})"><path d="M0 0 V6" stroke="#8d8578" stroke-width=".8"/><rect x="-13" y="6" width="26" height="30" rx="2" fill="#fbfaf6"/><rect x="-13" y="6" width="26" height="5" fill="${c}"/>${fmT(0, 24, tx.length > 3 ? tx.slice(0, 2) : tx, { s: 6.2, w: 700 })}${tx.length > 3 ? fmT(0, 32, tx.slice(3), { s: 6.2, w: 700 }) : ''}</g>`; }).join('')
      + fmTag(214, 146, '어떤 마음도 괜찮아', { s: 7 });
    const M = { x: 272, y: 240, s: .84, flip: true };
    who = fmP(PV.reachTo("stand", M, 164 + (n - 1) * 30 + 2, 90), { x: M.x, y: M.y, scale: M.s, flip: true, ...FMV.me });
  } else if (zi === 2) {
    const q = PV.ease(Math.min(1, Math.max(0, (ph - .25) / .5))), sx = 252, sy = 130, tx = 204, ty = 130;
    const ex = sx + (tx - sx) * q, ey = sy + (ty - sy) * q - Math.sin(q * Math.PI) * 26;
    fx = fmPost(164, 196, .9, { lab: '학교', sub: '평일 낮', c: '#b08a4e' }) + fmPost(206, 196, .9, { lab: '1388', sub: '24시간', c: '#4f8060', glow: q > .95 ? .7 : 0 }) + fmPost(248, 196, .9, { lab: '112', sub: '지금 위험', c: '#3f7391' })
      + (q < .98 ? fmEnv(ex, ey, .9, -10 + q * 20) : '') + (q > .95 ? fmTag(206, 90, '밤에도 열려 있어요', { s: 7, c: '#2f6b47', tx: 206, ty: 108 }) : '');
    const M = { x: 272, y: 240, s: .84, flip: true };
    who = fmP(q < .3 ? PV.reachTo('stand', M, sx, sy + 6) : 'idle', { x: M.x, y: M.y, scale: M.s, flip: true, ...FMV.me });
  } else {
    const up = PV.ease(Math.min(1, ph * 1.6)), give = PV.ease(Math.min(1, Math.max(0, (ph - .2) / .3)));
    fx = `<g><rect x="118" y="196" width="170" height="6" rx="2" fill="#8a6a4e"/><path d="M126 202 V224 M280 202 V224" stroke="#6f523c" stroke-width="4"/><rect x="118" y="176" width="170" height="5" rx="2" fill="#8a6a4e" opacity=".8"/></g>`
      + `<g transform="translate(212 195)"><path d="M-5 0 h10 l-1 -12 h-8 Z" fill="#d8cdb8"/>${[0, 1].map(i => `<path d="M${-2 + i * 4} -14 q-2 -5 0 -10" stroke="#fff" stroke-opacity="${fmF(.4 + .3 * Math.sin(t * 1.5 + i))}" stroke-width="1" fill="none"/>`).join('')}</g>`;
    const H = { x: 266, y: 236, s: .8, flip: true }, M = { x: 150, y: 236, s: .8 };
    who = fmP(fmSit({ head: 24 - up * 20, tilt: 10 - up * 6, nh: [34 - give * 10, -76 - give * 8] }), { x: H.x, y: H.y, scale: H.s, flip: true, ...FMV.harin })
      + fmP(fmSit({ nh: [34 + give * 22, -84 - give * 6] }), { x: M.x, y: M.y, scale: M.s, ...FMV.me })
      + (give > .1 ? fmEnv(M.x + (34 + give * 22) * M.s + 6, M.y - (84 + give * 6) * M.s, .7, -6, { seal: true }) : '')
      + (ph > .45 ? fmSay({ x: M.x, y: M.y, s: M.s }, '선생님께 같이 가자') : '') + (ph > .72 ? fmTag(266, 96, '응', { tx: 266, ty: 110 }) : '');
  }
  return { fx, who };
}
if (typeof HERO === 'object') HERO.family = cover => {
  if (!cover || typeof PV !== 'object' || !HERO.mount) return;
  const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="상담실 마음 우체국. 창밖 계절이 바뀌는 동안 내가 걱정 신호 편지를 읽고, 마음 이름표를 걸고, 열린 도움 우체통에 편지를 넣고, 하린이 곁에 앉아 답장을 건네요">
    <g class="bg">${fmOffice('fmh', { px: 128 })}</g><g class="win"></g><g class="fx"></g><g class="who"></g><g class="lab"></g></svg>`;
  HERO.mount(cover, { svg, title: '마음 우체국의 네 계절', sub: '친구의 걱정 신호를 알아채고, 마음에 이름을 붙이고, 열린 도움에 잇고, 곁에 있어요', period: 20, still: .9, tick(s, k) {
    const zi = Math.min(3, Math.floor(k * 4)), ph = (k * 4) % 1, t = k * 20;
    s.querySelector('.win').innerHTML = fmWinBox('fmhw', 168, 34, 96, 56, zi, t);
    const Z = fmZone(zi, ph, t);
    s.querySelector('.fx').innerHTML = Z.fx; s.querySelector('.who').innerHTML = Z.who;
    s.querySelector('.lab').innerHTML = FM_Z.map(([nn, tt], i) => { const on = i === zi; return `<g transform="translate(292 ${52 + i * 40})" opacity="${on ? 1 : .5}"><rect width="100" height="32" rx="6" fill="${on ? '#1b1d22' : '#fbfaf7'}"/>${fmT(10, 14, nn, { s: 8, c: on ? '#fff' : '#23262c', w: 800, a: 'start' })}${fmT(10, 26, tt, { s: 6.2, c: on ? '#d8dbe0' : '#6b6f76', a: 'start' })}</g>`; }).join('');
  } });
};
function fmQuestPro(id) {
  const zi = { q1: 0, q2: 1, q3: 2, q4: 3 }[id] || 0, Z = fmZone(zi, .85, 1.2);
  const lab = ['봄, 마음 우체국에서 하린이의 걱정 신호를 적어요', '여름, 마음 이름표를 줄에 걸어요', '가을, 24시간 열린 도움 우체통에 편지를 넣어요', '겨울, 하린이 곁에 앉아 답장을 건네요'][zi];
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${lab}">${fmOffice('fmq' + zi, { px: 128 })}${fmWinBox('fmqw' + zi, 168, 34, 96, 56, zi, 1.2)}${Z.fx}${Z.who}</svg>`;
}
if (typeof HALLS === 'object') { const H = HALLS.find(h => h.id === 'family'); if (H) H.questArtPro = id => fmQuestPro(id); }

// 움직이는 장면 묶음 도우미: 장면 svg 안 그룹을 매 프레임 다시 그려요
function fmLive(svg, draw) { let last = 0; return PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; draw(t, dt); }); }
// 패널로 옮긴 요소를 화면에서 숨기되 읽기 프로그램은 읽게 해요
const fmHide = n => { if (n) n.classList.add('rp-sr'); };

// ---- 1-1. 암호 편지: 책상 위 스탠드 아래에서 편지를 풀면, 푼 낱말이 벽 게시판에 한 장씩 꽂혀요 ----
function fmCodeFrame(el, inner, left) {
  const g = 'fmc';
  const F = gpFrame(el, `<g class="pv-world">${fmOffice(g, { px: 340 })}<g class="fmc-win"></g>
      <rect x="168" y="94" width="150" height="86" rx="2" fill="#c9a87e"/><rect x="172" y="98" width="142" height="78" fill="#d9bd92"/>${fmT(243, 110, '푼 암호', { s: 7.6, w: 800, c: '#4a3524' })}
      <g class="fmc-board"></g>${fmDesk(150, 330, 190)}<g class="fmc-desk"></g><g class="fmc-me"></g><g class="fmc-fly"></g></g>`, left, 'fmc-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '상담실 책상 위 스탠드 아래에 암호 편지가 펼쳐져 있고, 푼 낱말이 벽 게시판에 꽂혀요');
  const P = gpPanel(F, inner.replace('el-fit fq-code', 'fq-code fmc-pn'), 'fmc-box');
  fmHide(P.querySelector('#got'));
  let got = [], fly = null;
  const slot = i => [186 + (i % 3) * 44, 122 + Math.floor(i / 3) * 26];
  const card = (x, y, w, r, o = 1) => `<g transform="translate(${fmF(x)} ${fmF(y)}) rotate(${fmF(r)})" opacity="${fmF(o)}"><rect x="-20" y="-9" width="40" height="18" rx="1.5" fill="#fbfaf6"/><circle cx="0" cy="-9" r="1.6" fill="#b5544a"/>${fmT(0, 3, w, { s: 7.2, w: 800 })}</g>`;
  const sync = () => {
    const L = [...P.querySelectorAll('#got li b')].map(b => b.textContent);
    if (L.length > got.length) { const w = L[L.length - 1]; fly = { w, i: L.length - 1, t0: 0 }; }
    got = L;
  };
  new MutationObserver(sync).observe(P.querySelector('#got'), { childList: true });
  const M = { x: 132, y: 244, s: .86 };
  fmLive(svg, t => {
    $('.fmc-win').innerHTML = fmWinBox(g + 'w', 196, 30, 86, 50, 0, t);
    $('.fmc-board').innerHTML = got.map((w, i) => (fly && fly.i === i) ? '' : card(...slot(i), w, (i % 3 - 1) * 2)).join('');
    const sel = P.querySelectorAll('.fq-cell.on').length, pen = sel ? Math.sin(t * 6) * 3 : 0;
    $('.fmc-desk').innerHTML = `${fmLamp(300, 106, g, 1)}<g transform="translate(190 182) rotate(-3)"><rect x="-1" y="-6" width="74" height="10" rx="1" fill="#1f160e" opacity=".1"/><rect width="72" height="8" fill="#fbf6ea"/><path d="M6 3 h${fmF(20 + sel * 6)}" stroke="#3a3f46" stroke-width="1.2"/></g>`;
    $('.fmc-me').innerHTML = fmP(fmSit({ nh: [76 + pen, -64], fh: [60, -60], head: 18, item: null }), { x: M.x, y: M.y, scale: M.s, ...FMV.me }) + `<path d="M${M.x + 52} ${M.y - 41} h16 l-2 8 h-12 Z" fill="#8a6a4e"/>`;
    let f = '';
    if (fly) { const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / .7), e = PV.ease(p), [tx, ty] = slot(fly.i), sx = 226, sy = 178; f = card(sx + (tx - sx) * e, sy + (ty - sy) * e - Math.sin(p * Math.PI) * 30, fly.w, (1 - p) * -12); if (p >= 1) fly = null; }
    $('.fmc-fly').innerHTML = f;
  });
  return F;
}

// ---- 1-2. 교실 돋보기: 눈 오는 날 교실. 하린이 자리에서 걱정 신호를 찾아요 ----
function fmHuntArt() {
  const g = 'fmhu', dx = PV.floorX(.55, .22), dy = PV.floorY(.22), ds = PV.scaleAt(.22), top = dy - 62 * ds;
  const snow = Array.from({ length: 14 }, (_, i) => { const x = 318 + (i * 13) % 52, y0 = 52 + (i * 29) % 96, d = 9 + (i % 5) * 2; return `<circle cx="${x}" cy="${y0}" r="1.5" fill="#fff"><animate attributeName="cy" values="${y0 - 40};${y0 + 60}" dur="${d}s" repeatCount="indefinite"/></circle>`; }).join('');
  const bg = `${PV.room({ board: false, cab: false, lockers: false })}<path d="M318 70 L372 46 L372 164 L318 152 Z" fill="#c9d3db"/><g clip-path="url(#${g}wc)">${snow}</g><clipPath id="${g}wc"><path d="M318 70 L372 46 L372 164 L318 152 Z"/></clipPath>
    <rect x="112" y="62" width="120" height="50" rx="2" fill="#35504a"/><rect x="112" y="110" width="120" height="3.5" fill="#a89a86"/>${fmT(122, 80, '12월 14일 (목)', { s: 7.4, c: '#dfe8e2', a: 'start' })}${fmT(122, 94, '오늘 영하 3도 · 눈', { s: 7.4, c: '#dfe8e2', a: 'start' })}${fmT(122, 106, '체육: 실내 수업', { s: 6.6, c: '#b9cdc4', a: 'start' })}
    ${PV.desk(.22, .5)}${PV.desk(.82, .5)}`;
  const kids = fmP(fmSit({ chair: true }), { x: PV.floorX(.22, .5) + 24, y: PV.floorY(.5) - 6, scale: PV.scaleAt(.5) * .9, flip: true, ...FMV.kids[0] }) + fmP('arms', { x: 74, y: 214, scale: .68, ...FMV.kids[1] }) + `<path d="M62 146 q10 -6 22 0 v26 h-22 Z" fill="#4d5a6b"/>`;
  const harin = fmP({ hip: [0, -48], tilt: 14, head: 22, nf: [40, -4], ff: [36, -4], nh: [32, -70], fh: [12, -74], chair: true }, { x: dx + 50, y: dy - 6, scale: ds * .88, flip: true, ...FMV.harinS });
  const O = [
    { id: 'coat', x: dx + 14, y: top - 62, w: 46, h: 60, label: '하린이 옷차림', art: `<g>${fmTag(dx + 46, top - 66, '반팔 차림', { s: 7, tx: dx + 50, ty: top - 50 })}</g>` },
    { id: 'bruise', x: dx + 28, y: top - 46, w: 24, h: 22, label: '팔에 붙인 밴드', art: `<g><rect x="${fmF(dx + 35)}" y="${fmF(top - 38)}" width="9" height="5" rx="2" fill="#f3ead8" stroke="#cbb99a" stroke-width=".6" transform="rotate(-30 ${fmF(dx + 39)} ${fmF(top - 36)})"/></g>` },
    { id: 'hungry', x: dx - 50, y: top + 2, w: 32, h: 34, label: '책상에 건 가방', art: `<g><path d="M${fmF(dx - 38)} ${fmF(top + 4)} q4 -6 8 0" fill="none" stroke="#5a4a3c" stroke-width="1.6"/><ellipse cx="${fmF(dx - 30)}" cy="${fmF(top + 8)}" rx="6" ry="3.4" fill="#d9a962"/><path d="M${fmF(dx - 44)} ${fmF(top + 10)} Q${fmF(dx - 44)} ${fmF(top + 6)} ${fmF(dx - 38)} ${fmF(top + 6)} H${fmF(dx - 24)} Q${fmF(dx - 20)} ${fmF(top + 6)} ${fmF(dx - 20)} ${fmF(top + 12)} V${fmF(top + 32)} H${fmF(dx - 44)} Z" fill="#7a6552"/><path d="M${fmF(dx - 44)} ${fmF(top + 16)} H${fmF(dx - 20)} V${fmF(top + 22)} H${fmF(dx - 44)} Z" fill="#6a5646"/></g>` },
    { id: 'late', x: 240, y: 48, w: 64, h: 56, label: '벽에 붙은 출석부', art: `<g><rect x="242" y="50" width="60" height="52" fill="#fbfaf6"/><circle cx="272" cy="53" r="2" fill="#5b6270"/>${fmT(272, 63, '12월 출석', { s: 6.6, w: 800 })}${fmT(248, 75, '지호 ○○○○', { s: 5.8, a: 'start', c: '#3b3f46' })}${fmT(248, 86, '하린 지각 지각', { s: 5.8, a: 'start', c: '#a33a2e' })}${fmT(248, 97, '하린 결석', { s: 5.8, a: 'start', c: '#a33a2e' })}</g>` },
    { id: 'scared', x: dx - 30, y: top - 16, w: 40, h: 18, label: '책상 위 쪽지', art: `<g transform="rotate(-6 ${fmF(dx - 10)} ${fmF(top - 7)})"><rect x="${fmF(dx - 29)}" y="${fmF(top - 15)}" width="38" height="16" fill="#f4e7b8"/>${fmT(dx - 10, top - 4, '집에 가기 싫다', { s: 5.8, w: 700, c: '#6b4f33' })}</g>` },
    { id: 'pencil', x: dx + 8, y: top - 16, w: 30, h: 14, label: '필통', art: `<rect x="${fmF(dx + 12)}" y="${fmF(top - 10)}" width="24" height="7" rx="3.5" fill="#8fa2b8"/>` },
    { id: 'book', x: 24, y: 150, w: 50, h: 50, label: '뒤쪽 친구 자리' },
    { id: 'clock', x: 178, y: 118, w: 32, h: 32, label: '벽시계', art: `<g><circle cx="194" cy="132" r="11" fill="#fbfaf6" stroke="#8d8a84" stroke-width="1.4"/><path d="M194 125 v7 l5 3" stroke="#3a3f46" stroke-width="1.4" fill="none"/></g>` },
  ];
  const art = bg + O.filter(o => ['late', 'clock'].includes(o.id)).map(o => o.art).join('') + kids + harin + PV.desk(.55, .2) + O.filter(o => ['bruise', 'hungry', 'scared', 'pencil', 'coat'].includes(o.id)).map(o => o.art || '').join('');
  return { art, O };
}
function fmHuntRound() {
  const P = fmHuntArt(), V0 = 20, VW = 360;
  const scene = `<svg viewBox="${V0} 0 ${VW} 250" class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice" role="img" aria-label="눈이 오는 날 교실. 모두 긴팔을 입었는데 하린이만 반팔로 책상에 앉아 있어요">${P.art}</svg>`.replace(/<text /g, '<text data-fit="1" ');
  const spots = P.O.map(o => ({ id: o.id, x: +((o.x - V0) / VW * 100).toFixed(2), y: +(o.y / 2.5).toFixed(2), w: +(o.w / VW * 100).toFixed(2), h: +(o.h / 2.5).toFixed(2), label: o.label }));
  return { scene, spots };
}

// ---- 1-3. 비밀 가르기: 왼쪽은 선생님께 전하는 우편함, 오른쪽은 지켜도 되는 비밀 상자. 고른 쪽으로 쪽지가 날아가요 ----
function fmSortRound(el, done, ctx, G) {
  const items = shuffle(pickLv(G.items)), SEC = byLv(G.sec) || 6;
  let i = 0, score = 0, lock = true, over = false, nl = 0, nr = 0; const wrong = [];
  const g = 'fms';
  const F = gpFrame(el, `<g class="pv-world">${fmOffice(g, { shelf: false, plant: false })}<g class="fms-win"></g>
      ${fmDesk(120, 280, 188)}<g class="fms-bins"></g><g class="fms-me"></g><g class="fms-fly"></g></g>`, '', 'fms-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '상담실 책상 왼쪽에 선생님께 전하는 우편함, 오른쪽에 지켜도 되는 비밀 상자가 있고, 내가 친구의 쪽지를 들고 있어요');
  const A = arcade(F, { lives: 3 });
  const P = gpPanel(F, `<div class="fms-card" id="cd" aria-live="polite"></div><p class="fms-ix"><span id="ix"></span><span>${esc(byLv(G.head) || '')}</span></p>
    <div class="fms-btns"><button type="button" class="fms-b l" id="bl" disabled><b>← ${esc(G.btns[0])}</b><small>${esc(G.bins[0])}</small><em id="nl">0</em></button><button type="button" class="fms-b r" id="br" disabled><b>${esc(G.btns[1])} →</b><small>${esc(G.bins[1])}</small><em id="nr">0</em></button></div>`, 'fms-pn');
  const cd = P.querySelector('#cd'), bL = P.querySelector('#bl'), bR = P.querySelector('#br');
  const LB = [62, 196], RB = [338, 196];
  const me = PV.actor({ x: 200, y: 240, s: .86, pose: 'carry', look: FMV.me });
  let fly = null, last = 0, glowL = 0, glowR = 0;
  const bins = () => `<g transform="translate(${LB[0]} ${LB[1]})"><ellipse cx="0" cy="1" rx="30" ry="4" fill="#000" opacity=".14"/>${glowL > .01 ? `<ellipse cx="0" cy="-40" rx="40" ry="44" fill="#fff3d0" opacity="${fmF(glowL * .7)}"/>` : ''}<rect x="-26" y="-74" width="52" height="74" rx="3" fill="#7d5a4a"/><rect x="-26" y="-74" width="52" height="8" rx="3" fill="#6a4a3c"/><rect x="-14" y="-62" width="28" height="4" rx="1.5" fill="#2b2f36"/>
      <rect x="-22" y="-52" width="44" height="30" rx="2" fill="#fbfaf6"/>${fmT(0, -39, '선생님께', { s: 7, w: 800 })}${fmT(0, -29, '전하는 편지', { s: 6, c: '#5b6270' })}${fmT(0, -8, String(nl), { s: 9, c: '#fbfaf6', w: 800 })}</g>
    <g transform="translate(${RB[0]} ${RB[1]})"><ellipse cx="0" cy="1" rx="30" ry="4" fill="#000" opacity=".14"/>${glowR > .01 ? `<ellipse cx="0" cy="-24" rx="40" ry="30" fill="#fff3d0" opacity="${fmF(glowR * .7)}"/>` : ''}<rect x="-26" y="-34" width="52" height="34" rx="3" fill="#b38a62"/><path d="M-26 -34 h52 v8 h-52 Z" fill="#9c7650"/><rect x="-4" y="-30" width="8" height="8" rx="1.5" fill="#d9c08a"/>
      <rect x="-22" y="-60" width="44" height="22" rx="2" fill="#fbfaf6"/>${fmT(0, -50, '지켜도 되는', { s: 6.6, w: 800 })}${fmT(0, -42, '비밀 상자', { s: 6, c: '#5b6270' })}${fmT(0, -10, String(nr), { s: 9, c: '#fbfaf6', w: 800 })}</g>`;
  const note = (x, y, r, o = 1) => `<g transform="translate(${fmF(x)} ${fmF(y)}) rotate(${fmF(r)})" opacity="${fmF(o)}"><rect x="-12" y="-8" width="24" height="16" rx="1" fill="#f4e7b8"/><path d="M-7 -3 h12 M-7 1 h14 M-7 5 h8" stroke="#9c8a63" stroke-width=".9"/></g>`;
  fmLive(svg, (t, dt) => {
    PV.stepActor(me, dt); glowL = Math.max(0, glowL - dt * .8); glowR = Math.max(0, glowR - dt * .8);
    $('.fms-win').innerHTML = fmWinBox(g + 'w', 152, 34, 96, 56, 0, t);
    $('.fms-bins').innerHTML = bins();
    $('.fms-me').innerHTML = PV.drawActor(me, t);
    let n = '';
    if (!fly && !lock) n = note(me.x + 22 * me.s, me.y - 100 * me.s + Math.sin(t * 1.6) * 1.2, -6);
    if (fly) {
      const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / .6), e = PV.ease(p);
      const x = fly.sx + (fly.tx - fly.sx) * e, y = fly.sy + (fly.ty - fly.sy) * e - Math.sin(p * Math.PI) * 30;
      if (p < 1) n = note(x, y, -6 + p * 20);
      else if (!fly.ok) { const q = Math.min(1, (t - fly.t0 - .6) / .7); n = note(fly.tx + (200 - fly.tx) * q * .5, fly.ty + q * q * (232 - fly.ty), 20 + q * 60, 1 - q * .4); if (q >= 1) fly = null; }
      else { if (fly.left) glowL = 1; else glowR = 1; fly = null; }
    }
    $('.fms-fly').innerHTML = n;
  });
  const show = () => {
    const it = items[i]; lock = false; bL.disabled = bR.disabled = false; me.pose = 'carry';
    cd.innerHTML = `${it.from ? `<small>${esc(byLv(it.from))}의 쪽지</small>` : ''}<p>${esc(byLv(it.t))}</p>`;
    P.querySelector('#ix').textContent = `${i + 1} / ${items.length}`;
    F.say(byLv(G.say) || '시간 안에 골라요');
    A.timer(Math.max(2.5, SEC - i * .15), () => pick(null));
  };
  const pick = left => {
    if (lock || over) return; lock = true; A.stop(); bL.disabled = bR.disabled = true;
    const it = items[i], ok = left !== null && !!it.left === left, go = left === null ? !!it.left : left, tgt = go ? LB : RB;
    me.pose = PV.reachTo('stand', me, tgt[0] + (go ? 30 : -30), 140);
    fly = { sx: me.x + 22 * me.s, sy: me.y - 100 * me.s, tx: tgt[0], ty: tgt[1] - (go ? 60 : 30), ok, left: go };
    if (ok) { score++; A.hit(); buzz(true); later(el, 600, () => { if (left) P.querySelector('#nl').textContent = ++nl; else P.querySelector('#nr').textContent = ++nr; }); F.say(byLv(it.why), true); }
    else { wrong.push(it.tag || (it.left ? 'L' : 'R')); buzz(false); A.miss(); F.say((left === null ? '시간 초과! ' : '') + byLv(it.why), false); }
    (it.left ? bL : bR).classList.add(ok ? 'ok' : 'ans'); later(el, 1100, () => { bL.classList.remove('ok', 'ans'); bR.classList.remove('ok', 'ans'); });
    i++;
    later(el, ok ? 1200 : 2200, () => (i < items.length && A.lives) ? show() : end());
  };
  bL.onclick = () => pick(true); bR.onclick = () => pick(false);
  const keysOff = arKeys(el, e => { if (lock || over) return; if (e.key === 'ArrowLeft') { e.preventDefault(); pick(true); } if (e.key === 'ArrowRight') { e.preventDefault(); pick(false); } });
  const end = () => {
    if (over) return; over = true; A.stop(); keysOff();
    for (let k = i; k < items.length; k++) wrong.push(items[k].tag || (items[k].left ? 'L' : 'R'));
    F.say(''); me.pose = 'idle'; cd.innerHTML = `<p>${A.lives ? '모두 정리했어요' : '기회를 다 썼어요'}</p>`;
    later(el, 600, () => keyCard(F, {
      title: byLv(G.key.title),
      points: pickLv(G.key.points).map(p => ({ i: p.i, t: byLv(p.t), miss: !!p.miss && wrong.includes(p.miss) })),
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보`, next: G.next || '다음으로',
    }, () => done({ score, max: items.length, wrong, skipEnd: true })));
  };
  startPad(F, byLv(G.title), byLv(G.intro), show);
}

// ---- 2-1. 마음 이름표: 편지와 이름표를 이으면 그 마음 칸에 편지가 꽂히고 칸이 밝아져요 ----
function fmFeelFrame(el, inner, left) {
  const g = 'fmf';
  const F = gpFrame(el, `<g class="pv-world">${fmOffice(g, { shelf: false, px: 352 })}<g class="fmf-win"></g>
      <rect x="40" y="18" width="120" height="16" rx="2" fill="#fbfaf6"/>${fmT(100, 29.6, '마음 우편함', { s: 8, w: 800 })}<g class="fmf-rack"></g>${fmDesk(196, 330, 194)}<g class="fmf-me"></g><g class="fmf-fly"></g></g>`, left, 'fmf-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '마음 우편함 칸마다 마음 이름표가 붙어 있어요. 편지와 이름표를 이으면 편지가 그 칸에 꽂혀요');
  const P = gpPanel(F, inner.replace('el-fit fq-feel', 'fq-feel fmf-pn'), 'fmf-box');
  const tags = [...P.querySelectorAll('.fq-tg')].map(b => ({ id: b.dataset.id, t: b.querySelector('b').textContent, c: b.style.getPropertyValue('--fc') || '#c9c2b4' }));
  const N = tags.length, cols = 3, rows = Math.ceil(N / cols), cw = 54, ch = 44, X0 = 36, Y0 = 44;
  const cell = k => [X0 + (k % cols) * cw, Y0 + Math.floor(k / cols) * ch];
  let filled = new Set(), fly = null, reach = null, glow = {};
  new MutationObserver(() => {
    P.querySelectorAll('.fq-tg.done').forEach(b => { if (!filled.has(b.dataset.id)) { filled.add(b.dataset.id); const k = tags.findIndex(x => x.id === b.dataset.id); fly = { k, t0: 0 }; reach = cell(k); } });
  }).observe(P, { subtree: true, attributes: true, attributeFilter: ['class'] });
  const M = PV.actor({ x: 262, y: 240, s: .84, flip: true, pose: 'idle', look: FMV.me });
  fmLive(svg, (t, dt) => {
    $('.fmf-win').innerHTML = fmWinBox(g + 'w', 226, 30, 90, 54, 1, t);
    const sel = P.querySelector('.fq-lt.sel, .fq-tg.sel');
    $('.fmf-rack').innerHTML = `<rect x="${X0 - 5}" y="${Y0 - 5}" width="${cols * cw + 10}" height="${rows * ch + 10}" rx="2" fill="#7f6249"/>` + tags.map((tg, k) => {
      const [x, y] = cell(k), on = filled.has(tg.id) && !(fly && fly.k === k), gw = glow[k] = Math.max(0, (glow[k] || 0) - dt * .5);
      return `<g><rect x="${x + 1}" y="${y + 1}" width="${cw - 2}" height="${ch - 2}" fill="${on ? '#6e5540' : '#5e4633'}"/>${gw > .01 ? `<rect x="${x + 1}" y="${y + 1}" width="${cw - 2}" height="${ch - 2}" fill="#fff3d0" opacity="${fmF(gw * .5)}"/>` : ''}
        ${on ? fmEnv(x + cw / 2, y + 20, .9, (k % 3 - 1) * 4) : ''}<rect x="${x + 5}" y="${y + ch - 15}" width="${cw - 10}" height="12" rx="1.5" fill="#fbfaf6"/><rect x="${x + 5}" y="${y + ch - 15}" width="3" height="12" fill="${tg.c}"/>${fmT(x + cw / 2 + 1, y + ch - 6.4, tg.t, { s: tg.t.length > 5 ? 5.4 : 6.4, w: 700 })}</g>`;
    }).join('');
    if (reach) M.pose = PV.reachTo('stand', M, Math.min(reach[0] + cw, 200), reach[1] + 20); else M.pose = sel ? 'think' : 'idle';
    PV.stepActor(M, dt);
    $('.fmf-me').innerHTML = PV.drawActor(M, t) + (sel ? fmEnv(M.x - 24, M.y - 96 * M.s, .8, 8) : '');
    let f = '';
    if (fly) { const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / .8), e = PV.ease(p), [tx, ty] = cell(fly.k), sx = 230, sy = 150; f = fmEnv(sx + (tx + cw / 2 - sx) * e, sy + (ty + 20 - sy) * e - Math.sin(p * Math.PI) * 24, .9, -8 * (1 - p)); if (p >= 1) { glow[fly.k] = 1; fly = null; later(svg, 700, () => { reach = null; }); } }
    $('.fmf-fly').innerHTML = f;
  });
  return F;
}

// ---- 2-2. 안전 동그라미: 바닥의 동그라미 가운데 내가 서 있고, 놓은 사람이 칸으로 걸어와 곁에 서요 ----
function fmCircleFrame(el, inner, left) {
  const g = 'fmr';
  const F = gpFrame(el, `<g class="pv-world"><defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe0e8"/><stop offset=".7" stop-color="#eee6d6"/><stop offset="1" stop-color="#e6dac6"/></linearGradient>
        <linearGradient id="${g}gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8ad8c"/><stop offset="1" stop-color="#a98a68"/></linearGradient>
        <linearGradient id="${g}lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
        <radialGradient id="${g}sun" cx=".82" cy=".1" r=".7"><stop offset="0" stop-color="#fff4d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="250" fill="url(#${g}w)"/>
      <path d="M0 132 Q40 112 90 124 T190 118 T300 122 T400 114 V152 H0 Z" fill="#9fb39a" opacity=".55"/>
      ${[[136, 128, 12], [152, 132, 9], [250, 130, 11], [268, 134, 8], [392, 126, 12]].map(([x, y, r]) => `<g><rect x="${x - 1.5}" y="${y}" width="3" height="18" fill="#6f5a45"/><ellipse cx="${x}" cy="${y - r * .3}" rx="${r}" ry="${r * 1.1}" fill="#7f9a78"/><ellipse cx="${x - r * .3}" cy="${y - r * .6}" rx="${r * .55}" ry="${r * .6}" fill="#95ae8c"/></g>`).join('')}
      <path d="M0 150 H400 V250 H0 Z" fill="url(#${g}gr)"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${200 + (i - 4) * 14} 150 L${200 + (i - 4) * 70} 250" stroke="#8d6f52" stroke-opacity=".14"/>`).join('')}${[166, 186, 212, 244].map(y => `<path d="M0 ${y} H400" stroke="#8d6f52" stroke-opacity=".12"/>`).join('')}
      ${fmBldg(22, 150, 96, 88, { g, wall: '#ddd1bc', side: '#bba98d', roof: 'gable', roofC: '#a0765a', cols: 2, rows: 1, ww: 20, wh: 16, wy: 14, door: true })}<rect x="40" y="44" width="60" height="12" rx="2" fill="#fbfaf6"/>${fmT(70, 53, '학교', { s: 7.6, w: 800 })}
      ${fmBldg(282, 150, 92, 70, { g, wall: '#e6d8c0', side: '#c4b093', roof: 'gable', roofC: '#8a6a52', cols: 2, rows: 1, ww: 18, wh: 15, wy: 12, door: true, doorC: '#8e6c52', d: 10 })}<rect x="298" y="56" width="62" height="12" rx="2" fill="#fbfaf6"/>${fmT(329, 65, '가족 · 동네', { s: 7.2, w: 800 })}
      <g><ellipse cx="202" cy="155" rx="40" ry="4.5" fill="#000" opacity=".16"/><g transform="translate(0 44)"><rect x="230" y="44" width="8" height="66" fill="#3c5262"/><rect x="170" y="40" width="60" height="70" rx="4" fill="#4f6a7c"/><rect x="170" y="40" width="60" height="70" rx="4" fill="url(#${g}lt)"/><rect x="176" y="48" width="48" height="40" rx="2" fill="#cfe0ea"/><path d="M176 88 L206 48 H224 V56 L188 88 Z" fill="#fff" opacity=".35"/><rect x="186" y="58" width="28" height="20" rx="3" fill="#3a3f46"/><rect x="190" y="62" width="20" height="8" rx="1" fill="#8fb3a0" opacity=".8"/><rect x="176" y="30" width="48" height="12" rx="2" fill="#fbfaf6"/>${fmT(200, 39, '전화 · 문자', { s: 7.2, w: 800 })}<rect x="166" y="106" width="76" height="6" rx="1.5" fill="#6b7f8e"/></g></g>
      <rect width="400" height="250" fill="url(#${g}sun)"/>
      <g class="fmr-ring"></g><g class="fmr-who"></g><g class="fmr-box"></g><g class="fmr-fx"></g></g>`, left, 'fmr-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '바닥에 그린 안전 동그라미 가운데 내가 서 있어요. 왼쪽은 학교, 뒤는 전화와 문자, 오른쪽은 가족과 동네예요. 앞에는 조심 상자가 있어요');
  const hold = document.createElement('div'); hold.innerHTML = inner;
  const P = gpPanel(F, `<div class="fmr-deck"></div><div class="fmr-btns"></div>`, 'fmr-pn');
  const rule = hold.querySelector('.fq-rule'), dk = hold.querySelector('#dk');
  P.querySelector('.fmr-deck').append(rule, dk);
  const bt = P.querySelector('.fmr-btns');
  hold.querySelectorAll('.fq-sec').forEach(b => bt.appendChild(b)); bt.appendChild(hold.querySelector('.fq-out'));
  bt.querySelectorAll('.fq-sec, .fq-out').forEach(b => b.insertAdjacentHTML('beforeend', '<em class="fmr-n">0</em>'));
  const SP = { school: [[78, 176], [104, 190], [54, 196], [120, 206]], home: [[320, 176], [294, 192], [346, 196], [280, 208]], call: [[138, 112], [262, 112], [138, 140]] };
  const who = [], out = [], cnt = {}; let flash = 0;
  const looks = [FMV.hr, FMV.tc, FMV.kids[2], FMV.mom, FMV.kids[3]];
  const sync = () => {
    let grew = false;
    bt.querySelectorAll('.fq-sec, .fq-out').forEach(b => {
      const T = [...b.querySelectorAll('.fq-toks i')], n = String(T.length), e = b.querySelector('.fmr-n');
      if (e.textContent !== n) e.textContent = n;
      const s = b.closest('[data-s]') ? b.closest('[data-s]').dataset.s : b.dataset.s, c = cnt[s] || 0;
      T.slice(c).forEach(tk => {
        const name = tk.textContent; grew = true;
        if (s === 'out') out.push({ name, t0: 0 });
        else if (s === 'call') who.push({ s, name, k: who.filter(w => w.s === s).length, t0: 0 });
        else { const k = who.filter(w => w.s === s).length, [x, y] = SP[s][Math.min(k, 3)], fr = s === 'school' ? -40 : 440; who.push({ s, name, k, a: PV.actor({ x: fr, y, s: .56 + (y - 170) * .004, flip: s === 'home', pose: 'idle', look: looks[(who.length) % looks.length], gx: x, sp: 70 }) }); }
      });
      cnt[s] = Math.max(c, T.length);
    });
    if (grew) flash = 1;
  };
  new MutationObserver(sync).observe(P, { subtree: true, childList: true });
  const ME = { x: 200, y: 214, s: .66 };
  fmLive(svg, (t, dt) => {
    flash = Math.max(0, flash - dt * .6);
    $('.fmr-ring').innerHTML = `<ellipse cx="200" cy="200" rx="150" ry="40" fill="#f4ecd8" opacity=".45"/><ellipse cx="200" cy="200" rx="150" ry="40" fill="none" stroke="#fbfaf6" stroke-width="2.4" stroke-dasharray="6 5"/><ellipse cx="200" cy="200" rx="${fmF(150 + flash * 6)}" ry="${fmF(40 + flash * 2)}" fill="none" stroke="#e9c97a" stroke-opacity="${fmF(flash * .8)}" stroke-width="2"/>`;
    const L = who.filter(w => w.a); L.forEach(w => PV.stepActor(w.a, dt));
    const calls = who.filter(w => w.s === 'call').map((w, i) => { const [x, y] = SP.call[Math.min(i, 2)], pulse = .5 + .5 * Math.sin(t * 1.4 + i); return `<g transform="translate(${x} ${y - 20})"><rect x="-17" y="-10" width="34" height="20" rx="4" fill="#fbfaf6" stroke="#c9c2b4" stroke-width=".6"/><circle cx="-10" cy="0" r="3.4" fill="#4f8060" opacity="${fmF(.5 + pulse * .5)}"/>${fmT(4, 3, (w.name.match(/\d{3,4}/) || [w.name.slice(0, 3)])[0], { s: 7, w: 800 })}</g>`; }).join('');
    const stand = L.sort((p, q) => p.a.y - q.a.y).map(w => PV.drawActor(w.a, t) + (Math.abs(w.a.x - w.a.gx) < 2 ? fmTag(w.a.x, w.a.y - 180 * w.a.s - 14, w.name.length > 6 ? w.name.slice(0, 6) : w.name, { s: 6 }) : '')).join('');
    $('.fmr-who').innerHTML = calls + fmP('idle', { x: ME.x, y: ME.y, scale: ME.s, ...FMV.me }) + fmTag(ME.x + 34, ME.y - 86, '나', { s: 6.6 }) + stand;
    $('.fmr-box').innerHTML = `<g transform="translate(340 246)"><ellipse cx="0" cy="0" rx="34" ry="4" fill="#000" opacity=".14"/><rect x="-30" y="-34" width="60" height="34" rx="2" fill="#8d8a84"/><path d="M-30 -34 l8 -8 h44 l8 8 Z" fill="#a19e97"/><rect x="-22" y="-26" width="44" height="14" rx="2" fill="#fbfaf6"/>${fmT(0, -16.6, '조심 상자', { s: 6.8, w: 800, c: '#5b3a30' })}${fmT(0, -4, String(out.length), { s: 7.4, c: '#fbfaf6', w: 800 })}</g>`;
    let fx = '';
    out.forEach(o => { const p = Math.min(1, (t - (o.t0 || (o.t0 = t))) / .8); if (p < 1) fx += `<g transform="translate(${fmF(300 + 40 * p)} ${fmF(150 + p * 66 - Math.sin(p * Math.PI) * 30)}) rotate(${fmF(p * 90)})"><rect x="-10" y="-6" width="20" height="12" rx="1" fill="#fbfaf6" stroke="#c9c2b4" stroke-width=".6"/></g>`; });
    $('.fmr-fx').innerHTML = fx;
  });
  return F;
}

// ---- 3-1. 도움 우체통: 골목에 우체통이 늘어서 있어요. 하늘이 시각을 따라 낮과 밤으로 바뀌고, 학교 우체통은 밤에 닫혀요 ----
function fmMailFrame(el, inner, left) {
  const g = 'fmm';
  const F = gpFrame(el, `<g class="pv-world"><g class="fmm-sky"></g><g class="fmm-st"></g><g class="fmm-box"></g><g class="fmm-me"></g><g class="fmm-fly"></g></g>`, left, 'fmm-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '골목에 도움 우체통이 늘어서 있어요. 시계가 가리키는 시각에 따라 하늘이 낮과 밤으로 바뀌고, 학교 우체통은 학교가 문을 닫으면 닫혀요');
  const hold = document.createElement('div'); hold.innerHTML = inner;
  const P = gpPanel(F, '', 'fmm-pn');
  const ck = hold.querySelector('#ck'), dk = hold.querySelector('#dk'), bx = hold.querySelector('.fq-boxes');
  P.append(ck, dk, bx); fmHide(ck);
  const B = [...bx.querySelectorAll('.fq-box')].map(b => ({ id: b.dataset.b, n: b.querySelector('b').textContent, sub: ({ school: '담임·상담', '1388': '청소년상담', '1366': '여성긴급', '112': '긴급 신고' })[b.dataset.b] || b.querySelector('small').textContent, c: { school: '#b08a4e', '1388': '#4f8060', '1366': '#8a5a64', '112': '#3f7391', group: '#8d8a84' }[b.dataset.b] || '#8d8a84', el: b }));
  const bxX = k => 66 + k * (220 / Math.max(1, B.length - 1));
  let fly = null, shake = {}, night = false, lastSent = false;
  new MutationObserver(() => {
    B.forEach((b, k) => { if (b.el.classList.contains('miss') && !shake[k]) { shake[k] = .8; later(svg, 800, () => { shake[k] = 0; }); } });
    const sent = !!P.querySelector('.fq-letter.sent'), r = B.findIndex(b => b.el.classList.contains('right'));
    if (sent && !lastSent && r >= 0) fly = { k: r, t0: 0 };
    lastSent = sent;
  }).observe(P, { subtree: true, attributes: true, attributeFilter: ['class'] });
  let ctxt = '';
  const M = { x: 334, y: 246, s: .8, flip: true };
  fmLive(svg, (t, dt) => {
    night = ck.classList.contains('night'); const day = (ck.querySelector('b') || {}).textContent || '', at = (ck.querySelector('span') || {}).textContent || '';
    const key = night + day + at;
    if (key !== ctxt) { ctxt = key; const n = night, gg = 'fmm'; $('.fmm-st').innerHTML = `<defs><linearGradient id="${gg}lt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="${n ? .06 : .22}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
          <linearGradient id="${gg}rd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${n ? '#3e3d44' : '#aa9c88'}"/><stop offset="1" stop-color="${n ? '#333238' : '#948571'}"/></linearGradient>
          <radialGradient id="${gg}lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".6"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient></defs>
        ${fmBldg(0, 162, 118, 104, { g: gg, night: n, wall: n ? '#5d5863' : '#dcccb5', side: n ? '#48444e' : '#bfae95', cols: 3, rows: 3, ww: 18, wh: 14, wy: 12, wg: 12, seed: 1 })}
        ${fmBldg(142, 162, 104, 80, { g: gg, night: n, wall: n ? '#665d66' : '#d0bea6', side: n ? '#4e474f' : '#b29f86', cols: 3, rows: 2, ww: 16, wh: 14, wy: 14, wg: 12, seed: 2, roofC: n ? '#4b4550' : '#a08a72' })}
        ${fmBldg(268, 162, 124, 112, { g: gg, night: n, wall: n ? '#58535e' : '#e0d2bd', side: n ? '#45414b' : '#c2b199', cols: 3, rows: 3, ww: 18, wh: 15, wy: 14, wg: 13, seed: 3, d: 10 })}
        <path d="M0 162 H400 V186 H0 Z" fill="${n ? '#57545a' : '#c8bba7'}"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<path d="M${i * 40} 162 L${i * 40 - 8} 186" stroke="#000" stroke-opacity=".08"/>`).join('')}<path d="M0 186 H400 V190 H0 Z" fill="${n ? '#6b686e' : '#d9ccb8'}"/><path d="M0 190 H400 V250 H0 Z" fill="url(#${gg}rd)"/>${[40, 140, 240, 340].map(x => `<rect x="${x}" y="226" width="36" height="3" fill="#f3ead6" opacity="${n ? .35 : .6}"/>`).join('')}
        ${[[126, 162], [258, 162]].map(([x, y]) => `<g><ellipse cx="${x + 6}" cy="${y + 1}" rx="12" ry="2.6" fill="#000" opacity=".15"/><rect x="${x - 1.5}" y="${y - 36}" width="3" height="36" fill="#6f5a45"/><ellipse cx="${x}" cy="${y - 44}" rx="13" ry="15" fill="${n ? '#3f4d45' : '#7f9a78'}"/><ellipse cx="${x - 4}" cy="${y - 50}" rx="7" ry="8" fill="${n ? '#4a5a50' : '#95ae8c'}"/></g>`).join('')}
        ${[[30, 186], [370, 186]].map(([x, y]) => `<g>${n ? `<ellipse cx="${x}" cy="${y - 58}" rx="34" ry="34" fill="url(#${gg}lamp)"/><ellipse cx="${x}" cy="${y + 2}" rx="26" ry="5" fill="#ffe2a0" opacity=".18"/>` : ''}<rect x="${x - 1.5}" y="${y - 60}" width="3" height="60" fill="#3f454c"/><path d="M${x} ${y - 60} q0 -8 8 -8" stroke="#3f454c" stroke-width="3" fill="none"/><rect x="${x + 4}" y="${y - 70}" width="10" height="5" rx="1.5" fill="${n ? '#ffe9b5' : '#8a9096'}"/></g>`).join('')}
        <g transform="translate(200 22)"><rect x="-58" y="0" width="116" height="30" rx="4" fill="${n ? '#1f2330' : '#fbfaf7'}" stroke="${n ? '#3a4052' : '#d2cbbf'}"/>${fmT(0, 13, day, { s: 8, w: 800, c: n ? '#f1ead9' : '#23262c' })}${fmT(0, 25, at, { s: 7.6, c: n ? '#d8dbe0' : '#3a3f46' })}</g>`; }
    $('.fmm-sky').innerHTML = `<rect width="400" height="160" fill="${night ? '#2a3146' : '#d4e3ea'}"/>${night ? `<circle cx="340" cy="30" r="9" fill="#eeeacb"/>${[30, 90, 150, 250, 300].map((x, i) => `<circle cx="${x}" cy="${14 + (i % 3) * 10}" r="1" fill="#eeeacb" opacity="${fmF(.5 + .5 * Math.sin(t + i))}"/>`).join('')}` : `<circle cx="340" cy="30" r="12" fill="#fff3c4"/>`}`;
    $('.fmm-box').innerHTML = B.map((b, k) => { const x = bxX(k) + (shake[k] ? Math.sin(t * 40) * 2 * shake[k] : 0); if (b.id === 'group') return `<g transform="translate(${fmF(x)} 214)"><ellipse cx="0" cy="1" rx="20" ry="3" fill="#000" opacity=".16"/><rect x="-16" y="-60" width="32" height="60" rx="6" fill="#2b2f36"/><rect x="-13" y="-55" width="26" height="42" rx="2" fill="#cfd6dc"/><rect x="-10" y="-50" width="14" height="6" rx="2" fill="#fbfaf6"/><rect x="-4" y="-40" width="14" height="6" rx="2" fill="#f2d648"/><rect x="-10" y="-30" width="14" height="6" rx="2" fill="#fbfaf6"/>${fmT(0, -4, '단톡방', { s: 6.4, c: '#fbfaf6', w: 800 })}</g>`; return fmPost(x, 214, .9, { lab: b.n, sub: b.sub, c: b.c, shut: b.el.classList.contains('closed'), glow: b.el.classList.contains('right') ? .5 + .3 * Math.sin(t * 3) : 0 }); }).join('');
    const has = !!P.querySelector('.fq-letter') && !P.querySelector('.fq-letter.sent');
    $('.fmm-me').innerHTML = fmP(has ? 'carry' : 'idle', { x: M.x, y: M.y, scale: M.s, flip: true, ...FMV.me }) + (has ? fmEnv(M.x - 20 * M.s, M.y - 98 * M.s + Math.sin(t * 1.6) * 1.2, .8, 6) : '');
    let f = '';
    if (fly) { const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / .8), e = PV.ease(p), sx = M.x - 16, sy = M.y - 80, tx = bxX(fly.k), ty = 214 - 60 * .9; f = p < 1 ? fmEnv(sx + (tx - sx) * e, sy + (ty - sy) * e - Math.sin(p * Math.PI) * 34, .85 - .3 * p, -10 + 20 * p) : ''; if (p >= 1) fly = null; }
    $('.fmm-fly').innerHTML = f;
  });
  return F;
}

// ---- 3-2. 도움을 청하는 때: 쉬는 시간 교실, 교무실 앞, 밤의 내 방, 하굣길 벤치 ----
function fmTimeScene(fit) {
  fit.classList.add('pv-tm');
  fit.insertAdjacentHTML('afterbegin', `<svg class="tm-pv" viewBox="0 30 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="하린이와 보내는 며칠이 흘러가요" data-calm="1"><g class="pv-world"><g class="fmt-bg"></g><g class="fmt-act"></g><g class="fmt-fx"></g></g></svg>`);
  const svg = fit.querySelector('.tm-pv'), $ = s => svg.querySelector(s);
  const act = o => PV.actor(Object.assign({ s: .82, pose: 'idle' }, o));
  const clock = txt => `<g transform="translate(314 40)"><rect width="80" height="26" rx="3" fill="#fbfaf7" stroke="#d2cbbf" stroke-width=".8"/>${fmT(40, 17, txt, { s: 8, w: 800 })}</g>`;
  const bedroom = `<defs><linearGradient id="fmtn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4157"/><stop offset="1" stop-color="#4a5168"/></linearGradient><radialGradient id="fmtl" cx=".22" cy=".55" r=".5"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#fmtn)"/><rect x="236" y="50" width="90" height="70" rx="2" fill="#5a4a3c"/><rect x="240" y="54" width="82" height="62" fill="#1c2540"/><path d="M281 54 V116 M240 85 H322" stroke="#5a4a3c" stroke-width="3"/><circle cx="302" cy="68" r="6" fill="#eeeacb"/>
    <path d="M0 196 H400 V250 H0 Z" fill="#5a4f45"/><rect x="20" y="166" width="170" height="34" rx="6" fill="#56637a"/><rect x="20" y="152" width="44" height="22" rx="6" fill="#d8dce2"/><rect x="64" y="160" width="126" height="22" rx="6" fill="#6b7b93"/>
    ${fmLamp(212, 120, 'fmtb', 1)}<rect x="196" y="194" width="34" height="20" fill="#7a5f49"/><rect width="400" height="250" fill="url(#fmtl)"/><path d="M350 66 V196" stroke="#6a5a4c" stroke-width="3"/><rect x="336" y="66" width="44" height="130" fill="#7a6552"/><circle cx="342" cy="134" r="2" fill="#c9b79c"/>`;
  const BG = {
    listen: PV.room({ cab: false, boardText: '쉬는 시간' }) + PV.desk(.78, .5),
    adult: `${PV.room({ board: false, cab: false, lockers: true, door: false })}<rect x="236" y="70" width="58" height="98" fill="#8a6e58"/><rect x="240" y="74" width="50" height="40" fill="#b9cbd6"/><circle cx="284" cy="126" r="2.2" fill="#d6cdb8"/><rect x="230" y="54" width="70" height="14" rx="2" fill="#fbfaf6"/>${fmT(265, 64, '교무실', { s: 8, w: 800 })}`,
    danger: bedroom,
    notfault: `<defs><linearGradient id="fmts" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ead3b6"/><stop offset="1" stop-color="#f3e4cf"/></linearGradient></defs><rect width="400" height="250" fill="url(#fmts)"/><rect x="0" y="112" width="400" height="84" fill="#cdbba3"/><rect x="20" y="70" width="120" height="126" fill="#d9c8b0"/>${[30, 70, 110].map(x => `<rect x="${x}" y="84" width="22" height="22" fill="#cfe0ea"/>`).join('')}<path d="M0 196 H400 V250 H0 Z" fill="#b8a48c"/><ellipse cx="300" cy="120" rx="50" ry="40" fill="#c98a4e"/><rect x="296" y="140" width="8" height="56" fill="#6b5140"/>
      <g><rect x="150" y="200" width="130" height="6" rx="2" fill="#8a6a4e"/><path d="M158 206 V228 M272 206 V228" stroke="#6f523c" stroke-width="4"/><rect x="150" y="180" width="130" height="5" rx="2" fill="#8a6a4e" opacity=".8"/></g>`,
  };
  let tag = '', A = {}, fx = null, segName = '', segId = '', P = {}, curT = 0, last = 0;
  const setup = t => {
    A = {}; fx = null; P = {};
    $('.fmt-bg').innerHTML = BG[t] || '';
    if (t === 'listen') { A.ha = act({ x: PV.floorX(.78, .5) - 10, y: PV.floorY(.5) - 6, s: PV.scaleAt(.5) * .88, flip: true, pose: Object.assign({}, PV.POSE.sit, { head: 22, tilt: 10 }), look: FMV.harin }); A.me = act({ x: 70, y: 244, pose: 'idle', look: FMV.me }); }
    if (t === 'adult') { A.ha = act({ x: 128, y: 240, s: .8, pose: 'sad', look: FMV.harin }); A.me = act({ x: 60, y: 244, pose: 'idle', look: FMV.me }); }
    if (t === 'danger') { A.me = act({ x: 110, y: 196, s: .74, pose: fmSit({ item: 'phone', nh: [24, -100], fh: [20, -100], head: 16 }), look: FMV.me }); P.msg = 1; }
    if (t === 'notfault') { A.ha = act({ x: 238, y: 236, s: .8, flip: true, pose: fmSit({ head: 26, tilt: 12 }), look: FMV.harin }); A.me = act({ x: 60, y: 244, pose: 'idle', look: FMV.me }); }
  };
  fmLive(svg, (t, dt) => {
    curT = t; const L = Object.values(A); L.forEach(a => PV.stepActor(a, dt));
    let extra = '';
    if (tag === 'danger' && P.msg) extra += `<g transform="translate(150 96)"><rect width="150" height="${P.call ? 46 : 32}" rx="8" fill="#fff"/>${fmT(8, 13, '하린 · 밤 9:00', { s: 6.4, c: '#6b7280', w: 700, a: 'start' })}${fmT(8, 26, '무서워. 어떡하지', { s: 8, w: 700, a: 'start' })}${P.call ? `<rect x="8" y="32" width="134" height="10" rx="3" fill="#eef3f7"/>${fmT(75, 40, '지금 위험하면 112에 전화해', { s: 6.4, c: '#2f4f6b', w: 700 })}` : ''}<path d="M0 20 L-14 30 L10 26 Z" fill="#fff"/></g>`;
    if (tag === 'danger' && P.call) { const pl = .5 + .5 * Math.sin(t * 2.4); extra += `<g transform="translate(70 100)"><circle r="${fmF(14 + pl * 4)}" fill="#3f7391" opacity="${fmF(.18 + pl * .1)}"/><rect x="-16" y="-9" width="32" height="18" rx="4" fill="#3f7391"/>${fmT(0, 3.4, '112', { s: 8.6, c: '#fff', w: 800 })}</g>`; }
    if (tag === 'notfault' && P.card) extra += `<g transform="translate(286 150) rotate(3)"><rect width="76" height="38" rx="2" fill="#fbfaf6" stroke="#d6cfc2"/>${fmT(38, 14, '상담 선생님', { s: 7, w: 800 })}${fmT(38, 28, '1388 · 24시간', { s: 7, c: '#2f6b47', w: 700 })}</g>`;
    if (segName) extra += clock(segName);
    $('.fmt-act').innerHTML = L.filter(a => !a.hide).sort((p, q) => p.y - q.y).map(a => PV.drawActor(a, t)).join('') + extra;
    $('.fmt-fx').innerHTML = fx ? fx(t) : '';
  });
  return {
    start(R) { tag = R.tag; segId = ''; segName = ''; setup(tag); },
    tick(p, s) {
      if (s.id === segId) return; segId = s.id; segName = byLv(s.t) || '';
      if (tag === 'danger' && s.id === 'next') { fx = () => fmNote('밤이 지났어요', '#6b4f33'); }
      if (tag === 'listen' && s.id === 'bell') fx = () => fmNote('수업 종이 울렸어요', '#6b4f33');
    },
    step(k, id) {
      const me = A.me, ha = A.ha;
      if (tag === 'listen') {
        if (id === 'listen') Object.assign(me, { gx: PV.floorX(.78, .5) - 56, gy: PV.floorY(.5) - 4, sp: 80, then: m => { m.s = PV.scaleAt(.5) * .88; m.pose = Object.assign({}, PV.POSE.sit, { head: 12 }); fx = () => fmSay(ha, '요즘 집에 가기 싫어…', '#5b6270'); } });
        if (id === 'thank') { fx = () => fmSay(me, '말해 줘서 고마워'); later(svg, 1100, () => { ha.pose = Object.assign({}, PV.POSE.sit, { head: 6, tilt: 6 }); fx = () => fmNote('하린이 얼굴이 조금 편해졌어요'); }); }
      }
      if (tag === 'adult') {
        if (id === 'ask') { me.gx = 150; me.sp = 70; me.then = m => { m.pose = 'stand'; fx = () => fmSay(m, '선생님께 같이 가자'); later(svg, 1000, () => { ha.pose = 'stand'; }); }; }
        if (id === 'teacher') { fx = null; Object.assign(ha, { gx: 236, sp: 70, pose: 'stand' }); Object.assign(me, { gx: 206, sp: 70 }); A.tc = act({ x: 266, y: 236, s: .78, flip: true, pose: 'idle', look: FMV.hr }); later(svg, 1400, () => { A.tc.pose = PV.reachTo('stand', A.tc, 236, 150); fx = () => fmSay(A.tc, '이제 선생님이 도울게', '#2f4f6b'); }); }
      }
      if (tag === 'danger') {
        if (id === 'call') { P.call = 1; me.pose = fmSit({ item: 'phone', nh: [16, -128], fh: [20, -100], head: 4 }); fx = () => fmNote('112에 전화했어요'); }
        if (id === 'home') { A.mom = act({ x: 380, y: 236, s: .8, flip: true, pose: 'idle', look: FMV.mom, gx: 250, sp: 60, then: m => { m.pose = PV.reachTo('stand', m, 200, 150); fx = () => fmSay(m, '같이 도울게', '#2f4f6b'); } }); }
      }
      if (tag === 'notfault') {
        if (id === 'notfault') Object.assign(me, { gx: 180, gy: 236, sp: 70, then: m => { m.s = .8; m.pose = fmSit({ head: 6 }); fx = () => fmSay(m, '네 탓이 아니야'); later(svg, 1200, () => { ha.pose = fmSit({ head: 8, tilt: 4 }); }); } });
        if (id === 'more') { P.card = 1; fx = () => fmSay(me, '상담 선생님, 1388도 있어'); }
      }
    },
  };
}

// ---- 4-1. 답장 봉투: 위에서 내려다본 책상. 편지지에 세 줄이 적히고, 접어서 봉투에 넣고, 우체통으로 가요 ----
function fmEnvFrame(el, inner, left) {
  const g = 'fme';
  const F = gpFrame(el, `<g class="pv-world"><defs><linearGradient id="${g}d" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b28a63"/><stop offset="1" stop-color="#9c7652"/></linearGradient><radialGradient id="${g}l" cx=".8" cy=".1" r=".9"><stop offset="0" stop-color="#ffe9bd" stop-opacity=".5"/><stop offset="1" stop-color="#ffe9bd" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="250" fill="url(#${g}d)"/>${[40, 90, 140, 190, 240].map(y => `<path d="M0 ${y} C120 ${y + 6} 260 ${y - 4} 400 ${y + 3}" stroke="#8c6848" stroke-opacity=".3" fill="none"/>`).join('')}
      <g transform="translate(30 30) rotate(-7)"><rect x="2" y="4" width="96" height="70" fill="#000" opacity=".12"/><rect width="96" height="70" fill="#f4e7b8"/>${fmT(48, 16, '하린이의 쪽지', { s: 7.4, w: 800, c: '#6b4f33' })}${[0, 1, 2, 3].map(i => `<path d="M10 ${28 + i * 10} h${70 - (i % 2) * 18}" stroke="#b9a57a" stroke-width="1.4"/>`).join('')}</g>
      <g transform="translate(352 50)"><circle r="22" fill="#e9dcc6"/><circle r="16" fill="#cfa77a"/><path d="M-4 -2 q4 -6 8 0" stroke="#fff" stroke-opacity=".5" fill="none"/></g>
      <g class="fme-work"></g><g class="fme-hand"></g><rect width="400" height="250" fill="url(#${g}l)"/></g>`, left, 'fme-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '위에서 내려다본 책상. 하린이의 쪽지 옆에서 답장 편지지에 세 줄을 적고, 접어서 봉투에 넣어요');
  const hold = document.createElement('div'); hold.innerHTML = inner.replace('el-fit fq-env', 'fq-env fme-pn');
  const P = gpPanel(F, '', 'fme-box');
  P.appendChild(hold.firstElementChild);
  fmHide(P.querySelector('.fq-work'));
  let st = { lines: [], fold: 0, env: false, encl: '', addr: false, seal: false, fly: 0 }, tF = 0, tFly = 0;
  const read = () => {
    const ls = [...P.querySelectorAll('.fq-line')].map(l => { const e = l.querySelector('em'); return e ? { t: e.textContent, fixed: l.classList.contains('fixed') } : null; });
    st.lines = ls;
    const pp = P.querySelector('#pp'), eb = P.querySelector('#eb');
    if (pp.classList.contains('folded') && !st.fold) { st.fold = 1; tF = 0; }
    st.env = !eb.hidden; const ei = P.querySelector('#ei'); st.encl = ei.hidden ? '' : ei.textContent; st.addr = !P.querySelector('#ea').hidden; st.seal = !P.querySelector('#es').hidden;
    if (eb.classList.contains('fly') && !st.fly) { st.fly = 1; tFly = 0; }
    st.now = [...P.querySelectorAll('.fq-line')].findIndex(l => l.classList.contains('now'));
  };
  new MutationObserver(read).observe(P, { subtree: true, attributes: true, childList: true, attributeFilter: ['class', 'hidden'] });
  read();
  const wrap = (t, n) => rpWrap(t, n);
  fmLive(svg, t => {
    let w = '', hx = 300, hy = 200;
    const PX = 150, PY = 44, PW = 150, PH = 150;
    if (!st.env) {
      const f = st.fold ? PV.ease(Math.min(1, (t - (tF || (tF = t))) / .5)) : 0;
      w += `<g transform="translate(${PX + PW / 2} ${PY}) scale(1 ${fmF(1 - f * .66)}) translate(${-PW / 2} 0)"><rect x="2" y="4" width="${PW}" height="${PH}" fill="#000" opacity=".12"/><rect width="${PW}" height="${PH}" fill="#fffdf6"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M10 ${34 + i * 16} H${PW - 10}" stroke="#d9e2ea" stroke-width=".8"/>`).join('')}${fmT(14, 22, '하린이에게', { s: 8.4, w: 800, a: 'start' })}
        ${st.lines.map((l, i) => l ? wrap(l.t, 17).slice(0, 2).map((s, j) => fmT(14, 45 + i * 34 + j * 13, s, { s: 7.6, a: 'start', c: l.fixed ? '#2f4f6b' : '#2b2f36', w: 600 })).join('') : '').join('')}</g>`;
      if (st.now >= 0) { hx = PX + 40 + ((t * 30) % 90); hy = PY + 48 + st.now * 34; }
    } else {
      const ex = 225, ey = 124, p = st.fly ? PV.ease(Math.min(1, (t - (tFly || (tFly = t))) / 1.1)) : 0;
      w += `<g transform="translate(${fmF(ex + p * 260)} ${fmF(ey - p * 40)}) rotate(${fmF(-4 + p * 14)})"><rect x="-68" y="-42" width="136" height="88" rx="3" fill="#000" opacity=".12" transform="translate(3 4)"/><rect x="-68" y="-44" width="136" height="88" rx="3" fill="#fbf6ea" stroke="#d8cdb8"/><path d="M-68 -43 L0 ${st.seal ? 4 : 10} L68 -43" fill="${st.seal ? '#f0e3c7' : 'none'}" stroke="#cdbfa6" stroke-width="1.4"/>
        ${st.encl ? `<g transform="translate(-46 ${st.seal ? 14 : -20})"><rect width="40" height="22" rx="2" fill="#e3efe6" stroke="#9cc3a8"/>${fmT(20, 14.6, st.encl, { s: 8, c: '#2f6b47', w: 800 })}</g>` : ''}
        ${st.addr ? `<g transform="translate(6 14)"><rect width="56" height="20" rx="2" fill="#fff"/>${fmT(28, 13.4, '받는 사람: 하린', { s: 6.4, w: 700 })}</g>` : ''}${st.seal ? '<circle cx="0" cy="4" r="6" fill="#b5544a"/><path d="M-2.6 3 q2.6 -3 5.2 0 q-2.6 4 -5.2 0" fill="#f1d6d2"/>' : ''}</g>`;
      hx = 290; hy = 196;
    }
    $('.fme-work').innerHTML = w;
    $('.fme-hand').innerHTML = st.fly ? '' : `<g transform="translate(${fmF(hx)} ${fmF(hy)}) rotate(-28)"><rect x="-2" y="-34" width="4" height="30" rx="1" fill="#3a3f46"/><path d="M-2 -4 L0 2 L2 -4 Z" fill="#23262c"/><ellipse cx="6" cy="6" rx="12" ry="9" fill="#e4bd9a"/><path d="M12 10 L40 44 L56 30 L26 0 Z" fill="${FMV.me.shirt}"/></g>`;
  });
  return F;
}

// ---- 4-2. 결정의 순간: 교실 구석, 교무실, 밤의 내 방, 반 단톡방, 며칠 뒤 복도 ----
function fmDcScene() {
  let svg = null, LP = null, S = null, last = 0;
  const night = `<defs><linearGradient id="fmdn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4157"/><stop offset="1" stop-color="#4a5168"/></linearGradient></defs><rect width="400" height="250" fill="url(#fmdn)"/><rect x="246" y="40" width="90" height="70" rx="2" fill="#5a4a3c"/><rect x="250" y="44" width="82" height="62" fill="#1c2540"/><path d="M291 44 V106 M250 75 H332" stroke="#5a4a3c" stroke-width="3"/><circle cx="312" cy="58" r="6" fill="#eeeacb"/><path d="M0 196 H400 V250 H0 Z" fill="#5a4f45"/><rect x="20" y="160" width="180" height="36" rx="6" fill="#56637a"/><rect x="20" y="146" width="44" height="22" rx="6" fill="#d8dce2"/>${fmLamp(222, 110, 'fmdl', 1)}`;
  const BG = {
    n1: () => PV.room({ cab: false, window: true, board: false }) + `<g transform="translate(212 50)"><circle r="13" fill="#fbfaf6" stroke="#8a7a66" stroke-width="2.4"/><path d="M0 0 V-8 M0 0 L6 3" stroke="#23262c" stroke-width="1.6" stroke-linecap="round"/><circle r="1.4" fill="#23262c"/></g>` + `<g><rect x="116" y="193" width="190" height="6" rx="2" fill="#8a6a4e"/><path d="M124 199 V226 M298 199 V226" stroke="#6f523c" stroke-width="4"/><ellipse cx="211" cy="228" rx="100" ry="5" fill="#000" opacity=".1"/></g>`,
    n2: () => `${PV.room({ board: false, cab: false, door: true })}<rect x="120" y="60" width="160" height="16" rx="2" fill="#fbfaf6"/>${fmT(200, 71.6, '교무실', { s: 8, w: 800 })}${fmDesk(230, 360, 182, { h: 60 })}<rect x="300" y="152" width="34" height="26" rx="2" fill="#2b2f36"/><rect x="303" y="155" width="28" height="19" fill="#9fb4c2"/>`,
    n3: () => night,
    n4: () => `${night}<rect width="400" height="250" fill="#0d0f12" opacity=".35"/>`,
    n5: () => `${PV.room({ board: false, cab: false, lockers: true, window: true })}<rect x="236" y="74" width="54" height="94" fill="#8a6e58"/><rect x="226" y="58" width="74" height="14" rx="2" fill="#fbfaf6"/>${fmT(263, 68, '상담실', { s: 8, w: 800 })}`,
  };
  const phone = (lines, mine) => () => `<g transform="translate(120 44)"><rect width="160" height="176" rx="14" fill="#1b1d22"/><rect x="6" y="14" width="148" height="152" rx="6" fill="#eef1f4"/><rect x="6" y="14" width="148" height="18" fill="#dfe4ea"/>${fmT(80, 26, '2학년 3반 단톡방', { s: 6.6, w: 800 })}
    ${lines.map((l, i) => `<g transform="translate(12 ${40 + i * 24})"><rect width="${Math.min(132, [...l[1]].length * 6.4 + 14)}" height="18" rx="6" fill="#fff"/>${fmT(6, 7, l[0], { s: 5, c: '#6b7280', a: 'start' })}${fmT(6, 15, l[1], { s: 6.6, a: 'start', w: 600 })}</g>`).join('')}
    ${mine ? `<g transform="translate(148 ${40 + lines.length * 24}) "><rect x="${-Math.min(132, [...mine].length * 6.4 + 14)}" width="${Math.min(132, [...mine].length * 6.4 + 14)}" height="18" rx="6" fill="#2d333b"/>${fmT(-Math.min(132, [...mine].length * 6.4 + 14) / 2, 12, mine, { s: 6.6, c: '#fff', w: 700 })}</g>` : ''}</g>`;
  const Q = [['민재', '하린이네 집에 경찰 왔대'], ['서아', '뭔 일이야?']];
  const SETS = {
    n1: { aria: '쉬는 시간 교실 구석. 하린이가 작은 목소리로 말하고, 내가 옆에 앉아 있어요', a: { ha: { x: 272, y: 232, s: .8, flip: true, pose: fmSit({ head: 24, tilt: 10 }), look: FMV.harin }, me: { x: 150, y: 234, s: .8, pose: fmSit({ head: 6 }), look: FMV.me } }, over: () => fmTag(272, 76, '아무한테도 말하지 마', { c: '#5b6270', tx: 272, ty: 96 }) },
    n2: { aria: '쉬는 시간 교무실. 담임 선생님이 책상에 혼자 앉아 계세요', a: { tc: { x: 290, y: 226, s: .74, flip: true, pose: fmSit({ nh: [40, -64] }), look: FMV.hr }, me: { x: 86, y: 240, s: .82, pose: 'idle', look: FMV.me } } },
    n3: { aria: '밤, 내 방. 하린이에게서 무섭다는 문자가 와 있어요', a: { me: { x: 100, y: 190, s: .72, pose: fmSit({ item: 'phone', nh: [24, -100], fh: [20, -100], head: 16 }), look: FMV.me } }, over: () => `<g transform="translate(176 80)"><rect width="150" height="32" rx="8" fill="#fff"/>${fmT(8, 13, '하린 · 방금', { s: 6.4, c: '#6b7280', w: 700, a: 'start' })}${fmT(8, 26, '무서워. 집이 너무 시끄러워', { s: 7.6, w: 700, a: 'start' })}<path d="M0 20 L-14 30 L10 26 Z" fill="#fff"/></g>` },
    n4: { aria: '반 단톡방. 친구들이 하린이네 집 일을 묻고 있어요', a: {}, over: phone(Q) },
    n5: { aria: '며칠 뒤 복도. 하린이가 고개를 숙이고 서 있어요', a: { ha: { x: 200, y: 236, s: .82, flip: true, pose: 'sad', look: FMV.harin }, me: { x: 120, y: 240, s: .82, pose: 'idle', look: FMV.me } }, over: () => fmTag(200, 60, '다 내 탓이야', { c: '#5b6270', tx: 204, ty: 80 }) },
  };
  const build = id => {
    const st = SETS[id] || SETS.n1;
    svg.innerHTML = `<g class="pv-world">${BG[id] ? BG[id]() : ''}<g class="fmd-act"></g><g class="fmd-over"></g><g class="fmd-fx"></g></g><rect class="fmd-dim" width="400" height="250" fill="#0d0f12" opacity="0" pointer-events="none"/>`;
    S = { id, a: {}, dim: 0, gdim: 0, fx: null, over: st.over || null };
    Object.entries(st.a).forEach(([k, o]) => { S.a[k] = PV.actor(Object.assign({}, o)); });
    svg.setAttribute('aria-label', st.aria);
  };
  const render = (t, dt) => {
    const order = Object.values(S.a).filter(a => !a.hide).sort((p, q) => p.y - q.y);
    Object.values(S.a).forEach(a => PV.stepActor(a, dt));
    svg.querySelector('.fmd-act').innerHTML = order.map(a => PV.drawActor(a, t)).join('');
    svg.querySelector('.fmd-over').innerHTML = S.over ? S.over(t) : '';
    S.dim += (S.gdim - S.dim) * Math.min(1, dt * 1.2); svg.querySelector('.fmd-dim').setAttribute('opacity', fmF(S.dim));
    svg.querySelector('.fmd-fx').innerHTML = S.fx ? S.fx(t) : '';
  };
  return {
    mount(el) { svg = el; },
    show(id) { if (LP) LP.stop(); build(id); last = 0; LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); }); },
    react(id, c) {
      const a = S.a, me = a.me, good = c.tag === 'good', bad = c.tag === 'bad';
      if (id === 'n1') {
        S.over = null;
        if (good) { S.fx = () => fmSay(me, '네 잘못 아니야. 혼자 두지 않을게'); later(svg, 1400, () => { a.ha.pose = fmSit({ head: 4, tilt: 4 }); S.fx = () => fmNote('하린이가 고개를 끄덕였어요'); }); }
        else if (bad) { S.fx = () => fmSay(me, '왜 맞았는데?', '#a33a2e'); later(svg, 1300, () => { a.ha.flip = false; a.ha.pose = fmSit({ head: 30, tilt: 14 }); S.fx = () => fmNote('하린이가 입을 닫았어요', '#a33a2e'); }); }
        else { S.fx = () => fmSay(me, '알았어, 비밀 지킬게'); later(svg, 1300, () => { S.gdim = .16; S.fx = () => fmNote('하린이는 계속 혼자 버텼어요', '#8a5a0b'); }); }
      }
      if (id === 'n2') {
        if (good) { a.ha = PV.actor({ x: -40, y: 244, s: .8, pose: 'idle', look: FMV.harin, gx: 150, sp: 70 }); Object.assign(me, { gx: 200, sp: 70, then: m => { m.pose = 'stand'; a.tc.pose = fmSit({ nh: [30, -96], head: -6 }); S.fx = () => fmSay(a.tc, '말해 줘서 고마워. 선생님이 도울게', '#2f4f6b'); } }); }
        else if (bad) { Object.assign(me, { flip: true, gx: -60, sp: 50 }); later(svg, 1200, () => { S.gdim = .18; S.fx = () => fmNote('아무에게도 말하지 않았어요', '#a33a2e'); }); }
        else { Object.assign(me, { flip: true, gx: -60, sp: 90 }); later(svg, 900, () => { S.fx = () => fmNote('혼자 따지러 가면 하린이가 더 곤란해져요', '#8a5a0b'); }); }
      }
      if (id === 'n3') {
        if (good) { me.pose = fmSit({ item: 'phone', nh: [16, -128], fh: [20, -100], head: 4 }); S.fx = t => { const pl = .5 + .5 * Math.sin(t * 2.4); return `<g transform="translate(110 96)"><circle r="${fmF(14 + pl * 4)}" fill="#3f7391" opacity="${fmF(.18 + pl * .1)}"/><rect x="-16" y="-9" width="32" height="18" rx="4" fill="#3f7391"/>${fmT(0, 3.4, '112', { s: 8.6, c: '#fff', w: 800 })}</g>`; }; later(svg, 1500, () => { S.fx = () => fmNote('하린이가 안전한 곳으로 옮겼어요'); }); }
        else if (bad) { me.pose = Object.assign({}, PV.POSE.floor, { head: 30 }); S.gdim = .3; later(svg, 1000, () => { S.fx = () => fmNote('하린이가 더 혼자라고 느꼈어요', '#a33a2e'); }); }
        else { S.fx = () => fmNote('하린이는 밤새 무서웠어요', '#8a5a0b'); S.gdim = .14; }
      }
      if (id === 'n4') {
        if (good) { S.over = phone(Q, '하린이 일은 하린이 거야. 묻지 말자'); later(svg, 1400, () => { S.fx = () => fmNote('소문이 멈췄어요'); }); }
        else if (bad) { S.over = phone(Q.concat([['지우', '헐 진짜?']]), '내가 아는 거 다 말해 줄게'); later(svg, 1200, () => { S.fx = () => fmNote('하린이가 학교에 오기 싫어졌어요', '#a33a2e'); }); }
        else { S.over = phone(Q.concat([['지우', '무슨 일인데?'], ['서아', '아는 사람?']])); later(svg, 1000, () => { S.fx = () => fmNote('추측하는 말이 계속 올라왔어요', '#8a5a0b'); }); }
      }
      if (id === 'n5') {
        S.over = null;
        if (good) { S.fx = () => fmSay(me, '네 탓 아니야. 상담 선생님도 같이 만나 보자'); later(svg, 1600, () => { a.ha.pose = 'stand'; Object.assign(a.ha, { flip: false, gx: 262, sp: 50 }); Object.assign(me, { gx: 232, sp: 50 }); S.fx = () => fmNote('하린이가 상담실에 다니기 시작했어요'); }); }
        else if (bad) { S.fx = () => fmSay(me, '그러게, 말하지 말걸', '#a33a2e'); later(svg, 1300, () => { Object.assign(a.ha, { flip: false, gx: 440, sp: 40 }); S.fx = () => fmNote('하린이가 다시는 말하지 않겠다고 했어요', '#a33a2e'); }); }
        else { S.fx = () => fmSay(me, '힘내'); later(svg, 1200, () => { Object.assign(me, { gx: 440, sp: 60 }); S.fx = () => fmNote('하린이는 여전히 자기 탓이라고 생각했어요', '#8a5a0b'); }); }
      }
    },
  };
}
