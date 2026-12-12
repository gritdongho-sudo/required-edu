// 화면 흐름: 허브 -> 체험관(브리핑 -> 라운드 -> 결정의 순간 -> 생각 정리 -> 배지) -> 이수증. 교사용 페이지는 #teacher.
const LEVELS = { e: { name: '초등', school: '가상초등학교', min: 15 }, m: { name: '중등', school: '가상중학교', min: 20 }, h: { name: '고등', school: '가상고등학교', min: 40 } };
const KEY = 'reqedu.v1';
const store = {
  get() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
  set(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) {} },
};
let S = Object.assign({ level: CONFIG.DEFAULT_LEVEL || 'm', done: {}, name: '' }, store.get());
const save = () => store.set(S);
const app = document.getElementById('app');
new MutationObserver(() => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; } }).observe(document.getElementById('app'), { childList: true, subtree: true });
const halls = () => HALLS.filter(h => CONFIG.HALLS[h.id] !== false);
const fits = x => !x.lv || x.lv.includes(S.level);
const onlyOk = x => !x.only || x.only === S.level;
const sub = s => String(s).replace(/가상중학교/g, LEVELS[S.level].school);
const DANGER = ['죽고 싶', '죽을래', '자해', '사라지고 싶', '살기 싫'];

function levelSwitch() {
  return `<div class="seg" role="radiogroup" aria-label="학교급">${Object.entries(LEVELS).map(([k, v]) => `<button role="radio" aria-checked="${S.level === k}" class="${S.level === k ? 'on' : ''}" data-lv="${k}">${v.name}</button>`).join('')}</div>`;
}
function bindLevel() {
  app.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { S.level = b.dataset.lv; save(); route(); });
}
function helpBar(h) {
  const rows = h.help.map(id => HELP[id]).filter(x => x && x.tel !== null);
  document.getElementById('helpbar').innerHTML = rows.length ? `<b>도움이 필요하면</b>` + rows.map(x => x.tel
    ? `<a href="tel:${esc(x.tel)}">${esc(x.name)} <strong>${esc(x.tel)}</strong>${x.sms && x.sms !== x.tel ? ` (문자 ${esc(x.sms)})` : ''}</a>`
    : `<span>${esc(x.name)}</span>`).join('') : '';
  document.getElementById('helpbar').hidden = !rows.length;
}

function hub() {
  document.getElementById('helpbar').hidden = true;
  const hs = halls(), n = hs.filter(h => S.done[h.id]).length;
  app.innerHTML = `
  <section class="hero">
    <div class="hero-copy">
      <h1>학교 필수교육 체험관</h1>
      <p>읽고 듣는 대신 직접 판정하고, 고르고, 결정해요. 체험관 하나를 마치면 배지를 받고, 모두 마치면 이수증이 나와요.</p>
      <div class="hero-row">${levelSwitch()}<span class="prog">${n} / ${hs.length} 관 완료</span></div>
    </div>
    <div class="board">${hs.map((h, k) => {
      const d = S.done[h.id];
      return `<a class="hall-tile p-${h.id}${d ? ' done' : ''}" href="#hall-${h.id}" style="--c:${h.color};--cs:${h.cs}">
        <span class="tile-no">${k + 1}</span><span class="mark">${ART.icon(h.id)}</span>
        <span class="topic">${esc(h.topic)}</span>
        <strong>${esc(h.title)}</strong>
        <span class="sum">${esc(h.summary)}</span>
        <span class="state">${d ? `배지 획득 · ${'★'.repeat(d.stars)}${'☆'.repeat(3 - d.stars)}` : `${h.rounds.filter(fits).length}라운드 + 결정의 순간`}</span>
      </a>`; }).join('')}</div>
  </section>
  <section class="panel route">
    <div class="route-head"><h2>내 말판</h2><p class="hint">한 칸씩 마치면 말이 앞으로 가요.</p></div>
    ${ART.board(hs, S.done)}
  </section>
  <section class="band">
    <div class="steps-line">${['브리핑 카드', '미니게임 라운드', '결정의 순간', '생각 정리', '배지'].map((s, k) => `<div><b>${k + 1}</b>${s}</div>`).join('')}</div>
    <div class="band-row">
      ${n === hs.length && hs.length ? '<a class="btn primary big" href="#cert">이수증 받기</a>' : `<p class="hint">모든 체험관을 마치면 이수증 버튼이 열려요.</p>`}
      <a class="btn ghost" href="#teacher">선생님용 안내와 편성 기준표</a>
      <button class="btn ghost" id="reset">처음부터 다시</button>
    </div>
  </section>`;
  bindLevel();
  app.querySelector('#reset').onclick = () => confirmBox('이 기기에 저장된 진행 기록을 모두 지울까요?', () => { S = { level: S.level, done: {}, name: '' }; save(); route(); });
}

