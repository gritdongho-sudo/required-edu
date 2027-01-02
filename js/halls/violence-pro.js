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
  const kids = `<g class="vph-kids">${vpP(PV.reachTo('stand', { x: 62, y: 204, s: .66 }, 104, 150), { x: 62, y: 204, scale: .66, ...VPV.junseo })}${vpP('arms', { x: 88, y: 206, scale: .65, flip: true, ...VPV.kids[2] })}
      <g class="vph-wh"><rect x="24" y="62" width="58" height="18" rx="6" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/><path d="M66 79 l4 7 l3 -7 Z" fill="#fbfaf7"/>${vpT(53, 74.5, '수군수군', { s: 8, c: '#6b5f55', w: 700 })}</g></g>`;
  const mid = PV.desk(.22, .46) + PV.desk(.5, .46) + PV.desk(.78, .46);
  const jiho = vpP({ hip: [0, -48], tilt: 18, head: 34, nf: [40, -4], ff: [36, -4], nh: [30, -86], fh: [24, -84], item: 'phone', chair: true }, { x: dx + 56, y: dy - 8, scale: ds * .86, flip: true, ...VPV.jiho });
  const O = [
    { id: 'scribble', x: dx - 44, y: top - 14, w: 46, h: 18, label: '지호 책상 위 글씨', art: `<g transform="rotate(-4 ${vpF(dx - 22)} ${vpF(top - 5)})">${vpT(dx - 22, top - 2, '흘림이 ㅋㅋ', { s: 10, c: '#b2392e', w: 800 })}</g>` },
    { id: 'errand', x: dx - 42, y: top + 6, w: 38, h: 36, label: '지호 책상에 붙은 노란 쪽지', art: `<g transform="rotate(-5 ${vpF(dx - 22)} ${vpF(top + 24)})"><rect x="${vpF(dx - 38)}" y="${vpF(top + 9)}" width="32" height="30" fill="#f4d66a"/><rect x="${vpF(dx - 38)}" y="${vpF(top + 9)}" width="32" height="5" fill="#e3c155"/>${vpT(dx - 22, top + 24, '빵 사 와', { s: 6.6, w: 700 })}${vpT(dx - 22, top + 34, '안 오면 알지?', { s: 5.6, c: '#a33a2e', w: 700 })}</g>` },
    { id: 'kick', x: 280, y: 88, w: 96, h: 34, label: '지호의 휴대폰 알림', art: `<g class="vph-toast"><g transform="translate(158 -34)"><rect x="124" y="124" width="92" height="30" rx="7" fill="#fff" opacity=".97"/><rect x="129" y="129" width="9" height="9" rx="2.5" fill="#f2d648"/>${vpT(142, 136, '반 단톡방 · 방금', { s: 6, c: '#6b7280', a: 'start' })}${vpT(129, 148, '준서 님이 지호 님을 내보냈어요', { s: 6.4, c: '#a33a2e', w: 700, a: 'start' })}<path d="M136 154 l-4 9 l10 -9 Z" fill="#fff"/></g></g>` },
    { id: 'alone', x: 240, y: 62, w: 56, h: 54, label: '벽에 붙은 모둠 자리표', art: `<g><rect x="242" y="64" width="52" height="50" fill="url(#${g}pap)"/><circle cx="268" cy="67" r="2" fill="#c9503f"/>${vpT(268, 77, '2모둠 자리표', { s: 6.4, w: 700 })}${vpT(250, 89, '하은 · 준서', { s: 5.8, c: '#3b3f46', a: 'start' })}${vpT(250, 99, '민재', { s: 5.8, c: '#3b3f46', a: 'start' })}${vpT(250, 109, '지호', { s: 5.8, c: '#9aa0a6', a: 'start' })}<path d="M248 107 h18" stroke="#b2392e" stroke-width="1.6"/></g>` },
    { id: 'bag', x: 30, y: 176, w: 56, h: 60, label: '쓰레기통 옆 가방', art: `<g><ellipse cx="58" cy="232" rx="30" ry="5" fill="#2f2a24" opacity=".22"/><path d="M40 196 h30 l-4 36 h-22 Z" fill="#8f979f"/><ellipse cx="55" cy="196" rx="15" ry="3.6" fill="#6f777f"/><path d="M44 204 v24 M55 204 v26 M66 204 v24" stroke="#7c848c" stroke-width="1"/>
        <g transform="rotate(-18 52 190)"><rect x="40" y="176" width="28" height="26" rx="6" fill="#c56a3c"/><rect x="40" y="176" width="28" height="8" rx="4" fill="#ad5a30"/><path d="M47 176 q7 -9 14 0" fill="none" stroke="#8c4a27" stroke-width="2.4"/><rect x="52" y="188" width="14" height="8" rx="1.5" fill="#fff"/>${vpT(59, 194, '지호', { s: 5.4, w: 700 })}</g></g>` },
    { id: 'window', x: 316, y: 46, w: 58, h: 76, label: '창문' },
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

// 반 온도계 (벽에 붙은 실물 온도계). t: 0~100
const vpThermo = (x, y, h, t, g, rt) => {
  const hot = t >= 55, lv = Math.max(4, h * t / 100), col = hot ? '#c9503f' : '#d98b5f';
  return `<g class="vp-th"><rect x="${x - 9}" y="${y - 6}" width="18" height="${h + 26}" rx="9" fill="#fbfaf6"/><rect x="${x - 3}" y="${y}" width="6" height="${h}" rx="3" fill="#e6e1d8"/>
    <rect class="vp-thl" x="${x - 3}" y="${vpF(y + h - lv)}" width="6" height="${vpF(lv + 4)}" rx="3" fill="${col}"/><circle cx="${x}" cy="${y + h + 8}" r="7" fill="${col}"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${x + 4} ${vpF(y + h * i / 4 + 4)} h4" stroke="#a09a90" stroke-width="1"/>`).join('')}
    <rect x="${rt ? x + 12 : x - 43}" y="${y + h - 4}" width="30" height="15" rx="3" fill="#2d333b"/>${vpT(rt ? x + 27 : x - 28, y + h + 6.5, t + '도', { s: 8, c: '#fff', w: 800 })}</g>`;
};

// ---- 1-2. 유형 분류함: 교실 뒤 선반의 분류 상자 다섯 개. 카드를 고른 상자로 던지면 쌓이고, 틀리면 튕겨 나와요 ----
function vpSortRound(el, done, ctx, BINS, items, SEC) {
  let i = 0, score = 0, lock = true, over = false; const wrong = [], miss = new Set(), cnt = {};
  const g = 'vps', BX = b => 96 + b * 50, BY = 198, BW = 44, BH = 52;
  const CAL = { body: '#b5544a', word: '#c9852c', lone: '#7a6b94', cyber: '#3f7f9a', take: '#5a8a6e' };
  BINS = BINS.map(b => Object.assign({}, b, { c: CAL[b.id] || b.c }));
  const box = (b, k) => `<g class="vps-box" data-b="${b.id}"><rect x="${BX(k)}" y="${BY - BH}" width="${BW}" height="${BH}" rx="2" fill="#c7a883"/><rect x="${BX(k)}" y="${BY - BH}" width="${BW}" height="5" fill="#a9865f"/>
      <g class="vps-stack" data-b="${b.id}"></g><rect x="${BX(k)}" y="${BY - 22}" width="${BW}" height="22" fill="#b8966f"/>
      <rect x="${BX(k) + 3}" y="${BY - 19}" width="${BW - 6}" height="14" rx="1.5" fill="#fbfaf6"/><rect x="${BX(k) + 3}" y="${BY - 19}" width="3.5" height="14" fill="${b.c}"/>${vpT(BX(k) + BW / 2 + 2, BY - 9, String(k + 1) + ' ' + b.n, { s: b.n.length > 4 ? 5.6 : 6.6, w: 700 })}
      <rect class="vps-hl" x="${BX(k) - 2}" y="${BY - BH - 2}" width="${BW + 4}" height="${BH + 4}" rx="3" fill="none" stroke="#2d333b" stroke-width="1.6" stroke-dasharray="3 2" opacity="0"/></g>`;
  const F = gpFrame(el, `<g class="pv-world">${PV.room({ board: false, cab: false, door: false })}
      <rect x="88" y="${BY}" width="262" height="7" rx="1.5" fill="#8d6a4e"/><rect x="88" y="${BY + 6}" width="262" height="2" fill="#6f523c"/><path d="M96 ${BY + 7} V240 M342 ${BY + 7} V240" stroke="#6f523c" stroke-width="4"/><ellipse cx="250" cy="242" rx="150" ry="5" fill="#2f2a24" opacity=".16"/>
      <rect x="170" y="62" width="118" height="22" rx="2" fill="#fbfaf6"/>${vpT(229, 77, '우리 반 사건 분류함', { s: 8.4, w: 800 })}
      <rect x="192" y="92" width="96" height="44" rx="2" fill="#b9946b"/><rect x="195" y="95" width="90" height="38" fill="#c9a77c"/>
      <g transform="rotate(-3 214 113)"><rect x="199" y="99" width="30" height="28" fill="#fbfaf6"/>${vpT(214, 110, '장난?', { s: 6.4, w: 800 })}${vpT(214, 120, '받는 사람이', { s: 4.8, c: '#5b6270' })}</g><circle cx="214" cy="99" r="1.6" fill="#c9503f"/>
      <g transform="rotate(4 252 112)"><rect x="236" y="100" width="32" height="24" fill="#f4e7b8"/>${vpT(252, 111, '117', { s: 7.4, w: 800, c: '#2f6b47' })}${vpT(252, 120, '문자 #0117', { s: 4.8, c: '#5b6270' })}</g><circle cx="252" cy="100" r="1.6" fill="#3f7f9a"/>
      <rect x="272" y="102" width="10" height="16" fill="#e1ecef"/>
      ${BINS.map(box).join('')}
      <g class="vps-th">${vpThermo(140, 56, 66, vqTemp(ctx), g)}</g>
      <g class="vps-me"></g><g class="vps-fly"></g></g>`, '', 'vp-sort');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '교실 뒤 선반에 유형 이름표가 붙은 분류 상자 다섯 개가 있고, 벽에 반 온도계가 걸려 있어요. 내가 사건 카드를 들고 서 있어요');
  const A = arcade(F, { lives: 3 });
  const P = gpPanel(F, `<div class="vps-card" id="sc" aria-live="polite"></div><p class="vps-ix"><span id="ix"></span><span>고른 칸으로 카드를 넣어요</span></p>
    <div class="vps-bins">${BINS.map((b, k) => `<button type="button" class="vps-bin" data-b="${b.id}" disabled><i style="background:${b.c}" aria-hidden="true"></i><b>${esc(b.n)}</b><small>${esc(b.s)}</small><em id="vc-${b.id}">0</em>${kbFine() ? `<kbd>${k + 1}</kbd>` : ''}</button>`).join('')}</div>`, 'vps-pn');
  const sc = P.querySelector('#sc'), bins = [...P.querySelectorAll('.vps-bin')];
  const me = PV.actor({ x: 50, y: 244, s: .9, pose: 'carry', look: VPV.me });
  let fly = null, lastT = 0;
  const cardAt = (x, y, r = 0, o = 1) => `<g transform="translate(${vpF(x)} ${vpF(y)}) rotate(${vpF(r)})" opacity="${vpF(o)}"><rect x="-11" y="-8" width="22" height="16" rx="1.5" fill="#fffdf6" stroke="#d6cfc2" stroke-width=".6"/><path d="M-7 -3 h12 M-7 1 h14 M-7 5 h8" stroke="#8d8578" stroke-width="1"/></g>`;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - lastT); lastT = t; PV.stepActor(me, dt);
    let card = '';
    if (!fly && !lock) card = cardAt(me.x + 26 * me.s, me.y - 100 * me.s + Math.sin(t * 2) * 1.2, -8);
    if (fly) {
      const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / .55), e = PV.ease(p);
      const x = fly.sx + (fly.tx - fly.sx) * e, y = fly.sy + (fly.ty - fly.sy) * e - Math.sin(p * Math.PI) * 28;
      if (p < 1) card = cardAt(x, y, -8 + p * 340);
      else if (!fly.ok) { const q = Math.min(1, (t - fly.t0 - .55) / .6); card = cardAt(fly.tx + q * 24, fly.ty + q * q * (236 - fly.ty), 30 + q * 90, 1 - q * .3); if (q >= 1) fly = null; }
      else fly = null;
    }
    $('.vps-me').innerHTML = PV.drawActor(me, t);
    $('.vps-fly').innerHTML = card;
  });
  const stack = id => { const k = BINS.findIndex(b => b.id === id), n = cnt[id] || 0; $(`.vps-stack[data-b="${id}"]`).innerHTML = Array.from({ length: Math.min(n, 6) }, (_, j) => `<rect x="${BX(k) + 4 + (j % 2)}" y="${BY - 24 - j * 3}" width="${BW - 8}" height="6" rx="1" fill="${j % 2 ? '#f4efe4' : '#fffdf6'}" stroke="#d6cfc2" stroke-width=".5" transform="rotate(${(j % 3 - 1) * 4} ${BX(k) + BW / 2} ${BY - 21 - j * 3})"/>`).join(''); };
  const temp = d => { $('.vps-th').innerHTML = vpThermo(140, 56, 66, vqTemp(ctx, d), g); };
  const show = () => {
    const it = items[i]; lock = false; bins.forEach(b => b.disabled = false); me.pose = 'carry';
    sc.innerHTML = `<p>${esc(byLv(it.t))}</p>${it.ex ? `<span>"${esc(it.ex)}"</span>` : ''}`;
    P.querySelector('#ix').textContent = `사건 카드 ${i + 1} / ${items.length}`;
    F.say('이 일은 어떤 학교폭력일까요? 알맞은 상자를 골라요');
    A.timer(Math.max(5, SEC - i * .2), () => put(null));
  };
  const put = bid => {
    if (lock || over) return; lock = true; A.stop(); bins.forEach(b => b.disabled = true);
    const it = items[i], ok = bid === it.b, bn = BINS.find(b => b.id === it.b), tk = BINS.findIndex(b => b.id === (bid || it.b));
    me.pose = PV.reachTo('stand', me, BX(tk) + BW / 2, BY - 60);
    fly = { sx: me.x + 26 * me.s, sy: me.y - 100 * me.s, tx: BX(tk) + BW / 2, ty: BY - BH + 6, ok: ok && bid !== null };
    const hl = $(`.vps-box[data-b="${it.b}"] .vps-hl`);
    if (ok) { score++; A.hit(); buzz(true); cnt[bid] = (cnt[bid] || 0) + 1; P.querySelector('#vc-' + bid).textContent = cnt[bid]; later(el, 560, () => { stack(bid); temp(-2); }); F.say(`${bn.n}! ${it.why}`, true); }
    else { A.miss(); buzz(false); later(el, 560, () => temp(4)); wrong.push('so-' + it.b); miss.add(it.b); F.say(`${bid === null ? '시간 초과! ' : ''}${bn.n}${vqIe(bn.n)}. ${it.why}`, false); if (hl) { hl.setAttribute('opacity', '1'); later(el, 2200, () => hl.setAttribute('opacity', '0')); } }
    P.querySelector(`.vps-bin[data-b="${it.b}"]`).classList.add(ok ? 'ok' : 'ans');
    later(el, 1100, () => P.querySelectorAll('.vps-bin.ok,.vps-bin.ans').forEach(b => b.classList.remove('ok', 'ans')));
    i++; later(el, ok ? 1400 : 2600, () => (i < items.length && A.lives) ? show() : end());
  };
  bins.forEach(b => b.onclick = () => put(b.dataset.b));
  const off = arKeys(el, e => { const n = keyNum(e); if (n >= 1 && n <= BINS.length) { e.preventDefault(); put(BINS[n - 1].id); } });
  const end = () => {
    if (over) return; over = true; A.stop(); off();
    for (let k = i; k < items.length; k++) { wrong.push('so-' + items[k].b); miss.add(items[k].b); }
    F.say(''); me.pose = 'idle';
    keyCard(F, { title: '이것도 모두 학교폭력', four: true, wide: true,
      points: [
        ...BINS.map(b => ({ i: b.n, t: { body: '때리기, 밀기, 못 나가게 가두기', word: '놀리는 별명, 모욕, 흉내 내며 비웃기', lone: '한 사람만 빼기, 다 같이 무시하기', cyber: '단톡방 내보내기, 허락 없는 사진, 저격 글', take: '겁주며 돈 가져가기, 억지 심부름, 데이터 뺏기' }[b.id], miss: miss.has(b.id) })),
        { i: '장난?', t: '장난인지는 받는 사람이 정해요. 한 번이어도 학교폭력일 수 있어요' },
      ],
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보 · 반 온도 ${ctx.state.temp}도`, next: '다음 라운드로' },
      () => done({ score, max: items.length, wrong, skipEnd: true }));
  };
  startPad(F, '학교폭력 유형 분류함', '3월에 우리 반에서 본 일이 사건 카드로 와요. 시간 안에 알맞은 유형 상자를 골라 넣어요. 틀리면 기회가 줄고 반 온도가 올라가요.', show);
}

