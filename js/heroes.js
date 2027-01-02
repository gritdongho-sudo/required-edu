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
    const puffs = Array.from({ length: 14 }, (_, i) => `<ellipse class="pf" data-i="${i}" cx="${20 + i * 28}" cy="30" rx="34" ry="16" fill="url(#hs-smk)"/>`).join('');
    const svg = `<svg viewBox="0 0 400 225" role="img" aria-label="연기가 천장부터 차오르는 복도에서 사람이 낮은 자세로 입을 가리고 벽을 짚으며 비상구로 가는 그림">
      <defs><linearGradient id="hs-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d4cb"/><stop offset="1" stop-color="#c3bcb0"/></linearGradient>
        <linearGradient id="hs-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f8a82"/><stop offset="1" stop-color="#6f6a63"/></linearGradient>
        <radialGradient id="hs-smk"><stop offset="0" stop-color="#3a3d42" stop-opacity=".75"/><stop offset="1" stop-color="#3a3d42" stop-opacity="0"/></radialGradient>
        <linearGradient id="hs-layer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2d3035" stop-opacity=".92"/><stop offset=".8" stop-color="#3a3d42" stop-opacity=".6"/><stop offset="1" stop-color="#3a3d42" stop-opacity="0"/></linearGradient>
        <radialGradient id="hs-glow" cx="0" cy=".5" r="1"><stop offset="0" stop-color="#e0773d" stop-opacity=".55"/><stop offset="1" stop-color="#e0773d" stop-opacity="0"/></radialGradient></defs>
      <rect width="400" height="160" fill="url(#hs-wall)"/><rect y="160" width="400" height="65" fill="url(#hs-floor)"/>
      <path d="M0 160 H400" stroke="#5c5750" stroke-width="2"/>${[60, 150, 240, 330].map(x => `<path d="M${x} 160 L${x - 30} 225" stroke="#000" stroke-opacity=".08"/>`).join('')}
      <rect x="14" y="62" width="52" height="98" fill="#7b6a58"/><rect x="18" y="66" width="44" height="90" fill="#8a7864"/><circle cx="56" cy="114" r="2.4" fill="#d6c7a8"/>
      <rect x="0" y="40" width="120" height="140" fill="url(#hs-glow)" class="glow"/>
      <path d="M40 160 C36 146 44 140 42 128 C50 136 52 124 50 114 C60 126 64 140 58 160 Z" fill="#e0773d" opacity=".85" class="fl"/>
      <path d="M46 160 C44 150 49 146 48 138 C53 144 55 150 52 160 Z" fill="#f2c16b" class="fl2"/>
      <rect x="334" y="70" width="56" height="90" fill="#5d6a61"/><rect x="338" y="74" width="48" height="86" fill="#6c7a70"/>
      <rect x="330" y="44" width="64" height="20" rx="3" fill="#2f7d57"/><text x="362" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="Pretendard, system-ui, sans-serif">비상구</text>
      <path d="M90 126 H330" stroke="#a79f93" stroke-width="3"/><text x="286" y="120" text-anchor="end" font-size="10" fill="#6d665d" font-family="Pretendard, system-ui, sans-serif">벽을 짚고 가요</text>
      <g class="who"><ellipse cx="0" cy="160" rx="16" ry="3" fill="#000" opacity=".18"/>
        <path d="M-12 160 L-8 140 C-10 132 -4 124 6 122 L14 122 C20 124 22 132 18 140 L16 160 L10 160 L10 146 L0 146 L-4 160 Z" fill="#3f4a5c"/>
        <path d="M6 122 C2 116 4 108 12 106 C20 104 26 110 24 118 C23 122 18 124 14 123 Z" fill="#d7a888"/>
        <path d="M8 110 C9 104 16 102 22 106 C20 106 16 106 12 110 Z" fill="#2a2420"/>
        <path d="M16 116 L26 117 L25 122 L16 121 Z" fill="#e8e5df"/><path d="M14 124 C20 124 24 120 26 118" stroke="#3f4a5c" stroke-width="5" stroke-linecap="round" fill="none"/>
        <path d="M0 128 C4 136 9 141 15 143" stroke="#35404f" stroke-width="5" stroke-linecap="round" fill="none"/></g>
      <rect class="layer" x="0" y="0" width="400" height="40" fill="url(#hs-layer)"/>${puffs}
      <text class="cap1" x="200" y="24" text-anchor="middle" font-size="11" font-weight="600" fill="#f1eee8" font-family="Pretendard, system-ui, sans-serif">연기는 천장부터 차올라요</text>
    </svg>`;
    mount(cover, { svg, title: '연기 아래로, 낮게 비상구까지', sub: '연기와 뜨거운 공기는 위부터 차요. 젖은 천으로 입을 막고 자세를 낮춰 벽을 짚고 나가요', period: 9, still: .7, tick(s, k) {
      const depth = lerp(18, 54, ease(clamp(k / .7)));
      $(s, '.layer').setAttribute('height', depth + 10);
      s.querySelectorAll('.pf').forEach(p => { const i = +p.dataset.i; p.setAttribute('cy', depth - 6 + Math.sin(k * 12 + i) * 5); p.setAttribute('cx', ((20 + i * 28 + k * 60) % 420) - 10); });
      const x = lerp(96, 300, ease(clamp((k - .12) / .8)));
      $(s, '.who').setAttribute('transform', `translate(${x} 160) scale(1.45) translate(0 -160)`);
      const f = 1 + Math.sin(k * 80) * .06; $(s, '.fl').setAttribute('transform', `translate(50 160) scale(1 ${f}) translate(-50 -160)`);
      $(s, '.glow').setAttribute('opacity', (.75 + Math.sin(k * 50) * .2).toFixed(2));
    } });
  }
  return { safety };
})();
