// 디지털 시민의 하루(정보통신윤리관) 새 디자인. body.skin-pro 일 때만 쓰여요. 판정과 점수는 cyber.js 와 같아요.
// 장면 그림은 pro-scene.js(PV)와 gamble-pro.js 의 틀(gpFrame, gpPanel, gpPhoneScene)을 씁니다. 모든 인물, 계정, 학교는 가상입니다.
const cpOn = () => typeof PV === 'object' && typeof CPRO === 'object' && CPRO.on() && typeof gpFrame === 'function';
const CPV = {
  me: { shirt: '#4d6a86', pants: '#2f3540', tone: 1, style: 'short', hair: 1 },
  minsu: { shirt: '#b0734e', pants: '#343a44', tone: 0, style: 'short', hair: 2 },
  ga: { shirt: '#6f7d5b', pants: '#2f3540', tone: 2, style: 'tail', hair: 1 },
  jiu: { shirt: '#8a5a72', pants: '#3a3f48', tone: 1, style: 'bob', hair: 3 },
  senior: { shirt: '#3f4a5c', pants: '#2b2f36', tone: 0, style: 'short', hair: 0 },
  kids: [
    { shirt: '#8a5a64', tone: 1, style: 'tail', hair: 1 }, { shirt: '#5d7d68', tone: 2, style: 'short', hair: 2 },
    { shirt: '#7a6b94', tone: 0, style: 'bob' }, { shirt: '#b08a4e', tone: 1, style: 'short' }, { shirt: '#4d6a86', tone: 2, style: 'long', hair: 3 },
  ],
};
const cpT = (x, y, t, o = {}) => PV.text(x, y, esc(String(t)), Object.assign({ c: '#23262c' }, o));
const cpPick = P => { let pk = P.querySelector('.cpp-pk'); if (!pk) { P.insertAdjacentHTML('beforeend', '<div class="dp-pk cpp-pk" hidden></div>'); pk = P.querySelector('.cpp-pk'); } return pk; };
// 모자이크로 가린 자리
const cpMosaic = (x, y, w, h, lab) => {
  const n = Math.max(2, Math.round(w / 7)), m = Math.max(2, Math.round(h / 7)), cw = w / n, ch = h / m;
  let r = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) r += `<rect x="${gpF(x + i * cw)}" y="${gpF(y + j * ch)}" width="${gpF(cw + .3)}" height="${gpF(ch + .3)}" fill="${['#9aa3ab', '#b5bcc2', '#a7afb6', '#c4cacf'][(i * 3 + j * 5) % 4]}"/>`;
  return `<g>${r}${lab ? `<rect x="${gpF(x + w / 2 - 14)}" y="${gpF(y + h + 3)}" width="28" height="11" rx="3" fill="#2d333b"/>${cpT(x + w / 2, y + h + 11, lab, { s: 7, c: '#fff', w: 700 })}` : ''}</g>`;
};

