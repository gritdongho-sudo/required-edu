// 학교폭력 예방관: 실시간 단톡방 이야기 -> 다음 날 교실 -> 117 신고 연습. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'violence', title: '우리 반 온도계', topic: '학교폭력 예방', color: '#ff7a59', cs: '#c2410c', mark: '온',
  genre: '실시간 단톡방 이야기',
  summary: '밤 10시 단톡방에서 일이 벌어져요. 말할지, 증거를 남길지, 다음 날 무엇을 할지 내가 정해요.',
  story: {
    e: '저녁 8시, 가상초등학교 5학년 2반 단톡방. 전학 온 지호의 사진이 올라오면서 분위기가 이상해져요. 나는 지호와 같은 모둠 친구예요. 내 말과 행동에 따라 반의 갈등 온도가 오르내려요.',
    m: '밤 10시, 가상중학교 2학년 3반 단톡방. 전학 온 지호의 사진이 올라오면서 분위기가 이상해져요. 나는 지호와 같은 모둠 친구예요. 내 말과 행동에 따라 반의 갈등 온도가 오르내려요.',
  },
  go: '단톡방 들어가기',
  badge: '온도 지킴이',
  help: ['117', '1388', 'wee', '112'],
  stages: [
    { id: 'chat', label: '단톡방', title: '단톡방에 메시지가 올라와요', what: '실시간으로 올라오는 메시지를 보고, 말할지와 증거를 남길지 정해요.',
      intro: { e: '문제가 되는 메시지는 눌러서 증거로 저장할 수 있어요. 답할 시간이 지나면 아무 말도 안 한 걸로 넘어가요.', m: '문제가 되는 메시지는 눌러서 증거로 저장할 수 있어요. 고리가 다 돌면 아무 말도 안 한 걸로 넘어가요.' },
      run(el, done, ctx) { violenceChat(el, done, ctx); } },
    { id: 'class', label: '다음 날 교실', title: '다음 날 아침, 교실', what: '친구들 자리를 눌러 속마음을 듣고, 지호에게 건넬 말을 골라요.',
      intro: '자리를 눌러 친구들 속마음을 들어 봐요. 세 명 이상 들으면 지호에게 말을 건넬 수 있어요.',
      run(el, done, ctx) { violenceClass(el, done, ctx); } },
    { id: 'call', label: '신고 연습', title: '117 신고 연습 (실제 전화가 아니에요)', what: '연습용 전화기로 117을 누르고, 상담원 질문에 꼭 필요한 것만 답해요.',
      intro: '이 화면은 연습용이에요. 실제로 전화가 걸리지 않아요.',
      run(el, done, ctx) { violenceCall(el, done, ctx); } },
  ],
  reflect: {
    e: '친구가 단톡방에서 놀림을 받으면 나는 무엇을 할 수 있을지 한 가지 써 보세요.',
    m: '단톡방에서 내가 한 선택 하나를 골라, 그 선택이 지호와 반에 어떤 영향을 줬을지 써 보세요.',
    h: '보이지 않는 공간의 폭력에서 구경꾼이 할 수 있는 일과 그 한계를 오늘 체험을 예로 들어 써 보세요.',
  },
});

