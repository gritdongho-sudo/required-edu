// 학교폭력 예방관: 단톡방 -> 다음 날 교실 -> 117 신고 연습. 한 화면 무대와 단계별 핵심 카드. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'violence', title: '우리 반 온도계', topic: '학교폭력 예방', color: '#ff7a59', cs: '#c2410c', mark: '온',
  genre: '단톡방에서 시작되는 이야기',
  summary: '단톡방에서 일이 벌어져요. 멈추자고 말하고, 증거를 남기고, 다음 날 친구 곁에 서요.',
  story: {
    e: '저녁 8시, 가상초등학교 5학년 2반 단톡방. 전학 온 지호의 사진이 올라오면서 분위기가 이상해져요. 내 말과 행동에 따라 반의 갈등 온도가 오르내려요.',
    m: '밤 10시, 가상중학교 2학년 3반 단톡방. 전학 온 지호의 사진이 올라오면서 분위기가 이상해져요. 내 말과 행동에 따라 반의 갈등 온도가 오르내려요.',
  },
  go: '단톡방 들어가기',
  badge: '온도 지킴이',
  help: ['117', '1388', 'wee', '112'],
  stages: [
    { id: 'chat', label: '단톡방', title: '단톡방에 메시지가 올라와요', what: '답장을 고르고, 문제 메시지는 눌러서 캡처해요.',
      run(el, done, ctx) { violenceChat(el, done, ctx); } },
    { id: 'class', label: '다음 날 교실', title: '다음 날 아침, 교실', what: '친구들 속마음을 듣고, 지호에게 건넬 말을 골라요.',
      run(el, done, ctx) { violenceClass(el, done, ctx); } },
    { id: 'call', label: '신고 연습', title: '117 신고 연습 (실제 전화가 아니에요)', what: '연습용 전화기로 117을 누르고, 꼭 필요한 말만 골라요.',
      run(el, done, ctx) { violenceCall(el, done, ctx); } },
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
  const script = [
    { w: '준서', m: '[사진]', photo: true, bad: 'p1' },
    { w: '준서', m: '지호 급식 먹다 흘린 거 ㅋㅋ', bad: 'p2' },
    { w: '민재', m: '와 표정 실화냐 ㅋㅋㅋ', bad: 'p3' },
    { w: '하은', m: 'ㅋㅋ' },
    { w: '준서', m: '이걸로 짤 만들어 돌리자', bad: 'p4' },
    { ask: 'a1', choices: [
      { t: '지호 허락 없이 올린 거잖아. 내리자', d: -14, good: true, fb: '한 명이 멈추자고 하면 분위기가 바뀌어요' },
      { t: 'ㅋㅋ 나도 하나 만듦', d: 16, good: false, fb: '함께 만들고 퍼뜨리면 나도 가해에 참여한 거예요' },
      { t: '(웃는 이모티콘)', d: 8, good: false, fb: '웃음 하나도 괜찮은 일이라는 신호가 돼요' },
    ] },
    { w: '하은', m: '맞네 좀 심했다', if: 'good' },
    { w: '민재', m: '더 올려 ㅋㅋㅋ', if: 'bad', bad: 'p5' },
    { w: '준서', m: '내일 지호 오면 다들 모른 척하자', bad: 'p6' },
    { ask: 'a2', choices: [
      { t: '그거 따돌림이야. 나는 안 해', d: -10, good: true, fb: '분명하게 안 한다고 말하면 다른 친구도 빠지기 쉬워요' },
      { t: '지호한테 괜찮은지 개인톡 할게', d: -8, good: true, fb: '혼자가 아니라고 알려 주는 것도 큰 힘이에요' },
      { t: '(조용히 방을 나간다)', d: 4, good: false, fb: '나가면 지호를 도울 목소리와 증거도 함께 사라져요' },
    ] },
  ];
  let path = 'good', score = 0, asked = 0, k = 0; const wrong = [], saved = new Set(), shown = [], picks = {};
  ctx.state.temp = 40;
  const F = elFrame(el, `<div class="el-fit v-chat">
      <div class="v-phone"><div class="v-top"><b>${esc(room)} 단톡방</b><small>4명</small></div><div class="v-msgs" id="ms" aria-live="polite"></div><div class="v-reply" id="rp"></div></div>
      <div class="v-side"><div id="th">${VTHERMO(40)}</div><div class="v-cap"><span class="v-cam" aria-hidden="true"></span><b id="ev">0</b><small>캡처한 증거</small></div></div>
    </div>`);
  const ms = el.querySelector('#ms'), rp = el.querySelector('#rp');
  const temp = d => { ctx.state.temp = Math.max(0, Math.min(100, ctx.state.temp + d)); el.querySelector('#th').innerHTML = VTHERMO(ctx.state.temp); };
  F.say('메시지를 지켜봐요. 문제 메시지는 눌러서 캡처해요');
  const add = (w, m, me, bad, photo) => {
    const d = document.createElement(bad ? 'button' : 'div'); d.className = 'v-msg' + (me ? ' me' : '') + (bad ? ' tap' : '');
    d.innerHTML = (me ? '' : `<small>${esc(w)}</small>`) + (photo ? '<span class="v-photo">사진</span>' : `<p>${esc(m)}</p>`);
    if (bad) {
      shown.push(bad); d.setAttribute('aria-pressed', 'false'); d.setAttribute('aria-label', `${w}: ${photo ? '사진' : m}. 누르면 캡처`);
      d.onclick = () => { if (saved.has(bad)) return; saved.add(bad); d.setAttribute('aria-pressed', 'true'); el.querySelector('#ev').textContent = saved.size; buzz(true); };
    }
    ms.appendChild(d); ms.scrollTop = ms.scrollHeight;
  };
  const step = () => {
    while (k < script.length && script[k].if && script[k].if !== path) k++;
    if (k >= script.length) return end();
    const x = script[k++];
    if (x.ask) return ask(x);
    add(x.w, x.m, false, x.bad, x.photo); later(el, 650, step);
  };
  const ask = x => {
    asked++;
    F.say(x.ask === 'a1' ? '방이 웃음으로 가득해요. 나는 뭐라고 보낼까요?' : '따돌림을 하자는 말이 나왔어요. 나는?');
    rp.innerHTML = shuffle(x.choices).map(c => `<button class="v-opt" data-t="${esc(c.t)}">${esc(c.t)}</button>`).join('');
    rp.querySelectorAll('.v-opt').forEach(b => b.onclick = () => {
      const c = x.choices.find(z => z.t === b.dataset.t);
      rp.innerHTML = ''; add('나', c.t, true); temp(c.d);
      path = c.good ? 'good' : 'bad'; picks[x.ask] = c.good; c.good ? score++ : wrong.push(x.ask); buzz(c.good);
      F.say(c.fb, c.good);
      later(el, 1400, step);
    });
  };
  const end = () => {
    const left = () => shown.length - saved.size;
    F.say(left() ? `아직 캡처 안 한 문제 메시지가 ${left()}개 있어요. 눌러서 캡처해요` : '문제 메시지를 모두 캡처했어요');
    F.button('캡처 끝', () => {
      const got = shown.filter(t => saved.has(t)).length;
      shown.filter(t => !saved.has(t)).forEach(t => wrong.push('ev-' + t));
      ctx.state.evidence = got; temp(-got * 2);
      F.act.innerHTML = ''; F.say('');
      const sc = score + got, max = asked + shown.length;
      keyCard(F, {
        title: '단톡방에서 할 수 있는 일',
        points: [
          { i: '멈추기', t: '허락 없이 올린 사진과 놀림은 사이버폭력이에요. "내리자" 한마디', miss: picks.a1 === false },
          { i: '웃음도 신호', t: 'ㅋㅋ, 이모티콘, 말없이 나가기도 괜찮다는 신호가 돼요', miss: picks.a2 === false || picks.a1 === false },
          { i: '증거', t: '캡처해 두고 퍼뜨리지 않아요. 신고할 때만 써요', miss: got < shown.length },
        ],
        note: `점수 ${sc} / ${max} · 갈등 온도 ${ctx.state.temp}도`, next: '다음 날 교실로',
      }, () => done({ score: sc, max, wrong, skipEnd: true, summary: `증거 ${got} / ${shown.length}` }));
    });
  };
  step();
}

