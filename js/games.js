// 게임 틀. 라운드 데이터(type)에 맞는 함수가 화면을 그리고, 끝나면 done({score, max, wrong})을 부릅니다.
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function onKey(el, fn) {
  const h = e => { if (!el.isConnected) return document.removeEventListener('keydown', h); fn(e); };
  document.addEventListener('keydown', h);
}
// 소리: 정답, 오답, 완료, 카드. 위쪽 소리 단추로 끄고 켜요. 소리 파일 없이 브라우저가 만들어요.
const SFX = (() => {
  let ac, muted = false;
  try { muted = localStorage.getItem('re-mute') === '1'; } catch (e) {}
  const tone = (f, d, type = 'sine', when = 0, vol = 0.1) => {
    if (muted) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + when;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d);
    } catch (e) {}
  };
  return {
    good() { tone(660, 0.12); tone(990, 0.18, 'sine', 0.09); },
    bad() { tone(196, 0.26, 'square', 0, 0.05); },
    mid() { tone(523, 0.14, 'triangle', 0, 0.08); },
    card() { tone(784, 0.12, 'triangle', 0, 0.07); tone(1175, 0.2, 'triangle', 0.08, 0.07); },
    win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.24, 'triangle', i * 0.12)); },
    toggle() { muted = !muted; try { localStorage.setItem('re-mute', muted ? '1' : '0'); } catch (e) {} return muted; },
    get muted() { return muted; },
  };
})();

// 손맛 효과: 누른 자리에서 터지는 조각과 +1, 틀리면 X와 흔들림, 단추를 누르면 물결
const FX = (() => {
  let pt = null, tgt = null, at = 0;
  const calm = () => { try { return reduced(); } catch (e) { return false; } };
  document.addEventListener('pointerdown', e => {
    pt = [e.clientX, e.clientY]; at = Date.now(); tgt = e.target.closest && e.target.closest('button, .btn');
    if (!tgt || tgt.disabled || calm() || !tgt.matches('.btn, .cp-role, .dc-ch')) return;
    const r = tgt.getBoundingClientRect(), w = document.createElement('span');
    w.className = 'fx-ripple'; w.style.left = (e.clientX - r.left) + 'px'; w.style.top = (e.clientY - r.top) + 'px';
    tgt.appendChild(w); setTimeout(() => w.remove(), 500);
  }, { passive: true });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { pt = null; tgt = document.activeElement; at = Date.now(); } });
  const where = () => {
    if (Date.now() - at > 900) return null;
    if (pt) return pt;
    if (tgt && tgt !== document.body && tgt.getBoundingClientRect) { const r = tgt.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }
    return null;
  };
  function pop(ok, text) {
    const p = where(); if (!p || calm()) return;
    const box = document.createElement('div'); box.setAttribute('aria-hidden', 'true');
    box.className = ok ? 'fx-burst' : 'fx-miss'; box.style.left = p[0] + 'px'; box.style.top = p[1] + 'px';
    if (ok) {
      let h = '';
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + Math.random() * 0.4, d = 34 + Math.random() * 36; h += `<i style="--dx:${(Math.cos(a) * d).toFixed(1)}px;--dy:${(Math.sin(a) * d).toFixed(1)}px;background:${i % 3 ? '#16a34a' : '#ffd23f'}"></i>`; }
      box.innerHTML = h + `<b>${text || '+1'}</b>`;
    } else {
      box.textContent = 'X';
      if (tgt && tgt.isConnected) { tgt.classList.remove('fx-shake'); void tgt.offsetWidth; tgt.classList.add('fx-shake'); }
    }
    document.body.appendChild(box); setTimeout(() => box.remove(), 900);
  }
  return { pop };
})();

function buzz(ok, mid) {
  if (!SFX.muted) { try { navigator.vibrate && navigator.vibrate(ok ? 20 : [30, 40, 30]); } catch (e) {} }
  if (mid) { SFX.mid(); return; }
  ok ? SFX.good() : SFX.bad(); FX.pop(ok);
}
function fbHTML(ok, why, extra = '') {
  return `<div class="fb ${ok ? 'good' : 'bad'}"><b>${ok ? '정답' : '다시 보기'}</b> ${esc(why || '')}${extra}</div>`;
}

