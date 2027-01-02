// 내 몸 지킴 작전(약물·흡연·음주 예방관) 새 디자인. body.skin-pro 일 때만 쓰여요. 판정과 점수는 drug.js 와 같아요.
// 장면 그림은 pro-scene.js(PV)와 gamble-pro.js 의 틀(gpFrame, gpPanel)을 씁니다. 모든 인물, 약 이름, 가게는 가상입니다.
const dpOn = () => typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on() && typeof gpFrame === 'function';
const DPV = {
  me: { shirt: '#5e7f63', pants: '#2f3540', tone: 0, style: 'bob', hair: 1 },
  mom: { shirt: '#8c6a7a', pants: '#3b3a44', tone: 0, style: 'bob', hair: 1, sleeve: 'long' },
  sis: { shirt: '#b08a4e', pants: '#3a3f48', tone: 0, style: 'long', hair: 2 },
  senior: { shirt: '#3f4a5c', pants: '#2b2f36', tone: 1, style: 'short', hair: 0 },
  senior2: { shirt: '#7a4f45', pants: '#2f3036', tone: 2, style: 'short', hair: 2 },
  friend: { shirt: '#c07c52', pants: '#343a44', tone: 1, style: 'tail', hair: 1 },
  clerk: { shirt: '#4f7a6a', pants: '#2b2f36', tone: 2, style: 'short', hair: 1, sleeve: 'long' },
  man: { shirt: '#5b5f66', pants: '#2b2f36', tone: 1, style: 'short', hair: 2, sleeve: 'long' },
  man2: { shirt: '#6c5b7a', pants: '#2f3540', tone: 2, style: 'short', hair: 0, sleeve: 'long' },
  kids: [
    { shirt: '#8a5a64', tone: 1, style: 'tail', hair: 1 }, { shirt: '#5d7d68', tone: 2, style: 'short', hair: 2 },
    { shirt: '#7a6b94', tone: 0, style: 'bob' }, { shirt: '#b08a4e', tone: 1, style: 'short' }, { shirt: '#4d6a86', tone: 2, style: 'long', hair: 3 },
    { shirt: '#9c6b4a', tone: 0, style: 'short', hair: 1 },
  ],
};
const dpT = (x, y, t, o = {}) => PV.text(x, y, esc(String(t)), Object.assign({ c: '#23262c' }, o));

// ---- 약과 먹을거리 그림: 바닥 가운데가 (0, 0) ----
function dpItem(k, tag, g) {
  const lab = (y, w, t, c = '#3b3f46') => `<rect x="${-w / 2}" y="${y}" width="${w}" height="9" rx="1.2" fill="#fbfaf6"/>${dpT(0, y + 6.6, t, { s: 5.6, c, w: 700 })}`;
  return {
    bottle: `<ellipse cx="0" cy="0" rx="12" ry="2.4" fill="#000" opacity=".18"/><rect x="-10" y="-30" width="20" height="30" rx="3.5" fill="url(#${g}amber)"/><rect x="-7" y="-36" width="14" height="7" rx="1.6" fill="#f3f1ec"/><path d="M-7 -33 h14" stroke="#d6d2c8" stroke-width=".8"/>${lab(-22, 18, tag)}<rect x="-8" y="-29" width="3" height="26" rx="1.5" fill="#fff" opacity=".25"/>`,
    box: `<ellipse cx="0" cy="0" rx="16" ry="2.4" fill="#000" opacity=".18"/><path d="M-15 0 V-26 L-11 -30 H17 V-4 L13 0 Z" fill="#dfe4ea"/><rect x="-15" y="-26" width="28" height="26" fill="#f7f8fa"/><path d="M13 -26 L17 -30 V-4 L13 0 Z" fill="#c7cdd5"/><rect x="-15" y="-19" width="28" height="5" fill="#6f8fb0"/>${lab(-12, 24, tag)}`,
    pouch: `<ellipse cx="0" cy="0" rx="13" ry="2.4" fill="#000" opacity=".18"/><path d="M-12 0 L-13 -28 L-10 -31 L-7 -28 L-4 -31 L-1 -28 L2 -31 L5 -28 L8 -31 L11 -28 L13 -31 L12 0 Z" fill="url(#${g}foil)"/><ellipse cx="0" cy="-19" rx="6" ry="5" fill="#f7c7d6"/><circle cx="-2" cy="-20" r="1.6" fill="#e27d9c"/><circle cx="2" cy="-18" r="1.6" fill="#f0a35e"/>${lab(-11, 22, tag, '#8a2f4a')}`,
    pill: `<ellipse cx="0" cy="0" rx="12" ry="2.4" fill="#000" opacity=".18"/><path d="M-11 0 V-27 H11 V0 Z" fill="#eef2f4" opacity=".92"/><path d="M-11 -27 H11 V-23 H-11 Z" fill="#c23b3b"/><ellipse cx="-4" cy="-14" rx="3.2" ry="2" fill="#f2f2f2" stroke="#c9cdd2" stroke-width=".6"/><ellipse cx="3" cy="-11" rx="3.2" ry="2" fill="#f4d46a"/><ellipse cx="4" cy="-17" rx="3.2" ry="2" fill="#f2f2f2" stroke="#c9cdd2" stroke-width=".6"/>${lab(-8, 20, tag, '#7a2323')}`,
    candy: `<ellipse cx="0" cy="0" rx="14" ry="2.4" fill="#000" opacity=".16"/><g transform="translate(0 -9)"><path d="M-7 0 L-15 -5 L-14 5 Z M7 0 L15 -5 L14 5 Z" fill="#f2c14e"/><ellipse cx="0" cy="0" rx="8" ry="6.5" fill="#d9584b"/><path d="M-4 -3 Q0 -6 4 -3" stroke="#fff" stroke-width="1.2" fill="none" opacity=".6"/></g>${lab(-27, 20, tag)}`,
  }[k] || '';
}
const dpItemDefs = g => `<linearGradient id="${g}amber" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b26b22"/><stop offset=".5" stop-color="#d48a35"/><stop offset="1" stop-color="#8f4f18"/></linearGradient>
  <linearGradient id="${g}foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3dbe6"/><stop offset=".5" stop-color="#d9a9c0"/><stop offset="1" stop-color="#b27a96"/></linearGradient>`;
const DP_TAG = { mine: '처방 · 하늘', sis: '처방 · 바다', old: '기한 지남', study: '공부약', jelly: '젤리', candy: '사탕', cold: '어린이용' };

