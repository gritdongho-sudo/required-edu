// 생명존중(자살예방)관: 마음 별자리 밤. 꺼진 별자리 네 개(보기, 듣기, 말하기, 나 돌보기)를 다시 밝히는 4스테이지예요. 넷을 다 통과해야 배지예요.
// 근거: 한국생명존중희망재단 자살예방 생명지킴이 「보고듣고말하기 2.0」(중학생용, 고등학생용)의 보기(말·행동·상황 신호), 듣기(직접 묻고 경청), 말하기(안전 확인 뒤 도움 연결).
// 방법, 수단, 장소, 계획은 어떤 형태로도 다루지 않아요(틀린 답으로도). 신호 알아채기, 들어 주기, 어른과 상담 창구로 잇기, 나 돌보기만 다뤄요. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'life', title: '마음 신호 잇기', topic: '생명존중 (자살예방)', color: '#22c55e', cs: '#15803d', mark: '잇',
  genre: '마음 별자리 밤: 4스테이지 10라운드 (보기, 듣기, 말하기, 나 돌보기)',
  summary: '꺼진 마음 별자리 네 개를 다시 밝혀요. 신호 별 잇기, 기다려 듣기, 도움 지도 만들기, 나 돌보기 계획표까지.',
  concept: { e: '오늘 밤 나는 꺼진 마음 별자리를 다시 밝히는 별지기예요', m: '오늘 밤 나는 꺼진 마음 별자리를 다시 밝히는 별지기예요' },
  story: {
    e: '친구 도윤이가 요즘 말이 줄었어요. 밤하늘의 마음 별자리 네 개도 꺼져 있어요. 보기, 듣기, 말하기, 나 돌보기 별자리를 하나씩 다시 밝히면 배지를 받아요.',
    m: '친구 도윤이가 요즘 힘들어 보여요. 밤하늘의 마음 별자리 네 개도 꺼져 있어요. 신호를 보고, 끝까지 듣고, 믿을 어른에게 말하고, 나도 돌보는 별자리를 하나씩 다시 밝히면 배지를 받아요.',
    h: '친구 도윤이가 요즘 힘들어 보여요. 밤하늘의 마음 별자리 네 개도 꺼져 있어요. 생명지킴이의 보기, 듣기, 말하기에 나 돌보기를 더한 네 별자리를 하나씩 다시 밝히면 배지를 받아요.',
  },
  go: '첫째 별자리로',
  questPass: 0.6,
  // 스테이지 장면 그림. 그림 파일을 쓰려면 quest 항목에 img: 'img/life/q1.jpg' 처럼 넣어요 (없으면 아래 SVG).
  questArt: id => lfqArt(id),
  quest: [
    { id: 'q1', tag: '보기', day: '첫째 별자리', art: 'q1', title: '보기 별자리: 마음 신호', what: '신호 별을 이어 별자리를 밝히고, 도윤이 자리에서 신호를 찾아요',
      story: { e: '첫째 별자리는 "보기"예요. 도윤이의 말과 행동, 요즘 겪는 일 속에 숨은 마음 신호를 찾아 별을 이어요.', m: '첫째 별자리는 "보기"예요. 도윤이의 말, 행동, 요즘 겪는 일 속에서 마음이 보내는 신호를 찾아 별을 이어요.' },
      clear: '보기 별자리가 다시 빛나요! 신호를 알아챘으니 이제 도윤이 이야기를 들으러 가요.',
      cards: [
        { t: '마음 신호 세 갈래', b: { e: '말("나는 쓸모없어"), 행동(아끼던 물건 나눠 주기, 잠과 밥이 달라짐), 생활의 큰 변화(따돌림, 이별, 전학)를 살펴요.', m: '말("사라지고 싶다", "나는 쓸모없어"), 행동(아끼던 물건 나눠 주기, 잠과 식사의 변화, 혼자 지내기), 상황(따돌림, 이별, 큰 실패)으로 신호가 나타나요.' } },
        { t: '신호는 낙인이 아니에요', b: '신호 하나로 친구를 판단하지 않아요. 평소와 다른 모습이 이어지는지 관심을 갖고, 걱정되면 다가가 물어봐요.' },
      ], rounds: ['stars', 'hunt'] },
    { id: 'q2', tag: '듣기', day: '둘째 별자리', art: 'q2', title: '듣기 별자리: 운동장 벤치', what: '말을 끊지 않고 기다려 듣고, 대답을 고르고, 힘이 되는 말을 보내요',
      story: '둘째 별자리는 "듣기"예요. 점심시간, 도윤이가 벤치에 혼자 앉아 있어요. 서두르지 말고 도윤이의 속도에 맞춰 들어요.',
      clear: '듣기 별자리가 다시 빛나요! 도윤이가 마음을 꺼냈어요. 이제 믿을 어른에게 함께 가요.',
      cards: [
        { t: '끝까지 듣기', b: '말을 막거나 충고부터 하지 않아요. "그랬구나" 하고 친구의 속도에 맞춰 기다려요. 내 이야기는 나중에 해요.' },
        { t: '솔직하게 묻기', b: { e: '걱정되면 "많이 힘들어?" 하고 다정하게 물어봐요. 그리고 "선생님께 같이 가자"고 말해요.', m: '걱정될 때는 차분하게 "혹시 죽고 싶다는 생각까지 해?" 하고 직접 물어봐도 돼요. 물어본다고 그런 생각이 생기거나 커지지 않아요.' } },
      ], rounds: ['wait', 'listen', 'pop'] },
    { id: 'q3', tag: '말하기', day: '셋째 별자리', art: 'q3', title: '말하기 별자리: 도움 지도', what: '도움 지도를 만들고, 도윤이와 함께 어른에게 가고, 그날 할 일을 때맞춰 해요',
      story: { e: '셋째 별자리는 "말하기"예요. 도윤이를 도와줄 어른과 전화번호를 지도에 이어요. 그리고 도윤이와 함께 선생님께 가요.', m: '셋째 별자리는 "말하기"예요. 도움 지도에 믿을 어른과 상담 창구를 잇고, 도윤이와 함께 어른에게 가요. 비밀 부탁을 받아도 혼자 지키지 않아요.' },
      clear: '말하기 별자리가 다시 빛나요! 도윤이 곁에 이제 어른들이 함께 있어요. 마지막으로 내 마음을 돌봐요.',
      cards: [
        { t: '혼자 지키지 않는 비밀', b: '목숨과 안전이 걸린 비밀은 "비밀로 해 줘"라고 해도 약속하지 않아요. 친구들에게 퍼뜨리지 않고, 믿을 어른에게 함께 가요.' },
        { t: '도움 창구', b: { e: '지금 위험하면 112, 119. 마음이 힘들 때는 109(24시간), 1388. 학교에서는 담임·상담 선생님께 가요.', m: '지금 위험하면 112, 119. 자살예방 상담전화 109(24시간, 문자도 109), 청소년상담 1388, 학교 Wee클래스가 있어요.' } },
      ], rounds: ['map', 'link', 'stay'] },
    { id: 'q4', tag: '돌보기', day: '넷째 별자리', art: 'q4', title: '나 돌보기 별자리: 내 마음 배터리', what: '지친 내 마음을 채우는 계획표를 짜고, 도윤이와의 일주일을 결정해요',
      story: '넷째 별자리는 "나 돌보기"예요. 도윤이를 도운 뒤로 내 마음도 무거워졌어요. 도운 친구도 힘들 수 있어요. 내 마음 배터리를 다시 채워요.',
      clear: '네 별자리가 모두 다시 빛나요! 보고, 듣고, 말하고, 나도 돌보는 사람이 되었어요.',
      cards: [
        { t: '도운 나도 소중해요', b: '힘든 이야기를 들은 나도 마음이 무거울 수 있어요. 보호자나 상담 선생님께 내 마음도 이야기해요. 1388에 이야기해도 돼요.' },
        { t: '나를 돌보는 습관', b: '잘 자고, 잘 먹고, 몸을 움직이고, 믿는 사람과 이야기해요. 친구를 지키는 일은 어른들과 함께 나눠요.' },
      ], rounds: ['care', 'decide'] },
  ],
  badge: '마음 잇는 사람',
  help: ['109', '1388', 'wee', '112'],
  cards: [
    { t: '마음 신호', b: { e: '"사라지고 싶다"는 말은 마음이 보내는 신호예요. 아끼던 물건을 나눠 주거나 작별 같은 인사를 하는 것도 신호예요. 잘 못 자고 못 먹거나, 혼자만 지내려 할 때도 살펴봐요.', m: '"사라지고 싶다"는 말, 물건 나눠 주기, 작별 같은 인사, 잠과 식사의 변화, 혼자 지내기는 마음이 보내는 신호예요.' } },
    { t: '끝까지 듣기', b: '판단하거나 말을 막지 말고 끝까지 들어요. 걱정되면 솔직하게 "많이 힘들어?" 하고 물어봐도 돼요.' },
    { t: '혼자 지키지 않는 비밀', b: '목숨과 관련된 비밀은 "비밀로 해 줘"라고 해도 믿을 어른에게 알려요. 친구들에게 퍼뜨리지는 않아요.' },
    { t: '도움 창구', b: { e: '지금 위험하면 112, 119. 이야기할 곳은 109(24시간), 1388, 학교에서는 담임·상담 선생님이에요.', m: '지금 위험하면 112, 119. 자살예방상담 109(24시간), 청소년상담 1388, 학교 Wee클래스가 있어요.' } },
  ],
  stages: [
    { id: 'stars', label: '신호 별 잇기', title: '보기 별자리: 신호 별 잇기', what: '밤하늘의 별 가운데 마음 신호 별만 골라 이어요. 말, 행동, 상황 별자리를 차례로 밝혀요. 시간 제한은 없어요.',
      run(el, done, ctx) { lifeStars(el, done, ctx); } },
    { id: 'hunt', label: '자리 돋보기', title: '도윤이 자리 돋보기', what: '도윤이 자리에서 마음 신호를 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { lifeHunt(el, done, ctx); } },
    { id: 'wait', label: '기다려 듣기', title: '듣기 별자리: 기다려 듣기', what: '도윤이가 말하는 동안은 기다리고, 말이 멈추면 마음을 받아 주는 대답을 눌러요.',
      run(el, done, ctx) { lifeWait(el, done, ctx); } },
    { id: 'listen', label: '벤치 대화', title: '운동장 벤치에서', what: '도윤이 말을 듣고 내 대답을 골라요. 마음의 문이 얼마나 열리는지 봐요.',
      run(el, done, ctx) { lifeListen(el, done, ctx); } },
    { id: 'pop', label: '힘 되는 말', title: '힘이 되는 말 보내기', what: '떠오르는 말 가운데 힘이 되는 말만 눌러 보내요. 상처 주는 말을 누르면 하트가 줄어요.',
      run(el, done, ctx) { lifePop(el, done, ctx); } },
    { id: 'map', label: '도움 지도', title: '말하기 별자리: 도움 지도 만들기', what: '도움 카드를 골라 알맞은 자리에 놓아 나만의 도움 지도를 완성해요.',
      run(el, done, ctx) { lifeMap(el, done, ctx); } },
    { id: 'link', label: '함께 가기', title: '함께 가는 복도', what: '도윤이와 함께 복도를 걸으며 도움을 줄 어른이 있는 문을 골라요.',
      run(el, done, ctx) { lifeLink(el, done, ctx); } },
    { id: 'stay', label: '곁에 있기', title: '곁에 있어 주기', what: '시간이 천천히 흘러가요. 알맞은 때에 도윤이 곁에서 할 일을 순서대로 눌러요.',
      run(el, done, ctx) { lifeStay(el, done, ctx); } },
    { id: 'care', label: '마음 배터리', title: '나 돌보기 별자리: 내 마음 배터리', what: '나를 돌보는 일은 알맞은 때에 계획표에 넣고, 무거운 짐은 내려놓아요.',
      run(el, done, ctx) { lifeCare(el, done, ctx); } },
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
    { say: lv() === 'e' ? '요즘은 밤에 잠도 안 오고… 다 너무 힘들어.' : '요즘은 밤에 잠도 안 오고… 그냥 다 끝내고 싶다는 생각이 들어.', ask: '걱정되는 말을 들었어요. 나는?', o: [
      lv() === 'e'
        ? { t: '말해 줘서 고마워. 많이 힘들어? 선생님께 같이 가자', ok: true, why: '걱정될 때는 다정하게 물어보고, 혼자 두지 않고 함께 어른에게 가요' }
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
      note: `점수 ${score} / ${turns.length} · 마음의 문 ${Math.round(door / turns.length * 100)}%`, next: '다음 라운드로',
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
    next: '듣기 별자리 마치기',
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
    next: '말하기 별자리 마치기',
  });
}

// ==== 4스테이지(마음 별자리 밤)에 새로 넣은 라운드: 신호 별 잇기, 기다려 듣기, 도움 지도, 내 마음 배터리 ====
// 모두 시간 압박 없이 차분하게 해요(기다려 듣기만 부드러운 타이밍). 방법, 수단, 장소, 계획은 다루지 않아요.
const LFQ_STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.5l-5.8 3.3 1.5-6.4L2.8 9.1l6.5-.6z"/></svg>';

const LFQ_IC = {
  now: '<svg viewBox="0 0 24 24"><path d="M6 18v-6a6 6 0 0 1 12 0v6z" fill="#f87171" stroke="#1f1b4d" stroke-width="2"/><rect x="4" y="18" width="16" height="3" rx="1" fill="#1f1b4d"/><path d="M12 2v2M3 7l1.6 1M21 7l-1.6 1" stroke="#1f1b4d" stroke-width="2" stroke-linecap="round"/></svg>',
  class: '<svg viewBox="0 0 24 24"><path d="M3 10l9-6 9 6" fill="#f97316" stroke="#1f1b4d" stroke-width="2" stroke-linejoin="round"/><rect x="5" y="10" width="14" height="10" fill="#fde68a" stroke="#1f1b4d" stroke-width="2"/><rect x="10" y="14" width="4" height="6" fill="#fff" stroke="#1f1b4d" stroke-width="1.5"/></svg>',
  wee: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="12" rx="4" fill="#bbf7d0" stroke="#1f1b4d" stroke-width="2"/><path d="M8 17l-2 4 5-4" fill="#bbf7d0" stroke="#1f1b4d" stroke-width="2" stroke-linejoin="round"/><path d="M12 14s-4-2.4-4-5a2 2 0 0 1 4-.6A2 2 0 0 1 16 9c0 2.6-4 5-4 5z" fill="#f472b6"/></svg>',
  home: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7" fill="#0ea5e9" stroke="#1f1b4d" stroke-width="2" stroke-linejoin="round"/><rect x="6" y="11" width="12" height="9" fill="#bfdbfe" stroke="#1f1b4d" stroke-width="2"/><rect x="10" y="14" width="4" height="6" fill="#fff" stroke="#1f1b4d" stroke-width="1.5"/></svg>',
  night: '<svg viewBox="0 0 24 24"><path d="M15 3a9 9 0 1 0 6 13A7.5 7.5 0 0 1 15 3z" fill="#fde047" stroke="#1f1b4d" stroke-width="2"/><rect x="5" y="9" width="6" height="10" rx="1.5" fill="#1f1b4d"/><rect x="6.2" y="10.5" width="3.6" height="6" fill="#7dd3fc"/></svg>',
  me: '<svg viewBox="0 0 24 24"><path d="M4 5h16v10H10l-4 4v-4H4z" fill="#fde68a" stroke="#1f1b4d" stroke-width="2" stroke-linejoin="round"/><path d="M8 9h8M8 12h5" stroke="#1f1b4d" stroke-width="1.8" stroke-linecap="round"/></svg>',
};

// 선택해 둔 카드를 칸에 놓는 공통 손놀림: 카드를 누르고 칸을 누르거나, 카드를 끌어 칸에 놓아요(끌기는 dragTo 가 있을 때만).
function lfqPick(root, cardSel, onPick) {
  root.querySelectorAll(cardSel).forEach(b => {
    b.onclick = () => { if (b.disabled) return; root.querySelectorAll(cardSel).forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); onPick(b); };
  });
}