const GAMES = {
  swipe(r, el, done) {
    let i = 0, score = 0, lock = false; const wrong = [], items = shuffle(r.items);
    const show = () => {
      if (i >= items.length) return done({ score, max: items.length, wrong });
      const it = items[i]; lock = false;
      el.innerHTML = `<p class="count">${i + 1} / ${items.length}</p>
        <div class="swipe-wrap"><div class="swipe-card" id="sc">${esc(it.text)}</div></div>
        <div class="duo"><button class="btn opt" data-a="0">&larr; ${esc(r.labels[0])}</button><button class="btn opt" data-a="1">${esc(r.labels[1])} &rarr;</button></div>
        <div class="fbz" role="status" aria-live="polite"></div>`;
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(+b.dataset.a));
      const card = el.querySelector('#sc'); let x0 = null, dx = 0;
      card.onpointerdown = e => { if (lock) return; x0 = e.clientX; dx = 0; card.setPointerCapture(e.pointerId); };
      card.onpointermove = e => { if (x0 === null) return; dx = e.clientX - x0; card.style.transform = `translateX(${dx}px) rotate(${dx / 20}deg)`; };
      card.onpointerup = card.onpointercancel = () => { if (x0 === null) return; x0 = null; if (Math.abs(dx) > 80) pick(dx > 0 ? 1 : 0); else card.style.transform = ''; };
    };
    const pick = a => {
      if (lock) return; lock = true;
      const it = items[i], ok = a === it.ans; ok ? score++ : wrong.push(it.id); buzz(ok);
      const card = el.querySelector('#sc'); card.style.transform = `translateX(${a ? 40 : -40}px) rotate(${a ? 3 : -3}deg)`; card.classList.add(ok ? 'ok' : 'no');
      el.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (+b.dataset.a === it.ans) b.classList.add('right'); });
      el.querySelector('.fbz').innerHTML = fbHTML(ok, `${r.labels[it.ans]}. ${it.why}`) + `<button class="btn primary next">다음</button>`;
      const n = el.querySelector('.next'); n.onclick = () => { i++; show(); }; n.focus();
    };
    onKey(el, e => { if (lock) return; if (e.key === 'ArrowLeft') pick(0); if (e.key === 'ArrowRight') pick(1); });
    show();
  },

  sort(r, el, done) {
    let i = 0, score = 0, lock = false; const wrong = [], items = shuffle(r.items);
    const show = () => {
      if (i >= items.length) return done({ score, max: items.length, wrong });
      lock = false;
      el.innerHTML = `<p class="count">${i + 1} / ${items.length}</p>
        <div class="sort-item">${esc(items[i].text)}</div>
        <div class="buckets">${r.buckets.map(b => `<button class="btn bucket" data-b="${b.id}">${esc(b.label)}</button>`).join('')}</div>
        <div class="fbz" role="status" aria-live="polite"></div>`;
      el.querySelectorAll('.bucket').forEach(b => b.onclick = () => pick(b.dataset.b));
    };
    const pick = id => {
      if (lock) return; lock = true;
      const it = items[i], ok = id === it.ans; ok ? score++ : wrong.push(it.id); buzz(ok);
      const label = r.buckets.find(b => b.id === it.ans).label;
      el.querySelectorAll('.bucket').forEach(b => { b.disabled = true; if (b.dataset.b === it.ans) b.classList.add('right'); else if (b.dataset.b === id) b.classList.add('mine'); });
      el.querySelector('.fbz').innerHTML = fbHTML(ok, `${label}. ${it.why}`) + `<button class="btn primary next">다음</button>`;
      const n = el.querySelector('.next'); n.onclick = () => { i++; show(); }; n.focus();
    };
    show();
  },

  choice(r, el, done) {
    let i = 0, score = 0, lock = false; const wrong = [], items = r.items;
    const show = () => {
      if (i >= items.length) return done({ score, max: items.length, wrong });
      lock = false; const it = items[i];
      const order = shuffle(it.options.map((o, k) => k));
      el.innerHTML = `<p class="count">${i + 1} / ${items.length}</p>
        <div class="bubble">${esc(it.text).replace(/\[(.+?)\]/, '<u>$1</u>')}</div>
        <div class="opts">${order.map(k => `<button class="btn opt" data-k="${k}">${esc(it.options[k])}</button>`).join('')}</div>
        <div class="fbz" role="status" aria-live="polite"></div>`;
      el.querySelectorAll('.opt').forEach(b => b.onclick = () => pick(+b.dataset.k));
    };
    const pick = k => {
      if (lock) return; lock = true;
      const it = items[i], ok = k === it.ans; ok ? score++ : wrong.push(it.id); buzz(ok);
      el.querySelectorAll('.opt').forEach(b => { b.disabled = true; if (+b.dataset.k === it.ans) b.classList.add('right'); else if (+b.dataset.k === k) b.classList.add('mine'); });
      el.querySelector('.fbz').innerHTML = fbHTML(ok, it.why) + `<button class="btn primary next">다음</button>`;
      const n = el.querySelector('.next'); n.onclick = () => { i++; show(); }; n.focus();
    };
    show();
  },

  find(r, el, done) {
    const bads = r.lines.filter(l => l.bad), found = new Set(), miss = new Set(); let ended = false;
    el.innerHTML = `<div class="doc ${r.grid ? 'grid' : ''}"><p class="doc-title">${esc(r.doc)}</p>
      <div class="lines">${r.lines.map(l => `<button class="line" data-id="${l.id}"><span>${esc(l.text)}</span><em></em></button>`).join('')}</div></div>
      <p class="count" id="fc">찾은 문제 0 / ${bads.length}</p>
      <div class="fbz" role="status" aria-live="polite"></div>
      <div class="row-end"><button class="btn ghost" id="giveup">다 찾았어요</button></div>`;
    const fb = el.querySelector('.fbz');
    const finish = () => {
      if (ended) return; ended = true;
      bads.forEach(l => { if (!found.has(l.id)) { const b = el.querySelector(`[data-id="${l.id}"]`); b.classList.add('missed'); b.querySelector('em').textContent = l.why; } });
      el.querySelectorAll('.line').forEach(b => b.disabled = true);
      const score = Math.max(0, found.size - miss.size);
      const wrong = [...bads.filter(l => !found.has(l.id)).map(l => l.id), ...miss];
      fb.innerHTML = `<div class="fb ${found.size === bads.length ? 'good' : 'bad'}"><b>${found.size === bads.length ? '모두 찾았어요' : '놓친 곳이 있어요'}</b> 놓친 곳은 노란색으로 표시했어요.</div><button class="btn primary next">다음</button>`;
      el.querySelector('#giveup').hidden = true;
      el.querySelector('.next').onclick = () => done({ score, max: bads.length, wrong });
    };
    el.querySelectorAll('.line').forEach(b => b.onclick = () => {
      const l = r.lines.find(x => x.id === b.dataset.id);
      if (found.has(l.id) || miss.has(l.id)) return;
      b.disabled = true;
      if (l.bad) { found.add(l.id); b.classList.add('ok'); b.querySelector('em').textContent = l.why; buzz(true); fb.innerHTML = fbHTML(true, l.why); }
      else { miss.add(l.id); b.classList.add('no'); b.querySelector('em').textContent = '이건 문제없어요'; buzz(false); fb.innerHTML = fbHTML(false, '이 부분은 괜찮아요. 다른 곳을 찾아봐요.'); }
      el.querySelector('#fc').textContent = `찾은 문제 ${found.size} / ${bads.length}`;
      if (found.size === bads.length) finish();
    });
    el.querySelector('#giveup').onclick = finish;
  },

  order(r, el, done) {
    const pool = shuffle(r.steps); let seq = [];
    const draw = () => {
      el.innerHTML = `<ol class="seq">${seq.map((s, k) => `<li><b>${k + 1}</b>${esc(s.text)}</li>`).join('') || '<li class="empty">아래에서 첫 번째 할 일을 눌러요</li>'}</ol>
        <div class="pool">${pool.filter(s => !seq.includes(s)).map(s => `<button class="btn step" data-id="${s.id}">${esc(s.text)}</button>`).join('')}</div>
        <div class="row-end">${seq.length ? '<button class="btn ghost" id="undo">하나 빼기</button>' : ''}${seq.length === r.steps.length ? '<button class="btn primary" id="check">확인</button>' : ''}</div>
        <div class="fbz" role="status" aria-live="polite"></div>`;
      el.querySelectorAll('.step').forEach(b => b.onclick = () => { seq.push(r.steps.find(s => s.id === b.dataset.id)); draw(); });
      const u = el.querySelector('#undo'); if (u) u.onclick = () => { seq.pop(); draw(); };
      const c = el.querySelector('#check'); if (c) c.onclick = check;
    };
    const check = () => {
      let score = 0; const wrong = [];
      seq.forEach((s, k) => s.id === r.steps[k].id ? score++ : wrong.push(s.id));
      buzz(score === r.steps.length);
      el.innerHTML = `<ol class="seq answer">${r.steps.map((s, k) => `<li class="${seq[k].id === s.id ? 'ok' : 'no'}"><b>${k + 1}</b>${esc(s.text)}${seq[k].id === s.id ? '' : '<em>내 답: ' + esc(seq[k].text) + '</em>'}</li>`).join('')}</ol>
        <div class="fbz" role="status">${fbHTML(score === r.steps.length, `${score}개를 제자리에 놓았어요. ${r.why}`)}<button class="btn primary next">다음</button></div>`;
      el.querySelector('.next').onclick = () => done({ score, max: r.steps.length, wrong });
    };
    draw();
  },

  chat(r, el, done) {
    let t = 0, score = 0; const wrong = [];
    el.innerHTML = `<div class="phone"><div class="phone-top">${esc(r.room)}</div><div class="msgs" id="ms"></div></div><div class="replies" id="rp"></div><div class="fbz" role="status" aria-live="polite"></div>`;
    const ms = el.querySelector('#ms'), rp = el.querySelector('#rp'), fb = el.querySelector('.fbz');
    const add = (who, text, me) => { const d = document.createElement('div'); d.className = 'msg' + (me ? ' me' : ''); d.innerHTML = (me ? '' : `<small>${esc(who)}</small>`) + `<p>${esc(text)}</p>`; ms.appendChild(d); ms.scrollTop = ms.scrollHeight; };
    const turn = () => {
      if (t >= r.turns.length) { rp.innerHTML = ''; fb.innerHTML = `<button class="btn primary next">다음</button>`; el.querySelector('.next').onclick = () => done({ score, max: r.turns.length, wrong }); return; }
      const T = r.turns[t]; rp.innerHTML = ''; fb.innerHTML = '';
      let k = 0; const step = () => {
        if (k < T.msgs.length) { const [w, m] = T.msgs[k++]; add(w, m, false); setTimeout(step, reduced() ? 0 : 380); return; }
        rp.innerHTML = `<p class="hint">내가 보낼 말</p>` + shuffle(T.choices).map(c => `<button class="btn reply">${esc(c.text)}</button>`).join('');
        rp.querySelectorAll('.reply').forEach((b, idx) => b.onclick = () => {
          const c = T.choices.find(x => x.text === b.textContent);
          add('나', c.text, true); c.good ? score++ : wrong.push(`t${t + 1}`); buzz(c.good);
          rp.innerHTML = ''; fb.innerHTML = `<div class="fb ${c.good ? 'good' : 'bad'}"><b>${c.good ? '좋은 선택' : '다시 생각'}</b> ${esc(c.fb)}</div><button class="btn primary next">계속</button>`;
          const n = el.querySelector('.next'); n.onclick = () => { t++; turn(); }; n.focus();
        });
      };
      step();
    };
    turn();
  },
};