// ---- 사건 1. 올리기 전 3초: 체험학습 단체 사진을 편집 화면에서 고쳐요 ----
function cpPostArt(g, school) {
  const sky = `<linearGradient id="${g}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cde3"/><stop offset="1" stop-color="#eef1e6"/></linearGradient>
    <linearGradient id="${g}lawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9bbd7f"/><stop offset="1" stop-color="#6f9360"/></linearGradient>
    <linearGradient id="${g}wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7ddd0"/><stop offset="1" stop-color="#cdbfae"/></linearGradient>
    <radialGradient id="${g}sun" cx=".84" cy=".14" r=".6"><stop offset="0" stop-color="#fff6d8" stop-opacity=".8"/><stop offset="1" stop-color="#fff6d8" stop-opacity="0"/></radialGradient>`;
  let win = '';
  for (let r = 0; r < 2; r++) for (let c = 0; c < 6; c++) { const x = 52 + c * 32, y = 110 + r * 34; win += `<rect x="${x}" y="${y}" width="22" height="22" fill="#eef2f3"/><rect x="${x + 1.5}" y="${y + 1.5}" width="19" height="19" fill="#a9c3d1"/><path d="M${x + 1.5} ${y + 12} L${x + 11} ${y + 1.5}" stroke="#fff" stroke-opacity=".5" stroke-width="3"/><path d="M${x + 11} ${y + 1.5} V${y + 20.5}" stroke="#eef2f3" stroke-width="1.2"/>`; }
  return `<defs>${sky}</defs><rect width="400" height="250" fill="url(#${g}sky)"/>
    <circle cx="336" cy="40" r="15" fill="#fff3c8"/><rect width="400" height="250" fill="url(#${g}sun)"/>
    <g fill="#fff" opacity=".92"><ellipse cx="224" cy="44" rx="20" ry="8"/><ellipse cx="240" cy="38" rx="15" ry="10"/><ellipse cx="256" cy="45" rx="17" ry="7"/></g>
    <path d="M0 160 Q80 140 170 150 T400 146 V200 H0 Z" fill="#b7c7a4" opacity=".7"/>
    <rect x="40" y="94" width="214" height="108" fill="url(#${g}wall)"/><rect x="36" y="88" width="222" height="8" fill="#a99884"/><path d="M40 202 H254" stroke="#9b8b77" stroke-width="3"/>
    ${win}<rect x="134" y="168" width="26" height="34" fill="#7d6b5a"/><rect x="137" y="171" width="20" height="31" fill="#9fb6c2" opacity=".7"/>
    <rect x="82" y="66" width="130" height="22" rx="3" fill="#2f4a62"/><rect x="82" y="66" width="130" height="4" rx="2" fill="#3e5d78"/>${cpT(147, 82, school, { s: 11, c: '#fff', w: 800 })}
    <path d="M100 88 V94 M194 88 V94" stroke="#5d6168" stroke-width="2"/>
    ${[[300, 168, 1], [346, 160, 1.15], [382, 172, .9]].map(([x, y, s]) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="0" width="6" height="34" rx="2" fill="#6f5440"/><circle cx="-10" cy="-6" r="15" fill="#5f8f5c"/><circle cx="10" cy="-9" r="16" fill="#6b9b62"/><circle cx="0" cy="-24" r="16" fill="#7aa86d"/><circle cx="6" cy="-28" r="6" fill="#a2c98c" opacity=".55"/></g>`).join('')}
    <path d="M0 200 H400 V250 H0 Z" fill="url(#${g}lawn)"/><path d="M0 200 H400" stroke="#86a870" stroke-width="2"/>
    <path d="M120 250 Q160 222 190 200 H230 Q226 222 260 250 Z" fill="#d9cdb7" opacity=".8"/>`;
}
function cpPostRound(el, done, ctx) {
  const all = pickLv([
    { id: 'face', why: '눈 감은 민수 얼굴: 올리기 전에 민수에게 허락받아요. 허락이 없으면 가려요', fix: '허락받음' },
    { id: 'tag', why: '이름표: 이름이 보이면 누군지 알 수 있어요. 가려요', fix: '가림' },
    { id: 'sign', why: '학교 이름: 내가 어디 다니는지 알려 줘요. 가려요', fix: '가림', lv: 'mh' },
  ]);
  const has = id => all.some(h => h.id === id);
  const N = all.length + 2, g = 'cpps', school = byLv({ e: '가상초등학교', m: '가상중학교', h: '가상고등학교' });
  let found = 0, slip = false, rush = false, posted = false; const wrong = [], got = new Set(), fixed = {}, nope = {};
  const K1 = { x: 104, y: 240, s: .78 }, K2 = { x: 180, y: 240, s: .8 }, K3 = { x: 262, y: 240, s: .78 };
  const HOT = {
    face: [K1.x - 14, K1.y - 162 * K1.s, 34, 30], tag: [K3.x - 6, K3.y - 124 * K3.s, 26, 20], sign: [80, 62, 134, 30],
    sun: [318, 22, 36, 36], cloud: [200, 28, 76, 28],
  };
  const F = gpFrame(el, `${cpPostArt(g, school)}<g class="cpp-kids"></g><g class="cpp-fix"></g>
    <g class="cpp-hot">${Object.entries(HOT).filter(([id]) => has(id) || id === 'sun' || id === 'cloud').map(([id, [x, y, w, h]]) => `<rect class="cpp-h" data-h="${id}" role="button" tabindex="0" aria-label="고칠 곳 후보" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#fff" fill-opacity="0"/>`).join('')}</g>
    <g class="cpp-crop" pointer-events="none">${[[46, 14, 1, 1], [354, 14, -1, 1], [46, 236, 1, -1], [354, 236, -1, -1]].map(([x, y, a, b]) => `<path d="M${x} ${y + b * 16} V${y} H${x + a * 16}" stroke="#fff" stroke-width="2.4" fill="none" opacity=".85"/>`).join('')}</g>
    <g class="cpp-top" pointer-events="none"></g>`, elDots(N), 'cp-post');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', `${school} 앞 체험학습 단체 사진. 학생 세 명이 서 있고, 왼쪽 학생은 눈을 감고 있어요`);
  const P = gpPanel(F, `<p class="cpp-acct"><i aria-hidden="true"></i><span>나의 계정</span><b>전체 공개</b></p>
    <button class="cpp-cap" id="cp"><small>글</small><span>ㅋㅋ 민수 눈 감은 거 봐 완전 바보</span></button>
    <button class="cpp-loc" id="lc"><small>위치 표시</small><span>켜짐 · 가상시 체험학습장</span></button>
    <button class="cpp-up" id="up">올리기</button>`, 'cpp-pn');
  const k1 = PV.actor(Object.assign({ pose: { hip: [0, -84], tilt: 2, head: 14, nf: [6, -4], ff: [-6, -4], nh: [10, -82], fh: [-6, -80] }, look: Object.assign({ sleep: true }, CPV.minsu) }, K1));
  const k2 = PV.actor(Object.assign({ pose: { hip: [0, -84], tilt: 0, head: -4, nf: [8, -4], ff: [-8, -4], nh: [16, -160], fh: [-4, -80] }, look: CPV.kids[2] }, K2));
  const k3 = PV.actor(Object.assign({ flip: true, pose: 'hip', look: CPV.ga }, K3));
  const badge = a => { const x = a.x + (a.flip ? -4 : 4) * a.s, y = a.y - 116 * a.s; return `<path d="M${gpF(a.x)} ${gpF(a.y - 138 * a.s)} L${gpF(x)} ${gpF(y)}" stroke="#2f5f8a" stroke-width="1"/><rect x="${gpF(x - 11)}" y="${gpF(y)}" width="22" height="12" rx="2" fill="#fbfaf6"/><rect x="${gpF(x - 11)}" y="${gpF(y)}" width="22" height="3" rx="1" fill="#2f5f8a"/>${cpT(x, y + 10, '김가람', { s: 5.6, c: '#23262c', w: 800 })}`; };
  let last = 0, hearts = null;
  PV.loop(svg, t => {
    const dt = Math.min(.05, t - last); last = t;
    [k1, k2, k3].forEach(a => PV.stepActor(a, dt));
    $('.cpp-kids').innerHTML = PV.drawActor(k1, t) + PV.drawActor(k2, t) + PV.drawActor(k3, t) + badge(k3);
    let fx = '';
    if (fixed.face) fx += `<g transform="translate(${gpF(K1.x + 2)} ${gpF(K1.y - 176 * K1.s)})"><rect x="-27" y="-10" width="54" height="15" rx="7.5" fill="#e3f1e6"/>${cpT(0, 1, '✓ 허락받음', { s: 7.4, c: '#2f6b47', w: 800 })}</g>`;
    if (fixed.tag) { const [x, y, w, h] = HOT.tag; fx += cpMosaic(x + 2, y + 4, w - 4, h - 8, '가림'); }
    if (fixed.sign) fx += cpMosaic(84, 66, 126, 22, '가림');
    Object.entries(nope).forEach(([id, t0]) => { const p = Math.min(1, (t - t0) / 1.4); if (p >= 1) return; const [x, y, w, h] = HOT[id]; fx += `<g opacity="${gpF(1 - p)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="4 3"/>${cpT(x + w / 2, y + h + 12, '괜찮아요', { s: 7.4, c: '#fff', w: 800 })}</g>`; });
    $('.cpp-fix').innerHTML = fx;
    if (hearts !== null) {
      const p = t - hearts;
      $('.cpp-top').innerHTML = `<rect width="400" height="250" fill="#fff" opacity="${gpF(Math.max(0, .5 - p))}"/><g transform="translate(22 22)"><rect width="78" height="20" rx="4" fill="#1b1d22" opacity=".82"/>${cpT(39, 14, '친구만 · 게시됨', { s: 7.6, c: '#fff', w: 700 })}</g>`
        + [0, 1, 2, 3, 4].map(i => { const q = ((p * .5) + i / 5) % 1; return `<path transform="translate(${gpF(340 + Math.sin(q * 6 + i) * 14)} ${gpF(226 - q * 120)}) scale(${gpF(.7 + q * .5)})" d="M0 6 C-7 1 -8 -3 -6.5 -5.5 C-5 -8 -1.5 -7.5 0 -4.6 C1.5 -7.5 5 -8 6.5 -5.5 C8 -3 7 1 0 6 Z" fill="#e0685a" opacity="${gpF(1 - q)}"/>`; }).join('');
    }
  });
  const tick = id => { if (got.has(id)) return; got.add(id); found++; elFill(F, found); };
  F.say('누구나 볼 수 있는 곳에 올려요. 사진과 글에서 고칠 곳을 눌러요');
  const tap = id => {
    if (posted || fixed[id]) return;
    if (id === 'sun' || id === 'cloud') { buzz(false); nope[id] = last; if (!slip) { slip = true; wrong.push('slip'); } F.say('여기는 누구인지, 어디인지 알려 주지 않아요. 괜찮아요', false); return; }
    const h = all.find(x => x.id === id); if (!h) return;
    buzz(true); fixed[id] = true; tick(id); F.say(h.why, true);
    if (id === 'face') k1.pose = 'stand';
    const r = svg.querySelector(`.cpp-h[data-h="${id}"]`); if (r) { r.setAttribute('aria-label', `고침: ${h.fix}`); r.removeAttribute('tabindex'); }
  };
  svg.addEventListener('click', e => { const r = e.target.closest('.cpp-h'); if (r) tap(r.dataset.h); });
  svg.addEventListener('keydown', e => { const r = e.target.closest('.cpp-h'); if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(r.dataset.h); } });
  P.querySelector('#cp').onclick = e => {
    const b = e.currentTarget; if (posted || b.classList.contains('right')) return;
    buzz(true); b.classList.add('right'); b.querySelector('span').textContent = '다 같이 신났던 체험학습!'; tick('cap');
    F.say('친구를 놀리는 말은 친구에게 상처가 되고 오래 남아요. 모두가 기분 좋은 말로 바꿨어요', true);
  };
  P.querySelector('#lc').onclick = e => {
    const b = e.currentTarget; if (posted || b.classList.contains('right')) return;
    buzz(true); b.classList.add('right'); b.querySelector('span').textContent = '꺼짐'; tick('loc');
    F.say('위치를 켜 두면 내가 지금 어디 있는지 모르는 사람도 알 수 있어요', true);
  };
  P.querySelector('#up').onclick = () => {
    if (posted) return;
    if (found < N) { buzz(false); if (!rush) { rush = true; wrong.push('rush'); } F.say(`잠깐! 아직 고칠 곳이 ${N - found}곳 남았어요`, false); return; }
    posted = true; buzz(true); P.querySelector('#up').disabled = true; P.querySelector('.cpp-acct b').textContent = '친구만';
    hearts = last; k2.pose = 'cheer'; k3.pose = 'wave';
    F.say('친구도 나도 안전하게 올렸어요', true);
    later(el, 1400, () => caseWave(F, { title: '올린 뒤에 생긴 일', skin: 'phone', say: '사진을 올린 뒤 알림이 와요. 알맞게 골라요', cases: CY_POST_CASES }, w => {
      F.say(''); wrong.push(...w.wrong);
      const score = Math.max(0, N - (slip ? 1 : 0) - (rush ? 1 : 0)) + w.score, max = N + w.max;
      keyCard(F, {
        title: '올리기 전 3초',
        points: [
          { i: '얼굴', t: '친구가 나온 사진은 올리기 전에 허락받아요. 싫다면 가리거나 올리지 않아요' },
          { i: '개인정보', t: '이름표, 학교 이름, 위치처럼 나와 친구를 찾을 수 있는 것은 가려요' },
          { i: '말', t: '놀리는 글은 사이버폭력이 될 수 있어요. 받는 사람 마음으로 다시 읽어요', miss: rush },
          { i: '낯선 연락', t: '모르는 사람이 만나자고 하면 답하지 말고 차단·신고, 어른에게 알려요', miss: w.wrong.length > 0 },
        ],
        four: true, note: `점수 ${score} / ${max}`, next: '다음 라운드로',
      }, () => done({ score, max, wrong, skipEnd: true }));
    }));
  };
}