// ---- 2-1. 체육대회 온도 지도: 원근 운동장. 뜨거워진 곳에서 사람들이 그 일을 벌이고, 고르면 식어요 ----
const VPM_Z = {
  cheer: { x: 74, y: 140, r: [34, 90, 84, 70], lab: [74, 84] },
  photo: { x: 150, y: 140, r: [120, 100, 62, 56], lab: [150, 94] },
  door: { x: 276, y: 110, r: [252, 60, 50, 66], lab: [276, 52] },
  water: { x: 326, y: 176, r: [294, 124, 66, 72], lab: [314, 118] },
  relay: { x: 218, y: 212, r: [176, 150, 90, 86], lab: [218, 146] },
  phone: { x: 90, y: 222, r: [54, 160, 74, 80], lab: [90, 154] },
};
function vpMapBg(g) {
  const win = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 9; c++) if (!(r === 1 && (c === 5 || c === 6))) win.push(`<rect x="${162 + c * 26}" y="${46 + r * 26}" width="16" height="14" fill="#9fb6c2"/><rect x="${162 + c * 26}" y="${46 + r * 26}" width="16" height="3" fill="#c9d8df"/>`);
  return `<defs><linearGradient id="${g}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc3dc"/><stop offset="1" stop-color="#e6ecdf"/></linearGradient>
      <linearGradient id="${g}grd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9b18c"/><stop offset="1" stop-color="#b3966f"/></linearGradient>
      <linearGradient id="${g}trk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b7684e"/><stop offset="1" stop-color="#a45a42"/></linearGradient>
      <radialGradient id="${g}hot" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e0704f" stop-opacity=".85"/><stop offset=".55" stop-color="#e0704f" stop-opacity=".35"/><stop offset="1" stop-color="#e0704f" stop-opacity="0"/></radialGradient>
      <radialGradient id="${g}cool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#7fb69a" stop-opacity=".5"/><stop offset="1" stop-color="#7fb69a" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="250" fill="url(#${g}sky)"/><path d="M0 92 Q80 76 160 86 T400 80 V120 H0 Z" fill="#a9bf9a" opacity=".6"/>
    <rect x="150" y="30" width="260" height="90" fill="#e4dbcd"/><rect x="146" y="26" width="268" height="6" fill="#b9ab97"/>${win.join('')}
    <rect x="262" y="72" width="28" height="48" fill="#7d6b5a"/><rect x="265" y="76" width="22" height="42" fill="#8d7a68"/><circle cx="284" cy="99" r="1.6" fill="#d9cdb9"/><rect x="258" y="62" width="36" height="9" rx="1.5" fill="#fbfaf6"/>${vpT(276, 69, '탈의실', { s: 6, w: 700 })}
    <rect x="0" y="116" width="400" height="134" fill="url(#${g}grd)"/>
    <ellipse cx="200" cy="200" rx="230" ry="62" fill="url(#${g}trk)"/><ellipse cx="200" cy="198" rx="170" ry="38" fill="#a9bf8a"/>
    ${[196, 184, 172].map((rx, i) => `<ellipse cx="200" cy="199" rx="${rx + 12}" ry="${44 + i * 0}" fill="none" stroke="#f1e6dc" stroke-opacity=".55" stroke-width="1" transform="scale(1 ${1 + i * .12}) translate(0 ${-i * 21})"/>`).join('')}
    <path d="M196 232 L200 256 M208 232 L214 256" stroke="#fbfaf6" stroke-width="2.4"/>
    <g><path d="M30 88 L120 88 L128 104 L22 104 Z" fill="#d9d2c3"/><path d="M22 104 h106" stroke="#b5aa97" stroke-width="2"/><path d="M28 104 V156 M122 104 V156" stroke="#8d8578" stroke-width="2.4"/><rect x="44" y="92" width="60" height="9" rx="1.5" fill="#4d6a86"/>${vpT(74, 99, '2학년 3반', { s: 6.2, c: '#fff', w: 700 })}</g>
    <g><rect x="296" y="150" width="64" height="6" rx="1.5" fill="#8d6a4e"/><path d="M302 156 V186 M354 156 V186" stroke="#6f523c" stroke-width="3"/><rect x="306" y="130" width="14" height="20" rx="3" fill="#bfe0ef"/><rect x="306" y="136" width="14" height="6" fill="#3f86b5"/>${[326, 334, 342].map(x => `<rect x="${x}" y="142" width="6" height="8" fill="#fbfaf6"/>`).join('')}</g>
    <g><path d="M192 142 L186 160 M192 142 L198 160 M192 142 V161" stroke="#3b4048" stroke-width="1.4"/><rect x="185" y="134" width="15" height="9" rx="2" fill="#2d333b"/><circle cx="189" cy="138.5" r="2.8" fill="#5b6270"/></g>
    <g><rect x="54" y="218" width="72" height="5" rx="2" fill="#8d6a4e"/><path d="M60 223 V236 M120 223 V236" stroke="#6f523c" stroke-width="2.6"/></g>`;
}
function vpMapFrame(el, ctx, ZONES) {
  const g = 'vpm';
  const F = gpFrame(el, `<g class="pv-world">${vpMapBg(g)}<g class="vpm-glow"></g><g class="vpm-act"></g><g class="vpm-tag"></g><g class="vpm-th">${vpThermo(128, 30, 34, vqTemp(ctx), g, 1)}</g></g>`, '', 'vp-map');
  const svg = F.svg, fit = el.querySelector('.gp-fit');
  svg.setAttribute('aria-label', '체육대회 날 운동장. 응원석 천막, 단체 사진 자리, 탈의실 앞, 물 마시는 곳, 계주 출발선, 벤치가 있어요');
  fit.insertAdjacentHTML('beforeend', `<div class="vpm-hits">${ZONES.map(z => `<button type="button" class="vq-zone vpm-z" data-z="${z.id}" aria-label="${z.n}, 괜찮아요"><span class="vq-zq" hidden></span><i class="vq-fuse" aria-hidden="true"></i></button>`).join('')}</div>`);
  gpPanel(F, `<div class="vpm-top"><p class="vpm-hint">빨갛게 달아오른 곳을 눌러요</p><p class="vq-left" id="lf"></p></div><div id="th" hidden></div><div class="vq-pan vpm-pan" id="pn" role="dialog" aria-label="어떻게 할까요?" hidden></div>`, 'vpm-pn');
  // 버튼 자리: 장면(slice)과 같은 비율로 맞춰요
  const place = () => {
    const w = fit.clientWidth, h = fit.clientHeight; if (!w || !h) return;
    const k = Math.max(w / 400, h / 250), ox = (w - 400 * k) / 2, oy = (h - 250 * k) / 2;
    fit.querySelectorAll('.vpm-z').forEach(b => { const r = VPM_Z[b.dataset.z].r; Object.assign(b.style, { left: ox + r[0] * k + 'px', top: oy + r[1] * k + 'px', width: r[2] * k + 'px', height: r[3] * k + 'px' }); });
  };
  place(); if (typeof ResizeObserver === 'function') new ResizeObserver(place).observe(fit);
  // 사람들: 곳마다 평소 모습과 뜨거울 때 모습
  const K = VPV.kids, P = (o) => PV.actor(Object.assign({ s: .34, pose: 'idle' }, o));
  const Z = {
    cheer: { a: [P({ x: 52, y: 154, s: .31, look: K[0], pose: 'cheer' }), P({ x: 74, y: 155, s: .31, flip: true, look: K[1], pose: 'wave' }), P({ x: 96, y: 154, s: .31, look: VPV.haeun, flip: true })],
      hot: A => { A[0].pose = 'shout'; A[1].pose = 'point'; A[2].pose = 'point'; } },
    photo: { a: [P({ x: 132, y: 148, s: .29, look: K[2], pose: 'stand' }), P({ x: 146, y: 149, s: .29, look: K[3] }), P({ x: 166, y: 150, s: .28, flip: true, look: VPV.jiho })],
      hot: A => { A[0].pose = PV.reachTo('stand', A[0], 168, 122); A[1].pose = 'arms'; A[2].pose = 'sad'; A[2].gx = 176; A[2].sp = 12; } },
    door: { a: [P({ x: 276, y: 121, look: VPV.jiho, s: .24 })], hot: A => { A[0].pose = 'sad'; }, extra: [P({ x: 262, y: 123, look: K[4], s: .25, pose: 'arms' }), P({ x: 291, y: 123, flip: true, look: VPV.junseo, s: .25, pose: 'arms' })] },
    water: { a: [P({ x: 314, y: 190, look: VPV.junseo, s: .36 }), P({ x: 340, y: 191, flip: true, look: VPV.jiho, s: .35 })],
      hot: A => { A[0].pose = 'point'; A[1].pose = 'sad'; } },
    relay: { a: [P({ x: 196, y: 228, look: VPV.jiho, s: .42, pose: 'stand' }), P({ x: 226, y: 229, flip: true, look: K[5], s: .42 })],
      hot: A => { A[0].pose = 'sad'; A[1].pose = 'point'; }, extra: [P({ x: 246, y: 231, flip: true, look: K[1], s: .43, pose: 'point' })] },
    phone: { a: [P({ x: 76, y: 234, look: K[3], s: .42, pose: 'phone' }), P({ x: 102, y: 235, flip: true, look: K[0], s: .42, pose: 'phone' })],
      hot: A => { A[0].pose = 'cheer'; A[1].pose = 'phone'; } },
  };
  const st = {}; ZONES.forEach(z => { st[z.id] = { hot: 0, t0: 0, cool: 0, late: 0, life: 10 }; Z[z.id].base = Z[z.id].a.map(a => ({ pose: a.pose, x: a.x })); });
  const setHot = (id, on) => {
    const zz = Z[id];
    if (on) { zz.hot(zz.a); if (zz.extra) zz.a.push(...zz.extra.filter(e => !zz.a.includes(e))); }
    else { if (zz.extra) zz.a = zz.a.filter(a => !zz.extra.includes(a)); zz.a.forEach((a, i) => { a.pose = zz.base[i].pose; a.gx = zz.base[i].x; a.sp = 30; }); }
  };
  const obs = typeof MutationObserver === 'function' ? new MutationObserver(() => {
    fit.querySelectorAll('.vpm-z').forEach(b => {
      const s = st[b.dataset.z], hot = b.classList.contains('hot');
      if (hot && !s.hot) { s.hot = 1; s.t0 = performance.now(); s.life = (parseFloat(b.style.getPropertyValue('--life')) || 10000) / 1000; setHot(b.dataset.z, true); }
      if (!hot && s.hot) { s.hot = 0; setHot(b.dataset.z, false); if (b.classList.contains('cool')) s.cool = performance.now(); if (b.classList.contains('late')) s.late = performance.now(); }
    });
  }) : null;
  if (obs) obs.observe(fit.querySelector('.vpm-hits'), { subtree: true, attributes: true, attributeFilter: ['class'] });
  const thObs = typeof MutationObserver === 'function' ? new MutationObserver(() => { svg.querySelector('.vpm-th').innerHTML = vpThermo(128, 30, 34, ctx.state.temp, g, 1); }) : null;
  if (thObs) thObs.observe(el.querySelector('#th'), { childList: true, subtree: true });
  let last = 0;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; const now = performance.now();
    let glow = '', tag = '';
    const all = [];
    ZONES.forEach(z => {
      const s = st[z.id], c = VPM_Z[z.id]; Z[z.id].a.forEach(a => { PV.stepActor(a, dt); all.push(a); });
      if (s.hot) {
        const left = Math.max(0, 1 - (now - s.t0) / 1000 / s.life), pulse = 1 + Math.sin(t * 6) * .06;
        glow += `<ellipse cx="${c.x}" cy="${c.y}" rx="${vpF(c.r[2] * .62 * pulse)}" ry="${vpF(c.r[3] * .5 * pulse)}" fill="url(#${g}hot)"/>`;
        const L = 18 * 2 * Math.PI;
        tag += `<g transform="translate(${c.lab[0]} ${c.lab[1]})"><rect x="-30" y="-9" width="60" height="16" rx="4" fill="#2d333b"/>${vpT(0, 2.6, '! ' + z.n, { s: 7, c: '#fff', w: 800 })}<circle cx="38" cy="-1" r="6.5" fill="#fbfaf6"/><circle cx="38" cy="-1" r="5" fill="none" stroke="#c9503f" stroke-width="2.4" stroke-dasharray="${vpF(31.4 * left)} 40" transform="rotate(-90 38 -1)"/></g>`;
        void L;
      } else {
        const ck = s.cool && now - s.cool < 1600, lk = s.late && now - s.late < 1600;
        if (ck) glow += `<ellipse cx="${c.x}" cy="${c.y}" rx="${c.r[2] * .6}" ry="${c.r[3] * .5}" fill="url(#${g}cool)"/>`;
        if (ck || lk) tag += `<g transform="translate(${c.lab[0]} ${c.lab[1]})"><rect x="-30" y="-8" width="60" height="14" rx="4" fill="#fbfaf6"/>${vpT(0, 2.4, (ck ? '✓ 식었어요' : '× 늦었어요'), { s: 6.6, c: ck ? '#2f6b47' : '#a33a2e', w: 800 })}</g>`;
      }
    });
    svg.querySelector('.vpm-glow').innerHTML = glow;
    svg.querySelector('.vpm-act').innerHTML = all.sort((p, q) => p.y - q.y).map(a => PV.drawActor(a, t)).join('');
    svg.querySelector('.vpm-tag').innerHTML = tag;
  });
  return F;
}