function confirmBox(msg, yes) {
  const d = document.createElement('div'); d.className = 'modal';
  d.innerHTML = `<div class="box" role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="row-end"><button class="btn ghost" data-n>취소</button><button class="btn danger" data-y>지우기</button></div></div>`;
  document.body.appendChild(d); d.querySelector('[data-n]').focus();
  d.querySelector('[data-n]').onclick = () => d.remove();
  d.querySelector('[data-y]').onclick = () => { d.remove(); yes(); };
}

function hallRun(h) {
  helpBar(h);
  const cards = h.cards.filter(fits).filter(onlyOk);
  const rounds = h.rounds.filter(fits).map(r => Object.assign({}, r, r.items ? { items: r.items.filter(fits) } : {}, r.lines ? { lines: r.lines.filter(fits) } : {}));
  const res = { rounds: [], scenario: null, reflect: '' };
  const total = rounds.length + 4; // 브리핑, 라운드들, 결정, 생각, 배지
  const steps = ['브리핑', ...rounds.map((r, i) => `라운드 ${i + 1}`), '결정', '생각', '배지'];
  const head = (k, label) => `<div class="hall-head p-${h.id}" style="--c:${h.color};--cs:${h.cs}">
    <a href="#" class="btn small back">체험관 목록</a><span class="mark sm">${ART.icon(h.id)}</span><div><small>${esc(h.topic)}</small><h2>${esc(h.title)}</h2></div><span class="lvtag">${LEVELS[S.level].name}</span></div>
    <ol class="dots" style="--c:${h.color};--cs:${h.cs}" aria-label="진행 ${Math.max(k + 1, 0)} / ${total}">${steps.map((t, i) => `<li class="${i < k ? 'done' : i === k ? 'now' : ''}"${i === k ? ' aria-current="step"' : ''}><b>${i < k ? '✓' : i + 1}</b><span>${esc(t)}</span></li>`).join('')}</ol>
    <p class="stage">${esc(label)}</p>`;

  const intro = () => {
    app.innerHTML = head(-1, '시작') + `<section class="panel" style="--c:${h.color};--cs:${h.cs}">
      <p class="lead">${esc(h.summary)}</p>
      <ol class="plan"><li>브리핑 카드 ${cards.length}장</li>${rounds.map(r => `<li>${esc(r.title)}</li>`).join('')}<li>${esc(h.scenario.title)}</li><li>생각 정리</li><li>배지: ${esc(h.badge)}</li></ol>
      <p class="hint">체험 속 사람, 학교, 가게는 모두 가상이에요. 40분 안팎이 걸려요.</p>
      <div class="row-end"><button class="btn primary big" id="go">시작하기</button></div></section>`;
    app.querySelector('#go').onclick = brief;
  };
  const brief = () => {
    app.innerHTML = head(0, '브리핑: 카드를 눌러 뒤집어 읽어요') + `<div class="cards">${cards.map((c, k) => `<button class="flip" data-k="${k}" aria-pressed="false" style="--c:${h.color};--cs:${h.cs}"><span class="front"><b>${k + 1}</b>${esc(c.t)}</span><span class="back"><b>${esc(c.t)}</b>${esc(sub(S.level === 'e' && c.e ? c.e : c.b))}</span></button>`).join('')}</div>
      <div class="row-end"><button class="btn primary" id="next" disabled>카드를 모두 뒤집어요</button></div>`;
    const seen = new Set(), nx = app.querySelector('#next');
    app.querySelectorAll('.flip').forEach(b => b.onclick = () => {
      const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); seen.add(b.dataset.k);
      if (seen.size === cards.length) { nx.disabled = false; nx.textContent = '라운드 시작'; }
    });
    nx.onclick = () => round(0);
  };
  const round = i => {
    if (i >= rounds.length) return scenario();
    const r = rounds[i];
    const rr = JSON.parse(JSON.stringify(r), (k, v) => typeof v === 'string' ? sub(v) : v);
    app.innerHTML = head(i + 1, `라운드 ${i + 1} / ${rounds.length}`) + `<section class="game" style="--c:${h.color};--cs:${h.cs}"><h3>${esc(rr.title)}</h3><p class="hint">${esc(rr.intro)}</p><div id="g"></div></section>`;
    window.scrollTo(0, 0);
    GAMES[r.type](rr, app.querySelector('#g'), out => {
      res.rounds.push(Object.assign({ id: `R${i + 1}` }, out));
      const pct = out.max ? out.score / out.max : 1;
      app.querySelector('#g').innerHTML = `<div class="round-end"><p class="big-num stamp">${out.score}<small> / ${out.max}</small></p><p>${pct >= .9 ? '완벽해요!' : pct >= .6 ? '잘했어요. 놓친 것만 다시 기억해요.' : '괜찮아요. 해설을 떠올리며 다음으로 가요.'}</p><button class="btn primary" id="rn">${i + 1 < rounds.length ? '다음 라운드' : '결정의 순간으로'}</button></div>`;
      app.querySelector('#rn').onclick = () => round(i + 1); app.querySelector('#rn').focus();
    });
  };
  const scenario = () => {
    app.innerHTML = head(rounds.length + 1, h.scenario.title) + `<section class="game" style="--c:${h.color};--cs:${h.cs}"><div id="g"></div></section>`;
    window.scrollTo(0, 0);
    const sc = JSON.parse(JSON.stringify(h.scenario), (k, v) => typeof v === 'string' ? sub(v) : v);
    runScenario(sc, app.querySelector('#g'), out => { res.scenario = out; reflect(); });
  };
  const reflect = () => {
    const min = LEVELS[S.level].min, q = h.reflect[S.level] || h.reflect.m;
    app.innerHTML = head(rounds.length + 2, '생각 정리') + `<section class="panel"><label for="rf" class="q">${esc(q)}</label>
      <textarea id="rf" rows="5" maxlength="600" placeholder="${min}자 이상 써요"></textarea>
      <p class="count" id="cc">0자 / ${min}자 이상</p><div id="care"></div>
      <div class="row-end"><button class="btn primary" id="sv" disabled>배지 받기</button></div></section>`;
    window.scrollTo(0, 0);
    const ta = app.querySelector('#rf'), sv = app.querySelector('#sv');
    ta.oninput = () => {
      const n = ta.value.trim().length; app.querySelector('#cc').textContent = `${n}자 / ${min}자 이상`; sv.disabled = n < min;
      app.querySelector('#care').innerHTML = DANGER.some(w => ta.value.includes(w)) ? `<div class="care"><b>혹시 지금 많이 힘들어요?</b> 혼자 견디지 않아도 돼요. 청소년상담 1388(24시간, 문자 1388)이나 Wee클래스 선생님께 지금 이야기할 수 있어요. 위험할 땐 112예요.</div>` : '';
    };
    sv.onclick = () => { res.reflect = ta.value.trim(); finish(); };
  };
  const finish = () => {
    const sc = res.rounds.reduce((a, r) => a + r.score, 0), mx = res.rounds.reduce((a, r) => a + r.max, 0);
    const pct = mx ? sc / mx : 1, bonus = { S: .1, A: .05 }[res.scenario.grade] || 0;
    const stars = pct + bonus >= .9 ? 3 : pct + bonus >= .7 ? 2 : 1;
    S.done[h.id] = { at: new Date().toLocaleDateString('ko-KR'), level: S.level, score: sc, max: mx, stars, ending: res.scenario.grade, wrong: res.rounds.flatMap(r => r.wrong.map(w => `${h.id}-${r.id}-${w}`)), reflect: res.reflect };
    save();
    const left = halls().filter(x => !S.done[x.id]);
    app.innerHTML = head(total - 1, '배지 획득') + `<section class="badge-wrap" style="--c:${h.color};--cs:${h.cs}">
      ${ART.confetti()}${ART.medal(h.id)}<p class="got">배지 획득</p><h2>${esc(h.badge)}</h2>
      <p class="stars" aria-label="별 ${stars}개">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>
      <dl class="facts"><div><dt>라운드 점수</dt><dd>${sc} / ${mx}</dd></div><div><dt>결정의 순간</dt><dd>${esc(res.scenario.grade)} · ${esc(res.scenario.title)}</dd></div></dl>
      <div class="row-center">${left.length ? `<a class="btn primary big" href="#hall-${left[0].id}">다음 체험관: ${esc(left[0].title)}</a>` : '<a class="btn primary big" href="#cert">이수증 받기</a>'}<a class="btn ghost" href="#">체험관 목록</a></div></section>`;
    window.scrollTo(0, 0);
  };
  intro();
}

