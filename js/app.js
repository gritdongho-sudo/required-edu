// 화면 흐름: 허브 -> 체험관(브리핑 -> 라운드 -> 결정의 순간 -> 생각 정리 -> 배지) -> 이수증. 교사용 페이지는 #teacher.
const LEVELS = { e: { name: '초등', school: '가상초등학교', min: 20 }, m: { name: '중등', school: '가상중학교', min: 20 }, h: { name: '고등', school: '가상고등학교', min: 40 } };
// 진행 기록을 두는 곳(js/account.js): 가입하지 않았으면 이 기기, 로그인했으면 내 계정
const store = ACC.store;
let S = Object.assign({ level: CONFIG.DEFAULT_LEVEL || 'm', done: {}, name: '' }, store.get());
const save = () => store.set(S);
const app = document.getElementById('app');
// 스티커북 스킨(디자인 미리보기): 규칙은 css/sticker.css 에서 body.skin-st 아래에만 있어요. 주소에 ?skin=0 을 붙이면 꺼져서 전후를 견줄 수 있어요.
const SKIN = new URLSearchParams(location.search).get('skin') !== '0';
if (SKIN) document.body.classList.add('skin-st');
// 차분한 스킨(2027.1, 중학생 눈높이): css/pro.css 에서 body.skin-pro 아래에만. ?skin=st 면 스티커북 모습 그대로예요.
const PRO = SKIN && new URLSearchParams(location.search).get('skin') !== 'st';
if (PRO) document.body.classList.add('skin-pro');
// 직접 그린 납작한 스티커(꾸밈용, 화면 읽기 프로그램은 건너뛰어요). 색 하나 + 잉크 테두리
const STK = {
  shield: ['#4da2ff', '<path d="M24 4l15 5.5V22c0 10-6.5 17-15 21.5C15.5 39 9 32 9 22V9.5z"/><path d="M17 23.5l5 5 9-10" fill="none"/>'],
  heart: ['#fb4903', '<path d="M24 41C11 32 6 25 6 17.5 6 11.5 10.5 7 16 7c3.6 0 6.5 2 8 5 1.5-3 4.4-5 8-5 5.5 0 10 4.5 10 10.5C42 25 37 32 24 41z"/>'],
  mega: ['#ffd731', '<path d="M13 29l3 11h6l-2-11z"/><path d="M7 19h8l19-10v30L15 29H7z"/><path d="M39 18c3 3.5 3 8.5 0 12" fill="none"/>'],
  star: ['#5c4ade', '<path d="M24 4.5l5.8 11.8 13 1.9-9.4 9.2 2.2 13L24 34.3l-11.6 6.1 2.2-13-9.4-9.2 13-1.9z"/>'],
  pin: ['#55db9c', '<path d="M24 44S10 29 10 19a14 14 0 0 1 28 0c0 10-14 25-14 25z"/><circle cx="24" cy="19" r="5" fill="#fff"/>'],
  check: ['#e9ccff', '<circle cx="24" cy="24" r="18"/><path d="M15.5 24.5l6 6 11-12" fill="none"/>'],
};
const stk = k => `<svg class="stk stk-${k}" viewBox="0 0 48 48" aria-hidden="true" focusable="false"><g fill="${STK[k][0]}" stroke="#1f1b4d" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">${STK[k][1]}</g></svg>`;
new MutationObserver(() => { for (const c of document.querySelectorAll('.stack td:not([data-l])')) { let i = 0, p = c; while ((p = p.previousElementSibling)) i += p.colSpan; c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || ''; } }).observe(document.getElementById('app'), { childList: true, subtree: true });
const halls = () => HALLS.filter(h => CONFIG.HALLS[h.id] !== false);
const fits = x => !x.lv || x.lv.includes(S.level);
const onlyOk = x => !x.only || x.only === S.level;
const sub = s => String(s).replace(/가상중학교/g, LEVELS[S.level].school);
// 라운드 다시 도전: 지금 하고 있는 라운드를 처음부터 다시 여는 함수. 핵심 정리 카드가 이 값을 보고 '다시 도전' 단추를 만들어요.
var RETRY = null;
const DANGER = ['죽고 싶', '죽을래', '자해', '사라지고 싶', '살기 싫'];

function levelSwitch() {
  return `<div class="seg" role="radiogroup" aria-label="학교급">${Object.entries(LEVELS).map(([k, v]) => `<button role="radio" aria-checked="${S.level === k}" class="${S.level === k ? 'on' : ''}" data-lv="${k}">${v.name}</button>`).join('')}</div>`;
}
function bindLevel() {
  app.querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { S.level = b.dataset.lv; save(); route(); });
}
function helpBar(h) {
  const rows = h.help.map(id => HELP[id]).filter(x => x && x.tel !== null);
  // 한 줄 띠: PC는 한 줄, 휴대폰은 옆으로 미는 한 줄(css/inhall.css). 번호는 그대로 눌러 전화해요.
  document.getElementById('helpbar').innerHTML = rows.length ? `<b>도움<span class="hb-x">이 필요하면</span></b>` + rows.map(x => x.tel
    ? `<a href="tel:${esc(x.tel)}">${esc(x.name)} <strong>${esc(x.tel)}</strong>${x.sms && x.sms !== x.tel ? `<span class="hb-sms">(문자 ${esc(x.sms)})</span>` : ''}</a>`
    : `<span>${esc(x.name)}</span>`).join('') : '';
  document.getElementById('helpbar').hidden = !rows.length;
}

// 허브: 오락실 판 최고 기록(play.js가 이 기기에 남긴 숫자)을 관별로 모아요. 키 req-edu-best:<관>:<단계>:<학교급>
function hubBests(lv) {
  const out = {};
  for (const [k, n] of Object.entries(ACC.best.all())) {
    const p = k.split(':');
    if (p.length !== 4 || p[0] !== 'req-edu-best' || p[3] !== lv) continue;
    const v = Number(n);
    if (!Number.isFinite(v) || v < 0) continue;
    out[p[1]] = Math.max(out[p[1]] ?? 0, Math.round(v));
  }
  return out;
}
const hubStars = d => { const s = Number(d && d.stars); return Number.isFinite(s) ? Math.max(0, Math.min(3, Math.round(s))) : null; };
// 허브 맨 위 한 줄: 완료 수, 진행 막대, 모은 배지(안 모은 칸은 흐리게)
function hubStrip(hs, n) {
  const pct = hs.length ? Math.round(n / hs.length * 100) : 0;
  const got = hs.filter(h => S.done[h.id]).map(h => h.badge || h.title);
  return `<section class="hub-strip" aria-label="진행 현황">
    <span class="hs-n"><span class="hs-w">체험관 </span><b>${n}</b> / ${hs.length}<span class="hs-w"> 완료</span></span>
    <span class="hs-bar" role="progressbar" aria-label="완료한 체험관" aria-valuemin="0" aria-valuemax="${hs.length}" aria-valuenow="${n}" aria-valuetext="${hs.length}개 중 ${n}개 완료"><i style="width:${pct}%"></i></span>
    <span class="hs-badges" role="img" aria-label="${esc(got.length ? `모은 배지 ${got.length}개: ${got.join(', ')}` : '아직 모은 배지가 없어요')}">${hs.map(h => `<span class="hs-b${S.done[h.id] ? ' on' : ''}" style="--c:${h.color};--cs:${h.cs}">${ART.icon(h.id)}</span>`).join('')}</span>
  </section>`;
}
// 목록 카드의 한 줄 소개(두 줄 안에 끝나게 짧게). 긴 소개(h.summary)는 title로 남겨요.
const HUB_LINE = {
  violence: '한 학기 동안 우리 반 온도계를 지키는 또래 지킴이',
  rights: '교실부터 아르바이트 가게까지, 권리 나침반 여행',
  disability: '모두의 축제를 누구나 즐기게 바꾸는 준비위원',
  election: '학생 선거관리위원이 되어 보내는 선거 주간',
  family: '마음 우체국에서 친구의 걱정 신호 편지 읽기',
  life: '꺼진 마음 별자리를 다시 밝히는 별지기의 밤',
  safety: '우리 반 안전 지휘관의 재난 대비 훈련의 날',
  cpr: '4분 안에 첫 구조자가 되는 생명 리듬',
  gamble: '확률 연구원이 되어 도박의 구조를 밝히는 실험',
  cyber: '디지털 시민 수사대가 푸는 온라인 사건 네 건',
  drug: '내 몸 지도의 네 구역을 지키는 건강 탐험대',
};
function hubState(h, d, best) {
  const st = hubStars(d);
  const top = d
    ? `<span class="state hs-got"><b class="hs-ok">완료</b> 배지 획득${st === null ? '' : ` <span class="hs-stars" role="img" aria-label="별 3개 중 ${st}개">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span>`}</span>`
    : hubChip(h);
  return top + (best != null ? `<span class="hs-best">게임 최고 ${best}점</span>` : '');
}
// 카드의 노란 칩은 짧게(예: 4스테이지 · 10라운드). 긴 설명(h.genre)은 title과 화면 읽기 프로그램용 글자로 남겨요.
function hubChip(h) {
  const g = String(h.genre || ''), r = g.match(/([\d~]+)\s*라운드/), n = Array.isArray(h.quest) ? h.quest.filter(x => !x.lv || x.lv.includes(S.level)).length : 0;
  const short = n && r ? `${n}스테이지 · ${r[1]}라운드` : '';
  return short
    ? `<span class="state" title="${esc(g)}"><span aria-hidden="true">${short}</span><span class="vh">${esc(g)}</span></span>`
    : `<span class="state">${esc(g)}</span>`;
}