// ---- 사건 1. 계정 잠금 점검: 손에 든 휴대폰 설정 화면. 공격이 날아와 방패에 막히거나 화면을 뚫어요 ----
const CP_ATK_ICO = {
  dm: `<rect x="-9" y="-6" width="18" height="12" rx="2" fill="#f4f1ea"/><path d="M-9 -5 L0 1 L9 -5" stroke="#8a8f96" stroke-width="1.2" fill="none"/>`,
  scope: `<rect x="-9" y="-7" width="18" height="14" rx="2" fill="#f4f1ea"/><path d="M-7 5 L-2 -1 L2 3 L4 1 L7 5 Z" fill="#7fa37a"/><circle cx="4" cy="-3" r="2" fill="#e5c46a"/>`,
  geo: `<path d="M0 9 C-6 2 -7 -1 -7 -3 A7 7 0 0 1 7 -3 C7 -1 6 2 0 9 Z" fill="#d9584b"/><circle cx="0" cy="-3" r="2.6" fill="#fff"/>`,
  tag: `<circle r="8" fill="#f4f1ea"/>${'<text x="0" y="3.6" text-anchor="middle" font-size="10" font-weight="800" fill="#5b6270">@</text>'}`,
  pc: `<rect x="-9" y="-7" width="18" height="11" rx="1.5" fill="#3b4250"/><rect x="-7.5" y="-5.5" width="15" height="8" fill="#9fc3da"/><rect x="-3" y="4" width="6" height="3" fill="#3b4250"/>`,
  guess: `<circle cx="-3" cy="0" r="4.6" fill="none" stroke="#e5c46a" stroke-width="2.4"/><path d="M1.5 0 H9 M6 0 V3 M8.5 0 V2.4" stroke="#e5c46a" stroke-width="2.2"/>`,
  device: `<rect x="-5" y="-8" width="10" height="16" rx="2" fill="#3b4250"/><rect x="-3.6" y="-6" width="7.2" height="11" fill="#cfe0ea"/>`,
};
function cpLockRound(el, done, ctx) {
  const R = pickLv([
    { id: 'scope', t: '게시물 공개 범위', bad: '전체 공개', good: '친구만', on: 'bad' },
    { id: 'geo', t: '사진 위치 자동 표시', bad: '켜짐', good: '꺼짐', on: 'bad' },
    { id: 'tag', t: '나를 태그할 때 승인받기', bad: '꺼짐', good: '켜짐', on: 'good', safe0: true },
    { id: 'dm', t: { e: '모르는 사람이 보내는 메시지', m: '모르는 사람 메시지' }, bad: '허용', good: '막기', on: 'bad' },
    { id: 'tfa', t: '2단계 인증', bad: '꺼짐', good: '켜짐', on: 'good', lv: 'mh' },
    { id: 'pc', t: '학교 컴퓨터 로그인 유지', bad: '켜짐', good: '꺼짐', on: 'bad' },
    { id: 'alert', t: '새 기기 로그인 알림', bad: '꺼짐', good: '켜짐', on: 'good', safe0: true, lv: 'mh' },
    { id: 'bday', t: '생일·전화번호', bad: '공개', good: '숨김', on: 'bad', lv: 'mh' },
  ]);
  const has = id => R.some(r => r.id === id);
  const s = {}; R.forEach(r => { s[r.id] = !!r.safe0; });
  const AT = [
    { id: 'dm', n: '낯선 메시지', t: '모르는 계정: "사진 봤어. 어느 학교야? 만나자"', ok: () => s.dm, yes: '모르는 사람 메시지를 막아 두어 닿지 않았어요', no: '낯선 사람 메시지가 그대로 들어왔어요' },
    { id: 'scope', n: '사진 퍼 가기', t: '모르는 사람이 내 사진을 저장해 퍼 가려 해요', ok: () => s.scope, yes: '친구만 볼 수 있어 보이지 않았어요', no: '전체 공개라 누구나 저장했어요' },
    { id: 'geo', n: '위치 추적', t: '사진에 붙은 위치로 내가 사는 동네를 찾으려 해요', ok: () => s.geo, yes: '위치가 붙지 않아 찾지 못했어요', no: '사진마다 붙은 위치로 동네가 드러났어요' },
    { id: 'tag', n: '몰래 태그', t: '누가 나를 우스운 사진에 태그해요', ok: () => s.tag, yes: '내가 승인하기 전이라 내 계정에 보이지 않았어요', no: '승인 없이 내 친구들에게 그대로 보였어요' },
    { id: 'pc', n: '공용 컴퓨터', t: '다음 시간에 같은 자리에 앉은 학생이 사이트를 열어요', ok: () => s.pc, yes: '로그아웃되어 있어 내 계정이 열리지 않았어요', no: '로그인이 남아 있어 내 계정이 열렸어요' },
    { id: 'guess', n: '비밀번호 추측', t: '생일 같은 쉬운 숫자로 비밀번호를 맞혀 보려 해요', need: 'tfa', ok: () => s.tfa || s.bday, yes: () => (s.tfa ? '2단계 인증이 한 번 더 막았어요' : '생일을 숨겨 두어 추측이 빗나갔어요'), no: '공개된 생일로 비밀번호가 뚫렸어요' },
    { id: 'device', n: '새 기기 로그인', t: '처음 보는 기기에서 내 계정에 로그인하려 해요', need: 'tfa', ok: () => s.tfa || s.alert, yes: () => (s.tfa ? '내 휴대폰 확인이 없어 막혔어요' : '알림을 보고 바로 비밀번호를 바꿨어요'), no: '아무 알림 없이 로그인됐어요' },
  ].filter(a => !a.need || has(a.need));
  const txt = v => (typeof v === 'function' ? v() : v);
  let ran = false; const wrong = [];
  const { x, y, w } = GP_SCR, g = 'cplk';
  const F = gpFrame(el, gpPhoneScene(g, `<foreignObject x="${x}" y="${y}" width="${w}" height="236"><div xmlns="http://www.w3.org/1999/xhtml" class="cpl-set" id="st"><p class="cpl-hd"><b>설정</b><small>개인정보와 보안 · 나의 계정</small></p>
      <div class="cpl-rows">${R.map(r => `<button class="cpl-row" data-id="${r.id}"><span class="cpl-rt">${esc(byLv(r.t))}</span><span class="cpl-rv"></span><i class="cpl-sw" aria-hidden="true"></i></button>`).join('')}</div></div></foreignObject>`, { bg: '#f3f4f6' })
    + `<g class="cpl-fx" pointer-events="none"></g>`, elDots(AT.length), 'gp-phn cp-lock');
  const svg = F.svg, st = el.querySelector('#st'), fxG = svg.querySelector('.cpl-fx');
  svg.setAttribute('aria-label', '두 손에 든 휴대폰. 개인정보와 보안 설정 화면이 열려 있어요');
  const P = gpPanel(F, `<p class="cpl-ph"><i aria-hidden="true"></i>공격 시뮬레이터</p><ol class="cpl-log" id="lg"><li class="cpl-wait">위험한 설정을 눌러 바꾼 뒤 <b>공격 시뮬레이션</b>을 눌러요. 공격 ${AT.length}개가 차례로 들어와요.</li></ol>`, 'cpl-pn');
  const pk = cpPick(P);
  const paint = r => {
    const b = st.querySelector(`.cpl-row[data-id="${r.id}"]`), v = s[r.id] ? r.good : r.bad;
    const on = s[r.id] ? r.on === 'good' : r.on === 'bad';
    b.querySelector('.cpl-rv').textContent = v; b.classList.toggle('on', on);
    b.setAttribute('aria-label', `${byLv(r.t)}: 지금 ${v}. 눌러서 바꾸기`);
  };
  R.forEach(paint);
  F.say(byLv({ e: '이 계정에는 빈틈이 있어요. 위험한 설정을 눌러 바꾼 뒤 공격 시뮬레이션을 눌러요', m: '설정에 빈틈이 있어요. 위험한 설정만 눌러 바꾸고, 이미 안전한 것은 그대로 둔 뒤 공격 시뮬레이션을 눌러요' }));
  st.querySelectorAll('.cpl-row').forEach(b => b.onclick = () => {
    if (ran) return; const r = R.find(q => q.id === b.dataset.id);
    s[r.id] = !s[r.id]; paint(r); SFX.card();
  });
  // 공격 그림: 화면 밖에서 날아와 방패(막힘)에 튕기거나 화면에 닿아(뚫림) 빨갛게 번져요
  const flights = [];
  let last = 0;
  PV.loop(svg, t => {
    last = t; let out = '';
    flights.forEach(f => {
      const p = Math.min(1, (t - f.t0) / .7), side = f.side, sx = side < 0 ? -10 : 410, sy = 40 + f.k * 24 % 150;
      const tx = f.ok ? (side < 0 ? 96 : 304) : 200, ty = 120 + (f.k % 3 - 1) * 24;
      const e = PV.ease(p); let cx = sx + (tx - sx) * e, cy = sy + (ty - sy) * e - Math.sin(p * Math.PI) * 16, op = 1;
      if (p >= 1) {
        const q = Math.min(1, (t - f.t0 - .7) / .9);
        if (f.ok) { cx = tx - side * q * 40; cy = ty + q * q * 70; op = 1 - q; out += `<path d="M${tx} ${ty - 40} Q${tx + side * 14} ${ty} ${tx} ${ty + 40}" stroke="#7fc79a" stroke-width="${gpF(4 * (1 - q))}" fill="none" stroke-linecap="round" opacity="${gpF(1 - q)}"/>`; }
        else { op = 1 - q; out += `<rect x="${x}" y="${y}" width="${w}" height="232" rx="12" fill="#d9584b" opacity="${gpF(.28 * (1 - q))}"/>`; }
        if (q >= 1) return;
      }
      out += `<g transform="translate(${gpF(cx)} ${gpF(cy)})" opacity="${gpF(op)}"><circle r="16" fill="#fff" opacity=".18"/><circle r="13" fill="${f.ok ? "#2d333b" : "#5a2a26"}" opacity=".9"/>${CP_ATK_ICO[f.id] || CP_ATK_ICO.dm}</g>`;
    });
    fxG.innerHTML = out;
  });
  F.button('공격 시뮬레이션', () => {
    if (ran) return; ran = true; F.act.innerHTML = '';
    st.querySelectorAll('.cpl-row').forEach(b => b.disabled = true);
    const lg = P.querySelector('#lg'); lg.innerHTML = '';
    let k = 0, blocked = 0;
    const step = () => {
      if (k >= AT.length) return later(el, 1000, after);
      const a = AT[k], ok = a.ok(); if (ok) blocked++;
      flights.push({ id: a.id, k, side: k % 2 ? 1 : -1, ok, t0: last });
      k++; elFill(F, k);
      later(el, 700, () => {
        lg.insertAdjacentHTML('beforeend', `<li class="cpl-ev ${ok ? 'ok' : 'no'}"><b>${ok ? '막힘' : '뚫림'}</b><span><em>${esc(a.n)}</em>${esc(txt(ok ? a.yes : a.no))}</span></li>`);
        lg.scrollTop = lg.scrollHeight;
        buzz(ok); F.say(`${a.n}: ${a.t}`, ok);
      });
      later(el, 1100, step);
    };
    const after = () => {
      R.forEach(r => { const b = st.querySelector(`.cpl-row[data-id="${r.id}"]`); b.classList.add(s[r.id] ? 'right' : 'miss'); if (!s[r.id]) wrong.push(r.id); });
      const bad = R.filter(r => !s[r.id]);
      F.say(bad.length ? `공격 ${AT.length}개 가운데 ${blocked}개를 막았어요. 빨간 줄은 ${bad.map(r => byLv(r.t) + ' → ' + r.good).join(', ')}이 안전해요` : `공격 ${AT.length}개를 모두 막았어요!`, !bad.length);
      later(el, bad.length ? 2600 : 1300, ask);
    };
    later(el, 300, step);
  });
  const ask = () => pickAsk(F, pk, '마지막으로 비밀번호를 새로 정해요. 가장 안전한 습관은?', [
    { t: byLv({ e: '긴 낱말 여러 개를 이어 길게 만들고, 앱마다 다르게 정해요', m: '긴 문장처럼 길게 만들고, 사이트마다 다르게 정해요' }), ok: true, why: '길수록 맞히기 어렵고, 한 곳이 새어도 다른 계정은 안전해요' },
    { t: '외우기 쉽게 내 생일 숫자로 정해요', why: '생일은 남이 알아내기 쉬운 숫자예요' },
    { t: '헷갈리지 않게 모든 앱에 같은 비밀번호를 써요', why: '한 곳이 새면 모든 계정이 한꺼번에 뚫려요' },
  ], first => {
    if (!first) wrong.push('pw');
    const okRows = R.filter(r => s[r.id]).length, score = okRows + (first ? 1 : 0), max = R.length + 1;
    const miss = (...ids) => ids.some(id => wrong.includes(id));
    later(el, 900, () => {
      F.say('');
      keyCard(F, {
        title: '계정 잠금 점검',
        points: [
          { i: '공개 범위', t: '전체 공개 대신 친구만, 사진 위치 표시는 꺼요', miss: miss('scope', 'geo') },
          { i: '낯선 연락', t: '모르는 사람 메시지는 막고, 나를 태그할 때는 승인받아요', miss: miss('dm', 'tag') },
          { i: '로그인', t: byLv({ e: '학교 컴퓨터는 쓰고 나면 꼭 로그아웃해요', m: '공용 컴퓨터는 로그아웃하고, 2단계 인증과 새 기기 알림은 켜 둬요' }), miss: miss('pc', 'tfa', 'alert', 'bday') },
          { i: '비밀번호', t: '길게, 사이트마다 다르게. 보호자 말고는 아무에게도 알려 주지 않아요', miss: miss('pw') },
        ],
        four: true, note: `점수 ${score} / ${max}`, next: '사건 정리로',
      }, () => done({ score, max, wrong, skipEnd: true, summary: `안전한 설정 ${okRows} / ${R.length}` }));
    });
  });
}

