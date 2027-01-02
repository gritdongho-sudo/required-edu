// 우리 반 온도계(학교폭력 예방관) 새 디자인. body.skin-pro 일 때만 쓰여요. 판정과 점수는 violence.js 와 같아요.
// 장면 그림은 pro-scene.js(PV)와 gamble-pro.js 의 틀(gpFrame, gpPanel)을 씁니다. 모든 인물과 학교는 가상입니다.
const vpOn = () => typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on() && typeof gpFrame === 'function';
const VPV = {
  me: { shirt: '#4d6a86', pants: '#2f3540', tone: 1, style: 'short', hair: 1 },
  jiho: { shirt: '#7f8c74', pants: '#343a44', tone: 2, style: 'short', hair: 0 },
  junseo: { shirt: '#a8563f', pants: '#2f3540', tone: 0, style: 'short', hair: 2 },
  minjae: { shirt: '#5d6f8e', pants: '#2b2f36', tone: 1, style: 'short', hair: 3 },
  haeun: { shirt: '#8a5a72', pants: '#3a3f48', tone: 1, style: 'tail', hair: 1 },
  teacher: { shirt: '#3f4a5c', pants: '#2b2f36', tone: 0, style: 'bob', hair: 0 },
  kids: [
    { shirt: '#8a5a64', tone: 1, style: 'tail', hair: 1 }, { shirt: '#5d7d68', tone: 2, style: 'short', hair: 2 },
    { shirt: '#7a6b94', tone: 0, style: 'bob' }, { shirt: '#b08a4e', tone: 1, style: 'short' }, { shirt: '#4d6a86', tone: 2, style: 'long', hair: 3 },
    { shirt: '#6f7d5b', tone: 0, style: 'short', hair: 1 },
  ],
};
const vpT = (x, y, t, o = {}) => PV.text(x, y, esc(String(t)), Object.assign({ c: '#23262c' }, o));
const vpF = n => Math.round(n * 10) / 10;
const vpP = (pose, o) => PV.person(typeof pose === 'string' ? PV.POSE[pose] : pose, o);
const VSIT = Object.assign({}, PV.POSE.sit, { chair: false });

