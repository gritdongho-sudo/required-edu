// 마음 신호 잇기(생명존중관) 새 디자인. 밤 언덕, 해 질 녘 벤치, 교실, 복도, 밤의 내 방이 한 장면 안에서 천천히 움직여요.
// 이 주제를 실제로 겪는 학생이 있을 수 있어요. 움직임은 느리고 조용하게 하고, 방법이나 장소, 다친 장면은 어디에도 그리지 않아요.
// 도움 번호는 js/help.js 의 확인된 번호만 써요. 모든 인물과 학교는 가상입니다.
const lpOn = () => typeof fmOn === 'function' && fmOn() && typeof fmTag === 'function';
const LPV = {
  me: { shirt: '#5f7a6a', pants: '#2f3540', tone: 1, style: 'short', hair: 1 },
  do: { shirt: '#6f8196', pants: '#30353f', tone: 2, style: 'short', hair: 3, sleeve: 'long' },
  wee: { shirt: '#7d6a58', pants: '#2b2f36', tone: 0, style: 'bob', hair: 1, sleeve: 'long' },
  hr: { shirt: '#4f6a86', pants: '#2b2f36', tone: 1, style: 'short', hair: 3, sleeve: 'long' },
  nurse: { shirt: '#dfe3e6', pants: '#3a3f46', tone: 2, style: 'tail', hair: 0, sleeve: 'long' },
  par: { shirt: '#8a7a5c', pants: '#3a3f46', tone: 1, style: 'bob', hair: 1, sleeve: 'long' },
};
const LP_WARM = '#e8c978';

// ---- 하늘, 별, 언덕, 벤치 ----
const LP_ST = [[24, 20], [58, 44], [96, 14], [132, 36], [170, 12], [214, 30], [252, 16], [288, 40], [326, 14], [364, 34], [384, 62], [12, 70], [140, 66], [236, 62], [300, 74], [70, 84], [188, 80], [108, 56]];
function lpSkyBg(g, o = {}) {
  const top = o.dusk ? '#4d5672' : o.day ? '#c9dce6' : '#252c3f', bot = o.dusk ? '#d2ab8c' : o.day ? '#eef0e6' : '#3a4460';
  return `<defs><linearGradient id="${g}sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bot}"/></linearGradient></defs><rect width="400" height="${o.h || 250}" fill="url(#${g}sk)"/>`
    + (o.day || o.moon === false ? '' : `<circle cx="${o.mx || 352}" cy="${o.my || 38}" r="11" fill="#efe9c8"/><circle cx="${(o.mx || 352) + 5}" cy="${(o.my || 38) - 3}" r="9.6" fill="${top}"/>`);
}
const lpStars = (t, o = {}) => LP_ST.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? .9 : 1.3}" fill="#eeeacb" opacity="${fmF((o.dusk ? .25 : .5) + .3 * Math.sin(t * .5 + i * 1.7))}"/>`).join('');
const lpStar = (x, y, r, c, o = 1) => `<path d="M${fmF(x)} ${fmF(y - r)} L${fmF(x + r * .28)} ${fmF(y - r * .28)} L${fmF(x + r)} ${fmF(y)} L${fmF(x + r * .28)} ${fmF(y + r * .28)} L${fmF(x)} ${fmF(y + r)} L${fmF(x - r * .28)} ${fmF(y + r * .28)} L${fmF(x - r)} ${fmF(y)} L${fmF(x - r * .28)} ${fmF(y - r * .28)} Z" fill="${c}" opacity="${o}"/>`;
const lpConPts = (cx, cy, n) => (n === 2 ? [[-16, 6], [16, -6]] : [[-22, 8], [0, -9], [22, 5]]).map(([x, y]) => [cx + x, cy + y]);
// 별자리 하나: n 개 가운데 on 개가 켜졌어요
function lpCon(cx, cy, n, on, col = LP_WARM, pulse = 0) {
  const P = lpConPts(cx, cy, n);
  let s = '';
  for (let i = 0; i < n - 1; i++) { const [a, b] = [P[i], P[i + 1]], done = i < on - 1; s += `<path d="M${a[0]} ${a[1]} L${b[0]} ${b[1]}" stroke="${done ? col : '#8a93a8'}" stroke-width="${done ? 1.6 : 1}"${done ? '' : ' stroke-dasharray="2 3"'} opacity="${done ? .95 : .55}"/>`; }
  P.forEach(([x, y], i) => { const L = i < on; s += (L ? `<circle cx="${x}" cy="${y}" r="${fmF(6.5 + pulse * 3)}" fill="${col}" opacity="${fmF(.16 + pulse * .1)}"/>` : '') + lpStar(x, y, L ? 4.4 : 3, L ? col : '#aeb6c7', L ? 1 : .7); });
  return s;
}
const lpHill = (a = '#34423c', b = '#2b3732') => `<path d="M0 172 Q90 146 200 162 T400 154 V250 H0 Z" fill="${a}"/><path d="M0 204 Q120 186 240 202 T400 196 V250 H0 Z" fill="${b}"/>`;
// 벤치(옆모습). fy 는 바닥(발) 높이, s 는 앉을 사람 크기
function lpBench(x0, x1, fy, s = .8, c = '#7a5c44') {
  const sy = fy - 46 * s, lg = '#4b3a2c';
  return `<g><ellipse cx="${fmF((x0 + x1) / 2)}" cy="${fmF(fy + 1)}" rx="${fmF((x1 - x0) / 2 + 10)}" ry="3.6" fill="#000" opacity=".16"/>
    <path d="M${x0 + 6} ${fmF(sy)} V${fmF(sy - 34 * s)} M${x1 - 6} ${fmF(sy)} V${fmF(sy - 34 * s)}" stroke="${lg}" stroke-width="3"/>
    <rect x="${x0}" y="${fmF(sy - 34 * s)}" width="${x1 - x0}" height="4.6" rx="1.5" fill="${c}"/><rect x="${x0}" y="${fmF(sy - 22 * s)}" width="${x1 - x0}" height="4" rx="1.5" fill="${c}" opacity=".9"/>
    <rect x="${x0 - 4}" y="${fmF(sy)}" width="${x1 - x0 + 8}" height="5.6" rx="2" fill="${fmShade(c)}"/><path d="M${x0 + 4} ${fmF(sy + 5)} V${fy} M${x1 - 4} ${fmF(sy + 5)} V${fy}" stroke="${lg}" stroke-width="3.4"/></g>`;
}
const fmShade = c => (typeof PV === 'object' && PV.shade) ? PV.shade(c, 1.12) : c;
const lpSit = (o = {}) => fmSit(o);
// 앉은 채 별을 가리켜요. 손은 어깨에서 별 쪽으로 팔 길이만큼 뻗어요
function lpPoint(M, tx, ty) {
  const sx = M.x, sy = M.y - 98 * M.s, dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy) || 1, L = 50 * M.s;
  const fx = M.flip ? Math.min(0, dx) : Math.max(0, dx), k = Math.hypot(fx, dy) || 1;
  return PV.reachTo(lpSit({ head: -30, tilt: -4 }), M, sx + fx / k * L, sy + dy / k * L);
}
const lpSay = (a, txt, col) => fmSay(a, txt, col);
// 해 질 녘 운동장: 먼 학교 건물, 울타리, 나무
function lpYard(g, o = {}) {
  const day = o.day;
  return `${lpSkyBg(g, { dusk: !day, day, moon: false })}${day ? `<circle cx="340" cy="40" r="14" fill="#fff3c4"/>` : `<circle cx="330" cy="142" r="22" fill="#f1c48e" opacity=".75"/>`}
    <g opacity="${day ? 1 : .92}"><rect x="40" y="96" width="210" height="64" fill="${day ? '#d9cdb9' : '#8a7f80'}"/><path d="M250 96 L264 90 V154 L250 160 Z" fill="${day ? '#bba98d' : '#6e6569'}"/><rect x="36" y="90" width="218" height="7" fill="${day ? '#a0765a' : '#5e5358'}"/>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${52 + i * 32}" y="106" width="18" height="14" fill="${day ? '#bcd3de' : (i % 2 ? LP_WARM : '#59586a')}" opacity="${day ? 1 : .85}"/><rect x="${52 + i * 32}" y="130" width="18" height="14" fill="${day ? '#bcd3de' : (i % 3 ? '#59586a' : LP_WARM)}" opacity="${day ? 1 : .85}"/>`).join('')}
      ${o.door ? `<g class="lp-door"></g>` : ''}</g>
    <path d="M0 160 H400 V250 H0 Z" fill="${day ? '#c6ab88' : '#8f7a66'}"/><path d="M0 160 H400" stroke="${day ? '#a98d6c' : '#6f5d4e'}" stroke-width="2"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<path d="M${i * 40 + 6} 160 V144" stroke="${day ? '#8e8a84' : '#5b5a5e'}" stroke-width="1.6"/>`).join('')}<path d="M0 148 H400" stroke="${day ? '#8e8a84' : '#5b5a5e'}" stroke-width="1.2"/>
    ${[[300, 160, 20], [326, 160, 14], [374, 160, 18]].map(([x, y, r]) => `<g><rect x="${x - 2}" y="${y - 26}" width="4" height="26" fill="#5a4636"/><ellipse cx="${x}" cy="${y - 30}" rx="${r}" ry="${r * 1.05}" fill="${day ? '#7f9a78' : '#4f6150'}"/><ellipse cx="${x - r * .3}" cy="${y - 36}" rx="${r * .5}" ry="${r * .55}" fill="${day ? '#95ae8c' : '#5c6f5c'}"/></g>`).join('')}
    ${[178, 196, 220, 246].map(y => `<path d="M0 ${y} H400" stroke="#000" stroke-opacity=".06"/>`).join('')}`;
}