// ---- 사건 2. 피드 돋보기: 두 손에 든 휴대폰 피드와 책상 위 가정통신문 ----
function cpHuntArt() {
  const g = 'cphu', X = 124, W = 152;
  const card = (y, h, x = X, w = W, fill = '#fff') => `<rect x="${x + .5}" y="${y + 1.5}" width="${w}" height="${h}" rx="6" fill="#000" opacity=".06"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}"/>`;
  const av = (x, y, c, ch = '') => `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>${ch}`;
  const t = (x, y, s, c, txt, w = 600, a = 'start') => cpT(x, y, txt, { s, c, w, a });
  const O = [
    { id: 'nosrc', x: X, y: 40, w: W, h: 42, label: '속보 게시물', art: `${card(40, 42)}${av(X + 9, 50, '#c9675c')}${t(X + 18, 52, 6.2, '#6b7280', '@소식왕 · 공유 3.2천')}${t(X + 8, 66, 8, '#b63a2e', '[속보] 내일 전국 학교 휴교!', 800)}${t(X + 8, 77, 6.2, '#8a8f96', '출처: 아는 사람')}` },
    { id: 'weather', x: X, y: 86, w: W, h: 30, label: '날씨 게시물', art: `${card(86, 30)}${av(X + 9, 96, '#4d7fa8', `<path d="M${X + 6.6} 96 l1.8 1.8 l3.4 -3.6" stroke="#fff" stroke-width="1.2" fill="none"/>`)}${t(X + 18, 98, 6.2, '#6b7280', '@기상청 날씨')}${t(X + 8, 110, 7.4, '#23262c', '내일 맑음, 낮 12도', 700)}` },
    { id: 'link', x: X, y: 120, w: W, h: 34, label: '선물 링크 게시물', art: `${card(120, 34)}${av(X + 9, 130, '#d49a3a')}${t(X + 18, 132, 6.2, '#6b7280', '@공짜이벤트')}${t(X + 8, 146, 7.2, '#2f5f9a', '기프티콘 받기 → 가짜링크.예시', 700)}<path d="M${X + 8} 148 H${X + 140}" stroke="#2f5f9a" stroke-width=".6"/>` },
    { id: 'photo', x: X, y: 158, w: 74, h: 52, label: '친구 사진', art: `${card(158, 52, X, 74)}${t(X + 6, 167, 6, '#6b7280', '@반친구')}<rect x="${X + 6}" y="170" width="62" height="28" rx="3" fill="#d9d2c6"/><rect x="${X + 6}" y="188" width="62" height="10" fill="#b9c8d8"/><circle cx="${X + 30}" cy="183" r="8" fill="#e6bb9a"/><path d="M${X + 22} 181 Q${X + 30} 170 ${X + 38} 181 Q${X + 30} 176 ${X + 22} 181 Z" fill="#3a2c25"/><path d="M${X + 26} 184 q1.6 1.4 3 0 M${X + 32} 184 q1.6 1.4 3 0" stroke="#3a2c25" stroke-width=".9" fill="none"/>${t(X + 46, 184, 6, '#6b7280', 'Zz', 700)}${t(X + 6, 206, 6.6, '#23262c', '자는 민지 ㅋㅋ', 700)}` },
    { id: 'pup', x: X + 78, y: 158, w: 74, h: 52, label: '강아지 사진', art: `${card(158, 52, X + 78, 74)}${t(X + 84, 167, 6, '#6b7280', '@우리집')}<rect x="${X + 84}" y="170" width="62" height="28" rx="3" fill="#cfe0c4"/><ellipse cx="${X + 112}" cy="190" rx="11" ry="6" fill="#b98a5a"/><circle cx="${X + 124}" cy="184" r="5.4" fill="#c99a68"/><path d="M${X + 121} 180 q-3 4 -1 8" stroke="#8a6440" stroke-width="2.4" fill="none" stroke-linecap="round"/><circle cx="${X + 126}" cy="183" r=".9" fill="#2b211c"/><path d="M${X + 101} 188 q-5 -4 -3 -9" stroke="#b98a5a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M${X + 106} 195 v3 M${X + 118} 195 v3" stroke="#8a6440" stroke-width="2"/>${t(X + 84, 206, 6.6, '#23262c', '산책 중!', 700)}` },
    { id: 'info', x: X, y: 214, w: 74, h: 32, label: '이벤트 설문', art: `${card(214, 32, X, 74, '#fbf3d6')}${t(X + 6, 227, 6.8, '#23262c', '이름·학교·번호', 700)}${t(X + 6, 239, 6.8, '#8a5a0b', '적으면 경품!', 800)}` },
    { id: 'hate', x: X + 78, y: 214, w: 74, h: 32, label: '댓글', art: `${card(214, 32, X + 78, 74, '#fbefed')}${t(X + 84, 227, 6.8, '#a33a2e', '↳ 못생긴 게', 700)}${t(X + 84, 239, 6.8, '#a33a2e', '왜 올림?', 700)}` },
    { id: 'notice', x: 298, y: 146, w: 94, h: 52, label: '가정통신문', art: `<g transform="rotate(-4 345 172)"><rect x="300" y="148" width="90" height="50" rx="2" fill="#000" opacity=".18" transform="translate(2 3)"/><rect x="300" y="148" width="90" height="50" rx="2" fill="#fbfaf6"/><circle cx="345" cy="152" r="2.6" fill="#4d7fa8"/>${t(345, 166, 8, '#23262c', '가정통신문', 800, 'middle')}${t(345, 179, 6.6, '#3b3f46', '체험학습 안내', 600, 'middle')}${t(345, 191, 6, '#6b7280', '가상중학교', 500, 'middle')}</g>` },
  ];
  const scr = `<rect x="${GP_SCR.x}" y="${GP_SCR.y}" width="${GP_SCR.w}" height="${GP_SCR.h}" fill="#eef0f3"/>${cpT(130, 34, '가상톡 피드', { s: 7.2, c: '#2f6b7a', w: 800, a: 'start' })}<path d="M${GP_SCR.x} 37 H${GP_SCR.x + GP_SCR.w}" stroke="#dde0e5"/>`;
  return { bg: gpPhoneScene(g, scr, { bg: '#eef0f3' }), O };
}
function cpHuntRound(el, done, ctx) {
  const P = cpHuntArt(), V0 = 100, VW = 300;
  const A = {
    scene: `<svg viewBox="${V0} 0 ${VW} 250" class="hu-art pv-hu" data-calm="1" preserveAspectRatio="xMidYMid slice" role="img" aria-label="두 손에 든 휴대폰 속 SNS 피드. 옆 책상에는 가정통신문이 놓여 있어요">${P.bg}${P.O.map(o => o.art).join('')}</svg>`.replace(/<text /g, '<text data-fit="1" '),
    spots: P.O.map(o => ({ id: o.id, x: +((o.x - V0) / VW * 100).toFixed(2), y: +(o.y / 2.5).toFixed(2), w: +(o.w / VW * 100).toFixed(2), h: +(o.h / 2.5).toFixed(2), label: o.label })),
  };
  hunt(el, done, ctx, {
    cls: 'cp-hu', scene: A.scene, spots: A.spots, noteTitle: '디지털 점검 노트',
    targets: {
      nosrc: { n: '출처 없는 속보', t: '출처가 "아는 사람"이면 믿고 퍼뜨리지 말고 공식 발표를 확인해요.' },
      link: { n: '수상한 링크', t: '공짜 선물 링크는 개인정보를 빼 가거나 악성 앱을 깔 수 있어요.' },
      photo: { n: '몰래 찍은 친구 사진', t: { e: '허락 없이 친구 사진을 올리면 안 돼요. 놀림이 되면 사이버폭력이에요.', m: '동의 없이 친구 사진을 올리면 초상권 침해예요. 놀림이 되면 사이버폭력이에요.' } },
      info: { n: '개인정보 요구', t: '이름, 학교, 전화번호를 함부로 적지 않아요.' },
      hate: { n: '외모 악플', t: '외모를 깎아내리는 댓글은 사이버폭력이에요. 신고하고 퍼뜨리지 않아요.' },
    },
    decoys: { weather: '공식 기관의 날씨 정보예요.', pup: '내 강아지 사진은 괜찮아요.', notice: '학교 가정통신문은 믿을 수 있는 안내예요.' },
    title: '피드 돋보기: 멈춰야 할 게시물',
    intro: '휴대폰 피드에 그냥 넘기면 안 되는 것 5가지가 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.',
    say: '멈춰야 할 게시물을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '다음 라운드로',
  });
}

