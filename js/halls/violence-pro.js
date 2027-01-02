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
      <g class="vph-wh"><rect x="50" y="84" width="58" height="18" rx="6" fill="#fbfaf7" stroke="#d9d3c8" stroke-width=".8"/><path d="M92 101 l4 7 l3 -7 Z" fill="#fbfaf7"/>${vpT(79, 96.5, '수군수군', { s: 8, c: '#6b5f55', w: 700 })}</g></g>`;
  const mid = PV.desk(.22, .46) + PV.desk(.5, .46) + PV.desk(.78, .46);
  const jiho = vpP({ hip: [0, -48], tilt: 18, head: 34, nf: [40, -4], ff: [36, -4], nh: [30, -86], fh: [24, -84], item: 'phone', chair: true }, { x: dx + 56, y: dy - 8, scale: ds * .86, flip: true, ...VPV.jiho });
  const O = [
    { id: 'scribble', x: dx - 44, y: top - 14, w: 46, h: 18, label: '지호 책상 위 글씨', art: `<g transform="rotate(-4 ${vpF(dx - 22)} ${vpF(top - 5)})">${vpT(dx - 22, top - 2, '흘림이 ㅋㅋ', { s: 10, c: '#b2392e', w: 800 })}</g>` },
    { id: 'errand', x: dx + 2, y: top - 38, w: 36, h: 36, label: '지호 책상 위 노란 쪽지', art: `<g transform="rotate(6 ${vpF(dx + 20)} ${vpF(top - 20)})"><rect x="${vpF(dx + 4)}" y="${vpF(top - 36)}" width="32" height="30" fill="#f4d66a"/><rect x="${vpF(dx + 4)}" y="${vpF(top - 36)}" width="32" height="5" fill="#e3c155"/>${vpT(dx + 20, top - 21, '빵 사 와', { s: 6.6, w: 700 })}${vpT(dx + 20, top - 11, '안 오면 알지?', { s: 5.6, c: '#a33a2e', w: 700 })}</g>` },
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

// 반 온도계 (벽에 붙은 실물 온도계). t: 0~100
const vpThermo = (x, y, h, t, g) => {
  const hot = t >= 55, lv = Math.max(4, h * t / 100), col = hot ? '#c9503f' : '#d98b5f';
  return `<g class="vp-th"><rect x="${x - 9}" y="${y - 6}" width="18" height="${h + 26}" rx="9" fill="#fbfaf6"/><rect x="${x - 3}" y="${y}" width="6" height="${h}" rx="3" fill="#e6e1d8"/>
    <rect class="vp-thl" x="${x - 3}" y="${vpF(y + h - lv)}" width="6" height="${vpF(lv + 4)}" rx="3" fill="${col}"/><circle cx="${x}" cy="${y + h + 8}" r="7" fill="${col}"/>
    ${[0, 1, 2, 3].map(i => `<path d="M${x + 4} ${vpF(y + h * i / 4 + 4)} h4" stroke="#a09a90" stroke-width="1"/>`).join('')}
    <rect x="${x - 43}" y="${y + h - 4}" width="30" height="15" rx="3" fill="#2d333b"/>${vpT(x - 28, y + h + 6.5, t + '도', { s: 8, c: '#fff', w: 800 })}</g>`;
};

// ---- 1-2. 유형 분류함: 교실 뒤 선반의 분류 상자 다섯 개. 카드를 고른 상자로 던지면 쌓이고, 틀리면 튕겨 나와요 ----
function vpSortRound(el, done, ctx, BINS, items, SEC) {
  let i = 0, score = 0, lock = true, over = false; const wrong = [], miss = new Set(), cnt = {};
  const g = 'vps', BX = b => 112 + b * 56, BY = 198, BW = 48, BH = 52;
  const CAL = { body: '#b5544a', word: '#c9852c', lone: '#7a6b94', cyber: '#3f7f9a', take: '#5a8a6e' };
  BINS = BINS.map(b => Object.assign({}, b, { c: CAL[b.id] || b.c }));
  const box = (b, k) => `<g class="vps-box" data-b="${b.id}"><rect x="${BX(k)}" y="${BY - BH}" width="${BW}" height="${BH}" rx="2" fill="#c7a883"/><rect x="${BX(k)}" y="${BY - BH}" width="${BW}" height="5" fill="#a9865f"/>
      <g class="vps-stack" data-b="${b.id}"></g><rect x="${BX(k)}" y="${BY - 22}" width="${BW}" height="22" fill="#b8966f"/>
      <rect x="${BX(k) + 3}" y="${BY - 19}" width="${BW - 6}" height="14" rx="1.5" fill="#fbfaf6"/><rect x="${BX(k) + 3}" y="${BY - 19}" width="3.5" height="14" fill="${b.c}"/>${vpT(BX(k) + BW / 2 + 2, BY - 9, String(k + 1) + ' ' + b.n, { s: b.n.length > 4 ? 6.2 : 7.2, w: 700 })}
      <rect class="vps-hl" x="${BX(k) - 2}" y="${BY - BH - 2}" width="${BW + 4}" height="${BH + 4}" rx="3" fill="none" stroke="#2d333b" stroke-width="1.6" stroke-dasharray="3 2" opacity="0"/></g>`;
  const F = gpFrame(el, `<g class="pv-world">${PV.room({ board: false, cab: false, door: false })}
      <rect x="104" y="${BY}" width="292" height="7" rx="1.5" fill="#8d6a4e"/><rect x="104" y="${BY + 6}" width="292" height="2" fill="#6f523c"/><path d="M112 ${BY + 7} V240 M388 ${BY + 7} V240" stroke="#6f523c" stroke-width="4"/><ellipse cx="250" cy="242" rx="150" ry="5" fill="#2f2a24" opacity=".16"/>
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
  const me = PV.actor({ x: 58, y: 240, s: .9, pose: 'carry', look: VPV.me });
  let fly = null, lastT = 0;
  const cardAt = (x, y, r = 0, o = 1) => `<g transform="translate(${vpF(x)} ${vpF(y)}) rotate(${vpF(r)})" opacity="${vpF(o)}"><rect x="-11" y="-8" width="22" height="16" rx="1.5" fill="#fffdf6" stroke="#d6cfc2" stroke-width=".6"/><path d="M-7 -3 h12 M-7 1 h14 M-7 5 h8" stroke="#8d8578" stroke-width="1"/></g>`;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - lastT); lastT = t; PV.stepActor(me, dt);
    let card = '';
    if (!fly && !lock) card = cardAt(me.x + 26 * me.s, me.y - 100 * me.s + Math.sin(t * 2) * 1.2, -8);
    if (fly) {
      const p = Math.min(1, (t - (fly.t0 || (fly.t0 = t))) / .55), e = PV.ease(p);
      const x = fly.sx + (fly.tx - fly.sx) * e, y = fly.sy + (fly.ty - fly.sy) * e - Math.sin(p * Math.PI) * 50;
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
