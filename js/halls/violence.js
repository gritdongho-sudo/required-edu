// 학교폭력 예방관: 단톡방 -> 다음 날 교실 -> 117 신고 연습. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'violence', title: '우리 반 온도계', topic: '학교폭력 예방', color: '#ff7a59', cs: '#c2410c', mark: '온',
  genre: '비법 카드와 6라운드: 단톡방 막기, 말 방패, 교실 돋보기, 신고 연습, 그 순간, 결정의 순간',
  summary: '단톡방에서 일이 벌어져요. 멈추자고 말하고, 증거를 남기고, 다음 날 친구 곁에 서요.',
  story: {
    e: '저녁 8시, 가상초등학교 5학년 2반 단톡방. 전학 온 지호의 사진이 올라오면서 분위기가 이상해져요. 내 말과 행동에 따라 반의 갈등 온도가 오르내려요.',
    m: '밤 10시, 가상중학교 2학년 3반 단톡방. 전학 온 지호의 사진이 올라오면서 분위기가 이상해져요. 내 말과 행동에 따라 반의 갈등 온도가 오르내려요.',
  },
  go: '단톡방 들어가기',
  badge: '온도 지킴이',
  help: ['117', '1388', 'wee', '112'],
  cards: [
    { t: '학교폭력이란?', b: { e: '학교 안이든 밖이든 학생에게 몸, 마음, 물건의 피해를 주는 행동이에요. 때리기뿐 아니라 놀리는 말, 따돌림, 억지 심부름도 들어가요.', m: '학교 안팎에서 학생에게 몸, 마음, 재산의 피해를 주는 행동이에요. 폭행뿐 아니라 모욕하는 말, 따돌림, 강제 심부름, 사이버폭력도 법에 적힌 학교폭력이에요.' } },
    { t: '사이버폭력', b: '단톡방 놀림, 사진이나 짤 퍼뜨리기, 일부러 초대하고 내보내기, 저격 글도 폭력이에요. 화면 밖이라 더 빨리, 더 멀리 퍼져요.' },
    { t: '구경꾼이 바꾼다', b: '웃음, 좋아요, 침묵은 괴롭히는 쪽에 힘이 돼요. "그만하자" 한마디, 당한 친구 곁에 있기, 어른에게 알리기가 분위기를 바꿔요.' },
    { t: '증거와 신고', b: '날짜와 이름이 보이게 캡처하고, 언제, 어디서, 누가, 무엇을 했는지 적어요. 117 전화나 문자 #0117, 담임 선생님, Wee클래스에 알려요.' },
  ],
  stages: [
    { id: 'chat', label: '단톡방 막기', title: '단톡방 막기 게임', what: '놀리는 메시지가 퍼지기 전에 눌러 캡처해요. 세 번 잡으면 "그만하자!"를 보낼 수 있어요.',
      run(el, done, ctx) { violenceChat(el, done, ctx); } },
    { id: 'class', label: '말 방패', title: '다음 날 교실: 말 방패', what: '날아오는 말 가운데 상처 주는 말은 막고, 힘이 되는 말은 지호에게 닿게 둬요.',
      run(el, done, ctx) { violenceClass(el, done, ctx); } },
    { id: 'hunt', label: '교실 돋보기', title: '교실 돋보기: 괴롭힘 흔적 찾기', what: '교실 그림에서 지호가 겪는 괴롭힘의 흔적을 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { violenceHunt(el, done, ctx); } },
    { id: 'call', label: '신고 연습', title: '117 신고 연습 (실제 전화가 아니에요)', what: '117을 누르고, 벨트로 지나가는 카드 가운데 꼭 필요한 말을 제때 눌러 신고 메모를 채워요.',
      run(el, done, ctx) { violenceCall(el, done, ctx); } },
    { id: 'moment', label: '그 순간', title: '그 순간, 이렇게', what: '시간 막대가 흘러가요. 괴롭힘이 벌어지는 때와 멈춘 뒤에 할 일을 순서대로 눌러요.',
      run(el, done, ctx) { violenceTime(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 일주일 뒤', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, VIOLENCE_DC); } },
  ],
  reflect: {
    e: '친구가 단톡방에서 놀림을 받으면 나는 무엇을 할 수 있을지 한 가지 써 보세요.',
    m: '단톡방에서 내가 한 선택 하나를 골라, 그 선택이 지호와 반에 어떤 영향을 줬을지 써 보세요.',
    h: '보이지 않는 공간의 폭력에서 구경꾼이 할 수 있는 일과 그 한계를 오늘 체험을 예로 들어 써 보세요.',
  },
});

const VTHERMO = t => `<div class="v-thermo${t >= 55 ? ' hot' : ''}" aria-label="갈등 온도 ${t}도"><div class="v-tube"><i style="transform:scaleY(${t / 100})"></i></div><b>${t}<small>도</small></b><span>갈등 온도</span></div>`;

function violenceChat(el, done, ctx) {
  const room = lv() === 'e' ? '5학년 2반' : '2학년 3반';
  const BAD = pickLv([
    { w: '준서', m: '지호 급식 먹다 흘린 거 ㅋㅋ', photo: true },
    { w: '민재', m: '와 표정 실화냐 ㅋㅋㅋ' },
    { w: '준서', m: '이걸로 짤 만들어 돌리자' },
    { w: '민재', m: '별명 "흘림이" 어때 ㅋㅋ' },
    { w: '준서', m: '내일 지호 오면 다들 모른 척하자' },
    { w: '민재', m: '다른 반 단톡방에도 올림 ㅋㅋ', lv: 'mh' },
    { w: '준서', m: '지호 SNS 찾아서 댓글 달자', lv: 'mh' },
    { w: '민재', m: '지호 원래 좀 이상했음', lv: 'h' },
  ]);
  const OK = pickLv([
    { w: '하은', m: '내일 수행평가 몇 쪽까지야?' },
    { w: '민재', m: '체육복 챙겨 가야 돼?' },
    { w: '하은', m: '학원 끝났다 피곤해' },
    { w: '준서', m: '내일 급식 뭐임' },
    { w: '하은', m: '숙제 사진 좀 보내 줄 사람' },
    { w: '민재', m: '주말에 축구 할 사람?', lv: 'mh' },
    { w: '하은', m: '내일 비 온대 우산 챙겨', lv: 'h' },
  ]);
  const q = [{ ...BAD[0], bad: true }].concat(shuffle(BAD.slice(1).map(x => ({ ...x, bad: true })).concat(OK)));
  const SPD = { e: [1900, 3600], m: [1500, 2900], h: [1150, 2300] }[lv()];
  let gap = SPD[0], live = 0, sent = 0, cap = 0, stopped = 0, okLeft = 0, charge = 0, over = false, hasStop = false;
  const total = q.length, wrong = [];
  ctx.state.temp = 40;
  const F = elFrame(el, `<div class="el-fit v-chat">
      <div class="v-phone"><div class="v-top"><b>${esc(room)} 단톡방</b><small>4명</small></div><div class="v-msgs" id="ms"></div>
        <div class="v-reply"><button class="v-stop" id="st" disabled><span>그만하자! 보내기</span><i id="sg"></i></button></div></div>
      <div class="v-side"><div id="th">${VTHERMO(40)}</div><div class="v-cap"><span class="v-cam" aria-hidden="true"></span><b id="ev">0</b><small>캡처한 증거</small></div></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const box = el.querySelector('#ms'), stb = el.querySelector('#st'), sg = el.querySelector('#sg');
  const temp = d => { ctx.state.temp = Math.max(0, Math.min(100, ctx.state.temp + d)); el.querySelector('#th').innerHTML = VTHERMO(ctx.state.temp); };
  const gauge = () => { sg.style.transform = `scaleX(${Math.min(1, charge / 3)})`; stb.disabled = charge < 3 || over; stb.classList.toggle('ready', charge >= 3 && !over); };
  F.say('놀리는 메시지는 퍼지기 전에 눌러 캡처! 평범한 대화는 누르지 않아요');
  const add = (x) => {
    const b = document.createElement(x.me ? 'div' : 'button'); b.className = 'v-msg' + (x.me ? ' me' : ' tap');
    b.innerHTML = (x.me ? '' : `<small>${esc(x.w)}</small>`) + (x.photo ? '<span class="v-photo">사진</span>' : `<p>${esc(x.m)}</p>`) + (x.me ? '' : '<i class="v-fuse" aria-hidden="true"></i>');
    box.appendChild(b); while (box.children.length > 7) box.firstElementChild.remove(); box.scrollTop = box.scrollHeight;
    return b;
  };
  const settle = () => { live--; if (!live && sent >= q.length) end(); };
  const spawn = () => {
    if (over) return;
    if (sent >= q.length) return;
    const x = q[sent++], b = add(x); live++;
    b.setAttribute('aria-label', `${x.w}: ${x.photo ? '사진, ' : ''}${x.m}`);
    b.style.setProperty('--life', ms(SPD[1]) + 'ms');
    let done_ = false;
    b.onclick = () => {
      if (done_ || over) return; done_ = true; b.disabled = true;
      if (x.bad) { cap++; charge++; gauge(); b.classList.add('cap'); A.hit(); buzz(true); temp(-3); el.querySelector('#ev').textContent = cap; F.say('캡처! 증거를 남겼어요', true); }
      else { b.classList.add('oops'); A.miss(); buzz(false); wrong.push('ok-' + OK.indexOf(x)); F.say('평범한 대화예요. 함부로 캡처하지 않아요', false); if (!A.lives) gameOver(); }
      settle();
    };
    later(b, SPD[1], () => {
      if (done_ || over) return; done_ = true; b.disabled = true;
      if (x.bad) { b.classList.add('spread'); A.soft(); SFX.bad(); temp(12); wrong.push('bad-' + BAD.indexOf(BAD.find(y => y.m === x.m))); F.say('놓쳤어요. 놀림이 퍼지고 온도가 올라가요', false); }
      else { okLeft++; b.classList.add('fine'); }
      settle();
    });
    gap = Math.max(SPD[0] * .6, gap * .96);
    later(el, gap, spawn);
  };
  stb.onclick = () => {
    if (charge < 3 || over) return;
    charge = 0; hasStop = true; gauge();
    add({ me: true, m: '그만하자. 지호 허락 없이 이러는 거 아니야' });
    temp(-18); A.hit(); SFX.win(); FX.pop(true, '멈춰!');
    // 한 사람이 멈추자고 하면 다음 놀림 두 개가 사라져요
    let cut = 0;
    for (let k = sent; k < q.length && cut < 2; k++) if (q[k].bad) { q.splice(k, 1); k--; cut++; stopped++; }
    later(el, 500, () => { if (!over) add({ w: '하은', m: '맞네 좀 심했다' }); });
    F.say(`멈추자는 한마디에 놀림 ${cut}개가 올라오지 않았어요`, true);
    if (!live && sent >= q.length) later(el, 700, end);
  };
  const gameOver = () => { F.say('하트를 다 썼어요. 남은 메시지는 여기서 멈춰요', false); end(); };
  const end = () => {
    if (over) return; over = true; gauge(); A.stop();
    const badSeen = BAD.length;
    for (let k = sent; k < q.length; k++) if (q[k].bad) wrong.push('left-' + k);
    const sc = cap + stopped + okLeft, max = total;
    ctx.state.evidence = cap;
    later(el, 900, () => {
      F.say('');
      keyCard(F, {
        title: '단톡방에서 할 수 있는 일',
        points: [
          { i: '증거', t: '놀림과 허락 없는 사진은 캡처해 두고, 퍼뜨리지 않아요', miss: cap + stopped < badSeen },
          { i: '멈추기', t: '"그만하자" 한마디가 다음 놀림을 막아요', miss: !hasStop },
          { i: '평범한 대화', t: '친구들의 일상 대화까지 캡처하지 않아요', miss: okLeft < OK.length },
        ],
        note: `점수 ${sc} / ${max} · 최고 ${A.best} 콤보 · 갈등 온도 ${ctx.state.temp}도`, next: '다음 날 교실로',
      }, () => done({ score: sc, max, wrong, skipEnd: true, summary: `증거 ${cap}개` }));
    });
  };
  gauge();
  startPad(F, '단톡방 막기', '놀리는 메시지가 퍼지기 전에 눌러 캡처해요. 세 번 캡처하면 "그만하자!"를 보낼 수 있어요.', spawn);
}

function violenceClass(el, done, ctx) {
  const people = [
    { n: '준서', c: '#ef4444' }, { n: '하은', c: '#a855f7' }, { n: '민재', c: '#0ea5e9' }, { n: '서아', c: '#22c55e' }, { n: '도윤', c: '#f97316' },
  ];
  const HURT = pickLv([
    { t: '흘림이 왔다 ㅋㅋ' }, { t: '쟤 또 흘리겠다' }, { t: '네가 예민한 거야' }, { t: '그냥 무시하면 지나가' },
    { t: '쟤랑 놀면 너도 찍혀', lv: 'mh' }, { t: '사진 아직 있음 ㅋㅋ', lv: 'mh' }, { t: '원래 성격이 문제래', lv: 'h' },
  ]);
  const KIND = pickLv([
    { t: '괜찮아? 어제 일 봤어' }, { t: '점심 같이 먹을래?' }, { t: '같이 선생님께 말씀드릴까?' }, { t: '내 옆에 앉아' },
    { t: '어제 웃어서 미안해', lv: 'mh' }, { t: '사진 지우라고 말했어', lv: 'mh' }, { t: '네 잘못 아니야', lv: 'h' },
  ]);
  const q = shuffle(HURT.map(x => ({ ...x, hurt: true })).concat(KIND));
  const SPD = { e: [1500, 4200], m: [1250, 3500], h: [1000, 2900] }[lv()];
  let sent = 0, live = 0, mood = 30, score = 0, over = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit v-room v-shield">
      <div class="v-board">칠판 <small>${lv() === 'e' ? '5학년 2반' : '2학년 3반'}</small></div>
      <div class="v-desks v-row">${people.map(p => `<div class="v-desk"><span class="v-fig">${person(p.c)}</span><b>${p.n}</b></div>`).join('')}</div>
      <div class="v-sky" id="sk" aria-live="polite"></div>
      <div class="v-jz"><div class="v-jface" id="jf"></div><div class="v-hp"><i id="hp"></i></div><b>지호 마음</b></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const sk = el.querySelector('#sk');
  const face = () => {
    const c = (mood - 50) / 4;
    el.querySelector('#jf').innerHTML = `<svg class="v-mood" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/><circle cx="28" cy="34" r="4" fill="var(--ink)"/><circle cx="52" cy="34" r="4" fill="var(--ink)"/><path d="M24 ${56 - c / 2} Q40 ${56 + c} 56 ${56 - c / 2}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/></svg>`;
    el.querySelector('#hp').style.transform = `scaleX(${mood / 100})`;
  };
  face();
  const settle = () => { live--; if (!live && sent >= q.length) end(); };
  const spawn = () => {
    if (over || sent >= q.length) return;
    const x = q[sent++], from = Math.floor(Math.random() * 5), b = document.createElement('button');
    b.className = 'v-word' + (x.hurt ? ' hurt' : ' kind');
    b.innerHTML = `<small>${people[from].n}</small>${esc(x.t)}`;
    b.style.setProperty('--x', (10 + from * 20) + '%'); b.style.setProperty('--t', ms(SPD[1]) + 'ms');
    sk.appendChild(b); live++;
    requestAnimationFrame(() => requestAnimationFrame(() => b.classList.add('go')));
    let fin = false;
    b.onclick = () => {
      if (fin || over) return; fin = true; b.disabled = true;
      if (x.hurt) { score++; A.hit(); buzz(true); b.classList.add('pop'); F.say('막았어요! 상처 주는 말이 닿지 않았어요', true); }
      else { A.miss(); buzz(false); b.classList.add('oops'); wrong.push('kind-' + KIND.indexOf(x)); F.say('힘이 되는 말이었어요. 지호에게 닿게 둬요', false); if (!A.lives) { F.say('하트를 다 썼어요', false); end(); } }
      later(el, 400, () => b.remove()); settle();
    };
    later(b, SPD[1], () => {
      if (fin || over) return; fin = true; b.disabled = true;
      if (x.hurt) { mood = Math.max(0, mood - 15); A.soft(); SFX.bad(); wrong.push('hurt-' + HURT.indexOf(x)); F.say(`"${x.t}" 지호 마음이 아파요`, false); }
      else { mood = Math.min(100, mood + 14); score++; SFX.good(); F.say(`"${x.t}" 지호에게 힘이 됐어요`, true); }
      b.classList.add('in'); face(); later(el, 500, () => b.remove()); settle();
    });
    later(el, SPD[0], spawn);
  };
  const end = () => {
    if (over) return; over = true; A.stop();
    for (let k = sent; k < q.length; k++) wrong.push('left-' + k);
    ctx.state.temp = Math.max(0, Math.min(100, ctx.state.temp + Math.round((40 - mood) / 4)));
    later(el, 900, () => {
      F.say('');
      keyCard(F, {
        title: '다음 날, 친구 곁에 서기',
        points: [
          { i: '막기', t: '놀림, 탓하는 말, "무시해"는 또 상처가 돼요', miss: wrong.some(w => w.startsWith('hurt')) },
          { i: '닿게 하기', t: '"괜찮아?" "같이 가자" 혼자가 아니라고 알려요', miss: wrong.some(w => w.startsWith('kind')) },
          { i: '함께 알리기', t: '"같이 선생님께 말씀드리자"' },
        ],
        note: `점수 ${score} / ${q.length} · 최고 ${A.best} 콤보 · 지호 마음 ${mood}`, next: '교실 돋보기로',
      }, () => done({ score, max: q.length, wrong, skipEnd: true, summary: `지호 마음 ${mood}` }));
    });
  };
  startPad(F, '말 방패', '친구들 자리에서 말이 날아와요. 상처 주는 말은 눌러서 막고, 힘이 되는 말은 지호에게 닿게 둬요.', spawn);
}

function violenceCall(el, done, ctx) {
  let dial = '', score = 0, tries = 0, phase = 1; const wrong = [];
  const ev = ctx.state.evidence || 0;
  const pad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  const SLOTS = [{ k: 'when', n: '언제' }, { k: 'where', n: '어디서' }, { k: 'what', n: '무엇을' }, { k: 'proof', n: '증거' }];
  const cards = shuffle(pickLv([
    { t: '어젯밤 10시', s: 'when' }, { t: '반 단톡방', s: 'where' }, { t: '사진 퍼뜨리고 놀림', s: 'what' }, { t: ev ? `캡처 ${ev}장` : '단톡방 메시지 기록', s: 'proof' },
    { t: '준서는 원래 나쁜 애', why: '내 생각보다 있었던 일을 말해요' },
    { t: '친구들 집 주소', why: '신고에 필요 없는 개인정보예요' },
    { t: '내가 복수할 계획', why: '복수는 또 다른 폭력이 돼요', lv: 'mh' },
    { t: '다른 반에서 들은 소문', why: '확실하지 않은 소문은 빼요', lv: 'h' },
  ]));
  const SP = { e: .42, m: .55, h: .7 }[lv()], GAP = 30, LEN = cards.length * GAP;
  const F = elFrame(el, `<div class="el-fit v-call">
      <div class="v-dialer"><div class="v-screen" id="sc" aria-live="polite">번호를 눌러요</div>
        <div class="v-keys">${pad.map(k => `<button class="v-key" data-k="${k}">${k}</button>`).join('')}</div>
        <div class="v-dbtn"><button class="v-del" id="del">지우기</button><button class="v-go" id="call">통화</button></div></div>
      <div class="v-op"><div class="v-agent">${person('#fb923c', 'headset')}<span class="v-ob" id="ob">연습용 전화예요. 실제로 걸리지 않아요</span></div>
        <div class="v-memo" id="mm" hidden>${SLOTS.map(s => `<div class="v-slot" data-s="${s.k}"><b>${s.n}</b><span></span></div>`).join('')}</div>
        <div class="v-belt" id="bt" hidden><div class="v-zone" aria-hidden="true"><span>말하는 곳</span></div>${cards.map((c, i) => `<div class="v-bc" data-i="${i}">${esc(c.t)}</div>`).join('')}</div>
        <button class="btn primary v-say" id="sy" hidden>지금 말하기 <kbd>Space</kbd></button></div>
    </div>`);
  F.say('학교폭력 신고 번호를 눌러 전화를 걸어요');
  const sc = el.querySelector('#sc');
  el.querySelectorAll('.v-key').forEach(b => b.onclick = () => { if (phase !== 1) return; if (dial.length < 6) dial += b.dataset.k; sc.textContent = dial; SFX.mid(); });
  el.querySelector('#del').onclick = () => { if (phase !== 1) return; dial = dial.slice(0, -1); sc.textContent = dial || '번호를 눌러요'; };
  el.querySelector('#call').onclick = () => {
    if (phase !== 1) return;
    if (dial !== '117') { tries++; buzz(false); F.say('다른 번호예요. 학교폭력 신고는 117이에요', false); dial = ''; sc.textContent = '번호를 눌러요'; return; }
    tries === 0 ? score++ : wrong.push('dial');
    phase = 2; buzz(true); sc.textContent = '117 연결됨 (연습)'; el.querySelector('.v-dialer').classList.add('on'); el.querySelector('.v-call').classList.add('called');
    el.querySelector('#ob').textContent = '언제, 어디서, 무슨 일이 있었는지 말해 줄래요?';
    later(el, 900, belt);
  };
  let off = 0, filled = 0, over = false, A;
  const used = new Set(), els = () => [...el.querySelectorAll('.v-bc')];
  const xOf = i => { let x = (i * GAP - off) % LEN; if (x < -GAP) x += LEN; return 100 - x; };
  const belt = () => {
    el.querySelector('#mm').hidden = false; el.querySelector('#bt').hidden = false;
    A = arcade(F, { lives: 3 });
    startPad(F, '신고 메모 채우기', '카드가 벨트를 타고 지나가요. 꼭 필요한 카드가 가운데 칸에 올 때 "지금 말하기"를 눌러요.', run);
  };
  const run = () => {
    const sy = el.querySelector('#sy'); sy.hidden = false; sy.focus({ preventScroll: true }); sy.onclick = say;
    F.say('필요한 카드가 가운데에 오면 눌러요');
    A.timer({ e: 45, m: 40, h: 35 }[lv()], () => { F.say('시간이 다 됐어요', false); end(); });
    const tick = () => {
      if (over) return;
      off += SP; els().forEach(d => { d.style.left = xOf(+d.dataset.i) + '%'; });
      later(el, 40, tick);
    };
    tick();
  };
  const say = () => {
    if (over) return;
    const d = els().find(x => !used.has(+x.dataset.i) && Math.abs(xOf(+x.dataset.i) - 50) <= 11);
    if (!d) { A.soft(); SFX.mid(); F.say('가운데 칸에 카드가 없어요'); return; }
    const c = cards[+d.dataset.i];
    if (c.s) {
      used.add(+d.dataset.i); filled++; A.hit(); buzz(true); d.classList.add('gone');
      const sl = el.querySelector(`.v-slot[data-s="${c.s}"]`); sl.classList.add('on'); sl.querySelector('span').textContent = c.t;
      F.say(`메모에 적었어요: ${c.t}`, true);
      if (filled >= SLOTS.length) end();
    } else {
      buzz(false); d.classList.remove('fx-shake'); void d.offsetWidth; d.classList.add('fx-shake');
      wrong.push('extra-' + cards.indexOf(c)); F.say(c.why, false);
      if (!A.miss()) { F.say('하트를 다 썼어요', false); end(); }
    }
  };
  onKey(el, e => { if (e.code === 'Space' && phase === 2 && !over && !el.querySelector('#sy').hidden) { e.preventDefault(); say(); } });
  const end = () => {
    if (over) return; over = true; A.stop(); el.querySelector('#sy').disabled = true;
    SLOTS.forEach(s => { if (!el.querySelector(`.v-slot[data-s="${s.k}"]`).classList.contains('on')) wrong.push('miss-' + s.k); });
    score += filled;
    const need = SLOTS.length;
    el.querySelector('#ob').textContent = '말해 줘서 고마워요. 지호와 함께 선생님께도 알려요';
    ctx.state.temp = Math.max(0, ctx.state.temp - filled * 3);
    const t = ctx.state.temp, G = [{ grade: 'S', title: '온도를 지킨 친구' }, { grade: 'A', title: '곁에 선 친구' }, { grade: 'B', title: '머뭇거린 구경꾼' }, { grade: 'C', title: '다시 해 볼 단톡방' }];
    let a = score, b = need + 1; ctx.results.forEach(r => { a += r.score; b += r.max; });
    const pct = a / b, endg = G[Math.min(3, (t <= 20 ? 0 : t <= 35 ? 1 : t <= 50 ? 2 : 3) + (pct < .5 ? 2 : pct < .75 ? 1 : 0))];
    later(el, 1200, () => caseWave(F, { title: '신고한 뒤', skin: 'chat', say: '신고한 뒤에도 일이 생겨요. 알맞게 골라요', cases: VIO_CALL_CASES }, w => {
      score += w.score; wrong.push(...w.wrong); const mx = need + 1 + w.max;
      F.say('');
      keyCard(F, {
        title: '도움 요청하기',
        points: [
          { i: '117', t: '학교폭력 신고와 상담, 문자 #0117, 24시간', miss: tries > 0 },
          { i: '말할 것', t: '언제, 어디서, 무엇을, 증거. 추측과 남의 개인정보는 빼요', miss: filled < need || wrong.some(w => w.startsWith('extra')) },
          { i: '함께', t: '피해 친구와 함께 선생님께. 지금 위험하면 112' },
          { i: '신고 뒤', t: '알렸다고 겁주는 것도 학교폭력이에요. 혼자 합의하지 말고 어른과 함께해요', miss: w.wrong.length > 0 },
        ],
        four: true, note: `점수 ${score} / ${mx} · 갈등 온도 ${t}도`, next: '다음 라운드로',
      }, () => done(Object.assign({ score, max: mx, wrong, skipEnd: true, summary: `최종 갈등 온도 ${t}도` }, endg)));
    }));
  };
}

// 결정의 순간: 신고 일주일 뒤. 선택에 따라 계기판 셋과 결말이 달라져요.
const VIOLENCE_DC = {
  bg: '#e0f2fe', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
  meters: [{ id: 'safe', label: '지호의 안전', color: '#f97316' }, { id: 'trust', label: '반의 믿음', color: '#3b82f6' }, { id: 'me', label: '내 마음 힘', color: '#22c55e' }],
  nodes: {
    n1: { who: '지호', c: '#f59e0b', item: 'sad', next: 'n2',
      text: '일주일 뒤 쉬는 시간. 단톡방 일은 선생님이 알게 됐지만, 몇몇은 여전히 지호를 피해요. 지호가 혼자 앉아 있어요.',
      choices: [
        { t: '옆에 앉아 "점심 같이 먹을래?" 하고 평소처럼 말을 건다', tag: 'good', fx: { safe: 15, trust: 10, me: 5 }, res: '지호가 오랜만에 웃었어요.', why: '거창한 말보다 곁에 있어 주는 친구 한 명이 큰 힘이 돼요.' },
        { t: '괜히 엮일까 봐 멀리서 지켜보기만 한다', tag: 'mid', fx: { safe: -10, me: -5 }, res: '지호는 오늘도 혼자 점심을 먹었어요.', why: '지켜보기만 하면 지호는 모두가 등을 돌렸다고 느낄 수 있어요. 작은 인사부터 해 봐요.' },
        { t: '"너도 좀 바뀌어야 애들이 안 그러지"라고 말한다', tag: 'bad', fx: { safe: -15, trust: -10 }, res: '지호가 고개를 숙였어요.', why: '괴롭힘의 책임은 당한 친구에게 있지 않아요. 피해자 탓은 또 하나의 상처예요.' },
      ] },
    n2: { who: '민재', c: '#0ea5e9', item: 'phone', next: 'n3',
      text: { e: '민재가 나에게만 메시지를 보냈어요. "지호 새 별명 만들었어 ㅋㅋ 우리끼리만 부르자"', m: '민재가 개인 메시지를 보냈어요. "지호 새 별명 만들었는데, 단톡방 말고 우리끼리만 쓰자 ㅋㅋ"' },
      choices: [
        { t: '"그것도 괴롭힘이야. 난 안 할래"라고 분명하게 답한다', tag: 'good', fx: { safe: 15, trust: 10, me: 5 }, res: '민재가 "알았어..."라고 답하고 별명을 지웠어요.', why: '장소만 옮긴 놀림도 괴롭힘이에요. 분명하게 거절하는 말이 멈추는 힘이 돼요.' },
        { t: '답장하지 않고 그냥 둔다', tag: 'mid', fx: { safe: -5 }, res: '별명이 몇몇 친구 사이에 퍼지기 시작했어요.', why: '못 본 척보다 분명히 거절하고, 계속되면 어른에게 알리는 것이 좋아요.' },
        { t: '웃는 이모티콘 하나만 보낸다', tag: 'bad', fx: { safe: -15, trust: -10, me: -5 }, res: '민재가 "너도 웃기지? ㅋㅋ"라며 별명을 퍼뜨렸어요.', why: '웃음 하나도 괴롭힘에 함께한다는 신호가 돼요.' },
      ] },
    n3: { who: '준서', c: '#ef4444', next: 'n4',
      text: '준서가 복도에서 막아서요. "너 때문에 선생님한테 불려 갔잖아. 두고 봐."',
      choices: [
        { t: '자리를 피하고 바로 선생님께 알린다. 협박 메시지가 오면 캡처해 둔다', tag: 'good', fx: { me: 15, trust: 10, safe: 5 }, res: '선생님이 준서와 따로 이야기하고, 나를 지켜 주기로 했어요.', why: { e: '알렸다고 겁주는 것도 학교폭력이에요. 혼자 맞서지 말고 어른과 117에 알려요.', m: '알렸다고 겁주는 것(보복 협박)도 학교폭력이에요. 혼자 맞서지 말고 어른과 117에 알려요.' } },
        { t: '"해 볼 테면 해 봐!" 하고 준서를 밀친다', tag: 'bad', fx: { me: -10, trust: -15, safe: -5 }, res: '싸움이 나서 둘 다 상담실에 가게 됐어요.', why: '맞받아치면 나도 다른 사람을 다치게 할 수 있어요. 피하고 알리는 것이 나를 지키는 길이에요.' },
        { t: '무서워서 아무에게도 말하지 않는다', tag: 'mid', fx: { me: -15 }, res: '며칠 동안 학교 가는 길이 무거웠어요.', why: '혼자 견디면 더 힘들어져요. 믿을 만한 어른, 1388, 117 어디든 알려요.' },
      ] },
    n4: { who: '담임 선생님', c: '#22c55e', item: 'paper', next: 'n5',
      text: '학급회의 시간. 선생님이 "우리 반 단톡방, 어떻게 하면 모두에게 안전할까?"라고 물어요.',
      choices: [
        { t: '"사진은 허락받고 올리기, 놀리는 말에는 그만하자고 말하기" 같은 약속을 제안한다', tag: 'good', fx: { trust: 15, safe: 10, me: 5 }, res: '반 친구들이 손을 들어 약속을 정하고 교실에 붙였어요.', why: '모두가 함께 정한 약속은 다음 괴롭힘을 막는 울타리가 돼요.' },
        { t: '"준서랑 민재만 단톡방에서 빼면 돼요"라고 말한다', tag: 'bad', fx: { trust: -10, safe: -5 }, res: '교실 분위기가 둘로 갈라졌어요.', why: '누군가를 몰아내는 것은 또 다른 따돌림이 될 수 있어요. 모두가 지킬 약속이 필요해요.' },
        { t: '별일 아니라며 가만히 있는다', tag: 'mid', fx: { trust: -5 }, res: '회의가 금방 끝났어요. 단톡방은 전과 같아요.', why: '내 한마디가 반의 약속을 만드는 시작이 될 수 있어요.' },
      ] },
    n5: { who: '하은', c: '#a855f7', item: 'phone',
      text: { e: '한 달 뒤, 다른 반 서윤이를 놀리는 글이 SNS에 올라왔어요. 친구들이 웃음 표시를 누르고 있어요.', m: '한 달 뒤, 다른 반 서윤이를 겨냥한 저격 글이 SNS에 올라왔어요. 하은이가 "이거 봤어? 좋아요 벌써 50개야"라며 보여 줘요.' },
      choices: [
        { t: '좋아요는 누르지 않고, 화면을 캡처해 서윤이에게 괜찮은지 묻고 선생님께 알린다', tag: 'good', fx: { safe: 10, trust: 10, me: 10 }, res: '선생님이 글을 내리게 했고, 서윤이가 "고마워"라고 했어요.', why: '반이 달라도 같은 일이에요. 퍼뜨리지 않고, 곁에 서고, 알리는 순서는 똑같아요.' },
        { t: '우리 반 일이 아니니 그냥 넘긴다', tag: 'mid', fx: { trust: -5 }, res: '글은 며칠 더 퍼졌어요.', why: '내 반 일이 아니어도 구경꾼이 될 수 있어요. 좋아요를 누르지 않은 것에서 한 걸음 더 나가요.' },
        { t: '웃겨서 좋아요를 누르고 친구에게 보낸다', tag: 'bad', fx: { safe: -15, trust: -10, me: -5 }, res: '글이 다른 학교까지 퍼졌어요.', why: '좋아요와 공유는 괴롭힘을 키우는 행동이에요. 단톡방에서 배운 것과 같아요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '반의 온도 지킴이', text: '지호 곁에 서고, 놀림에 선을 긋고, 협박은 어른에게 알렸어요. 우리 반이 다시 안전해졌어요.' },
    { min: 58, grade: 'A', title: '든든한 곁', text: '대부분의 순간에 지호 편에 섰어요. 망설였던 장면만 다시 떠올려 봐요.' },
    { min: 40, grade: 'B', title: '아직은 구경꾼', text: '마음은 있었지만 행동이 한 박자 늦었어요. 작은 인사와 분명한 거절부터 해 봐요.' },
    { min: 0, grade: 'C', title: '다시 쓰는 일주일', text: '지호에게 힘든 일주일이 되었어요. 다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '곁에 서기', t: '당한 친구 곁에 있어 주는 한 사람이 큰 힘이 돼요' },
    { i: '선 긋기', t: '장소를 옮긴 놀림, 웃음 이모티콘도 괴롭힘이에요. 분명히 거절해요' },
    { i: '알리기', t: { e: '알렸다고 겁을 주면 맞서지 말고 어른과 117(문자 #0117)에 알려요', m: '보복 협박은 맞서지 말고 어른과 117(문자 #0117)에 알려요' } },
  ],
};

// 교실 돋보기: 괴롭힘 흔적 찾기. 그림 위에 투명한 버튼을 덮어요(좌표는 %).
function violenceHunt(el, done, ctx) {
  const K = '#1f1b4d', fig = (c, item, x, y) => person(c, item).replace('<svg ', `<svg x="${x}" y="${y}" width="40" height="60" `);
  const scene = `<svg viewBox="0 0 400 250" class="hu-art" role="img" aria-label="쉬는 시간 교실 그림">
    <rect width="400" height="150" fill="#fdf6e3"/><rect y="150" width="400" height="100" fill="#d6b98c"/>
    <path d="M0 150h400" stroke="#a77b4b" stroke-width="3"/>
    <g><rect x="14" y="18" width="76" height="70" rx="4" fill="#bae6fd" stroke="${K}" stroke-width="3"/><path d="M52 18v70M14 53h76" stroke="${K}" stroke-width="2.5"/>
      <rect x="16" y="66" width="72" height="20" fill="#86efac"/><circle cx="34" cy="58" r="9" fill="#4ade80" stroke="${K}" stroke-width="2"/><rect x="32" y="64" width="4" height="10" fill="#92400e"/></g>
    <g><rect x="110" y="14" width="170" height="66" rx="4" fill="#2f5d50" stroke="#8a5a2b" stroke-width="5"/>
      <text x="124" y="38" font-family="Jua" font-size="13" fill="#fff">오늘의 당번: 하은</text><text x="124" y="60" font-family="Jua" font-size="11" fill="#d1fae5">5교시 체육 · 운동장</text></g>
    <g><rect x="300" y="62" width="90" height="60" rx="3" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="309" y="78" font-family="Jua" font-size="10" fill="${K}">2모둠 자리표</text>
      <text x="309" y="93" font-family="Jua" font-size="9" fill="#334155">하은 · 준서 · 민재</text><text x="309" y="110" font-family="Jua" font-size="10" fill="#94a3b8">지호</text><path d="M306 107h26" stroke="#dc2626" stroke-width="2.5"/><circle cx="380" cy="66" r="3" fill="#ef4444"/></g>
    <g><rect x="290" y="6" width="104" height="48" rx="9" fill="#fff" stroke="${K}" stroke-width="2.5"/><rect x="298" y="13" width="14" height="14" rx="3" fill="#fee500" stroke="${K}" stroke-width="1.5"/>
      <text x="317" y="24" font-family="Jua" font-size="9" fill="#64748b">지호의 휴대폰 알림</text><text x="298" y="39" font-family="Jua" font-size="8.5" fill="${K}">준서 님이 지호 님을</text><text x="298" y="49" font-family="Jua" font-size="8.5" fill="#dc2626">단톡방에서 내보냈습니다</text></g>
    <g><path d="M22 140h24l-4 24h-16z" fill="#c2410c" stroke="${K}" stroke-width="2.5"/><path d="M34 140c-10-14-14-24-6-30 4 8 6 14 6 30zM34 140c8-16 14-22 10-30-6 6-9 14-10 30z" fill="#22c55e" stroke="${K}" stroke-width="2"/></g>
    ${fig('#ef4444', '', 78, 104)}${fig('#0ea5e9', 'phone', 140, 104)}
    <g fill="#e2b984" stroke="${K}" stroke-width="2.5"><rect x="60" y="158" width="64" height="26" rx="2"/><rect x="128" y="158" width="64" height="26" rx="2"/><rect x="60" y="186" width="64" height="26" rx="2"/><rect x="128" y="186" width="64" height="26" rx="2"/></g>
    <path d="M66 212v20M118 212v20M134 212v20M186 212v20" stroke="${K}" stroke-width="3"/>
    <g><path d="M206 190h30l-4 42h-22z" fill="#94a3b8" stroke="${K}" stroke-width="2.5"/><path d="M204 190h34" stroke="${K}" stroke-width="3"/>
      <rect x="210" y="166" width="26" height="26" rx="5" fill="#f97316" stroke="${K}" stroke-width="2.5" transform="rotate(-14 223 179)"/><rect x="216" y="160" width="14" height="8" rx="3" fill="none" stroke="${K}" stroke-width="2.5" transform="rotate(-14 223 179)"/>
      <rect x="226" y="176" width="16" height="9" rx="2" fill="#fff" stroke="${K}" stroke-width="1.5"/><text x="228" y="183" font-family="Jua" font-size="6.5" fill="${K}">지호</text></g>
    <g><rect x="258" y="160" width="112" height="34" rx="2" fill="#e2b984" stroke="${K}" stroke-width="2.5"/><path d="M266 194v36M362 194v36" stroke="${K}" stroke-width="3"/>
      <rect x="296" y="196" width="40" height="28" rx="3" fill="#c08a54" stroke="${K}" stroke-width="2.5"/>
      <text x="266" y="184" font-family="Jua" font-size="15" fill="#dc2626" transform="rotate(-6 290 180)">흘림이 ㅋㅋ</text>
      <g transform="rotate(5 348 172)"><rect x="330" y="152" width="36" height="34" fill="#fde047" stroke="${K}" stroke-width="2"/><text x="334" y="166" font-family="Jua" font-size="8" fill="${K}">빵 사 와</text><text x="334" y="179" font-family="Jua" font-size="6.5" fill="#b91c1c">안 오면 알지?</text></g></g>
  </svg>`;
  const T = {
    scribble: { n: '모욕하는 말', t: '책상에 놀리는 별명을 써 두는 것도 모욕을 주는 학교폭력이에요.' },
    errand: { n: '강제 심부름', t: '"안 사 오면 알지?"처럼 겁을 주며 시키는 심부름은 법에 적힌 학교폭력이에요.' },
    bag: { n: '물건 괴롭힘', t: '가방을 숨기거나 버리는 것은 마음과 물건에 피해를 주는 괴롭힘이에요.' },
    kick: { n: '사이버 따돌림', t: '단톡방에서 일부러 내보내거나 혼자 빼놓는 것도 사이버 따돌림이에요.' },
    alone: { n: '따돌림', t: '모둠에서 한 사람만 이름을 지우고 빼는 것은 따돌림이에요.' },
  };
  hunt(el, done, ctx, {
    scene, targets: T, noteTitle: '흔적 노트',
    spots: [
      { id: 'scribble', x: 64, y: 63, w: 17, h: 12, label: '지호 책상 위 글씨' },
      { id: 'errand', x: 81.5, y: 59, w: 11.5, h: 18, label: '지호 책상 위 노란 쪽지' },
      { id: 'bag', x: 50, y: 62, w: 12, h: 32, label: '쓰레기통 옆 가방' },
      { id: 'kick', x: 72, y: 2, w: 27, h: 21, label: '지호의 휴대폰 알림' },
      { id: 'alone', x: 74.5, y: 24, w: 23.5, h: 26, label: '벽에 붙은 모둠 자리표' },
      { id: 'window', x: 3, y: 6.5, w: 20, h: 29, label: '창문' },
      { id: 'board', x: 27, y: 5, w: 43.5, h: 27, label: '칠판' },
      { id: 'plant', x: 3, y: 42, w: 10.5, h: 25, label: '교실 화분' },
    ],
    decoys: { window: '창밖 운동장 풍경은 평범해요.', board: '당번과 시간표를 적은 칠판은 평범한 교실 모습이에요.', plant: '교실 화분은 문제가 없어요.' },
    title: '교실 돋보기: 괴롭힘 흔적 찾기',
    intro: { e: '다음 날 점심시간, 지호 자리 둘레에 괴롭힘 흔적 5곳이 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.', m: '다음 날 점심시간 교실이에요. 지호가 겪고 있는 괴롭힘의 흔적 5곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 하트가 줄어요.' },
    say: '괴롭힘의 흔적을 찾아 눌러요', sec: { e: 100, m: 80, h: 65 }, next: '신고 연습으로',
  });
}

// ---- 신고 연습 뒤에 덧붙인 상황 카드 ----
// 근거: 학교폭력예방 및 대책에 관한 법률(신고·고발 학생에 대한 보복 행위 금지, 교육부 학교폭력 사안처리 가이드북), 117 학교폭력 신고센터.
const VIO_CALL_CASES = [
  { id: 'v1', tag: '다음 날', who: '반 친구', q: '"네가 117에 고자질했다며?"', opts: [
    { t: '"친구를 지키려고 도움을 청한 거야"라고 말하고, 계속 괴롭히면 선생님께 알려요', ok: true, why: '신고는 고자질이 아니라 친구를 지키는 일이에요. 신고했다고 괴롭히는 것도 학교폭력이에요.' },
    { t: '"내가 안 했어"라고 거짓말해요', why: '숨지 않아도 돼요. 위협이 있으면 어른이 지켜 줘요.' },
    { t: '말다툼 끝에 밀쳐요', why: '맞받아치면 나도 다른 사람을 다치게 할 수 있어요.' },
  ] },
  { id: 'v2', who: '괴롭힌 친구', q: '"사과할게. 그러니까 신고 취소한다고 말해 줘."', opts: [
    { t: '"사과는 고마워. 그래도 정리는 선생님과 함께할게"라고 해요', ok: true, why: { e: '학생끼리 몰래 없던 일로 하면 괴롭힘당한 친구가 또 다칠 수 있어요. 사과를 받아도 마무리는 어른과 함께해요.', m: '학생끼리 몰래 합의하면 피해 친구가 다시 다칠 수 있어요. 사과를 받아도 절차는 어른과 함께해요.' } },
    { t: '바로 신고를 취소해요', why: { e: '괴롭힘당한 친구의 마음과 안전이 먼저예요. 혼자 정하지 않아요.', m: '피해 친구의 뜻과 안전이 먼저예요. 혼자 정하지 않아요.' } },
    { t: '"돈 주면 취소할게"라고 해요', why: '돈을 요구하면 그것도 문제가 돼요.' },
  ] },
  { id: 'v3', who: '지호 (피해 친구)', q: '"학교 가기 싫어. 다들 나만 보는 것 같아."', opts: [
    { t: '"내가 아침에 같이 갈게. 상담 선생님도 만나 볼래?"', ok: true, why: '곁에 있는 한 사람과 상담(Wee클래스)이 다시 학교에 오는 힘이 돼요.' },
    { t: '"신경 쓰지 마, 너무 예민해"', why: '아픈 마음을 작게 만드는 말은 상처가 돼요.' },
    { t: '"그럼 며칠 쉬어"라고만 해요', why: '쉬는 것도 좋지만 혼자 두지 말고 어른과 연결해요.' },
  ] },
  { id: 'v4', who: '다른 반 친구', q: '"그 단톡방 캡처 나한테도 보내 줘. 구경하게."', opts: [
    { t: '"증거는 선생님께만 드렸어"라고 하고 보내지 않아요', ok: true, why: '증거는 도와줄 어른에게만 줘요. 퍼지면 피해 친구가 또 상처받아요.' },
    { t: '친한 친구니까 보내요', why: '구경거리가 되면 괴롭힘이 다시 퍼져요.' },
    { t: '이름만 가려서 보내요', why: '가려도 누군지 알 수 있어요.' },
  ] },
  { id: 'v5', tag: '일주일 뒤', who: '나', q: '내가 장난으로 한 별명에 다른 친구가 상처받았다는 걸 알게 됐어요.', opts: [
    { t: '진심으로 사과하고 그 별명을 다시 쓰지 않아요', ok: true, why: '장난이었어도 상대가 아프면 멈춰요. 나도 모르게 가해자가 될 수 있어요.' },
    { t: '"장난인데 왜 그래"라고 해요', why: '장난인지는 받는 사람이 정해요.' },
    { t: '모른 척 계속 불러요', why: '알고도 계속하면 괴롭힘이에요.' },
  ] },
];

// 그 순간, 이렇게: 괴롭힘이 벌어지는 때와 멈춘 뒤에 할 일을 때 맞춰 눌러요. 등장인물과 상황은 모두 가상입니다.
// 구경꾼은 몸으로 맞서지 않아요. 말로 놀릴 땐 "그만하자", 몸싸움은 바로 어른, 사이버폭력은 캡처부터.
function violenceTime(el, done, ctx) {
  timeRush(el, done, ctx, {
    cls: 'tm-violence', pop: '그때 딱!',
    rounds: [
      { tag: 'tease', who: '쉬는 시간, 교실', q: '민재가 지호에게 별명을 부르며 놀려요. 몇몇 친구가 따라 웃어요.',
        sec: { e: 12, m: 10, h: 8.5 },
        segs: [{ id: 'tease', a: 0, b: .55, t: '놀리는 중', tone: 'go' }, { id: 'after', a: .55, b: 1, t: '놀림 멈춤', tone: 'calm' }],
        acts: [
          { id: 'stop', t: '웃지 않고 "그만하자" 말하기', why: '먼저 그 자리에서 웃지 않고 "그만하자"고 말해요' },
          { id: 'ask', t: '지호 곁에 가서 "괜찮아?" 묻기', why: '놀림이 멈추면 지호 곁에 가서 마음을 물어요' },
          { id: 'tell', t: '선생님께 본 일 알리기', why: '지호를 챙긴 다음, 본 일을 선생님께 알려요' },
          { id: 'laugh', t: '분위기 맞춰 같이 웃기', why: '웃음은 놀리는 쪽에 힘을 실어 줘요' },
          { id: 'back', t: '민재에게 똑같이 별명 부르기', why: '똑같이 놀리면 싸움만 커져요. 차분하게 멈추자고 말해요' },
        ],
        steps: [
          { act: 'stop', seg: ['tease'], ok: '웃음소리가 멈췄어요. 민재도 머쓱해해요', when: '놀림이 이미 끝났어요. 다음엔 놀리는 그때 "그만하자"고 말해요' },
          { act: 'ask', seg: ['after'], ok: '지호가 "고마워" 하고 작게 웃어요', when: '놀림이 멈추면 지호 곁에 가요' },
          { act: 'tell', seg: ['after'], ok: '선생님이 반 전체와 이야기하기로 했어요', when: '놀림이 멈추면 선생님께 알려요' },
        ],
        late: '시간이 지났어요. 놀리는 그때 한마디, 멈춘 뒤엔 곁에 가고 알려요' },
      { tag: 'fight', who: '점심시간, 운동장 뒤', q: '준서가 지호를 벽 쪽으로 세게 밀쳐요. 주변에 어른이 보이지 않아요.',
        sec: { e: 11.5, m: 9.5, h: 8 },
        segs: [{ id: 'push', a: 0, b: .45, t: '밀치는 중', tone: 'stop' }, { id: 'end', a: .45, b: 1, t: '싸움 멈춤', tone: 'calm' }],
        acts: [
          { id: 'call', t: '가까운 선생님께 뛰어가 알리기', why: '몸싸움이 보이면 먼저 어른을 불러요' },
          { id: 'say', t: '언제, 어디서 봤는지 자세히 말하기', why: '어른을 부르고, 싸움이 멈추면 본 것을 말해요' },
          { id: 'nurse', t: '지호와 함께 보건실 가기', why: '본 것을 말한 다음 지호와 함께 보건실에 가요' },
          { id: 'fight', t: '끼어들어 준서를 밀치기', why: '몸싸움에 끼면 나도 다치고 일이 커져요. 어른을 불러요' },
          { id: 'film', t: '휴대폰으로 찍어 SNS에 올리기', why: '영상을 올리면 지호가 또 상처받아요. 먼저 어른을 불러요' },
          { id: 'away', t: '못 본 척 지나가기', why: '못 본 척하면 지호는 혼자 남아요. 어른을 불러요' },
        ],
        steps: [
          { act: 'call', seg: ['push'], ok: '선생님이 바로 달려와 싸움을 멈췄어요', when: '몸싸움이 보이면 망설이지 말고 바로 어른을 불러요' },
          { act: 'say', seg: ['end'], ok: '언제, 어디서, 무엇을 봤는지 말했어요', when: '싸움이 멈추면 본 것을 말해요' },
          { act: 'nurse', seg: ['end'], ok: '지호가 혼자가 아니라고 느꼈어요', when: '싸움이 멈추면 지호 곁에 가요' },
        ],
        late: '시간이 지났어요. 몸싸움은 끼어들지 말고 바로 어른을 불러요' },
      { tag: 'errand', who: '점심시간, 복도',
        q: { e: '준서가 지호에게 "내일 네 돈으로 과자 사 와. 안 사 오면 알지?" 하고 겁을 줘요. 벌써 여러 번이래요.', m: '준서가 지호에게 "매점 가서 빵 사 와. 네 돈으로. 안 사 오면 알지?" 하고 겁을 줘요. 벌써 일주일째래요.' },
        sec: { e: 12, m: 10, h: 8.5 },
        segs: [{ id: 'order', a: 0, b: .45, t: '시키는 중', tone: 'go' }, { id: 'gone', a: .45, b: 1, t: '준서 감', tone: 'calm' }],
        acts: [
          { id: 'with', t: '지호 곁에 서서 함께 그 자리 벗어나기', why: '준서가 시키는 그때 지호 곁에 서요. 함께 자리를 벗어나면 지호가 혼자 겁먹지 않아요' },
          { id: 'notyou', t: '지호에게 "네 잘못 아니야" 말하기', why: '자리를 벗어난 다음 지호 마음을 챙겨요' },
          { id: 'tell', t: '선생님께 누가, 언제부터 시켰는지 알리기', why: '지호를 챙긴 다음, 본 일을 선생님께 알려요' },
          { id: 'buy', t: { e: '내가 대신 과자 사다 주기', m: '내가 대신 빵 사다 주기' }, why: '대신 사 주면 심부름이 계속돼요. 지호 곁에 서고 어른께 알려요' },
          { id: 'yell', t: '준서 앞을 막고 "너나 사 와" 대들기', why: '혼자 맞서 대들면 다툼이 커지고 나도 위험해져요. 지호와 함께 자리를 벗어나요' },
          { id: 'just', t: '지호에게 "그냥 한 번 사다 줘" 하기', why: '겁주며 시키는 심부름은 학교폭력이에요. 지호 잘못이 아니고, 들어줄 일도 아니에요' },
        ],
        steps: [
          { act: 'with', seg: ['order'], ok: '지호와 함께 교실로 돌아왔어요. 준서도 더 붙잡지 못했어요', when: '준서가 이미 갔어요. 다음엔 시키는 그때 지호 곁에 서요' },
          { act: 'notyou', seg: ['gone'], ok: '지호가 "고마워" 하며 어깨를 폈어요', when: '자리를 벗어난 다음 지호 마음을 챙겨요' },
          { act: 'tell', seg: ['gone'], ok: '선생님이 준서와 이야기하고 지호를 지켜 주기로 했어요', when: '지호를 챙긴 다음 선생님께 알려요' },
        ],
        late: '시간이 지났어요. 겁주며 시키는 심부름은 대신 해 주지 말고, 곁에 서고 알려요' },
      { lv: 'e', tag: 'cyber', who: '저녁, 반 단톡방', q: '단톡방에 내 사진과 놀리는 말이 올라왔어요. 올린 친구가 곧 지울지도 몰라요.',
        sec: { e: 10 },
        segs: [{ id: 'show', a: 0, b: .55, t: '글 보임', tone: 'go' }, { id: 'gone', a: .55, b: 1, t: '글 지워짐', tone: 'calm' }],
        acts: [
          { id: 'cap', t: '날짜와 이름 보이게 캡처하기', why: '먼저 지워지기 전에 캡처해요' },
          { id: 'tell', t: '부모님이나 선생님께 보여 주기', why: '캡처한 다음 어른께 보여 줘요' },
          { id: 'curse', t: '똑같이 욕으로 답하기', why: '욕으로 답하면 나도 잘못하게 돼요. 캡처하고 알려요' },
          { id: 'share', t: '친구들에게 사진 돌리며 억울함 알리기', why: '사진은 어른에게만 보여 줘요. 돌리면 더 퍼져요' },
        ],
        steps: [
          { act: 'cap', seg: ['show'], ok: '증거를 남겼어요', when: '글이 지워졌어요. 다음엔 보이는 그때 바로 캡처해요' },
          { act: 'tell', seg: ['show', 'gone'], ok: '어른이 함께 해결해 주기로 했어요. 혼자가 아니에요', when: '캡처한 다음 어른께 보여 줘요' },
        ],
        late: '시간이 지났어요. 보이는 그때 캡처하고, 어른께 보여 줘요' },
      { lv: 'mh', tag: 'cyber', who: '밤, 반 단톡방', q: '단톡방에 내 사진과 놀리는 글이 올라왔어요. 올린 사람이 곧 지울지도 몰라요.',
        sec: { m: 10, h: 8.5 },
        segs: [{ id: 'show', a: 0, b: .45, t: '글 보임', tone: 'go' }, { id: 'gone', a: .45, b: 1, t: '글 지워짐', tone: 'calm' }],
        acts: [
          { id: 'cap', t: '날짜와 이름 보이게 캡처하기', why: '먼저 지워지기 전에 캡처해요' },
          { id: 'block', t: '단톡방 나가고 올린 사람 차단', why: '나가기 전에 먼저 캡처해요. 나가면 대화를 다시 못 볼 수 있어요' },
          { id: 'tell', t: '캡처 들고 선생님이나 117에 알리기', why: '캡처하고 차단해 나를 먼저 지킨 다음, 캡처를 들고 알려요' },
          { id: 'curse', t: '똑같이 욕으로 맞받아치기', why: '욕으로 맞받으면 나도 가해자가 될 수 있어요. 증거를 남기고 알려요' },
          { id: 'share', t: '캡처를 다른 단톡방에 올려 억울함 알리기', why: '캡처는 어른에게만 보여 줘요. 다른 곳에 올리면 사진이 더 퍼져요' },
        ],
        steps: [
          { act: 'cap', seg: ['show'], ok: '날짜와 이름이 보이게 증거를 남겼어요', when: '글이 지워졌어요. 다음엔 보이는 그때 바로 캡처해요' },
          { act: 'block', seg: ['show', 'gone'], ok: '더 보지 않아도 돼요. 증거는 이미 있어요', when: '캡처한 다음 나가고 차단해요' },
          { act: 'tell', seg: ['show', 'gone'], ok: '어른이 함께 해결해요. 혼자가 아니에요', when: '캡처와 차단 다음 알려요' },
        ],
        late: '시간이 지났어요. 캡처, 차단, 알리기 순서를 기억해요' },
    ],
    title: '그 순간, 이렇게',
    intro: { e: '시간 막대 위로 표시가 움직여요. 지금이 어떤 때인지 보고, 알맞은 단추를 순서대로 눌러요. 틀리면 하트가 줄어요.', m: '시간 막대 위 표시가 움직여요. 괴롭힘이 벌어지는 때와 멈춘 뒤에 할 일이 달라요. 알맞은 때에 알맞은 행동을 순서대로 눌러요(숫자 키도 돼요). 때를 놓치거나 틀리면 하트가 줄어요.' },
    say: '지금이 어떤 때인지 보고 눌러요',
    key: {
      title: '그 순간, 나를 지키며 돕는 순서',
      points: [
        { i: '말로 놀릴 때', t: '그 자리에서 웃지 않고 "그만하자". 멈추면 곁에 가고 알려요', miss: 'tease' },
        { i: '몸싸움', t: '끼어들어 맞서지 말고 바로 어른을 불러요. 나도 안전해야 해요', miss: 'fight' },
        { i: '사이버폭력', t: { e: '지워지기 전에 캡처하고, 퍼뜨리지 말고 어른께 보여 줘요', m: '캡처, 차단, 알리기 순서. 캡처는 어른에게만 보여 줘요' }, miss: 'cyber' },
        { i: '강제 심부름', t: '대신 해 주지 말고 곁에 서요. 겁주며 시키는 심부름도 학교폭력, 그날 어른께 알려요', miss: 'errand' },
        { i: '도움', t: '117 전화나 문자 #0117, 담임 선생님, Wee클래스. 지금 위험하면 112' },
      ],
    },
    next: '결정의 순간으로',
  });
}