// ---- 2-2. 말 방패: 교실 뒷줄 친구들 자리에서 말이 날아와 앞자리 지호에게 가요. 막으면 부서지고, 닿으면 지호 자세가 달라져요 ----
function vpShieldFrame(el, people) {
  const g = 'vpsh', U = [.12, .31, .5, .69, .88], D = .6;
  const seat = i => ({ x: PV.floorX(U[i], D + .06), y: PV.floorY(D + .06), s: PV.scaleAt(D + .06) * .92 });
  const looks = [VPV.junseo, VPV.haeun, VPV.minjae, VPV.kids[1], VPV.kids[3]];
  const back = people.map((p, i) => { const s = seat(i); return vpP(Object.assign({}, PV.POSE.sit), { x: s.x + 12 * s.s, y: s.y, scale: s.s, flip: i > 2, ...looks[i] }); }).join('') + U.map(u => PV.desk(u, D)).join('');
  const F = gpFrame(el, `<g class="pv-world">${PV.room({ cab: false, boardText: '체육대회 다음 날' })}${PV.desk(.5, .86)}${PV.desk(.2, .86)}${PV.desk(.8, .86)}${back}
      ${people.map((p, i) => { const s = seat(i); return `<g transform="translate(${vpF(s.x)} ${vpF(s.y - 118 * s.s)})"><rect x="-13" y="-7" width="26" height="12" rx="3" fill="#fbfaf6" opacity=".92"/>${vpT(0, 2, p.n, { s: 6.4, w: 700 })}</g>`; }).join('')}
      <g class="vpsh-glow"></g><g class="vpsh-jh"></g>${PV.desk(.5, .08)}</g>`, '', 'vp-shield');
  const svg = F.svg, fit = el.querySelector('.gp-fit');
  svg.setAttribute('aria-label', '체육대회 다음 날 교실. 뒷줄에 친구 다섯 명이 앉아 있고, 맨 앞자리에 지호가 앉아 있어요');
  fit.insertAdjacentHTML('beforeend', '<div class="v-sky vpsh-sky" id="sk" aria-live="polite"></div>');
  gpPanel(F, `<div class="vpsh-mood"><span>지호 마음</span><div class="vpsh-bar"><i id="hp"></i></div><b id="mv">30</b></div><div id="jf" hidden></div>`, 'vpsh-pn');
  const JX = 204, JY = 246, JS = .96;
  const map = (x, y) => { const w = fit.clientWidth, h = fit.clientHeight, k = Math.max(w / 400, h / 250); return [(w - 400 * k) / 2 + x * k, (h - 250 * k) / 2 + y * k]; };
  const sk = el.querySelector('#sk');
  const aim = b => {
    const i = Math.max(0, Math.min(4, Math.round((parseFloat(b.style.getPropertyValue('--x')) - 10) / 20))), s = seat(i);
    const [sx, sy] = map(s.x, s.y - 100 * s.s), [ex, ey] = map(JX - 10, JY - 150 * JS);
    b.style.setProperty('--sx', sx + 'px'); b.style.setProperty('--sy', sy + 'px'); b.style.setProperty('--ex', ex + 'px'); b.style.setProperty('--ey', ey + 'px');
  };
  if (typeof MutationObserver === 'function') new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.classList && n.classList.contains('v-word') && aim(n)))).observe(sk, { childList: true });
  let mood = 30, last = 0, hit = 0, hurt = 0;
  const jh = PV.actor({ x: JX, y: JY, s: JS, pose: Object.assign({}, PV.POSE.sit, { head: 26, tilt: 14 }), look: VPV.jiho });
  const pose = () => { const k = mood / 100; jh.pose = Object.assign({}, PV.POSE.sit, { tilt: vpF(16 - k * 12), head: vpF(32 - k * 36), nh: [34, vpF(-70 - k * 8)], fh: [30, vpF(-72 - k * 8)] }); };
  pose();
  const hp = el.querySelector('#hp');
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const m = Math.round((parseFloat((hp.style.transform.match(/scaleX\(([\d.]+)\)/) || [])[1]) || 0) * 100);
    if (m !== mood) { if (m > mood) hit = performance.now(); else hurt = performance.now(); mood = m; pose(); el.querySelector('#mv').textContent = m; }
  }).observe(hp, { attributes: true, attributeFilter: ['style'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; PV.stepActor(jh, dt);
    const now = performance.now(), warm = Math.max(0, 1 - (now - hit) / 1200), cold = Math.max(0, 1 - (now - hurt) / 1200);
    svg.querySelector('.vpsh-jh').innerHTML = PV.drawActor(jh, t);
    svg.querySelector('.vpsh-glow').innerHTML = (warm ? `<ellipse cx="${JX}" cy="${JY - 70}" rx="${vpF(70 + warm * 20)}" ry="60" fill="#f4d48a" opacity="${vpF(warm * .45)}"/>` : '') + (cold ? `<rect width="400" height="250" fill="#283040" opacity="${vpF(cold * .22)}"/>` : '');
  });
  return F;
}

