// 관별 체험에서 함께 쓰는 도구: 시간 맞추기, 계기판, 알림, 시간 제한, 단계 결과.
const FAST = /fast/.test(location.search);
const ms = n => (FAST ? 1 : reduced() ? Math.min(n, 120) : n);
const lv = () => S.level;
const byLv = o => (typeof o !== 'object' || o === null ? o : o[S.level] !== undefined ? o[S.level] : o.m);
const pickLv = arr => arr.filter(x => !x.lv || x.lv.includes(S.level));

// 화면이 바뀌면 멈추는 지연 실행
function later(el, n, fn) {
  const id = setTimeout(() => {
    if (!el.isConnected) return;
    if (HOLD && !HOLD.isConnected) holdOff();
    if (HOLD && !HOLD.contains(el)) { HOLDQ.push([el, fn]); return; }
    fn();
  }, ms(n));
  return id;
}
// 라운드 표지가 라운드 위에 덮여 있는 동안에는 later 로 잡은 일(시간 막대, 떨어지는 카드 등)을 멈춰 두었다가, 표지가 걷히면 이어 가요.
// 표지 안의 일(표지 자동 넘김)은 멈추지 않아요. 표지가 다른 까닭으로 사라져도 곧 풀려요.
let HOLD = null, HOLDQ = [];
function holdOn(el) {
  HOLD = el; HOLDQ = [];
  const w = () => { if (HOLD !== el) return; if (!el.isConnected) holdOff(); else setTimeout(w, 300); };
  setTimeout(w, 300);
}
function holdOff() { HOLD = null; const q = HOLDQ; HOLDQ = []; q.forEach(([el, fn]) => { if (el.isConnected) fn(); }); }
// 라운드를 여는 쪽(app.js)이 '스테이지 1 · 라운드 1 / 2' 같은 표를 여기 두면, 그 라운드의 첫 시작 판이 가져가 판 위에 달아요(가져가면 null).
let PAD_TAG = null;

// 오락실 키보드: 게임이 도는 동안만 document 에서 키를 들어요. 돌려준 off() 로 떼고, 무대가 화면에서 사라지면 저절로 떼요.
// 글자 칸에 입력 중이거나, Ctrl·Alt·Meta 를 누르고 있거나, 꾹 눌러 반복되는 키는 무시해요.
// kbFine(): 마우스·터치패드처럼 정밀한 포인터가 있는 기기(교실 PC 등)에서만 키 안내를 보여요.
const kbFine = () => { try { return !!(window.matchMedia && matchMedia('(pointer:fine)').matches); } catch (e) { return false; } };
function arKeys(el, fn) {
  let on = true, mo = null;
  const off = () => { if (on) { on = false; document.removeEventListener('keydown', h); if (mo) mo.disconnect(); } };
  const h = e => {
    if (!el.isConnected) return off();
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.isComposing) return;
    const a = document.activeElement, t = e.target && e.target.nodeType === 1 ? e.target : a;
    if (t && t.closest && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]')) return;
    fn(e);
  };
  document.addEventListener('keydown', h);
  // 무대가 통째로 바뀌면(다음 라운드, 다른 화면) 바로 떼요. 지원하지 않는 브라우저는 다음 키 입력 때 떼요.
  if (typeof MutationObserver === 'function' && document.body) { mo = new MutationObserver(() => { if (!el.isConnected) off(); }); mo.observe(document.body, { childList: true, subtree: true }); }
  return off;
}
// 키 이름 대신 자판 위치(e.code)로도 읽어요. 한글 입력 상태에서도 1·2·3, A·S·D 가 그대로 먹어요.
const keyNum = e => { const m = /^(?:Digit|Numpad)([1-9])$/.exec(e.code || ''); return m ? +m[1] : /^[1-9]$/.test(e.key) ? +e.key : 0; };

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
    const K = '#1f1b4d';
    const h = [...String(c)].reduce((a, ch) => a * 31 + ch.charCodeAt(0) >>> 0, 7);
    const skin = ['#ffe0c2', '#f8d3b0', '#f1c49e'][h % 3], hair = ['#2b2140', '#4a2f1f', '#3b2a5a', '#5b3a29'][(h >> 2) % 4];
    const pants = ['#334155', '#3b3f6b', '#475569'][(h >> 4) % 3], style = (h >> 6) % 3;
    const hold = { paper: [46, 64], two: [49, 66], phone: [45, 57], sign: [53, 58], card: [46, 60] }[item];
    const it = {
      paper: `<rect x="40" y="46" width="15" height="19" rx="1.5" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M43 52h9M43 56h9M43 60h6" stroke="#94a3b8" stroke-width="1.6"/>`,
      two: `<rect x="36" y="44" width="15" height="19" rx="1.5" fill="#fff" stroke="${K}" stroke-width="2.5"/><rect x="42" y="49" width="15" height="19" rx="1.5" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M45 55h9M45 59h9" stroke="#94a3b8" stroke-width="1.6"/>`,
      phone: `<rect x="40" y="38" width="12" height="20" rx="3" fill="${K}"/><rect x="42" y="41" width="8" height="12" rx="1" fill="#7dd3fc"/><circle cx="46" cy="47" r="2" fill="#ffd23f"/>`,
      sign: `<line x1="53" y1="18" x2="53" y2="72" stroke="${K}" stroke-width="3"/><rect x="41" y="-2" width="25" height="21" rx="3" fill="#ffd23f" stroke="${K}" stroke-width="2.5"/><text x="53.5" y="13" text-anchor="middle" font-size="11" font-family="Jua" fill="${K}">2번</text>`,
      card: `<rect x="38" y="48" width="18" height="12" rx="2" fill="#dbeafe" stroke="${K}" stroke-width="2.5"/><circle cx="43" cy="54" r="2.4" fill="#93c5fd"/><path d="M47 52h6M47 56h5" stroke="#64748b" stroke-width="1.5"/>`,
      headset: `<path d="M17 22 a15 15 0 0 1 30 0" fill="none" stroke="${K}" stroke-width="3"/><rect x="13" y="18" width="7" height="11" rx="2.5" fill="${K}"/><rect x="44" y="18" width="7" height="11" rx="2.5" fill="${K}"/><path d="M16 29 q2 8 12 8" fill="none" stroke="${K}" stroke-width="2.5"/><circle cx="28" cy="37" r="2" fill="${K}"/>`,
    }[item] || '';
    if (typeof CPRO === 'object' && CPRO.on()) return CPRO.standing({ pose: 'down', color: CPRO.mute(c), tone: h % 3, hair: (h >> 2) % 4 }).replace('class="cpro-fig"', 'class="fig cpro-fig"').replace(/<\/svg>\s*$/, CPRO.calm(it) + '</svg>');
    const backHair = style === 1 ? `<path d="M17.5 21 q0-16 14.5-16 q14.5 0 14.5 16 v15 q-3 3.5-6.5 0 V25 h-16 v11 q-3.5 3.5-6.5 0z" fill="${hair}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`
      : style === 2 ? `<circle cx="32" cy="6.5" r="5.5" fill="${hair}" stroke="${K}" stroke-width="2.5"/>` : '';
    const fringe = style === 1 ? `<path d="M19.5 20 q1-13 12.5-13 q11.5 0 12.5 13 q-5-6-12.5-6.5 q-7.5.5-12.5 6.5z" fill="${hair}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`
      : `<path d="M19 21 q-1-15 13-15 q14 0 13 15 q-2.5-6.5-7.5-7.5 q-5.5 4-12.5 2.5 q-4.5 1-6 5z" fill="${hair}" stroke="${K}" stroke-width="2.5" stroke-linejoin="round"/>`;
    const sad = item === 'sad';
    const arm = (d) => `<path d="${d}" fill="none" stroke="${K}" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`;
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="3.6" fill="${skin}" stroke="${K}" stroke-width="2"/>`;
    const rArm = hold ? `M48 49 Q55 ${hold[1] - 2} ${hold[0]} ${hold[1]}` : 'M48 49 q6 11 5 24';
    return `<svg viewBox="0 0 64 96" class="fig" aria-hidden="true">