// ---- 첫 화면: 마음 별자리 밤 ----
const LP_Z = [['보기', '마음 신호를 알아채요'], ['듣기', '끝까지 들어요'], ['말하기', '믿을 어른에게 함께'], ['나 돌보기', '내 마음 배터리']];
const LP_CON = [[70, 48, 3], [150, 30, 2], [232, 46, 3], [190, 76, 2]];
function lpZone(zi, ph, t) {
  let bg = '', who = '', fx = '';
  const lit = k => k < zi ? 1 : k === zi ? PV.ease(Math.min(1, ph * 1.4)) : 0;
  const cons = LP_CON.map(([x, y, n], k) => lpCon(x, y, n, Math.round(lit(k) * n), LP_WARM, k === zi ? .5 + .5 * Math.sin(t * 1.4) : 0)).join('');
  if (zi === 0) {
    bg = lpHill() + lpBench(112, 272, 214, .78, '#5e4a3a');
    const D = { x: 140, y: 214, s: .78 }, M = { x: 246, y: 214, s: .78, flip: true }, n = Math.min(3, Math.floor(ph * 4.2)), tg = lpConPts(70, 48, 3)[Math.max(0, n - 1)];
    who = fmP(lpSit({ head: -10 - ph * 14, tilt: 4 }), { x: D.x, y: D.y, scale: D.s, ...LPV.do }) + fmP(n ? lpPoint(M, tg[0], tg[1]) : lpSit({ head: -24 }), { x: M.x, y: M.y, scale: M.s, flip: true, ...LPV.me });
  } else if (zi === 1) {
    bg = lpHill('#3a473f', '#2f3b35') + lpBench(120, 270, 216, .8, '#5e4a3a');
    const M = { x: 146, y: 216, s: .8 }, D = { x: 246, y: 216, s: .8 }, talk = ph > .2 && ph < .8;
    who = fmP(lpSit({ head: 8 }), { x: M.x, y: M.y, scale: M.s, ...LPV.me }) + fmP(lpSit({ head: talk ? 6 : 22, tilt: talk ? 4 : 10 }), { x: D.x, y: D.y, scale: D.s, flip: true, ...LPV.do });
    const words = ['그냥…', '요즘 좀 지쳤어', '요즘 좀 지쳤어. 잠도 잘 안 와'][Math.min(2, Math.floor(ph * 3.4))];
    fx = fmTag(196, 64, words, { s: 7.6, c: '#3a3f46', tx: 240, ty: 80 }) + (ph > .8 ? fmTag(146, 88, '그랬구나. 더 이야기해 줄래?', { s: 7.2, tx: 150, ty: 102 }) : '');
  } else if (zi === 2) {
    bg = `<rect x="0" y="120" width="400" height="130" fill="#d9cfc0"/><rect x="0" y="120" width="400" height="58" fill="#e6ddcf"/><path d="M0 178 H400 V250 H0 Z" fill="#b59a7a"/><path d="M0 178 H400" stroke="#8e7558" stroke-width="2"/>
      <g><rect x="206" y="98" width="62" height="80" fill="#8a6e58"/><rect x="211" y="103" width="52" height="40" fill="#f1dcae"/><rect x="196" y="82" width="82" height="14" rx="2" fill="#fbfaf6"/>${fmT(237, 92.4, 'Wee클래스', { s: 7.6, w: 800 })}<circle cx="260" cy="142" r="2" fill="#d6cdb8"/></g>
      <path d="M211 178 L263 178 L300 250 L180 250 Z" fill="#f1dcae" opacity="${fmF(.18 + .12 * Math.min(1, ph * 2))}"/>`;
    const w = PV.ease(Math.min(1, ph * 1.3)), x = 50 + w * 100;
    const walk = w < .99, pose = walk ? PV.walkPose(t * 6, false) : 'stand';
    who = fmP(pose, { x, y: 236, scale: .8, ...LPV.me }) + fmP(walk ? PV.walkPose(t * 6 + 2, false) : 'idle', { x: x + 34, y: 238, scale: .8, ...LPV.do }) + (w > .95 ? fmP('idle', { x: 246, y: 178, scale: .62, flip: true, ...LPV.wee }) : '');
    fx = walk ? fmTag(x + 10, 64, '같이 가자. 내가 옆에 있을게', { s: 7.2, tx: x + 4, ty: 90 }) : fmTag(196, 50, '어서 와, 이야기 들을게', { s: 7.2, c: '#2f4f6b', tx: 242, ty: 66 });
  } else {
    const b = Math.min(1, .2 + ph * .9);
    bg = `<rect width="400" height="250" fill="#463f48"/><rect x="0" y="0" width="400" height="190" fill="#514a54"/><rect x="200" y="30" width="96" height="74" rx="2" fill="#5a4a3c"/><rect x="204" y="34" width="88" height="66" fill="#27304a"/><path d="M248 34 V100 M204 67 H292" stroke="#5a4a3c" stroke-width="3"/>
      <path d="M0 190 H400 V250 H0 Z" fill="#5c5046"/>${fmDesk(60, 220, 178)}`;
    const L = 170, r = 30 + b * 60;
    fx = `<radialGradient id="lpzl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a8" stop-opacity="${fmF(.25 + b * .4)}"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient><ellipse cx="${L}" cy="150" rx="${fmF(r * 1.3)}" ry="${fmF(r)}" fill="url(#lpzl)"/>`
      + lpLantern(L, 178, b) + `<g transform="translate(92 118)"><rect width="64" height="50" rx="2" fill="#fbfaf6"/>${['잘 자기', '이야기하기', '걷기'].map((l, i) => `<g>${fmT(8, 14 + i * 13, l, { s: 6.4, a: 'start', c: '#3a3f46' })}${ph > .25 + i * .2 ? `<path d="M50 ${10 + i * 13} l2.6 2.6 l5 -5" stroke="#2f6b47" stroke-width="1.4" fill="none"/>` : ''}</g>`).join('')}</g>`;
    who = fmP(lpSit({ head: 10 - b * 10, nh: [46, -80], chair: true }), { x: 118, y: 236, scale: .82, ...LPV.me });
  }
  return { bg, who, fx, cons };
}
// 마음 배터리 등불: 아래 가운데 (x, y), b 는 0~1
function lpLantern(x, y, b) {
  const c = b >= .8 ? '#f5d27e' : b >= .45 ? '#e9b96a' : '#c98a52';
  return `<g transform="translate(${fmF(x)} ${fmF(y)})"><ellipse cx="0" cy="0" rx="14" ry="2.6" fill="#000" opacity=".2"/><rect x="-11" y="-4" width="22" height="4" rx="1" fill="#3f3a36"/><path d="M-9 -4 V-34 H9 V-4 Z" fill="#2f2b28" opacity=".6"/>
    <rect x="-7" y="${fmF(-4 - 28 * b)}" width="14" height="${fmF(28 * b)}" fill="${c}"/><path d="M-9 -4 V-34 H9 V-4 Z M0 -34 V-4" fill="none" stroke="#3f3a36" stroke-width="1.6"/><path d="M-11 -34 H11 L6 -40 H-6 Z" fill="#3f3a36"/><path d="M-4 -40 Q0 -48 4 -40" stroke="#3f3a36" stroke-width="1.6" fill="none"/></g>`;
}
if (typeof HERO === 'object') HERO.life = cover => {
  if (!cover || typeof PV !== 'object' || !HERO.mount) return;
  const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="밤하늘에 꺼져 있던 마음 별자리 네 개가 차례로 켜져요. 언덕에서 신호를 알아채고, 벤치에서 끝까지 듣고, 믿을 어른에게 함께 가고, 내 마음 배터리를 채워요">
    <g class="sky">${lpSkyBg('lph')}</g><g class="st"></g><g class="con"></g><g class="bg"></g><g class="fx"></g><g class="who"></g><g class="lab"></g></svg>`;
  let bz = -1;
  HERO.mount(cover, { svg, title: '마음 별자리 밤', sub: '보고, 끝까지 듣고, 믿을 어른에게 함께 가고, 나도 돌보며 꺼진 별자리를 다시 밝혀요', period: 24, still: .3, tick(s, k) {
    const zi = Math.min(3, Math.floor(k * 4)), ph = (k * 4) % 1, t = k * 24, Z = lpZone(zi, ph, t);
    s.querySelector('.st').innerHTML = zi < 3 && zi !== 2 ? lpStars(t) : '';
    s.querySelector('.con').innerHTML = zi === 2 || zi === 3 ? '' : Z.cons;
    if (zi !== bz || zi >= 2) { bz = zi; s.querySelector('.bg').innerHTML = Z.bg; }
    s.querySelector('.fx').innerHTML = Z.fx; s.querySelector('.who').innerHTML = Z.who;
    s.querySelector('.lab').innerHTML = LP_Z.map(([nn, tt], i) => { const on = i === zi, dn = i < zi; return `<g transform="translate(292 ${52 + i * 40})" opacity="${on ? 1 : .55}"><rect width="100" height="32" rx="6" fill="${on ? '#1b1d22' : '#fbfaf7'}"/>${lpStar(12, 16, 4.6, on || dn ? LP_WARM : '#aeb6c7')}${fmT(22, 14, nn, { s: 8, c: on ? '#fff' : '#23262c', w: 800, a: 'start' })}${fmT(22, 26, tt, { s: 6.2, c: on ? '#d8dbe0' : '#6b6f76', a: 'start' })}</g>`; }).join('');
  } });
};
function lpQuestPro(id) {
  const zi = { q1: 0, q2: 1, q3: 2, q4: 3 }[id] || 0, Z = lpZone(zi, .9, 1.2);
  const lab = ['밤 언덕 벤치에서 도윤이와 마음 신호 별자리를 올려다봐요', '벤치에서 도윤이가 천천히 말하고, 나는 끝까지 들어요', '도윤이와 함께 Wee클래스로 걸어가요', '내 방에서 마음 배터리 등불을 채워요'][zi];
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${lab}">${lpSkyBg('lpq' + zi)}${zi < 2 ? lpStars(1.2) + Z.cons : ''}${Z.bg}${Z.fx}${Z.who}</svg>`;
}
if (typeof HALLS === 'object') { const H = HALLS.find(h => h.id === 'life'); if (H) H.questArtPro = id => lpQuestPro(id); }

