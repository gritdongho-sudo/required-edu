// 우리 학교 선거날(선거관) 새 디자인. 장면 한 장 안에서 투표소, 게시판, 개표 책상이 움직여요. 고르기는 장면 밖 아래에 있어요.
// 모든 인물, 후보, 학교는 가상입니다.
const elOn = () => typeof rpOn === 'function' && rpOn();
const ELV = {
  me: { shirt: '#52708a', pants: '#2f3540', tone: 1, style: 'short', hair: 1 },
  staff: { shirt: '#3f4a5c', pants: '#2b2f36', tone: 0, style: 'bob', hair: 0 },
  cand: [
    { shirt: '#b5683c', pants: '#2f3540', tone: 1, style: 'tail', hair: 1 },
    { shirt: '#3f7391', pants: '#2b2f36', tone: 2, style: 'short', hair: 2 },
    { shirt: '#4f8060', pants: '#343a44', tone: 0, style: 'bob', hair: 3 },
  ],
  kids: [
    { shirt: '#8a5a64', pants: '#2f3540', tone: 1, style: 'tail', hair: 1 }, { shirt: '#5d7d68', pants: '#2b2f36', tone: 2, style: 'short', hair: 2 },
    { shirt: '#7a6b94', pants: '#343a44', tone: 0, style: 'bob' }, { shirt: '#b08a4e', pants: '#2f3540', tone: 1, style: 'short' },
    { shirt: '#4d6a86', pants: '#2b2f36', tone: 2, style: 'long', hair: 3 }, { shirt: '#6f7d5b', pants: '#343a44', tone: 0, style: 'short', hair: 1 },
  ],
};
// 후보 색(장면 안): 차분하게. 번호와 이름을 늘 함께 써서 색만으로 구분하지 않아요
const ELC = ['#b5683c', '#3f7391', '#4f8060'];
const elT = (x, y, t, o = {}) => rpT(x, y, t, o);
const elF = n => rpF(n);
const elP = (pose, o) => rpP(pose, o);
// 작은 말풍선(가운데 x, 아래 꼬리 끝 tx,ty). 묶음 좌표 안에서도 써요
function elTag(x, y, txt, o = {}) {
  const s = o.s || 7, w = [...txt].length * s * .95 + 12, h = s + 9;
  const tail = o.tx !== undefined ? `<path d="M${elF(o.tx - 3)} ${elF(y + h - .5)} L${elF(o.tx)} ${elF(o.ty)} L${elF(o.tx + 3)} ${elF(y + h - .5)} Z" fill="#fbfaf7"/>` : '';
  return `<g><rect x="${elF(x - w / 2)}" y="${elF(y)}" width="${elF(w)}" height="${elF(h)}" rx="4" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".6"/>${tail}${elT(x, y + h / 2 + s * .36, txt, { s, c: o.c || '#23262c', w: 700 })}</g>`;
}

// ---- 소품 ----
function elBox(x, y, s = 1, o = {}) {
  return `<g transform="translate(${elF(x)} ${elF(y)}) scale(${s})"><ellipse cx="0" cy="1" rx="30" ry="4" fill="#000" opacity=".15"/><rect x="-26" y="-46" width="52" height="46" rx="2" fill="#d9d2c4"/><rect x="-26" y="-46" width="52" height="7" fill="#c3baa9"/>
    <rect x="-11" y="-44.6" width="22" height="3.2" rx="1" fill="#3a3f46"/><path d="M-26 -39 H26" stroke="#aaa291" stroke-width=".8"/><rect x="18" y="-38" width="6" height="38" fill="#000" opacity=".06"/>
    <rect x="-18" y="-30" width="36" height="13" rx="1.5" fill="#fbfaf6"/>${elT(0, -21, '투표함', { s: 7, w: 800 })}${o.got ? `<path d="M-6 -56 l6 7 l6 -7" stroke="#2f6b47" stroke-width="2" fill="none"/>` : ''}</g>`;
}
// 기표소: open 0(닫힘)~1(열림). feet 가 있으면 커튼 아래 발이 보여요
function elBooth(x, y, s = 1, o = {}) {
  const op = o.open || 0, cw = 44 * (1 - op * .72);
  const folds = [...Array(5).keys()].map(i => `<path d="M${elF(-22 + cw * (i + .5) / 5)} -84 V-14" stroke="#7f8d99" stroke-width="1" opacity=".55"/>`).join('');
  return `<g transform="translate(${elF(x)} ${elF(y)}) scale(${s})"><ellipse cx="0" cy="1" rx="30" ry="4" fill="#000" opacity=".13"/>
    <rect x="-26" y="-98" width="52" height="96" fill="#cfd5da"/><rect x="-22" y="-84" width="44" height="70" fill="#e9ecee"/><rect x="-18" y="-56" width="36" height="4" fill="#b9a37e"/>
    ${o.inner || ''}
    <path d="M-22 -84 H${elF(-22 + cw)} V-14 H-22 Z" fill="#a9b6c0"/>${folds}<path d="M-22 -14 H${elF(-22 + cw)}" stroke="#8d9aa6" stroke-width="1.4"/>
    ${o.feet ? `<rect x="-10" y="-13" width="8" height="10" rx="2" fill="#2f3540"/><rect x="2" y="-13" width="8" height="10" rx="2" fill="#2f3540"/><ellipse cx="-6" cy="-3" rx="6" ry="2.6" fill="#24282e"/><ellipse cx="6" cy="-3" rx="6" ry="2.6" fill="#24282e"/>` : ''}
    <rect x="-28" y="-104" width="56" height="12" rx="1.5" fill="#4f5a66"/>${elT(0, -95.6, '기표소', { s: 7, c: '#fff', w: 800 })}<rect x="-28" y="-92" width="3" height="90" fill="#6d7680"/><rect x="25" y="-92" width="3" height="90" fill="#6d7680"/></g>`;
}
// 책상(앞면)
const elDesk = (x0, x1, y, o = {}) => `<g><rect x="${x0}" y="${y}" width="${x1 - x0}" height="8" rx="1.5" fill="#a98562"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="2.2" fill="#c4a27c"/><rect x="${x0 + 5}" y="${y + 8}" width="${x1 - x0 - 10}" height="${o.h || 32}" fill="#8a6a4e"/>${o.sign ? `<rect x="${(x0 + x1) / 2 - 30}" y="${y + 13}" width="60" height="14" rx="1.5" fill="#fbfaf6"/>${elT((x0 + x1) / 2, y + 22.6, o.sign, { s: 7, w: 800 })}` : ''}</g>`;
// 명부(펼친 공책). rows: [[이름, 서명여부, 강조]]
function elRollBook(x, y, w, rows, o = {}) {
  const h = 14 + rows.length * 11;
  return `<g transform="translate(${elF(x)} ${elF(y)})${o.rot ? ` rotate(${o.rot})` : ''}"><rect x="2" y="3" width="${w}" height="${h}" rx="2" fill="#1f160e" opacity=".16"/><rect width="${w}" height="${h}" rx="2" fill="#fbfaf6"/><path d="M${w / 2} 0 V${h}" stroke="#d8d1c3"/>
    ${elT(w / 2, 9.6, o.title || '선거인명부', { s: 6.4, w: 800 })}${rows.map(([n, sg, hi], i) => `<g>${hi ? `<rect x="3" y="${13 + i * 11}" width="${w - 6}" height="10" fill="#f4e3a4"/>` : ''}${elT(8, 20.5 + i * 11, n, { s: 6, a: 'start', c: '#2a2d33' })}${sg ? `<path d="M${elF(w * .66)} ${20 + i * 11} q3 -5 5 0 t5 -1 t4 0" stroke="#3f5f8a" stroke-width="1" fill="none"/>` : ''}</g>`).join('')}</g>`;
}
// 투표지 한 장(앞모습). marks: [{k, t}] t: stamp|smudge|line|pen
function elBallot(x, y, s, marks = [], o = {}) {
  const row = k => {
    const my = 22 + k * 24, m = marks.filter(q => q.k === k);
    return `<g><rect x="6" y="${my}" width="88" height="20" fill="#fff" stroke="#c9c2b4" stroke-width=".8"/><circle cx="16" cy="${my + 10}" r="6" fill="${ELC[k]}"/>${elT(16, my + 12.4, String(k + 1), { s: 7, c: '#fff', w: 800 })}
      ${elT(26, my + 12.6, ELX.cands[k].name, { s: 7.4, a: 'start', w: 700 })}<rect x="64" y="${my + 2}" width="26" height="16" fill="none" stroke="#c9c2b4" stroke-width=".8"/>
      ${m.map(q => q.t === 'pen' ? `<path d="M70 ${my + 8} l5 6 l9 -11" stroke="#2b3a66" stroke-width="2" fill="none"/>` : `<g transform="translate(${q.t === 'line' ? 77 : 77} ${q.t === 'line' ? my + 20 : my + 10})" opacity="${q.t === 'smudge' ? .8 : 1}"><circle r="${q.t === 'smudge' ? 8 : 6.4}" fill="none" stroke="#b5352a" stroke-width="${q.t === 'smudge' ? 3 : 2}"/>${q.t === 'smudge' ? '<ellipse cx="3" cy="2" rx="6" ry="3" fill="#b5352a" opacity=".35"/>' : ''}${elT(0, 2, '기표', { s: 4.6, c: '#b5352a', w: 800 })}</g>`).join('')}</g>`;
  };
  return `<g transform="translate(${elF(x)} ${elF(y)}) scale(${s})${o.rot ? ` rotate(${o.rot} 50 50)` : ''}"><rect x="2" y="3" width="100" height="98" rx="1.5" fill="#1f160e" opacity=".18"/><rect width="100" height="98" rx="1.5" fill="#fbf8f0"/>${elT(50, 14, o.title || '학생회장 투표지', { s: 7.4, w: 800 })}${[0, 1, 2].map(row).join('')}</g>`;
}
// 회의실, 교실 배경
const elRoom = (txt, o = {}) => PV.room(Object.assign({ cab: false, boardText: txt }, o));
// 장면 위 안내 띠
const elNote = (txt, col = '#2f6b47') => `<g><rect x="96" y="10" width="208" height="20" rx="5" fill="#fbfaf7" opacity=".96"/>${elT(200, 24, txt, { s: 8.2, c: col, w: 800 })}</g>`;
// SVG 안을 누르면 숨은 단추를 눌러요
function elTapTo(svg, root, attr, sel) {
  let down = null;
  const hit = e => { const g = e.target.closest && e.target.closest(`[${attr}]`); return g ? g.getAttribute(attr) : null; };
  svg.addEventListener('pointerdown', e => { down = hit(e); });
  svg.addEventListener('pointerup', e => { const v = hit(e); if (v && v === down) { const b = root.querySelector(sel(v)); if (b && !b.disabled) b.click(); } down = null; });
}

