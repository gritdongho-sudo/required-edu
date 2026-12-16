// 이수 기록: 학생은 기기에 남은 체험 결과로 "이수 코드"나 파일을 만들고, 선생님은 #records 에서 여러 학생 기록을 한 표로 모아요.
// 모든 처리는 브라우저 안에서만 해요. 어떤 서버나 외부 서비스로도 보내지 않아요.
//
// 이수 코드 모양: EDU1:<본문>.<확인값>
//   본문   = 기록 JSON 을 UTF-8 로 바꾼 뒤 base64 로 적은 것
//   확인값 = 본문으로 계산한 짧은 값(FNV-1a 32비트, 36진수 6자리)
// 확인값은 복사하다 글자가 빠지거나 바뀐 것을 알아채기 위한 것일 뿐, 보안 장치가 아니에요.
// 누구나 다시 계산할 수 있으니 위조를 막지 못해요. 기록이 맞는지는 선생님이 수업에서 본 것과 함께 확인해요.
//
// 기록 JSON: { v: 1, s: 학번, n: 이름, d: 만든 날(YYYY-MM-DD), h: [[관id, 학교급, 완료일, 점수, 만점, 별, 생각 정리], ...] }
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

  // 학생 기기의 진행 기록(S.done)에서 기록을 만들어요. ids 를 주면 그 관만 넣어요.
  function build(sid, name, ids) {
    const list = (ids || Object.keys(S.done || {})).filter(id => S.done[id]).sort((a, b) => order(a) - order(b));
    return { v: 1, s: String(sid).trim(), n: String(name).trim(), d: today(), h: list.map(id => { const x = S.done[id]; return [id, x.level || S.level, dayOf(x), +x.score || 0, +x.max || 0, +x.stars || 0, String(x.reflect || '')]; }) };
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
      halls[x[0]] = { lv: String(x[1] || ''), date: String(x[2] || ''), sc: +x[3] || 0, mx: +x[4] || 0, st: +x[5] || 0, rf: String(x[6] || '').slice(0, 2000) };
    }
    return { ok: true, rec: { sid: r.s.slice(0, 20), name: r.n.slice(0, 20), made: String(r.d || ''), halls } };
  }
  // 파일 내용(학생이 저장한 .json 또는 코드가 담긴 글 파일)에서 코드를 꺼내요.
  function codesInText(text) {
    let o = null; try { o = JSON.parse(text); } catch (e) {}
    if (o && typeof o === 'object') return o.code ? [String(o.code)] : [];
    return String(text).split(/\r?\n/).filter(l => l.trim());
  }

  // 같은 학번+이름은 한 학생으로 합치고, 관마다 가장 최근 완료일 기록을 남겨요.
  function merge(recs) {
    const map = new Map();
    for (const r of recs) {
      const key = r.sid + '\u0000' + r.name;
      const st = map.get(key) || { sid: r.sid, name: r.name, halls: {}, n: 0 };
      st.n++;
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
    const raw = String(text).replace(/[‘’“”"'`]/g, '').replace(EMOJI, '').replace(/[ \t]+/g, ' ').trim(), t = raw.replace(/\s+/g, ' ');
    if (t.length < 10 || risky(t)) return '';
    const ss = raw.replace(/([.!?。])\s+/g, '$1\n').split(/\n+/).map(s => s.trim()).filter(s => s.length >= 6);
    let s = ss.find(x => /겠|할 것/.test(x)) || ss.find(x => /해야|하고 싶|할 수 있/.test(x)) || ss[0] || t;
    s = s.replace(/[.!?。]+$/, '');
    if (s.length > 48) { const cut = s.slice(0, 48).replace(/[\uD800-\uDBFF]$/, ''), sp = cut.lastIndexOf(' '); s = (sp > 20 ? cut.slice(0, sp) : cut) + '…'; }
    return s;
  }
  // 특기사항 초안: 이수한 체험관과 학생이 직접 쓴 생각 정리의 구절만으로 만들어요. 점수, 별, 이름은 넣지 않아요.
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
    const picks = list.map(id => ({ id, p: phrase(st.halls[id].rf), n: st.halls[id].rf.trim().length })).filter(x => x.p).sort((a, b) => b.n - a.n)
      .filter(x => !seen.has(x.p) && seen.add(x.p)).slice(0, 3).sort((a, b) => order(a.id) - order(b.id));
    const parts = [head];
    for (const x of picks) {
      const act = (typeof GOALS !== 'undefined' && GOALS[x.id] && GOALS[x.id].act) || `${shortTopic(x.id)} 체험 활동`;
      const last = x.p.charCodeAt(x.p.length - 1), josa = last >= 0xAC00 && last <= 0xD7A3 && (last - 0xAC00) % 28 ? '이라고' : '라고';
      const line = `${shortTopic(x.id).replace(/\s*,\s*/g, '·')} 체험관의 ${act}에 참여한 뒤 ‘${x.p}’${josa} 자기 생각을 글로 정리함.`;
      if ([...parts, line].join(' ').length > limit) break;
      parts.push(line);
    }
    return parts.join(' ');
  }

  const cell = v => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  // 엑셀에서 한글이 깨지지 않도록 맨 앞에 BOM 을 붙여요.
  function csv(list) {
    const cols = HALLS.map(h => h.id);
    const head = ['학번', '이름', '학교급', '이수 체험관 수', ...cols.flatMap(id => [`${shortTopic(id)} 완료일`, `${shortTopic(id)} 체험 점수(참고용)`, `${shortTopic(id)} 생각 정리`]), '특기사항 초안(교사 검토 후 고쳐 쓰기)'];
    const rows = list.map(st => [st.sid, st.name, levels(st), ids(st).length, ...cols.flatMap(id => { const x = st.halls[id]; return x ? [x.date, `${x.sc} (만점 ${x.mx})`, x.rf] : ['', '', '']; }), draft(st)]);
    return '﻿' + [head, ...rows].map(r => r.map(cell).join(',')).join('\r\n');
  }

  async function copyText(text, el, out, okMsg) {
    try { await navigator.clipboard.writeText(text); out.textContent = okMsg; return; } catch (e) {}
    try { if (el) { el.hidden = false; el.select(); } if (document.execCommand('copy')) { out.textContent = okMsg; return; } } catch (e) {}
    out.textContent = '복사가 막혔어요. 상자 안 글을 길게 눌러 직접 복사해 주세요.';
  }
  function download(name, text, type) {
    try {
      const url = URL.createObjectURL(new Blob([text], { type }));
      const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000); return true;
    } catch (e) { return false; }
  }

  // ---- 학생 화면: 이수 기록 만들기 ----
  // one: 방금 마친 관 id (있으면 "이번 체험관만"을 고를 수 있어요). open: 처음부터 펼쳐 둘지.
  function panel({ one, open } = {}) {
    const n = Object.keys(S.done || {}).filter(id => S.done[id]).length;
    return `<details class="rec-panel no-print"${open ? ' open' : ''}>
      <summary><span class="rec-ico" aria-hidden="true">✎</span><span><b>선생님께 낼 이수 기록 만들기</b><small>창의적 체험활동 기록에 쓰일 수 있어요</small></span></summary>
      <div class="rec-body">
        <p class="hint">학번과 이름은 내가 직접 써요. 기록은 이 기기에서만 만들어지고, 내가 선생님께 내기 전에는 어디로도 가지 않아요.</p>
        <div class="rec-form">
          <label>학번<input id="rsid" maxlength="12" autocomplete="off" inputmode="numeric" placeholder="예: 30215" value="${esc(S.sid || '')}"></label>
          <label>이름<input id="rnm" maxlength="20" autocomplete="off" placeholder="내 이름" value="${esc(S.name || '')}"></label>
        </div>
        ${one ? `<div class="seg rec-scope" role="radiogroup" aria-label="넣을 기록"><button type="button" role="radio" aria-checked="false" data-rs="one">이번 체험관만</button><button type="button" role="radio" aria-checked="true" class="on" data-rs="all">마친 체험관 모두 (${n}개)</button></div>` : `<p class="hint">마친 체험관 ${n}개의 기록이 들어가요.</p>`}
        <p class="hint">기록에는 체험관별 완료일, 학교급, 체험 점수, 내가 쓴 생각 정리가 들어가요.</p>
        <div class="row-end"><button type="button" class="btn primary" id="rmk">이수 코드 만들기</button></div>
        <p class="rec-msg" id="rmsg" role="status"></p>
        <div class="rec-out" id="rout" hidden>
          <label class="q" for="rcode">내 이수 코드</label>
          <textarea id="rcode" readonly rows="3"></textarea>
          <div class="row-end"><button type="button" class="btn small" id="rcp">코드 복사</button><button type="button" class="btn small" id="rdl">파일로 저장</button></div>
          <p class="hint">선생님이 알려 준, 선생님만 볼 수 있는 곳(과제 제출함 등)에 코드를 붙여 넣거나 저장한 파일을 내요. 친구들이 다 보는 게시판에는 올리지 않아요. 코드는 한 글자라도 바뀌면 읽히지 않아요.</p>
        </div>
        <div class="rec-wipe">
          <p class="hint">학번, 이름, 체험 기록은 이 기기에 남아요. 여럿이 함께 쓰는 기기라면 코드를 낸 뒤 꼭 지워 주세요.</p>
          <div class="row-end"><button type="button" class="btn small ghost" id="rwipe">이 기기에서 내 기록 지우기</button></div>
        </div>
      </div>
    </details>`;
  }
  function bindPanel(root, one) {
    if (!root.querySelector('#rmk')) return;
    let scope = 'all';
    root.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => {
      scope = b.dataset.rs;
      root.querySelectorAll('[data-rs]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-checked', on); });
      root.querySelector('#rout').hidden = true;
    });
    const msg = t => root.querySelector('#rmsg').textContent = t;
    let last = null;
    root.querySelector('#rmk').onclick = () => {
      const sid = root.querySelector('#rsid').value.trim(), nm = root.querySelector('#rnm').value.trim();
      if (!sid) { msg('학번을 써 주세요.'); root.querySelector('#rsid').focus(); return; }
      if (!nm) { msg('이름을 써 주세요.'); root.querySelector('#rnm').focus(); return; }
      S.sid = sid; S.name = nm; save();
      const rec = build(sid, nm, scope === 'one' && one ? [one] : null);
      if (!rec.h.length) { msg('아직 마친 체험관이 없어요.'); return; }
      const code = encode(rec);
      last = { rec, code };
      root.querySelector('#rcode').value = code;
      root.querySelector('#rout').hidden = false;
      msg(`체험관 ${rec.h.length}개의 기록으로 코드를 만들었어요.`);
    };
    // 함께 쓰는 기기: 다음 학생에게 학번, 이름, 기록이 보이지 않게 지워요. 선생님이 이 기기에서 바꾼 영상(S.vid)은 남겨요.
    root.querySelector('#rwipe').onclick = () => confirmBox('이 기기에 남은 내 학번, 이름, 체험 기록을 모두 지울까요? 이수 코드를 아직 내지 않았다면 먼저 복사해 두세요.', () => {
      S = Object.assign({ level: S.level, done: {}, name: '' }, S.vid ? { vid: S.vid } : {}); save();
      if (location.hash && location.hash !== '#') location.hash = ''; else route();
    });
    root.querySelector('#rcp').onclick = () => last && copyText(last.code, root.querySelector('#rcode'), root.querySelector('#rmsg'), '코드를 복사했어요. 선생님이 알려 준 곳에 붙여 넣어요.');
    root.querySelector('#rdl').onclick = () => {
      if (!last) return;
      const r = last.rec;
      const file = { format: '필수교육 체험관 이수 기록', code: last.code, 학번: r.s, 이름: r.n, 만든날: r.d,
        체험관: r.h.map(x => ({ 주제: topicOf(x[0]), 학교급: lvName(x[1]), 완료일: x[2], 체험점수: `${x[3]} / ${x[4]}`, 생각정리: x[6] })),
        안내: '선생님은 code 값을 읽어요. 아래 내용을 고치면 code 와 달라져도 code 가 기준이에요.' };
      const ok = download(`이수기록_${r.s.replace(/[^\w가-힣-]/g, '')}_${r.d}.json`, JSON.stringify(file, null, 2), 'application/json');
      msg(ok ? '파일을 저장했어요. 다운로드 폴더를 확인해요.' : '이 브라우저에서는 파일 저장이 안 돼요. 코드 복사를 써 주세요.');
    };
  }

  // ---- 선생님 화면: #records ----
  let fileCodes = [];
  function page(app) {
    document.getElementById('helpbar').hidden = true;
    fileCodes = []; // 다시 들어오면 빈 화면이므로 예전에 고른 파일의 코드도 비워요
    app.innerHTML = `<section class="doc-page records">
      <p class="crumb"><a href="#teacher">선생님용 안내</a> › 이수 기록 정리</p>
      <h1>이수 기록 정리</h1>
      <p class="lead">학생이 낸 이수 코드와 파일을 모아 한 표로 정리하고, 창의적 체험활동 특기사항 초안을 만들어요.</p>
      <div class="rec-steps"><div><b>1</b>학생이 배지나 이수증 화면에서 <em>이수 코드</em>를 만들어 내요</div><div><b>2</b>여기에 코드를 붙여 넣거나 파일을 골라요</div><div><b>3</b>표와 CSV로 확인하고, 초안은 선생님 관찰로 고쳐 써요</div></div>
      <div class="rec-warn" role="note"><b>생활기록부에 옮기기 전에 꼭 확인해 주세요</b><ul>
        <li>특기사항 초안은 학생이 이수한 체험관과 학생이 직접 쓴 생각 정리에서 고른 구절로만 만든 <b>출발점</b>이에요. 선생님이 수업에서 직접 관찰한 내용으로 확인하고 고쳐 쓴 뒤 NEIS에 입력해 주세요.</li>
        <li>체험 점수와 별은 수업 참고용이에요. 생활기록부에는 점수나 순위를 적지 않아요.</li>
        <li>학교급별 글자 수 제한과 기재 요령에 맞는지 함께 확인해 주세요.</li>
        <li>정리는 이 브라우저 안에서만 해요. 어떤 서버로도 보내지 않아요. 내려받은 CSV에는 학생 글이 들어 있으니 학교 개인정보 보호 지침에 따라 보관하고 다 쓰면 지워 주세요.</li>
      </ul></div>
      <label class="q" for="rin">이수 코드 붙여 넣기 (한 줄에 하나)</label>
      <textarea id="rin" rows="7" spellcheck="false" placeholder="EDU1:..."></textarea>
      <label class="q" for="rfile">또는 학생이 저장한 파일 고르기 (여러 개 가능)</label>
      <input type="file" id="rfile" accept=".json,.txt,application/json,text/plain" multiple>
      <p class="hint" id="rfmsg" role="status"></p>
      <div class="row-end"><button type="button" class="btn ghost" id="rclr">모두 비우기</button><button type="button" class="btn primary" id="rgo">정리하기</button></div>
      <div id="rres" aria-live="polite"></div>
      <div class="row-end"><a class="btn ghost" href="#teacher">선생님용 안내</a><a class="btn ghost" href="#">체험관 목록</a></div>
    </section>`;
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
    const list = merge(good), all = typeof halls === 'function' ? halls().length : HALLS.length;
    const row = st => {
      const [sc, mx] = sums(st), care = careOf(st).length;
      return `<tr><td>${esc(st.sid)}</td><td><b>${esc(st.name)}</b>${st.n > 1 ? `<br><small>코드 ${st.n}개 합침</small>` : ''}${care ? '<br><span class="ev warn">생각 정리 직접 확인</span>' : ''}</td><td>${esc(levels(st))}</td><td><b>${ids(st).length}</b> / ${all}</td>
        <td><ul class="rec-halls">${ids(st).map(id => { const x = st.halls[id]; return `<li><b>${esc(shortTopic(id))}</b> <span>${esc(x.date || '날짜 없음')}</span> <span>${x.sc}/${x.mx}</span> <span>${x.rf.trim().length}자</span></li>`; }).join('')}</ul></td>
        <td>${sc} / ${mx}</td><td>${chars(st)}자</td><td><a class="btn small" href="#records" data-dr="${esc(st.sid + '|' + st.name)}">초안</a></td></tr>`;
    };
    out.innerHTML = `<div class="rec-sum"><span><b>${list.length}</b>명</span><span>읽은 코드 <b>${good.length}</b>개</span>${bad.length ? `<span class="bad">확인 필요 <b>${bad.length}</b>개</span>` : ''}</div>
      ${bad.length ? `<div class="rec-bad"><b>읽지 못한 코드가 있어요.</b> 학생에게 코드를 다시 복사해 달라고 해 주세요.<ul>${bad.map(b => `<li>${esc(b.src)}: ${esc(b.why)} <code>${esc(b.head)}…</code></li>`).join('')}</ul></div>` : ''}
      ${list.length ? `<div class="row-end"><button type="button" class="btn primary" id="rcsv">CSV 내려받기 (엑셀용)</button></div>
      <div class="rec-table"><table class="stack"><thead><tr><th>학번</th><th>이름</th><th>학교급</th><th>체험관 수</th><th>체험관별 완료일 · 점수 · 생각 정리 글자 수</th><th>점수 합계 (참고)</th><th>생각 정리 글자 수</th><th>특기사항</th></tr></thead><tbody>${list.map(row).join('')}</tbody></table></div>
      <h2>특기사항 초안</h2>
      <p class="rf-note">초안은 그대로 붙여 넣지 말고, 선생님이 관찰한 내용으로 확인하고 고쳐 쓴 뒤 NEIS에 입력해 주세요. 점수는 넣지 않았어요.</p>
      <div class="rec-drafts">${list.map((st, k) => { const t = draft(st), care = careOf(st); return `<article class="rec-draft" id="dr-${k}" data-key="${esc(st.sid + '|' + st.name)}">
        <h3><span>${esc(st.sid)}</span> ${esc(st.name)}</h3>
        ${care.length ? `<p class="rec-care">${esc(care.map(shortTopic).join(', '))} 생각 정리에 죽음, 자해, 자살과 관련된 표현이 있어요. 초안에서는 뺐어요. 학생이 쓴 글을 직접 읽고, 마음이 힘들다는 뜻이면 바로 상담 선생님과 이어 주세요.</p>` : ''}
        <label class="rec-sr" for="dt-${k}">${esc(st.sid)} 특기사항 초안</label>
        <textarea id="dt-${k}" rows="5">${esc(t)}</textarea>
        <div class="rec-dfoot"><span class="count" data-cnt>${t.length}자</span><span class="rec-cpm" role="status"></span><button type="button" class="btn small" data-cp="${k}">초안 복사</button></div>
        <details><summary>학생이 쓴 생각 정리 보기</summary><ul class="rec-rf">${ids(st).map(id => `<li><b>${esc(shortTopic(id))}</b> ${esc(st.halls[id].rf)}</li>`).join('')}</ul></details>
      </article>`; }).join('')}</div>` : ''}`;
    const csvBtn = out.querySelector('#rcsv');
    if (csvBtn) csvBtn.onclick = () => { const ok = download(`이수기록_정리_${today()}.csv`, csv(list), 'text/csv;charset=utf-8'); if (!ok) csvBtn.textContent = '이 브라우저에서는 내려받기가 안 돼요'; };
    out.querySelectorAll('[data-dr]').forEach(a => a.onclick = e => { e.preventDefault(); const el = [...out.querySelectorAll('.rec-draft')].find(x => x.dataset.key === a.dataset.dr); if (el) { el.scrollIntoView({ block: 'center' }); el.querySelector('textarea').focus({ preventScroll: true }); } });
    out.querySelectorAll('.rec-draft textarea').forEach(ta => ta.oninput = () => { ta.closest('.rec-draft').querySelector('[data-cnt]').textContent = ta.value.length + '자'; });
    out.querySelectorAll('[data-cp]').forEach(b => b.onclick = () => { const art = b.closest('.rec-draft'), ta = art.querySelector('textarea'); copyText(ta.value, ta, art.querySelector('.rec-cpm'), '복사했어요. NEIS에 넣기 전에 고쳐 써 주세요.'); });
  }

  return { PFX, check, build, encode, decode, codesInText, merge, draft, phrase, csv, panel, bindPanel, page, collect };
})();
