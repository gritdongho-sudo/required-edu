// 학생 계정: 처음 한 번 가입하면 어느 기기에서든 진행 기록이 이어져요. 서버(worker/)가 학생 가입을 알 때만 화면에 나와요.
//
// 기기에 두는 것
//   가입하지 않은 학생: localStorage 'reqedu.v1' (예전과 같아요)
//   로그인한 학생: 'reqedu.acct' 한 칸에 로그인 표와 진행 기록. '이 기기는 나만 써요'를 고르면 localStorage,
//     고르지 않으면 sessionStorage 에만 둬서 탭을 닫으면 사라져요. 그래서 학교 컴퓨터에서 두 학생 기록이 섞이지 않아요.
// 비밀번호는 이 기기에서 PBKDF2 로 바꾼 값만 서버로 가요. 비밀번호 원문은 저장하지도 보내지도 않아요.
// 두 기기에서 따로 했을 때: 서버가 번호(rev)로 알아채고 409 와 서버 기록을 주면, 여기서 합친 뒤 다시 저장해요(mergeState).
const ACC = (() => {
  const GKEY = 'reqedu.v1', AKEY = 'reqedu.acct', VKEY = 'reqedu.srv', HKEY = 'reqedu.had';
  const DEV = ['role', 'vid', 'vk', 'tlv', 'llv', 'skip']; // 사람이 아니라 기기에 딸린 값
  const IDENT = ['sid', 'name', 'tcode'];                   // 계정에서 오는 값
  const IDLE = 60 * 60000;
  const read = (st, k) => { try { return JSON.parse(st.getItem(k)); } catch (e) { return null; } };
  const write = (st, k, v) => { try { st.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const drop = (st, k) => { try { st.removeItem(k); } catch (e) {} };
  const LS = () => window.localStorage, SS = () => window.sessionStorage;
  const pick = (o, ks) => { const r = {}; for (const k of ks) if (o && o[k] !== undefined) r[k] = o[k]; return r; };
  const omit = (o, ks) => { const r = {}; for (const k in o) if (!ks.includes(k)) r[k] = o[k]; return r; };
  const obj = v => (v && typeof v === 'object' && !Array.isArray(v) ? v : {});

  // ---- 학년도 끝(2월 말) ---- 서버의 yearEnd 와 같은 계산이에요(한국 시각).
  function yearEnd(d) {
    const k = new Date((d || new Date()).getTime() + 9 * 3600000), y = k.getUTCMonth() >= 2 ? k.getUTCFullYear() + 1 : k.getUTCFullYear();
    return new Date(Date.UTC(y, 2, 1) - 9 * 3600000);
  }
  const lastDay = until => { const k = new Date(new Date(until || yearEnd()).getTime() + 9 * 3600000 - 1000); return `${k.getUTCFullYear()}년 ${k.getUTCMonth() + 1}월 ${k.getUTCDate()}일`; };

  // ---- 두 기록 합치기 ---- r: 서버, l: 이 기기. 관마다 더 나중 것을 남기고, '처음부터 다시'(rs)보다 앞선 기록은 버려요.
  function mergeState(r, l) {
    r = obj(r); l = obj(l);
    const rs = {}, R = obj(r.rs), L = obj(l.rs);
    for (const k of new Set([...Object.keys(R), ...Object.keys(L)])) rs[k] = Math.max(+R[k] || 0, +L[k] || 0);
    const all = rs['*'] || 0, ids = (a, b) => new Set([...Object.keys(obj(a)), ...Object.keys(obj(b))]);
    const out = { level: l.level || r.level, done: {}, quest: {}, drafts: {} };
    const dt = x => +x.ts || Date.parse(x.day || '') || 0;
    for (const id of ids(r.done, l.done)) {
      const c = [obj(l.done)[id], obj(r.done)[id]].filter(x => x && typeof x === 'object' && dt(x) >= all);
      if (c.length) out.done[id] = c.reduce((a, b) => (dt(b) > dt(a) ? b : a));
    }
    const qt = q => Math.max(+q.at || 0, ...Object.values(obj(q.parts)).map(p => +(p && p.at) || 0));
    for (const id of ids(r.quest, l.quest)) {
      const lim = Math.max(all, rs[id] || 0);
      const c = [obj(l.quest)[id], obj(r.quest)[id]].filter(q => q && typeof q === 'object' && qt(q) >= lim).sort((a, b) => qt(b) - qt(a));
      if (!c.length) continue;
      const [a, b] = c, parts = {};
      for (const q of b && b.lv === a.lv ? [b, a] : [a]) for (const [k, p] of Object.entries(obj(q.parts))) if (p && (+p.at || 0) >= lim && (!parts[k] || (+p.at || 0) >= (+parts[k].at || 0))) parts[k] = p;
      out.quest[id] = { lv: a.lv, at: a.at, parts, state: Object.assign({}, b && b.lv === a.lv ? b.state : {}, a.state) };
    }
    for (const id of ids(r.drafts, l.drafts)) { const x = obj(l.drafts)[id] || (out.done[id] ? '' : obj(r.drafts)[id]); if (x) out.drafts[id] = x; }
    out.sent = Object.assign({}, r.sent, l.sent);
    const g = l.gender || r.gender; if (g) out.gender = g;
    out.best = Object.assign({}, r.best); for (const [k, v] of Object.entries(obj(l.best))) out.best[k] = Math.max(+v || 0, +out.best[k] || 0);
    if (Object.keys(rs).length) out.rs = rs;
    return out;
  }

  // ---- 기기 저장 ----
  let a = null;       // 로그인한 계정
  let note = '';      // 다음 화면에 한 번 보여 줄 말
  let last = '';      // 막 로그인한 비밀번호 값(임시 비밀번호를 바로 바꿀 때만, 메모리에만)
  const area = x => (x.keep ? LS() : SS());
  const persist = () => { if (a) write(area(a), AKEY, a); };
  const guest = { get: () => obj(read(LS(), GKEY)), set: d => write(LS(), GKEY, d) };
  const ident = () => (a ? { sid: a.sid, name: a.name, tcode: a.code } : {});
  const store = {
    // 복사본을 줘요: S 를 고친 것이 a.state 에 바로 비치면 바뀐 것을 알아채지 못해요.
    get() { const g = guest.get(); return a ? Object.assign(pick(g, DEV), JSON.parse(JSON.stringify(a.state)), ident()) : g; },
    set(d) {
      if (!a) { guest.set(d); return; }
      const g = guest.get(), g2 = Object.assign(omit(g, DEV), pick(d, DEV));
      if (JSON.stringify(g) !== JSON.stringify(g2)) guest.set(g2);
      const st = omit(d, [...DEV, ...IDENT]), t = JSON.stringify(st);
      a.seen = Date.now();
      if (t === JSON.stringify(a.state)) { persist(); return; }
      const quick = JSON.stringify([st.done, st.quest, st.rs]) !== JSON.stringify([a.state.done, a.state.quest, a.state.rs]);
      a.state = JSON.parse(t); a.dirty = true; persist();
      plan(quick ? 800 : 8000);
    },
  };
  const loadS = () => { S = Object.assign({ level: CONFIG.DEFAULT_LEVEL || 'm', done: {}, name: '' }, store.get()); };
  function clear() { if (timer) clearTimeout(timer); timer = null; drop(LS(), AKEY); drop(SS(), AKEY); a = null; last = ''; stat = ''; }

  // ---- 서버에 저장 ----
  let timer = null, busy = false, stat = ''; // stat: '' 저장됨, 'wait' 저장하는 중, 'off' 못 함, 'dead' 다시 로그인
  const plan = ms => { if (!a || a.dead) { paint(); return; } if (timer) clearTimeout(timer); timer = setTimeout(() => push(), ms); if (stat !== 'off') stat = 'wait'; paint(); };
  async function push(o) {
    if (timer) { clearTimeout(timer); timer = null; }
    if (!a || a.dead || !a.dirty) return !!a && !a.dirty;
    if (busy) { plan(1000); return false; }
    busy = true; stat = 'wait'; paint();
    const me = a;
    try {
      for (let i = 0; i < 4; i++) {
        const snap = JSON.stringify(me.state);
        const r = await REC.api('PUT', '/api/student/state', { rev: me.rev, state: me.state }, me.token, o);
        if (a !== me) return false; // 그 사이에 로그아웃했어요
        if (r.ok) { me.rev = r.data.rev; if (JSON.stringify(me.state) === snap) { me.dirty = false; me.at = Date.now(); stat = ''; persist(); return true; } persist(); continue; }
        if (r.status === 409 && r.body) { me.state = mergeState(r.body.state, me.state); me.rev = r.body.rev; persist(); loadS(); redraw(); continue; }
        if (r.status === 401) { me.dead = true; stat = 'dead'; persist(); return false; }
        stat = 'off'; timer = setTimeout(() => push(), 30000); return false;
      }
      timer = setTimeout(() => push(), 3000); return false;
    } finally { busy = false; paint(); }
  }
  async function pull() {
    if (!a || a.dead || busy) return;
    const me = a, r = await REC.api('GET', '/api/student/state', undefined, me.token);
    if (a !== me || busy) return;
    if (r.status === 401) { me.dead = true; stat = 'dead'; persist(); paint(); redraw(); return; }
    if (!r.ok) { if (r.net) { stat = me.dirty ? 'off' : stat; paint(); } return; }
    me.must = !!r.data.must_change; me.name = r.data.name; me.until = r.data.until;
    if (r.data.rev !== me.rev) { me.state = me.dirty ? mergeState(r.data.state, me.state) : obj(r.data.state); me.rev = r.data.rev; persist(); loadS(); redraw(); }
    if (me.dirty) push();
  }
  // 다른 기기 기록이 들어왔을 때 다시 그려도 되는 화면만 다시 그려요(체험 중인 화면은 건드리지 않아요).
  const redraw = () => { if (['hub', 'me'].includes(document.body.dataset.scr)) { const y = window.scrollY; route(); window.scrollTo(0, y); } };

  // ---- 서버가 학생 가입을 아는지 ---- 예전 서버면 가입 화면을 숨기고, 안내도 30일 그대로 보여요.
  let srv = obj(read(LS(), VKEY));
  const can = () => REC.on() && !!srv.student;
  const keepYear = () => (srv.known ? srv.keep === 'year' : true);
  async function check() {
    if (!REC.on()) return;
    const r = await REC.api('GET', '/api');
    if (!r.ok) return;
    const n = { known: true, student: !!r.data.student, keep: r.data.keep || '' }, was = JSON.stringify(srv);
    srv = n; write(LS(), VKEY, n);
    if (was === JSON.stringify(n)) return;
    foot();
    const typing = [...document.querySelectorAll('#app input,#app textarea')].some(x => x === document.activeElement || (x.type !== 'radio' && x.type !== 'checkbox' && x.type !== 'file' && !x.readOnly && x.value !== x.defaultValue));
    if (!typing && ['hub', 'teacher', 'records', 'cert', 'lesson'].includes(document.body.dataset.scr)) route();
  }

  // ---- 비밀번호 ---- 선생님 코드와 학번을 소금으로 써서, 같은 비밀번호라도 학생마다 다른 값이 돼요.
  async function stretch(code, sid, pw) {
    if (!(window.crypto && crypto.subtle)) throw new Error('subtle');
    const e = new TextEncoder(), key = await crypto.subtle.importKey('raw', e.encode(pw), 'PBKDF2', false, ['deriveBits']);
    const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode(`reqedu-student:${code}:${sid}`), iterations: 200000 }, key, 256);
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  function pwProblem(pw, sid) {
    if (pw.length < 6) return '비밀번호는 6자 이상으로 정해 주세요.';
    if (pw === sid || /^(.)\1+$/.test(pw) || '01234567890'.includes(pw) || '09876543210'.includes(pw) || (sid && pw.includes(sid))) return '다른 사람이 쉽게 맞힐 수 있어요. 학번이나 이어진 숫자는 쓰지 않아요.';
    return '';
  }
  const NOKDF = '이 브라우저에서는 로그인할 수 없어요. 크롬, 웨일, 사파리 같은 브라우저를 새 버전으로 열어 주세요.';

  // ---- 로그인한 뒤 ----
  function enter(d, keep, pass) {
    const old = a && a.dead && a.code === d.code && a.sid === d.sid ? a : null;
    drop(LS(), AKEY); drop(SS(), AKEY);
    a = { token: d.token, expires: d.expires, keep: !!keep, school: d.school, teacher: d.teacher, code: d.code, sid: d.sid, name: d.name, until: d.until, must: !!d.must_change, rev: d.rev, state: obj(d.state), dirty: false, seen: Date.now(), at: Date.now() };
    if (old && old.dirty) { a.state = mergeState(a.state, old.state); a.dirty = true; }
    last = pass; stat = ''; write(LS(), HKEY, 1); persist(); loadS(); foot();
    if (a.dirty) plan(300);
  }
  // 로그인 전에 이 기기에서 한 기록. 다른 학번이 적혀 있으면 남의 기록이라 묻지 않아요.
  function carry() {
    const g = guest.get(), done = Object.keys(obj(g.done)).filter(k => g.done[k]), part = Object.entries(obj(g.quest)).filter(([k, q]) => !obj(g.done)[k] && q && Object.keys(obj(q.parts)).length).map(x => x[0]);
    if (!a || !(done.length || part.length) || (g.sid && g.sid !== a.sid)) return null;
    return { g, done, part };
  }
  const GBEST = 'req-edu-best:';
  function guestBests(wipe) {
    const o = {};
    try { for (const k of Object.keys(localStorage)) if (k.startsWith(GBEST)) { o[k] = +localStorage.getItem(k) || 0; if (wipe) localStorage.removeItem(k); } } catch (e) {}
    return o;
  }
  function takeGuest(c) {
    const st = Object.assign(omit(c.g, [...DEV, ...IDENT]), { best: guestBests(true) });
    a.state = mergeState(a.state, st); a.dirty = true;
    guest.set(pick(c.g, DEV)); persist(); loadS(); plan(300);
  }
  // 오락실 최고 점수: 로그인했으면 계정에, 아니면 예전처럼 이 기기에
  const best = {
    get: k => { if (a) { const v = obj(S.best)[k]; return v === undefined ? null : +v; } try { const v = localStorage.getItem(k); return v !== null && v !== '' && !isNaN(+v) ? +v : null; } catch (e) { return null; } },
    set: (k, v) => { if (a) { S.best = obj(S.best); S.best[k] = v; save(); return; } try { localStorage.setItem(k, String(v)); } catch (e) {} },
    all: () => (a ? obj(S.best) : guestBests()),
  };

  async function logout(msg) {
    if (!a) return;
    const go = () => { const t = a && !a.dead && a.token; clear(); note = msg || '로그아웃했어요. 이 기기에는 내 기록이 남지 않아요.'; loadS(); foot(); roleUI(); if (t) REC.api('POST', '/api/student/logout', undefined, t); toJoin(); };
    if (a.dirty && !a.dead) await push();
    if (a && a.dirty) confirmBox('아직 서버에 저장하지 못한 기록이 있어요. 지금 로그아웃하면 그 기록은 사라져요. 그래도 로그아웃할까요?', go, '로그아웃');
    else go();
  }
  const toJoin = () => { if (location.hash === '#join') route(); else location.hash = 'join'; };

  // ---- 화면 ----
  const where = () => (a ? '내 계정에 저장돼서 다른 기기에서도 이어져요.' : '이 기기에 저장돼요.');
  const STAT = { '': ['✓', '저장됨'], wait: ['…', '저장하는 중'], off: ['!', '저장 못 함'], dead: ['!', '다시 로그인'] };
  function paint() {
    foot();
    const el = document.getElementById('acct'); if (!el) return;
    const show = document.body.dataset.role === 'student' && can();
    el.hidden = !show; if (!show) return;
    if (!a) { el.href = '#join'; el.className = 'top-link acct'; el.innerHTML = '로그인'; el.setAttribute('aria-label', '가입하거나 로그인하기'); return; }
    const [i, t] = STAT[stat];
    el.href = a.dead ? '#join' : '#me'; el.className = 'top-link acct' + (stat === 'off' || stat === 'dead' ? ' bad' : '');
    el.innerHTML = `<b>${esc(a.name)}</b><i aria-hidden="true">${i}</i><span class="tl-x">${t}</span>`;
    el.setAttribute('aria-label', `${a.name} 학생, ${t}. 내 계정 열기`);
    const m = document.getElementById('mstat'); if (m) m.innerHTML = statLine();
  }
  const statLine = () => stat === 'off' ? '<b>! 저장 못 함</b> 인터넷이 끊긴 것 같아요. 다시 이어지면 저절로 저장해요. 그때까지 이 창을 닫지 않아요.'
    : stat === 'dead' ? '<b>! 로그인이 끝났어요</b> 다시 로그인하면 이어져요.'
    : stat === 'wait' ? '<b>… 저장하는 중</b>' : `<b>✓ 모두 저장됨</b>${a && a.at ? ` ${new Date(a.at).toLocaleTimeString('ko-KR', { hour: 'numeric', minute: '2-digit' })}` : ''}`;
  function foot() {
    const el = document.getElementById('footp'); if (!el) return;
    const sent = REC.on() ? (keepYear() ? `선생님께 보낸 기록${can() ? '과 가입한 계정' : ''}은 학년이 끝나는 2월 말까지 서버에 보관돼요.` : '선생님 코드로 보낸 기록만 30일 동안 서버에 보관돼요.') : '';
    el.textContent = `체험 속 이름, 학교, 가게, 기관은 모두 학습용 가상 정보예요. 진행 기록은 ${a && document.body.dataset.role === 'student' ? '내 계정에' : '이 기기에'} 저장${sent ? `되고, ${sent}` : '돼요.'}`;
  }
  // 허브 맨 위 한 줄
  function bar() {
    if (!can()) return '';
    if (!a) return `<p class="acc-bar"><span>지금은 이 기기에만 기록이 남아요. 가입하면 다른 기기에서도 이어져요.</span><a class="btn small" href="#join">가입하기 · 로그인</a></p>`;
    return `<p class="acc-bar in"><span><b>${esc(a.sid)} ${esc(a.name)}</b> <span id="mstat">${statLine()}</span></span><span class="acc-bb"><a class="btn small ghost" href="#me">내 계정</a><button type="button" class="btn small" data-out>${a.dead ? '다시 로그인' : '로그아웃'}</button></span></p>`;
  }
  const bindBar = root => { const b = root.querySelector('[data-out]'); if (b) b.onclick = () => (a && a.dead ? toJoin() : logout()); };

  function privacy() {
    return `<details class="rec-privacy"><summary>개인정보 안내 · 만 14세 미만 학생은 꼭 읽어요</summary><ul>
      <li><b>저장하는 것</b> 학번, 이름, 알아볼 수 없게 바꾼 비밀번호, 학교급, 진행 기록(마친 체험관, 스테이지 결과, 점수, 생각 정리와 쓰던 글). 선생님께 기록을 보낼 때 고른 성별도 함께 남아요.</li>
      <li><b>쓰는 곳</b> 어느 기기에서든 하던 체험을 이어서 하고, 선생님께 이수 기록을 보내는 데만 써요.</li>
      <li><b>볼 수 있는 사람</b> 선생님은 학번, 이름, 가입한 날, 마지막으로 저장한 때, 마친 체험관 수만 봐요. 점수와 생각 정리는 내가 ‘선생님께 보내기’를 눌러야 보여요. 서버를 관리하는 사람은 고장을 고칠 때 저장된 기록에 닿을 수 있어요.</li>
      <li><b>보관 기간</b> 학년이 끝나는 ${lastDay()}까지예요. 그 뒤에는 계정과 기록이 함께 지워지고, 새 학년에는 새 학번으로 다시 가입해요.</li>
      <li><b>만 14세 미만</b> 학교에서 보호자 동의를 받은 학생만 가입해요. 동의했는지 모르겠으면 가입하기 전에 선생님께 물어봐요.</li>
      <li><b>가입하지 않아도 돼요</b> ‘가입 없이 하기’를 누르면 이 기기에만 기록이 남고, 이수 코드로 선생님께 낼 수 있어요.</li>
      <li><b>지우고 싶을 때</b> ‘내 계정’에서 언제든 계정과 기록을 지울 수 있어요.</li>
    </ul></details>`;
  }
  const say = (el, t, k) => { el.textContent = t; el.className = 'rec-msg' + (k ? ' ' + k : ''); };
  const scr = k => { document.getElementById('helpbar').hidden = true; document.body.dataset.scr = k; };
  const pwField = (id, label, ac, ph) => `<label>${label}<input id="${id}" type="password"${ph ? ` placeholder="${ph}"` : ''} maxlength="64" autocomplete="${ac}" autocapitalize="off" spellcheck="false"></label>`;
  const seePw = (root, ids) => { const b = root.querySelector('#jsee'); if (b) b.onclick = () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? '비밀번호 숨기기' : '비밀번호 보기'; ids.forEach(i => { const x = root.querySelector('#' + i); if (x) x.type = on ? 'text' : 'password'; }); }; };

  let mode = '';
  function join(app) {
    if (a && !a.dead) { location.hash = ''; return; }
    if (!can()) { location.hash = ''; return; }
    scr('join');
    const dead = a && a.dead, g = guest.get(), has = Object.keys(obj(g.done)).length || Object.values(obj(g.quest)).some(q => q && Object.keys(obj(q.parts)).length);
    if (dead) mode = 'in'; else if (!mode) mode = read(LS(), HKEY) ? 'in' : 'up';
    const v = dead ? { c: a.code, s: a.sid } : { c: g.tcode || '', s: g.sid || '', n: g.name || '' };
    const msg = note; note = '';
    app.innerHTML = `<section class="acc-page">
      <h1>${dead ? '다시 로그인해 주세요' : '내 기록을 이어 가요'}</h1>
      <p class="acc-lead">${dead ? `${esc(a.sid)} ${esc(a.name)} 학생의 로그인이 끝났어요. 다시 로그인하면 하던 곳부터 이어져요.` : `처음 한 번만 가입하면 학교 컴퓨터, 태블릿, 휴대폰 어디서든 배지와 생각 정리가 이어져요.${has ? ' 이 기기에서 이미 한 기록도 옮길 수 있어요.' : ''}`}</p>
      ${msg ? `<p class="rec-msg ok acc-note" role="status">${esc(msg)}</p>` : ''}
      <form class="acc-card" id="jf" novalidate>
        ${dead ? '' : `<div class="seg acc-seg" role="radiogroup" aria-label="가입 또는 로그인"><button type="button" role="radio" data-jm="up">처음이에요</button><button type="button" role="radio" data-jm="in">가입했어요</button></div>`}
        <div class="rec-form acc-form">
          <label>선생님 코드<input id="jc" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="6자리" value="${esc(v.c || '')}"${dead ? ' readonly' : ''}></label>
          <label>학번<input id="js" maxlength="5" autocomplete="username" inputmode="numeric" pattern="[0-9]*" placeholder="10101 = 1학년 1반 1번" value="${esc(v.s || '')}"${dead ? ' readonly' : ''}></label>
          <label data-up class="acc-w">이름<input id="jn" maxlength="20" autocomplete="off" placeholder="내 이름" value="${esc(v.n || '')}"></label>
          ${pwField('jp', '비밀번호', 'current-password')}
          <label data-up>비밀번호 한 번 더<input id="jp2" type="password" maxlength="64" autocomplete="new-password"></label>
        </div>
        <div class="acc-opt"><label class="acc-chk"><input type="checkbox" id="jk"${dead && a.keep ? ' checked' : ''}><span>이 기기는 나만 써요. 로그인을 유지할게요.<small>학교 컴퓨터라면 고르지 않아요. 창을 닫으면 로그아웃돼요.</small></span></label>
          <button type="button" class="acc-link" id="jsee" aria-pressed="false">비밀번호 보기</button></div>
        <p class="rec-msg" id="jm" role="status"></p>
        <button class="btn primary big acc-go" id="jb"></button>
        <p class="hint" data-in>비밀번호를 잊었다면 선생님께 말해요. 선생님이 새 비밀번호를 정해 줄 수 있고, 기록은 그대로 남아요.</p>
        <div data-up><p class="hint">다른 사이트에서 쓰는 비밀번호는 쓰지 않아요. 학번, 이름, 진행 기록이 ${lastDay()}까지 서버에 저장돼요. 만 14세 미만이면 보호자 동의를 받은 뒤 가입해요.</p>${privacy()}</div>
      </form>
      <p class="acc-skip">${dead ? '<button type="button" class="btn ghost" id="jskip">다른 사람이에요</button>' : '<button type="button" class="btn ghost" id="jskip">가입 없이 하기</button><span class="hint">기록이 이 기기에만 남아요. 나중에 가입해도 돼요.</span>'}</p>
    </section>`;
    const $ = q => app.querySelector(q), m = $('#jm');
    const setMode = k => {
      mode = k;
      app.querySelectorAll('[data-jm]').forEach(b => { const on = b.dataset.jm === k; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
      app.querySelectorAll('[data-up]').forEach(x => x.hidden = k !== 'up'); app.querySelectorAll('[data-in]').forEach(x => x.hidden = k !== 'in');
      $('#jf').dataset.mode = k; $('#jp').placeholder = k === 'up' ? '6자 이상' : '';
      $('#jp').autocomplete = k === 'up' ? 'new-password' : 'current-password';
      $('#jb').textContent = k === 'up' ? '가입하고 시작하기' : '로그인하고 이어하기'; say(m, '');
    };
    setMode(mode);
    app.querySelectorAll('[data-jm]').forEach(b => b.onclick = () => setMode(b.dataset.jm));
    $('#jc').oninput = e => { const x = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6); if (x !== e.target.value) e.target.value = x; };
    $('#js').oninput = e => { const x = e.target.value.replace(/\D/g, '').slice(0, 5); if (x !== e.target.value) e.target.value = x; };
    seePw(app, ['jp', 'jp2']);
    $('#jskip').onclick = () => {
      if (dead) { const go = () => { clear(); loadS(); foot(); note = ''; mode = 'in'; route(); }; a.dirty ? confirmBox(`${a.sid} ${a.name} 학생의 저장하지 못한 기록이 이 기기에서 지워져요. 계속할까요?`, go) : go(); return; }
      S.skip = 1; save(); if (location.hash === '#join') location.hash = ''; else route();
    };
    $('#jf').onsubmit = async e => {
      e.preventDefault();
      const code = $('#jc').value.trim(), sid = $('#js').value.trim(), name = $('#jn').value.trim(), pw = $('#jp').value, up = mode === 'up', keep = $('#jk').checked;
      const bad = (t, f) => { say(m, t, 'err'); $(f).focus(); };
      if (code.length !== 6) return bad('선생님 코드 6자리를 써 주세요. 선생님이 알려 준 코드예요.', '#jc');
      const sp = REC.sidProblem(sid); if (sp) return bad(sp, '#js');
      if (up && !name) return bad('이름을 써 주세요.', '#jn');
      if (!pw) return bad('비밀번호를 써 주세요.', '#jp');
      if (up) { const p = pwProblem(pw, sid); if (p) return bad(p, '#jp'); if (pw !== $('#jp2').value) return bad('비밀번호 두 칸이 서로 달라요. 다시 써 주세요.', '#jp2'); }
      const b = $('#jb'); b.disabled = true; say(m, up ? '가입하는 중이에요…' : '로그인하는 중이에요…');
      let pass; try { pass = await stretch(code, sid, pw); } catch (x) { b.disabled = false; say(m, NOKDF, 'err'); return; }
      const r = await REC.api('POST', up ? '/api/student/signup' : '/api/student/login', up ? { code, sid, name, pass, keep } : { code, sid, pass, keep });
      b.disabled = false;
      if (!r.ok) { say(m, r.error, 'err'); if (r.code === 'bad_login') $('#jp').select(); return; }
      if (!r.data.token) { say(m, '서버 응답이 이상해요. 잠시 뒤 다시 해 주세요.', 'err'); return; }
      enter(r.data, keep, pass); mode = '';
      S.role = 'student'; save(); roleUI();
      after(app);
    };
  }
  // 로그인한 바로 뒤: 임시 비밀번호면 새로 정하기 -> 이 기기 기록 옮기기 -> 체험관 목록
  function after(app) {
    if (a.must) return must(app);
    const c = carry(); if (c) return adopt(app, c);
    if (location.hash && location.hash !== '#') location.hash = ''; else route();
  }
  function adopt(app, c) {
    scr('join');
    const nm = id => esc(((HALLS.find(h => h.id === id) || {}).title) || id);
    app.innerHTML = `<section class="acc-page"><h1>이 기기에서 한 기록이 있어요</h1>
      <p class="acc-lead">로그인하기 전에 이 기기에서 체험한 기록이에요. ${esc(a.name)} 학생이 한 것이면 내 계정으로 옮겨요.</p>
      <div class="acc-card"><ul class="acc-list">${c.done.length ? `<li><b>마친 체험관 ${c.done.length}개</b> ${c.done.map(nm).join(', ')}</li>` : ''}${c.part.length ? `<li><b>하던 체험관 ${c.part.length}개</b> ${c.part.map(nm).join(', ')}</li>` : ''}</ul>
      <div class="acc-two"><button type="button" class="btn primary" id="ay">내 기록이에요. 옮길게요</button><button type="button" class="btn ghost" id="an">내 기록이 아니에요</button></div>
      <p class="hint">내 기록이 아니면 그대로 두고, 내 계정에는 섞이지 않아요.</p></div></section>`;
    const go = () => { if (location.hash && location.hash !== '#') location.hash = ''; else route(); };
    app.querySelector('#ay').onclick = () => { takeGuest(c); go(); };
    app.querySelector('#an').onclick = go;
    window.scrollTo(0, 0); app.querySelector('#ay').focus({ preventScroll: true });
  }
  // 새 비밀번호 정하기. ask: 지금 비밀번호도 물어볼지
  function pwForm(ask, label) {
    return `<form id="pf" novalidate><div class="rec-form acc-form">${ask ? pwField('pn', '지금 비밀번호', 'current-password') : ''}${pwField('p1', '새 비밀번호', 'new-password', '6자 이상')}${pwField('p2', '새 비밀번호 한 번 더', 'new-password')}</div>
      <p class="rec-msg" id="pm" role="status"></p><div class="row-end"><button class="btn primary" id="pb">${label}</button></div></form>`;
  }
  function bindPw(app, ask, done) {
    const $ = q => app.querySelector(q), m = $('#pm');
    $('#pf').onsubmit = async e => {
      e.preventDefault();
      const p1 = $('#p1').value;
      if (ask && !$('#pn').value) { say(m, '지금 비밀번호를 써 주세요.', 'err'); $('#pn').focus(); return; }
      const p = pwProblem(p1, a.sid); if (p) { say(m, p, 'err'); $('#p1').focus(); return; }
      if (p1 !== $('#p2').value) { say(m, '새 비밀번호 두 칸이 서로 달라요.', 'err'); $('#p2').focus(); return; }
      $('#pb').disabled = true; say(m, '바꾸는 중이에요…');
      let r; try { r = await REC.api('POST', '/api/student/password', { pass: ask ? await stretch(a.code, a.sid, $('#pn').value) : last, next: await stretch(a.code, a.sid, p1) }, a.token); } catch (x) { r = { error: NOKDF }; }
      $('#pb').disabled = false;
      if (!r.ok) { say(m, r.error, 'err'); return; }
      a.must = false; last = ''; persist(); done();
    };
  }
  function must(app) {
    scr('join');
    app.innerHTML = `<section class="acc-page"><h1>새 비밀번호를 정해요</h1><p class="acc-lead">선생님이 임시 비밀번호를 만들어 줬어요. 나만 아는 비밀번호로 바꾸면 하던 곳부터 이어져요.</p><div class="acc-card">${pwForm(!last, '바꾸고 이어하기')}</div></section>`;
    bindPw(app, !last, () => after(app)); window.scrollTo(0, 0);
  }
  function me(app) {
    if (!a) { location.hash = can() ? 'join' : ''; return; }
    scr('me');
    const n = Object.keys(obj(S.done)).length;
    app.innerHTML = `<section class="acc-page"><h1>내 계정</h1>
      <div class="acc-card"><dl class="acc-dl"><div><dt>학번과 이름</dt><dd>${esc(a.sid)} ${esc(a.name)}</dd></div><div><dt>선생님</dt><dd>${esc(a.school)} ${esc(a.teacher)} 선생님 <small>${esc(a.code)}</small></dd></div><div><dt>마친 체험관</dt><dd>${n}개</dd></div><div><dt>보관</dt><dd>${lastDay(a.until)}까지</dd></div></dl>
        <p class="acc-stat" id="mstat" role="status">${statLine()}</p>
        <div class="acc-two"><a class="btn primary" href="#">체험관 목록으로</a><button type="button" class="btn" data-out>로그아웃</button></div>
        <p class="hint">${a.keep ? '이 기기에서는 로그인이 유지돼요.' : '이 창을 닫으면 로그아웃돼요.'} 여럿이 쓰는 기기에서는 다 하고 꼭 로그아웃해요.</p></div>
      <details class="en-more"><summary><span class="en-sum-t">비밀번호 바꾸기</span></summary><div class="en-in">${pwForm(true, '바꾸기')}</div></details>
      <details class="en-more"><summary><span class="en-sum-t">계정과 기록 지우기</span></summary><form class="en-in" id="df" novalidate><p>서버에 있는 내 계정, 배지, 진행 기록, 생각 정리가 모두 지워지고 되돌릴 수 없어요. 이미 선생님께 보낸 기록은 선생님이 지워요.</p><div class="rec-form acc-form">${pwField('dp', '비밀번호', 'current-password')}</div><p class="rec-msg" id="dm" role="status"></p><div class="row-end"><button class="btn rec-del" id="db">계정과 기록 지우기</button></div></form></details>
      ${privacy()}</section>`;
    bindBar(app);
    bindPw(app, true, () => { app.querySelector('#pf').reset(); say(app.querySelector('#pm'), '비밀번호를 바꿨어요. 다른 기기에서는 다시 로그인해야 해요.', 'ok'); });
    app.querySelector('#df').onsubmit = async e => {
      e.preventDefault(); const m = app.querySelector('#dm'), pw = app.querySelector('#dp').value;
      if (!pw) { say(m, '비밀번호를 써 주세요.', 'err'); app.querySelector('#dp').focus(); return; }
      confirmBox('계정과 기록을 모두 지울까요? 되돌릴 수 없어요.', async () => {
        say(m, '지우는 중이에요…');
        let r; try { r = await REC.api('DELETE', '/api/student/account', { pass: await stretch(a.code, a.sid, pw) }, a.token); } catch (x) { r = { error: NOKDF }; }
        if (!r.ok) { say(m, r.error, 'err'); return; }
        clear(); drop(LS(), HKEY); note = '계정과 기록을 지웠어요.'; loadS(); foot(); roleUI(); toJoin();
      });
    };
  }

  // ---- 선생님: 임시 비밀번호 ----
  const tempPw = () => { const c = 'abcdefghjkmnpqrstuvwxyz23456789', b = crypto.getRandomValues(new Uint8Array(6)); return [...b].map(x => c[x % c.length]).join(''); };

  // ---- 시작 ---- app.js 가 S 를 만들기 전에 불러요.
  (function boot() {
    a = read(SS(), AKEY) || read(LS(), AKEY);
    if (!a || !a.token || !a.sid) { a = null; return; }
    if (a.until && a.until <= new Date().toISOString()) { clear(); note = '학년이 끝나서 지난 계정과 기록은 지워졌어요. 새 학번으로 다시 가입해요.'; return; }
    if (!a.keep && Date.now() - (a.seen || 0) > IDLE) { const o = a; clear(); note = '한 시간 넘게 쓰지 않아서 로그아웃했어요.'; if (o.dirty && !o.dead) lateSave(o); return; }
    if (a.dead) stat = 'dead';
  })();
  // 오래 쉬어서 로그아웃하는 학생의 남은 기록을 화면에 보이지 않게 마저 저장해요.
  async function lateSave(o) { await 0; let r = await REC.api('PUT', '/api/student/state', { rev: o.rev, state: o.state }, o.token); if (r.status === 409 && r.body) r = await REC.api('PUT', '/api/student/state', { rev: r.body.rev, state: mergeState(r.body.state, o.state) }, o.token); }
  function start() {
    foot(); paint(); check(); pull();
    const leave = () => { if (a && a.dirty && !a.dead) push({ keepalive: true }); };
    let hid = 0;
    addEventListener('pagehide', leave);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') { hid = Date.now(); leave(); return; }
      if (!a || !hid) return;
      if (!a.keep && Date.now() - hid > IDLE) { logout('한 시간 넘게 쓰지 않아서 로그아웃했어요.'); return; }
      if (Date.now() - hid > 30000) pull();
    });
    addEventListener('online', () => push());
    addEventListener('beforeunload', e => { if (a && a.dirty && !a.keep && stat === 'off') { e.preventDefault(); e.returnValue = ''; } });
  }

  return { store, on: () => !!a, dead: () => !!(a && a.dead), must: () => !!(a && a.must && !a.dead), can, keepYear, lastDay, yearEnd, mergeState, best, ident, where, bar, bindBar, join, me, mustScreen: must, logout, paint, start, push, pull, check, stretch, tempPw, hasNote: () => !!note, state: () => a, /* PREVIEW ONLY */ pv: (x, role, h) => { clear(); note = ''; mode = ''; a = x || null; persist(); loadS(); S.role = role; if (!role) { delete S.role; delete S.skip; S.done = {}; S.quest = {}; } save(); try { history.replaceState(null, '', location.pathname + location.search + (h ? '#' + h : '')); } catch (e) { location.hash = h || ''; } foot(); roleUI(); paint(); route(); window.scrollTo(0, 0); } };
})();