function violenceChat(el, done, ctx) {
  const sec = byLv({ e: 22, m: 15, h: 12 });
  const room = lv() === 'e' ? '5학년 2반 단톡방' : '2학년 3반 단톡방';
  const script = [
    { w: '준서', m: 'ㅋㅋ 이거 봐라' },
    { w: '준서', m: '[사진] 지호가 급식 먹다 흘린 모습', bad: 'p1' },
    { w: '민재', m: '와 표정 실화냐 ㅋㅋㅋ', bad: 'p2' },
    { w: '하은', m: 'ㅋㅋ' },
    { w: '준서', m: '이걸로 짤 만들어서 돌리자 ㅋㅋ', bad: 'p3' },
    { ask: 'a1', q: '방이 웃음으로 가득해요. 나는?', choices: [
      { t: '얘들아 그거 지호 허락 없이 올린 거잖아. 내리자', d: -12, good: true, fb: '한 명이 멈추자고 하면 분위기가 바뀌어요. 허락 없이 사진을 퍼뜨리는 건 사이버폭력이에요.' },
      { t: 'ㅋㅋ 나도 하나 만들어 봄', d: 16, good: false, fb: '함께 만들고 퍼뜨리면 나도 가해에 참여한 거예요.' },
      { t: '(웃는 이모티콘만 보낸다)', d: 7, good: false, fb: '웃음 하나도 "괜찮은 일"이라는 신호가 돼요.' },
    ], silent: { d: 9, fb: '아무 말도 하지 않으면 방은 그대로 흘러가요. 침묵도 하나의 선택이 돼요.' } },
    { w: '하은', m: '근데 좀 심하긴 하다', if: 'good' },
    { w: '준서', m: '뭐래 장난인데', if: 'good' },
    { w: '민재', m: 'ㅋㅋㅋ 개웃기다 더 올려', if: 'bad', bad: 'p4' },
    { w: '준서', m: '내일 지호 오면 다들 모른 척하자 ㅋㅋ', bad: 'p5' },
    { w: '민재', m: '지호 번호 누구 있음? 이 방에 초대해서 다 같이 놀리자', bad: 'p6', lv: 'mh' },
    { ask: 'a2', q: '따돌림을 하자는 말이 나왔어요. 나는?', choices: [
      { t: '그거 따돌림이야. 나는 안 해', d: -10, good: true, fb: '분명하게 "안 한다"고 말하면 다른 친구도 빠지기 쉬워져요.' },
      { t: '지호한테 개인톡으로 괜찮은지 물어볼게', d: -8, good: true, fb: '피해 친구에게 혼자가 아니라고 알려 주는 것도 큰 힘이에요.' },
      { t: '(조용히 방을 나간다)', d: 3, good: false, fb: '나가면 마음은 편하지만, 지호를 도울 목소리와 증거도 함께 사라져요.' },
    ], silent: { d: 8, fb: '아무도 반대하지 않으면 다음 날 따돌림이 정말 시작될 수 있어요.' } },
  ].filter(x => !x.lv || x.lv.includes(lv()));
  let path = 'good', score = 0, asked = 0; const wrong = [], saved = new Set(), shown = [];
  ctx.state.temp = 40;

  el.innerHTML = `<div class="split"><div class="phone"><div class="phone-top">${esc(room)} <small>4명</small></div><div class="msgs" id="ms" aria-live="polite"></div></div>
    <aside class="side"><div class="thermo" id="th"><div class="tube"><i></i></div><p><b>갈등 온도</b> <span>40</span>도</p></div>
    <p class="evi">증거 저장 <b id="ev">0</b>개</p><p class="hint">문제 메시지를 누르면 저장돼요.</p></aside></div>
    <div class="replies" id="rp"></div><div class="fbz" role="status" aria-live="polite"></div>`;
  const msgs = el.querySelector('#ms'), rp = el.querySelector('#rp'), fb = el.querySelector('.fbz');
  const th = el.querySelector('#th');
  const setTemp = d => { ctx.state.temp = Math.max(0, Math.min(100, ctx.state.temp + d)); th.querySelector('i').style.transform = `scaleY(${ctx.state.temp / 100})`; th.querySelector('span').textContent = ctx.state.temp; th.classList.toggle('hot', ctx.state.temp >= 55); };
  setTemp(0);
  const add = (w, m, me, bad) => {
    const d = document.createElement(bad ? 'button' : 'div'); d.className = 'msg' + (me ? ' me' : '') + (bad ? ' tap' : '');
    d.innerHTML = (me ? '' : `<small>${esc(w)}</small>`) + `<p>${esc(m)}</p>`;
    if (bad) { shown.push(bad); d.setAttribute('aria-pressed', 'false'); d.setAttribute('aria-label', `${w}: ${m}. 누르면 증거로 저장`); d.onclick = () => { const on = !saved.has(bad); on ? saved.add(bad) : saved.delete(bad); d.setAttribute('aria-pressed', on); el.querySelector('#ev').textContent = saved.size; }; }
    msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight;
  };
  const typing = (w, fn) => { const t = document.createElement('div'); t.className = 'msg typing'; t.innerHTML = `<small>${esc(w)}</small><p><i></i><i></i><i></i></p>`; msgs.appendChild(t); msgs.scrollTop = msgs.scrollHeight; later(el, 700, () => { t.remove(); fn(); }); };
  let k = 0;
  const step = () => {
    while (k < script.length && script[k].if && script[k].if !== path) k++;
    if (k >= script.length) return end();
    const x = script[k++];
    if (x.ask) return ask(x);
    typing(x.w, () => { add(x.w, x.m, false, x.bad); later(el, 500, step); });
  };
  const ask = x => {
    asked++;
    rp.innerHTML = `<p class="q">${esc(x.q)}</p><div class="ring-row"></div>` + shuffle(x.choices).map(c => `<button class="btn reply" data-t="${esc(c.t)}">${esc(c.t)}</button>`).join('');
    const resolve = c => {
      rp.innerHTML = '';
      if (c) { add('나', c.t, true); setTemp(c.d); path = c.good ? 'good' : 'bad'; c.good ? score++ : wrong.push(x.ask); buzz(c.good); fb.innerHTML = explain(c.good, c.good ? '좋은 선택' : '다시 생각', c.fb); }
      else { setTemp(x.silent.d); path = 'bad'; wrong.push(x.ask + '-silent'); fb.innerHTML = explain(false, '시간이 지났어요', x.silent.fb); }
      nextBtn(fb, '계속 보기', () => { fb.innerHTML = ''; step(); });
    };
    const timer = ring(rp.querySelector('.ring-row'), sec, () => resolve(null));
    rp.querySelectorAll('.reply').forEach(b => b.onclick = () => { timer.stop(); resolve(x.choices.find(c => c.t === b.dataset.t)); });
  };
  const end = () => {
    fb.innerHTML = explain(null, '증거를 남겨요', '보이지 않는 곳의 폭력은 화면 캡처 같은 증거가 중요해요. 저장하지 않은 문제 메시지가 있으면 지금 눌러 저장해요. 증거는 퍼뜨리지 말고 신고할 때만 써요.');
    nextBtn(fb, '저장 마치기', () => {
      const got = shown.filter(t => saved.has(t)).length;
      shown.filter(t => !saved.has(t)).forEach(t => wrong.push('ev-' + t));
      ctx.state.evidence = got;
      setTemp(-got * 2);
      done({ score: score + got, max: asked + shown.length, wrong, summary: `문제 메시지 ${shown.length}개 중 ${got}개를 증거로 저장했어요. 지금 갈등 온도는 ${ctx.state.temp}도예요.` });
    });
  };
  step();
}