<ellipse cx="32" cy="93" rx="19" ry="3" fill="${K}" opacity=".14"/>
<rect x="21" y="72" width="9.5" height="19" rx="3" fill="${pants}" stroke="${K}" stroke-width="2.5"/><rect x="33.5" y="72" width="9.5" height="19" rx="3" fill="${pants}" stroke="${K}" stroke-width="2.5"/>
<path d="M18 92.5 q0-4 7.5-4 q7 0 7 4z M31.5 92.5 q0-4 7-4 q7.5 0 7.5 4z" fill="${K}"/>
${arm('M16 49 q-6 11 -5 24')}${hand(11, 74)}
<path d="M14 76 V58 q0-18 18-18 q18 0 18 18 V76 q-18 4-36 0z" fill="${c}" stroke="${K}" stroke-width="3" stroke-linejoin="round"/>
<path d="M19 62 q0-12 9-16" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".3"/>
${item === 'apron' ? `<path d="M21 50 h22 v26 q-11 3-22 0z" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M24 50 q8-6 16 0" fill="none" stroke="${K}" stroke-width="2"/><rect x="27" y="60" width="10" height="7" rx="1.5" fill="none" stroke="${K}" stroke-width="2"/>` : ''}
<path d="M25.5 41 L32 48.5 L38.5 41" fill="#fff" stroke="${K}" stroke-width="2.2" stroke-linejoin="round"/>
${backHair}<rect x="28.5" y="32" width="7" height="8" fill="${skin}" stroke="${K}" stroke-width="2.2"/>
<circle cx="18.6" cy="22" r="3.2" fill="${skin}" stroke="${K}" stroke-width="2.2"/><circle cx="45.4" cy="22" r="3.2" fill="${skin}" stroke="${K}" stroke-width="2.2"/>
<circle cx="32" cy="21" r="13.5" fill="${skin}" stroke="${K}" stroke-width="3"/>${fringe}
<ellipse cx="27" cy="22.5" rx="1.9" ry="2.4" fill="${K}"/><ellipse cx="37" cy="22.5" rx="1.9" ry="2.4" fill="${K}"/><circle cx="27.7" cy="21.6" r=".7" fill="#fff"/><circle cx="37.7" cy="21.6" r=".7" fill="#fff"/>
${sad ? `<path d="M23.5 18.5 l5-2 M40.5 18.5 l-5-2" stroke="${K}" stroke-width="1.8" stroke-linecap="round"/>` : ''}
<circle cx="23.5" cy="27" r="2.4" fill="#fb7185" opacity=".35"/><circle cx="40.5" cy="27" r="2.4" fill="#fb7185" opacity=".35"/>
<path d="${sad ? 'M28 30.5 q4 -3.5 8 0' : 'M28 28.5 q4 3.5 8 0'}" fill="none" stroke="${K}" stroke-width="2.3" stroke-linecap="round"/>
${arm(rArm)}${it}${hand(hold ? hold[0] : 53, hold ? hold[1] : 73)}</svg>`;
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

// 관마다 어울리는 실제 물건 모양. 핵심 카드와 관 소개 종이에 써요. 모두 가상 기관·가상 매체 이름이에요.
const PROPS = { violence: 'receipt', rights: 'contract', disability: 'sign', election: 'notice', family: 'memo', life: 'letter', safety: 'evac', cpr: 'poster', gamble: 'news', cyber: 'sns', drug: 'pill' };
const propOf = id => PROPS[id] || 'plain';
const propDate = () => { const d = new Date(); return `${d.getFullYear()}. ${d.getMonth() + 1}. ${d.getDate()}.`; };
// 종이 윗부분(머리)과 아랫부분(꼬리). kind 는 PROPS 값, tag 는 문서 이름
function propHead(kind, tag) {
  const D = propDate();
  return ({
    news: `<div class="pp-mast"><span>${D}</span><b>가상일보</b><span>학생 체험 특별판</span></div>`,
    pill: `<div class="pp-pilltop"><i aria-hidden="true">약</i><b>가상약국</b><span>복약 안내</span></div><dl class="pp-fields"><div><dt>이름</dt><dd>체험 학생</dd></div><div><dt>조제일</dt><dd>${D}</dd></div></dl>`,
    sns: `<div class="pp-snshead"><i aria-hidden="true"></i><div><b>디지털시민_가상계정</b><small>방금 · 전체 공개</small></div><span aria-hidden="true">···</span></div>`,
    notice: `<div class="pp-noticehead"><b>안 내 문</b><span>가상학교 학생선거관리위원회</span></div>`,
    contract: `<div class="pp-formhead"><b>권리 확인서</b><span>작성일 ${D}</span></div>`,
    receipt: `<div class="pp-rchead"><b>가상학교 상담실</b><span>도움 요청 접수증</span><small>접수번호 ${String(Date.now()).slice(-6)} · ${D}</small></div>`,
    sign: `<div class="pp-signhead"><i aria-hidden="true"></i><b>안내</b><span aria-hidden="true" class="pp-braille"></span></div>`,
    memo: `<div class="pp-tape" aria-hidden="true"></div>`,
    letter: `<div class="pp-lettertop">To. 오늘의 나에게</div>`,
    evac: `<div class="pp-evachead"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="24" cy="7" r="4.5" fill="#fff"/><path d="M22 13l-8 6 2 3 6-4 1 7-7 9 3 2 7-8 3 9h4l-4-12 4 2 3-4-7-6z" fill="#fff"/></svg><b>대피 안내도</b><span>가상학교</span></div>`,
    poster: `<div class="pp-posthead"><b>응급처치 안내</b><span>가상학교 보건실</span></div>`,
  }[kind] || `<p class="kc-tag">${esc(tag || '핵심 정리')}</p>`);
}
function propFoot(kind) {
  return ({
    news: '<p class="pp-by">가상일보 체험 기자단 · 이 신문은 학습용 가상 신문이에요</p>',
    pill: '<p class="pp-by">이 봉투는 학습용 가상 자료예요. 약은 의사, 약사의 안내대로.</p>',
    sns: '<p class="pp-snsbar"><span>좋아요 128</span><span>댓글 12</span><span>공유</span></p>',
    notice: '<span class="pp-stamp" aria-hidden="true">가상학교<br>선관위</span>',
    contract: '<p class="pp-sign">확인한 사람: 체험 학생</p>',
    receipt: '<p class="pp-by">혼자 고민하지 말고 언제든 다시 와요</p>',
    letter: '<p class="pp-by">From. 마음 신호 잇기</p>',
    poster: '<p class="pp-by">실제 상황에서는 119 상담 요원의 안내를 따라요</p>',
  }[kind] || '');
}

// 단계마다 나오는 핵심 카드. 무대 위에 덮여요. 관마다 신문, 약봉투, 접수증처럼 그 내용에 맞는 종이 모양이에요.
function keyCard(F, o, onNext) {
  const g = F.st.closest('.game'), id = g && (g.className.match(/play-(\w+)/) || [])[1], kind = o.prop || propOf(id);
  const k = document.createElement('div'); k.className = 'keycard'; k.setAttribute('role', 'dialog'); k.setAttribute('aria-label', '핵심 정리');
  k.innerHTML = `<div class="kc-in${kind === 'plain' ? '' : ' pp'} prop-${kind}${o.wide ? ' wide' : ''}">${propHead(kind)}${kind === 'plain' ? '' : '<p class="kc-tag pp-tag">핵심 정리</p>'}<h3>${esc(o.title)}</h3>${o.extra || ''}
    <ul class="kc-pts${o.four ? ' four' : ''}">${o.points.map((p, n) => `<li class="${p.miss ? 'miss' : ''}"><b>${esc(p.i)}</b><span>${esc(p.t)}</span></li>`).join('')}</ul>
    ${propFoot(kind)}<div class="kc-foot"><div class="kc-sc"><p class="kc-score">${esc(o.note || '')}</p>${o.best ? `<p class="kc-best">내 최고 기록 ${esc(o.best.best)} / ${esc(o.best.max)}${o.best.isNew ? ' <b>새 기록!</b>' : ''}</p>` : ''}</div></div></div>`;
  F.st.appendChild(k); SFX.card();
  const ft = k.querySelector('.kc-foot');
  // 다시 도전: 이 라운드를 처음부터 다시 해요. 점수는 다시 한 판으로 매겨요. (app.js 가 라운드마다 RETRY 를 정해요)
  if (typeof RETRY === 'function' && !o.noRetry) {
    const again = RETRY, r = document.createElement('button'); r.type = 'button'; r.className = 'btn ghost kc-again'; r.textContent = '다시 도전';
    r.onclick = () => again(); ft.appendChild(r);
  }
  nextBtn(ft, o.next, onNext);
}


// 마지막 단계의 결말 등급. 지금까지의 단계 점수와 이번 단계 점수를 합한 비율로 정해요. G는 S, A, B, C 순서.
function endGrade(ctx, score, max, G) {
  let a = score, b = max; ctx.results.forEach(r => { a += r.score; b += r.max; });
  const p = b ? a / b : 1;
  return G[p >= .9 ? 0 : p >= .7 ? 1 : p >= .5 ? 2 : 3];
}

// 무대 위 고르기 상자. 처음에 맞히면 cb(true). 틀린 답은 까닭을 보여 주고 막아요.
function pickAsk(F, pk, q, opts, cb) {
  const list = shuffle(opts); let first = true;
  pk.hidden = false;
  pk.innerHTML = `<p>${esc(q)}</p>${list.map((o, i) => `<button class="cp-role" data-i="${i}">${esc(o.t)}</button>`).join('')}`;
  pk.querySelectorAll('[data-i]').forEach(b => b.onclick = () => {
    const o = list[+b.dataset.i]; buzz(!!o.ok);
    if (!o.ok) { b.classList.add('miss'); b.disabled = true; first = false; F.say(o.why || '다시 생각해 봐요', false); if (o.onWrong) o.onWrong(); return; }
    pk.hidden = true; pk.innerHTML = ''; F.say(o.why || '맞아요', true); cb(first, o);
  });
}

// 결정의 순간: 정답 맞히기가 아니라 내가 고르는 이야기. 고를 때마다 계기판 셋이 움직이고, 다음 장면과 결말이 달라져요.
// D = { bg, meters:[{id,label,color}], start, nodes:{ id:{ who, c, item, text, choices:[{t, tag:'good'|'mid'|'bad', fx:{id:+n}, res, why, next}] } }, endings:[{min, grade, title, text}], points:[{i,t}], steps }
function decide(el, done, ctx, D) {
  const N = D.steps || 4, val = {}, wrong = []; let id = D.start, step = 0, score = 0;
  D.meters.forEach(m => { val[m.id] = 50; });
  // D.scene 이 있으면(새 디자인) 그림은 장면 한 장, 게이지·선택지는 장면 밖 아래에 놓아요
  const SC = D.scene ? D.scene() : null;
  const side = `<div class="dc-ms">${D.meters.map(m => `<div class="dc-m" data-m="${m.id}" style="--mc:${m.color}"><span>${esc(m.label)}</span><i><b></b></i><em>50</em><s aria-hidden="true"></s></div>`).join('')}</div>
        <div class="dc-chs" id="cs" role="group" aria-label="나의 선택"></div>
        <div class="dc-res" id="rs" hidden></div>`;
  const F = SC ? elFrame(el, `<div class="el-fit pv-fit pv-dcf"><svg class="pv-svg" data-calm="1" viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" role="img"></svg></div>`, `<span class="gb-count" id="ct">결정 1 / ${N}</span>`)
  : elFrame(el, `<div class="el-fit dc-stage" style="--dbg:${D.bg || '#e0f2fe'}">
      <div class="dc-scene"><div class="dc-who"><span class="dc-fig" id="fg"></span><b id="wh"></b></div>
        <div class="dc-bub"><small id="sn"></small><p id="tx"></p></div></div>
      <div class="dc-side">
        <div class="dc-ms">${D.meters.map(m => `<div class="dc-m" data-m="${m.id}" style="--mc:${m.color}"><span>${esc(m.label)}</span><i><b></b></i><em>50</em><s aria-hidden="true"></s></div>`).join('')}</div>
        <div class="dc-chs" id="cs" role="group" aria-label="나의 선택"></div>
        <div class="dc-res" id="rs" hidden></div>
      </div>
    </div>`, `<span class="gb-count" id="ct">결정 1 / ${N}</span>`);
  if (SC) {
    const box = document.createElement('div'); box.className = 'pv-pick pv-dcb';
    box.innerHTML = `<div class="dc-cap"><small id="sn"></small><b id="wh"></b><p id="tx"></p></div>${side}<span id="fg" hidden></span>`;
    F.st.querySelector('.el-bar').insertBefore(box, F.act);
    SC.mount(el.querySelector('.pv-svg'));
  }
  const T = D.timer ? arcadeTimerOnly(F) : null;
  const paint = (fx) => {
    D.meters.forEach(m => {
      const box = el.querySelector(`.dc-m[data-m="${m.id}"]`), d = fx ? (fx[m.id] || 0) : 0;
      box.querySelector('b').style.transform = `scaleX(${val[m.id] / 100})`;
      box.querySelector('em').textContent = val[m.id];
      const s = box.querySelector('s'); s.textContent = d ? (d > 0 ? '+' + d : String(d)) : '';
      s.className = d > 0 ? 'up' : d < 0 ? 'down' : '';
      if (d) { box.classList.remove('bump'); void box.offsetWidth; box.classList.add('bump'); }
    });
  };
  const show = () => {
    const n = D.nodes[id];
    if (SC) SC.show(id, n); else el.querySelector('#fg').innerHTML = D.fig ? D.fig(n) : person(n.c || '#64748b', n.item || '');
    el.querySelector('#wh').textContent = byLv(n.who);
    el.querySelector('#sn').textContent = `장면 ${step + 1}`;
    el.querySelector('#tx').textContent = byLv(n.text);
    el.querySelector('#ct').textContent = `결정 ${step + 1} / ${N}`;
    const rs = el.querySelector('#rs'), cs = el.querySelector('#cs');
    rs.hidden = true; cs.hidden = false; F.act.innerHTML = '';
    F.say(step === 0 ? '정답 맞히기가 아니에요. 나라면 어떻게 할지 골라요' : '이번엔 어떻게 할까요?');
    cs.innerHTML = shuffle(n.choices).map((c, i) => `<button class="dc-ch" data-k="${n.choices.indexOf(c)}"><i aria-hidden="true">${'ABC'[i]}</i>${esc(byLv(c.t))}</button>`).join('');
    const bub = el.querySelector('.dc-bub, .dc-cap'); bub.classList.remove('in'); void bub.offsetWidth; bub.classList.add('in');
    cs.querySelectorAll('.dc-ch').forEach(b => b.onclick = () => { if (T) T.stop(); pick(n.choices[+b.dataset.k]); });
    const f = cs.querySelector('.dc-ch'); if (f) f.focus({ preventScroll: true });
    if (T) T.timer(byLv(D.timer), () => {
      const c = n.choices.find(x => x.tag === 'mid') || n.choices.find(x => x.tag === 'bad');
      SFX.bad(); pick(c, true);
    });
  };
  const pick = (c, late) => {
    const cs = el.querySelector('#cs'), rs = el.querySelector('#rs');
    cs.querySelectorAll('button').forEach(b => b.disabled = true);
    if (!late) buzz(c.tag === 'good', c.tag === 'mid');
    if (SC) SC.react(id, c);
    Object.keys(c.fx || {}).forEach(k => { val[k] = Math.max(0, Math.min(100, val[k] + c.fx[k])); });
    paint(c.fx);
    if (c.tag === 'good') score += 2; else { if (c.tag === 'mid') score += 1; wrong.push(id); }
    const lab = { good: '좋은 선택', mid: '한 걸음 더', bad: '아쉬운 선택' }[c.tag];
    cs.hidden = true; rs.hidden = false; rs.className = 'dc-res ' + c.tag;
    rs.innerHTML = `<p class="dc-me">${late ? '시간 안에 정하지 못했어요. 망설이는 사이: ' : '나의 선택: '}${esc(byLv(c.t))}</p><b>${lab}</b><p>${esc(byLv(c.res))}</p><p class="dc-why">${esc(byLv(c.why))}</p>`;
    F.say(byLv(c.res), c.tag === 'good' ? true : c.tag === 'bad' ? false : undefined);
    step++;
    const nx = c.next || D.nodes[id].next;
    if (step < N && nx && D.nodes[nx]) F.button('다음 장면', () => { id = nx; show(); }).focus({ preventScroll: true });
    else F.button('결말 보기', end).focus({ preventScroll: true });
  };
  const end = () => {
    F.act.innerHTML = ''; F.say('');
    if (SC) { const b = F.st.querySelector('.pv-dcb'); if (b) b.remove(); }
    const avg = Math.round(D.meters.reduce((a, m) => a + val[m.id], 0) / D.meters.length);
    const e = D.endings.find(x => avg >= x.min) || D.endings[D.endings.length - 1];
    keyCard(F, {
      title: `${e.grade} 결말: ${byLv(e.title)}`,
      extra: `<p class="dc-end">${esc(byLv(e.text))}</p><p class="dc-sum">${D.meters.map(m => `${esc(m.label)} ${val[m.id]}`).join(' · ')}</p>`,
      points: D.points.map(p => ({ i: p.i, t: byLv(p.t) })),
      note: `점수 ${score} / ${N * 2} · 다시 하면 다른 결말도 볼 수 있어요`, next: (ctx && ctx.nextLabel) || '생각 정리로',
    }, () => done({ score, max: N * 2, wrong, grade: e.grade, title: byLv(e.title), skipEnd: true }));
  };
  paint(); show();
}