// ---- 1-1. 원칙 도장: 선관위 회의실 스크린에 장면이 뜨고, 책상 위 도장이 날아가 찍혀요 ----
const EL_PR = { bo: ['보통', '#b5683c'], pe: ['평등', '#3f7391'], jk: ['직접', '#4f8060'], bi: ['비밀', '#6d5f8e'] };
function elVig(ic, t = 0) {
  const G = 92, K = ELV.kids, st = (pose, x, s, look, o = {}) => elP(pose, Object.assign({ x, y: G, scale: s }, look, o));
  const wall = `<rect width="272" height="100" fill="#efe8dc"/><rect y="74" width="272" height="26" fill="#d9ccb6"/><path d="M0 74 H272" stroke="#c4b59c"/>`;
  const sitBehind = (x, look, o = {}) => elP(Object.assign({}, PV.POSE.sit, { chair: false }, o.pose || {}), Object.assign({ x, y: 84, scale: .38 }, look, o.flip ? { flip: true } : {}));
  const desk = (x0, x1, sign) => `<rect x="${x0}" y="62" width="${x1 - x0}" height="5" fill="#a98562"/><rect x="${x0 + 3}" y="67" width="${x1 - x0 - 6}" height="25" fill="#8a6a4e"/>${sign ? `<rect x="${(x0 + x1) / 2 - 20}" y="71" width="40" height="11" rx="1" fill="#fbfaf6"/>${elT((x0 + x1) / 2, 78.6, sign, { s: 5.6, w: 800 })}` : ''}`;
  const paper = (x, y, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-6" y="-8" width="12" height="16" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".5"/><path d="M-3 -3 h6 M-3 1 h6 M-3 4 h4" stroke="#b5aea0" stroke-width=".6"/></g>`;
  const V = {
    new: () => `${sitBehind(118, ELV.staff)}${desk(40, 150)}${elRollBook(46, 46, 58, [['07 한지우', 1], ['08 이민서', 0, 1]], { title: '명부', rot: -4 })}
      <g><rect x="190" y="38" width="14" height="20" rx="4" fill="#6d7f8f"/>${st(PV.reachTo('stand', { x: 198, y: G, s: .4, flip: true }, 104, 62), 198, .4, K[3], { flip: true })}</g>${elTag(228, 6, '저도 명부에 있어요', { s: 6, tx: 206, ty: 26 })}`,
    all: () => `${[[38, .38, 0], [84, .4, 1], [128, .4, 2], [172, .42, 4]].map(([x, s, k], i) => st(i === 3 ? PV.reachTo('stand', { x, y: G, s }, 214, 54) : 'stand', x, s, K[k])).join('')}${elBox(226, G, .62)}${elTag(120, 6, '학년, 성적과 상관없이 모두', { s: 6 })}`,
    help: () => lv() === 'e'
      ? `${elBooth(196, G, .68)}${st(Object.assign({}, PV.POSE.stand, { nh: [12, -96], fh: [-4, -78] }), 120, .4, K[2])}<path d="M${120 - 6} ${G - 58} q10 14 18 0" stroke="#fbfaf6" stroke-width="4" fill="none"/>${st(PV.reachTo('stand', { x: 152, y: G, s: .4, flip: true }, 128, 52), 152, .4, ELV.staff, { flip: true })}${elTag(136, 4, '도와줄게, 고른 칸에 찍어요', { s: 6 })}`
      : `<rect x="196" y="12" width="46" height="78" fill="#cfd5da"/><rect x="200" y="16" width="38" height="74" fill="#8e9aa4"/><rect x="190" y="2" width="58" height="11" rx="1" fill="#2f6b47"/>${elT(219, 9.8, '1층 투표소', { s: 6, c: '#fff', w: 800 })}
        ${typeof dsChair === 'function' ? dsChair(Object.assign({}, typeof DS_SIT === 'object' ? DS_SIT : PV.POSE.sit), { x: 140 + Math.sin(t * 2) * 3, y: G, scale: .44, rot: t * 60, ...K[4] }) : st('sit', 140, .4, K[4])}${st(PV.reachTo('stand', { x: 246, y: G, s: .4, flip: true }, 236, 50), 250, .4, ELV.staff, { flip: true })}`,
    one: () => `${sitBehind(96, ELV.staff, { pose: { nh: [52, -58] } })}${desk(50, 150, '1인 1장')}${paper(144 + Math.sin(t * 3) * 1.5, 46)}${st(PV.reachTo('stand', { x: 190, y: G, s: .4, flip: true }, 150, 48), 190, .4, K[1], { flip: true })}${elTag(212, 6, '투표지는 딱 한 장', { s: 6 })}`,
    sign: () => `${elRollBook(26, 14, 74, [['01 강하늘', 1], ['02 김도윤', 1, 1], ['03 박서연', 0]])}${sitBehind(146, ELV.staff, { pose: { nh: [30, -92] } })}${desk(110, 186)}${st('idle', 222, .4, K[1], { flip: true })}${elTag(222, 6, '한 장 더 주세요', { s: 6, tx: 222, ty: 20 })}${elTag(146, 12, '이미 서명했어요', { s: 5.6, c: '#8a2f24' })}`,
    self: () => `${st('arms', 100, .41, ELV.me)}${st(PV.reachTo('stand', { x: 176, y: G, s: .4, flip: true }, 128, 50), 176, .4, K[5], { flip: true })}${paper(128, 48, -10)}${elTag(188, 6, '대신 찍어 줘', { s: 6.4, tx: 180, ty: 22 })}${elTag(52, 18, '표는 직접 찍어야 해', { s: 6, c: '#2f6b47', tx: 90, ty: 42 })}`,
    card: () => `${sitBehind(112, ELV.staff)}${desk(40, 150, '본인 확인')}${elRollBook(44, 48, 46, [['05 정민지', 0, 1]], { title: '명부', rot: -4 })}${st(PV.reachTo('stand', { x: 190, y: G, s: .4, flip: true }, 150, 44), 190, .4, K[0], { flip: true })}
      <g transform="translate(150 46) rotate(-6)"><rect x="-14" y="-9" width="28" height="18" rx="2" fill="#fbfaf6" stroke="#9aa3ad" stroke-width=".7"/><rect x="-11" y="-6" width="9" height="12" fill="#8a5a64"/>${elT(5, -1, '정민지', { s: 4.4, w: 800 })}${elT(5, 5, '2-3 05', { s: 3.8 })}</g>`,
    booth: () => `${elBooth(92, G, .72, { feet: true })}${elBooth(150, G, .72)}${elBox(222, G, .62)}${elTag(120, 4, '커튼 치고 혼자', { s: 6.4 })}`,
    fold: () => { const q = Math.min(1, (t % 2.2) / 1.4); return `${elBox(184, G, .72)}${st(PV.reachTo('stand', { x: 118, y: G, s: .41 }, 166, 48), 118, .41, K[2])}<g transform="translate(${elF(168 + q * 16)} ${elF(46 + q * 12)})" opacity="${elF(1 - Math.max(0, q - .85) * 6)}"><path d="M-8 -5 L8 -5 L6 5 L-6 5 Z" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".6"/><path d="M-7 0 H7" stroke="#c9c2b4" stroke-width=".6"/></g>${elTag(104, 6, '접어서 넣어요', { s: 6.4 })}`; },
    shh: () => `${st(Object.assign({}, PV.POSE.stand, { tilt: 8, nh: [30, -110] }), 100, .4, K[3])}${st(Object.assign({}, PV.POSE.stand, { nh: 'mouth' }), 170, .4, K[4], { flip: true })}${elTag(96, 4, '누구 찍었어?', { s: 6.4, tx: 104, ty: 20 })}${elTag(216, 24, '그건 비밀이야', { s: 6.4, c: '#2f6b47', tx: 180, ty: 46 })}`,
    cam: () => `${elBooth(110, G, .72, { open: .9, inner: `<rect x="-14" y="-58" width="26" height="8" fill="#fbf8f0"/>` })}${st(Object.assign({}, PV.POSE.phone, { nh: [14, -118] }), 112, .4, K[5], { item: 'phone' })}
      <g transform="translate(212 34)"><rect x="-34" y="-20" width="68" height="40" rx="3" fill="#fbfaf6" stroke="#a33a2e" stroke-width="1.2"/><rect x="-10" y="-14" width="20" height="13" rx="2" fill="none" stroke="#3a3f46" stroke-width="1.6"/><circle cy="-7.5" r="3.6" fill="none" stroke="#3a3f46" stroke-width="1.4"/><path d="M-14 -16 L14 2" stroke="#a33a2e" stroke-width="2"/>${elT(0, 12, '투표지 촬영 금지', { s: 6, c: '#8a2f24', w: 800 })}</g>`,
  };
  return wall + (V[ic] || V.booth)();
}
function elStampFrame(el, inner, left) {
  const SX = [110, 170, 230, 290], SY = 204, MX = 316, MY = 44;
  const ids = ['bo', 'pe', 'jk', 'bi'];
  const stamp = (k, x, y, lift = 0) => { const [n, c] = EL_PR[ids[k]]; return `<g data-elp="${ids[k]}" style="cursor:pointer" transform="translate(${elF(x)} ${elF(y - lift)})"><ellipse cx="0" cy="${elF(2 + lift)}" rx="${elF(18 - lift * .08)}" ry="3.4" fill="#000" opacity="${elF(.18 - lift * .0012)}"/><rect x="-16" y="-10" width="32" height="10" rx="2" fill="${c}"/><rect x="-16" y="-10" width="32" height="2.4" fill="#fff" opacity=".25"/><rect x="-6" y="-26" width="12" height="16" rx="2" fill="#8a6a4e"/><ellipse cx="0" cy="-28" rx="11" ry="6" fill="#a98562"/><ellipse cx="-3" cy="-30" rx="4" ry="2" fill="#fff" opacity=".25"/></g>`; };
  const tagRow = ids.map((id, k) => `<g><rect x="${SX[k] - 18}" y="${SY + 8}" width="36" height="13" rx="1.5" fill="#fbfaf6"/>${elT(SX[k], SY + 17.4, EL_PR[id][0], { s: 7.4, w: 800 })}</g>`).join('');
  const F = gpFrame(el, `<defs><linearGradient id="elsw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece6db"/><stop offset="1" stop-color="#ddd4c5"/></linearGradient><radialGradient id="elsl" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fff6de" stop-opacity=".55"/><stop offset="1" stop-color="#fff6de" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#elsw)"/><path d="M0 186 H400 V250 H0 Z" fill="#b89b78"/>
      <rect x="52" y="12" width="296" height="160" rx="3" fill="#3a3f46"/><rect x="56" y="16" width="288" height="152" rx="2" fill="#fbfaf6"/>
      <g class="els-vig"></g><g class="els-cap"></g><g class="els-mark"></g>
      <g class="els-ppl"></g>
      <rect x="20" y="${SY - 6}" width="360" height="8" rx="1.5" fill="#a98562"/><rect x="20" y="${SY - 6}" width="360" height="2.2" fill="#c4a27c"/><rect x="26" y="${SY + 2}" width="348" height="48" fill="#8a6a4e"/>${tagRow}
      <g class="els-st"></g><g class="els-fx"></g><rect width="400" height="250" fill="url(#elsl)" pointer-events="none"/></g>`, left, 'els');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '선거관리위원회 회의실. 스크린에 투표 장면이 뜨고, 책상 위에 보통, 평등, 직접, 비밀 도장 네 개가 놓여 있어요');
  const P = gpPanel(F, `<div class="rp-sr">${inner}</div>`, 'els-pn');
  const sc = P.querySelector('#sc'), ix = P.querySelector('#ix'), pads = P.querySelector('.stb-pads');
  P.appendChild(pads);
  let chosen = null, vigT = 0, cur = '', ic = 'booth', fly = null, mark = null, shake = null, last = 0;
  pads.querySelectorAll('.stb-pad').forEach(b => b.addEventListener('click', () => { chosen = b.dataset.p; }));
  elTapTo(svg, P, 'data-elp', v => `.stb-pad[data-p="${v}"]`);
  const cap = () => {
    const txt = (sc.querySelector('p') || {}).textContent || '', L = rpWrap(txt, 26).slice(0, 2);
    return `<rect x="56" y="128" width="288" height="40" fill="#f1ece2"/>${L.map((l, i) => elT(200, 143 + i * 14 - (L.length === 1 ? -6 : 0), l, { s: 10, w: 700 })).join('')}${elT(66, 30, ix.textContent || '', { s: 7, c: '#6b7280', a: 'start' })}`;
  };
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const txt = sc.textContent || '';
    const m = sc.querySelector('.stb-mark');
    if (!m && txt !== cur) { cur = txt; ic = sc.dataset.ic || 'booth'; vigT = performance.now() / 1000; mark = null; fly = null; chosen = null; $('.els-cap').innerHTML = cap(); }
    if (m && !mark && !fly) {
      const pid = Object.keys(EL_PR).find(k => EL_PR[k][0] === m.textContent) || 'bo', ok = sc.classList.contains('good');
      if (!ok && chosen && chosen !== pid) shake = { k: ids.indexOf(chosen), t0: performance.now() / 1000 };
      fly = { k: ids.indexOf(pid), t0: performance.now() / 1000 + (ok ? 0 : .35), id: pid, ok };
    }
  }).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; void dt;
    const now = performance.now() / 1000, e = Math.min(1, (now - vigT) / .45);
    $('.els-vig').innerHTML = cur ? `<g transform="translate(${elF(64 + (1 - PV.ease(e)) * 40)} 22)" opacity="${elF(e)}"><clipPath id="elsc"><rect width="272" height="100"/></clipPath><g clip-path="url(#elsc)">${elVig(ic, t)}</g></g>` : `<rect x="64" y="22" width="272" height="100" fill="#efe8dc"/>${elT(200, 78, '선거 4원칙 도장', { s: 12, w: 800, c: '#6b7280' })}`;
    let st = '';
    ids.forEach((id, k) => {
      let x = SX[k], y = SY, lift = 0;
      if (fly && fly.k === k) {
        const p = Math.max(0, Math.min(1, (now - fly.t0) / .9));
        if (p < .45) { const q = PV.ease(p / .45); x = SX[k] + (MX - SX[k]) * q; y = SY + (MY + 26 - SY) * q; lift = 10 * q; }
        else if (p < .6) { x = MX; y = MY + 26; lift = 10 - (p - .45) / .15 * 10; if (!mark && p > .55) mark = { id: fly.id, t0: now }; }
        else { const q = PV.ease((p - .6) / .4); x = MX + (SX[k] - MX) * q; y = MY + 26 + (SY - MY - 26) * q; lift = 10 * (1 - q); }
        if (p >= 1) fly = Object.assign(fly, { done: true });
      }
      if (shake && shake.k === k && now - shake.t0 < .6) x += Math.sin((now - shake.t0) * 40) * 3;
      st += stamp(k, x, y, lift);
    });
    $('.els-st').innerHTML = st;
    $('.els-mark').innerHTML = mark ? (() => { const [n, c] = EL_PR[mark.id], q = Math.min(1, (now - mark.t0) / .18); return `<g transform="translate(${MX} ${MY}) rotate(-12) scale(${elF(1.3 - .3 * q)})" opacity="${elF(.92 * q)}"><circle r="20" fill="none" stroke="${c}" stroke-width="3"/><circle r="15.5" fill="none" stroke="${c}" stroke-width="1"/>${elT(0, 4, n, { s: 11, c, w: 800 })}</g>`; })() : '';
  });
  return F;
}

// ---- 게시판과 후보 포스터 ----
function elCork(x, y, w, h) {
  return `<rect x="${x - 6}" y="${y - 6}" width="${w + 12}" height="${h + 12}" rx="3" fill="#8a6446"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#c9a574"/>${[...Array(36).keys()].map(k => `<circle cx="${x + (k * 53) % w}" cy="${y + (k * 37) % h}" r=".9" fill="#a98452" opacity=".6"/>`).join('')}`;
}
// 후보 포스터: 번호, 얼굴, 이름, 한 줄 공약
function elPoster(x, y, k, line, o = {}) {
  const c = ELC[k], C = ELX.cands[k], W0 = o.w || 64, H0 = o.h || 84, w = 64, h = 84;
  return `<g transform="translate(${elF(x)} ${elF(y)}) rotate(${o.rot || 0} ${W0 / 2} ${H0 / 2}) scale(${elF(W0 / 64)} ${elF(H0 / 84)})"><rect x="2" y="3" width="${w}" height="${h}" fill="#1f160e" opacity=".18"/><rect width="${w}" height="${h}" fill="#fbf8f0"/><rect width="${w}" height="16" fill="${c}"/>${elT(w / 2, 11.4, `기호 ${C.n}번`, { s: 7.4, c: '#fff', w: 800 })}
    <svg x="${w / 2 - 17}" y="20" width="34" height="34" viewBox="${w / 2 - 17} 20 34 34" overflow="hidden"><rect x="${w / 2 - 17}" y="20" width="34" height="34" fill="#e9e2d4"/>${elP('stand', Object.assign({ x: w / 2 - 2, y: 104, scale: .42 }, ELV.cand[k]))}</svg>
    ${elT(w / 2, 64, C.name, { s: 10, w: 800, c })}${rpWrap(line, 8).slice(0, 2).map((l, i) => elT(w / 2, 73 + i * 7.4, l, { s: 6, c: '#3a3f46' })).join('')}<circle cx="${w / 2}" cy="3" r="2.6" fill="#a33a2e"/></g>`;
}