function violenceClass(el, done, ctx) {
  const people = [
    { n: '준서', c: '#ef4444', thought: '장난이었는데 지호 표정 보니까 좀 찔려' },
    { n: '하은', c: '#a855f7', thought: '나도 ㅋㅋ 보냈는데, 나도 잘못한 걸까?' },
    { n: '민재', c: '#0ea5e9', thought: '다들 웃었잖아. 나만 잘못한 거 아니야' },
    { n: '지호', c: '#f59e0b', thought: '다들 나만 보고 웃는 것 같아. 학교 오기 싫어', key: true },
    { n: '서아', c: '#22c55e', thought: '단톡방에 없어서 몰랐어. 무슨 일 있었지?' },
  ];
  const lines = pickLv([
    { t: '괜찮아? 어제 단톡방 일 봤어', good: true },
    { t: '같이 선생님께 말씀드릴까?', good: true },
    { t: '나도 어제 웃어서 미안해', good: true, lv: 'mh' },
    { t: '네가 너무 예민한 거야', good: false, why: '피해를 받은 사람 탓으로 돌리는 말이에요' },
    { t: '그냥 무시하면 다 지나가', good: false, why: '무시하라는 말은 혼자 견디라는 뜻이 되기 쉬워요' },
  ]);
  const need = 3, pick = 2, heard = new Set(); let mood = 30, given = 0, score = 0, phase = 1; const wrong = [], badPicked = [];
  const F = elFrame(el, `<div class="el-fit v-room">
      <div class="v-board">칠판 <small>${lv() === 'e' ? '5학년 2반' : '2학년 3반'}</small></div>
      <div class="v-desks">${people.map(p => `<button class="v-desk${p.key ? ' key' : ''}" data-n="${p.n}"><span class="v-fig">${person(p.c, p.key ? 'sad' : '')}</span><b>${p.n}</b><span class="v-think" hidden></span></button>`).join('')}
        <div class="v-desk teacher" aria-hidden="true"><span class="v-fig">${person('#64748b')}</span><b>담임 선생님</b></div></div>
    </div>`, elDots(need));
  F.say(`친구 ${need}명을 눌러 속마음을 들어 봐요`);
  el.querySelectorAll('.v-desk[data-n]').forEach(b => b.onclick = () => {
    if (phase !== 1 || heard.has(b.dataset.n)) return;
    const p = people.find(x => x.n === b.dataset.n); heard.add(p.n); b.classList.add('heard');
    el.querySelectorAll('.v-think').forEach(t => { t.hidden = true; }); const th = b.querySelector('.v-think'); th.hidden = false; th.textContent = p.thought;
    F.say(`${p.n}의 속마음: ${p.thought}`); elFill(F, heard.size);
    if (heard.size >= need) later(el, 1300, toJiho);
  });
  const face = () => {
    const c = (mood - 50) / 4;
    return `<svg class="v-mood" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34" fill="var(--sun)" stroke="var(--ink)" stroke-width="4"/><circle cx="28" cy="34" r="4" fill="var(--ink)"/><circle cx="52" cy="34" r="4" fill="var(--ink)"/><path d="M24 ${56 - c / 2} Q40 ${56 + c} 56 ${56 - c / 2}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/></svg>`;
  };
  const toJiho = () => {
    if (phase !== 1) return; phase = 2;
    F.left.innerHTML = `<span class="el-chip">건넨 말 <b id="gv">0</b> / ${pick}</span>`;
    F.say(`지호에게 건넬 말 ${pick}개를 골라요`);
    const ov = document.createElement('div'); ov.className = 'v-jiho';
    ov.innerHTML = `<div class="v-jface" id="jf">${face()}<b>지호</b></div><div class="v-lines">${shuffle(lines).map(s => `<button class="v-line" data-t="${esc(s.t)}">${esc(s.t)}</button>`).join('')}</div>`;
    el.querySelector('.v-room').appendChild(ov);
    ov.querySelectorAll('.v-line').forEach(b => b.onclick = () => {
      if (given >= pick) return;
      const s = lines.find(x => x.t === b.dataset.t); b.disabled = true; b.classList.add(s.good ? 'right' : 'miss'); given++;
      mood = Math.max(0, Math.min(100, mood + (s.good ? 25 : -15)));
      s.good ? score++ : (wrong.push('line-' + lines.indexOf(s)), badPicked.push(s));
      ov.querySelector('#jf').innerHTML = face() + '<b>지호</b>'; el.querySelector('#gv').textContent = given; buzz(s.good);
      F.say(s.good ? '지호에게 닿았어요. 혼자가 아니라는 신호예요' : s.why, s.good);
      if (given >= pick) {
        ov.querySelectorAll('.v-line').forEach(x => x.disabled = true);
        ctx.state.temp = Math.max(0, ctx.state.temp - score * 6 + (pick - score) * 4);
        later(el, 1200, () => {
          F.say('');
          keyCard(F, {
            title: '다음 날, 친구 곁에 서기',
            points: [
              { i: '모두의 마음', t: '웃은 친구도, 몰랐던 친구도 함께 바꿀 수 있어요' },
              { i: '곁에 서기', t: '"괜찮아?" 혼자가 아니라고 알려요', miss: score < pick },
              { i: '탓하지 않기', t: '"예민해", "무시해"는 또 상처가 돼요', miss: badPicked.length > 0 },
              { i: '함께 알리기', t: '"같이 선생님께 말씀드리자"' },
            ],
            note: `점수 ${score} / ${pick} · 갈등 온도 ${ctx.state.temp}도`, next: '신고 연습으로',
          }, () => done({ score, max: pick, wrong, skipEnd: true, summary: `지호 마음 ${mood}` }));
        });
      }
    });
  };
}