// 결정의 순간: 선택에 따라 게이지가 바뀌고 장면이 이어집니다.
function runScenario(sc, el, done) {
  const g = sc.gauges.map(() => 0); let id = sc.start; const path = [];
  const bars = () => `<div class="gauges">${sc.gauges.map((n, k) => `<div class="gauge"><span>${esc(n)}</span><i><b style="transform:scaleX(${Math.max(0, Math.min(1, (g[k] + 3) / 6))})"></b></i><em>${g[k] > 0 ? '+' : ''}${g[k]}</em></div>`).join('')}</div>`;
  const show = () => {
    const s = sc.scenes[id];
    el.innerHTML = bars() + `<div class="scene">${esc(s.text)}</div><div class="opts">${s.choices.map((c, k) => `<button class="btn opt" data-k="${k}">${esc(c.text)}</button>`).join('')}</div><div class="fbz" role="status" aria-live="polite"></div>`;
    el.querySelectorAll('.opt').forEach(b => b.onclick = () => {
      const c = s.choices[+b.dataset.k]; c.eff.forEach((v, k) => g[k] += v); path.push(`${id}:${b.dataset.k}`);
      el.querySelector('.gauges').outerHTML = bars();
      el.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (x === b) x.classList.add('right'); });
      el.querySelector('.fbz').innerHTML = `<div class="fb note">${esc(c.note)}</div><button class="btn primary next">${c.next ? '다음 장면' : '결말 보기'}</button>`;
      const n = el.querySelector('.next'); n.focus();
      n.onclick = () => { if (c.next) { id = c.next; show(); } else end(); };
    });
  };
  const end = () => {
    const sum = g.reduce((a, b) => a + b, 0), e = sc.endings.find(x => sum >= x.min);
    el.innerHTML = bars() + `<div class="ending"><span class="grade g${e.grade}">${e.grade}</span><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div><div class="row-end"><button class="btn primary next">생각 정리로</button></div>`;
    el.querySelector('.next').onclick = () => done({ grade: e.grade, title: e.title, path });
  };
  show();
}