function teacher() {
  document.getElementById('helpbar').hidden = true;
  const tlv = S.tlv || S.level;
  const badge = ev => `<span class="ev ${EVIDENCE[ev].tone}">${esc(EVIDENCE[ev].label)}</span>`;
  const rows = CURRICULUM.filter(r => r.lv.includes(tlv));
  const todo = CURRICULUM.filter(r => ['확인 필요', '법정-확인', '조례-확인'].includes(r.ev));
  const holes = Object.values(HELP).filter(x => x.tel === null);
  app.innerHTML = `<section class="doc-page">
    <h1>선생님용 안내</h1>
    <p class="lead">체험관 하나는 한 차시(40~45분) 분량이에요. 학교는 <code>js/config.js</code>에서 필요한 관만 켜고, 기본 학교급을 정해요. 아래 인정 차시는 제안이고, 최종 편성은 학교 교육과정위원회가 정해요.</p>
    <nav class="scroll toc"><a href="#teacher" data-go="t1">체험관과 편성</a><a href="#teacher" data-go="t2">전체 편성 기준표</a><a href="#teacher" data-go="t3">배포 전 확인할 것</a><a href="#teacher" data-go="t4">도움 연락처 출처</a></nav>

    <h2 id="t1">체험관을 이렇게 편성할 수 있어요</h2>
    <table class="stack"><thead><tr><th>체험관</th><th>관련 교육</th><th>근거 수준</th><th>인정 차시 제안</th><th>운영 메모</th></tr></thead><tbody>
    ${HALLS.map(h => { const c = HALL_CREDIT[h.id], cr = CURRICULUM.find(r => r.hall === h.id); return `<tr><td><b>${esc(h.title)}</b>${CONFIG.HALLS[h.id] === false ? ' (꺼짐)' : ''}</td><td>${esc(c.edu)}<br><small>${esc(cr.basis)}</small></td><td>${badge(cr.ev)}</td><td>${esc(c.credit)}</td><td>${esc(c.fit)}</td></tr>`; }).join('')}
    </tbody></table>

    <h2 id="t2">전체 편성 기준표 (경기도, ${LEVELS[tlv].name} 기준)</h2>
    <div class="seg" role="radiogroup" aria-label="기준표 학교급">${Object.entries(LEVELS).map(([k, v]) => `<button role="radio" aria-checked="${tlv === k}" class="${tlv === k ? 'on' : ''}" data-tlv="${k}">${v.name}</button>`).join('')}</div>
    <table class="stack"><thead><tr><th>교육</th><th>최소 기준</th><th>근거</th><th>주 편성</th><th>근거 수준</th></tr></thead><tbody>
    ${rows.map(r => `<tr${r.hall ? ' class="has-hall"' : ''}><td><b>${esc(r.edu)}</b>${r.hall ? '<br><small>체험관 있음</small>' : ''}${r.note ? `<br><small>${esc(r.note)}</small>` : ''}</td><td>${esc(r.min)}</td><td>${esc(r.basis)}</td><td>${esc(r.place)}</td><td>${badge(r.ev)}</td></tr>`).join('')}
    </tbody></table>
    <p class="hint">2026 초·중등 학교교육과정 설계 안내 자료와 법령을 바탕으로 정리한 표예요. 원문 PDF로 다시 확인하지 못한 줄은 '확인 필요'로 남겨 두었어요.</p>

    <h2 id="t3">배포 전 확인할 것</h2>
    <ul class="checks">${todo.map(r => `<li>${badge(r.ev)} <b>${esc(r.edu)}</b>: ${esc(r.min)} (${esc(r.basis)})</li>`).join('')}
    ${holes.map(x => `<li><span class="ev warn">번호 비어 있음</span> <b>${esc(x.name)}</b>: 공식 출처에서 번호를 확인한 뒤 <code>js/help.js</code>에 넣어요. 그 전까지 학생 화면에 나오지 않아요.</li>`).join('')}</ul>

    <h2 id="t4">학생 화면에 나오는 도움 연락처</h2>
    <ul class="checks">${Object.values(HELP).filter(x => x.tel).map(x => `<li><b>${esc(x.name)} ${esc(x.tel)}</b> ${esc(x.note)}<br><small>출처: ${esc(x.verified)}</small></li>`).join('')}</ul>

    <h2>틀린 문항 기록</h2>
    <p>학생 기기에 <code>관-라운드-문항</code> 형식(예: <code>rights-R2-f4</code>)으로 저장돼요. 문항 id는 <code>js/halls/</code> 파일에서 찾을 수 있어요. 이 첫 버전은 구글 시트 전송 없이 브라우저에만 저장해요.</p>
    <div class="row-end"><a class="btn ghost" href="#">체험관 목록</a></div>
  </section>`;
  app.querySelectorAll('[data-tlv]').forEach(b => b.onclick = () => { S.tlv = b.dataset.tlv; save(); teacher(); document.getElementById('t2').scrollIntoView(); });
  app.querySelectorAll('[data-go]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.go).scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); });
}

function cert() {
  document.getElementById('helpbar').hidden = true;
  const hs = halls(), ok = hs.length && hs.every(h => S.done[h.id]);
  if (!ok) { app.innerHTML = `<section class="panel"><p>아직 마치지 않은 체험관이 있어요.</p><div class="row-end"><a class="btn primary" href="#">체험관 목록</a></div></section>`; return; }
  app.innerHTML = `<section class="panel no-print"><label class="q" for="nm">이수증에 넣을 이름</label><input id="nm" maxlength="20" value="${esc(S.name)}" placeholder="이름"><p class="hint">이름은 이 기기에만 저장돼요.</p>
    <div class="row-end"><button class="btn primary" id="pr">인쇄하기</button><a class="btn ghost" href="#">체험관 목록</a></div><p class="hint" id="pm" role="status"></p></section>
    <article class="certificate"><span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span><p class="c-sub">${esc(CONFIG.SCHOOL_NAME || '')}</p><h1>${esc(CONFIG.CERT_TITLE)}</h1>
    <p class="c-name"><span id="cn">${esc(S.name || '이름')}</span> 학생</p>
    <p>아래 필수교육 체험관을 모두 마쳤음을 확인합니다.</p>
    <table><thead><tr><th>체험관</th><th>교육</th><th>완료일</th><th>별</th></tr></thead><tbody>${hs.map(h => { const d = S.done[h.id]; return `<tr><td>${esc(h.title)}</td><td>${esc(h.topic)}</td><td>${esc(d.at)}</td><td>${'★'.repeat(d.stars)}</td></tr>`; }).join('')}</tbody></table>
    <div class="c-foot"><p class="c-date">${new Date().toLocaleDateString('ko-KR')}</p>${ART.seal(hs)}</div></article>`;
  const nm = app.querySelector('#nm');
  nm.oninput = () => { S.name = nm.value.trim(); save(); app.querySelector('#cn').textContent = S.name || '이름'; };
  app.querySelector('#pr').onclick = () => { try { window.print(); } catch (e) {} app.querySelector('#pm').textContent = '인쇄 창이 열리지 않으면 배포된 사이트 주소에서 다시 눌러 주세요.'; };
}

function route() {
  const h = location.hash.slice(1);
  const hall = h.startsWith('hall-') && halls().find(x => x.id === h.slice(5));
  if (hall) hallRun(hall); else if (h === 'teacher') teacher(); else if (h === 'cert') cert(); else hub();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