function violenceCall(el, done, ctx) {
  let dial = '', score = 0, tries = 0, phase = 1; const wrong = [];
  const ev = ctx.state.evidence || 0;
  const pad = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
  const cards = pickLv([
    { t: '언제: 어젯밤', ok: true },
    { t: '어디서: 반 단톡방', ok: true },
    { t: '무엇을: 사진 퍼뜨리고 놀림', ok: true },
    { t: `증거: 캡처 ${ev}장`, ok: true },
    { t: '준서는 원래 나쁜 애', ok: false, why: '내 생각보다 있었던 일을 말해요' },
    { t: '친구들 집 주소', ok: false, why: '신고에 필요 없는 개인정보예요' },
    { t: '내가 복수할 계획', ok: false, why: '복수는 또 다른 폭력이 돼요', lv: 'mh' },
  ]);
  const need = cards.filter(c => c.ok).length;
  const F = elFrame(el, `<div class="el-fit v-call">
      <div class="v-dialer"><div class="v-screen" id="sc" aria-live="polite">번호를 눌러요</div>
        <div class="v-keys">${pad.map(k => `<button class="v-key" data-k="${k}">${k}</button>`).join('')}</div>
        <div class="v-dbtn"><button class="v-del" id="del">지우기</button><button class="v-go" id="call">통화</button></div></div>
      <div class="v-op"><div class="v-agent">${person('#fb923c', 'headset')}<span class="v-ob" id="ob">연습용 전화예요. 실제로 걸리지 않아요</span></div>
        <div class="v-cards" id="cd"></div></div>
    </div>`);
  F.say('학교폭력 신고 번호를 눌러 전화를 걸어요');
  const sc = el.querySelector('#sc');
  el.querySelectorAll('.v-key').forEach(b => b.onclick = () => { if (phase !== 1) return; if (dial.length < 6) dial += b.dataset.k; sc.textContent = dial; });
  el.querySelector('#del').onclick = () => { if (phase !== 1) return; dial = dial.slice(0, -1); sc.textContent = dial || '번호를 눌러요'; };
  el.querySelector('#call').onclick = () => {
    if (phase !== 1) return;
    if (dial !== '117') { tries++; buzz(false); F.say('다른 번호예요. 학교폭력 신고는 117이에요', false); dial = ''; sc.textContent = '번호를 눌러요'; return; }
    tries === 0 ? score++ : wrong.push('dial');
    phase = 2; buzz(true); sc.textContent = '117 연결됨 (연습)'; el.querySelector('.v-dialer').classList.add('on');
    el.querySelector('#ob').textContent = '무슨 일이 있었는지 말해 줄래요?';
    F.say('상담원에게 꼭 필요한 말만 눌러 골라요');
    const cd = el.querySelector('#cd');
    cd.innerHTML = shuffle(cards).map(c => `<button class="v-card" aria-pressed="false" data-t="${esc(c.t)}">${esc(c.t)}</button>`).join('');
    cd.querySelectorAll('.v-card').forEach(b => b.onclick = () => b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'));
    F.button('말하기', talk);
  };
  const talk = () => {
    F.act.innerHTML = '';
    let good = 0; const bad = [];
    el.querySelectorAll('.v-card').forEach(b => {
      const c = cards.find(x => x.t === b.dataset.t), on = b.getAttribute('aria-pressed') === 'true';
      b.disabled = true; b.classList.add(c.ok ? (on ? 'right' : 'need') : on ? 'miss' : 'off');
      if (c.ok && on) good++; if (c.ok && !on) wrong.push('miss-' + cards.indexOf(c)); if (!c.ok && on) { bad.push(c.why); wrong.push('extra-' + cards.indexOf(c)); }
    });
    score += Math.max(0, good - bad.length);
    el.querySelector('#ob').textContent = '말해 줘서 고마워요. 지호와 함께 선생님께도 알려요';
    F.say(bad.length ? bad[0] : good === need ? '정확해요. 있었던 일과 증거를 차분히 말했어요' : '초록 테두리 카드도 함께 말하면 더 잘 도와줄 수 있어요', !bad.length && good === need);
    ctx.state.temp = Math.max(0, ctx.state.temp - Math.max(0, good - bad.length) * 3);
    const t = ctx.state.temp, G = [{ grade: 'S', title: '온도를 지킨 친구' }, { grade: 'A', title: '곁에 선 친구' }, { grade: 'B', title: '머뭇거린 구경꾼' }, { grade: 'C', title: '다시 해 볼 단톡방' }];
    let a = score, b = need + 1; ctx.results.forEach(r => { a += r.score; b += r.max; });
    const pct = a / b, endg = G[Math.min(3, (t <= 20 ? 0 : t <= 35 ? 1 : t <= 50 ? 2 : 3) + (pct < .5 ? 2 : pct < .75 ? 1 : 0))];
    later(el, 1500, () => {
      F.say('');
      keyCard(F, {
        title: '도움 요청하기',
        points: [
          { i: '117', t: '학교폭력 신고와 상담, 문자 #0117, 24시간', miss: tries > 0 },
          { i: '말할 것', t: '언제, 어디서, 무엇을, 증거. 추측과 남의 개인정보는 빼요', miss: good < need || bad.length > 0 },
          { i: '함께', t: '피해 친구와 함께 선생님께. 지금 위험하면 112' },
        ],
        note: `점수 ${score} / ${need + 1} · 갈등 온도 ${t}도`, next: '결말 보기',
      }, () => done(Object.assign({ score, max: need + 1, wrong, skipEnd: true, summary: `최종 갈등 온도 ${t}도` }, endg)));
    });
  };
}