// ---- 욕실: 거울 약장, 세면대, 문 옆 엄마, 폐의약품 수거함 ----
function dpBath(g) {
  let tiles = '';
  for (let y = 0; y < 196; y += 22) for (let x = (y / 22) % 2 ? -11 : 0; x < 400; x += 22) tiles += `<rect x="${x + .6}" y="${y + .6}" width="20.8" height="20.8" fill="#e3e8ea"/>`;
  return `<rect width="400" height="250" fill="#cdd5d8"/>${tiles}
    <rect width="400" height="250" fill="url(#${g}lite)"/>
    <path d="M0 196 H400 V250 H0 Z" fill="#b9b2a6"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${i * 48 - 20} 196 L${i * 56 - 60} 250" stroke="#a39b8e" stroke-width="1"/>`).join('')}<path d="M0 214 H400 M0 234 H400" stroke="#a39b8e" stroke-width=".8"/>
    <path d="M0 196 H400" stroke="#9a9286" stroke-width="2"/>
    <g class="dp-door"><rect x="316" y="40" width="70" height="158" fill="#8a6c52"/><rect x="320" y="44" width="62" height="154" fill="#a5856a"/><rect x="326" y="52" width="50" height="60" rx="2" fill="#977860"/><rect x="326" y="122" width="50" height="66" rx="2" fill="#977860"/><circle cx="328" cy="124" r="2.6" fill="#d6c39a"/></g>
    <g class="dp-sink"><rect x="70" y="170" width="188" height="12" rx="3" fill="#f4f4f1"/><rect x="82" y="182" width="164" height="16" fill="#e7e6e1"/><path d="M130 170 Q164 180 198 170" fill="#d9dcdb"/><path d="M160 158 V170 M160 158 H172 V162" stroke="#b9c0c6" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="92" y="160" width="10" height="10" rx="2" fill="#7fb3c9"/><path d="M212 170 V150 L218 146" stroke="#e4b24e" stroke-width="3" fill="none"/><rect x="226" y="158" width="14" height="12" rx="2" fill="#f0efe9"/></g>`;
}
// 거울 약장. open 0~1: 문이 열리는 정도
function dpCab(g, open, inner) {
  const X0 = 96, X1 = 236, Y0 = 30, Y1 = 150, W = (X1 - X0) / 2, o = Math.max(0, Math.min(1, open));
  const door = (x, dir) => {
    const w = W * (1 - o * .82), x2 = dir < 0 ? x - w : x + w, sk = o * 10;
    return `<path d="M${x} ${Y0} L${gpF(x2)} ${gpF(Y0 - sk * .4)} L${gpF(x2)} ${gpF(Y1 + sk * .4)} L${x} ${Y1} Z" fill="url(#${g}mir)" stroke="#9aa3a9" stroke-width="1.2"/>
      <path d="M${gpF(x + (x2 - x) * .2)} ${Y0 + 8} L${gpF(x + (x2 - x) * .55)} ${Y0 + 8} L${gpF(x + (x2 - x) * .25)} ${Y1 - 10} L${gpF(x + (x2 - x) * .08)} ${Y1 - 10} Z" fill="#fff" opacity="${gpF(.28 - o * .18)}"/>
      <rect x="${gpF(x2 + (dir < 0 ? 4 : -7))}" y="${(Y0 + Y1) / 2 - 8}" width="3" height="16" rx="1.5" fill="#c3c8cc" opacity="${gpF(1 - o)}"/>`;
  };
  return `<rect x="${X0 - 4}" y="${Y0 - 4}" width="${X1 - X0 + 8}" height="${Y1 - Y0 + 8}" rx="3" fill="#000" opacity=".12" transform="translate(3 4)"/>
    <rect x="${X0 - 4}" y="${Y0 - 4}" width="${X1 - X0 + 8}" height="${Y1 - Y0 + 8}" rx="3" fill="#f1f0ec"/>
    <rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="${Y1 - Y0}" fill="#d9d6ce"/>
    <rect x="${X0}" y="${Y0}" width="${X1 - X0}" height="8" fill="#000" opacity=".1"/>
    ${[70, 110].map(y => `<rect x="${X0}" y="${y}" width="${X1 - X0}" height="4" fill="#f4f3ef"/><rect x="${X0}" y="${y + 4}" width="${X1 - X0}" height="2" fill="#000" opacity=".12"/>`).join('')}
    <g class="dp-inside">${inner}</g>
    ${o < 1 ? door(X0 + W, -1) + door(X0 + W, 1) : door(X0, 1) + door(X1, -1)}`;
}
const dpCabDefs = g => `<linearGradient id="${g}mir" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e7eef2"/><stop offset=".5" stop-color="#c8d3da"/><stop offset="1" stop-color="#aebcc5"/></linearGradient>
  <radialGradient id="${g}lite" cx=".4" cy=".1" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>`;
// 폐의약품 수거함
const dpBin = (x, y) => `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="26" ry="4" fill="#000" opacity=".2"/><path d="M-22 0 V-42 H22 V0 Z" fill="#3f7a58"/><path d="M22 -42 L28 -46 V-4 L22 0 Z" fill="#2f5e43"/><path d="M-22 -42 L-16 -46 H28 L22 -42 Z" fill="#4f9169"/>
  <rect x="-12" y="-38" width="24" height="4" rx="2" fill="#1f3d2c"/><rect x="-18" y="-28" width="36" height="16" rx="2" fill="#f3f1ea"/>${dpT(0, -22.4, '폐의약품', { s: 5.8, c: '#2f5e43', w: 800 })}${dpT(0, -15.6, '수거함', { s: 5.8, c: '#2f5e43', w: 800 })}</g>`;

// ---- 미션 A-1. 우리 집 약장 ----
function dpCabinetRound(el, done, ctx) {
  const ACT = { take: '설명대로 먹어도 돼요', tell: '먹지 않고 어른에게 알려요', ret: '약국·보건소 수거함에 가져가요' };
  const HINT = { take: '이건 먹으면 안 되는 것이에요', tell: '이건 정해진 대로 쓰면 되는 약이에요', ret: '버리기 전에 생각해 봐요. 이건 지금 먹으면 안 되는 것이에요' };
  const items = pickLv([
    { id: 'mine', k: 'bottle', n: '처방약 · 김하늘(나)', a: 'take', why: '내 처방약은 의사, 약사가 알려 준 양과 때에 맞춰 먹어요' },
    { id: 'sis', k: 'box', n: '처방약 · 김바다(언니)', a: 'tell', why: '처방약은 그 사람 몸과 증상에 맞춘 약이에요. 비슷하게 아파도 남의 약은 먹지 않아요' },
    { id: 'old', k: 'bottle', n: '사용기한 지난 감기약', a: 'ret', why: '사용기한이 지난 약은 먹지 않고, 약국이나 보건소 같은 폐의약품 수거함에 가져가요' },
    { id: 'study', k: 'pill', n: '친구가 준 "공부 잘되는 약"', a: 'tell', why: '처방 없이 먹는 집중력 약은 몸에 위험하고 법에 어긋날 수 있어요', lv: 'mh' },
    { id: 'jelly', k: 'pouch', n: 'SNS에서 산 "살 빠지는 젤리"', a: 'tell', why: '어디서 만들었는지 모르는 제품에는 위험한 성분이 들어 있을 수 있어요', lv: 'mh' },
    { id: 'candy', k: 'candy', n: '모르는 사람이 준 사탕', a: 'tell', why: '모르는 사람이 준 먹을거리는 먹지 않고 어른에게 알려요', lv: 'e' },
    { id: 'cold', k: 'box', n: '어린이 감기약 (어른과 함께)', a: 'take', why: '어른과 함께 설명서의 양과 때를 지켜 먹어요', lv: 'e' },
  ]);
  const order = shuffle(items), g = 'dpc';
  // 선반 자리: 위 칸 2개, 가운데 칸 2개, 아래 칸 1~2개
  const SLOT = [[130, 70], [200, 70], [130, 110], [200, 110], [166, 150], [214, 150]];
  const DEST = { take: [222, 168], tell: [348, 120], ret: [232, 204] };
  const pos = {}; order.forEach((it, i) => { pos[it.id] = { x: SLOT[i][0], y: SLOT[i][1], s: 1, on: true, fly: null }; });
  let open = 0, opening = false, cnt = 0, score = 0, busy = false; const wrong = [], placed = { take: [], tell: [], ret: [] };
  const F = gpFrame(el, `<defs>${dpCabDefs(g)}${dpItemDefs(g)}</defs>
    <g class="pv-world">${dpBath(g)}
      <g class="dp-cab"></g>
      <g class="dp-tray"></g>
      ${dpBin(232, 238)}
      <g class="dp-mom"></g><g class="dp-me"></g><g class="dp-fly"></g>
    </g>`, elDots(items.length));
  F.svg.setAttribute('aria-label', '욕실 거울 약장 앞에 내가 서 있어요. 문 옆에 엄마가 있고, 바닥에 폐의약품 수거함이 있어요');
  const svg = F.svg, $ = s => svg.querySelector(s);
  const me = PV.actor({ x: 290, y: 242, s: .82, flip: true, pose: 'idle', look: DPV.me });
  const mom = PV.actor({ x: 358, y: 226, s: .74, flip: true, pose: 'idle', look: DPV.mom });
  const box = gpPanel(F, `<div class="cp-pick dp-pk" id="pk" hidden></div><p class="dp-hint" id="hn">약장 문을 눌러 열어요</p>`);
  const pk = box.querySelector('#pk'), hn = box.querySelector('#hn');
  const itemG = (it, p) => `<g class="dp-it${busy && cur === it.id ? ' on' : ''}" data-i="${it.id}" role="button" tabindex="0" aria-label="${esc(it.n)}" transform="translate(${gpF(p.x)} ${gpF(p.y)}) scale(${gpF(p.s)})" style="cursor:pointer">
      <rect x="-19" y="-41" width="38" height="44" rx="6" fill="#fff3cf" opacity="${busy && cur === it.id ? .85 : 0}"/>${dpItem(it.k, DP_TAG[it.id] || '', g)}</g>`;
  let cur = '';
  const drawCab = () => {
    const inner = open > .3 ? order.filter(it => pos[it.id].on && !pos[it.id].fly).map(it => itemG(it, pos[it.id])).join('') : '';
    $('.dp-cab').innerHTML = `<g role="button" tabindex="0" aria-label="약장 문 열기" class="dp-cabbtn" style="cursor:pointer">${dpCab(g, open, inner)}</g>`;
  };
  const openCab = () => {
    if (open > 0 || opening) return; opening = true; SFX.card && SFX.card();
    me.pose = PV.reachTo('reach', me, 170, 92);
    PV.tween(svg, 650, k => { open = PV.ease(k); drawCab(); }, () => { open = 1; me.pose = 'idle'; drawCab(); hn.textContent = ''; F.say('약과 먹을거리를 하나씩 눌러 살펴봐요', true); });
  };
  const act = t => { const it = t.closest && t.closest('.dp-it'); if (it) return choose(it.dataset.i); if (t.closest && t.closest('.dp-cabbtn')) openCab(); };
  svg.addEventListener('click', e => act(e.target));
  svg.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(e.target); } });
  F.say('감기 기운이 있어요. 약장 문을 눌러 열어요');
  const choose = id => {
    if (open < 1 || busy) return;
    const it = items.find(x => x.id === id); if (!pos[id].on) return;
    busy = true; cur = id; drawCab(); hn.textContent = '';
    me.pose = PV.reachTo('reach', me, pos[id].x, pos[id].y - 14);
    pickAsk(F, pk, it.n, Object.keys(ACT).map(a => ({ t: ACT[a], ok: a === it.a, why: a === it.a ? it.why : HINT[a] })), first => {
      if (first) score++; else wrong.push(it.id);
      const p = pos[id], d = DEST[it.a], n = placed[it.a].length, x0 = p.x, y0 = p.y;
      const tx = d[0] + (it.a === 'take' ? (n - .5) * 12 : it.a === 'ret' ? 0 : -14), ty = d[1];
      p.fly = true; drawCab();
      me.pose = it.a === 'tell' ? PV.reachTo('point', me, 330, 150) : 'idle';
      if (it.a === 'tell') { mom.pose = PV.reachTo('reach', mom, 330, 150); }
      PV.tween(svg, 700, k => {
        const e = PV.ease(k), x = x0 + (tx - x0) * e, y = y0 + (ty - y0) * e - Math.sin(k * Math.PI) * 40, s = 1 - (it.a === 'ret' ? .5 : .25) * e;
        $('.dp-fly').innerHTML = `<g transform="translate(${gpF(x)} ${gpF(y)}) scale(${gpF(s)})">${dpItem(it.k, DP_TAG[it.id] || '', g)}</g>`;
      }, () => {
        $('.dp-fly').innerHTML = ''; p.on = false; p.fly = null; placed[it.a].push(it);
        mom.pose = it.a === 'tell' ? 'idle' : mom.pose; busy = false; cur = '';
        cnt++; elFill(F, cnt); drawCab(); drawPlaced();
        if (cnt === items.length) later(el, 1100, end); else hn.textContent = '다음 것을 눌러요';
      });
    });
  };
  const drawPlaced = () => {
    $('.dp-tray').innerHTML = `<rect x="202" y="163" width="42" height="7" rx="2" fill="#d6d0c4"/><rect x="204" y="184" width="38" height="11" rx="2" fill="#f7f5ef"/>${dpT(223, 192, '먹을 약', { s: 6.4, c: '#5b5348', w: 700 })}${placed.take.map((it, i) => `<g transform="translate(${212 + i * 20} 166) scale(.55)">${dpItem(it.k, '', g)}</g>`).join('')}`;
  };
  let last = 0;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    PV.stepActor(me, dt, t); PV.stepActor(mom, dt, t);
    const momHold = placed.tell.length ? placed.tell.slice(-3).map((it, i) => `<g transform="translate(${326 - i * 8} ${170 - i * 4}) scale(.5)">${dpItem(it.k, '', g)}</g>`).join('') : '';
    $('.dp-mom').innerHTML = PV.drawActor(mom, t) + momHold;
    $('.dp-me').innerHTML = PV.drawActor(me, t);
  });
  drawCab(); drawPlaced();
  let extra = 0;
  const end = () => { box.remove(); caseWave(F, { title: '약을 먹는 순간', skin: 'paper', say: '약을 먹을 때 생기는 일이에요. 안전한 쪽을 골라요', cases: DR_CAB_CASES }, w => {
    score += w.score; wrong.push(...w.wrong); extra = w.max; fin();
  }); };
  const fin = () => {
    F.say('');
    keyCard(F, {
      title: '약을 안전하게',
      points: [
        { i: '내 약만', t: '처방약은 그 사람에게 맞춘 약이에요. 남의 약은 먹지 않아요', miss: wrong.includes('sis') },
        { i: '양과 때', t: '의사, 약사, 설명서가 알려 준 양과 때를 지켜요', miss: wrong.includes('mine') || wrong.includes('cold') },
        { i: '수상한 것', t: lv() === 'e' ? '모르는 사람이 준 먹을거리는 먹지 않고 어른에게 알려요' : '"공부약", "살 빠지는 젤리"처럼 출처 모를 약은 먹지 않고 알려요', miss: ['study', 'jelly', 'candy'].some(w => wrong.includes(w)) },
        { i: '반납', t: '다 쓴 약이나 기한 지난 약은 폐의약품 수거함으로', miss: wrong.includes('old') },
      ],
      note: `점수 ${score} / ${items.length + extra} · 삼켰거나 쓰러지면 바로 119에 전화해요`, next: '라벨 돋보기로', four: true,
    }, () => done({ score, max: items.length + extra, wrong, skipEnd: true }));
  };
}

// 글을 한 줄 n 글자 안팎으로 나눠요 (띄어쓰기에서 끊어요)
function dpWrap(t, n) {
  const out = []; let line = '';
  String(t).split(' ').forEach(w => {
    if (!line) { line = w; return; }
    if ((line + ' ' + w).length > n) { out.push(line); line = w; } else line += ' ' + w;
  });
  if (line) out.push(line);
  return out.flatMap(l => (l.length > n + 4 ? [l.slice(0, n), l.slice(n)] : [l]));
}

// ---- 미션 A-2. 약 상자 라벨 돋보기 ----
function dpLabelRound(el, done, ctx) {
  const NO = { y: '네, 먹어요', n: '아니요' };
  const src = bqLabelQs();
  const Q = shuffle(pickLv(src));
  const box = pickLv(BQ_BOX);
  let k = 0, score = 0, max = 0, first = true, phase = 'idle', cur = null, lensAt = null, lensK = 0; const wrong = [];
  const g = 'dpl';
  const X0 = 50, X1 = 252, CY0 = 80, CH = 36, CW = (X1 - X0 - 12) / 2;
  const cells = box.map((b, i) => ({ b, x: X0 + 4 + (i % 2) * (CW + 4), y: CY0 + Math.floor(i / 2) * (CH + 3) }));
  const filler = [];
  for (let i = box.length; i < 8; i++) filler.push({ x: X0 + 4 + (i % 2) * (CW + 4), y: CY0 + Math.floor(i / 2) * (CH + 3), i });
  const F = gpFrame(el, `<defs>
      <linearGradient id="${g}desk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b48a62"/><stop offset="1" stop-color="#8d6646"/></linearGradient>
      <radialGradient id="${g}lamp" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff3d6" stop-opacity=".55"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
      <linearGradient id="${g}side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c9d1da"/><stop offset="1" stop-color="#aab4bf"/></linearGradient>
      <radialGradient id="${g}glass" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eef4f7"/></radialGradient>
    </defs>
    <g class="pv-world">
      <rect width="400" height="250" fill="url(#${g}desk)"/>${[40, 96, 150, 208].map(y => `<path d="M0 ${y} Q200 ${y + 6} 400 ${y - 2}" stroke="#7d5a3e" stroke-width=".8" fill="none" opacity=".5"/>`).join('')}
      <rect width="400" height="250" fill="url(#${g}lamp)"/>
      <g class="dp-sachet" transform="translate(300 196) rotate(-12)"><rect x="-22" y="-14" width="44" height="28" rx="3" fill="#f4f2ee"/><rect x="-22" y="-14" width="44" height="8" rx="3" fill="#e0a13f"/>${dpT(0, 6, '1포', { s: 7, c: '#7a5a2a', w: 700 })}</g>
      <g class="dp-sachet" transform="translate(338 214) rotate(8)"><rect x="-22" y="-14" width="44" height="28" rx="3" fill="#f4f2ee"/><rect x="-22" y="-14" width="44" height="8" rx="3" fill="#e0a13f"/></g>
      <g class="dp-calendar" transform="translate(284 40)"><rect x="4" y="6" width="80" height="86" rx="4" fill="#000" opacity=".18"/><rect width="80" height="86" rx="4" fill="#fbfaf7"/><rect width="80" height="20" rx="4" fill="#b8473c"/><rect y="14" width="80" height="6" fill="#b8473c"/>
        ${dpT(40, 14, '2026년 12월', { s: 7.6, c: '#fff', w: 700 })}${dpT(40, 62, '20', { s: 34, c: '#23262c', w: 800 })}${dpT(40, 80, '오늘', { s: 7.6, c: '#6b6f76', w: 700 })}
        <circle cx="20" cy="2" r="3" fill="#6b6f76"/><circle cx="60" cy="2" r="3" fill="#6b6f76"/></g>
      <g class="dp-box">
        <rect x="${X0 + 8}" y="40" width="${X1 - X0}" height="${CY0 + 4 * (CH + 3) - 30}" fill="#000" opacity=".22" transform="translate(6 8)"/>
        <path d="M${X1} 30 L${X1 + 22} 18 V${CY0 + 4 * (CH + 3) - 6} L${X1} ${CY0 + 4 * (CH + 3) + 6} Z" fill="url(#${g}side)"/>
        <path d="M${X0} 30 L${X0 + 22} 18 H${X1 + 22} L${X1} 30 Z" fill="#e8ecf0"/>
        <rect x="${X0}" y="30" width="${X1 - X0}" height="${CY0 + 4 * (CH + 3) - 24}" fill="#fbfcfd"/>
        <rect x="${X0}" y="30" width="${X1 - X0}" height="42" fill="#e0a13f"/><rect x="${X0}" y="68" width="${X1 - X0}" height="4" fill="#c4872c"/>
        ${dpT(X0 + 12, 54, '말랑 감기시럽', { s: 15, c: '#fff', w: 800, a: 'start' })}${dpT(X1 - 10, 52, '가상 약 · 10포', { s: 7, c: '#fff8e8', w: 600, a: 'end' })}
        ${filler.map(f => f.i % 2 ? `<g transform="translate(${gpF(f.x)} ${gpF(f.y)})"><rect width="${gpF(CW)}" height="${CH}" rx="2" fill="#f3f4f6"/>${Array.from({ length: 24 }, (_, j) => `<rect x="${8 + j * 3.6}" y="8" width="${j % 3 ? 1.2 : 2.2}" height="18" fill="#2b2f36"/>`).join('')}</g>`
          : `<g transform="translate(${gpF(f.x)} ${gpF(f.y)})"><rect width="${gpF(CW)}" height="${CH}" rx="2" fill="#f3f4f6"/><rect x="12" y="8" width="22" height="20" rx="3" fill="#e0a13f" opacity=".8"/><rect x="38" y="8" width="22" height="20" rx="3" fill="#e0a13f" opacity=".8"/><rect x="64" y="8" width="22" height="20" rx="3" fill="#e0a13f" opacity=".5"/></g>`).join('')}
        ${cells.map(c => `<g class="dp-cell" data-b="${c.b.id}" role="button" tabindex="0" aria-label="${esc(c.b.h)} 칸 확대" transform="translate(${gpF(c.x)} ${gpF(c.y)})" style="cursor:pointer">
          <rect class="dp-cbg" width="${gpF(CW)}" height="${CH}" rx="2" fill="#f3f4f6"/>
          ${dpT(6, 11, c.b.h, { s: 7.2, c: '#23262c', w: 800, a: 'start' })}
          ${dpWrap(byLv(c.b.t), 24).slice(0, 2).map((ln, j) => dpT(6, 21 + j * 7, ln, { s: 4.6, c: '#8a8f96', w: 500, a: 'start' })).join('')}</g>`).join('')}
      </g>
      <g class="dp-lens"></g><g class="dp-hand"></g>
    </g>`, elDots(Q.length));
  F.svg.setAttribute('aria-label', '책상 위에 감기시럽 약 상자와 오늘 날짜 달력이 있어요. 약 상자 칸을 눌러 돋보기로 봐요');
  const svg = F.svg, $ = s => svg.querySelector(s);
  const pn = gpPanel(F, `<div class="dp-q" id="qc" aria-live="polite"></div><div class="dp-lact" id="la"></div>`);
  const qc = pn.querySelector('#qc'), la = pn.querySelector('#la');
  const mark = (id, cls) => { svg.querySelectorAll('.dp-cell').forEach(c => c.classList.toggle(cls, c.dataset.b === id)); };
  const lensSvg = (c, k2) => {
    const r = 64, cx = Math.min(250, Math.max(120, c.x + CW / 2 + 40)), cy = Math.min(170, Math.max(92, c.y + CH / 2 - 10));
    const sx = c.x + CW / 2, sy = c.y + CH / 2, x = gpF(sx + (cx - sx) * k2), y = gpF(sy + (cy - sy) * k2), rr = gpF(18 + (r - 18) * k2);
    const L = dpWrap(byLv(c.b.t), 14).slice(0, 6);
    return `<line x1="${gpF(x + rr * .7)}" y1="${gpF(y + rr * .7)}" x2="${gpF(x + rr * .7 + 34 * k2)}" y2="${gpF(y + rr * .7 + 34 * k2)}" stroke="#3b2f28" stroke-width="${gpF(9 * k2)}" stroke-linecap="round"/>
      <circle cx="${x}" cy="${y}" r="${rr}" fill="#000" opacity=".2" transform="translate(4 6)"/>
      <circle cx="${x}" cy="${y}" r="${rr}" fill="url(#${g}glass)" stroke="#2f3338" stroke-width="5"/>
      <g opacity="${gpF(k2)}">${dpT(x, y - (L.length * 5) - 4, c.b.h, { s: 10, c: '#b36a12', w: 800 })}${L.map((ln, j) => dpT(x, y - L.length * 5 + 10 + j * 11, ln, { s: 8.4, c: '#23262c', w: 600 })).join('')}</g>
      <path d="M${gpF(x - rr * .6)} ${gpF(y - rr * .4)} A${rr} ${rr} 0 0 1 ${gpF(x - rr * .1)} ${gpF(y - rr * .8)}" stroke="#fff" stroke-width="3" fill="none" opacity=".8"/>`;
  };
  const showLens = (id, on) => {
    const c = cells.find(x => x.b.id === id);
    if (!on) { PV.tween(svg, 220, kk => { $('.dp-lens').innerHTML = lensSvg(c, 1 - kk); }, () => { $('.dp-lens').innerHTML = ''; lensAt = null; }); return; }
    lensAt = id; SFX.card && SFX.card();
    PV.tween(svg, 320, kk => { $('.dp-lens').innerHTML = lensSvg(c, PV.ease(kk)); });
  };
  const ask = () => {
    if (k >= Q.length) { phase = 'idle'; return end(); }
    cur = Q[k]; first = true; phase = 'find'; max++;
    qc.innerHTML = `<small>질문 ${k + 1} / ${Q.length}</small><p>${esc(byLv(cur.q))}</p>`;
    la.innerHTML = '';
    F.say('약 상자에서 알맞은 칸을 눌러 돋보기로 봐요');
  };
  const lens = id => {
    if (lensAt) { $('.dp-lens').innerHTML = ''; lensAt = null; }
    mark(id, 'on'); showLens(id, true);
    la.innerHTML = `<button class="btn primary" data-l="yes">여기예요!</button><button class="btn ghost" data-l="no">다른 칸 보기</button>`;
    la.querySelector('[data-l="no"]').onclick = () => { showLens(id, false); mark('', 'on'); la.innerHTML = ''; };
    la.querySelector('[data-l="yes"]').onclick = () => pickCell(id);
  };
  const pickCell = id => {
    if (phase !== 'find' || !cur) return;
    if (id !== cur.id) {
      buzz(false); if (first) wrong.push('f-' + cur.id); first = false;
      mark(id, 'miss'); later(svg, 900, () => mark('', 'miss'));
      showLens(id, false); mark('', 'on'); la.innerHTML = '';
      F.say(`여기는 "${box.find(x => x.id === id).h}" 칸이에요. 다시 찾아봐요`, false);
      return;
    }
    buzz(true); if (first) score++;
    mark(id, 'found');
    phase = 'judge'; max++;
    const j = cur.j;
    la.innerHTML = `<p class="dp-jq">${esc(byLv(j.q))}</p><div class="dp-jb"><button class="btn" data-j="y">${esc(j.y || NO.y)}</button><button class="btn" data-j="n">${esc(j.n || NO.n)}</button></div>`;
    F.say('찾았어요! 이제 판단해요', true);
    la.querySelectorAll('[data-j]').forEach(b => b.onclick = () => judge(b.dataset.j, b));
  };
  const judge = (a, b) => {
    if (phase !== 'judge') return; phase = 'wait';
    const ok = a === cur.j.ok; buzz(ok);
    la.querySelectorAll('[data-j]').forEach(x => { x.disabled = true; if (x.dataset.j === cur.j.ok) x.classList.add('right'); });
    if (ok) score++; else { wrong.push('j-' + cur.id); b.classList.add('miss'); }
    F.say(byLv(cur.j.why), ok);
    k++; elFill(F, k);
    later(el, ok ? 1800 : 3000, () => { if (lensAt) showLens(lensAt, false); mark('', 'on'); mark('', 'found'); ask(); });
  };
  const cellAt = t => t.closest && t.closest('.dp-cell');
  svg.addEventListener('click', e => { const c = cellAt(e.target); if (c && phase === 'find') lens(c.dataset.b); });
  svg.addEventListener('keydown', e => { const c = cellAt(e.target); if (c && (e.key === 'Enter' || e.key === ' ') && phase === 'find') { e.preventDefault(); lens(c.dataset.b); } });
  const end = () => {
    const has = id => wrong.includes('f-' + id) || wrong.includes('j-' + id);
    F.say(''); pn.remove();
    keyCard(F, {
      title: '약 상자 읽는 법',
      points: [
        { i: '사용기한', t: lv() === 'e' ? '언제까지 먹는지 보고, 지난 약은 수거함으로' : '뜯기 전 기준이에요. 지난 약은 먹지 않고 수거함으로', miss: has('exp') || has('open') },
        { i: '용법·용량', t: '적힌 양과 때를 지켜요. 많이 먹어도 빨리 낫지 않아요', miss: has('dose') || has('name') },
        { i: '주의사항', t: lv() === 'e' ? '같이 먹으면 안 되는 약, 조심할 점을 읽어요' : '같이 먹으면 안 되는 약, 졸림, 술 금지를 확인해요', miss: has('warn') },
        { i: '보관·효능', t: '실온에, 햇빛을 피해 두고, 맞는 증상에만 먹어요', miss: has('store') || has('eff') },
      ],
      note: `점수 ${score} / ${max} · 헷갈리면 약사에게 물어요`, next: '약 시간표로', four: true,
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
  startPad(F, '약 상자 라벨 돋보기', `질문 ${Q.length}개. 라벨 칸을 눌러 확대하고, 맞는 칸이면 "여기예요!". 찾은 뒤에는 먹어도 되는지 판단해요.`, ask);
}

// ---- 미션 A-3. 약 시간표: 창밖 하늘과 벽시계가 흐르고, 고른 행동대로 하늘이가 움직여요 (timeRush 장면) ----
const DP_SKY = [[6, '#f3c9a0', '#fde7c9'], [9, '#9cc3e4', '#dcebf5'], [13, '#7fb2df', '#cfe3f3'], [17, '#e7a876', '#f6d7b0'], [19, '#6a5b8c', '#c98f7d'], [21, '#1f2a48', '#3a4668'], [24, '#151c33', '#262f4a']];
function dpSkyAt(h) {
  let a = DP_SKY[0], b = DP_SKY[DP_SKY.length - 1];
  for (let i = 0; i < DP_SKY.length - 1; i++) if (h >= DP_SKY[i][0] && h <= DP_SKY[i + 1][0]) { a = DP_SKY[i]; b = DP_SKY[i + 1]; break; }
  const k = (h - a[0]) / Math.max(.01, b[0] - a[0]);
  const mix = (c1, c2) => '#' + [1, 3, 5].map(j => Math.round(parseInt(c1.substr(j, 2), 16) * (1 - k) + parseInt(c2.substr(j, 2), 16) * k).toString(16).padStart(2, '0')).join('');
  return [mix(a[1], b[1]), mix(a[2], b[2])];
}
function dpTimeScene(fit) {
  fit.classList.add('pv-tm');
  const g = 'dpt';
  fit.insertAdjacentHTML('afterbegin', `<svg class="tm-pv" viewBox="0 30 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="집 식탁 옆 창밖으로 하루가 흘러가요. 벽시계가 움직여요" data-calm="1"><defs>
      <linearGradient id="${g}sky" x1="0" y1="0" x2="0" y2="1"><stop class="s0" offset="0" stop-color="#9cc3e4"/><stop class="s1" offset="1" stop-color="#dcebf5"/></linearGradient>
      <linearGradient id="${g}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe6d8"/><stop offset="1" stop-color="#e2d6c4"/></linearGradient>
      <radialGradient id="${g}lamp" cx=".7" cy=".1" r=".7"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".0" class="lp"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world">
      <rect width="400" height="250" fill="url(#${g}wall)"/>
      <g class="dp-win"><rect x="46" y="50" width="128" height="100" fill="#8a6c52"/><rect x="52" y="56" width="116" height="88" fill="url(#${g}sky)"/>
        <g class="dp-sun"></g><path d="M52 124 Q80 112 110 120 T168 116 V144 H52 Z" fill="#8aa39a" opacity=".55"/><path d="M52 132 H168 V144 H52 Z" fill="#6f8579" opacity=".6"/>
        <path d="M110 56 V144 M52 100 H168" stroke="#8a6c52" stroke-width="4"/><rect x="42" y="148" width="136" height="6" rx="2" fill="#a0806a"/></g>
      <g class="dp-clock" transform="translate(236 78)"><circle r="21" fill="#fbfaf7" stroke="#6b5a4a" stroke-width="3"/>${Array.from({ length: 12 }, (_, i) => `<path d="M0 -17 V-14" stroke="#6b5a4a" stroke-width="${i % 3 ? 1 : 2}" transform="rotate(${i * 30})"/>`).join('')}<g class="dp-hands"></g><circle r="1.8" fill="#3b2f28"/></g>
      <path d="M0 196 H400 V250 H0 Z" fill="#b59b7f"/><path d="M0 196 H400" stroke="#9c8268" stroke-width="2"/>
      <g class="dp-table"><rect x="198" y="168" width="150" height="8" rx="2" fill="#8d6a4e"/><rect x="206" y="176" width="6" height="52" fill="#6f523c"/><rect x="334" y="176" width="6" height="52" fill="#6f523c"/></g>
      <g class="dp-meal"></g><g class="dp-bag"></g><g class="dp-mom"></g><g class="dp-me"></g><g class="dp-fx"></g>
      <rect class="dp-night" width="400" height="250" fill="#1a2238" opacity="0"/>
      <rect width="400" height="250" fill="url(#${g}lamp)"/>
    </g></svg>`);
  const svg = fit.querySelector('.tm-pv'), $ = s => svg.querySelector(s);
  let tag = '', k = 0, P = 0, seg = null, act = '', actT = 0;
  const me = PV.actor({ x: 232, y: 232, s: .78, flip: false, pose: 'sit', look: DPV.me });
  const mom = PV.actor({ x: 440, y: 232, s: .78, flip: true, pose: 'idle', look: DPV.mom });
  const H0 = { time: 7, miss: 15, gap: 12 }, H1 = { time: 22, miss: 22, gap: 17 };
  const hourAt = () => (H0[tag] ?? 7) + ((H1[tag] ?? 22) - (H0[tag] ?? 7)) * P;
  let last = 0;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    const h = hourAt(), [c0, c1] = dpSkyAt(h);
    $('.s0').setAttribute('stop-color', c0); $('.s1').setAttribute('stop-color', c1);
    const night = h >= 19 ? Math.min(.28, (h - 19) * .1) : 0;
    $('.dp-night').setAttribute('opacity', gpF(night));
    const sunX = 52 + (h - 6) / 14 * 116, sunY = 130 - Math.sin(Math.max(0, Math.min(1, (h - 6) / 14)) * Math.PI) * 60;
    $('.dp-sun').innerHTML = h < 19.5 ? `<circle cx="${gpF(sunX)}" cy="${gpF(sunY)}" r="9" fill="#fff2c4" opacity=".9"/>` : `<circle cx="140" cy="76" r="8" fill="#e9e6d8"/><circle cx="144" cy="73" r="7" fill="${c0}"/>${[[70, 70], [92, 86], [156, 96], [120, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1" fill="#fff" opacity=".8"/>`).join('')}`;
    const mAng = (h % 1) * 360, hAng = (h % 12) / 12 * 360;
    $('.dp-hands').innerHTML = `<path d="M0 0 V-10" stroke="#3b2f28" stroke-width="2.6" stroke-linecap="round" transform="rotate(${gpF(hAng)})"/><path d="M0 0 V-15" stroke="#3b2f28" stroke-width="1.6" stroke-linecap="round" transform="rotate(${gpF(mAng)})"/>`;
    const sid = seg ? seg.id : '', meal = ['am', 'lu', 'di'].includes(sid), away = sid === 'sc';
    $('.dp-meal').innerHTML = meal ? `<ellipse cx="282" cy="166" rx="16" ry="4" fill="#f4f2ee"/><path d="M270 164 Q282 152 294 164 Z" fill="#fbfaf7"/><path d="M272 160 Q282 150 292 160" fill="#f1e7c8"/><ellipse cx="308" cy="166" rx="9" ry="3" fill="#e8e2d6"/><rect x="304" y="156" width="8" height="10" rx="2" fill="#cfe3ee" opacity=".9"/>` : '';
    $('.dp-bag').innerHTML = away ? '' : `<g transform="translate(366 228)"><path d="M-12 0 V-22 Q-12 -30 0 -30 Q12 -30 12 -22 V0 Z" fill="#4f6f95"/><rect x="-8" y="-16" width="16" height="9" rx="2" fill="#3f5a7a"/></g>`;
    me.gop = away ? 0 : 1;
    if (actT > 0) { actT -= dt; if (actT <= 0) act = ''; }
    if (act === 'take') me.pose = { hip: [0, -48], tilt: 4, head: -8, nf: [40, -4], ff: [36, -4], nh: [24, -112], fh: [30, -78], chair: true };
    else if (act === 'ask' || act === 'tell') me.pose = PV.reachTo(Object.assign({}, PV.POSE.sit, { chair: true }), me, 330, 150);
    else if (act === 'bad') me.pose = { hip: [0, -48], tilt: 10, head: 14, nf: [40, -4], ff: [36, -4], nh: [30, -70], fh: [26, -72], chair: true };
    else me.pose = 'sit';
    PV.stepActor(me, dt); PV.stepActor(mom, dt);
    $('.dp-me').innerHTML = PV.drawActor(me, t) + (act === 'take' ? `<g transform="translate(${gpF(me.x + 20)} ${gpF(me.y - 92)})"><rect x="-3" y="-8" width="7" height="10" rx="1.5" fill="#cfe3ee" opacity=".95"/></g>` : '');
    $('.dp-mom').innerHTML = PV.drawActor(mom, t);
  });
  return {
    start(R) { tag = R.tag; k = 0; P = 0; act = ''; mom.gx = 440; mom.gop = 1; },
    tick(p, s) { P = p; seg = s; },
    step(kk, id) {
      k = kk; act = id === 'take' ? 'take' : (id === 'ask' || id === 'tell') ? 'ask' : ''; actT = 1.6;
      if (act === 'ask') Object.assign(mom, { gx: 350, gy: 232, sp: 120, then: m => { m.pose = PV.reachTo('reach', m, 320, 150); } });
      $('.dp-fx').innerHTML = act === 'take' ? `<g>${dpT(me.x - 10, 110, '물과 함께 한 봉', { s: 8, c: '#2f6b47', w: 700 })}</g>` : '';
      later(svg, 1500, () => { $('.dp-fx').innerHTML = ''; });
    },
  };
}

