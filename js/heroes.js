// 새 디자인(skin-pro)에서 체험관 첫 화면에 나오는 움직이는 그림. 관마다 배우는 내용과 이어진 움직임을 보여 줘요.
// HERO[hallId](box) 가 그림을 그리고, 매 프레임 tick(t) 으로 움직여요. 움직임 줄이기 설정이면 한 장면에 멈춰요.
const HERO = (() => {
  const RM = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function mount(cover, o) {
    const fig = document.createElement('figure');
    fig.className = 'hall-hero' + (o.tone ? ' hh-' + o.tone : '');
    fig.innerHTML = `<div class="hh-art">${o.svg}</div><figcaption><b>${o.title}</b><span>${o.sub}</span></figcaption>`;
    cover.parentNode.insertBefore(fig, cover);
    const svg = fig.querySelector('svg');
    if (!o.tick) return;
    const fix = /[?&]herok=([\d.]+)/.exec(location.search);
    if (fix) { o.tick(svg, +fix[1]); return; }
    if (RM()) { o.tick(svg, o.still != null ? o.still : 0.6); return; }
    let t0 = 0;
    const loop = ts => { if (!fig.isConnected) return; if (!t0) t0 = ts; o.tick(svg, ((ts - t0) / 1000) % o.period / o.period); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  const $ = (svg, s) => svg.querySelector(s);
  const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;

  // 화재: 연기는 천장부터 차올라요. 낮은 자세로 젖은 천을 대고 벽을 짚으며 비상구로 가요.
  function safety(cover) {
    const P = typeof PV === 'object' ? PV : null;
    const room = P ? P.room({ board: false, window: false, door: false, cab: false }) : '';
    const svg = `<svg viewBox="0 14 400 225" preserveAspectRatio="xMidYMid slice" role="img" aria-label="연기가 천장부터 차오르는 복도에서 사람이 낮은 자세로 입을 가리고 벽을 짚으며 비상구로 가는 그림">
      <defs>${P ? P.smokeDefs() : ''}<radialGradient id="hs-glow" cx=".5" cy="1" r=".9"><stop offset="0" stop-color="#ff7a3d" stop-opacity=".9"/><stop offset=".6" stop-color="#c2452a" stop-opacity=".3"/><stop offset="1" stop-color="#c2452a" stop-opacity="0"/></radialGradient></defs>
      ${room}
      <path d="M12 240 L12 70 L62 58 L62 200 Z" fill="#2e2824"/><path d="M12 240 L12 70 L62 58 L62 200 Z" fill="url(#hs-glow)" class="glow"/>
      <path d="M22 232 C18 210 30 200 26 182 C38 194 40 176 38 162 C52 180 58 202 50 226 Z" fill="#e0773d" opacity=".9" class="fl"/>
      <path d="M30 228 C28 214 34 208 33 198 C40 206 42 214 38 226 Z" fill="#f2c16b" class="fl2"/>
      <path d="M62 58 V200" stroke="#6a5546" stroke-width="3"/>
      <rect x="176" y="96" width="48" height="72" fill="#56655c"/><rect x="180" y="100" width="40" height="68" fill="#6c7a70"/><circle cx="214" cy="136" r="1.8" fill="#d6d0c2"/>
      
      <path d="M396 150 L306 132" stroke="#a79f93" stroke-width="3"/>
      <g class="who"></g>
      ${P ? P.smoke(14) : ''}
      <g class="exit"><rect x="166" y="74" width="68" height="22" rx="4" fill="#7fe0a8" opacity=".35" filter="url(#pvblur)"/><rect x="172" y="78" width="56" height="14" rx="2" fill="#2f9e62"/><text x="200" y="88" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff" font-family="Pretendard, system-ui, sans-serif">비상구</text></g>
      <text class="cap1" x="200" y="34" text-anchor="middle" font-size="11" font-weight="600" fill="#f1eee8" font-family="Pretendard, system-ui, sans-serif">연기는 천장부터 차올라요</text>
    </svg>`;
    const ME = { shirt: '#b98a4e', pants: '#2f3540', tone: 0, style: 'short' };
    mount(cover, { svg, title: '연기 아래로, 낮게 비상구까지', sub: '연기와 뜨거운 공기는 위부터 차요. 젖은 천으로 입을 막고 자세를 낮춰 벽을 짚고 나가요', period: 9, still: .55, tick(s, k) {
      const depth = lerp(26, 84, ease(clamp(k / .7)));
      if (P) P.smokeTo(s, depth, k * 9);
      const w = ease(clamp((k - .08) / .84));
      const x = lerp(112, 248, w), y = lerp(246, 184, w), sc = lerp(.92, .56, w);
      if (P) $(s, '.who').innerHTML = P.person(P.walkPose(k * 9 * 7, true), Object.assign({ x, y, scale: sc }, ME));
      const f = 1 + Math.sin(k * 80) * .06; $(s, '.fl').setAttribute('transform', `translate(36 230) scale(1 ${f.toFixed(3)}) translate(-36 -230)`);
      $(s, '.glow').setAttribute('opacity', (.75 + Math.sin(k * 50) * .2).toFixed(2));
    } });
  }
  return { safety, mount };
})();