// ---- 2-3. 그 순간: 상황마다 장면이 바뀌고, 시간 막대를 따라 괴롭힘이 벌어졌다 멈춰요. 내가 누른 행동대로 사람들이 움직여요 ----
function vpTimeScene(fit) {
  fit.classList.add('pv-tm');
  fit.insertAdjacentHTML('afterbegin', `<svg class="tm-pv" viewBox="0 30 400 220" preserveAspectRatio="xMidYMid slice" role="img" aria-label="상황이 벌어지는 곳" data-calm="1"><g class="pv-world"><g class="vpt-bg"></g><g class="vpt-act"></g><g class="vpt-fx"></g></g><rect class="vpt-dim" width="400" height="250" fill="#141a26" opacity="0"/></svg>`);
  const svg = fit.querySelector('.tm-pv'), $ = s => svg.querySelector(s);
  const yard = `<defs><linearGradient id="vptsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c9dc"/><stop offset="1" stop-color="#e6ecdf"/></linearGradient></defs><rect width="400" height="250" fill="url(#vptsk)"/>
    <rect x="0" y="40" width="300" height="160" fill="#d8cdbd"/><rect x="0" y="36" width="304" height="6" fill="#b9ab97"/>${[20, 90, 160, 230].map(x => `<rect x="${x}" y="60" width="40" height="30" fill="#9fb6c2"/><rect x="${x}" y="60" width="40" height="4" fill="#c9d8df"/>`).join('')}
    <path d="M0 196 H400 V250 H0 Z" fill="#b8a07e"/><path d="M0 196 H400" stroke="#9c8466" stroke-width="2"/><rect x="306" y="120" width="8" height="78" fill="#7d8690"/><path d="M300 200 Q340 160 380 196" fill="#8fb27a"/><circle cx="360" cy="120" r="26" fill="#8fb27a"/><rect x="356" y="140" width="6" height="58" fill="#6f5a44"/>`;
  const room = `<defs><linearGradient id="vptrw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3346"/><stop offset="1" stop-color="#3b4458"/></linearGradient></defs><rect width="400" height="250" fill="url(#vptrw)"/>
    <rect x="240" y="50" width="100" height="74" fill="#5a4a3c"/><rect x="244" y="54" width="92" height="66" fill="#16203a"/><circle cx="312" cy="72" r="6" fill="#e9e6d8"/><path d="M290 54 V120 M244 87 H336" stroke="#5a4a3c" stroke-width="3"/>
    <path d="M0 196 H400 V250 H0 Z" fill="#5d5247"/><g><rect x="30" y="150" width="190" height="44" rx="6" fill="#4d5a6b"/><rect x="30" y="138" width="44" height="22" rx="6" fill="#d8dce2"/><rect x="74" y="146" width="146" height="26" rx="6" fill="#62738a"/><rect x="24" y="118" width="10" height="80" fill="#3f342b"/></g>
    <radialGradient id="vptlm" cx=".35" cy=".55" r=".5"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".35"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient><rect width="400" height="250" fill="url(#vptlm)"/>`;
  const hall = `${PV.room({ board: false, cab: false, lockers: true, door: true })}<rect x="150" y="70" width="100" height="16" rx="2" fill="#fbfaf6"/>${vpT(200, 81, '2층 복도 · 매점 가는 길', { s: 7, w: 700 })}`;
  const BG = { tease: PV.room({ cab: false, boardText: '쉬는 시간' }) + PV.desk(.2, .3) + PV.desk(.8, .3), fight: yard, errand: hall, cyber: room };
  let tag = '', seg = null, segId = '', last = 0, fx = null;
  let A = {};
  const K = VPV.kids, act = o => PV.actor(Object.assign({ s: .82, pose: 'idle' }, o));
  const talk = (a, txt, col = '#23262c') => () => {
    const w = [...txt].length * 7.6 + 18, x = Math.min(394 - w / 2, Math.max(6 + w / 2, a.x)), y = a.y - 176 * a.s;
    return `<g><rect x="${vpF(x - w / 2)}" y="${vpF(y - 12)}" width="${vpF(w)}" height="20" rx="6" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/><path d="M${vpF(a.x - 3)} ${vpF(y + 8)} l4 7 l3 -7 Z" fill="#fbfaf7"/>${vpT(x, y + 2.4, txt, { s: 8.6, c: col, w: 700 })}</g>`;
  };
  const note = (txt, col = '#2f6b47') => () => `<g><rect x="120" y="40" width="160" height="20" rx="5" fill="#fbfaf7" opacity=".96"/>${vpT(200, 54, txt, { s: 8.4, c: col, w: 800 })}</g>`;
  const setup = t => {
    $('.vpt-bg').innerHTML = BG[t] || BG.tease; fx = null; $('.vpt-dim').setAttribute('opacity', t === 'cyber' ? '.0' : '0');
    if (t === 'tease') A = { mj: act({ x: 250, y: 238, flip: true, pose: 'point', look: VPV.minjae }), jh: act({ x: 170, y: 236, pose: Object.assign({}, PV.POSE.sit), look: VPV.jiho, s: .8 }), k1: act({ x: 318, y: 226, s: .7, flip: true, pose: 'cheer', look: K[0] }), me: act({ x: 70, y: 244, look: VPV.me }) };
    if (t === 'fight') A = { js: act({ x: 196, y: 238, flip: true, pose: PV.reachTo('stand', { x: 196, y: 238, s: .82, flip: true }, 140, 150), look: VPV.junseo }), jh: act({ x: 130, y: 236, pose: 'sad', look: VPV.jiho, s: .8 }), me: act({ x: 330, y: 244, flip: true, look: VPV.me }) };
    if (t === 'errand') A = { js: act({ x: 236, y: 236, flip: true, pose: 'point', look: VPV.junseo, s: .8 }), jh: act({ x: 176, y: 238, pose: 'sad', look: VPV.jiho, s: .8 }), me: act({ x: 320, y: 244, flip: true, look: VPV.me }) };
    if (t === 'cyber') A = { me: act({ x: 130, y: 172, s: .72, pose: Object.assign({}, PV.POSE.sit, { chair: false, nh: [26, -104], fh: [22, -104], head: 20, item: 'phone' }), look: VPV.me }) };
  };
  const sayFx = (a, txt, col) => { fx = talk(a, txt, col); };
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    const L = Object.values(A); L.forEach(a => PV.stepActor(a, dt));
    let extra = '';
    if (tag === 'tease' && segId === 'tease') extra += talk(A.mj, '"흘림이 왔다 ㅋㅋ"', '#a33a2e')() + (A.k1 && A.k1.pose === 'cheer' ? `<g opacity="${vpF(.5 + Math.sin(t * 8) * .5)}">${vpT(A.k1.x + 20, A.k1.y - 150, 'ㅋㅋ', { s: 9, c: '#8a5a0b', w: 800 })}</g>` : '');
    if (tag === 'fight' && segId === 'push') { A.jh.x = 130 - Math.abs(Math.sin(t * 3)) * 6; extra += `<path d="M${vpF(A.jh.x - 30)} 120 q-8 20 0 40" stroke="#c9503f" stroke-width="2" fill="none" opacity="${vpF(.4 + Math.sin(t * 6) * .4)}"/>`; }
    if (tag === 'errand' && segId === 'order') extra += talk(A.js, '"빵 사 와. 안 사 오면 알지?"', '#a33a2e')();
    if (tag === 'cyber') {
      const show = segId === 'show', ph = [A.me.x + 20, A.me.y - 88];
      extra += `<g transform="translate(${vpF(ph[0] + 64)} ${vpF(ph[1] - 50)})"><rect x="-58" y="-26" width="116" height="52" rx="8" fill="#fff" opacity=".97"/>${vpT(-50, -12, '반 단톡방 · 밤 10:12', { s: 6.4, c: '#6b7280', a: 'start' })}${show ? `<rect x="-50" y="-6" width="26" height="22" rx="2" fill="#9aa3ab"/>${vpT(-18, 4, '이 사진 봐 ㅋㅋ', { s: 7.4, c: '#a33a2e', w: 800, a: 'start' })}${vpT(-18, 15, '웃음 12', { s: 6, c: '#6b7280', a: 'start' })}` : vpT(0, 8, '삭제된 메시지예요', { s: 7.4, c: '#8a8f96', w: 700 })}<path d="M-58 14 L-70 26 L-46 20 Z" fill="#fff"/></g><circle cx="${vpF(ph[0])}" cy="${vpF(ph[1])}" r="${vpF(16 + Math.sin(t * 5) * 2)}" fill="#bcd9ff" opacity=".3"/>`;
    }
    $('.vpt-act').innerHTML = L.sort((p, q) => p.y - q.y).map(a => PV.drawActor(a, t)).join('') + extra;
    $('.vpt-fx').innerHTML = fx ? fx(t) : '';
  });
  return {
    start(R) { tag = R.tag; seg = null; segId = ''; setup(tag); },
    tick(p, s) {
      if (s.id === segId) return; segId = s.id; seg = s;
      if (tag === 'tease' && s.id === 'after') { A.mj.pose = 'idle'; A.mj.gx = 330; A.mj.sp = 40; A.k1.pose = 'idle'; }
      if (tag === 'fight' && s.id === 'end') { A.js.pose = 'stand'; A.js.gx = 440; A.js.sp = 70; A.jh.pose = 'sad'; }
      if (tag === 'errand' && s.id === 'gone') { A.js.pose = 'stand'; A.js.gx = 440; A.js.sp = 70; }
    },
    step(k, id) {
      const me = A.me;
      if (id === 'stop') { me.pose = 'arms'; sayFx(me, '"그만하자"'); if (A.k1) A.k1.pose = 'idle'; if (A.mj) A.mj.pose = 'stand'; }
      if (id === 'ask' || id === 'nurse' || id === 'with' || id === 'notyou') {
        const j = A.jh; Object.assign(me, { gx: j.x + (me.x > j.x ? 44 : -44), sp: 90, flip: me.x > j.x, then: m => { m.pose = PV.reachTo('stand', m, j.x, j.y - 110 * j.s); } });
        sayFx(me, id === 'ask' ? '"괜찮아?"' : id === 'notyou' ? '"네 잘못 아니야"' : id === 'nurse' ? '"보건실 같이 가자"' : '"같이 가자"');
        if (id === 'with' || id === 'nurse') later(svg, 1400, () => { [me, A.jh].forEach(a => { a.gx = -60; a.sp = 50; a.flip = true; }); A.jh.pose = 'stand'; });
        if (id === 'ask' || id === 'notyou') later(svg, 900, () => { A.jh.pose = A.jh.pose === 'sad' ? 'stand' : Object.assign({}, PV.POSE.sit, { head: -4 }); });
      }
      if (id === 'call' || id === 'tell' || id === 'say') {
        if (!A.tc) A.tc = act({ x: tag === 'cyber' ? 440 : 440, y: tag === 'cyber' ? 236 : 240, flip: true, look: VPV.teacher, s: tag === 'cyber' ? .8 : .84 });
        Object.assign(A.tc, { gx: tag === 'cyber' ? 280 : me.x + 36, sp: 120, then: m => { m.pose = 'point'; } });
        if (id === 'call') { Object.assign(me, { gx: 360, sp: 140 }); fx = note('선생님이 달려와 멈췄어요'); later(svg, 900, () => { if (A.js) { A.js.pose = 'stand'; } }); }
        else { me.pose = PV.reachTo('stand', me, me.x + 60, me.y - 120 * me.s); sayFx(me, id === 'say' ? '"점심시간, 운동장 뒤에서요"' : '"이런 일이 있었어요"'); }
      }
      if (id === 'cap') fx = t => `<rect width="400" height="250" fill="#fff" opacity="${vpF(Math.max(0, .7 - (t % 3) * 2))}"/>` + note('캡처 저장: 날짜와 이름이 보여요')();
      if (id === 'block') fx = note('단톡방 나가기 · 차단했어요');
    },
  };
}

