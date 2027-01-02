// 학교폭력 예방관: 나는 우리 반 또래 지킴이(온도계 담당). 한 학기 네 스테이지(알아채기·멈추기·돕기·회복)를 지나요. 넷을 다 통과해야 배지예요.
// 반 온도계(ctx.state.temp)가 네 스테이지 내내 이어져요. 모든 인물과 학교는 가상입니다.
// 근거: 학교폭력예방 및 대책에 관한 법률 제2조(정의), 제13조의2(학교의 장의 자체해결), 제12조(심의위원회, 교육지원청), 117 학교폭력 신고센터.
HALLS.push({
  id: 'violence', title: '우리 반 온도계', topic: '학교폭력 예방', color: '#ff7a59', cs: '#c2410c', mark: '온',
  genre: '또래 지킴이 온도계: 4스테이지 10라운드 (알아채기, 멈추기, 돕기, 회복)',
  summary: '한 학기 동안 우리 반 온도계를 맡아요. 3월에 괴롭힘을 알아채고, 체육대회에서 멈추고, 단톡방 일을 돕고 알리고, 학기 말에 관계를 되돌려요.',
  concept: { e: '나는 5학년 2반 또래 지킴이, 우리 반 온도계 담당이에요', m: '나는 2학년 3반 또래 지킴이, 우리 반 온도계 담당이에요', h: '나는 2학년 3반 또래 지킴이, 우리 반 온도계 담당이에요' },
  story: {
    e: '3월 새 학기부터 7월 학기 말까지, 반 친구들 사이의 온도를 지켜요. 전학 온 지호가 우리 반에 왔어요. 스테이지 네 개를 모두 통과하면 온도계에 눈금 스티커 네 장이 붙고 배지를 받아요.',
    m: '3월 새 학기부터 7월 학기 말까지, 반의 갈등 온도를 지켜요. 전학 온 지호가 우리 반에 왔어요. 스테이지 네 개를 모두 통과하면 온도계에 눈금 스티커 네 장이 붙고 배지를 받아요.',
    h: '3월 새 학기부터 7월 학기 말까지, 반의 갈등 온도를 지켜요. 전학 온 지호가 우리 반에 왔어요. 스테이지 네 개를 모두 통과하면 배지를 받아요. 학교가 사안을 다루는 절차도 조금 살펴봐요.',
  },
  go: '스테이지 1 시작',
  questPass: 0.6,
  questArt: id => vqArt(id),
  quest: [
    { id: 'q1', tag: '알아채기', day: '3월', art: 'q1', title: '새 학기, 반 온도 재기', what: '괴롭힘의 흔적을 찾고, 어떤 학교폭력인지 이름을 붙여요',
      story: { e: '또래 지킴이가 되어 반 온도계를 받았어요. 전학 온 지호 자리 둘레가 어쩐지 차가워요. 먼저 무엇이 학교폭력인지 알아채요.', m: '또래 지킴이로 뽑혀 반 온도계를 받았어요. 전학 온 지호 자리 둘레가 어쩐지 이상해요. 무엇이 학교폭력인지 알아채는 눈부터 길러요.' },
      clear: '첫 눈금 스티커! 때리지 않아도, 말과 따돌림과 단톡방도 학교폭력이라는 걸 알아챘어요.',
      cards: [
        { t: '학교폭력이란?', b: { e: '학교 안이든 밖이든 학생에게 몸, 마음, 물건의 피해를 주는 행동이에요. 때리기뿐 아니라 놀리는 말, 따돌림, 억지 심부름, 단톡방 놀림도 들어가요.', m: '학교 안팎에서 학생에게 몸, 마음, 재산의 피해를 주는 행동이에요. 폭행, 모욕, 따돌림, 사이버 따돌림, 돈을 뜯는 것(공갈), 강제 심부름도 법에 적힌 학교폭력이에요.' } },
        { t: '"장난이었어"라는 말', b: '장난인지는 받는 사람이 정해요. 상대가 싫어하거나 힘들어하면 장난이 아니에요. 여러 번이 아니어도 학교폭력이 될 수 있어요.' },
      ], rounds: ['hunt', 'sort'] },
    { id: 'q2', tag: '멈추기', day: '5월', art: 'q2', title: '체육대회 날', what: '뜨거워지는 곳을 식히고, 상처 주는 말을 막고, 그 순간 알맞게 움직여요',
      story: '체육대회 날, 반 온도가 오르락내리락해요. 운동장 곳곳에서 일이 생겨요. 구경꾼이 아니라 멈추게 하는 사람이 되어 봐요.',
      clear: '두 번째 눈금 스티커! 나를 지키면서 괴롭힘을 멈추는 방법을 익혔어요.',
      cards: [
        { t: '구경꾼이 바꾼다', b: '웃음, 좋아요, 침묵은 괴롭히는 쪽에 힘이 돼요. "그만하자" 한마디, 당한 친구 곁에 있기, 어른에게 알리기가 분위기를 바꿔요.' },
        { t: '나를 지키며 돕기', b: '몸싸움에는 끼어들지 말고 바로 어른을 불러요. 말로 놀릴 땐 웃지 않고 "그만하자". 혼자 어려우면 다른 친구와 함께 움직여요.' },
      ], rounds: ['map', 'class', 'moment'] },
    { id: 'q3', tag: '돕기', day: '6월', art: 'q3', title: { e: '저녁 8시 단톡방', m: '밤 10시 단톡방' }, what: '증거를 남기고, 친구에게 힘이 되는 말을 보내고, 117에 알려요',
      story: { e: '저녁 8시, 반 단톡방에 지호 사진이 올라왔어요. 증거를 남기고, 지호에게 힘이 되는 말을 보내고, 어른에게 알려요.', m: '밤 10시, 반 단톡방에 지호 사진이 올라왔어요. 증거를 남기고, 지호에게 힘이 되는 말을 보내고, 117에 알리는 것까지 해 봐요.' },
      clear: '세 번째 눈금 스티커! 증거, 곁에 서기, 알리기를 모두 해냈어요.',
      cards: [
        { t: '사이버폭력', b: '단톡방 놀림, 사진이나 짤 퍼뜨리기, 일부러 초대하고 내보내기, 저격 글도 폭력이에요. 화면 밖이라 더 빨리, 더 멀리 퍼져요.' },
        { t: '증거와 신고', b: '날짜와 이름이 보이게 캡처하고, 언제, 어디서, 누가, 무엇을 했는지 적어요. 117 전화나 문자 #0117, 담임 선생님, Wee클래스에 알려요.' },
      ], rounds: ['chat', 'dm', 'call'] },
    { id: 'q4', tag: '회복', day: '7월', art: 'q4', title: '학기 말, 다시 웃는 교실', what: '진짜 사과를 가려내고, 신고 뒤 일주일의 선택을 정해요',
      story: '학기 말이 다가와요. 괴롭힘이 멈춘 뒤에도 할 일이 남았어요. 진짜 사과와 다시 안전한 교실을 함께 만들어요.',
      clear: '네 번째 눈금 스티커! 알아채기부터 회복까지, 한 학기 온도를 지켜 냈어요.',
      cards: [
        { t: '진짜 사과', b: '무엇을 잘못했는지 분명히 말하고, 상대 마음을 알아주고, 피해를 되돌리고, 다시 하지 않겠다고 약속해요. 사과를 받을지는 피해 친구가 정해요.' },
        { t: { e: '어른과 함께 마무리', m: '어른과 함께 마무리', h: '학교의 절차' }, b: { e: '학생끼리 몰래 없던 일로 하지 않아요. 선생님과 함께 마무리하고, 피해 친구가 다시 안전하게 지내는지 살펴요.', m: '학생끼리 몰래 합의하지 않아요. 선생님과 학교가 함께 사안을 살피고, 피해 친구의 안전과 마음을 가장 먼저 챙겨요.', h: '피해 학생과 보호자가 심의위원회를 원하지 않고, 네 조건(2주 이상 치료 진단서 없음, 재산 피해 없거나 바로 복구 또는 복구 약속, 계속된 일 아님, 신고에 대한 보복 아님)에 모두 맞는 가벼운 사안만 학교장이 스스로 해결할 수 있어요. 그 밖에는 교육지원청 학교폭력대책심의위원회가 다뤄요.' } },
      ], rounds: ['mend', 'decide'] },
  ],
  badge: '온도 지킴이',
  help: ['117', '1388', 'wee', '112'],
  cards: [
    { t: '학교폭력이란?', b: { e: '학교 안이든 밖이든 학생에게 몸, 마음, 물건의 피해를 주는 행동이에요. 때리기뿐 아니라 놀리는 말, 따돌림, 억지 심부름도 들어가요.', m: '학교 안팎에서 학생에게 몸, 마음, 재산의 피해를 주는 행동이에요. 폭행뿐 아니라 모욕하는 말, 따돌림, 강제 심부름, 사이버폭력도 법에 적힌 학교폭력이에요.' } },
    { t: '사이버폭력', b: '단톡방 놀림, 사진이나 짤 퍼뜨리기, 일부러 초대하고 내보내기, 저격 글도 폭력이에요. 화면 밖이라 더 빨리, 더 멀리 퍼져요.' },
    { t: '구경꾼이 바꾼다', b: '웃음, 좋아요, 침묵은 괴롭히는 쪽에 힘이 돼요. "그만하자" 한마디, 당한 친구 곁에 있기, 어른에게 알리기가 분위기를 바꿔요.' },
    { t: '증거와 신고', b: '날짜와 이름이 보이게 캡처하고, 언제, 어디서, 누가, 무엇을 했는지 적어요. 117 전화나 문자 #0117, 담임 선생님, Wee클래스에 알려요.' },
  ],
  stages: [
    { id: 'hunt', label: '교실 돋보기', title: '교실 돋보기: 괴롭힘 흔적 찾기', what: '교실 그림에서 지호가 겪는 괴롭힘의 흔적을 시간 안에 찾아 눌러요. 엉뚱한 곳은 기회가 줄어요.',
      run(el, done, ctx) { violenceHunt(el, done, ctx); } },
    { id: 'sort', label: '유형 분류함', title: '학교폭력 유형 분류함', what: '사건 카드가 하나씩 와요. 시간 안에 알맞은 유형 칸으로 끌어다 놓거나 칸을 눌러요.',
      run(el, done, ctx) { violenceSort(el, done, ctx); } },
    { id: 'map', label: '온도 지도', title: '체육대회 온도 지도 식히기', what: '운동장 곳곳이 뜨거워져요. 빨개진 곳을 눌러 알맞은 행동을 골라 식혀요. 늦으면 온도가 올라가요.',
      run(el, done, ctx) { violenceMap(el, done, ctx); } },
    { id: 'class', label: '말 방패', title: '체육대회 다음 날: 말 방패', what: '날아오는 말 가운데 상처 주는 말은 막고, 힘이 되는 말은 지호에게 닿게 둬요.',
      run(el, done, ctx) { violenceClass(el, done, ctx); } },
    { id: 'moment', label: '그 순간', title: '그 순간, 이렇게', what: '시간 막대가 흘러가요. 괴롭힘이 벌어지는 때와 멈춘 뒤에 할 일을 순서대로 눌러요.',
      run(el, done, ctx) { violenceTime(el, done, ctx); } },
    { id: 'chat', label: '단톡방 막기', title: '단톡방 막기 게임', what: '놀리는 메시지가 퍼지기 전에 눌러 캡처해요. 세 번 잡으면 "그만하자!"를 보낼 수 있어요.',
      run(el, done, ctx) { violenceChat(el, done, ctx); } },
    { id: 'dm', label: '힘이 되는 메시지', title: '힘이 되는 메시지 만들기', what: '말 조각을 눌러 지호와 올린 친구에게 보낼 메시지를 칸마다 채워요. 상처 주는 조각은 피해요.',
      run(el, done, ctx) { violenceDM(el, done, ctx); } },
    { id: 'call', label: '신고 연습', title: '117 신고 연습 (실제 전화가 아니에요)', what: '117을 누르고, 벨트로 지나가는 카드 가운데 꼭 필요한 말을 제때 눌러 신고 메모를 채워요.',
      run(el, done, ctx) { violenceCall(el, done, ctx); } },
    { id: 'mend', label: '진짜 사과', title: '진짜 사과 고치기', what: '사과 편지에서 진짜 사과가 아닌 문장을 눌러 빼고, 지킬 수 있는 약속만 붙여요.',
      run(el, done, ctx) { violenceMend(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 신고 일주일 뒤', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, VIOLENCE_DC); } },
  ],
  reflect: {
    e: '알아채기, 멈추기, 돕기, 회복 가운데 한 장면을 골라, 친구를 돕기 위해 내가 할 수 있는 행동 한 가지와 그 까닭을 써 보세요.',
    m: '네 스테이지(알아채기, 멈추기, 돕기, 회복) 가운데 하나를 골라, 우리 반 온도를 낮추기 위해 내가 실제로 할 행동과 그 까닭을 써 보세요.',
    h: '알아채기, 멈추기, 돕기, 회복 가운데 구경꾼이 가장 하기 어려운 단계를 골라, 그 까닭과 그 어려움을 넘을 방법을 오늘 체험을 예로 들어 써 보세요.',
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
  vqTemp(ctx);
  const F = typeof vpOn === 'function' && vpOn() ? vpChatFrame(el, room, ctx.state.temp) : elFrame(el, `<div class="el-fit v-chat">
      <div class="v-phone"><div class="v-top"><b>${esc(room)} 단톡방</b><small>4명</small></div><div class="v-msgs" id="ms"></div>
        <div class="v-reply"><button class="v-stop" id="st" disabled><span>그만하자! 보내기</span><i id="sg"></i></button></div></div>
      <div class="v-side"><div id="th">${VTHERMO(ctx.state.temp)}</div><div class="v-cap"><span class="v-cam" aria-hidden="true"></span><b id="ev">0</b><small>캡처한 증거</small></div></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const box = el.querySelector('#ms'), stb = el.querySelector('#st'), sg = el.querySelector('#sg');
  const temp = d => { vqTemp(ctx, d); el.querySelector('#th').innerHTML = VTHERMO(ctx.state.temp); };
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
  const gameOver = () => { F.say('기회를 다 썼어요. 남은 메시지는 여기서 멈춰요', false); end(); };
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
        note: `점수 ${sc} / ${max} · 최고 ${A.best} 콤보 · 갈등 온도 ${ctx.state.temp}도`, next: '다음 라운드로',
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
  const F = typeof vpOn === 'function' && vpOn() ? vpShieldFrame(el, people) : elFrame(el, `<div class="el-fit v-room v-shield">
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
      else { A.miss(); buzz(false); b.classList.add('oops'); wrong.push('kind-' + KIND.indexOf(x)); F.say('힘이 되는 말이었어요. 지호에게 닿게 둬요', false); if (!A.lives) { F.say('기회를 다 썼어요', false); end(); } }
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
    vqTemp(ctx, Math.round((40 - mood) / 4));
    later(el, 900, () => {
      F.say('');
      keyCard(F, {
        title: '친구 곁에 서기',
        points: [
          { i: '막기', t: '놀림, 탓하는 말, "무시해"는 또 상처가 돼요', miss: wrong.some(w => w.startsWith('hurt')) },
          { i: '닿게 하기', t: '"괜찮아?" "같이 가자" 혼자가 아니라고 알려요', miss: wrong.some(w => w.startsWith('kind')) },
          { i: '함께 알리기', t: '"같이 선생님께 말씀드리자"' },
        ],
        note: `점수 ${score} / ${q.length} · 최고 ${A.best} 콤보 · 지호 마음 ${mood}`, next: '다음 라운드로',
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
    { t: lv() === 'e' ? '어제 저녁 8시' : '어젯밤 10시', s: 'when' }, { t: '반 단톡방', s: 'where' }, { t: '사진 퍼뜨리고 놀림', s: 'what' }, { t: ev ? `캡처 ${ev}장` : '단톡방 메시지 기록', s: 'proof' },
    { t: '준서는 원래 나쁜 애', why: '내 생각보다 있었던 일을 말해요' },
    { t: '친구들 집 주소', why: '신고에 필요 없는 개인정보예요' },
    { t: '내가 복수할 계획', why: '복수는 또 다른 폭력이 돼요', lv: 'mh' },
    { t: '다른 반에서 들은 소문', why: '확실하지 않은 소문은 빼요', lv: 'h' },
  ]));
  const SP = { e: .42, m: .55, h: .7 }[lv()], GAP = 30, LEN = cards.length * GAP;
  const F = typeof vpOn === 'function' && vpOn() ? vpCallFrame(el, SLOTS, pad, cards) : elFrame(el, `<div class="el-fit v-call">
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
    if (dial !== '117') {
      tries++; buzz(false); F.say('다른 번호예요. 학교폭력 신고는 117이에요', false); dial = ''; sc.textContent = '번호를 눌러요';
      // 두 번 틀리면 117을 채워 주는 도움 단추가 나와요 (첫 번에 맞힌 점수는 없어요)
      if (tries >= 2 && !el.querySelector('#hint117')) {
        const hb = document.createElement('button'); hb.id = 'hint117'; hb.className = 'v-del'; hb.textContent = '117 채워 주기';
        hb.onclick = () => { if (phase !== 1) return; dial = '117'; sc.textContent = dial; hb.remove(); F.say('117을 채웠어요. 통화를 눌러요'); };
        el.querySelector('.v-dbtn').prepend(hb);
      }
      return;
    }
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
      if (!A.miss()) { F.say('기회를 다 썼어요', false); end(); }
    }
  };
  onKey(el, e => { if (e.code === 'Space' && phase === 2 && !over && !el.querySelector('#sy').hidden) { e.preventDefault(); say(); } });
  const end = () => {
    if (over) return; over = true; A.stop(); el.querySelector('#sy').disabled = true;
    SLOTS.forEach(s => { if (!el.querySelector(`.v-slot[data-s="${s.k}"]`).classList.contains('on')) wrong.push('miss-' + s.k); });
    score += filled;
    const need = SLOTS.length;
    el.querySelector('#ob').textContent = '말해 줘서 고마워요. 지호와 함께 선생님께도 알려요';
    vqTemp(ctx, -filled * 3);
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
  meters: [{ id: 'safe', label: '지호의 안전', color: '#c9852c' }, { id: 'trust', label: '반의 믿음', color: '#2f6b7a' }, { id: 'me', label: '내 마음 힘', color: '#5a8a6e' }],
  scene: () => (typeof vpOn === 'function' && vpOn() && typeof vdcScene === 'function') ? vdcScene() : null,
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
      <g transform="rotate(5 348 172)"><rect x="326" y="150" width="50" height="38" fill="#fde047" stroke="${K}" stroke-width="2"/><text x="330" y="165" font-family="Jua" font-size="8.5" fill="${K}">빵 사 와</text><text x="330" y="181" font-family="Jua" font-size="8" fill="#b91c1c">안 오면 알지?</text></g></g>
  </svg>`;
  const T = {
    scribble: { n: '모욕하는 말', t: '책상에 놀리는 별명을 써 두는 것도 모욕을 주는 학교폭력이에요.' },
    errand: { n: '강제 심부름', t: '"안 사 오면 알지?"처럼 겁을 주며 시키는 심부름은 법에 적힌 학교폭력이에요.' },
    bag: { n: '물건 괴롭힘', t: '가방을 숨기거나 버리는 것은 마음과 물건에 피해를 주는 괴롭힘이에요.' },
    kick: { n: '사이버 따돌림', t: '단톡방에서 일부러 내보내거나 혼자 빼놓는 것도 사이버 따돌림이에요.' },
    alone: { n: '따돌림', t: '모둠에서 한 사람만 이름을 지우고 빼는 것은 따돌림이에요.' },
  };
  hunt(el, done, ctx, Object.assign({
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
    intro: { e: '3월 둘째 주 점심시간, 지호 자리 둘레에 괴롭힘 흔적 5곳이 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.', m: '3월 둘째 주 점심시간 교실이에요. 지호가 겪고 있는 괴롭힘의 흔적 5곳을 시간 안에 찾아요. 엉뚱한 곳을 누르면 기회가 줄어요.' },
    say: '괴롭힘의 흔적을 찾아 눌러요', sec: { e: 100, m: 80, h: 65 }, next: '다음 라운드로',
  }, typeof vpOn === 'function' && vpOn() ? Object.assign({ cls: 'vp-hu', popNote: true }, vpHuntRound()) : {}));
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
    cls: 'tm-violence', pop: '그때 딱!', scene: (typeof vpOn === 'function' && vpOn()) ? vpTimeScene : null,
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
    intro: { e: '시간 막대 위로 표시가 움직여요. 지금이 어떤 때인지 보고, 알맞은 단추를 순서대로 눌러요. 틀리면 기회가 줄어요.', m: '시간 막대 위 표시가 움직여요. 괴롭힘이 벌어지는 때와 멈춘 뒤에 할 일이 달라요. 알맞은 때에 알맞은 행동을 순서대로 눌러요(숫자 키도 돼요). 때를 놓치거나 틀리면 기회가 줄어요.' },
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
    next: '다음 라운드로',
  });
}

// ==== 4스테이지 학교폭력 예방관: 새 라운드 (유형 분류함, 체육대회 온도 지도, 힘이 되는 메시지, 진짜 사과) ====
// 반 온도계. 스테이지를 지나도 이어져요(통과한 스테이지의 값이 저장돼요). 처음엔 50도.
// 받침에 따라 '이에요' / '예요'
const vqIe = w => { const c = String(w).charCodeAt(String(w).length - 1) - 0xAC00; return c >= 0 && c < 11172 && c % 28 ? '이에요' : '예요'; };
function vqTemp(ctx, d = 0) {
  const t = typeof ctx.state.temp === 'number' ? ctx.state.temp : 50;
  ctx.state.temp = Math.max(0, Math.min(100, Math.round(t + d)));
  return ctx.state.temp;
}

// 끌어다 놓기. 놓은 자리에 sel 대상이 있으면 onDrop(대상). 누르기로도 같은 일이 되게 따로 연결해요.
function vqDrag(card, sel, onDrop) {
  let sx = 0, sy = 0, on = false, moved = false;
  card.style.touchAction = 'none';
  const reset = () => { on = false; card.classList.remove('dragging'); card.style.transform = ''; };
  card.addEventListener('pointerdown', e => { on = true; moved = false; sx = e.clientX; sy = e.clientY; try { card.setPointerCapture(e.pointerId); } catch (x) {} });
  card.addEventListener('pointermove', e => {
    if (!on) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.abs(dx) + Math.abs(dy) < 8) return;
    moved = true; card.classList.add('dragging'); card.style.transform = `translate(${dx}px, ${dy}px) rotate(-3deg)`;
  });
  card.addEventListener('pointerup', e => {
    if (!on) return; const was = moved; reset();
    if (!was) return;
    card.dataset.dragged = '1'; later(card, 0, () => { delete card.dataset.dragged; });
    // 끌던 카드가 손가락 밑을 가리지 않게 잠깐 숨기고 봐요
    card.style.visibility = 'hidden';
    const hit = document.elementFromPoint && document.elementFromPoint(e.clientX, e.clientY);
    card.style.visibility = '';
    const t = hit && hit.closest && hit.closest(sel); if (t) onDrop(t);
  });
  card.addEventListener('pointercancel', reset);
}

// 스테이지 장면 그림 (SVG). 오른쪽에 반 온도계가 늘 있어요. 모든 인물과 학교는 가상이에요.
function vqArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${inner}</svg>`;
  const floor = c => `<rect y="138" width="320" height="42" fill="${c}"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>`;
  const thermo = t => { const h = Math.round(96 * t / 100), hot = t >= 55; return `<g><rect x="286" y="16" width="20" height="110" rx="10" fill="#fff" stroke="${K}" stroke-width="3"/><rect x="291" y="${120 - h}" width="10" height="${h + 6}" rx="5" fill="${hot ? '#c8203f' : '#ff7a59'}"/><circle cx="296" cy="134" r="13" fill="${hot ? '#c8203f' : '#ff7a59'}" stroke="${K}" stroke-width="3"/>${[30, 54, 78, 102].map(y => `<path d="M286 ${y}h6" stroke="${K}" stroke-width="2"/>`).join('')}</g>`; };
  if (id === 'q1') return wrap('#fef3c7', `${floor('#e7c9a0')}
    <rect x="70" y="14" width="150" height="56" rx="4" fill="#2f5d50" stroke="#8a5a2b" stroke-width="5"/><text x="145" y="40" text-anchor="middle" font-family="Jua" font-size="16" fill="#fff">3월 새 학기</text><text x="145" y="58" text-anchor="middle" font-family="Jua" font-size="10" fill="#d1fae5">전학 온 친구를 환영해요</text>
    ${[[150, 112], [214, 112]].map(([x, y]) => `<rect x="${x}" y="${y}" width="52" height="14" rx="3" fill="#c08457" stroke="${K}" stroke-width="2.5"/><path d="M${x + 6} ${y + 14}v12M${x + 46} ${y + 14}v12" stroke="${K}" stroke-width="2.5"/>`).join('')}
    ${P('#f59e0b', 'sad', 18, 66, .72)}<rect x="12" y="104" width="16" height="22" rx="4" fill="#38bdf8" stroke="${K}" stroke-width="2.5"/>
    ${P('#ef4444', '', 146, 58, .62)}${P('#0ea5e9', 'phone', 180, 60, .6)}${P('#a855f7', '', 222, 58, .62)}
    <g transform="translate(230 30)"><rect width="44" height="19" rx="9.5" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M11 17.5 l-7 9.5 l13 -9.5" fill="#fff" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><text x="22" y="13.5" text-anchor="middle" font-family="Jua" font-size="10" fill="${K}">수군수군</text></g>
    ${thermo(45)}`, '3월 교실, 혼자 서 있는 전학생과 수군거리는 친구들');
  if (id === 'q2') return wrap('#dbeafe', `<rect y="98" width="320" height="82" fill="#86c96b"/><path d="M0 98h320" stroke="${K}" stroke-width="2.5"/>
    <ellipse cx="140" cy="140" rx="130" ry="30" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M6 22 Q140 52 276 22" fill="none" stroke="${K}" stroke-width="2"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(k => { const x = 22 + k * 32, y = 22 + Math.sin(Math.PI * (k + .5) / 8) * 26; return `<path d="M${x - 7} ${y - 2}l7 14 7-14z" fill="${['#f97316', '#0ea5e9', '#22c55e', '#facc15'][k % 4]}" stroke="${K}" stroke-width="1.5"/>`; }).join('')}
    <rect x="20" y="58" width="74" height="30" rx="4" fill="#fff" stroke="${K}" stroke-width="2.5"/><text x="57" y="78" text-anchor="middle" font-family="Jua" font-size="12" fill="${K}">체육대회</text>
    ${P('#f59e0b', 'sad', 120, 92, .62)}${P('#ef4444', '', 168, 90, .64)}${P('#0ea5e9', '', 206, 92, .62)}${P('#22c55e', '', 60, 96, .58)}
    <path d="M196 102 l-26 6" stroke="${K}" stroke-width="4" stroke-linecap="round"/><text x="176" y="88" font-family="Jua" font-size="12" fill="#c8203f">너 때문에!</text>
    ${thermo(68)}`, '체육대회 운동장에서 한 친구를 몰아세우는 장면');
  if (id === 'q3') return wrap('#312e81', `<rect y="138" width="320" height="42" fill="#4c1d95"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>
    <rect x="18" y="16" width="70" height="56" rx="4" fill="#1e1b4b" stroke="#c7d2fe" stroke-width="3"/><circle cx="66" cy="34" r="9" fill="#fde68a"/><circle cx="62" cy="31" r="8" fill="#1e1b4b"/>${[[30, 30], [44, 52], [76, 60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}
    <rect x="120" y="10" width="96" height="150" rx="14" fill="${K}"/><rect x="127" y="22" width="82" height="124" rx="6" fill="#b2c7da"/>
    <rect x="132" y="30" width="58" height="16" rx="6" fill="#fff" stroke="${K}" stroke-width="1.5"/><text x="136" y="41" font-family="Jua" font-size="8" fill="${K}">지호 사진 ㅋㅋ</text>
    <rect x="132" y="52" width="44" height="32" rx="4" fill="#e2e8f0" stroke="${K}" stroke-width="1.5"/><path d="M134 82l12-14 10 10 8-6 10 10" fill="none" stroke="#94a3b8" stroke-width="2"/>
    <rect x="148" y="92" width="56" height="16" rx="6" fill="#fee500" stroke="${K}" stroke-width="1.5"/><text x="152" y="103" font-family="Jua" font-size="8" fill="${K}">그만하자. 지우자</text>
    <rect x="132" y="114" width="50" height="16" rx="6" fill="#fff" stroke="${K}" stroke-width="1.5"/><text x="136" y="125" font-family="Jua" font-size="8" fill="${K}">맞아 심했다</text>
    ${P('#22c55e', 'phone', 222, 74, .72)}
    ${thermo(78)}`, '밤에 반 단톡방을 보는 장면');
  return wrap('#dcfce7', `${floor('#bbf7d0')}
    <circle cx="36" cy="30" r="14" fill="#fde047" stroke="${K}" stroke-width="2.5"/>
    <rect x="70" y="14" width="150" height="62" rx="4" fill="#fff" stroke="${K}" stroke-width="3"/><text x="145" y="32" text-anchor="middle" font-family="Jua" font-size="12" fill="${K}">우리 반 약속</text>
    ${[0, 1, 2].map(k => `<rect x="82" y="${40 + k * 11}" width="8" height="8" rx="2" fill="#86efac" stroke="${K}" stroke-width="1.5"/><path d="M83 ${44 + k * 11}l2 2 4-5" stroke="${K}" stroke-width="1.5" fill="none"/><rect x="96" y="${42 + k * 11}" width="${100 - k * 18}" height="4" rx="2" fill="#cbd5e1"/>`).join('')}
    ${P('#f59e0b', '', 96, 76, .66)}${P('#a855f7', '', 134, 78, .64)}${P('#0ea5e9', 'paper', 172, 76, .66)}${P('#22c55e', '', 210, 78, .64)}
    <path d="M124 112h18" stroke="${K}" stroke-width="4" stroke-linecap="round"/>
    ${thermo(25)}`, '학기 말 교실에서 함께 웃는 친구들');
}

// 스테이지 1. 학교폭력 유형 분류함: 사건 카드를 알맞은 유형 칸으로 보내요. 끌어다 놓거나 칸을 눌러요. 키보드 1~5.
// 유형은 교육부 학교폭력 실태조사의 갈래(신체, 언어, 따돌림, 사이버, 금품갈취·강요)를 학생 말로 줄였어요.
function violenceSort(el, done, ctx) {
  const BINS = [
    { id: 'body', n: byLv({ e: '몸', m: '신체 폭력' }), s: byLv({ e: '때리기, 가두기', m: '때리기, 밀기, 가두기' }), c: '#ef4444' },
    { id: 'word', n: byLv({ e: '말', m: '언어폭력' }), s: byLv({ e: '놀림, 흉보기', m: '모욕, 놀림, 비웃기' }), c: '#f97316' },
    { id: 'lone', n: '따돌림', s: byLv({ e: '혼자 빼기', m: '빼놓기, 다 같이 무시' }), c: '#a855f7' },
    { id: 'cyber', n: byLv({ e: '사이버', m: '사이버폭력' }), s: byLv({ e: '단톡방, SNS', m: '단톡방, SNS, 사진' }), c: '#0ea5e9' },
    { id: 'take', n: byLv({ e: '빼앗기·시키기', m: '갈취·강요' }), s: byLv({ e: '돈, 물건, 심부름', m: '돈, 물건, 강제 심부름' }), c: '#16a34a' },
  ];
  const items = shuffle(pickLv([
    { b: 'body', t: '복도에서 지나갈 때마다 어깨를 세게 치고 가요', ex: '장난이래요', why: '몸에 힘을 쓰는 것은 신체 폭력이에요. 장난인지는 맞는 사람이 정해요' },
    { b: 'body', t: '화장실 칸에 못 나오게 밖에서 문을 막아요', lv: 'h', why: '못 나가게 가두는 것도 신체 폭력(감금)이에요' },
    { b: 'word', t: '"흘림이"라는 별명을 부르며 반 친구들 앞에서 놀려요', ex: '다들 부르는데?', why: '놀리는 별명과 모욕하는 말은 언어폭력이에요. 여럿이 부르면 더 아파요' },
    { b: 'word', t: '지호의 말투와 생김새를 흉내 내며 비웃어요', lv: 'em', why: '흉내 내며 비웃는 것도 언어폭력이에요' },
    { b: 'lone', t: '모둠을 짤 때마다 지호만 빼고 자리를 채워요', ex: '자리가 없었대요', why: '일부러 한 사람만 빼는 것은 따돌림이에요' },
    { b: 'lone', t: '"쟤랑 말하면 너도 끝" 하며 다른 친구들이 지호와 말하지 못하게 해요', lv: 'mh', why: '다른 친구 사이까지 끊어 놓는 것도 따돌림이에요' },
    { b: 'lone', t: '지호가 말을 걸면 다 같이 못 들은 척해요', lv: 'e', why: '여럿이 일부러 무시하는 것도 따돌림이에요' },
    { b: 'cyber', t: '단톡방에 지호를 초대했다가 바로 내보내기를 되풀이해요', ex: '실수래요', why: '초대하고 내보내기를 되풀이하는 것은 사이버 따돌림이에요' },
    { b: 'cyber', t: '허락 없이 찍은 지호 사진으로 놀리는 짤을 만들어 올려요', why: '허락 없는 사진으로 놀리는 것은 사이버폭력이에요. 한 번 퍼지면 지우기 어려워요' },
    { b: 'cyber', t: '이름을 숨긴 계정으로 지호를 겨냥한 저격 글을 올려요', lv: 'h', why: '이름을 숨겨도 사이버폭력이에요' },
    { b: 'take', t: '"빌려줘" 하고 돈을 가져가 안 갚고, 달라고 하면 겁을 줘요', ex: '빌린 거래요', why: '겁을 주며 돈을 가져가는 것은 갈취예요. 빌린다는 말로 가려도 같아요' },
    { b: 'take', t: { e: '"네 돈으로 과자 사 와" 하고 억지로 심부름을 시켜요', m: '"매점 가서 빵 사 와. 네 돈으로" 하고 억지로 심부름을 시켜요' }, why: '싫다는데 억지로 시키는 심부름은 강요예요. 법에 적힌 학교폭력이에요' },
    { b: 'take', t: '휴대폰 데이터를 켜서 나눠 달라고 매일 억지로 시켜요', lv: 'mh', why: '데이터나 게임 아이템을 억지로 내놓게 하는 것도 갈취·강요예요' },
  ]));
  const SEC = byLv({ e: 13, m: 10, h: 8 });
  if (typeof vpOn === 'function' && vpOn()) return vpSortRound(el, done, ctx, BINS, items, SEC);
  let i = 0, score = 0, lock = true, over = false; const wrong = [], miss = new Set(), cnt = {};
  const F = elFrame(el, `<div class="el-fit vq-sort">
      <div class="vq-top"><p class="vq-ix" id="ix"></p><div class="vq-slot" id="sc" aria-live="polite"></div><div class="vq-th" id="th">${VTHERMO(vqTemp(ctx))}</div></div>
      <div class="vq-bins">${BINS.map((b, k) => `<button class="vq-bin" data-b="${b.id}" style="--bc:${b.c}" disabled><b>${esc(b.n)}</b><small>${esc(b.s)}</small><i class="vq-cnt" id="vc-${b.id}">0</i>${kbFine() ? `<kbd>${k + 1}</kbd>` : ''}</button>`).join('')}</div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const sc = el.querySelector('#sc'), bins = [...el.querySelectorAll('.vq-bin')];
  const temp = d => { el.querySelector('#th').innerHTML = VTHERMO(vqTemp(ctx, d)); };
  const show = () => {
    const it = items[i]; lock = false; bins.forEach(b => b.disabled = false);
    sc.innerHTML = `<div class="vq-card in" role="group" aria-label="사건 카드"><p>${esc(byLv(it.t))}</p>${it.ex ? `<span class="vq-ex">"${esc(it.ex)}"</span>` : ''}</div>`;
    vqDrag(sc.firstElementChild, '.vq-bin', t => put(t.dataset.b));
    el.querySelector('#ix').textContent = `${i + 1} / ${items.length}`;
    F.say('이 일은 어떤 학교폭력일까요? 알맞은 칸으로 보내요');
    A.timer(Math.max(5, SEC - i * .2), () => put(null));
  };
  const put = bid => {
    if (lock || over) return; lock = true; A.stop(); bins.forEach(b => b.disabled = true);
    const it = items[i], ok = bid === it.b, bn = BINS.find(b => b.id === it.b);
    const card = sc.firstElementChild;
    if (ok) { score++; A.hit(); buzz(true); temp(-2); cnt[bid] = (cnt[bid] || 0) + 1; el.querySelector('#vc-' + bid).textContent = cnt[bid]; F.say(`${bn.n}! ${it.why}`, true); }
    else { A.miss(); buzz(false); temp(4); wrong.push('so-' + it.b); miss.add(it.b); F.say(`${bid === null ? '시간 초과! ' : ''}${bn.n}${vqIe(bn.n)}. ${it.why}`, false); }
    if (card) card.className = 'vq-card ' + (ok ? 'go' : 'no');
    el.querySelector(`[data-b="${it.b}"]`).classList.add('flash');
    later(el, 700, () => el.querySelectorAll('.vq-bin.flash').forEach(b => b.classList.remove('flash')));
    i++; later(el, ok ? 1300 : 2600, () => (i < items.length && A.lives) ? show() : end());
  };
  bins.forEach(b => b.onclick = () => put(b.dataset.b));
  const off = arKeys(el, e => { const n = keyNum(e); if (n >= 1 && n <= 5) { e.preventDefault(); put(BINS[n - 1].id); } });
  const end = () => {
    if (over) return; over = true; A.stop(); off();
    for (let k = i; k < items.length; k++) { wrong.push('so-' + items[k].b); miss.add(items[k].b); }
    F.say('');
    keyCard(F, { title: '이것도 모두 학교폭력', four: true, wide: true,
      points: [
        ...BINS.map(b => ({ i: b.n, t: { body: '때리기, 밀기, 못 나가게 가두기', word: '놀리는 별명, 모욕, 흉내 내며 비웃기', lone: '한 사람만 빼기, 다 같이 무시하기', cyber: '단톡방 내보내기, 허락 없는 사진, 저격 글', take: '겁주며 돈 가져가기, 억지 심부름, 데이터 뺏기' }[b.id], miss: miss.has(b.id) })),
        { i: '장난?', t: '장난인지는 받는 사람이 정해요. 한 번이어도 학교폭력일 수 있어요' },
      ],
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보 · 반 온도 ${ctx.state.temp}도`, next: '다음 라운드로' },
      () => done({ score, max: items.length, wrong, skipEnd: true }));
  };
  startPad(F, '학교폭력 유형 분류함', '3월에 우리 반에서 본 일이 카드로 와요. 시간 안에 알맞은 유형 칸으로 끌어다 놓거나 칸을 눌러요. 틀리면 기회가 줄고 반 온도가 올라가요.', show);
}

// 스테이지 2. 체육대회 온도 지도: 운동장 여섯 곳이 차례로 뜨거워져요. 빨개진 곳을 눌러 알맞은 행동을 골라 식혀요.
// 여러 곳이 한꺼번에 뜨거워질 수 있어요. 늦으면 그곳 온도가 반 온도를 올려요. 등장인물과 상황은 모두 가상입니다.
const VQ_ZONES = [
  { id: 'cheer', n: '응원석', ic: '<path d="M8 26l20-10v24L8 30z" fill="#f97316" stroke="#1f1b4d" stroke-width="3" stroke-linejoin="round"/><rect x="4" y="25" width="6" height="7" rx="2" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/><path d="M32 20q4 8 0 16" fill="none" stroke="#1f1b4d" stroke-width="2.5" stroke-linecap="round"/>' },
  { id: 'relay', n: '계주 출발선', ic: '<rect x="6" y="18" width="28" height="9" rx="4" fill="#facc15" stroke="#1f1b4d" stroke-width="3" transform="rotate(-25 20 22)"/><path d="M4 36h32" stroke="#fff" stroke-width="4"/><path d="M4 36h32" stroke="#1f1b4d" stroke-width="1.5" stroke-dasharray="4 4"/>' },
  { id: 'water', n: '물 마시는 곳', ic: '<rect x="13" y="10" width="14" height="26" rx="4" fill="#7dd3fc" stroke="#1f1b4d" stroke-width="3"/><rect x="15" y="5" width="10" height="6" rx="2" fill="#0ea5e9" stroke="#1f1b4d" stroke-width="2.5"/>' },
  { id: 'door', n: '탈의실 앞', ic: '<rect x="10" y="6" width="20" height="30" rx="2" fill="#c08457" stroke="#1f1b4d" stroke-width="3"/><circle cx="25" cy="22" r="2" fill="#1f1b4d"/>' },
  { id: 'photo', n: '단체 사진', ic: '<rect x="5" y="13" width="30" height="21" rx="4" fill="#cbd5e1" stroke="#1f1b4d" stroke-width="3"/><circle cx="20" cy="23" r="6" fill="#fff" stroke="#1f1b4d" stroke-width="3"/><rect x="11" y="9" width="9" height="5" rx="1.5" fill="#1f1b4d"/>' },
  { id: 'phone', n: '반 단톡방', ic: '<rect x="12" y="4" width="16" height="32" rx="4" fill="#1f1b4d"/><rect x="14.5" y="8" width="11" height="22" rx="1.5" fill="#fee500"/><path d="M17 14h6M17 19h4" stroke="#1f1b4d" stroke-width="2"/>' },
];
const VQ_MAP_EV = [
  { id: 'm1', z: 'cheer', tag: 'word', q: { e: '옆 반 응원석에서 지호 이름을 바꿔 부르며 놀려요', m: '옆 반 응원석에서 지호 이름을 우스꽝스럽게 바꾼 구호가 나와요' }, opts: [
    { t: '따라 하지 않고 "그만하자" 말한 뒤 선생님께 알리기', ok: true, why: '따라 하지 않기, "그만하자" 한마디, 어른에게 알리기가 놀림을 멈춰요' },
    { t: '재밌어서 같이 따라 부르기', why: '따라 부르면 놀림에 힘을 보태요' },
    { t: '더 크게 옆 반을 놀려 맞받기', why: '맞받아 놀리면 싸움만 커져요' }] },
  { id: 'm2', z: 'relay', tag: 'word', q: '지호가 바통을 놓치자 친구들이 "너 때문에 졌어!" 하며 몰아세워요', opts: [
    { t: '"누구나 실수해" 하고 지호 곁에 서기', ok: true, why: '몰아세우는 분위기에서 곁에 서는 한 사람이 큰 힘이 돼요' },
    { t: '"맞아, 다음엔 쟤 빼자" 맞장구치기', why: '맞장구는 따돌림으로 번져요' },
    { t: '못 본 척 자리를 피하기', why: '못 본 척하면 지호는 모두가 등을 돌렸다고 느껴요' }] },
  { id: 'm3', z: 'water', tag: 'body', q: '준서가 지호 물병을 빼앗아 다른 친구에게 던지며 놀아요', opts: [
    { t: '가까운 선생님께 바로 알리고 지호와 함께 있기', ok: true, why: '물건을 빼앗아 노는 것도 괴롭힘이에요. 어른을 부르고 곁에 있어요' },
    { t: '물병을 받아서 같이 던지기', why: '함께 던지면 나도 괴롭히는 쪽이 돼요' },
    { t: '준서를 밀치고 물병 빼앗기', why: '힘으로 맞서면 나도 다치고 일이 커져요' }] },
  { id: 'm4', z: 'door', tag: 'body', q: '탈의실 앞에서 몇 명이 지호를 둘러싸고 못 나가게 막아요', opts: [
    { t: '혼자 뛰어들지 말고 바로 선생님을 불러 오기', ok: true, why: '둘러싸고 막는 일은 위험해요. 바로 어른을 불러요' },
    { t: '휴대폰으로 찍어 단톡방에 올리기', why: '영상을 올리면 지호가 또 상처받아요' },
    { t: '혼자 뛰어들어 친구들을 밀치기', why: '혼자 맞서면 나도 다칠 수 있어요' }] },
  { id: 'm5', z: 'photo', tag: 'lone', q: '반 단체 사진을 찍을 때 "지호 빼고 찍자" 하며 한 명만 밀어내요', opts: [
    { t: '"다 같이 찍자" 하고 지호 옆에 서기', ok: true, why: '빼놓는 순간 옆에 서 주면 따돌림이 멈춰요' },
    { t: '웃으면서 그냥 찍기', why: '웃고 넘기면 빼놓기에 함께하는 셈이에요' },
    { t: '나중에 지호에게만 몰래 미안하다고 하기', why: '몰래 하는 위로보다 그 자리에서 함께 서는 것이 힘이 돼요' }] },
  { id: 'm6', z: 'phone', tag: 'cyber', q: { e: '지호가 넘어지는 영상이 반 단톡방에 올라왔어요', m: '지호가 넘어지는 영상이 반 단톡방에 올라와 웃음 표시가 달려요' }, opts: [
    { t: '"지우자" 말하고, 날짜 보이게 캡처해 선생님께 알리기', ok: true, why: '퍼뜨리지 않고, 멈추자고 말하고, 증거를 어른께 보여 줘요' },
    { t: '웃음 표시 하나 달기', why: '웃음 표시도 괴롭힘을 키우는 신호예요' },
    { t: '다른 단톡방에 퍼 나르기', why: '퍼 나르면 피해가 더 멀리 가요' }] },
  { id: 'm7', z: 'cheer', tag: 'lone', lv: 'mh', q: '하은이가 "지호 편들면 너도 찍힌다?"라고 속삭여요', opts: [
    { t: '"괴롭히는 편엔 안 설래" 하고 분명히 말하기', ok: true, why: '분명한 거절이 분위기를 바꿔요. 계속되면 어른에게 알려요' },
    { t: '무서워서 지호와 말하지 않기로 하기', why: '겁주는 말에 따르면 따돌림이 커져요' },
    { t: '"알았어" 하고 하은이 편에 서기', why: '따돌림에 함께하게 돼요' }] },
  { id: 'm8', z: 'relay', tag: 'word', lv: 'e', q: '친구들이 지호가 달리는 모습을 흉내 내며 웃어요', opts: [
    { t: '웃지 않고 "그만해" 말하기', ok: true, why: '웃지 않고 멈추자고 말하는 것이 첫걸음이에요' },
    { t: '같이 흉내 내며 웃기', why: '흉내 내며 웃는 것도 놀림이에요' },
    { t: '못 본 척 물 마시러 가기', why: '못 본 척하면 놀림이 계속돼요' }] },
  { id: 'm9', z: 'water', tag: 'take', lv: 'mh', q: '준서가 지호에게 "음료수 값 네가 다 내" 하며 겁을 줘요', opts: [
    { t: '지호 곁에 서서 함께 자리를 벗어나고 선생님께 알리기', ok: true, why: '겁을 주며 돈을 내게 하는 것은 갈취예요. 곁에 서고 어른께 알려요' },
    { t: '"그냥 한 번 내 줘" 하고 지호를 달래기', why: '지호 잘못이 아니고, 들어줄 일도 아니에요' },
    { t: '내 돈으로 대신 내 주기', why: '대신 내 주면 갈취가 계속돼요' }] },
];
function violenceMap(el, done, ctx) {
  const evs = (() => { const a = pickLv(VQ_MAP_EV); return [a[0], ...shuffle(a.slice(1))]; })();
  const LIFE = byLv({ e: 15000, m: 12000, h: 9500 }), GAP = byLv({ e: 5600, m: 4400, h: 3500 });
  let sent = 0, score = 0, over = false, open = null; const wrong = [], miss = new Set(), act = {};
  const F = typeof vpOn === 'function' && vpOn() ? vpMapFrame(el, ctx, VQ_ZONES) : elFrame(el, `<div class="el-fit vq-map">
      <div class="vq-field">${VQ_ZONES.map(z => `<button class="vq-zone" data-z="${z.id}" aria-label="${z.n}, 괜찮아요"><svg viewBox="0 0 40 40" aria-hidden="true">${z.ic}</svg><b>${z.n}</b><span class="vq-zq"></span><i class="vq-fuse" aria-hidden="true"></i></button>`).join('')}</div>
      <div class="vq-side"><div id="th">${VTHERMO(vqTemp(ctx))}</div><p class="vq-left" id="lf"></p></div>
      <div class="vq-pan" id="pn" role="dialog" aria-label="어떻게 할까요?" hidden></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const pn = el.querySelector('#pn'), zb = id => el.querySelector(`.vq-zone[data-z="${id}"]`);
  // 0.1초씩 세는 시계 (arcade 시간 막대와 같은 방식). cond 가 거짓이 되면 멈춰요.
  const tick = (n, cond, fn) => { let k = Math.max(1, Math.round(n / 100)); const t = () => { if (!cond()) return; if (--k <= 0) fn(); else later(el, 100, t); }; later(el, 100, t); };
  const temp = d => { el.querySelector('#th').innerHTML = VTHERMO(vqTemp(ctx, d)); };
  const left = () => { el.querySelector('#lf').textContent = `남은 일 ${evs.length - sent + Object.keys(act).length}개`; };
  const cool = (z, cls) => { const b = zb(z); b.classList.remove('hot'); b.classList.add(cls); b.querySelector('.vq-zq').textContent = ''; b.setAttribute('aria-label', `${VQ_ZONES.find(x => x.id === z).n}, 괜찮아요`); later(el, 900, () => b.classList.remove(cls)); };
  const closePan = () => { pn.hidden = true; pn.innerHTML = ''; open = null; };
  const check = () => { left(); if (!over && sent >= evs.length && !Object.keys(act).length) later(el, 600, end); };
  const spawn = () => {
    if (over || sent >= evs.length) return;
    // 비어 있는 곳의 일을 먼저 꺼내요
    const k = evs.findIndex((e, n) => n >= sent && !act[e.z]);
    if (k < 0) { tick(600, () => !over, spawn); return; }
    if (k !== sent) { const t = evs[k]; evs.splice(k, 1); evs.splice(sent, 0, t); }
    const ev = evs[sent++], b = zb(ev.z), me = { ev };
    act[ev.z] = me;
    b.classList.add('hot'); b.querySelector('.vq-zq').textContent = byLv(ev.q);
    b.style.setProperty('--life', ms(LIFE) + 'ms');
    const fu = b.querySelector('.vq-fuse'); fu.classList.remove('run'); void fu.offsetWidth; fu.classList.add('run');
    b.setAttribute('aria-label', `${VQ_ZONES.find(x => x.id === ev.z).n}, 뜨거워요: ${byLv(ev.q)}`);
    SFX.mid(); F.say(`${VQ_ZONES.find(x => x.id === ev.z).n}이 뜨거워졌어요! 눌러서 살펴요`);
    tick(LIFE, () => !over && act[ev.z] === me, () => {
      delete act[ev.z]; if (open === me) closePan();
      A.soft(); SFX.bad(); temp(6); wrong.push('mp-' + ev.id); miss.add(ev.tag); cool(ev.z, 'late');
      F.say(`늦었어요. ${VQ_ZONES.find(x => x.id === ev.z).n} 일이 커지고 반 온도가 올라가요`, false);
      check();
    });
    left();
    tick(GAP, () => !over, spawn);
  };
  const pick = (me, o) => {
    if (over || act[me.ev.z] !== me) return;
    delete act[me.ev.z]; closePan();
    if (o.ok) { score++; A.hit(); buzz(true); temp(-4); cool(me.ev.z, 'cool'); FX.pop(true, '식었어요!'); F.say(o.why, true); }
    else { A.miss(); buzz(false); temp(6); wrong.push('mp-' + me.ev.id); miss.add(me.ev.tag); cool(me.ev.z, 'late'); F.say(`${o.why}. 바른 행동: ${me.ev.opts.find(x => x.ok).t}`, false); if (!A.lives) { F.say('기회를 다 썼어요. 남은 일은 선생님이 맡았어요', false); return end(); } }
    check();
  };
  const show = z => {
    if (over) return;
    const me = act[z];
    if (!me) { F.say(`${VQ_ZONES.find(x => x.id === z).n}은 지금 괜찮아요. 빨개진 곳을 눌러요`); return; }
    open = me;
    const opts = shuffle(me.ev.opts);
    pn.hidden = false;
    pn.innerHTML = `<p class="vq-pq"><b>${VQ_ZONES.find(x => x.id === z).n}</b>${esc(byLv(me.ev.q))}</p>
      <div class="vq-popts">${opts.map((o, n) => `<button class="cp-role" data-i="${n}">${kbFine() ? `<kbd>${n + 1}</kbd> ` : ''}${esc(o.t)}</button>`).join('')}</div>
      <button class="vq-pclose" id="pc">다른 곳 먼저 보기</button>`;
    pn.querySelectorAll('[data-i]').forEach(b => b.onclick = () => pick(me, opts[+b.dataset.i]));
    pn.querySelector('#pc').onclick = closePan;
    const f = pn.querySelector('[data-i]'); if (f) f.focus({ preventScroll: true });
    pn._opts = opts;
  };
  el.querySelectorAll('.vq-zone').forEach(b => b.onclick = () => show(b.dataset.z));
  const off = arKeys(el, e => { const n = keyNum(e); if (open && n >= 1 && n <= 3 && pn._opts) { e.preventDefault(); pick(open, pn._opts[n - 1]); } else if (e.key === 'Escape' && open) closePan(); });
  const end = () => {
    if (over) return; over = true; A.stop(); off(); closePan();
    for (let k = sent; k < evs.length; k++) { wrong.push('mp-' + evs[k].id); miss.add(evs[k].tag); }
    Object.values(act).forEach(m => { wrong.push('mp-' + m.ev.id); miss.add(m.ev.tag); });
    el.querySelectorAll('.vq-zone').forEach(b => { b.disabled = true; b.classList.remove('hot'); });
    later(el, 700, () => {
      F.say('');
      keyCard(F, { title: '체육대회에서 온도를 낮춘 행동',
        points: pickLv([
          { i: '놀릴 때', t: '웃거나 따라 하지 않고 "그만하자". 놀림당한 친구 곁에 서요', miss: miss.has('word') },
          { i: '몸으로', t: '빼앗기, 둘러싸기는 혼자 끼어들지 말고 바로 어른을 불러요', miss: miss.has('body') },
          { i: '빼놓을 때', t: '"다 같이 하자" 하고 그 친구 옆에 서요. 겁주는 말엔 분명히 거절해요', miss: miss.has('lone') },
          { i: '사진·영상', t: '웃음 표시, 퍼 나르기 대신 "지우자", 캡처해 어른께', miss: miss.has('cyber') },
          { i: '돈', t: '겁주며 돈을 내게 하면 대신 내 주지 말고 곁에 서고 알려요', miss: miss.has('take'), lv: 'mh' },
        ]),
        note: `점수 ${score} / ${evs.length} · 최고 ${A.best} 콤보 · 반 온도 ${ctx.state.temp}도`, next: '다음 라운드로' },
        () => done({ score, max: evs.length, wrong, skipEnd: true, summary: `반 온도 ${ctx.state.temp}도` }));
    });
  };
  left();
  startPad(F, '체육대회 온도 지도', '운동장 여섯 곳이 차례로 뜨거워져요. 빨개진 곳을 눌러 알맞은 행동을 골라요. 불이 다 줄기 전에 골라야 식어요. 여러 곳이 한꺼번에 뜨거워질 수도 있어요.', spawn);
}

// 스테이지 3. 힘이 되는 메시지: 말 조각을 골라 칸에 넣어 메시지를 만들어요. 조각을 누르고 칸을 누르거나, 칸으로 끌어다 놓아요.
// 피해 친구를 탓하거나 복수를 부추기는 조각은 기회가 줄어요. 올린 친구에게는 짧고 분명하게, 겁주지 않고 말해요.
function violenceDM(el, done, ctx) {
  const MSG = [
    { to: '지호', c: '#f59e0b', item: 'sad', reply: '고마워. 사실 너무 무서웠어. 내일 같이 가자',
      slots: [{ k: 'feel', n: '마음 알아주기' }, { k: 'with', n: '함께하기' }, { k: 'help', n: '도움 잇기' }],
      good: pickLv([
        { k: 'feel', t: '어젯밤 단톡방 봤어. 많이 속상했지?' }, { k: 'feel', t: '네 잘못 아니야' },
        { k: 'with', t: '내일 아침에 같이 등교할래?' }, { k: 'with', t: '쉬는 시간에 내 옆에 있어', lv: 'mh' },
        { k: 'help', t: '같이 선생님께 말씀드리자' }, { k: 'help', t: { e: '1388에 같이 전화해 볼래?', m: '117이나 1388에 말해도 돼. 같이 해 줄게' } },
      ]),
      bad: pickLv([
        { t: '네가 좀 예민한 거 아냐?', why: '아픈 마음을 작게 만드는 말은 또 상처가 돼요' },
        { t: '그냥 무시하면 지나가', why: '혼자 참으라는 말은 도움이 안 돼요. 함께 알려요' },
        { t: '너도 똑같이 올려 버려', why: '복수하면 지호도 잘못하게 돼요' },
        { t: '넌 왜 맨날 당하기만 해?', why: '괴롭힘의 책임은 당한 친구에게 있지 않아요', lv: 'mh' },
      ]) },
    { to: '준서 (사진 올린 친구)', c: '#ef4444', item: 'phone', reply: '...알았어. 지금 지울게',
      slots: [{ k: 'stop', n: '분명하게 멈추기' }, { k: 'del', n: '지워 달라고 하기' }],
      good: pickLv([
        { k: 'stop', t: '이건 장난이 아니라 괴롭힘이야' }, { k: 'stop', t: '지호가 싫어해. 그만하자', lv: 'e' },
        { k: 'del', t: '그 사진 지금 지워 줘' }, { k: 'del', t: '다른 방에 보낸 것도 다 지워 줘', lv: 'mh' },
      ]),
      bad: pickLv([
        { t: '나도 하나 만들어 볼까 ㅋㅋ', why: '함께 놀리면 괴롭힘이 커져요' },
        { t: '너 내일 학교에서 두고 봐', why: '겁주는 말은 또 다른 폭력이 될 수 있어요. 짧고 분명하게 말해요' },
        { t: '지호 원래 좀 이상하긴 해', why: '피해 친구를 탓하는 말은 괴롭힘을 감싸 줘요', lv: 'mh' },
      ]) },
  ];
  const SEC = byLv({ e: 45, m: 36, h: 30 }), SN = {};
  MSG.forEach(m => m.slots.forEach(s => { SN[s.k] = s.n; }));
  let mi = 0, score = 0, max = 0, over = false, sel = null, lock = true; const wrong = [], missSlot = new Set();
  let badHit = 0;
  const F = typeof vpOn === 'function' && vpOn() ? vpDmFrame(el) : elFrame(el, `<div class="el-fit vq-dm">
      <div class="vq-chat"><div class="vq-ctop"><span class="vq-cfig" id="cf"></span><b id="ct"></b><small id="cn"></small></div>
        <div class="vq-cbody" id="cb"></div></div>
      <div class="vq-tray"><p class="vq-tt">말 조각 <small>누르고 칸을 누르거나 끌어다 놓아요</small></p><div class="vq-chips" id="cp"></div></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const cb = el.querySelector('#cb'), cp = el.querySelector('#cp');
  let M = null, filled = {};
  const pickChip = b => {
    if (lock || over || b.disabled) return;
    if (b.dataset.dragged) return;
    el.querySelectorAll('.vq-chip.sel').forEach(x => x.classList.remove('sel'));
    if (sel === b) { sel = null; F.say('조각을 내려놓았어요'); return; }
    sel = b; b.classList.add('sel'); F.say('이 말을 넣을 칸을 눌러요');
  };
  const place = (b, k) => {
    if (lock || over || !b || b.disabled) return;
    const c = M.all[+b.dataset.i];
    el.querySelectorAll('.vq-chip.sel').forEach(x => x.classList.remove('sel')); sel = null;
    if (!c.k) {
      b.disabled = true; b.classList.add('no'); badHit++; wrong.push('dm-bad'); buzz(false);
      F.say(c.why, false);
      if (!A.miss()) { F.say('기회를 다 썼어요', false); return finishMsg(true); }
      return;
    }
    if (filled[k]) { SFX.mid(); F.say(`"${SN[k]}" 칸은 이미 찼어요. 빈 칸에 넣어요`); return; }
    if (c.k !== k) { A.soft(); buzz(false); wrong.push('dm-place'); F.say(`좋은 말이지만 "${SN[c.k]}" 칸에 어울려요`, false); return; }
    filled[k] = byLv(c.t); score++; A.hit(); buzz(true); b.disabled = true; b.classList.add('used');
    const s = el.querySelector(`.vq-dslot[data-k="${k}"]`); s.classList.add('on'); s.querySelector('span').textContent = filled[k];
    F.say(`"${SN[k]}" 칸 완성!`, true);
    if (M.slots.every(x => filled[x.k])) finishMsg(false);
  };
  const show = () => {
    M = MSG[mi]; filled = {}; sel = null; lock = false;
    M.all = shuffle([...M.good, ...M.bad]);
    max += M.slots.length + M.bad.length;
    if (!(typeof vpOn === 'function' && vpOn())) el.querySelector('#cf').innerHTML = person(M.c, M.item);
    el.querySelector('#ct').textContent = M.to;
    el.querySelector('#cn').textContent = `메시지 ${mi + 1} / ${MSG.length}`;
    cb.innerHTML = `<div class="vq-msgd">${M.slots.map(s => `<button class="vq-dslot" data-k="${s.k}"><b>${s.n}</b><span>여기에 말 조각</span></button>`).join('')}</div>`;
    cp.innerHTML = M.all.map((c, n) => `<button class="vq-chip" data-i="${n}">${esc(byLv(c.t))}</button>`).join('');
    cp.querySelectorAll('.vq-chip').forEach(b => { b.onclick = () => pickChip(b); vqDrag(b, '.vq-dslot', t => place(b, t.dataset.k)); });
    cb.querySelectorAll('.vq-dslot').forEach(s => s.onclick = () => { if (!sel) { F.say('먼저 아래에서 말 조각을 골라요'); return; } place(sel, s.dataset.k); });
    F.say(mi === 0 ? '지호에게 보낼 메시지를 칸마다 채워요' : '사진을 올린 친구에게 짧고 분명하게 말해요');
    A.timer(SEC, () => finishMsg(true));
  };
  const finishMsg = cut => {
    if (lock) return; lock = true; A.stop();
    cp.querySelectorAll('.vq-chip').forEach(b => { b.disabled = true; });
    M.slots.forEach(s => {
      if (filled[s.k]) return;
      wrong.push('dm-' + s.k); missSlot.add(s.k);
      const sl = el.querySelector(`.vq-dslot[data-k="${s.k}"]`), g = M.good.find(x => x.k === s.k);
      sl.classList.add('auto'); sl.querySelector('span').textContent = g ? byLv(g.t) : '';
    });
    // 누르지 않은 상처 주는 조각은 잘 피한 거예요
    M.all.forEach((c, n) => { if (!c.k && !cp.querySelector(`[data-i="${n}"]`).classList.contains('no')) score++; });
    cb.insertAdjacentHTML('beforeend', `<p class="vq-sent">보냄 ✓</p><div class="vq-rep"><small>${esc(M.to.split(' ')[0])}</small><p>${esc(M.reply)}</p></div>`);
    mi++;
    if (cut && !A.lives) return later(el, 900, end);
    if (cut) F.say('시간이 다 됐어요. 빈 칸은 이렇게 채우면 좋아요', false);
    else { SFX.win(); F.say(`메시지를 보냈어요. ${M.to.split(' ')[0]}의 답이 왔어요`, true); }
    later(el, cut ? 2600 : 2000, () => (mi < MSG.length && A.lives) ? show() : end());
  };
  const end = () => {
    if (over) return; over = true; A.stop();
    for (let k = mi; k < MSG.length; k++) { const m = MSG[k]; max += m.slots.length + m.bad.length; m.slots.forEach(s => { wrong.push('dm-' + s.k); missSlot.add(s.k); }); }
    F.say('');
    keyCard(F, { title: '힘이 되는 메시지', four: true,
      points: [
        { i: '마음', t: '"네 잘못 아니야" 아픈 마음을 알아줘요. 예민하다는 말은 빼요', miss: missSlot.has('feel') || badHit > 0 },
        { i: '함께', t: '같이 등교하기, 옆에 있기. 혼자가 아니라고 알려요', miss: missSlot.has('with') },
        { i: '도움', t: byLv({ e: '선생님, 1388, 117에 함께 알려요. 복수는 권하지 않아요', m: '선생님, 117(문자 #0117), 1388에 함께 알려요. 복수는 권하지 않아요' }), miss: missSlot.has('help') },
        { i: '올린 친구', t: '겁주지 말고 짧고 분명하게 "그만, 지워 줘". 계속되면 어른께', miss: missSlot.has('stop') || missSlot.has('del') },
      ],
      note: `점수 ${score} / ${max} · 최고 ${A.best} 콤보`, next: '다음 라운드로' },
      () => done({ score, max, wrong, skipEnd: true }));
  };
  startPad(F, '힘이 되는 메시지', '단톡방 일 다음, 지호와 사진을 올린 친구에게 개인 메시지를 보내요. 말 조각을 골라 알맞은 칸에 넣어요. 상처 주는 조각을 넣으면 기회가 줄어요.', show);
}

// 스테이지 4. 진짜 사과 고치기: 민재가 쓴 사과 편지에서 진짜 사과가 아닌 문장을 눌러 빼요. 그다음 지킬 수 있는 약속만 붙여요.
// 사과를 받을지는 피해 친구가 정해요. 사과를 받아도 마무리는 어른과 함께해요.
function violenceMend(el, done, ctx) {
  const L = pickLv([
    { t: { e: '지호야, 3월부터 "흘림이"라고 놀리고 단톡방에 사진을 올려서 미안해.', m: '지호야, 3월부터 "흘림이"라고 부르고 단톡방에 네 사진을 올려서 미안해.' }, ok: true, tag: 'clear', why: '무엇을 잘못했는지 분명히 말했어요' },
    { t: '그냥 장난이었는데 네가 그렇게 싫어할 줄 몰랐어.', tag: 'excuse', why: '변명이에요. 장난인지는 받는 사람이 정해요' },
    { t: '다른 애들도 다 같이 했으니까 나만 잘못한 건 아니야.', tag: 'excuse', why: '잘못을 남에게 떠넘기는 말이에요' },
    { t: '네가 얼마나 창피하고 무서웠을지 이제 조금 알 것 같아.', ok: true, tag: 'feel', why: '상대의 마음을 알아주는 문장이에요' },
    { t: '너도 처음에 좀 이상하게 굴어서 그랬던 거야.', tag: 'blame', lv: 'mh', why: '피해 친구를 탓하는 말은 사과가 아니에요' },
    { t: '사진은 내가 다 지웠고, 다른 친구들에게도 지워 달라고 했어.', ok: true, tag: 'fix', why: '피해를 되돌리려고 한 일을 말했어요' },
    { t: '사과했으니까 이제 선생님께는 없던 일로 해 줘.', tag: 'deal', why: '조건을 거는 사과는 진짜 사과가 아니에요. 마무리는 어른과 함께해요' },
    { t: '앞으로 다시는 그 별명을 부르지 않을게.', ok: true, tag: 'fix', lv: 'e', why: '다시 하지 않겠다는 약속이에요' },
    { t: '일이 커지면 너도 피곤해질 거야.', tag: 'deal', lv: 'h', why: '겁을 주는 말은 사과가 아니라 압박이에요' },
  ]);
  const PR = shuffle(pickLv([
    { id: 'p1', t: '그 별명은 다시 부르지 않고, 다른 친구가 불러도 따라 하지 않을게', ok: true },
    { id: 'p2', t: '친구 사진은 허락받고만 올릴게', ok: true },
    { id: 'p3', t: '단톡방에서 누가 놀리면 나도 "그만하자"고 할게', ok: true, lv: 'mh' },
    { id: 'p4', t: '이제 사과했으니까 너도 다 잊어 줘', why: '용서할지는 지호가 정해요. 잊으라고 할 수 없어요' },
    { id: 'p5', t: '선생님께 혼나기 싫어서 쓰는 거야', why: '내 벌을 피하려는 사과는 진짜 사과가 아니에요' },
  ]));
  const SEC = byLv({ e: 70, m: 55, h: 48 });
  let score = 0, phase = 0; const wrong = [], miss = new Set(), cut = new Set();
  const F = typeof vpOn === 'function' && vpOn() ? vpMendFrame(el, L) : elFrame(el, `<div class="el-fit vq-mend">
      <div class="vq-paper"><p class="vq-ph">민재가 쓴 사과 편지 <small>(보내기 전)</small></p>
        <ol class="vq-lines" id="ln">${L.map((x, n) => `<li><button class="vq-line" data-n="${n}" aria-pressed="false">${esc(byLv(x.t))}</button><small class="vq-why" hidden></small></li>`).join('')}</ol>
        <p class="vq-sig">민재가</p></div>
      <div class="vq-mside"><div class="vq-mfig">${person('#0ea5e9', 'paper')}<span class="vq-bub">이렇게 쓰면 될까? 고쳐 줘</span></div>
        <p class="vq-mtip">진짜 사과가 <b>아닌</b> 문장을 눌러 빼요. 한 번 더 누르면 되살아나요.</p></div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  const lines = [...el.querySelectorAll('.vq-line')];
  lines.forEach(b => b.onclick = () => {
    if (phase !== 1) return;
    const n = +b.dataset.n; cut.has(n) ? cut.delete(n) : cut.add(n);
    b.classList.toggle('cut', cut.has(n)); b.setAttribute('aria-pressed', cut.has(n)); SFX.mid();
    F.say(`뺀 문장 ${cut.size}개`);
  });
  const start = () => {
    phase = 1;
    F.say('진짜 사과가 아닌 문장을 눌러 빼요');
    F.button('다 고쳤어요', check);
    A.timer(SEC, () => { F.say('시간이 다 됐어요. 지금까지 고친 대로 살펴봐요', false); check(); });
  };
  const check = () => {
    if (phase !== 1) return; phase = 2; A.stop(); F.act.innerHTML = '';
    let bad = 0;
    L.forEach((x, n) => {
      const b = lines[n], w = b.parentNode.querySelector('.vq-why'), right = x.ok ? !cut.has(n) : cut.has(n);
      b.disabled = true; w.hidden = false; w.textContent = x.why;
      if (right) { score++; b.classList.add(x.ok ? 'keep' : 'gone'); }
      else { bad++; wrong.push('md-' + x.tag); miss.add(x.tag); b.classList.add('wrong'); w.classList.add('bad'); }
    });
    if (bad) { buzz(false); A.miss(); } else { buzz(true); A.hit(); SFX.win(); }
    F.say(bad ? `${L.length - bad} / ${L.length} 맞았어요. 빨간 문장의 까닭을 읽어 봐요` : '모두 맞았어요! 이제 진짜 사과처럼 보여요', !bad);
    F.button('약속 붙이기', promise).focus({ preventScroll: true });
  };
  const promise = () => {
    F.act.innerHTML = ''; F.say('');
    const ov = document.createElement('div'); ov.className = 'vq-pov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', '약속 붙이기');
    ov.innerHTML = `<div class="vq-pbody"><p class="vq-pq"><b>편지 끝에 붙일 약속</b> 지킬 수 있고 지호를 위한 약속을 <b>모두</b> 골라요.</p>
      <div class="vq-popts">${PR.map(p => `<button class="cp-role" data-p="${p.id}" aria-pressed="false">${esc(p.t)}</button>`).join('')}</div>
      <div class="row-end"><button class="btn primary" id="pgo">다 골랐어요</button></div></div>`;
    F.st.appendChild(ov);
    const sel = new Set();
    ov.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const a = b.dataset.p; sel.has(a) ? sel.delete(a) : sel.add(a); b.classList.toggle('on', sel.has(a)); b.setAttribute('aria-pressed', sel.has(a)); });
    ov.querySelector('#pgo').onclick = () => {
      let pts = 0;
      PR.forEach(p => { const on = sel.has(p.id), b = ov.querySelector(`[data-p="${p.id}"]`); b.disabled = true; if (on === !!p.ok) pts++; else { wrong.push('pr-' + p.id); miss.add(p.ok ? 'promise' : 'force'); } b.classList.add(p.ok ? 'right' : on ? 'miss' : 'dim'); });
      score += pts; buzz(pts === PR.length);
      ov.querySelector('#pgo').remove();
      const badOn = PR.filter(p => !p.ok && sel.has(p.id));
      ov.querySelector('.vq-pbody').insertAdjacentHTML('beforeend', `<p class="vq-pres ${badOn.length || pts < PR.length ? 'bad' : 'good'}">${badOn.length ? esc(badOn.map(p => p.why).join(' ')) : pts < PR.length ? '초록 약속도 붙이면 좋아요. 다시 하지 않겠다는 구체적인 약속이에요.' : '구체적이고 지킬 수 있는 약속이에요. 사과를 받을지는 지호가 정해요.'}</p>`);
      nextBtn(ov.querySelector('.vq-pbody'), '정리 보기', () => { ov.remove(); fin(); });
    };
  };
  const fin = () => keyCard(F, { title: '진짜 사과의 네 가지', four: true,
    points: [
      { i: '분명히', t: '무엇을 잘못했는지 정확히 말해요', miss: miss.has('clear') },
      { i: '마음', t: '상대 마음을 알아줘요. 변명, 떠넘기기, 피해자 탓은 빼요', miss: miss.has('feel') || miss.has('excuse') || miss.has('blame') },
      { i: '되돌리기', t: '피해를 되돌리고, 지킬 수 있는 약속을 해요', miss: miss.has('fix') || miss.has('promise') },
      { i: '지호의 선택', t: byLv({ e: '사과를 받을지는 지호가 정해요. 조건을 걸지 않고, 마무리는 선생님과 함께해요', m: '사과를 받을지는 지호가 정해요. 조건이나 압박 없이, 마무리는 어른과 학교가 함께해요', h: '용서는 피해 학생이 정해요. 학교장 자체해결도 피해 학생과 보호자가 심의위원회를 원하지 않을 때만 할 수 있어요' }), miss: miss.has('deal') || miss.has('force') },
    ],
    note: `점수 ${score} / ${L.length + PR.length}`, next: '다음 라운드로' },
    () => done({ score, max: L.length + PR.length, wrong, skipEnd: true }));
  startPad(F, '진짜 사과 고치기', '7월, 민재가 지호에게 보낼 사과 편지를 보여 줘요. 진짜 사과가 아닌 문장을 눌러 빼고, 끝에 붙일 약속을 골라요.', start);
}