function hub() {
  document.getElementById('helpbar').hidden = true;
  document.body.dataset.scr = 'hub';
  const hs = halls(), n = hs.filter(h => S.done[h.id]).length, bests = hubBests(S.level), nx = hs.find(h => !S.done[h.id]);
  app.innerHTML = (S.role === 'teacher' ? `<p class="en-tbar"><span>선생님으로 체험관을 둘러보고 있어요.</span><a href="#teacher">선생님 화면으로</a></p>` : ACC.bar()) + hubStrip(hs, n) + `
  <section class="hero">
    <div class="hero-copy">
      ${SKIN ? `<p class="st-kick">체험관 ${hs.length}곳</p>` : ''}
      <h1>${SKIN ? `<span class="st-l1">학교 필수교육</span> <span class="st-l2">체험관<span class="st-cl">${stk('shield')}${stk('heart')}${stk('mega')}${stk('star')}</span></span>` : '학교 필수교육 체험관'}</h1>
      <p>읽고 듣는 대신 직접 판정하고, 고르고, 결정해요. 체험관 하나를 마치면 배지를 받고, 모두 마치면 이수증이 나와요.</p>
      <div class="hero-row">${levelSwitch()}</div>
      ${nx
        ? `<a class="btn primary hero-go" href="#hall-${nx.id}">${n ? '이어서' : '첫 체험관'}: ${esc(nx.title)}</a>`
        : (hs.length ? '<a class="btn primary hero-go" href="#cert">이수증 받기</a>' : '')}
      ${SKIN ? `<ol class="st-how" aria-label="이렇게 해요">${[['pin', '게임으로 체험하기'], ['check', '생각 정리 쓰기'], ['star', '배지 모아 이수증']].map(([k, t]) => `<li>${stk(k)}<span>${t}</span></li>`).join('')}</ol>` : ''}
    </div>
    <div class="board">${hs.map((h, k) => {
      const d = S.done[h.id], up = SKIN && h === nx;
      return `<a class="hall-tile p-${h.id}${d ? ' done' : ''}${up ? ` st-next${k % 2 ? '' : ' st-wide'}` : ''}" href="#hall-${h.id}" style="--c:${h.color};--cs:${h.cs}">
        <span class="tile-no">${k + 1}</span>
        <span class="tk-top"><span class="topic">${esc(h.topic)}</span><span class="mark">${ART.icon(h.id)}</span><strong>${esc(h.title)}</strong></span>
        <span class="tk-bot"><span class="sum" title="${esc(h.summary)}">${esc(HUB_LINE[h.id] || h.summary)}</span><span class="tk-chips">${hubState(h, d, bests[h.id])}</span></span>${up ? `<span class="st-tag">${n ? '이어서 하기' : '첫 체험관'}</span>` : ''}
      </a>`; }).join('')}</div>
  </section>
  <section class="panel route">
    <div class="route-head"><h2>내 말판</h2><p class="hint">한 칸씩 마치면 말이 앞으로 가요.</p></div>
    ${ART.board(hs, S.done)}
  </section>
  <section class="band">
    <div class="steps-line">${['관마다 다른 이야기', '직접 움직이는 체험', '선택이 바꾸는 결말', '생각 정리', '배지'].map((s, k) => `<div><b>${k + 1}</b>${s}</div>`).join('')}</div>
    <div class="band-row">
      ${n === hs.length && hs.length ? '<a class="btn primary big" href="#cert">이수증 받기</a>' : `<p class="hint">모든 체험관을 마치면 이수증 버튼이 열려요.</p>`}
      ${S.role === 'teacher' ? '<a class="btn ghost" href="#watch">교사용 영상 시청관</a><a class="btn ghost" href="#teacher">선생님 화면</a>' : ''}
      <button class="btn ghost" id="reset">처음부터 다시</button>
    </div>
  </section>`;
  bindLevel();
  app.querySelector('#reset').onclick = () => confirmBox(ACC.on() ? '내 계정에 저장된 진행 기록, 배지, 생각 정리를 모두 지울까요? 다른 기기에서도 지워져요.' : '이 기기에 저장된 진행 기록을 모두 지울까요?', () => {
    S = Object.assign({ level: S.level, role: S.role, done: {}, name: '' }, S.skip ? { skip: S.skip } : {}, ACC.on() ? { ...ACC.ident(), gender: S.gender, best: S.best, rs: { '*': Date.now() } } : {});
    save(); route();
  });
  ACC.bindBar(app);
}

// 첫 화면: 역할 고르기(학생/선생님). 고른 값은 S.role 에 저장해요. #hall-… 같은 바로가기 주소는 이 화면 없이 바로 열려요.
const ROLE_ART = {
  student: `<svg viewBox="0 0 200 150" class="en-art" aria-hidden="true">
    <circle cx="100" cy="82" r="58" fill="#fff" stroke="#1f1b4d" stroke-width="4"/>
    <path d="M30 40 l6 -12 l6 12 l-12 -7 h12z" fill="#ffd23f" stroke="#1f1b4d" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M160 30 l5 -10 l5 10 l-10 -6 h10z" fill="#ffd23f" stroke="#1f1b4d" stroke-width="2.5" stroke-linejoin="round"/>
    <g transform="translate(140 72)"><circle r="17" fill="#ffd23f" stroke="#1f1b4d" stroke-width="3.5"/><path d="M0 -9 l3 6 l7 1 l-5 5 l1 7 l-6 -3 l-6 3 l1 -7 l-5 -5 l7 -1z" fill="#fff" stroke="#1f1b4d" stroke-width="2" stroke-linejoin="round"/><path d="M-8 15 l-4 14 l8 -4 l4 8 l4 -14" fill="#ff7a59" stroke="#1f1b4d" stroke-width="2.5" stroke-linejoin="round"/></g>
    <rect x="48" y="96" width="30" height="34" rx="8" fill="#ff7a59" stroke="#1f1b4d" stroke-width="3.5"/><path d="M53 96 q10 -14 20 0" fill="none" stroke="#1f1b4d" stroke-width="3.5"/>
    __FIG__
  </svg>`,
  teacher: `<svg viewBox="0 0 200 150" class="en-art" aria-hidden="true">
    <circle cx="100" cy="82" r="58" fill="#fff" stroke="#1f1b4d" stroke-width="4"/>
    <rect x="122" y="38" width="52" height="38" rx="6" fill="#1f8a5b" stroke="#1f1b4d" stroke-width="3.5"/><path d="M131 52 h22 M131 62 h32" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <g transform="translate(36 96)"><rect width="34" height="40" rx="5" fill="#fff" stroke="#1f1b4d" stroke-width="3.5"/><rect x="10" y="-5" width="14" height="9" rx="3" fill="#ffd23f" stroke="#1f1b4d" stroke-width="2.5"/><path d="M7 13 l4 4 l7 -8 M7 27 l4 4 l7 -8" fill="none" stroke="#2f55e0" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 15 h6 M22 29 h6" stroke="#94a3b8" stroke-width="2.5" stroke-linecap="round"/></g>
    __FIG__
  </svg>`,
};
function roleArt(k) {
  const fig = typeof person === 'function' ? person(k === 'teacher' ? '#2f55e0' : '#ff9f1c', k === 'teacher' ? 'paper' : 'phone').replace('<svg ', '<svg x="68" y="34" width="64" height="96" ') : '';
  return ROLE_ART[k].replace('__FIG__', fig);
}
function roleScreen() {
  document.getElementById('helpbar').hidden = true;
  roleUI();
  document.body.dataset.scr = 'role';
  app.innerHTML = `<section class="en-role" aria-labelledby="enh">${SKIN ? `<span class="st-corner st-ca" aria-hidden="true">${stk('star')}${stk('heart')}</span><span class="st-corner st-cb" aria-hidden="true">${stk('shield')}${stk('check')}</span>` : ''}
    <p class="en-kicker">학교 필수교육 체험관</p>
    <h1 id="enh">누가 들어왔나요?</h1>
    <div class="en-cards">
      <button type="button" class="en-card en-stu" data-role="student">${PRO ? '' : roleArt('student')}<strong>학생</strong><span>체험관을 돌며 게임으로 배우고 배지를 모아요.</span></button>
      <button type="button" class="en-card en-tch" data-role="teacher">${PRO ? '' : roleArt('teacher')}<strong>선생님</strong><span>코드를 만들어 학생 기록을 받고, 수업 영상을 틀어요.</span></button>
    </div>
    <p class="hint en-hint">나중에 맨 위 ‘역할 바꾸기’로 언제든 바꿀 수 있어요.</p>
  </section>`;
  app.querySelectorAll('[data-role]').forEach(b => b.onclick = () => {
    S.role = b.dataset.role; save(); roleUI();
    if (S.role === 'teacher') { if (location.hash === '#teacher') route(); else location.hash = 'teacher'; }
    else route();
  });
}
// 위쪽 줄: 학생에게는 선생님용 바로가기를 숨기고, 역할 바꾸기 단추를 보여요.
// 선생님 화면(#teacher)과 교사 대시보드(#records)에서는 저장된 역할과 상관없이 '선생님'으로 보여요(저장된 역할은 바꾸지 않아요).
function roleUI() {
  const tp = ['#teacher', '#records'].includes(location.hash) || /^#lesson(-|$)/.test(location.hash);
  const r = tp ? 'teacher' : S.role === 'student' || S.role === 'teacher' ? S.role : '';
  if (r) document.body.dataset.role = r; else delete document.body.dataset.role;
  const b = document.getElementById('rolesw');
  ACC.paint();
  if (b) { b.hidden = !r; b.innerHTML = `<span class="tl-x">${r === 'teacher' ? '선생님' : '학생'} · </span>역할 바꾸기`; b.setAttribute('aria-label', `지금은 ${r === 'teacher' ? '선생님' : '학생'} 화면이에요. 역할 바꾸기`); }
}
function switchRole() {
  delete S.role; save(); roleUI();
  if (location.hash && location.hash !== '#') location.hash = ''; else route();
}