// ---- 3-1. 단톡방 막기: 밤, 두 손에 든 휴대폰 속 반 단톡방. 캡처하면 셔터가 번쩍, 놓치면 다른 방으로 퍼져 나가요 ----
function vpChatFrame(el, room, temp) {
  const { x, y, w } = GP_SCR, g = 'vpch';
  const F = gpFrame(el, gpPhoneScene(g, `<foreignObject x="${x}" y="${y}" width="${w}" height="236"><div xmlns="http://www.w3.org/1999/xhtml" class="vpc-app"><p class="vpc-top"><b>${esc(room)} 단톡방</b><small>4명 · 밤 10:12</small></p><div class="v-msgs vpc-msgs" id="ms"></div></div></foreignObject>`, { bg: '#eef0f3' }) + `<g class="vpc-fx" pointer-events="none"></g>`, '', 'gp-phn vp-chat');
  const svg = F.svg;
  svg.setAttribute('aria-label', '밤, 두 손에 든 휴대폰에 반 단톡방이 열려 있어요');
  gpPanel(F, `<div class="vpc-row"><div class="vpc-cap"><span aria-hidden="true">캡처</span><b id="ev">0</b><small>남긴 증거</small></div><div class="vpc-th"><span>갈등 온도</span><div id="th">${VTHERMO(temp)}</div></div></div>
    <button type="button" class="v-stop vpc-stop" id="st" disabled><span>"그만하자" 보내기</span><small>캡처 3번이면 보낼 수 있어요</small><i id="sg"></i></button>`, 'vpc-pn');
  const fx = svg.querySelector('.vpc-fx'), box = el.querySelector('#ms');
  let flash = 0, spread = 0, last = 0;
  if (typeof MutationObserver === 'function') new MutationObserver(ms => ms.forEach(m => { const c = m.target; if (m.attributeName === 'class') { if (c.classList.contains('cap') && !c._f) { c._f = 1; flash = performance.now(); } if (c.classList.contains('spread') && !c._f) { c._f = 1; spread = performance.now(); } } })).observe(box, { subtree: true, attributes: true, attributeFilter: ['class'] });
  PV.loop(svg, () => {
    const now = performance.now(), f = Math.max(0, 1 - (now - flash) / 500), s = Math.max(0, 1 - (now - spread) / 1400);
    let o = '';
    if (f) o += `<rect x="${x}" y="${y}" width="${w}" height="250" rx="12" fill="#fff" opacity="${vpF(f * .8)}"/><g transform="translate(200 120)" opacity="${vpF(f)}"><rect x="-30" y="-10" width="60" height="20" rx="5" fill="#2d333b"/>${vpT(0, 4, '캡처 저장', { s: 8, c: '#fff', w: 800 })}</g>`;
    if (s) { const k = 1 - s; o += [0, 1, 2].map(i => `<g transform="translate(${vpF(200 + (i - 1) * 120 * k)} ${vpF(80 - 40 * k + i * 30)})" opacity="${vpF(s)}"><rect x="-24" y="-9" width="48" height="18" rx="5" fill="#fbefed"/>${vpT(0, 3.5, ['3반 방', '운동부 방', '2학년 방'][i], { s: 6.6, c: '#a33a2e', w: 700 })}</g>`).join('') + `<rect x="${x}" y="${y}" width="${w}" height="250" rx="12" fill="none" stroke="#c9503f" stroke-width="${vpF(3 * s)}"/>`; }
    fx.innerHTML = o; void last;
  });
  return F;
}

// ---- 3-2. 힘이 되는 메시지: 내 휴대폰 개인 메시지 창. 칸을 채워 보내면 상대가 입력 중이다가 답을 보내요 ----
function vpDmFrame(el) {
  const { x, y, w } = GP_SCR, g = 'vpdm';
  const F = gpFrame(el, gpPhoneScene(g, `<foreignObject x="${x}" y="${y}" width="${w}" height="236"><div xmlns="http://www.w3.org/1999/xhtml" class="vpd-app"><div class="vpd-top"><span class="vpd-av" id="vav"></span><div><b id="ct"></b><small id="cn"></small></div><span id="cf" hidden></span></div><div class="vq-cbody vpd-body" id="cb"></div></div></foreignObject>`, { bg: '#f4f5f7' }), '', 'gp-phn vp-dm');
  F.svg.setAttribute('aria-label', '두 손에 든 휴대폰. 개인 메시지 창에 보낼 말을 채울 칸이 있어요');
  gpPanel(F, `<p class="vpd-tt"><b>말 조각</b><small>조각을 누르고 휴대폰 속 칸을 눌러요</small></p><div class="vq-chips vpd-chips" id="cp"></div>`, 'vpd-pn');
  const av = el.querySelector('#vav'), ct = el.querySelector('#ct');
  const face = look => `<svg viewBox="-34 -196 68 68" aria-hidden="true">${PV.person(PV.POSE.stand, Object.assign({ x: 0, y: 0, scale: 1, noShadow: true }, look))}</svg>`;
  const sync = () => { av.innerHTML = face(/준서/.test(ct.textContent) ? VPV.junseo : VPV.jiho); };
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(ct, { childList: true, characterData: true, subtree: true });
  return F;
}

