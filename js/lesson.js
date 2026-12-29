// 1차시 수업안 (#lesson, #lesson-<관id>): 다른 학교 선생님이 그대로 쓸 수 있는 한 장짜리 수업 계획이에요.
// 관마다 따로 쓰지 않고, 관 데이터(제목, 콘셉트, 스테이지 4개, 학습 목표, 생각 정리 질문, 도움 연락처)로 채워요.
// 시간: 도입 5분, 체험(스테이지 4개, 라운드 수에 따라 나눔), 토의, 기록 5분. 학교급마다 한 차시 길이(초 40, 중 45, 고 50분)에 맞춰요.
// 인쇄: 인쇄 단추나 Ctrl+P 를 누르면 A4 한 장(css/lesson.css)에 맞게 글자 크기를 줄여요.
// 글쓴이 이름, 학교, 사이트 주소는 넣지 않아요(공모전 블라인드 심사).

// 관마다 토의 질문 2개. 관 안의 장면과 비법 카드에서 나온 내용만 써요(새 사실 없음). 학생에게 묻는 해요체예요.
const LESSON_Q = {
  violence: ['단톡방에서 친구를 놀리는 글에 웃거나 가만히 있으면, 그 친구에게 어떻게 느껴질까요?', '우리 반 온도를 낮추려고 내일 바로 할 수 있는 행동 하나는 무엇일까요?'],
  rights: ['오늘 본 장면 하나에서 지켜야 했던 권리는 무엇이고, 그 권리와 짝이 되는 책임은 무엇일까요?', '억울한 일이 생기면 무엇을 기록해 두고, 누구에게 물어보면 좋을까요?'],
  disability: ['오늘 고친 장벽 가운데, 없어지면 모두에게 편해지는 것은 무엇이었나요?', '도움이 필요해 보이는 사람에게 돕기 전에 먼저 어떻게 물어보면 좋을까요?'],
  election: ['보통·평등·직접·비밀 선거 원칙 가운데 하나가 지켜지지 않으면 누가 손해를 볼까요?', '공약이 할 수 있는 일인지 알아보려면 후보에게 무엇을 물어봐야 할까요?'],
  family: ['지켜도 되는 비밀과 믿을 어른에게 알려야 하는 비밀은 어떻게 다를까요?', '걱정되는 친구에게 건넬 수 있는 말과, 함께 찾아갈 수 있는 어른을 떠올려 봐요.'],
  life: ['친구가 힘들어 보일 때, 판단하지 않고 끝까지 들어 주려면 어떤 말과 태도가 필요할까요?', '"아무한테도 말하지 마"라는 부탁을 받으면, 왜 믿을 어른에게 함께 가야 할까요?'],
  safety: ['불이 났을 때와 땅이 흔들릴 때, 가장 먼저 할 행동은 어떻게 다를까요?', '우리 교실에서 대피할 때 가장 헷갈릴 만한 곳은 어디이고, 어떻게 하면 좋을까요?'],
  cpr: ['쓰러진 사람을 봤을 때 여러 사람 대신 한 사람을 콕 집어 119와 자동심장충격기를 부탁하는 까닭은 무엇일까요?', '처음 4분 동안 가슴압박을 멈추지 않는 것이 왜 중요할까요?'],
  gamble: ['실험에서 오래 할수록 누가 이기게 되어 있었나요? 그래프에서 본 근거로 말해 봐요.', '도박 광고가 숨기는 것은 무엇이었나요? 그런 광고를 보면 어떻게 멈출 수 있을까요?'],
  cyber: ['친구 얼굴이 나온 사진이나 영상을 올리기 전에 무엇을 확인해야 할까요?', '가짜 소식이나 가짜 영상을 받았을 때, 퍼뜨리기 전에 어떻게 가려낼 수 있을까요?'],
  drug: ['약은 왜 정해진 사람이 정해진 양만 먹어야 할까요?', '친구가 담배나 술을 권하면, 사이를 지키면서 어떻게 거절할 수 있을까요?'],
};