// ---- 첫 화면: 선거 주간. 월요일 원칙 도장 → 화요일 게시판 → 금요일 투표 → 다음 달 개표와 공약 ----
if (typeof HERO === 'object') HERO.election = cover => {
  if (!cover || typeof PV !== 'object' || !HERO.mount) return;
  const Z = byLv({ e: [['월요일 · 알기', '선거 4원칙 도장'], ['화요일 · 찾기', '게시판의 반칙 찾기'], ['금요일 · 대응', '혼자, 직접, 한 표'], ['다음 달 · 실천', '개표와 공약 지키기']], m: [['월요일 · 알기', '선거 4원칙 도장'], ['화요일 · 찾기', '반칙 포스터와 소문'], ['금요일 · 대응', '명부 확인, 비밀 투표'], ['다음 달 · 실천', '개표와 공약 점검']] });
  const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="학생회장 선거 주간. 선관위원인 내가 원칙 도장을 찍고, 게시판을 살피고, 투표소를 지키고, 표를 세요">
    <g class="bg"></g><g class="fx"></g><g class="who"></g><g class="lab"></g></svg>`;
  let bz = -1;
  const wall = g => `<defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece6db"/><stop offset="1" stop-color="#dcd3c3"/></linearGradient><radialGradient id="${g}l" cx=".35" cy="0" r=".9"><stop offset="0" stop-color="#fff5da" stop-opacity=".5"/><stop offset="1" stop-color="#fff5da" stop-opacity="0"/></radialGradient></defs><rect width="400" height="250" fill="url(#${g}w)"/><path d="M0 196 H400 V250 H0 Z" fill="#b89b78"/><path d="M0 196 H400" stroke="#9c8466" stroke-width="2"/><rect width="400" height="250" fill="url(#${g}l)"/>`;
  HERO.mount(cover, { svg, title: '선거관리위원 수첩', sub: '월요일 첫 회의부터 투표 날, 개표와 그다음 달까지. 공정한 선거를 내 손으로 지켜요', period: 16, still: .35, tick(s, k) {
    const zi = Math.min(3, Math.floor(k * 4)), ph = (k * 4) % 1, t = k * 16;
    if (zi !== bz) { bz = zi; s.querySelector('.bg').innerHTML = wall('elh' + zi); }
    let who = '', fx = '';
    if (zi === 0) {
      const ids = ['bo', 'pe', 'jk', 'bi'], st = Math.min(4.99, ph * 5), cur = Math.min(3, Math.floor(st)), f = st - Math.floor(st);
      const slot = i => [40 + 164, 40 + 44 + i * 24], [ax, ay] = slot(Math.max(0, cur - 1)), [bx, by] = slot(cur);
      const mv = cur === 0 ? 1 : PV.ease(Math.min(1, f / .4)), press = f > .45 ? Math.sin(Math.min(1, (f - .45) / .35) * Math.PI) : 0;
      const hx = ax + (bx - ax) * mv, hy = ay + (by - ay) * mv - 13 + press * 9, done = k2 => k2 < cur || (k2 === cur && f > .62) || st >= 4;
      fx = `<g transform="translate(40 40)"><rect x="2" y="3" width="190" height="136" rx="2" fill="#1f160e" opacity=".15"/><rect width="190" height="136" rx="2" fill="#fbfaf6"/>${elT(95, 20, '선거 4원칙', { s: 12, w: 800 })}
        ${ids.map((id, i) => { const [n, c] = EL_PR[id], x = 164, y = 44 + i * 24; return `<g>${elT(18, y + 4, ['보통 · 자격 있으면 누구나', '평등 · 한 사람 한 표', '직접 · 내가 직접', '비밀 · 아무도 몰라요'][i], { s: 7.6, a: 'start', c: '#3a3f46' })}${done(i) ? `<g transform="translate(${x} ${y}) rotate(-12)"><circle r="10.5" fill="none" stroke="${c}" stroke-width="2.2"/>${elT(0, 2.6, n, { s: 6.6, c, w: 800 })}</g>` : `<circle cx="${x}" cy="${y}" r="10.5" fill="none" stroke="#d8d1c3" stroke-dasharray="3 2"/>`}</g>`; }).join('')}</g>`;
      const px = 240;
      who = elP(PV.reachTo('stand', { x: px, y: 238, s: .84, flip: true }, hx + 6, hy - 12), { x: px, y: 238, scale: .84, flip: true, ...ELV.me }) + `<g transform="translate(${elF(hx)} ${elF(hy)})"><rect x="-8" y="-4" width="16" height="6" rx="1.5" fill="${EL_PR[ids[cur]][1]}"/><rect x="-3.5" y="-15" width="7" height="11" rx="2" fill="#8a6a4e"/></g>`;
    } else if (zi === 1) {
      const peel = PV.ease(Math.min(1, Math.max(0, (ph - .3) / .45)));
      fx = `${elCork(24, 34, 256, 140)}${elPoster(38, 46, 0, '도서실 점심 개방')}${elPoster(110, 50, 1, '급식 의견함 만들기', { rot: 2 })}${elPoster(182, 46, 2, '체육대회 종목 투표', { rot: -2 })}`;
      const nx = 206 + peel * 30, ny = 112 + peel * 34;
      who = elP(PV.reachTo('stand', { x: 272, y: 238, s: .84, flip: true }, nx + 8, ny + 6), { x: 272, y: 238, scale: .84, flip: true, ...ELV.me })
        + `<g transform="translate(${elF(nx)} ${elF(ny)}) rotate(${elF(-4 + peel * 16)})"><rect x="2" y="3" width="58" height="40" fill="#1f160e" opacity=".18"/><rect width="58" height="40" fill="#f4e7b8"/>${elT(29, 14, '[긴급 공지]', { s: 7, c: '#8a2f24', w: 800 })}${elT(29, 25, '3번 사퇴함', { s: 7 })}${elT(29, 35, '붙인 사람 없음', { s: 5.6, c: '#6b7280' })}${peel < .05 ? '<circle cx="29" cy="3" r="2.4" fill="#a33a2e"/>' : ''}</g>`
        + (peel > .6 ? elTag(120, 186, '붙인 사람이 없는 공지는 떼요', { s: 6.6, c: '#8a2f24' }) : '');
    } else if (zi === 2) {
      const q = Math.min(1, ph * 1.6);
      fx = `${elBooth(70, 196, .9, { feet: true })}${elBooth(136, 196, .9)}${elBox(236, 200, 1.1)}<g transform="translate(${elF(226 - 10 * (1 - q))} ${elF(130 + q * 14)})" opacity="${elF(q > .96 ? 0 : 1)}"><path d="M-9 -5 L9 -5 L7 5 L-7 5 Z" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".6"/><path d="M-8 0 H8" stroke="#c9c2b4" stroke-width=".6"/></g>`;
      who = elP(PV.reachTo('stand', { x: 188, y: 236, s: .84 }, 222, 136 + q * 10), { x: 188, y: 236, scale: .84, ...ELV.kids[0] }) + elP('idle', { x: 268, y: 242, scale: .84, flip: true, ...ELV.me });
    } else {
      const n = [Math.min(9, Math.floor(ph * 30)), Math.min(7, Math.floor(ph * 24)), Math.min(5, Math.floor(ph * 18))];
      fx = `<g transform="translate(36 44)"><rect width="150" height="92" rx="2" fill="#2f3a40"/><rect x="4" y="4" width="142" height="84" fill="#374950"/>${elT(75, 20, '개표 현황', { s: 9, c: '#f1ead9', w: 800 })}${[0, 1, 2].map(i => `<g>${elT(14, 40 + i * 18, `${i + 1}번 ${ELX.cands[i].name}`, { s: 7.4, c: '#f1ead9', a: 'start' })}<rect x="62" y="${32 + i * 18}" width="${n[i] * 7}" height="10" rx="1" fill="${ELC[i]}"/>${elT(66 + n[i] * 7, 40 + i * 18, String(n[i]), { s: 7.4, c: '#f1ead9', a: 'start' })}</g>`).join('')}</g>`
        + elDesk(0, 290, 180) + [0, 1, 2].map(i => `<g><rect x="${60 + i * 70}" y="170" width="54" height="12" fill="#d9d2c4"/>${[...Array(Math.min(5, Math.ceil(n[i] / 2))).keys()].map(j => `<rect x="${62 + i * 70}" y="${168 - j * 2.4}" width="50" height="2.4" fill="${j % 2 ? '#f4efe4' : '#fbf8f0'}"/>`).join('')}${elT(87 + i * 70, 194, `${i + 1}번`, { s: 7.4, c: '#fbfaf6', w: 800 })}</g>`).join('');
      who = elP(PV.reachTo('stand', { x: 266, y: 238, s: .84, flip: true }, 214 + Math.sin(t * 3) * 10, 160), { x: 266, y: 238, scale: .84, flip: true, ...ELV.me });
    }
    s.querySelector('.who').innerHTML = who; s.querySelector('.fx').innerHTML = fx;
    s.querySelector('.lab').innerHTML = Z.map(([nn, tt], i) => { const on = i === zi; return `<g transform="translate(292 ${52 + i * 40})" opacity="${on ? 1 : .5}"><rect x="0" y="0" width="100" height="32" rx="6" fill="${on ? '#1b1d22' : '#fbfaf7'}"/>${elT(10, 14, nn, { s: 8, c: on ? '#fff' : '#23262c', w: 800, a: 'start' })}${elT(10, 26, tt, { s: 6.2, c: on ? '#d8dbe0' : '#6b6f76', a: 'start' })}</g>`; }).join('');
  } });
};

// ---- 스테이지 장면 그림 ----
function elQuestPro(id) {
  const wrap = (inner, label) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
  if (id === 'q1') return wrap(`${elRoom('선거관리위원회 첫 회의')}${elP(Object.assign({}, PV.POSE.sit, { chair: false, nh: [40, -70] }), { x: 110, y: 234, scale: .76, ...ELV.kids[4] })}${elP(Object.assign({}, PV.POSE.sit, { chair: false }), { x: 200, y: 234, scale: .76, ...ELV.staff })}${elP(Object.assign({}, PV.POSE.sit, { chair: false, nh: [30, -96] }), { x: 290, y: 234, scale: .76, flip: true, ...ELV.me })}${elDesk(60, 340, 190)}
    <g transform="translate(140 178)"><rect width="64" height="12" fill="#fbf8f0"/>${['bo', 'pe', 'jk', 'bi'].map((p, i) => `<circle cx="${9 + i * 15}" cy="6" r="5" fill="none" stroke="${EL_PR[p][1]}" stroke-width="1.6"/>`).join('')}</g>`, '선거관리위원회 첫 회의. 책상에 원칙 도장과 종이가 놓여 있어요');
  if (id === 'q2') return wrap(`<rect width="400" height="250" fill="#e6ded0"/><path d="M0 206 H400 V250 H0 Z" fill="#b89b78"/>${elCork(30, 24, 340, 150)}${elPoster(48, 40, 0, '도서실 점심 개방')}${elPoster(124, 44, 1, '급식 의견함 만들기', { rot: 2 })}${elPoster(200, 40, 2, '체육대회 종목 투표', { rot: -2 })}
    <g transform="translate(284 60) rotate(5)"><rect width="64" height="48" fill="#f4e7b8"/>${elT(32, 16, '나 뽑으면', { s: 7.4 })}${elT(32, 30, '매점 쿠폰!', { s: 9, c: '#8a2f24', w: 800 })}</g>${elP(Object.assign({}, PV.POSE.point, { nh: [40, -150] }), { x: 330, y: 250, scale: .7, flip: true, ...ELV.me })}${elP('idle', { x: 80, y: 252, scale: .7, ...ELV.kids[1] })}`, '복도 선거 게시판. 후보 포스터 사이에 쿠폰 약속 종이가 붙어 있어요');
  if (id === 'q3') return wrap(`${elRoom(' ', { board: false })}${elDesk(30, 150, 180, { sign: '명부' })}${elRollBook(50, 150, 70, [['01 강하늘', 1], ['02 김도윤', 0]])}${elBooth(218, 234, 1, { feet: true })}${elBooth(290, 234, 1)}${elBox(360, 238, 1.1)}${elP(PV.reachTo('stand', { x: 176, y: 240, s: .8, flip: true }, 130, 160), { x: 176, y: 240, scale: .8, flip: true, ...ELV.kids[0] })}`, '투표소. 명부 책상과 기표소 두 칸, 투표함이 있어요');
  return wrap(`${elRoom('개표')}${elP(PV.reachTo('stand', { x: 206, y: 196, s: .62 }, 176, 180), { x: 206, y: 196, scale: .62, ...ELV.me })}${elDesk(40, 360, 186)}${[0, 1, 2].map(i => `<g><rect x="${80 + i * 90}" y="176" width="60" height="12" fill="#d9d2c4"/>${[0, 1, 2, 3].map(j => `<rect x="${82 + i * 90}" y="${174 - j * 2.4}" width="56" height="2.4" fill="${j % 2 ? '#f4efe4' : '#fbf8f0'}"/>`).join('')}${elT(110 + i * 90, 206, `${i + 1}번 ${ELX.cands[i].name}`, { s: 7.4, c: '#fbfaf6', w: 800 })}</g>`).join('')}`, '개표 책상. 후보별로 투표지가 쌓여요');
}
if (typeof HALLS === 'object') { const H = HALLS.find(h => h.id === 'election'); if (H) H.questArtPro = id => elQuestPro(id); }