// 게임 머리띠: 하트, 콤보, 시간 막대. 하트는 아래 막대 왼쪽에, 시간 막대는 무대 위쪽에 붙어요.
function arcade(F, o = {}) {
  const max = o.lives || 3; let lives = max, combo = 0, best = 0, tok = 0, ctok = 0;
  F.left.innerHTML = `<span class="ar-hearts" role="img" aria-label="남은 기회 ${max}개">${'<i></i>'.repeat(max)}</span><span class="ar-combo"></span>`;
  const fit = F.scene.querySelector('.el-fit') || F.scene;
  const bar = document.createElement('div'); bar.className = 'ar-time'; bar.hidden = true; bar.innerHTML = '<i></i>'; fit.appendChild(bar);
  const hs = F.left.querySelector('.ar-hearts'), cb = F.left.querySelector('.ar-combo'), bi = bar.querySelector('i');
  const api = {
    get lives() { return lives; }, get best() { return best; },
    hit() {
      combo++; best = Math.max(best, combo);
      const me = ++ctok;
      cb.textContent = combo >= 2 ? `콤보 x${combo}` : '';
      cb.classList.toggle('hot', combo >= 5);
      if (combo >= 2) { cb.classList.remove('pop', 'fade'); void cb.offsetWidth; cb.classList.add('pop'); /* later() 는 동작 줄이기에서 120ms로 줄어 콤보가 바로 사라지므로 실제 1.6초를 써요 */ setTimeout(() => { if (me === ctok && cb.isConnected) cb.classList.add('fade'); }, FAST ? 1 : 1600); }
      return combo;
    },
    soft() { combo = 0; ctok++; cb.textContent = ''; cb.classList.remove('pop', 'fade', 'hot'); },
    miss() {
      api.soft(); lives = Math.max(0, lives - 1);
      hs.querySelectorAll('i').forEach((h, k) => h.classList.toggle('lost', k >= lives));
      hs.setAttribute('aria-label', `남은 기회 ${lives}개`);
      fit.classList.remove('fx-shake'); void fit.offsetWidth; fit.classList.add('fx-shake');
      return lives;
    },
    // sec 초 동안 시간 막대가 줄어요. 다 줄면 onEnd. 새 timer나 stop을 부르면 앞의 것은 멈춰요.
    timer(sec, onEnd) {
      const me = ++tok, N = Math.max(1, Math.round(sec * 10)); let k = 0;
      bar.hidden = false; bar.classList.remove('low'); bi.style.transform = 'scaleX(1)';
      const tick = () => {
        if (me !== tok) return;
        k++; const r = Math.max(0, 1 - k / N); bi.style.transform = `scaleX(${r})`; bar.classList.toggle('low', r < .3);
        if (k >= N) { tok++; onEnd(); } else later(bar, 100, tick);
      };
      later(bar, 100, tick);
    },
    stop() { tok++; },
  };
  return api;
}

