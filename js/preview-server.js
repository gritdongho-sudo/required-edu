// PREVIEW ONLY - never merge. 이 브라우저 안에서만 도는 가짜 서버예요. 진짜 서버로는 아무것도 보내지 않아요.
(() => {
  CONFIG.API_BASE = 'https://preview.invalid';
  const K = 'preview.server', mem = {};
  const get = () => { try { return JSON.parse(localStorage.getItem(K)) || mem.d; } catch (e) { return mem.d; } };
  const put = d => { mem.d = d; try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {} };
  const iso = (t = Date.now()) => new Date(t).toISOString(), rnd = () => 'pv' + [...crypto.getRandomValues(new Uint8Array(20))].map(x => (x % 36).toString(36)).join('');
  const CODE = 'ABC234', TPW = 'preview123';
  const fake = (sid, name, n, d) => ({ id: +sid, sid, name, pass: '-', must: false, rev: 1, state: { done: Object.fromEntries(['violence', 'rights', 'cyber', 'drug', 'cpr'].slice(0, n).map(k => [k, { ts: 1 }])) }, created_at: iso(Date.now() - d * 864e5), updated_at: iso(Date.now() - (d - 1) * 864e5) });
  if (!get()) put({ stu: [fake('10102', '이가상', 3, 5), fake('10103', '박예시', 1, 3)], tok: {}, sub: [], n: 1 });
  const J = (o, st) => new Response(JSON.stringify(o), { status: st || 200, headers: { 'content-type': 'application/json' } }), bad = (st, code, error, x) => J({ ok: false, code, error, ...x }, st);
  const until = () => ACC.yearEnd().toISOString();
  const view = s => ({ ok: true, school: '가상중학교', teacher: '김가상', code: CODE, sid: s.sid, name: s.name, until: until(), must_change: s.must, rev: s.rev, state: s.state });
  const real = window.fetch.bind(window);
  window.__off = false;
  window.fetch = async (u, o = {}) => {
    u = String(u); if (!u.startsWith(CONFIG.API_BASE)) return real(u, o);
    await new Promise(r => setTimeout(r, 250));
    if (window.__off) throw new Error('offline');
    const p = u.slice(CONFIG.API_BASE.length), m = o.method || 'GET', b = o.body ? JSON.parse(o.body) : {}, tk = String((o.headers || {}).Authorization || '').slice(7), d = get();
    if (p === '/api') return J({ ok: true, student: true, keep: 'year' });
    const login = s => { const t = rnd(); d.tok[t] = s.sid; put(d); return J({ ...view(s), token: t, expires: until() }); };
    if (p === '/api/student/signup' || p === '/api/student/login') {
      if (b.code !== CODE) return p.endsWith('signup') ? bad(404, 'no_code', `선생님 코드를 찾지 못했어요. 이 미리보기의 코드는 ${CODE} 예요.`) : bad(401, 'bad_login', '선생님 코드, 학번, 비밀번호 가운데 맞지 않는 것이 있어요.');
      const s = d.stu.find(x => x.sid === b.sid);
      if (p.endsWith('login')) return s && s.pass === b.pass ? login(s) : bad(401, 'bad_login', '선생님 코드, 학번, 비밀번호 가운데 맞지 않는 것이 있어요.');
      if (s) return bad(409, 'taken', '이 학번은 이미 가입돼 있어요. 로그인해 주세요. 내가 가입한 적이 없다면 선생님께 말해 주세요.');
      const n = { id: +b.sid, sid: b.sid, name: b.name, pass: b.pass, must: false, rev: 0, state: {}, created_at: iso(), updated_at: iso() }; d.stu.push(n); return login(n);
    }
    if (p.startsWith('/api/student/')) {
      const s = d.stu.find(x => x.sid === d.tok[tk]); if (!s) return bad(401, 'no_login', '다시 로그인해 주세요.');
      if (p.endsWith('/state') && m === 'GET') return J(view(s));
      if (p.endsWith('/state')) { if (b.rev !== s.rev) return bad(409, 'conflict', '', { rev: s.rev, state: s.state }); s.state = b.state; s.rev++; s.updated_at = iso(); put(d); return J({ ok: true, rev: s.rev }); }
      if (p.endsWith('/logout')) { delete d.tok[tk]; put(d); return J({ ok: true }); }
      if (b.pass !== s.pass) return bad(403, 'bad_password', '비밀번호가 맞지 않아요.');
      if (p.endsWith('/password')) { s.pass = b.next; s.must = false; for (const k in d.tok) if (d.tok[k] === s.sid && k !== tk) delete d.tok[k]; put(d); return J({ ok: true }); }
      if (p.endsWith('/account')) { d.stu = d.stu.filter(x => x !== s); delete d.tok[tk]; put(d); return J({ ok: true }); }
    }
    if (p === '/api/submit') { if (b.code !== CODE) return bad(404, 'no_code', `이 미리보기의 코드는 ${CODE} 예요.`); d.sub.unshift({ id: d.n++, sid: b.sid, name: b.name, gender: b.gender, level: b.level, halls: b.halls, created_at: iso(), until: until() }); put(d); return J({ ok: true, school: '가상중학교', teacher: '김가상', count: b.halls.length }); }
    if (p === '/api/teacher/login') return b.code === CODE && b.password === TPW ? J({ ok: true, token: 'teacher', expires: iso(Date.now() + 36e5), school: '가상중학교', teacher: '김가상', code: CODE }) : bad(401, 'bad_login', `이 미리보기의 코드는 ${CODE}, 비밀번호는 ${TPW} 예요.`);
    if (p === '/api/teacher/rows') { if (m === 'DELETE') { d.sub = b.all ? [] : d.sub.filter(x => !b.ids.includes(x.id)); put(d); } return J({ ok: true, rows: d.sub }); }
    if (p === '/api/teacher/students') { if (m === 'DELETE') { d.stu = d.stu.filter(x => !b.ids.includes(x.id)); put(d); return J({ ok: true, deleted: 1 }); } return J({ ok: true, students: d.stu.slice().sort((x, y) => x.sid.localeCompare(y.sid)).map(x => ({ id: x.id, sid: x.sid, name: x.name, done_n: Object.keys(x.state.done || {}).length, must_change: x.must, created_at: x.created_at, updated_at: x.updated_at })) }); }
    if (p === '/api/teacher/students/reset') { const s = d.stu.find(x => x.id === b.id); s.pass = b.pass; s.must = true; for (const k in d.tok) if (d.tok[k] === s.sid) delete d.tok[k]; put(d); return J({ ok: true }); }
    return bad(400, 'preview', '미리보기에서는 이 기능을 쓸 수 없어요.');
  };
  // 위쪽 안내 띠와 시험용 단추
  addEventListener('DOMContentLoaded', () => {
    const st = document.createElement('style');
    st.textContent = '.pvb{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;padding:8px 16px;background:#1f1b4d;color:#fff;font:500 14px/1.5 Pretendard,sans-serif}.pvb span{flex:1 1 260px}.pvb button{min-height:36px;padding:4px 12px;border:1px solid #fff;border-radius:8px;background:none;color:#fff;font:inherit;font-weight:700;cursor:pointer}@media print{.pvb{display:none}}';
    document.head.appendChild(st);
    const el = document.createElement('div'); el.className = 'pvb no-print';
    el.innerHTML = `<span><b>미리보기</b> 가짜 서버라 진짜로 저장되거나 보내지지 않아요. 선생님 코드 <b>${CODE}</b>, 선생님 비밀번호 <b>${TPW}</b></span><button type="button" data-p="stu">연습 학생으로 들어가기</button><button type="button" data-p="tch">연습 선생님으로 들어가기</button><button type="button" data-p="hall">체험관 하나 마친 셈 치기</button><button type="button" data-p="dev">다른 기기에서 여는 셈 치기</button>`;
    document.body.prepend(el);
    el.querySelector('[data-p=dev]').onclick = async () => {
      if (ACC.on()) await ACC.push();
      const keep = get(); try { localStorage.clear(); sessionStorage.clear(); } catch (e) {} put(keep);
      history.replaceState(null, '', location.pathname + location.search); location.reload();
    };
    const role = r => { const g = (() => { try { return JSON.parse(localStorage.getItem('reqedu.v1')) || {}; } catch (e) { return {}; } })(); g.role = r; localStorage.setItem('reqedu.v1', JSON.stringify(g)); };
    const go = h => { history.replaceState(null, '', location.pathname + location.search + (h ? '#' + h : '')); location.reload(); };
    // 비밀번호 없이 가짜 서버의 연습 학생으로 들어가요
    el.querySelector('[data-p=stu]').onclick = () => {
      const d = get(); let s = d.stu.find(x => x.sid === '10101'); if (!s) { s = fake('10101', '홍가상', 0, 1); s.rev = 0; d.stu.push(s); }
      const t = rnd(); d.tok[t] = '10101'; put(d); const v = view(s);
      sessionStorage.setItem('reqedu.acct', JSON.stringify({ ...v, token: t, expires: until(), keep: false, must: s.must, dirty: false, seen: Date.now(), at: Date.now() }));
      role('student'); go('');
    };
    el.querySelector('[data-p=tch]').onclick = () => { sessionStorage.setItem('reqedu.teacher', JSON.stringify({ token: 'teacher', expires: iso(Date.now() + 36e5), school: '가상중학교', teacher: '김가상', code: CODE })); role('teacher'); go('records'); };
    el.querySelector('[data-p=hall]').onclick = () => {
      const h = halls().find(x => !S.done[x.id]); if (!h) return;
      const n = new Date(), q = {}; for (const x of h.quest.filter(fits)) q[x.id] = { at: +n, xp: 40, results: [{ id: 'r', score: 4, max: 4 }] };
      S.quest = Object.assign({}, S.quest, { [h.id]: { lv: S.level, at: +n, parts: q, state: {} } });
      S.done[h.id] = { ts: +n, at: n.toLocaleDateString('ko-KR'), day: `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`, level: S.level, score: 16, max: 16, stars: 3, ending: 'S', xp: 160, wrong: [], reflect: '미리보기용으로 넣은 생각 정리예요. 친구가 힘들 때 먼저 말을 걸겠다고 생각했다.', quest: 4 };
      save(); if (!S.role) S.role = 'student'; location.hash = 'hall-' + h.id; if (location.hash === '#hall-' + h.id) route();
    };
  });
})();