// ---- 미션 B-1. 편의점 돋보기 (hunt 장면) ----
function dpHuntArt() {
  const T = (x, y, t, s = 7, c = '#23262c', w = 700, a = 'middle') => dpT(x, y, t, { s, c, w, a });
  const can = (x, y, c, c2 = '#fff') => `<rect x="${x}" y="${y}" width="9" height="15" rx="2" fill="${c}"/><rect x="${x}" y="${y + 4}" width="9" height="4" fill="${c2}" opacity=".8"/><rect x="${x + 1}" y="${y}" width="2" height="15" fill="#fff" opacity=".25"/>`;
  const clerk = PV.person('reach', Object.assign({ x: 244, y: 206, scale: .62, flip: true, noShadow: true }, DPV.clerk));
  const bg = `<defs><linearGradient id="dphw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f2ec"/><stop offset="1" stop-color="#e4e0d6"/></linearGradient>
      <linearGradient id="dphg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8f1f5"/><stop offset="1" stop-color="#b9ccd6"/></linearGradient></defs>
    <rect width="400" height="250" fill="url(#dphw)"/>
    <rect width="400" height="22" fill="#3f7a58"/>${T(200, 15, '가상 편의점 24', 9, '#fff', 800)}
    ${[60, 160, 260, 360].map(x => `<rect x="${x - 26}" y="24" width="52" height="4" rx="2" fill="#fffbea"/>`).join('')}
    <path d="M0 206 H400 V250 H0 Z" fill="#cdc6b8"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<path d="M${i * 50} 206 L${i * 60 - 40} 250" stroke="#b9b1a2" stroke-width="1"/>`).join('')}
    <g class="dp-shelf"><rect x="10" y="48" width="132" height="158" fill="#d9d3c6"/><rect x="14" y="52" width="124" height="150" fill="#ece7dc"/>
      ${[86, 128, 170].map(y => `<rect x="12" y="${y}" width="128" height="4" fill="#b7ae9e"/>`).join('')}
      ${[20, 36, 52, 68, 84, 100, 116].map((x, i) => `<rect x="${x}" y="${64 + (i % 2) * 2}" width="13" height="${20 - (i % 2) * 2}" rx="1.5" fill="${['#c9a45c', '#d98b6a', '#7fa3c2', '#9cb88a', '#d1b06b', '#b98fb0', '#e0a35a'][i]}"/>`).join('')}
      ${[20, 44, 68, 92, 116].map((x, i) => `<rect x="${x}" y="186" width="20" height="16" rx="2" fill="${['#e8d7b4', '#c9d6e2', '#e3c3b8', '#d4e0c6', '#e6d2a8'][i]}"/>`).join('')}</g>
    <g class="dp-fridge"><rect x="292" y="38" width="100" height="168" fill="#9aa4ab"/><rect x="296" y="42" width="44" height="160" fill="url(#dphg)"/><rect x="344" y="42" width="44" height="160" fill="url(#dphg)"/>
      ${[78, 118, 158].map(y => `<rect x="296" y="${y}" width="92" height="3" fill="#8e989f"/>`).join('')}
      ${[300, 312, 324].map(x => can(x, 60, '#3d6fa8')).join('')}${[348, 360, 372].map(x => can(x, 60, '#c8953a', '#fff6dc')).join('')}
      ${[300, 312, 324].map(x => can(x, 100, '#d56f3d')).join('')}${[348, 360, 372].map(x => can(x, 100, '#c8953a', '#fff6dc')).join('')}
      ${[300, 316].map(x => `<rect x="${x}" y="138" width="12" height="18" rx="1.5" fill="#f1c95a"/>`).join('')}
      <path d="M298 44 L312 44 L300 120 Z M346 44 L360 44 L348 120 Z" fill="#fff" opacity=".18"/>
      <rect x="338" y="100" width="3" height="28" rx="1.5" fill="#d5dade"/><rect x="343" y="100" width="3" height="28" rx="1.5" fill="#d5dade"/></g>
    ${clerk}<g class="dp-counter"><rect x="148" y="150" width="142" height="56" fill="#7e6653"/><rect x="144" y="146" width="150" height="8" rx="2" fill="#a68a72"/><rect x="152" y="160" width="134" height="40" fill="#8a705b"/></g>`;
  const kid = PV.person({ hip: [0, -84], tilt: 2, head: -4, nf: [8, -4], ff: [-6, -4], nh: [40, -132], fh: [-2, -78] }, Object.assign({ x: 200, y: 238, scale: .64 }, DPV.kids[3]));
  const O = [
    { id: 'energy', x: 16, y: 90, w: 94, h: 38, label: '캔 음료 진열', art: `<g>${[20, 32, 44, 56, 68, 80].map(x => can(x, 110, '#1f2a36', '#e8ff5c')).join('')}<rect x="20" y="92" width="80" height="14" rx="2" fill="#f2e34f"/>${T(60, 102, '공부 필수템! 밤샘 OK', 6.4, '#2b2f36', 800)}</g>` },
    { id: 'ramen', x: 16, y: 132, w: 124, h: 38, label: '컵라면', art: `<g>${[20, 44, 68, 92, 116].map((x, i) => `<path d="M${x} 150 h18 l-2.5 18 h-13 z" fill="${i % 2 ? '#d9583f' : '#e9a23b'}"/><rect x="${x - 1}" y="147" width="20" height="4" rx="1" fill="#f3efe6"/>`).join('')}</g>` },
    { id: 'beer', x: 172, y: 32, w: 84, h: 56, label: '맥주 광고', art: `<g><rect x="172" y="32" width="84" height="56" rx="3" fill="#f7e6b5"/><rect x="172" y="32" width="84" height="56" rx="3" fill="none" stroke="#d9bf7c" stroke-width="1"/>
        <g transform="translate(196 74)"><circle cx="0" cy="-18" r="11" fill="#b98a5c"/><circle cx="-8" cy="-27" r="4" fill="#b98a5c"/><circle cx="8" cy="-27" r="4" fill="#b98a5c"/><ellipse cx="0" cy="-15" rx="5" ry="4" fill="#e8d2b4"/><circle cx="-4" cy="-20" r="1.3" fill="#2b2f36"/><circle cx="4" cy="-20" r="1.3" fill="#2b2f36"/><path d="M-9 -6 Q0 4 9 -6 V8 H-9 Z" fill="#b98a5c"/></g>
        <rect x="216" y="50" width="12" height="22" rx="2" fill="#d9a23a"/><rect x="216" y="46" width="12" height="6" rx="1.5" fill="#fff8e6"/>${T(240, 44, '시원한', 6.4, '#8a5a0b', 700)}${T(230, 84, '곰돌이 맥주 한 캔!', 6.4, '#8a5a0b', 800)}</g>` },
    { id: 'candy', x: 150, y: 124, w: 40, h: 26, label: '알록달록 과일 상자', art: `<g><path d="M152 146 V132 H188 V146 Z" fill="#f4eee4"/><path d="M152 132 L158 126 H194 L188 132 Z" fill="#fbf7ef"/>${[[156, '#f07fa6'], [163, '#f2c14e'], [170, '#7fcf9a'], [177, '#8fb4f2'], [184, '#c99af0']].map(([x, c]) => `<rect x="${x}" y="128" width="5" height="12" rx="2.4" fill="${c}"/><rect x="${x + 1}" y="129" width="1.4" height="9" fill="#fff" opacity=".5"/>`).join('')}${T(170, 144, '과일향', 5.4, '#8a4a63', 800)}</g>` },
    { id: 'id', x: 194, y: 98, w: 62, h: 50, label: '계산대', art: `<g>${kid}<g transform="translate(226 139)"><rect x="-4" y="-8" width="9" height="15" rx="2" fill="#c8953a"/><rect x="-4" y="-4" width="9" height="4" fill="#fff6dc"/></g></g>` },
    { id: 'receipt', x: 258, y: 126, w: 32, h: 22, label: '영수증 출력기', art: `<g><rect x="262" y="134" width="26" height="12" rx="2" fill="#5d6168"/><rect x="266" y="126" width="18" height="10" fill="#fbfaf7"/><path d="M266 128 h18 M266 131 h14" stroke="#c9c5bd" stroke-width=".8"/></g>` },
    { id: 'sign', x: 240, y: 158, w: 50, h: 40, label: '계산대 뒤 표지', art: `<g><rect x="244" y="162" width="42" height="30" rx="2" fill="#fbe9e7"/><circle cx="255" cy="177" r="8" fill="none" stroke="#c23b3b" stroke-width="2"/>${T(255, 180, '19', 7, '#c23b3b', 800)}${T(272, 174, '미만', 5.6, '#c23b3b', 800)}${T(272, 182, '판매 금지', 5, '#c23b3b', 800)}
        <path d="M258 158 L292 160 L290 196 L262 194 Z" fill="#f4d46a"/>${T(275, 176, '1+1', 9, '#8a5a0b', 800)}${T(275, 186, '행사', 6.4, '#8a5a0b', 800)}</g>` },
    { id: 'milk', x: 294, y: 132, w: 46, h: 28, label: '우유', art: `<g>${[300, 316].map(x => `<rect x="${x}" y="138" width="12" height="18" rx="1.5" fill="#fbfaf7"/><path d="M${x} 138 l6 -5 l6 5" fill="#dfe9f2"/><rect x="${x}" y="144" width="12" height="5" fill="#7fb0d8"/>`).join('')}</g>` },
  ];
  return { bg, O };
}
function dpHuntRound(el, done, ctx) {
  const P = dpHuntArt(), A = huArt('편의점 안. 왼쪽 진열대, 가운데 계산대에서 점원과 학생, 오른쪽 음료 냉장고가 있어요', P.bg, P.O);
  A.scene = A.scene.replace('class="hu-art"', 'class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice"');
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, noteTitle: '유해 환경 노트',
    targets: {
      candy: { n: '사탕처럼 꾸민 전자담배', t: '과일향과 예쁜 포장은 청소년을 끌어들이려는 거예요. 전자담배도 니코틴 중독을 만들어요.' },
      sign: { n: '가려진 판매 금지 표지', t: '술·담배를 파는 곳은 "19세 미만 판매 금지" 표지가 잘 보여야 해요.' },
      energy: { n: '공부 필수템 고카페인', t: '고카페인 음료는 청소년에게 두근거림, 불면을 부를 수 있어요. 잠이 최고의 공부 약이에요.' },
      beer: { n: '캐릭터로 꾸민 술 광고', t: '귀여운 캐릭터로 술을 친근하게 보이게 하는 광고는 조심해서 봐요.' },
      id: { n: '신분증 확인 없는 판매', t: '청소년에게 술과 담배를 파는 것은 법으로 금지예요. 신분증을 확인해야 해요.' },
    },
    decoys: { milk: '우유는 괜찮아요.', ramen: '컵라면은 괜찮아요.', receipt: '영수증 출력기는 상관없어요.' },
    title: '편의점 돋보기: 내 몸을 노리는 것',
    intro: '편의점 곳곳에 청소년 건강을 해치는 것 5가지가 숨어 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.',
    say: '건강을 해치는 것을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '연기 피해 가기로',
  });
}

// ---- 미션 B-2. 연기 피해 가기: 동네 길을 비스듬히 본 장면. 피우는 사람 둘레에 연기가 피었다 걷혀요 ----
const DP_GOAL = { bus: { e: '학교', m: '버스 정류장' }, park: { e: '놀이터', m: '놀이터' }, alley: { e: '학원', m: '학원' } };
function dpLungRound(el, done, ctx) {
  const maps = pickLv(BQ_MAPS), lvK = lv() === 'e' ? 'e' : 'm';
  const SEC = { e: 40, m: 32, h: 26 }[lv()] || 32;
  const CYC = lv() === 'e' ? { pre: 1, on: 2, off: 3 } : lv() === 'h' ? { pre: 1, on: 3, off: 2 } : { pre: 1, on: 3, off: 3 };
  const LEN = CYC.pre + CYC.on + CYC.off;
  let mi = 0, score = 0, lung = 100, live = false, tok = 0; const wrong = [], hitKinds = new Set();
  let g, me, goal, emit, t, puffs, factN = 0, cough = 0, curM = null;
  const yB = r => 78 + r * 34, wB = r => 44 + r * 4;
  const X = (c, r) => 200 + (c - 2.5) * wB(r);
  const cx = (c, r) => 200 + (c - 2) * wB(r + .5), cy = r => yB(r) + 17, sAt = r => .24 + r * .032;
  const quad = (r, c, d = 0) => `M${gpF(X(c, r) + d)} ${gpF(yB(r) + d * .6)} L${gpF(X(c + 1, r) - d)} ${gpF(yB(r) + d * .6)} L${gpF(X(c + 1, r + 1) - d)} ${gpF(yB(r + 1) - d * .6)} L${gpF(X(c, r + 1) + d)} ${gpF(yB(r + 1) - d * .6)} Z`;
  const F = gpFrame(el, `<defs>${PV.smokeDefs()}<linearGradient id="dplsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c6da"/><stop offset=".7" stop-color="#e9dcc8"/><stop offset="1" stop-color="#f3e6d2"/></linearGradient>
      <radialGradient id="dplsun" cx=".16" cy=".1" r=".9"><stop offset="0" stop-color="#fff4d6" stop-opacity=".75"/><stop offset=".45" stop-color="#fff4d6" stop-opacity=".12"/><stop offset="1" stop-color="#fff4d6" stop-opacity="0"/></radialGradient>
      <linearGradient id="dplgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8cdbb"/><stop offset="1" stop-color="#b9ab97"/></linearGradient>
      <linearGradient id="dplwall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d8c4"/><stop offset="1" stop-color="#c9b69e"/></linearGradient>
      <linearGradient id="dplhz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9dcc8" stop-opacity="0"/><stop offset="1" stop-color="#efe3cf" stop-opacity=".85"/></linearGradient>
      <filter id="dplbl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3.2"/></filter></defs>
    <rect width="400" height="250" fill="url(#dplsk)"/>
    <g class="dpl-far"></g><g class="dpl-ground"></g><g class="dpl-cells"></g><g class="dpl-fx"></g><g class="dpl-rows"></g><g class="dpl-smk"></g><rect width="400" height="250" fill="url(#dplsun)" pointer-events="none"/><g class="dpl-top"></g>`, '', 'dp-lung');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '비스듬히 내려다본 동네 길. 건물과 나무 사이로 도착 지점까지 가요');
  const A = arcadeTimerOnly(F);
  F.left.innerHTML = `<span class="bq-route" aria-label="길 ${maps.length}개">${maps.map(() => '<i></i>').join('')}</span>`;
  const P = gpPanel(F, `<div class="dp-lp"><div class="dp-lg" id="lg" aria-label="폐 건강 100"><svg viewBox="0 0 80 66" aria-hidden="true"><path d="M40 4 V24 M40 22 Q34 26 30 30 M40 22 Q46 26 50 30" stroke="#8a7f76" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path class="lf" d="M34 26 C18 22 8 38 8 52 C8 60 16 63 26 60 C33 58 35 50 35 40 Z M46 26 C62 22 72 38 72 52 C72 60 64 63 54 60 C47 58 45 50 45 40 Z" fill="#e7a7a4"/>
      <path d="M16 46 Q22 40 28 44 M64 46 Q58 40 52 44" stroke="#fff" stroke-opacity=".5" fill="none"/></svg><p><b id="lv">100</b><small>내 폐</small></p></div>
      <div class="dp-lmeta"><p class="dp-lmap" id="mn"></p><ul class="dp-lleg"><li><i class="k-s"></i>담배 연기</li><li><i class="k-v"></i>전자담배 연기 (잘 안 보여요)</li><li><i class="k-p"></i>곧 연기가 피어요</li></ul></div>
      <div class="dp-pad"><button class="bq-mv" data-d="up" aria-label="위로">▲</button><button class="bq-mv" data-d="left" aria-label="왼쪽으로">◀</button><button class="bq-mv" data-d="down" aria-label="아래로">▼</button><button class="bq-mv" data-d="right" aria-label="오른쪽으로">▶</button></div></div>`, 'dp-lpn');
  const setLung = () => {
    const lb = P.querySelector('#lg'); P.querySelector('#lv').textContent = lung; lb.setAttribute('aria-label', '폐 건강 ' + lung);
    const k = lung / 100, mix = (a, b) => Math.round(a + (b - a) * (1 - k));
    P.querySelector('.lf').setAttribute('fill', `rgb(${mix(231, 122)},${mix(167, 116)},${mix(164, 112)})`);
  };
  const phaseOf = e => (t + e.ph) % LEN;
  const smoky = (r, c) => {
    let kind = '', pre = false;
    emit.forEach(e => {
      if (Math.abs(e.r - r) + Math.abs(e.c - c) !== 1) return;
      const p = phaseOf(e);
      if (p < CYC.pre) pre = true; else if (p < CYC.pre + CYC.on) kind = kind || e.k;
    });
    return { kind, pre };
  };
  const smoker = (e, tt) => {
    const r = e.r, c = e.c, s = sAt(r), x = cx(c, r), y = cy(r) + 12, V = e.k === 'V';
    const a = { x, y, s, flip: c > 2 };
    const hx = x + (a.flip ? -1 : 1) * 14 * s / .5, hy = y - 76 * s;
    const p = phaseOf(e), puffing = p >= CYC.pre && p < CYC.pre + CYC.on;
    const pose = PV.reachTo(puffing ? 'idle' : 'stand', a, puffing ? x + (a.flip ? -4 : 4) * s : hx, puffing ? y - 96 * s : hy);
    const look = V ? DPV.man2 : DPV.man;
    const hand = puffing ? [x + (a.flip ? -4 : 4) * s, y - 96 * s] : [hx, hy];
    const stick = V ? `<rect x="${gpF(hand[0] - 2)}" y="${gpF(hand[1] - 6)}" width="4" height="9" rx="1.5" fill="#4b5563"/>` : `<path d="M${gpF(hand[0])} ${gpF(hand[1])} l${a.flip ? -6 : 6} -1.5" stroke="#f3efe6" stroke-width="1.6" stroke-linecap="round"/><circle cx="${gpF(hand[0] + (a.flip ? -6 : 6))}" cy="${gpF(hand[1] - 1.5)}" r="1.1" fill="#e2683c"/>`;
    const wisp = V ? '' : `<path d="M${gpF(hand[0] + (a.flip ? -6 : 6))} ${gpF(hand[1] - 3)} q${gpF(3 * Math.sin(tt * 3))} -6 0 -12 q${gpF(-3 * Math.sin(tt * 3))} -6 0 -12" stroke="#9aa0a7" stroke-width="1.2" fill="none" opacity=".6"/>`;
    return PV.person(pose, Object.assign({ x, y, scale: s, flip: a.flip }, look)) + stick + wisp;
  };
  const tree = (r, c) => { const x = cx(c, r), y = cy(r) + 10, s = sAt(r) / .42; return `<g transform="translate(${gpF(x)} ${gpF(y)}) scale(${gpF(s)})"><ellipse cx="0" cy="0" rx="18" ry="5" fill="#000" opacity=".12"/><rect x="-3" y="-30" width="6" height="30" rx="2" fill="#7a5a40"/><circle cx="-10" cy="-38" r="13" fill="#5f8f5c"/><circle cx="10" cy="-40" r="14" fill="#6b9b62"/><circle cx="0" cy="-54" r="15" fill="#7aa86d"/><circle cx="6" cy="-58" r="6" fill="#9cc48a" opacity=".6"/></g>`; };
  const building = (r, c) => {
    const h = 24 + r * 4, rh = 10 + r * 1.6, x0 = X(c, r) + 3, x1 = X(c + 1, r) - 3, x2 = X(c + 1, r + 1) - 3, x3 = X(c, r + 1) + 3, y0 = yB(r) + 4, y1 = yB(r + 1) - 2;
    const xm0 = (x0 + x3) / 2, xm1 = (x1 + x2) / 2, ym = (y0 + y1) / 2, fw = x2 - x3;
    const sh = `<path d="M${gpF(x2)} ${gpF(y1)} L${gpF(x2 + fw * .32)} ${gpF(y1 - 3)} L${gpF(x1 + fw * .3)} ${gpF(y0 - 2)} L${gpF(x1)} ${gpF(y0)} Z" fill="#5b4a3c" opacity=".18"/>`;
    const wall = `<path d="M${gpF(x3)} ${gpF(y1 - h)} L${gpF(x2)} ${gpF(y1 - h)} L${gpF(x2)} ${gpF(y1)} L${gpF(x3)} ${gpF(y1)} Z" fill="url(#dplwall)"/><path d="M${gpF(x3)} ${gpF(y1 - 3)} H${gpF(x2)} V${gpF(y1)} H${gpF(x3)} Z" fill="#8f7d69"/>`;
    const roofB = `<path d="M${gpF(x0)} ${gpF(y0 - h)} L${gpF(x1)} ${gpF(y0 - h)} L${gpF(xm1)} ${gpF(ym - h - rh)} L${gpF(xm0)} ${gpF(ym - h - rh)} Z" fill="#a8614c"/>`;
    const roofF = `<path d="M${gpF(xm0)} ${gpF(ym - h - rh)} L${gpF(xm1)} ${gpF(ym - h - rh)} L${gpF(x2 + 2)} ${gpF(y1 - h + 1)} L${gpF(x3 - 2)} ${gpF(y1 - h + 1)} Z" fill="#8e4c3b"/><path d="M${gpF(xm0)} ${gpF(ym - h - rh)} L${gpF(xm1)} ${gpF(ym - h - rh)}" stroke="#c98a6f" stroke-width="1.2"/><path d="M${gpF(x3 - 2)} ${gpF(y1 - h + 1)} L${gpF(x2 + 2)} ${gpF(y1 - h + 1)}" stroke="#5e3327" stroke-width="1.4"/>`;
    const wy = y1 - h + 6 + rh * .1, ww = fw * .18, wh = h * .32;
    const win = [.2, .62].map(k => { const wx = x3 + fw * k; return `<rect x="${gpF(wx - 1)}" y="${gpF(wy - 1)}" width="${gpF(ww + 2)}" height="${gpF(wh + 2)}" rx="1" fill="#efe6d7"/><rect x="${gpF(wx)}" y="${gpF(wy)}" width="${gpF(ww)}" height="${gpF(wh)}" fill="#f3d9a1"/><path d="M${gpF(wx + ww / 2)} ${gpF(wy)} V${gpF(wy + wh)}" stroke="#efe6d7" stroke-width=".8"/><rect x="${gpF(wx)}" y="${gpF(wy)}" width="${gpF(ww)}" height="${gpF(wh * .45)}" fill="#fff" opacity=".25"/>`; }).join('');
    const dx = x3 + fw * .43, dw = fw * .14;
    const door = `<rect x="${gpF(dx)}" y="${gpF(y1 - h * .5)}" width="${gpF(dw)}" height="${gpF(h * .5 - 3)}" rx="1" fill="#6f5443"/><circle cx="${gpF(dx + dw * .78)}" cy="${gpF(y1 - h * .25)}" r=".9" fill="#e7c98a"/><rect x="${gpF(dx - 2)}" y="${gpF(y1 - 3)}" width="${gpF(dw + 4)}" height="2" fill="#a89580"/>`;
    return sh + roofB + wall + win + door + roofF;
  };
  const goalArt = (r, c, m) => {
    const x = cx(c, r) + 8, y = cy(r) + 8, s = sAt(r) / .4, lab = byLv(DP_GOAL[m.id] || { e: '도착', m: '도착' });
    return `<g transform="translate(${gpF(x)} ${gpF(y)}) scale(${gpF(s)})"><rect x="-1.5" y="-44" width="3" height="44" fill="#5d6168"/><rect x="-24" y="-58" width="48" height="16" rx="3" fill="#2f6b47"/>${dpT(0, -47, lab, { s: 8, c: '#fff', w: 800 })}<path d="M-10 -2 h20" stroke="#000" stroke-opacity=".15" stroke-width="3"/></g>`;
  };
  const meA = PV.actor({ s: .4, pose: 'idle', look: DPV.me, sp: 150 });
  const putMe = (jump) => { const [r, c] = me; const o = { gx: cx(c, r), gy: cy(r) + 12, gs: sAt(r) }; if (jump) Object.assign(meA, { x: o.gx, y: o.gy, s: o.gs, gx: null, gy: null, gs: null }); else Object.assign(meA, o); };
  const drawStatic = () => {
    const sky = (y, c, op, seed) => { let d = `M0 ${y}`, x = 0, k = seed; while (x < 400) { const w = 18 + (k * 37 % 26), hh = 8 + (k * 53 % 30); d += ` V${y - hh} h${w}`; x += w; k++; } return `<path d="${d} V${y} Z" fill="${c}" opacity="${op}"/>`; };
    let lights = ''; for (let k = 0; k < 26; k++) lights += `<rect x="${(k * 61) % 396 + 2}" y="${64 + (k * 29) % 12}" width="2.2" height="2.6" fill="#f6dfa8" opacity=".7"/>`;
    $('.dpl-far').innerHTML = `<circle cx="64" cy="26" r="15" fill="#fff3d0" opacity=".9"/>${sky(80, '#b7bfc7', .55, 3)}${sky(80, '#a3a39e', .75, 11)}${lights}<rect y="40" width="400" height="40" fill="url(#dplhz)"/>${[20, 58, 96, 330, 366].map((x, k) => `<g transform="translate(${x} 80)"><circle cx="0" cy="-9" r="${8 + k % 3}" fill="#8aa37f" opacity=".8"/><circle cx="7" cy="-6" r="6" fill="#7f9a74" opacity=".8"/></g>`).join('')}<path d="M0 79.5 H400" stroke="#a89a86" stroke-width="1.5"/>`;
    let gr = `<path d="M-10 78 L410 78 L410 250 L-10 250 Z" fill="url(#dplgr)"/><path d="M${X(0, 0) - 14} 78 L${X(5, 0) + 14} 78 L${X(5, 5) + 22} 250 L${X(0, 5) - 22} 250 Z" fill="#9d8f7b" opacity=".35"/>`;
    $('.dpl-ground').innerHTML = gr;
    let cells = '';
    g.forEach((row, r) => [...row].forEach((ch, c) => {
      const walk = !/[#T]/.test(ch), lab = { '#': '건물(못 지나가요)', T: '나무(못 지나가요)', S: '담배 피우는 사람', V: '전자담배 피우는 사람', H: '출발', G: '도착' }[ch] || '길';
      cells += `<path class="dpl-c" data-r="${r}" data-c="${c}" role="button" aria-label="${r + 1}줄 ${c + 1}칸 ${lab}" d="${quad(r, c)}" fill="${walk ? ((r + c) % 2 ? '#ebe2d2' : '#e3d8c6') : '#d2c6b3'}" stroke="#c4b6a0" stroke-width=".8"/><path d="${quad(r, c, 2)}" fill="#fff" opacity="${gpF(.16 - r * .025)}" pointer-events="none"/>`;
    }));
    $('.dpl-cells').innerHTML = cells;
  };
  const rowArt = (tt) => {
    let out = '', ppl = '';
    g.forEach((row, r) => {
      [...row].forEach((ch, c) => {
        if (ch === '#') out += building(r, c);
        else if (ch === 'T') out += tree(r, c);
        else if (ch === 'G') out += goalArt(r, c, curM);
        else if (ch === 'H') out += `<path d="${quad(r, c, 8)}" fill="#f4e6b8" opacity=".9"/>`;
      });
      emit.filter(e => e.r === r).forEach(e => { ppl += smoker(e, tt); });
      if (Math.round((meA.y - 12 - 17 - 78) / 34) === r) ppl += PV.drawActor(meA, tt) + (cough > 0 ? dpT(meA.x + 12, meA.y - 92 * meA.s, '콜록', { s: 8, c: '#7a4a3a', w: 800 }) : '');
    });
    return out + ppl;
  };
  const cur = {};
  const drawFx = () => {
    let fx = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
      const s = smoky(r, c), k = r + ',' + c; cur[k] = s;
      if (!s.kind && s.pre && !/[#TSV]/.test(g[r][c])) fx += `<ellipse cx="${gpF(cx(c, r))}" cy="${gpF(cy(r))}" rx="${gpF(wB(r) * .36)}" ry="${gpF(9 + r)}" fill="none" stroke="#c9852c" stroke-width="1.6" stroke-dasharray="3 3"/>`;
      if (live && Math.abs(me[0] - r) + Math.abs(me[1] - c) === 1 && !/[#TSV]/.test(g[r][c])) fx += `<path d="${quad(r, c, 3)}" fill="#fff" fill-opacity=".35" stroke="#fff" stroke-width="1.4"/>`;
    }
    $('.dpl-fx').innerHTML = fx;
  };
  const op = {};
  const drawSmoke = tt => {
    let out = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 5; c++) {
      const k = r + ',' + c, s = cur[k] || {}, tgt = s.kind ? 1 : 0;
      op[k] = (op[k] || 0) + (tgt - (op[k] || 0)) * .12;
      if (op[k] < .03) continue;
      const V = s.kind ? s.kind === 'V' : op['k' + k] === 'V'; if (s.kind) op['k' + k] = s.kind;
      const x = cx(c, r), y = cy(r) - 10, w = wB(r);
      const blobs = [[-.22, 0, .3], [.18, -4, .28], [0, -12, .32], [-.1, -20, .22]].map(([dx, dy, rr], i) => `<circle cx="${gpF(x + dx * w + Math.sin(tt * 1.3 + i + r) * 3)}" cy="${gpF(y + dy - (tt * 6 + i * 3) % 6)}" r="${gpF(rr * w)}"/>`).join('');
      out += `<g filter="url(#dplbl)" fill="${V ? '#f2f4f6' : '#6b7078'}" opacity="${gpF(op[k] * (V ? .45 : .78))}">${blobs}</g>`;
    }
    $('.dpl-smk').innerHTML = out;
  };
  let last = 0;
  PV.loop(svg, tt => {
    const dt = Math.min(.05, tt - last); last = tt;
    if (cough > 0) { cough -= dt; meA.pose = 'bend'; } else meA.pose = 'idle';
    PV.stepActor(meA, dt);
    if (g) { $('.dpl-rows').innerHTML = rowArt(tt); drawSmoke(tt); }
  });
  const load = () => {
    const m = maps[mi]; curM = m; g = m.g; emit = []; t = 0; puffs = 0;
    g.forEach((row, r) => [...row].forEach((ch, c) => {
      if (ch === 'H') me = [r, c]; if (ch === 'G') goal = [r, c];
      if (ch === 'S' || ch === 'V') emit.push({ r, c, k: ch, ph: emit.length * 2 + 1 });
    }));
    Object.keys(op).forEach(k => delete op[k]);
    putMe(true); drawStatic(); drawFx();
    P.querySelector('#mn').textContent = `길 ${mi + 1} / ${maps.length} · ${byLv(m.name)}`;
    startPad(F, `길 ${mi + 1}: ${byLv(m.name)}`, `${SEC}초 안에 도착 표지판까지 가요. 옆 칸을 누르거나 화살표로 한 칸씩 움직여요. 연기가 피어오르는 칸에 서 있으면 폐 점수가 줄어요.`, play);
  };
  const play = () => {
    live = true; const me2 = ++tok; drawFx();
    F.say('연기가 걷힌 틈에 지나가요');
    A.timer(SEC, () => finish(false));
    const tick = () => {
      if (me2 !== tok || !live) return;
      t++;
      const s = smoky(me[0], me[1]);
      if (s.kind) {
        puffs++; hitKinds.add(s.kind); lung = Math.max(0, lung - 8); setLung(); cough = .8;
        const L = BQ_FACT[s.kind][lvK]; F.say(L[factN++ % L.length], false); buzz(false);
      }
      drawFx();
      later(svg, 500, tick);
    };
    later(svg, 500, tick);
  };
  const go = (r, c) => {
    if (!live) return;
    if (Math.abs(me[0] - r) + Math.abs(me[1] - c) !== 1) { F.say('바로 옆 칸(위, 아래, 왼쪽, 오른쪽)으로 한 칸씩 가요'); return; }
    const ch = g[r][c];
    if (ch === '#' || ch === 'T') { F.say(ch === 'T' ? '나무가 있어 지나갈 수 없어요' : '건물이라 지나갈 수 없어요'); return; }
    if (ch === 'S' || ch === 'V') { F.say('피우는 사람 쪽으로 가지 말고 돌아가요', false); return; }
    me = [r, c]; SFX.card && SFX.card(); putMe(false); drawFx();
    if (r === goal[0] && c === goal[1]) finish(true);
  };
  const move = d => { const [r, c] = me, D = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] }[d]; const nr = r + D[0], nc = c + D[1]; if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5) go(nr, nc); };
  svg.addEventListener('click', e => { const p = e.target.closest && e.target.closest('.dpl-c'); if (p) go(+p.dataset.r, +p.dataset.c); });
  P.querySelectorAll('.bq-mv').forEach(b => b.onclick = () => move(b.dataset.d));
  arKeys(el, e => { const d = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[e.key]; if (d && live) { e.preventDefault(); move(d); } });
  const finish = arrived => {
    if (!live) return; live = false; tok++; A.stop(); drawFx();
    const pts = arrived ? Math.max(0, 3 - puffs) : 0;
    score += pts; if (pts < 3) wrong.push(maps[mi].id);
    F.left.querySelectorAll('.bq-route i')[mi].className = pts === 3 ? 'ok' : pts ? 'mid' : 'no';
    buzz(pts >= 2);
    F.say(arrived ? (puffs ? `도착! 연기를 ${puffs}번 마셨어요. +${pts}점` : '연기 한 번 안 마시고 도착! +3점') : '시간이 다 됐어요. 연기 틈을 노려 빨리 지나가요', pts >= 2);
    if (arrived) meA.pose = 'cheer';
    mi++;
    later(el, 1600, () => (mi < maps.length ? load() : end()));
  };
  const end = () => {
    if (hitKinds.has('S')) wrong.push('smk'); if (hitKinds.has('V')) wrong.push('vap');
    F.say('');
    keyCard(F, {
      title: '내 숨을 지키는 법',
      points: [
        { i: '피하기', t: '담배 연기가 오면 자리를 옮겨요. 옆 사람 연기도 내 폐로 들어와요', miss: wrong.some(w => maps.some(m => m.id === w)) },
        { i: '담배 연기', t: lv() === 'e' ? '니코틴은 끊기 어렵게, 일산화탄소는 산소를 덜 가게 해요' : '니코틴(중독), 일산화탄소(산소 부족), 타르·발암물질(온몸)', miss: hitKinds.has('S') },
        { i: '전자담배', t: lv() === 'e' ? '잘 안 보여도 해로운 물질이 있어요' : '에어로졸에 니코틴, 포름알데히드, 중금속, 초미세먼지', miss: hitKinds.has('V') },
        { i: '도움', t: '가족이 끊고 싶어 하면 금연상담전화 1544-9030', miss: false },
      ],
      note: `점수 ${score} / ${maps.length * 3} · 남은 폐 점수 ${lung}`, next: '광고 속 진실로', four: true,
    }, () => done({ score, max: maps.length * 3, wrong, skipEnd: true }));
  };
  setLung();
  load();
}

// ---- 미션 B-3. 광고 속 진실: 지하철 통로 광고판. 맞는지 고른 뒤 포스터 아래 은박을 긁어요 ----
function dpAdDecor(t) {
  if (/과일향/.test(t)) return `<g transform="translate(0 0)"><rect x="-6" y="-34" width="12" height="40" rx="5" fill="#f3a6bf"/><rect x="-4" y="-44" width="8" height="12" rx="3" fill="#2b2f36"/><circle cx="22" cy="-6" r="9" fill="#e8607a"/><circle cx="-22" cy="-2" r="8" fill="#f2b84a"/><path d="M22 -15 q3 -5 7 -4" stroke="#5f8f5c" stroke-width="2" fill="none"/></g>`;
  if (/수증기/.test(t)) return `<g><circle cx="-12" cy="-16" r="12" fill="#fff" opacity=".9"/><circle cx="6" cy="-22" r="14" fill="#fff" opacity=".9"/><circle cx="18" cy="-10" r="10" fill="#fff" opacity=".9"/><rect x="-5" y="-2" width="10" height="28" rx="4" fill="#5b6270"/></g>`;
  if (/팔 수 없다/.test(t)) return `<g><circle cx="0" cy="-12" r="22" fill="#fff"/><circle cx="0" cy="-12" r="19" fill="none" stroke="#c23b3b" stroke-width="4"/>${dpT(0, -5, '19', { s: 20, c: '#c23b3b', w: 800 })}<path d="M-13 -25 L13 1" stroke="#c23b3b" stroke-width="4"/></g>`;
  if (/한 잔/.test(t)) return `<g><path d="M-12 -34 h24 l-3 36 h-18 z" fill="#fff" opacity=".85"/><path d="M-11 -20 h22 l-2 21 h-18 z" fill="#e2a948"/><path d="M-12 -34 h24" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="-4" cy="-12" r="1.6" fill="#fff6dc"/><circle cx="3" cy="-6" r="1.2" fill="#fff6dc"/></g>`;
  if (/마약/.test(t)) return `<g transform="rotate(-24)"><rect x="-22" y="-20" width="44" height="18" rx="9" fill="#fff"/><path d="M0 -20 h13 a9 9 0 0 1 0 18 h-13 z" fill="#8e7bb8"/></g>`;
  return `<g><rect x="-13" y="-38" width="26" height="44" rx="5" fill="#2b2f36"/><rect x="-10" y="-33" width="20" height="32" rx="2" fill="#dff0e4"/><path d="M-6 -20 q6 -8 12 0 q-6 8 -12 0" fill="#3f7a58"/></g>`;
}
function dpScratchRound(el, done, ctx) {
  const cards = pickLv([
    { t: '과일향 전자담배는 순해서 괜찮다', ok: false, ex: '달콤한 향은 거부감을 줄이는 장치예요. 니코틴이 들어 있으면 중독될 수 있어요', sh: '향은 미끼, 니코틴은 중독', c: '#f6dbe3' },
    { t: '전자담배에서 나오는 건 그냥 수증기다', ok: false, ex: '물방울만이 아니라 니코틴과 해로운 물질이 섞인 에어로졸이에요', sh: '해로운 물질이 섞인 에어로졸', c: '#d7ecef', lv: 'mh' },
    { t: '청소년에게는 술과 담배를 팔 수 없다', ok: true, ex: '맞아요. 청소년보호법이 청소년에게 술과 담배 파는 것을 금지해요', sh: '청소년보호법으로 금지', c: '#f4ead0' },
    { t: '딱 한 잔 정도는 괜찮다', ok: false, ex: '청소년의 뇌는 자라는 중이라 적은 술도 기억과 판단에 해로울 수 있어요', sh: '자라는 뇌에 해로워요', c: '#f3e0cf' },
    { t: '마약은 한 번만 하면 중독되지 않는다', ok: false, ex: '한 번이 다시 찾게 만드는 시작이 될 수 있어요. 처음부터 하지 않는 것이 가장 안전해요', sh: '그 한 번이 시작', c: '#e4def0' },
    { t: '담배를 끊고 싶은 청소년도 상담을 받을 수 있다', ok: true, ex: '맞아요. 금연상담전화 1544-9030에서 청소년도 상담받을 수 있어요', sh: '금연상담 1544-9030', c: '#dcecdf' },
  ]);
  let score = 0, fin = 0, ci = 0, rub = 0, phase = 'judge'; const wrong = [];
  const PX0 = 120, PX1 = 280, PY0 = 30, PY1 = 196, CY0 = 160, CY1 = 188;
  const F = gpFrame(el, `<defs><linearGradient id="dpsw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e6df"/><stop offset="1" stop-color="#d8d3c9"/></linearGradient>
      <linearGradient id="dpsf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dcdf"/><stop offset=".5" stop-color="#f3f4f5"/><stop offset="1" stop-color="#b9bdc2"/></linearGradient>
      <radialGradient id="dpsl" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <mask id="dpsm"><rect x="0" y="0" width="400" height="250" fill="#fff"/><g class="dps-holes"></g></mask></defs>
    <rect width="400" height="250" fill="url(#dpsw)"/>
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<path d="M${i * 44 - 10} 0 V206" stroke="#cfc9be" stroke-width="1"/>`).join('')}${[40, 90, 140].map(y => `<path d="M0 ${y} H400" stroke="#cfc9be" stroke-width="1"/>`).join('')}
    <rect x="0" y="0" width="400" height="12" fill="#bdb6aa"/>${[60, 200, 340].map(x => `<rect x="${x - 30}" y="12" width="60" height="4" rx="2" fill="#fffbe8"/>`).join('')}
    <path d="M0 206 H400 V250 H0 Z" fill="#a9a195"/><path d="M0 206 H400" stroke="#8f877b" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 60} 206 L${i * 70 - 30} 250" stroke="#968e82"/>`).join('')}
    <rect x="${PX0 - 8}" y="${PY0 - 8}" width="${PX1 - PX0 + 16}" height="${PY1 - PY0 + 16}" rx="3" fill="#5d6168"/><rect x="${PX0 - 4}" y="${PY0 - 4}" width="${PX1 - PX0 + 8}" height="${PY1 - PY0 + 8}" fill="#fbfaf6"/>
    <g class="dps-poster"></g>
    <rect x="${PX0}" y="${PY0}" width="${PX1 - PX0}" height="${PY1 - PY0}" fill="url(#dpsl)" pointer-events="none"/>
    <g class="dps-coat" role="button" tabindex="0" aria-label="긁어서 진실 보기"></g>
    <g class="dps-side"><rect x="24" y="60" width="60" height="90" rx="2" fill="#5d6168"/><rect x="28" y="64" width="52" height="82" fill="#e3ddd2"/>${dpT(54, 84, '2번 출구', { s: 8, c: '#3b3f46', w: 800 })}<path d="M44 104 h16 l-6 -6 M60 104 l-6 6" stroke="#3b3f46" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>
    <g class="dps-me"></g>`, elDots(cards.length), 'dp-scr');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '지하철 통로 벽의 광고판. 학생이 광고를 보고 있어요');
  const P = gpPanel(F, `<p class="dp-sq" id="sq"></p><p class="dp-sc" id="sc"></p><div class="dp-sj" id="sj"><button data-a="1">맞아요</button><button data-a="0">아니에요</button></div>`, 'dp-spn');
  const me = PV.actor({ x: 320, y: 236, s: .8, flip: true, pose: 'think', look: DPV.me });
  let last = 0;
  PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; PV.stepActor(me, dt); $('.dps-me').innerHTML = PV.drawActor(me, t); });
  const poster = (c, i) => {
    const lines = dpWrap(`"${c.t}"`, 12).slice(0, 3);
    return `<g class="dps-pg" transform="translate(0 0)"><rect x="${PX0}" y="${PY0}" width="${PX1 - PX0}" height="${PY1 - PY0}" fill="${c.c}"/>
      <rect x="${PX0}" y="${PY0}" width="${PX1 - PX0}" height="14" fill="#fff" opacity=".55"/>${dpT(PX0 + 8, PY0 + 10, `광고 ${i + 1}`, { s: 6.6, c: '#5b5f66', w: 700, a: 'start' })}${dpT(PX1 - 8, PY0 + 10, '소문판', { s: 6.6, c: '#5b5f66', w: 700, a: 'end' })}
      <g transform="translate(200 98)">${dpAdDecor(c.t)}</g>
      ${lines.map((l, k) => dpT(200, 122 + k * 13 - (lines.length - 1) * 3, l, { s: 11, c: '#23262c', w: 800 })).join('')}
      <g class="dps-truth" aria-hidden="true"><rect x="${PX0 + 10}" y="${CY0}" width="${PX1 - PX0 - 20}" height="${CY1 - CY0}" rx="4" fill="${c.ok ? '#e3f1e6' : '#f7e3df'}"/>
        ${c.ok ? `<path d="M${PX0 + 20} ${CY0 + 14} l4 4 l8 -9" stroke="#2f6b47" stroke-width="2.6" fill="none" stroke-linecap="round"/>` : `<path d="M${PX0 + 20} ${CY0 + 9} l9 9 M${PX0 + 29} ${CY0 + 9} l-9 9" stroke="#a33a2e" stroke-width="2.6" stroke-linecap="round"/>`}
        ${dpT(PX0 + 38, CY0 + 12, c.ok ? '진실: 맞아요' : '진실: 아니에요', { s: 8, c: c.ok ? '#2f6b47' : '#a33a2e', w: 800, a: 'start' })}${dpT(PX0 + 38, CY0 + 23, c.sh, { s: 7.4, c: '#3b3f46', w: 600, a: 'start' })}</g></g>`;
  };
  const coat = on => {
    $('.dps-holes').innerHTML = '';
    $('.dps-coat').innerHTML = on ? `<g mask="url(#dpsm)"><rect x="${PX0 + 8}" y="${CY0 - 2}" width="${PX1 - PX0 - 16}" height="${CY1 - CY0 + 4}" rx="5" fill="url(#dpsf)"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map(k => `<path d="M${PX0 + 14 + k * 10} ${CY0} l-6 ${CY1 - CY0}" stroke="#fff" stroke-opacity=".35"/>`).join('')}
      <g class="dps-lab">${dpT(200, CY0 + 17, phase === 'scratch' ? '여기를 긁어요' : '먼저 맞는지 골라요', { s: 8, c: '#5b5f66', w: 800 })}</g></g>` : '';
    $('.dps-coat').style.cursor = phase === 'scratch' ? 'crosshair' : 'default';
  };
  const show = (slide) => {
    const c = cards[ci]; phase = 'judge'; rub = 0;
    const html = poster(c, ci);
    if (slide) {
      const old = $('.dps-pg');
      PV.tween(svg, 420, k => { if (old) old.setAttribute('transform', `translate(${gpF(-220 * PV.ease(k))} 0)`); old && old.setAttribute('opacity', gpF(1 - k)); }, () => {
        $('.dps-poster').innerHTML = html; const ng = $('.dps-pg');
        PV.tween(svg, 420, k => ng.setAttribute('transform', `translate(${gpF(220 * (1 - PV.ease(k)))} 0)`));
      });
    } else $('.dps-poster').innerHTML = html;
    coat(true);
    P.querySelector('#sq').textContent = `광고 ${ci + 1} / ${cards.length}`;
    P.querySelector('#sc').textContent = `"${c.t}" 맞는 말일까요?`;
    P.querySelector('#sj').innerHTML = '<button data-a="1">맞아요</button><button data-a="0">아니에요</button>';
    me.pose = 'think';
    F.say(ci ? '다음 광고예요. 맞는 말인지 먼저 골라요' : '광고와 소문이 붙은 벽이에요. 맞는 말인지 먼저 골라요');
  };
  P.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.a != null && phase === 'judge') {
      const c = cards[ci], right = (b.dataset.a === '1') === c.ok; buzz(right);
      if (right) score++; else wrong.push('c' + ci);
      P.querySelectorAll('#sj button').forEach(x => { x.disabled = true; if (x === b) x.classList.add(right ? 'right' : 'miss'); });
      phase = 'scratch'; coat(true);
      P.querySelector('#sc').textContent = '광고 아래 은박을 손가락으로 긁어요. 세 번 눌러도 돼요.';
      me.pose = PV.reachTo('stand', me, PX1 - 8, (CY0 + CY1) / 2);
      F.say(right ? '좋아요. 이제 은박을 긁어서 진실을 확인해요' : '진실은 어떨까요? 은박을 긁어 봐요', right);
    } else if (b.id === 'sn') { ci++; show(true); }
  });
  const RUB = 3, PX = 60;
  const toSvg = e => { const m = svg.getScreenCTM && svg.getScreenCTM(); if (!m || !svg.createSVGPoint) return [200, (CY0 + CY1) / 2]; const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; const q = p.matrixTransform(m.inverse()); return [q.x, q.y]; };
  const hole = (x, y, r = 9) => { const lb = $('.dps-lab'); if (lb) lb.remove(); $('.dps-holes').insertAdjacentHTML('beforeend', `<circle cx="${gpF(x)}" cy="${gpF(y)}" r="${r}" fill="#000"/>`); };
  const scratch = amt => {
    if (phase !== 'scratch') return;
    rub = Math.min(RUB, rub + amt);
    if (rub >= RUB) reveal();
  };
  let lastP = null, dragged = 0;
  const coatEl = $('.dps-coat');
  coatEl.addEventListener('pointerdown', e => { lastP = [e.clientX, e.clientY]; dragged = 0; try { coatEl.setPointerCapture(e.pointerId); } catch (x) {} });
  coatEl.addEventListener('pointermove', e => {
    if (!lastP || phase !== 'scratch') return;
    const d = Math.hypot(e.clientX - lastP[0], e.clientY - lastP[1]); lastP = [e.clientX, e.clientY];
    dragged += d; const [x, y] = toSvg(e); hole(x, y, 10); scratch(d / PX);
  });
  const up = () => { lastP = null; };
  coatEl.addEventListener('pointerup', up); coatEl.addEventListener('pointercancel', up);
  const tap = () => { if (phase !== 'scratch') { F.say('먼저 아래에서 맞는지 골라요'); return; } const n = Math.floor(rub); for (let k = 0; k < 6; k++) hole(PX0 + 16 + (n * 6 + k) * 7.6, CY0 + 6 + (k % 3) * 9, 10); scratch(1); };
  coatEl.addEventListener('click', () => { if (dragged > 12) { dragged = 0; return; } tap(); });
  coatEl.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tap(); } });
  const reveal = () => {
    phase = 'shown'; const c = cards[ci];
    const tr = $('.dps-truth'); if (tr) tr.removeAttribute('aria-hidden');
    const co = $('.dps-coat g');
    if (co) PV.tween(svg, 300, k => co.setAttribute('opacity', gpF(1 - k)), () => coat(false)); else coat(false);
    fin++; elFill(F, fin); F.say(c.ex, c.ok || null);
    me.pose = c.ok ? 'cheer' : 'arms';
    P.querySelector('#sc').textContent = c.ex;
    P.querySelector('#sj').innerHTML = ci < cards.length - 1 ? '<button id="sn" class="dp-sn">다음 광고</button>' : '';
    if (fin === cards.length) later(el, 2200, end);
  };
  let extra = 0;
  const end = () => caseWave(F, { title: '진짜 권유가 왔을 때', skin: 'chat', say: '광고 말고 진짜 권유예요. 알맞게 골라요', cases: DR_SCR_CASES }, w => {
    score += w.score; wrong.push(...w.wrong); extra = w.max; lastCard();
  });
  const lastCard = () => {
    F.say('');
    keyCard(F, {
      title: '광고와 소문 따져 보기',
      points: [
        { i: '향과 디자인', t: '달콤한 향, 예쁜 모양은 거부감을 줄이려는 장치예요' },
        { i: '한 번', t: '"한 번은 괜찮아"가 가장 흔한 시작이에요' },
        { i: '법', t: '청소년에게 술과 담배를 파는 것은 금지예요. 자라는 몸을 지키려는 약속이에요' },
        { i: '도움', t: byLv({ e: '담배를 끊고 싶으면 금연상담전화 1544-9030, 약물이 걱정되면 1342(24시간)에 물어요', m: '끊고 싶다면 금연상담전화 1544-9030, 마약류 상담 1342(24시간)' }) },
      ],
      note: `점수 ${score} / ${cards.length + extra}`, next: '다음으로', four: true,
    }, () => done({ score, max: cards.length + extra, wrong, skipEnd: true }));
  };
  show(false);
}

// ---- 미션 C. 거절 회로: 거실에서 권하는 사람이 점점 다가와요. 칩으로 만든 거절이 내 말풍선으로 나가요 ----
function dpBubble(x, y, w, lines, tail, o = {}) {
  const h = 10 + lines.length * 14, tx = Math.max(x + 12, Math.min(x + w - 12, tail));
  return `<g class="${o.cls || ''}"><path d="M${x + 6} ${y} H${x + w - 6} Q${x + w} ${y} ${x + w} ${y + 6} V${y + h - 6} Q${x + w} ${y + h} ${x + w - 6} ${y + h} H${tx + 6} L${tx} ${y + h + 8} L${tx - 4} ${y + h} H${x + 6} Q${x} ${y + h} ${x} ${y + h - 6} V${y + 6} Q${x} ${y} ${x + 6} ${y} Z" fill="${o.bg || '#fff'}" stroke="${o.st || '#d6d0c4'}" stroke-width="1"/>
    ${lines.map((l, i) => dpT(x + w / 2, y + 18 + i * 14, l, { s: 10.4, c: o.c || '#23262c', w: 700 })).join('')}</g>`;
}
function dpLineRound(el, done, ctx, T, SL, E) {
  const SEC = { e: 24, m: 20, h: 16 }[lv()] || 20;
  let k = 0, score = 0, live = false, pr = 20; const wrong = [], pick = {};
  const F = gpFrame(el, `<defs><linearGradient id="dplw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe7da"/><stop offset="1" stop-color="#e3d8c6"/></linearGradient>
      <radialGradient id="dpll" cx=".5" cy=".1" r=".8"><stop offset="0" stop-color="#fff3d6" stop-opacity=".6"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
      <radialGradient id="dplv" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#5a2a22" stop-opacity="0"/><stop offset="1" stop-color="#5a2a22" stop-opacity=".5"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#dplw)"/>
    <rect x="240" y="22" width="90" height="70" rx="2" fill="#6b5846"/><rect x="244" y="26" width="82" height="62" fill="#2b3650"/><path d="M285 26 V88 M244 57 H326" stroke="#6b5846" stroke-width="3"/><circle cx="306" cy="42" r="6" fill="#f1ecd8" opacity=".9"/>
    <rect x="30" y="96" width="120" height="6" rx="2" fill="#a68a72"/>${[40, 58, 76, 96, 116].map((x, i) => `<rect x="${x}" y="${78 + (i % 2) * 4}" width="12" height="${18 - (i % 2) * 4}" rx="1.5" fill="${['#c9a45c', '#7fa3c2', '#d98b6a', '#9cb88a', '#b98fb0'][i]}"/>`).join('')}
    <path d="M0 196 H400 V250 H0 Z" fill="#b89c80"/><path d="M0 196 H400" stroke="#9e8368" stroke-width="2"/>
    <g class="dpl-sofa"><rect x="8" y="142" width="110" height="40" rx="8" fill="#7d8f8a"/><rect x="4" y="128" width="118" height="26" rx="10" fill="#8ea19b"/><rect x="12" y="180" width="6" height="14" fill="#5d4a3a"/><rect x="108" y="180" width="6" height="14" fill="#5d4a3a"/></g>
    <g class="dpl-tab"><ellipse cx="196" cy="214" rx="58" ry="10" fill="#000" opacity=".1"/><rect x="142" y="186" width="108" height="8" rx="3" fill="#8d6a4e"/><rect x="150" y="194" width="5" height="22" fill="#6f523c"/><rect x="237" y="194" width="5" height="22" fill="#6f523c"/>
      <path d="M160 186 q10 -10 20 0 z" fill="#e9b04a"/><rect x="196" y="172" width="9" height="14" rx="1.5" fill="#f4f2ee" opacity=".8"/><rect x="212" y="170" width="10" height="16" rx="1.5" fill="#c8953a"/><rect x="212" y="174" width="10" height="4" fill="#fff6dc"/><rect x="228" y="174" width="8" height="12" rx="1.5" fill="#e06b4f"/></g>
    <g class="dpl-ppl"></g><rect class="dpl-vig" width="400" height="250" fill="url(#dplv)" opacity="0" pointer-events="none"/><g class="dpl-bub"></g>
    <rect width="400" height="250" fill="url(#dpll)" pointer-events="none"/>`, elDots(T.length), 'dp-line');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '거실. 권하는 사람이 컵을 들고 나에게 다가와요');
  const A = arcadeTimerOnly(F);
  const P = gpPanel(F, `<div class="dp-prs"><small>압박</small><i><b id="pb"></b></i><em id="pn">20</em></div><p class="dp-who" id="wn"></p><div class="bq-slots dp-slots" id="sl"></div>`, 'dp-lnp');
  const sl = P.querySelector('#sl');
  const lookOf = who => /어른/.test(who) ? DPV.man : DPV.senior;
  const pu = PV.actor({ x: 150, y: 236, s: .8, pose: 'reach', look: DPV.senior, sp: 60 });
  const me = PV.actor({ x: 300, y: 236, s: .8, flip: true, pose: 'idle', look: DPV.me, sp: 110 });
  let pushLines = [], myLines = [], mood = 'idle', vig = 0, last = 0;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    PV.stepActor(pu, dt); PV.stepActor(me, dt);
    if (!pu._mv) pu.pose = PV.reachTo('reach', pu, pu.x + 44, pu.y - 92);
    if (!me._mv) me.pose = mood === 'no' ? PV.reachTo('stand', me, me.x - 30, me.y - 96) : mood === 'sad' ? 'sad' : mood === 'cheer' ? 'cheer' : 'idle';
    const cup = pu.op > .1 ? `<g transform="translate(${gpF(pu.x + 44 * pu.s / .8)} ${gpF(pu.y - 92 * pu.s / .8)})"><path d="M-5 -10 h10 l-1.5 12 h-7 z" fill="#f4f2ee" opacity=".92"/><path d="M-4.6 -5 h9.2 l-1 7 h-7.2 z" fill="#d9a23a"/></g>` : '';
    $('.dpl-ppl').innerHTML = PV.drawActor(pu, t) + cup + PV.drawActor(me, t);
    const tv = Math.max(0, (pr - 45) / 55) * .9; vig += (tv - vig) * .05; $('.dpl-vig').setAttribute('opacity', gpF(vig));
    $('.dpl-bub').innerHTML = (pushLines.length ? dpBubble(40, 12, 168, pushLines, pu.x + 6) : '') + (myLines.length ? dpBubble(214, 12, 150, myLines, me.x - 6, { bg: '#eef5ef', st: '#b9d3bf', c: '#1f4d33' }) : '');
  });
  const press = () => {
    const b = P.querySelector('#pb'); b.style.width = Math.min(100, pr) + '%'; b.classList.toggle('hi', pr > 70);
    P.querySelector('#pn').textContent = Math.round(Math.min(100, pr));
    pu.gx = Math.min(236, 130 + pr * .9); pu.gy = 236;
  };
  let sayB = null;
  const turn = () => {
    if (k >= T.length) return end();
    const r = T[k]; live = true; SL.forEach(s => { pick[s.k] = null; });
    pu.look = lookOf(r.who);
    if (me.x > 330) Object.assign(me, { x: 300, gx: null, op: 1, gop: 1, flip: true });
    mood = 'idle'; myLines = []; pr = Math.min(100, Math.max(pr, 20 + r.p * 15)); press();
    P.querySelector('#wn').innerHTML = `<b>${esc(r.who)}</b> 권유 ${k + 1} / ${T.length}`;
    pushLines = dpWrap(`"${r.s}"`, 13).slice(0, 3);
    sl.innerHTML = SL.map(s => `<div class="bq-slot" role="group" aria-label="${s.t}"><b>${s.t}</b><div class="bq-chips">${shuffle(r[s.k].map((c, i) => ({ c, i }))).map(({ c, i }) => `<button class="bq-chip" data-s="${s.k}" data-i="${i}" aria-pressed="false">${esc(c[0])}</button>`).join('')}</div></div>`).join('');
    sl.querySelectorAll('.bq-chip').forEach(b => b.onclick = () => {
      if (!live) return;
      sl.querySelectorAll(`.bq-chip[data-s="${b.dataset.s}"]`).forEach(x => { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('on'); b.setAttribute('aria-pressed', 'true'); pick[b.dataset.s] = +b.dataset.i; SFX.card && SFX.card();
      const words = SL.map(s => pick[s.k] == null ? '' : r[s.k][pick[s.k]][0]).filter(w => w && !/^…/.test(w));
      myLines = dpWrap(words.slice(0, 2).join(' '), 11).slice(0, 4);
      sayB.disabled = SL.some(s => pick[s.k] == null);
    });
    F.say(`칸마다 칩 하나씩 골라 ${SEC}초 안에 말해요`);
    sayB = F.button('이렇게 말하기', () => speak(false)); sayB.disabled = true;
    A.timer(SEC, () => speak(true));
  };
  const speak = late => {
    if (!live) return; live = false; A.stop(); F.act.innerHTML = '';
    const r = T[k]; let good = 0, why = '';
    SL.forEach(s => {
      const i = pick[s.k], c = i == null ? null : r[s.k][i];
      sl.querySelectorAll(`.bq-chip[data-s="${s.k}"]`).forEach(b => { b.disabled = true; const cc = r[s.k][+b.dataset.i]; if (cc[1]) b.classList.add('right'); else if (+b.dataset.i === i) b.classList.add('miss'); });
      if (c && c[1]) good++; else { wrong.push(`t${k + 1}-${s.k}`); if (!why) why = c ? c[2] : `${s.t} 칸을 고르지 못했어요`; }
    });
    score += good;
    const all = good === SL.length;
    pr = Math.max(5, pr + (all ? -35 : 15 - good * 5)); press();
    const act = pick.c == null ? '' : r.c[pick.c][0];
    if (all) {
      mood = 'no';
      if (/나간다|간다|떠나|일어난다/.test(act)) later(svg, 900, () => { mood = 'idle'; Object.assign(me, { gx: 440, sp: 110 }); });
      else later(svg, 1100, () => { mood = 'cheer'; });
    } else mood = 'sad';
    buzz(all);
    F.say(all ? (r.p >= 3 ? '압박이 세져도 거절 회로가 버텼어요!' : '분명한 거절! 압박이 줄었어요') : `${late ? '시간이 다 됐어요. ' : ''}${why}`, all);
    k++; elFill(F, k);
    F.button(k < T.length ? '다음 권유' : '정리하기', turn);
  };
  const end = () => {
    const miss = s => wrong.some(w => w.endsWith('-' + s));
    F.say(''); pushLines = []; myLines = [];
    keyCard(F, {
      title: E ? '거절 두 단계' : '거절 3단 콤보',
      points: [
        { i: '분명한 한마디', t: E ? '"싫어요, 안 마셔요." 짧고 분명하게' : '"아니, 안 마셔." 애매하게 미루지 않아요', miss: miss('a') },
        ...(E ? [] : [{ i: '이유·대안', t: '"내일 경기 있어", "대신 떡볶이 먹자"처럼 다른 길을 내밀어요', miss: miss('b') }]),
        { i: '행동', t: '잔을 받지 않고, 압박이 세지면 자리를 떠나요', miss: miss('c') },
        { i: '도움', t: E ? '계속 권하면 어른에게 알려요' : '협박하거나 괴롭히면 선생님께 알려요. 청소년상담 1388', miss: false },
      ],
      note: `점수 ${score} / ${T.length * SL.length}`, next: '캠프의 밤으로', four: true,
    }, () => done({ score, max: T.length * SL.length, wrong, skipEnd: true }));
  };
  press();
  startPad(F, '거절 회로 조립', `권유 ${T.length}번, 점점 세져요. 칸마다 칩 하나씩 골라 ${SEC}초 안에 "이렇게 말하기"를 눌러요.`, turn);
}

// ---- 미션 C-2. 캠프의 밤: 모닥불 둘레에서 사람들이 말을 걸어요. 말은 장면 밖 목록에 뜨고, 위험한 권유만 눌러 거절해요 ----
const DP_SEAT = [[66, 226, .64, false], [112, 182, .5, false], [168, 164, .44, false], [232, 164, .44, true], [288, 182, .5, true], [334, 226, .64, true]];
function dpPopLook(who, s) {
  if (/선배/.test(who)) return DPV.senior;
  if (/형/.test(who)) return DPV.senior2;
  if (/모르는/.test(who)) return DPV.man;
  if (/선생님/.test(who)) return DPV.man2;
  return DPV.kids[s % DPV.kids.length];
}
function dpPopRound(el, done, ctx, G) {
  const items = shuffle(pickLv(G.items)), N = items.length, LIFE = byLv(G.life) || 4.5, GAP = byLv(G.gap) || 1.5;
  const used = new Array(6).fill(null);
  let t = 0, k = 0, fin = 0, score = 0, over = false, n1 = 0, n2 = 0; const wrong = [], live = [];
  const F = gpFrame(el, `<defs><linearGradient id="dppk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121a2e"/><stop offset=".7" stop-color="#27324a"/><stop offset="1" stop-color="#3a3a3e"/></linearGradient>
      <radialGradient id="dppf" cx=".5" cy=".78" r=".55"><stop offset="0" stop-color="#f4b860" stop-opacity=".55"/><stop offset=".5" stop-color="#c46a2c" stop-opacity=".18"/><stop offset="1" stop-color="#c46a2c" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#dppk)"/>
    ${[[30, 24, 1.2], [84, 44, .9], [150, 18, 1.1], [214, 36, .8], [262, 14, 1.2], [318, 40, .9], [372, 22, 1.1], [120, 60, .7], [350, 70, .7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4efd8" opacity=".8"/>`).join('')}
    <circle cx="334" cy="34" r="10" fill="#efe9d2"/><circle cx="339" cy="31" r="9" fill="#1a2238"/>
    <path d="M0 132 L20 96 L34 132 L46 88 L64 132 L80 100 L96 132 Z M300 132 L318 92 L334 132 L350 84 L370 132 L384 98 L400 132 Z" fill="#17211f"/>
    <g transform="translate(70 132)"><path d="M0 0 L22 -30 L44 0 Z" fill="#5f6f8a"/><path d="M22 -30 L22 0" stroke="#3e4b62" stroke-width="1.4"/><path d="M16 0 L22 -10 L28 0 Z" fill="#2a3346"/></g>
    <g transform="translate(286 132)"><path d="M0 0 L20 -26 L40 0 Z" fill="#7a6a58"/><path d="M14 0 L20 -9 L26 0 Z" fill="#3b3128"/></g>
    <path d="M0 132 H400 V250 H0 Z" fill="#3b3a37"/><ellipse cx="200" cy="206" rx="170" ry="46" fill="#4a4843"/>
    <rect width="400" height="250" fill="url(#dppf)" pointer-events="none"/>
    <g class="dpp-logs">${DP_SEAT.map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s / .5})"><ellipse cx="0" cy="2" rx="22" ry="4" fill="#000" opacity=".22"/><rect x="-20" y="-10" width="40" height="11" rx="5.5" fill="#6f4f36"/><ellipse cx="20" cy="-4.5" rx="3" ry="5.5" fill="#b08a64"/></g>`).join('')}</g>
    <g class="dpp-back"></g>
    <g class="dpp-fire" transform="translate(200 206)"></g>
    <g class="dpp-front"></g><g class="dpp-tags"></g>`, '', 'dp-pop');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '수련회 밤, 모닥불 둘레 통나무 의자에 사람들이 앉아 있어요');
  const A = arcade(F, { lives: 3 });
  const bar = el.querySelector('.ar-time i'), barBox = el.querySelector('.ar-time');
  const P = gpPanel(F, `<p class="dp-ptal"><span><b id="p1">0</b> ${esc(G.labs[0])}</span><span><b id="p2">0</b> ${esc(G.labs[1])}</span><span id="pk">0 / ${N}</span></p><div class="dp-pl" id="pf" aria-live="polite"></div>`, 'dp-ppn');
  const pf = P.querySelector('#pf');
  const LOG = Object.assign({}, PV.POSE.sit, { chair: false });
  const ppl = DP_SEAT.map(([x, y, s, flip], i) => PV.actor({ x, y: y + 28 * s, s, flip, op: 0, gop: 0, pose: LOG, look: DPV.kids[i] }));
  const tags = new Array(6).fill(null);
  let last = 0;
  PV.loop(svg, tt => {
    const dt = Math.min(.05, tt - last); last = tt;
    ppl.forEach((a, i) => {
      PV.stepActor(a, dt);
      const L = used[i];
      if (!a._mv) a.pose = L && !L.done ? PV.reachTo(LOG, a, a.x + (a.flip ? -1 : 1) * 40 * a.s, a.y - 96 * a.s) : LOG;
    });
    const f = [0, 1, 2].map(i => { const h = 24 + Math.sin(tt * (7 + i) + i) * 4 + i * 4, w = 14 - i * 3; return `<path d="M${-w} 0 Q${-w * .8} ${-h * .5} ${gpF(Math.sin(tt * 5 + i) * 2)} ${gpF(-h)} Q${w * .8} ${-h * .5} ${w} 0 Z" fill="${['#c4552a', '#ee8a34', '#f8cf6a'][i]}"/>`; }).join('');
    $('.dpp-fire').innerHTML = `<ellipse cx="0" cy="2" rx="26" ry="6" fill="#221d19"/><path d="M-22 0 L20 -6 M-20 -6 L22 0" stroke="#6f4f36" stroke-width="6" stroke-linecap="round"/>${f}${[0, 1, 2].map(i => `<circle cx="${gpF(Math.sin(tt * 2 + i * 2) * 10)}" cy="${gpF(-30 - ((tt * 24 + i * 14) % 40))}" r="1" fill="#f8cf6a" opacity="${gpF(1 - ((tt * 24 + i * 14) % 40) / 40)}"/>`).join('')}`;
    const back = [1, 2, 3, 4].map(i => PV.drawActor(ppl[i], tt)).join(''), front = [0, 5].map(i => PV.drawActor(ppl[i], tt)).join('');
    $('.dpp-back').innerHTML = back; $('.dpp-front').innerHTML = front;
    $('.dpp-tags').innerHTML = tags.map((g, i) => {
      if (!g) return '';
      const a = ppl[i], hx = a.x, hy = a.y - 142 * a.s - 14, c = g === 'on' ? '#fbfaf6' : g === 'got' ? '#e3f1e6' : '#f7e3df', tx = g === 'on' ? String(i + 1) : g === 'got' ? '✓' : '!';
      return `<g transform="translate(${gpF(hx)} ${gpF(hy)})"><path d="M-10 -9 H10 Q13 -9 13 -6 V5 Q13 8 10 8 H3 L0 13 L-3 8 H-10 Q-13 8 -13 5 V-6 Q-13 -9 -10 -9 Z" fill="${c}"/>${dpT(0, 3.6, tx, { s: 10, c: g === 'on' ? '#23262c' : g === 'got' ? '#2f6b47' : '#a33a2e', w: 800 })}</g>`;
    }).join('');
  });
  const settle = (L, how) => {
    if (L.done) return; L.done = true; fin++;
    P.querySelector('#pk').textContent = `${fin} / ${N}`;
    const it = L.it, b = L.b, a = ppl[L.slot], s = L.slot;
    if (how === 'tap' && it.hit) { score++; A.hit(); buzz(true); FX.pop(true, byLv(G.pop) || '잡았다!'); P.querySelector('#p1').textContent = ++n1; b.className = 'dp-pit got'; tags[s] = 'got'; F.say(byLv(it.why), true); }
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
    Object.assign(ppl[slot], { look: dpPopLook(who, slot), gop: 1, op: .2 });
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
  startPad(F, byLv(G.title), byLv(G.intro).replace('여기저기서 말이 들려와요', '모닥불 둘레에서 말이 들려와요. 말은 장면 아래 목록에 떠요'), () => { barBox.hidden = false; tick(); });
}

// ---- 미션 D. 미끼 형광펜: 손에 든 휴대폰 속 메시지. 누른 문구로 형광펜이 움직여 칠해요 ----
function dpLureRound(el, done, ctx) {
  const M = pickLv(BQ_LURES).map(m => Object.assign({}, m, { seg: m.seg.filter(s => !s[3] || s[3].includes(lv())) }));
  let k = 0, score = 0, max = 0, live = false; const wrong = [];
  const { x, y, w } = GP_SCR, g = 'dplu';
  const pen = `<g class="dplu-pen" pointer-events="none" transform="translate(330 196) rotate(28)"><rect x="-5" y="-40" width="10" height="34" rx="3" fill="#e8d44a"/><rect x="-5" y="-40" width="10" height="9" rx="2" fill="#3b3f46"/><path d="M-5 -6 h10 l-2 8 h-6 z" fill="#f4e57a"/><path d="M-3 2 h6 l-1 4 h-4 z" fill="#f7ef9e"/></g>`;
  const F = gpFrame(el, gpPhoneScene(g, `<foreignObject x="${x}" y="${y}" width="${w}" height="236"><div xmlns="http://www.w3.org/1999/xhtml" class="gp-ad dp-lu" id="mg"></div></foreignObject>`, { bg: '#eef0f3' }) + pen, elDots(M.length), 'gp-phn dp-lure');
  const svg = F.svg, mg = el.querySelector('#mg'), penG = svg.querySelector('.dplu-pen');
  svg.setAttribute('aria-label', '밤에 두 손으로 든 휴대폰. 낯선 메시지가 와 있어요');
  const P = gpPanel(F, `<p class="dp-luh" id="lh"></p><ul class="dp-luw" id="wy" hidden></ul>`, 'dp-lupn');
  const wy = P.querySelector('#wy');
  let penAt = [330, 196], penTw = 0;
  const movePen = (b) => {
    const m = svg.getScreenCTM && svg.getScreenCTM(); if (!m || !b.getBoundingClientRect) return;
    const rs = b.getClientRects ? b.getClientRects() : [], r = rs.length ? rs[rs.length - 1] : b.getBoundingClientRect(), p = svg.createSVGPoint(); p.x = r.right - 2; p.y = r.bottom; const q = p.matrixTransform(m.inverse());
    const from = penAt.slice(), to = [q.x + 4, q.y + 4], me = ++penTw;
    const put = () => penG.setAttribute('transform', `translate(${gpF(penAt[0])} ${gpF(penAt[1])}) rotate(28)`);
    PV.tween(svg, 320, t => { if (me !== penTw) return; const e = PV.ease(t); penAt = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e - Math.sin(t * Math.PI) * 8]; put(); }, () => {
      if (me !== penTw) return; const a = penAt.slice(), park = [GP_SCR.x + GP_SCR.w + 14, a[1]];
      PV.tween(svg, 260, t => { if (me !== penTw) return; const e = PV.ease(t); penAt = [a[0] + (park[0] - a[0]) * e, a[1]]; put(); });
    });
  };
  const show = () => {
    if (k >= M.length) return cases();
    const m = M[k]; live = true; wy.hidden = true; wy.innerHTML = '';
    mg.innerHTML = `<div class="dp-luhd"><i></i><span><b>${esc(byLv(m.from))}</b><small>메시지 ${k + 1} / ${M.length}</small></span></div>
      <div class="dp-lub">${m.seg.map((s, i) => `<span class="bq-seg" role="button" tabindex="0" data-i="${i}" aria-pressed="false">${esc(byLv(s[0]))}</span>`).join(' ')}</div><p class="dp-lut">오후 11:42</p>`;
    mg.querySelectorAll('.bq-seg').forEach(b => {
      b.onclick = () => { if (!live) return; const on = b.classList.toggle('hl'); b.setAttribute('aria-pressed', on); SFX.card && SFX.card(); movePen(b); };
      b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.onclick(); } };
    });
    P.querySelector('#lh').textContent = '휴대폰 속 메시지에서 마음을 흔드는 미끼 문구만 눌러 칠해요. 다시 누르면 지워져요.';
    F.say('미끼 문구만 눌러 칠해요');
    F.button('다 칠했어요', check);
  };
  const check = () => {
    if (!live) return; live = false; F.act.innerHTML = '';
    const m = M[k]; let hit = 0, fa = 0, n = 0; const notes = [];
    mg.querySelectorAll('.bq-seg').forEach(b => {
      const s = m.seg[+b.dataset.i], hl = b.classList.contains('hl'); b.disabled = true; b.setAttribute('aria-disabled', 'true'); b.removeAttribute('tabindex');
      if (s[1]) { n++; if (hl) { hit++; b.classList.add('right'); } else { b.classList.add('missed'); wrong.push(s[1]); } notes.push([hl, s[2]]); }
      else if (hl) { fa++; b.classList.add('miss'); }
    });
    const got = Math.max(0, hit - fa); score += got; max += n;
    if (fa) wrong.push('over');
    P.querySelector('#lh').textContent = got === n ? `미끼 ${n}개를 모두 찾았어요.` : `미끼 ${n}개 가운데 ${hit}개를 찾았어요. 점선은 놓친 미끼예요.`;
    wy.hidden = false; wy.innerHTML = notes.map(([h, t]) => `<li class="${h ? 'ok' : 'no'}">${esc(t)}</li>`).join('') + (fa ? `<li class="no">미끼가 아닌 말까지 칠했어요 (−${fa})</li>` : '');
    buzz(got === n);
    F.say(got === n ? `미끼 ${n}개를 모두 찾았어요!` : `미끼 ${n}개 가운데 ${hit}개를 찾았어요${fa ? `, 괜찮은 말 ${fa}개를 칠했어요` : ''}`, got === n);
    k++; elFill(F, k);
    F.button(k < M.length ? '다음 메시지' : '미끼를 받았을 때', show);
  };
  let extra = 0;
  const cases = () => { F.act.innerHTML = ''; mg.innerHTML = ''; wy.hidden = true; P.querySelector('#lh').textContent = ''; caseWave(F, { title: '미끼를 받았을 때', skin: 'paper', say: '진짜로 미끼가 왔어요. 알맞게 골라요', cases: BQ_LURE_CASES }, w2 => {
    score += w2.score; wrong.push(...w2.wrong); extra = w2.max; end();
  }); };
  const end = () => {
    const has = (...t) => t.some(v => wrong.includes(v));
    F.say('');
    keyCard(F, {
      title: '미끼 문구 사전',
      points: [
        { i: '과장', t: '"먹기만 하면", "효과 보장", "키가 쑥쑥"은 지나친 말이에요', miss: has('ex', 'mood') },
        { i: lv() === 'e' ? '모르는 것' : '처방 없이', t: lv() === 'e' ? '모르는 사람이 주는 사탕, 젤리, 음료는 먹지 않아요' : '처방이 필요한 약을 처방 없이, 성분을 숨기고 파는 것은 위험해요', miss: has('rx', 'unk', 'free', 'l1', 'l4') },
        { i: '비밀·서두름', t: lv() === 'h' ? '"비밀로 해", "코인으로만", "대화방 자동 삭제"는 불법 거래의 위험 신호예요' : '"비밀로 해", "오늘만", "한 번은 괜찮아"는 위험 신호예요', miss: has('secret', 'rush', 'once', 'info', 'l5') },
        { i: '도움', t: lv() === 'e' ? '먹고 어지러우면 바로 어른과 119' : '마약류 상담 1342(24시간), 위급하면 119, 수상한 판매는 112', miss: has('l2', 'l3') },
      ],
      note: `점수 ${score} / ${max + extra}`, next: '결정의 순간으로', four: true,
    }, () => done({ score, max: max + extra, wrong, skipEnd: true }));
  };
  startPad(F, '미끼 문구 형광펜', `메시지 ${M.length}개. 미끼 문구만 눌러 칠하고 "다 칠했어요"를 눌러요. 괜찮은 말을 칠하면 점수가 줄어요.`, show);
}

// ---- 결정의 순간: 하늘이의 한 달. 장면마다 한 장의 그림, 고른 것에 따라 사람들이 움직여요 ----
function ddcScene() {
  let svg = null, LP = null, S = null, last = 0;
  const street = () => `<defs><linearGradient id="ddsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9b98f"/><stop offset="1" stop-color="#f4dcc0"/></linearGradient></defs>
    <rect width="400" height="250" fill="url(#ddsk)"/>
    <rect x="20" y="30" width="230" height="170" fill="#cdbfae"/><rect x="20" y="30" width="230" height="8" fill="#b3a490"/>
    <rect x="48" y="50" width="150" height="26" rx="3" fill="#2f4f6f"/>${dpT(123, 68, lv() === 'e' ? '놀이터 가는 길' : '바른 수학 학원', { s: 11, c: '#fff', w: 800 })}
    ${[40, 100, 160, 212].map(x => `<rect x="${x}" y="92" width="34" height="40" fill="#e9eef2"/><path d="M${x + 17} 92 V132" stroke="#b3a490"/>`).join('')}
    <rect x="96" y="146" width="44" height="54" fill="#6f5f52"/><rect x="100" y="150" width="36" height="50" fill="#a9c2cf" opacity=".6"/>
    <rect x="262" y="60" width="138" height="140" fill="#d9cdbd"/>${[276, 330].map(x => `<rect x="${x}" y="80" width="40" height="30" fill="#e9eef2"/>`).join('')}
    <path d="M340 200 V100" stroke="#5d6168" stroke-width="3"/><path d="M340 100 q14 0 18 8" stroke="#5d6168" stroke-width="3" fill="none"/><ellipse cx="358" cy="110" rx="8" ry="3" fill="#f4e6b8"/>
    <path d="M0 200 H400 V250 H0 Z" fill="#b5aca0"/><path d="M0 200 H400" stroke="#9b9185" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${i * 66} 200 L${i * 76 - 30} 250" stroke="#a39a8e"/>`).join('')}`;
  const home = () => `<defs><linearGradient id="ddhw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#efe7da"/><stop offset="1" stop-color="#e3d8c6"/></linearGradient></defs>
    <rect width="400" height="250" fill="url(#ddhw)"/>
    <rect x="248" y="24" width="96" height="74" rx="2" fill="#7a6350"/><rect x="252" y="28" width="88" height="66" fill="#bfd6e2"/><path d="M296 28 V94 M252 61 H340" stroke="#7a6350" stroke-width="3"/>
    <rect x="30" y="96" width="120" height="6" rx="2" fill="#a68a72"/>${[40, 60, 82, 104, 124].map((x, i) => `<rect x="${x}" y="${78 + (i % 2) * 4}" width="13" height="${18 - (i % 2) * 4}" rx="1.5" fill="${['#c9a45c', '#7fa3c2', '#d98b6a', '#9cb88a', '#b98fb0'][i]}"/>`).join('')}
    <path d="M0 196 H400 V250 H0 Z" fill="#b89c80"/><path d="M0 196 H400" stroke="#9e8368" stroke-width="2"/>`;
  const sofa = `<g><rect x="8" y="142" width="110" height="40" rx="8" fill="#7d8f8a"/><rect x="4" y="128" width="118" height="26" rx="10" fill="#8ea19b"/><rect x="12" y="180" width="6" height="14" fill="#5d4a3a"/><rect x="108" y="180" width="6" height="14" fill="#5d4a3a"/></g>`;
  const feast = `<g><ellipse cx="200" cy="222" rx="72" ry="10" fill="#000" opacity=".1"/><rect x="132" y="194" width="136" height="9" rx="3" fill="#8d6a4e"/><rect x="140" y="203" width="6" height="20" fill="#6f523c"/><rect x="254" y="203" width="6" height="20" fill="#6f523c"/>
    <ellipse cx="166" cy="192" rx="16" ry="4" fill="#f4f2ee"/><path d="M154 190 q12 -10 24 0 z" fill="#d98b6a"/><ellipse cx="206" cy="192" rx="14" ry="4" fill="#f4f2ee"/>${[198, 204, 210].map((x, i) => `<circle cx="${x}" cy="187" r="3.4" fill="${['#e0603c', '#f2b84a', '#9cb88a'][i]}"/>`).join('')}<rect x="236" y="176" width="9" height="16" rx="2" fill="#5f8a63"/></g>`;
  const desk = `<g><rect x="60" y="150" width="120" height="8" rx="2" fill="#8d6a4e"/><rect x="66" y="158" width="6" height="40" fill="#6f523c"/><rect x="168" y="158" width="6" height="40" fill="#6f523c"/><path d="M96 150 v-26 l-14 -6" stroke="#8d8578" stroke-width="2.4" fill="none"/><path d="M76 116 l14 -8 l10 10 z" fill="#e7dcc6"/></g>`;
  const hall = () => `${PV.room({ board: false, window: true, door: false, cab: false, lockers: true })}<rect x="250" y="84" width="46" height="86" fill="#8a7461"/><rect x="254" y="88" width="38" height="82" fill="#a58b72"/><circle cx="286" cy="130" r="2" fill="#e0d9cc"/><rect x="248" y="70" width="50" height="12" rx="2" fill="#2f6b47"/>${dpT(273, 79, '보건실', { s: 7.6, c: '#fff', w: 800 })}<g><rect x="110" y="178" width="96" height="8" rx="2" fill="#9b7a58"/><path d="M116 186 v18 M200 186 v18" stroke="#6f523c" stroke-width="4"/></g>`;
  const night = `<rect width="400" height="250" fill="#1d2433" opacity=".45"/>`;
  const BG = {
    street, home: () => home() + sofa + feast, room: () => home() + desk + night, hall,
    med: () => home() + `<g><rect x="60" y="150" width="130" height="8" rx="2" fill="#8d6a4e"/><rect x="66" y="158" width="6" height="40" fill="#6f523c"/><rect x="178" y="158" width="6" height="40" fill="#6f523c"/><g transform="translate(150 140) scale(.6)">${dpItem('box', '', 'ddm')}</g><rect x="92" y="138" width="26" height="12" rx="2" fill="#f4f2ee"/><path d="M92 141 h26" stroke="#c23b3b" stroke-width="2"/></g>`,
  };
  const SEN = lv() === 'e' ? DPV.senior2 : DPV.senior;
  const SETS = {
    n1: { bg: 'street', aria: '학원 앞 길. 선배가 전자담배를 내밀고, 나는 그 앞에 서 있어요', a: { sn: { x: 170, y: 236, s: .8, pose: 'reach', look: SEN }, me: { x: 256, y: 236, s: .8, flip: true, pose: 'idle', look: DPV.me } }, prop: lv() === 'e' ? 'cig' : 'vape' },
    n2: { bg: 'med', aria: '거실 식탁 옆. 친구가 약통에서 꺼낸 알약을 건네요', a: { fr: { x: 214, y: 236, s: .8, pose: 'reach', look: DPV.kids[1] }, me: { x: 292, y: 236, s: .8, flip: true, pose: 'idle', look: DPV.me } }, prop: 'pill' },
    n3: { bg: 'home', aria: '명절 거실. 친척 어른이 잔을 내밀어요', a: { un: { x: 110, y: 240, s: .84, pose: 'reach', look: DPV.man }, me: { x: 300, y: 238, s: .8, flip: true, pose: 'idle', look: DPV.me } }, prop: 'glass' },
    n4: { bg: 'room', aria: '밤, 내 방. 나는 휴대폰으로 광고를 보고 있어요', a: { me: { x: 230, y: 238, s: .82, pose: 'phone', look: DPV.me } } },
    n5: { bg: 'hall', aria: '복도 의자에 친구가 고개를 숙이고 앉아 있어요. 옆에 보건실 문이 있어요', a: { fr: { x: 150, y: 206, s: .62, pose: { hip: [0, -46], tilt: 20, head: 34, nf: [36, -4], ff: [30, -4], nh: [26, -60], fh: [20, -62] }, look: DPV.kids[3] }, me: { x: 110, y: 238, s: .8, pose: 'idle', look: DPV.me } } },
  };
  const propAt = (a, k) => {
    const h = [a.x + (a.flip ? -1 : 1) * 44 * a.s, a.y - 92 * a.s];
    if (k === 'vape') return `<rect x="${gpF(h[0] - 2)}" y="${gpF(h[1] - 8)}" width="5" height="12" rx="2" fill="#f3a6bf"/>`;
    if (k === 'cig') return `<path d="M${gpF(h[0])} ${gpF(h[1])} l${a.flip ? -8 : 8} -2" stroke="#f3efe6" stroke-width="2" stroke-linecap="round"/><circle cx="${gpF(h[0] + (a.flip ? -8 : 8))}" cy="${gpF(h[1] - 2)}" r="1.3" fill="#e2683c"/>`;
    if (k === 'pill') return `<g transform="translate(${gpF(h[0])} ${gpF(h[1] - 3)})"><rect x="-5" y="-2" width="10" height="4.4" rx="2.2" fill="#fff"/><rect x="0" y="-2" width="5" height="4.4" rx="2.2" fill="#e27b6a"/></g>`;
    if (k === 'glass') return `<g transform="translate(${gpF(h[0])} ${gpF(h[1])})"><path d="M-4 -10 h8 l-1 11 h-6 z" fill="#f4f2ee" opacity=".9"/><path d="M-3.6 -5 h7.2 l-.8 6 h-5.6 z" fill="#d9a23a"/></g>`;
    return '';
  };
  const note = (x, y, txt, col = '#2f6b47') => () => `<g><rect x="${x - 56}" y="${y - 12}" width="112" height="18" rx="4" fill="#fbfaf7" opacity=".95"/>${dpT(x, y + 1, txt, { s: 8, c: col, w: 700 })}</g>`;
  const talk = (a, txt, col = '#2f6b47') => () => {
    if (a.x > 392) return '';
    const w = [...txt].length * 7.4 + 16, hy = a.y - 168 * a.s, x = Math.min(400 - w / 2 - 4, Math.max(w / 2 + 4, a.x)), y = hy - 14, tx = Math.min(x + w / 2 - 8, Math.max(x - w / 2 + 8, a.x));
    return `<g><path d="M${gpF(x - w / 2)} ${gpF(y - 10)} H${gpF(x + w / 2)} V${gpF(y + 8)} H${gpF(tx + 4)} L${gpF(tx)} ${gpF(y + 14)} L${gpF(tx - 4)} ${gpF(y + 8)} H${gpF(x - w / 2)} Z" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/>${dpT(x, y + 2, txt, { s: 8.4, c: col, w: 700 })}</g>`;
  };
  const puff = a => t => [0, 1, 2].map(i => { const p = (t * .6 + i / 3) % 1; return `<circle cx="${gpF(a.x - 6 + Math.sin(p * 6 + i) * 6)}" cy="${gpF(a.y - 118 * a.s - p * 50)}" r="${gpF(5 + p * 12)}" fill="#8e949b" opacity="${gpF((1 - p) * .5)}"/>`; }).join('');
  const glow = (a, col) => t => `<circle cx="${gpF(a.x + 16 * a.s)}" cy="${gpF(a.y - 128 * a.s)}" r="${gpF((22 + Math.sin(t * 8) * 4) * a.s)}" fill="${col}" opacity=".35"/>`;
  const build = id => {
    const st = SETS[id] || SETS.n1;
    svg.innerHTML = `<g class="pv-world">${BG[st.bg]()}<g class="ddc-act"></g><g class="ddc-fx"></g></g><rect class="ddc-dim" width="400" height="250" fill="#0d0f12" opacity="0" pointer-events="none"/>`;
    S = { id, a: {}, dim: 0, gdim: 0, fx: null, prop: st.prop || '', holder: null };
    Object.entries(st.a).forEach(([k, o]) => { S.a[k] = PV.actor(Object.assign({}, o)); });
    S.holder = S.a.sn || S.a.fr || S.a.un || null;
    if (id === 'n5') S.holder = null;
    svg.setAttribute('aria-label', st.aria);
  };
  const render = (t, dt) => {
    const order = Object.values(S.a).sort((p, q) => p.y - q.y);
    order.forEach(a => PV.stepActor(a, dt));
    svg.querySelector('.ddc-act').innerHTML = order.map(a => PV.drawActor(a, t) + (a === S.holder && S.prop ? propAt(a, S.prop) : '')).join('');
    S.dim += (S.gdim - S.dim) * Math.min(1, dt * 2); svg.querySelector('.ddc-dim').setAttribute('opacity', gpF(S.dim));
    svg.querySelector('.ddc-fx').innerHTML = S.fx ? S.fx(t) : '';
  };
  const no = m => PV.reachTo('stand', m, m.x + (m.flip ? -30 : 30), m.y - 96 * m.s);
  return {
    mount(el) { svg = el; },
    show(id) { if (LP) LP.stop(); build(id); last = 0; LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); }); },
    react(id, c) {
      const a = S.a, me = a.me, good = c.tag === 'good', bad = c.tag === 'bad';
      if (id === 'n1') {
        if (good) { me.pose = no(me); S.fx = talk(me, '"아니, 안 해."'); later(svg, 900, () => { me.pose = 'idle'; Object.assign(me, { gx: 440, sp: 100 }); a.sn.pose = 'sad'; S.prop = ''; }); }
        else if (bad) { S.holder = me; me.pose = PV.reachTo('stand', me, me.x - 8, me.y - 98 * me.s); a.sn.pose = 'cheer'; S.fx = puff(me); S.gdim = .18; later(svg, 1500, () => { me.pose = 'bend'; S.fx = note(256, 40, '목이 따갑고 어지러워요', '#a3463b'); }); }
        else { me.pose = 'hip'; S.fx = talk(me, '"나중에..."', '#8a5a0b'); later(svg, 1400, () => { S.fx = note(210, 40, '다음 날 또 권했어요', '#8a5a0b'); }); }
      }
      if (id === 'n2') {
        if (good) { me.pose = no(me); S.fx = talk(me, '"남의 약은 안 먹어"'); later(svg, 1000, () => { a.mom = PV.actor({ x: 440, y: 238, s: .84, flip: true, pose: 'idle', look: DPV.mom, gx: 350, sp: 110, then: m => { m.pose = PV.reachTo('reach', m, 230, 150); S.prop = ''; S.fx = note(250, 40, '어른이 약을 치웠어요'); } }); }); }
        else if (bad) { S.holder = me; me.pose = PV.reachTo('stand', me, me.x - 6, me.y - 100 * me.s); S.gdim = .22; later(svg, 1300, () => { me.pose = 'sad'; S.fx = note(292, 40, '심장이 두근거려요', '#a3463b'); }); }
        else { S.holder = me; me.pose = PV.reachTo('stand', me, me.x + 4, me.y - 60 * me.s); S.fx = note(250, 40, '주머니 속 약, 누가 먹을 뻔했어요', '#8a5a0b'); }
      }
      if (id === 'n3') {
        if (good) { me.pose = PV.reachTo('stand', me, me.x - 20, me.y - 110 * me.s); S.fx = () => `<g transform="translate(${gpF(me.x - 20 * me.s / .8 * 1)} ${gpF(me.y - 110 * me.s)})"><path d="M-4 -10 h8 l-1 11 h-6 z" fill="#f4f2ee"/><path d="M-3.6 -6 h7.2 l-.8 7 h-5.6 z" fill="#f2a33a"/></g>` + talk(me, '"저는 주스 마실게요"')(); later(svg, 1000, () => { a.un.pose = 'cheer'; S.prop = ''; }); }
        else { S.holder = me; Object.assign(me, { gx: 190, sp: 80, then: m => { m.pose = PV.reachTo('stand', m, m.x - 6, m.y - 100 * m.s); S.gdim = bad ? .25 : .12; later(svg, 1200, () => { m.pose = bad ? 'bend' : 'sad'; S.fx = note(200, 40, bad ? '속이 울렁거려요' : '머리가 아파요', '#a3463b'); }); } }); }
      }
      if (id === 'n4') {
        if (good) { me.pose = 'stand'; S.fx = note(230, 40, '성분 모르는 제품은 안 사요'); later(svg, 900, () => { me.pose = 'hip'; }); }
        else if (bad) { S.fx = glow(me, '#e24b3c'); S.gdim = .2; later(svg, 1500, () => { me.pose = 'sad'; }); }
        else { S.fx = t => glow(me, '#f2b84a')(t) + note(230, 40, '후기도 광고일 수 있어요', '#8a5a0b')(); }
      }
      if (id === 'n5') {
        if (good) Object.assign(me, { gx: 196, gy: 206, gs: .62, then: m => { m.pose = 'point'; m.flip = true; S.fx = note(180, 40, '"보건 선생님께 같이 가 보자"'); later(svg, 1200, () => { a.fr.pose = 'stand'; Object.assign(a.fr, { gx: 262, gy: 176, gs: .5, sp: 50 }); Object.assign(m, { pose: 'idle', wait: .4, gx: 236, gy: 180, gs: .5, sp: 50 }); }); } });
        else { me.pose = bad ? 'point' : 'arms'; a.fr.pose = { hip: [0, -46], tilt: 26, head: 40, nf: [36, -4], ff: [30, -4], nh: [20, -50], fh: [16, -52] }; S.fx = note(150, 40, bad ? '친구가 말을 멈췄어요' : '혼자 애쓰다 다시 피웠어요', '#a3463b'); }
      }
    },
  };
}

