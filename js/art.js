// 그림 요소: 체험관 상징, 말판, 메달, 색종이. 모두 인라인 SVG이고 색은 CSS 변수(--ink, --c, --cs, --sun)를 따라요.
const ART = {
  // 체험관 상징 (viewBox 0 0 64 64)
  emblem: {
    violence: `<rect x="25" y="6" width="14" height="38" rx="7" fill="#fff" stroke="var(--ink)" stroke-width="4"/>
      <rect x="29" y="22" width="6" height="22" rx="3" fill="var(--c)"/>
      <circle cx="32" cy="48" r="11" fill="var(--c)" stroke="var(--ink)" stroke-width="4"/>
      <path d="M43 14h6M43 22h4M43 30h6" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>`,
    rights: `<circle cx="32" cy="32" r="25" fill="#fff" stroke="var(--ink)" stroke-width="4"/>
      <path d="M32 12l7 20H25z" fill="var(--c)" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M32 52l-7-20h14z" fill="#fff" stroke="var(--ink)" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="3.5" fill="var(--ink)"/>`,
    disability: `<path d="M8 54c10-2 14-12 24-14s16-10 24-26" fill="none" stroke="var(--ink)" stroke-width="12" stroke-linecap="round"/>
      <path d="M8 54c10-2 14-12 24-14s16-10 24-26" fill="none" stroke="var(--c)" stroke-width="6" stroke-linecap="round"/>
      <path d="M8 54c10-2 14-12 24-14s16-10 24-26" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="3 5" stroke-linecap="round"/>
      <path d="M50 18V4l9 4-9 4" fill="var(--sun)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`,
    election: `<rect x="10" y="28" width="44" height="28" rx="5" fill="#fff" stroke="var(--ink)" stroke-width="4"/>
      <rect x="22" y="30" width="20" height="4" rx="2" fill="var(--ink)"/>
      <path d="M22 8h20v22H22z" fill="var(--sun)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>
      <path d="M27 18l4 4 7-8" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="10" y="44" width="44" height="6" fill="var(--c)"/>`,
    family: `<path d="M8 30L32 10l24 20" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M14 28v26h36V28" fill="#fff" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>
      <path d="M32 48c-9-6-11-10-11-13a5 5 0 0 1 11-2 5 5 0 0 1 11 2c0 3-2 7-11 13z" fill="var(--c)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>`,
    life: `<circle cx="14" cy="32" r="9" fill="#fff" stroke="var(--ink)" stroke-width="4"/>
      <circle cx="50" cy="32" r="9" fill="var(--c)" stroke="var(--ink)" stroke-width="4"/>
      <path d="M23 32c6-10 12-10 18 0" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>
      <path d="M23 32c6 10 12 10 18 0" fill="none" stroke="var(--sun)" stroke-width="4" stroke-linecap="round"/>
      <path d="M32 6v8M24 9l3 6M40 9l-3 6" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/>`,
    safety: `<rect x="8" y="10" width="26" height="44" rx="3" fill="#fff" stroke="var(--ink)" stroke-width="4"/>
      <circle cx="28" cy="33" r="2.5" fill="var(--ink)"/>
      <path d="M38 32h18M48 22l10 10-10 10" fill="none" stroke="var(--c)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M38 32h18M48 22l10 10-10 10" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    cpr: `<path d="M32 56C12 42 6 32 6 22a12 12 0 0 1 26-6 12 12 0 0 1 26 6c0 10-6 20-26 34z" fill="var(--c)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/>
      <path d="M10 30h12l4-8 6 16 4-8h18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
    gamble: `<rect x="6" y="14" width="30" height="30" rx="7" fill="#fff" stroke="var(--ink)" stroke-width="4"/>
      <circle cx="14" cy="22" r="3" fill="var(--ink)"/><circle cx="28" cy="36" r="3" fill="var(--ink)"/><circle cx="21" cy="29" r="3" fill="var(--ink)"/>
      <circle cx="40" cy="38" r="13" fill="var(--c)" fill-opacity=".35" stroke="var(--ink)" stroke-width="4"/>
      <path d="M49 47l9 9" stroke="var(--ink)" stroke-width="6" stroke-linecap="round"/>`,
    cyber: `<rect x="16" y="6" width="32" height="52" rx="7" fill="#fff" stroke="var(--ink)" stroke-width="4"/>
      <rect x="21" y="13" width="22" height="30" rx="2" fill="var(--c)"/>
      <path d="M32 20l8 3v6c0 5-4 8-8 10-4-2-8-5-8-10v-6z" fill="#fff" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="32" cy="50" r="2.5" fill="var(--ink)"/>`,
    drug: `<g transform="rotate(-35 32 32)"><rect x="8" y="22" width="48" height="20" rx="10" fill="#fff" stroke="var(--ink)" stroke-width="4"/>
      <path d="M32 24h14a8 8 0 0 1 0 16H32z" fill="var(--c)"/><path d="M32 22v20" stroke="var(--ink)" stroke-width="4"/></g>
      <circle cx="48" cy="48" r="11" fill="var(--sun)" stroke="var(--ink)" stroke-width="3.5"/><path d="M43 48l4 4 6-8" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  },
  icon(id, cls = 'emb') {
    const p = this.emblem[id];
    return p ? `<svg class="${cls}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">${p}</svg>` : '';
  },
  // 허브 말판: 출발 - 체험관들 - 이수증
  board(hs, done) {
    const n = hs.length, next = hs.findIndex(h => !done[h.id]);
    const pos = next === -1 ? n + 1 : next + 1; // 말이 서 있는 칸
    const spaces = [{ k: 'start', t: '출발' }, ...hs.map(h => ({ k: h.id, t: h.title, h })), { k: 'goal', t: '이수증' }];
    return `<ol class="path" aria-label="내 말판: ${n}관 중 ${hs.filter(h => done[h.id]).length}관 완료">${spaces.map((s, i) => {
      const st = s.h ? (done[s.h.id] ? 'done' : i === pos ? 'now' : '') : (s.k === 'start' ? 'done' : (next === -1 ? 'now' : ''));
      const inner = s.h ? this.icon(s.h.id) : s.k === 'start'
        ? `<svg class="emb" viewBox="0 0 64 64" aria-hidden="true"><path d="M18 56V8" stroke="var(--ink)" stroke-width="5" stroke-linecap="round"/><path d="M20 10h28l-7 9 7 9H20z" fill="var(--brand)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/></svg>`
        : `<svg class="emb" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 6l7.6 15.4 17 2.5-12.3 12 2.9 16.9L32 44.8 16.8 52.8l2.9-16.9-12.3-12 17-2.5z" fill="var(--sun)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/></svg>`;
      const tag = s.h ? (done[s.h.id] ? '완료' : i === pos ? '다음 칸' : '') : (s.k === 'goal' && next === -1 ? '받을 수 있어요' : '');
      const body = `<span class="sp-dot">${inner}${i === pos ? '<span class="pawn" aria-hidden="true"></span>' : ''}</span><span class="sp-t">${esc(s.t)}</span>${tag ? `<span class="sp-tag">${tag}</span>` : ''}`;
      const href = s.h ? `#hall-${s.h.id}` : s.k === 'goal' && next === -1 ? '#cert' : '';
      const style = s.h ? ` style="--c:${s.h.color};--cs:${s.h.cs}"` : '';
      return `<li class="sp ${st}"${style}>${href ? `<a href="${href}">${body}</a>` : `<span>${body}</span>`}</li>`;
    }).join('')}</ol>`;
  },
  // 배지 메달
  medal(id) {
    return `<div class="medal" aria-hidden="true">
      <svg class="rays" viewBox="0 0 200 200">${Array.from({ length: 12 }, (_, i) => `<path d="M100 100L${100 + 120 * Math.cos((i * 30 - 6) * Math.PI / 180)} ${100 + 120 * Math.sin((i * 30 - 6) * Math.PI / 180)}L${100 + 120 * Math.cos((i * 30 + 6) * Math.PI / 180)} ${100 + 120 * Math.sin((i * 30 + 6) * Math.PI / 180)}z"/>`).join('')}</svg>
      <svg class="ribbon" viewBox="0 0 120 70"><path d="M22 0h30l-8 70-12-12-14 10z" fill="var(--c)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/><path d="M68 0h30l-8 68-14-10-12 12z" fill="var(--cs)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/></svg>
      <div class="disc"><div class="disc-in">${this.icon(id, 'emb big')}</div></div>
    </div>`;
  },
  confetti(n = 18) {
    const cols = ['var(--c)', 'var(--sun)', 'var(--brand)', 'var(--cs)', '#fff'];
    return `<div class="confetti" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 6) * 0.08}s;--r:${(i * 47) % 360}deg;background:${cols[i % cols.length]}"></i>`).join('')}</div>`;
  },
  seal(hs) {
    return `<div class="seal" aria-hidden="true"><div class="seal-in">${hs.map(h => `<span style="--c:${h.color};--cs:${h.cs}">${this.icon(h.id)}</span>`).join('')}</div></div>`;
  },
};