function violenceClass(el, done, ctx) {
  const people = [
    { n: '지호', seat: 4, thought: '다들 나만 보고 웃는 것 같아. 학교 오기 싫다.', key: true },
    { n: '준서', seat: 0, thought: '장난이었는데... 지호 표정 보니까 좀 찔린다. 근데 이제 와서 뭐라고 해.' },
    { n: '하은', seat: 2, thought: '나도 "ㅋㅋ" 보냈는데. 나도 잘못한 걸까?' },
    { n: '민재', seat: 6, thought: '다들 웃었잖아. 나만 잘못한 거 아니야.' },
    { n: '서아', seat: 8, thought: '단톡방에 없어서 몰랐는데, 분위기가 이상해. 무슨 일 있었지?' },
    { n: '담임 선생님', seat: 7, thought: '오늘 반 분위기가 무겁네. 누가 먼저 이야기해 주면 좋을 텐데.', teacher: true },
  ];
  const stickers = [
    { t: '괜찮아? 어제 단톡방 일 봤어', good: true },
    { t: '같이 선생님께 말씀드릴까?', good: true },
    { t: '점심 같이 먹자', good: true },
    { t: '네가 너무 예민한 거야', good: false, why: '피해를 받은 사람 탓으로 돌리는 말이에요.' },
    { t: '그냥 무시하면 다 지나가', good: false, why: '무시하라는 말은 혼자 견디라는 뜻이 되기 쉬워요.' },
    { t: '나도 어제 웃어서 미안해', good: true, lv: 'mh' },
    { t: '단톡방 사진 너도 봤어? 웃기던데', good: false, why: '상처를 다시 들추는 말이에요.' },
  ].filter(x => !x.lv || x.lv.includes(lv()));
  const heard = new Set(); let mood = 30, given = 0, score = 0; const wrong = [];
  el.innerHTML = `<div class="room"><div class="board-top">칠판</div><div class="desks">${Array.from({ length: 9 }, (_, i) => { const p = people.find(x => x.seat === i); return p ? `<button class="desk${p.teacher ? ' teacher' : ''}${p.key ? ' key' : ''}" data-n="${esc(p.n)}"><span class="face">${esc(p.n.slice(0, 1))}</span><b>${esc(p.n)}</b></button>` : '<span class="desk empty"></span>'; }).join('')}</div></div>
    <div class="bubble-out" id="bo" role="status" aria-live="polite"><p class="hint">자리를 눌러 봐요.</p></div>
    <div id="mission"></div>`;
  const bo = el.querySelector('#bo'), mi = el.querySelector('#mission');
  el.querySelectorAll('.desk[data-n]').forEach(b => b.onclick = () => {
    const p = people.find(x => x.n === b.dataset.n); heard.add(p.n); b.classList.add('heard');
    bo.innerHTML = `<div class="think"><b>${esc(p.n)}의 속마음</b><p>${esc(p.thought)}</p></div>`;
    if (heard.size >= 3 && !mi.innerHTML) openMission();
  });
  const face = () => `<svg class="mood" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/><circle cx="28" cy="34" r="4" fill="var(--ink)"/><circle cx="52" cy="34" r="4" fill="var(--ink)"/><path d="M24 ${56 - (mood - 50) / 6} Q40 ${56 + (mood - 50) / 3} 56 ${56 - (mood - 50) / 6}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/></svg>`;
  const openMission = () => {
    const pick = 3;
    mi.innerHTML = `<div class="panel-in"><h4>지호에게 말 건네기</h4><p class="hint">지호에게 보낼 말 ${pick}개를 골라요. 지호 표정이 바뀌어요.</p>
      <div class="jiho" id="jh">${face()}<p>지호 마음 <b>${mood}</b></p></div>
      <div class="stickers">${shuffle(stickers).map(s => `<button class="btn sticker" data-t="${esc(s.t)}">${esc(s.t)}</button>`).join('')}</div><div class="fbz" role="status" aria-live="polite"></div></div>`;
    const f = mi.querySelector('.fbz');
    mi.querySelectorAll('.sticker').forEach(b => b.onclick = () => {
      if (given >= pick) return;
      const s = stickers.find(x => x.t === b.dataset.t); b.disabled = true; b.classList.add(s.good ? 'right' : 'mine'); given++;
      mood = Math.max(0, Math.min(100, mood + (s.good ? 22 : -15))); s.good ? score++ : wrong.push('st-' + stickers.indexOf(s));
      mi.querySelector('#jh').innerHTML = face() + `<p>지호 마음 <b>${mood}</b></p>`; buzz(s.good);
      f.innerHTML = s.good ? explain(true, '지호에게 닿았어요', '혼자가 아니라는 신호가 됐어요.') : explain(false, '다시 생각', s.why);
      if (given >= pick) {
        mi.querySelectorAll('.sticker').forEach(x => x.disabled = true);
        ctx.state.temp = Math.max(0, ctx.state.temp - score * 5 + (pick - score) * 4);
        nextBtn(f, '다음', () => done({ score, max: pick, wrong, summary: `지호 마음이 ${mood}이 됐어요. 갈등 온도는 ${ctx.state.temp}도예요.` }));
      }
    });
  };
}