// ---- 사건 2-3. 사기 문자 격추: 저녁 방 책상 위. 막으면 휴대폰 둘레에 초록 방패, 놓치면 빨간 경고가 번져요 ----
function cpShootDeco() {
  const g = 'cpsh';
  let lit = '';
  [[34, 40], [58, 52], [82, 36], [262, 46], [290, 34], [318, 56], [346, 42], [112, 60], [236, 62]].forEach(([x, y], i) => {
    lit += `<rect x="${x}" y="${y}" width="14" height="${40 + (i % 3) * 14}" fill="#243049"/>`;
    for (let r = 0; r < 4; r++) if ((i + r) % 3) lit += `<rect x="${x + 3}" y="${y + 6 + r * 9}" width="3" height="3" fill="#f3d48a" opacity="${.5 + (r % 2) * .3}"/><rect x="${x + 8}" y="${y + 6 + r * 9}" width="3" height="3" fill="#f3d48a" opacity="${(i + r) % 2 ? .25 : .65}"/>`;
  });
  return `<svg class="sh-deco cp-shd" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
      <linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f4c"/><stop offset="1" stop-color="#4c4a4c"/></linearGradient>
      <linearGradient id="${g}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#111a2e"/><stop offset="1" stop-color="#2f3b57"/></linearGradient>
      <linearGradient id="${g}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a4e"/><stop offset="1" stop-color="#5f4634"/></linearGradient>
      <radialGradient id="${g}l" cx=".86" cy=".58" r=".55"><stop offset="0" stop-color="#f6d79a" stop-opacity=".55"/><stop offset="1" stop-color="#f6d79a" stop-opacity="0"/></radialGradient>
      <radialGradient id="${g}p" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#cfe6ff" stop-opacity=".5"/><stop offset="1" stop-color="#cfe6ff" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="300" fill="url(#${g}w)"/>
    <rect x="24" y="22" width="352" height="148" rx="3" fill="#5d5650"/><rect x="30" y="28" width="340" height="136" fill="url(#${g}n)"/>${lit}
    <circle cx="200" cy="56" r="9" fill="#ece6cf" opacity=".9"/><path d="M200 28 V164 M30 96 H370" stroke="#5d5650" stroke-width="4"/>
    <path d="M24 170 H376 V176 H24 Z" fill="#6e655c"/>
    <path d="M0 222 H400 V300 H0 Z" fill="url(#${g}d)"/><path d="M0 222 H400" stroke="#a5845f" stroke-width="2"/>
    <g transform="translate(336 222)"><path d="M-14 0 H14 L10 -6 H-10 Z" fill="#2d2d30"/><path d="M0 -6 L-4 -46" stroke="#2d2d30" stroke-width="3"/><path d="M-4 -46 L-26 -36 L-18 -28 Z" fill="#3b3b40"/><ellipse cx="-22" cy="-30" rx="9" ry="3" fill="#ffe7b0" opacity=".9"/></g>
    <g transform="translate(56 222)"><rect x="-16" y="-34" width="10" height="34" fill="#7d5b4b"/><rect x="-5" y="-40" width="9" height="40" fill="#46627a"/><rect x="5" y="-30" width="11" height="30" fill="#8a7a52"/></g>
    <rect width="400" height="300" fill="url(#${g}l)"/>
    <g class="cp-shph" transform="translate(200 262)"><ellipse cx="0" cy="12" rx="40" ry="6" fill="#000" opacity=".25"/><ellipse class="cp-shglow" cx="0" cy="0" rx="70" ry="34" fill="url(#${g}p)"/>
      <rect x="-30" y="-16" width="60" height="30" rx="6" fill="#16181c" transform="skewX(-14)"/><rect x="-26" y="-13" width="52" height="24" rx="4" fill="#cfd8e3" transform="skewX(-14)"/>
      <g class="cp-shbad" opacity="0"><rect x="-26" y="-13" width="52" height="24" rx="4" fill="#c9503f" transform="skewX(-14)"/><text x="0" y="4" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="Pretendard, system-ui, sans-serif">!</text></g>
      <path class="cp-shsh" opacity="0" d="M0 -40 C12 -34 22 -34 30 -32 C30 -8 18 6 0 14 C-18 6 -30 -8 -30 -32 C-22 -34 -12 -34 0 -40 Z" fill="none" stroke="#5fb27e" stroke-width="3"/></g>
  </svg><i class="cp-shvig" aria-hidden="true"></i>`;
}
function cpShootFx(el) {
  const sf = el.querySelector('#sf'), fit = el.querySelector('.sh'); if (!sf || !fit || typeof MutationObserver !== 'function') return;
  const fx = (c) => { fit.classList.remove('cp-ok', 'cp-bad'); void fit.offsetWidth; fit.classList.add(c); later(fit, 700, () => fit.classList.remove(c)); };
  new MutationObserver(ms => ms.forEach(m => { const t = m.target; if (!t.classList || !t.classList.contains('sh-it')) return; if (t.classList.contains('got')) fx('cp-ok'); else if (t.classList.contains('slip')) fx('cp-bad'); }))
    .observe(sf, { subtree: true, attributes: true, attributeFilter: ['class'] });
}