// ---- 선거 일정 라운드: 움직이는 장면 ----
function elTimeScene(fit) {
  fit.classList.add('pv-tm');
  fit.insertAdjacentHTML('afterbegin', `<svg class="tm-pv" viewBox="0 30 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="선거 일정이 흘러가는 학교" data-calm="1"><g class="pv-world"><g class="elt-bg"></g><g class="elt-pr"></g><g class="elt-act"></g><g class="elt-fx"></g></g></svg>`);
  const svg = fit.querySelector('.tm-pv'), $ = s => svg.querySelector(s);
  const act = o => PV.actor(Object.assign({ s: .82, pose: 'idle' }, o));
  const talk = (a, txt, col = '#23262c') => {
    const w = [...txt].length * 7.6 + 18, x = Math.min(394 - w / 2, Math.max(6 + w / 2, a.x)), y = a.y - 176 * a.s;
    return `<g><rect x="${elF(x - w / 2)}" y="${elF(y - 12)}" width="${elF(w)}" height="20" rx="6" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/><path d="M${elF(a.x - 3)} ${elF(y + 8)} l4 7 l3 -7 Z" fill="#fbfaf7"/>${elT(x, y + 2.4, txt, { s: 8.6, c: col, w: 700 })}</g>`;
  };
  const note = (txt, col = '#2f6b47') => `<g><rect x="110" y="40" width="180" height="20" rx="5" fill="#fbfaf7" opacity=".96" stroke="#d9d3c8" stroke-width=".6"/>${elT(200, 54, txt, { s: 8.4, c: col, w: 800 })}</g>`;
  const cal = txt => `<g transform="translate(314 40)"><rect width="80" height="30" rx="3" fill="#fbfaf7" stroke="#d2cbbf" stroke-width=".8"/><rect width="80" height="9" rx="3" fill="#3f4650"/>${elT(40, 7, '선거 일정', { s: 5.6, c: '#fff', w: 700 })}${elT(40, 23, txt, { s: 8, w: 800 })}</g>`;
  const hall = `${PV.room({ board: false, cab: false, lockers: true, door: true })}`;
  const sitStaff = (x, y, s) => elP(Object.assign({}, PV.POSE.sit, { chair: false, nh: [24, -90], fh: [16, -90] }), Object.assign({ x, y, scale: s }, ELV.staff));
  const podium = x => `<g><path d="M${x - 20} 196 L${x + 20} 196 L${x + 16} 246 L${x - 16} 246 Z" fill="#8a6a4e"/><rect x="${x - 22}" y="192" width="44" height="6" rx="1" fill="#a98562"/><path d="M${x - 6} 192 L${x - 14} 178" stroke="#3a3f46" stroke-width="1.6"/><circle cx="${x - 15}" cy="176" r="2.6" fill="#3a3f46"/></g>`;
  const BG = {
    cand: hall + sitStaff(70, 212, .64) + elDesk(14, 128, 186, { sign: '선거관리위원회' }) + elCork(150, 64, 130, 100),
    vote: elRoom('후보 토론회'),
    poll: elRoom(' ', { board: false }) + sitStaff(60, 212, .64) + elDesk(10, 110, 186, { sign: '명부' }) + elBooth(196, 240, 1.02) + elBooth(256, 240, 1.02),
    count: elRoom('개표'),
    after: elRoom('학생회 소식'),
  };
  let curT = 0, tag = '', segId = '', last = 0, A = {}, P = {}, fx = null, bgKey = '';
  const setBg = k => { if (bgKey !== k) { bgKey = k; $('.elt-bg').innerHTML = BG[k]; } };
  const setup = t => {
    A = {}; P = { t0: 0 }; fx = null; bgKey = '';
    if (t === 'cand') { setBg('cand'); A.hy = act({ x: 210, y: 240, look: ELV.cand[0] }); }
    if (t === 'voter') { setBg('vote'); A.c1 = act({ x: 150, y: 226, s: .74, pose: 'stand', look: ELV.cand[0] }); A.c2 = act({ x: 220, y: 226, s: .74, pose: 'stand', look: ELV.cand[1] }); A.k = act({ x: 280, y: 244, flip: true, pose: Object.assign({}, PV.POSE.sit), look: ELV.kids[2] }); A.me = act({ x: 340, y: 246, flip: true, pose: Object.assign({}, PV.POSE.sit), look: ELV.me }); }
    if (t === 'count') { setBg('count'); A.st = act({ x: 110, y: 204, s: .68, pose: 'stand', look: ELV.staff }); A.me = act({ x: 300, y: 204, s: .68, flip: true, pose: 'stand', look: ELV.me }); }
    if (t === 'after') { setBg('after'); A.c2 = act({ x: 270, y: 240, flip: true, pose: 'cheer', look: ELV.cand[1] }); A.k = act({ x: 340, y: 238, flip: true, s: .78, pose: 'cheer', look: ELV.kids[4] }); A.me = act({ x: 90, y: 244, pose: 'sad', look: ELV.me }); }
  };
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; curT = t;
    const L = Object.values(A); L.forEach(a => PV.stepActor(a, dt));
    let pr = '', extra = '';
    if (tag === 'cand') {
      pr += P.poster ? elPoster(183, 70, 0, '도서실 점심 개방', { rot: -1 }) : `<g opacity=".5">${elT(215, 118, '후보 포스터 자리', { s: 7, c: '#6b4f33', w: 700 })}</g>`;
      if (P.reg) pr += `<g transform="translate(48 172) rotate(-4)"><rect width="34" height="12" fill="#fbf8f0"/><circle cx="26" cy="6" r="4.4" fill="none" stroke="#a33a2e" stroke-width="1.2"/></g>`;
      if (P.kids) extra += podium(352);
    }
    if (tag === 'voter' && P.ballot) { const q = Math.min(1, (t - P.ballot) / .8); extra += `<g transform="translate(352 ${elF(150 + q * 40)})" opacity="${elF(1 - Math.max(0, q - .9) * 10)}"><path d="M-8 -5 L8 -5 L6 5 L-6 5 Z" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".6"/></g>`; }
    if (tag === 'voter' && bgKey === 'poll') pr += elBox(352, 240, 1.1);
    if (tag === 'count') {
      const open = !!P.open, lid = open ? Math.min(1, (t - P.open) / .5) : 0;
      extra += elDesk(40, 360, 186, { h: 60 });
      extra += `<g transform="translate(190 186)"><rect x="-26" y="-34" width="52" height="34" fill="#d9d2c4"/><rect x="-26" y="-34" width="52" height="6" fill="#c2b9a8"/><rect x="-10" y="-31" width="20" height="2.4" fill="#4a4f57"/>${elT(0, -14, '투표함', { s: 7, w: 800 })}<g transform="translate(-26 -34) rotate(${elF(-lid * 70)})"><rect width="52" height="4" fill="#b2a894"/></g>${!open ? '<g transform="translate(18 -20)"><rect x="-4" y="-2" width="8" height="7" rx="1" fill="#6b5a3a"/><path d="M-2.4 -2 V-4.6 A2.4 2.4 0 0 1 2.4 -4.6 V-2" stroke="#6b5a3a" stroke-width="1.4" fill="none"/></g>' : ''}</g>`;
      if (P.tally) { const q = Math.min(1, (t - P.tally) / 1.6), N = [9, 7, 5]; extra += N.map((n, i) => { const m = Math.round(n * q), x = 238 + i * 44, hh = Math.ceil(m / 2); return `<g>${[...Array(hh).keys()].map(j => `<rect x="${x}" y="${elF(183 - j * 2.6)}" width="38" height="2.6" fill="${j % 2 ? '#f4efe4' : '#fbf8f0'}" stroke="#ddd5c6" stroke-width=".3"/>`).join('')}<rect x="${x + 4}" y="${elF(160 - hh * 2.6)}" width="30" height="13" rx="2" fill="#fbfaf7" stroke="${ELC[i]}" stroke-width=".8"/>${elT(x + 19, 169.4 - hh * 2.6, `${i + 1}번 ${m}`, { s: 7, c: ELC[i], w: 800 })}</g>`; }).join(''); }
      else if (open) extra += [...Array(6).keys()].map(j => `<rect x="${elF(122 + (j % 3) * 12)}" y="${elF(181 - Math.floor(j / 3) * 3)}" width="14" height="3" fill="#fbf8f0" stroke="#d8d0c0" stroke-width=".4" transform="rotate(${(j * 37) % 20 - 10} ${122 + (j % 3) * 12} 181)"/>`).join('');
      if (P.ann) extra += `<g transform="translate(140 52)"><rect width="100" height="52" fill="#fbf8f0" stroke="#d2cbbf"/>${elT(50, 13, '개표 결과', { s: 8, w: 800 })}${[9, 7, 5].map((n, i) => elT(50, 27 + i * 10, `${i + 1}번 ${ELX.cands[i].name} ${n}표`, { s: 6.8, c: ELC[i], w: 700 })).join('')}</g>`;
    }
    if (tag === 'after') {
      pr += `<g transform="translate(150 66)"><rect width="100" height="44" fill="#fbf8f0" stroke="#d2cbbf"/>${elT(50, 14, '학생회장 당선', { s: 7.4, c: '#6b7280', w: 700 })}${elT(50, 32, `기호 2번 ${ELX.cands[1].name}`, { s: 10, c: ELC[1], w: 800 })}</g>`;
      if (P.check) { const q = Math.min(1, (t - P.check) / 1.8); extra += `<g transform="translate(${elF(A.me.x + 24)} 120)"><rect width="92" height="62" rx="2" fill="#fbf8f0" stroke="#cfc7b8"/><rect x="34" y="-4" width="24" height="7" rx="2" fill="#8a6a4e"/>${elT(46, 14, '공약 점검표', { s: 7.4, w: 800 })}${['급식 의견함', '월 1회 결과 공개', '체육대회 종목 투표'].map((l, i) => `<g>${elT(8, 28 + i * 12, l, { s: 6.2, a: 'start', c: '#3a3f46' })}${q > (i + 1) / 3.2 ? `<path d="M76 ${25 + i * 12} l3 3 l6 -6" stroke="#2f6b47" stroke-width="1.6" fill="none"/>` : `<rect x="76" y="${21 + i * 12}" width="8" height="8" fill="none" stroke="#c9c2b4" stroke-width=".8"/>`}</g>`).join('')}</g>`; }
    }
    if (segName) pr += cal(segName);
    $('.elt-pr').innerHTML = pr;
    $('.elt-act').innerHTML = L.filter(a => !a.hide).sort((p, q) => p.y - q.y).map(a => PV.drawActor(a, t)).join('') + extra;
    $('.elt-fx').innerHTML = fx ? fx(t) : '';
  });
  let segName = '';
  return {
    start(R) { tag = R.tag; segId = ''; segName = ''; setup(tag); },
    tick(p, s) {
      if (s.id === segId) return; segId = s.id; segName = byLv(s.t) || '';
      if (tag === 'voter' && s.id === 'day') { setBg('poll'); A.c1.hide = A.c2.hide = A.k.hide = true; Object.assign(A.me, { x: 150, y: 244, flip: false, pose: 'stand' }); fx = null; }
      if (tag === 'count' && s.id === 'day') fx = () => note('투표 중이에요. 투표함은 잠가 둬요', '#6b4f33');
      if (tag === 'count' && s.id === 'count' && !P.open) fx = null;
    },
    step(k, id) {
      const now = curT;
      if (tag === 'cand') {
        const h = A.hy;
        if (id === 'register') { P.reg = 1; fx = () => note('후보 등록 완료'); Object.assign(h, { gx: 150, sp: 90, then: m => { m.flip = true; m.pose = PV.reachTo('stand', m, 90, 176); } }); }
        if (id === 'poster') { P.poster = 1; fx = () => note('정해진 게시판에 붙였어요'); Object.assign(h, { gx: 296, sp: 110, pose: 'stand', then: m => { m.flip = true; m.pose = PV.reachTo('stand', m, 250, 112); } }); }
        if (id === 'speech') { P.kids = 1; fx = () => talk(h, '"도서실을 점심에 열게요"'); Object.assign(h, { gx: 352, gy: 232, sp: 110, pose: 'stand', then: m => { m.flip = true; m.pose = 'point'; } }); A.k1 = act({ x: -30, y: 244, look: ELV.kids[0], gx: 250, sp: 80 }); A.k2 = act({ x: -70, y: 246, look: ELV.kids[3], gx: 196, sp: 80 }); }
      }
      if (tag === 'voter') {
        const me = A.me;
        if (id === 'ask') { me.pose = Object.assign({}, PV.POSE.sit, { nh: [10, -160] }); fx = () => talk(me, '"방법과 예산은요?"'); later(svg, 1200, () => { fx = () => talk(A.c2, '"학생회비로 의견함 3개요"', '#2f6b47'); A.c2.pose = 'point'; }); }
        if (id === 'vote') { fx = null; Object.assign(me, { gx: 226, sp: 110, then: m => { m.hide = true; later(svg, 900, () => { m.hide = false; m.x = 250; Object.assign(m, { gx: 316, sp: 100, then: mm => { mm.pose = PV.reachTo('stand', mm, 350, 196); P.ballot = curT; fx = () => note('내 손으로 직접, 비밀로 한 표'); } }); }); } }); }
      }
      if (tag === 'count') {
        if (id === 'open') { A.st.pose = PV.reachTo('stand', A.st, 166, 150); P.open = now; fx = () => note('투표가 끝난 뒤 투표함을 열어요'); }
        if (id === 'tally') { A.st.pose = 'stand'; A.me.pose = PV.reachTo('stand', A.me, 256, 178); P.tally = now; fx = () => note('후보별로 세고 한 번 더 확인'); }
        if (id === 'announce') { A.st.pose = 'point'; P.ann = 1; fx = null; }
      }
      if (tag === 'after') {
        const me = A.me;
        if (id === 'accept') Object.assign(me, { gx: 210, sp: 80, pose: 'stand', then: m => { m.pose = PV.reachTo('stand', m, 244, 164); A.c2.pose = PV.reachTo('stand', A.c2, 230, 164); fx = () => talk(m, '"당선 축하해"'); } });
        if (id === 'check') { fx = null; Object.assign(me, { gx: 110, sp: 80, flip: false, pose: PV.reachTo('stand', { x: 110, y: 244, s: .82 }, 150, 150) }); P.check = now; A.c2.pose = 'stand'; }
      }
    },
  };
}

// ---- 게시판 돋보기: 복도 선거 게시판 ----
function elHuntArt() {
  const P = (x, y, w, h, fill, lines, o) => rpPaper(x, y, w, h, fill, lines, o);
  const O = [
    { id: 'torn', x: 28, y: 30, w: 78, h: 86, label: '찢어진 포스터', art: `<g>${elPoster(30, 32, 1, '급식 의견함 만들기', { w: 74, h: 82 })}<path d="M64 32 L72 52 L63 66 L76 82 L69 96 L74 114 L106 114 L106 32 Z" fill="#c9a574"/><path d="M64 32 L72 52 L63 66 L76 82 L69 96 L74 114" fill="none" stroke="#f4efe4" stroke-width="2.2"/><path d="M66 36 L73 52 L64 66 L77 82 L70 96 L75 112" fill="none" stroke="#e3d9c6" stroke-width=".8"/></g>` },
    { id: 'fake', x: 116, y: 30, w: 84, h: 70, label: '사퇴 공지 종이', art: P(118, 32, 80, 66, '#f4e7b8', [['[긴급 공지]', 8.6, '#8a2f24'], ['기호 3번 누리', 8], ['후보 사퇴함', 8], ['붙인 사람 없음', 7, '#6b7280']], { rot: -3, pin: '#a33a2e' }) },
    { id: 'gift', x: 210, y: 30, w: 82, h: 78, label: '쿠폰 약속 포스터', art: P(212, 32, 78, 74, '#f6e6d2', [['기호 1번 한별', 7.6, ELC[0]], ['나 뽑으면', 8.4], ['매점 쿠폰', 11, '#8a2f24'], ['한 장씩 줄게!', 7.6]], { rot: 2, pin: ELC[0] }) },
    { id: 'slur', x: 300, y: 30, w: 74, h: 84, label: '낙서가 있는 포스터', art: `<g>${elPoster(302, 32, 2, '체육대회 종목 투표', { w: 70, h: 80 })}<path d="M308 74 q16 10 30 4 t26 8 M310 104 q18 -12 52 0" stroke="#b3362a" stroke-width="2.4" fill="none" stroke-linecap="round"/>${elT(337, 94, '거짓말쟁이', { s: 9.6, c: '#b3362a', w: 800 })}</g>` },
    { id: 'impossible', x: 28, y: 126, w: 92, h: 76, label: '시험 공약 포스터', art: P(30, 128, 88, 72, '#fbfaf6', [['기호 2번 바다', 7.6, ELC[1]], ['당선되면', 8], ['시험 없애기!', 10.6, '#2f5d78'], ['숙제도 없애기', 7.6]], { pin: ELC[1] }) },
    { id: 'nec', x: 132, y: 120, w: 86, h: 82, label: '선거관리위원회 안내', art: P(134, 122, 82, 78, '#e7ebee', [['선거관리위원회', 8.2, '#3f4650'], ['투표일: 금요일', 7.4], ['장소: 각 교실', 7.4], ['본인 확인 후 투표', 7.4]], { pin: '#3f4650' }) },
    { id: 'good', x: 228, y: 120, w: 74, h: 82, label: '도서실 공약 포스터', art: elPoster(230, 122, 0, '도서실 점심 개방', { w: 70, h: 80 }) },
    { id: 'event', x: 310, y: 124, w: 64, h: 76, label: '축제 포스터', art: P(312, 126, 60, 72, '#f3e3e6', [['가을 축제', 9.6, '#8a3a52'], ['동아리 공연', 7.4], ['다음 달', 7.4]], { rot: -2, tape: 1 }) },
  ];
  const title = byLv({ e: '전교 어린이회 선거 게시판', m: '학생회장 선거 게시판' });
  const art = `<defs><linearGradient id="elhw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ebe6dd"/><stop offset="1" stop-color="#dcd4c6"/></linearGradient><radialGradient id="elhl" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fff3d6" stop-opacity=".4"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#elhw)"/><path d="M0 214 H400 V250 H0 Z" fill="#a1805d"/><path d="M0 214 H400" stroke="#7c6a58" stroke-width="3" stroke-opacity=".4"/>
    ${elCork(20, 20, 360, 188)}<rect x="140" y="207" width="120" height="15" rx="2" fill="#c39a52"/><rect x="142" y="209" width="116" height="11" rx="1.5" fill="#d9b874"/>${elT(200, 217.6, title, { s: 7.6, w: 800, c: '#3b2c20' })}${O.map(o => o.art).join('')}
    <rect width="400" height="250" fill="url(#elhl)" pointer-events="none"/>`;
  const scene = `<svg viewBox="0 0 400 250" class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice" role="img" aria-label="복도 선거 게시판. 후보 포스터와 공지 여덟 장이 붙어 있어요">${art}</svg>`.replace(/<text /g, '<text data-fit="1" ');
  const spots = O.map(o => ({ id: o.id, x: +(o.x / 4).toFixed(2), y: +(o.y / 2.5).toFixed(2), w: +(o.w / 4).toFixed(2), h: +(o.h / 2.5).toFixed(2), label: o.label }));
  return { scene, spots };
}