// ---- 1. 보기: 신호 별 잇기 ----
function lifeStars(el, done, ctx) {
  const E = lv() === 'e';
  const groups = [
    { id: 'word', n: '말 별자리', ask: '말로 보내는 신호', c: '#fde047' },
    { id: 'act', n: '행동 별자리', ask: '행동으로 보내는 신호', c: '#6ee7b7' },
    { id: 'life', n: E ? '큰 변화 별자리' : '상황 별자리', ask: E ? '생활의 큰 변화(힘든 일)' : '요즘 겪는 힘든 일(상황 신호)', c: '#93c5fd' },
  ];
  const stars = shuffle(pickLv([
    { g: 'word', t: '"나는 쓸모없는 사람이야"', why: '나를 깎아내리는 말이 잦아지면 마음 신호예요' },
    { g: 'word', t: '"나 같은 건 없어도 아무도 몰라"', lv: 'e', why: '내가 없어도 된다는 말은 꼭 마음을 물어봐야 할 신호예요' },
    { g: 'word', t: '"그냥 사라지고 싶다"', lv: 'mh', why: '"사라지고 싶다"는 말은 장난으로 넘기지 않아요' },
    { g: 'word', t: '"그동안 고마웠어, 다들 안녕"', lv: 'mh', why: '작별 인사 같은 말은 바로 믿을 어른에게 알릴 신호예요' },
    { g: 'act', t: '아끼던 물건을 친구들에게 나눠 줘요', why: '아끼던 물건을 갑자기 나눠 주면 마음을 물어봐요' },
    { g: 'act', t: '잠을 못 자고 밥을 거의 안 먹어요', why: '잠과 식사가 크게 달라지는 것도 신호예요' },
    { g: 'act', t: '좋아하던 축구도 그만두고 혼자 지내요', lv: 'mh', why: '좋아하던 일을 그만두고 혼자 지내려 하면 살펴봐요' },
    { g: 'life', t: '친한 친구들에게 따돌림을 당해요', why: '따돌림처럼 힘든 일을 겪는 친구에게 더 관심을 가져요' },
    { g: 'life', t: '아끼던 반려견과 이별했어요', why: '소중한 것을 잃은 뒤에는 마음이 많이 힘들 수 있어요' },
    { g: 'life', t: '부모님이 따로 살게 됐어요', lv: 'mh', why: '가족에게 큰 변화가 생기면 마음이 흔들릴 수 있어요' },
    { g: null, t: '주말에 친구와 자전거 타기로 했어요', why: '즐거운 약속을 잡고 있어요' },
    { g: null, t: '시험 망쳤다며 떡볶이 먹자고 해요', why: '속상해도 친구와 함께 풀고 있어요' },
    { g: null, t: '새로 배운 노래를 흥얼거려요', why: '즐거운 일을 즐기고 있어요' },
    { g: null, t: '동아리 발표를 열심히 준비해요', lv: 'mh', why: '힘들어도 하고 싶은 일을 하고 있어요' },
  ]));
  const need = gid => stars.filter(s => s.g === gid).length;
  const max = stars.filter(s => s.g).length;
  let gi = 0, found = 0, miss = 0; const wrong = [], hard = new Set();
  const cons = g => { const n = need(g.id), pts = n === 2 ? [[10, 30], [50, 10]] : [[8, 32], [30, 10], [54, 26]];
    return `<svg viewBox="0 0 62 40" aria-hidden="true"><polyline points="${pts.map(p => p.join(',')).join(' ')}" class="lfq-cl"/>${pts.map((p, k) => `<circle cx="${p[0]}" cy="${p[1]}" r="5" class="lfq-cs" data-k="${k}"/>`).join('')}</svg>`; };
  const F = elFrame(el, `<div class="el-fit lfq-stars">
      <div class="lfq-cons">${groups.map((g, k) => `<div class="lfq-con${k === 0 ? ' now' : ''}" data-g="${g.id}" style="--gc:${g.c}">${cons(g)}<b>${esc(g.n)}</b></div>`).join('')}</div>
      <div class="lfq-sky" role="group" aria-label="밤하늘의 별">${stars.map((s, k) => `<button class="lfq-star" data-k="${k}"><i>${LFQ_STAR}</i><span>${esc(s.t)}</span></button>`).join('')}</div>
    </div>`, `<span class="el-chip">이은 별 <b id="lfn">0</b> / ${max}</span>`);
  const ask = () => F.say(`${groups[gi].n}: ${groups[gi].ask} 별 ${need(groups[gi].id)}개를 찾아 이어요`);
  ask();
  el.querySelectorAll('.lfq-star').forEach(b => b.onclick = () => {
    if (b.disabled || gi >= groups.length) return;
    const s = stars[+b.dataset.k], g = groups[gi];
    if (s.g === g.id) {
      b.disabled = true; b.classList.add('lit'); b.style.setProperty('--gc', g.c); buzz(true);
      const box = el.querySelector(`.lfq-con[data-g="${g.id}"]`), on = box.querySelectorAll('.lfq-cs.on').length;
      box.querySelector(`.lfq-cs[data-k="${on}"]`).classList.add('on');
      found++; el.querySelector('#lfn').textContent = found;
      if (on + 1 >= need(g.id)) {
        box.classList.remove('now'); box.classList.add('lit'); gi++;
        if (gi < groups.length) { el.querySelector(`.lfq-con[data-g="${groups[gi].id}"]`).classList.add('now'); F.say(`${g.n}가 빛나요! ${s.why}`, true); later(el, 1600, () => { if (gi < groups.length) ask(); }); }
        else { F.say(`세 별자리가 모두 빛나요! ${s.why}`, true); later(el, 1400, end); }
      } else F.say(s.why, true);
    } else if (s.g) {
      miss++; wrong.push('grp-' + g.id); hard.add(g.id); buzz(false);
      b.classList.remove('nudge'); void b.offsetWidth; b.classList.add('nudge');
      F.say(`그것도 마음 신호예요. 하지만 지금은 ${g.ask} 별을 찾아요. 이 별은 뒤에서 이어요`, false);
    } else {
      miss++; wrong.push('decoy'); hard.add(g.id); buzz(false);
      b.disabled = true; b.classList.add('dim');
      F.say(`${s.why}. 마음 신호 별이 아니에요`, false);
    }
  });
  const end = () => {
    F.say('');
    const score = Math.max(0, max - miss);
    keyCard(F, {
      title: '보기: 마음 신호 별자리',
      points: [
        { i: '말', t: E ? '"나는 쓸모없어" 같은 말을 흘려듣지 않아요' : '"사라지고 싶다", 작별 같은 인사를 가볍게 넘기지 않아요', miss: hard.has('word') },
        { i: '행동', t: '물건 나눠 주기, 잠과 밥의 변화, 혼자 지내기를 살펴요', miss: hard.has('act') },
        { i: E ? '큰 변화' : '상황', t: '따돌림, 이별처럼 힘든 일을 겪는 친구에게 더 관심을 가져요', miss: hard.has('life') },
        { i: '판단 대신', t: '신호 하나로 단정하지 않고, 걱정되면 다가가 물어봐요' },
      ],
      note: `점수 ${score} / ${max} · 잘못 이은 별 ${miss}개`, next: '다음 라운드로',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
}

// ---- 2. 듣기: 기다려 듣기 (말이 끝날 때까지 기다렸다가 받아 주기) ----
function lifeWait(el, done, ctx) {
  const lines = pickLv([
    { s: '요즘… 그냥 좀 피곤해.', good: '그랬구나. 요즘 많이 지쳤구나', bad: { t: '피곤하면 일찍 자면 되지', tag: 'fix', why: '해결책부터 말하면 이야기가 멈춰요. 먼저 마음을 받아 줘요' } },
    { s: '집에서도 학교에서도 내 자리가 없는 것 같아.', good: '그렇게 느꼈구나. 조금 더 이야기해 줄래?', bad: { t: '에이, 네가 생각이 너무 많은 거야', tag: 'judge', why: '느낌을 틀렸다고 하면 마음을 닫아요. 그대로 받아 줘요' } },
    { s: '친구들이랑 같이 있어도 혼자인 것 같아.', good: '혼자인 것 같아서 많이 외로웠겠다', bad: { t: '나도 그래! 나는 어제 말이야…', tag: 'me', why: '내 이야기는 나중에 해요. 지금은 도윤이 차례예요' } },
    { s: '밤에 잠이 안 와서 계속 생각만 해.', good: '밤마다 그랬으면 정말 힘들었겠다', bad: { t: '휴대폰 좀 그만 봐', tag: 'fix', why: '충고보다 먼저, 힘들었던 마음을 들어 줘요' }, lv: 'mh' },
    { s: '이런 얘기 해도 되나 모르겠다.', good: '응, 천천히 말해도 돼. 다 들을게', bad: { t: '빨리 말해, 쉬는 시간 끝나', tag: 'rush', why: '재촉하면 말하기 어려워요. 친구의 속도를 기다려 줘요' } },
    { s: '나 같은 건 없어도 아무도 모를 것 같아.', good: '그런 생각까지 들 만큼 힘들었구나', bad: { t: '그런 소리 하지 마!', tag: 'cut', why: '말을 막으면 다시 꺼내기 어려워요. 놀라도 차분하게 받아 줘요' }, lv: 'mh' },
    { s: '말하고 나니까 조금 낫다.', good: '말해 줘서 고마워. 선생님께도 같이 가 보자', bad: { t: '그럼 이제 괜찮은 거지? 다행이다', tag: 'end', why: '조금 나아져도 혼자 두지 않아요. 믿을 어른에게 함께 가요' } },
  ]);
  const speakMs = { e: 2600, m: 2300, h: 2000 }[lv()] || 2300, pauseMs = { e: 6000, m: 5000, h: 4200 }[lv()] || 5000;
  let i = 0, phase = 'idle', tok = 0, cutThis = false, score = 0, ear = 0; const wrong = [], tags = new Set();
  const F = elFrame(el, `<div class="el-fit lfq-wait">
      <div class="lfq-wsky" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
      <div class="lfq-wfr"><div class="lfq-wp">${person('#22c55e', 'sad')}<b>도윤</b></div><p class="lfq-wb" id="wb">…</p></div>
      <div class="lfq-wme"><div class="lfq-wp">${person('#3b82f6')}<b>나</b></div>
        <div class="lfq-ear"><span>마음 귀</span><i><b id="er"></b></i></div></div>
      <div class="lfq-wch" id="wc" role="group" aria-label="내 대답"><button class="lfq-wa" data-a="0"></button><button class="lfq-wa" data-a="1"></button></div>
    </div>`, elDots(lines.length));
  const wb = el.querySelector('#wb'), wc = el.querySelector('#wc'), btns = [...wc.querySelectorAll('.lfq-wa')], er = el.querySelector('#er');
  let opts = [];
  const setEar = () => er.style.transform = `scaleX(${ear / lines.length})`;
  setEar();
  const speak = () => {
    if (i >= lines.length) return end();
    const L = lines[i], me = ++tok, words = L.s.split(' ');
    phase = 'speak'; cutThis = false;
    opts = shuffle([{ t: L.good, ok: true }, Object.assign({ ok: false }, L.bad)]);
    btns.forEach((b, k) => { b.textContent = opts[k].t; b.className = 'lfq-wa'; b.disabled = false; });
    wc.classList.add('wait'); wc.classList.remove('go'); wb.classList.remove('cut', 'done');
    F.say('도윤이가 말하고 있어요. 끝날 때까지 기다려요');
    let k = 0;
    const step = () => {
      if (me !== tok) return;
      k++; wb.textContent = words.slice(0, k).join(' ') + (k < words.length ? ' …' : '');
      if (k < words.length) later(el, speakMs / words.length, step); else later(el, 350, () => { if (me === tok) pause(me); });
    };
    wb.textContent = '…'; later(el, 500, step);
  };
  const pause = me => {
    phase = 'pause'; wc.classList.remove('wait'); wc.classList.add('go'); wb.classList.add('done');
    F.say('말이 멈췄어요. 이제 마음을 받아 주는 대답을 눌러요');
    later(el, pauseMs, () => { if (me === tok && phase === 'pause') late(); });
  };
  btns.forEach((b, k) => b.onclick = () => {
    if (phase === 'speak') {
      if (!cutThis) { cutThis = true; wrong.push('cut-in'); tags.add('cut-in'); }
      buzz(false); wb.classList.remove('cut'); void wb.offsetWidth; wb.classList.add('cut');
      F.say('도윤이 말이 아직 끝나지 않았어요. 끊지 말고 기다려 줘요', false);
      return;
    }
    if (phase !== 'pause') return;
    phase = 'answer'; tok++;
    const o = opts[k];
    btns.forEach(x => { x.disabled = true; if (x !== b) x.classList.add('off'); });
    b.classList.add(o.ok ? 'right' : 'miss'); buzz(o.ok);
    if (o.ok && !cutThis) { score++; ear++; } else if (o.ok) ear += .5; else { wrong.push(o.tag); tags.add(o.tag); }
    setEar(); elFill(F, i + 1);
    F.say(o.ok ? (cutThis ? '좋은 대답이에요. 다음엔 말이 끝날 때까지 기다려요' : '도윤이가 조금 더 이야기를 꺼내요') : o.why, o.ok && !cutThis);
    i++; later(el, 1700, speak);
  });
  const late = () => {
    phase = 'answer'; tok++; wrong.push('late'); tags.add('late');
    btns.forEach(x => { x.disabled = true; x.classList.add('off'); });
    F.say('도윤이가 "…듣고 있어?" 하고 물어요. 말이 멈추면 "그랬구나" 하고 받아 줘요', false);
    elFill(F, i + 1); i++; later(el, 1900, speak);
  };
  const end = () => {
    wc.hidden = true; wb.textContent = '…들어 줘서 고마워'; F.say('');
    keyCard(F, {
      title: '듣기: 기다리고, 받아 주기',
      points: [
        { i: '기다리기', t: '친구 말이 끝날 때까지 끊지 않고, 재촉하지 않아요', miss: tags.has('cut-in') || tags.has('rush') || tags.has('late') },
        { i: '받아 주기', t: '"그랬구나" 하고 느낌을 그대로 받아 줘요', miss: tags.has('judge') || tags.has('cut') },
        { i: '충고는 나중에', t: '해결책이나 내 이야기보다 친구 이야기를 먼저 들어요', miss: tags.has('fix') || tags.has('me') },
        { i: '함께 가기', t: '들은 뒤에는 혼자 두지 않고 믿을 어른에게 함께 가요', miss: tags.has('end') },
      ],
      note: `점수 ${score} / ${lines.length} · 마음 귀 ${Math.round(ear / lines.length * 100)}%`, next: '다음 라운드로',
    }, () => done({ score, max: lines.length, wrong, skipEnd: true }));
  };
  startPad(F, '기다려 듣기', '도윤이가 말하는 동안은 기다려요. 말이 멈추면 마음을 받아 주는 대답을 눌러요. 서두르지 않아도 돼요.', speak);
}

// ---- 3. 말하기: 나의 도움 지도 ----
function lifeMap(el, done, ctx) {
  const E = lv() === 'e';
  const T = {
    t112: { n: '112 · 119', s: '긴급 신고' },
    t109: { n: '109', s: E ? '자살예방 상담전화, 24시간' : '자살예방 상담전화, 24시간, 문자도 109' },
    t1388: { n: '1388', s: '청소년상담, 24시간' },
    tHr: { n: '담임 선생님', s: '우리 반 선생님' },
    tWee: { n: E ? '상담 선생님' : 'Wee클래스', s: E ? '학교 상담실' : '학교 상담 선생님' },
    tPar: { n: '보호자', s: '엄마, 아빠, 함께 사는 어른' },
    dChat: { n: '반 단톡방', s: '친구들 모두', bad: '모두에게 알리면 소문이 나요. 친구 이야기는 믿을 어른에게만 해요' },
    dNone: { n: '아무에게도 안 말하기', s: '나만 알고 있기', bad: '혼자 알고 있으면 도윤이를 도울 어른이 아무도 몰라요' },
    dAnon: { n: '익명 게시판', s: '모르는 사람들', bad: '모르는 사람들의 댓글보다 믿을 어른과 상담 창구가 먼저예요', lv: 'mh' },
  };
  const slots = pickLv([
    { id: 'now', ic: 'now', w: '지금 당장 위험해 보일 때', acc: ['t112'], hint: '지금 위험하면 바로 긴급 신고예요' },
    { id: 'class', ic: 'class', w: '학교, 우리 반 교실에서', acc: ['tHr'], hint: '교실에서는 우리 반 선생님께 함께 가요' },
    { id: 'wee', ic: 'wee', w: '학교 상담실 문 앞에서', acc: ['tWee'], hint: '상담실에는 상담 선생님이 계세요' },
    { id: 'home', ic: 'home', w: '집에 돌아와서', acc: ['tPar'], hint: '집에서는 함께 사는 어른에게 알려요' },
    { id: 'night', ic: 'night', w: '밤늦게, 이야기할 곳이 필요할 때', acc: ['t109', 't1388'], hint: '밤에도 24시간 받는 전화가 있어요' },
    { id: 'me', ic: 'me', w: '친구 일로 나도 고민될 때', acc: ['t1388', 't109'], hint: '청소년 고민을 24시간 들어 주는 전화가 있어요', lv: 'mh' },
  ]);
  const toks = shuffle(Object.keys(T).filter(k => !T[k].lv || T[k].lv.includes(lv())).filter(k => T[k].bad || slots.some(s => s.acc.includes(k))));
  let sel = null, filled = 0, miss = 0; const wrong = [], missSlot = new Set(); let decoyHit = false;
  const F = elFrame(el, `<div class="el-fit lfq-map">
      <div class="lfq-mgrid" style="--n:${slots.length}">${slots.map(s => `<button class="lfq-slot" data-s="${s.id}"><i aria-hidden="true">${LFQ_IC[s.ic]}</i><span class="lfq-sw">${esc(s.w)}</span><span class="lfq-sv">빈자리</span></button>`).join('')}</div>
      <div class="lfq-tray" role="group" aria-label="도움 카드">${toks.map(k => `<button class="lfq-tok${T[k].bad ? ' dec' : ''}" data-t="${k}" aria-pressed="false"><b>${esc(T[k].n)}</b><small>${esc(T[k].s)}</small></button>`).join('')}</div>
    </div>`, elDots(slots.length));
  F.say('아래 도움 카드를 고르고, 알맞은 자리를 눌러 놓아요');
  const place = (tb, sb) => {
    const k = tb.dataset.t, t = T[k], s = slots.find(x => x.id === sb.dataset.s);
    if (sb.classList.contains('ok') || tb.disabled) return;
    if (t.bad) {
      miss++; decoyHit = true; wrong.push('decoy-' + k); buzz(false);
      tb.disabled = true; tb.classList.add('gone'); tb.classList.remove('sel'); sel = null;
      F.say(t.bad, false); return;
    }
    if (!s.acc.includes(k)) {
      miss++; missSlot.add(s.id); wrong.push('slot-' + s.id); buzz(false);
      sb.classList.remove('nudge'); void sb.offsetWidth; sb.classList.add('nudge');
      F.say(`${t.n}은(는) 다른 자리에 더 잘 맞아요. ${s.hint}`, false); return;
    }
    sb.classList.add('ok'); sb.querySelector('.lfq-sv').textContent = t.n; sb.setAttribute('aria-label', `${s.w}: ${t.n}`);
    tb.disabled = true; tb.classList.add('used'); tb.classList.remove('sel'); sel = null;
    filled++; elFill(F, filled); buzz(true);
    F.say(`${s.w}, ${t.n}. 지도에 별이 하나 켜졌어요`, true);
    if (filled >= slots.length) { el.querySelectorAll('.lfq-tok:not(:disabled)').forEach(b => { b.disabled = true; }); later(el, 1300, end); }
  };
  lfqPick(el, '.lfq-tok', b => { sel = b; F.say(`${T[b.dataset.t].n} 카드를 골랐어요. 놓을 자리를 눌러요`); });
  el.querySelectorAll('.lfq-slot').forEach(sb => sb.onclick = () => {
    if (sb.classList.contains('ok')) return;
    if (!sel) { F.say('아래 도움 카드를 먼저 골라요'); return; }
    place(sel, sb);
  });
  if (typeof dragTo === 'function') el.querySelectorAll('.lfq-tok').forEach(tb => dragTo(tb, '.lfq-slot', sb => { if (!tb.disabled) place(tb, sb); }));
  const end = () => {
    F.say('');
    const score = Math.max(0, slots.length - miss);
    keyCard(F, {
      title: '말하기: 나의 도움 지도',
      points: pickLv([
        { i: '지금 위험하면', t: '기다리지 말고 바로 112, 119에 알려요', miss: missSlot.has('now') },
        { i: '학교에서', t: E ? '담임 선생님, 상담 선생님께 함께 가요' : '담임 선생님, Wee클래스 상담 선생님께 함께 가요', miss: missSlot.has('class') || missSlot.has('wee') },
        { i: '집에서', t: '보호자에게 바로 알려요', miss: missSlot.has('home') },
        { i: '밤에도', t: E ? '109와 1388은 24시간 전화를 받아요' : '109는 24시간, 문자도 109. 1388도 24시간이에요', miss: missSlot.has('night') || missSlot.has('me') },
        { i: '퍼뜨리지 않기', t: '단톡방이나 게시판이 아니라 믿을 어른에게만 알려요', miss: decoyHit },
      ]),
      note: `점수 ${score} / ${slots.length} · 잘못 놓은 카드 ${miss}장`, next: '다음 라운드로',
    }, () => done({ score, max: slots.length, wrong, skipEnd: true }));
  };
}

// ---- 4. 나 돌보기: 내 마음 배터리 계획표 ----
function lifeCare(el, done, ctx) {
  const times = [{ id: 'after', n: '방과 후' }, { id: 'eve', n: '저녁' }, { id: 'night', n: '잠들기 전' }, { id: 'morn', n: '내일 아침' }];
  const cards = shuffle(pickLv([
    { id: 'tch', t: '상담 선생님께 내 마음도 이야기하기', acc: ['after'], hint: '상담 선생님은 학교에 있을 때 만나요' },
    { id: 'par', t: '보호자에게 오늘 있었던 일 이야기하기', acc: ['eve', 'night'], hint: '집에 돌아온 저녁에 이야기해요' },
    { id: 'walk', t: '좋아하는 운동이나 산책으로 몸 풀기', acc: ['after', 'eve'], hint: '해가 있을 때 몸을 움직여요', lv: 'mh' },
    { id: 'sleep', t: '휴대폰을 내려놓고 일찍 잠자리에 들기', acc: ['night'], hint: '잠들기 전에 휴대폰을 내려놓아요' },
    { id: 'eat', t: '아침밥 챙겨 먹고 친구들과 인사하기', acc: ['morn'], hint: '아침을 든든히 시작해요' },
    { id: 'wait', t: '밤새 도윤이 메시지를 기다리며 깨어 있기', bad: '이제 선생님과 보호자가 도윤이 곁에 있어요. 나는 푹 자도 괜찮아요' },
    { id: 'all', t: '도윤이 일은 다 내 책임이라고 생각하기', bad: '도윤이를 지키는 일은 어른들과 함께 나눠요. 다 내 책임이 아니에요', lv: 'mh' },
    { id: 'hold', t: '내 걱정은 아무에게도 말하지 않고 꾹 참기', bad: '참기만 하면 나도 지쳐요. 도운 나도 도움을 받아도 돼요' },
  ]));
  const max = cards.length;
  let sel = null, left = max, score = 0, bat = 20; const wrong = [], tries = {}; let badErr = false, goodErr = false;
  const F = elFrame(el, `<div class="el-fit lfq-care">
      <div class="lfq-plan">${times.map(t => `<button class="lfq-tslot" data-s="${t.id}"><b>${esc(t.n)}</b><span class="lfq-tl"></span></button>`).join('')}
        <button class="lfq-drop" data-s="drop"><b>짐 내려놓기</b><small>나를 지치게 하는 생각과 행동</small><span class="lfq-tl"></span></button></div>
      <div class="lfq-side"><div class="lfq-bat" role="img" aria-label="내 마음 배터리 ${bat}%"><i id="bt"></i><em id="bp">${bat}%</em></div><p>내 마음 배터리</p></div>
      <div class="lfq-ctray" role="group" aria-label="할 일 카드">${cards.map(c => `<button class="lfq-cc" data-c="${c.id}" aria-pressed="false">${esc(c.t)}</button>`).join('')}</div>
    </div>`, `<span class="el-chip">남은 카드 <b id="cl">${max}</b></span>`);
  const bt = el.querySelector('#bt'), bp = el.querySelector('#bp');
  const setBat = () => { bt.style.transform = `scaleY(${bat / 100})`; bp.textContent = bat + '%'; el.querySelector('.lfq-bat').setAttribute('aria-label', `내 마음 배터리 ${bat}%`); el.querySelector('.lfq-bat').classList.toggle('full', bat >= 80); };
  setBat();
  F.say('카드를 골라, 나를 돌보는 일은 알맞은 때에 넣고 무거운 짐은 내려놓아요');
  const resolve = (cb, c, slot, first) => {
    cb.disabled = true; cb.classList.remove('sel'); cb.classList.add('used'); sel = null;
    const box = el.querySelector(`[data-s="${slot}"] .lfq-tl`); box.insertAdjacentHTML('beforeend', `<i>${esc(c.t)}</i>`);
    if (first) { score++; bat = Math.min(100, bat + Math.round(80 / max)); } else bat = Math.min(100, bat + 4);
    setBat(); left--; el.querySelector('#cl').textContent = left;
    if (left <= 0) later(el, 1400, end);
  };
  const place = (cb, sb) => {
    if (cb.disabled) return;
    const c = cards.find(x => x.id === cb.dataset.c), slot = sb.dataset.s, first = !tries[c.id];
    tries[c.id] = (tries[c.id] || 0) + 1;
    if (c.bad) {
      if (slot === 'drop') { buzz(true); F.say(`내려놓았어요. ${c.bad}`, true); resolve(cb, c, 'drop', first); }
      else { buzz(false); badErr = true; wrong.push('bad-' + c.id); F.say(`이건 나를 지치게 하는 짐이에요. ${c.bad}. 내려놓기 상자로 옮겼어요`, false); resolve(cb, c, 'drop', false); }
      return;
    }
    if (slot === 'drop') { buzz(false); goodErr = true; if (first) wrong.push('drop-' + c.id); F.say('이건 나를 돌보는 일이에요. 계획표에 넣어요', false); return; }
    if (!c.acc.includes(slot)) { buzz(false); goodErr = true; if (first) wrong.push('time-' + c.id); sb.classList.remove('nudge'); void sb.offsetWidth; sb.classList.add('nudge'); F.say(`좋은 일이에요. 다만 ${c.hint}`, false); return; }
    buzz(true); F.say(first ? '배터리가 차올라요!' : '이제 알맞은 때에 넣었어요', first); resolve(cb, c, slot, first);
  };
  lfqPick(el, '.lfq-cc', b => { sel = b; F.say('넣을 때를 누르거나, 짐이면 내려놓기를 눌러요'); });
  el.querySelectorAll('.lfq-tslot, .lfq-drop').forEach(sb => sb.onclick = () => { if (!sel) { F.say('아래 카드를 먼저 골라요'); return; } place(sel, sb); });
  if (typeof dragTo === 'function') el.querySelectorAll('.lfq-cc').forEach(cb => dragTo(cb, '.lfq-tslot, .lfq-drop', sb => place(cb, sb)));
  const end = () => {
    F.say('');
    keyCard(F, {
      title: '나 돌보기: 내 마음 배터리',
      points: [
        { i: '이야기하기', t: '보호자, 상담 선생님께 내 마음도 이야기해요. 1388에 이야기해도 돼요' },
        { i: '몸 돌보기', t: '잘 자고, 잘 먹고, 몸을 움직여요', miss: goodErr },
        { i: '짐 내려놓기', t: '친구를 지키는 일은 어른들과 함께 나눠요. 다 내 책임이 아니에요', miss: badErr },
        { i: '도운 나도', t: '도운 친구도 힘들 수 있어요. 지치면 언제든 도움을 받아도 돼요' },
      ],
      note: `점수 ${score} / ${max} · 내 마음 배터리 ${bat}%`, next: '다음 라운드로',
    }, () => done({ score, max, wrong, skipEnd: true }));
  };
}

// ---- 스테이지 장면 그림 (밤하늘 별자리) ----
function lfqArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const dots = [[20, 18], [62, 40], [104, 12], [150, 30], [196, 14], [238, 44], [290, 20], [304, 64], [12, 70], [130, 60]];
  const sky = `<rect width="320" height="180" fill="#1e1b4b"/><rect width="320" height="180" fill="#312e81" opacity=".45"/>${dots.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#e0e7ff"/>`).join('')}`;
  const star = (x, y, r = 5, c = '#fde047') => `<path transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10l2.6 6.3 6.9.5-5.3 4.4 1.7 6.7L0 4.3l-5.9 3.6 1.7-6.7-5.3-4.4 6.9-.5z" fill="${c}" stroke="${K}" stroke-width="2"/>`;
  const con = (pts, c = '#fde047') => `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="1 0" opacity=".9"/>${pts.map(([x, y]) => star(x, y, 6, c)).join('')}`;
  const label = (x, y, t) => `<rect x="${x - 34}" y="${y - 14}" width="68" height="22" rx="11" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="${x}" y="${y + 2}" text-anchor="middle" font-family="Jua" font-size="12" fill="${K}">${t}</text>`;
  const wrap = (inner, lab) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${lab}">${sky}${inner}</svg>`;
  const hill = c => `<path d="M0 150 Q80 122 160 140 T320 132 V180 H0z" fill="${c}" stroke="${K}" stroke-width="3"/>`;
  if (id === 'q1') return wrap(`${con([[150, 30], [184, 22], [214, 38], [190, 56], [154, 52], [150, 30]])}<circle cx="182" cy="40" r="7" fill="#fde047" stroke="${K}" stroke-width="2"/>
    ${hill('#166534')}${P('#3b82f6', '', 60, 92, .62)}${P('#22c55e', 'sad', 100, 96, .58)}
    <path d="M82 110 l40 -40" stroke="#fde68a" stroke-width="2" stroke-dasharray="4 4"/>${label(262, 150, '보기')}`, '언덕 위 두 친구가 밤하늘의 눈 모양 별자리를 올려다봐요. 마음 신호를 알아채는 보기 별자리예요');
  if (id === 'q2') return wrap(`${con([[226, 26], [250, 18], [272, 30], [270, 54], [250, 66]], '#6ee7b7')}
    ${hill('#15803d')}<rect x="70" y="118" width="120" height="12" rx="3" fill="#a16207" stroke="${K}" stroke-width="2.5"/><path d="M80 130v18M180 130v18" stroke="${K}" stroke-width="4"/>
    ${P('#3b82f6', '', 82, 70, .6)}${P('#22c55e', 'sad', 134, 70, .6)}
    <rect x="150" y="40" width="56" height="24" rx="12" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="178" y="57" text-anchor="middle" font-family="Jua" font-size="13" fill="${K}">…</text>
    ${label(270, 150, '듣기')}`, '별빛 아래 벤치에 두 친구가 나란히 앉아 있어요. 한 친구가 천천히 말하고, 다른 친구는 기다리며 들어요. 듣기 별자리예요');
  if (id === 'q3') return wrap(`${hill('#14532d')}
    <rect x="28" y="88" width="66" height="50" fill="#fde68a" stroke="${K}" stroke-width="3"/><path d="M22 90 L61 66 L100 90z" fill="#f97316" stroke="${K}" stroke-width="3"/><rect x="52" y="112" width="16" height="26" fill="#fff" stroke="${K}" stroke-width="2"/><text x="61" y="104" text-anchor="middle" font-family="Jua" font-size="10" fill="${K}">학교</text>
    <rect x="220" y="100" width="48" height="38" fill="#bfdbfe" stroke="${K}" stroke-width="3"/><path d="M214 102 L244 80 L274 102z" fill="#0ea5e9" stroke="${K}" stroke-width="3"/><text x="244" y="124" text-anchor="middle" font-family="Jua" font-size="10" fill="${K}">우리 집</text>
    <rect x="140" y="96" width="34" height="44" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><text x="157" y="122" text-anchor="middle" font-family="Jua" font-size="13" fill="#15803d">109</text>
    ${con([[61, 56], [157, 76], [244, 64]], '#93c5fd')}${P('#3b82f6', '', 108, 106, .42)}${P('#22c55e', '', 184, 106, .42)}${label(282, 30, '말하기')}`, '학교, 상담 전화, 우리 집이 별빛 선으로 이어진 도움 지도예요. 두 친구가 함께 걸어가요. 말하기 별자리예요');
  return wrap(`<rect x="40" y="40" width="130" height="100" rx="6" fill="#fef3c7" stroke="${K}" stroke-width="3"/><path d="M105 40v100M40 90h130" stroke="${K}" stroke-width="3"/>
    ${con([[86, 64], [96, 56], [105, 64], [114, 56], [124, 64], [105, 84], [86, 64]], '#f9a8d4')}
    <rect x="200" y="70" width="40" height="66" rx="6" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="212" y="62" width="16" height="8" rx="2" fill="${K}"/><rect x="206" y="96" width="28" height="34" rx="3" fill="#22c55e"/>
    <path d="M0 150h320v30H0z" fill="#3730a3" stroke="${K}" stroke-width="3"/>${P('#3b82f6', '', 250, 86, .6)}${label(108, 160, '나 돌보기')}`, '창문 너머 하트 별자리가 빛나고, 마음 배터리가 초록색으로 차올라요. 나 돌보기 별자리예요');
}