// ---- 사건 3-3. 댓글창 지키기: 두 손에 든 휴대폰에서 학교 소개 영상이 재생되고, 아래 댓글 칸에 댓글이 올라와요 ----
// 나쁜 댓글을 가리면 휴대폰 속 댓글이 흐려지고 "가려짐"이 찍혀요. 놓치면 좋아요와 답글이 붙어 번져요.
function cpPopRound(el, done, ctx, G) {
  const items = shuffle(pickLv(G.items)), N = items.length, LIFE = byLv(G.life) || 4.5, GAP = byLv(G.gap) || 1.5, SL = 5;
  const used = new Array(SL).fill(null), st = new Array(SL).fill(null);
  let t = 0, k = 0, fin = 0, score = 0, over = false, n1 = 0, n2 = 0, next = 0; const wrong = [], live = [];
  const { x: SX, y: SY, w: SW } = GP_SCR, VY = SY + 20, VH = 84, CY = VY + VH + 22, RH = 25;
  const scr = `<rect x="${SX}" y="${SY}" width="${SW}" height="${GP_SCR.h}" fill="#f4f5f7"/>
    <svg x="${SX + 6}" y="${VY}" width="${SW - 12}" height="${VH}" viewBox="0 0 148 84" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="cppsk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a8cbe0"/><stop offset="1" stop-color="#e9ecdf"/></linearGradient></defs>
      <rect width="148" height="84" fill="url(#cppsk)"/><path d="M0 56 Q40 48 80 52 T148 50 V84 H0 Z" fill="#8fb27a"/>
      <rect x="66" y="22" width="76" height="34" fill="#ddd2c3"/><rect x="62" y="18" width="84" height="5" fill="#a99884"/>${[0, 1, 2, 3].map(i => `<rect x="${71 + i * 18}" y="28" width="10" height="9" fill="#9fb6c2"/><rect x="${71 + i * 18}" y="42" width="10" height="9" fill="#9fb6c2"/>`).join('')}
      <g class="cpp-host"></g><rect class="cpp-vfade" width="148" height="84" fill="#000" opacity="0"/></svg>
    <rect x="${SX + 6}" y="${VY + VH - 3}" width="${SW - 12}" height="3" fill="#000" opacity=".3"/><rect class="cpp-prog" x="${SX + 6}" y="${VY + VH - 3}" width="0" height="3" fill="#c9503f"/>
    ${cpT(SX + 8, VY + VH + 12, '우리 학교를 소개합니다', { s: 7.4, w: 800, a: 'start' })}${cpT(SX + SW - 8, VY + VH + 12, '댓글', { s: 6.4, c: '#6b7280', a: 'end' })}
    <path d="M${SX} ${CY - 4} H${SX + SW}" stroke="#e1e3e7"/><g class="cpp-cm"></g>`;
  const F = gpFrame(el, gpPhoneScene('cppo', scr, { bg: '#f4f5f7' }), '', 'gp-phn cp-pop');
  const svg = F.svg, $ = s => svg.querySelector(s);
  svg.setAttribute('aria-label', '두 손에 든 휴대폰에서 학교 소개 영상이 재생되고, 아래에 댓글이 올라와요');
  const A = arcade(F, { lives: 3 });
  const bar = el.querySelector('.ar-time i'), barBox = el.querySelector('.ar-time');
  const P = gpPanel(F, `<p class="dp-ptal"><span><b id="p1">0</b> ${esc(G.labs[0])}</span><span><b id="p2">0</b> ${esc(G.labs[1])}</span><span id="pk">0 / ${N}</span></p><div class="dp-pl" id="pf" aria-live="polite"></div>`, 'dp-ppn');
  const pf = P.querySelector('#pf');
  const host = PV.actor({ x: 40, y: 80, s: .34, pose: PV.POSE.wave, look: CPV.me });
  const AV = ['#c9675c', '#4d7fa8', '#d49a3a', '#6f7d5b', '#8a5a72'];
  const short = s => (s.length > 15 ? s.slice(0, 14) + '…' : s);
  let last = 0;
  PV.loop(svg, tt => {
    const dt = Math.min(.05, tt - last); last = tt; PV.stepActor(host, dt);
    host.x = 40 + Math.sin(tt * .6) * 6; host.pose = Math.sin(tt * 1.4) > 0 ? PV.POSE.wave : PV.POSE.point;
    $('.cpp-host').innerHTML = PV.drawActor(host, tt);
    const pr = $('.cpp-prog'); if (pr) pr.setAttribute('width', gpF((SW - 12) * ((tt * .03) % 1)));
    $('.cpp-cm').innerHTML = st.map((c, s) => {
      if (!c) return '';
      const y = CY + s * RH, bad = c.state === 'hid', sp = c.state === 'spread', ok = c.state === 'got';
      const body = `<circle cx="${SX + 14}" cy="${y + 8}" r="5.5" fill="${AV[s % 5]}"/>${cpT(SX + 14, y + 10.4, String(s + 1), { s: 6.4, c: '#fff', w: 800 })}
        ${cpT(SX + 24, y + 6.6, c.who, { s: 5.8, c: '#6b7280', w: 700, a: 'start' })}${cpT(SX + 24, y + 15.4, short(c.t), { s: 6.6, w: 600, a: 'start' })}`;
      let extra = '';
      if (bad || ok) extra = `<rect x="${SX + 20}" y="${y + 1}" width="${SW - 26}" height="19" rx="3" fill="#e9ebee" opacity=".94"/>${cpT(SX + SW / 2 + 8, y + 13.6, ok ? '가려짐 · 신고 접수' : '좋은 댓글을 가렸어요', { s: 6.8, c: ok ? '#2f6b47' : '#a33a2e', w: 800 })}`;
      if (sp) { if (c.at == null) c.at = tt; const n = Math.min(99, Math.floor((tt - c.at) * 18) + 3); extra = `<rect x="${SX + SW - 44}" y="${y + 2}" width="38" height="11" rx="3" fill="#c9503f"/>${cpT(SX + SW - 25, y + 10, `♥ ${n} 퍼짐`, { s: 6.2, c: '#fff', w: 800 })}`; }
      if (c.state === 'on') { const r = Math.max(0, 1 - (t - c.born) / LIFE); extra = `<rect x="${SX + 24}" y="${y + 19}" width="${gpF((SW - 32) * r)}" height="1.6" fill="#c9852c"/>`; }
      return `<g>${body}${extra}</g>`;
    }).join('');
  });
  const settle = (L, how) => {
    if (L.done) return; L.done = true; fin++;
    P.querySelector('#pk').textContent = `${fin} / ${N}`;
    const it = L.it, b = L.b, s = L.slot, c = st[s];
    if (how === 'tap' && it.hit) { score++; A.hit(); buzz(true); FX.pop(true, byLv(G.pop) || '가렸다!'); P.querySelector('#p1').textContent = ++n1; b.className = 'dp-pit got'; c.state = 'got'; F.say(byLv(it.why), true); }
    else if (how === 'tap') { wrong.push(it.tag || 'x'); buzz(false); A.miss(); b.className = 'dp-pit oops'; c.state = 'hid'; F.say(byLv(it.why), false); }
    else if (it.hit) { wrong.push(it.tag || 'slip'); buzz(false); A.miss(); b.className = 'dp-pit slip'; c.state = 'spread'; c.at = null; F.say('놓쳤어요. ' + byLv(it.why), false); }
    else { score++; P.querySelector('#p2').textContent = ++n2; b.className = 'dp-pit pass'; c.state = 'kept'; }
    b.disabled = true;
    later(b, 1100, () => { b.remove(); if (used[s] === L) { used[s] = null; st[s] = null; } });
    if (!A.lives || fin >= N) end();
  };
  const spawn = () => {
    const free = used.map((u, s) => (u ? -1 : s)).filter(s => s >= 0);
    if (!free.length) return false;
    const slot = free[0], it = items[k++], who = byLv(it.who || ''), tx = byLv(it.t);
    const b = document.createElement('button'); b.className = 'dp-pit in'; b.dataset.s = slot;
    b.innerHTML = `<em>${slot + 1}</em><span><small>${esc(who)}</small>${esc(tx)}</span><i class="pr-ttl"><b></b></i>`;
    const L = { it, b, slot, born: t, done: false }; used[slot] = L; live.push(L);
    st[slot] = { who, t: tx, state: 'on', born: t };
    b.onclick = () => { if (!over) settle(L, 'tap'); };
    pf.appendChild(b); SFX.mid();
    return true;
  };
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
    F.say(A.lives ? '끝까지 지켜 냈어요!' : '기회를 다 썼어요');
    later(el, 700, () => keyCard(F, {
      title: byLv(G.key.title),
      points: pickLv(G.key.points).map(p => ({ i: p.i, t: byLv(p.t), miss: !!p.miss && wrong.includes(p.miss) })),
      note: `점수 ${score} / ${N} · 최고 ${A.best} 콤보`, next: G.next || '다음으로',
    }, () => done({ score, max: N, wrong, skipEnd: true })));
  };
  F.say(byLv(G.say) || '');
  startPad(F, byLv(G.title), byLv(G.intro) + ' 댓글은 휴대폰 아래 칸과 장면 밑 목록에 같은 번호로 떠요.', () => { barBox.hidden = false; tick(); });
}