// 게임 시작 판. 버튼을 누르면 3, 2, 1 뒤에 시작해요.
function startPad(F, title, sub, go) {
  const fit = F.scene.querySelector('.el-fit') || F.scene;
  const p = document.createElement('div'); p.className = 'ar-start';
  const tag = PAD_TAG; PAD_TAG = null;
  p.innerHTML = `<div>${tag ? `<span class="ar-rno">${esc(tag)}</span>` : ''}<b>${esc(title)}</b><p>${esc(sub)}</p><button class="btn primary big">시작!</button></div>`;
  fit.appendChild(p);
  const b = p.querySelector('button'); b.focus({ preventScroll: true });
  // 라운드 시작 판을 스페이스로 넘기면 포커스가 이 버튼으로 와요. 일부 브라우저(Firefox 등)는 그 스페이스를 뗄 때
  // 여기서 클릭을 일으켜 게임이 저절로 시작돼요. 이 버튼에서 눌리기 시작한 스페이스만 클릭으로 받아요.
  let armed = false, ghost = false;
  const isSp = e => e.key === ' ' || e.key === 'Spacebar' || e.code === 'Space';
  b.addEventListener('keydown', e => { if (isSp(e) && !e.repeat) armed = true; });
  b.addEventListener('keyup', e => {
    if (isSp(e) && !armed) { e.preventDefault(); ghost = true; setTimeout(() => { ghost = false; }, 0); }
    if (isSp(e)) armed = false;
  });
  b.onclick = () => {
    if (ghost) { ghost = false; return; }
    if (ms(1000) <= 1) { p.remove(); go(); return; }
    let n = 3; p.innerHTML = '<span class="ar-count" aria-live="assertive">3</span>'; SFX.mid();
    const t = () => {
      n--; const c = p.querySelector('.ar-count');
      if (n > 0) { c.textContent = n; c.classList.remove('pop'); void c.offsetWidth; c.classList.add('pop'); SFX.mid(); later(p, 550, t); }
      else { c.textContent = '시작!'; SFX.good(); later(p, 400, () => { p.remove(); go(); }); }
    };
    later(p, 550, t);
  };
}

// 결정의 순간처럼 하트 없이 시간 막대만 쓰는 곳
function arcadeTimerOnly(F) {
  const keep = F.left.innerHTML, a = arcade(F, { lives: 1 }); F.left.innerHTML = keep; return a;
}

// 돋보기 찾기: 그림이나 종이 속에서 단서를 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄고, 시간 막대가 다 줄면 끝나요.
// H = { scene(그림이나 종이. 안에 .hu-spot 버튼을 넣어도 돼요), spots:[{id,x,y,w,h,label}](그림 위 투명 버튼, %), targets:{id:{n,t}}, decoys:{id:'까닭'},
//       sec:{e,m,h}, title, intro, say, next, note }
const HU_MIN = 8;
function hunt(el, done, ctx, H) {
  const ids = Object.keys(H.targets), found = new Set(), tried = new Set(); let over = false;
  const F = elFrame(el, `<div class="el-fit hu${H.cls ? ' ' + H.cls : ''}">
      <div class="hu-pic"><div class="hu-cv">${H.scene}${(H.spots || []).map(s => `<button class="hu-spot hu-hit" data-id="${s.id}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%" aria-label="${esc(s.label)}"></button>`).join('')}</div></div>
      <div class="hu-note"><p class="hu-nt"><b>${esc(H.noteTitle || '수사 노트')}</b><span><i id="hn">0</i> / ${ids.length}</span></p>
        <ol id="hl"><li class="empty">찾으면 여기에 적혀요</li></ol><button class="hu-give" id="hg">더 못 찾겠어요</button></div>
    </div>`);
  const A = arcade(F, { lives: H.lives || 3 });
  const list = el.querySelector('#hl'), cnt = el.querySelector('#hn'), pic = el.querySelector('.hu-pic');
  // 그림 속 아주 작은 글씨는 읽을 수 있는 크기까지 키워요 (그림 좌표 400 기준 8)
  el.querySelectorAll('.hu-art text:not([data-fit])').forEach(t => { const f = parseFloat(t.getAttribute('font-size')); if (f && f < HU_MIN) t.setAttribute('font-size', HU_MIN); });
  // 휴대폰처럼 좁은 화면에서는 그림을 크게 두고 옆으로 밀어 둘러봐요
  const wide = pic.scrollWidth > pic.clientWidth + 4;
  if (wide) { pic.insertAdjacentHTML('beforeend', '<p class="hu-swipe" aria-hidden="true">← 그림을 옆으로 밀어 둘러봐요 →</p>'); pic.addEventListener('scroll', () => pic.querySelector('.hu-swipe')?.remove(), { once: true }); }
  // 찾았을 때 그림 위에 잠깐 뜨는 쪽지
  let popT = 0;
  const pop = (b, t, cls) => {
    const host = H.popNote ? el.querySelector('.hu-note') : pic;
    host.querySelector('.hu-pop')?.remove();
    const p = document.createElement('div'); p.className = 'hu-pop' + (cls ? ' ' + cls : ''); p.setAttribute('role', 'status');
    p.innerHTML = `<b>${esc(t.n)}</b><span>${esc(byLv(t.t))}</span>`;
    host.appendChild(p);
    if (H.popNote) { const me = ++popT; setTimeout(() => { if (me === popT) p.classList.add('out'); }, FAST ? 1 : 3400); setTimeout(() => { if (me === popT) p.remove(); }, FAST ? 2 : 3800); return; }
    // 찾은 곳 근처, 화면 안쪽에 띄워요
    const r = b.getBoundingClientRect(), pr = pic.getBoundingClientRect();
    const mid = r.left + r.width / 2 - pr.left;
    p.style.left = pic.scrollLeft + Math.max(8, Math.min(pic.clientWidth - p.offsetWidth - 8, mid - p.offsetWidth / 2)) + 'px';
    p.style.top = pic.scrollTop + (r.top - pr.top + r.height / 2 > pic.clientHeight / 2 ? 8 : Math.max(8, pic.clientHeight - p.offsetHeight - 8)) + 'px';
    const me = ++popT; setTimeout(() => { if (me === popT) p.classList.add('out'); }, FAST ? 1 : 2600); setTimeout(() => { if (me === popT) p.remove(); }, FAST ? 2 : 3000);
  };
  const note = (html, cls) => { list.querySelector('.empty')?.remove(); list.insertAdjacentHTML('beforeend', `<li class="${cls}">${html}</li>`); list.scrollTop = list.scrollHeight; };
  const finish = why => {
    if (over) return; over = true; A.stop();
    el.querySelectorAll('.hu-spot').forEach(b => { b.disabled = true; if (H.targets[b.dataset.id] && !found.has(b.dataset.id)) b.classList.add('missed'); });
    el.querySelector('#hg').hidden = true;
    const miss = ids.filter(i => !found.has(i));
    F.say(why || (miss.length ? `${found.size}곳을 찾았어요. 놓친 곳은 빨간 점선으로 보여요` : '모두 찾았어요!'), miss.length ? undefined : true);
    if (!miss.length) SFX.win();
    F.button('핵심 정리 보기', () => keyCard(F, {
      title: byLv(H.title), four: ids.length > 4, wide: ids.length > 4,
      points: ids.map(i => ({ i: H.targets[i].n, t: byLv(H.targets[i].t), miss: !found.has(i) })),
      note: `찾은 단서 ${found.size} / ${ids.length}`, next: H.next || '다음으로',
    }, () => done({ score: found.size, max: ids.length, wrong: miss }))).focus({ preventScroll: true });
  };
  const tap = b => {
    if (over) return;
    const id = b.dataset.id, t = H.targets[id];
    if (t) {
      if (found.has(id)) return;
      found.add(id); b.classList.add('found'); buzz(true); FX.pop(true, '단서!'); pop(b, t);
      const c = A.hit(); cnt.textContent = found.size;
      note(`<b>${esc(t.n)}</b> ${esc(byLv(t.t))}`, 'ok');
      F.say(c >= 3 ? `${c}연속 발견!` : `단서 발견! ${found.size} / ${ids.length}`, true);
      if (found.size === ids.length) finish();
      return;
    }
    if (tried.has(id)) return;
    tried.add(id); b.classList.add('nope'); buzz(false); FX.pop(false); pop(b, { n: '괜찮은 곳이에요', t: H.decoys[id] || '여기는 문제가 없어요' }, 'no');
    note(`<b>괜찮은 곳</b> ${esc(byLv(H.decoys[id] || '여기는 문제가 없어요'))}`, 'no');
    F.say('여기는 괜찮은 곳이에요. 기회가 하나 줄었어요', false);
    if (A.miss() <= 0) finish('기회를 모두 썼어요. 놓친 곳을 확인해 봐요');
  };
  el.querySelectorAll('.hu-spot').forEach(b => b.onclick = () => tap(b));
  el.querySelector('#hg').onclick = () => finish('찾지 못한 곳을 함께 확인해요');
  F.say(byLv(H.say) || '수상한 곳을 찾아 눌러요');
  startPad(F, byLv(H.title), byLv(H.intro), () => A.timer(byLv(H.sec) || 75, () => finish('시간이 다 됐어요. 놓친 곳을 확인해 봐요')));
}