// ---- 1-1. 교실 돋보기: 원근 교실, 혼자 앉은 지호와 뒤에서 수군대는 친구들 ----
function vpHuntArt() {
  const g = 'vphu';
  const desk = (u, d, top) => PV.desk(u, d, { top });
  const dx = PV.floorX(.58, .2), dy = PV.floorY(.2), ds = PV.scaleAt(.2);
  const top = dy - 62 * ds;
  const bg = `<defs><linearGradient id="${g}pap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfaf6"/><stop offset="1" stop-color="#efebe3"/></linearGradient>
      <radialGradient id="${g}sun" cx=".92" cy=".3" r=".8"><stop offset="0" stop-color="#fff3d6" stop-opacity=".5"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient></defs>
    ${PV.room({ board: false, cab: false, lockers: false })}
    <rect x="112" y="64" width="120" height="50" rx="2" fill="#35504a"/><rect x="112" y="112" width="120" height="3.5" fill="#a89a86"/>
    ${vpT(122, 80, '3월 12일 (목)', { s: 7.4, c: '#dfe8e2', a: 'start' })}${vpT(122, 94, '당번: 하은', { s: 7.4, c: '#dfe8e2', a: 'start' })}${vpT(122, 106, '5교시 체육 · 운동장', { s: 6.6, c: '#b9cdc4', a: 'start' })}
    ${[PV.desk(.2, .78), PV.desk(.5, .78), PV.desk(.8, .78)].join('')}`;
  const kids = `<g class="vph-kids">${vpP(PV.reachTo('stand', { x: 104, y: 204, s: .66 }, 150, 150), { x: 104, y: 204, scale: .66, ...VPV.junseo })}${vpP('arms', { x: 130, y: 206, scale: .65, flip: true, ...VPV.kids[2] })}
      <g class="vph-wh"><rect x="62" y="84" width="58" height="18" rx="6" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/><path d="M98 101 l4 7 l3 -7 Z" fill="#fbfaf7"/>${vpT(91, 96.5, '수군수군', { s: 8, c: '#6b5f55', w: 700 })}</g></g>`;
  const mid = PV.desk(.22, .46) + PV.desk(.78, .46) + vpP(Object.assign({}, PV.POSE.sit), { x: PV.floorX(.5, .52) + 14, y: PV.floorY(.52), scale: PV.scaleAt(.52) * .9, flip: true, ...VPV.kids[3] }) + PV.desk(.5, .46);
  const jiho = vpP({ hip: [0, -48], tilt: 18, head: 34, nf: [40, -4], ff: [36, -4], nh: [30, -86], fh: [24, -84], item: 'phone', chair: true }, { x: dx + 30, y: dy - 6, scale: ds * .86, flip: true, ...VPV.jiho });
  const O = [
    { id: 'scribble', x: dx - 44, y: top - 14, w: 46, h: 18, label: '지호 책상 위 글씨', art: `<g transform="rotate(-4 ${vpF(dx - 22)} ${vpF(top - 5)})">${vpT(dx - 22, top - 2, '흘림이 ㅋㅋ', { s: 10, c: '#b2392e', w: 800 })}</g>` },
    { id: 'errand', x: dx + 8, y: top - 38, w: 36, h: 36, label: '지호 책상 위 노란 쪽지', art: `<g transform="rotate(6 ${vpF(dx + 26)} ${vpF(top - 20)})"><rect x="${vpF(dx + 10)}" y="${vpF(top - 36)}" width="32" height="30" fill="#f4d66a"/><rect x="${vpF(dx + 10)}" y="${vpF(top - 36)}" width="32" height="5" fill="#e3c155"/>${vpT(dx + 26, top - 21, '빵 사 와', { s: 6.6, w: 700 })}${vpT(dx + 26, top - 11, '안 오면 알지?', { s: 5.6, c: '#a33a2e', w: 700 })}</g>` },
    { id: 'kick', x: 122, y: 122, w: 96, h: 34, label: '지호의 휴대폰 알림', art: `<g class="vph-toast"><rect x="124" y="124" width="92" height="30" rx="7" fill="#fff" opacity=".97"/><rect x="129" y="129" width="9" height="9" rx="2.5" fill="#f2d648"/>${vpT(142, 136, '반 단톡방 · 방금', { s: 6, c: '#6b7280', a: 'start' })}${vpT(129, 148, '준서 님이 지호 님을 내보냈어요', { s: 6.4, c: '#a33a2e', w: 700, a: 'start' })}<path d="M204 154 l8 10 l-1 -10 Z" fill="#fff"/></g>` },
    { id: 'alone', x: 240, y: 62, w: 56, h: 54, label: '벽에 붙은 모둠 자리표', art: `<g><rect x="242" y="64" width="52" height="50" fill="url(#${g}pap)"/><circle cx="268" cy="67" r="2" fill="#c9503f"/>${vpT(268, 77, '2모둠 자리표', { s: 6.4, w: 700 })}${vpT(250, 89, '하은 · 준서', { s: 5.8, c: '#3b3f46', a: 'start' })}${vpT(250, 99, '민재', { s: 5.8, c: '#3b3f46', a: 'start' })}${vpT(250, 109, '지호', { s: 5.8, c: '#9aa0a6', a: 'start' })}<path d="M248 107 h18" stroke="#b2392e" stroke-width="1.6"/></g>` },
    { id: 'bag', x: 30, y: 176, w: 56, h: 60, label: '쓰레기통 옆 가방', art: `<g><ellipse cx="58" cy="232" rx="30" ry="5" fill="#2f2a24" opacity=".22"/><path d="M40 196 h30 l-4 36 h-22 Z" fill="#8f979f"/><ellipse cx="55" cy="196" rx="15" ry="3.6" fill="#6f777f"/><path d="M44 204 v24 M55 204 v26 M66 204 v24" stroke="#7c848c" stroke-width="1"/>
        <g transform="rotate(-18 52 190)"><rect x="40" y="176" width="28" height="26" rx="6" fill="#c56a3c"/><rect x="40" y="176" width="28" height="8" rx="4" fill="#ad5a30"/><path d="M47 176 q7 -9 14 0" fill="none" stroke="#8c4a27" stroke-width="2.4"/><rect x="52" y="188" width="14" height="8" rx="1.5" fill="#fff"/>${vpT(59, 194, '지호', { s: 5.4, w: 700 })}</g></g>` },
    { id: 'window', x: 316, y: 48, w: 58, h: 112, label: '창문' },
    { id: 'board', x: 110, y: 62, w: 124, h: 56, label: '칠판' },
    { id: 'plant', x: 340, y: 178, w: 46, h: 62, label: '교실 화분', art: `<g><ellipse cx="362" cy="236" rx="20" ry="4" fill="#2f2a24" opacity=".2"/><path d="M350 206 h24 l-4 30 h-16 Z" fill="#b9744a"/><rect x="348" y="202" width="28" height="6" rx="2" fill="#a0613b"/><path d="M362 204 C350 190 344 180 350 170 C356 180 360 190 362 204 M362 204 C372 188 380 182 376 172 C368 180 364 190 362 204 M362 204 C362 188 366 178 362 166 C358 178 360 190 362 204" fill="#6f9a5e"/></g>` },
  ];
  const front = desk(.58, .2) + O.filter(o => ['scribble', 'errand'].includes(o.id)).map(o => o.art).join('');
  const art = bg + `<rect width="400" height="250" fill="url(#${g}sun)"/>` + kids + mid + O.filter(o => ['alone', 'plant', 'bag'].includes(o.id)).map(o => o.art).join('') + jiho + front + O.find(o => o.id === 'kick').art;
  return { art, O };
}
function vpHuntRound(el, done, ctx) {
  const P = vpHuntArt(), V0 = 20, VW = 360;
  const scene = `<svg viewBox="${V0} 0 ${VW} 250" class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice" role="img" aria-label="점심시간 교실. 지호가 혼자 앉아 휴대폰을 보고, 뒤쪽에서 친구 둘이 수군대요">${P.art}</svg>`.replace(/<text /g, '<text data-fit="1" ');
  const spots = P.O.map(o => ({ id: o.id, x: +((o.x - V0) / VW * 100).toFixed(2), y: +(o.y / 2.5).toFixed(2), w: +(o.w / VW * 100).toFixed(2), h: +(o.h / 2.5).toFixed(2), label: o.label }));
  return { scene, spots };
}