// ---- 사건 2-2. 딥페이크 판별소: 증거 화면을 새 그림으로. 판정 규칙은 cyber.js 와 같아요 ----
function cpFakeMedia(id) {
  const P = (pose, o) => PV.person(PV.POSE[pose], o), T = (x, y, t, o) => cpT(x, y, t, o);
  const bar = `<rect x="0" y="80" width="160" height="10" fill="#15181d"/><rect x="4" y="84" width="120" height="2.4" rx="1.2" fill="#3a3f48"/><rect x="4" y="84" width="58" height="2.4" rx="1.2" fill="#e5e7eb"/><path d="M146 82 l6 3.5 l-6 3.5 Z" fill="#fff"/>`;
  const tag = (t, c = '#c9852c') => `<rect x="5" y="5" width="${t.length * 7 + 10}" height="12" rx="3" fill="${c}"/>${T(10, 13.6, t, { s: 7.4, c: '#fff', w: 800, a: 'start' })}`;
  const M = {
    ad: `<defs><radialGradient id="cfad" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#5a4b64"/><stop offset="1" stop-color="#1d1a24"/></radialGradient></defs><rect width="160" height="90" fill="url(#cfad)"/>
      <circle cx="30" cy="20" r="18" fill="#f3c27a" opacity=".18"/><circle cx="132" cy="26" r="22" fill="#f3c27a" opacity=".14"/>
      ${P('point', Object.assign({ x: 74, y: 196, scale: .9 }, { shirt: '#2f3540', tone: 0, style: 'short', hair: 2 }))}
      <rect x="96" y="52" width="56" height="20" rx="4" fill="#f4d35e"/>${T(124, 66, '1만 원!', { s: 11, c: '#1b1d22', w: 800 })}${tag('광고')}${bar}`,
    voice: `<rect width="160" height="90" fill="#e9eef2"/><rect x="12" y="22" width="136" height="46" rx="12" fill="#fff"/><rect x="12.5" y="22.5" width="135" height="45" rx="11.5" fill="none" stroke="#d6d9de"/>
      <circle cx="36" cy="45" r="12" fill="#2f6b7a"/><path d="M32 38 l10 7 l-10 7 Z" fill="#fff"/>
      ${[10, 18, 26, 14, 22, 30, 12, 24, 16, 28, 10, 18].map((h, k) => `<rect class="cpf-wv" style="animation-delay:${k * 80}ms" x="${56 + k * 6.4}" y="${45 - h / 2}" width="3.6" height="${h}" rx="1.8" fill="#2f4a5c"/>`).join('')}
      ${T(130, 62, '0:12', { s: 7, c: '#6b7280', a: 'end' })}${T(80, 15, '음성 메시지 · 저장 안 된 번호', { s: 7.4, c: '#3b3f46', w: 700 })}`,
    storm: `<rect width="160" height="90" fill="#c9dbe6"/><path d="M98 0 Q86 40 112 90 H160 V0 Z" fill="#a8c49a"/><path d="M98 0 Q86 40 112 90" stroke="#7e9c70" fill="none"/>
      <g transform="translate(58 46)"><g class="cpf-spin"><circle r="17" fill="#fff" opacity=".85"/><path d="M0 -17 Q17 -17 15 -2 M0 17 Q-17 17 -15 2" stroke="#2f6b7a" stroke-width="3.6" fill="none" stroke-linecap="round"/></g><circle r="4" fill="#2f6b7a"/></g>
      <path d="M76 48 Q92 44 108 30" stroke="#c9503f" stroke-width="2" stroke-dasharray="4 3" fill="none"/>${T(8, 14, '태풍 예상 경로', { s: 7.6, c: '#2f4a5c', w: 800, a: 'start' })}`,
    friend: `<rect width="160" height="90" fill="#efe6d4"/><rect x="0" y="62" width="160" height="28" fill="#d9ccb4"/>
      <g opacity=".95">${P('arms', Object.assign({ x: 80, y: 188, scale: .78 }, { shirt: '#7fae4a', tone: 2, style: 'short' }))}</g>
      <g transform="translate(80 30) rotate(-10) scale(1.35)"><circle r="12" fill="#e9c3a0"/><path d="M-12 -3 Q-10 -14 0 -14 Q10 -14 12 -3 Q6 -8 0 -8 Q-6 -8 -12 -3 Z" fill="#3a2c25"/><circle cx="-4.4" cy="0" r="1.4" fill="#2b211c"/><circle cx="4.4" cy="0" r="1.4" fill="#2b211c"/><path d="M-4 5 Q0 8 4 5" stroke="#2b211c" stroke-width="1.2" fill="none"/></g>
      <circle cx="80" cy="30" r="21" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/>${T(16, 22, 'ㅋㅋㅋ', { s: 10, c: '#c9503f', w: 800, a: 'start' })}${T(124, 28, 'ㅋㅋ', { s: 10, c: '#c9503f', w: 800, a: 'start' })}`,
    vote: `<defs><linearGradient id="cfvt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34496a"/><stop offset="1" stop-color="#1c2740"/></linearGradient></defs><rect width="160" height="90" fill="url(#cfvt)"/>
      ${P('shout', Object.assign({ x: 80, y: 190, scale: .82 }, { shirt: '#3f4a5c', tone: 1, style: 'short', hair: 0 }))}
      <path d="M44 60 H116 L112 80 H48 Z" fill="#8a6a4e"/><rect x="62" y="62" width="36" height="8" rx="2" fill="#fbfaf7"/>${T(80, 68, '후보 연설', { s: 6, c: '#23262c', w: 700 })}${tag('속보', '#c9503f')}${bar}`,
  };
  return M[id] ? `<svg viewBox="0 0 160 90" aria-hidden="true" class="cpf-m cpf-${id}">${M[id]}</svg>` : '';
}
// 고르기 상자를 장면 밖(장면 아래 정보 상자)으로 옮겨요
function cpPickOut(F, el) {
  const pk = el.querySelector('#pk'); if (!pk || !cpOn()) return pk;
  const P = gpPanel(F, '', 'cpp-pn'); pk.className = 'dp-pk cpp-pk'; P.appendChild(pk); return pk;
}