// 돋보기 그림 만들기: 400x250 그림 위에 물건을 놓으면 같은 자리에 투명 버튼 좌표(%)도 만들어요.
// objs = [{id, x, y, w, h, art, label}] (id가 없으면 그림만)
function huArt(label, bg, objs) {
  return {
    scene: `<svg viewBox="0 0 400 250" class="hu-art" role="img" aria-label="${esc(label)}">${bg}${objs.map(o => o.art).join('')}</svg>`,
    spots: objs.filter(o => o.id).map(o => ({ id: o.id, x: +(o.x / 4).toFixed(2), y: +(o.y / 2.5).toFixed(2), w: +(o.w / 4).toFixed(2), h: +(o.h / 2.5).toFixed(2), label: o.label })),
  };
}
// 글씨가 든 판. lines 는 글자줄이나 [글자, 크기, 색]. 글씨는 판 너비에 맞춰 줄어요.
function huSign(x, y, w, h, fill, lines, o = {}) {
  const K = '#1f1b4d', L = lines.map(l => (Array.isArray(l) ? l : [l]));
  const fit = (t, s) => Math.min(s, (w - 8) / Math.max(1, [...t].length * .98));
  let yy = y + (o.pad || 6);
  const tx = L.map(([t, s = 11, c = K]) => { const f = fit(t, Math.max(s, HU_MIN)); yy += f + 2; return `<text x="${o.center ? x + w / 2 : x + 5}" y="${yy.toFixed(1)}" font-family="Jua" font-size="${f.toFixed(1)}"${f < HU_MIN ? ' data-fit="1"' : ''} fill="${c}"${o.center ? ' text-anchor="middle"' : ''}>${esc(t)}</text>`; }).join('');
  return `<g${o.rot ? ` transform="rotate(${o.rot} ${x + w / 2} ${y + h / 2})"` : ''}><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 4}" fill="${fill}" stroke="${K}" stroke-width="${o.sw || 2.5}"/>${o.pin ? `<circle cx="${x + w / 2}" cy="${y + 4}" r="3" fill="${o.pin}" stroke="${K}" stroke-width="1.2"/>` : ''}${tx}</g>`;
}
const huFig = (c, item, x, y, s = 1) => person(c, item).replace('<svg ', `<svg x="${x}" y="${y}" width="${40 * s}" height="${60 * s}" `);