// ---- 3-3. 117 신고 연습: 왼쪽은 밤 내 방, 오른쪽은 117 상담실. 연결되면 휴대폰을 귀에 대고, 말한 내용이 상담원 메모에 적혀요 ----
function vpCallFrame(el, SLOTS, pad, cards) {
  const g = 'vpcl';
  const F = gpFrame(el, `<defs><linearGradient id="${g}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3346"/><stop offset="1" stop-color="#3a4357"/></linearGradient>
      <linearGradient id="${g}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef0ee"/><stop offset="1" stop-color="#dfe3e0"/></linearGradient>
      <radialGradient id="${g}l" cx=".3" cy=".6" r=".6"><stop offset="0" stop-color="#ffd9a0" stop-opacity=".35"/><stop offset="1" stop-color="#ffd9a0" stop-opacity="0"/></radialGradient></defs>
    <g class="pv-world"><rect width="200" height="250" fill="url(#${g}n)"/><rect x="110" y="40" width="70" height="60" fill="#4a3f36"/><rect x="114" y="44" width="62" height="52" fill="#15203a"/><circle cx="160" cy="60" r="5" fill="#e9e6d8"/>
      <path d="M0 196 H200 V250 H0 Z" fill="#5a4f45"/><rect x="14" y="160" width="130" height="38" rx="5" fill="#4d5a6b"/><rect x="14" y="150" width="34" height="18" rx="5" fill="#d8dce2"/><rect width="200" height="250" fill="url(#${g}l)"/>
      <rect x="200" width="200" height="250" fill="url(#${g}o)"/><rect x="222" y="40" width="70" height="24" rx="2" fill="#fbfaf6"/>${vpT(257, 56, '117 상담실', { s: 8, w: 800, c: '#2f6b47' })}
      <path d="M200 196 H400 V250 H200 Z" fill="#c9bfae"/><rect x="250" y="168" width="140" height="8" rx="2" fill="#8d6a4e"/><path d="M258 176 V232 M382 176 V232" stroke="#6f523c" stroke-width="4"/>
      <rect x="330" y="128" width="50" height="36" rx="3" fill="#2d333b"/><rect x="333" y="131" width="44" height="28" fill="#9fc3da"/><rect x="352" y="164" width="6" height="6" fill="#2d333b"/>
      <g class="vpcl-memo"></g><g class="vpcl-act"></g><g class="vpcl-fx"></g>
      <rect x="198.5" y="0" width="3" height="250" fill="#fbfaf6"/></g>`, '', 'vp-call');
  F.svg.setAttribute('aria-label', '왼쪽은 밤의 내 방, 오른쪽은 117 상담실이에요. 상담원이 헤드셋을 쓰고 있어요');
  gpPanel(F, `<div class="v-call vpl-call"><div class="v-dialer vpl-dialer"><div class="v-screen vpl-screen" id="sc" aria-live="polite">번호를 눌러요</div>
      <div class="v-keys vpl-keys">${pad.map(k => `<button type="button" class="v-key" data-k="${k}">${k}</button>`).join('')}</div>
      <div class="v-dbtn vpl-dbtn"><button type="button" class="v-del" id="del">지우기</button><button type="button" class="v-go" id="call">통화</button></div></div>
    <p class="v-ob" id="ob" hidden>연습용 전화예요. 실제로 걸리지 않아요</p>
    <div class="v-memo" id="mm" hidden>${SLOTS.map(s => `<div class="v-slot" data-s="${s.k}"><b>${s.n}</b><span></span></div>`).join('')}</div>
    <div class="v-belt vpl-belt" id="bt" hidden><div class="v-zone" aria-hidden="true"><span>말하는 곳</span></div>${cards.map((c, i) => `<div class="v-bc" data-i="${i}">${esc(c.t)}</div>`).join('')}</div>
    <button type="button" class="btn primary v-say vpl-say" id="sy" hidden>지금 말하기 <kbd>Space</kbd></button></div>`, 'vpl-pn');
  const svg = F.svg, $ = s => svg.querySelector(s), ob = el.querySelector('#ob'), call = el.querySelector('.v-call');
  const me = PV.actor({ x: 92, y: 200, s: .7, pose: Object.assign({}, PV.POSE.sit, { chair: false, item: 'phone', nh: [26, -104], fh: [22, -104], head: 18 }), look: VPV.me });
  const op = PV.actor({ x: 300, y: 232, s: .78, flip: true, pose: Object.assign({}, PV.POSE.sit), look: VPV.teacher });
  let on = false, last = 0, talkT = 0;
  const memo = () => {
    const rows = SLOTS.map((s, i) => { const d = el.querySelector(`.v-slot[data-s="${s.k}"]`), v = d && d.classList.contains('on') ? d.querySelector('span').textContent : ''; return `${vpT(268, 140 + i * 9, s.n, { s: 5.6, c: '#6b7280', a: 'start' })}${v ? vpT(290, 140 + i * 9, v.length > 11 ? v.slice(0, 11) + '…' : v, { s: 5.8, c: '#1f4d33', w: 700, a: 'start' }) : `<path d="M290 ${138 + i * 9} h34" stroke="#c9c3b8" stroke-width=".8"/>`}`; }).join('');
    $('.vpcl-memo').innerHTML = `<g transform="rotate(-3 296 150)"><rect x="262" y="128" width="66" height="42" fill="#fbfaf6"/><rect x="262" y="128" width="66" height="5" fill="#e3c155"/>${rows}</g>`;
  };
  memo();
  if (typeof MutationObserver === 'function') {
    new MutationObserver(() => { if (!on && call.classList.contains('called')) { on = true; me.pose = Object.assign({}, PV.POSE.sit, { chair: false, item: 'phone', nh: 'head', fh: [34, -62], head: 4 }); talkT = performance.now(); } }).observe(call, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(() => { memo(); talkT = performance.now(); }).observe(el.querySelector('#mm'), { subtree: true, attributes: true, attributeFilter: ['class'] });
    new MutationObserver(() => { talkT = performance.now(); }).observe(ob, { childList: true, characterData: true, subtree: true });
  }
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; PV.stepActor(me, dt); PV.stepActor(op, dt);
    op.pose = on ? Object.assign({}, PV.POSE.sit, { nh: [40, -80], fh: [30, -96], head: -4 }) : 'sit';
    const hs = `<path d="M${vpF(op.x - 6)} ${vpF(op.y - 150 * op.s)} q${vpF(8)} -14 16 0" stroke="#2d333b" stroke-width="2" fill="none"/><circle cx="${vpF(op.x - 12)}" cy="${vpF(op.y - 140 * op.s)}" r="2" fill="#2d333b"/>`;
    const speaking = on && performance.now() - talkT < 2600, txt = ob.textContent;
    let bub = '';
    if (speaking && txt) { const a = [...txt], per0 = 21, n = Math.min(3, Math.ceil(a.length / per0)), per = Math.ceil(a.length / n), w = Math.min(per0, per) * 6.7 + 16, x0 = 360 - w, h = n * 10 + 12;
      bub = `<g><rect x="${vpF(x0)}" y="66" width="${vpF(w)}" height="${h}" rx="6" fill="#fff"/><path d="M${vpF(x0 + w - 40)} ${66 + h} l6 7 l4 -7 Z" fill="#fff"/>${[0, 1, 2].slice(0, n).map(i => vpT(x0 + 8, 78 + i * 10, a.slice(i * per, (i + 1) * per).join(''), { s: 6.6, a: 'start', w: 600 })).join('')}</g>`; }
    const sig = on ? [0, 1, 2].map(i => `<path d="M${112 + i * 7} ${96 - i * 2} q6 ${-6 - i * 2} 0 ${-12 - i * 4}" stroke="#bcd9ff" stroke-width="1.6" fill="none" opacity="${vpF(.3 + .7 * ((Math.sin(t * 5 - i) + 1) / 2))}"/>`).join('') : '';
    $('.vpcl-act').innerHTML = PV.drawActor(me, t) + PV.drawActor(op, t) + hs + sig;
    $('.vpcl-fx').innerHTML = bub + (on ? '' : `<g transform="translate(100 44)"><rect x="-44" y="-10" width="88" height="18" rx="5" fill="#fbfaf6" opacity=".95"/>${vpT(0, 3, '연습용 전화예요', { s: 7.4, w: 700 })}</g>`);
  });
  return F;
}

// ---- 4-1. 진짜 사과 고치기: 방과 후 교실. 민재가 편지를 쓰고, 뺀 문장은 구겨져 휴지통으로 날아가요 ----
function vpMendFrame(el, L) {
  const g = 'vpmd', DX = PV.floorX(.5, .34), DY = PV.floorY(.34), DS = PV.scaleAt(.34);
  const F = gpFrame(el, `<g class="pv-world">${PV.room({ cab: false, boardText: '7월 · 학기 말' })}${PV.desk(.2, .62)}${PV.desk(.8, .62)}
      <rect x="0" y="0" width="400" height="250" fill="#ffb86b" opacity=".08"/>
      <g class="vpm-bin"><ellipse cx="70" cy="236" rx="22" ry="4" fill="#2f2a24" opacity=".2"/><path d="M52 200 h36 l-5 36 h-26 Z" fill="#8f979f"/><ellipse cx="70" cy="200" rx="18" ry="4" fill="#6f777f"/></g>
      <g class="vpm-mj"></g><g class="vpm-desk">${PV.desk(.5, .34)}</g><g class="vpm-lt"></g><g class="vpm-fly"></g><g class="vpm-fx"></g></g>`, '', 'vp-mend');
  F.svg.setAttribute('aria-label', '방과 후 교실. 민재가 책상에서 사과 편지를 쓰고 있고, 옆에 휴지통이 있어요');
  gpPanel(F, `<div class="vq-paper vpm-paper"><p class="vq-ph">민재가 쓴 사과 편지 <small>(보내기 전)</small></p>
      <ol class="vq-lines" id="ln">${L.map((x, n) => `<li><button class="vq-line" data-n="${n}" aria-pressed="false">${esc(byLv(x.t))}</button><small class="vq-why" hidden></small></li>`).join('')}</ol>
      <p class="vq-sig">민재가</p></div><p class="vpm-tip">진짜 사과가 <b>아닌</b> 문장을 눌러 빼요. 한 번 더 누르면 되살아나요.</p>`, 'vpm-pn');
  const svg = F.svg, $ = s => svg.querySelector(s);
  const top = DY - 62 * DS;
  const mj = PV.actor({ x: DX + 40, y: DY - 6, s: DS * .9, flip: true, pose: Object.assign({}, PV.POSE.sit, { nh: [40, -64], fh: [34, -66], head: 24, tilt: 14 }), look: VPV.minjae });
  const me = PV.actor({ x: 310, y: 240, s: .84, flip: true, pose: 'idle', look: VPV.me });
  const jh = PV.actor({ x: -40, y: 232, s: .8, pose: 'stand', look: VPV.jiho, gop: 0 });
  const balls = []; let cutN = 0, last = 0, done_ = 0;
  const lines = () => [...el.querySelectorAll('.vq-line')];
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const n = lines().filter(b => b.classList.contains('cut')).length;
    if (n > cutN) balls.push({ t0: performance.now() });
    cutN = n; mj.pose = Object.assign({}, PV.POSE.sit, { nh: [40, -64], fh: [34, -66], head: 24, tilt: 14 });
    if (!done_ && lines().some(b => b.disabled)) {
      done_ = 1;
      const bad = lines().some(b => b.classList.contains('wrong'));
      if (bad) { mj.pose = Object.assign({}, PV.POSE.sit, { nh: 'head', head: 10 }); }
      else { later(svg, 400, () => { mj.pose = 'stand'; mj.y = DY + 30; Object.assign(jh, { gop: 1, gx: DX - 70, sp: 60, then: a => { a.pose = 'stand'; mj.pose = PV.reachTo('stand', mj, DX - 50, mj.y - 100 * mj.s); } }); }); }
    }
  }).observe(el.querySelector('#ln'), { subtree: true, attributes: true, attributeFilter: ['class', 'disabled'] });
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t; [mj, me, jh].forEach(a => PV.stepActor(a, dt));
    const now = performance.now();
    $('.vpm-mj').innerHTML = PV.drawActor(mj, t) + PV.drawActor(jh, t);
    const rows = Math.max(1, lines().length - cutN);
    $('.vpm-lt').innerHTML = `<g transform="rotate(-6 ${vpF(DX - 8)} ${vpF(top - 6)})"><rect x="${vpF(DX - 30)}" y="${vpF(top - 14)}" width="40" height="13" fill="#fffdf6"/>${Array.from({ length: Math.min(5, rows) }, (_, i) => `<path d="M${vpF(DX - 27)} ${vpF(top - 11 + i * 2.2)} h${22 + (i % 2) * 8}" stroke="#8d8578" stroke-width=".7"/>`).join('')}</g>` + PV.drawActor(me, t);
    let o = '';
    for (let i = balls.length - 1; i >= 0; i--) {
      const p = Math.min(1, (now - balls[i].t0) / 650), x = DX - 20 + (70 - (DX - 20)) * p, y = top - 10 + (196 - (top - 10)) * p - Math.sin(p * Math.PI) * 40;
      if (p >= 1) { balls.splice(i, 1); continue; }
      o += `<circle cx="${vpF(x)}" cy="${vpF(y)}" r="4.5" fill="#f4f1e8" stroke="#c9c3b8" stroke-width=".8"/><path d="M${vpF(x - 2)} ${vpF(y - 1)} l3 2 M${vpF(x + 1)} ${vpF(y - 3)} l-1 4" stroke="#b9b2a5" stroke-width=".6"/>`;
    }
    $('.vpm-fly').innerHTML = o;
    $('.vpm-fx').innerHTML = cutN ? `<g transform="translate(70 186)"><rect x="-18" y="-8" width="36" height="14" rx="4" fill="#2d333b"/>${vpT(0, 2.6, '뺀 문장 ' + cutN, { s: 6, c: '#fff', w: 700 })}</g>` : '';
  });
  return F;
}

