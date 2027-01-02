// 심폐소생술관 차분한 스킨(skin-pro) 그림 모음. 도형 인물 대신 곡선 윤곽과 부드러운 명암으로 그린 사람과 물건이에요.
// 스킨이 꺼져 있으면(?skin=st, ?skin=0) cpr.js 는 예전 그림을 그대로 써요.
const CPRO = (() => {
  const on = () => typeof document !== 'undefined' && document.body && document.body.classList.contains('skin-pro');
  let uid = 0;
  const id = p => `cpro${p}${++uid}`;
  const SKIN = [['#f0cdb2', '#d7a888', '#b98062'], ['#e6bd9c', '#c99473', '#a86f50'], ['#f5d8c2', '#deb298', '#c08a6e']];
  const HAIR = ['#2a2420', '#3b2a22', '#1f1d1f', '#4a3426'];

  // 누운 사람을 위에서 본 모습(머리가 위). 100 × 100 좌표. 빗장뼈 y≈27, 젖꼭지 y≈46, 배꼽 y≈72.
  // opt.cloth: 'shirt' 닫힌 셔츠, 'open' 헤친 셔츠, '' 맨가슴 / opt.wet: 물방울 / opt.tone: 피부 번호
  function torsoTop(opt = {}) {
    const [s0, s1, s2] = SKIN[opt.tone || 0], hair = HAIR[opt.hair || 0];
    const g = id('t'), r = id('r'), sh = id('s'), cl = id('c');
    const body = 'M50 16.5 C47.6 16.5 45.8 17.6 45.6 20.6 C45.4 22.6 44.2 23.8 40.6 25 C35.6 26.4 28.4 27 24.2 29.2 C20.6 31.2 19.8 36 21.6 40.8 C23 44.4 25 47 26.8 50 C28.2 54 29.2 58.6 30 64 C31 70.6 30.6 77 29.4 84 L70.6 84 C69.4 77 69 70.6 70 64 C70.8 58.6 71.8 54 73.2 50 C75 47 77 44.4 78.4 40.8 C80.2 36 79.4 31.2 75.8 29.2 C71.6 27 64.4 26.4 59.4 25 C55.8 23.8 54.6 22.6 54.4 20.6 C54.2 17.6 52.4 16.5 50 16.5 Z';
    const arm = sx => `M${50 + sx * 26.6} 29.4 C${50 + sx * 31.8} 31 ${50 + sx * 33.6} 36 ${50 + sx * 33.4} 44 C${50 + sx * 33.2} 52 ${50 + sx * 32.4} 57 ${50 + sx * 32.5} 62 C${50 + sx * 32.9} 72 ${50 + sx * 33.1} 82 ${50 + sx * 32.9} 88 C${50 + sx * 33.8} 92 ${50 + sx * 33.2} 97.2 ${50 + sx * 30.4} 97.6 C${50 + sx * 27.8} 98 ${50 + sx * 26.9} 95 ${50 + sx * 27.6} 90 C${50 + sx * 27.3} 82 ${50 + sx * 26.8} 72 ${50 + sx * 26.2} 64 C${50 + sx * 25.6} 58 ${50 + sx * 24.9} 52 ${50 + sx * 24.6} 47 C${50 + sx * 24.4} 40 ${50 + sx * 24.3} 33 ${50 + sx * 26.6} 29.4 Z`;
    const sleeve = sx => `M${50 + sx * 26.2} 28.8 C${50 + sx * 32.2} 30.4 ${50 + sx * 34.2} 35.6 ${50 + sx * 34.1} 44 C${50 + sx * 34} 52 ${50 + sx * 33.6} 58 ${50 + sx * 33.8} 63.4 L${50 + sx * 25.4} 63.4 C${50 + sx * 25} 58 ${50 + sx * 24.3} 52 ${50 + sx * 23.9} 46 C${50 + sx * 23.7} 39 ${50 + sx * 23.8} 32.6 ${50 + sx * 26.2} 28.8 Z`;
    const shirt = opt.cloth === 'shirt'
      ? `<path d="${body}" fill="url(#${cl})"/><path d="M45.4 22 C47 25.6 53 25.6 54.6 22 L57 24.6 C54.6 28.6 45.4 28.6 43 24.6 Z" fill="#2e3a4f" opacity=".55"/>
         <path d="M50 27.5 V84" stroke="#1f2938" stroke-width=".6" opacity=".55"/><g fill="#d9dde3">${[36, 46, 56, 66, 76].map(y => `<circle cx="51.6" cy="${y}" r=".7"/>`).join('')}</g>
         <path d="M31 44 C36 48 40 56 41 66 M69 44 C64 48 60 56 59 66" fill="none" stroke="#1a2230" stroke-width=".7" opacity=".35"/>`
      : opt.cloth === 'open'
        ? `<path d="M26.4 29.4 C30 27.6 38 26 43 24.8 C41.6 36 38.6 60 36 84 L29.4 84 C30.6 77 31 70.6 30 64 C28.6 56 26.6 46.6 24.6 40.4 C22.8 35.4 23.4 31.4 26.4 29.4 Z" fill="url(#${cl})"/>
           <path d="M73.6 29.4 C70 27.6 62 26 57 24.8 C58.4 36 61.4 60 64 84 L70.6 84 C69.4 77 69 70.6 70 64 C71.4 56 73.4 46.6 75.4 40.4 C77.2 35.4 76.6 31.4 73.6 29.4 Z" fill="url(#${cl})"/>
           <path d="M43 24.8 C41.6 36 38.6 60 36 84 M57 24.8 C58.4 36 61.4 60 64 84" fill="none" stroke="#18202c" stroke-width=".8" opacity=".6"/>` : '';
    const wet = opt.wet ? [[40, 38], [57, 41], [46, 53], [62, 56], [37, 60], [53, 66], [44, 44]].map(([x, y]) =>
      `<path class="cpq-drop" d="M${x} ${y - 2.6} C${x + 1.6} ${y - .4} ${x + 1.8} ${y + 1.2} ${x} ${y + 1.6} C${x - 1.8} ${y + 1.2} ${x - 1.6} ${y - .4} ${x} ${y - 2.6} Z" fill="#cfe6f5" opacity=".85" stroke="#8fb3cc" stroke-width=".3"/>`).join('') : '';
    return `<defs>
      <linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${s2}"/><stop offset=".22" stop-color="${s1}"/><stop offset=".5" stop-color="${s0}"/><stop offset=".78" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>
      <radialGradient id="${r}" cx=".5" cy=".38" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <linearGradient id="${cl}" x1="0" x2="1"><stop offset="0" stop-color="#3b4a63"/><stop offset=".5" stop-color="#52627d"/><stop offset="1" stop-color="#3b4a63"/></linearGradient>
      <radialGradient id="${sh}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="50" cy="58" rx="40" ry="44" fill="url(#${sh})"/>
    <path d="${arm(-1)}" fill="url(#${g})" stroke="${s2}" stroke-width=".4"/><path d="${arm(1)}" fill="url(#${g})" stroke="${s2}" stroke-width=".4"/>
    <path d="M${50 - 30} 95 C${50 - 31.5} 92 ${50 - 28} 91 ${50 - 27} 94 M${50 + 30} 95 C${50 + 31.5} 92 ${50 + 28} 91 ${50 + 27} 94" fill="none" stroke="${s2}" stroke-width=".4" opacity=".6"/>
    <path d="M29.4 84 L70.6 84 L71.6 100 L28.4 100 Z" fill="#2b2f36"/><path d="M29.4 84 H70.6 V86.6 H29.4 Z" fill="#3a3f48"/>
    <path d="${body}" fill="url(#${g})" stroke="${s2}" stroke-width=".45"/><path d="${body}" fill="url(#${r})"/>
    <path d="M47.2 25.6 C43 26.6 38.4 27.2 33.6 28.6 M52.8 25.6 C57 26.6 61.6 27.2 66.4 28.6" fill="none" stroke="${s2}" stroke-width=".7" stroke-linecap="round" opacity=".7"/>
    <path d="M48.4 25.8 C49.2 27.2 50.8 27.2 51.6 25.8" fill="none" stroke="${s2}" stroke-width=".6" opacity=".7"/>
    <path d="M32.4 41 C36 47.4 42.6 49 48.4 46.6 M67.6 41 C64 47.4 57.4 49 51.6 46.6" fill="none" stroke="${s2}" stroke-width=".7" opacity=".55"/>
    <path d="M50 29 V50" stroke="${s2}" stroke-width=".5" opacity=".35"/>
    <path d="M40 56 C44 57 47 57.4 50 57.4 C53 57.4 56 57 60 56 M41.4 64 C44.6 64.8 47.4 65 50 65 C52.6 65 55.4 64.8 58.6 64" fill="none" stroke="${s2}" stroke-width=".45" opacity=".35"/>
    <circle cx="39.2" cy="46.2" r=".9" fill="${s2}"/><circle cx="60.8" cy="46.2" r=".9" fill="${s2}"/>
    <ellipse cx="50" cy="72" rx=".8" ry="1.1" fill="${s2}" opacity=".8"/>
    ${shirt}${opt.cloth ? [-1, 1].map(sx => `<path d="${sleeve(sx)}" fill="url(#${cl})"/><path d="M${50 + sx * 25.4} 62.6 H${50 + sx * 33.8}" stroke="#1f2938" stroke-width=".7" opacity=".6"/>`).join('') : ''}${wet}
    <path d="M45.8 17.6 C45.6 20.6 45.2 22.2 44.6 23.4 L55.4 23.4 C54.8 22.2 54.4 20.6 54.2 17.6 Z" fill="${s1}"/>
    <ellipse cx="42.8" cy="10.6" rx="1.2" ry="2" fill="${s1}"/><ellipse cx="57.2" cy="10.6" rx="1.2" ry="2" fill="${s1}"/>
    <path d="M50 1.6 C55.2 1.6 57.6 5.4 57.6 10.4 C57.6 15.2 54.4 18.6 50 18.6 C45.6 18.6 42.4 15.2 42.4 10.4 C42.4 5.4 44.8 1.6 50 1.6 Z" fill="url(#${g})" stroke="${s2}" stroke-width=".4"/>
    <path d="M42.6 9.6 C42.2 4.2 45.6 .8 50 .8 C54.4 .8 57.8 4.2 57.4 9.6 C56.4 6.8 54 5.6 50 5.6 C46 5.6 43.6 6.8 42.6 9.6 Z" fill="${hair}"/>
    <path d="M48.6 11.4 C49 13.4 51 13.4 51.4 11.4" fill="none" stroke="${s2}" stroke-width=".5" opacity=".7"/>`;
  }
  // 위에서 본 누운 사람을 가로로(머리가 왼쪽). viewBox 좌표로 점을 구하는 도우미도 같이 줘요.
  const H_VB = [-20, 8, 140, 84];
  const torsoSide = opt => `<g transform="rotate(-90 50 50)">${torsoTop(opt)}</g>`;
  // 그림 좌표(머리 위 100×100) 점을 가로 그림 안의 % 위치로
  function hPct(x, y) { const X = y, Y = 100 - x; return [((X - H_VB[0]) / H_VB[2]) * 100, ((Y - H_VB[1]) / H_VB[3]) * 100]; }

  // 서 있는 사람 윗몸(앞 또는 뒤). 64 × 96 좌표. pose: 'throat' 목을 감싸 쥠, 'down' 팔을 내림
  function standing(o = {}) {
    const [s0, s1, s2] = SKIN[o.tone || 0], hair = HAIR[o.hair || 0], cl = o.color || '#5a6b86', back = o.view === 'back';
    const g = id('sg'), c = id('sc');
    const torso = 'M32 34 C26 34 22.6 35.6 18.6 37.6 C14.8 39.6 13.2 43.6 12.8 49 C12.4 56 12.6 66 13.4 76 L13.8 96 L50.2 96 L50.6 76 C51.4 66 51.6 56 51.2 49 C50.8 43.6 49.2 39.6 45.4 37.6 C41.4 35.6 38 34 32 34 Z';
    const hand = (sx) => `<path d="M${32 + sx * 2.4} 30.6 C${32 + sx * 5.6} 29.6 ${32 + sx * 8.6} 30.4 ${32 + sx * 9.6} 33 C${32 + sx * 10.4} 35.4 ${32 + sx * 9.4} 38.4 ${32 + sx * 7.4} 39.6 C${32 + sx * 5.4} 40.6 ${32 + sx * 3} 39.8 ${32 + sx * 2} 37.6 C${32 + sx * 1.2} 35.6 ${32 + sx * 1.2} 32.4 ${32 + sx * 2.4} 30.6 Z" fill="${s1}" stroke="${s2}" stroke-width=".45"/><path d="M${32 + sx * 3.2} 33 C${32 + sx * 5} 32.4 ${32 + sx * 6.8} 32.6 ${32 + sx * 8} 33.6 M${32 + sx * 3} 35.4 C${32 + sx * 5} 34.8 ${32 + sx * 7} 35 ${32 + sx * 8.4} 36" fill="none" stroke="${s2}" stroke-width=".45"/>`;
    const arms = o.pose === 'throat'
      ? `<path d="M15.4 41.6 C11 45 9.6 51 10.6 57 C11.4 61.6 14.4 63.4 17.6 62 C21.6 60.2 25.6 52.6 29.6 41.6 L25.4 38.8 C22.6 45.6 20 51.6 18 54.2 C16.8 55.8 15.6 55 15.8 52.6 C16 49 17 45.4 18.6 42.6 Z" fill="url(#${c})"/>
         <path d="M48.6 41.6 C53 45 54.4 51 53.4 57 C52.6 61.6 49.6 63.4 46.4 62 C42.4 60.2 38.4 52.6 34.4 41.6 L38.6 38.8 C41.4 45.6 44 51.6 46 54.2 C47.2 55.8 48.4 55 48.2 52.6 C48 49 47 45.4 45.4 42.6 Z" fill="url(#${c})"/>
         ${hand(-1)}${hand(1)}`
      : `<path d="M15 42 C10.4 46 9.6 56 9.6 66 C9.6 74 10.2 82 11 88 C11.4 90.6 14.4 90.6 14.8 88 C15.6 80 16.2 70 17 60 Z M49 42 C53.6 46 54.4 56 54.4 66 C54.4 74 53.8 82 53 88 C52.6 90.6 49.6 90.6 49.2 88 C48.4 80 47.8 70 47 60 Z" fill="url(#${c})"/>`;
    const face = back ? `<path d="M22.6 20 C22 10.6 26 5 32 5 C38 5 42 10.6 41.4 20 C41 26 37.6 31 32 31 C26.4 31 23 26 22.6 20 Z" fill="${hair}"/>`
      : `<path d="M23.4 19.6 C23.4 11.4 27 6.4 32 6.4 C37 6.4 40.6 11.4 40.6 19.6 C40.6 26.4 36.8 31.2 32 31.2 C27.2 31.2 23.4 26.4 23.4 19.6 Z" fill="url(#${g})" stroke="${s2}" stroke-width=".4"/>
         <path d="M23.2 18 C22.4 9 26.6 4.6 32 4.6 C37.4 4.6 41.6 9 40.8 18 C39.6 13.4 36.8 11.2 32 11.2 C27.2 11.2 24.4 13.4 23.2 18 Z" fill="${hair}"/>
         <path d="M27.2 19.4 C28 18.6 29.2 18.6 30 19.4 M34 19.4 C34.8 18.6 36 18.6 36.8 19.4" fill="none" stroke="#3a2a24" stroke-width=".9" stroke-linecap="round"/>
         ${o.pose === 'throat' ? `<path d="M26.6 16.6 L29.6 17.6 M37.4 16.6 L34.4 17.6" stroke="#3a2a24" stroke-width=".8" stroke-linecap="round"/><ellipse cx="32" cy="25.6" rx="2" ry="1.6" fill="#5a2e2a"/>` : `<path d="M30 25.4 C31.2 26.2 32.8 26.2 34 25.4" fill="none" stroke="#8a5446" stroke-width=".8" stroke-linecap="round"/>`}
         <path d="M31.6 20.6 C31.2 22.6 31.6 23.2 32.6 23.2" fill="none" stroke="${s2}" stroke-width=".6"/>`;
    return `<svg viewBox="0 0 64 96" class="cpro-fig" aria-hidden="true"><defs>
      <linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${s1}"/><stop offset=".5" stop-color="${s0}"/><stop offset="1" stop-color="${s1}"/></linearGradient>
      <linearGradient id="${c}" x1="0" x2="1"><stop offset="0" stop-color="${cl}" stop-opacity=".82"/><stop offset=".5" stop-color="${cl}"/><stop offset="1" stop-color="${cl}" stop-opacity=".82"/></linearGradient></defs>
      <path d="M28 27 C28 31 27 33.4 25.4 35 L38.6 35 C37 33.4 36 31 36 27 Z" fill="${s1}"/>
      <path d="${torso}" fill="url(#${c})"/>
      ${back ? `<path d="M32 38 V94" stroke="#000" stroke-opacity=".16" stroke-width=".8"/><path d="M22 44 C25 48 27 52 27.6 56 M42 44 C39 48 37 52 36.4 56" fill="none" stroke="#000" stroke-opacity=".14" stroke-width=".8"/>`
        : `<path d="M26 35.4 C28.4 38.6 35.6 38.6 38 35.4" fill="none" stroke="#000" stroke-opacity=".22" stroke-width=".9"/>`}
      ${arms}${face}
      <ellipse cx="22.8" cy="20" rx="1.3" ry="2.2" fill="${s1}"/><ellipse cx="41.2" cy="20" rx="1.3" ry="2.2" fill="${s1}"/></svg>`;
  }
  // 어깨 위 흉상(목격자, 다친 사람). 48 × 56 좌표
  function bust(color = '#5a6b86', o = {}) {
    const k = [...String(color)].reduce((a, ch) => a * 31 + ch.charCodeAt(0) >>> 0, 7);
    const [s0, s1, s2] = SKIN[o.tone != null ? o.tone : k % 3], hair = HAIR[(k >> 3) % 4], long = ((k >> 5) % 2) && !o.cap;
    const g = id('bg'), c = id('bc');
    const acc = o.cap ? `<path d="M13.2 14.6 C13.6 7 18 3.6 24 3.6 C30 3.6 34.4 7 34.8 14.6 C30.6 12.6 17.4 12.6 13.2 14.6 Z" fill="${o.cap}"/><path d="M33 13.6 C37 13.4 39.4 14.2 39.6 15.4 C36 15.6 33.6 15.4 31.6 14.8 Z" fill="${o.cap}" opacity=".85"/>`
      : `<path d="M13.6 17.4 C12.8 8.4 17.4 4 24 4 C30.6 4 35.2 8.4 34.4 17.4 C33 12.6 29.4 10.6 24 10.6 C18.6 10.6 15 12.6 13.6 17.4 Z" fill="${hair}"/>${long ? `<path d="M13.6 17 C12.6 24 13.2 30 15.6 33 L18 32 C16.8 27 16.6 22 17 18 Z M34.4 17 C35.4 24 34.8 30 32.4 33 L30 32 C31.2 27 31.4 22 31 18 Z" fill="${hair}"/>` : ''}`;
    const strap = o.bag ? `<path d="M15 36 L33.6 56 M12.4 38.6 L31 56" stroke="${o.bag}" stroke-width="2.2" opacity=".95"/>` : '';
    const mood = o.sad ? `<path d="M19.8 17.4 L22.4 18.2 M28.2 17.4 L25.6 18.2" stroke="#3a2a24" stroke-width=".7" stroke-linecap="round"/><path d="M21.6 25 C23 24 25 24 26.4 25" fill="none" stroke="#7a4a40" stroke-width=".8" stroke-linecap="round"/>`
      : `<path d="M21.6 24.2 C23 25 25 25 26.4 24.2" fill="none" stroke="#8a5446" stroke-width=".8" stroke-linecap="round"/>`;
    return `<svg viewBox="0 0 48 56" class="cpro-bust" aria-hidden="true"><defs>
      <linearGradient id="${g}" x1="0" x2="1"><stop offset="0" stop-color="${s1}"/><stop offset=".5" stop-color="${s0}"/><stop offset="1" stop-color="${s1}"/></linearGradient>
      <linearGradient id="${c}" x1="0" x2="1"><stop offset="0" stop-color="${color}" stop-opacity=".8"/><stop offset=".5" stop-color="${color}"/><stop offset="1" stop-color="${color}" stop-opacity=".8"/></linearGradient></defs>
      <path d="M20 26 C20 30 19.2 32 17.6 33.4 L30.4 33.4 C28.8 32 28 30 28 26 Z" fill="${s1}"/>
      <path d="M24 32 C16 32 9.6 34.4 6.4 38.6 C4 42 3.2 48 3 56 H45 C44.8 48 44 42 41.6 38.6 C38.4 34.4 32 32 24 32 Z" fill="url(#${c})"/>
      <path d="M18.4 33.2 C20.4 36.6 27.6 36.6 29.6 33.2" fill="none" stroke="#000" stroke-opacity=".2" stroke-width=".8"/>${strap}
      <path d="M14.6 17 C14.6 9.6 18.6 5.6 24 5.6 C29.4 5.6 33.4 9.6 33.4 17 C33.4 24.4 29.4 29.6 24 29.6 C18.6 29.6 14.6 24.4 14.6 17 Z" fill="url(#${g})" stroke="${s2}" stroke-width=".4"/>
      <ellipse cx="14.4" cy="18" rx="1.2" ry="2" fill="${s1}"/><ellipse cx="33.6" cy="18" rx="1.2" ry="2" fill="${s1}"/>
      <ellipse cx="20.6" cy="19" rx=".9" ry="1.1" fill="#2e2420"/><ellipse cx="27.4" cy="19" rx=".9" ry="1.1" fill="#2e2420"/>
      <path d="M23.6 19.6 C23.2 21.4 23.6 22 24.6 22" fill="none" stroke="${s2}" stroke-width=".6"/>${mood}${acc}</svg>`;
  }
  // 가는 선 아이콘(24 × 24). 한 가지 강조색만 써요.
  function icon(name, accent = '#d9544a') {
    const L = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
    const P = {
      press: `<rect x="4" y="11" width="16" height="9" rx="2" ${L}/><path d="M8 14.5h8M8 17h6" ${L} opacity=".5"/><path d="M12 3v6M9.4 6.6 12 9l2.6-2.4" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
      cool: `<path d="M4 6h9v3H9" ${L}/><path d="M12 11c1.6 2.6 1.6 4.4 0 6M9 12c1.4 2.4 1.4 4 0 5.6" fill="none" stroke="#5aa6d6" stroke-width="1.7" stroke-linecap="round"/><path d="M5 20.5c4 1 10 1 14 0" ${L}/>`,
      still: `<path d="M3.5 12h17" ${L} stroke-width="4" opacity=".35"/><path d="M3 9h18M3 15h18" ${L}/><path d="M7 9v6M17 9v6" fill="none" stroke="${accent}" stroke-width="1.6" stroke-linecap="round"/>`,
      nose: `<path d="M12 4c4.4 0 7 3.4 7 7.6 0 4.6-3 8.4-7 8.4s-7-3.8-7-8.4C5 7.4 7.6 4 12 4Z" ${L}/><path d="M12 9v4.4c-1.2.4-1.6 1.2-.8 1.8" ${L}/><path d="M9.6 16.6c1.4.8 3.4.8 4.8 0" fill="none" stroke="${accent}" stroke-width="1.6" stroke-linecap="round"/>`,
      choke: `<path d="M9 21v-6.6c0-2.6 1.4-4 3-4s3 1.4 3 4V21" ${L}/><circle cx="12" cy="6" r="2.8" ${L}/><path d="M17.6 9.4c1.4 1.2 1.4 3 0 4.2M19.8 7.6c2.4 2.2 2.4 5.6 0 7.8" fill="none" stroke="${accent}" stroke-width="1.6" stroke-linecap="round"/>`,
      cpr: `<path d="M12 20.4C5.6 16.2 3.4 12.6 3.4 9.4 3.4 6.8 5.4 5 7.8 5c1.8 0 3.2 1 4.2 2.4C13 6 14.4 5 16.2 5c2.4 0 4.4 1.8 4.4 4.4 0 3.2-2.2 6.8-8.6 11Z" fill="none" stroke="${accent}" stroke-width="1.7" stroke-linejoin="round"/><path d="M6 12h3l1.4-2.6 2 5 1.6-2.4H18" ${L}/>`,
      clear: `<path d="M7.4 20v-7.6c0-1 .6-1.6 1.4-1.6s1.4.6 1.4 1.6V9.2c0-1 .6-1.6 1.4-1.6s1.4.6 1.4 1.6V12c0-1 .6-1.6 1.4-1.6s1.4.6 1.4 1.6V13c0-.8.6-1.4 1.3-1.4.8 0 1.3.6 1.3 1.4v3.4c0 3-2 5-5 5h-1.2c-1.8 0-3.2-.8-4-2.2Z" ${L}/>`,
      shock: `<circle cx="12" cy="12" r="8.6" ${L}/><path d="M13.2 4.8 8.6 12.6h3.6l-1.4 6.6 4.8-8h-3.6Z" fill="${accent}" stroke="${accent}" stroke-width=".8" stroke-linejoin="round"/>`,
      push: `<path d="M5 17.6c3.4-1.4 10.6-1.4 14 0" ${L}/><path d="M7 14.6c3-1.2 7-1.2 10 0" ${L} opacity=".55"/><path d="M12 3v7.4M9.2 7.8 12 10.6l2.8-2.8" fill="none" stroke="${accent}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
      speaker: `<path d="M4 9.6h3.4L12 5.6v12.8l-4.6-4H4Z" ${L}/><path d="M15.4 9.2c1.4 1.6 1.4 4 0 5.6M17.8 7c2.6 2.8 2.6 7.2 0 10" ${L}/>`,
      mute: `<path d="M4 9.6h3.4L12 5.6v12.8l-4.6-4H4Z" ${L}/><path d="m16 9.6 4.4 4.8M20.4 9.6 16 14.4" ${L}/>`,
    };
    return `<svg viewBox="0 0 24 24" class="cpro-ic" aria-hidden="true">${P[name] || ''}</svg>`;
  }
  // 옛 그림의 굵은 잉크 선·둥근 글꼴·사탕색을 얇은 선·단정한 글꼴·가라앉은 색으로 바꿔요(물건 그림용).
  const CALM = { '#fef2f2': '#e9e5df', '#e9c38f': '#c9ad88', '#92400e': '#7d6650', '#16a34a': '#2f7d57', '#fef08a': '#efe3b3', '#dbeafe': '#e4e8ee', '#1e3a8a': '#2b3a52', '#2563eb': '#4b6a93',
    '#dc2626': '#b8433b', '#cbd5e1': '#b7bcc4', '#fde68a': '#e6d7ae', '#fb923c': '#c7804f', '#1e293b': '#22272f', '#facc15': '#e2c36a', '#bae6fd': '#c8dbe6', '#0ea5e9': '#4f8fb5', '#64748b': '#6b7280', '#991b1b': '#7a2e29' };
  function calm(svg) {
    return String(svg)
      .replace(/stroke="#1f1b4d"/g, 'stroke="#2b2f36" stroke-opacity=".55"')
      .replace(/stroke-width="([\d.]+)"/g, (m, w) => `stroke-width="${Math.max(0.7, +w * 0.42).toFixed(2)}"`)
      .replace(/font-family="Jua"/g, 'font-family="Pretendard, system-ui, sans-serif" font-weight="600"')
      .replace(/(fill|stroke)="(#[0-9a-fA-F]{6})"/g, (m, a, c) => `${a}="${CALM[c.toLowerCase()] || c}"`);
  }
  // 체육관 벽과 나무 바닥(400 × 250). 물건 그림에 쓸 부드러운 그림자 필터(#cpro-sh)도 같이 넣어요.
  function gym() {
    const planks = Array.from({ length: 14 }, (_, i) => `<path d="M${-40 + i * 34} 250 L${40 + i * 26} 150" stroke="#000" stroke-opacity=".07" stroke-width="1"/>`).join('');
    return `<defs><linearGradient id="cpro-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dcd7cf"/><stop offset="1" stop-color="#c8c1b6"/></linearGradient>
      <linearGradient id="cpro-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c7a58"/><stop offset="1" stop-color="#b48e68"/></linearGradient>
      <radialGradient id="cpro-lamp" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
      <filter id="cpro-sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.6" flood-color="#000" flood-opacity=".28"/></filter></defs>
      <rect width="400" height="150" fill="url(#cpro-wall)"/><rect width="400" height="150" fill="url(#cpro-lamp)"/>
      ${Array.from({ length: 9 }, (_, i) => `<path d="M${i * 50 + 25} 0 V144" stroke="#000" stroke-opacity=".035"/>`).join('')}
      <rect y="142" width="400" height="8" fill="#6f665c"/>
      <rect y="150" width="400" height="100" fill="url(#cpro-floor)"/>${planks}
      <path d="M0 150h400" stroke="#4d4640" stroke-width="1"/>
      <path d="M200 150v100M140 205a60 24 0 1 0 120 0a60 24 0 1 0 -120 0" fill="none" stroke="#f3efe8" stroke-opacity=".75" stroke-width="1.4"/>
      <text x="200" y="20" text-anchor="middle" font-family="Pretendard, system-ui, sans-serif" font-weight="600" font-size="11" fill="#4a4540">운동 전에 체육관을 둘러봐요</text>`;
  }
  // 밝은 색을 회색 쪽으로 가라앉혀요(옷 색 등)
  function mute(hex) {
    const n = parseInt(String(hex).replace('#', '').padEnd(6, '0').slice(0, 6), 16), g = [90, 96, 112];
    const c = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v, i) => Math.round(v * 0.55 + g[i] * 0.45));
    return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  }
  return { on, gym, mute, torsoTop, torsoSide, hPct, H_VB, standing, bust, icon, calm };
})();