// ---- 1-1. 신호 별 잇기: 밤 언덕 벤치에서 올려다본 하늘. 고른 신호 별이 별자리에 켜지고 선이 이어져요 ----
function lpStarsFrame(el, inner, left) {
  const g = 'lps';
  const F = gpFrame(el, `<g class="pv-world">${lpSkyBg(g)}<g class="lps-st"></g><g class="lps-con"></g>${lpHill()}${lpBench(118, 282, 222, .8, '#5e4a3a')}<g class="lps-who"></g><g class="lps-fx"></g></g>`, left, 'lps-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '밤 언덕 벤치에 나와 도윤이가 앉아 하늘을 올려다봐요. 고른 마음 신호 별이 별자리에 하나씩 켜져요');
  const P = gpPanel(F, inner.replace('el-fit lfq-stars', 'lfq-stars lps-pn'), 'lps-box');
  fmHide(P.querySelector('.lfq-cons'));
  const C = [...P.querySelectorAll('.lfq-con')].map((b, k) => ({ b, n: b.querySelectorAll('.lfq-cs').length, name: b.querySelector('b').textContent, x: [82, 200, 318][k], y: [54, 40, 58][k] }));
  let onN = C.map(() => 0), fly = null, pulse = C.map(() => 0);
  const M = { x: 250, y: 222, s: .8, flip: true }, D = { x: 150, y: 222, s: .8 };
  new MutationObserver(() => {
    C.forEach((c, k) => { const n = c.b.querySelectorAll('.lfq-cs.on').length; if (n > onN[k]) { const [tx, ty] = lpConPts(c.x, c.y, c.n)[n - 1]; fly = { k, tx, ty, t0: 0, n }; } });
  }).observe(P, { subtree: true, attributes: true, attributeFilter: ['class'] });
  let point = 0, lastT = null;
  fmLive(svg, (t, dt) => {
    $('.lps-st').innerHTML = lpStars(t);
    pulse = pulse.map(p => Math.max(0, p - dt * .6));
    $('.lps-con').innerHTML = C.map((c, k) => {
      const now = c.b.classList.contains('now'), lit = c.b.classList.contains('lit');
      return lpCon(c.x, c.y, c.n, onN[k], LP_WARM, pulse[k]) + `<g opacity="${lit || now ? 1 : .6}"><rect x="${c.x - 34}" y="${c.y + 18}" width="68" height="15" rx="3" fill="${now ? '#fbfaf7' : lit ? '#3c3a2e' : '#333a4e'}" opacity="${now ? 1 : .9}"/>${fmT(c.x, c.y + 28.6, c.name, { s: 7, w: 800, c: now ? '#23262c' : lit ? LP_WARM : '#c4cad6' })}</g>`;
    }).join('');
    point = Math.max(0, point - dt);
    const lit = C.filter(c => c.b.classList.contains('lit')).length;
    let f = '';
    if (fly) {
      const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / 1.1), e = PV.ease(p), sx = M.x - 30, sy = M.y - 128;
      const x = sx + (fly.tx - sx) * e, y = sy + (fly.ty - sy) * e - Math.sin(p * Math.PI) * 18;
      f = `<circle cx="${fmF(x)}" cy="${fmF(y)}" r="5" fill="${LP_WARM}" opacity=".25"/><circle cx="${fmF(x)}" cy="${fmF(y)}" r="2" fill="#fff3c4"/>`;
      point = 1;
      if (p >= 1) { onN[fly.k] = fly.n; pulse[fly.k] = 1; fly = null; }
    }
    $('.lps-fx').innerHTML = f;
    if (fly) lastT = [fly.tx, fly.ty];
    const mp = point > 0 && lastT ? lpPoint(M, lastT[0], lastT[1]) : lpSit({ head: -22, tilt: 0 });
    $('.lps-who').innerHTML = fmP(lpSit({ head: Math.max(-26, 20 - lit * 16), tilt: Math.max(0, 8 - lit * 3) }), { x: D.x, y: D.y, scale: D.s, ...LPV.do }) + fmP(mp, { x: M.x, y: M.y, scale: M.s, flip: true, ...LPV.me });
  });
  return F;
}

// ---- 1-2. 자리 돋보기: 오후 교실. 도윤이 자리 곳곳의 마음 신호를 찾아요 ----
function lpHuntArt(E) {
  const dx = PV.floorX(.52, .3), dy = PV.floorY(.3), ds = PV.scaleAt(.3), top = dy - 62 * ds;
  const nx = PV.floorX(.2, .42), ny = PV.floorY(.42), ns = PV.scaleAt(.42), ntop = ny - 62 * ns;
  const bg = `${PV.room({ board: false, cab: false, window: true })}${PV.desk(.2, .42)}${PV.desk(.52, .3)}`;
  const O = [
    { id: 'fig', x: dx - 20, y: top - 60, w: 80, h: 64, label: '엎드린 도윤이', art: fmTag(dx + 20, top - 92, '수업 내내 엎드려 있음, "요즘 잠을 못 자"', { s: 6.6, tx: dx + 26, ty: top - 70 }) },
    { id: 'give', x: nx - 42, y: ntop - 40, w: 84, h: 44, label: '친구들에게 나눠 주는 물건', art: `<g><rect x="${fmF(nx - 34)}" y="${fmF(ntop - 20)}" width="30" height="20" rx="1.5" fill="#b58a5e"/><path d="M${fmF(nx - 34)} ${fmF(ntop - 20)} l6 -6 h18 l6 6" fill="#c9a071"/><rect x="${fmF(nx - 28)}" y="${fmF(ntop - 30)}" width="9" height="12" rx="1" fill="#6f8196"/><circle cx="${fmF(nx - 12)}" cy="${fmF(ntop - 26)}" r="5" fill="#d9b24a"/><rect x="${fmF(nx + 2)}" y="${fmF(ntop - 16)}" width="22" height="15" rx="2" fill="#8a9e8c"/><path d="M${fmF(nx + 5)} ${fmF(ntop - 12)} h16" stroke="#fff" stroke-opacity=".6"/>${fmTag(nx - 4, ntop - 52, '"이거 다 가져"', { s: 7, tx: nx - 14, ty: ntop - 36 })}</g>` },
    { id: 'sns', x: 12, y: 150, w: 104, h: 86, label: '도윤이 SNS 글', art: `<g><path d="M0 236 L128 228 L150 250 H0 Z" fill="#b89672"/><g transform="translate(20 158) rotate(-4)"><rect x="2" y="3" width="90" height="70" rx="8" fill="#000" opacity=".18"/><rect width="90" height="70" rx="8" fill="#22262c"/><rect x="4" y="5" width="82" height="60" rx="4" fill="#f4f6f8"/>${fmT(10, 17, '도윤 · 새벽 3:12', { s: 5.6, c: '#6b7280', a: 'start' })}${(E ? ['요즘 너무 힘들어', '아무도 몰라 줘'] : ['그냥 다 사라지고', '싶다']).map((l, i) => fmT(10, 32 + i * 12, l, { s: 7.6, w: 700, a: 'start' })).join('')}${fmT(10, 59, '♡ 0  댓글 0', { s: 5.2, c: '#9aa3ad', a: 'start' })}</g></g>` },
    { id: 'alone', x: 312, y: 150, w: 82, h: 66, label: '혼자 남긴 식판', art: `<g><rect x="322" y="192" width="64" height="5" rx="1.5" fill="#a07e5e"/><path d="M328 197 V228 M380 197 V228" stroke="#7d848d" stroke-width="2.6"/><rect x="326" y="180" width="56" height="12" rx="3" fill="#b9c1c8"/><ellipse cx="340" cy="183" rx="8" ry="3.4" fill="#f4f1ea"/><rect x="352" y="181" width="12" height="6" rx="1.5" fill="#c97b5b"/><rect x="367" y="181" width="11" height="6" rx="1.5" fill="#7fa36a"/>${fmTag(354, 154, '점심 거의 안 먹고 혼자', { s: 6.8, tx: 356, ty: 172 })}</g>` },
    { id: 'goodbye', x: dx - 60, y: top + 8, w: 62, h: 40, label: '책상 속 메모', art: `<g transform="rotate(-5 ${fmF(dx - 30)} ${fmF(top + 26)})"><rect x="${fmF(dx - 58)}" y="${fmF(top + 11)}" width="58" height="32" fill="#000" opacity=".12"/><rect x="${fmF(dx - 60)}" y="${fmF(top + 9)}" width="58" height="32" fill="#f4e7b8"/>${(E ? ['나는 쓸모없어', '다 귀찮아'] : ['그동안 고마웠어', '다들 잘 지내']).map((l, i) => fmT(dx - 31, top + 22 + i * 12, l, { s: 6.4, w: 700, c: '#5a4632' })).join('')}</g>` },
    { id: 'poster', x: 108, y: 56, w: 62, h: 52, label: '반 시간표', art: `<g><rect x="110" y="58" width="58" height="48" fill="#fbfaf6"/><circle cx="139" cy="61" r="2" fill="#5b6270"/>${fmT(139, 72, '2학년 시간표', { s: 6, w: 800 })}${fmT(116, 85, '월 국어 수학', { s: 5.2, a: 'start', c: '#3b3f46' })}${fmT(116, 96, '화 체육 과학', { s: 5.2, a: 'start', c: '#3b3f46' })}</g>` },
    { id: 'plant', x: 270, y: 116, w: 34, h: 54, label: '화분', art: `<g><path d="M278 168 h18 l-3 -16 h-12 Z" fill="#b9744a"/><path d="M287 152 C279 140 276 132 281 124 C287 132 289 142 287 152 M287 152 C293 142 298 136 302 134 C300 144 294 150 287 152" fill="#6f8f64"/></g>` },
    { id: 'bag', x: nx + 34, y: ny - 44, w: 30, h: 44, label: '가방', art: `<g><rect x="${fmF(nx + 38)}" y="${fmF(ny - 36)}" width="24" height="32" rx="6" fill="#4f6a86"/><path d="M${fmF(nx + 42)} ${fmF(ny - 36)} q8 -10 16 0" stroke="#3b5068" stroke-width="2.4" fill="none"/><rect x="${fmF(nx + 42)} " y="${fmF(ny - 22)}" width="16" height="9" rx="2" fill="#3b5068"/></g>` },
  ];
  const doyun = fmP({ hip: [0, -48], tilt: 52, head: 30, nf: [40, -4], ff: [36, -4], nh: [48, -56], fh: [42, -58], chair: true }, { x: dx + 46, y: dy - 4, scale: ds * .9, flip: true, ...LPV.do });
  const kid = fmP(lpSit({ chair: true, head: -4 }), { x: nx - 56, y: ny - 4, scale: ns * .9, ...FMV.kids[1] });
  const art = bg + O.filter(o => ['poster', 'plant'].includes(o.id)).map(o => o.art).join('') + kid + O.find(o => o.id === 'give').art + O.find(o => o.id === 'bag').art + doyun
    + O.filter(o => ['fig', 'goodbye', 'alone', 'sns'].includes(o.id)).map(o => o.art).join('');
  return { art, O };
}
function lpHuntRound(E) {
  const P = lpHuntArt(E), V0 = 10, VW = 380;
  const scene = `<svg viewBox="${V0} 0 ${VW} 250" class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice" role="img" aria-label="오후 교실. 도윤이가 책상에 엎드려 있고, 자리 곳곳에 마음 신호가 있어요">${P.art}</svg>`.replace(/<text /g, '<text data-fit="1" ');
  const spots = P.O.map(o => ({ id: o.id, x: +((o.x - V0) / VW * 100).toFixed(2), y: +(o.y / 2.5).toFixed(2), w: +(o.w / VW * 100).toFixed(2), h: +(o.h / 2.5).toFixed(2), label: o.label }));
  return { scene, spots };
}