// 개인 사연이 나올 수 있는 관: 안전 안내를 더 자세히 넣어요.
const LESSON_CARE = {
  life: [
    '개인 사연을 발표시키지 않아요. 체험 속 인물의 이야기로만 토의해요.',
    '생각 정리에 ‘죽고 싶다’, ‘자해’ 같은 말을 쓰면 학생 화면에 109·1388 안내가 나오고, 교사 대시보드에도 ‘생각 정리 직접 확인’으로 표시돼요. 그날 읽어 주세요.',
    '걱정되는 학생은 수업 뒤 따로 만나, 학교 위기관리 절차대로 상담 선생님(Wee클래스)과 보호자에게 이어요.',
  ],
  family: [
    '개인 사연이나 집안 이야기를 발표시키지 않아요. 체험 속 편지로만 토의해요.',
    '‘죽고 싶다’, ‘자해’ 같은 말은 교사 대시보드에 ‘생각 정리 직접 확인’으로 표시돼요. 표시가 없어도 마음에 걸리는 글은 직접 읽어 주세요.',
    '학대가 의심되는 말을 들으면 교원은 신고의무자예요(112). 학교 절차에 따라 관리자·상담 선생님과 함께 해요.',
  ],
};

const LESSON_MIN = { e: 40, m: 45, h: 50 };

