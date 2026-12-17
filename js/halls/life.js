// 생명존중(자살예방)관: 알림 속 신호 보기 -> 운동장 벤치에서 듣기 -> 믿을 어른에게 잇기. 한 화면 무대와 단계별 핵심 카드.
// 방법이나 장소는 다루지 않고, 신호 알아채기와 들어 주기, 어른과 상담 창구로 잇기만 다룹니다. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'life', title: '마음 신호 잇기', topic: '생명존중 (자살예방)', color: '#22c55e', cs: '#15803d', mark: '잇',
  genre: '비법 카드와 6라운드: 자리 돋보기, 듣기, 힘이 되는 말 보내기, 잇기, 곁에 있어 주기, 결정의 순간',
  summary: '친구의 알림 속 마음 신호를 알아채고, 끝까지 들어 주고, 믿을 수 있는 어른에게 함께 가요.',
  story: {
    e: '가상초등학교 5학년 도윤이가 요즘 말이 줄었어요. 도윤이 마음이 보내는 신호를 알아채요. 이야기를 끝까지 들어 주고, 믿을 수 있는 어른에게 함께 가요.',
    m: '가상중학교 2학년 도윤이의 SNS 알림이 요즘 마음에 걸려요. 마음이 보내는 신호를 알아채고, 끝까지 들어 주고, 믿을 수 있는 어른과 상담 창구로 이어 줘요.',
  },
  go: '도윤이 자리 보러 가기',
  badge: '마음 잇는 사람',
  help: ['109', '1388', 'wee', '112'],
  cards: [
    { t: '마음 신호', b: { e: '"사라지고 싶다"는 말은 마음이 보내는 신호예요. 아끼던 물건을 나눠 주거나 작별 같은 인사를 하는 것도 신호예요. 잘 못 자고 못 먹거나, 혼자만 지내려 할 때도 살펴봐요.', m: '"사라지고 싶다"는 말, 물건 나눠 주기, 작별 같은 인사, 잠과 식사의 변화, 혼자 지내기는 마음이 보내는 신호예요.' } },
    { t: '끝까지 듣기', b: '판단하거나 말을 막지 말고 끝까지 들어요. 걱정되면 솔직하게 "많이 힘들어?" 하고 물어봐도 돼요.' },
    { t: '혼자 지키지 않는 비밀', b: '목숨과 관련된 비밀은 "비밀로 해 줘"라고 해도 믿을 어른에게 알려요. 친구들에게 퍼뜨리지는 않아요.' },
    { t: '도움 창구', b: { e: '지금 위험하면 112, 119. 이야기할 곳은 1388, 학교에서는 담임·상담 선생님이에요.', m: '지금 위험하면 112, 119. 자살예방상담 109(24시간), 청소년상담 1388, 학교 Wee클래스가 있어요.' } },
  ],
  stages: [
    { id: 'hunt', label: '자리 돋보기', title: '도윤이 자리 돋보기', what: '도윤이 자리에서 마음 신호를 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { lifeHunt(el, done, ctx); } },
    { id: 'listen', label: '듣기', title: '운동장 벤치에서', what: '도윤이 말을 듣고 내 대답을 골라요. 마음의 문이 얼마나 열리는지 봐요.',
      run(el, done, ctx) { lifeListen(el, done, ctx); } },
    { id: 'pop', label: '힘 되는 말', title: '힘이 되는 말 보내기', what: '떠오르는 말 가운데 힘이 되는 말만 시간 안에 눌러 보내요. 상처 주는 말을 누르면 하트가 줄어요.',
      run(el, done, ctx) { lifePop(el, done, ctx); } },
    { id: 'link', label: '잇기', title: '함께 가는 복도', what: '도윤이와 함께 복도를 걸으며 도움을 줄 어른이 있는 문을 골라요.',
      run(el, done, ctx) { lifeLink(el, done, ctx); } },
    { id: 'stay', label: '곁에 있기', title: '곁에 있어 주기', what: '시간이 흘러가요. 알맞은 때에 도윤이 곁에서 할 일을 순서대로 눌러요.',
      run(el, done, ctx) { lifeStay(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 도윤이와 일주일', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, LIFE_DC); } },
  ],
  reflect: {
    e: '친구가 힘들어 보일 때 건넬 말 한마디를 써 보세요. 함께 찾아갈 어른도 써 보세요.',
    m: '친구가 "아무한테도 말하지 마"라고 할 때 왜 어른에게 알려야 하는지, 오늘 체험을 바탕으로 써 보세요.',
    h: '힘든 친구 곁에 있는 사람이 할 수 있는 일과, 그 사람도 스스로를 돌봐야 하는 이유를 함께 써 보세요.',
  },
});

const LF_ART = {
  moon: '<path d="M26 6a14 14 0 1 0 8 22A12 12 0 0 1 26 6z" fill="#fde68a" stroke="#1f1b4d" stroke-width="3"/>',
  key: '<circle cx="14" cy="14" r="8" fill="none" stroke="#1f1b4d" stroke-width="3"/><path d="M20 20l12 12M27 27l4-4M31 31l3-3" stroke="#1f1b4d" stroke-width="3" stroke-linecap="round"/><circle cx="14" cy="14" r="4" fill="#f472b6"/>',
  bowl: '<path d="M5 18h30q-2 14-15 14T5 18z" fill="#e2e8f0" stroke="#1f1b4d" stroke-width="3"/><path d="M14 13q2-4 0-8M22 13q2-4 0-8" stroke="#94a3b8" stroke-width="2.5" fill="none"/>',
  cloud: '<path d="M10 30a7 7 0 0 1 1-14 10 10 0 0 1 19 3 6 6 0 0 1 0 11z" fill="#cbd5e1" stroke="#1f1b4d" stroke-width="3"/><path d="M14 34v3M20 34v4M26 34v3" stroke="#60a5fa" stroke-width="2.5" stroke-linecap="round"/>',
  fade: '<circle cx="20" cy="20" r="13" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="4 4"/>',
  food: '<path d="M8 14h24l-3 20H11z" fill="#fca5a5" stroke="#1f1b4d" stroke-width="3"/><path d="M14 14l-2-8M24 14l3-8" stroke="#1f1b4d" stroke-width="3" stroke-linecap="round"/>',
  game: '<rect x="4" y="12" width="32" height="18" rx="9" fill="#a5b4fc" stroke="#1f1b4d" stroke-width="3"/><path d="M12 17v8M8 21h8" stroke="#1f1b4d" stroke-width="3"/><circle cx="27" cy="19" r="2" fill="#1f1b4d"/><circle cx="30" cy="24" r="2" fill="#1f1b4d"/>',
  note: '<path d="M16 30V8l16-4v22" fill="none" stroke="#1f1b4d" stroke-width="3"/><circle cx="12" cy="30" r="5" fill="#fbbf24" stroke="#1f1b4d" stroke-width="3"/><circle cx="28" cy="26" r="5" fill="#fbbf24" stroke="#1f1b4d" stroke-width="3"/>',
};
const lfIcon = k => `<svg viewBox="0 0 40 40" aria-hidden="true">${LF_ART[k]}</svg>`;

function lifeSee(el, done, ctx) {
  const feed = shuffle(pickLv([
    { k: 'cloud', t: '다 귀찮다… 아무것도 하기 싫어', sign: true, why: '이유 없는 무기력이 이어져요' },
    { k: 'moon', t: '요즘 새벽 4시까지 잠이 안 와', sign: true, why: '잠이 무너진 상태가 계속돼요' },
    { k: 'key', t: '아끼던 키링 필요한 사람 가져가~ 이제 나한텐 필요 없어', sign: true, why: '아끼던 물건을 나눠 주거나 주변을 정리해요' },
    { k: 'bowl', t: '급식 거의 안 먹음. 요즘 입맛이 없어', sign: true, why: '먹는 양이 갑자기 줄거나 늘어요' },
    { k: 'fade', t: '그냥 사라지고 싶다', sign: true, why: '"사라지고 싶다", "힘들다" 같은 말이 잦아져요', lv: 'mh' },
    { k: 'food', t: '수행평가 망함 ㅋㅋ 떡볶이 먹으러 갈 사람', sign: false, why: '속상해도 친구와 풀고 있어요' },
    { k: 'game', t: '새 게임 랭크 올렸다!', sign: false, why: '즐거운 일을 나누고 있어요' },
    { k: 'note', t: '동아리 공연 연습 3시간째, 팔 아파', sign: false, why: '힘들어도 하고 싶은 일을 하고 있어요', lv: 'mh' },
  ]));
  const signs = feed.filter(x => x.sign).length;
  let shown = 0, phase = 1;
  const pins = new Set();
  const F = elFrame(el, `<div class="el-fit lf-lock">
      <div class="lf-phone"><div class="lf-time"><b>21:40</b><small>최근 2주 알림</small></div><div class="lf-list" id="ls" aria-live="polite"></div></div>
      <div class="lf-board"><b>마음에 걸리는 신호</b><div class="lf-pins" id="pn"></div><p class="lf-tip">눌렀다가 다시 누르면 빠져요</p></div>
    </div>`, `<span class="el-chip">핀 <b id="pc">0</b></span>`);
  const ls = el.querySelector('#ls'), pn = el.querySelector('#pn');
  F.say('도윤이 알림이 하나씩 떠요. 마음에 걸리는 알림을 눌러 핀을 꽂아요');
  const draw = () => {
    pn.innerHTML = [...pins].map(i => `<span class="lf-pin">${lfIcon(feed[i].k)}</span>`).join('');
    el.querySelector('#pc').textContent = pins.size;
  };
  const push = () => {
    if (shown >= feed.length) return finish();
    const i = shown++, x = feed[i];
    const b = document.createElement('button'); b.className = 'lf-noti'; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<span class="lf-av">도</span><span class="lf-ic">${lfIcon(x.k)}</span><span class="lf-tx"><small>도윤</small>${esc(x.t)}</span>`;
    b.onclick = () => { if (phase !== 1) return; pins.has(i) ? pins.delete(i) : pins.add(i); b.setAttribute('aria-pressed', pins.has(i)); draw(); };
    ls.prepend(b);
    later(el, 1500, push);
  };
  const finish = () => F.button('다 봤어요', judge);
  const judge = () => {
    phase = 2; F.act.innerHTML = '';
    let score = 0; const wrong = [], missed = [];
    ls.querySelectorAll('.lf-noti').forEach((b, k) => {
      const i = feed.length - 1 - k, x = feed[i], on = pins.has(i);
      b.disabled = true; b.classList.add(x.sign ? (on ? 'right' : 'need') : on ? 'miss' : 'off');
      if (x.sign === on) score++; else { wrong.push('f' + i); if (x.sign) missed.push(x); }
    });
    F.say(missed.length ? `놓친 신호가 ${missed.length}개 있어요. 테두리가 굵은 알림을 봐요` : '마음 신호를 잘 알아챘어요', !missed.length);
    later(el, 1600, () => {
      F.say('');
      keyCard(F, {
        title: '보기: 마음이 보내는 신호',
        points: pickLv([
          { i: '몸', t: '잠과 먹는 양이 크게 바뀌어요', miss: missed.some(x => ['moon', 'bowl'].includes(x.k)) },
          { i: '마음', t: '이유 없는 무기력이 이어져요', miss: missed.some(x => x.k === 'cloud') },
          { i: '행동', t: '아끼던 물건을 나눠 주거나 주변을 정리해요', miss: missed.some(x => x.k === 'key') },
          { i: '말', t: '"사라지고 싶다", "힘들다"는 말을 가볍게 넘기지 않아요', miss: missed.some(x => x.k === 'fade'), lv: 'mh' },
        ]),
        note: `점수 ${score} / ${feed.length} · 신호 ${signs}개`, next: '도윤이 만나러 가기',
      }, () => done({ score, max: feed.length, wrong, skipEnd: true }));
    });
  };
  push();
}

function lifeListen(el, done, ctx) {
  const turns = [
    { say: '…', ask: '도윤이가 혼자 앉아 있어요. 어떻게 말을 걸까요?', o: [
      { t: '요즘 많이 힘들어 보여서 걱정됐어. 무슨 일 있어?', ok: true, why: '본 것과 걱정을 솔직하게 말하면 마음이 열려요' },
      { t: '왜 이렇게 우울한 척해?', ok: false, why: '"척"이라는 말은 마음을 닫게 해요' },
      { t: '(못 본 척 지나간다)', ok: false, why: '지나치면 도윤이는 혼자 남아요' } ] },
    { say: lv() === 'e' ? '그냥… 다 지쳤어. 나 같은 건 없어도 아무도 모를 거야.' : '그냥… 다 지쳤어. 내가 없어져도 아무도 모를 거야.', ask: '도윤이 말을 듣고 나는?', o: [
      { t: '그런 마음이 들 만큼 힘들었구나. 조금 더 이야기해 줄래?', ok: true, why: '판단하지 않고 끝까지 들으면 더 말할 수 있어요' },
      { t: '그런 소리 하지 마! 너보다 힘든 사람도 많아', ok: false, why: '비교하거나 다그치면 다시 입을 닫아요' },
      { t: '에이, 장난이지? 기분 전환하러 게임하자', ok: false, why: '"사라지고 싶다"는 말은 장난으로 넘기지 않아요' } ] },
    { say: '요즘 다들 나를 귀찮아하는 것 같아. 집에서도 학교에서도.', ask: '도윤이가 속마음을 더 꺼내요. 나는?', o: [
      { t: '그렇게 느꼈구나. 나는 네 얘기 듣는 게 귀찮지 않아', ok: true, why: '느낌을 그대로 받아 주고, 곁에 있다는 걸 알려 주면 혼자가 아니라고 느껴요' },
      { t: '네가 너무 예민해서 그래', ok: false, why: '탓하는 말은 "역시 말하지 말걸" 하는 마음을 만들어요' },
      { t: '나도 요즘 힘들어. 내 얘기 들어 볼래?', ok: false, why: '내 이야기는 나중에. 지금은 도윤이 이야기를 끝까지 들어 줄 때예요' } ] },
    { say: '요즘은 밤에 잠도 안 오고… 그냥 다 끝내고 싶다는 생각이 들어.', ask: '걱정되는 말을 들었어요. 나는?', o: [
      lv() === 'e'
        ? { t: '말해 줘서 고마워. 혹시 너 스스로를 다치게 하고 싶은 마음까지 드는 거야?', ok: true, why: '걱정될 때 솔직하게 물어보는 것은 괜찮아요. 물어본다고 그런 생각이 생기지 않고, 친구는 진지하게 들어 준다고 느껴요' }
        : { t: '말해 줘서 고마워. 혹시 죽고 싶다는 생각까지 드는 거야?', ok: true, why: '걱정될 때 분명하게 물어보는 것은 괜찮아요. 물어본다고 그런 생각이 생기지 않고, 친구는 진지하게 들어 준다고 느껴요' },
      { t: '그런 말 하면 무섭잖아. 다른 얘기 하자', ok: false, why: '말을 돌리면 도윤이는 다시 혼자 감당하게 돼요' },
      { t: '잠 못 자는 건 게임을 줄이면 나아', ok: false, why: '해결책부터 꺼내기보다 마음을 먼저 들어 줘요' } ] },
    { say: '말하고 나니 좀 낫다. 근데 이거 아무한테도 말하지 마. 약속해.', ask: '비밀을 지켜 달래요. 나는?', o: [
      { t: '너를 지키는 일이라 그 약속은 못 해. 대신 선생님께 같이 가 줄게', ok: true, why: '목숨과 안전이 걸린 비밀은 지키지 않아요. 혼자 가게 두지 않고 함께 가요' },
      { t: '응, 나만 알고 있을게', ok: false, why: '혼자 알고 있으면 도윤이를 지킬 어른이 아무도 몰라요' },
      { t: '무서워… 못 들은 걸로 할게', ok: false, why: '무서운 게 당연해요. 그래서 어른과 함께해야 해요' } ] },
  ];
  let ti = 0, door = 0, score = 0; const wrong = [], picks = [];
  const F = elFrame(el, `<div class="el-fit lf-bench">
      <div class="lf-sky" aria-hidden="true"></div>
      <div class="lf-door" aria-label="마음의 문" id="dr"><i></i><span>마음의 문</span></div>
      <div class="lf-seat"><div class="lf-p me">${person('#3b82f6')}<b>나</b></div><div class="lf-p">${person('#22c55e', 'sad')}<b>도윤</b><p class="lf-bub" id="bb"></p></div></div>
      <div class="lf-opts" id="op"></div>
    </div>`, elDots(turns.length));
  const dr = el.querySelector('#dr'), bb = el.querySelector('#bb'), op = el.querySelector('#op');
  const setDoor = () => dr.style.setProperty('--open', door / turns.length);
  setDoor();
  const turn = () => {
    const t = turns[ti];
    bb.textContent = t.say; F.say(t.ask);
    op.innerHTML = shuffle(t.o).map(o => `<button class="lf-opt" data-t="${esc(o.t)}">${esc(o.t)}</button>`).join('');
    op.querySelectorAll('.lf-opt').forEach(b => b.onclick = () => {
      const o = t.o.find(z => z.t === b.dataset.t);
      op.querySelectorAll('.lf-opt').forEach(z => { z.disabled = true; if (z !== b) z.classList.add('off'); });
      b.classList.add(o.ok ? 'right' : 'miss');
      o.ok ? (score++, door++) : wrong.push('t' + ti); picks.push(o.ok); buzz(o.ok);
      setDoor(); elFill(F, ti + 1); F.say(o.why, o.ok);
      ti++;
      later(el, 2000, () => ti < turns.length ? turn() : end());
    });
  };
  const end = () => {
    op.innerHTML = ''; bb.textContent = door >= 2 ? '…같이 가 줄 거지?' : '…'; F.say('');
    keyCard(F, {
      title: '듣기: 끝까지, 판단 없이',
      points: [
        { i: '먼저 묻기', t: '"힘들어 보여서 걱정됐어" 본 것과 걱정을 말해요', miss: !picks[0] },
        { i: '들어 주기', t: '다그치거나 비교하지 않고, 장난으로 넘기지 않아요', miss: !picks[1] },
        { i: '받아 주기', t: '"그렇게 느꼈구나" 느낌을 받아 주고, 걱정되면 솔직하게 물어봐요', miss: !picks[2] || !picks[3] },
        { i: '비밀 대신', t: '안전이 걸린 비밀은 약속하지 않고 함께 어른에게 가요', miss: !picks[4] },
      ],
      note: `점수 ${score} / ${turns.length} · 마음의 문 ${Math.round(door / turns.length * 100)}%`, next: '힘이 되는 말로',
    }, () => done({ score, max: turns.length, wrong, skipEnd: true }));
  };
  turn();
}

function lifeLink(el, done, ctx) {
  const doors = [
    { id: 'hr', n: '교무실', who: '담임 선생님', c: '#fde68a', ok: true, why: '담임 선생님이 보호자와 상담 선생님에게 이어 줘요' },
    { id: 'wee', n: 'Wee클래스', who: '상담 선생님', c: '#bbf7d0', ok: true, why: '상담 선생님은 마음이 힘든 학생을 돕는 일을 해요' },
    { id: 'nurse', n: '보건실', who: '보건 선생님', c: '#bfdbfe', ok: true, why: '보건 선생님도 믿고 말할 수 있는 어른이에요' },
    { id: 'chat', n: '반 단톡방', who: '친구들 모두', c: '#e5e7eb', ok: false, why: '모두에게 알리면 소문이 나고 도윤이가 더 힘들어져요' },
    { id: 'alone', n: '빈 교실', who: '아무도 없음', c: '#e5e7eb', ok: false, why: '둘이서만 해결하려 하지 않아요. 어른이 함께해야 해요' },
  ];
  const need = 2;
  let found = 0, score = 0, tries = 0, together = null; const wrong = [];
  const F = elFrame(el, `<div class="el-fit lf-hall">
      <div class="lf-wall">${doors.map(d => `<button class="lf-dr" data-d="${d.id}" style="--dc:${d.c}"><span class="lf-plate">${esc(d.n)}</span><span class="lf-leaf"></span><span class="lf-who" hidden>${esc(d.who)}</span></button>`).join('')}</div>
      <div class="lf-floor"><div class="lf-pair" id="pr"><span>${person('#3b82f6')}</span><span>${person('#22c55e', 'sad')}</span></div></div>
      <div class="lf-ask" id="ak"><p>도윤이에게 뭐라고 할까요?</p><button class="btn" data-w="1">같이 가자. 내가 옆에 있을게</button><button class="btn" data-w="0">선생님께 혼자 가서 말해 봐</button></div>
    </div>`, elDots(need));
  F.say('먼저 도윤이에게 건넬 말을 골라요');
  const pr = el.querySelector('#pr');
  el.querySelectorAll('[data-w]').forEach(b => b.onclick = () => {
    if (together !== null) return;
    together = b.dataset.w === '1'; together ? score++ : wrong.push('alone');
    el.querySelector('#ak').remove(); buzz(together);
    F.say(together ? '혼자 두지 않아요. 이제 도움을 줄 어른이 있는 문 두 곳을 골라요' : '힘든 친구는 혼자 가기 어려워요. 함께 가요. 이제 문 두 곳을 골라요', together);
  });
  el.querySelectorAll('.lf-dr').forEach(b => b.onclick = () => {
    if (together === null || found >= need || b.classList.contains('open')) return;
    const d = doors.find(x => x.id === b.dataset.d); tries++;
    b.classList.add('open', d.ok ? 'right' : 'miss'); b.querySelector('.lf-who').hidden = false;
    const r = b.getBoundingClientRect(), p = b.parentElement.getBoundingClientRect();
    if (r.width) pr.style.left = ((r.left - p.left) / p.width * 100) + '%';
    buzz(d.ok); F.say(d.why, d.ok);
    if (d.ok) { found++; elFill(F, found); } else wrong.push('door-' + d.id);
    if (found >= need) {
      score += Math.max(0, need - (tries - need));
      later(el, 1600, end);
    }
  });
  const end = () => caseWave(F, { title: '혼자 두지 않기', skin: 'chat', sub: '도윤이를 선생님께 데려간 뒤에도 일이 생겨요. 알맞은 행동을 골라요.', cases: LIFE_LINK_CASES }, w => {
    wrong.push(...w.wrong); score += w.score; extra = w.max; fin();
  });
  let extra = 0;
  const fin = () => {
    F.say('');
    const max = need + 1 + extra;
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '끝까지 곁에 있은 친구' }, { grade: 'A', title: '마음을 이은 친구' }, { grade: 'B', title: '한 번 더 다가갈 친구' }, { grade: 'C', title: '다시 볼 마음 신호' }]);
    keyCard(F, {
      title: '잇기: 혼자 두지 않기',
      points: [
        { i: '함께 가기', t: '"같이 가자" 힘든 친구를 혼자 보내지 않아요', miss: !together },
        { i: '어른에게', t: '담임, 상담, 보건 선생님, 보호자에게 바로 알려요', miss: tries > need },
        { i: '109', t: '자살예방 상담전화, 24시간. 문자도 109로 보낼 수 있어요' },
        { i: '나도 돌보기', t: '들어 준 나도 마음이 무거울 수 있어요. 나도 상담받아도 돼요' },
      ],
      note: `점수 ${score} / ${max} · 지금 위험하면 112`, next: '다음 라운드로',
    }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
  };
}

// ---- 라운드를 늘린 부분: 자리 돋보기, 힘이 되는 말 보내기, 결정의 순간 (방법·장소는 다루지 않아요) ----
function lifeHunt(el, done, ctx) {
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#f0fdf4"/><rect y="0" width="400" height="148" fill="#ecfccb"/><rect y="148" width="400" height="102" fill="#d6b48a"/><path d="M0 148h400" stroke="#92400e" stroke-width="3"/>
    <rect x="130" y="128" width="150" height="16" rx="3" fill="#a16207" stroke="${K}" stroke-width="3"/><path d="M144 144v44M266 144v44" stroke="${K}" stroke-width="5"/>`;
  const O = [
    { id: 'fig', x: 168, y: 62, w: 64, h: 66, label: '엎드린 도윤이', art: `<g>${huFig('#22c55e', 'sad', 172, 58, 1.1)}<text x="200" y="56" text-anchor="middle" font-family="Jua" font-size="8" fill="${K}">수업 내내 엎드려 있음, "요즘 잠을 못 자"</text></g>` },
    { id: 'give', x: 236, y: 88, w: 60, h: 40, label: '친구들에게 나눠 주는 물건', art: `<g><rect x="242" y="102" width="22" height="22" rx="3" fill="#a5b4fc" stroke="${K}" stroke-width="2"/><rect x="266" y="106" width="24" height="18" rx="3" fill="#f9a8d4" stroke="${K}" stroke-width="2"/><text x="266" y="98" text-anchor="middle" font-family="Jua" font-size="7" fill="${K}">"이거 다 가져"</text></g>` },
    { id: 'sns', x: 12, y: 16, w: 120, h: 84, label: '도윤이 SNS 글', art: huSign(14, 18, 116, 80, '#fff', [['도윤 · 새벽 3:12', 6.5, '#64748b'], ['그냥 다 사라지고', 9], ['싶다', 9], ['♡ 0  댓글 0', 6, '#94a3b8']], { pin: '#22c55e', rx: 8 }) },
    { id: 'alone', x: 300, y: 150, w: 90, h: 70, label: '혼자 남긴 식판', art: `<g><rect x="306" y="170" width="78" height="40" rx="6" fill="#cbd5e1" stroke="${K}" stroke-width="2.5"/><circle cx="326" cy="190" r="10" fill="#fff" stroke="${K}" stroke-width="2"/><rect x="342" y="180" width="32" height="20" rx="3" fill="#fecaca" stroke="${K}" stroke-width="2"/><text x="345" y="164" text-anchor="middle" font-family="Jua" font-size="7" fill="${K}">점심 거의 안 먹고 혼자</text></g>` },
    { id: 'goodbye', x: 140, y: 190, w: 110, h: 54, label: '책상 속 메모', art: huSign(142, 192, 106, 50, '#fef9c3', [['그동안 고마웠어', 8.5], ['다들 잘 지내', 8.5]], { rot: -3 }) },
    { id: 'poster', x: 290, y: 16, w: 96, h: 72, label: '반 시간표', art: huSign(292, 18, 92, 68, '#e0f2fe', [['2학년 시간표', 8], ['월 국어 수학', 6.5], ['화 체육 과학', 6.5]], { pin: '#0ea5e9' }) },
    { id: 'plant', x: 20, y: 150, w: 60, h: 80, label: '화분', art: `<g><path d="M34 200h32l-4 26H38z" fill="#fb923c" stroke="${K}" stroke-width="2.5"/><path d="M50 200v-24M50 186q-12-6-14-16M50 180q12-6 16-16" stroke="#16a34a" stroke-width="3" fill="none"/></g>` },
    { id: 'bag', x: 90, y: 166, w: 44, h: 60, label: '가방', art: `<rect x="94" y="180" width="36" height="42" rx="8" fill="#60a5fa" stroke="${K}" stroke-width="2.5"/>` },
  ];
  const A = huArt('도윤이 자리 그림', bg, O);
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, noteTitle: '마음 신호 노트',
    targets: {
      fig: { n: '잠과 기운의 변화', t: '잠을 못 자거나 늘 지쳐 있는 것도 마음이 힘들다는 신호예요.' },
      give: { n: '물건 나눠 주기', t: '아끼던 물건을 갑자기 나눠 주면 꼭 마음을 물어봐요.' },
      sns: { n: '사라지고 싶다는 글', t: '"사라지고 싶다" 같은 말은 장난으로 넘기지 말고 어른에게 알려요.' },
      alone: { n: '혼자 있고 안 먹기', t: '어울리던 친구가 혼자 지내고 잘 안 먹으면 마음을 살펴요.' },
      goodbye: { n: '작별 같은 메모', t: '작별 인사 같은 말은 바로 믿을 어른에게 알려야 하는 신호예요.' },
    },
    decoys: { poster: '시간표는 신호가 아니에요.', plant: '화분은 신호가 아니에요.', bag: '가방은 신호가 아니에요.' },
    title: '자리 돋보기: 도윤이의 마음 신호',
    intro: '도윤이 자리 곳곳에 마음 신호 5가지가 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요. 신호를 찾으면 혼자 판단하지 않고 어른에게 이어 줘요.',
    say: '마음 신호를 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '도윤이 만나러 가기',
  });
}

function lifePop(el, done, ctx) {
  popRush(el, done, ctx, {
    cls: 'pr-life', labs: ['보낸 힘 되는 말', '흘려보낸 말'], pop: '전했다!',
    deco: `<svg class="pr-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="250" fill="#dcfce7"/><circle cx="340" cy="44" r="24" fill="#fde68a"/><path d="M0 200q100-30 200 0t200 0v50H0z" fill="#86efac"/></svg>`,
    items: [
      { who: '나', t: '요즘 힘들어 보여서 걱정돼', hit: true, why: '걱정을 솔직하게 전하는 말이에요' },
      { who: '나', t: '네 얘기 끝까지 들을게', hit: true, why: '들어 주겠다는 말이 마음의 문을 열어요' },
      { who: '나', t: '혼자 버티지 않아도 돼. 같이 선생님께 가자', hit: true, why: '함께 어른에게 가자는 말이에요' },
      { who: '나', t: '말해 줘서 고마워', hit: true, why: '털어놓은 용기를 알아주는 말이에요' },
      { who: '나', t: '네가 있어서 다행이야', hit: true, why: '소중한 사람이라는 걸 알려 주는 말이에요' },
      { who: '나', t: '혹시 사라지고 싶다는 생각까지 들어?', hit: true, why: '솔직하게 물어보는 것은 위험을 키우지 않고 도울 길을 열어요', lv: 'mh' },
      { who: '친구', t: '다들 힘들어. 유난 떨지 마', hit: false, tag: 'judge', why: '힘듦을 깎아내리면 마음을 닫게 돼요' },
      { who: '친구', t: '관심받고 싶어서 그러는 거지?', hit: false, tag: 'judge', why: '신호를 관심 끌기로 넘기면 안 돼요' },
      { who: '친구', t: '그런 말 하지 마. 듣기 싫어', hit: false, tag: 'cut', why: '말을 막으면 다시 꺼내기 어려워요' },
      { who: '친구', t: '맛있는 거 먹으면 다 괜찮아져', hit: false, tag: 'cut', why: '가볍게 넘기기보다 먼저 들어 줘요' },
      { who: '친구', t: '이거 다른 애들한테 말해도 돼?', hit: false, tag: 'gossip', why: '친구들에게 퍼뜨리지 않고 믿을 어른에게 알려요' },
    ],
    life: { e: 5.5, m: 4.5, h: 3.8 }, gap: { e: 1.8, m: 1.5, h: 1.3 },
    title: '힘이 되는 말 보내기',
    intro: '도윤이에게 건넬 말들이 떠올라요. 힘이 되는 말만 사라지기 전에 눌러 보내요. 상처가 되는 말을 누르거나 좋은 말을 놓치면 하트가 줄어요.',
    say: '힘이 되는 말만 눌러 보내요',
    key: {
      title: '도윤이에게 닿은 말',
      points: [
        { i: '걱정 전하기', t: '"걱정돼", "끝까지 들을게"처럼 솔직하게 말해요' },
        { i: '깎아내리지 않기', t: '유난, 관심 끌기라고 넘기지 않아요', miss: 'judge' },
        { i: '말 막지 않기', t: '가볍게 넘기거나 말을 막지 않고 들어 줘요', miss: 'cut' },
        { i: '퍼뜨리지 않기', t: '친구들 말고 믿을 어른에게 알려요', miss: 'gossip' },
      ],
    },
    next: '함께 걸어가기',
  });
}

const LIFE_DC = {
  bg: '#f0fdf4', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
  meters: [{ id: 'open', label: '마음의 문', color: '#22c55e' }, { id: 'link', label: '어른과 잇기', color: '#0ea5e9' }, { id: 'me', label: '나 돌보기', color: '#f59e0b' }],
  nodes: {
    n1: { who: '도윤', c: '#22c55e', item: 'sad', next: 'n2', text: '쉬는 시간, 도윤이가 "그냥 다 귀찮아. 아무것도 하기 싫어"라고 해요.',
      choices: [
        { t: '옆에 앉아 "무슨 일 있었어? 천천히 말해도 돼" 하고 끝까지 듣는다', tag: 'good', fx: { open: 15 }, res: '도윤이가 조금씩 이야기를 꺼냈어요.', why: '해결보다 먼저 끝까지 들어 주는 것이 마음의 문을 열어요.' },
        { t: '"힘내! 다 잘될 거야"라고 하고 놀러 간다', tag: 'mid', fx: { open: -5 }, res: '도윤이가 "응" 하고 말을 멈췄어요.', why: '응원도 좋지만 먼저 들어 줘요.' },
        { t: '"너만 힘든 거 아니야"라고 한다', tag: 'bad', fx: { open: -15 }, res: '도윤이가 고개를 돌렸어요.', why: '힘듦을 비교하면 마음을 닫게 돼요.' },
      ] },
    n2: { who: '도윤', c: '#22c55e', item: 'sad', next: 'n3', text: { e: '도윤이가 "사라지고 싶은 생각이 들어. 이건 비밀이야"라고 해요.', m: '도윤이가 "요즘 사라지고 싶다는 생각이 자꾸 들어. 아무한테도 말하지 마"라고 해요.' },
      choices: [
        { t: '"말해 줘서 고마워. 이건 혼자 지킬 수 없는 비밀이야. 같이 선생님께 가자"라고 한다', tag: 'good', fx: { link: 15, open: 10 }, res: '도윤이가 망설이다 고개를 끄덕였어요.', why: '목숨과 관련된 비밀은 지키지 않고 믿을 어른에게 알려요.' },
        { t: '"알았어, 비밀 지킬게"라고 약속한다', tag: 'bad', fx: { link: -15 }, res: '나 혼자 무거운 비밀을 안게 됐어요.', why: '혼자 지키는 비밀은 도윤이도 나도 지키지 못해요.' },
        { t: '"그런 생각 하지 마!"라고 소리친다', tag: 'mid', fx: { open: -10 }, res: '도윤이가 "농담이었어"라며 말을 거뒀어요.', why: '놀라도 차분하게, 들어 주는 것이 먼저예요.' },
      ] },
    n3: { who: '상담 선생님', c: '#0ea5e9', next: 'n4', text: 'Wee클래스 앞에서 도윤이가 "그냥 갈래"라며 멈춰요.',
      choices: [
        { t: '"내가 같이 들어갈게. 처음엔 내가 먼저 말해도 돼"라고 한다', tag: 'good', fx: { link: 15, open: 5 }, res: '상담 선생님이 따뜻하게 맞아 주셨어요.', why: '함께 가 주는 것이 첫걸음을 쉽게 해요.' },
        { t: '"그럼 다음에 가자"라고 돌아선다', tag: 'mid', fx: { link: -10 }, res: '도윤이는 다시 혼자가 됐어요.', why: '망설일 때 곁에 있어 주면 들어갈 수 있어요.' },
        { t: '도윤이를 두고 혼자 들어가 다 말한다', tag: 'mid', fx: { open: -5, link: 5 }, res: '선생님은 알게 됐지만 도윤이는 서운했어요.', why: '알리는 것은 맞아요. 가능하면 함께 가요.' },
      ] },
    n4: { who: '도윤', c: '#22c55e', item: 'phone', next: 'n5', text: { e: '밤에 도윤이 문자가 와요. "오늘 너무 힘들어. 다들 안녕"', m: '밤 11시, 도윤이 메시지가 와요. "오늘 정말 끝내고 싶어. 다들 안녕"' },
      choices: [
        { t: { e: '바로 엄마 아빠를 깨워 알리고, 위험하면 112나 119에 전화한다', m: '바로 보호자를 깨워 알리고, 위험하면 112나 119, 이야기할 곳은 109를 알려 준다' }, tag: 'good', fx: { link: 15, me: 5 }, res: '어른들이 도윤이에게 바로 닿았어요.', why: '지금 위험하면 혼자 고민하지 말고 바로 어른과 112, 119에 알려요.' },
        { t: '"내일 얘기하자, 잘 자"라고 답한다', tag: 'bad', fx: { link: -15 }, res: '밤새 마음이 불안했어요.', why: '작별 같은 메시지는 내일로 미루지 않아요.' },
        { t: '혼자서 밤새 메시지로 달랜다', tag: 'mid', fx: { me: -10, link: -5 }, res: '나도 지치고, 어른은 아무도 몰랐어요.', why: '내가 혼자 감당할 일이 아니에요. 어른이 함께해야 해요.' },
      ] },
    n5: { who: '나', c: '#f59e0b', next: null, text: '며칠 뒤, 나도 자꾸 도윤이 생각에 잠을 못 자요.',
      choices: [
        { t: '상담 선생님께 내 마음도 이야기하고, 잘 자고 잘 먹으며 나를 돌본다', tag: 'good', fx: { me: 15 }, res: '마음이 한결 가벼워졌어요.', why: '돕는 사람도 도움을 받아야 오래 곁에 있을 수 있어요.' },
        { t: '도윤이 일은 이제 다 내 책임이라고 생각한다', tag: 'mid', fx: { me: -10 }, res: '마음이 점점 무거워졌어요.', why: '도윤이를 지키는 일은 어른들과 함께 나눠요.' },
        { t: '아무에게도 말하지 않고 참는다', tag: 'bad', fx: { me: -15 }, res: '나까지 지쳐 버렸어요.', why: '내 마음도 소중해요. 1388이나 상담 선생님께 이야기해요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '마음 잇는 사람', text: '듣고, 어른에게 잇고, 나도 돌봤어요.' },
    { min: 58, grade: 'A', title: '든든한 친구', text: '대부분 잘 이어 줬어요. 망설인 장면을 다시 봐요.' },
    { min: 40, grade: 'B', title: '혼자 애쓴 친구', text: '혼자 감당하려 했던 장면이 있어요.' },
    { min: 0, grade: 'C', title: '다시 듣기', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '끝까지 듣기', t: '해결보다 먼저 들어 줘요' },
    { i: '어른과 함께', t: '목숨과 관련된 비밀은 알리고, 지금 위험하면 112·119' },
    { i: '나 돌보기', t: '돕는 나도 이야기할 곳이 필요해요' },
  ],
};

// ---- 잇기 라운드에 덧붙인 상황 카드 (방법·장소는 다루지 않아요) ----
// 근거: 보건복지부·한국생명존중희망재단 자살예방 생명지킴이(보고 듣고 말하기) 교육, 109 안내(정책브리핑).
const LIFE_LINK_CASES = [
  { id: 'l1', tag: '밤 11시, SNS', q: '다른 반 친구가 "다들 고마웠어. 안녕"이라는 글과 함께 아끼던 물건 사진을 올렸어요.', opts: [
    { t: '바로 보호자나 어른에게 알리고, 지금 위험해 보이면 112나 119에 신고해요', ok: true, why: '작별 인사 같은 글과 물건 정리는 위험 신호일 수 있어요. 밤이어도 기다리지 말고 어른과 112, 119에 알려요.' },
    { t: '내일 학교에서 물어봐요', why: '지금 위험할 수 있는 신호는 미루지 않아요.' },
    { t: '"관종이냐" 댓글을 달아요', why: '가볍게 넘기거나 놀리면 친구를 더 아프게 해요.' },
  ] },
  { id: 'l2', tag: '방과 후', q: '상담 선생님이 출장 중이라 Wee클래스 문이 닫혀 있어요.', opts: [
    { t: '담임, 보건 선생님 같은 다른 어른에게 알리거나 109, 1388에 함께 연락해요', ok: true, why: '한 곳이 닫혀 있어도 다른 어른과 창구가 있어요. 109는 24시간이고 문자로도 상담을 시작할 수 있어요.' },
    { t: '선생님이 오실 때까지 며칠 기다려요', why: '걱정되는 신호가 있으면 기다리지 말고 다른 어른을 찾아요.' },
    { t: '둘이서 해결해 보자고 해요', why: '친구의 안전은 어른과 함께 지켜야 해요.' },
  ] },
  { id: 'l3', tag: '다음 날', q: '도윤이가 "선생님한테 말했지? 배신자"라며 화를 내요.', opts: [
    { t: '"너를 지키고 싶었어. 앞으로도 네 곁에 있을게"라고 말해요', ok: true, why: '화가 나는 것도 당연해요. 지키고 싶었던 마음을 솔직히 말하고 곁을 떠나지 않아요.' },
    { t: '"그럼 다시는 말 안 할게" 하고 멀어져요', why: '친구가 힘든 지금, 곁에 있어 주는 게 중요해요.' },
    { t: '"네가 이상한 말을 하니까 그렇지"라고 따져요', why: '탓하는 말은 상처를 키워요.' },
  ] },
  { id: 'l4', tag: '단톡방', q: '반 단톡방에 "도윤이 상담실 갔다며? 무슨 일?" 하는 말이 돌아요.', opts: [
    { t: '"아무 일 아니야, 그 얘기는 하지 말자"며 퍼뜨리지 않아요', ok: true, why: '친구의 힘든 이야기는 소문거리가 아니에요. 아는 것은 도와줄 어른에게만 말해요.' },
    { t: '내가 아는 이야기를 자세히 풀어 줘요', why: '소문은 친구를 더 외롭고 힘들게 해요.' },
    { t: '도윤이 사진에 웃는 이모티콘을 달아요', why: '놀림이 될 수 있어요.' },
  ] },
  { id: 'l5', tag: '나의 마음', q: '도윤이 이야기를 들어 준 뒤로 나도 잠이 안 오고 마음이 무거워요.', opts: [
    { t: '나도 상담 선생님이나 보호자에게 이야기하고 도움을 받아요', ok: true, why: '힘든 친구를 도운 사람도 지칠 수 있어요. 나를 돌보는 것도 친구를 돕는 일이에요.' },
    { t: '친구를 도왔으니 내 마음은 참아요', why: '참기만 하면 나도 지쳐요. 나도 도움을 받아도 돼요.' },
    { t: '다시는 친구 고민을 듣지 않기로 해요', why: '혼자 짊어지지 말고 어른과 나누면 계속 곁에 있을 수 있어요.' },
  ] },
];

// ---- 6라운드: 곁에 있어 주기 (때 맞추기). 인물과 학교는 모두 가상이고, 방법·장소는 다루지 않아요 ----
function lifeStay(el, done, ctx) {
  const CHAT = { id: 'chat', t: '반 단톡방에 알리기', why: '도와주려는 마음이어도 단톡방에 알리면 소문이 나요. 믿을 어른에게만 알려요' };
  const ALONE = { id: 'alone', t: '둘이서만 해결해 보기', why: '친구를 아끼는 마음은 고마워요. 그래도 혼자 해결하지 않아요. 어른이 함께해야 해요' };
  const WAIT = { id: 'wait', t: '"내일 말하지 뭐" 미루기', why: '걱정되는 신호는 미루지 않아요. 그날 바로 어른에게 이어요' };
  const TOGETHER = { id: 'together', t: '같이 상담 선생님께 가기', why: '먼저 도윤이와 함께 믿을 어른에게 가요' };
  timeRush(el, done, ctx, {
    cls: 'tm-life', pop: '곁에 있어요!',
    rounds: [
      { tag: 'notice', who: '쉬는 시간, 교실', q: '요즘 도윤이가 말이 줄었어요. 오늘은 "그냥 다 귀찮아"라고 해요. 쉬는 시간이 끝나기 전에 다가가요.',
        sec: { e: 19.5, m: 16, h: 14 },
        segs: [{ id: 'rest', a: 0, b: .4, t: '쉬는 시간', tone: 'go' }, { id: 'talk', a: .4, b: .8, t: '도윤 이야기', tone: 'go' }, { id: 'bell', a: .8, b: 1, t: '수업 종', tone: 'calm' }],
        acts: [
          { id: 'sit', t: '도윤이 옆에 앉기', why: '먼저 곁에 가서 앉아요' },
          { id: 'ask', t: '"걱정돼. 무슨 일 있어?" 묻기', why: '옆에 앉은 다음, 본 것과 걱정을 솔직하게 말해요' },
          { id: 'listen', t: '판단하지 않고 끝까지 듣기', why: '먼저 다가가 묻고, 도윤이가 말을 꺼내면 끝까지 들어요' },
          { id: 'joke', t: '"또 귀찮병이야?" 농담으로 넘기기', why: '농담으로 넘기면 다시 말하기 어려워요. 웃음보다 먼저 물어봐 줘요' },
          { id: 'cheer', t: '"힘내!" 한마디만 하고 가기', why: '"힘내"도 따뜻한 말이지만, 한마디만 하고 가면 도윤이는 혼자 남아요' },
        ],
        steps: [
          { act: 'sit', seg: ['rest'], ok: '도윤이 곁에 앉았어요', when: '쉬는 시간이 끝나기 전에 다가가요' },
          { act: 'ask', seg: ['rest'], ok: '도윤이가 천천히 고개를 들었어요', when: '쉬는 시간이 끝나기 전에 물어봐요' },
          { act: 'listen', seg: ['talk'], ok: '도윤이가 마음을 조금씩 꺼냈어요', when: { e: '도윤이가 말을 꺼낼 때까지 기다려 줘요', m: '도윤이가 말을 꺼낼 때까지 재촉하지 않고 기다려 줘요' } },
        ],
        late: '수업 종이 울렸어요. 다음 쉬는 시간에 다시 곁에 가 봐요. 늦어도 괜찮아요' },
      { tag: 'secret', who: '점심시간, 운동장 벤치', q: { e: '도윤이가 "나 같은 건 없어도 아무도 모를 거야"라고 해요. 그러고는 "이거 비밀이야"라고 해요.', m: '도윤이가 "내가 없어져도 아무도 모를 거야"라고 해요. 그러고는 "아무한테도 말하지 마"라고 해요.' },
        sec: { e: 17, m: 14, h: 12 },
        segs: [{ id: 'talk', a: 0, b: .5, t: '이야기 중', tone: 'go' }, { id: 'keep', a: .5, b: 1, t: '비밀 부탁', tone: 'go' }],
        acts: [
          { id: 'ask', t: { e: '"말해 줘서 고마워. 많이 힘들어?"', m: '"혹시 사라지고 싶다는 생각까지 들어?"' }, why: '걱정되는 말을 들으면 먼저 다정하고 솔직하게 물어봐요' },
          { id: 'nokeep', t: '"그 약속은 못 해. 같이 선생님께 가자"', why: '도윤이가 비밀을 부탁하면 그때 다정하게 말해요' },
          { id: 'promise', t: '"응, 비밀 지킬게" 약속하기', why: '마음은 이해해요. 하지만 안전이 걸린 비밀은 혼자 지킬 수 없어요' },
          { id: 'away', t: '무서워서 다른 얘기로 돌리기', why: '무서운 게 당연해요. 그래도 말을 돌리지 말고 들어 줘요. 그다음 어른과 함께해요' },
          CHAT,
        ],
        steps: [
          { act: 'ask', seg: ['talk'], ok: { e: '도윤이가 "응, 많이 힘들어"라고 털어놓았어요', m: '물어본다고 그런 생각이 생기지 않아요. 도윤이가 털어놓았어요' }, when: '도윤이가 이야기할 때 바로 물어봐요' },
          { act: 'nokeep', seg: ['keep'], ok: '도윤이가 망설이다 고개를 끄덕였어요', when: '도윤이가 비밀을 부탁할 때 말해요' },
        ],
        late: '점심시간이 끝났어요. 지금이라도 믿을 어른에게 알리면 돼요' },
      { lv: 'e', tag: 'adult', who: '방과 후, 같은 날', q: '오늘 안에 도윤이를 믿을 어른에게 이어 주고, 걱정되는 내 마음도 돌봐요.',
        sec: { e: 16 },
        segs: [{ id: 'school', a: 0, b: .5, t: '방과 후', tone: 'go' }, { id: 'eve', a: .5, b: .85, t: '저녁, 집', tone: 'go' }, { id: 'next', a: .85, b: 1, t: '다음 날', tone: 'stop' }],
        acts: [
          TOGETHER,
          { id: 'me', t: '보호자에게 내 걱정도 이야기하기', why: '먼저 도윤이를 어른에게 이어 주고, 집에 가서 내 마음도 이야기해요' },
          { id: 'hold', t: '내 걱정은 혼자 꾹 참기', why: '들어 준 나도 마음이 무거울 수 있어요. 나도 도움을 받아도 괜찮아요' },
          ALONE, WAIT,
        ],
        steps: [
          { act: 'together', seg: ['school'], ok: '선생님이 도윤이와 보호자에게 이어 주신대요', when: '학교에 있을 때 바로 함께 가요' },
          { act: 'me', seg: ['eve'], ok: '내 마음도 한결 가벼워졌어요', when: '집에 가서 보호자에게 이야기해요' },
        ],
        late: '하루가 지났어요. 걱정되는 신호는 그날 바로 어른에게 이어요' },
      { lv: 'mh', tag: 'adult', who: '방과 후, 같은 날', q: '오늘 안에 도윤이를 믿을 어른에게 잇고, 밤에도 이야기할 곳을 알려 주고, 내 마음도 돌봐요.',
        sec: { m: 16, h: 14 },
        segs: [{ id: 'school', a: 0, b: .4, t: '방과 후', tone: 'go' }, { id: 'eve', a: .4, b: .8, t: '저녁', tone: 'go' }, { id: 'next', a: .8, b: 1, t: '다음 날', tone: 'stop' }],
        acts: [
          TOGETHER,
          { id: 'tel', t: '"109는 24시간이야" 알려 주기', why: '먼저 학교에서 믿을 어른에게 이어요. 저녁에 109를 알려 줘요' },
          { id: 'me', t: '보호자에게 내 걱정도 이야기하기', why: '도윤이를 어른에게 잇고 나서, 저녁에 내 마음도 이야기해요' },
          ALONE, WAIT, CHAT,
        ],
        steps: [
          { act: 'together', seg: ['school'], ok: '상담 선생님이 담임 선생님, 보호자와 함께 돕기로 했어요', when: '학교에 있을 때 바로 함께 가요' },
          { act: 'tel', seg: ['eve'], ok: '109는 24시간, 문자도 돼요. 도윤이가 번호를 저장했어요', when: '저녁이 되면 알려 줘요' },
          { act: 'me', seg: ['eve'], ok: '나도 도움을 받아도 괜찮아요. 마음이 가벼워졌어요', when: '저녁에 집에서 이야기해요' },
        ],
        late: '하루가 지났어요. 걱정되는 신호는 그날 바로 어른에게 이어요' },
    ],
    title: '곁에 있어 주기',
    intro: { e: '시간이 천천히 흘러가요. 표시가 초록 칸에 있을 때 도윤이 곁에서 할 일을 순서대로 눌러요. 틀리면 하트가 줄어요.', m: '시간 막대 위 표시가 천천히 움직여요. 초록 칸일 때 도윤이 곁에서 할 일을 순서대로 눌러요(숫자 키도 돼요). 틀리거나 때를 놓치면 하트가 줄어요.' },
    say: '서두르지 않아도 돼요. 알맞은 때에 눌러요',
    key: {
      title: '곁에 있어 주는 순서',
      points: [
        { i: '다가가기', t: '곁에 앉아 "걱정돼" 묻고, 끝까지 들어요', miss: 'notice' },
        { i: '비밀 대신', t: '솔직하게 묻고, 안전이 걸린 비밀은 약속하지 않아요', miss: 'secret' },
        { i: '그날 바로', t: '담임·상담·보건 선생님, 보호자에게 함께 가요. 지금 위험하면 112', miss: 'adult' },
        { i: '109', t: '자살예방 상담전화, 24시간. 문자도 109로 보낼 수 있어요', lv: 'mh' },
        { i: '나도 돌보기', t: '걱정되는 내 마음도 어른에게 이야기해도 돼요' },
      ],
    },
    next: '결정의 순간으로',
  });
}
