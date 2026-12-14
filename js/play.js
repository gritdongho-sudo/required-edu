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
    ${propFoot(kind)}<div class="kc-foot"><p class="kc-score">${esc(o.note || '')}</p></div></div>`;
  F.st.appendChild(k); SFX.card();
  nextBtn(k.querySelector('.kc-foot'), o.next, onNext);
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
  const F = elFrame(el, `<div class="el-fit dc-stage" style="--dbg:${D.bg || '#e0f2fe'}">
      <div class="dc-scene"><div class="dc-who"><span class="dc-fig" id="fg"></span><b id="wh"></b></div>
        <div class="dc-bub"><small id="sn"></small><p id="tx"></p></div></div>
      <div class="dc-side">
        <div class="dc-ms">${D.meters.map(m => `<div class="dc-m" data-m="${m.id}" style="--mc:${m.color}"><span>${esc(m.label)}</span><i><b></b></i><em>50</em><s aria-hidden="true"></s></div>`).join('')}</div>
        <div class="dc-chs" id="cs" role="group" aria-label="나의 선택"></div>
        <div class="dc-res" id="rs" hidden></div>
      </div>
    </div>`, `<span class="gb-count" id="ct">결정 1 / ${N}</span>`);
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
    el.querySelector('#fg').innerHTML = person(n.c || '#64748b', n.item || '');
    el.querySelector('#wh').textContent = byLv(n.who);
    el.querySelector('#sn').textContent = `장면 ${step + 1}`;
    el.querySelector('#tx').textContent = byLv(n.text);
    el.querySelector('#ct').textContent = `결정 ${step + 1} / ${N}`;
    const rs = el.querySelector('#rs'), cs = el.querySelector('#cs');
    rs.hidden = true; cs.hidden = false; F.act.innerHTML = '';
    F.say(step === 0 ? '정답 맞히기가 아니에요. 나라면 어떻게 할지 골라요' : '이번엔 어떻게 할까요?');
    cs.innerHTML = shuffle(n.choices).map((c, i) => `<button class="dc-ch" data-k="${n.choices.indexOf(c)}"><i aria-hidden="true">${'ABC'[i]}</i>${esc(byLv(c.t))}</button>`).join('');
    const bub = el.querySelector('.dc-bub'); bub.classList.remove('in'); void bub.offsetWidth; bub.classList.add('in');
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
    const avg = Math.round(D.meters.reduce((a, m) => a + val[m.id], 0) / D.meters.length);
    const e = D.endings.find(x => avg >= x.min) || D.endings[D.endings.length - 1];
    keyCard(F, {
      title: `${e.grade} 결말: ${byLv(e.title)}`,
      extra: `<p class="dc-end">${esc(byLv(e.text))}</p><p class="dc-sum">${D.meters.map(m => `${esc(m.label)} ${val[m.id]}`).join(' · ')}</p>`,
      points: D.points.map(p => ({ i: p.i, t: byLv(p.t) })),
      note: `점수 ${score} / ${N * 2} · 다시 하면 다른 결말도 볼 수 있어요`, next: '생각 정리로',
    }, () => done({ score, max: N * 2, wrong, grade: e.grade, title: byLv(e.title), skipEnd: true }));
  };
  paint(); show();
}

// 게임 머리띠: 하트, 콤보, 시간 막대. 하트는 아래 막대 왼쪽에, 시간 막대는 무대 위쪽에 붙어요.
function arcade(F, o = {}) {
  const max = o.lives || 3; let lives = max, combo = 0, best = 0, tok = 0;
  F.left.innerHTML = `<span class="ar-hearts" role="img" aria-label="남은 하트 ${max}개">${'<i></i>'.repeat(max)}</span><span class="ar-combo" aria-live="polite"></span>`;
  const fit = F.scene.querySelector('.el-fit') || F.scene;
  const bar = document.createElement('div'); bar.className = 'ar-time'; bar.hidden = true; bar.innerHTML = '<i></i>'; fit.appendChild(bar);
  const hs = F.left.querySelector('.ar-hearts'), cb = F.left.querySelector('.ar-combo'), bi = bar.querySelector('i');
  const api = {
    get lives() { return lives; }, get best() { return best; },
    hit() {
      combo++; best = Math.max(best, combo);
      cb.textContent = combo >= 3 ? `${combo} 콤보!` : '';
      if (combo >= 3) { cb.classList.remove('pop'); void cb.offsetWidth; cb.classList.add('pop'); }
      return combo;
    },
    soft() { combo = 0; cb.textContent = ''; },
    miss() {
      api.soft(); lives = Math.max(0, lives - 1);
      hs.querySelectorAll('i').forEach((h, k) => h.classList.toggle('lost', k >= lives));
      hs.setAttribute('aria-label', `남은 하트 ${lives}개`);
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
  p.innerHTML = `<div><b>${esc(title)}</b><p>${esc(sub)}</p><button class="btn primary big">시작!</button></div>`;
  fit.appendChild(p);
  const b = p.querySelector('button'); b.focus({ preventScroll: true });
  b.onclick = () => {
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

// 돋보기 찾기: 그림이나 종이 속에서 단서를 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄고, 시간 막대가 다 줄면 끝나요.
// H = { scene(그림이나 종이. 안에 .hu-spot 버튼을 넣어도 돼요), spots:[{id,x,y,w,h,label}](그림 위 투명 버튼, %), targets:{id:{n,t}}, decoys:{id:'까닭'},
//       sec:{e,m,h}, title, intro, say, next, note }
function hunt(el, done, ctx, H) {
  const ids = Object.keys(H.targets), found = new Set(), tried = new Set(); let over = false;
  const F = elFrame(el, `<div class="el-fit hu${H.cls ? ' ' + H.cls : ''}">
      <div class="hu-pic">${H.scene}${(H.spots || []).map(s => `<button class="hu-spot hu-hit" data-id="${s.id}" style="left:${s.x}%;top:${s.y}%;width:${s.w}%;height:${s.h}%" aria-label="${esc(s.label)}"></button>`).join('')}</div>
      <div class="hu-note"><p class="hu-nt"><b>${esc(H.noteTitle || '수사 노트')}</b><span><i id="hn">0</i> / ${ids.length}</span></p>
        <ol id="hl"><li class="empty">찾으면 여기에 적혀요</li></ol><button class="hu-give" id="hg">더 못 찾겠어요</button></div>
    </div>`);
  const A = arcade(F, { lives: H.lives || 3 });
  const list = el.querySelector('#hl'), cnt = el.querySelector('#hn');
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
      found.add(id); b.classList.add('found'); buzz(true); FX.pop(true, '단서!');
      const c = A.hit(); cnt.textContent = found.size;
      note(`<b>${esc(t.n)}</b> ${esc(byLv(t.t))}`, 'ok');
      F.say(c >= 3 ? `${c}연속 발견!` : `단서 발견! ${found.size} / ${ids.length}`, true);
      if (found.size === ids.length) finish();
      return;
    }
    if (tried.has(id)) return;
    tried.add(id); b.classList.add('nope'); buzz(false); FX.pop(false);
    note(`<b>괜찮은 곳</b> ${esc(byLv(H.decoys[id] || '여기는 문제가 없어요'))}`, 'no');
    F.say('여기는 괜찮은 곳이에요. 하트가 하나 줄었어요', false);
    if (A.miss() <= 0) finish('하트를 모두 썼어요. 놓친 곳을 확인해 봐요');
  };
  el.querySelectorAll('.hu-spot').forEach(b => b.onclick = () => tap(b));
  el.querySelector('#hg').onclick = () => finish('찾지 못한 곳을 함께 확인해요');
  F.say(byLv(H.say) || '수상한 곳을 찾아 눌러요');
  startPad(F, byLv(H.title), byLv(H.intro), () => A.timer(byLv(H.sec) || 75, () => finish('시간이 다 됐어요. 놓친 곳을 확인해 봐요')));
}
