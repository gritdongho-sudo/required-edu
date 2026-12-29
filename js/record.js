// 이수 기록: 학생은 기기에 남은 체험 결과로 "이수 코드"나 파일을 만들고, 선생님은 #records(교사 대시보드)에서 여러 학생 기록을 한 표로 모아요.
// config.js 의 API_BASE 가 비어 있으면 모든 처리는 브라우저 안에서만 해요. 어떤 서버나 외부 서비스로도 보내지 않아요.
// API_BASE 에 주소가 있으면, 학생이 '선생님께 보내기'를 누를 때만 그 서버로 기록을 보내고(학번, 이름, 성별, 학교급, 체험관 기록),
// 선생님은 등록한 선생님 코드와 비밀번호로 로그인해 받은 기록을 봐요. 로그인 표는 이 탭(sessionStorage)에만 두고 탭을 닫으면 사라져요.
// 서버 약속(API)은 worker/src/index.js 와 같아요: /api/submit, /api/teacher/register, login, rows, csv, account, logout, students.
// 학생 가입과 이어하기(/api/student/...)는 js/account.js 에 있어요. 로그인한 학생도 '선생님께 보내기'를 눌러야 선생님이 생각 정리를 봐요.
//
// 이수 코드 모양: EDU1:<본문>.<확인값>
//   본문   = 기록 JSON 을 UTF-8 로 바꾼 뒤 base64 로 적은 것
//   확인값 = 본문으로 계산한 짧은 값(FNV-1a 32비트, 36진수 6자리)
// 확인값은 복사하다 글자가 빠지거나 바뀐 것을 알아채기 위한 것일 뿐, 보안 장치가 아니에요.
// 누구나 다시 계산할 수 있으니 위조를 막지 못해요. 기록이 맞는지는 선생님이 수업에서 본 것과 함께 확인해요.
//
// 기록 JSON: { v: 1, s: 학번, n: 이름, d: 만든 날(YYYY-MM-DD), h: [[관id, 학교급, 완료일, 점수, 만점, 별, 생각 정리, 체험 결과 요약(fx)], ...] }
// fx(체험 결과 요약)는 'b2;eA;w=lock.fake' 처럼 짧은 글이에요: b 가장 잘한 스테이지(0~3), e 결정의 순간 결과(S/A/B/C), w 틀린 문제가 있던 라운드(최대 4개).
// 특기사항 초안을 학생마다 다르게 만드는 데만 써요. fx 가 없는 예전 코드도 그대로 읽어요.
const REC = (() => {
  const PFX = 'EDU1:';
  // 띄어쓰기를 빼고 비교해요("죽고싶다"도 잡히게). '자살'처럼 예방을 말하는 글에도 나오는 낱말은 인용만 빼고 선생님이 직접 읽게 해요.
  const RISK = ['죽고싶', '죽을래', '죽을까', '죽고말', '자해', '자살', '극단적선택', '사라지고싶', '없어지고싶', '살기싫', '살고싶지않', '죽어버리', '목숨을끊'];
  const b64e = s => btoa(unescape(encodeURIComponent(s)));
  const b64d = b => decodeURIComponent(escape(atob(b)));
  const check = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36).padStart(6, '0').slice(-6); };
  const pad = n => String(n).padStart(2, '0');
  const today = () => { const t = new Date(); return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`; };
  const dayOf = d => { if (d.day) return d.day; const m = String(d.at || '').match(/(\d{4})\D+(\d{1,2})\D+(\d{1,2})/); return m ? `${m[1]}-${pad(m[2])}-${pad(m[3])}` : ''; };
  const hallOf = id => HALLS.find(h => h.id === id);
  const topicOf = id => (hallOf(id) || {}).topic || id;
  const shortTopic = id => topicOf(id).replace(/\s*\([^)]*\)/g, '').trim();
  const lvName = k => (typeof LEVELS !== 'undefined' && LEVELS[k] ? LEVELS[k].name : k || '');
  const order = id => { const k = HALLS.findIndex(h => h.id === id); return k < 0 ? 99 : k; };
  // 오래된 브라우저가 \p{...} 를 몰라도 파일 전체가 멈추지 않게 RegExp 로 만들어요.
  const EMOJI = (() => { try { return new RegExp('[\\p{Extended_Pictographic}\\u{1F3FB}-\\u{1F3FF}\\u200D\\uFE0F]', 'gu'); } catch (e) { return /[\uD83C-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27BF\u200D\uFE0F]/g; } })();
  const risky = t => { const x = String(t).replace(/\s+/g, ''); return RISK.some(w => x.includes(w)); };
  const FXRE = /^[a-z0-9;=._-]{0,80}$/i;
  const fxOk = v => (typeof v === 'string' && FXRE.test(v) ? v : '');
  const hnum = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h; };

  // 체험 결과 요약(fx): 학생 기기의 S.done(틀린 라운드, 결정의 순간 결과)과 S.quest(스테이지별 정답률)로 만들어요.
  function fxOf(id) {
    const d = S.done && S.done[id]; if (!d) return '';
    const out = [], H = hallOf(id), lv = d.level || S.level, qd = S.quest && S.quest[id];
    if (H && Array.isArray(H.quest) && qd && qd.lv === lv && qd.parts) {
      const Q = H.quest.filter(q => !q.lv || q.lv.includes(lv)), ps = Q.map(q => qd.parts[q.id]);
      if (Q.length && ps.every(p => p && Array.isArray(p.results))) {
        let b = 0, top = -1;
        ps.forEach((p, k) => { const a = p.results.reduce((x, r) => x + (+r.score || 0), 0), m = p.results.reduce((x, r) => x + (+r.max || 0), 0), v = m ? a / m : 1; if (v >= top - 1e-9) { top = v; b = k; } }); // 같으면 뒤 스테이지
        out.push('b' + Math.min(b, 3));
      }
    }
    if (/^[SABC]$/.test(d.ending || '')) out.push('e' + d.ending);
    if (Array.isArray(d.wrong)) {
      const w = [];
      for (const t of d.wrong) {
        const x = String(t); if (!x.startsWith(id + '-')) continue;
        const r = x.slice(id.length + 1).split('-')[0];
        if (/^[a-z0-9_]{1,16}$/i.test(r) && !w.includes(r)) w.push(r);
        if (w.length >= 4) break;
      }
      out.push('w=' + w.join('.'));
    }
    let f = out.join(';');
    while (f.length > 80) f = f.replace(/\.[^.;=]*$/, '');
    return fxOk(f);
  }
  // fx 글을 나눠요. 모르는 칸은 null 이에요(예전 기록이나 서버가 fx 를 버린 경우).
  function fxParse(f) {
    const o = { b: null, e: null, w: null };
    for (const p of fxOk(f).split(';')) {
      if (/^b[0-3]$/.test(p)) o.b = +p[1];
      else if (/^e[SABC]$/.test(p)) o.e = p[1];
      else if (p.startsWith('w=')) o.w = p.slice(2).split('.').filter(Boolean);
    }
    return o;
  }

  // 학생 기기의 진행 기록(S.done)에서 기록을 만들어요. ids 를 주면 그 관만 넣어요.
  function build(sid, name, ids) {
    const list = (ids || Object.keys(S.done || {})).filter(id => S.done[id]).sort((a, b) => order(a) - order(b));
    return { v: 1, s: String(sid).trim(), n: String(name).trim(), d: today(), h: list.map(id => { const x = S.done[id]; return [id, x.level || S.level, dayOf(x), +x.score || 0, +x.max || 0, +x.stars || 0, String(x.reflect || ''), fxOf(id)]; }) };
  }
  const encode = rec => { const body = b64e(JSON.stringify(rec)); return `${PFX}${body}.${check(body)}`; };
  function decode(raw) {
    const t = String(raw || '').replace(/\s+/g, '');
    if (!t) return { ok: false, why: '빈 줄' };
    if (!t.startsWith(PFX)) return { ok: false, why: '이수 코드가 아니에요 (EDU1: 로 시작해야 해요)' };
    const k = t.lastIndexOf('.');
    if (k < 0) return { ok: false, why: '코드 끝부분이 잘렸어요' };
    const body = t.slice(PFX.length, k), sum = t.slice(k + 1);
    if (check(body) !== sum) return { ok: false, why: '확인값이 맞지 않아요. 복사하다 빠지거나 바뀐 글자가 있어요' };
    let r; try { r = JSON.parse(b64d(body)); } catch (e) { return { ok: false, why: '코드를 읽지 못했어요' }; }
    if (!r || r.v !== 1 || typeof r.s !== 'string' || typeof r.n !== 'string' || !Array.isArray(r.h)) return { ok: false, why: '기록 모양이 맞지 않아요' };
    if (!r.s || !r.n) return { ok: false, why: '학번이나 이름이 비어 있어요' };
    const halls = {};
    for (const x of r.h) {
      if (!Array.isArray(x) || typeof x[0] !== 'string' || !hallOf(x[0])) continue;
      halls[x[0]] = { lv: String(x[1] || ''), date: String(x[2] || ''), sc: +x[3] || 0, mx: +x[4] || 0, st: +x[5] || 0, rf: String(x[6] || '').slice(0, 2000), fx: fxOk(x[7]) };
    }
    return { ok: true, rec: { sid: r.s.slice(0, 20), name: r.n.slice(0, 20), made: String(r.d || ''), halls } };
  }
  // 파일 내용(학생이 저장한 .json 또는 코드가 담긴 글 파일)에서 코드를 꺼내요.
  function codesInText(text) {
    let o = null; try { o = JSON.parse(text); } catch (e) {}
    if (o && typeof o === 'object') return o.code ? [String(o.code)] : [];
    return String(text).split(/\r?\n/).filter(l => l.trim());
  }

  // 같은 학번+이름은 한 학생으로 합치고, 관마다 가장 최근 완료일 기록을 남겨요. 완료일이 같으면 뒤에 온 기록을 남기니 오래된 것부터 넣어요.
  function merge(recs) {
    const map = new Map();
    for (const r of recs) {
      const key = r.sid + '\u0000' + r.name;
      const st = map.get(key) || { sid: r.sid, name: r.name, halls: {}, n: 0, gender: '', rids: [] };
      st.n++;
      if (r.gender) st.gender = r.gender; // 나중에 온(더 새로운) 기록의 성별을 남겨요
      if (r.rid != null) st.rids.push(r.rid);
      for (const [id, x] of Object.entries(r.halls)) { const old = st.halls[id]; if (!old || (x.date || '') >= (old.date || '')) st.halls[id] = x; }
      map.set(key, st);
    }
    return [...map.values()].sort((a, b) => a.sid.localeCompare(b.sid, 'ko', { numeric: true }) || a.name.localeCompare(b.name, 'ko'));
  }
  const ids = st => Object.keys(st.halls).sort((a, b) => order(a) - order(b));
  const levels = st => [...new Set(ids(st).map(id => lvName(st.halls[id].lv)))].join(', ');
  const chars = st => ids(st).reduce((a, id) => a + st.halls[id].rf.trim().length, 0);
  const sums = st => ids(st).reduce((a, id) => [a[0] + st.halls[id].sc, a[1] + st.halls[id].mx], [0, 0]);
  const careOf = st => ids(st).filter(id => risky(st.halls[id].rf));

  // 생각 정리에서 짧은 구절 하나를 골라요. 다짐이 담긴 문장을 먼저 고르고, 없으면 첫 문장을 써요.
  function phrase(text) {
    // 이모지는 생활기록부에 넣을 수 없어 빼요. 줄바꿈은 문장 나누기에 쓰려고 남겨 둬요.
    // HTML 태그처럼 보이는 글(<b> 같은)도 생활기록부에 맞지 않아 빼요.
    const raw = String(text).replace(/<\/?[a-zA-Z][^>]*>/g, ' ').replace(/[‘’“”"'`]/g, '').replace(EMOJI, '').replace(/[ \t]+/g, ' ').trim(), t = raw.replace(/\s+/g, ' ');
    if (t.length < 10 || risky(t)) return '';
    const ss = raw.replace(/([.!?。])\s+/g, '$1\n').split(/\n+/).map(s => s.trim()).filter(s => s.length >= 6);
    let s = ss.find(x => /겠|할 것/.test(x)) || ss.find(x => /해야|하고 싶|할 수 있/.test(x)) || ss[0] || t;
    s = s.replace(/[.!?。]+$/, '');
    if (s.length > 48) { const cut = s.slice(0, 48).replace(/[\uD800-\uDBFF]$/, ''), sp = cut.lastIndexOf(' '); s = (sp > 20 ? cut.slice(0, sp) : cut) + '…'; }
    return s;
  }
  // 학생 생각 정리에서 생활기록부 문구 고르기. 학생 글을 그대로 옮기지 않고 TRAITS(goals.js)의 문구로 바꿔요.
  // 맞는 문구가 없으면 기본 문구를 써요. 위험 표현이 있거나 너무 짧은 글은 문구를 만들지 않아요.
  function traits(id, text) {
    const raw = String(text || ''), t = raw.replace(/\s+/g, '');
    if (raw.trim().length < 10 || risky(raw)) return [];
    const list = (typeof TRAITS !== 'undefined' && TRAITS[id]) || [];
    const hit = list.map((x, i) => ({ s: x.s, i, n: x.k.filter(w => t.includes(w)).length })).filter(x => x.n);
    hit.sort((a, b) => b.n - a.n || a.i - b.i);
    return hit.length ? hit.slice(0, 2).map(x => x.s) : ['체험 후 느낀 점과 실천 다짐'];
  }
  // 특기사항 문구 은행(js/stx/<관>.js 의 STX[관])이 쓸 만한지 봐요. 없거나 비어 있으면 예전 한 줄 문구를 써요.
  const bankOf = id => { const B = typeof STX !== 'undefined' && STX && STX[id]; return B && Array.isArray(B.best) && B.best.some(x => Array.isArray(x) && x.some(y => typeof y === 'string' && y.trim())) ? B : null; };
  const pickS = (arr, v) => { if (!Array.isArray(arr) || !arr.length) return ''; const x = arr[v % arr.length]; return typeof x === 'string' ? x.trim() : ''; };
  const GENERIC = '체험 후 느낀 점과 실천 다짐';
  // 문구 은행으로 한 관의 문장들을 만들어요. 체험 결과(fx)가 있으면 그대로, 없으면(예전 코드, 서버가 fx 를 버린 경우) 점수 비율과 학생별 해시로 골라요.
  // 돌려주는 값: { main: [주제+잘한 점, 고친 점 또는 꾸준함], decide: 결정의 순간 문장, close: 소감 문장 }
  function stxLine(st, id, tr) {
    const B = bankOf(id); if (!B) return null;
    const x = st.halls[id], key = String(st.sid || '') + id, v = hnum(key) % 2;
    const f = fxParse(x.fx), ratio = x.mx > 0 ? x.sc / x.mx : null;
    const nb = B.best.length, b = f.b != null ? f.b : hnum(key + 'b') % 4;
    const best = pickS(B.best[Math.min(b, nb - 1)], v) || pickS(B.best[0], v);
    let mid = '';
    if (f.w) {
      if (f.w.length) { const r = f.w.find(k => B.round && typeof B.round[k] === 'string' && B.round[k].trim()); mid = r ? B.round[r].trim() : ''; }
      else mid = pickS(B.clean, v);
    } else if (ratio != null && ratio >= 0.9) mid = pickS(B.clean, v);
    let dec = '';
    if (B.decide && typeof B.decide === 'object') {
      const e = f.e || (ratio == null ? null : ratio >= 0.9 ? 'S' : ratio >= 0.75 ? 'A' : ratio >= 0.6 ? 'B' : 'C');
      if (e) dec = pickS(B.decide[e], v);
    }
    const real = tr.filter(t => t !== GENERIC);
    const close = real.length ? `소감문에서 ${real.join('과 ')}을 밝힘.` : pickS(B.close, hnum(key + 'c') % 4);
    const topic = shortTopic(id).replace(/\s*,\s*/g, '·');
    return { main: [`${topic} 체험에서 ${best}`, mid].filter(Boolean), decide: dec, close };
  }
  // 특기사항 초안: 이수한 체험관과 체험 결과, 학생 생각 정리에서 고른 생활기록부 문구로 만들어요. 학생 글, 점수, 별, 이름은 넣지 않아요.
  // 생각 정리에 위험 표현이 있는 관은 넣지 않고 선생님이 직접 읽게 해요(careOf).
  function draft(st, limit = 500) {
    const list = ids(st).filter(id => hallOf(id));
    if (!list.length) return '';
    const on = typeof halls === 'function' ? halls().map(h => h.id) : HALLS.map(h => h.id);
    const all = on.length && on.every(id => st.halls[id]);
    const topics = list.map(id => shortTopic(id).replace(/\s*,\s*/g, '·')); // '약물 오남용·마약류, 흡연·음주 예방' 이 두 주제로 읽히지 않게
    const head = all
      ? `학교 필수교육 체험 프로그램에서 ${topics.join(', ')} 등 ${list.length}개 주제의 체험 활동을 모두 이수함.`
      : `학교 필수교육 체험 프로그램에서 ${topics.join(', ')} 주제의 체험 활동을 이수함.`;
    const seen = new Set();
    const picks = list.filter(id => !risky(st.halls[id].rf)).map(id => ({ id, tr: traits(id, st.halls[id].rf), n: st.halls[id].rf.trim().length, bank: !!bankOf(id) }))
      .filter(x => x.tr.length || x.bank).sort((a, b) => b.n - a.n)
      .map(x => ({ ...x, tr: x.tr.filter(s => s === GENERIC && x.bank ? true : !seen.has(s) && seen.add(s)) })).filter(x => x.tr.length || x.bank).slice(0, 3).sort((a, b) => order(a.id) - order(b.id));
    const parts = [head];
    const fits = line => [...parts, line].join(' ').length <= limit;
    for (const x of picks) {
      const L = stxLine(st, x.id, x.tr);
      if (L) {
        const full = [...L.main, L.decide, L.close].filter(Boolean).join(' '), short = [...L.main, L.close].filter(Boolean).join(' ');
        if (fits(full)) parts.push(full); else if (fits(short)) parts.push(short);
        continue;
      }
      if (!x.tr.length) continue;
      const act = (typeof GOALS !== 'undefined' && GOALS[x.id] && GOALS[x.id].act) || `${shortTopic(x.id)} 체험 활동`;
      const line = `${shortTopic(x.id).replace(/\s*,\s*/g, '·')} 체험관에서 ${act}에 참여하고, 소감문에서 ${x.tr.join('과 ')}을 밝힘.`;
      if (fits(line)) parts.push(line);
    }
    return parts.join(' ');
  }
  // NEIS 는 한글 한 글자를 3바이트, 영문·숫자·띄어쓰기를 1바이트로 세요.
  const neisBytes = t => [...String(t)].reduce((a, c) => a + (c.charCodeAt(0) < 128 ? 1 : c === '\n' ? 2 : 3), 0);

  const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  // 엑셀에서 한글이 깨지지 않도록 맨 앞에 BOM 을 붙여요.
  function csv(list) {
    const cols = HALLS.map(h => h.id);
    const head = ['학번', '이름', '학교급', '이수 체험관 수', ...cols.flatMap(id => [`${shortTopic(id)} 완료일`, `${shortTopic(id)} 체험 점수(참고용)`, `${shortTopic(id)} 생각 정리`]), '특기사항 초안(교사 검토 후 고쳐 쓰기)'];
    const rows = list.map(st => [st.sid, st.name, levels(st), ids(st).length, ...cols.flatMap(id => { const x = st.halls[id]; return x ? [x.date, `${x.sc} (만점 ${x.mx})`, x.rf] : ['', '', '']; }), draft(st)]);
    return '﻿' + [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n');
  }

  // 특기사항 초안만 모은 CSV (NEIS 에 옮기기 전 검토용)
  function draftsCsv(list, gender) {
    const head = ['학번', '이름', ...(gender ? ['성별'] : []), '이수 체험관', '특기사항 초안(교사 검토 후 고쳐 쓰기)', '글자 수', 'NEIS 바이트', '직접 확인할 생각 정리'];
    const rows = list.map(st => { const t = draft(st); return [st.sid, st.name, ...(gender ? [st.gender || ''] : []), ids(st).map(shortTopic).join(', '), t, t.length, neisBytes(t), careOf(st).map(shortTopic).join(', ')]; });
    return '\ufeff' + [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n');
  }
  async function copyText(text, el, out, okMsg) {
    try { await navigator.clipboard.writeText(text); out.textContent = okMsg; return; } catch (e) {}
    try { if (el) { el.hidden = false; el.select(); } if (document.execCommand('copy')) { out.textContent = okMsg; return; } } catch (e) {}
    out.textContent = '복사가 막혔어요. 상자 안 글을 길게 눌러 직접 복사해 주세요.';
  }
  // text 는 글자 또는 Blob(서버에서 받은 CSV) 둘 다 돼요.
  function download(name, text, type) {
    try {
      const url = URL.createObjectURL(new Blob([text], { type }));
      const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000); return true;
    } catch (e) { return false; }
  }


  // ---- 서버 (config.js 의 API_BASE) ----
  const apiBase = () => String((typeof CONFIG !== 'undefined' && CONFIG.API_BASE) || '').trim().replace(/\/+$/, '');
  const NET = '서버에 닿지 못했어요. 인터넷 연결을 확인하고 잠시 뒤 다시 해 주세요.';
  const cleanCode = v => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  // 개인정보 안내. 보관 기간은 학년이 끝나는 2월 말까지예요(서버 yearEnd). 아직 새로 올리지 않은 예전 서버면 CONFIG.RETENTION_DAYS 로 안내해요.
  // 만 14세 미만: 개인정보 보호법 제22조의2. 학교가 보호자 동의를 받고, 동의하지 않은 학생은 서버로 보내지 않고 이수 코드로 내요.
  function keepDays() { const d = Number((typeof CONFIG !== 'undefined' && CONFIG.RETENTION_DAYS) || 0); return d > 0 ? d : 0; }
  const byYear = () => ACC.keepYear();
  const yearText = () => `학년이 끝나는 2월 말(${ACC.lastDay()})까지`;
  function keepLine() { const d = keepDays(); return byYear() ? ` ${yearText()} 서버에 두고, 그 뒤에는 저절로 지워져요.` : d ? ` 보낸 날부터 <b>${d}일</b>이 지나면 서버에서 저절로 지워져요.` : ''; }
  function privacyBox() {
    const d = keepDays();
    return `<details class="rec-privacy">
            <summary>개인정보 안내 · 만 14세 미만 학생은 꼭 읽어요</summary>
            <ul>
              <li><b>보내는 것</b> 학번, 이름, 성별, 학교급, 체험관별 완료일·점수·별·생각 정리</li>
              <li><b>쓰는 곳</b> 선생님이 필수교육 이수를 확인하고 생활기록부를 쓸 때 참고해요. 다른 데에는 쓰지 않아요.</li>
              <li><b>볼 수 있는 사람</b> 이 선생님 코드를 만든 선생님만 비밀번호로 로그인해서 봐요. 서버를 관리하는 사람은 고장을 고칠 때 저장된 기록에 닿을 수 있어요.</li>
              <li><b>보관 기간</b> ${byYear() ? `${yearText()} 서버에 있고, 그 뒤에는 저절로 지워져요. 선생님은 그 전에도 지울 수 있어요.` : d ? `보낸 날부터 ${d}일이 지나면 서버에서 저절로 지워져요. 선생님은 그 전에도 지울 수 있어요.` : '선생님이 다 쓰고 지울 때까지 서버에 남아요.'}</li>
              <li><b>만 14세 미만</b> 학교에서 보호자 동의를 받은 학생만 보내요. 동의했는지 모르겠으면 보내기 전에 선생님께 물어봐요.</li>
              <li><b>보내지 않아도 돼요</b> 아래 ‘인터넷이 안 되거나 선생님 코드가 없을 때’에서 이수 코드를 만들어 선생님께 직접 내도 돼요. 이수 코드는 서버로 가지 않아요.</li>
            </ul>
          </details>`;
  }
  // 학교에서 가정통신문에 그대로 붙여 쓸 수 있는 보호자 동의 문안 (개인정보 보호법 제15조 제2항의 네 가지: 목적, 항목, 보유 기간, 거부할 권리와 불이익)
  function consentText() {
    const d = keepDays();
    const acc = ACC.can();
    return ['[필수교육 체험관 이용과 학생 기록 수집·이용 동의]',
      `1. 수집·이용 목적: 학교 필수교육(창의적 체험활동) 이수 확인과 학교생활기록부 작성 참고${acc ? ', 학생이 다른 기기에서도 체험을 이어서 할 수 있게 하는 계정 운영' : ''}`,
      acc ? '2. 수집 항목: 학번, 이름, 비밀번호(알아볼 수 없게 바꿔 저장), 성별, 학교급, 체험관별 진행 기록·완료일·점수·생각 정리 글(쓰던 글 포함)' : '2. 수집 항목: 학번, 이름, 성별, 학교급, 체험관별 완료일·점수·생각 정리 글',
      byYear() ? `3. 보유·이용 기간: 해당 학년도가 끝나는 2월 말일(${ACC.lastDay()})까지 (기간이 지나면 ${acc ? '계정과 기록을 ' : ''}서버에서 자동 삭제, 그 전에도 요청하면 삭제)` : `3. 보유·이용 기간: 학생이 기록을 보낸 날부터 ${d || '○○'}일 (기간이 지나면 서버에서 자동 삭제)`,
      `4. 동의를 거부할 권리와 불이익: 동의하지 않을 수 있으며, 동의하지 않아도 체험관 활동과 이수 인정은 똑같이 할 수 있습니다. 이 경우 ${acc ? '가입하지 않고 체험하며, ' : ''}기록은 서버로 보내지 않고 이수 코드로 담임(담당) 교사에게 직접 냅니다.`,
      '',
      '학생 이름: __________  학번: ______',
      '위 내용에 동의합니다. (  ) 동의함  (  ) 동의하지 않음',
      '보호자 이름: __________ (서명) ______   20__년 __월 __일'].join('\n');
  }
  // 학번 5자리: 학년(1~3) + 반(01~20) + 번호(01~50)
  function sidProblem(sid) {
    if (!sid) return '학번을 써 주세요.';
    if (!/^\d{5}$/.test(sid)) return '학번은 숫자 5자리로 써요. 예: 10101 = 1학년 1반 1번';
    const g = +sid[0], c = +sid.slice(1, 3), n = +sid.slice(3);
    if (g < 1 || g > 3) return '학번 첫째 자리는 학년이에요. 1, 2, 3 중 하나로 써요.';
    if (c < 1 || c > 20) return '학번 둘째·셋째 자리는 반이에요. 01부터 20까지로 써요.';
    if (n < 1 || n > 50) return '학번 넷째·다섯째 자리는 번호예요. 01부터 50까지로 써요.';
    return '';
  }
  // 응답을 받지 못하면 null 이에요(인터넷 끊김, 시간 초과, 서버 주소 오류).
  async function request(method, path, body, token, o) {
    const headers = {};
    if (body !== undefined) headers['Content-Type'] = 'application/json';
    if (token) headers.Authorization = 'Bearer ' + token;
    let ctl = null, timer = null;
    try { ctl = new AbortController(); timer = setTimeout(() => ctl.abort(), 20000); } catch (e) {}
    try {
      return await fetch(apiBase() + path, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: ctl ? ctl.signal : undefined, credentials: 'omit', cache: 'no-store', ...(o && o.keepalive && JSON.stringify(body || '').length < 20000 ? { keepalive: true } : {}) });
    } catch (e) { return null; } finally { if (timer) clearTimeout(timer); }
  }
  async function api(method, path, body, token, o) {
    const res = await request(method, path, body, token, o);
    if (!res) return { ok: false, net: true, status: 0, error: NET };
    let d = null; try { d = await res.json(); } catch (e) {}
    if (res.ok && d && d.ok !== false) return { ok: true, status: res.status, data: d };
    const why = d && typeof d.error === 'string' && d.error.trim() ? d.error.trim().slice(0, 200) : `서버에서 문제가 생겼어요 (${res.status}). 잠시 뒤 다시 해 주세요.`;
    return { ok: false, status: res.status, code: d && d.code, error: why, body: d };
  }
  // 서버로 보낼 체험관 기록 (api.md 의 halls 모양)
  const sendList = only => build('', '', only).h.filter(x => hallOf(x[0])).slice(0, 20)
    .map(x => ({ id: x[0], lv: x[1], date: x[2], score: x[3], max: x[4], stars: x[5], reflect: x[6].slice(0, 1000), fx: x[7] || '' }));

  // ---- 학생 화면: 이수 기록 내기 ----
  // one: 방금 마친 관 id (있으면 "이번 체험관만"을 고를 수 있어요). open: 처음부터 펼쳐 둘지.
  function panel({ one, open } = {}) {
    const n = Object.keys(S.done || {}).filter(id => S.done[id]).length;
    const on = !!apiBase();
    // 서버로 보낼 때는 관을 마칠 때마다 그 관만 보내는 것이 기본이에요. 이수 코드는 지금처럼 모두가 기본이에요.
    const first = on && one ? 'one' : 'all';
    const genderBox = (h = '') => `<fieldset class="rec-gender"><legend>성별</legend>${['남', '여'].map(x => `<label><input type="radio" name="rgd" value="${x}"${S.gender === x ? ' checked' : ''}><span>${x}</span></label>`).join('')}</fieldset>${h}`;
    const seg = (v, t) => `<button type="button" role="radio" aria-checked="${first === v}"${first === v ? ' class="on"' : ''} data-rs="${v}">${t}</button>`;
    const scope = one ? `<div class="seg rec-scope" role="radiogroup" aria-label="넣을 기록">${seg('one', '이번 체험관만')}${seg('all', `마친 체험관 모두 (${n}개)`)}</div>` : `<p class="hint">마친 체험관 ${n}개의 기록이 들어가요.</p>`;
    const out = `<p class="rec-msg" id="rmsg" role="status"></p>
        <div class="rec-out" id="rout" hidden>
          <label class="q" for="rcode">내 이수 코드</label>
          <textarea id="rcode" readonly rows="3"></textarea>
          <div class="row-end"><button type="button" class="btn small" id="rcp">코드 복사</button><button type="button" class="btn small" id="rdl">파일로 저장</button></div>
          <p class="hint">선생님이 알려 준, 선생님만 볼 수 있는 곳(과제 제출함 등)에 코드를 붙여 넣거나 저장한 파일을 내요. 친구들이 다 보는 게시판에는 올리지 않아요. 코드는 한 글자라도 바뀌면 읽히지 않아요.</p>
        </div>`;
    const acc = ACC.on();
    const wipe = acc ? `<div class="rec-wipe">
          <p class="hint">배지와 생각 정리는 내 계정에 저장돼 있어요. 여럿이 함께 쓰는 기기라면 다 하고 꼭 로그아웃해요.</p>
          <div class="row-end"><button type="button" class="btn small ghost" id="rout2">로그아웃</button></div>
        </div>` : `<div class="rec-wipe">
          <p class="hint">${on ? '학번, 이름, 성별, 선생님 코드, 체험 기록은 이 기기에 남아요. 여럿이 함께 쓰는 기기라면 기록을 낸 뒤 꼭 지워 주세요.' : '학번, 이름, 체험 기록은 이 기기에 남아요. 여럿이 함께 쓰는 기기라면 코드를 낸 뒤 꼭 지워 주세요.'}</p>
          <div class="row-end"><button type="button" class="btn small ghost" id="rwipe">이 기기에서 내 기록 지우기</button></div>
        </div>`;
    if (!on) return `<details class="rec-panel no-print"${open ? ' open' : ''}>
      <summary><span class="rec-ico" aria-hidden="true">✎</span><span><b>선생님께 낼 이수 기록 만들기</b><small>창의적 체험활동 기록에 쓰일 수 있어요</small></span></summary>
      <div class="rec-body">
        <p class="hint">학번과 이름은 내가 직접 써요. 기록은 이 기기에서만 만들어지고, 내가 선생님께 내기 전에는 어디로도 가지 않아요.</p>
        <div class="rec-form">
          <label>학번<input id="rsid" maxlength="12" autocomplete="off" inputmode="numeric" placeholder="예: 30215" value="${esc(S.sid || '')}"></label>
          <label>이름<input id="rnm" maxlength="20" autocomplete="off" placeholder="내 이름" value="${esc(S.name || '')}"></label>
        </div>
        ${scope}
        <p class="hint">기록에는 체험관별 완료일, 학교급, 체험 점수, 내가 쓴 생각 정리가 들어가요.</p>
        <div class="row-end"><button type="button" class="btn primary" id="rmk">이수 코드 만들기</button></div>
        ${out}
        ${wipe}
      </div>
    </details>`;
    const g = S.gender, ready = acc || savedMe(), sent = S.sent || {};
    const done = Object.keys(S.done || {}).filter(id => S.done[id] && hallOf(id)).sort((a, b) => order(a) - order(b));
    const unsent = done.filter(id => !(sent[id] && sent[id].c === S.tcode));
    const was = one && sent[one] && sent[one].c === S.tcode ? sent[one] : null;
    const status = one
      ? (was ? `이 체험관 기록은 ${esc(was.d)}에 선생님께 보냈어요. 생각 정리를 고쳤다면 다시 보내도 돼요.` : '')
      : (ready && done.length ? (unsent.length ? `아직 선생님께 보내지 않은 체험관: ${esc(unsent.map(shortTopic).join(', '))}` : '마친 체험관 기록을 모두 선생님께 보냈어요.') : '');
    return `<details class="rec-panel no-print"${open ? ' open' : ''}>
      <summary><span class="rec-ico" aria-hidden="true">✎</span><span><b>선생님께 이수 기록 내기</b><small>체험관을 마칠 때마다 선생님 코드로 보내요</small></span></summary>
      <div class="rec-body">
        <section class="rec-send" aria-labelledby="rsendh">
          <h3 class="rec-h" id="rsendh">${one ? '이번 체험관 기록 선생님께 보내기' : '선생님께 바로 보내기'}</h3>
          ${ready ? `<div class="rec-me" id="rme"><span>선생님 코드 <b>${esc(S.tcode)}</b></span><span><b>${esc(S.sid)} ${esc(S.name)}</b>${g ? ` · ${esc(g)}` : ''}</span>${acc ? '' : '<button type="button" class="btn small ghost" id="rchg">바꾸기</button>'}</div>` : ''}
          ${acc && !g ? genderBox('<p class="hint">성별은 생활기록부 확인용이에요. 한 번만 고르면 돼요.</p>') : ''}
          <div id="rfields"${ready ? ' hidden' : ''}>
          <p class="hint">선생님이 알려 준 코드와 학번, 이름, 성별을 내가 직접 써요. 한 번 쓰면 이 기기가 기억해서 다음 체험관부터는 바로 보낼 수 있어요. 보내기를 누르기 전에는 어디로도 가지 않아요.</p>
          <div class="rec-form rec-form3">
            <label>선생님 코드<input id="rtc" maxlength="6" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="6자리" value="${esc(S.tcode || '')}"></label>
            <label>학번<input id="rsid" maxlength="5" autocomplete="off" inputmode="numeric" pattern="[0-9]*" placeholder="예: 10101" aria-describedby="rsidh" value="${esc(S.sid || '')}"></label>
            <label>이름<input id="rnm" maxlength="20" autocomplete="off" placeholder="내 이름" value="${esc(S.name || '')}"></label>
          </div>
          <p class="hint rec-sidh" id="rsidh">예: 10101 = 1학년 1반 1번</p>
          ${acc && !g ? '' : genderBox()}
          </div>
          ${scope}
          <p class="hint rec-sent" id="rsent"${status ? '' : ' hidden'}>${status}</p>
          <p class="rec-notice" id="rnote">학번, 이름, 성별, 학교급, 체험관별 완료일·점수·별·생각 정리가 이 코드를 만든 선생님에게 전해져요. 선생님만 비밀번호로 볼 수 있어요.${keepLine()}</p>
          ${privacyBox()}
          <div class="row-end"><button type="button" class="btn primary" id="rsend" aria-describedby="rnote">${was ? '다시 보내기' : '선생님께 보내기'}</button></div>
          <p class="rec-msg" id="rsmsg" role="status"></p>
        </section>
        <details class="rec-alt" id="ralt">
          <summary>인터넷이 안 되거나 선생님 코드가 없을 때</summary>
          <p class="hint">위에 쓴 학번과 이름으로 이수 코드를 만들어요. 코드를 복사하거나 파일로 저장해서 선생님께 내요. 선생님 코드와 성별은 들어가지 않아요.</p>
          <p class="hint">기록에는 체험관별 완료일, 학교급, 체험 점수, 내가 쓴 생각 정리가 들어가요.</p>
          <div class="row-end"><button type="button" class="btn" id="rmk">이수 코드 만들기</button></div>
          ${out}
        </details>
        ${wipe}
      </div>
    </details>`;
  }
  // 이 기기에 선생님 코드, 학번, 이름, 성별이 다 맞게 남아 있으면 다음 체험관부터는 바로 보내요.
  const savedMe = () => /^[A-Z0-9]{6}$/.test(String(S.tcode || '')) && !sidProblem(String(S.sid || '')) && !!String(S.name || '').trim() && (S.gender === '남' || S.gender === '여');
  function bindPanel(root, one) {
    if (!root.querySelector('#rmk')) return;
    const cur = root.querySelector('[data-rs].on');
    let scope = cur ? cur.dataset.rs : 'all';
    const $ = q => root.querySelector(q);
    root.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => {
      scope = b.dataset.rs;
      root.querySelectorAll('[data-rs]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
      $('#rout').hidden = true;
    });
    const msg = t => $('#rmsg').textContent = t;
    const only = () => (scope === 'one' && one ? [one] : null);
    let last = null;
    $('#rmk').onclick = () => {
      const sid = $('#rsid').value.trim(), nm = $('#rnm').value.trim();
      if (!sid) { msg('학번을 써 주세요.'); $('#rsid').focus(); return; }
      if (!nm) { msg('이름을 써 주세요.'); $('#rnm').focus(); return; }
      S.sid = sid; S.name = nm; save();
      const rec = build(sid, nm, only());
      if (!rec.h.length) { msg('아직 마친 체험관이 없어요.'); return; }
      const code = encode(rec);
      last = { rec, code };
      $('#rcode').value = code;
      $('#rout').hidden = false;
      msg(`체험관 ${rec.h.length}개의 기록으로 코드를 만들었어요.`);
    };
    // 서버로 바로 보내기 (API_BASE 가 있을 때만 화면에 있어요)
    const send = $('#rsend');
    if (send) {
      const smsg = (t, kind) => { const el = $('#rsmsg'); el.textContent = t; el.className = 'rec-msg' + (kind ? ' ' + kind : ''); };
      const tc = $('#rtc');
      tc.oninput = () => { const v = cleanCode(tc.value).slice(0, 6); if (v !== tc.value) tc.value = v; };
      $('#rsid').oninput = e => { const v = e.target.value.replace(/\D/g, '').slice(0, 5); if (v !== e.target.value) e.target.value = v; };
      const chg = $('#rchg');
      if (chg) chg.onclick = () => { $('#rfields').hidden = false; $('#rme').hidden = true; tc.focus(); };
      let busy = false, label = send.textContent;
      send.onclick = async () => {
        if (busy) return;
        const code = cleanCode(tc.value), sid = $('#rsid').value.replace(/\s+/g, ''), nm = $('#rnm').value.trim();
        const gd = root.querySelector('input[name="rgd"]:checked');
        const show = () => { if (ACC.on()) return; $('#rfields').hidden = false; if ($('#rme')) $('#rme').hidden = true; };
        if (code.length !== 6) { show(); smsg('선생님 코드 6자리를 써 주세요. 선생님이 알려 준 코드예요.', 'err'); tc.focus(); return; }
        const bad = sidProblem(sid);
        if (bad) { show(); smsg(bad, 'err'); $('#rsid').focus(); return; }
        if (!nm) { show(); smsg('이름을 써 주세요.', 'err'); $('#rnm').focus(); return; }
        if (!gd) { show(); smsg('성별을 골라 주세요.', 'err'); root.querySelector('input[name="rgd"]').focus(); return; }
        S.tcode = code; S.sid = sid; S.name = nm; S.gender = gd.value; save();
        const list = sendList(only());
        if (!list.length) { smsg('아직 마친 체험관이 없어요.', 'err'); return; }
        busy = true; send.disabled = true; send.textContent = '보내는 중이에요…'; smsg('');
        const r = await api('POST', '/api/submit', { code, sid, name: nm, gender: gd.value, level: S.level, halls: list, ...(byYear() ? { keep: 'year' } : {}) });
        busy = false; send.disabled = false; send.textContent = label;
        if (r.ok) {
          const d = r.data, n = Number.isFinite(+d.count) ? +d.count : list.length;
          S.sent = S.sent || {}; for (const x of list) S.sent[x.id] = { c: code, d: today() }; save();
          label = send.textContent = '다시 보내기';
          smsg(`${String(d.school || '')} ${String(d.teacher || '')} 선생님께 ${n}개 체험관 기록을 보냈어요.`.trim(), 'ok');
          return;
        }
        smsg(`${r.error} 계속 안 되면 아래 ‘인터넷이 안 되거나 선생님 코드가 없을 때’에서 이수 코드를 만들어 선생님께 내요.`, 'err');
        if (r.net) $('#ralt').open = true;
      };
    }
    // 함께 쓰는 기기: 다음 학생에게 학번, 이름, 성별, 선생님 코드, 기록이 보이지 않게 지워요. 선생님이 이 기기에서 바꾼 영상(S.vid)은 남겨요.
    const lo = $('#rout2'); if (lo) lo.onclick = () => ACC.logout();
    if ($('#rwipe')) $('#rwipe').onclick = () => confirmBox(send
      ? '이 기기에 남은 내 학번, 이름, 성별, 선생님 코드, 체험 기록을 모두 지울까요? 아직 선생님께 내지 않았다면 먼저 보내 주세요.'
      : '이 기기에 남은 내 학번, 이름, 체험 기록을 모두 지울까요? 이수 코드를 아직 내지 않았다면 먼저 복사해 두세요.', () => {
      S = Object.assign({ level: S.level, done: {}, name: '' }, S.vid ? { vid: S.vid } : {}); save();
      try { Object.keys(localStorage).filter(k => k.startsWith('req-edu-best:')).forEach(k => localStorage.removeItem(k)); } catch (e) {}
      if (location.hash && location.hash !== '#') location.hash = ''; else route();
    });
    $('#rcp').onclick = () => last && copyText(last.code, $('#rcode'), $('#rmsg'), '코드를 복사했어요. 선생님이 알려 준 곳에 붙여 넣어요.');
    $('#rdl').onclick = () => {
      if (!last) return;
      const r = last.rec;
      const file = { format: '필수교육 체험관 이수 기록', code: last.code, 학번: r.s, 이름: r.n, 만든날: r.d,
        체험관: r.h.map(x => ({ 주제: topicOf(x[0]), 학교급: lvName(x[1]), 완료일: x[2], 체험점수: `${x[3]} / ${x[4]}`, 생각정리: x[6] })),
        안내: '선생님은 code 값을 읽어요. 아래 내용을 고치면 code 와 달라져도 code 가 기준이에요.' };
      const ok = download(`이수기록_${r.s.replace(/[^\w가-힣-]/g, '')}_${r.d}.json`, JSON.stringify(file, null, 2), 'application/json');
      msg(ok ? '파일을 저장했어요. 다운로드 폴더를 확인해요.' : '이 브라우저에서는 파일 저장이 안 돼요. 코드 복사를 써 주세요.');
    };
  }

  // ---- 선생님 화면: #records 교사 대시보드 ----
  // 결과 표와 특기사항 초안은 이수 코드 정리와 서버 기록이 같은 모양을 써요.
  // o: { pfx: id 앞말, gender: 성별 칸, del: 학생별 지우기 단추, unit: 합친 단위 }
  const cnt = t => `${t.length}자 · NEIS ${neisBytes(t)}바이트`;
  function resultHtml(list, o) {
    const all = typeof halls === 'function' ? halls().length : HALLS.length;
    const row = (st, k) => {
      const [sc, mx] = sums(st), care = careOf(st).length;
      return `<tr><td>${esc(st.sid)}</td><td><b>${esc(st.name)}</b>${st.n > 1 ? `<br><small>${esc(o.unit)} ${st.n}개 합침</small>` : ''}${care ? '<br><span class="ev warn">생각 정리 직접 확인</span>' : ''}</td>${o.gender ? `<td>${esc(st.gender || '')}</td>` : ''}<td>${esc(levels(st))}</td><td><b>${ids(st).length}</b> / ${all}</td>
        <td><ul class="rec-halls">${ids(st).map(id => { const x = st.halls[id]; return `<li><b>${esc(shortTopic(id))}</b> <span>${esc(x.date || '날짜 없음')}</span> <span>${+x.sc || 0}/${+x.mx || 0}</span> <span>${x.rf.trim().length}자</span></li>`; }).join('')}</ul></td>
        <td class="rc-n">${sc} / ${mx}</td><td class="rc-ch">${chars(st)}자</td><td><a class="btn small" href="#records" data-dr="${k}">초안</a></td>${o.del ? `<td><button type="button" class="btn small ghost rec-del" data-del="${k}" aria-label="${esc(st.sid + ' ' + st.name)} 기록 지우기">지우기</button></td>` : ''}</tr>`;
    };
    return `<div class="rec-table"><table class="stack"><thead><tr><th>학번</th><th>이름</th>${o.gender ? '<th>성별</th>' : ''}<th>학교급</th><th>체험관 수</th><th>체험관별 기록 <small>완료일 · 점수 · 글자 수</small></th><th>점수 합계 <small>참고</small></th><th class="rc-ch">글자 수 합계</th><th>특기사항</th>${o.del ? '<th>지우기</th>' : ''}</tr></thead><tbody>${list.map(row).join('')}</tbody></table></div>
      <h2>특기사항 초안</h2>
      <p class="rf-note">학생 글을 그대로 옮기지 않고, 생각 정리에 담긴 내용을 생활기록부 문장으로 바꿨어요. 그대로 붙여 넣지 말고 선생님이 관찰한 내용으로 확인하고 고쳐 쓴 뒤 NEIS에 입력해 주세요. 점수, 이름${o.gender ? ', 성별' : ''}은 넣지 않았어요.</p>
      <div class="rec-drafts">${list.map((st, k) => { const t = draft(st), care = careOf(st), id = `${o.pfx}dt-${k}`; return `<article class="rec-draft" id="${o.pfx}dr-${k}" data-k="${k}">
        <h3><span>${esc(st.sid)}</span> ${esc(st.name)}${o.gender && st.gender ? ` <small class="rec-gd">${esc(st.gender)}</small>` : ''}</h3>
        ${care.length ? `<p class="rec-care">${esc(care.map(shortTopic).join(', '))} 생각 정리에 죽음, 자해, 자살과 관련된 표현이 있어요. 초안에서는 뺐어요. 학생이 쓴 글을 직접 읽고, 마음이 힘들다는 뜻이면 바로 상담 선생님과 이어 주세요.</p>` : ''}
        <label class="rec-sr" for="${id}">${esc(st.sid)} 특기사항 초안</label>
        <textarea id="${id}" rows="5">${esc(t)}</textarea>
        <div class="rec-dfoot"><span class="count" data-cnt>${cnt(t)}</span><span class="rec-cpm" role="status"></span><button type="button" class="btn small" data-cp="${k}">초안 복사</button></div>
        <details><summary>학생이 쓴 생각 정리 보기</summary><ul class="rec-rf">${ids(st).map(id2 => `<li><b>${esc(shortTopic(id2))}</b> ${esc(st.halls[id2].rf)}</li>`).join('')}</ul></details>
      </article>`; }).join('')}</div>`;
  }
  function bindResult(out) {
    out.querySelectorAll('[data-dr]').forEach(a => a.onclick = e => { e.preventDefault(); const el = [...out.querySelectorAll('.rec-draft')].find(x => x.dataset.k === a.dataset.dr); if (el) { el.scrollIntoView({ block: 'center' }); el.querySelector('textarea').focus({ preventScroll: true }); } });
    out.querySelectorAll('.rec-draft textarea').forEach(ta => ta.oninput = () => { ta.closest('.rec-draft').querySelector('[data-cnt]').textContent = cnt(ta.value); });
    out.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => { const art = b.closest('.rec-draft'), ta = art.querySelector('textarea'); copyText(ta.value, ta, art.querySelector('.rec-cpm'), '복사했어요. NEIS에 넣기 전에 고쳐 써 주세요.'); });
  }

  let fileCodes = [];
  // 선생님 화면과 교사 대시보드가 함께 쓰는 짧은 조각: 3단계, 개인정보 한 줄, 접어 둔 개인정보 안내
  // mini: 교사 대시보드 위에 한 줄로 줄인 3단계(자세한 안내는 선생님 화면)
  function steps(mini) {
    if (mini && apiBase()) return `<div class="en-mini-row"><ol class="en-steps en-mini" aria-label="선생님이 할 일 3단계">
        <li><b>1</b><strong>선생님 코드 만들기</strong></li>
        <li><b>2</b><strong>학생에게 코드 알려 주기</strong></li>
        <li><b>3</b><strong>받은 기록 보기</strong></li>
      </ol><a class="en-mini-a" href="#teacher">자세한 안내는 선생님 화면</a></div>`;
    return apiBase()
      ? `<ol class="en-steps" aria-label="선생님이 할 일 3단계">
        <li><b>1</b><strong>선생님 코드 만들기</strong><span>아래에서 등록하면 6자리 코드가 나와요.</span></li>
        <li><b>2</b><strong>학생에게 코드 알려 주기</strong><span>${ACC.can() ? '학생은 이 코드로 처음 한 번 가입하고, 체험관을 마치면 기록을 보내요.' : '학생은 배지나 이수증 화면에서 코드를 넣고 기록을 보내요.'}</span></li>
        <li><b>3</b><strong>받은 기록 보기</strong><span>로그인하면 표, CSV, 특기사항 초안이 나와요.</span></li>
      </ol>`
      : '<div class="rec-steps"><div><b>1</b>학생이 배지나 이수증 화면에서 <em>이수 코드</em>를 만들어 내요</div><div><b>2</b>여기에 코드를 붙여 넣거나 파일을 골라요</div><div><b>3</b>표와 CSV로 확인하고, 초안은 선생님 관찰로 고쳐 써요</div></div>';
  }
  function privLine(id) {
    const d = keepDays();
    const head = apiBase() ? (byYear() ? `${ACC.can() ? '학생 계정과 기록' : '학생 기록'}은 ${yearText()} 서버에 있고, 그 뒤에는 저절로 지워져요.` : d ? `학생 기록은 보낸 날부터 <b>${d}일</b>이 지나면 서버에서 저절로 지워져요.` : '학생 기록은 선생님이 지울 때까지 서버에 남아요.') : '이수 코드 정리는 이 브라우저 안에서만 해요.';
    return `<p class="en-priv" role="note">${head} 만 14세 미만 학생은 학교에서 보호자 동의를 받은 뒤 ${ACC.can() ? '가입하고 ' : ''}보내게 해 주세요. <button type="button" class="en-open" data-open="${id}">동의서 문안과 자세한 안내</button></p>`;
  }
  function privDetails(id) {
    const on = !!apiBase(), d = keepDays();
    return `<details class="en-more" id="${id}"><summary><span class="en-sum-t">개인정보 · 보관 기간 · 만 14세 미만</span><small>서버에 남는 것, 지워지는 때, 보호자 동의서 문안</small></summary>
      <div class="rec-warn en-in" role="note"><ul>
        ${on
          ? `${ACC.can() ? '<li><b>가입한 학생</b>은 학번, 이름, 알아볼 수 없게 바꾼 비밀번호, 진행 기록(마친 체험관, 스테이지 결과, 점수, 생각 정리와 쓰던 글)이 서버에 남아요. 선생님 화면에는 학번, 이름, 가입한 날, 마지막 저장, 마친 체험관 수만 나와요.</li>' : ''}<li><b>서버에 남는 것</b> 학생이 보낸 학번, 이름, 성별, 학교급, 체험관별 완료일·점수·별·생각 정리. 선생님 쪽은 학교 이름, 선생님 이름, 알아볼 수 없게 바꾼(해시) 비밀번호만 남아요.</li>
        <li><b>볼 수 있는 사람</b> 선생님 코드를 만든 선생님만 비밀번호로 로그인해서 봐요. 서버(Cloudflare)를 관리하는 사람도 저장된 기록에 닿을 수 있어요. 성별은 표와 초안 제목에만 보이고 초안 문장에는 넣지 않아요.</li>
        ${byYear() ? `<li><b>보관 기간</b> 학생이 보낸 기록${ACC.can() ? '과 학생 계정' : ''}은 ${yearText()}예요. 그 뒤에는 서버에서 저절로 지워지니, 생활기록부에 쓸 기록은 그 전에 CSV로 내려받아 두세요. 30일 보관으로 안내했던 예전 기록은 그때 안내한 대로 30일 뒤에 지워져요. 다 쓴 기록은 이 화면에서 바로 지울 수 있어요.</li>` : d ? `<li><b>보관 기간</b> 학생이 보낸 날부터 ${d}일이 지나면 서버에서 저절로 지워져요. 생활기록부에 쓸 기록은 그 전에 CSV로 내려받아 두세요. 다 쓴 기록은 이 화면에서 바로 지울 수 있어요.</li>` : '<li><b>보관 기간</b> 선생님이 지울 때까지 남아요. 다 쓴 기록은 이 화면에서 지워 주세요.</li>'}
        <li><b>만 14세 미만 학생</b>(초등학생, 중학교 1·2학년 대부분)은 ${ACC.can() ? '가입하거나 ' : ''}기록을 보내기 전에 학교에서 보호자(법정대리인) 동의를 받아 주세요(개인정보 보호법 제22조의2). 아래 문안을 가정통신문에 붙여 쓰면 돼요.</li>
        <li><b>동의하지 않은 학생</b>은 ${ACC.can() ? '‘가입 없이 하기’로 체험하고, ' : ''}서버로 보내지 않고, 배지 화면의 ‘인터넷이 안 되거나 선생님 코드가 없을 때’에서 이수 코드를 만들어 직접 내게 해 주세요. 이수 인정은 똑같이 할 수 있어요.</li>
        <li><b>내려받은 CSV</b>에는 학생 글이 들어 있어요. 학교 개인정보 보호 지침에 따라 보관하고 다 쓰면 지워 주세요.</li>`
          : '<li>정리는 이 브라우저 안에서만 해요. 어떤 서버로도 보내지 않아요. 내려받은 CSV에는 학생 글이 들어 있으니 학교 개인정보 보호 지침에 따라 보관하고 다 쓰면 지워 주세요.</li>'}
      </ul>
      ${on ? `<p class="en-cons-h"><b>가정통신문용 보호자 동의서 문안</b> 그대로 복사해서 쓰면 돼요.</p>
      <textarea class="en-cons" id="${id}-cons" rows="11" readonly aria-label="보호자 동의서 문안">${esc(consentText())}</textarea>
      <div class="row-end"><button type="button" class="btn small" data-copy="${id}-cons">문안 복사</button></div><p class="rec-msg" id="${id}-cmsg" role="status"></p>` : ''}
      </div></details>`;
  }
  function nisDetails() {
    return `<details class="en-more" id="rnis"><summary><span class="en-sum-t">생활기록부에 옮기기 전에 꼭 확인해 주세요</span><small>초안은 출발점, 점수는 적지 않기, 글자 수</small></summary>
      <div class="rec-warn en-in" role="note"><ul>
        <li>특기사항 초안은 학생이 이수한 체험관과 학생 생각 정리에 담긴 다짐을 생활기록부 문체로 바꾼 <b>출발점</b>이에요. 학생 글을 그대로 옮기지 않아요. 선생님이 수업에서 직접 관찰한 내용으로 확인하고 고쳐 쓴 뒤 NEIS에 입력해 주세요.</li>
        <li>체험 점수와 별은 수업 참고용이에요. 생활기록부에는 점수나 순위를 적지 않아요.</li>
        <li>학교급별 글자 수 제한과 기재 요령에 맞는지 함께 확인해 주세요.</li>
      </ul></div></details>`;
  }
  // [data-open] 단추: 접힌 상자를 펴고 그 자리로 가요.
  function bindOpen(root) {
    root.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => {
      const ta = root.querySelector('#' + b.dataset.copy); if (!ta) return;
      copyText(ta.value, ta, root.querySelector('#' + b.dataset.copy.replace(/-cons$/, '-cmsg')), '문안을 복사했어요. 가정통신문에 붙여 넣어요.');
    });
    root.querySelectorAll('[data-open]').forEach(b => b.onclick = e => {
      e.preventDefault();
      const d = root.querySelector('#' + b.dataset.open); if (!d) return;
      d.open = true; try { d.scrollIntoView({ block: 'start' }); } catch (x) {}
      const s = d.querySelector('summary'); if (s && s.focus) s.focus();
    });
  }
  function page(app) {
    document.getElementById('helpbar').hidden = true;
    fileCodes = []; // 다시 들어오면 빈 화면이므로 예전에 고른 파일의 코드도 비워요
    const on = !!apiBase();
    app.innerHTML = `<section class="doc-page records en-page">
      <div class="en-band"><p class="crumb"><a href="#teacher">선생님 화면</a> › 교사 대시보드</p>
      <h1>교사 대시보드</h1>
      ${on ? '' : '<p class="lead">학생이 낸 이수 코드와 파일을 모아 한 표로 정리하고, 창의적 체험활동 특기사항 초안을 만들어요.</p>'}</div>
      ${steps(on)}
      ${privLine('rpriv')}
      ${on ? '<div id="tsrv" class="tsrv"></div>' : '<div class="en-go"><a class="btn" href="#watch">영상 시청관</a><a class="btn" href="#">체험관 해 보기</a><a class="btn ghost" href="#teacher">선생님 화면</a></div>'}
      <div class="en-mores">
      ${nisDetails()}
      ${privDetails('rpriv')}
      <details class="en-more" id="roffd"${on ? '' : ' open'}><summary><span class="en-sum-t">학생이 낸 이수 코드 붙여 넣기</span><small>${on ? '인터넷이 안 되거나 선생님 코드가 없을 때' : '코드나 파일을 모아 표로 정리해요'}</small></summary>
      <section class="rec-offline en-in" aria-labelledby="roffh">
        <h2 id="roffh">학생이 낸 이수 코드 붙여 넣기</h2>
        ${on ? '<p class="hint">인터넷이 안 되거나 선생님 코드 없이 학생이 이수 코드나 파일을 냈을 때 여기서 정리해요. 이 표는 서버로 가지 않고 이 브라우저 안에서만 만들어져요.</p>' : ''}
        <label class="q" for="rin">이수 코드 붙여 넣기 (한 줄에 하나)</label>
        <textarea id="rin" rows="7" spellcheck="false" placeholder="EDU1:..."></textarea>
        <label class="q" for="rfile">또는 학생이 저장한 파일 고르기 (여러 개 가능)</label>
        <input type="file" id="rfile" accept=".json,.txt,application/json,text/plain" multiple>
        <p class="hint" id="rfmsg" role="status"></p>
        <div class="row-end"><button type="button" class="btn ghost" id="rclr">모두 비우기</button><button type="button" class="btn primary" id="rgo">정리하기</button></div>
        <div id="rres" aria-live="polite"></div>
      </section></details>
      </div>
      <div class="row-end"><a class="btn ghost" href="#lesson">1차시 수업안</a><a class="btn ghost" href="#teacher">선생님 화면</a><a class="btn ghost" href="#">체험관 목록</a></div>
    </section>`;
    bindOpen(app);
    const run = () => render(app);
    app.querySelector('#rgo').onclick = run;
    app.querySelector('#rclr').onclick = () => { fileCodes = []; app.querySelector('#rin').value = ''; app.querySelector('#rfile').value = ''; app.querySelector('#rfmsg').textContent = ''; app.querySelector('#rres').innerHTML = ''; };
    app.querySelector('#rfile').onchange = async e => {
      const fs = [...(e.target.files || [])]; let n = 0;
      for (const f of fs) {
        let text = ''; try { text = await (f.text ? f.text() : new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsText(f); })); } catch (x) { continue; }
        const cs = codesInText(text); cs.forEach(c => fileCodes.push({ code: c, src: f.name })); n += cs.length;
      }
      app.querySelector('#rfmsg').textContent = `파일 ${fs.length}개에서 코드 ${n}개를 읽었어요. 지금까지 파일에서 모은 코드는 ${fileCodes.length}개예요.`;
      run();
    };
    if (on) server(app.querySelector('#tsrv'), { fold: true });
  }
  function collect(text) {
    const items = String(text || '').split(/\r?\n/).map((l, k) => ({ code: l, src: `${k + 1}번째 줄` })).filter(x => x.code.trim()).concat(fileCodes);
    const good = [], bad = [];
    for (const it of items) { const r = decode(it.code); if (r.ok) good.push(r.rec); else bad.push({ src: it.src, why: r.why, head: it.code.trim().slice(0, 18) }); }
    return { good, bad, total: items.length };
  }
  function render(app) {
    const { good, bad, total } = collect(app.querySelector('#rin').value);
    const out = app.querySelector('#rres');
    if (!total) { out.innerHTML = '<p class="rec-msg">붙여 넣은 코드나 고른 파일이 없어요.</p>'; return; }
    const list = merge(good);
    out.innerHTML = `<div class="rec-sum"><span><b>${list.length}</b>명</span><span>읽은 코드 <b>${good.length}</b>개</span>${bad.length ? `<span class="bad">확인 필요 <b>${bad.length}</b>개</span>` : ''}</div>
      ${bad.length ? `<div class="rec-bad"><b>읽지 못한 코드가 있어요.</b> 학생에게 코드를 다시 복사해 달라고 해 주세요.<ul>${bad.map(b => `<li>${esc(b.src)}: ${esc(b.why)} <code>${esc(b.head)}…</code></li>`).join('')}</ul></div>` : ''}
      ${list.length ? `<div class="row-end"><button type="button" class="btn primary" id="rcsv">CSV 내려받기 (엑셀용)</button></div>${resultHtml(list, { pfx: 'r', unit: '코드' })}` : ''}`;
    const csvBtn = out.querySelector('#rcsv');
    if (csvBtn) csvBtn.onclick = () => { const ok = download(`이수기록_정리_${today()}.csv`, csv(list), 'text/csv;charset=utf-8'); if (!ok) csvBtn.textContent = '이 브라우저에서는 내려받기가 안 돼요'; };
    bindResult(out);
  }

  // ---- 서버: 선생님 등록, 로그인, 받은 기록 ----
  // 로그인 표(token)는 sessionStorage 에만 둬요. 탭을 닫으면 사라지고, localStorage 에는 남기지 않아요.
  const TKEY = 'reqedu.teacher';
  const sess = {
    get() {
      try { const s = JSON.parse(sessionStorage.getItem(TKEY)); if (s && s.token && !(s.expires && Date.parse(s.expires) <= Date.now())) return s; sessionStorage.removeItem(TKEY); } catch (e) {}
      return null;
    },
    set(s) { try { sessionStorage.setItem(TKEY, JSON.stringify(s)); } catch (e) {} },
    clear() { try { sessionStorage.removeItem(TKEY); } catch (e) {} },
  };
  const LATE = '로그인 시간이 끝났어요. 다시 로그인해 주세요.';
  // 서버 기록 한 줄을 이수 코드와 같은 기록 모양으로 바꿔요.
  function fromRow(r) {
    const halls = {};
    for (const x of Array.isArray(r && r.halls) ? r.halls : []) {
      if (!x || typeof x.id !== 'string' || !hallOf(x.id)) continue;
      halls[x.id] = { lv: String(x.lv || ''), date: String(x.date || ''), sc: +x.score || 0, mx: +x.max || 0, st: +x.stars || 0, rf: String(x.reflect || '').slice(0, 2000), fx: fxOk(x.fx) };
    }
    return { sid: String(r.sid || '').slice(0, 20), name: String(r.name || '').slice(0, 20), gender: r.gender === '남' || r.gender === '여' ? r.gender : '', made: String(r.created_at || ''), halls, rid: r.id };
  }
  // fold: 교사 대시보드에서는 로그인을 앞에 두고, 등록은 접어 둬요(선생님 화면에서는 둘 다 펼쳐 보여요).
  function server(box, o) {
    if (o && o.fold) box.dataset.fold = '1';
    const s = sess.get();
    if (s) dash(box, s); else auth(box);
  }
  function auth(box, note, kind) {
    const fold = box.dataset.fold === '1';
    const reg = `<form class="tcard" id="treg" novalidate>
        <h2 class="treg-h">처음이에요: 등록하기</h2>
        <p class="hint">학교 이름, 선생님 이름, 비밀번호를 정하면 학생에게 알려 줄 선생님 코드가 나와요.</p>
        <div class="rec-form one">
          <label>학교 이름<input id="tsch" maxlength="40" autocomplete="organization"></label>
          <label>선생님 이름<input id="ttn" maxlength="20" autocomplete="name"></label>
          <label>비밀번호 (8자 이상)<input id="tpw1" type="password" maxlength="64" autocomplete="new-password"></label>
          <label>비밀번호 확인<input id="tpw2" type="password" maxlength="64" autocomplete="new-password"></label>
        </div>
        <div class="row-end"><button class="btn primary" id="tregb">등록하기</button></div>
        <p class="rec-msg" id="tregm" role="status"></p>
      </form>`;
    const log = `<form class="tcard" id="tlog" novalidate>
        <h2>로그인</h2>
        <p class="hint">등록할 때 받은 선생님 코드와 비밀번호를 넣어요. 로그인은 이 탭을 닫으면 끝나요.</p>
        <div class="rec-form one">
          <label>선생님 코드<input id="tlc" maxlength="6" autocomplete="username" autocapitalize="characters" spellcheck="false" placeholder="6자리"></label>
          <label>비밀번호<input id="tlp" type="password" maxlength="64" autocomplete="current-password"></label>
        </div>
        <div class="row-end"><button class="btn primary" id="tlogb">로그인</button></div>
        <p class="rec-msg" id="tlogm" role="status"></p>
      </form>`;
    box.innerHTML = `${note ? `<p class="rec-msg ${kind || 'err'}" role="status">${esc(note)}</p>` : ''}${fold
      ? `<div class="tauth tauth-fold">${log}<details class="tregd" id="tregd"><summary><b>처음이에요?</b> 등록해서 선생님 코드 만들기</summary>${reg}</details></div>`
      : `<div class="tauth">${reg}${log}</div>`}`;
    const $ = q => box.querySelector(q);
    const say = (el, t, k) => { el.textContent = t; el.className = 'rec-msg' + (k ? ' ' + k : ''); };
    $('#tlc').oninput = e => { const v = cleanCode(e.target.value).slice(0, 6); if (v !== e.target.value) e.target.value = v; };
    $('#treg').onsubmit = async e => {
      e.preventDefault();
      const m = $('#tregm'), school = $('#tsch').value.trim(), teacher = $('#ttn').value.trim(), p1 = $('#tpw1').value, p2 = $('#tpw2').value;
      if (!school) { say(m, '학교 이름을 써 주세요.', 'err'); $('#tsch').focus(); return; }
      if (!teacher) { say(m, '선생님 이름을 써 주세요.', 'err'); $('#ttn').focus(); return; }
      if (p1.length < 8 || p1.length > 64) { say(m, '비밀번호는 8자 이상 64자 이하로 정해 주세요.', 'err'); $('#tpw1').focus(); return; }
      if (p1 !== p2) { say(m, '비밀번호 확인이 위와 달라요. 다시 써 주세요.', 'err'); $('#tpw2').value = ''; $('#tpw2').focus(); return; }
      const b = $('#tregb'); b.disabled = true; say(m, '등록하는 중이에요…');
      const r = await api('POST', '/api/teacher/register', { school, teacher, password: p1 });
      b.disabled = false;
      if (!r.ok) { say(m, r.error, 'err'); return; }
      const code = cleanCode(r.data.code);
      $('#treg').innerHTML = `<h2>등록했어요</h2>
        <p class="hint">${esc(school)} ${esc(teacher)} 선생님의 코드예요. 학생에게는 이 코드만 알려 주고, 비밀번호는 알려 주지 않아요.</p>
        <p class="tcode-big" id="tnew" aria-label="선생님 코드 ${esc(code.split('').join(' '))}">${esc(code)}</p>
        <p class="rec-care" role="note">이 코드와 비밀번호를 꼭 적어 두세요. 비밀번호는 다시 찾을 수 없어요.</p>
        <div class="row-end"><button type="button" class="btn small" id="tcp">코드 복사</button><button type="button" class="btn small primary" id="tuse">이 코드로 로그인</button></div>
        <p class="rec-msg" id="tcpm" role="status"></p>`;
      $('#tcp').onclick = () => copyText(code, null, $('#tcpm'), '코드를 복사했어요. 비밀번호와 함께 안전한 곳에 적어 두세요.');
      $('#tuse').onclick = () => { $('#tlc').value = code; $('#tlp').focus(); };
      const big = $('#tnew'); big.setAttribute('tabindex', '-1'); big.focus();
    };
    $('#tlog').onsubmit = async e => {
      e.preventDefault();
      const m = $('#tlogm'), code = cleanCode($('#tlc').value), password = $('#tlp').value;
      if (code.length !== 6) { say(m, '선생님 코드 6자리를 써 주세요.', 'err'); $('#tlc').focus(); return; }
      if (!password) { say(m, '비밀번호를 써 주세요.', 'err'); $('#tlp').focus(); return; }
      const b = $('#tlogb'); b.disabled = true; say(m, '로그인하는 중이에요…');
      const r = await api('POST', '/api/teacher/login', { code, password });
      b.disabled = false;
      if (!r.ok) { say(m, r.error, 'err'); $('#tlp').select && $('#tlp').select(); return; }
      const d = r.data, s = { token: String(d.token || ''), expires: String(d.expires || ''), school: String(d.school || ''), teacher: String(d.teacher || ''), code: cleanCode(d.code || code) };
      if (!s.token) { say(m, '로그인 응답이 이상해요. 잠시 뒤 다시 해 주세요.', 'err'); return; }
      sess.set(s);
      dash(box, s);
    };
  }
  function dash(box, s) {
    box.innerHTML = `<div class="tdash">
      <div class="tdash-head">
        <div class="tdash-who"><small>${esc(s.school)}</small><b>${esc(s.teacher)} 선생님</b></div>
        <div class="tdash-code"><small>선생님 코드</small><b class="tcode">${esc(s.code)}</b></div>
      </div>
      <p class="hint">학생에게 이 코드를 알려 주면 ${ACC.can() ? '처음 한 번 가입하고, 체험관 배지 화면에서 기록을 보낼 수 있어요.' : '체험관 배지 화면이나 이수증 화면에서 기록을 바로 보낼 수 있어요.'}</p>
      <div class="tdash-btns">
        <button type="button" class="btn small" id="trf">새로고침</button>
        <button type="button" class="btn small primary" id="tcsv">CSV 내려받기</button>
        <button type="button" class="btn small" id="tdcsv">특기사항 초안 CSV</button>
        <button type="button" class="btn small ghost" id="tout">로그아웃</button>
        <button type="button" class="btn small ghost rec-del" id="tdel">계정 삭제</button>
      </div>
      <p class="rec-msg" id="tmsg" role="status"></p>
      ${ACC.can() ? '<details class="en-more tstu" id="tstu"><summary><span class="en-sum-t">가입한 학생 <b id="tstn"></b></span><small>비밀번호를 잊은 학생 돕기, 계정 지우기</small></summary><div class="en-in" id="tstl"></div></details>' : ''}
      <div id="tres" aria-live="polite"></div>
    </div>`;
    const $ = q => box.querySelector(q);
    const say = (t, k) => { const el = $('#tmsg'); if (!el) return; el.textContent = t; el.className = 'rec-msg' + (k ? ' ' + k : ''); };
    const late = r => { if (r.status !== 401) return false; sess.clear(); auth(box, LATE); return true; };
    let list = [];
    const load = async () => {
      say('기록을 불러오는 중이에요…');
      const r = await api('GET', '/api/teacher/rows', undefined, s.token);
      if (late(r)) return;
      if (!r.ok) { say(r.error, 'err'); return; }
      const rows = Array.isArray(r.data.rows) ? r.data.rows : [];
      list = merge(rows.slice().reverse().map(fromRow)); // 서버는 새것부터 주니, 오래된 것부터 합쳐 새 기록이 남게 해요
      const out = $('#tres');
      say(rows.length ? `${new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}에 불러왔어요.` : '');
      if (!rows.length) { out.innerHTML = '<p class="rec-empty">아직 받은 기록이 없어요. 학생에게 선생님 코드를 알려 주세요.</p>'; return; }
      const old = byYear() ? rows.filter(x => !x.until).length : 0;
      out.innerHTML = `<div class="rec-sum"><span><b>${list.length}</b>명</span><span>받은 기록 <b>${rows.length}</b>건</span></div>
        ${old ? `<p class="hint">이 가운데 ${old}건은 30일 보관으로 안내했던 예전 기록이라, 보낸 날부터 30일 뒤에 지워져요. 필요하면 먼저 CSV로 내려받아 두세요.</p>` : ''}
        <div class="row-end"><button type="button" class="btn small ghost rec-del" id="tall">받은 기록 모두 지우기</button></div>
        ${resultHtml(list, { pfx: 't', gender: true, del: true, unit: '보낸 기록' })}`;
      bindResult(out);
      out.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
        const st = list[+b.dataset.del]; if (!st || !st.rids.length) return;
        ask(`${st.sid} ${st.name} 학생이 보낸 기록 ${st.rids.length}건을 서버에서 지울까요? 지우면 되돌릴 수 없어요.`, () => del({ ids: st.rids }, `${st.sid} ${st.name} 학생의 기록을 지웠어요.`));
      });
      $('#tall').onclick = () => ask(`받은 기록 ${rows.length}건을 서버에서 모두 지울까요? 지우면 되돌릴 수 없어요. 필요하면 먼저 CSV를 내려받아 두세요.`, () => del({ all: true }, '받은 기록을 모두 지웠어요.'));
    };
    const del = async (body, done) => {
      const r = await api('DELETE', '/api/teacher/rows', body, s.token);
      if (late(r)) return;
      if (!r.ok) { say(r.error, 'err'); return; }
      await load(); say(done, 'ok');
    };
    // 가입한 학생: 목록, 임시 비밀번호, 계정 지우기. 진행 중인 기록의 내용은 서버가 보내지 않아요(마친 체험관 수만).
    const students = async msg => {
      const box2 = $('#tstl'); if (!box2) return;
      const r = await api('GET', '/api/teacher/students', undefined, s.token);
      if (late(r)) return;
      if (!r.ok) { box2.innerHTML = `<p class="rec-msg err">${esc(r.error)}</p>`; return; }
      const L = Array.isArray(r.data.students) ? r.data.students : [], day = t => { const d = new Date(t); return isNaN(d) ? '' : `${d.getMonth() + 1}월 ${d.getDate()}일`; };
      $('#tstn').textContent = `${L.length}명`;
      box2.innerHTML = `${msg || ''}${L.length > 12 ? '<label class="tfind">학번이나 이름으로 찾기<input id="tsf" autocomplete="off" placeholder="예: 101 또는 홍"></label>' : ''}${L.length ? `<div class="rec-table"><table class="stack"><thead><tr><th>학번</th><th>이름</th><th>마친 체험관</th><th>가입한 날</th><th>마지막 저장</th><th>비밀번호</th><th>계정</th></tr></thead><tbody>${L.map((x, k) => `<tr><td>${esc(x.sid)}</td><td><b>${esc(x.name)}</b></td><td>${+x.done_n || 0}개</td><td>${esc(day(x.created_at))}</td><td>${esc(day(x.updated_at))}</td><td><button type="button" class="btn small" data-rp="${k}" aria-label="${esc(x.sid + ' ' + x.name)} 임시 비밀번호 만들기">임시 비밀번호</button>${x.must_change ? '<br><small>학생이 아직 안 바꿈</small>' : ''}</td><td><button type="button" class="btn small ghost rec-del" data-rd="${k}" aria-label="${esc(x.sid + ' ' + x.name)} 계정 지우기">지우기</button></td></tr>`).join('')}</tbody></table></div>` : '<p class="rec-empty">아직 가입한 학생이 없어요. 학생에게 선생님 코드를 알려 주면 처음 들어올 때 가입할 수 있어요.</p>'}
        <p class="hint">점수와 생각 정리는 학생이 ‘선생님께 보내기’를 눌러야 아래 받은 기록에 나와요. 모르는 이름이 있으면 지워 주세요.</p>`;
      const sf = box2.querySelector('#tsf'); if (sf) sf.oninput = () => { const q = sf.value.trim(); box2.querySelectorAll('tbody tr').forEach((tr, k) => { tr.hidden = !!q && !L[k].sid.startsWith(q) && !L[k].name.includes(q); }); };
      box2.querySelectorAll('[data-rp]').forEach(b => b.onclick = () => { const x = L[+b.dataset.rp]; ask(`${x.sid} ${x.name} 학생의 비밀번호를 임시 비밀번호로 바꿀까요? 지금 비밀번호로는 더 로그인할 수 없고, 기록은 그대로 남아요.`, async () => {
        const pw = ACC.tempPw(); let q; try { q = await api('POST', '/api/teacher/students/reset', { id: x.id, pass: await ACC.stretch(cleanCode(s.code), x.sid, pw) }, s.token); } catch (e) { q = { ok: false, error: '이 브라우저에서는 비밀번호를 만들 수 없어요.' }; }
        if (late(q)) return;
        await students(q.ok ? `<div class="tpw" role="status"><p><b>${esc(x.sid)} ${esc(x.name)}</b> 학생의 임시 비밀번호</p><p class="tcode-big">${esc(pw)}</p><p class="hint">학생에게만 알려 주세요. 이 화면을 벗어나면 다시 볼 수 없어요. 학생이 로그인하면 새 비밀번호를 정하게 돼요.</p></div>` : `<p class="rec-msg err">${esc(q.error)}</p>`);
        box2.scrollIntoView({ block: 'nearest' });
      }, '바꾸기'); });
      box2.querySelectorAll('[data-rd]').forEach(b => b.onclick = () => { const x = L[+b.dataset.rd]; ask(`${x.sid} ${x.name} 학생의 계정과 진행 기록을 서버에서 지울까요? 되돌릴 수 없어요. 이미 받은 기록은 아래에 그대로 남아요.`, async () => {
        const q = await api('DELETE', '/api/teacher/students', { ids: [x.id] }, s.token); if (late(q)) return;
        await students(`<p class="rec-msg ${q.ok ? 'ok' : 'err'}" role="status">${esc(q.ok ? `${x.sid} ${x.name} 학생의 계정을 지웠어요.` : q.error)}</p>`);
      }); });
    };
    $('#trf').onclick = () => { load(); students(); };
    $('#tdcsv').onclick = () => {
      if (!list.length) { say('아직 받은 기록이 없어요.', 'err'); return; }
      const ok = download(`특기사항_초안_${cleanCode(s.code)}_${today().replace(/-/g, '')}.csv`, draftsCsv(list, true), 'text/csv;charset=utf-8');
      say(ok ? '특기사항 초안 CSV를 내려받았어요. 선생님 관찰로 고쳐 쓴 뒤 NEIS에 넣어 주세요.' : '이 브라우저에서는 내려받기가 안 돼요.', ok ? 'ok' : 'err');
    };
    $('#tcsv').onclick = async () => {
      const b = $('#tcsv'); b.disabled = true; say('CSV를 만드는 중이에요…');
      const res = await request('GET', '/api/teacher/csv', undefined, s.token);
      b.disabled = false;
      if (!res) { say(NET, 'err'); return; }
      if (!res.ok) { let d = null; try { d = await res.json(); } catch (e) {} if (late({ status: res.status })) return; say((d && d.error) || `CSV를 받지 못했어요 (${res.status}).`, 'err'); return; }
      let data;
      try { data = res.blob ? await res.blob() : null; } catch (e) { data = null; }
      if (!data) { let t = ''; try { t = await res.text(); } catch (e) {} data = t.charCodeAt(0) === 0xFEFF ? t : '\ufeff' + t; } // 엑셀 한글 깨짐 막기
      const ok = download(`필수교육_이수기록_${cleanCode(s.code)}_${today().replace(/-/g, '')}.csv`, data, 'text/csv;charset=utf-8');
      say(ok ? 'CSV를 내려받았어요. 학생 글이 들어 있으니 학교 지침에 따라 보관하고 다 쓰면 지워 주세요.' : '이 브라우저에서는 내려받기가 안 돼요.', ok ? 'ok' : 'err');
    };
    $('#tout').onclick = async () => { const t = s.token; sess.clear(); auth(box, '로그아웃했어요.', 'ok'); await request('POST', '/api/teacher/logout', undefined, t); };
    $('#tdel').onclick = () => askPassword(async password => {
      const r = await api('DELETE', '/api/teacher/account', { password }, s.token);
      if (!r.ok) return r; // 비밀번호가 틀렸는지 로그인 시간이 끝났는지는 서버 안내 글로 보여 줘요
      sess.clear(); auth(box, '계정과 받은 기록을 모두 지웠어요. 이 선생님 코드는 이제 쓸 수 없어요.', 'ok');
      return { ok: true };
    });
    load(); students();
  }
  const ask = (text, yes, label) => (typeof confirmBox === 'function' ? confirmBox(text, yes, label) : (window.confirm(text) && yes()));
  // 계정 삭제: 비밀번호를 한 번 더 받아요.
  function askPassword(go) {
    const d = document.createElement('div'); d.className = 'modal';
    d.innerHTML = `<form class="box" role="dialog" aria-modal="true" aria-labelledby="tdt"><p id="tdt"><b>계정을 지울까요?</b><br>선생님 계정과 학생들이 보낸 기록${ACC.can() ? ', 이 코드로 가입한 학생들의 계정과 진행 기록' : ''}이 서버에서 모두 지워지고, 선생님 코드도 더는 쓸 수 없어요. 되돌릴 수 없으니 필요하면 먼저 CSV를 내려받아 두세요.</p>
      <label class="q" for="tdpw">확인을 위해 비밀번호를 한 번 더 넣어요</label>
      <input id="tdpw" type="password" autocomplete="current-password" maxlength="64">
      <p class="hint" id="tdm" role="status"></p>
      <div class="row-end"><button type="button" class="btn ghost" data-n>취소</button><button class="btn danger" id="tdgo">계정 지우기</button></div></form>`;
    document.body.appendChild(d);
    const pw = d.querySelector('#tdpw'), m = d.querySelector('#tdm'), go2 = d.querySelector('#tdgo');
    pw.focus();
    d.querySelector('[data-n]').onclick = () => d.remove();
    d.querySelector('form').onsubmit = async e => {
      e.preventDefault();
      if (!pw.value) { m.textContent = '비밀번호를 넣어 주세요.'; pw.focus(); return; }
      go2.disabled = true; m.textContent = '지우는 중이에요…';
      const r = await go(pw.value);
      go2.disabled = false;
      if (r && r.ok) { d.remove(); return; }
      m.textContent = (r && r.error) || '지우지 못했어요.'; pw.select && pw.select();
    };
  }

  return { api, PFX, check, build, fxOf, fxParse, encode, decode, codesInText, merge, draft, phrase, traits, csv, draftsCsv, neisBytes, panel, bindPanel, page, collect, sidProblem, fromRow, steps, privLine, privDetails, bindOpen, mount: server, on: () => !!apiBase() };
})();