// ---- 2-2. 게시판 정리: 반칙 포스터를 떼어 구겨서 통에 넣고, 후보 포스터 아래 공약 쪽지를 판정해요 ----
function elBoardFrame(el, inner, left, posters) {
  const COL = [50, 112, 174, 236], ROW = [32, 118], W = 56, H = 76;
  const pos = posters.map((p, i) => ({ x: COL[i % 4], y: ROW[Math.floor(i / 4)] }));
  const title = byLv({ e: '전교 어린이회 선거 게시판', m: '학생회장 선거 게시판' });
  const F = gpFrame(el, `<defs><linearGradient id="elbw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ebe6dd"/><stop offset="1" stop-color="#dcd4c6"/></linearGradient><radialGradient id="elbl" cx=".4" cy="0" r=".9"><stop offset="0" stop-color="#fff3d6" stop-opacity=".4"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#elbw)"/><path d="M0 214 H400 V250 H0 Z" fill="#a1805d"/><path d="M0 214 H400" stroke="#7c6a58" stroke-width="3" stroke-opacity=".4"/>
      ${elCork(42, 22, 258, 184)}<rect x="116" y="205" width="110" height="15" rx="2" fill="#c39a52"/><rect x="118" y="207" width="106" height="11" rx="1.5" fill="#d9b874"/>${elT(171, 215.6, title, { s: 7.2, w: 800, c: '#3b2c20' })}
      <g class="elb-p"></g><g class="elb-me"></g><g class="elb-fx"></g><rect width="400" height="250" fill="url(#elbl)" pointer-events="none"/></g>`, left, 'elb');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '복도 선거 게시판 앞. 후보 포스터와 공지 사이에 규칙을 어긴 종이가 섞여 있고, 내가 옆에서 정리 통을 들고 있어요');
  const P = gpPanel(F, `<div class="rp-sr">${inner}</div><div class="elb-notes" aria-live="polite"></div>`, 'elb-pn');
  const NB = P.querySelector('.elb-notes');
  elTapTo(svg, P, 'data-elb', v => `.poster-c[data-id="${v}"]`);
  const S = {}; posters.forEach(p => { S[p.id] = {}; });
  let last = 0, curT = 0, hand = null;
  const me = PV.actor({ x: 346, y: 246, s: .64, flip: true, pose: 'idle', look: ELV.me });
  const art = (p, x, y) => {
    if (p.kind === 'cand') return elPoster(x, y, p.k, p.s, { w: W, h: H });
    if (p.kind === 'notice') return `<g>${rpPaper(x, y, W, H, '#e7ebee', [['투표 안내', 9.4, '#3f4650'], ...rpWrap(p.s, 8).map(l => [l, 7.4])], { pin: '#3f4650' })}<g transform="translate(${x + W - 14} ${y + H - 14}) rotate(-12)"><circle r="9" fill="none" stroke="#a33a2e" stroke-width="1.4"/>${elT(0, 2.4, '선관위', { s: 5.4, c: '#a33a2e', w: 800 })}</g></g>`;
    if (p.kind === 'fake') return rpPaper(x, y, W, H, '#f4e7b8', [['급공지', 10, '#8a2f24'], ...rpWrap(p.s, 7).map(l => [l, 7.6])], { rot: -4, tape: 1 });
    if (p.kind === 'bribe') return rpPaper(x, y, W, H, '#f6e6d2', rpWrap(p.s, 6).map((l, i) => [l, i === 1 ? 10 : 8.4, i === 1 ? '#8a2f24' : undefined]), { rot: 3, tape: 1 });
    return `<g>${rpPaper(x, y, W, H, '#fbfaf6', [], { rot: -2, tape: 1 })}${rpWrap(p.s, 6).map((l, i) => elT(x + W / 2, y + 24 + i * 14, l, { s: 10, c: '#b3362a', w: 800 })).join('')}</g>`;
  };
  const sync = () => {
    posters.forEach(p => {
      const b = P.querySelector(`.poster-c[data-id="${p.id}"]`); if (!b) return; const s = S[p.id];
      if (b.classList.contains('torn') && !s.torn) { s.torn = curT; hand = { i: posters.indexOf(p), t0: curT }; }
      if (b.classList.contains('nope') && (!s.nope || curT - s.nope > .5)) s.nope = curT;
      if (b.classList.contains('missed')) s.missed = 1;
      if (b.classList.contains('nope')) b.classList.remove('nope');
    });
    P.querySelectorAll('.rp-sr .note').forEach(n => { const slot = n.closest('.pslot'), pb = slot && slot.querySelector('.poster-c'); n.dataset.k = pb ? pb.dataset.k : ''; NB.appendChild(n); });
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; curT = t; PV.stepActor(me, dt);
    let out = '', fx = '';
    posters.forEach((p, i) => {
      const { x, y } = pos[i], s = S[p.id];
      if (s.torn) {
        const q = Math.min(1, (t - s.torn) / .9);
        out += `<g><circle cx="${x + W / 2}" cy="${y + 4}" r="1.4" fill="#5a4330"/><path d="M${x + 4} ${y} l6 3 l-5 2 Z M${x + W - 6} ${y + 1} l5 2 l-6 3 Z" fill="#f4efe4" opacity=".9"/></g>`;
        if (q < 1) { const bx = 322, by = 222, px = x + W / 2 + (bx - x - W / 2) * PV.ease(q), py = y + H / 2 + (by - y - H / 2) * q * q - Math.sin(q * Math.PI) * 30, sc = 1 - q * .8; fx += `<g transform="translate(${elF(px)} ${elF(py)}) rotate(${elF(q * 200)}) scale(${elF(sc)})"><g transform="translate(${-W / 2} ${-H / 2})">${art(p, 0, 0)}</g></g>`; }
        return;
      }
      const sh = s.nope && t - s.nope < .45 ? Math.sin((t - s.nope) * 40) * 3 : 0;
      out += `<g data-elb="${p.id}" style="cursor:pointer" transform="translate(${elF(sh)} 0)">${art(p, x, y)}${s.missed ? `<rect x="${x - 3}" y="${y - 3}" width="${W + 6}" height="${H + 6}" fill="none" stroke="#b3362a" stroke-width="1.6" stroke-dasharray="4 3"/>${elT(x + W / 2, y + H + 10, '못 뗀 반칙', { s: 7, c: '#b3362a', w: 800 })}` : ''}</g>`;
    });
    NB.querySelectorAll('.note').forEach(n => {
      const k = +n.dataset.k, i = posters.findIndex(p => p.kind === 'cand' && p.k === k); if (i < 0) return;
      const { x, y } = pos[i], r = n.classList.contains('right'), m = n.classList.contains('miss'), mk = (n.querySelector('.nm') || {}).textContent || '';
      const L = rpWrap(n.dataset.t || '', 7).slice(0, 2);
      out += `<g transform="rotate(-3 ${x + W - 8} ${y + H - 6})"><rect x="${x + W - 34}" y="${y + H - 22}" width="42" height="28" fill="${r ? '#dcefdf' : m ? '#f3dcd8' : '#f6efc4'}" stroke="#d6cba5" stroke-width=".5"/>${L.map((l, j) => elT(x + W - 13, y + H - 11 + j * 8, l, { s: 6.2, w: 700 })).join('')}${mk ? `<circle cx="${x + W + 4}" cy="${y + H - 20}" r="6" fill="#fff" stroke="${mk === 'O' ? '#2f6b47' : '#a33a2e'}" stroke-width="1.2"/>${elT(x + W + 4, y + H - 17.4, mk, { s: 7.4, c: mk === 'O' ? '#2f6b47' : '#a33a2e', w: 800 })}` : ''}</g>`;
    });
    // 나: 정리 통을 들고 서 있다가, 뗄 때 손을 뻗어요
    if (hand && t - hand.t0 < .6) me.pose = PV.reachTo('stand', me, 296, 120); else me.pose = PV.reachTo('stand', me, 326, 198);
    $('.elb-p').innerHTML = out;
    $('.elb-me').innerHTML = PV.drawActor(me, t) + `<g transform="translate(322 224)"><path d="M-14 -12 L14 -12 L11 14 L-11 14 Z" fill="#6f7f8c"/><rect x="-15" y="-14" width="30" height="4" rx="1" fill="#56646f"/>${elT(0, 4, '정리', { s: 6.4, c: '#fff', w: 800 })}</g>`;
    $('.elb-fx').innerHTML = fx;
  });
  return F;
}

// ---- 3-1. 명부 확인: 책상 위 선거인명부, 줄 선 친구와 학생증. 버튼은 장면 밖 ----
const elLookOf = name => { let h = 0; for (const ch of String(name)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; const k = ELV.kids[h % ELV.kids.length]; return Object.assign({}, k, { tone: h % 3, hair: (h >> 3) % 4 }); };
const elFace = (x, y, w, look) => `<svg x="${elF(x)}" y="${elF(y)}" width="${w}" height="${w}" viewBox="-20 -176 40 40" overflow="hidden"><rect x="-20" y="-176" width="40" height="40" fill="#e3ddd1"/>${elP('stand', Object.assign({ x: -2, y: 0, scale: 1 }, look))}</svg>`;
function elRollFrame(el, inner) {
  const F = gpFrame(el, `<defs><linearGradient id="elrw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ebe6dd"/><stop offset="1" stop-color="#dcd4c6"/></linearGradient><radialGradient id="elrl" cx=".3" cy="0" r=".9"><stop offset="0" stop-color="#fff3d6" stop-opacity=".45"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#elrw)"/><path d="M0 196 H400 V250 H0 Z" fill="#b89b78"/><path d="M0 196 H400" stroke="#9c8466" stroke-width="2"/>
      ${elBooth(378, 200, .8)}<g class="elr-q"></g><g class="elr-who"></g>
      <rect x="30" y="172" width="230" height="8" rx="1.5" fill="#a98562"/><rect x="30" y="172" width="230" height="2.2" fill="#c4a27c"/><rect x="36" y="180" width="218" height="52" fill="#8a6a4e"/>
      <g class="elr-book"></g><g class="elr-card"></g><g class="elr-fx"></g><rect width="400" height="250" fill="url(#elrl)" pointer-events="none"/></g>`, '', 'elr');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '투표소 입구. 책상 위에 선거인명부가 펼쳐져 있고, 친구가 학생증을 내밀어요');
  const P = gpPanel(F, `<div class="rp-sr">${inner}</div>`, 'elr-pn');
  ['.rl-q', '.rl-act', '.rl-why'].forEach(s => { const n = P.querySelector(s); if (n) P.appendChild(n); });
  const rb = P.querySelector('#rb'), rw = P.querySelector('#rw'), title = (P.querySelector('.rl-h') || {}).textContent || '선거인명부';
  let cur = '', who = null, state = '', t0 = 0, last = 0, curT = 0, card = null, bub = '';
  const book = () => {
    const L = [...rb.querySelectorAll('li')].map(li => ({ no: li.dataset.no, name: (li.querySelector('b') || {}).textContent || '', sg: li.classList.contains('sg'), now: li.classList.contains('now'), nb: li.classList.contains('nb') }));
    const page = (x, rows) => rows.map((r, j) => { const y = 52 + j * 26; return `<g>${r.now ? `<rect x="${x + 2}" y="${y - 12}" width="84" height="22" fill="#f1e3a8"/>` : ''}${elT(x + 8, y + 3, r.no, { s: 8, c: '#6b7280', a: 'start', w: 700 })}${elT(x + 24, y + 3, r.name, { s: 9.4, a: 'start', w: 700 })}${r.nb ? elT(x + 24, y + 11, '전학 옴', { s: 5.6, c: '#8a6a4e', a: 'start' }) : ''}<rect x="${x + 64}" y="${y - 8}" width="20" height="14" fill="none" stroke="#cfc7b8" stroke-width=".7"/>${r.sg ? `<path d="M${x + 66} ${y + 2} q3 -8 6 -2 t6 -1 t4 -3" stroke="#2f4f6b" stroke-width="1.2" fill="none" stroke-dasharray="${r.now ? elF(Math.min(1, (curT - t0) / .6) * 30) + ' 30' : 'none'}"/>` : ''}<path d="M${x + 6} ${y + 10} H${x + 86}" stroke="#e6e0d4" stroke-width=".6"/></g>`; }).join('');
    return `<g transform="translate(50 24)"><rect x="-4" y="6" width="196" height="144" rx="3" fill="#1f160e" opacity=".15"/><rect x="-2" y="0" width="192" height="144" rx="3" fill="#5a4b3c"/><rect x="2" y="4" width="92" height="136" fill="#fbf8f0"/><rect x="94" y="4" width="92" height="136" fill="#f7f3ea"/><path d="M94 4 V140" stroke="#d8d0c0"/>${elT(94, 22, title, { s: 8.6, w: 800 })}${page(2, L.slice(0, 4))}${page(94, L.slice(4, 8))}</g>`;
  };
  const readCard = () => {
    const dd = [...rw.querySelectorAll('dd')].map(d => d.textContent), ph = rw.querySelector('.rl-photo'), sm = rw.querySelector('small');
    const by = sm ? sm.textContent.replace(/.*:\s*/, '') : '';
    return { name: dd[0] || '', no: dd[1] || '', proxy: by, q: ph && ph.textContent.trim() === '?', say: (rw.querySelector('.bub') || {}).textContent || '' };
  };
  const sync = () => {
    const c = readCard(), key = c.name + c.no + c.say;
    if (c.name && key !== cur) {
      cur = key; card = c; state = 'in'; t0 = curT; bub = c.say;
      who = PV.actor({ x: 420, y: 240, s: .82, flip: true, pose: 'stand', look: elLookOf(c.proxy || c.name) });
      Object.assign(who, { gx: 316, sp: 120, then: a => { a.flip = true; a.pose = PV.reachTo('stand', a, 280, 128); } });
    }
    const g = rw.classList.contains('good'), b = rw.classList.contains('bad');
    if ((g || b) && state === 'in' && who) {
      state = g ? 'ok' : 'no'; t0 = curT;
      const gave = !!rb.querySelector('li.now') && g;
      if (gave) later(svg, 500, () => { if (who) Object.assign(who, { gx: 372, gy: 236, gs: .7, sp: 70, pose: 'stand', then: a => { a.gx = 420; } }); });
      else later(svg, 700, () => { if (who) Object.assign(who, { gx: 440, sp: 90, pose: 'stand' }); });
      state = gave ? 'gave' : state;
    }
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; curT = t;
    if (who) PV.stepActor(who, dt);
    $('.elr-book').innerHTML = book();
    $('.elr-q').innerHTML = [0, 1].map(k => elP('idle', Object.assign({ x: 352 + k * 22, y: 226 - k * 4, scale: .56 - k * .04, flip: true }, ELV.kids[(k + 2) % 6]))).join('');
    $('.elr-who').innerHTML = who ? PV.drawActor(who, t) : '';
    let cd = '', fx = '';
    if (card && who && (state === 'in' || state === 'ok' || state === 'no') && who.x < 340) {
      const cx = 212, cy = 70;
      cd = `<g transform="translate(${cx} ${cy}) rotate(-3)"><rect x="2" y="3" width="84" height="52" rx="4" fill="#1f160e" opacity=".18"/><rect width="84" height="52" rx="4" fill="#fbfaf6" stroke="#cfc7b8" stroke-width=".7"/><rect width="84" height="11" rx="4" fill="#46627a"/>${elT(42, 8.2, '가상학교 학생증', { s: 6, c: '#fff', w: 700 })}
        ${card.q ? `<rect x="6" y="16" width="26" height="30" fill="#cbd5e1"/>${elT(19, 35, '?', { s: 12, c: '#6b7280', w: 800 })}` : `<rect x="6" y="16" width="26" height="30" fill="#e3ddd1"/>${elFace(6, 18, 26, elLookOf(card.name))}`}
        ${elT(38, 26, card.name, { s: 9, a: 'start', w: 800 })}${elT(38, 38, card.no, { s: 6.4, a: 'start', c: '#3a3f46' })}</g>`;
      if (state === 'in' && bub) fx += rpBub(who.x - 10, 38, [bub], { s: 7.6, tx: who.x - 2, ty: who.y - 150 * who.s });
    }
    if (state === 'gave') { const q = Math.min(1, (t - t0) / .5); fx += `<g transform="translate(${elF(200 + q * 90)} ${elF(164 - q * 30)})" opacity="${elF(q < 1 ? 1 : Math.max(0, 1 - (t - t0 - .5) * 2))}"><rect x="-8" y="-10" width="16" height="20" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".6"/></g>`; }
    $('.elr-card').innerHTML = cd; $('.elr-fx').innerHTML = fx;
  });
  return F;
}