// ---- 4-2. 결정의 순간: 신고 일주일 뒤 다섯 장면 (교실, 밤 메시지, 복도, 학급회의, 다른 반 SNS). 고른 대로 사람들이 움직여요 ----
function vdcScene() {
  let svg = null, LP = null, S = null, last = 0;
  const K = VPV.kids;
  const room = night => `<defs><linearGradient id="vdrw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${night ? '#2a3346' : '#e9e1d4'}"/><stop offset="1" stop-color="${night ? '#3a4357' : '#d8ccbb'}"/></linearGradient></defs>
    <rect width="400" height="250" fill="url(#vdrw)"/><rect x="248" y="26" width="96" height="74" rx="2" fill="#5a4a3c"/><rect x="252" y="30" width="88" height="66" fill="${night ? '#16203a' : '#bfd6e2'}"/><path d="M296 30 V96 M252 63 H340" stroke="#5a4a3c" stroke-width="3"/>${night ? '<circle cx="320" cy="46" r="6" fill="#eeeacb"/>' : ''}
    <path d="M0 196 H400 V250 H0 Z" fill="${night ? '#5a4f45' : '#b89c80'}"/><g><rect x="20" y="150" width="150" height="40" rx="6" fill="#4d5a6b"/><rect x="20" y="138" width="40" height="22" rx="6" fill="#d8dce2"/><rect x="60" y="146" width="110" height="24" rx="6" fill="#62738a"/></g>
    ${night ? '<radialGradient id="vdlm" cx=".3" cy=".6" r=".5"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".3"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></radialGradient><rect width="400" height="250" fill="url(#vdlm)"/>' : ''}`;
  const BG = {
    class: () => PV.room({ cab: false, boardText: '일주일 뒤 · 쉬는 시간' }) + PV.desk(.2, .62) + PV.desk(.5, .62) + PV.desk(.8, .62),
    night: () => room(true),
    hall: () => `${PV.room({ board: false, cab: false, lockers: true })}<rect x="150" y="70" width="100" height="16" rx="2" fill="#fbfaf6"/>${vpT(200, 81, '2층 복도', { s: 7, w: 700 })}`,
    meet: () => PV.room({ cab: false, boardText: '학급회의: 안전한 단톡방' }),
    hall2: () => `${PV.room({ board: false, cab: false, lockers: true, window: true })}<rect x="150" y="70" width="100" height="16" rx="2" fill="#fbfaf6"/>${vpT(200, 81, '한 달 뒤 · 복도', { s: 7, w: 700 })}`,
  };
  const SIT = Object.assign({}, PV.POSE.sit);
  const note = (txt, col = '#2f6b47') => () => `<g><rect x="114" y="28" width="172" height="20" rx="5" fill="#fbfaf7" opacity=".96"/>${vpT(200, 42, txt, { s: 8.4, c: col, w: 800 })}</g>`;
  const talk = (a, txt, col = '#2f6b47') => () => {
    const w = [...txt].length * 7.4 + 16, hy = a.y - 170 * a.s, x = Math.min(400 - w / 2 - 4, Math.max(w / 2 + 4, a.x)), y = hy - 14, tx = Math.min(x + w / 2 - 8, Math.max(x - w / 2 + 8, a.x));
    return `<g><path d="M${vpF(x - w / 2)} ${vpF(y - 10)} H${vpF(x + w / 2)} V${vpF(y + 8)} H${vpF(tx + 4)} L${vpF(tx)} ${vpF(y + 14)} L${vpF(tx - 4)} ${vpF(y + 8)} H${vpF(x - w / 2)} Z" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/>${vpT(x, y + 2, txt, { s: 8.4, c: col, w: 700 })}</g>`;
  };
  const flies = (x, y, col, ico) => t => [0, 1, 2, 3, 4].map(i => { const p = (t * .5 + i / 5) % 1, dx = (i % 2 ? 1 : -1) * (30 + i * 18) * p; return `<g transform="translate(${vpF(x + dx)} ${vpF(y - p * 70)})" opacity="${vpF(1 - p)}"><rect x="-10" y="-7" width="20" height="14" rx="3" fill="${col}"/>${vpT(0, 3, ico, { s: 7, c: '#fff', w: 800 })}</g>`; }).join('');
  const phoneMsg = (who, lines, col = '#23262c') => () => `<g transform="translate(232 70)"><rect width="150" height="${22 + lines.length * 13}" rx="8" fill="#fff"/>${vpT(8, 14, who, { s: 6.6, c: '#6b7280', w: 700, a: 'start' })}${lines.map((l, i) => vpT(8, 29 + i * 13, l, { s: 8, c: col, w: 700, a: 'start' })).join('')}<path d="M0 ${18 + lines.length * 13} L-16 ${32 + lines.length * 13} L10 ${26 + lines.length * 13} Z" fill="#fff"/></g>`;
  const SETS = {
    n1: { bg: 'class', aria: '일주일 뒤 쉬는 시간 교실. 지호가 혼자 앉아 있고, 다른 친구들은 멀리 모여 있어요', a: { jh: { x: 200, y: 214, s: .74, pose: Object.assign({}, SIT, { head: 26, tilt: 14 }), look: VPV.jiho }, k1: { x: 318, y: 190, s: .6, flip: true, pose: 'phone', look: K[0] }, k2: { x: 340, y: 192, s: .6, flip: true, pose: 'arms', look: K[2] }, me: { x: 70, y: 240, s: .84, pose: 'idle', look: VPV.me } } },
    n2: { bg: 'night', aria: '밤, 내 방. 민재에게서 개인 메시지가 와 있어요', a: { me: { x: 96, y: 176, s: .72, pose: Object.assign({}, SIT, { chair: false, item: 'phone', nh: [26, -104], fh: [22, -104], head: 18 }), look: VPV.me } }, over: phoneMsg('민재 · 방금', ['지호 새 별명 만들었어 ㅋㅋ', '우리끼리만 부르자']) },
    n3: { bg: 'hall', aria: '복도. 준서가 내 앞을 막아서고 있어요', a: { js: { x: 240, y: 236, s: .84, flip: true, pose: 'point', look: VPV.junseo }, me: { x: 170, y: 238, s: .82, pose: 'sad', look: VPV.me } } },
    n4: { bg: 'meet', aria: '학급회의 시간. 선생님이 칠판 앞에서 묻고, 친구들이 앉아 있어요', a: { tc: { x: 112, y: 200, s: .64, pose: 'point', look: VPV.teacher }, k1: { x: 170, y: 236, s: .76, pose: SIT, look: K[3] }, k2: { x: 250, y: 236, s: .76, pose: SIT, flip: true, look: K[1] }, me: { x: 318, y: 240, s: .8, pose: SIT, flip: true, look: VPV.me } } },
    n5: { bg: 'hall2', aria: '한 달 뒤 복도. 하은이가 휴대폰 속 SNS 글을 보여 줘요', a: { ha: { x: 236, y: 238, s: .82, flip: true, pose: PV.reachTo('stand', { x: 236, y: 238, s: .82, flip: true }, 196, 136), look: VPV.haeun }, me: { x: 160, y: 240, s: .82, pose: 'idle', look: VPV.me } }, over: () => `<g transform="translate(196 118)"><rect x="-9" y="-14" width="18" height="28" rx="3" fill="#1b1d22"/><rect x="-7.4" y="-12" width="14.8" height="22" rx="1.5" fill="#cfe0f0"/></g><g transform="translate(300 60)"><rect x="-56" y="-14" width="112" height="30" rx="6" fill="#fff"/>${vpT(-48, -2, '익명 · 좋아요 50', { s: 6.4, c: '#6b7280', a: 'start' })}${vpT(-48, 10, '다른 반 서윤 저격 글', { s: 7.6, c: '#a33a2e', w: 700, a: 'start' })}</g>` },
  };
  const build = id => {
    const st = SETS[id] || SETS.n1;
    svg.innerHTML = `<g class="pv-world">${BG[st.bg]()}<g class="vdc-act"></g><g class="vdc-over"></g><g class="vdc-fx"></g></g><rect class="vdc-dim" width="400" height="250" fill="#0d0f12" opacity="0" pointer-events="none"/>`;
    S = { id, a: {}, dim: 0, gdim: 0, fx: null, over: st.over || null };
    Object.entries(st.a).forEach(([k, o]) => { S.a[k] = PV.actor(Object.assign({}, o)); });
    svg.setAttribute('aria-label', st.aria);
  };
  const render = (t, dt) => {
    const order = Object.values(S.a).sort((p, q) => p.y - q.y);
    order.forEach(a => PV.stepActor(a, dt));
    svg.querySelector('.vdc-act').innerHTML = order.map(a => PV.drawActor(a, t)).join('');
    svg.querySelector('.vdc-over').innerHTML = S.over ? S.over(t) : '';
    S.dim += (S.gdim - S.dim) * Math.min(1, dt * 2); svg.querySelector('.vdc-dim').setAttribute('opacity', vpF(S.dim));
    svg.querySelector('.vdc-fx').innerHTML = S.fx ? S.fx(t) : '';
  };
  return {
    mount(el) { svg = el; },
    show(id) { if (LP) LP.stop(); build(id); last = 0; LP = PV.loop(svg, t => { const dt = Math.min(.05, t - last); last = t; render(t, dt); }); },
    react(id, c) {
      const a = S.a, me = a.me, good = c.tag === 'good', bad = c.tag === 'bad';
      if (id === 'n1') {
        if (good) { Object.assign(me, { gx: 156, sp: 90, then: m => { m.pose = Object.assign({}, SIT, { head: 6, nh: [30, -92], fh: [24, -88] }); m.y = 218; m.s = .76; S.fx = talk(m, '"점심 같이 먹을래?"'); later(svg, 900, () => { a.jh.pose = Object.assign({}, SIT, { head: -6 }); S.fx = note('지호가 오랜만에 웃었어요'); }); } }); }
        else if (bad) { me.pose = 'point'; S.fx = talk(me, '"너도 좀 바뀌어야지"', '#a33a2e'); later(svg, 1100, () => { a.jh.pose = Object.assign({}, SIT, { head: 40, tilt: 22 }); S.gdim = .22; S.fx = note('지호가 고개를 숙였어요', '#a33a2e'); }); }
        else { me.pose = 'arms'; S.fx = note('지호는 오늘도 혼자 점심을 먹었어요', '#8a5a0b'); later(svg, 800, () => { S.gdim = .12; }); }
      }
      if (id === 'n2') {
        if (good) { S.over = () => phoneMsg('민재 · 방금', ['지호 새 별명 만들었어 ㅋㅋ', '우리끼리만 부르자'])() + `<g transform="translate(244 128)"><rect width="138" height="22" rx="8" fill="#2d333b"/>${vpT(69, 14.6, '그것도 괴롭힘이야. 난 안 할래', { s: 7.4, c: '#fff', w: 700 })}</g>`; later(svg, 1100, () => { S.fx = note('민재가 "알았어..." 하고 별명을 지웠어요'); }); }
        else if (bad) { S.over = () => phoneMsg('민재 · 방금', ['지호 새 별명 만들었어 ㅋㅋ', '우리끼리만 부르자'])() + `<g transform="translate(330 128)"><rect width="52" height="22" rx="8" fill="#2d333b"/>${vpT(26, 14.6, 'ㅋㅋㅋ', { s: 8, c: '#fff', w: 700 })}</g>`; later(svg, 900, () => { S.fx = t => flies(300, 150, '#c9503f', '↗')(t) + note('별명이 퍼지기 시작했어요', '#a33a2e')(); }); }
        else { S.fx = t => flies(300, 150, '#c9852c', '↗')(t) + note('답이 없자 별명이 몇몇에게 퍼졌어요', '#8a5a0b')(); }
      }
      if (id === 'n3') {
        if (good) { Object.assign(me, { flip: true, gx: 60, sp: 90, pose: 'stand' }); later(svg, 800, () => { a.tc = PV.actor({ x: -40, y: 236, s: .84, pose: 'idle', look: VPV.teacher, gx: 20, sp: 100, then: m => { m.pose = 'point'; } }); S.fx = note('선생님이 나를 지켜 주기로 했어요'); }); a.js.pose = 'arms'; }
        else if (bad) { me.pose = PV.reachTo('stand', me, 226, 150); S.fx = t => `<rect width="400" height="250" fill="#c9503f" opacity="${vpF(Math.max(0, .25 - (t % 1.2) * .3))}"/>` + note('싸움이 나서 둘 다 상담실에 갔어요', '#a33a2e')(); a.js.pose = 'shout'; }
        else { Object.assign(me, { flip: true, gx: -60, sp: 40, pose: 'sad' }); S.gdim = .22; S.fx = note('며칠 동안 학교 가는 길이 무거웠어요', '#8a5a0b'); }
      }
      if (id === 'n4') {
        if (good) { me.pose = Object.assign({}, SIT, { nh: [10, -176] }); later(svg, 900, () => { [a.k1, a.k2].forEach(k => { k.pose = Object.assign({}, SIT, { nh: [10, -170] }); }); S.fx = () => `<g transform="translate(150 66)"><rect width="100" height="40" fill="#fbfaf6" opacity=".96"/>${vpT(50, 12, '우리 반 단톡방 약속', { s: 6.6, w: 800 })}${vpT(8, 24, '1. 사진은 허락받고', { s: 6, a: 'start' })}${vpT(8, 34, '2. 놀림엔 "그만하자"', { s: 6, a: 'start' })}</g>` + note('반 친구들이 약속을 정했어요')(); }); }
        else if (bad) { me.pose = Object.assign({}, SIT, { nh: [10, -176] }); S.fx = talk(me, '"둘만 빼면 돼요"', '#a33a2e'); later(svg, 1100, () => { a.k1.flip = true; a.k2.flip = false; S.fx = note('교실 분위기가 둘로 갈라졌어요', '#a33a2e'); }); }
        else { S.fx = note('회의가 금방 끝났어요', '#8a5a0b'); }
      }
      if (id === 'n5') {
        if (good) { me.pose = PV.reachTo('stand', me, 196, 130); S.fx = t => `<rect x="186" y="104" width="20" height="28" fill="#fff" opacity="${vpF(Math.max(0, .8 - (t % 3) * 2))}"/>` + talk(me, '"좋아요 말고 캡처해서 알리자"')(); later(svg, 1600, () => { S.fx = note('선생님이 글을 내리게 했어요'); }); }
        else if (bad) { me.pose = 'phone'; S.fx = t => flies(240, 120, '#c9503f', '↗')(t) + note('글이 다른 학교까지 퍼졌어요', '#a33a2e')(); }
        else { me.pose = 'arms'; S.fx = t => flies(240, 120, '#c9852c', '↗')(t) + note('글은 며칠 더 퍼졌어요', '#8a5a0b')(); }
      }
    },
  };
}

