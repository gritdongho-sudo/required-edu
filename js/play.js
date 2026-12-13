// 관별 체험에서 함께 쓰는 도구: 시간 맞추기, 계기판, 알림, 시간 제한, 단계 결과.
const FAST = /fast/.test(location.search);
const ms = n => (FAST ? 1 : reduced() ? Math.min(n, 120) : n);
const lv = () => S.level;
const byLv = o => (typeof o !== 'object' || o === null ? o : o[S.level] !== undefined ? o[S.level] : o.m);
const pickLv = arr => arr.filter(x => !x.lv || x.lv.includes(S.level));

// 화면이 바뀌면 멈추는 지연 실행
function later(el, n, fn) { const id = setTimeout(() => { if (el.isConnected) fn(); }, ms(n)); return id; }

// 가로 계기판. set(v)로 0~100 값을 바꿔요.
function meter(el, label, v = 50, tone = 'var(--c)') {
  const box = document.createElement('div'); box.className = 'meter';
  box.innerHTML = `<span>${esc(label)}</span><i><b style="background:${tone}"></b></i><em></em>`;
  el.appendChild(box);
  const b = box.querySelector('b'), em = box.querySelector('em');
  const api = { v, set(n) { api.v = Math.max(0, Math.min(100, Math.round(n))); b.style.transform = `scaleX(${api.v / 100})`; em.textContent = api.v; box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump'); return api; }, add(d) { return api.set(api.v + d); } };
  api.set(v); return api;
}

// 화면 위에 잠깐 뜨는 알림
function toast(el, html, good) {
  const t = document.createElement('div'); t.className = 'toast ' + (good === true ? 'good' : good === false ? 'bad' : '');
  t.setAttribute('role', 'status'); t.innerHTML = html; el.appendChild(t);
  later(t, 2600, () => t.remove());
}

// 생각할 시간 고리. 시간이 다 되면 onEnd. stop()으로 멈춰요.
function ring(el, sec, onEnd) {
  const r = document.createElement('div'); r.className = 'ring'; r.setAttribute('aria-hidden', 'true');
  r.innerHTML = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16"/><circle class="arc" cx="20" cy="20" r="16" pathLength="100"/></svg><b>${sec}</b>`;
  el.appendChild(r);
  let left = sec, stopped = false;
  const arc = r.querySelector('.arc'), num = r.querySelector('b');
  const tick = () => {
    if (stopped || !r.isConnected) return;
    left--; num.textContent = Math.max(left, 0); arc.style.strokeDashoffset = 100 - (left / sec) * 100;
    if (left <= 0) { stopped = true; onEnd(); } else later(r, 1000, tick);
  };
  later(r, 1000, tick);
  return { stop() { stopped = true; r.remove(); } };
}

// 단계 끝 버튼
function nextBtn(el, label, fn) {
  const b = document.createElement('button'); b.className = 'btn primary next'; b.textContent = label;
  b.onclick = fn; el.appendChild(b); b.focus({ preventScroll: true }); return b;
}

// 해설 상자
function explain(ok, title, text) {
  return `<div class="fb ${ok === true ? 'good' : ok === false ? 'bad' : 'note'}"><b>${esc(title)}</b> ${esc(text)}</div>`;
}

// 사람 그림. item: paper, two, phone, sign, card, headset, apron, sad(시무룩한 얼굴)
function person(c, item = '') {
    const it = {
      paper: '<rect x="40" y="46" width="15" height="19" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/>',
      two: '<rect x="36" y="44" width="15" height="19" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/><rect x="42" y="49" width="15" height="19" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/>',
      phone: '<rect x="40" y="38" width="12" height="20" rx="3" fill="#1f1b4d"/><circle cx="46" cy="43" r="2" fill="#ffd23f"/>',
      sign: '<line x1="50" y1="30" x2="50" y2="70" stroke="#1f1b4d" stroke-width="3"/><rect x="36" y="6" width="28" height="24" rx="3" fill="#ffd23f" stroke="#1f1b4d" stroke-width="2.5"/><text x="50" y="23" text-anchor="middle" font-size="12" font-family="Jua">2번</text>',
      card: '<rect x="38" y="48" width="18" height="12" rx="2" fill="#dbeafe" stroke="#1f1b4d" stroke-width="2.5"/>',
      headset: '<path d="M17 22 a15 15 0 0 1 30 0" fill="none" stroke="#1f1b4d" stroke-width="3"/><rect x="13" y="19" width="6" height="10" rx="2" fill="#1f1b4d"/><path d="M16 29 q2 8 12 8" fill="none" stroke="#1f1b4d" stroke-width="2.5"/>',
      apron: '<path d="M20 52 h24 v40 h-24 z" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/>',
    }[item] || '';
    return `<svg viewBox="0 0 64 96" class="fig" aria-hidden="true"><path d="M10 94 V56 q0-18 22-18 q22 0 22 18 V94" fill="${c}" stroke="#1f1b4d" stroke-width="3"/><circle cx="32" cy="22" r="14" fill="#ffe0c2" stroke="#1f1b4d" stroke-width="3"/><circle cx="27" cy="22" r="2" fill="#1f1b4d"/><circle cx="37" cy="22" r="2" fill="#1f1b4d"/><path d="${item === 'sad' ? 'M27 31 q5 -5 10 0' : 'M27 29 q5 4 10 0'}" fill="none" stroke="#1f1b4d" stroke-width="2.5" stroke-linecap="round"/>${it}</svg>`;
  }

// 한 화면 무대. 그림 장면은 무대 크기에 맞춰 줄고, 아래 막대에 한 줄 안내와 버튼이 있어요.
function elFrame(el, scene, left) {
  el.innerHTML = `<div class="el-stage"><div class="el-scene">${scene}</div>
    <div class="el-bar"><div class="el-left">${left || ''}</div><p class="el-say" role="status" aria-live="polite"></p><div class="el-act"></div></div></div>`;
  const g = el.closest('.game');
  if (g && typeof g.scrollIntoView === 'function') { try { g.scrollIntoView({ block: 'start' }); } catch (e) {} }
  const st = el.querySelector('.el-stage'), sayEl = st.querySelector('.el-say');
  return {
    st, scene: st.querySelector('.el-scene'), left: st.querySelector('.el-left'), act: st.querySelector('.el-act'),
    say(t, ok) { sayEl.className = 'el-say' + (ok === true ? ' good' : ok === false ? ' bad' : ''); sayEl.textContent = t; },
    button(label, fn) { this.act.innerHTML = ''; const b = document.createElement('button'); b.className = 'btn primary'; b.textContent = label; b.onclick = fn; this.act.appendChild(b); return b; },
  };
}
const elDots = n => `<span class="found-dots" aria-label="찾은 수">${'<i></i>'.repeat(n)}</span>`;
const elFill = (F, n) => F.left.querySelectorAll('.found-dots i').forEach((d, k) => d.classList.toggle('on', k < n));

// 단계마다 나오는 핵심 카드. 무대 위에 덮여요.
function keyCard(F, o, onNext) {
  const k = document.createElement('div'); k.className = 'keycard'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', '핵심 정리');
  k.innerHTML = `<div class="kc-in${o.wide ? ' wide' : ''}"><p class="kc-tag">핵심 정리</p><h3>${esc(o.title)}</h3>${o.extra || ''}
    <ul class="kc-pts${o.four ? ' four' : ''}">${o.points.map(p => `<li class="${p.miss ? 'miss' : ''}"><b>${esc(p.i)}</b><span>${esc(p.t)}</span></li>`).join('')}</ul>
    <div class="kc-foot"><p class="kc-score">${esc(o.note || '')}</p></div></div>`;
  F.st.appendChild(k);
  nextBtn(k.querySelector('.kc-foot'), o.next, onNext);
}


// 마지막 단계의 결말 등급. 지금까지의 단계 점수와 이번 단계 점수를 합한 비율로 정해요. G는 S, A, B, C 순서.
function endGrade(ctx, score, max, G) {
  let a = score, b = max; ctx.results.forEach(r => { a += r.score; b += r.max; });
  const p = b ? a / b : 1;
  return G[p >= .9 ? 0 : p >= .7 ? 1 : p >= .5 ? 2 : 3];
}