// ---- 3-2. 투표소 지키기: 규칙을 어긴 사람을 찾고, 내 차례에 명부 → 기표소 → 투표함으로 걸어가요 ----
function elBoothFrame(el, inner, left, people) {
  const D = { camp: [52, 214], wait: [92, 246], two: [158, 246], proxy: [226, 248], peek: [250, 212], photo: [304, 212], drop: [322, 246] };
  const F = gpFrame(el, `<defs><linearGradient id="elpw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece6db"/><stop offset="1" stop-color="#ddd4c5"/></linearGradient><radialGradient id="elpl" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fff3d6" stop-opacity=".45"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#elpw)"/><path d="M0 200 H400 V250 H0 Z" fill="#b89b78"/><path d="M0 200 H400" stroke="#9c8466" stroke-width="2"/>
      <rect x="132" y="26" width="136" height="20" rx="2" fill="#fbfaf6" stroke="#d2cbbf"/>${elT(200, 40, byLv({ e: '전교 어린이회장 선거 투표소', m: '학생회장 선거 투표소' }), { s: 8.4, w: 800 })}
      <g><rect x="24" y="92" width="44" height="108" fill="#8a6a4e"/><rect x="28" y="96" width="36" height="104" fill="#a98562"/><circle cx="58" cy="150" r="2" fill="#e9dcc3"/><rect x="26" y="80" width="40" height="11" rx="1.5" fill="#46627a"/>${elT(46, 88, '입구', { s: 6.6, c: '#fff', w: 800 })}</g>
      <g data-elz="desk" style="cursor:pointer">${elP(Object.assign({}, PV.POSE.sit, { chair: false, nh: [40, -50], fh: [26, -50], head: 10 }), Object.assign({ x: 134, y: 210, scale: .5, flip: true }, ELV.staff))}${elDesk(76, 152, 184, { sign: '명부', h: 30 })}<g transform="translate(108 182)"><rect x="-12" y="-3" width="24" height="4" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".4"/><path d="M0 -3 V1" stroke="#c9c2b4" stroke-width=".4"/></g></g>
      <g class="elp-booths"></g><g data-elz="box" style="cursor:pointer">${elBox(350, 206, .9)}</g>
      <g class="elp-ppl"></g><g class="elp-me"></g><g class="elp-fx"></g><rect width="400" height="250" fill="url(#elpl)" pointer-events="none"/></g>`, left, 'elp');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '교실 투표소. 입구, 명부 책상, 기표소 두 칸, 투표함이 있고, 투표하러 온 친구들이 있어요');
  const P = gpPanel(F, `<div class="rp-sr">${inner}</div>`, 'elp-pn');
  const ps = P.querySelector('#ps');
  elTapTo(svg, P, 'data-elb', v => `.ps-p[data-id="${v}"]`);
  svg.addEventListener('click', e => { const z = e.target.closest && e.target.closest('[data-elz]'); if (z) { const b = P.querySelector(`[data-z="${z.getAttribute('data-elz')}"]`); if (b) b.click(); } });
  const A = {}; people.forEach((p, i) => { const [x, y] = D[p.id] || [60 + i * 40, 236], s = y > 230 ? .56 : .46; A[p.id] = PV.actor({ x, y, s, pose: 'idle', flip: x > 250, look: ELV.kids[i % 6] }); });
  const poseOf = p => { const a = A[p.id];
    if (p.id === 'camp') return PV.reachTo('stand', a, a.x + 22, a.y - 150 * a.s);
    if (p.id === 'two') return PV.reachTo('stand', a, 134, 178);
    if (p.id === 'proxy') return PV.reachTo('stand', a, a.x + 26, a.y - 100 * a.s);
    if (p.id === 'peek') return Object.assign({}, PV.POSE.idle, { tilt: -14, head: -16, hip: [4, -82] });
    if (p.id === 'photo') return PV.reachTo('stand', a, a.x - 18, a.y - 118 * a.s);
    if (p.id === 'drop') return PV.reachTo('stand', a, 346, 166);
    return 'idle'; };
  const prop = (p, a, t) => {
    const hx = a.x + (a.flip ? -1 : 1) * 0;
    if (p.id === 'camp') return `<g transform="translate(${elF(a.x + 24)} ${elF(a.y - 150 * a.s)})"><rect x="-1" y="-6" width="2" height="40" fill="#6b5a3a"/><rect x="-2" y="-28" width="38" height="22" rx="1" fill="#fbf8f0" stroke="#b3362a"/>${elT(17, -14, '2번 찍어!', { s: 6.4, c: '#b3362a', w: 800 })}</g>`;
    if (p.id === 'two') return `<g transform="translate(134 176)"><rect x="-6" y="-8" width="12" height="15" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".5" transform="rotate(-8)"/><rect x="0" y="-7" width="12" height="15" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".5" transform="rotate(8)"/></g>`;
    if (p.id === 'proxy' || p.id === 'drop') { const [x, y] = p.id === 'drop' ? [346, 166 + Math.abs(Math.sin(t * 2)) * 4] : [a.x + 28, a.y - 100 * a.s]; return `<rect x="${elF(x - 5)}" y="${elF(y - 6)}" width="10" height="12" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".5"/>`; }
    if (p.id === 'photo') return `<g transform="translate(${elF(a.x - 20)} ${elF(a.y - 122 * a.s)})"><rect x="-4" y="-7" width="8" height="13" rx="1.5" fill="#2f3540"/>${Math.sin(t * 3) > .9 ? '<circle r="9" fill="#fff" opacity=".7"/>' : ''}</g>`;
    return '';
  };
  let last = 0, curT = 0, me = null, step = -1, inBooth = false, got = false;
  const sync = () => {
    const st = ps.dataset.step != null ? +ps.dataset.step : -1;
    if (ps.classList.contains('mine') && !me) { me = PV.actor({ x: 40, y: 244, s: .8, pose: 'stand', look: ELV.me }); }
    if (me && st !== step) {
      step = st;
      if (st === 1) Object.assign(me, { gx: 168, gy: 238, sp: 110, then: a => { a.flip = true; a.pose = PV.reachTo('stand', a, 130, 176); } });
      if (st === 2) { inBooth = false; Object.assign(me, { x: 222, y: 212, s: .74, pose: 'stand', gx: 300, gy: 236, gs: .8, sp: 90, then: a => { a.flip = false; a.pose = PV.reachTo('stand', a, 350, 164); } }); }
      if (st >= 3) got = curT;
    }
    const ov = F.st.querySelector('.booth-in');
    if (ov && !inBooth && me && step === 1) { inBooth = true; Object.assign(me, { gx: 222, gy: 212, gs: .74, sp: 120, pose: 'stand' }); }
    if (ov) ov.querySelectorAll('.peeker').forEach(pk => { if (!pk.dataset.pro) { pk.dataset.pro = 1; const fg = pk.querySelector('svg'); if (fg) fg.outerHTML = `<svg viewBox="-20 -176 40 40" width="56" height="56">${elP('stand', Object.assign({ x: -2, y: 0, scale: 1 }, ELV.kids[3]))}</svg>`; } });
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(F.st, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'data-step', 'disabled'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; curT = t;
    let ppl = '', fx = ''; const bubs = [], pl = [];
    const hidden = me && inBooth && Math.abs(me.x - 222) < 4;
    $('.elp-booths').innerHTML = `<g data-elz="booth" style="cursor:pointer">${elBooth(222, 204, .92, { feet: hidden })}${elBooth(276, 204, .92)}</g>`;
    people.forEach(p => {
      const b = P.querySelector(`.ps-p[data-id="${p.id}"]`); if (!b) return;
      const a = A[p.id]; a.pose = poseOf(p); const caught = b.classList.contains('caught'), fine = b.classList.contains('fine');
      pl.push([a.y, `<g data-elb="${p.id}" style="cursor:pointer">${PV.drawActor(a, t)}${prop(p, a, t)}<rect x="${elF(a.x - 22)}" y="${elF(a.y - 180 * a.s)}" width="44" height="${elF(180 * a.s)}" fill="#fff" opacity="0"/></g>`]);
      const txt = b.getAttribute('aria-label') || '';
      if (caught) fx += `<g><ellipse cx="${elF(a.x)}" cy="${elF(a.y - 90 * a.s)}" rx="${elF(30 * a.s + 6)}" ry="${elF(100 * a.s + 6)}" fill="none" stroke="#b3362a" stroke-width="1.8"/>${elTag(a.x, a.y + 2, (b.querySelector('.tag') || {}).textContent || '', { s: 7, c: '#b3362a' })}</g>`;
      else if (fine) fx += elTag(a.x, a.y + 2, '괜찮아요', { s: 7, c: '#2f6b47' });
      if (!caught && p.id !== 'camp') bubs.push({ x: a.x, y: a.y - 176 * a.s - 20, w: [...txt].length * 6.3 + 12, txt, ty: a.y - 172 * a.s });
    });
    const turn = Math.floor(t / 2.6) % 3; bubs.sort((p, q) => p.x - q.x).filter((b, k) => k % 3 === turn).forEach((b, k, L) => { for (let j = 0; j < k; j++) { const o = L[j]; if (Math.abs(o.x - b.x) < (o.w + b.w) / 2 + 2 && Math.abs(o.y - b.y) < 17) b.y = o.y - 18; } fx += elTag(b.x, b.y, b.txt, { s: 6.6, tx: b.x, ty: b.ty }); });
    if (me) PV.stepActor(me, dt);
    $('.elp-ppl').innerHTML = pl.sort((p, q) => p[0] - q[0]).map(v => v[1]).join('');
    $('.elp-me').innerHTML = me && !hidden ? PV.drawActor(me, t) + (step === 2 ? `<rect x="${elF(me.x + 8)}" y="${elF(me.y - 104 * me.s)}" width="10" height="6" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".5"/>` : '') : '';
    if (me && step >= 0 && step < 3) { const Z = [[114, 116, '명부'], [222, 96, '기표소'], [350, 150, '투표함']][step]; fx += `<g opacity="${elF(.6 + Math.sin(t * 4) * .4)}"><path d="M${Z[0] - 6} ${Z[1] - 16} l6 8 l6 -8" fill="#2f6b47"/></g>`; }
    if (got) { const q = Math.min(1, (t - got) / .6); fx += `<g transform="translate(350 ${elF(156 + q * 14)})" opacity="${elF(1 - q)}"><rect x="-6" y="-4" width="12" height="7" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".5"/></g>` + (q >= 1 ? elTag(336, 112, '투표 완료', { s: 7.4, c: '#2f6b47' }) : ''); }
    $('.elp-fx').innerHTML = fx;
  });
  return F;
}