// ---- 2-1. 기다려 듣기: 해 질 녘 운동장 벤치. 도윤이 말이 말풍선에 한 마디씩 나오고, 말이 멈추면 도윤이가 나를 봐요 ----
function lpWaitFrame(el, inner, left) {
  const g = 'lpw';
  const F = gpFrame(el, `<g class="pv-world">${lpYard(g)}<g class="lpw-st"></g>${lpBench(120, 280, 232, .82)}<g class="lpw-who"></g><g class="lpw-fx"></g></g>`, left, 'lpw-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '해 질 녘 운동장 벤치. 도윤이가 천천히 말하고, 나는 옆에 앉아 말이 끝날 때까지 기다려요');
  const P = gpPanel(F, inner.replace('el-fit lfq-wait', 'lfq-wait lpw-pn'), 'lpw-box');
  const wb = P.querySelector('#wb'), wc = P.querySelector('#wc'), er = P.querySelector('#er');
  let shake = 0, lastCut = false, ear = 0;
  new MutationObserver(() => { const c = wb.classList.contains('cut'); if (c && !lastCut) shake = 1; lastCut = c; }).observe(wb, { attributes: true, attributeFilter: ['class'] });
  const M = { x: 148, y: 232, s: .82 }, D = { x: 256, y: 232, s: .82 };
  fmLive(svg, (t, dt) => {
    $('.lpw-st').innerHTML = lpStars(t, { dusk: 1 });
    const m = /scaleX\(([\d.]+)\)/.exec(er.style.transform || ''), tgt = m ? +m[1] : 0; ear += (tgt - ear) * Math.min(1, dt * 2);
    shake = Math.max(0, shake - dt * 1.6);
    const go = wc.classList.contains('go'), speak = wc.classList.contains('wait'), done = wb.classList.contains('done');
    const mx = M.x + ear * 22;
    const dHead = shake > 0 ? 30 : go ? 0 : speak ? 14 : 22;
    $('.lpw-who').innerHTML = fmP(lpSit({ head: go ? 2 : 10, tilt: 4 + ear * 4 }), { x: mx, y: M.y, scale: M.s, ...LPV.me })
      + fmP(lpSit({ head: dHead, tilt: shake > 0 ? 12 : 6 }), { x: D.x, y: D.y, scale: D.s, flip: true, ...LPV.do });
    const txt = (wb.textContent || '').trim(), dxs = shake > 0 ? Math.sin(t * 40) * 3 * shake : 0;
    let f = txt ? fmTag(D.x + dxs, D.y - 178 * D.s - 20, txt, { s: 7.8, c: '#2b2f36', tx: D.x - 2, ty: D.y - 170 * D.s }) : '';
    if (go) f += `<g transform="translate(${fmF(mx + 8)} ${fmF(M.y - 150)})"><circle r="${fmF(8 + Math.sin(t * 3) * 1.2)}" fill="${LP_WARM}" opacity=".22"/>${fmT(0, 3, '…', { s: 9, w: 800, c: '#fbfaf7' })}</g>`;
    f += `<g transform="translate(${fmF(mx - 30)} ${fmF(M.y + 6)})"><rect width="64" height="8" rx="4" fill="#2b2f36" opacity=".55"/><rect x="1.5" y="1.5" width="${fmF(61 * ear)}" height="5" rx="2.5" fill="#8fc59a"/></g>`;
    $('.lpw-fx').innerHTML = f;
  });
  return F;
}

// ---- 2-2. 벤치 대화: 점심시간 벤치. 대답이 닿을수록 내가 곁으로 다가가고, 학교 벽의 문이 조금씩 열려요 ----
function lpListenFrame(el, inner, left) {
  const g = 'lpl';
  const F = gpFrame(el, `<g class="pv-world">${lpYard(g, { day: 1, door: 1 })}${lpBench(114, 286, 234, .82, '#8a6a4e')}<g class="lpl-who"></g><g class="lpl-fx"></g></g>`, left, 'lpl-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '점심시간 운동장 벤치. 도윤이가 혼자 앉아 있고, 내 대답이 닿을수록 곁으로 다가가요. 뒤쪽 학교 벽의 마음의 문이 조금씩 열려요');
  const P = gpPanel(F, inner.replace('el-fit lf-bench', 'lf-bench lpl-pn'), 'lpl-box');
  const dr = P.querySelector('#dr'), bb = P.querySelector('#bb');
  let open = 0, last = '', react = 0, lastRes = '';
  const M = { x: 132, y: 234, s: .82 }, D = { x: 262, y: 234, s: .82 };
  fmLive(svg, (t, dt) => {
    const o = +(dr.style.getPropertyValue('--open') || 0); open += (o - open) * Math.min(1, dt * 1.4);
    const res = [...P.querySelectorAll('.lf-opt.right, .lf-opt.miss')].map(b => b.className).join();
    if (res !== lastRes) { lastRes = res; if (res) react = P.querySelector('.lf-opt.right') ? 1 : -1; }
    if (!P.querySelector('.lf-opt.right, .lf-opt.miss')) react = 0;
    const dw = 40 * open;
    svg.querySelector('.lp-door').innerHTML = `<rect x="196" y="112" width="30" height="48" fill="#6e5846"/><rect x="199" y="115" width="24" height="45" fill="#f4e2b8" opacity="${fmF(.25 + open * .7)}"/><path d="M199 115 L${fmF(199 + 24 - dw * .55)} ${fmF(115 + dw * .08)} V${fmF(160 - dw * .06)} L199 160 Z" fill="#8a6e58"/><rect x="188" y="100" width="46" height="10" rx="2" fill="#fbfaf6"/>${fmT(211, 107.6, '마음의 문', { s: 5.8, w: 800 })}`;
    const mx = M.x + open * 44;
    $('.lpl-who').innerHTML = fmP(lpSit({ head: react < 0 ? 16 : 6, tilt: 4 + open * 4 }), { x: mx, y: M.y, scale: M.s, ...LPV.me })
      + fmP(lpSit({ head: Math.max(0, 26 - open * 26) + (react < 0 ? 8 : 0), tilt: 10 - open * 6 }), { x: D.x, y: D.y, scale: D.s, flip: react < 0 && open < .3 ? false : true, ...LPV.do });
    const txt = (bb.textContent || '').trim();
    $('.lpl-fx').innerHTML = txt ? fmTag(D.x, D.y - 178 * D.s - 20, txt, { s: 7.8, c: '#2b2f36', tx: D.x - 2, ty: D.y - 170 * D.s }) : '';
  });
  return F;
}

// ---- 2-3. 힘이 되는 말: 저녁 운동장. 보낸 좋은 말만큼 벤치 위 줄에 작은 등이 켜지고, 도윤이가 고개를 들어요 ----
function lpPopDeco() {
  return `<svg class="pr-deco lp-prd" viewBox="0 0 400 250" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="pv-world">${lpYard('lpp')}<g class="lpp-st"></g>
    <path d="M40 150 Q200 176 360 150" stroke="#4b3a2c" stroke-width="1.2" fill="none"/><g class="lpp-lamp"></g>${lpBench(150, 250, 238, .62)}<g class="lpp-who"></g></g></svg>`;
}
function lpPopLive(el) {
  const svg = el.querySelector('.lp-prd'), pf = el.querySelector('#pf');
  if (!svg || !pf) return;
  let got = 0;
  new MutationObserver(() => { got = Math.max(got, +(el.querySelector('#p1') || {}).textContent || 0); }).observe(el.querySelector('#p1') || pf, { childList: true, characterData: true, subtree: true });
  const lampX = k => 56 + k * 48, lampY = x => 150 + Math.sin((x - 40) / 320 * Math.PI) * 13;
  let shown = 0;
  fmLive(svg, (t, dt) => {
    shown += (got - shown) * Math.min(1, dt * 2);
    svg.querySelector('.lpp-st').innerHTML = lpStars(t, { dusk: 1 });
    svg.querySelector('.lpp-lamp').innerHTML = Array.from({ length: 7 }, (_, k) => { const x = lampX(k), y = lampY(x) + 4, on = Math.min(1, Math.max(0, shown - k)); return `<g><path d="M${x} ${fmF(y - 4)} V${fmF(y)}" stroke="#4b3a2c"/>${on > .05 ? `<circle cx="${x}" cy="${fmF(y + 5)}" r="${fmF(6 * on)}" fill="${LP_WARM}" opacity=".3"/>` : ''}<circle cx="${x}" cy="${fmF(y + 5)}" r="3.4" fill="${on > .5 ? '#f5d27e' : '#6a6470'}"/></g>`; }).join('');
    const up = Math.min(1, shown / 5);
    svg.querySelector('.lpp-who').innerHTML = fmP(lpSit({ head: 6 }), { x: 166, y: 238, scale: .62, ...LPV.me }) + fmP(lpSit({ head: 26 - up * 28, tilt: 10 - up * 6 }), { x: 236, y: 238, scale: .62, flip: true, ...LPV.do });
  });
}

// ---- 3-1. 도움 지도: 해 질 녘 동네를 비스듬히 본 지도. 도움 카드를 놓은 곳에 불이 켜지고 이름표가 꽂혀요 ----
const LP_PLACE = {
  now: { x: 62, y: 150, n: '지금 위험', kind: 'booth' }, class: { x: 150, y: 104, n: '우리 반 교실', kind: 'school' }, wee: { x: 234, y: 112, n: '학교 상담실', kind: 'wee' },
  home: { x: 326, y: 140, n: '우리 집', kind: 'house' }, night: { x: 246, y: 196, n: '밤, 내 방', kind: 'night' }, me: { x: 120, y: 204, n: '나의 고민', kind: 'bench' },
};
function lpPlace(p, on, lab, t) {
  const W = on ? LP_WARM : '#5d6275', x = p.x, y = p.y;
  let s = '';
  if (p.kind === 'booth') s = `<rect x="${x - 10}" y="${y - 40}" width="20" height="40" rx="2" fill="#6b7f96"/><rect x="${x - 6}" y="${y - 34}" width="12" height="16" fill="${on ? '#f4e2b8' : '#a9bccd'}"/><rect x="${x - 12}" y="${y - 46}" width="24" height="7" rx="1.5" fill="#a33a2e"/>`;
  if (p.kind === 'school') s = fmBldg(x - 40, y, 70, 44, { d: 10, cols: 3, rows: 1, ww: 12, wh: 10, wy: 10, night: true, seed: on ? 0 : 3, wall: '#8d8590', side: '#6f6872' }).replace(/#3c4253/g, on ? '#f1cf7e' : '#3c4253') + `<rect x="${x - 10}" y="${y - 14}" width="12" height="14" fill="#5a4a3c"/>`;
  if (p.kind === 'wee') s = fmBldg(x - 26, y, 44, 34, { d: 8, night: true, wall: '#8a8290', side: '#6b6470' }) + `<rect x="${x - 10}" y="${y - 24}" width="14" height="24" fill="#6e5846"/><rect x="${x - 8}" y="${y - 22}" width="10" height="11" fill="${on ? '#f4e2b8' : '#4a4e5e'}"/>`;
  if (p.kind === 'house') s = fmBldg(x - 24, y, 44, 30, { d: 8, roof: 'gable', roofC: '#6a4e42', night: true, wall: '#8e8379', side: '#70665e' }) + `<rect x="${x - 14}" y="${y - 22}" width="12" height="10" fill="${on ? '#f1cf7e' : '#3c4253'}"/><rect x="${x + 4}" y="${y - 22}" width="12" height="10" fill="${on ? '#f1cf7e' : '#3c4253'}"/>`;
  if (p.kind === 'night') s = fmBldg(x - 22, y, 40, 30, { d: 8, night: true, wall: '#7c7488', side: '#5e586a' }) + `<rect x="${x - 12}" y="${y - 22}" width="14" height="12" fill="${on ? '#f1cf7e' : '#3c4253'}"/><circle cx="${x + 20}" cy="${y - 46}" r="6" fill="#efe9c8"/><circle cx="${x + 23}" cy="${y - 48}" r="5.4" fill="#3a4460"/>`;
  if (p.kind === 'bench') s = lpBench(x - 18, x + 18, y, .4, '#6b5240');
  const glow = on ? `<ellipse cx="${x}" cy="${y - 20}" rx="${fmF(30 + Math.sin(t * 1.5) * 2)}" ry="26" fill="${LP_WARM}" opacity=".13"/>` : '';
  const pin = on ? `<g transform="translate(${x} ${y - 64})">${lpStar(0, 0, 5, LP_WARM)}<rect x="-30" y="6" width="60" height="14" rx="3" fill="#fbfaf7"/>${fmT(0, 16, lab, { s: 7, w: 800 })}</g>` : `<g transform="translate(${x} ${y + 10})" opacity=".85"><rect x="-28" y="0" width="56" height="12" rx="3" fill="#2b3142"/>${fmT(0, 8.6, p.n, { s: 6, c: '#c4cad6', w: 700 })}</g>`;
  return `<g>${glow}${s}${pin}</g>`;
}
function lpMapFrame(el, inner, left) {
  const g = 'lpm';
  const F = gpFrame(el, `<g class="pv-world">${lpSkyBg(g, { h: 90, mx: 360, my: 26 })}<g class="lpm-st"></g>
      <path d="M0 70 H400 V250 H0 Z" fill="#3e4a44"/><path d="M0 70 Q200 60 400 70" stroke="#2f3a35" stroke-width="2" fill="none"/>
      <path d="M-10 176 Q120 150 200 164 T410 150" stroke="#6f6a62" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M-10 176 Q120 150 200 164 T410 150" stroke="#8a857c" stroke-width="1" stroke-dasharray="6 6" fill="none"/>
      <path d="M180 250 Q196 190 200 164 Q206 120 190 80" stroke="#6f6a62" stroke-width="12" fill="none" stroke-linecap="round"/>
      ${[[30, 96], [100, 82], [286, 88], [372, 100], [180, 232], [360, 216]].map(([x, y]) => `<g><ellipse cx="${x}" cy="${y}" rx="11" ry="9" fill="#4c5e50"/><ellipse cx="${x - 3}" cy="${y - 3}" rx="6" ry="5" fill="#5a6d5d"/></g>`).join('')}
      <g class="lpm-pl"></g><g class="lpm-who"></g></g>`, left, 'lpm-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '해 질 녘 동네 지도. 교실, 상담실, 집, 밤의 내 방, 긴급 전화 칸이 있어요. 도움 카드를 놓으면 그곳에 불이 켜져요');
  const P = gpPanel(F, inner.replace('el-fit lfq-map', 'lfq-map lpm-pn'), 'lpm-box');
  const S = [...P.querySelectorAll('.lfq-slot')].map(b => ({ b, id: b.dataset.s }));
  let walk = null;
  const M = PV.actor({ x: 200, y: 246, s: .5, pose: 'idle', look: LPV.me });
  new MutationObserver(() => { S.forEach(s => { if (s.b.classList.contains('ok') && !s.seen) { s.seen = 1; const p = LP_PLACE[s.id] || LP_PLACE.me; Object.assign(M, { gx: p.x + 16, gy: Math.min(246, p.y + 30), sp: 70, then: m => { m.pose = PV.reachTo('stand', m, p.x, p.y - 20); later(svg, 900, () => { m.pose = 'idle'; }); } }); } }); }).observe(P, { subtree: true, attributes: true, attributeFilter: ['class'] });
  fmLive(svg, (t, dt) => {
    $('.lpm-st').innerHTML = lpStars(t).replace(/cy="(\d+)"/g, (a, y) => +y > 80 ? 'cy="-9"' : a);
    $('.lpm-pl').innerHTML = S.map(s => { const p = LP_PLACE[s.id] || LP_PLACE.me, on = s.b.classList.contains('ok'); return lpPlace(p, on, on ? s.b.querySelector('.lfq-sv').textContent : '', t); }).join('');
    PV.stepActor(M, dt);
    $('.lpm-who').innerHTML = PV.drawActor(M, t);
  });
  return F;
}

// ---- 3-2. 함께 가는 복도: 문을 고르면 그 문이 열리고, 나와 도윤이가 함께 걸어가요 ----
function lpLinkFrame(el, inner, left) {
  const g = 'lpk';
  const F = gpFrame(el, `<g class="pv-world"><defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ece6dc"/><stop offset="1" stop-color="#dcd3c5"/></linearGradient><linearGradient id="${g}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bda083"/><stop offset="1" stop-color="#a0825f"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${g}w)"/><rect y="0" width="400" height="22" fill="#f3efe8"/>${[70, 200, 330].map(x => `<rect x="${x - 24}" y="8" width="48" height="6" rx="2" fill="#fffaf0"/>`).join('')}
      <rect y="178" width="400" height="6" fill="#c7b9a4"/><path d="M0 184 H400 V250 H0 Z" fill="url(#${g}f)"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${i * 50} 184 L${i * 50 - 24} 250" stroke="#8e7358" stroke-opacity=".18"/>`).join('')}
      <g class="lpk-dr"></g><g class="lpk-who"></g><g class="lpk-fx"></g></g>`, left, 'lpk-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '학교 복도에 문 다섯 개가 있어요. 도움을 줄 어른이 있는 문을 고르면 문이 열리고, 나와 도윤이가 함께 걸어가요');
  const P = gpPanel(F, inner.replace('el-fit lf-hall', 'lf-hall lpk-pn'), 'lpk-box');
  const DR = [...P.querySelectorAll('.lf-dr')].map((b, k) => ({ b, id: b.dataset.d, n: b.querySelector('.lf-plate').textContent, x: 44 + k * 78, ang: 0 }));
  const WHO = { hr: LPV.hr, wee: LPV.wee, nurse: LPV.nurse };
  const me = PV.actor({ x: 40, y: 236, s: .8, pose: 'idle', look: LPV.me }), dy = PV.actor({ x: 0, y: 240, s: .8, pose: 'sad', look: LPV.do });
  let together = null, fx = null, seen = new Set();
  new MutationObserver(() => {
    if (together === null && !P.querySelector('#ak')) { together = !!P.querySelector('[data-w]') ? null : (P.dataset.tg === '1'); }
    DR.forEach(d => { if (d.b.classList.contains('open') && !seen.has(d.id)) { seen.add(d.id); const ok = d.b.classList.contains('right'); const tx = d.x + 30; Object.assign(me, { gx: tx, sp: 64 }); Object.assign(dy, { gx: tx - 30, sp: 64, pose: 'idle' }); fx = { d, ok, t0: 0 }; } });
  }).observe(P, { subtree: true, attributes: true, childList: true, attributeFilter: ['class'] });
  P.querySelectorAll('[data-w]').forEach(b => b.addEventListener('click', () => { P.dataset.tg = b.dataset.w; together = b.dataset.w === '1'; if (together) { dy.pose = 'idle'; fx = { say: '같이 가자. 내가 옆에 있을게', t0: 0 }; } else { fx = { say: '선생님께 혼자 가서 말해 봐', t0: 0, bad: 1 }; } }, true));
  fmLive(svg, (t, dt) => {
    DR.forEach(d => { const open = d.b.classList.contains('open'); d.ang += ((open ? 1 : 0) - d.ang) * Math.min(1, dt * 2); });
    $('.lpk-dr').innerHTML = DR.map(d => {
      const x = d.x, ok = d.b.classList.contains('right'), o = d.ang, w = 46;
      const inside = o > .05 ? (ok ? `<rect x="${x + 2}" y="82" width="${w - 4}" height="96" fill="#f4e2b8"/>${WHO[d.id] ? fmP('idle', { x: x + 26, y: 176, scale: .5, flip: true, ...WHO[d.id] }) : ''}` : d.id === 'chat' ? `<rect x="${x + 2}" y="82" width="${w - 4}" height="96" fill="#3a3f4a"/><g transform="translate(${x + 10} 100)"><rect width="26" height="42" rx="4" fill="#22262c"/><rect x="2" y="4" width="22" height="32" rx="2" fill="#dfe4ea"/>${[0, 1, 2].map(i => `<rect x="4" y="${7 + i * 9}" width="${12 + (i % 2) * 5}" height="6" rx="2" fill="#fff"/>`).join('')}</g>` : `<rect x="${x + 2}" y="82" width="${w - 4}" height="96" fill="#4a4d56"/>`) : '';
      const leaf = `<path d="M${x} 80 L${fmF(x + w - o * 30)} ${fmF(80 + o * 6)} V${fmF(178 - o * 4)} L${x} 178 Z" fill="${o > .5 && !ok ? '#8a8e96' : '#8a6e58'}"/><circle cx="${fmF(x + w - 6 - o * 28)}" cy="130" r="2" fill="#d6cdb8"/>`;
      return `<g><rect x="${x - 4}" y="76" width="${w + 8}" height="104" fill="#a58b72"/><rect x="${x}" y="80" width="${w}" height="98" fill="#2b2f36" opacity=".5"/>${inside}${leaf}<rect x="${x - 4}" y="60" width="${w + 8}" height="13" rx="2" fill="#fbfaf6"/>${fmT(x + w / 2, 69.6, d.n, { s: 6.6, w: 800 })}</g>`;
    }).join('');
    PV.stepActor(me, dt); PV.stepActor(dy, dt);
    if (together === false && me.gx != null) { me.gx = null; }
    $('.lpk-who').innerHTML = [dy, me].sort((a, b) => a.y - b.y).map(a => PV.drawActor(a, t)).join('');
    let f = '';
    if (fx) { const age = t - (fx.t0 || (fx.t0 = t)); if (fx.say) f = fmSay(me, fx.say, fx.bad ? '#8a5a0b' : undefined); else if (fx.d && age > .8 && fx.ok) f = fmTag(fx.d.x + 24, 40, '어서 와. 함께 이야기하자', { s: 7, c: '#2f4f6b', tx: fx.d.x + 26, ty: 56 }); if (age > 3) fx = null; }
    $('.lpk-fx').innerHTML = f;
  });
  return F;
}

// ---- 3-3. 곁에 있어 주기: 쉬는 시간 교실, 점심 벤치, 방과 후 상담실 앞과 저녁의 집이 차례로 흘러가요 ----
function lpTimeScene(fit) {
  fit.classList.add('pv-tm');
  fit.insertAdjacentHTML('afterbegin', `<svg class="tm-pv" viewBox="0 30 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="도윤이와 보내는 하루가 천천히 흘러가요" data-calm="1"><g class="pv-world"><g class="lpt-bg"></g><g class="lpt-act"></g><g class="lpt-fx"></g></g></svg>`);
  const svg = fit.querySelector('.tm-pv'), $ = s => svg.querySelector(s);
  const act = o => PV.actor(Object.assign({ s: .82, pose: 'idle' }, o));
  const clock = txt => `<g transform="translate(314 40)"><rect width="80" height="26" rx="3" fill="#fbfaf7" stroke="#d2cbbf" stroke-width=".8"/>${fmT(40, 17, txt, { s: 8, w: 800 })}</g>`;
  const home = `<defs><linearGradient id="lpth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2cfb4"/><stop offset="1" stop-color="#eddcc6"/></linearGradient></defs><rect width="400" height="250" fill="url(#lpth)"/><rect x="230" y="60" width="90" height="66" rx="2" fill="#8a6e58"/><rect x="234" y="64" width="82" height="58" fill="#4d5672"/><path d="M275 64 V122 M234 93 H316" stroke="#8a6e58" stroke-width="3"/>
    <path d="M0 196 H400 V250 H0 Z" fill="#b59877"/><rect x="40" y="170" width="150" height="8" rx="2" fill="#8a6a4e"/><path d="M50 178 V200 M180 178 V200" stroke="#6f523c" stroke-width="4"/>${fmLamp(340, 118, 'lpthl', 1)}`;
  const BG = {
    notice: PV.room({ cab: false, board: false, window: true }) + PV.desk(.76, .5),
    secret: lpYard('lptb', { day: 1 }) + lpBench(110, 290, 236, .82, '#8a6a4e'),
    adult: `${PV.room({ board: false, cab: false, lockers: true, door: false })}<rect x="236" y="70" width="58" height="98" fill="#8a6e58"/><rect x="240" y="74" width="50" height="40" fill="#f1dcae"/><circle cx="284" cy="126" r="2.2" fill="#d6cdb8"/><rect x="226" y="54" width="78" height="14" rx="2" fill="#fbfaf6"/>${fmT(265, 64.4, 'Wee클래스', { s: 8, w: 800 })}`,
  };
  let tag = '', A = {}, fx = null, segName = '', segId = '', P = {}, bgKey = '';
  const setBg = k => { if (k !== bgKey) { bgKey = k; $('.lpt-bg').innerHTML = k === 'home' ? home : (BG[k] || ''); } };
  const setup = t => {
    A = {}; fx = null; P = {}; bgKey = ''; setBg(t);
    if (t === 'notice') { A.do = act({ x: PV.floorX(.76, .5) + 30, y: PV.floorY(.5) - 6, s: PV.scaleAt(.5) * .88, flip: true, pose: { hip: [0, -48], tilt: 40, head: 30, nf: [40, -4], ff: [36, -4], nh: [44, -60], fh: [38, -62], chair: true }, look: LPV.do }); A.me = act({ x: 60, y: 244, look: LPV.me }); }
    if (t === 'secret') { A.do = act({ x: 262, y: 236, s: .82, flip: true, pose: lpSit({ head: 22, tilt: 10 }), look: LPV.do }); A.me = act({ x: 138, y: 236, s: .82, pose: lpSit({ head: 6 }), look: LPV.me }); }
    if (t === 'adult') { A.do = act({ x: 110, y: 240, s: .8, pose: 'sad', look: LPV.do }); A.me = act({ x: 60, y: 244, look: LPV.me }); }
  };
  fmLive(svg, (t, dt) => {
    const L = Object.values(A); L.forEach(a => PV.stepActor(a, dt));
    let extra = '';
    if (P.tel) extra += `<g transform="translate(150 100) rotate(-3)"><rect width="100" height="40" rx="4" fill="#fbfaf6" stroke="#d6cfc2"/>${fmT(50, 16, '109 · 24시간', { s: 8.6, w: 800, c: '#2f6b47' })}${fmT(50, 30, '문자도 109로', { s: 7, c: '#3a3f46' })}</g>`;
    if (segName) extra += clock(segName);
    $('.lpt-act').innerHTML = L.filter(a => !a.hide).sort((p, q) => p.y - q.y).map(a => PV.drawActor(a, t)).join('') + extra;
    $('.lpt-fx').innerHTML = fx ? fx(t) : '';
  });
  return {
    start(R) { tag = R.tag; segId = ''; segName = ''; setup(tag); },
    tick(p, s) {
      if (s.id === segId) return; segId = s.id; segName = byLv(s.t) || '';
      if (tag === 'notice' && s.id === 'bell') fx = () => fmNote('수업 종이 울렸어요', '#6b4f33');
      if (tag === 'adult' && s.id === 'eve') { setBg('home'); A = { me: act({ x: 90, y: 240, s: .82, look: LPV.me }) }; fx = () => fmNote('저녁, 집에 돌아왔어요', '#6b4f33'); }
      if (tag === 'adult' && s.id === 'next') fx = () => fmNote('다음 날이 되었어요', '#6b4f33');
    },
    step(k, id) {
      const me = A.me, d = A.do;
      if (tag === 'notice') {
        if (id === 'sit') Object.assign(me, { gx: PV.floorX(.76, .5) - 52, gy: PV.floorY(.5) - 4, sp: 80, then: m => { m.s = PV.scaleAt(.5) * .88; m.pose = lpSit({ chair: true, head: 8 }); } });
        if (id === 'ask') fx = () => lpSay(me, '걱정돼. 무슨 일 있어?');
        if (id === 'listen') { d.pose = lpSit({ chair: true, head: 14, tilt: 8 }); fx = () => lpSay(d, '요즘 잠이 잘 안 와…', '#5b6270'); later(svg, 1500, () => { fx = () => fmNote('도윤이가 마음을 조금씩 꺼냈어요'); }); }
      }
      if (tag === 'secret') {
        if (id === 'ask') { fx = () => lpSay(me, '말해 줘서 고마워'); later(svg, 1200, () => { d.pose = lpSit({ head: 10, tilt: 6 }); fx = () => lpSay(d, '응, 많이 힘들어', '#5b6270'); }); }
        if (id === 'nokeep') { fx = () => lpSay(me, '같이 선생님께 가자'); later(svg, 1300, () => { d.pose = lpSit({ head: 2, tilt: 4 }); fx = () => fmNote('도윤이가 망설이다 고개를 끄덕였어요'); }); }
      }
      if (tag === 'adult') {
        if (id === 'together') { fx = () => lpSay(me, '같이 가자'); Object.assign(d, { gx: 220, sp: 60, pose: 'idle' }); Object.assign(me, { gx: 190, sp: 60, then: () => { A.wee = act({ x: 266, y: 168, s: .62, flip: true, look: LPV.wee }); fx = () => lpSay(A.wee, '잘 왔어. 함께 도울게', '#2f4f6b'); } }); }
        if (id === 'tel') { P.tel = 1; fx = () => fmNote('도윤이가 번호를 저장했어요'); }
        if (id === 'me') { A.par = act({ x: 420, y: 238, s: .82, flip: true, look: LPV.par, gx: 170, sp: 60, then: m => { m.pose = 'idle'; fx = () => lpSay(m, '말해 줘서 고마워. 너도 잘했어', '#2f4f6b'); } }); A.me && (A.me.pose = 'stand'); }
      }
    },
  };
}

// ---- 4-1. 내 마음 배터리: 저녁, 내 방 책상. 계획표 칸에 쪽지가 붙고, 무거운 짐은 바구니로 내려놓고, 등불이 차올라요 ----
function lpCareFrame(el, inner, left) {
  const g = 'lpc';
  const F = gpFrame(el, `<g class="pv-world"><defs><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d6c0"/><stop offset="1" stop-color="#d8c6ad"/></linearGradient></defs>
      <rect width="400" height="250" fill="url(#${g}w)"/><g class="lpc-win"></g><path d="M0 196 H400 V250 H0 Z" fill="#a98a6a"/><path d="M0 196 H400" stroke="#8a6f55" stroke-width="2"/>
      <g class="lpc-plan"></g>${fmDesk(200, 372, 182)}<g class="lpc-lamp"></g><g class="lpc-bask"></g><g class="lpc-who"></g><g class="lpc-fly"></g></g>`, left, 'lpc-f');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '저녁, 내 방 책상. 벽 계획표에 나를 돌보는 일이 붙고, 무거운 짐은 바구니에 내려놓아요. 책상 위 마음 배터리 등불이 차올라요');
  const P = gpPanel(F, inner.replace('el-fit lfq-care', 'lfq-care lpc-pn'), 'lpc-box');
  fmHide(P.querySelector('.lfq-side'));
  const T = [...P.querySelectorAll('.lfq-tslot')].map((b, k) => ({ b, n: b.querySelector('b').textContent, x: 20 + k * 44 })), DROP = P.querySelector('.lfq-drop'), bt = P.querySelector('#bt');
  let cnt = T.map(() => 0), dropN = 0, fly = null, bat = .2;
  const col = (k, i) => [T[k].x + 4, 70 + i * 18];
  new MutationObserver(() => {
    T.forEach((s, k) => { const n = s.b.querySelectorAll('.lfq-tl i').length; if (n > cnt[k]) { fly = { k, i: n - 1, t0: 0 }; } });
    const dn = DROP.querySelectorAll('.lfq-tl i').length; if (dn > dropN) { fly = { drop: 1, i: dn - 1, t0: 0 }; }
  }).observe(P, { subtree: true, childList: true });
  const M = { x: 250, y: 236, s: .84 };
  fmLive(svg, (t, dt) => {
    const m = /scaleY\(([\d.]+)\)/.exec(bt.style.transform || ''); bat += ((m ? +m[1] : .2) - bat) * Math.min(1, dt * 1.6);
    $('.lpc-win').innerHTML = `<rect x="296" y="30" width="86" height="70" rx="2" fill="#8a6e58"/><rect x="300" y="34" width="78" height="62" fill="${bat > .6 ? '#3a4460' : '#c79f86'}"/>${bat > .6 ? `<circle cx="358" cy="50" r="6" fill="#efe9c8"/>${[0, 1, 2].map(i => `<circle cx="${312 + i * 16}" cy="${46 + (i % 2) * 14}" r=".9" fill="#eeeacb"/>`).join('')}` : `<circle cx="340" cy="86" r="12" fill="#f1c48e"/>`}<path d="M339 34 V96 M300 65 H378" stroke="#8a6e58" stroke-width="3"/>`;
    $('.lpc-plan').innerHTML = `<rect x="12" y="26" width="${T.length * 44 + 12}" height="132" rx="3" fill="#f7f3ea" stroke="#cfc4b2"/>` + T.map((s, k) => `<g>${k ? `<path d="M${s.x - 2} 30 V154" stroke="#e2d9ca"/>` : ''}${fmT(s.x + 20, 42, s.n, { s: 6.8, w: 800 })}${Array.from({ length: cnt[k] }, (_, i) => (fly && fly.k === k && fly.i === i) ? '' : lpNote(...col(k, i), i)).join('')}</g>`).join('');
    const r = 26 + bat * 56;
    $('.lpc-lamp').innerHTML = `<radialGradient id="${g}l" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe2a8" stop-opacity="${fmF(.2 + bat * .45)}"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient><ellipse cx="336" cy="156" rx="${fmF(r * 1.3)}" ry="${fmF(r)}" fill="url(#${g}l)"/>${lpLantern(336, 182, bat)}${fmT(336, 198, Math.round(bat * 100) + '%', { s: 7.4, w: 800, c: '#4a3524' })}`;
    $('.lpc-bask').innerHTML = `<g transform="translate(150 244)"><path d="M-24 -26 H24 L19 0 H-19 Z" fill="#a0825e"/><path d="M-24 -26 H24" stroke="#7d6346" stroke-width="3"/>${[-14, -4, 6, 16].map(x => `<path d="M${x} -24 L${x * .8} -2" stroke="#8a6d4d"/>`).join('')}${Array.from({ length: Math.min(4, dropN) }, (_, i) => `<rect x="${-14 + i * 7}" y="${-32 + (i % 2) * 3}" width="12" height="9" fill="#e8e2d6" transform="rotate(${(i % 2 ? 12 : -10)} ${-8 + i * 7} -28)"/>`).join('')}<rect x="-28" y="-44" width="56" height="12" rx="3" fill="#fbfaf7"/>${fmT(0, -35.4, '내려놓기', { s: 6.6, w: 800 })}</g>`;
    const sel = P.querySelector('.lfq-cc.sel');
    $('.lpc-who').innerHTML = fmP(lpSit({ chair: true, head: fly ? -8 : 10 - bat * 8, tilt: 6 - bat * 4, nh: sel || fly ? [10, -118] : [44, -70] }), { x: M.x, y: M.y, scale: M.s, flip: true, ...LPV.me });
    let f = '';
    if (fly) {
      const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / .9), e = PV.ease(p), sx = M.x - 10, sy = M.y - 100;
      const [tx, ty] = fly.drop ? [150, 222] : col(fly.k, fly.i);
      f = fly.drop ? `<rect x="${fmF(sx + (tx - sx) * e - 6)}" y="${fmF(sy + (ty - sy) * e - 5)}" width="12" height="9" fill="#e8e2d6" transform="rotate(${fmF(p * 90)} ${fmF(sx + (tx - sx) * e)} ${fmF(sy + (ty - sy) * e)})"/>` : lpNote(sx + (tx - sx) * e, sy + (ty - sy) * e - Math.sin(p * Math.PI) * 24, fly.i);
      if (p >= 1) { if (fly.drop) dropN++; else cnt[fly.k]++; fly = null; }
    }
    $('.lpc-fly').innerHTML = f;
  });
  return F;
}
const lpNote = (x, y, i) => `<g transform="translate(${fmF(x)} ${fmF(y)}) rotate(${(i % 2 ? 2 : -2)})"><rect width="32" height="14" rx="1" fill="${['#f4e7b8', '#d8e6cf', '#e4d9ea'][i % 3]}"/><path d="M5 5 h20 M5 9 h14" stroke="#6b6258" stroke-opacity=".5"/></g>`;

// ---- 4-2. 결정의 순간: 교실, 운동장 벤치, 상담실 앞, 밤의 내 방, 며칠 뒤 ----
function lpDcScene() {
  let svg = null, LP = null, S = null, last = 0;
  const room = night => `<defs><linearGradient id="lpdn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? '#3a4157' : '#e2cfb4'}"/><stop offset="1" stop-color="${night ? '#4a5168' : '#eddcc6'}"/></linearGradient></defs><rect width="400" height="250" fill="url(#lpdn)"/><rect x="246" y="40" width="90" height="70" rx="2" fill="#5a4a3c"/><rect x="250" y="44" width="82" height="62" fill="${night ? '#1c2540' : '#c79f86'}"/><path d="M291 44 V106 M250 75 H332" stroke="#5a4a3c" stroke-width="3"/>${night ? '<circle cx="312" cy="60" r="6" fill="#eeeacb"/>' : ''}
    <path d="M0 196 H400 V250 H0 Z" fill="${night ? '#5a4f45' : '#b59877'}"/><rect x="20" y="166" width="170" height="34" rx="6" fill="#56637a"/><rect x="20" y="152" width="44" height="22" rx="6" fill="#d8dce2"/><rect x="64" y="160" width="126" height="22" rx="6" fill="#6b7b93"/>${fmLamp(212, 120, 'lpdl', night ? 1 : .4)}<rect x="196" y="194" width="34" height="20" fill="#7a5f49"/>`;
  const BG = {
    n1: () => PV.room({ cab: false, window: true, board: false }) + PV.desk(.7, .45),
    n2: () => lpYard('lpd2', { day: 1 }) + lpBench(110, 290, 236, .82, '#8a6a4e'),
    n3: () => `${PV.room({ board: false, cab: false, lockers: true, door: false })}<rect x="236" y="70" width="58" height="98" fill="#8a6e58"/><rect x="240" y="74" width="50" height="40" fill="#f1dcae"/><circle cx="284" cy="126" r="2.2" fill="#d6cdb8"/><rect x="226" y="54" width="78" height="14" rx="2" fill="#fbfaf6"/>${fmT(265, 64.4, 'Wee클래스', { s: 8, w: 800 })}`,
    n4: () => room(1),
    n5: () => room(1) + `<rect width="400" height="250" fill="#0d0f12" opacity=".15"/>`,
  };
  const msg = txt => () => `<g transform="translate(172 84)"><rect width="168" height="34" rx="8" fill="#fff"/>${fmT(8, 13, '도윤 · 밤 11:00', { s: 6.4, c: '#6b7280', w: 700, a: 'start' })}${fmT(8, 27, txt, { s: 7.6, w: 700, a: 'start' })}<path d="M0 22 L-14 30 L10 28 Z" fill="#fff"/></g>`;
  const dx = PV.floorX(.7, .45), dyy = PV.floorY(.45), ds = PV.scaleAt(.45);
  const SETS = {
    n1: { aria: '쉬는 시간 교실. 도윤이가 책상에 기대어 "그냥 다 귀찮아"라고 해요', a: { do: { x: dx + 40, y: dyy - 4, s: ds * .9, flip: true, pose: { hip: [0, -48], tilt: 30, head: 26, nf: [40, -4], ff: [36, -4], nh: [44, -64], fh: [38, -66], chair: true }, look: LPV.do }, me: { x: 80, y: 244, s: .84, pose: 'idle', look: LPV.me } }, over: () => fmTag(dx + 30, 50, '그냥 다 귀찮아', { c: '#5b6270', tx: dx + 34, ty: 66 }) },
    n2: { aria: '점심시간 운동장 벤치. 도윤이가 비밀이라며 힘든 마음을 말해요', a: { do: { x: 262, y: 236, s: .82, flip: true, pose: lpSit({ head: 22, tilt: 10 }), look: LPV.do }, me: { x: 138, y: 236, s: .82, pose: lpSit({ head: 6 }), look: LPV.me } }, over: () => fmTag(262, 54, '이건 비밀이야', { c: '#5b6270', tx: 266, ty: 72 }) },
    n3: { aria: 'Wee클래스 문 앞. 도윤이가 "그냥 갈래"라며 멈춰 서요', a: { do: { x: 150, y: 240, s: .8, flip: true, pose: 'sad', look: LPV.do }, me: { x: 100, y: 242, s: .82, pose: 'idle', look: LPV.me } }, over: () => fmTag(150, 50, '그냥 갈래', { c: '#5b6270', tx: 152, ty: 66 }) },
    n4: { aria: '밤, 내 방. 도윤이에게서 힘들다는 메시지가 와 있어요', a: { me: { x: 100, y: 190, s: .72, pose: lpSit({ item: 'phone', nh: [24, -100], fh: [20, -100], head: 16 }), look: LPV.me } }, over: msg('오늘 너무 힘들어') },
    n5: { aria: '며칠 뒤 밤, 내 방. 나도 자꾸 도윤이 생각이 나서 잠이 안 와요', a: { me: { x: 100, y: 190, s: .72, pose: lpSit({ head: 20, tilt: 10, nh: [20, -80] }), look: LPV.me } }, over: () => fmTag(110, 52, '나도 잠이 안 와…', { c: '#5b6270', tx: 112, ty: 68 }) },
  };
  const build = id => {
    const st = SETS[id] || SETS.n1;
    svg.innerHTML = `<g class="pv-world">${BG[id] ? BG[id]() : ''}<g class="lpd-act"></g><g class="lpd-over"></g><g class="lpd-fx"></g></g><rect class="lpd-dim" width="400" height="250" fill="#0d0f12" opacity="0" pointer-events="none"/>`;
    S = { id, a: {}, dim: 0, gdim: 0, fx: null, over: st.over || null };
    Object.entries(st.a).forEach(([k, o]) => { S.a[k] = PV.actor(Object.assign({}, o)); });
    svg.setAttribute('aria-label', st.aria);
  };
  const render = (t, dt) => {
    Object.values(S.a).forEach(a => PV.stepActor(a, dt));
    svg.querySelector('.lpd-act').innerHTML = Object.values(S.a).filter(a => !a.hide).sort((p, q) => p.y - q.y).map(a => PV.drawActor(a, t)).join('');
    svg.querySelector('.lpd-over').innerHTML = S.over ? S.over(t) : '';
    S.dim += (S.gdim - S.dim) * Math.min(1, dt * 1.2); svg.querySelector('.lpd-dim').setAttribute('opacity', fmF(S.dim));
    svg.querySelector('.lpd-fx').innerHTML = S.fx ? S.fx(t) : '';
  };
  return {
    mount(el) { svg = el; },
    show(id) { if (LP) LP.stop(); build(id); last = 0; LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); }); },
    react(id, c) {
      const a = S.a, me = a.me, good = c.tag === 'good', bad = c.tag === 'bad';
      S.over = null;
      if (id === 'n1') {
        if (good) { Object.assign(me, { gx: dx - 50, gy: dyy - 2, sp: 70, then: m => { m.s = ds * .9; m.pose = lpSit({ chair: true, head: 8 }); S.fx = () => lpSay(m, '천천히 말해도 돼'); later(svg, 1400, () => { a.do.pose = lpSit({ chair: true, head: 8, tilt: 6 }); S.fx = () => fmNote('도윤이가 조금씩 이야기를 꺼냈어요'); }); } }); }
        else if (bad) { S.fx = () => lpSay(me, '너만 힘든 거 아니야', '#a33a2e'); later(svg, 1300, () => { a.do.flip = false; S.fx = () => fmNote('도윤이가 고개를 돌렸어요', '#a33a2e'); }); }
        else { S.fx = () => lpSay(me, '힘내! 다 잘될 거야'); later(svg, 1200, () => { Object.assign(me, { flip: true, gx: -60, sp: 70 }); S.fx = () => fmNote('도윤이가 말을 멈췄어요', '#8a5a0b'); }); }
      }
      if (id === 'n2') {
        if (good) { S.fx = () => lpSay(me, '혼자 지킬 수 없는 비밀이야. 같이 가자'); later(svg, 1600, () => { a.do.pose = lpSit({ head: 4, tilt: 4 }); S.fx = () => fmNote('도윤이가 망설이다 고개를 끄덕였어요'); }); }
        else if (bad) { S.fx = () => lpSay(me, '알았어, 비밀 지킬게'); later(svg, 1300, () => { S.gdim = .16; S.fx = () => fmNote('나 혼자 무거운 비밀을 안게 됐어요', '#a33a2e'); }); }
        else { S.fx = () => lpSay(me, '그런 생각 하지 마!', '#8a5a0b'); later(svg, 1300, () => { a.do.pose = lpSit({ head: 28, tilt: 12 }); S.fx = () => fmNote('도윤이가 "농담이었어"라며 말을 거뒀어요', '#8a5a0b'); }); }
      }
      if (id === 'n3') {
        if (good) { S.fx = () => lpSay(me, '내가 같이 들어갈게'); Object.assign(a.do, { pose: 'idle', flip: false, gx: 226, sp: 50 }); Object.assign(me, { gx: 196, sp: 50, then: () => { a.wee = PV.actor({ x: 266, y: 168, s: .62, flip: true, pose: 'idle', look: LPV.wee }); S.fx = () => lpSay(a.wee, '어서 와. 천천히 이야기하자', '#2f4f6b'); } }); }
        else if (bad) { S.fx = () => lpSay(me, '그럼 다음에 가자'); later(svg, 1200, () => { Object.assign(a.do, { flip: true, gx: -60, sp: 40 }); S.fx = () => fmNote('도윤이는 다시 혼자가 됐어요', '#a33a2e'); }); }
        else { Object.assign(me, { gx: 246, sp: 70 }); later(svg, 1400, () => { S.fx = () => fmNote('선생님은 알게 됐지만 도윤이는 서운했어요', '#8a5a0b'); }); }
      }
      if (id === 'n4') {
        if (good) { Object.assign(me, { pose: 'stand', y: 200 }); a.par = PV.actor({ x: 420, y: 236, s: .8, flip: true, pose: 'idle', look: LPV.par, gx: 240, sp: 70, then: m => { m.pose = PV.reachTo('stand', m, 200, 150); S.fx = () => lpSay(m, '알려 줘서 고마워. 같이 돕자', '#2f4f6b'); } }); }
        else if (bad) { me.pose = lpSit({ head: 24, tilt: 8 }); S.over = msg('오늘 너무 힘들어'); later(svg, 1000, () => { S.gdim = .24; S.fx = () => fmNote('밤새 마음이 불안했어요', '#a33a2e'); }); }
        else { S.over = msg('오늘 너무 힘들어'); later(svg, 1000, () => { S.gdim = .16; S.fx = () => fmNote('나도 지치고, 어른은 아무도 몰랐어요', '#8a5a0b'); }); }
      }
      if (id === 'n5') {
        if (good) { later(svg, 200, () => { S.fx = () => fmNote('상담 선생님께 내 마음도 이야기했어요'); }); me.pose = lpSit({ head: 0, tilt: 2, nh: [34, -78] }); S.gdim = 0; svg.querySelector('.lpd-over').innerHTML = ''; S.over = () => `<g transform="translate(150 96) rotate(-2)"><rect width="100" height="40" rx="3" fill="#fbfaf6" stroke="#d6cfc2"/>${fmT(50, 16, '잘 자고, 잘 먹기', { s: 7.4, w: 800 })}${fmT(50, 30, '상담 선생님께 말하기', { s: 6.8, c: '#2f6b47' })}</g>`; }
        else if (bad) { S.gdim = .3; later(svg, 800, () => { S.fx = () => fmNote('나까지 지쳐 버렸어요', '#a33a2e'); }); }
        else { me.pose = lpSit({ head: 28, tilt: 14 }); later(svg, 900, () => { S.gdim = .18; S.fx = () => fmNote('마음이 점점 무거워졌어요', '#8a5a0b'); }); }
      }
    },
  };
}

const LP_FR = { stars: lpStarsFrame, wait: lpWaitFrame, listen: lpListenFrame, map: lpMapFrame, link: lpLinkFrame, care: lpCareFrame };