// ---- 첫 화면: 교실 벽 온도계가 한 학기 동안 내려가요 (3월 알아채기 → 7월 회복) ----
if (typeof HERO === 'object') HERO.violence = cover => {
  if (!cover || typeof PV !== 'object' || !HERO.mount) return;
  const Z = [['3월 · 알아채기', '놀림과 빼기를 알아채요'], ['5월 · 멈추기', '"그만하자" 한마디'], ['6월 · 돕기', '캡처하고 117에 알려요'], ['7월 · 회복', '진짜 사과와 다시 웃는 교실']];
  const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="우리 반 온도계. 교실에서 혼자 앉은 지호 곁으로 친구가 다가가고, 벽 온도계가 차례로 내려가요">
    ${PV.room({ cab: false, board: true, boardText: '우리 반 온도계' })}${PV.desk(.62, .4)}<g class="th"></g><g class="who"></g><g class="fx"></g><g class="lab"></g></svg>`;
  const T = [72, 58, 42, 26];
  HERO.mount(cover, { svg, title: '우리 반 온도계, 한 학기', sub: '괴롭힘을 알아채고, 멈추고, 돕고, 관계를 되돌려요', period: 16, still: .85, tick(s, k) {
    const zi = Math.min(3, Math.floor(k * 4)), ph = (k * 4) % 1, t = Math.round(T[zi] + (T[Math.min(3, zi + 1)] - T[zi]) * (zi < 3 ? Math.max(0, ph - .6) / .4 : 0));
    s.querySelector('.th').innerHTML = vpThermo(112, 56, 70, t, 'vph0');
    const dx = PV.floorX(.62, .4), dy = PV.floorY(.4), ds = PV.scaleAt(.4);
    const jh = { x: dx + 30, y: dy - 6, s: ds * .9, flip: true };
    const jPose = zi >= 3 ? Object.assign({}, PV.POSE.sit, { head: -4 }) : zi >= 1 && ph > .5 ? Object.assign({}, PV.POSE.sit, { head: 10 }) : Object.assign({}, PV.POSE.sit, { head: 30, tilt: 16 });
    const mx = zi === 0 ? 150 : 200, me = { x: mx, y: 238, s: .9 };
    const mPose = zi === 1 ? 'arms' : zi === 2 ? 'phone' : zi === 3 ? PV.reachTo('stand', me, jh.x - 20, jh.y - 90 * jh.s) : 'idle';
    s.querySelector('.who').innerHTML = PV.person(jPose, Object.assign({ x: jh.x, y: jh.y, scale: jh.s, flip: true }, VPV.jiho)) + PV.desk(.62, .36) + PV.person(mPose, Object.assign({ x: me.x, y: me.y, scale: me.s }, VPV.me))
      + (zi === 0 ? PV.person(PV.POSE.point, Object.assign({ x: 96, y: 196, scale: .62 }, VPV.junseo)) : '');
    const bub = (x, y, txt, col = '#23262c') => `<g><rect x="${x - [...txt].length * 4 - 8}" y="${y - 11}" width="${[...txt].length * 8 + 16}" height="18" rx="6" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/>${vpT(x, y + 2, txt, { s: 8.4, c: col, w: 700 })}</g>`;
    let f = '';
    if (zi === 0) f = ph > .3 ? bub(96, 76, '수군수군', '#6b5f55') : '';
    if (zi === 1) f = bub(200, 90, '"그만하자"', '#2f6b47');
    if (zi === 2) f = `<g transform="translate(236 118)"><rect x="-6" y="-10" width="12" height="20" rx="2" fill="#1b1d22"/><rect x="-4.8" y="-8.4" width="9.6" height="15" fill="#e3f1e6"/></g>` + (ph > .4 ? bub(260, 90, '캡처 · 117', '#2f6b47') : '');
    if (zi === 3) f = bub(jh.x, 84, '"고마워"', '#2f6b47');
    s.querySelector('.fx').innerHTML = f;
    s.querySelector('.lab').innerHTML = Z.map(([n, tt], i) => { const on = i === zi; return `<g transform="translate(292 ${52 + i * 40})" opacity="${on ? 1 : .5}"><rect x="0" y="0" width="100" height="32" rx="6" fill="${on ? '#1b1d22' : '#fbfaf7'}"/>${vpT(10, 14, n, { s: 8, c: on ? '#fff' : '#23262c', w: 800, a: 'start' })}${vpT(10, 26, tt, { s: 6.2, c: on ? '#d8dbe0' : '#6b6f76', a: 'start' })}</g>`; }).join('');
  } });
};

// ---- 스테이지 그림 ----
function vpQuestPro(id) {
  const wrap = (inner, label) => `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
  if (id === 'q1') return wrap(vpHuntArt().art, '3월 알아채기: 교실에서 혼자 앉은 지호와 책상 위 놀림 글씨');
  if (id === 'q2') {
    const P = (pose, x, y, s, lk, fl) => PV.person(typeof pose === 'string' ? PV.POSE[pose] : pose, Object.assign({ x, y, scale: s, flip: fl }, lk));
    return wrap(vpMapBg('vpq2') + P('cheer', 56, 154, .31, VPV.kids[0]) + P('wave', 78, 155, .31, VPV.kids[1], true) + P('stand', 196, 228, .42, VPV.jiho) + P('arms', 226, 229, .42, VPV.me, true) + `<g><rect x="168" y="138" width="86" height="20" rx="6" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/>${vpT(211, 152, '"누구나 실수해"', { s: 8.4, c: '#2f6b47', w: 700 })}</g>`, '5월 멈추기: 체육대회 운동장, 계주 출발선에서 지호 곁에 선 나');
  }
  if (id === 'q3') {
    const { x, y, w } = GP_SCR;
    const scr = `<rect x="${x}" y="${y}" width="${w}" height="250" fill="#eef0f3"/>${vpT(x + 10, 52, '2학년 3반 단톡방', { s: 8.6, w: 800, a: 'start' })}
      ${[['준서', '이걸로 짤 만들어 돌리자', 1], ['하은', '내일 수행평가 몇 쪽?', 0], ['나', '그만하자. 허락 없이 이러는 거 아니야', 2]].map(([n, m, k], i) => k === 2 ? `<g transform="translate(${x + w - 10} ${78 + i * 30})"><rect x="-128" y="-12" width="128" height="22" rx="8" fill="#2d333b"/>${vpT(-64, 2.4, m, { s: 6.6, c: '#fff', w: 700 })}</g>` : `<g transform="translate(${x + 10} ${78 + i * 30})"><rect x="0" y="-12" width="${[...m].length * 7 + 14}" height="22" rx="8" fill="#fff"${k ? ' stroke="#2d333b" stroke-width="1.2"' : ''}/>${vpT(7, 2.4, m, { s: 6.6, w: 600, a: 'start' })}${k ? vpT([...m].length * 7 + 8, -5, '캡처', { s: 5, c: '#2d333b', w: 800, a: 'end' }) : ''}</g>`).join('')}`;
    return wrap(gpPhoneScene('vpq3', scr, { bg: '#eef0f3' }), '6월 돕기: 밤 단톡방에서 놀림을 캡처하고 "그만하자"를 보내요');
  }
  const dx = PV.floorX(.5, .34), dy = PV.floorY(.34), ds = PV.scaleAt(.34);
  return wrap(`${PV.room({ cab: false, boardText: '7월 · 학기 말' })}<rect width="400" height="250" fill="#ffb86b" opacity=".08"/>
    ${PV.person(PV.POSE.stand, Object.assign({ x: dx - 70, y: 232, scale: .8 }, VPV.jiho))}${PV.person(PV.reachTo('stand', { x: dx + 10, y: 236, s: .82, flip: true }, dx - 50, 150), Object.assign({ x: dx + 10, y: 236, scale: .82, flip: true }, VPV.minjae))}
    <g transform="translate(${vpF(dx - 42)} 142) rotate(-8)"><rect x="-12" y="-9" width="24" height="18" fill="#fffdf6"/><path d="M-8 -4 h14 M-8 0 h16 M-8 4 h10" stroke="#8d8578" stroke-width=".8"/></g>
    ${PV.person(PV.POSE.idle, Object.assign({ x: 300, y: 240, scale: .84, flip: true }, VPV.me))}${PV.person(PV.POSE.point, Object.assign({ x: 352, y: 236, scale: .8, flip: true }, VPV.teacher))}`, '7월 회복: 민재가 지호에게 사과 편지를 건네고, 선생님과 내가 곁에 있어요');
}
if (typeof HALLS === 'object') { const H = HALLS.find(h => h.id === 'violence'); if (H) H.questArtPro = id => vpQuestPro(id); }