// ---- 3-3. 결정의 순간: 장면 다섯 개 (쿠폰 복도, 밤 단톡방, 토론회, 투표 날 기표소, 결과 게시판) ----
function elDcScene() {
  let svg = null, LP = null, S = null, last = 0;
  const home = `<defs><linearGradient id="eldh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4256"/><stop offset="1" stop-color="#4a5266"/></linearGradient><radialGradient id="eldlm" cx=".3" cy=".6" r=".5"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient></defs><rect width="400" height="250" fill="url(#eldh)"/>
    <rect x="236" y="40" width="100" height="74" fill="#5a4a3c"/><rect x="240" y="44" width="92" height="66" fill="#16203a"/><circle cx="306" cy="62" r="6" fill="#e9e6d8"/><path d="M286 44 V110 M240 77 H332" stroke="#5a4a3c" stroke-width="3"/>
    <path d="M0 196 H400 V250 H0 Z" fill="#5d5247"/><rect x="30" y="150" width="170" height="44" rx="6" fill="#4d5a6b"/><rect x="30" y="138" width="40" height="22" rx="6" fill="#d8dce2"/><rect x="70" y="146" width="130" height="26" rx="6" fill="#62738a"/><rect width="400" height="250" fill="url(#eldlm)"/>`;
  const podium = x => `<g><path d="M${x - 20} 160 L${x + 20} 160 L${x + 16} 222 L${x - 16} 222 Z" fill="#8a6a4e"/><rect x="${x - 23}" y="155" width="46" height="7" rx="1" fill="#a98562"/><path d="M${x - 6} 155 L${x - 12} 140" stroke="#3a3f46" stroke-width="1.6"/><circle cx="${x - 13}" cy="138" r="2.6" fill="#3a3f46"/></g>`;
  const SETS = {
    n1: { bg: () => PV.room({ board: false, cab: false, lockers: true, door: true }), aria: '쉬는 시간 복도. 선배가 매점 쿠폰을 내밀며 1번을 뽑아 달라고 해요',
      a: { sn: { x: 244, y: 238, s: .86, flip: true, pose: PV.reachTo('stand', { x: 244, y: 238, s: .86, flip: true }, 196, 150), look: RPV.senior }, me: { x: 140, y: 242, s: .84, pose: 'idle', look: ELV.me } },
      over: () => `<g transform="translate(196 146) rotate(-8)"><rect x="-14" y="-8" width="28" height="16" rx="2" fill="#f1d36a"/><rect x="-14" y="-8" width="28" height="16" rx="2" fill="none" stroke="#b08a2e" stroke-dasharray="2 2"/>${elT(0, 2.6, '매점 쿠폰', { s: 5.4, c: '#5a4410', w: 800 })}</g>`,
      line: ['"1번 뽑으면 쿠폰 줄게"', '#8a2f24', 'sn'] },
    n2: { bg: () => home, aria: '밤 10시 집 거실. 단톡방에 출처 없는 사퇴 소문이 올라왔어요',
      a: { me: { x: 120, y: 194, s: .72, pose: Object.assign({}, PV.POSE.sit, { chair: false, nh: [26, -104], fh: [22, -104], head: 20, item: 'phone' }), look: ELV.me } },
      over: () => `<g transform="translate(262 124)"><rect x="-70" y="-34" width="140" height="74" rx="8" fill="#fff" opacity=".97"/>${elT(-62, -20, '2학년 단톡방 · 밤 10:12', { s: 6.4, c: '#6b7280', a: 'start' })}<rect x="-62" y="-12" width="124" height="22" rx="5" fill="#eef1f4"/>${elT(-56, 3, '"3번 누리가 사퇴했대!"', { s: 8, a: 'start', w: 700 })}${elT(-62, 24, '출처 없음 · 읽음 24', { s: 6.2, c: '#8a2f24', a: 'start' })}</g>` },
    n3: { bg: () => PV.room({ cab: false, boardText: '후보 토론회' }), aria: '후보 토론회 교실. 2번 바다가 시험 없애기 공약을 발표하고, 나는 앞줄에 앉아 있어요',
      a: { c2: { x: 196, y: 214, s: .76, pose: 'point', look: ELV.cand[1] }, k1: { x: 262, y: 246, s: .8, flip: true, pose: Object.assign({}, PV.POSE.sit), look: ELV.kids[0] }, me: { x: 330, y: 248, s: .8, flip: true, pose: Object.assign({}, PV.POSE.sit), look: ELV.me } },
      front: () => podium(196) + `<g><rect x="176" y="176" width="40" height="14" rx="1.5" fill="#fbfaf6"/>${elT(196, 186, '기호 2번', { s: 6.4, c: ELC[1], w: 800 })}</g>`, line: ['"시험 없애기!"', ELC[1], 'c2'] },
    n4: { bg: () => elRoom(' ', { board: false }) + elBooth(200, 240, 1.1) + elBox(330, 240, 1.1), aria: '투표 날 투표소 앞. 친구가 투표지 사진을 찍어 오라고 해요',
      a: { fr: { x: 80, y: 244, s: .84, pose: 'phone', look: ELV.kids[1] }, me: { x: 166, y: 242, s: .84, flip: true, pose: 'idle', look: ELV.me } }, line: ['"투표지 사진 찍어 와"', '#8a2f24', 'fr'] },
    n5: { bg: () => elRoom(' ', { board: false }) + `<g transform="translate(146 50)"><rect width="108" height="70" fill="#fbf8f0" stroke="#d2cbbf"/>${elT(54, 14, '개표 결과', { s: 8, w: 800 })}${[['1번 한별', 9, 0], ['2번 바다', 11, 1], ['3번 누리', 5, 2]].map(([n, v, k], i) => `<g>${elT(10, 32 + i * 13, n, { s: 6.8, a: 'start' })}<rect x="48" y="${26 + i * 13}" width="${v * 4}" height="7" fill="${ELC[k]}"/>${elT(52 + v * 4, 32 + i * 13, `${v}${k === 1 ? ' 당선' : ''}`, { s: 6.2, a: 'start', w: k === 1 ? 800 : 400 })}</g>`).join('')}</g>`, aria: '개표 결과 게시판 앞. 내가 뽑은 후보가 떨어졌고, 친구들이 다시 하자고 해요',
      a: { k1: { x: 270, y: 238, s: .84, flip: true, pose: 'shout', look: ELV.kids[3] }, k2: { x: 320, y: 236, s: .8, flip: true, pose: 'arms', look: ELV.kids[5] }, me: { x: 130, y: 242, s: .84, pose: 'sad', look: ELV.me } }, line: ['"다시 하자, 부정선거야!"', '#8a2f24', 'k1'] },
  };
  const talk = (a, txt, col = '#2f6b47') => () => rpBub(Math.min(320, Math.max(90, a.x + (a.x < 200 ? 60 : -30))), Math.max(36, a.y - 178 * a.s - 22), rpWrap(txt, 16), { s: 7.8, c: col, tx: a.x, ty: a.y - 160 * a.s });
  const SAY = {
    n1: { good: '"표는 공약 보고 정할게요"', mid: '"…고마워요"', bad: '"그럼 1번 찍을게요"' },
    n2: { good: '"선관위 공지로 확인해 볼게"', mid: '…', bad: '"헐 진짜? 다른 방에도 보낼게"' },
    n3: { good: '"어떤 방법으로 지킬 건가요?"', mid: '"와, 재밌다"', bad: '"너 공부 못하지?"' },
    n4: { good: '"누구 뽑았는지는 비밀이야"', mid: '"말로만 알려 줄게"', bad: '"알았어, 찍어 올게"' },
    n5: { good: '"결과는 받아들이고, 공약을 같이 지켜보자"', mid: '…', bad: '"부정선거라고 올려야지"' },
  };
  const REP = {
    n1: { good: '"…그래, 알았어"', bad: '"좋아, 하나 더 줄게"' },
    n3: { good: '"학생회가 할 수 있는 걸로 고칠게요"', bad: '"그건 토론이 아니야"' },
    n4: { good: '"맞아, 미안"', bad: '"인증 안 하면 안 끼워 줘"' },
    n5: { good: '"그래, 점검표 만들자"', bad: '"근거는 있어?"' },
  };
  const build = id => {
    const st = SETS[id] || SETS.n1;
    svg.innerHTML = `<g class="pv-world">${st.bg()}<g class="eld-act"></g><g class="eld-front"></g><g class="eld-over"></g><g class="eld-fx"></g></g><rect class="eld-dim" width="400" height="250" fill="#0d0f12" opacity="0" pointer-events="none"/>`;
    S = { id, st, a: {}, dim: 0, gdim: 0, fx: null, over: st.over || null, extra: null };
    Object.entries(st.a).forEach(([k, o]) => { S.a[k] = PV.actor(Object.assign({}, o)); });
    if (st.line) { const a = S.a[st.line[2]]; S.fx = talk(a, st.line[0], st.line[1]); }
    svg.setAttribute('aria-label', st.aria);
  };
  const render = (t, dt) => {
    const all = Object.values(S.a).sort((p, q) => p.y - q.y); all.forEach(a => PV.stepActor(a, dt));
    svg.querySelector('.eld-act').innerHTML = all.filter(a => !a.hide).map(a => PV.drawActor(a, t)).join('');
    svg.querySelector('.eld-front').innerHTML = (S.st.front ? S.st.front(t) : '') + (S.extra ? S.extra(t) : '');
    svg.querySelector('.eld-over').innerHTML = S.over ? S.over(t) : '';
    S.dim += (S.gdim - S.dim) * Math.min(1, dt * 2); svg.querySelector('.eld-dim').setAttribute('opacity', elF(S.dim));
    svg.querySelector('.eld-fx').innerHTML = S.fx ? S.fx(t) : '';
  };
  return {
    mount(el) { svg = el; },
    show(id) { if (LP) LP.stop(); build(id); last = 0; LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); }); },
    react(id, c) {
      const me = S.a.me, tag = c.tag, good = tag === 'good', bad = tag === 'bad', col = good ? '#2f6b47' : bad ? '#a33a2e' : '#8a5a0b';
      const sitting = me && me.pose && me.pose.chair !== undefined;
      const line = (SAY[id] || {})[tag] || '…';
      if (id === 'n1') { me.pose = good ? 'arms' : bad ? PV.reachTo('stand', me, 196, 150) : PV.reachTo('stand', me, 190, 152); if (good) later(svg, 1300, () => { S.over = null; S.a.sn.pose = 'idle'; }); else later(svg, 900, () => { S.over = () => `<g transform="translate(150 178) rotate(-8)"><rect x="-14" y="-8" width="28" height="16" rx="2" fill="#f1d36a"/>${elT(0, 2.6, '매점 쿠폰', { s: 5.4, c: '#5a4410', w: 800 })}</g>`; S.a.sn.pose = 'idle'; }); }
      if (id === 'n2') { S.over = () => `<g transform="translate(262 124)"><rect x="-70" y="-34" width="140" height="74" rx="8" fill="#fff" opacity=".97"/>${elT(-62, -20, '2학년 단톡방 · 밤 10:12', { s: 6.4, c: '#6b7280', a: 'start' })}<rect x="-62" y="-12" width="124" height="18" rx="5" fill="#eef1f4"/>${elT(-56, 1, '"3번 누리가 사퇴했대!"', { s: 7.6, a: 'start', w: 700 })}${good ? `<rect x="-20" y="12" width="82" height="18" rx="5" fill="#dcefdf"/>${elT(58, 24.4, '공지로 확인해 볼게', { s: 7, a: 'end', c: '#2f6b47', w: 700 })}` : bad ? `<rect x="-20" y="12" width="82" height="18" rx="5" fill="#f3dcd8"/>${elT(58, 24.4, '다른 방 3곳에 전달', { s: 7, a: 'end', c: '#a33a2e', w: 700 })}` : elT(-62, 26, '읽고 닫음', { s: 6.4, c: '#8a5a0b', a: 'start' })}</g>`; }
      if (id === 'n3') me.pose = good ? Object.assign({}, PV.POSE.sit, { nh: [10, -160] }) : bad ? Object.assign({}, PV.POSE.sit, { head: -10, nh: [26, -118] }) : Object.assign({}, PV.POSE.sit, { nh: [16, -100], fh: [10, -100] });
      if (id === 'n4') { if (good) Object.assign(me, { gx: 200, gy: 236, sp: 90, pose: 'stand', then: m => { m.hide = true; S.extra = () => elBooth(200, 240, 1.1, { feet: true }); } }); else if (bad) me.pose = 'phone'; else me.pose = PV.reachTo('stand', me, 106, 150); }
      if (id === 'n5') { me.pose = good ? 'arms' : bad ? 'phone' : 'sad'; if (good) S.extra = () => `<g transform="translate(${elF(me.x + 26)} 150)"><rect width="62" height="44" rx="2" fill="#fbf8f0" stroke="#cfc7b8"/><rect x="22" y="-4" width="18" height="6" rx="2" fill="#8a6a4e"/>${elT(31, 13, '공약 점검표', { s: 6.6, w: 800 })}${[0, 1, 2].map(i => `<path d="M8 ${22 + i * 8} H40" stroke="#c9c2b4"/><rect x="46" y="${18 + i * 8}" width="6" height="6" fill="none" stroke="#c9c2b4" stroke-width=".7"/>`).join('')}</g>`; }
      if (id !== 'n4' || !good) S.fx = line !== '…' && me ? talk(me, line, col) : null; else S.fx = talk({ x: 200, y: 236, s: .84 }, line, col);
      later(svg, 1400, () => {
        const r = (REP[id] || {})[tag], o = Object.entries(S.a).find(([k]) => k !== 'me');
        if (r && o) S.fx = talk(o[1], r, '#23262c');
        if (bad) S.gdim = .2; else if (!good) S.gdim = .1;
      });
    },
  };
}
if (typeof ELECTION_DC === 'object') ELECTION_DC.scene = () => (elOn() ? elDcScene() : null);

// ---- 4-1. 개표: 책상 위 큰 투표지, 후보별 상자로 날아가 쌓여요. 상자 버튼은 장면 밖 ----
function elBallotSvg(x, y, marks, o = {}) {
  const W = o.w || 150, H = 116, rh = 28;
  const mk = (k, t) => { const cx = W - 26, cy = 30 + k * rh + rh / 2; if (t === 'pen') return `<path d="M${cx - 7} ${cy - 4} l6 9 l9 -14" stroke="#2f4f6b" stroke-width="2" fill="none"/>`; const dx = t === 'line' ? 14 : 0, dy = t === 'line' ? rh / 2 - 1 : 0; return `<g transform="translate(${cx + dx} ${cy + dy}) rotate(-10)" opacity="${t === 'smudge' ? .8 : 1}"><circle r="10" fill="none" stroke="#b3362a" stroke-width="2"/>${t === 'smudge' ? '<circle r="12.5" fill="none" stroke="#b3362a" stroke-width="1.2" opacity=".35"/>' : ''}${elT(0, 2.6, '기표', { s: 6.4, c: '#b3362a', w: 800 })}</g>`; };
  return `<g transform="translate(${elF(x)} ${elF(y)}) rotate(${o.rot || 0} ${W / 2} ${H / 2})"><rect x="3" y="4" width="${W}" height="${H}" rx="2" fill="#1f160e" opacity=".16"/><rect width="${W}" height="${H}" rx="2" fill="#fffdf8" stroke="#cfc7b8"/>${elT(W / 2, 20, '학생회장 투표지', { s: 8.4, w: 800 })}
    ${ELX.cands.map((c, k) => `<g><rect x="8" y="${30 + k * rh}" width="${W - 16}" height="${rh}" fill="none" stroke="#cfc7b8" stroke-width=".8"/><path d="M${W - 44} ${30 + k * rh} V${30 + (k + 1) * rh}" stroke="#cfc7b8" stroke-width=".8"/><rect x="14" y="${36 + k * rh}" width="16" height="16" rx="2" fill="${ELC[k]}"/>${elT(22, 47.6 + k * rh, String(c.n), { s: 8, c: '#fff', w: 800 })}${elT(38, 48 + k * rh, c.name, { s: 9.4, a: 'start', w: 700 })}</g>`).join('')}
    ${(marks || []).map(m => mk(m.k, m.t)).join('')}</g>`;
}
function elCountFrame(el, inner, left) {
  const TX = [70, 150, 230, 316], TL = ['1번 한별', '2번 바다', '3번 누리', '무효'], TY = 214;
  const F = gpFrame(el, `<defs><linearGradient id="elcw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e3d8"/><stop offset="1" stop-color="#d9d0c1"/></linearGradient><radialGradient id="elcl" cx=".5" cy="0" r=".8"><stop offset="0" stop-color="#fff3d6" stop-opacity=".5"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#elcw)"/><rect x="0" y="120" width="400" height="130" fill="#a98562"/><rect x="0" y="120" width="400" height="4" fill="#c4a27c"/><rect x="0" y="236" width="400" height="14" fill="#8a6a4e"/>
      <g class="elc-trays"></g><g class="elc-b"></g><g class="elc-fx"></g><rect width="400" height="250" fill="url(#elcl)" pointer-events="none"/></g>`, left, 'elc');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '개표 책상. 가운데에 펼친 투표지 한 장이 있고, 앞에 후보별 상자와 무효 상자가 놓여 있어요');
  const P = gpPanel(F, `<div class="rp-sr">${inner}</div>`, 'elc-pn');
  const TR = P.querySelector('.trays'); if (TR) P.appendChild(TR);
  const cs = P.querySelector('#cs');
  svg.addEventListener('click', e => { const g = e.target.closest && e.target.closest('[data-elt]'); if (g) { const b = P.querySelector(`.tray-b[data-k="${g.getAttribute('data-elt')}"]`); if (b) b.click(); } });
  let cur = null, curKey = '', fly = null, last = 0, curT = 0, mine = false;
  const counts = () => [0, 1, 2, 3].map(k => +((P.querySelector('#n' + k) || {}).textContent || 0));
  let prev = counts();
  const read = () => { const b = cs.querySelector('.ballot'); if (!b) return null; return [...b.querySelectorAll('.brow')].flatMap(r => [...r.querySelectorAll('.bx b')].map(m => ({ k: +r.dataset.k, t: m.classList.contains('pen') ? 'pen' : m.classList.contains('smudge') ? 'smudge' : m.classList.contains('edge') ? 'line' : 'stamp' }))); };
  const sync = () => {
    const n = counts(), k = n.findIndex((v, i) => v > prev[i]);
    if (k >= 0 && cur) { fly = { marks: cur, k, t0: curT }; }
    prev = n;
    const html = cs.innerHTML; if (html !== curKey) { curKey = html; cur = read(); mine = !!cs.querySelector('.my-tag'); }
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, characterData: true });
  sync();
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; curT = t; void dt;
    const n = counts();
    $('.elc-trays').innerHTML = TX.map((x, k) => `<g data-elt="${k}" style="cursor:pointer"><rect x="${x - 34}" y="${TY - 14}" width="68" height="30" rx="2" fill="#d9d2c4"/><rect x="${x - 34}" y="${TY - 14}" width="68" height="5" fill="#c3baa9"/>${[...Array(Math.min(8, n[k])).keys()].map(j => `<rect x="${x - 26 + (j % 2)}" y="${TY - 14 - 3 - j * 2.6}" width="52" height="2.6" fill="${j % 2 ? '#f4efe4' : '#fbf8f0'}" stroke="#ddd5c6" stroke-width=".3"/>`).join('')}<rect x="${x - 28}" y="${TY - 2}" width="56" height="14" rx="1.5" fill="#fbfaf6"/>${elT(x, TY + 7.6, TL[k], { s: 7, c: k < 3 ? ELC[k] : '#6b6f76', w: 800 })}${n[k] ? `<circle cx="${x + 30}" cy="${TY - 16}" r="7" fill="#23262c"/>${elT(x + 30, TY - 13.6, String(n[k]), { s: 7, c: '#fff', w: 800 })}` : ''}</g>`).join('');
    let b = '', fx = '';
    if (fly) {
      const p = Math.min(1, (t - fly.t0) / .55), e = PV.ease(p), x = 125 + (TX[fly.k] - 75 - 125) * e, y = 20 + (TY - 60 - 20) * e - Math.sin(p * Math.PI) * 20, sc = 1 - e * .62;
      if (p < 1) fx += `<g transform="translate(${elF(x + 75)} ${elF(y + 58)}) scale(${elF(sc)}) translate(-75 -58)">${elBallotSvg(0, 0, fly.marks)}</g>`; else fly = null;
    }
    if (cur && (!fly || t - fly.t0 > .35)) b = elBallotSvg(125, 14, cur, { rot: -1.5 }) + (mine ? elTag(300, 30, '내 표!', { s: 7.6, c: '#2f6b47' }) : '');
    $('.elc-b').innerHTML = b; $('.elc-fx').innerHTML = fx;
  });
  return F;
}