function lessonPage(sel) {
  document.getElementById('helpbar').hidden = true;
  const hs = halls();
  if (!hs.length) { app.innerHTML = '<section class="panel"><p>켜 둔 체험관이 없어요.</p></section>'; return; }
  const h = hs.find(x => x.id === sel) || hs.find(x => x.id === 'violence') || hs[0];
  const lv = LEVELS[S.llv] ? S.llv : (LEVELS[S.tlv] ? S.tlv : S.level);
  const L = o => (typeof o !== 'object' || o === null ? o : o[lv] !== undefined ? o[lv] : o.m);
  const fit = x => !x.lv || x.lv.includes(lv);
  const sb = s => String(s == null ? '' : s).replace(/가상중학교/g, LEVELS[lv].school);
  const t = s => esc(sb(L(s)));

  // 스테이지 4개와 그 학교급에서 하는 라운드
  const stages = h.stages.filter(fit);
  const Q = (Array.isArray(h.quest) ? h.quest.filter(fit) : []).map(q => ({ q, rounds: q.rounds.map(id => stages.find(s => s.id === id)).filter(Boolean) }));
  // 시간 나누기: 한 차시 길이에서 도입 5, 토의, 기록 5를 빼고 남은 시간을 라운드 수에 따라 스테이지에 나눠요(스테이지마다 5분 이상).
  const total = LESSON_MIN[lv] || 45, intro = 5, talk = lv === 'e' ? 5 : 7, rec = 5;
  const play = total - intro - talk - rec;
  const nR = Q.reduce((a, x) => a + Math.max(1, x.rounds.length), 0) || 1;
  const raw = Q.map(x => Math.max(5, play * Math.max(1, x.rounds.length) / nR));
  const mins = raw.map(Math.floor);
  let left = play - mins.reduce((a, b) => a + b, 0);
  const order = raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0; left > 0 && k < order.length * 3; k++) { mins[order[k % order.length][1]]++; left--; }
  for (let k = 0; left < 0 && k < order.length * 3; k++) { const i = order[order.length - 1 - (k % order.length)][1]; if (mins[i] > 5) { mins[i]--; left++; } }
  let clock = 0;
  const span = n => { const a = clock; clock += n; return `${a}~${clock}분`; };

  const goals = (typeof GOALS !== 'undefined' && GOALS[h.id] && GOALS[h.id].goals) || [];
  const helps = (h.help || []).map(id => HELP[id]).filter(x => x && x.tel !== null);
  const qs = LESSON_Q[h.id] || [];
  const care = LESSON_CARE[h.id];
  const on = typeof REC !== 'undefined' && REC.on();
  const days = Number((typeof CONFIG !== 'undefined' && CONFIG.RETENTION_DAYS) || 0);
  const min = LEVELS[lv].min, reflect = (h.reflect && (h.reflect[lv] || h.reflect.m)) || '';
  const hasDecide = x => x.rounds.some(s => s.id === 'decide');
  const pass = Math.round((h.questPass || 0.6) * 100);
  // 만 14세 미만 보호자 동의: 초등과 중학생(1·2학년 대부분)에게만 넣어요. 고등학생은 만 15세 이상이에요.
  const u14 = lv !== 'h';

  const stageTeacher = (x, i) => [
    '비법 카드 2장을 다 뒤집어야 라운드가 열린다고 알려 줘요. 처음 몇 분은 교실을 돌며 시작을 도와요.',
    `스테이지 정답률이 ${pass}%가 안 되면 그 스테이지를 다시 해요. 막힌 학생과 끝 카드의 해설을 함께 읽어요.`,
    '남은 시간을 알려 주고, 늦은 학생 곁에서 지금 할 라운드를 짚어 줘요.',
    hasDecide(x) ? '‘결정의 순간’에서 고른 까닭을 기억해 두게 해요. 토의에서 근거로 써요.' : '토의에서 근거로 쓸 장면 하나를 기억해 두게 해요.',
  ][i] || '교실을 돌며 막힌 학생을 도와요.';

  const rows = [
    `<tr class="ls-r-in"><th scope="row">도입</th><td>${span(intro)}</td>
      <td>오늘 역할을 소개해요: “${t(h.concept || h.genre)}”. 학습 목표를 함께 읽고${on ? ', 선생님 코드 6자리를 칠판에 적어요' : ''}.</td>
      <td>기기에서 「${esc(h.title)}」에 들어가 학교급(${LEVELS[lv].name})을 확인하고, 스테이지 지도를 봐요.</td></tr>`,
    ...Q.map((x, i) => `<tr class="ls-r-st"><th scope="row">스테이지 ${i + 1}<small>${esc(x.q.tag)}</small></th><td>${span(mins[i])}</td>
      <td>${stageTeacher(x, i)}</td>
      <td><b>${t(x.q.title)}</b> ${t(x.q.what)}.<small class="ls-rd">라운드 ${x.rounds.length}개: ${x.rounds.map(s => esc(s.label)).join(' · ')}</small></td></tr>`),
    `<tr class="ls-r-tk"><th scope="row">토의</th><td>${span(talk)}</td>
      <td>짝이나 모둠으로 두 질문을 나눈 뒤 두세 명이 발표해요${care ? '. 개인 사연은 말하지 않아도 된다고 먼저 말해요' : ''}.<ol class="ls-q">${qs.map(q => `<li>${esc(q)}</li>`).join('')}</ol></td>
      <td>체험 속 장면을 근거로 내 생각을 말하고, 친구 생각 하나를 골라 덧붙여요.</td></tr>`,
    `<tr class="ls-r-rc"><th scope="row">기록</th><td>${span(rec)}</td>
      <td>${on ? (u14 ? '선생님 코드를 다시 보여 줘요. 만 14세 미만은 보호자 동의를 확인한 학생만 보내고, 나머지는 이수 코드로 받아요.' : '선생님 코드를 다시 보여 줘요. 인터넷이 안 되는 학생은 이수 코드로 받아요.') : '학생이 배지 화면에서 만든 이수 코드를 선생님만 보는 곳(과제 제출함 등)으로 받아요.'}</td>
      <td>생각 정리(${min}자 이상): “${esc(reflect)}” → 배지 받기 → ${on ? '선생님 코드, 학번 5자리, 이름, 성별을 넣고 보내기' : '이수 코드 만들어 내기'}.</td></tr>`,
  ];

  const tips = [
    ['막힐 때', '라운드 끝 카드에 놓친 내용이 빨갛게 나와요. 함께 읽고 ‘다시 도전’을 눌러요.'],
    ['일찍 끝난 학생', '생각 정리를 다듬거나, 짝이 막힌 곳을 말로 도와요(대신 누르지 않기).'],
    ['기기가 부족할 때', '2인 1대면 스테이지마다 누르는 사람을 바꿔요. 기록은 기기마다 한 명 것만 남으니 다른 학생은 따로 이어서 해요.'],
    ['시간이 모자랄 때', ACC.can() ? '통과한 스테이지는 저장돼요. 로그인하면 어느 기기에서든 이어서 해요.' : '통과한 스테이지는 그 기기에 저장돼요. 다음 시간에 이어서 해요.'],
  ];
  const evals = [
    '체험 점수와 별은 학생이 스스로 돌아보는 참고용이에요. 생활기록부에는 점수를 적지 않아요.',
    on ? '교사 대시보드에 로그인하면 받은 기록이 표, CSV, 특기사항 초안으로 정리돼요.' : '교사 대시보드에 이수 코드를 붙여 넣으면 표, CSV, 특기사항 초안이 나와요.',
    '특기사항 초안은 출발점이에요. 수업에서 관찰한 내용으로 확인하고 고쳐 쓴 뒤 NEIS에 옮겨요.',
    ...(on && ACC.keepYear() ? [`보낸 기록은 ${ACC.lastDay()}이 지나면 서버에서 지워져요. 그 전에 CSV로 내려받아 두어요.`] : on && days ? [`보낸 기록은 ${days}일이 지나면 서버에서 지워져요. 그 전에 CSV로 내려받아 두어요.`] : []),
  ];
  const safe = care || ['체험 속 사람과 학교는 모두 가상이에요. 토의에서 실제 친구 이름이나 사연을 예로 들지 않게 해요.', '도움이 필요해 보이는 학생은 수업 뒤 따로 만나 상담 선생님과 이어요.'];

  app.innerHTML = `<section class="doc-page en-page ls-page">
    <div class="ls-tools no-print">
      <p class="crumb"><a href="#teacher">선생님 화면</a> › 1차시 수업안</p>
      <h1>1차시 수업안</h1>
      <p class="lead">체험관 하나로 한 차시 수업을 하는 한 장짜리 계획이에요. 체험관과 학교급을 고르면 내용이 바뀌고, 인쇄하면 A4 한 장에 맞게 나와요.</p>
      <div class="ls-pick">
        <label class="ls-sel"><span>체험관</span><select id="lshall">${hs.map(x => `<option value="${esc(x.id)}"${x.id === h.id ? ' selected' : ''}>${esc(x.topic)} · ${esc(x.title)}</option>`).join('')}</select></label>
        <div class="seg" role="radiogroup" aria-label="수업안 학교급">${Object.entries(LEVELS).map(([k, v]) => `<button type="button" role="radio" aria-checked="${lv === k}" class="${lv === k ? 'on' : ''}" data-llv="${k}">${v.name}</button>`).join('')}</div>
        <button type="button" class="btn primary" id="lspr">인쇄하기</button>
      </div>
      <p class="hint" id="lsmsg" role="status"></p>
    </div>
    <article class="ls-sheet p-${h.id}" style="--c:${h.color};--cs:${h.cs}" aria-label="1차시 수업안: ${esc(h.title)}">
      <header class="ls-head">
        <div class="ls-ht"><p class="ls-kick">학교 필수교육 체험관 · 1차시 수업안</p><h2>${esc(h.topic)} 「${esc(h.title)}」</h2></div>
        <dl class="ls-meta"><div><dt>대상</dt><dd>${LEVELS[lv].name}</dd></div><div><dt>시간</dt><dd>${total}분</dd></div><div><dt>편성</dt><dd>창의적 체험활동</dd></div></dl>
      </header>
      <div class="ls-two">
        <section><h3>학습 목표</h3><ol class="ls-goals">${goals.map(g => `<li>${esc(g)}</li>`).join('')}</ol></section>
        <section><h3>준비물</h3><ul class="ls-list">
          <li>학생 기기 1인 1대(또는 2인 1대), 인터넷 연결</li>
          ${on ? '<li>선생님 코드 6자리: 선생님 화면에서 미리 등록해요</li>' : ''}
          ${u14 ? `<li>만 14세 미만 학생의 보호자 동의 확인${on ? '(동의서 문안은 선생님 화면 개인정보 안내)' : ''}</li>` : ''}
          <li>바로 열기: 사이트 주소 끝에 <code>#hall-${esc(h.id)}</code></li>
        </ul></section>
      </div>
      <table class="ls-table stack"><thead><tr><th scope="col">단계</th><th scope="col">시간</th><th scope="col">교사 활동</th><th scope="col">학생 활동</th></tr></thead><tbody>${rows.join('')}</tbody></table>
      <div class="ls-grid">
        <section><h3>수업 팁</h3><ul class="ls-list">${tips.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul></section>
        <section><h3>평가·기록</h3><ul class="ls-list">${evals.map(x => `<li>${x}</li>`).join('')}</ul></section>
        <section class="ls-safe"><h3>안전 안내</h3><ul class="ls-list">${safe.map(x => `<li>${x}</li>`).join('')}</ul>
          ${helps.length ? `<p class="ls-help"><b>도움 연락처</b> ${helps.map(x => `${esc(x.name)}${x.tel ? ` <strong>${esc(x.tel)}</strong>` : ''}`).join(' · ')}</p>` : ''}</section>
      </div>
      <p class="ls-foot">체험 속 사람, 학교, 가게는 모두 학습용 가상 정보예요. 학교 사정에 맞게 시간과 질문을 고쳐 써도 돼요.</p>
    </article>
    <div class="row-end no-print"><a class="btn ghost" href="#teacher">선생님 화면</a><a class="btn ghost" href="#records">교사 대시보드</a><a class="btn ghost" href="#hall-${esc(h.id)}">이 체험관 해 보기</a></div>
  </section>`;

  app.querySelector('#lshall').onchange = e => { location.hash = 'lesson-' + e.target.value; };
  app.querySelectorAll('[data-llv]').forEach(b => b.onclick = () => {
    S.llv = b.dataset.llv; save(); lessonPage(h.id);
    const nb = app.querySelector(`[data-llv="${S.llv}"]`); if (nb) nb.focus();
  });
  app.querySelector('#lspr').onclick = () => {
    lessonFit();
    try { window.print(); } catch (e) {}
    app.querySelector('#lsmsg').textContent = '인쇄 창이 열리지 않으면 브라우저 메뉴의 인쇄(Ctrl+P)를 써 주세요.';
  };
}

// 인쇄 직전에 수업안을 인쇄 모양(.ls-pm: 폭 190mm, 작은 글자)으로 바꾸고, A4 한 장(위아래 여백 10mm, 높이 277mm)을 넘는지 재서
// 넘으면 그만큼 줄여요(--lz). 인쇄가 끝나면 화면 모양으로 돌아가요.
function lessonFit() {
  const el = document.querySelector('.ls-sheet');
  if (!el) return;
  el.style.removeProperty('--lz');
  el.classList.add('ls-pm', 'ls-mz');
  const mm = 96 / 25.4, hgt = el.getBoundingClientRect().height, room = 277 * mm - 6;
  el.classList.remove('ls-mz');
  const z = hgt > room ? Math.max(0.6, Math.floor(room / hgt * 100) / 100) : 1;
  el.style.setProperty('--lz', String(z));
}
addEventListener('beforeprint', lessonFit);
addEventListener('afterprint', () => { const el = document.querySelector('.ls-sheet'); if (el) el.classList.remove('ls-pm'); });
