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