// ---- 첫 화면 움직이는 그림: 내 몸 지도. 네 구역이 차례로 켜지고, 그 구역을 지키는 행동이 움직여요 ----
function dpOrgans(x, y, s, lit) {
  const L = k => lit === k ? .92 : .2, st = k => lit === k ? ' stroke="#fff" stroke-width="1" stroke-opacity=".8"' : '';
  return `<g transform="translate(${gpF(x)} ${gpF(y)}) scale(${gpF(s)})">
    <path opacity="${L('q3')}"${st('q3')} d="M-6 -153 C-7 -159 -1 -162 2 -160 C6 -163 11 -158 9 -153 C11 -148 6 -145 2 -147 C-2 -145 -8 -148 -6 -153 Z" fill="#e8a7b8"/>
    <g opacity="${L('q2')}"><path${st('q2')} d="M-1 -126 C-10 -128 -14 -118 -14 -108 C-14 -102 -9 -100 -4 -102 C-1 -103 -1 -110 -1 -118 Z M5 -126 C14 -128 18 -118 18 -108 C18 -102 13 -100 8 -102 C5 -103 5 -110 5 -118 Z" fill="#e7a7a4"/><path d="M2 -137 V-124 M2 -125 Q-1 -123 -3 -120 M2 -125 Q5 -123 7 -120" stroke="#b98f88" stroke-width="1.2" fill="none"/></g>
    <path opacity="${L('q4')}"${st('q4')} d="M4 -110 C2 -114 -3 -113 -2 -108 C-1 -105 4 -102 4 -102 C4 -102 9 -105 10 -108 C11 -113 6 -114 4 -110 Z" fill="#c25d6a"/>
    <path opacity="${L('q1')}"${st('q1')} d="M-6 -92 C-10 -84 -5 -76 3 -77 C11 -78 13 -86 8 -91 C4 -95 -2 -95 -6 -92 Z" fill="#e3b277"/></g>`;
}
if (typeof HERO === 'object') HERO.drug = cover => {
  if (!cover || typeof PV !== 'object' || !HERO.mount) return;
  const Z = [['q1', '배', '약은 내 것만, 설명서대로'], ['q2', '폐', '연기는 피해서 지나가요'], ['q3', '뇌', '"아니, 안 마셔." 분명하게'], ['q4', '마음', '미끼 문구는 칠해서 걸러요']];
  const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="내 몸 지도. 학생의 몸 안 배, 폐, 뇌, 마음 구역이 차례로 켜지고, 옆에서 그 구역을 지키는 행동이 움직여요">
    <defs>${PV.smokeDefs()}<linearGradient id="dph0w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef1ec"/><stop offset="1" stop-color="#dde3da"/></linearGradient>${dpItemDefs('dph0')}</defs>
    <rect width="400" height="250" fill="url(#dph0w)"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 56} 14 V250" stroke="#d3d9cf" stroke-width="1"/>`).join('')}
    <path d="M0 214 H400 V250 H0 Z" fill="#c9cfc3"/>
    <g class="who"></g><g class="org"></g><g class="vig"></g><g class="lab"></g></svg>`;
  HERO.mount(cover, { svg, title: '내 몸 지도, 네 구역을 지켜요', sub: '배는 바른 약, 폐는 연기 피하기, 뇌는 술 거절, 마음은 미끼 걸러 내기로 지켜요', period: 16, still: .3, tick(s, k) {
    const zi = Math.min(3, Math.floor(k * 4)), ph = (k * 4) % 1, z = Z[zi][0];
    const me = { x: 130, y: 226, s: 1.02, flip: false };
    const pose = z === 'q1' ? PV.reachTo('stand', me, 178, 150) : z === 'q2' ? (ph < .5 ? 'idle' : PV.reachTo('stand', me, 170, 118)) : z === 'q3' ? PV.reachTo('stand', me, 176, 108) : 'phone';
    const mx = z === 'q2' ? me.x - Math.min(1, ph * 2) * 14 : me.x;
    s.querySelector('.who').innerHTML = PV.person(pose, Object.assign({ x: mx, y: me.y, scale: me.s, flip: false }, DPV.me));
    s.querySelector('.org').innerHTML = dpOrgans(mx + 1, me.y, me.s, z);
    let v = '';
    if (z === 'q1') v = `<g transform="translate(206 ${gpF(196 - Math.sin(ph * Math.PI) * 4)})">${dpItem('box', '', 'dph0')}</g><g transform="translate(${gpF(196 + Math.sin(ph * 6) * 8)} 160)"><circle r="14" fill="#fff" fill-opacity=".35" stroke="#5b6270" stroke-width="3"/><path d="M10 10 l12 12" stroke="#5b6270" stroke-width="4" stroke-linecap="round"/></g>`;
    if (z === 'q2') v = [0, 1, 2, 3].map(i => { const p = (ph * 1.2 + i / 4) % 1; return `<circle cx="${gpF(230 + p * 50)}" cy="${gpF(120 - p * 30 + Math.sin(p * 7 + i) * 6)}" r="${gpF(8 + p * 14)}" fill="#8e949b" opacity="${gpF((1 - p) * .6)}" filter="url(#pvblur)"/>`; }).join('');
    if (z === 'q3') v = `<g transform="translate(${gpF(206 + ph * 30)} 206) rotate(${gpF(ph * 12)})"><path d="M-6 -20 h12 l-2 20 h-8 z" fill="#f4f2ee" opacity=".92"/><path d="M-5.4 -12 h10.8 l-1.2 12 h-8.4 z" fill="#d9a23a"/></g><rect x="188" y="206" width="80" height="6" rx="2" fill="#8d6a4e"/>`;
    if (z === 'q4') v = `<g transform="translate(176 110)"><rect x="-4" y="0" width="92" height="40" rx="8" fill="#fff"/><rect x="6" y="9" width="${gpF(60 * Math.min(1, ph * 1.6))}" height="8" rx="2" fill="#f4e36a"/>${dpT(8, 16, '공부 잘되는 약 있어요', { s: 7.4, w: 700, a: 'start' })}${dpT(8, 30, '궁금한 건 물어보세요', { s: 7.4, w: 500, c: '#5b6270', a: 'start' })}</g>`;
    s.querySelector('.vig').innerHTML = v;
    s.querySelector('.lab').innerHTML = Z.map(([id, n, t], i) => { const on = i === zi; return `<g transform="translate(292 ${52 + i * 40})" opacity="${on ? 1 : .5}"><rect x="0" y="0" width="100" height="32" rx="6" fill="${on ? '#1b1d22' : '#fbfaf7'}"/>${dpT(10, 14, n + ' 구역', { s: 8, c: on ? '#fff' : '#23262c', w: 800, a: 'start' })}${dpT(10, 26, t, { s: 6.2, c: on ? '#d8dbe0' : '#6b6f76', w: 600, a: 'start' })}</g>`; }).join('');
  } });
};

// ---- 스테이지 그림 ----
function dpQuestPro(id) {
  const wrap = (inner, label) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
  if (id === 'q1') {
    const g = 'dpq1', SL = [[130, 70, 'bottle'], [200, 70, 'box'], [130, 110, 'pouch'], [200, 110, 'pill'], [166, 150, 'bottle']];
    const inner = SL.map(([x, y, k]) => `<g transform="translate(${x} ${y})">${dpItem(k, '', g)}</g>`).join('');
    return wrap(`<defs>${dpCabDefs(g)}${dpItemDefs(g)}</defs>${dpBath(g)}${dpCab(g, 1, inner)}${dpBin(232, 238)}${PV.person(PV.reachTo('stand', { x: 290, y: 242, s: .82, flip: true }, 214, 110), Object.assign({ x: 290, y: 242, scale: .82, flip: true }, DPV.me))}`, '미션 A: 욕실 거울 약장을 열고 약을 살펴보는 모습');
  }
  if (id === 'q2') {
    const sm = [0, 1, 2, 3].map(i => `<circle cx="${130 + i * 14}" cy="${140 - i * 10}" r="${12 + i * 5}" fill="#7a8088" opacity="${.5 - i * .08}"/>`).join('');
    return wrap(`<rect width="400" height="250" fill="#dfe8ec"/>${[0, 1, 2, 3, 4].map(j => `<rect x="${j * 90 - 20}" y="${60 + (j * 17) % 30}" width="70" height="${140 - (j * 17) % 30}" fill="#d4ccbf"/>`).join('')}<path d="M0 196 H400 V250 H0 Z" fill="#bdb6a9"/>
      ${PV.person(PV.reachTo('stand', { x: 110, y: 232, s: .78 }, 132, 150), Object.assign({ x: 110, y: 232, scale: .78 }, DPV.man))}<path d="M132 150 l7 -2" stroke="#f3efe6" stroke-width="2" stroke-linecap="round"/>${sm}
      ${PV.person(PV.walkPose(1.2), Object.assign({ x: 290, y: 236, scale: .8, flip: false }, DPV.me))}<path d="M240 222 Q300 180 360 206" stroke="#2f6b47" stroke-width="2.4" stroke-dasharray="5 5" fill="none"/>`, '미션 B: 담배 연기를 피해 돌아가는 길');
  }
  if (id === 'q3') {
    return wrap(`<rect width="400" height="250" fill="#efe7da"/><rect x="248" y="24" width="90" height="70" fill="#6b5846"/><rect x="252" y="28" width="82" height="62" fill="#2b3650"/><path d="M0 196 H400 V250 H0 Z" fill="#b89c80"/>
      ${PV.person(PV.reachTo('reach', { x: 150, y: 236, s: .8 }, 194, 162), Object.assign({ x: 150, y: 236, scale: .8 }, DPV.senior))}<g transform="translate(194 162)"><path d="M-5 -10 h10 l-1.5 12 h-7 z" fill="#f4f2ee"/><path d="M-4.6 -5 h9.2 l-1 7 h-7.2 z" fill="#d9a23a"/></g>
      ${PV.person(PV.reachTo('stand', { x: 290, y: 236, s: .8, flip: true }, 258, 158), Object.assign({ x: 290, y: 236, scale: .8, flip: true }, DPV.me))}
      ${dpBubble(210, 20, 150, ['아니, 안 마셔.', '대신 떡볶이 먹자.'], 284, { bg: '#eef5ef', st: '#b9d3bf', c: '#1f4d33' })}`, '미션 C: 잔을 내미는 선배에게 분명하게 거절하는 모습');
  }
  const g = 'dpq4', X = GP_SCR.x, W = GP_SCR.w;
  const scr = `<rect x="${X}" y="18" width="${W}" height="250" fill="#eef0f3"/><rect x="${X + 10}" y="46" width="${W - 30}" height="82" rx="8" fill="#fff"/>
    <rect x="${X + 18}" y="62" width="100" height="10" rx="2" fill="#f4e36a"/>${PV.text(X + 20, 70, '먹기만 하면 밤새 집중', { s: 8, c: '#1b1d22', w: 700, a: 'start' })}
    <rect x="${X + 18}" y="80" width="84" height="10" rx="2" fill="#f4e36a"/>${PV.text(X + 20, 88, '처방전 없이 구해 드려요', { s: 8, c: '#1b1d22', w: 700, a: 'start' })}
    ${PV.text(X + 20, 106, '궁금한 건 물어보세요', { s: 8, c: '#3b3f46', w: 500, a: 'start' })}`;
  return wrap(gpPhoneScene(g, scr, { bg: '#eef0f3' }) + `<g transform="translate(250 100) rotate(28)"><rect x="-5" y="-40" width="10" height="34" rx="3" fill="#e8d44a"/><rect x="-5" y="-40" width="10" height="9" rx="2" fill="#3b3f46"/><path d="M-5 -6 h10 l-2 8 h-6 z" fill="#f4e57a"/></g>`, '미션 D: 휴대폰 속 미끼 문구에 형광펜을 칠한 모습');
}
if (typeof HALLS === 'object') { const H = HALLS.find(h => h.id === 'drug'); if (H) H.questArtPro = id => dpQuestPro(id); }
