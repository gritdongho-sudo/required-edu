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
    new: () => `${sitBehind(92, ELV.staff)}${desk(40, 140)}${elRollBook(62, 40, 60, [['07 한지우', 1], ['08 이민서', 0, 1]], { title: '명부' })}
      <g><rect x="190" y="38" width="14" height="20" rx="4" fill="#6d7f8f"/>${st(PV.reachTo('stand', { x: 198, y: G, s: .4, flip: true }, 122, 60), 198, .4, K[3], { flip: true })}</g>${elTag(228, 6, '저도 명부에 있어요', { s: 6, tx: 206, ty: 26 })}`,
    all: () => `${[[38, .38, 0], [84, .4, 1], [128, .4, 2], [172, .42, 4]].map(([x, s, k], i) => st(i === 3 ? PV.reachTo('stand', { x, y: G, s }, 214, 54) : 'stand', x, s, K[k])).join('')}${elBox(226, G, .62)}${elTag(120, 6, '학년, 성적과 상관없이 모두', { s: 6 })}`,
    help: () => lv() === 'e'
      ? `${elBooth(196, G, .68)}${st(Object.assign({}, PV.POSE.stand, { nh: [12, -96], fh: [-4, -78] }), 120, .4, K[2])}<path d="M${120 - 6} ${G - 58} q10 14 18 0" stroke="#fbfaf6" stroke-width="4" fill="none"/>${st(PV.reachTo('stand', { x: 152, y: G, s: .4, flip: true }, 128, 52), 152, .4, ELV.staff, { flip: true })}${elTag(136, 4, '도와줄게, 고른 칸에 찍어요', { s: 6 })}`
      : `<rect x="196" y="12" width="46" height="78" fill="#cfd5da"/><rect x="200" y="16" width="38" height="74" fill="#8e9aa4"/><rect x="190" y="2" width="58" height="11" rx="1" fill="#2f6b47"/>${elT(219, 9.8, '1층 투표소', { s: 6, c: '#fff', w: 800 })}
        ${typeof dsChair === 'function' ? dsChair(Object.assign({}, typeof DS_SIT === 'object' ? DS_SIT : PV.POSE.sit), { x: 140 + Math.sin(t * 2) * 3, y: G, scale: .44, rot: t * 60, ...K[4] }) : st('sit', 140, .4, K[4])}${st(PV.reachTo('stand', { x: 246, y: G, s: .4, flip: true }, 236, 50), 250, .4, ELV.staff, { flip: true })}`,
    one: () => `${sitBehind(96, ELV.staff, { pose: { nh: [52, -58] } })}${desk(50, 150, '1인 1장')}${paper(144 + Math.sin(t * 3) * 1.5, 46)}${st(PV.reachTo('stand', { x: 190, y: G, s: .4, flip: true }, 150, 48), 190, .4, K[1], { flip: true })}${elTag(212, 6, '투표지는 딱 한 장', { s: 6 })}`,
    sign: () => `${elRollBook(26, 14, 74, [['01 강하늘', 1], ['02 김도윤', 1, 1], ['03 박서연', 0]])}${sitBehind(146, ELV.staff, { pose: { nh: [30, -92] } })}${desk(110, 186)}${st('idle', 222, .4, K[1], { flip: true })}${elTag(222, 6, '한 장 더 주세요', { s: 6, tx: 222, ty: 20 })}${elTag(146, 12, '이미 서명했어요', { s: 5.6, c: '#8a2f24' })}`,
    self: () => `${st(Object.assign({}, PV.POSE.stand, { nh: [34, -100] }), 100, .41, ELV.me)}${st(PV.reachTo('stand', { x: 176, y: G, s: .4, flip: true }, 128, 50), 176, .4, K[5], { flip: true })}${paper(128, 48, -10)}${elTag(188, 6, '대신 찍어 줘', { s: 6.4, tx: 180, ty: 22 })}${elTag(52, 30, '표는 직접 찍어야 해', { s: 6, c: '#2f6b47', tx: 92, ty: 40 })}`,
    card: () => `${sitBehind(92, ELV.staff)}${desk(40, 140, '본인 확인')}${elRollBook(50, 46, 52, [['05 정민지', 0, 1]], { title: '명부' })}${st(PV.reachTo('stand', { x: 190, y: G, s: .4, flip: true }, 150, 44), 190, .4, K[0], { flip: true })}
      <g transform="translate(146 30) rotate(-6)"><rect x="-14" y="-9" width="28" height="18" rx="2" fill="#fbfaf6" stroke="#9aa3ad" stroke-width=".7"/><rect x="-11" y="-6" width="9" height="12" fill="#8a5a64"/>${elT(5, -1, '정민지', { s: 4.4, w: 800 })}${elT(5, 5, '2-3 05', { s: 3.8 })}</g>`,
    booth: () => `${elBooth(92, G, .72, { feet: true })}${elBooth(150, G, .72)}${elBox(222, G, .62)}${elTag(120, 4, '커튼 치고 혼자', { s: 6.4 })}`,
    fold: () => `${elBox(176, G, .72)}${st(PV.reachTo('stand', { x: 118, y: G, s: .41 }, 168, 44), 118, .41, K[2])}<g transform="translate(${elF(166 + Math.min(1, (t % 2)) * 4)} ${elF(30 + Math.min(1, (t % 2)) * 14)})"><path d="M-8 -5 L8 -5 L6 5 L-6 5 Z" fill="#fbf8f0" stroke="#c9c2b4" stroke-width=".6"/><path d="M-7 0 H7" stroke="#c9c2b4" stroke-width=".6"/></g>${elTag(104, 6, '접어서 넣어요', { s: 6.4 })}`,
    shh: () => `${st(Object.assign({}, PV.POSE.stand, { tilt: 8, nh: [30, -110] }), 100, .4, K[3])}${st(Object.assign({}, PV.POSE.stand, { nh: 'mouth' }), 170, .4, K[4], { flip: true })}${elTag(96, 4, '누구 찍었어?', { s: 6.4, tx: 104, ty: 20 })}${elTag(214, 30, '그건 비밀이야', { s: 6.4, c: '#2f6b47', tx: 178, ty: 38 })}`,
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