// ---- 사건 3-1. 영상 편집실: 모니터 속 미리보기가 칸을 채울 때마다 바뀌어요 (음악 = 소리 막대, 사진 = 화단 사진, 그림 = 친구 그림) ----
function cpCopyScene(el) {
  const sc = el.querySelector('.cy-screen'); if (!sc || !cpOn()) return;
  sc.insertAdjacentHTML('afterbegin', `<svg class="cpc-pv" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="cpcs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9cde3"/><stop offset="1" stop-color="#eef1e6"/></linearGradient></defs>
    <rect width="160" height="90" fill="url(#cpcs)"/><circle cx="136" cy="16" r="7" fill="#fff3c8"/><path d="M0 60 Q40 52 80 56 T160 54 V90 H0 Z" fill="#9bbd7f"/>
    <rect x="30" y="26" width="100" height="36" fill="#e7ddd0"/><rect x="26" y="22" width="108" height="5" fill="#a99884"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${36 + i * 19}" y="32" width="10" height="9" fill="#9fb6c2"/><rect x="${36 + i * 19}" y="46" width="10" height="9" fill="#9fb6c2"/>`).join('')}<rect x="74" y="48" width="12" height="14" fill="#7d6b5a"/>
    <g class="cpc-photo"><rect x="8" y="50" width="42" height="30" rx="2" fill="#fff"/><rect x="10" y="52" width="38" height="22" fill="#cfe0c4"/>${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${14 + i * 6}" cy="${66 - (i % 2) * 3}" r="2.4" fill="${['#e07a8a', '#f4c34e', '#e9a0c0'][i % 3]}"/><path d="M${14 + i * 6} ${68 - (i % 2) * 3} V74" stroke="#5d8a52" stroke-width=".8"/>`).join('')}${cpT(29, 79, '내가 찍은 화단', { s: 4.2, c: '#3b3f46', w: 700 })}</g>
    <g class="cpc-art"><rect x="110" y="48" width="42" height="32" rx="2" fill="#fbfaf6"/><circle cx="131" cy="60" r="7" fill="#f4c34e"/><circle cx="128.6" cy="59" r=".9" fill="#3a2c25"/><circle cx="133.4" cy="59" r=".9" fill="#3a2c25"/><path d="M128.6 62.4 Q131 64 133.4 62.4" stroke="#3a2c25" stroke-width=".7" fill="none"/><path d="M124 71 Q131 66 138 71" stroke="#e07a8a" stroke-width="2" fill="none"/>${cpT(131, 78, '친구 그림', { s: 4.2, c: '#3b3f46', w: 700 })}</g>
    <g class="cpc-wave">${Array.from({ length: 22 }, (_, i) => `<rect class="cpf-wv" style="animation-delay:${(i * 57) % 600}ms" x="${36 + i * 4}" y="80" width="2.4" height="6" rx="1" fill="#fff" opacity=".9"/>`).join('')}</g>
    <rect x="0" y="86" width="160" height="4" fill="#15181d" opacity=".5"/><rect class="cpc-prog" x="0" y="86" width="0" height="4" fill="#e5e7eb"/></svg>`);
  const sync = () => el.querySelectorAll('.cy-slot').forEach(s => sc.classList.toggle('has-' + s.dataset.s, s.classList.contains('full')));
  if (typeof MutationObserver === 'function') new MutationObserver(sync).observe(el.querySelector('.cy-track'), { subtree: true, attributes: true, attributeFilter: ['class'] });
}

// ---- 사건 3-2. AI 작업대: 모니터 속 AI 창이 요청서를 읽고, 도장을 고르면 손이 내려와 찍어요 ----
function cpAiDesk(el) {
  const bot = el.querySelector('.cq-bot'); if (!bot || !cpOn()) return;
  bot.closest('.cq-desk').insertAdjacentHTML('afterbegin', `<svg class="cpa-bg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><defs>
      <linearGradient id="cpaw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d2c6"/><stop offset="1" stop-color="#c7bdae"/></linearGradient>
      <linearGradient id="cpad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6a4e"/><stop offset="1" stop-color="#5f4634"/></linearGradient>
      <radialGradient id="cpal" cx=".15" cy=".2" r=".7"><stop offset="0" stop-color="#fff4da" stop-opacity=".7"/><stop offset="1" stop-color="#fff4da" stop-opacity="0"/></radialGradient>
      <radialGradient id="cpas" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#cfe6ff" stop-opacity=".45"/><stop offset="1" stop-color="#cfe6ff" stop-opacity="0"/></radialGradient></defs>
    <rect width="400" height="300" fill="url(#cpaw)"/>
    <rect x="18" y="26" width="84" height="96" rx="2" fill="#8a7a68"/><rect x="22" y="30" width="76" height="88" fill="#bcd6e6"/><path d="M60 30 V118 M22 74 H98" stroke="#8a7a68" stroke-width="3"/><path d="M22 96 Q50 88 98 92 V118 H22 Z" fill="#a8c49a" opacity=".8"/>
    <rect x="300" y="40" width="84" height="6" fill="#8a7a68"/><rect x="300" y="84" width="84" height="6" fill="#8a7a68"/>
    <rect x="306" y="18" width="10" height="22" fill="#4d6a86"/><rect x="318" y="22" width="8" height="18" fill="#b0734e"/><rect x="328" y="16" width="12" height="24" fill="#6f7d5b"/>
    <g transform="translate(362 84)"><rect x="-6" y="-30" width="12" height="20" rx="6" fill="#2d2f34"/><path d="M-9 -20 Q-9 -8 0 -8 Q9 -8 9 -20" stroke="#2d2f34" stroke-width="2" fill="none"/><path d="M0 -8 V0" stroke="#2d2f34" stroke-width="2"/></g>
    <rect x="312" y="58" width="30" height="20" rx="3" fill="#3b3f46"/><circle cx="327" cy="68" r="6" fill="#1b1d22"/><circle cx="327" cy="68" r="3" fill="#4d7fa8"/>${cpT(330, 104, '방송부실', { s: 10, c: '#6b6256', w: 700 })}
    <ellipse cx="200" cy="92" rx="120" ry="70" fill="url(#cpas)"/>
    <rect x="118" y="22" width="164" height="110" rx="6" fill="#1b1d22"/><rect x="124" y="28" width="152" height="96" rx="2" fill="#eef1f4"/>
    <rect x="124" y="28" width="152" height="14" fill="#dfe3e8"/><circle cx="132" cy="35" r="2.6" fill="#c9675c"/><circle cx="140" cy="35" r="2.6" fill="#d4a94a"/><circle cx="148" cy="35" r="2.6" fill="#5fa57a"/>${cpT(200, 38.6, 'AI 도우미', { s: 8, c: '#3b3f46', w: 700 })}
    <rect x="134" y="52" width="32" height="18" rx="6" fill="#2f6b7a"/>${cpT(150, 64.6, 'AI', { s: 10, c: '#fff', w: 800 })}
    <rect x="174" y="54" width="90" height="5" rx="2.5" fill="#c8cdd3"/><rect x="174" y="63" width="64" height="5" rx="2.5" fill="#c8cdd3"/>
    <rect class="cpa-ln" x="134" y="82" width="100" height="5" rx="2.5" fill="#b3bac3"/><rect class="cpa-ln2" x="134" y="92" width="70" height="5" rx="2.5" fill="#b3bac3"/><rect class="cpa-cur" x="208" y="90" width="2.4" height="9" fill="#2f6b7a"/>
    ${cpT(134, 114, '요청서를 읽고 있어요', { s: 8, c: '#6b7280', w: 600, a: 'start' })}
    <path d="M186 132 L180 150 H220 L214 132 Z" fill="#2d2f34"/><rect x="166" y="150" width="68" height="5" rx="2" fill="#2d2f34"/>
    <path d="M0 160 H400 V300 H0 Z" fill="url(#cpad)"/><path d="M0 160 H400" stroke="#a5845f" stroke-width="2"/>
    <g transform="translate(60 160)"><path d="M-10 0 H10 L7 -5 H-7 Z" fill="#2d2d30"/><path d="M0 -5 L4 -40" stroke="#2d2d30" stroke-width="3"/><path d="M4 -40 L26 -32 L18 -24 Z" fill="#3b3b40"/></g>
    <rect width="400" height="300" fill="url(#cpal)"/></svg>`);
  bot.innerHTML = `<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="8" y="6" width="104" height="66" rx="5" fill="#1b1d22"/><rect x="13" y="11" width="94" height="56" rx="2" fill="#eef1f4"/>
    <rect x="13" y="11" width="94" height="10" fill="#dfe3e8"/><circle cx="19" cy="16" r="2" fill="#c9675c"/><circle cx="25" cy="16" r="2" fill="#d4a94a"/><circle cx="31" cy="16" r="2" fill="#5fa57a"/>
    <rect x="19" y="27" width="24" height="12" rx="4" fill="#2f6b7a"/>${cpT(31, 35.6, 'AI', { s: 7, c: '#fff', w: 800 })}
    <rect x="48" y="28" width="52" height="4" rx="2" fill="#c8cdd3"/><rect x="48" y="35" width="36" height="4" rx="2" fill="#c8cdd3"/>
    <rect x="19" y="46" width="62" height="4" rx="2" fill="#c8cdd3" class="cpa-ln"/><rect class="cpa-cur" x="84" y="45" width="2" height="6" fill="#2f6b7a"/>
    <path d="M52 72 L48 86 H72 L68 72 Z" fill="#2d2f34"/><rect x="38" y="86" width="44" height="4" rx="2" fill="#2d2f34"/></svg>`;
  const tk = el.querySelector('#tk');
  tk.insertAdjacentHTML('afterend', `<svg class="cpa-hand" viewBox="0 0 60 80" aria-hidden="true"><rect x="22" y="0" width="16" height="30" rx="6" fill="#e3b48f"/><path d="M14 30 H46 Q50 30 50 34 V44 H10 V34 Q10 30 14 30 Z" fill="#6e4a36"/><rect x="8" y="44" width="44" height="10" rx="2" fill="#3b3f46"/><rect x="10" y="54" width="40" height="4" fill="var(--sc,#2f6b47)"/></svg>`);
  const hand = el.querySelector('.cpa-hand');
  if (typeof MutationObserver === 'function') new MutationObserver(() => {
    const m = tk.querySelector('.cq-mark'); if (!m || m.dataset.cp) return; m.dataset.cp = 1;
    hand.style.setProperty('--sc', m.style.getPropertyValue('--sc')); hand.classList.remove('go'); void hand.getBoundingClientRect(); hand.classList.add('go');
  }).observe(tk, { childList: true });
}

// ---- 사건 4-1. 나의 하루 시계: 창밖 하늘이 아침에서 밤으로 바뀌고, 꺼 둘 때 켜 둔 휴대폰은 빛나요 ----
function cpDayScene(el) {
  const box = el.querySelector('.cy-clockbox'); if (!box || !cpOn()) return;
  box.insertAdjacentHTML('afterbegin', `<svg class="cpd-room" viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>
      <linearGradient id="cpdw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e1d4"/><stop offset="1" stop-color="#d8ccbb"/></linearGradient></defs>
    <rect width="200" height="110" fill="url(#cpdw)"/><rect x="26" y="12" width="84" height="58" rx="2" fill="#8a7a68"/><rect class="cpd-sky" x="30" y="16" width="76" height="50"/>
    <circle class="cpd-sun" cx="52" cy="40" r="7" fill="#fff1b8"/><circle class="cpd-moon" cx="86" cy="30" r="5" fill="#eeeacb"/><path d="M68 16 V66 M30 41 H106" stroke="#8a7a68" stroke-width="2.4"/>
    <path d="M0 84 H200 V110 H0 Z" fill="#8a6a4e"/><path d="M0 84 H200" stroke="#a5845f" stroke-width="1.5"/>
    <g transform="translate(150 84)"><rect x="-12" y="-5" width="24" height="4" rx="1" fill="#2d2f34"/><rect class="cpd-scr" x="-10" y="-4.4" width="20" height="2.8" rx=".6" fill="#3a3f48"/><ellipse class="cpd-glow" cx="0" cy="-8" rx="22" ry="12" fill="#bcd9ff" opacity="0"/></g>
    <g transform="translate(132 84)"><path d="M-6 0 L-3 -26 L3 -26 L6 0 Z" fill="#3b3f46"/><path d="M-3 -26 L-14 -20 L-9 -14 Z" fill="#46494f"/></g>
    <rect class="cpd-dark" width="200" height="110" fill="#0d1424" opacity="0" pointer-events="none"/></svg>`);
  const glow = () => { const on = [...el.querySelectorAll('.cy-tile.on')].length; box.classList.toggle('cpd-lit', on > 3); };
  glow();
  if (typeof MutationObserver === 'function') new MutationObserver(glow).observe(el.querySelector('.cy-tiles'), { subtree: true, attributes: true, attributeFilter: ['class'] });
}