// ---- 4-2. 공약 지킴이: 학생회 게시판에 공약 칸 셋. 소식 카드를 꽂고, 소문은 통에 버려요 ----
function elPledgeFrame(el, inner, left, PL) {
  const CX = [78, 148, 218], CW = 66, CY = 56, IX = 290, IY = 144, BX = 282;
  const F = gpFrame(el, `<defs><linearGradient id="elgw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ebe6dd"/><stop offset="1" stop-color="#dcd4c6"/></linearGradient><radialGradient id="elgl" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fff3d6" stop-opacity=".4"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world"><rect width="400" height="250" fill="url(#elgw)"/><path d="M0 214 H400 V250 H0 Z" fill="#a1805d"/><path d="M0 214 H400" stroke="#7c6a58" stroke-width="3" stroke-opacity=".4"/>
      ${elCork(42, 22, 212, 184)}<rect x="88" y="26" width="120" height="16" rx="2" fill="#fbfaf6"/>${elT(148, 37.6, '학생회 공약 점검판', { s: 8, w: 800 })}
      ${PL.map((p, k) => `<g><rect x="${CX[k] - CW / 2}" y="${CY - 8}" width="${CW}" height="16" rx="1.5" fill="${ELC[[1, 0, 2][k]]}"/>${elT(CX[k], CY + 3, p.t, { s: 6.6, c: '#fff', w: 800 })}</g>`).join('')}
      <g class="elg-cards"></g><g transform="translate(282 214)"><path d="M-16 -30 L16 -30 L12 0 L-12 0 Z" fill="#6f7f8c"/><rect x="-18" y="-34" width="36" height="5" rx="1" fill="#56646f"/>${elT(0, -12, '소문', { s: 7, c: '#fff', w: 800 })}</g>
      <g class="elg-me"></g><g class="elg-in"></g><g class="elg-fx"></g><rect width="400" height="250" fill="url(#elgl)" pointer-events="none"/></g>`, left, 'elg');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '학생회 게시판. 공약 세 칸이 있고, 새 소식 카드를 맞는 칸에 꽂아요. 오른쪽 아래에 소문을 버리는 통이 있어요');
  const P = gpPanel(F, `<div class="rp-sr">${inner}</div><div class="elg-btns"></div>`, 'elg-pn');
  const BT = P.querySelector('.elg-btns');
  P.querySelectorAll('.pg-col, .pg-trash').forEach(b => BT.appendChild(b));
  const pc = P.querySelector('#pc');
  let card = null, key = '', fly = null, last = 0, curT = 0, cnt = {};
  const stc = { go: '#2f6b47', slow: '#8a5a0b', stop: '#a33a2e' }, stl = { go: '진행', slow: '늦어짐', stop: '멈춤' };
  const readCard = () => { const c = pc.querySelector('.pg-card'); if (!c) return null; return { m: (c.querySelector('.pg-m') || {}).textContent || '', src: (c.querySelector('small') || {}).textContent || '', t: (c.querySelector('p') || {}).textContent || '', cls: c.className }; };
  const lists = () => PL.map(p => [...P.querySelectorAll('#pl-' + p.id + ' li')].map(li => ({ t: li.textContent, st: (li.className.match(/st-(\w+)/) || [])[1] || 'go' })));
  const draw = (c, x, y, s = 1, r = 0) => { const L = rpWrap(c.t, 11).slice(0, 3); return `<g transform="translate(${elF(x)} ${elF(y)}) rotate(${elF(r)}) scale(${elF(s)})"><rect x="-56" y="-38" width="112" height="76" rx="2" fill="#1f160e" opacity=".15" transform="translate(2 3)"/><rect x="-56" y="-38" width="112" height="76" rx="2" fill="#fbfaf6" stroke="#d6cfc2"/><rect x="-50" y="-32" width="22" height="12" rx="2" fill="#3f4650"/>${elT(-39, -23.4, c.m, { s: 7, c: '#fff', w: 800 })}${elT(-24, -23, c.src, { s: 6.2, c: /모름|익명/.test(c.src) ? '#a33a2e' : '#6b6f76', a: 'start' })}${L.map((l, i) => elT(0, -4 + i * 12, l, { s: 8.2, w: 700 })).join('')}</g>`; };
  const sync = () => {
    const c = readCard(), k2 = c ? c.m + c.t : '';
    if (c && /go|shake/.test(c.cls) && card && !fly) {
      const k = [...BT.querySelectorAll('button')].findIndex(b => b === document.activeElement);
      void k;
    }
    if (k2 !== key) { key = k2; card = c; }
    const L = lists(), n = L.map(l => l.length);
    PL.forEach((p, i) => { if ((cnt[i] || 0) < n[i] && card) fly = { to: i, c: Object.assign({}, card), t0: curT }; cnt[i] = n[i]; });
    if (c && /go/.test(c.cls) && !fly && /소문|모름|익명/.test(c.src) && card && card.done !== 1) { card.done = 1; fly = { to: 3, c: Object.assign({}, card), t0: curT }; }
  };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(P, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; curT = t; void dt;
    const L = lists();
    $('.elg-cards').innerHTML = L.map((l, i) => l.slice(-5).map((it, j) => `<g transform="translate(${CX[i] - CW / 2 + 4} ${CY + 12 + j * 26}) rotate(${[-1.5, 1, -.5, 1.5, 0][j]})"><rect width="${CW - 8}" height="22" rx="1.5" fill="#fbfaf6"/><rect width="3" height="22" fill="${stc[it.st]}"/>${elT(7, 9, rpWrap(it.t, 9)[0], { s: 5.8, a: 'start', w: 600 })}${elT(7, 18, stl[it.st], { s: 5.8, c: stc[it.st], a: 'start', w: 800 })}</g>`).join('')).join('');
    let fx = '', inc = '';
    if (fly) { const p = Math.min(1, (t - fly.t0) / .6), e = PV.ease(p), tx = fly.to < 3 ? CX[fly.to] : BX, ty = fly.to < 3 ? CY + 30 : 196; fx = draw(fly.c, IX + (tx - IX) * e, IY + (ty - IY) * e - Math.sin(p * Math.PI) * 24, 1 - e * .7, e * (fly.to < 3 ? 6 : 140)); if (p >= 1) fly = null; }
    const c = readCard(); if (c && !(fly && fly.c.t === c.t)) inc = draw(c, IX, IY, .62, -4) + (/shake/.test(c.cls) ? '' : '');
    const M = { x: 354, y: 240, s: .62, flip: true };
    $('.elg-me').innerHTML = elP(inc ? PV.reachTo("stand", M, IX + 32, IY + 6) : fly ? PV.reachTo('stand', M, fly.to < 3 ? 270 : BX + 20, fly.to < 3 ? 80 : 190) : 'idle', { x: M.x, y: M.y, scale: M.s, flip: true, ...ELV.me });
    $('.elg-in').innerHTML = inc; $('.elg-fx').innerHTML = fx;
  });
  return F;
}

// ---- 4-3. 학급 회의: 나는 진행자. 손 든 친구 가운데 덜 말한 친구에게 발언권을 줘요 ----
function elMeetFrame(el, inner, kids) {
  const SEAT = [[166, 184, .46], [230, 184, .46], [294, 184, .46], [354, 184, .46], [130, 244, .6], [194, 244, .6], [258, 244, .6], [318, 244, .6]];
  const LOOK = kids.map((k, n) => n < 6 ? ELV.kids[n] : Object.assign({}, ELV.kids[n - 4], { shirt: ['#7b8a62', '#9a6b7c'][n - 6] }));
  const F = gpFrame(el, `${elRoom('', { window: true, door: false })}
    <g class="pv-world"><rect x="136" y="72" width="128" height="16" rx="2" fill="#fbfaf6" opacity=".92"/>${elT(200, 83.4, '안건: 체육대회 우리 반 종목', { s: 7.6, w: 800 })}
      <g class="elm-n"></g><g class="elm-act"></g><g class="elm-fx"></g></g>`, '', 'elm');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '교실 학급 회의. 칠판 앞에 진행자인 내가 서 있고, 친구 여덟 명이 두 줄로 앉아 있어요. 책상에 이름과 오늘 말한 횟수가 적혀 있어요');
  const P = gpPanel(F, `<div class="rp-sr">${inner}</div><div class="elm-btns"></div><p class="elm-tip">숫자는 오늘 말한 횟수예요. 손 든 친구만 누를 수 있어요</p>`, 'elm-pn');
  const BT = P.querySelector('.elm-btns');
  const btns = [...P.querySelectorAll('.mt-kid')];
  btns.forEach(b => BT.appendChild(b));
  const nEl = P.querySelector('#mtn');
  elTapTo(svg, P, 'data-elm', n => `.mt-kid[data-n="${n}"]`);
  let talkAt = -1, lastTalk = -1;
  PV.loop(svg, t => {
    $('.elm-n').innerHTML = nEl && nEl.textContent ? `<rect x="230" y="96" width="38" height="13" rx="2" fill="#2a3f3a"/>${elT(249, 105.2, nEl.textContent.replace('발언 ', ''), { s: 7, c: '#dfe8e2', w: 700 })}` : '';
    const st = btns.map(b => ({ up: b.classList.contains('up'), yell: b.classList.contains('yell'), talk: b.classList.contains('talk'), bad: b.classList.contains('bad'), c: (b.querySelector('.mt-cnt') || {}).textContent || '0', bub: (b.querySelector('.bub') || {}).textContent || '', on: !b.disabled }));
    const tk = st.findIndex(s => s.talk); if (tk !== lastTalk) { lastTalk = tk; talkAt = t; }
    const out = [];
    // 나 (진행자): 발언권 준 친구를 손으로 가리켜요
    const M = { x: 76, y: 190, s: .58 };
    const mp = tk >= 0 ? PV.reachTo('point', M, SEAT[tk][0] - 20, SEAT[tk][1] - 90 * SEAT[tk][2]) : st.some(s => s.bad) ? 'think' : st.some(s => s.up) ? 'hip' : 'idle';
    out.push([M.y, elP(mp, { x: M.x, y: M.y, scale: M.s, ...ELV.me })]);
    st.forEach((s, n) => {
      const [x, y, k] = SEAT[n], bob = Math.sin(t * 5 + n) * 1.2;
      let pose = Object.assign({}, PV.POSE.sit);
      if (s.up) pose = Object.assign(pose, { nh: [6, -150 - bob * 2], head: -6 });
      if (s.talk) pose = Object.assign(pose, { nh: [24, -96 + Math.sin(t * 7) * 3], head: -4 });
      if (s.bad) pose = Object.assign(pose, { head: 20 });
      let fig = s.yell ? elP(Object.assign({}, PV.POSE.shout, { hip: [0, -84 + Math.abs(Math.sin(t * 9)) * 2] }), { x, y, scale: k, flip: true, ...LOOK[n] }) : elP(pose, { x, y, scale: k, flip: true, ...LOOK[n] });
      // 책상 (아이 앞, 왼쪽): 이름과 말한 횟수
      const dx0 = x - 58 * k, dw = 36 * k, dy = y - 68 * k;
      const desk = `<g><rect x="${elF(dx0)}" y="${elF(dy)}" width="${elF(dw)}" height="${elF(5 * k)}" fill="#c4a27c"/><rect x="${elF(dx0 + 2 * k)}" y="${elF(dy + 5 * k)}" width="${elF(dw - 4 * k)}" height="${elF(30 * k)}" fill="#a98562"/><path d="M${elF(dx0 + 4 * k)} ${elF(dy + 35 * k)} V${elF(y)} M${elF(dx0 + dw - 4 * k)} ${elF(dy + 35 * k)} V${elF(y)}" stroke="#7b6248" stroke-width="${elF(2.4 * k)}"/>
        <path d="M${elF(dx0 - 2 * k)} ${elF(dy)} L${elF(dx0 + 2 * k)} ${elF(dy - 20 * k)} H${elF(dx0 + dw + 6 * k)} L${elF(dx0 + dw + 10 * k)} ${elF(dy)} Z" fill="#fbfaf6" stroke="#d6cfc2" stroke-width=".5"/>${elT(dx0 + dw / 2 - 3 * k, dy - 6 * k, kids[n].n, { s: 11 * k, w: 800 })}<rect x="${elF(dx0 + dw - 3 * k)}" y="${elF(dy - 17 * k)}" width="${elF(12 * k)}" height="${elF(14 * k)}" rx="${elF(2 * k)}" fill="#23262c"/>${elT(dx0 + dw + 3 * k, dy - 6.4 * k, s.c, { s: 11 * k, c: '#fff', w: 800 })}</g>`;
      let fx = '';
      if (s.bad) fx += `<ellipse cx="${elF(x - 8 * k)}" cy="${elF(y - 60 * k)}" rx="${elF(46 * k)}" ry="${elF(74 * k)}" fill="none" stroke="#c9675c" stroke-width="2" stroke-dasharray="4 3"/>`;
      if (s.on && !s.yell) fx += `<ellipse cx="${elF(x - 8 * k)}" cy="${elF(y - 60 * k)}" rx="${elF(46 * k)}" ry="${elF(74 * k)}" fill="#fff" opacity="${elF(.06 + .05 * Math.sin(t * 4))}"/>`;
      if (s.yell) fx += `<g transform="translate(${elF(x + 12 * k)} ${elF(y - 178 * k)})">${[0, 1, 2].map(i => `<path d="M${6 + i * 5} ${-i * 4} l6 -5" stroke="#a33a2e" stroke-width="1.6" stroke-linecap="round" opacity="${elF(.5 + .5 * Math.sin(t * 10 + i))}"/>`).join('')}</g>`;
      const hit = `<rect data-elm="${n}" x="${elF(x - 50 * k)}" y="${elF(y - 170 * k)}" width="${elF(84 * k)}" height="${elF(170 * k)}" fill="#fff" opacity="0" style="cursor:${s.on ? 'pointer' : 'default'}"/>`;
      out.push([y, `${fig}${desk}${fx}${hit}`]);
    });
    $('.elm-act').innerHTML = out.sort((a, b) => a[0] - b[0]).map(o => o[1]).join('');
    // 말풍선은 사람들 위에
    const bubs = [];
    st.forEach((s, n) => { if (s.bub && (s.talk || s.yell)) { const [x, y, k] = SEAT[n], fresh = s.talk ? Math.min(1, (t - talkAt) / .25) : 1; bubs.push(`<g opacity="${elF(fresh)}">${elTag(Math.min(330, Math.max(80, x - 10)), y - 168 * k - 18 - (n < 4 ? 0 : 0), s.bub, { s: 6.8, tx: x - 4, ty: y - 132 * k, c: s.yell ? '#8a2f24' : '#23262c' })}</g>`); } });
    $('.elm-fx').innerHTML = bubs.join('');
  });
  return F;
}