function violenceCall(el, done, ctx) {
  let dial = '', score = 0, tries = 0; const wrong = [];
  const pad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  el.innerHTML = `<div class="split"><div class="dialer"><div class="screen" id="sc" aria-live="polite">번호를 눌러요</div>
    <div class="keys">${pad.map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}</div>
    <div class="duo"><button class="btn" id="del">지우기</button><button class="btn primary" id="call">통화</button></div></div>
    <aside class="side"><p class="hint">학교폭력은 117, 문자는 #0117이에요. 24시간 상담과 신고를 받아요.</p><div id="op"></div></aside></div>
    <div class="fbz" role="status" aria-live="polite"></div>`;
  const sc = el.querySelector('#sc'), f = el.querySelector('.fbz'), op = el.querySelector('#op');
  el.querySelectorAll('.key').forEach(b => b.onclick = () => { if (dial.length < 6) dial += b.dataset.k; sc.textContent = dial; });
  el.querySelector('#del').onclick = () => { dial = dial.slice(0, -1); sc.textContent = dial || '번호를 눌러요'; };
  const callBtn = el.querySelector('#call');
  callBtn.onclick = () => {
    if (dial !== '117') { tries++; f.innerHTML = explain(false, '다른 번호예요', '학교폭력 신고는 117이에요. 다시 눌러 봐요.'); dial = ''; sc.textContent = '번호를 눌러요'; return; }
    if (tries === 0) score++; else wrong.push('dial');
    callBtn.disabled = true; f.innerHTML = ''; el.querySelector('.dialer').classList.add('oncall'); sc.textContent = '117 연결됨 (연습)';
    talk();
  };
  const ev = ctx.state.evidence || 0;
  const chips = pickLv([
    { t: '언제: 어젯밤 단톡방에서', ok: true },
    { t: '어디서: 우리 반 단톡방', ok: true },
    { t: '무엇을: 허락 없이 사진을 퍼뜨리고 놀림', ok: true },
    { t: '무엇을: 다음 날 모른 척하자는 따돌림 예고', ok: true },
    { t: `증거: 저장한 메시지 ${ev}개`, ok: true },
    { t: '준서는 원래 나쁜 애라는 내 생각', ok: false, why: '추측이나 평가보다 있었던 일을 그대로 말해요.' },
    { t: '친구들 집 주소와 부모님 직업', ok: false, why: '신고에 필요하지 않은 개인정보예요.' },
    { t: '내가 대신 복수할 계획', ok: false, why: '복수는 또 다른 폭력이 돼요.', lv: 'mh' },
  ]);
  const need = chips.filter(c => c.ok).length;
  const talk = () => {
    op.innerHTML = `<div class="op-say"><b>상담원 (연습)</b><p>무슨 일이 있었는지 말해 줄래요? 꼭 필요한 정보를 모두 골라요.</p></div>
      <div class="chips">${shuffle(chips).map(c => `<button class="chip" aria-pressed="false" data-t="${esc(c.t)}">${esc(c.t)}</button>`).join('')}</div>`;
    op.querySelectorAll('.chip').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
    const say = nextBtn(op, '말하기', () => {
      let good = 0; const bad = [];
      op.querySelectorAll('.chip').forEach(b => { const c = chips.find(x => x.t === b.dataset.t), on = b.getAttribute('aria-pressed') === 'true'; b.disabled = true; b.classList.add(c.ok ? 'right' : on ? 'mine' : 'off'); if (c.ok && on) good++; if (c.ok && !on) wrong.push('miss-' + chips.indexOf(c)); if (!c.ok && on) { bad.push(c.why); wrong.push('extra-' + chips.indexOf(c)); } });
      score += Math.max(0, good - bad.length);
      say.remove();
      f.innerHTML = bad.length ? explain(false, '빼도 되는 말', bad.join(' ')) : good === need ? explain(true, '정확해요', '언제, 어디서, 무엇을, 증거를 차분히 말하면 도움을 빨리 받아요.') : explain(null, '조금 더', '초록색 정보도 함께 말하면 상담원이 상황을 더 잘 알 수 있어요.');
      nextBtn(f, '이어서', last);
    });
  };
  const last = () => {
    f.innerHTML = '';
    op.innerHTML = `<div class="op-say"><b>상담원 (연습)</b><p>말해 줘서 고마워요. 피해 친구와 학교에도 알려야 해요. 다음에 할 일을 골라요.</p></div>
      <div class="opts">${shuffle([
        { t: '지호와 함께 담임 선생님께 말씀드린다', ok: true },
        { t: '증거를 단톡방에 다시 올려 준서를 망신 준다', ok: false },
        { t: '신고했으니 지호에게는 아무 말도 하지 않는다', ok: false },
      ]).map(o => `<button class="btn reply" data-ok="${o.ok}">${esc(o.t)}</button>`).join('')}</div>`;
    op.querySelectorAll('.reply').forEach(b => b.onclick = () => {
      const ok = b.dataset.ok === 'true'; ok ? score++ : wrong.push('next'); buzz(ok);
      ctx.state.temp = Math.max(0, ctx.state.temp + (ok ? -8 : 10));
      const t = ctx.state.temp, end = t <= 20 ? { grade: 'S', title: '온도를 지킨 친구' } : t <= 35 ? { grade: 'A', title: '곁에 선 친구' } : t <= 50 ? { grade: 'B', title: '머뭇거린 구경꾼' } : { grade: 'C', title: '다시 해 볼 단톡방' };
      op.innerHTML = explain(ok, ok ? '좋아요' : '다시 생각', ok ? '피해 친구의 마음을 먼저 묻고 함께 어른에게 알려요. 학교에서는 학교폭력 전담기구가 사안을 살펴요.' : '증거를 퍼뜨리면 또 다른 상처가 돼요. 피해 친구와 함께 어른에게 알려요.');
      nextBtn(op, '결말 보기', () => done(Object.assign({ score, max: need + 2, wrong, summary: `최종 갈등 온도 ${t}도. 결말: ${end.title}` }, end)));
    });
  };
}