// 밀어 나누기 게임: 카드가 한 장씩 오면 시간 안에 왼쪽이나 오른쪽 통으로 보내요. 손가락으로 밀거나 버튼, 화살표 키.
// G = { cls, deco, bins:[왼쪽 이름, 오른쪽 이름], btns:[왼쪽 버튼, 오른쪽 버튼], head, items:[{from, t, left, why, tag, lv}],
//       sec:{e,m,h}, title, intro, say, key:{title, points:[{i,t,miss:tag}]}, next }
function sortRush(el, done, ctx, G) {
  const items = shuffle(pickLv(G.items)), SEC = byLv(G.sec) || 6;
  let i = 0, score = 0, lock = true, nl = 0, nr = 0, over = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit sr ${G.cls || ''}">${G.deco || ''}
      <div class="sr-bin l" aria-hidden="true"><b>${esc(G.bins[0])}</b><span id="nl">0</span></div>
      <div class="sr-desk"><p class="sr-head">${esc(byLv(G.head) || '')} <small id="ix"></small></p><div class="sr-card" id="cd" aria-live="polite"></div>
        <div class="sr-btns"><button class="sr-b l" id="bl" disabled>← ${esc(G.btns[0])}</button><button class="sr-b r" id="br" disabled>${esc(G.btns[1])} →</button></div></div>
      <div class="sr-bin r" aria-hidden="true"><b>${esc(G.bins[1])}</b><span id="nr">0</span></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const cd = el.querySelector('#cd'), bL = el.querySelector('#bl'), bR = el.querySelector('#br');
  const show = () => {
    const it = items[i]; lock = false; bL.disabled = bR.disabled = false;
    cd.className = 'sr-card in'; cd.style.transform = ''; cd.innerHTML = `${it.from ? `<small>${esc(byLv(it.from))}</small>` : ''}<p>${esc(byLv(it.t))}</p>`;
    el.querySelector('#ix').textContent = `${i + 1} / ${items.length}`;
    SFX.mid(); F.say(byLv(G.say) || '시간 안에 골라요');
    A.timer(Math.max(2.5, SEC - i * .15), () => pick(null));
  };
  const pick = left => {
    if (lock || over) return; lock = true; A.stop(); bL.disabled = bR.disabled = true;
    const it = items[i], ok = left !== null && !!it.left === left;
    if (ok) {
      score++; A.hit(); buzz(true);
      if (left) el.querySelector('#nl').textContent = ++nl; else el.querySelector('#nr').textContent = ++nr;
      cd.className = 'sr-card ' + (left ? 'go-l' : 'go-r'); F.say(byLv(it.why), true);
    } else {
      wrong.push(it.tag || (it.left ? 'L' : 'R')); buzz(false); A.miss();
      cd.className = 'sr-card shake'; F.say((left === null ? '시간 초과! ' : '') + byLv(it.why), false);
    }
    i++;
    later(el, ok ? 800 : 1800, () => (i < items.length && A.lives) ? show() : end());
  };
  bL.onclick = () => pick(true); bR.onclick = () => pick(false);
  const keysOff = arKeys(el, e => { if (lock || over) return; if (e.key === 'ArrowLeft') { e.preventDefault(); pick(true); } if (e.key === 'ArrowRight') { e.preventDefault(); pick(false); } });
  let sx = null;
  cd.addEventListener('pointerdown', e => { if (!lock) { sx = e.clientX; cd.setPointerCapture && cd.setPointerCapture(e.pointerId); } });
  cd.addEventListener('pointermove', e => { if (sx !== null) cd.style.transform = `translateX(${e.clientX - sx}px) rotate(${(e.clientX - sx) / 20}deg)`; });
  cd.addEventListener('pointerup', e => { if (sx === null) return; const dx = e.clientX - sx; sx = null; cd.style.transform = ''; if (Math.abs(dx) > 60) pick(dx < 0); });
  const end = () => {
    if (over) return; over = true; A.stop(); keysOff();
    for (let k = i; k < items.length; k++) wrong.push(items[k].tag || (items[k].left ? 'L' : 'R'));
    F.say(''); cd.className = 'sr-card'; cd.innerHTML = `<p>${A.lives ? '모두 정리했어요' : '기회를 다 썼어요'}</p>`;
    later(el, 600, () => keyCard(F, {
      title: byLv(G.key.title),
      points: pickLv(G.key.points).map(p => ({ i: p.i, t: byLv(p.t), miss: !!p.miss && wrong.includes(p.miss) })),
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보`, next: G.next || '다음으로',
    }, () => done({ score, max: items.length, wrong, skipEnd: true })));
  };
  startPad(F, byLv(G.title), byLv(G.intro), show);
}

// 톡톡 잡기 게임: 무대 여기저기 말풍선이 떠요. 잡아야 할 것은 사라지기 전에 누르고, 아닌 것은 그냥 둬요.
// 잘못 누르거나 놓치면 기회가 줄어요. 시간은 100ms 단위로 세서 움직임 줄이기 설정에서도 똑같이 흘러요.
// G = { cls, deco, items:[{who, t, hit, why, tag, lv}], life:{e,m,h}, gap:{e,m,h}, labs:[누른 수 이름, 지나간 수 이름], pop, title, intro, say, key, next }
function popRush(el, done, ctx, G) {
  const items = shuffle(pickLv(G.items)), N = items.length, LIFE = byLv(G.life) || 4.5, GAP = byLv(G.gap) || 1.5;
  const used = new Array(6).fill(null);
  let t = 0, k = 0, fin = 0, score = 0, over = false, n1 = 0, n2 = 0; const wrong = [], live = [];
  const F = elFrame(el, `<div class="el-fit pr ${G.cls || ''}">${G.deco || ''}<div class="pr-field" id="pf"></div>
      <p class="pr-tally"><span><b id="p1">0</b> ${esc(G.labs[0])}</span><span><b id="p2">0</b> ${esc(G.labs[1])}</span><span id="pk">0 / ${N}</span></p></div>`);
  const A = arcade(F, { lives: 3 }), pf = el.querySelector('#pf'), fit = el.querySelector('.pr');
  const bar = fit.querySelector('.ar-time i'), barBox = fit.querySelector('.ar-time');
  const TOTAL = (N - 1) * GAP + LIFE + .5;
  const settle = (L, how) => {
    if (L.done) return; L.done = true; used[L.slot] = null; fin++;
    el.querySelector('#pk').textContent = `${fin} / ${N}`;
    const it = L.it, b = L.b;
    if (how === 'tap' && it.hit) { score++; A.hit(); buzz(true); FX.pop(true, byLv(G.pop) || '잡았다!'); el.querySelector('#p1').textContent = ++n1; b.className = 'pr-it got'; F.say(byLv(it.why), true); }
    else if (how === 'tap') { wrong.push(it.tag || 'x'); buzz(false); A.miss(); b.className = 'pr-it oops'; F.say(byLv(it.why), false); }
    else if (it.hit) { wrong.push(it.tag || 'slip'); buzz(false); A.miss(); b.className = 'pr-it slip'; F.say('놓쳤어요. ' + byLv(it.why), false); }
    else { score++; el.querySelector('#p2').textContent = ++n2; b.className = 'pr-it pass'; }
    b.disabled = true;
    later(b, 700, () => b.remove());
    if (!A.lives || fin >= N) end();
  };
  const spawn = () => {
    const free = used.map((u, s) => (u ? -1 : s)).filter(s => s >= 0);
    if (!free.length) return false;
    const slot = free[Math.floor(Math.random() * free.length)], it = items[k++];
    const b = document.createElement('button'); b.className = 'pr-it in'; b.dataset.s = slot;
    b.innerHTML = `${it.who ? `<small>${esc(byLv(it.who))}</small>` : ''}<span>${esc(byLv(it.t))}</span><i class="pr-ttl"><b></b></i>`;
    const L = { it, b, slot, born: t, done: false }; used[slot] = L; live.push(L);
    b.onclick = () => { if (!over) settle(L, 'tap'); };
    pf.appendChild(b); SFX.mid();
    return true;
  };
  let next = 0;
  const tick = () => {
    if (over || !fit.isConnected) return;
    t = +(t + .1).toFixed(1);
    if (k < N && t >= next) { if (spawn()) next = t + GAP; }
    live.forEach(L => { if (L.done) return; const r = Math.max(0, 1 - (t - L.born) / LIFE); const lb = L.b.querySelector('.pr-ttl b'); if (lb) lb.style.transform = `scaleX(${r})`; if (r <= 0) settle(L, 'gone'); });
    if (bar) { const r = Math.max(0, 1 - t / TOTAL); bar.style.transform = `scaleX(${r})`; barBox.classList.toggle('low', r < .3); }
    if (!over) later(fit, 100, tick);
  };
  const end = () => {
    if (over) return; over = true;
    live.forEach(L => { if (!L.done) { L.done = true; L.b.disabled = true; } });
    for (let q = k; q < N; q++) if (items[q].hit) wrong.push(items[q].tag || 'slip');
    F.say(A.lives ? '끝까지 해냈어요!' : '기회를 다 썼어요');
    later(el, 700, () => keyCard(F, {
      title: byLv(G.key.title),
      points: pickLv(G.key.points).map(p => ({ i: p.i, t: byLv(p.t), miss: !!p.miss && wrong.includes(p.miss) })),
      note: `점수 ${score} / ${N} · 최고 ${A.best} 콤보`, next: G.next || '다음으로',
    }, () => done({ score, max: N, wrong, skipEnd: true })));
  };
  F.say(byLv(G.say) || '');
  startPad(F, byLv(G.title), byLv(G.intro), () => { barBox.hidden = false; tick(); });
}

// 상황 카드 몰아치기: 장면 위에 상황 카드가 한 장씩 나와요. 시간 막대가 줄기 전에 골라요.
// 처음 고른 답으로 점수를 매기고, 정답과 해설을 보여 준 뒤 다음 상황으로 가요. 연속으로 맞히면 연속 표시가 올라가요.
// o = { title, sub, say, skin:'phone'|'call'|'note'|'paper'|'chat', cases:[{ id, tag, who, q, lv, opts:[{ t, ok, why }] }], sec }
// cb({ score, max, wrong, best })
function caseWave(F, o, cb) {
  const fit = F.scene.querySelector('.el-fit') || F.scene;
  const cases = pickLv(o.cases), sec = o.sec || ({ e: 15, m: 12, h: 10 }[lv()] || 12);
  let k = 0, score = 0, combo = 0, best = 0, tok = 0; const wrong = [];
  const box = document.createElement('div'); box.className = 'cw cw-' + (o.skin || 'paper');
  const show = () => {
    const c = cases[k], opts = shuffle(c.opts); let over = false;
    box.innerHTML = `<div class="cw-in" role="group" aria-label="${esc(o.title)}">
      <div class="cw-top"><span>상황 ${k + 1} / ${cases.length}</span><span class="cw-combo">${combo >= 2 ? combo + '연속!' : ''}</span><span>맞힌 수 ${score}</span></div>
      <div class="cw-time" aria-hidden="true"><i></i></div>
      <div class="cw-card">${c.tag ? `<small>${esc(byLv(c.tag))}</small>` : ''}${c.who ? `<b>${esc(byLv(c.who))}</b>` : ''}<p>${esc(byLv(c.q))}</p></div>
      <div class="cw-opts">${opts.map((x, i) => `<button class="cp-role" data-i="${i}">${esc(byLv(x.t))}</button>`).join('')}</div>
      <p class="cw-why" hidden></p><div class="cw-next"></div></div>`;
    F.say(o.say || '시간 막대가 줄기 전에 골라요');
    const bar = box.querySelector('.cw-time i'), me = ++tok, N = sec * 10; let t = 0;
    const tick = () => {
      if (me !== tok || over) return;
      t++; bar.style.transform = `scaleX(${Math.max(0, 1 - t / N)})`; bar.parentNode.classList.toggle('low', t / N > .7);
      if (t >= N) pick(-1); else later(box, 100, tick);
    };
    later(box, 100, tick);
    const pick = i => {
      if (over) return; over = true; tok++;
      const x = opts[i], ok = !!(x && x.ok), right = opts.find(z => z.ok);
      buzz(ok);
      box.querySelectorAll('[data-i]').forEach((b, j) => { b.disabled = true; if (opts[j].ok) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
      if (ok) { score++; combo++; best = Math.max(best, combo); } else { combo = 0; wrong.push(c.id); }
      const w = box.querySelector('.cw-why'); w.hidden = false; w.className = 'cw-why ' + (ok ? 'good' : 'bad');
      w.textContent = ok ? byLv(right.why) : `${x ? (byLv(x.why) || '그건 위험하거나 알맞지 않아요.') : '시간이 지났어요.'} 정답은 "${byLv(right.t)}". ${byLv(right.why)}`;
      F.say(ok ? (combo >= 3 ? combo + '연속 정답!' : '맞아요') : '정답과 까닭을 읽어 봐요', ok);
      const nb = document.createElement('button'); nb.className = 'btn primary'; nb.textContent = k + 1 < cases.length ? '다음 상황' : '정리하기';
      nb.onclick = () => { k++; if (k < cases.length) show(); else { box.remove(); cb({ score, max: cases.length, wrong, best }); } };
      box.querySelector('.cw-next').appendChild(nb); nb.focus({ preventScroll: true });
    };
    box.querySelectorAll('[data-i]').forEach(b => b.onclick = () => pick(+b.dataset.i));
  };
  startPad(F, o.title, o.sub || `상황 ${cases.length}개가 차례로 나와요. 시간 막대가 줄기 전에 골라요.`, () => { fit.appendChild(box); show(); });
}

// 슈팅: 세 줄로 카드가 떨어져요. 아래 발사대(또는 카드)를 눌러 그 줄의 맨 아래 카드를 맞혀요.
// 위험한 카드(hit)는 맞히고, 괜찮은 카드는 바닥까지 내려가게 둬요. 괜찮은 카드를 맞히거나 위험한 카드를 놓치면 기회가 줄어요.
// 오락실 판마다 내 최고 기록. 점수 숫자 하나만 남겨요(로그인했으면 내 계정에, 아니면 이 기기에).
// 키: req-edu-best:<관 id>:<단계 id>:<학교급>. 단계 id를 모르면 판 제목으로 만든 짧은 값을 써요.
function arcadeBest(el, ctx, G, score, max) {
  ctx = ctx || {};
  const g = el.closest && el.closest('.game');
  const hall = (ctx.h && ctx.h.id) || (g && (g.className.match(/play-(\w+)/) || [])[1]) || 'hall';
  // 엔진이 알려 주는 지금 라운드 id 를 먼저 써요 (스테이지 관은 결과가 스테이지마다 새로 쌓여서 순서로는 못 찾아요)
  let stg = ctx.round || (ctx.h && Array.isArray(ctx.h.stages) && Array.isArray(ctx.results) ? (pickLv(ctx.h.stages)[ctx.results.length] || {}).id : '');
  if (!stg) stg = G.id || 't' + [...String(byLv(G.title) || '')].reduce((a, ch) => a * 31 + ch.charCodeAt(0) >>> 0, 7).toString(36);
  const key = `req-edu-best:${hall}:${stg}:${S.level}`;
  const prev = ACC.best.get(key);
  const isNew = prev !== null && score > prev, best = prev === null ? score : Math.max(prev, score);
  if (prev === null || isNew) ACC.best.set(key, score);
  return { best, max, isNew, first: prev === null };
}

// G = { cls, deco, labs:[맞힌 것, 지나간 것], pop, gun(발사대 글자), items:[{ who, t, hit, why, tag, lv }],
//       fall:{e,m,h}(바닥까지 초), gap:{e,m,h}(새 카드 간격 초), title, intro, say, key:{ title, points }, next }
function shooter(el, done, ctx, G) {
  const items = shuffle(pickLv(G.items)), N = items.length, FALL = byLv(G.fall) || 6, GAP = byLv(G.gap) || 1.6;
  let t = 0, k = 0, fin = 0, score = 0, over = false, n1 = 0, n2 = 0, next = 0; const wrong = [], live = [];
  const guns = [0, 1, 2].map(l => `<button type="button" class="sh-gun" data-l="${l}" aria-label="${['왼쪽', '가운데', '오른쪽'][l]} 줄 쏘기 (${l + 1})"><i aria-hidden="true"></i><span>${esc(G.gun || '쏘기')}</span></button>`).join('');
  const F = elFrame(el, `<div class="el-fit sh ${G.cls || ''}">${G.deco || ''}<div class="sh-field" id="sf"><i class="sh-ln" style="left:33.3%"></i><i class="sh-ln" style="left:66.6%"></i></div>
      <div class="sh-guns">${guns}</div>
      <p class="pr-tally sh-tally"><span><b id="s1">0</b> ${esc(G.labs[0])}</span><span><b id="s2">0</b> ${esc(G.labs[1])}</span><span id="sk">0 / ${N}</span>${kbFine() ? '<span class="sh-kbd" aria-hidden="true">키보드: 1·2·3</span>' : ''}</p></div>`);
  const A = arcade(F, { lives: 3 }), sf = el.querySelector('#sf'), fit = el.querySelector('.sh');
  const bar = fit.querySelector('.ar-time i'), barBox = fit.querySelector('.ar-time');
  const TOTAL = (N - 1) * GAP + FALL + .5;
  const settle = (L, how) => {
    if (L.done) return; L.done = true; fin++;
    el.querySelector('#sk').textContent = `${fin} / ${N}`;
    const it = L.it, b = L.b;
    if (how === 'shot' && it.hit) { score++; A.hit(); buzz(true); FX.pop(true, byLv(G.pop) || '명중!'); el.querySelector('#s1').textContent = ++n1; b.className = 'sh-it got'; F.say(byLv(it.why), true); }
    else if (how === 'shot') { wrong.push(it.tag || 'x'); buzz(false); A.miss(); b.className = 'sh-it oops'; F.say(byLv(it.why), false); }
    else if (it.hit) { wrong.push(it.tag || 'slip'); buzz(false); A.miss(); b.className = 'sh-it slip'; F.say('놓쳤어요. ' + byLv(it.why), false); }
    else { score++; el.querySelector('#s2').textContent = ++n2; b.className = 'sh-it pass'; SFX.mid(); }
    // 키보드로 이 카드에 초점을 둔 채 카드가 사라지면 초점이 페이지 맨 위로 가요. 같은 줄 발사대로 옮겨 줘요.
    // disabled 가 되는 순간 초점을 잃는 브라우저(크롬)가 있어서, 끄기 전에 초점이 있었는지 먼저 봐 둬요.
    const hadF = b.contains(document.activeElement);
    b.disabled = true;
    later(b, 650, () => {
      const a = document.activeElement, f = b.contains(a) || (hadF && (!a || a === document.body));
      b.remove();
      if (f) { const g = fit.querySelector(`.sh-gun[data-l="${L.lane}"]`); if (g && !g.disabled) g.focus({ preventScroll: true }); }
    });
    if (!A.lives || fin >= N) end();
  };
  const free = () => [0, 1, 2].filter(l => !live.some(L => !L.done && L.lane === l && (t - L.born) / FALL < .5));
  const spawn = () => {
    const f = free(); if (!f.length) return false;
    const lane = f[Math.floor(Math.random() * f.length)], it = items[k++];
    const b = document.createElement('button'); b.type = 'button'; b.className = 'sh-it in'; b.dataset.l = lane;
    b.innerHTML = `${it.who ? `<small>${esc(byLv(it.who))}</small>` : ''}<span>${esc(byLv(it.t))}</span>`;
    b.style.top = '0%';
    const L = { it, b, lane, born: t, done: false }; live.push(L);
    b.onclick = () => fire(lane);
    sf.appendChild(b);
    return true;
  };
  const fire = lane => {
    if (over || !started) return;
    const g = fit.querySelector(`.sh-gun[data-l="${lane}"]`);
    if (g) { g.classList.remove('kick'); void g.offsetWidth; g.classList.add('kick'); }
    const shot = document.createElement('i'); shot.className = 'sh-shot'; shot.style.left = `${lane * 33.3 + 16.65}%`; sf.appendChild(shot); later(shot, 300, () => shot.remove());
    const tgt = live.filter(L => !L.done && L.lane === lane).sort((a, b) => a.born - b.born)[0];
    if (tgt) settle(tgt, 'shot'); else { A.soft(); SFX.mid(); }
  };
  fit.querySelectorAll('.sh-gun').forEach(g => g.onclick = () => fire(+g.dataset.l));
  // 1·2·3, A·S·D(한글 입력 중이면 ㅁ·ㄴ·ㅇ 자리), ←·↓(또는 ↑)·→ 가 왼쪽·가운데·오른쪽 줄이에요. Enter·Space 는 버튼 자체 동작 그대로예요.
  const KEYS = { ArrowLeft: 0, ArrowUp: 1, ArrowDown: 1, ArrowRight: 2, KeyA: 0, KeyS: 1, KeyD: 2 };
  const laneOf = e => { const n = keyNum(e); if (n >= 1 && n <= 3) return n - 1; if (KEYS[e.key] !== undefined) return KEYS[e.key]; if (KEYS[e.code] !== undefined) return KEYS[e.code]; const c = { a: 0, s: 1, d: 2 }[String(e.key).toLowerCase()]; return c === undefined ? -1 : c; };
  const keysOff = arKeys(el, e => { if (over || !started) return; const l = laneOf(e); if (l < 0) return; e.preventDefault(); fire(l); });
  let started = false;
  const tick = () => {
    if (over || !fit.isConnected) { if (!fit.isConnected) keysOff(); return; }
    t = +(t + .1).toFixed(1);
    if (k < N && t >= next) { if (spawn()) next = t + GAP; }
    live.forEach(L => { if (L.done) return; const p = (t - L.born) / FALL; L.b.style.top = `${Math.min(1, p) * 74}%`; if (p >= 1) settle(L, 'floor'); });
    if (bar) { const r = Math.max(0, 1 - t / TOTAL); bar.style.transform = `scaleX(${r})`; barBox.classList.toggle('low', r < .3); }
    if (!over) later(fit, 100, tick);
  };
  const end = () => {
    if (over) return; over = true; keysOff();
    live.forEach(L => { if (!L.done) { L.done = true; L.b.disabled = true; } });
    for (let q = k; q < N; q++) if (items[q].hit) wrong.push(items[q].tag || 'slip');
    fit.querySelectorAll('.sh-gun').forEach(g => { g.disabled = true; });
    const rec = arcadeBest(el, ctx, G, score, N);
    F.say(rec.isNew ? '새 기록이에요!' + (A.lives ? ' 끝까지 지켜 냈어요!' : '') : A.lives ? '끝까지 지켜 냈어요!' : '기회를 다 썼어요', rec.isNew || undefined);
    if (rec.isNew) SFX.good();
    later(el, 700, () => keyCard(F, {
      title: byLv(G.key.title),
      points: pickLv(G.key.points).map(p => ({ i: p.i, t: byLv(p.t), miss: !!p.miss && wrong.includes(p.miss) })),
      note: `점수 ${score} / ${N} · 최고 콤보 x${A.best}`, best: rec, next: G.next || '다음으로',
    }, () => done({ score, max: N, wrong, skipEnd: true })));
  };
  F.say(byLv(G.say) || '');
  startPad(F, byLv(G.title), byLv(G.intro), () => { started = true; barBox.hidden = false; tick(); });
}

// 타이밍: 시간 줄 위로 표시가 지나가요. 줄은 구간(흔들림, 멈춤처럼)으로 나뉘어 있어요.
// 알맞은 때(구간)에 알맞은 행동 단추를 차례대로 눌러요. 때가 틀리거나 행동이 틀리면 기회가 줄고, 줄 끝까지 못 마치면 그 상황은 놓쳐요.
// G = { cls, title, intro, say, rounds:[{ lv, tag, who, q, sec:{e,m,h}, segs:[{ id, a, b, t, tone:'go'|'stop'|'calm' }],
//         acts:[{ id, t, why }], steps:[{ act, seg:[구간 id], ok, when }], late }], key:{ title, points }, next }
// 점수는 바르게 해낸 단계 수예요.
function timeRush(el, done, ctx, G) {
  const rounds = pickLv(G.rounds), max = rounds.reduce((a, r) => a + r.steps.length, 0);
  let ri = 0, score = 0, over = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit tm ${G.cls || ''}">${G.deco || ''}<div class="tm-in">
      <p class="tm-no" id="tno"></p><div class="tm-q"><small id="twho"></small><p id="tq"></p></div>
      <div class="tm-track" id="ttr" aria-hidden="true"></div>
      <p class="tm-now" id="tnow" aria-live="polite" aria-atomic="true"></p>
      <p class="tm-steps" id="tst"></p>
      <div class="tm-acts" id="tac"></div></div></div>`);
  const A = arcade(F, { lives: 3 }), fit = el.querySelector('.tm'), KB = kbFine();
  const SC = G.scene ? G.scene(fit) : null;
  const $ = s => el.querySelector(s);
  let R = null, p = 0, k = 0, tok = 0, lock = false, kbAt = false;
  const segAt = x => R.segs.find(s => x >= s.a && x < s.b) || R.segs[R.segs.length - 1];
  const paintSteps = () => { $('#tst').innerHTML = R.steps.map((s, j) => `<i class="${j < k ? 'on' : j === k ? 'now' : ''}"></i>`).join('') + `<span>할 일 ${k} / ${R.steps.length}</span>`; };
  const finishRound = msg => {
    tok++; lock = true; kbAt = $('#tac').contains(document.activeElement);
    $('#tac').querySelectorAll('button').forEach(b => { b.disabled = true; });
    if (msg) F.say(msg.t, msg.ok);
    if (!A.lives) return later(el, 900, end);
    later(el, 1500, () => { ri++; ri < rounds.length ? play() : end(); });
  };
  const press = id => {
    if (over || lock || !R) return;
    const st = R.steps[k], act = R.acts.find(a => a.id === id), seg = segAt(p);
    const b = $(`#tac [data-a="${id}"]`);
    if (st && id === st.act && st.seg.includes(seg.id)) {
      score++; k++; A.hit(); buzz(true); FX.pop(true, byLv(G.pop) || '딱 맞아요!');
      if (b) { b.classList.remove('miss'); b.classList.add('right'); later(b, 500, () => b.classList.remove('right')); }
      paintSteps(); if (SC) SC.step(k, id);
      if (k >= R.steps.length) return finishRound({ t: byLv(st.ok), ok: true });
      F.say(byLv(st.ok), true);
      return;
    }
    wrong.push(R.tag || 'x'); buzz(false); A.miss();
    if (b) { b.classList.add('miss'); later(b, 500, () => b.classList.remove('miss')); }
    const why = st && id === st.act ? byLv(st.when) : byLv(act && act.why) || byLv(st && st.when);
    if (!A.lives) return finishRound({ t: why, ok: false });
    F.say(why, false);
    lock = true; later(el, 450, () => { lock = false; });
  };
  const play = () => {
    R = rounds[ri]; p = 0; k = 0; lock = false; const me = ++tok, SEC = byLv(R.sec) || 8;
    $('#tno').textContent = `상황 ${ri + 1} / ${rounds.length}`;
    $('#twho').textContent = byLv(R.who) || '';
    $('#tq').textContent = byLv(R.q);
    $('#ttr').innerHTML = R.segs.map(s => `<span class="tm-seg ${s.tone || 'calm'}" style="left:${s.a * 100}%;width:${(s.b - s.a) * 100}%"><b>${esc(byLv(s.t))}</b></span>`).join('') + '<i class="tm-mark" id="tmk"></i>';
    $('#tac').innerHTML = shuffle(R.acts).map((a, j) => `<button type="button" class="tm-act" data-a="${esc(a.id)}"${KB && j < 9 ? ` aria-keyshortcuts="${j + 1}"` : ''}>${KB && j < 9 ? `<em aria-hidden="true">${j + 1}</em>` : ''}${esc(byLv(a.t))}</button>`).join('');
    $('#tac').querySelectorAll('[data-a]').forEach(b => b.onclick = () => press(b.dataset.a));
    // 앞 상황에서 행동 버튼에 초점이 있었다면(키보드 사용) 새 버튼 첫 칸으로 옮겨요. 버튼이 바뀌며 초점을 잃지 않게요.
    if (kbAt) { kbAt = false; const f = $('#tac [data-a]'); if (f) f.focus({ preventScroll: true }); }
    paintSteps(); F.say(byLv(G.say) || '알맞은 때에 알맞은 행동을 눌러요'); if (SC) SC.start(R);
    // #tnow 는 화면 읽기 프로그램이 읽는 곳이라, 구간이 바뀔 때만 글자를 바꿔요(매 틱마다 바꾸지 않아요).
    const mk = $('#tmk'), now = $('#tnow'); now.dataset.s = ''; now.textContent = ''; now.className = 'tm-now';
    const tick = () => {
      if (me !== tok || over || !fit.isConnected) { if (!fit.isConnected) keysOff(); return; }
      p = Math.min(1, p + .1 / SEC);
      mk.style.left = `${p * 100}%`; if (SC) SC.tick(p, segAt(p));
      const s = segAt(p); if (now.dataset.s !== s.id) { now.dataset.s = s.id; now.textContent = `지금: ${byLv(s.t)}`; now.className = `tm-now ${s.tone || 'calm'}`; }
      if (p >= 1) { for (let j = k; j < R.steps.length; j++) wrong.push(R.tag || 'late'); A.miss(); buzz(false); return finishRound({ t: byLv(R.late) || '때를 놓쳤어요. 다음 상황에서 다시 해 봐요', ok: false }); }
      later(fit, 100, tick);
    };
    later(fit, 100, tick);
  };
  // 숫자 1..N 은 N번째 행동 버튼을 누른 것과 같아요(클릭과 같은 press). 버튼에 초점이 있을 때 Enter·Space 는 그대로 그 버튼이에요.
  const keysOff = arKeys(el, e => { const n = keyNum(e); if (!n || over || !R) return; const b = $('#tac').querySelectorAll('[data-a]')[n - 1]; if (!b) return; e.preventDefault(); if (!lock && !b.disabled) press(b.dataset.a); });
  const end = () => {
    if (over) return; over = true; tok++; keysOff();
    for (let q = ri + 1; q < rounds.length; q++) rounds[q].steps.forEach(() => wrong.push(rounds[q].tag || 'late'));
    const rec = arcadeBest(el, ctx, G, score, max);
    F.say(rec.isNew ? '새 기록이에요!' + (A.lives ? ' 모든 상황을 마쳤어요!' : '') : A.lives ? '모든 상황을 마쳤어요!' : '기회를 다 썼어요', rec.isNew || undefined);
    if (rec.isNew) SFX.good();
    later(el, 700, () => keyCard(F, {
      title: byLv(G.key.title),
      points: pickLv(G.key.points).map(q => ({ i: q.i, t: byLv(q.t), miss: !!q.miss && wrong.includes(q.miss) })),
      note: `점수 ${score} / ${max} · 최고 콤보 x${A.best}`, best: rec, next: G.next || '다음으로',
    }, () => done({ score, max, wrong, skipEnd: true })));
  };
  startPad(F, byLv(G.title), byLv(G.intro), play);
}
