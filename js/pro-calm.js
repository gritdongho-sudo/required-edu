// 새 디자인(skin-pro)에서 체험관 무대 그림을 차분하게: 굵은 잉크 윤곽선을 가늘고 옅게, 둥근 제목 글꼴(Jua)을 본문 글꼴로 바꿔요.
// 심폐소생술관처럼 이미 새 그림을 쓰는 곳(.play-cpr, .cpro-*)은 건드리지 않아요.
(function () {
  if (typeof document === 'undefined' || typeof MutationObserver !== 'function') return;
  const INK = /^#1f1b4d$|^#1e1b4b$|^#0f172a$/i;
  const fix = svg => {
    if (svg.dataset.calm || svg.closest('.play-cpr') || svg.classList.contains('cpro-fig') || svg.closest('.cpro-fig')) return;
    svg.dataset.calm = '1';
    svg.querySelectorAll('[stroke],[font-family],[stroke-width]').forEach(e => {
      const st = e.getAttribute('stroke');
      if (st && INK.test(st)) {
        e.setAttribute('stroke', '#2b2f36');
        if (!e.hasAttribute('stroke-opacity')) e.setAttribute('stroke-opacity', '.6');
        const w = parseFloat(e.getAttribute('stroke-width') || '1');
        if (w > 1.2) e.setAttribute('stroke-width', Math.max(0.9, w * 0.45).toFixed(2));
      }
      const ff = e.getAttribute('font-family');
      if (ff && /Jua/.test(ff)) { e.setAttribute('font-family', 'Pretendard, system-ui, sans-serif'); e.setAttribute('font-weight', '600'); }
    });
  };
  const run = root => { if (!document.body.classList.contains('skin-pro')) return; (root.querySelectorAll ? root : document).querySelectorAll('.game svg:not([data-calm])').forEach(fix); };
  const start = () => {
    const app = document.getElementById('app') || document.body;
    let q = 0;
    new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; run(app); }); }).observe(app, { childList: true, subtree: true });
    run(app);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