function confirmBox(msg, yes, label) {
  const d = document.createElement('div'); d.className = 'modal';
  d.innerHTML = `<div class="box" role="dialog" aria-modal="true"><p>${esc(msg)}</p><div class="row-end"><button class="btn ghost" data-n>취소</button><button class="btn danger" data-y>${esc(label || '지우기')}</button></div></div>`;
  document.body.appendChild(d); d.querySelector('[data-n]').focus();
  d.querySelector('[data-n]').onclick = () => d.remove();
  d.querySelector('[data-y]').onclick = () => { d.remove(); yes(); };
}

// 관별 학습 목표 상자 (js/goals.js)
function goalsBox(id, title) {
  const g = typeof GOALS !== 'undefined' && GOALS[id];
  if (!g || !g.goals) return '';
  return `<div class="goal-box"><p class="goal-t">${esc(title || '오늘의 학습 목표')}</p><ul>${g.goals.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
}

function hallRun(h) {
  document.body.dataset.scr = 'hall-' + h.id;
  helpBar(h);
  const stages = h.stages.filter(fits);
  const ctx = { h, state: {}, results: [] };
  // quest 가 있는 관은 스테이지 4개로 나눠요. 스테이지마다 라운드 몇 개, 통과 기준을 넘어야 다음 스테이지가 열리고, 넷을 다 통과해야 배지예요.
  const Q = Array.isArray(h.quest) ? h.quest.filter(fits) : null;
  let qi = -1, cur = stages;
  // cards 가 있는 관은 비법 카드, 라운드 시작 판, 라운드 별과 XP 를 써요
  const deep = Array.isArray(h.cards) && h.cards.length > 0, off = deep ? 1 : 0;
  ctx.xp = 0;
  const steps = Q ? [...Q.map(q => q.tag), '생각', '배지'] : [...(deep ? ['비법 카드'] : []), ...stages.map(st => st.label), '생각', '배지'];
  const rfIdx = Q ? Q.length : stages.length + off;
  const total = steps.length;
  const sty = `--c:${h.color};--cs:${h.cs}`;
  // 체험관 머리띠: 목록 단추, 관 이름(한 줄), 학교급, 진행 점을 한 띠에 모아 화면 위쪽을 적게 써요.
  // 스테이지 지도·브리핑·생각 정리에서는 진행 점이 이미 지금 단계를 보여 주므로 따로 단계 이름표를 달지 않아요.
  const head = (k, label) => {
    const lab = label && !/^스테이지 \d+ · /.test(label) && label !== '생각 정리' ? label : '';
    return `<div class="hall-head hh p-${h.id}" style="${sty}">
    <a href="#" class="btn small back" aria-label="체험관 목록"><span class="hh-bk" aria-hidden="true">◀</span><span class="hh-bx">체험관 </span>목록</a><span class="mark sm">${ART.icon(h.id)}</span><div class="hh-t"><small>${esc(h.topic)}</small><h2>${esc(h.title)}</h2></div><span class="lvtag">${LEVELS[S.level].name}</span>
    <ol class="dots" style="${sty}" aria-label="진행 ${Math.max(k + 1, 0)} / ${total}">${steps.map((t, i) => `<li class="${i < k ? 'done' : i === k ? 'now' : ''}"${i === k ? ' aria-current="step"' : ''}><b>${i < k ? '✓' : i + 1}</b><span>${esc(t)}</span></li>`).join('')}</ol></div>
    ${lab ? `<p class="stage">${esc(lab)}${deep && ctx.xp ? `<span class="xp-tot">${ctx.xp} XP</span>` : ''}</p>` : ''}`;
  };

  const intro = () => {
    RETRY = null;
    if (S.done[h.id] && !ctx.again) return badge(false);
    if (Q) return qMap();
    const story = sub(byLv(h.story));
    app.innerHTML = head(-1, '') + `<section class="panel opening p-${h.id}" style="${sty}">
      <div class="op-art">${ART.icon(h.id, 'emb big')}</div>
      <div class="op-copy${propOf(h.id) === 'plain' ? '' : ' pp'} prop-${propOf(h.id)}">${propOf(h.id) === 'plain' ? '' : propHead(propOf(h.id))}<p class="op-tag">${esc(h.genre)}</p><p class="lead">${esc(story)}</p>
      ${goalsBox(h.id, '이 체험관을 마치면 이렇게 할 수 있어요')}
      <ol class="plan">${deep ? `<li><b>비법 카드</b> 카드 ${h.cards.length}장을 뒤집어 꼭 알아 둘 것을 익혀요</li>` : ''}${stages.map((st, k) => `<li><b>${deep ? `라운드 ${k + 1}. ` : ''}${esc(st.label)}</b> ${esc(st.what)}</li>`).join('')}<li><b>생각</b> 오늘 체험을 한두 문장으로 정리해요</li></ol>
      <p class="hint">이야기 속 사람, 학교, 가게는 모두 가상이에요. 40분 안팎이 걸려요.</p>
      <div class="row-end"><button class="btn primary big" id="go">${esc(h.go || '시작하기')}</button></div></div></section>`;
    app.querySelector('#go').onclick = () => (deep ? learn() : stage(0));
  };
  const learn = () => {
    const C = h.cards.map(c => ({ t: sub(byLv(c.t)), b: sub(byLv(c.b)) })), seen = new Set();
    app.innerHTML = head(0, '비법 카드') + `<section class="game play-${h.id}" style="${sty}"><div id="g" class="lc-wrap">
      <p class="hint">카드를 눌러 뒤집어요. ${C.length}장을 모두 읽으면 첫 라운드가 열려요.</p>
      <div class="lc-grid">${C.map((c, k) => `<button class="lc" data-k="${k}" aria-pressed="false"><span class="lc-f"><i>${k + 1}</i><b>${esc(c.t)}</b><small>눌러서 뒤집기</small></span><span class="lc-b"><b>${esc(c.t)}</b><span>${esc(c.b)}</span></span></button>`).join('')}</div>
      <div class="row-end"><button class="btn primary big" id="lg" disabled>카드를 모두 뒤집어요 (0 / ${C.length})</button></div></div></section>`;
    window.scrollTo(0, 0);
    const lg = app.querySelector('#lg');
    app.querySelectorAll('.lc').forEach(b => b.onclick = () => {
      const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); seen.add(b.dataset.k); SFX.card();
      if (seen.size === C.length && lg.disabled) { lg.disabled = false; lg.textContent = '라운드 1 시작'; SFX.good(); lg.focus({ preventScroll: true }); }
      else if (lg.disabled) lg.textContent = `카드를 모두 뒤집어요 (${seen.size} / ${C.length})`;
    });
    lg.onclick = () => stage(0);
  };
  const stage = i => {
    if (i >= cur.length) return Q ? qGate() : reflect();
    const st = cur[i];
    app.innerHTML = head(Q ? qi : i + off, sub(byLv(st.title))) + `<section class="game play-${h.id}" style="${sty}">${st.intro ? `<p class="hint">${esc(sub(byLv(st.intro)))}</p>` : ''}<div id="g"></div></section>`;
    window.scrollTo(0, 0);
    const g0 = app.querySelector('#g');
    if (deep) {
      // 라운드 시작은 한 번만 누르게: 라운드를 먼저 열어 보고, 라운드가 제 시작 판(startPad)을 띄우면 그 판에 '스테이지·라운드' 표를 달아 그것 하나만 눌러요.
      // 시작 판이 없는 라운드만 예전처럼 라운드 표지(rd-splash)를 위에 덮고, 표지가 있는 동안은 라운드의 시간(later)을 멈춰 둬요.
      const tag = `${Q ? `스테이지 ${qi + 1} · ` : ''}라운드 ${i + 1} / ${cur.length}`;
      PAD_TAG = tag;
      try { run(); } finally { const used = PAD_TAG === null; PAD_TAG = null; if (!used && g0.isConnected) splash(tag); }
    } else run();
    function splash(tag) {
      const sp = document.createElement('div'); sp.className = 'rd-splash rd-over';
      sp.setAttribute('role', 'button'); sp.tabIndex = 0; sp.setAttribute('aria-label', `라운드 시작: ${st.label}`);
      sp.innerHTML = `<span>${esc(tag)}</span><b>${esc(st.label)}</b><p>${esc(sub(byLv(st.what)))}</p><small>눌러서 바로 시작</small>`;
      const kids = [...g0.children], prev = document.activeElement;
      kids.forEach(c => c.setAttribute('inert', ''));
      g0.classList.add('rd-held'); g0.appendChild(sp); holdOn(sp); SFX.card();
      sp.focus({ preventScroll: true });
      let gone = false, spc = false;
      const go = () => {
        if (gone) return; gone = true; removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true);
        sp.remove(); g0.classList.remove('rd-held'); kids.forEach(c => c.removeAttribute('inert')); holdOff();
        const f = prev && prev !== document.body && prev.isConnected ? prev : g0.querySelector('button:not([disabled])');
        if (f) f.focus({ preventScroll: true });
      };
      // 표지가 떠 있는 동안 키는 표지만 받아요(아래 라운드의 단축키가 먼저 움직이지 않게). 스페이스는 뗄 때 넘겨서, 뗀 키가 라운드 단추를 누르지 않게 해요.
      const live = () => {
        if (!sp.isConnected) { removeEventListener('keydown', kd, true); removeEventListener('keyup', ku, true); return false; }
        const a = document.activeElement; return !a || a === document.body || sp.contains(a) || g0.contains(a);
      };
      const kd = e => { if (!live()) return; e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); go(); } else if (e.key === ' ' || e.code === 'Space') { e.preventDefault(); spc = true; } };
      const ku = e => { if (!live()) return; e.stopPropagation(); if (spc && (e.key === ' ' || e.code === 'Space')) { e.preventDefault(); go(); } };
      addEventListener('keydown', kd, true); addEventListener('keyup', ku, true);
      sp.onclick = go;
      later(sp, 2600, go);
    }
    function run() {
      RETRY = () => stage(i);
      // 라운드 안에서 쓰는 정보: 지금 라운드 id(개인 최고 기록 자리), 끝 카드 단추 글자(결정의 순간 등)
      ctx.round = st.id; ctx.nextLabel = i + 1 < cur.length ? '다음으로' : Q ? '스테이지 결과 보기' : '생각 정리로';
      st.run(g0, out => {
      RETRY = null;
      ctx.results.push(Object.assign({ id: st.id || `S${i + 1}` }, out));
      const pct = out.max ? out.score / out.max : 1;
      const rs = pct >= .9 ? 3 : pct >= .6 ? 2 : 1, gain = out.score * 10 + rs * 10;
      if (out.skipEnd) { if (deep) ctx.xp += gain; return stage(i + 1); }
      const g = app.querySelector('#g');
      if (deep) { ctx.xp += gain; const tot = app.querySelector('.xp-tot'); if (tot) tot.textContent = ctx.xp + ' XP'; else app.querySelector('.stage')?.insertAdjacentHTML('beforeend', `<span class="xp-tot">${ctx.xp} XP</span>`); }
      g.innerHTML = `<div class="round-end">${deep ? `<p class="rd-no">${Q ? `스테이지 ${qi + 1} · ` : ''}라운드 ${i + 1} / ${cur.length} 결과</p><p class="rd-stars" aria-label="별 ${rs}개">${[1, 2, 3].map(k => `<i class="${k <= rs ? 'on' : ''}" style="animation-delay:${k * .18}s"></i>`).join('')}</p>` : ''}<p class="big-num stamp">${out.score}<small> / ${out.max}</small></p>${deep ? `<p class="rd-xp">+${gain} XP</p>` : ''}${out.summary ? `<p>${esc(out.summary)}</p>` : `<p>${pct >= .9 ? '완벽해요!' : pct >= .6 ? '잘했어요. 놓친 것만 다시 기억해요.' : '괜찮아요. 해설을 떠올리며 다음으로 가요.'}</p>`}<div class="row-center"><button class="btn ghost" id="ra">다시 도전</button><button class="btn primary" id="rn">${i + 1 < cur.length ? '다음: ' + esc(cur[i + 1].label) : Q ? '스테이지 결과 보기' : '생각 정리로'}</button></div></div>`;
      if (deep && rs === 3) SFX.win();
      g.querySelector('#rn').onclick = () => stage(i + 1); g.querySelector('#rn').focus();
      g.querySelector('#ra').onclick = () => { ctx.results.pop(); if (deep) ctx.xp -= gain; stage(i); };
    }, ctx); }
  };
  // 생각 정리. edit 이면 배지를 받은 뒤 고치는 중이에요. 쓰는 동안 이 기기에 임시 저장해서 다른 단추를 눌러도 남아요.
  const reflect = (edit, text) => {
    RETRY = null;
    const min = LEVELS[S.level].min, q = h.reflect[S.level] || h.reflect.m;
    const help = (typeof REFLECT_HELP !== 'undefined' && REFLECT_HELP[h.id]) || {}, pic = help.pic && help.pic[S.level];
    const ex = help[S.level] || help.m;
    S.drafts = S.drafts || {};
    const start = text != null ? text : (S.drafts[h.id] != null ? S.drafts[h.id] : (S.done[h.id] ? S.done[h.id].reflect || '' : ''));
    app.innerHTML = (edit ? head(total - 1, '생각 정리 고치기') : head(rfIdx, '생각 정리')) + `<section class="panel rf-panel"><label for="rf" class="q">${esc(q)}</label>
      ${pic ? `<figure class="rf-pic"><figcaption>${esc(pic.cap)}</figcaption>${reflectPic(h.id, S.level)}<p>${esc(pic.txt)}</p></figure>` : ''}
      ${GOALS[h.id]?.guide || ex ? `<div class="rf-help">${GOALS[h.id]?.guide ? `<p class="rf-guide rf-clamp" id="rfg"><b>생각 도우미</b> ${esc(GOALS[h.id].guide)}</p><button type="button" class="rf-tg" id="rfgm" aria-expanded="false" aria-controls="rfg">더 보기</button>` : ''}${ex ? `<button type="button" class="rf-tg rf-exb" id="rfxb" aria-expanded="false" aria-controls="rfxp">예시 답 보기</button>` : ''}</div>` : ''}
      ${ex ? `<div class="rf-ex" id="rfxp" hidden><p>${esc(ex)}</p><small>예시는 그대로 옮기지 말고, 오늘 내가 한 체험으로 바꿔 써요.</small></div>` : ''}
      <textarea id="rf" rows="4" maxlength="600" aria-describedby="${GOALS[h.id]?.guide ? 'rfg ' : ''}rfn" placeholder="질문에 대한 내 생각을 ${min}자 이상 써요"></textarea>
      <p class="count rf-count" id="rfn"><b id="cc">0자 / ${min}자 이상</b> <span>질문과 관련 없는 내용을 쓰면 인증이 안 될 수 있어요. 쓰는 내용은 저절로 ${ACC.where()}</span></p><div id="care"></div>
      <div class="row-end">${edit ? '<button class="btn ghost" id="rcx">고치지 않고 돌아가기</button>' : ''}<button class="btn primary" id="sv" disabled>${edit ? '고친 내용 살펴보기' : '내가 쓴 생각 살펴보기'}</button></div></section>`;
    window.scrollTo(0, 0);
    const ta = app.querySelector('#rf'), sv = app.querySelector('#sv');
    ta.value = start;
    // 생각 도우미(한 줄로 접힘)와 예시 답: 눌러서 펴고 접어요
    const tg = (id, on, off, fn) => { const b = app.querySelector('#' + id); if (b) b.onclick = () => { const o = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', String(o)); b.textContent = o ? off : on; fn(o); }; };
    tg('rfgm', '더 보기', '접기', o => app.querySelector('#rfg').classList.toggle('rf-clamp', !o));
    tg('rfxb', '예시 답 보기', '예시 답 접기', o => { app.querySelector('#rfxp').hidden = !o; });
    const upd = () => {
      const n = ta.value.trim().length; app.querySelector('#cc').textContent = `${n}자 / ${min}자 이상`; sv.disabled = n < min;
      app.querySelector('#care').innerHTML = DANGER.some(w => ta.value.includes(w)) ? `<div class="care"><b>혹시 지금 많이 힘들어요?</b> 혼자 견디지 않아도 돼요. 자살예방 상담전화 109(24시간, 문자 109), 청소년상담 1388(24시간, 문자 1388), Wee클래스 선생님께 지금 이야기할 수 있어요. 위험할 땐 112에 전화해요.</div>` : '';
    };
    ta.oninput = () => { upd(); S.drafts[h.id] = ta.value; save(); };
    upd();
    if (edit) app.querySelector('#rcx').onclick = () => { delete S.drafts[h.id]; save(); badge(false); };
    sv.onclick = () => review(edit, ta.value.trim());
  };
  // 제출 전에 내가 쓴 생각을 한 번 더 보고, 고치거나 그대로 내요
  const review = (edit, text) => {
    app.innerHTML = head(edit ? total - 1 : rfIdx, '내가 쓴 생각 살펴보기') + `<section class="panel rf-review">
      <p class="q">${esc(h.reflect[S.level] || h.reflect.m)}</p>
      <blockquote class="rf-mine">${esc(text)}</blockquote>
      <p class="hint">${text.length}자. 이대로 괜찮으면 ${edit ? '고친 생각을 저장해요' : '배지를 받아요'}. 배지를 받은 뒤에도 고칠 수 있어요.</p>
      <div class="row-end"><button class="btn ghost" id="rvb">고치기</button><button class="btn primary" id="rvo">${edit ? '이대로 저장하기' : '이대로 배지 받기'}</button></div></section>`;
    window.scrollTo(0, 0);
    app.querySelector('#rvb').onclick = () => reflect(edit, text);
    app.querySelector('#rvo').onclick = () => {
      if (S.drafts) delete S.drafts[h.id];
      if (edit) { S.done[h.id].reflect = text; S.done[h.id].ts = Date.now(); save(); badge(false, true); }
      else { ctx.reflect = text; finish(); }
    };
    app.querySelector('#rvo').focus({ preventScroll: true });
  };
  let finish = () => {
    const R = ctx.results;
    const sc = R.reduce((a, r) => a + r.score, 0), mx = R.reduce((a, r) => a + r.max, 0);
    const pct = mx ? sc / mx : 1;
    const end = [...R].reverse().find(r => r.grade) || { grade: pct >= .9 ? 'S' : pct >= .7 ? 'A' : pct >= .5 ? 'B' : 'C', title: '체험 완료' };
    ctx.endTitle = end.title;
    const stars = pct >= .85 ? 3 : pct >= .6 ? 2 : 1;
    const now = new Date(), p2 = n => String(n).padStart(2, '0');
    S.done[h.id] = { ts: now.getTime(), at: now.toLocaleDateString('ko-KR'), day: `${now.getFullYear()}-${p2(now.getMonth() + 1)}-${p2(now.getDate())}`, level: S.level, score: sc, max: mx, stars, ending: end.grade, xp: deep ? ctx.xp : undefined, wrong: R.flatMap(r => (r.wrong || []).map(w => `${h.id}-${r.id}-${w}`)), reflect: ctx.reflect };
    save();
    badge(true);
  };
  // 배지 화면. fresh 는 방금 받았을 때, 아니면 다시 들어왔을 때예요. 다시 들어와도 처음부터 하지 않고 기록을 보내거나 생각을 고쳐요.
  const badge = (fresh, edited) => {
    RETRY = null;
    const d = S.done[h.id], stars = hubStars(d) || 1;
    const left = halls().filter(x => !S.done[x.id]);
    app.innerHTML = head(total - 1, '') + `<section class="badge-wrap${fresh ? '' : ' again'}" style="${sty}">
      ${PRO ? `<div class="medal-pro" aria-hidden="true"><span>${h.badgeArtPro ? h.badgeArtPro() : ART.icon(h.id, 'emb big')}</span></div>` : `${fresh ? ART.confetti() : ''}${ART.medal(h.id)}`}<p class="got">${fresh ? '배지 획득' : '이미 받은 배지'}</p><h2>${esc(h.badge)}</h2>
      <p class="stars" aria-label="별 ${stars}개">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</p>
      <dl class="facts"><div><dt>체험 점수</dt><dd>${d.score} / ${d.max}</dd></div>${d.xp != null ? `<div><dt>모은 경험치</dt><dd>${d.xp} XP</dd></div>` : ''}${fresh && ctx.endTitle ? `<div><dt>결말</dt><dd>${esc(d.ending)} · ${esc(ctx.endTitle)}</dd></div>` : `<div><dt>마친 날</dt><dd>${esc(d.at || '')}</dd></div>`}</dl>
      ${fresh ? '' : `<p class="hint">처음부터 다시 하지 않아도 아래에서 선생님께 기록을 보내거나 생각 정리를 고칠 수 있어요.</p>`}
      <div class="row-center">${left.length ? `<a class="btn primary big" href="#hall-${left[0].id}">다음 체험관: ${esc(left[0].title)}</a>` : '<a class="btn primary big" href="#cert">이수증 받기</a>'}<a class="btn ghost" href="#">체험관 목록</a></div></section>
      <section class="panel rf-done"><div class="rf-done-h"><b>내가 쓴 생각 정리</b>${edited ? '<span class="rf-saved">고친 내용을 저장했어요. 선생님께 보냈다면 다시 보내 주세요.</span>' : ''}</div>
        <blockquote class="rf-mine">${esc(d.reflect || '')}</blockquote>
        <div class="row-end"><button class="btn ghost" id="rfx">생각 정리 고치기</button>${fresh ? '' : '<button class="btn ghost" id="agn">이 체험관 처음부터 다시 하기</button>'}</div></section>
      ${REC.panel({ one: h.id, open: true })}
      ${goalsBox(h.id, '오늘 목표, 스스로 확인해요')}`;
    REC.bindPanel(app, h.id);
    app.querySelector('#rfx').onclick = () => reflect(true);
    const ag = app.querySelector('#agn'); if (ag) ag.onclick = () => { ctx.again = true; ctx.results = []; ctx.xp = 0; if (Q) qReset(); intro(); };
    window.scrollTo(0, 0); if (fresh) SFX.win();
  };

  // ---- 스테이지 관 (quest) ----
  // 진행은 이 기기에 S.quest[관] = { lv, parts: { 스테이지id: { results, xp } }, state } 로 남아요. 학교급을 바꾸면 처음부터예요.
  const qSave = () => {
    S.quest = S.quest || {};
    let d = S.quest[h.id];
    if (!d || d.lv !== S.level) d = S.quest[h.id] = { lv: S.level, at: Date.now(), parts: {}, state: {} };
    return d;
  };
  const qReset = () => { if (S.quest) delete S.quest[h.id]; S.rs = Object.assign({}, S.rs, { [h.id]: Date.now() }); save(); };
  const qDone = q => !!qSave().parts[q.id];
  const qNext = () => Q.findIndex(q => !qDone(q));
  const qPct = rs => { const a = rs.reduce((x, r) => x + (r.score || 0), 0), b = rs.reduce((x, r) => x + (r.max || 0), 0); return b ? a / b : 1; };
  const qPass = () => h.questPass || 0.6;
  const qImg = (q, cls) => q.img ? `<img class="${cls}" src="${esc(q.img)}" alt="" loading="lazy" decoding="async">` : PRO && h.questArtPro ? `<span class="${cls} q-pro">${h.questArtPro(q.art || q.id)}</span>` : h.questArt ? `<span class="${cls}">${h.questArt(q.art || q.id)}</span>` : `<span class="${cls} q-noimg">${ART.icon(h.id, 'emb big')}</span>`;
  const qMap = () => {
    RETRY = null; ctx.again = false;
    window.__q = { qBrief, stage, reflect, qMap, Q, ctx, qGate: (typeof qGate!=="undefined"?qGate:null), badge }; /*PREVIEW*/
    const d = qSave(), nx = qNext(), allDone = nx < 0;
    const nDone = Q.filter(qDone).length;
    app.innerHTML = head(allDone ? Q.length : nx, '') + `<section class="panel q-open p-${h.id}" style="${sty}">
      <div class="q-cover"><div class="q-cover-t"><p class="q-concept">${esc(sub(byLv(h.concept || h.genre)))}</p><p class="lead">${esc(sub(byLv(h.story)))}</p></div>
        <div class="q-pass" aria-label="스테이지 ${nDone} / ${Q.length} 통과"><b>${nDone}</b><small>/ ${Q.length}</small><span>통과</span></div></div>
      <ol class="q-map">${Q.map((q, k) => { const ok = qDone(q), open = ok || k === nx; return `<li class="q-tile${ok ? ' ok' : ''}${k === nx ? ' now' : ''}${open ? '' : ' lock'}">
        <button class="q-tbtn" data-k="${k}"${open ? '' : ' disabled aria-disabled="true"'} aria-label="스테이지 ${k + 1} ${esc(q.tag)}: ${esc(sub(byLv(q.title)))}${ok ? ', 통과' : open ? ', 지금 할 차례' : ', 잠김'}">
        ${qImg(q, 'q-timg')}<span class="q-tday">${esc(q.day)}</span><span class="q-tno">스테이지 ${k + 1} · ${esc(q.tag)}</span><b class="q-ttl">${esc(sub(byLv(q.title)))}</b><span class="q-twhat">${esc(sub(byLv(q.what)))}</span>
        ${ok ? `<span class="q-stamp" aria-hidden="true">통과</span>` : open ? '' : '<span class="q-lock" aria-hidden="true">잠김</span>'}</button></li>`; }).join('')}</ol>
      ${nDone ? '' : goalsBox(h.id, '네 스테이지를 마치면 이렇게 할 수 있어요')}
      <p class="hint">스테이지마다 라운드를 모두 하고 정답률 ${Math.round(qPass() * 100)}% 이상이면 도장을 받아요. 네 스테이지를 다 통과하고 생각 정리를 써야 배지가 나와요. 한 차시(40~45분) 분량이에요. 진행은 ${ACC.where()}</p>
      <div class="row-end">${nDone && !allDone ? '<button class="btn ghost" id="qrs">처음부터 다시</button>' : ''}<button class="btn primary big" id="go">${allDone ? '생각 정리 쓰러 가기' : nDone ? `이어서: 스테이지 ${nx + 1}` : esc(h.go || '스테이지 1 시작')}</button></div></section>`;
    window.scrollTo(0, 0);
    if (PRO && h.questHero) h.questHero(app.querySelector('.q-cover'));
    else if (PRO && typeof HERO === 'object' && HERO[h.id]) HERO[h.id](app.querySelector('.q-cover'));
    app.querySelectorAll('.q-tbtn:not([disabled])').forEach(b => b.onclick = () => { const k = +b.dataset.k; qDone(Q[k]) ? qReview(k) : qBrief(k); });
    app.querySelector('#go').onclick = () => (allDone ? qAll() : qBrief(nx));
    const rs = app.querySelector('#qrs'); if (rs) rs.onclick = () => confirmBox('이 체험관 스테이지 기록을 지우고 처음부터 할까요?', () => { qReset(); qMap(); });
  };
  // 통과한 스테이지를 다시 눌렀을 때: 기록을 보여 주고, 원하면 다시 해요 (다시 하면 새 기록으로 바뀌어요)
  const qReview = k => {
    const q = Q[k], p = qSave().parts[q.id];
    app.innerHTML = head(k, '') + `<section class="panel q-gate ok" style="${sty}">${qImg(q, 'q-gimg')}<p class="q-gno">스테이지 ${k + 1} · ${esc(q.tag)} · 통과</p><h3>${esc(sub(byLv(q.title)))}</h3>
      <p class="big-num">${Math.round(qPct(p.results) * 100)}<small>%</small></p>
      <div class="row-center"><button class="btn ghost" id="qa">이 스테이지 다시 하기</button><button class="btn primary" id="qm">스테이지 지도로</button></div></section>`;
    app.querySelector('#qm').onclick = qMap; app.querySelector('#qa').onclick = () => qBrief(k);
    window.scrollTo(0, 0);
  };
  // 스테이지 브리핑: 장면 그림, 이야기 한 토막, 비법 카드 두 장을 뒤집어야 라운드가 열려요
  const qBrief = k => {
    RETRY = null; qi = k; const q = Q[k];
    const d = qSave(); ctx.state = Object.assign({}, d.state); ctx.results = []; ctx.xp = 0;
    cur = q.rounds.map(id => stages.find(st => st.id === id)).filter(Boolean);
    const C = (q.cards || []).map(c => ({ t: sub(byLv(c.t)), b: sub(byLv(c.b)) })), seen = new Set();
    app.innerHTML = head(k, `스테이지 ${k + 1} · ${q.tag}`) + `<section class="game play-${h.id} q-brief" style="${sty}">
      <div class="q-scene">${qImg(q, 'q-bimg')}<div class="q-bcap"><span class="q-tday">${esc(q.day)}</span><b>${esc(sub(byLv(q.title)))}</b><p>${esc(sub(byLv(q.story)))}</p></div></div>
      <ol class="q-rlist">${cur.map((st, n) => `<li><b>라운드 ${n + 1}</b> ${esc(st.label)}</li>`).join('')}</ol>
      ${C.length ? `<div class="lc-grid q-cards">${C.map((c, n) => `<button class="lc" data-k="${n}" aria-pressed="false"><span class="lc-f"><i>${n + 1}</i><b>${esc(c.t)}</b><small>눌러서 뒤집기</small></span><span class="lc-b"><b>${esc(c.t)}</b><span>${esc(c.b)}</span></span></button>`).join('')}</div>` : ''}
      <div class="row-end"><button class="btn ghost" id="qm">스테이지 지도</button><button class="btn primary big" id="lg"${C.length ? ' disabled' : ''}>${C.length ? `비법 카드를 뒤집어요 (0 / ${C.length})` : '라운드 1 시작'}</button></div></section>`;
    window.scrollTo(0, 0);
    const lg = app.querySelector('#lg');
    app.querySelectorAll('.q-cards .lc').forEach(b => b.onclick = () => {
      const on = b.classList.toggle('on'); b.setAttribute('aria-pressed', on); seen.add(b.dataset.k); SFX.card();
      if (seen.size === C.length && lg.disabled) { lg.disabled = false; lg.textContent = '라운드 1 시작'; SFX.good(); lg.focus({ preventScroll: true }); }
      else if (lg.disabled) lg.textContent = `비법 카드를 뒤집어요 (${seen.size} / ${C.length})`;
    });
    lg.onclick = () => stage(0);
    app.querySelector('#qm').onclick = qMap;
  };
  // 스테이지 결과: 기준을 넘으면 도장, 못 넘으면 이 스테이지를 다시 해요
  const qGate = () => {
    RETRY = null; const q = Q[qi], R = ctx.results, pct = qPct(R), ok = pct >= qPass();
    const rows = R.map((r, n) => { const st = cur[n] || {}, p = r.max ? r.score / r.max : 1; return `<li><span>${esc(st.label || '')}</span><em>${r.score} / ${r.max}</em><i class="q-st">${'★'.repeat(p >= .9 ? 3 : p >= .6 ? 2 : 1)}</i></li>`; }).join('');
    if (ok) {
      const d = qSave(); d.parts[q.id] = { results: R, xp: ctx.xp, at: Date.now() }; d.state = Object.assign({}, d.state, ctx.state); save();
    }
    const nx = qNext();
    app.innerHTML = head(qi, '') + `<section class="panel q-gate${ok ? ' ok' : ' no'}" style="${sty}">
      ${qImg(q, 'q-gimg')}${ok ? '<span class="q-bigstamp" aria-hidden="true">통과</span>' : ''}
      <p class="q-gno">스테이지 ${qi + 1} · ${esc(q.tag)}</p><h3>${ok ? '스테이지 통과!' : '조금만 더!'}</h3>
      <p class="big-num stamp">${Math.round(pct * 100)}<small>%</small></p>
      <p>${ok ? esc(sub(byLv(q.clear || '수첩에 도장을 받았어요.'))) : `통과하려면 정답률 ${Math.round(qPass() * 100)}% 이상이 필요해요. 해설을 떠올리며 이 스테이지를 다시 해요.`}</p>
      <ul class="q-rows">${rows}</ul>
      <div class="row-center">${ok ? `<button class="btn ghost" id="qm">스테이지 지도</button><button class="btn primary big" id="qn">${nx < 0 ? '생각 정리로' : `다음: 스테이지 ${nx + 1}`}</button>` : `<button class="btn ghost" id="qm">스테이지 지도</button><button class="btn primary big" id="qa">스테이지 ${qi + 1} 다시 하기</button>`}</div></section>`;
    window.scrollTo(0, 0);
    if (ok) SFX.win(); else SFX.bad && SFX.bad();
    app.querySelector('#qm').onclick = qMap;
    const qa = app.querySelector('#qa'); if (qa) qa.onclick = () => qBrief(qi);
    const qn = app.querySelector('#qn'); if (qn) { qn.onclick = () => (nx < 0 ? qAll() : qBrief(nx)); qn.focus({ preventScroll: true }); }
  };
  // 네 스테이지를 모두 통과: 결과를 모아 생각 정리로
  const qAll = () => {
    const d = qSave(); if (qNext() >= 0) return qMap();
    ctx.results = Q.flatMap(q => d.parts[q.id].results);
    ctx.xp = Q.reduce((a, q) => a + (d.parts[q.id].xp || 0), 0);
    ctx.state = Object.assign({}, d.state);
    reflect();
  };
  const fin0 = finish;
  finish = () => { fin0(); if (Q) { const d = qSave(); S.done[h.id].quest = Q.length; save(); } };
  intro();
}

// 선생님 화면: 3단계 설명, 등록·로그인, 영상·체험관 단추만 보이고 나머지 안내는 접어 둬요.
const EV_BADGE = ev => `<span class="ev ${EVIDENCE[ev].tone}">${esc(EVIDENCE[ev].label)}</span>`;
function planTable(tlv) {
  const rows = CURRICULUM.filter(r => r.lv.includes(tlv));
  return `<div class="seg" role="radiogroup" aria-label="기준표 학교급">${Object.entries(LEVELS).map(([k, v]) => `<button role="radio" aria-checked="${tlv === k}" class="${tlv === k ? 'on' : ''}" data-tlv="${k}">${v.name}</button>`).join('')}</div>
    <table class="stack"><thead><tr><th>교육</th><th>최소 기준</th><th>근거</th><th>주 편성</th><th>근거 수준</th></tr></thead><tbody>
    ${rows.map(r => `<tr${r.hall ? ' class="has-hall"' : ''}><td><b>${esc(r.edu)}</b>${r.hall ? '<br><small>체험관 있음</small>' : ''}${r.note ? `<br><small>${esc(r.note)}</small>` : ''}</td><td>${esc(r.min)}</td><td>${esc(r.basis)}</td><td>${esc(r.place)}</td><td>${EV_BADGE(r.ev)}</td></tr>`).join('')}
    </tbody></table>
    <p class="hint">2026 초·중등 학교교육과정 설계 안내 자료와 법령을 바탕으로 정리한 표예요. 근거 수준에 '교육청 공문 확인'이 붙은 줄은 지역과 해마다 기준이 달라질 수 있어요. 그 줄은 우리 교육청 공문을 따라 주세요.</p>`;
}
const more = (id, title, sub, body) => `<details class="en-more" id="${id}"><summary><span class="en-sum-t">${title}</span><small>${sub}</small></summary><div class="en-in">${body}</div></details>`;
function teacher() {
  document.getElementById('helpbar').hidden = true;
  const tlv = S.tlv || S.level, on = REC.on();
  const badge = EV_BADGE;
  app.innerHTML = `<section class="doc-page en-page en-teacher">
    <div class="en-band"><h1>선생님 화면</h1>
    <p class="lead">세 단계면 돼요. 체험관 하나는 한 차시(40~45분) 분량이에요.</p></div>
    ${REC.steps()}
    ${REC.privLine('tpriv')}
    ${on ? '<div id="tsrv" class="tsrv"></div>' : `<a class="rec-cta" href="#records"><b>교사 대시보드</b><span>학생이 낸 이수 코드를 모아 표와 CSV로 정리하고, 창체 특기사항 초안을 만들어요.</span></a>`}
    <div class="en-go"><a class="btn primary big" href="#watch">영상 시청관</a><a class="btn big" href="#">체험관 해 보기</a><a class="btn big" href="#lesson">1차시 수업안</a>${on ? '<a class="btn ghost" href="#records">교사 대시보드 (이수 코드 정리)</a>' : ''}</div>

    <h2 class="en-more-h">더 알아보기</h2>
    <div class="en-mores">
    ${more('d-op', '운영 방법', '차시, 체험관 켜고 끄기, 대시보드 안내', `<p>체험관 하나는 한 차시(40~45분) 분량이에요. 학교는 <code>js/config.js</code>에서 필요한 관만 켜고, 기본 학교급을 정해요. 아래 인정 차시는 제안이고, 최종 편성은 학교 교육과정위원회가 정해요.</p>
      <a class="rec-cta" href="#records"><b>교사 대시보드</b><span>${on ? '선생님 코드를 만들어 학생 기록을 바로 받고, 표와 CSV로 정리해 창체 특기사항 초안을 만들어요. 이수 코드도 함께 정리할 수 있어요.' : '학생이 낸 이수 코드를 모아 표와 CSV로 정리하고, 창체 특기사항 초안을 만들어요.'}</span></a>`)}
    ${more('d-t0', '<span id="t0">체험관별 학습 목표</span>', '관마다 목표와 생각 도우미 질문', `<p>체험관 시작 화면에 학생용 목표가 나오고, 배지 화면에서 스스로 다시 확인해요. 생각 정리 칸 아래에는 관마다 생각 도우미 질문이 나와요.</p>
      <div class="goal-grid">${HALLS.map(h => GOALS[h.id] ? `<article class="goal-card p-${h.id}" style="--c:${h.color};--cs:${h.cs}"><h3>${esc(h.title)}<small>${esc(h.topic)}</small></h3><ul>${GOALS[h.id].goals.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="hint"><b>생각 도우미</b> ${esc(GOALS[h.id].guide)}</p></article>` : '').join('')}</div>`)}
    ${more('d-t1', '<span id="t1">체험관을 이렇게 편성할 수 있어요</span>', '관련 교육, 근거 수준, 인정 차시 제안', `<table class="stack"><thead><tr><th>체험관</th><th>관련 교육</th><th>근거 수준</th><th>인정 차시 제안</th><th>운영 메모</th></tr></thead><tbody>
      ${HALLS.map(h => { const c = HALL_CREDIT[h.id], cr = CURRICULUM.find(r => r.hall === h.id); return `<tr><td><b>${esc(h.title)}</b>${CONFIG.HALLS[h.id] === false ? ' (꺼짐)' : ''}<br><small>${esc(h.genre)}</small></td><td>${esc(c.edu)}<br><small>${esc(cr.basis)}</small></td><td>${badge(cr.ev)}</td><td>${esc(c.credit)}</td><td>${esc(c.fit)}</td></tr>`; }).join('')}
      </tbody></table>`)}
    ${more('d-t2', `<span id="t2">전체 편성 기준표 (경기도, <span id="t2lv">${LEVELS[tlv].name}</span> 기준)</span>`, '교육별 최소 기준과 주 편성', `<div id="t2box">${planTable(tlv)}</div>`)}
    ${more('d-t4', '<span id="t4">학생 화면에 나오는 도움 연락처</span>', '번호와 확인한 출처', `<ul class="checks">${Object.values(HELP).filter(x => x.tel).map(x => `<li><b>${esc(x.name)} ${esc(x.tel)}</b> ${esc(x.note)}<br><small>출처: ${esc(x.verified)}</small></li>`).join('')}</ul>`)}
    ${more('d-t5', '틀린 문항 기록', '학생 기기에 남는 틀린 문항 표시', `<p>학생 기기에 <code>관-라운드-문항</code> 형식(예: <code>rights-shoot-wage</code>는 권리 나침반의 불공정 격추 라운드에서 놓친 임금 카드)으로 저장돼요. 라운드 id와 문항 id·태그는 <code>js/halls/</code> 파일에서 찾을 수 있어요. 틀린 문항 기록은 서버로 보내지 않고 브라우저에만 저장해요.</p>`)}
    ${REC.privDetails('tpriv')}
    </div>
    <div class="row-end"><a class="btn ghost" href="#">체험관 목록</a></div>
  </section>`;
  const bindTlv = () => app.querySelectorAll('[data-tlv]').forEach(b => b.onclick = () => {
    S.tlv = b.dataset.tlv; save();
    app.querySelector('#t2box').innerHTML = planTable(S.tlv); app.querySelector('#t2lv').textContent = LEVELS[S.tlv].name; bindTlv();
    const nb = app.querySelector(`[data-tlv="${S.tlv}"]`); if (nb) nb.focus();
  });
  bindTlv();
  REC.bindOpen(app);
  if (on) REC.mount(app.querySelector('#tsrv'));
}

// 교사용 영상 시청관: 주제를 고르고 영상을 튼 뒤, 학생 체험관으로 넘어가요.
const ytId = u => { const m = String(u).trim().match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/) || String(u).trim().match(/^([\w-]{11})$/); return m ? m[1] : null; };
function watch(sel) {
  document.getElementById('helpbar').hidden = true;
  const hs = halls().filter(h => VIDEOS[h.id]);
  S.vid = S.vid || {};
  const admin = isAdmin();
  const pick = h => { const own = S.vid[h.id]; if (own) return { id: own.id || own, title: own.title || '선생님이 고른 영상', own: true, ok: false }; const L = VIDEOS[h.id]; return L[Math.min(S.vk?.[h.id] || 0, L.length - 1)]; };
  const h = hs.find(x => x.id === sel) || hs[0];
  if (!h) { app.innerHTML = '<section class="panel"><p>켜진 체험관이 없어요.</p></section>'; return; }
  const v = pick(h), L = VIDEOS[h.id];
  const meta = v.ok
    ? `<span class="ev ok">길이 확인 ${esc(v.len)}</span> <span class="ev soft">${esc(v.by)}</span> <span class="ev soft">${esc(v.year)}년</span>`
    : `<span class="ev mid">수업 전에 미리 봐 주세요</span>`;
  app.innerHTML = `<section class="watch">
    <div class="watch-head"><h1>교사용 영상 시청관</h1>
      <p class="lead">수업을 시작할 때 주제 영상을 함께 보고, 바로 학생 체험관으로 들어가요. 영상은 10~15분 길이를 기준으로 골랐어요.</p>
      <ol class="watch-steps"><li><b>1</b>영상 함께 보기</li><li><b>2</b>체험관 입장</li><li><b>3</b>생각 정리와 배지</li></ol></div>
    <nav class="watch-list" aria-label="주제 고르기">${hs.map((x, k) => { const pv = pick(x); return `<a href="#watch-${x.id}" class="wl p-${x.id}${x.id === h.id ? ' on' : ''}" style="--c:${x.color};--cs:${x.cs}"${x.id === h.id ? ' aria-current="page"' : ''}>
      <span class="wl-no">${k + 1}</span><span class="wl-mark">${ART.icon(x.id)}</span><span class="wl-t"><b>${esc(x.topic)}</b><small>${pv.ok ? esc(pv.len) : '미리 보기 권장'}</small></span></a>`; }).join('')}</nav>
    <article class="tv" style="--c:${h.color};--cs:${h.cs}">
      <div class="tv-top"><span class="tv-topic">${esc(h.topic)}</span><strong>${esc(h.title)}</strong></div>
      <div class="screen" id="screen">
        <button type="button" class="poster" id="play" aria-label="영상 틀기: ${esc(v.title)}">
          <span class="poster-mark">${ART.icon(h.id)}</span><span class="poster-t">${esc(v.title)}</span><span class="poster-btn">▶ 영상 틀기</span>
        </button>
      </div>
      <div class="tv-info">
        <p class="v-title">${esc(v.title)}</p>
        <p class="v-meta">${meta}</p>
        ${v.ok ? `<p class="hint">확인한 곳: ${esc(v.src)}</p>` : v.own ? `<p class="hint">관리자가 이 기기에서 바꾼 영상이에요. 모든 학생에게 적용하려면 관리자 화면의 2단계를 해요.</p>` : `<p class="hint">유튜브 정보를 열어 보지 못해 길이와 내용을 확인하지 못한 후보예요. 수업 전에 먼저 보고, 맞지 않으면 관리자 모드에서 바꿔 주세요.</p>`}
        ${v.note ? `<p class="rf-note">${esc(v.note)}</p>` : h.id === 'life' ? `<p class="rf-note">생명존중 영상은 수업 전에 선생님이 먼저 끝까지 보세요.</p>` : ''}
        ${!v.own && L.length > 1 ? `<div class="seg" role="radiogroup" aria-label="영상 고르기">${L.map((x, k) => `<button role="radio" data-vk="${k}" aria-checked="${x === v}" class="${x === v ? 'on' : ''}">영상 ${k + 1}</button>`).join('')}</div>` : ''}
        <div class="row-end">
          <a class="btn ghost" href="https://www.youtube.com/watch?v=${esc(v.id)}" target="_blank" rel="noopener">유튜브에서 열기</a>
          <a class="btn primary big" href="#hall-${h.id}">학생 체험관 들어가기 →</a>
        </div>
      </div>
    </article>
${admin ? adminPanel(h, v) : ''}
    <div class="row-end">${admin ? '<button class="btn ghost" id="aout">관리자 모드 끝내기</button>' : '<button class="btn ghost" id="ain">관리자</button>'}<a class="btn ghost" href="#teacher">선생님 화면</a><a class="btn ghost" href="#">체험관 목록</a></div>
  </section>`;
  app.querySelector('#play').onclick = () => {
    SFX.card();
    app.querySelector('#screen').innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0" title="${esc(v.title)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  };
  app.querySelectorAll('[data-vk]').forEach(b => b.onclick = () => { S.vk = S.vk || {}; S.vk[h.id] = +b.dataset.vk; save(); watch(h.id); });
  if (admin) bindAdmin(h);
  else app.querySelector('#ain').onclick = () => askAdmin(() => watch(h.id));
  const o = app.querySelector('#aout'); if (o) o.onclick = () => { adminOff(); watch(h.id); };
}

// 관리자 모드: 비밀번호 해시는 config.js 의 ADMIN_HASH. 이 탭을 닫으면 끝나요.
const ADMIN_KEY = 'reqedu.admin';
const isAdmin = () => { try { return sessionStorage.getItem(ADMIN_KEY) === CONFIG.ADMIN_HASH; } catch (e) { return false; } };
const adminOff = () => { try { sessionStorage.removeItem(ADMIN_KEY); } catch (e) {} };
async function passHash(t) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('reqedu:' + t));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function askAdmin(done) {
  const d = document.createElement('div'); d.className = 'modal';
  d.innerHTML = `<form class="box" role="dialog" aria-modal="true" aria-labelledby="atl"><p id="atl"><b>관리자 모드</b><br>영상을 바꾸려면 비밀번호를 넣어요.</p>
    <input id="apw" type="password" autocomplete="current-password" aria-label="관리자 비밀번호"><p class="hint" id="amsg" role="status"></p>
    <div class="row-end"><button type="button" class="btn ghost" data-n>취소</button><button class="btn primary">열기</button></div></form>`;
  document.body.appendChild(d); const f = d.querySelector('form'), pw = d.querySelector('#apw'); pw.focus();
  d.querySelector('[data-n]').onclick = () => d.remove();
  f.onsubmit = async e => {
    e.preventDefault();
    let ok = false; try { ok = (await passHash(pw.value)) === CONFIG.ADMIN_HASH; } catch (x) { d.querySelector('#amsg').textContent = '이 브라우저에서는 관리자 모드를 열 수 없어요. 배포된 https 주소에서 열어 주세요.'; return; }
    if (!ok) { d.querySelector('#amsg').textContent = '비밀번호가 맞지 않아요.'; pw.select(); return; }
    try { sessionStorage.setItem(ADMIN_KEY, CONFIG.ADMIN_HASH); } catch (x) {}
    d.remove(); done();
  };
}
const REPO_EDIT = 'https://github.com/gritdongho-sudo/required-edu/edit/main/';
function videosFile() {
  const q = x => JSON.stringify(x);
  const rows = Object.entries(VIDEOS).map(([k, L]) => {
    const own = S.vid?.[k], list = own ? [{ id: own.id || own, title: own.title || '선생님이 고른 영상', ok: false }, ...L] : L;
    return `  ${k}: [\n${list.map(v => '    { ' + Object.entries(v).map(([a, b]) => `${a}: ${q(b)}`).join(', ') + ' },').join('\n')}\n  ],`;
  });
  return `// 교사용 영상 시청관: 체험관마다 수업 시작에 틀 영상. 맨 위 영상이 먼저 나와요.\n// ok: true 는 길이와 제공기관을 공개 자료실에서 확인한 영상, false 는 확인하지 못한 영상이에요.\nconst VIDEOS = {\n${rows.join('\n')}\n};\n`;
}
function adminPanel(h, v) {
  const changed = Object.keys(S.vid || {}).length;
  return `<section class="panel swap admin">
    <h2>관리자: 영상 바꾸기</h2>
    <label class="q" for="vurl">${esc(h.topic)} 유튜브 영상 주소</label>
    <div class="swap-row"><input id="vurl" inputmode="url" placeholder="https://youtu.be/..." value="${v.own ? 'https://youtu.be/' + esc(v.id) : ''}"></div>
    <label class="q" for="vtit">영상 제목 (화면에 보일 이름)</label>
    <div class="swap-row"><input id="vtit" maxlength="80" value="${v.own ? esc(v.title) : ''}"><button class="btn small" id="vset">이 기기에서 바꿔 보기</button>${v.own ? '<button class="btn small ghost" id="vreset">원래 영상으로</button>' : ''}</div>
    <p class="hint" id="vmsg" role="status">여기서 바꾼 영상은 먼저 이 기기에서만 보여요. 모든 학생에게 적용하려면 아래 2단계를 해요.</p>
    <h3>모든 학생에게 적용하기 ${changed ? `<span class="ev warn">바꾼 관 ${changed}개</span>` : ''}</h3>
    <ol class="admin-steps"><li>아래 <b>영상 목록 복사</b>를 눌러요.</li><li><a href="${REPO_EDIT}js/videos.js" target="_blank" rel="noopener">깃허브의 js/videos.js 편집 화면</a>에서 내용을 모두 지우고 붙여 넣은 뒤 <b>Commit changes</b>를 눌러요.</li><li>몇 분 뒤 사이트를 새로 고치면 모든 기기에 바뀐 영상이 나와요.</li></ol>
    <textarea id="vfile" readonly rows="6" aria-label="영상 목록 코드">${esc(videosFile())}</textarea>
    <div class="row-end"><button class="btn small" id="vcopy">영상 목록 복사</button></div>
    <details><summary>비밀번호 바꾸기</summary>
      <label class="q" for="npw">새 비밀번호</label>
      <div class="swap-row"><input id="npw" type="password" autocomplete="new-password"><button class="btn small" id="nmk">바꿀 줄 만들기</button></div>
      <textarea id="nline" readonly rows="2" hidden aria-label="config.js 에 넣을 줄"></textarea>
      <p class="hint" id="nmsg" role="status">나온 줄로 <a href="${REPO_EDIT}js/config.js" target="_blank" rel="noopener">깃허브의 js/config.js</a> 안 ADMIN_HASH 줄을 바꾸고 Commit 하면 새 비밀번호가 돼요.</p>
    </details>
  </section>`;
}
function bindAdmin(h) {
  const msg = t => app.querySelector('#vmsg').textContent = t;
  app.querySelector('#vset').onclick = () => {
    const id = ytId(app.querySelector('#vurl').value);
    if (!id) { msg('유튜브 영상 주소를 알아보지 못했어요. 영상 페이지 주소를 그대로 붙여 넣어 주세요.'); return; }
    S.vid[h.id] = { id, title: app.querySelector('#vtit').value.trim() || '선생님이 고른 영상' }; save(); watch(h.id);
  };
  const r = app.querySelector('#vreset'); if (r) r.onclick = () => { delete S.vid[h.id]; save(); watch(h.id); };
  const copy = async (el, out, ok) => { el.hidden = false; el.select(); try { await navigator.clipboard.writeText(el.value); out.textContent = ok; } catch (e) { try { document.execCommand('copy'); out.textContent = ok; } catch (x) { out.textContent = '복사가 막혔어요. 상자 안 글을 길게 눌러 직접 복사해 주세요.'; } } };
  app.querySelector('#vcopy').onclick = () => copy(app.querySelector('#vfile'), app.querySelector('#vmsg'), '복사했어요. 깃허브 편집 화면에 붙여 넣어 주세요.');
  app.querySelector('#nmk').onclick = async () => {
    const p = app.querySelector('#npw').value, out = app.querySelector('#nmsg');
    if (p.length < 6) { out.textContent = '비밀번호는 6자 이상으로 해 주세요.'; return; }
    const line = app.querySelector('#nline'); line.value = `  ADMIN_HASH: '${await passHash(p)}',`;
    copy(line, out, '줄을 복사했어요. js/config.js 의 ADMIN_HASH 줄을 이 줄로 바꾸고 Commit 해 주세요.');
  };
}

function cert() {
  document.getElementById('helpbar').hidden = true;
  const hs = halls(), ok = hs.length && hs.every(h => S.done[h.id]);
  if (!ok) { app.innerHTML = `<section class="panel"><p>아직 마치지 않은 체험관이 있어요.</p><div class="row-end"><a class="btn primary" href="#">체험관 목록</a></div></section>`; return; }
  app.innerHTML = `<section class="panel no-print">${ACC.on() ? `<p class="q">${esc(S.name)} 학생의 이수증이에요.</p><input id="nm" type="hidden" value="${esc(S.name)}">` : `<label class="q" for="nm">이수증에 넣을 이름</label><input id="nm" maxlength="20" value="${esc(S.name)}" placeholder="이름"><p class="hint">이름은 이 기기에만 저장돼요.</p>`}
    <div class="row-end"><button class="btn primary" id="pr">인쇄하기</button><a class="btn ghost" href="#">체험관 목록</a></div><p class="hint" id="pm" role="status"></p></section>
    ${REC.panel({ open: true })}
    <article class="certificate"><span class="corner tl"></span><span class="corner tr"></span><span class="corner bl"></span><span class="corner br"></span><p class="c-sub">${esc(CONFIG.SCHOOL_NAME || '')}</p><h1>${esc(CONFIG.CERT_TITLE)}</h1>
    <p class="c-name"><span id="cn">${esc(S.name || '이름')}</span> 학생</p>
    <p>아래 필수교육 체험관을 모두 마쳤음을 확인합니다.</p>
    <table><thead><tr><th>체험관</th><th>교육</th><th>완료일</th><th>별</th></tr></thead><tbody>${hs.map(h => { const d = S.done[h.id]; return `<tr><td>${esc(h.title)}</td><td>${esc(h.topic)}</td><td>${esc(d.at)}</td><td>${'★'.repeat(d.stars)}</td></tr>`; }).join('')}</tbody></table>
    <div class="c-foot"><p class="c-date">${new Date().toLocaleDateString('ko-KR')}</p>${ART.seal(hs)}</div></article>`;
  const nm = app.querySelector('#nm');
  nm.oninput = () => { S.name = nm.value.trim(); save(); app.querySelector('#cn').textContent = S.name || '이름'; const rn = app.querySelector('#rnm'); if (rn) rn.value = S.name; };
  REC.bindPanel(app);
  app.querySelector('#pr').onclick = () => { try { window.print(); } catch (e) {} app.querySelector('#pm').textContent = '인쇄 창이 열리지 않으면 배포된 사이트 주소에서 다시 눌러 주세요.'; };
}

function route() {
  roleUI();
  delete document.body.dataset.scr;
  const h = location.hash.slice(1);
  // 선생님 쪽 화면 이름표(스티커북 스킨이 css/sticker.css 에서 이 이름으로 골라 써요). 체험관·목록·첫 화면은 각 함수가 달아요.
  const tch = ['teacher', 'records'].includes(h) || /^(watch|lesson)(-|$)/.test(h);
  if (!tch && S.role !== 'teacher' && ACC.must()) { ACC.mustScreen(app); return; }
  if (h === 'join') { ACC.join(app); window.scrollTo(0, 0); return; }
  if (h === 'me') { ACC.me(app); window.scrollTo(0, 0); return; }
  // 학생이 처음 들어오면 가입·로그인 화면부터 보여요(가입 없이 하기를 누르면 다시 묻지 않아요). 로그인이 끝났을 때도 여기로 와요.
  if (!h && S.role === 'student' && ACC.can() && ((!ACC.on() && !S.skip) || ACC.dead())) { ACC.join(app); window.scrollTo(0, 0); return; }
  const scr = h === 'teacher' || h === 'records' || h === 'cert' ? h : h === 'watch' || h.startsWith('watch-') ? 'watch' : h === 'lesson' || h.startsWith('lesson-') ? 'lesson' : '';
  if (scr) document.body.dataset.scr = scr;
  const hall = h.startsWith('hall-') && halls().find(x => x.id === h.slice(5));
  if (hall) hallRun(hall); else if (h === 'watch' || h.startsWith('watch-')) watch(h.slice(6)); else if (h === 'teacher') teacher(); else if (h === 'cert') cert(); else if (h === 'records') REC.page(app); else if (h === 'lesson' || h.startsWith('lesson-')) lessonPage(h.slice(7)); else if (!S.role) roleScreen(); else hub();
  window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
{ const b = document.getElementById('rolesw'); if (b) b.onclick = switchRole; }
route();
ACC.start();

// 위쪽 소리 단추
(() => {
  const b = document.getElementById('mute'); if (!b) return;
  const show = () => { const t = SFX.muted ? '소리 꺼짐' : '소리 켜짐'; b.innerHTML = `<i class="tl-ic" aria-hidden="true">${PRO && typeof CPRO === 'object' ? CPRO.icon(SFX.muted ? 'mute' : 'speaker') : SFX.muted ? '🔇' : '🔊'}</i><span class="tl-x">${t}</span>`; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', String(SFX.muted)); };
  b.onclick = () => { SFX.toggle(); show(); }; show();
})();
