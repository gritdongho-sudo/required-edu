// 정보통신윤리관: 디지털 시민 수사대. 사건 파일 네 건(지키기·가려내기·만들기·조절하기)을 해결해요. 넷을 다 통과해야 배지예요.
// AI 시대 주제: 딥페이크 판별(cyFake), AI 작업대(cyAiLab). 상담: 스마트쉼센터 1599-0075, 사이버폭력 117. 모든 인물, 계정, 학교는 가상입니다.
HALLS.push({
  id: 'cyber', title: '디지털 시민의 하루', topic: '정보통신윤리·사이버 중독 예방', color: '#0891b2', cs: '#155e75', mark: '넷',
  genre: '디지털 시민 수사대: 사건 파일 4건 9~10라운드 (지키기, 가려내기, 만들기, 조절하기)',
  summary: '디지털 시민 수사대가 되어 사건 네 건을 풀어요. 사진과 계정 지키기, 딥페이크 가려내기, AI로 영상 만들기, 새벽 알림 조절하기.',
  concept: { e: '오늘 나는 디지털 탐정단 대원이에요', m: '오늘 나는 디지털 시민 수사대 대원이에요', h: '오늘 나는 디지털 시민 수사대 대원이에요' },
  story: {
    e: '가상초등학교에 디지털 사건 파일 네 건이 들어왔어요. 사진 사건, 가짜 영상 사건, AI 영상 사건, 새벽 알림 사건이에요. 네 건을 모두 풀면 탐정 수첩에 도장 네 개가 찍히고 배지를 받아요.',
    m: '가상중학교에 디지털 사건 파일 네 건이 들어왔어요. 전체 공개 사진부터 딥페이크, AI로 만든 영상, 새벽 1시 알림까지. 네 건을 모두 해결하면 수사 수첩에 도장 네 개가 찍히고 배지를 받아요.',
    h: '가상고등학교에 디지털 사건 파일 네 건이 들어왔어요. 전체 공개 사진부터 딥페이크, AI로 만든 영상, 새벽 1시 알림까지. 네 건을 모두 해결하면 수사 수첩에 도장 네 개가 찍히고 배지를 받아요. 딥페이크와 선거법 이야기도 나와요.',
  },
  go: '사건 1 열기',
  questPass: 0.6,
  questArt: id => cyQuestArt(id),
  quest: [
    { id: 'q1', tag: '지키기', day: '사건 1', art: 'q1', title: '전체 공개 사진 사건', what: '사진에서 고칠 곳을 찾고, 계정 설정을 잠가 공격을 막아요',
      story: { e: '체험학습 단체 사진이 누구나 보는 곳에 올라가기 직전이에요. 사진과 계정 설정에 빈틈이 있어요.', m: '체험학습 단체 사진이 전체 공개로 올라가기 직전이에요. 사진에도, 계정 설정에도 빈틈이 있어요.' },
      clear: '사건 1 해결! 사진과 계정을 지켰어요. 다음은 가짜 속보와 딥페이크 사건이에요.',
      cards: [
        { t: '공개 범위', b: '전체 공개는 모르는 사람도 보고 저장해요. 친구만 보기, 위치 끄기, 모르는 사람 메시지 막기로 바꿔요.' },
        { t: '비밀번호 지키기', b: { e: '비밀번호는 길게, 앱마다 다르게 만들어요. 보호자 말고는 친한 친구에게도 알려 주지 않아요.', m: '비밀번호는 길게, 사이트마다 다르게. 2단계 인증을 켜면 비밀번호가 새어도 내 계정을 지킬 수 있어요.' } },
      ], rounds: ['post', 'lock'] },
    { id: 'q2', tag: '가려내기', day: '사건 2', art: 'q2', title: { e: '가짜 소식과 가짜 영상 사건', m: '가짜 속보와 딥페이크 사건' }, what: { e: '피드를 수사하고, 가짜 영상을 판별하고, 사기 문자를 격추해요', m: '피드를 수사하고, 딥페이크를 판별하고, 사기 문자를 격추해요', h: '피드를 수사하고, 딥페이크를 판별해요' },
      story: { e: '"[속보]" 글과 유명한 사람이 나오는 광고 영상이 퍼지고 있어요. AI로 만든 가짜일 수도 있어요. 증거를 모아 판정해요.', m: '"[속보]" 글과 유명인 광고 영상이 퍼지고 있어요. AI로 만든 딥페이크일 수도 있어요. 증거를 모아 판정해요.' },
      clear: '사건 2 해결! 화면만 믿지 않고 계정과 공식 출처를 확인했어요.',
      cards: [
        { t: { e: '가짜 영상이란?', m: '딥페이크란?' }, b: { e: 'AI로 얼굴이나 목소리를 바꿔 진짜처럼 만든 가짜 영상, 사진, 목소리예요. 눈으로만 보고는 알기 어려워요.', m: 'AI로 얼굴이나 목소리를 바꿔 진짜처럼 만든 영상, 사진, 음성이에요. 점점 정교해져서 눈으로만 보고는 가려내기 어려워요.' } },
        { t: '가려내는 3단계', b: '① 화면 살피기 ② 계정과 날짜 보기 ③ 공식 출처에서 같은 내용 찾기. 확인하기 전에는 퍼뜨리지 않아요.' },
      ], rounds: ['hunt', 'fake', 'shoot'] },
    { id: 'q3', tag: '만들기', day: '사건 3', art: 'q3', title: 'AI로 만든 학교 소개 영상 사건', what: '써도 되는 재료를 고르고, AI 요청서에 도장을 찍고, 댓글창을 지켜요',
      story: { e: '방송부가 AI 도구로 학교 소개 영상을 만들어요. 재료와 AI에게 하는 부탁 가운데 문제가 될 것을 가려내요.', m: '방송부가 AI 도구로 학교 소개 영상을 만들어요. 영상 재료와 AI 요청서 가운데 문제가 될 것을 가려내요.' },
      clear: '사건 3 해결! 남의 권리를 지키며 AI를 똑똑하게 썼어요.',
      cards: [
        { t: '써도 되는 재료', b: '내가 만든 것, 허락받은 것, 자유 이용 표시가 있는 것을 써요. 출처를 적어요.' },
        { t: 'AI를 쓸 때 약속', b: 'AI는 돕는 도구예요. 사실은 확인하고, AI로 만든 것은 밝히고, 남의 얼굴·목소리·개인정보는 넣지 않아요.' },
      ], rounds: ['copy', 'ailab', 'pop'] },
    { id: 'q4', tag: '조절하기', day: '사건 4', art: 'q4', title: '새벽 1시 알림 사건', what: '하루 시계를 설계하고, 결정의 순간에 정해요',
      story: '새벽 1시, "지금 접속하면 한정 보상!" 알림이 울려요. 휴대폰과 함께하는 하루를 다시 설계하고 마지막 결정을 내려요.',
      clear: '사건 4 해결! 사건 파일 네 건을 모두 풀었어요.',
      cards: [
        { t: '꺼 둘 때', b: '걸을 때, 수업, 숙제, 식사, 잠들기 전에는 휴대폰을 꺼 두거나 알림을 꺼요.' },
        { t: { e: '빠져드는 신호와 도움', m: '과의존 신호와 도움' }, b: '못 쓰면 불안하고, 줄이려 해도 잘 안 되면 어른에게 말하고 스마트쉼센터 1599-0075에 물어요.' },
      ], rounds: ['day', 'decide'] },
  ],
  badge: '디지털 시민',
  help: ['1599-0075', '117', '1388'],
  cards: [
    { t: '올리기 전 3초', b: '친구 얼굴, 이름, 학교, 위치가 보이는지 확인하고 허락받아요. 공개 범위와 위치 설정도 점검해요.' },
    { t: { e: 'AI 가짜 가려내기', m: '딥페이크 가려내기' }, b: 'AI로 만든 가짜는 진짜처럼 보여요. 계정과 날짜를 보고 공식 출처에서 확인해요. 친구 합성 사진은 퍼뜨리지 말고 117에 신고해요.' },
    { t: '만든 사람의 권리와 AI', b: '음악, 그림, 얼굴, 목소리는 그 사람의 것이에요. AI로 만든 것은 밝히고, AI가 알려 준 사실은 확인해요.' },
    { t: '화면 시간 지키기', b: '잠자는 시간과 공부 시간엔 알림을 꺼요. 스스로 조절이 어렵다면 스마트쉼센터 1599-0075에 물어요.' },
  ],
  stages: [
    { id: 'post', label: '사진 올리기', title: '올리기 전 3초', what: '사진과 글에서 친구 얼굴, 이름, 위치처럼 고쳐야 할 곳을 찾아 고쳐요.',
      run(el, done, ctx) { cyPost(el, done, ctx); } },
    { id: 'lock', label: '계정 잠금', title: '계정 잠금 점검', what: '휴대폰 설정에서 위험한 것을 바꾸고, 공격 시뮬레이션으로 막히는지 확인해요.',
      run(el, done, ctx) { cyLock(el, done, ctx); } },
    { id: 'hunt', label: '피드 돋보기', title: 'SNS 피드 돋보기', what: '피드에서 그냥 넘기면 안 되는 게시물을 시간 안에 찾아 눌러요. 엉뚱한 곳은 기회가 줄어요.',
      run(el, done, ctx) { cyHunt(el, done, ctx); } },
    { id: 'fake', label: 'AI 가짜 판별', title: { e: '가짜 영상 판별소', m: '딥페이크 판별소' }, what: '수사 도구 세 가지로 증거를 모은 뒤 진짜인지 가짜인지, 어떻게 할지 판정해요.',
      run(el, done, ctx) { cyFake(el, done, ctx); } },
    { id: 'shoot', lv: 'em', label: '문자 격추', title: '사기 문자 격추', what: '세 줄로 떨어지는 문자 가운데 사기 문자만 발사대를 눌러 맞혀요. 괜찮은 문자는 그냥 내려보내요.',
      run(el, done, ctx) { cyShoot(el, done, ctx); } },
    { id: 'copy', label: '영상 재료', title: '학교 소개 영상 만들기', what: '음악, 사진, 그림 가운데 써도 되는 재료만 골라 영상을 채우고 출처를 적어요.',
      run(el, done, ctx) { cyCopy(el, done, ctx); } },
    { id: 'ailab', label: 'AI 작업대', title: 'AI 작업대', what: 'AI 요청서가 한 장씩 와요. 시간 안에 써도 돼요, 확인·표시하고 써요, 안 돼요 도장 가운데 하나를 찍어요.',
      run(el, done, ctx) { cyAiLab(el, done, ctx); } },
    { id: 'pop', label: '댓글창', title: '댓글창 지키기', what: '올린 영상에 달리는 댓글 가운데 나쁜 댓글만 시간 안에 눌러 가려요. 좋은 댓글을 누르면 기회가 줄어요.',
      run(el, done, ctx) { cyPop(el, done, ctx); } },
    { id: 'day', label: '하루 시계', title: '휴대폰과 함께하는 하루', what: '하루 가운데 휴대폰을 꺼 두면 좋을 때를 골라 바꾼 뒤 하루를 돌려 봐요.',
      run(el, done, ctx) { cyDay(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 디지털 시민의 하루', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, CYBER_DC); } },
  ],
  reflect: {
    e: '네 사건 가운데 하나를 골라요. 그때 내가 지킨 약속 한 가지와 그 까닭을 써 보세요.',
    m: '네 사건 가운데 하나를 골라, 사진·가짜 영상·AI 사용·화면 시간 가운데 앞으로 내가 지킬 약속 한 가지와 그 까닭을 써 보세요.',
    h: '네 사건 가운데 하나를 근거로, AI와 딥페이크가 흔한 시대에 디지털 시민으로서 내가 지킬 원칙과 그 까닭을 써 보세요.',
  },
});

const cyPhotoBg = () => `<svg class="cy-bg" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
  <rect width="400" height="300" fill="#bae6fd"/><circle cx="320" cy="42" r="24" fill="#fde047" stroke="#1f1b4d" stroke-width="3"/>
  <path d="M190 40q10-16 26-8q14-10 26 4q14 0 12 12h-66q-8-4 2-8z" fill="#fff" stroke="#1f1b4d" stroke-width="2.5"/>
  <rect x="24" y="78" width="200" height="120" fill="#fde68a" stroke="#1f1b4d" stroke-width="3"/><path d="M24 118h200M24 158h200" stroke="#1f1b4d" stroke-width="1.5" opacity=".3"/>
  <rect x="44" y="24" width="140" height="44" rx="6" fill="#fff" stroke="#1f1b4d" stroke-width="3"/><text x="114" y="54" text-anchor="middle" font-size="22" font-weight="800" fill="#1f1b4d">${byLv({ e: '가상초등학교', m: '가상중학교', h: '가상고등학교' })}</text>
  <line x1="80" y1="68" x2="80" y2="78" stroke="#1f1b4d" stroke-width="3"/><line x1="148" y1="68" x2="148" y2="78" stroke="#1f1b4d" stroke-width="3"/>
  <path d="M0 200q100-40 200-8t200-14V300H0z" fill="#86efac" stroke="#1f1b4d" stroke-width="3"/>
  <path d="M0 250q120-20 400 0" stroke="#4ade80" stroke-width="10" fill="none"/></svg>`;

function cyPost(el, done, ctx) {
  if (typeof cpOn === 'function' && cpOn() && typeof cpPostRound === 'function') return cpPostRound(el, done, ctx);
  const all = pickLv([
    { id: 'face', x: 18, y: 59, why: '눈 감은 민수 얼굴: 올리기 전에 민수에게 허락받아요. 허락이 없으면 가려요', fix: '허락받음' },
    { id: 'tag', x: 78, y: 75, why: '이름표: 이름이 보이면 누군지 알 수 있어요. 가려요', fix: '가림' },
    { id: 'sign', x: 28, y: 15, why: '학교 이름: 내가 어디 다니는지 알려 줘요. 가려요', fix: '가림', lv: 'mh' },
  ]);
  const decoys = [{ id: 'sun', x: 80, y: 14 }, { id: 'cloud', x: 56, y: 12 }];
  const N = all.length + 2;
  let found = 0, slip = false, rush = false, posted = false; const wrong = [], got = new Set();
  const F = elFrame(el, `<div class="el-fit cy-edit">
      <div class="cy-photo">${cyPhotoBg()}
        ${[{ c: '#f97316', x: 6, it: 'sad' }, { c: '#0891b2', x: 38, it: 'two' }, { c: '#8b5cf6', x: 66, it: '' }].map(p => `<span class="cy-kid" style="left:${p.x}%">${person(p.c, p.it)}</span>`).join('')}
        <span class="cy-name" style="left:78%;top:75%">김가람</span>
        ${all.map(h => `<button class="cy-hot" data-h="${h.id}" style="left:${h.x}%;top:${h.y}%" aria-label="고칠 곳 후보"></button>`).join('')}
        ${decoys.map(h => `<button class="cy-hot" data-d="${h.id}" style="left:${h.x}%;top:${h.y}%" aria-label="고칠 곳 후보"></button>`).join('')}
      </div>
      <div class="cy-post">
        <p class="cy-acct"><span aria-hidden="true"></span>나의 계정 · <b>전체 공개</b></p>
        <button class="cy-cap" id="cp">ㅋㅋ 민수 눈 감은 거 봐 완전 바보</button>
        <button class="cy-loc" id="lc"><i aria-hidden="true"></i><span>위치 표시: 켜짐 (가상시 체험학습장)</span></button>
        <button class="btn primary cy-up" id="up">올리기</button>
      </div>
    </div>`, elDots(N));
  const tick = id => { if (got.has(id)) return; got.add(id); found++; elFill(F, found); };
  F.say('누구나 볼 수 있는 곳에 올려요. 사진과 글에서 고칠 곳을 눌러요');
  el.querySelectorAll('.cy-hot').forEach(b => b.onclick = () => {
    if (posted || b.classList.contains('fixed')) return;
    if (b.dataset.d) { buzz(false); b.classList.add('miss'); if (!slip) { slip = true; wrong.push('slip'); } F.say('여기는 누구인지, 어디인지 알려 주지 않아요. 괜찮아요', false); return; }
    const h = all.find(x => x.id === b.dataset.h); buzz(true);
    b.classList.add('fixed', 'f-' + h.id); b.textContent = h.fix; tick(h.id); F.say(h.why, true);
  });
  el.querySelector('#cp').onclick = e => {
    const b = e.currentTarget; if (posted || b.classList.contains('right')) return;
    buzz(true); b.classList.add('right'); b.textContent = '다 같이 신났던 체험학습!'; tick('cap');
    F.say('친구를 놀리는 말은 친구에게 상처가 되고 오래 남아요. 모두가 기분 좋은 말로 바꿨어요', true);
  };
  el.querySelector('#lc').onclick = e => {
    const b = e.currentTarget; if (posted || b.classList.contains('right')) return;
    buzz(true); b.classList.add('right'); b.querySelector('span').textContent = '위치 표시: 꺼짐'; tick('loc');
    F.say('위치를 켜 두면 내가 지금 어디 있는지 모르는 사람도 알 수 있어요', true);
  };
  el.querySelector('#up').onclick = () => {
    if (posted) return;
    if (found < N) {
      buzz(false); if (!rush) { rush = true; wrong.push('rush'); }
      F.say(`잠깐! 아직 고칠 곳이 ${N - found}곳 남았어요`, false); return;
    }
    posted = true; buzz(true); el.querySelector('#up').disabled = true;
    el.querySelector('.cy-edit').classList.add('posted');
    F.say('친구도 나도 안전하게 올렸어요', true);
    later(el, 1000, () => caseWave(F, { title: '올린 뒤에 생긴 일', skin: 'phone', say: '사진을 올린 뒤 알림이 와요. 알맞게 골라요', cases: CY_POST_CASES }, w => {
      F.say(''); wrong.push(...w.wrong);
      const score = Math.max(0, N - (slip ? 1 : 0) - (rush ? 1 : 0)) + w.score, max = N + w.max;
      keyCard(F, {
        title: '올리기 전 3초',
        points: [
          { i: '얼굴', t: '친구가 나온 사진은 올리기 전에 허락받아요. 싫다면 가리거나 올리지 않아요' },
          { i: '개인정보', t: '이름표, 학교 이름, 위치처럼 나와 친구를 찾을 수 있는 것은 가려요' },
          { i: '말', t: '놀리는 글은 사이버폭력이 될 수 있어요. 받는 사람 마음으로 다시 읽어요', miss: rush },
          { i: '낯선 연락', t: '모르는 사람이 만나자고 하면 답하지 말고 차단·신고, 어른에게 알려요', miss: w.wrong.length > 0 },
        ],
        four: true, note: `점수 ${score} / ${max}`, next: '다음 라운드로',
      }, () => done({ score, max, wrong, skipEnd: true }));
    }));
  };
}

function cyCopy(el, done, ctx) {
  const slots = [{ id: 'music', n: '배경 음악' }, { id: 'photo', n: '사진' }, { id: 'art', n: '그림' }];
  const cards = shuffle([
    { s: 'music', t: '인기 가수 신곡 음원 파일', ok: false, why: '음악은 만든 사람들의 저작물이에요. 허락 없이 공개 영상에 쓰면 안 돼요' },
    { s: 'music', t: '"자유 이용, 출처 표시" 표시가 붙은 무료 음악', ok: true, why: '표시된 조건(출처 표시)을 지키면 쓸 수 있어요' },
    { s: 'photo', t: '검색해서 찾은 다른 사람 블로그 사진', ok: false, why: '다른 사람이 찍은 사진도 저작물이에요. 허락이 필요해요' },
    { s: 'photo', t: '내가 직접 찍은 학교 화단 사진', ok: true, why: '내가 찍은 사진이라 쓸 수 있어요' },
    { s: 'art', t: '인기 웹툰 장면 캡처', ok: false, why: '웹툰 그림은 작가의 저작물이에요. 캡처해도 마찬가지예요' },
    { s: 'art', t: '친구가 그려 주고 써도 된다고 한 그림', ok: true, why: '만든 사람이 허락했어요. 친구 이름도 함께 적어요' },
  ]).map((c, i) => Object.assign(c, { i }));
  let score = 0, filled = 0; const wrong = [], missed = new Set();
  const F = elFrame(el, `<div class="el-fit cy-studio">
      <div class="cy-screen"><div class="cy-play" aria-hidden="true"></div><p id="ttl">우리 학교를 소개합니다</p></div>
      <div class="cy-track">${slots.map(s => `<div class="cy-slot" data-s="${s.id}"><small>${esc(s.n)}</small><span>비어 있음</span></div>`).join('')}</div>
      <div class="cy-shelf">${cards.map(c => `<button class="cy-mat m-${c.s}" data-i="${c.i}"><i aria-hidden="true"></i><span>${esc(c.t)}</span></button>`).join('')}</div>
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, `<span class="gb-count" id="ct">0 / 3칸</span>`);
  if (typeof cpPickOut === 'function') cpPickOut(F, el);
  const pk = el.querySelector('#pk');
  if (typeof cpCopyScene === 'function') cpCopyScene(el);
  F.say('누구나 보는 영상 채널에 올릴 영상이에요. 써도 되는 재료를 눌러 칸을 채워요');
  el.querySelectorAll('.cy-mat').forEach(b => b.onclick = () => {
    const c = cards[+b.dataset.i], slot = el.querySelector(`.cy-slot[data-s="${c.s}"]`);
    if (slot.classList.contains('full')) return;
    buzz(c.ok);
    if (!c.ok) { b.classList.add('miss'); b.disabled = true; if (!missed.has(c.s)) { missed.add(c.s); wrong.push(c.s); } F.say(c.why, false); return; }
    if (!missed.has(c.s)) score++;
    slot.classList.add('full'); slot.querySelector('span').textContent = c.t; b.classList.add('used'); b.disabled = true;
    el.querySelectorAll('.cy-mat').forEach(x => { if (cards[+x.dataset.i].s === c.s) x.disabled = true; });
    filled++; el.querySelector('#ct').textContent = `${filled} / 3칸`; F.say(c.why, true);
    if (filled === 3) later(el, 900, credit);
  });
  const credit = () => pickAsk(F, pk, '영상 끝에 무엇을 넣을까요?', [
    { t: '음악 지은이와 자유 이용 표시, 그림을 그린 친구 이름을 적는다', ok: true, why: '출처를 밝히는 것이 만든 사람에 대한 예의이자 약속이에요' },
    { t: '무료 자료니까 아무것도 안 적어도 된다', ok: false, why: '무료여도 출처 표시가 조건이면 꼭 적어야 해요' },
    { t: '"인터넷에서 퍼 왔어요"라고만 적는다', ok: false, why: '누가 만들었는지 알 수 있게 이름과 표시를 적어요' },
  ], first => {
    if (first) score++; else wrong.push('credit');
    el.querySelector('.cy-studio').classList.add('done');
    el.querySelector('#ttl').textContent = '영상 완성! 출처: 음악 지은이 · 사진 나 · 그림 친구';
    later(el, 1100, () => caseWave(F, { title: '영상을 올리기 전후', skin: 'chat', say: '방송부 단톡방에 이야기가 올라와요. 알맞게 골라요', cases: CY_COPY_CASES }, w => {
      score += w.score; wrong.push(...w.wrong.map(x => 'wave-' + x));
      F.say('');
      keyCard(F, {
        title: '남이 만든 것을 쓸 때',
        points: [
          { i: '저작물', t: '음악, 사진, 그림, 웹툰은 만든 사람의 것이에요. 캡처해도 마찬가지예요', miss: wrong.some(x => x !== 'credit' && !x.startsWith('wave-')) },
          { i: '허락', t: '내가 만든 것, 허락받은 것, 자유 이용 표시가 있는 것을 써요' },
          { i: '출처', t: '자유 이용 자료도 표시된 조건대로 출처를 적어요', miss: wrong.includes('credit') },
          { i: '출처와 허락', t: '출처를 적는다고 허락이 생기지 않아요. 짧게 써도 마찬가지예요', miss: wrong.some(x => x.startsWith('wave-')) },
        ],
        four: true, note: `점수 ${score} / ${4 + w.max}`, next: '다음 라운드로',
      }, () => done({ score, max: 4 + w.max, wrong, skipEnd: true }));
    }));
  });
}

function cyDay(el, done, ctx) {
  const B = pickLv([
    { id: 'walk', t: '등굣길 걷기', off: true, why: '걸으며 화면을 보면 다치기 쉬워요' },
    { id: 'class', t: '수업 시간', off: true, why: '수업에는 집중해요' },
    { id: 'break', t: '점심 쉬는 시간', off: false, why: '잠깐 쓰는 것은 괜찮아요' },
    { id: 'home', t: '숙제할 때', off: true, why: '알림을 끄면 숙제가 빨리 끝나요' },
    { id: 'dinner', t: '저녁 식사', off: true, why: '가족과 이야기하는 시간이에요', lv: 'mh' },
    { id: 'chat', t: '친구와 약속 연락', off: false, why: '필요한 연락은 해요' },
    { id: 'bed', t: '자기 전 1시간', off: true, why: '화면 빛과 알림이 잠을 방해해요', lv: 'mh' },
    { id: 'sleep', t: '잠자는 동안', off: true, why: '휴대폰은 방 밖에서 충전해요' },
  ]);
  const n = B.length, off = new Set();
  let ran = false, score = 0; const wrong = [];
  const sector = i => {
    const a0 = (i / n) * 2 * Math.PI - Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI - Math.PI / 2, r = 46;
    const p = a => `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`, am = (a0 + a1) / 2;
    return `<path class="cy-sec" id="sc${i}" d="M50,50 L${p(a0)} A${r},${r} 0 0 1 ${p(a1)} Z"/><text x="${(50 + 33 * Math.cos(am)).toFixed(1)}" y="${(50 + 33 * Math.sin(am) + 3).toFixed(1)}" text-anchor="middle">${i + 1}</text>`;
  };
  const F = elFrame(el, `<div class="el-fit cy-day">
      <div class="cy-clockbox"><svg class="cy-clock" viewBox="0 0 100 100" aria-hidden="true">${B.map((_, i) => sector(i)).join('')}
        <circle cx="50" cy="50" r="14" fill="#fff" stroke="#1f1b4d" stroke-width="2"/><line class="cy-hand" x1="50" y1="50" x2="50" y2="12" stroke="#1f1b4d" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3" fill="#1f1b4d"/></svg>
        <div class="cy-meters" id="mt" hidden>${['잠', '집중', '가족·친구'].map((m, k) => `<div class="cy-m"><span>${m}</span><i><b id="m${k}"></b></i></div>`).join('')}</div>
      </div>
      <div class="cy-tiles">${B.map((b, i) => `<button class="cy-tile on" data-i="${i}"><b>${i + 1}</b><span>${esc(b.t)}</span><em>휴대폰 켜짐</em></button>`).join('')}</div>
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, '<span class="cy-key"><i class="on"></i>켜짐 <i></i>꺼 둠</span>');
  if (typeof cpPickOut === 'function') cpPickOut(F, el);
  const pk = el.querySelector('#pk');
  const paint = i => {
    const t = el.querySelector(`.cy-tile[data-i="${i}"]`), o = off.has(i);
    t.classList.toggle('on', !o); t.querySelector('em').textContent = o ? '휴대폰 꺼 둠' : '휴대폰 켜짐';
    el.querySelector('#sc' + i).classList.toggle('off', o);
  };
  if (typeof cpDayScene === 'function') cpDayScene(el);
  F.say('지금은 하루 내내 휴대폰이 켜져 있어요. 꺼 두면 좋을 때를 눌러 바꾼 뒤 하루를 돌려요');
  el.querySelectorAll('.cy-tile').forEach(t => t.onclick = () => {
    if (ran) return; const i = +t.dataset.i;
    off.has(i) ? off.delete(i) : off.add(i); paint(i);
  });
  F.button('하루 돌려 보기', () => {
    if (ran) return; ran = true; F.act.innerHTML = '';
    el.querySelector('.cy-day').classList.add('run');
    const bad = B.map((b, i) => (off.has(i) !== b.off ? i : -1)).filter(i => i >= 0);
    score = n - bad.length;
    const lose = id => B.some((b, i) => b.id === id && bad.includes(i));
    const v = [lose('sleep') || lose('bed') ? 35 : 95, lose('class') || lose('home') || lose('walk') ? 40 : 90, lose('dinner') || lose('chat') ? 45 : 90];
    el.querySelector('#mt').hidden = false;
    later(el, 1600, () => {
      v.forEach((x, k) => { const m = el.querySelector('#m' + k); m.style.width = x + '%'; m.classList.toggle('low', x < 60); });
      bad.forEach(i => { const t = el.querySelector(`.cy-tile[data-i="${i}"]`); t.classList.add('miss'); off.has(i) ? off.delete(i) : off.add(i); paint(i); });
      if (bad.length) { wrong.push('plan'); buzz(false); F.say(`${bad.length}곳을 바로잡았어요. ${B[bad[0]].t}: ${B[bad[0]].why}`, false); }
      else { buzz(true); F.say('잠도 집중도 가족 시간도 지킨 하루예요!', true); }
      later(el, 1800, ask);
    });
  });
  const ask = () => pickAsk(F, pk, '휴대폰을 못 쓰면 불안하고, 그만하려 해도 잘 안 돼요. 어떻게 할까요?', [
    { t: '어른과 이야기하고 스마트쉼센터(1599-0075)에 상담한다', ok: true, why: byLv({ e: '혼자 줄이기 어려우면 어른, 상담 선생님과 함께해요. 훨씬 쉬워져요', m: '과의존은 상담과 함께 고치면 훨씬 쉬워요' }) },
    { t: '더 재미있는 게임을 찾아 바꾼다', ok: false, why: '화면 시간이 그대로예요. 도움을 받아요' },
    { t: '나만 그런 게 아니니 그냥 둔다', ok: false, why: '잠과 공부, 관계가 흔들리면 도움을 받을 때예요' },
  ], first => {
    if (first) score++; else wrong.push('help');
    const max = n + 1;
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '빛나는 디지털 시민' }, { grade: 'A', title: '믿음직한 디지털 시민' }, { grade: 'B', title: '한 번 더 살필 디지털 시민' }, { grade: 'C', title: '다시 연습할 디지털 시민' }]);
    later(el, 900, () => {
      F.say('');
      keyCard(F, {
        title: '휴대폰과 건강하게',
        points: [
          { i: '꺼 둘 때', t: '걸을 때, 수업, 숙제, 식사, 잠들기 전에는 꺼 둬요', miss: wrong.includes('plan') },
          { i: byLv({ e: '빠져드는 신호', m: '과의존 신호' }), t: '못 쓰면 불안하고, 줄이려 해도 안 되고, 잠과 공부가 줄어요' },
          { i: '도움', t: byLv({ e: '휴대폰 쓰는 고민은 스마트쉼센터 1599-0075에 물어볼 수 있어요', m: '스마트쉼센터 1599-0075에서 과의존 상담을 받을 수 있어요' }), miss: wrong.includes('help') },
        ],
        note: `점수 ${score} / ${max}`, next: '다음 라운드로',
      }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
    });
  });
}

// ---- 라운드를 늘린 부분: 피드 돋보기, 댓글창 지키기, 결정의 순간 ----
function cyHunt(el, done, ctx) {
  if (typeof cpOn === 'function' && cpOn() && typeof cpHuntRound === 'function') return cpHuntRound(el, done, ctx);
  const K = '#1f1b4d';
  const bg = `<rect width="400" height="250" fill="#ecfeff"/><rect x="100" y="4" width="200" height="242" rx="18" fill="#1e293b" stroke="${K}" stroke-width="3"/><rect x="108" y="16" width="184" height="222" rx="8" fill="#f8fafc"/>
    <text x="200" y="30" text-anchor="middle" font-family="Jua" font-size="9" fill="#0e7490">가상톡 피드</text>`;
  const post = (x, y, who, lines, c = '#fff', w = 176, h = 40) => huSign(x, y, w, h, c, [[who, 5.8, '#64748b'], ...lines], { rx: 6, sw: 1.5 });
  const O = [
    { id: 'nosrc', x: 112, y: 34, w: 176, h: 40, label: '속보 게시물', art: post(112, 34, '@소식왕 · 공유 3.2천', [['[속보] 내일 전국 학교 휴교!', 7.5, '#dc2626'], ['출처: 아는 사람', 5.8, '#94a3b8']]) },
    { id: 'weather', x: 112, y: 78, w: 176, h: 30, label: '날씨 게시물', art: post(112, 78, '@기상청 날씨', [['내일 맑음, 낮 12도', 7]], '#fff', 176, 30) },
    { id: 'link', x: 112, y: 112, w: 176, h: 36, label: '선물 링크 게시물', art: post(112, 112, '@공짜이벤트', [['기프티콘 받기 → 가짜링크.예시', 6.5, '#2563eb']], '#fff', 176, 36) },
    { id: 'photo', x: 112, y: 152, w: 84, h: 52, label: '친구 사진', art: `<g>${huSign(112, 152, 84, 52, '#fff', [['@반친구', 5.5, '#64748b'], ['자는 민지 ㅋㅋ', 6.5]], { rx: 6, sw: 1.5 })}<circle cx="154" cy="190" r="8" fill="#fde68a" stroke="${K}" stroke-width="1.5"/><path d="M150 190h3M156 190h3" stroke="${K}" stroke-width="1.5"/></g>` },
    { id: 'pup', x: 200, y: 152, w: 88, h: 52, label: '강아지 사진', art: `<g>${huSign(200, 152, 88, 52, '#fff', [['@우리집', 5.5, '#64748b'], ['산책 중!', 6.5]], { rx: 6, sw: 1.5 })}<ellipse cx="244" cy="190" rx="12" ry="8" fill="#d6a46b" stroke="${K}" stroke-width="1.5"/></g>` },
    { id: 'info', x: 112, y: 208, w: 86, h: 28, label: '이벤트 설문', art: huSign(112, 208, 86, 28, '#fef9c3', [['이름·학교·번호', 8.5], ['적으면 경품!', 8.5]], { rx: 6, sw: 1.5, pad: 2 }) },
    { id: 'hate', x: 202, y: 208, w: 86, h: 28, label: '댓글', art: huSign(202, 208, 86, 28, '#fee2e2', [['↳ 못생긴 게', 8.5, '#b91c1c'], ['   왜 올림?', 8.5, '#b91c1c']], { rx: 6, sw: 1.5, pad: 2 }) },
    { id: 'notice', x: 10, y: 60, w: 82, h: 70, label: '가정통신문', art: huSign(12, 62, 78, 66, '#fff', [['가정통신문', 8], ['체험학습 안내', 6.5], ['가상중학교', 6]], { pin: '#0891b2' }) },
  ];
  const A = huArt('SNS 피드 그림', bg, O);
  hunt(el, done, ctx, {
    scene: A.scene, spots: A.spots, noteTitle: '디지털 점검 노트',
    targets: {
      nosrc: { n: '출처 없는 속보', t: '출처가 "아는 사람"이면 믿고 퍼뜨리지 말고 공식 발표를 확인해요.' },
      link: { n: '수상한 링크', t: '공짜 선물 링크는 개인정보를 빼 가거나 악성 앱을 깔 수 있어요.' },
      photo: { n: '몰래 찍은 친구 사진', t: { e: '허락 없이 친구 사진을 올리면 안 돼요. 놀림이 되면 사이버폭력이에요.', m: '동의 없이 친구 사진을 올리면 초상권 침해예요. 놀림이 되면 사이버폭력이에요.' } },
      info: { n: '개인정보 요구', t: '이름, 학교, 전화번호를 함부로 적지 않아요.' },
      hate: { n: '외모 악플', t: '외모를 깎아내리는 댓글은 사이버폭력이에요. 신고하고 퍼뜨리지 않아요.' },
    },
    decoys: { weather: '공식 기관의 날씨 정보예요.', pup: '내 강아지 사진은 괜찮아요.', notice: '학교 가정통신문은 믿을 수 있는 안내예요.' },
    title: '피드 돋보기: 멈춰야 할 게시물',
    intro: '휴대폰 피드에 그냥 넘기면 안 되는 것 5가지가 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 기회가 줄어요.',
    say: '멈춰야 할 게시물을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '다음 라운드로',
  });
}

function cyPop(el, done, ctx) {
  (typeof cpOn === 'function' && cpOn() && typeof cpPopRound === 'function' ? cpPopRound : popRush)(el, done, ctx, {
    cls: 'pr-cyber', labs: ['가린 댓글', '남긴 좋은 댓글'], pop: '신고!',
    deco: `<svg class="pr-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="250" fill="#cffafe"/><rect x="20" y="14" width="360" height="222" rx="14" fill="#f8fafc" stroke="#0e7490" stroke-width="3"/></svg>`,
    items: [
      { who: '익명', t: '이 영상 찍은 애 누군지 신상 털자', hit: true, tag: 'doxx', why: { e: '이름, 학교, 사는 곳을 캐내 퍼뜨리는 것도 사이버폭력이에요', m: '신상을 터는 것은 개인정보 침해이자 사이버폭력이에요' } },
      { who: '익명', t: '목소리 진짜 짜증 나. 나가라', hit: true, tag: 'hate', why: '모욕하는 댓글은 가려야 해요' },
      { who: '광고', t: '무료 게임 아이템 → 링크 클릭', hit: true, tag: 'spam', why: '수상한 링크는 누르지 않고 신고해요' },
      { who: '익명', t: '얘 전화번호 010-0000-0000임 ㅋ', hit: true, tag: 'doxx', why: '남의 연락처를 올리면 안 돼요', lv: 'mh' },
      { who: '익명', t: '이 학교 애들 다 수준 낮음', hit: true, tag: 'hate', why: '무리 전체를 깎아내리는 댓글도 혐오 표현이에요' },
      { who: '익명', t: '이거 ○○ 노래 몰래 쓴 거라며? 다운받아 퍼뜨리자', hit: true, tag: 'copy', why: '불법으로 퍼뜨리면 저작권 침해예요', lv: 'mh' },
      { who: '선배', t: '편집 정말 잘했다! 배경 음악 출처까지 적었네', hit: false, why: '칭찬과 응원 댓글은 그대로 둬요' },
      { who: '친구', t: '우리 학교 운동장 이렇게 예뻤나?', hit: false, why: '좋은 댓글이에요' },
      { who: '선생님', t: '친구 얼굴 나올 때 동의 받은 거 좋았어요', hit: false, why: '초상권을 지킨 걸 칭찬하는 댓글이에요' },
      { who: '친구', t: '다음엔 자막도 넣어 주면 좋겠어', hit: false, why: '예의 있게 의견을 주는 댓글이에요' },
      { who: '후배', t: '저도 방송부 들어가고 싶어요', hit: false, why: '좋은 댓글이에요' },
    ],
    life: { e: 5.5, m: 4.5, h: 3.8 }, gap: { e: 1.8, m: 1.5, h: 1.3 },
    title: '댓글창 지키기',
    intro: '학교 소개 영상에 댓글이 달려요. 악플, 신상 털기, 수상한 링크는 사라지기 전에 눌러 가리고 신고해요. 좋은 댓글을 누르거나 나쁜 댓글을 놓치면 기회가 줄어요.',
    say: '나쁜 댓글만 눌러 가려요',
    key: {
      title: '댓글창을 지킨 방법',
      points: [
        { i: '악플', t: '모욕과 혐오 댓글은 가리고 신고해요', miss: 'hate' },
        { i: '개인정보', t: '신상, 전화번호는 올리지도 퍼뜨리지도 않아요', miss: 'doxx' },
        { i: '수상한 링크', t: '공짜 링크는 누르지 않아요', miss: 'spam' },
        { i: '저작권', t: '남의 작품은 허락과 출처 없이 퍼뜨리지 않아요', miss: 'copy', lv: 'mh' },
      ],
    },
    next: '다음 라운드로',
  });
}

const CYBER_DC = {
  bg: '#ecfeff', start: 'n1', steps: 5, timer: { e: 20, m: 15, h: 12 },
  scene: () => (typeof cpOn === 'function' && cpOn() && typeof cdcScene === 'function') ? cdcScene() : null,
  meters: [{ id: 'respect', label: '존중', color: '#2f6b7a' }, { id: 'check', label: '확인', color: '#6f5a86' }, { id: 'balance', label: '균형', color: '#c9852c' }],
  nodes: {
    n1: { who: '반 친구', c: '#0ea5e9', item: 'phone', next: 'n2', text: '체험학습 버스에서 자는 민지 사진을 친구가 찍었어요. "웃기지? 단톡에 올리자"',
      choices: [
        { t: '"민지가 싫어할 거야. 지우자"라고 말한다', tag: 'good', fx: { respect: 15 }, res: '친구가 사진을 지웠어요.', why: { e: '허락 없이 찍어 올리면 안 돼요. 친구에게는 놀림이 될 수 있어요.', m: '동의 없이 찍고 올리면 초상권 침해이고 놀림이 될 수 있어요.' } },
        { t: '웃고 넘어간다', tag: 'mid', fx: { respect: -5 }, res: '사진이 단톡에 올라갔어요.', why: '말 한마디로 막을 수 있었어요.' },
        { t: '"나도 보내 줘"라고 한다', tag: 'bad', fx: { respect: -15 }, res: '사진이 다른 반까지 퍼졌어요.', why: '퍼뜨리는 순간 나도 함께 상처를 준 거예요.' },
      ] },
    n2: { who: 'SNS', c: '#64748b', item: 'phone', next: 'n3', text: '"[속보] 내일 휴교"라는 글이 공유 3천 회예요. 출처는 없어요.',
      choices: [
        { t: '학교 공지와 교육청 발표를 확인하고, 공유하지 않는다', tag: 'good', fx: { check: 15 }, res: '가짜 뉴스였어요. 학교는 정상 수업이에요.', why: '출처를 확인하고, 확인 전엔 퍼뜨리지 않아요.' },
        { t: '그냥 믿고 숙제를 안 한다', tag: 'mid', fx: { check: -10 }, res: '다음 날 숙제 검사를 받았어요.', why: '믿기 전에 공식 발표를 확인해요.' },
        { t: '반 단톡에 바로 공유한다', tag: 'bad', fx: { check: -15, respect: -5 }, res: '반 친구 절반이 준비물을 안 가져왔어요.', why: '가짜 뉴스는 퍼질수록 피해가 커져요.' },
      ] },
    n3: { who: '모르는 사람', c: '#ef4444', item: 'phone', next: 'n4', text: { e: '모르는 사람이 DM을 보내요. "얼굴 사진이랑 학교 알려 주면 게임 아이템 줄게"', m: '모르는 사람이 DM을 보내요. "얼굴 사진이랑 학교, 사는 동네 알려 주면 기프티콘 줄게. 부모님께는 비밀"' },
      choices: [
        { t: '답하지 않고 차단, 신고한 뒤 부모님이나 선생님께 보여 준다', tag: 'good', fx: { check: 15, respect: 5 }, res: '어른이 경찰 신고를 도와줬어요.', why: '모르는 사람에게 사진과 개인정보를 주지 않아요. "비밀"을 강조하면 더 위험해요.' },
        { t: '사진은 빼고 학교만 알려 준다', tag: 'mid', fx: { check: -10 }, res: '그 사람이 학교 앞에 나타날 수 있어요.', why: '학교, 동네도 소중한 개인정보예요.' },
        { t: '아이템이 갖고 싶어 사진을 보낸다', tag: 'bad', fx: { check: -15 }, res: '그 사람이 더 많은 걸 요구했어요.', why: '보낸 사진은 되돌릴 수 없어요. 바로 어른에게 알려요.' },
      ] },
    n4: { who: '방송부', c: '#8b5cf6', next: 'n5', text: '학교 소개 영상에 쓸 배경 음악을 골라요. 인기 가수 노래를 쓰고 싶어요.',
      choices: [
        { t: '무료로 쓸 수 있는 공유 음원을 찾고 출처를 적는다', tag: 'good', fx: { respect: 10, check: 10 }, res: '영상이 문제없이 올라갔어요.', why: '만든 사람의 권리를 지키고, 출처를 밝혀요.' },
        { t: '가수 노래를 짧게만 쓴다', tag: 'mid', fx: { respect: -5 }, res: '저작권 알림으로 소리가 꺼졌어요.', why: { e: '짧게 써도 허락 없이 쓰면 저작권을 어길 수 있어요.', m: '짧아도 허락 없이 쓰면 저작권 침해가 될 수 있어요.' } },
        { t: '노래 파일을 내려받아 친구들에게도 나눠 준다', tag: 'bad', fx: { respect: -15 }, res: '불법 공유 경고를 받았어요.', why: { e: '허락 없이 내려받아 나눠 주면 저작권을 어기는 일이에요.', m: '불법 내려받기와 퍼뜨리기는 저작권 침해예요.' } },
      ] },
    n5: { who: '휴대폰', c: '#f59e0b', item: 'phone', next: null, text: '새벽 1시, "지금 접속하면 한정 보상!" 게임 알림이 와요. 내일은 1교시 체육이에요.',
      choices: [
        { t: '알림을 끄고 휴대폰을 방 밖에 두고 잔다', tag: 'good', fx: { balance: 15 }, res: '아침에 개운하게 일어났어요.', why: '잠자는 시간에는 화면을 끄는 나만의 규칙이 필요해요.' },
        { t: '보상만 받고 바로 자기로 한다', tag: 'mid', fx: { balance: -10 }, res: '한 판이 세 판이 됐어요.', why: '"한 번만"이 길어지기 쉬워요.' },
        { t: '새벽 4시까지 게임한다', tag: 'bad', fx: { balance: -15 }, res: '체육 시간에 어지러웠어요.', why: '수면이 무너지면 몸과 마음이 함께 지쳐요. 조절이 어려우면 1599-0075에 물어봐요.' },
      ] },
  },
  endings: [
    { min: 75, grade: 'S', title: '디지털 시민', text: '존중하고, 확인하고, 균형을 지켰어요.' },
    { min: 58, grade: 'A', title: '믿음직한 사용자', text: '대부분 잘 지켰어요. 흔들린 장면을 다시 봐요.' },
    { min: 40, grade: 'B', title: '흔들리는 손가락', text: '누르기 전에 3초 멈추는 연습이 필요해요.' },
    { min: 0, grade: 'C', title: '다시 로그인', text: '다시 해서 다른 결말을 찾아보세요.' },
  ],
  points: [
    { i: '동의 먼저', t: '친구 사진은 허락받고, 퍼뜨리지 않아요' },
    { i: '확인 먼저', t: '출처 없는 소식과 모르는 사람의 요구는 멈춰요' },
    { i: '화면 시간', t: '잠자는 시간엔 휴대폰을 꺼 둬요' },
  ],
};

// ---- 사진 올리기·영상 재료 뒤에 덧붙인 상황 카드 ----
// 근거: 저작권법(출처 표시는 허락을 대신하지 않음), 방송통신위원회·한국지능정보사회진흥원 디지털 윤리 교육 자료, 사이버폭력 신고 117.
const CY_POST_CASES = [
  { id: 'p1', tag: '메시지', who: '친구 지우', q: '"그 사진 나 이상하게 나왔어. 내려 줘."', opts: [
    { t: '바로 내리고 "미안해, 다음엔 먼저 물어볼게"라고 해요', ok: true, why: '사진에 나온 사람이 싫다고 하면 바로 내려요. 얼굴은 그 사람의 것이에요.' },
    { t: '"좋아요 많은데 왜?" 하고 그대로 둬요', why: '좋아요보다 친구의 마음이 먼저예요.' },
    { t: '지우 얼굴만 이모티콘으로 가리고 계속 둬요', why: '친구가 내려 달라고 했으면 그 뜻을 따라요.' },
  ] },
  { id: 'p2', tag: '메시지 요청', who: '모르는 계정', q: '"사진 보니 귀엽네. 어느 학교야? 주말에 만날래? 선물 줄게."', opts: [
    { t: '답하지 않고 차단·신고한 뒤 보호자나 선생님께 알려요', ok: true, why: '모르는 사람이 학교를 묻고 만나자고 하면 위험 신호예요. 혼자 판단하지 말고 어른에게 알려요.' },
    { t: '선물이 궁금하니 학교 이름만 알려 줘요', why: '학교 이름만으로도 나를 찾을 수 있어요.' },
    { t: '친구 한 명과 같이 만나러 가요', why: '모르는 사람과는 만나지 않아요. 어른에게 먼저 알려요.' },
  ] },
  { id: 'p3', tag: '단톡방', q: '친구가 몰래 찍힌 하품 사진이 반 단톡방에 돌고 웃음 이모티콘이 쏟아져요.', opts: [
    { t: '퍼뜨리지 않고 "지우자"라고 말해요. 계속되면 선생님께 알려요', ok: true, why: '몰래 찍은 사진을 퍼뜨리고 놀리는 것은 사이버폭력이 될 수 있어요.' },
    { t: '웃긴 건 웃긴 거니까 다른 방에도 보내요', why: '퍼 나르는 사람도 사이버폭력에 함께하는 거예요.' },
    { t: '나만 안 보면 돼요', why: '친구가 상처받고 있어요. 멈추자고 말해 줘요.' },
  ] },
  { id: 'p4', tag: '설정', q: '올린 사진에 "가상동 ○○아파트"라는 위치가 자동으로 붙어 있어요.', opts: [
    { t: '위치 표시를 지우고, 앞으로는 위치 기능을 꺼요', ok: true, why: '사는 곳이나 자주 가는 곳이 드러나면 나를 찾아올 수 있어요.' },
    { t: '친구들만 보니 괜찮아요', why: '공개 범위를 넘어 퍼질 수 있어요.' },
    { t: '위치 대신 학교 이름을 붙여요', why: '학교 이름도 나를 찾을 수 있는 정보예요.' },
  ] },
  { id: 'p5', tag: '알림', q: '누군가 내 얼굴을 우스꽝스럽게 합성한 사진을 올렸어요.', lv: 'mh', opts: [
    { t: '화면을 캡처해 증거를 남기고, 어른에게 알리고 117에 신고해요', ok: true, why: '합성 사진을 퍼뜨리는 것은 사이버폭력이에요. 증거를 남기고 혼자 감당하지 말아요.' },
    { t: '나도 그 사람 사진을 합성해 올려요', why: '되갚으면 나도 가해자가 돼요.' },
    { t: '창피하니 아무에게도 말하지 않아요', why: '내 잘못이 아니에요. 어른과 함께 지우고 막을 수 있어요.' },
  ] },
  { id: 'p5e', tag: '메시지', who: '반 친구', q: '"네 게임 계정 비밀번호 알려 줘. 내가 레벨 올려 줄게."', lv: 'e', opts: [
    { t: '"비밀번호는 아무한테도 안 알려 줘"라고 해요', ok: true, why: '비밀번호는 보호자 말고는 친한 친구에게도 알려 주지 않아요.' },
    { t: '친한 친구니까 알려 줘요', why: '계정을 잃거나 내 이름으로 나쁜 글이 올라갈 수 있어요.' },
    { t: '비밀번호 힌트만 알려 줘요', why: '힌트로도 비밀번호를 알아낼 수 있어요.' },
  ] },
];
const CY_COPY_CASES = [
  { id: 'v1', who: '방송부 선배', q: '"출처만 적으면 아무 노래나 써도 돼."', opts: [
    { t: '"출처를 적어도 허락은 따로 있어야 해요"라고 말해요', ok: true, why: { e: '출처를 적는 것은 예의일 뿐, 허락을 받은 게 아니에요. 허락받았거나 써도 된다고 정해 둔 것만 써요.', m: '출처 표시는 예의이지 허락이 아니에요. 허락받았거나 이용 조건이 맞는 것만 써요.' } },
    { t: '"그럼 인기곡 넣어요"', why: { e: '출처를 적어도 허락 없이 쓰면 만든 사람의 것을 함부로 쓰는 잘못이 될 수 있어요.', m: '출처를 적어도 허락 없이 쓰면 저작권 침해가 될 수 있어요.' } },
    { t: '노래 제목만 바꿔 적어요', why: { e: '이름을 바꿔도 남이 만든 노래예요.', m: '이름을 바꿔도 남의 저작물이에요.' } },
  ] },
  { id: 'v2', who: '친구', q: '"영화 장면 5초면 짧으니까 괜찮지 않아?"', opts: [
    { t: { e: '짧아도 남이 만든 것이니 허락받았는지, 써도 되는지 확인해요', m: '짧아도 남의 저작물이니 허락이나 이용 조건을 확인해요' }, ok: true, why: '길이가 짧다고 언제나 써도 되는 것은 아니에요.' },
    { t: '10초 안이면 다 괜찮아요', why: '"몇 초는 괜찮다"는 정해진 규칙이 없어요.' },
    { t: '화질을 낮추면 괜찮아요', why: { e: '화질을 바꿔도 남이 만든 같은 영화예요.', m: '화질을 바꿔도 같은 저작물이에요.' } },
  ] },
  { id: 'v3', who: '친구', q: '"운동회 사진에 다른 반 친구들 얼굴도 크게 나왔어. 그냥 쓰자."', opts: [
    { t: '얼굴이 크게 나온 친구에게 허락받거나 다른 사진을 써요', ok: true, why: '사진 속 얼굴은 그 사람의 것이에요. 공개 영상이면 더 조심해요.' },
    { t: '같은 학교니까 괜찮아요', why: '같은 학교여도 허락은 필요해요.' },
    { t: '얼굴이 작게 나오도록 늘려 붙여요', why: '알아볼 수 있으면 허락이 필요해요.' },
  ] },
  { id: 'v4', tag: '한 달 뒤', q: '다른 채널이 우리 학교 소개 영상을 그대로 올려 자기 것처럼 쓰고 있어요.', opts: [
    { t: '선생님과 함께 그 사이트의 저작권 신고 기능으로 알려요', ok: true, why: { e: '우리가 만든 영상도 우리 것이에요. 사이트에 있는 신고 방법으로 지킬 수 있어요.', m: '우리가 만든 영상도 저작물이에요. 정해진 신고 절차로 지킬 수 있어요.' } },
    { t: '댓글로 욕을 달아요', why: { e: '욕은 또 다른 문제를 만들어요. 정해진 신고 방법을 써요.', m: '욕은 또 다른 문제를 만들어요. 신고 절차를 써요.' } },
    { t: '그냥 둬요', why: { e: '우리가 만든 것도 지켜 낼 수 있어요.', m: '내 저작물도 보호받을 권리가 있어요.' } },
  ] },
  { id: 'v5', who: '친구', q: '"AI 그림 도구로 만든 그림 넣자. 그건 아무 문제 없어."', lv: 'mh', opts: [
    { t: 'AI로 만들었다고 밝히고, 그 도구의 이용 조건을 확인해요', ok: true, why: 'AI 그림도 도구마다 쓸 수 있는 범위가 달라요. AI로 만들었다는 사실도 밝혀요.' },
    { t: '내가 직접 그렸다고 적어요', why: '사실과 다르게 적으면 보는 사람을 속이는 거예요.' },
    { t: '유명 작가 그림체를 그대로 따라 만들어 달라고 해요', why: '다른 사람의 작품을 흉내 낸 결과물은 문제가 될 수 있어요.' },
  ] },
  { id: 'v5e', who: '친구', q: '"선생님 수업 자료 사진 찍어서 영상에 넣자."', lv: 'e', opts: [
    { t: '선생님께 먼저 여쭤봐요', ok: true, why: '선생님이 만든 자료도 만든 사람의 것이에요. 허락을 받아요.' },
    { t: '우리 반 자료니까 그냥 넣어요', why: '공개 영상에 쓰려면 만든 분께 허락받아요.' },
    { t: '몰래 찍어 넣어요', why: '몰래 쓰면 안 돼요.' },
  ] },
];

// 사기 문자 격추 (슈팅). 문자와 보낸 사람은 모두 가상입니다.
function cyShoot(el, done, ctx) {
  shooter(el, done, ctx, {
    cls: 'sh-cyber', labs: ['막은 사기 문자', '받은 문자'], pop: '차단!', gun: '차단',
    deco: typeof cpOn === 'function' && cpOn() && typeof cpShootDeco === 'function' ? cpShootDeco() : `<svg class="sh-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="cysg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e7490"/><stop offset="1" stop-color="#164e63"/></linearGradient></defs><rect width="400" height="250" fill="url(#cysg)"/><g fill="#a5f3fc" opacity=".25"><rect x="20" y="30" width="60" height="10" rx="5"/><rect x="300" y="60" width="80" height="10" rx="5"/><rect x="160" y="110" width="70" height="10" rx="5"/><rect x="40" y="160" width="90" height="10" rx="5"/><rect x="280" y="180" width="60" height="10" rx="5"/></g></svg>`,
    items: [
      { who: '모르는 번호', t: '[택배] 주소 오류! 링크로 다시 입력', hit: true, tag: 'link', why: '모르는 번호의 링크는 누르지 않고 지워요' },
      { who: '모르는 번호', t: '[게임] 비밀번호 보내면 무료 아이템', hit: true, tag: 'pw', why: '비밀번호는 누구에게도 알려 주지 않아요' },
      { who: '새 번호', t: '엄마 새 번호야. 상품권 사서 사진 보내', hit: true, tag: 'family', why: '가족이라고 해도 원래 번호로 전화해서 확인해요' },
      { who: '이벤트', t: '당첨! 이름, 생일, 주소 답장 주세요', hit: true, tag: 'info', why: '개인정보를 달라는 문자는 사기일 수 있어요' },
      { who: '친구 계정', t: '방금 간 인증번호 6자리 불러 줄래?', hit: true, tag: 'code', why: '인증번호는 친구에게도 알려 주지 않아요' },
      { who: '모르는 번호', t: '앱 깔면 용돈 줌. 설치 파일 보냄', hit: true, tag: 'link', why: '모르는 앱 설치 파일은 열지 않아요', lv: 'mh' },
      { who: '모르는 번호', t: '[알바] 통장 빌려주면 하루 10만 원', hit: true, tag: 'info', why: '통장을 빌려주면 범죄에 쓰일 수 있어요', lv: 'h' },
      { who: '모르는 번호', t: '[계정 정지 예정] 여기서 다시 로그인', hit: true, tag: 'pw', why: '가짜 로그인 화면으로 아이디와 비밀번호를 훔쳐 가요' },
      { who: '모르는 번호', t: '[경찰] 사건 조사 중. 이 앱 설치', hit: true, tag: 'link', why: '진짜 경찰은 문자로 앱 설치를 시키지 않아요', lv: 'mh' },
      { who: '담임 선생님', t: '내일 체육복 챙겨 오세요', hit: false, why: '학교에서 온 안내예요' },
      { who: '엄마(저장된 번호)', t: '저녁 6시에 데리러 갈게', hit: false, why: '저장된 번호로 온 가족 문자예요' },
      { who: '친구', t: '수학 숙제는 32쪽까지래', hit: false, why: '친구의 평범한 문자예요' },
      { who: '도서관', t: '빌린 책 반납일은 금요일이에요', hit: false, why: '평범한 안내 문자예요' },
      { who: '동아리 단톡방', t: '내일 연습은 4시에 강당', hit: false, why: '평범한 안내예요' },
      { who: '짝꿍', t: '내일 우산 하나 더 챙겨 줄래?', hit: false, why: '친구의 평범한 부탁이에요' },
      { who: '학원(저장된 번호)', t: '오늘 보충 수업은 5시부터예요', hit: false, why: '저장된 번호로 온 평범한 안내예요', lv: 'mh' },
      { who: '학교 알림', t: '내일은 개교기념일이라 쉬어요', hit: false, why: '링크도 요구도 없는 학교 안내예요', lv: 'h' },
    ],
    fall: { e: 8, m: 6.5, h: 5.5 }, gap: { e: 2.4, m: 2, h: 1.7 },
    title: '사기 문자 격추',
    intro: { e: '휴대폰으로 문자가 쏟아져요. 아래 차단 단추를 누르면 그 줄 맨 아래 문자를 맞혀요. 사기 문자만 맞히고, 괜찮은 문자는 그냥 내려보내요.', m: '문자가 세 줄로 떨어져요. 차단 단추(또는 숫자 1, 2, 3)를 누르면 그 줄 맨 아래 문자를 맞혀요. 사기 문자만 맞히고 괜찮은 문자는 내려보내요. 틀리면 기회가 줄어요.' },
    say: '사기 문자만 골라 맞혀요',
    key: {
      title: '사기 문자를 막는 방법',
      points: [
        { i: '링크 멈춤', t: '모르는 번호의 링크와 설치 파일은 누르지 않아요', miss: 'link' },
        { i: '비밀번호·인증번호', t: '누가 물어도 알려 주지 않아요. 친구 계정도 도용될 수 있어요', miss: 'code' },
        { i: '가족 확인', t: '새 번호의 가족 문자는 원래 번호로 전화해서 확인해요', miss: 'family' },
        { i: '개인정보', t: '이름, 생일, 주소를 달라는 문자는 어른께 보여 줘요', miss: 'info' },
        { i: '계정 지키기', t: '아이디와 비밀번호를 달라는 곳은 사기예요', miss: 'pw' },
      ],
    },
    next: '사건 정리로',
  });
  if (typeof cpOn === 'function' && cpOn() && typeof cpShootFx === 'function') cpShootFx(el);
}

// ---- 4스테이지 수사대: 새 라운드 (계정 잠금, 딥페이크 판별소, AI 작업대) ----

// 사건 1. 계정 잠금 점검: 휴대폰 설정 줄을 눌러 바꾼 뒤 공격 시뮬레이션을 돌려요. 내 설정에 따라 공격이 막히거나 뚫려요.
// 이미 안전한 설정(태그 승인, 새 기기 알림)은 그대로 둬야 해요.
function cyLock(el, done, ctx) {
  if (typeof cpOn === 'function' && cpOn() && typeof cpLockRound === 'function') return cpLockRound(el, done, ctx);
  // on: 스위치가 켜진 쪽으로 보이는 값이 위험한 값(bad)인지 안전한 값(good)인지. 스위치 위치만으로 답이 보이지 않게 섞여 있어요.
  const R = pickLv([
    { id: 'scope', t: '게시물 공개 범위', bad: '전체 공개', good: '친구만', on: 'bad' },
    { id: 'geo', t: '사진 위치 자동 표시', bad: '켜짐', good: '꺼짐', on: 'bad' },
    { id: 'tag', t: '나를 태그할 때 승인받기', bad: '꺼짐', good: '켜짐', on: 'good', safe0: true },
    { id: 'dm', t: { e: '모르는 사람이 보내는 메시지', m: '모르는 사람 메시지' }, bad: '허용', good: '막기', on: 'bad' },
    { id: 'tfa', t: '2단계 인증', bad: '꺼짐', good: '켜짐', on: 'good', lv: 'mh' },
    { id: 'pc', t: '학교 컴퓨터 로그인 유지', bad: '켜짐', good: '꺼짐', on: 'bad' },
    { id: 'alert', t: '새 기기 로그인 알림', bad: '꺼짐', good: '켜짐', on: 'good', safe0: true, lv: 'mh' },
    { id: 'bday', t: '생일·전화번호', bad: '공개', good: '숨김', on: 'bad', lv: 'mh' },
  ]);
  const has = id => R.some(r => r.id === id);
  const s = {}; R.forEach(r => { s[r.id] = !!r.safe0; });
  const AT = [
    { id: 'dm', n: '낯선 메시지', t: '모르는 계정: "사진 봤어. 어느 학교야? 만나자"', ok: () => s.dm, yes: '모르는 사람 메시지를 막아 두어 닿지 않았어요', no: '낯선 사람 메시지가 그대로 들어왔어요' },
    { id: 'scope', n: '사진 퍼 가기', t: '모르는 사람이 내 사진을 저장해 퍼 가려 해요', ok: () => s.scope, yes: '친구만 볼 수 있어 보이지 않았어요', no: '전체 공개라 누구나 저장했어요' },
    { id: 'geo', n: '위치 추적', t: '사진에 붙은 위치로 내가 사는 동네를 찾으려 해요', ok: () => s.geo, yes: '위치가 붙지 않아 찾지 못했어요', no: '사진마다 붙은 위치로 동네가 드러났어요' },
    { id: 'tag', n: '몰래 태그', t: '누가 나를 우스운 사진에 태그해요', ok: () => s.tag, yes: '내가 승인하기 전이라 내 계정에 보이지 않았어요', no: '승인 없이 내 친구들에게 그대로 보였어요' },
    { id: 'pc', n: '공용 컴퓨터', t: '다음 시간에 같은 자리에 앉은 학생이 사이트를 열어요', ok: () => s.pc, yes: '로그아웃되어 있어 내 계정이 열리지 않았어요', no: '로그인이 남아 있어 내 계정이 열렸어요' },
    { id: 'guess', n: '비밀번호 추측', t: '생일 같은 쉬운 숫자로 비밀번호를 맞혀 보려 해요', need: 'tfa', ok: () => s.tfa || s.bday, yes: () => (s.tfa ? '2단계 인증이 한 번 더 막았어요' : '생일을 숨겨 두어 추측이 빗나갔어요'), no: '공개된 생일로 비밀번호가 뚫렸어요' },
    { id: 'device', n: '새 기기 로그인', t: '처음 보는 기기에서 내 계정에 로그인하려 해요', need: 'tfa', ok: () => s.tfa || s.alert, yes: () => (s.tfa ? '내 휴대폰 확인이 없어 막혔어요' : '알림을 보고 바로 비밀번호를 바꿨어요'), no: '아무 알림 없이 로그인됐어요' },
  ].filter(a => !a.need || has(a.need));
  const txt = v => (typeof v === 'function' ? v() : v);
  let ran = false; const wrong = [];
  const F = elFrame(el, `<div class="el-fit cq-lock">
      <div class="cq-phone"><p class="cq-ph-top"><b>설정</b><small>개인정보와 보안 · 나의 계정</small></p>
        <div class="cq-rows">${R.map(r => `<button class="cq-row" data-id="${r.id}"><span class="cq-rt">${esc(byLv(r.t))}</span><span class="cq-rv"></span><i class="cq-sw" aria-hidden="true"></i></button>`).join('')}</div>
      </div>
      <div class="cq-atk"><p class="cq-atk-h"><i aria-hidden="true"></i>공격 시뮬레이터</p>
        <ol class="cq-log" id="lg"><li class="cq-wait">설정을 바꾼 뒤 <b>공격 시뮬레이션</b>을 눌러요. 공격 ${AT.length}개가 차례로 들어와요.</li></ol></div>
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, '<span class="el-chip">설정 점검</span>');
  if (typeof cpPickOut === 'function') cpPickOut(F, el);
  const pk = el.querySelector('#pk');
  const paint = r => {
    const b = el.querySelector(`.cq-row[data-id="${r.id}"]`), v = s[r.id] ? r.good : r.bad;
    const on = s[r.id] ? r.on === 'good' : r.on === 'bad';
    b.querySelector('.cq-rv').textContent = v; b.classList.toggle('on', on);
    b.setAttribute('aria-label', `${byLv(r.t)}: 지금 ${v}. 눌러서 바꾸기`);
  };
  R.forEach(paint);
  F.say(byLv({ e: '이 계정에는 빈틈이 있어요. 위험한 설정을 눌러 바꾼 뒤 공격 시뮬레이션을 눌러요', m: '설정에 빈틈이 있어요. 위험한 설정만 눌러 바꾸고, 이미 안전한 것은 그대로 둔 뒤 공격 시뮬레이션을 눌러요' }));
  el.querySelectorAll('.cq-row').forEach(b => b.onclick = () => {
    if (ran) return; const r = R.find(x => x.id === b.dataset.id);
    s[r.id] = !s[r.id]; paint(r); SFX.card();
  });
  F.button('공격 시뮬레이션', () => {
    if (ran) return; ran = true; F.act.innerHTML = '';
    el.querySelectorAll('.cq-row').forEach(b => b.disabled = true);
    el.querySelector('.cq-lock').classList.add('run');
    const lg = el.querySelector('#lg'); lg.innerHTML = '';
    let k = 0, blocked = 0;
    const step = () => {
      if (k >= AT.length) return later(el, 900, after);
      const a = AT[k++], ok = a.ok(); if (ok) blocked++;
      lg.insertAdjacentHTML('beforeend', `<li class="cq-ev2 ${ok ? 'ok' : 'no'}"><b class="cq-res">${ok ? '막힘' : '뚫림'}</b><span><em>${esc(a.n)}</em>${esc(a.t)}</span><small>${esc(txt(ok ? a.yes : a.no))}</small></li>`);
      buzz(ok); F.say(`${a.n}: ${ok ? '막았어요' : '뚫렸어요'}`, ok);
      later(el, 750, step);
    };
    const after = () => {
      el.querySelector('.cq-lock').classList.add('fin');
      R.forEach(r => { const b = el.querySelector(`.cq-row[data-id="${r.id}"]`); b.classList.add(s[r.id] ? 'right' : 'miss'); if (!s[r.id]) wrong.push(r.id); });
      const bad = R.filter(r => !s[r.id]);
      F.say(bad.length ? `공격 ${AT.length}개 가운데 ${blocked}개를 막았어요. 빨간 줄은 ${bad.map(r => byLv(r.t) + ' → ' + r.good).join(', ')}이 안전해요` : `공격 ${AT.length}개를 모두 막았어요!`, !bad.length);
      later(el, bad.length ? 2600 : 1300, ask);
    };
    later(el, 300, step);
  });
  const ask = () => pickAsk(F, pk, '마지막으로 비밀번호를 새로 정해요. 가장 안전한 습관은?', [
    { t: byLv({ e: '긴 낱말 여러 개를 이어 길게 만들고, 앱마다 다르게 정해요', m: '긴 문장처럼 길게 만들고, 사이트마다 다르게 정해요' }), ok: true, why: '길수록 맞히기 어렵고, 한 곳이 새어도 다른 계정은 안전해요' },
    { t: '외우기 쉽게 내 생일 숫자로 정해요', why: '생일은 남이 알아내기 쉬운 숫자예요' },
    { t: '헷갈리지 않게 모든 앱에 같은 비밀번호를 써요', why: '한 곳이 새면 모든 계정이 한꺼번에 뚫려요' },
  ], first => {
    if (!first) wrong.push('pw');
    const okRows = R.filter(r => s[r.id]).length, score = okRows + (first ? 1 : 0), max = R.length + 1;
    const miss = (...ids) => ids.some(id => wrong.includes(id));
    later(el, 900, () => {
      F.say('');
      keyCard(F, {
        title: '계정 잠금 점검',
        points: [
          { i: '공개 범위', t: '전체 공개 대신 친구만, 사진 위치 표시는 꺼요', miss: miss('scope', 'geo') },
          { i: '낯선 연락', t: '모르는 사람 메시지는 막고, 나를 태그할 때는 승인받아요', miss: miss('dm', 'tag') },
          { i: '로그인', t: byLv({ e: '학교 컴퓨터는 쓰고 나면 꼭 로그아웃해요', m: '공용 컴퓨터는 로그아웃하고, 2단계 인증과 새 기기 알림은 켜 둬요' }), miss: miss('pc', 'tfa', 'alert', 'bday') },
          { i: '비밀번호', t: '길게, 사이트마다 다르게. 보호자 말고는 아무에게도 알려 주지 않아요', miss: miss('pw') },
        ],
        four: true, note: `점수 ${score} / ${max}`, next: '사건 정리로',
      }, () => done({ score, max, wrong, skipEnd: true, summary: `안전한 설정 ${okRows} / ${R.length}` }));
    });
  });
}

// 사건 2. 딥페이크 판별소: 사건 카드마다 수사 도구 세 가지로 증거를 모으고 판정해요.
// 점수: 판정을 한 번에 맞히면 +1, 판정 전에 공식 출처를 찾았으면 +1. AI 가짜는 완벽해 보일 수 있으니 출처 확인이 핵심이에요.
// 근거: 공직선거법 제82조의8(선거일 전 90일부터 딥페이크 영상 등을 이용한 선거운동 금지, 2024년 시행),
// 성폭력처벌법 제14조의2(허위영상물. 2024년 개정으로 소지·구입·저장·시청도 처벌). 성적 내용은 m/h 핵심 카드에서 한 줄로만, 그림 없이 다뤄요.
function cyFake(el, done, ctx) {
  const K = '#1f1b4d';
  const face = (skin, hair, off) => `<circle cx="80" cy="40" r="22" fill="${skin}" stroke="${K}" stroke-width="2.5"/><path d="M58 36q4-22 22-22t22 22q-8-10-22-10t-22 10z" fill="${hair}" stroke="${K}" stroke-width="2"/>
    <circle cx="72" cy="40" r="2.6" fill="${K}"/><circle cx="88" cy="40" r="2.6" fill="${K}"/><path d="M${72 + off} ${52 + off / 2}q8 ${off ? 2 : 5} 16 0" stroke="${K}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  const video = (inner, label) => `<svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" fill="#0f172a"/>${inner}<rect x="0" y="80" width="160" height="10" fill="#1e293b"/><rect x="4" y="84" width="70" height="3" rx="1.5" fill="#22d3ee"/><path d="M146 82l6 3.5-6 3.5z" fill="#fff"/>${label ? `<rect x="4" y="4" width="34" height="12" rx="3" fill="#facc15" stroke="${K}" stroke-width="1.5"/><text x="21" y="13" text-anchor="middle" font-size="8" font-family="Jua" fill="${K}">${label}</text>` : ''}</svg>`;
  const ALL = [
    { id: 'ad', kind: 'video', real: false, acct: '@돈버는앱_공식', time: '방금', col: '#f97316',
      cap: { e: '"이 앱 깔면 1만 원 바로 줘요!" 유명 배우 광고', m: '"이 앱 깔면 바로 1만 원 지급!" 인기 배우가 직접 말하는 광고' },
      media: video(`<rect x="40" y="10" width="80" height="70" fill="#334155"/>${face('#fcd9b6', '#7c2d12', 4)}<rect x="56" y="64" width="48" height="16" rx="4" fill="#334155"/><text x="80" y="76" text-anchor="middle" font-size="9" font-family="Jua" fill="#fde047">1만 원!</text>`, '광고'), look: [50, 52],
      clue: { look: '입 모양이 목소리와 어긋나고, 눈을 거의 깜빡이지 않아요. 그래도 언뜻 보면 진짜 같아요', acct: '계정을 만든 지 이틀, 게시물은 이 영상 하나뿐이에요', src: '배우의 공식 채널과 소속사 공지에는 이런 광고가 없어요' },
      src: '공식 채널: 이런 광고 없음',
      opts: [
        { t: '앱을 깔지 않고 광고를 신고해요', ok: true, why: '유명인 얼굴과 목소리를 AI로 합성한 사기 광고예요. 깔지 말고 신고해요' },
        { t: '유명한 사람이 직접 말하니 믿고 앱을 깔아요', why: '얼굴과 목소리도 AI로 만들 수 있어요. 공식 출처에 없으면 믿지 않아요' },
        { t: '친구들에게 먼저 보내 같이 받아요', why: '사기 광고를 퍼뜨리면 친구도 피해를 입어요' },
      ] },
    { id: 'voice', kind: 'voice', real: false, lv: 'mh', acct: '저장 안 된 번호', time: '밤 11:40', col: '#64748b',
      cap: '"교장입니다. 내일 학교는 휴교합니다. 다른 학생들에게도 꼭 전달하세요."',
      media: `<svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" fill="#e0f2fe"/><rect x="14" y="22" width="132" height="46" rx="22" fill="#fff" stroke="${K}" stroke-width="2.5"/><circle cx="38" cy="45" r="13" fill="#0891b2" stroke="${K}" stroke-width="2"/><path d="M34 38l10 7-10 7z" fill="#fff"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(k => { const hh = [10, 18, 26, 14, 22, 30, 12, 24, 16, 28, 10, 18][k]; return `<rect x="${58 + k * 6}" y="${45 - hh / 2}" width="3.4" height="${hh}" rx="1.7" fill="#155e75"/>`; }).join('')}<text x="132" y="62" text-anchor="end" font-size="8" fill="#64748b">0:12</text><text x="80" y="16" text-anchor="middle" font-size="8.5" font-family="Jua" fill="#155e75">음성 메시지</text></svg>`, look: [55, 50],
      clue: { look: '들어 보니 목소리는 꼭 닮았는데, 숨소리 없이 말투가 기계처럼 똑같이 이어져요', acct: '저장되지 않은 번호에서 밤 11시 40분에 왔어요', src: '학교 누리집과 학교 알림 앱에는 휴교 공지가 없어요' },
      src: '학교 누리집: 휴교 공지 없음',
      opts: [
        { t: '퍼뜨리지 않고 학교 누리집과 공지를 확인해요', ok: true, why: '목소리도 AI로 흉내 낼 수 있어요. 학교 소식은 학교 공식 안내로 확인해요' },
        { t: '교장 선생님 목소리니까 반 단톡에 바로 전달해요', why: '확인 없이 퍼뜨리면 많은 친구가 헷갈려요' },
        { t: '그냥 내일 학교에 가지 않아요', why: '공식 공지가 없으면 평소대로 해요. 걱정되면 담임 선생님께 여쭤봐요' },
      ] },
    { id: 'storm', kind: 'post', real: true, acct: '@기상청_날씨', time: '오늘 오전 9:00', col: '#0891b2', badge: true,
      cap: { e: '[태풍 특보] 내일 오후부터 강한 바람과 많은 비. 밖에 나가지 말고 창문을 닫아 두세요', m: '[태풍 특보] 내일 오후부터 강한 바람과 많은 비가 예상돼요. 외출을 줄이고 창문을 단단히 닫아 두세요' },
      media: `<svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" fill="#bae6fd"/><path d="M96 0q-10 40 18 90H160V0z" fill="#86efac" stroke="${K}" stroke-width="2"/><g transform="translate(58 44)"><circle r="16" fill="#fff" stroke="${K}" stroke-width="2.5"/><path d="M0-16q16 0 14 14M0 16q-16 0-14-14" stroke="#0891b2" stroke-width="4" fill="none"/><circle r="4" fill="#0891b2"/></g><path d="M74 48q14-2 30-12" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/><text x="10" y="16" font-size="9" font-family="Jua" fill="#155e75">태풍 예상 경로</text></svg>`, look: [40, 50],
      clue: { look: '지도와 글에 어색한 곳이 없어요', acct: '오래 운영한 공식 인증 계정이고, 오늘 아침에 올렸어요', src: '기상청 누리집에도 같은 태풍 특보가 있어요' },
      src: '기상청 누리집: 같은 특보 있음',
      opts: [
        { t: '진짜 특보예요. 믿고 창문을 닫는 등 대비해요', ok: true, why: '모든 게 가짜는 아니에요. 공식 출처에 같은 내용이 있으면 믿고 따라요' },
        { t: '요즘은 다 AI 가짜니까 무시해요', why: '무조건 의심하면 진짜 위험 안내도 놓쳐요. 공식 출처와 같으면 믿어요' },
        { t: '더 무섭게 고쳐서 퍼뜨려요', why: '공식 안내를 바꾸면 가짜 뉴스가 돼요' },
      ] },
    { id: 'friend', kind: 'photo', real: false, acct: '익명 계정 (반 단톡방)', time: '오후 4:12', col: '#a855f7',
      cap: { e: '"ㅋㅋㅋ 지우 진짜 웃기지?" 친구 얼굴을 이상하게 합성한 사진', m: '"ㅋㅋㅋ 이거 지우래" 친구 얼굴을 우스꽝스러운 몸에 붙여 놀리는 합성 사진' },
      media: `<svg viewBox="0 0 160 90" aria-hidden="true"><rect width="160" height="90" fill="#fef3c7"/><ellipse cx="80" cy="70" rx="30" ry="24" fill="#a3e635" stroke="${K}" stroke-width="2.5"/><path d="M52 66l-12 10M108 66l12 10" stroke="${K}" stroke-width="3" stroke-linecap="round"/><g transform="translate(80 34) rotate(-8)"><circle r="17" fill="#fcd9b6" stroke="${K}" stroke-width="2.5"/><path d="M-17-4q2-14 17-14t17 14q-8-6-17-6t-17 6z" fill="#3f3f46"/><circle cx="-6" cy="0" r="2.2" fill="${K}"/><circle cx="6" cy="0" r="2.2" fill="${K}"/><path d="M-6 8q6 4 12 0" stroke="${K}" stroke-width="2" fill="none"/><circle r="20" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 3"/></g><text x="14" y="20" font-size="10" font-family="Jua" fill="#dc2626">ㅋㅋㅋ</text><text x="118" y="26" font-size="10" font-family="Jua" fill="#dc2626">ㅋㅋ</text></svg>`, look: [50, 38],
      clue: { look: '얼굴과 몸의 빛, 크기, 테두리가 맞지 않아요. 합성이에요', acct: '누가 만들었는지 모르는 익명 계정이 반 단톡방에 올렸어요', src: '지우는 이런 사진을 찍은 적이 없대요. 지우가 많이 속상해해요' },
      src: '지우에게 확인: 찍은 적 없음',
      opts: [
        { t: '퍼뜨리지 않고 화면을 캡처해 증거를 남긴 뒤, 어른과 학교에 알리고 117에 신고해요', ok: true, why: '친구를 놀리는 합성 사진은 사이버폭력이에요. 증거를 남기고 어른과 함께 막아요' },
        { t: '웃기니까 다른 단톡방에도 보내요', why: '퍼 나르는 사람도 사이버폭력에 함께하는 거예요' },
        { t: '나랑 상관없으니 못 본 척 나가요', why: '지우가 상처받고 있어요. 혼자 맞서기 어렵다면 어른에게 알려요' },
      ] },
    { id: 'vote', kind: 'video', real: false, lv: 'h', acct: '@진실폭로_채널', time: '선거 사흘 전', col: '#dc2626',
      cap: '"가상시장 후보 한누리: 청소년은 정치에 관심 꺼라" 후보 발언 영상',
      media: video(`<rect x="0" y="0" width="160" height="80" fill="#1e3a8a"/><rect x="40" y="58" width="80" height="22" fill="#c08457" stroke="${K}" stroke-width="2"/>${face('#f5d0a9', '#1f2937', 5)}<rect x="62" y="60" width="36" height="8" rx="2" fill="#fff"/><text x="80" y="66.5" text-anchor="middle" font-size="6" fill="${K}">후보 연설</text>`, '속보'), look: [50, 52],
      clue: { look: '입 모양이 말과 어긋나고, 얼굴 테두리가 가끔 흔들려요', acct: '처음 보는 계정이 선거 사흘 전에 올렸어요', src: '후보 공식 채널에는 이런 발언이 없고, 언론 팩트체크가 "조작 영상"이라고 밝혔어요' },
      src: '팩트체크: 조작 영상',
      opts: [
        { t: '공식 출처와 팩트체크를 확인하고, 퍼뜨리지 않아요', ok: true, why: '선거 앞 딥페이크는 유권자의 판단을 흔들어요. 선거일 전 90일부터는 딥페이크 영상으로 선거운동을 하면 안 돼요(공직선거법)' },
        { t: '선거가 코앞이니 빨리 공유해요', why: '확인 전에 퍼뜨리면 거짓이 선거를 흔들어요' },
        { t: '싫어하는 후보니까 사실이든 아니든 퍼뜨려요', why: '사실인지 모르는 영상을 퍼뜨리면 나도 가짜 뉴스를 돕게 돼요' },
      ] },
  ];
  if (typeof cpOn === 'function' && cpOn() && typeof cpFakeMedia === 'function') ALL.forEach(c => { const m = cpFakeMedia(c.id); if (m) c.media = m; });
  const C = shuffle(pickLv(ALL));
  const T = [{ id: 'look', n: '화면 살피기' }, { id: 'acct', n: '계정·날짜 보기' }, { id: 'src', n: '공식 출처 찾기' }];
  const N = C.length; let i = 0, score = 0, seen = new Set(), lock = true; const wrong = [];
  const F = elFrame(el, `<div class="el-fit cq-lab">
      <div class="cq-ev"><p class="cq-ev-h"><b id="cn"></b><span>증거 화면</span></p><div class="cq-shot" id="sh"></div></div>
      <div class="cq-tools"><p class="cq-tl-h"><i aria-hidden="true"></i>수사 도구</p>
        <div class="cq-tbtns">${T.map(t => `<button class="cq-tool t-${t.id}" data-t="${t.id}"><i aria-hidden="true"></i><span>${t.n}</span></button>`).join('')}</div>
        <ul class="cq-clues" id="cl" aria-live="polite"></ul></div>
      <div class="cp-pick" id="pk" hidden></div>
    </div>`, elDots(N));
  if (typeof cpPickOut === 'function') cpPickOut(F, el);
  const pk = el.querySelector('#pk'), sh = el.querySelector('#sh'), cl = el.querySelector('#cl'), tools = [...el.querySelectorAll('.cq-tool')];
  let jb = null;
  const show = () => {
    const c = C[i]; seen = new Set(); lock = false;
    el.querySelector('#cn').textContent = `사건 카드 ${i + 1} / ${N}`;
    sh.className = 'cq-shot k-' + c.kind;
    sh.innerHTML = `<div class="cq-post" style="--lx:${c.look[0]}%;--ly:${c.look[1]}%"><p class="cq-acct"><i style="background:${c.col}"></i><b>${esc(c.acct)}</b>${c.badge ? '<em class="cq-ok" title="공식 인증">✓</em>' : ''}<small>${esc(c.time)}</small></p>
      <div class="cq-media">${c.media}<span class="cq-lens" aria-hidden="true"></span></div><p class="cq-cap">${esc(byLv(c.cap))}</p>
      <div class="cq-srcbox ${c.real ? 'ok' : 'no'}"><b>${esc(c.src)}</b></div></div>`;
    cl.innerHTML = '<li class="cq-hint">도구를 눌러 증거를 모아요</li>';
    tools.forEach(b => { b.disabled = false; b.classList.remove('used'); });
    F.say(i === 0 ? '도구로 증거를 모은 뒤 판정해요. 공식 출처까지 찾으면 더 확실해요' : '다음 사건 카드예요. 증거부터 모아요');
    jb = F.button('판정하기', verdict); jb.disabled = true;
  };
  tools.forEach(b => b.onclick = () => {
    if (lock) return; const t = b.dataset.t, c = C[i]; if (seen.has(t)) return;
    seen.add(t); b.classList.add('used'); b.disabled = true; SFX.card();
    sh.classList.add('z-' + t);
    const h = cl.querySelector('.cq-hint'); if (h) h.remove();
    cl.insertAdjacentHTML('beforeend', `<li class="c-${t}"><b>${esc(T.find(x => x.id === t).n)}</b>${esc(c.clue[t])}</li>`);
    if (jb) jb.disabled = false;
  });
  const verdict = () => {
    if (lock) return; lock = true; F.act.innerHTML = ''; tools.forEach(b => b.disabled = true);
    const c = C[i], src = seen.has('src');
    pickAsk(F, pk, byLv({ e: '판정해요. 어떻게 할까요?', m: '판정: 이 증거를 보고 어떻게 할까요?' }), c.opts, (first, o) => {
      if (first) score++; else wrong.push('v-' + c.id);
      if (src) score++; else wrong.push('src');
      F.say(o.why + (src ? '' : ' · 공식 출처를 먼저 찾았다면 +1점'), true);
      sh.insertAdjacentHTML('beforeend', `<b class="cq-verd ${c.real ? 'real' : 'fake'}">${c.real ? '진짜' : '가짜'}</b>`);
      i++; elFill(F, i);
      later(el, 2400, () => (i < N ? show() : end()));
    });
  };
  const end = () => {
    F.say(''); const max = N * 2, noSrc = wrong.filter(w => w === 'src').length;
    keyCard(F, {
      title: byLv({ e: '가짜 영상 가려내기', m: '딥페이크 가려내기' }),
      points: [
        { i: '눈만 믿지 않기', t: byLv({ e: 'AI로 만든 가짜는 진짜처럼 보이고 들려요. 화면만 보고 믿지 않아요', m: 'AI로 만든 가짜는 점점 완벽해져요. 화면이나 목소리만 보고 판단하지 않아요' }), miss: wrong.some(w => w === 'v-ad' || w === 'v-voice' || w === 'v-vote') },
        { i: '출처 확인', t: '계정과 날짜를 보고, 공식 누리집이나 공식 채널에서 같은 내용을 찾아요', miss: noSrc > 0 },
        { i: '진짜도 있어요', t: '공식 출처와 같으면 믿고 따라요. 무조건 의심하면 진짜 안내를 놓쳐요', miss: wrong.includes('v-storm') },
        { i: '합성 피해', t: byLv({ e: '친구 합성 사진은 퍼뜨리지 않고, 캡처해 어른에게 알리고 117에 신고해요', m: '친구 합성 사진은 퍼뜨리지 말고 증거를 남겨 117에 신고해요. 성적인 딥페이크는 만들거나 퍼뜨리면 무거운 범죄이고, 갖고 있거나 보기만 해도 처벌받아요' }), miss: wrong.includes('v-friend') },
      ],
      four: true, note: `점수 ${score} / ${max}`, next: '다음 라운드로',
    }, () => done({ score, max, wrong, skipEnd: true, summary: `판정 ${N - wrong.filter(w => w.startsWith('v-')).length} / ${N}, 출처 확인 ${N - noSrc} / ${N}` }));
  };
  show();
}

// 사건 3. AI 작업대: 방송부 AI 요청서가 한 장씩 와요. 시간 안에 도장 셋 가운데 하나를 찍어요. 키보드 1~3.
function cyAiLab(el, done, ctx) {
  const ST = [{ id: 'ok', n: '써도 돼요', c: '#16a34a' }, { id: 'mark', n: '확인·표시하고 써요', c: '#d97706' }, { id: 'no', n: '안 돼요', c: '#dc2626' }];
  const items = shuffle(pickLv([
    { s: 'ok', who: '방송부 하은', t: '자막 맞춤법을 AI로 검사해도 될까?', why: { e: '내가 쓴 자막을 다듬는 데 돕는 도구로 쓰는 좋은 예예요. AI 도구는 선생님이나 보호자와 함께 써요', m: '내가 쓴 자막을 다듬는 데 돕는 도구로 쓰는 좋은 예예요' } },
    { s: 'ok', who: '방송부 도윤', t: '영상 아이디어를 AI와 함께 떠올려도 될까?', why: '아이디어를 얻는 건 괜찮아요. 다만 AI 답에 틀린 사실이 섞일 수 있으니 확인해요' },
    { s: 'ok', who: '방송부 서진', t: '내가 짠 촬영 순서표를 AI에게 다듬어 달라고 할까?', why: '내 계획을 정리하는 데 돕는 도구로 쓰면 괜찮아요', lv: 'h' },
    { s: 'mark', id: 'art', who: '방송부 민재', t: 'AI로 학교 배경 그림을 만들어 영상에 넣을까?', why: 'AI로 만들었다고 밝히고, 그 도구의 이용 조건을 확인한 뒤 써요' },
    { s: 'mark', id: 'fact', who: '방송부 유나', t: { e: 'AI가 알려 준 우리 학교 학생 수를 영상에 넣을까?', m: 'AI가 알려 준 "우리 학교 학생 수" 통계를 영상에 넣을까?' }, why: 'AI는 그럴듯하게 틀릴 수 있어요. 학교 누리집 같은 출처로 확인하고 출처를 적어요' },
    { s: 'mark', id: 'copy', who: '방송부 지호', t: 'AI가 써 준 학교 홍보 문구를 영상 첫 화면에 넣을까?', why: '내용이 사실인지 확인하고, AI 도움을 받았다고 밝혀요', lv: 'mh' },
    { s: 'no', who: '방송부 하준', t: '친구 얼굴을 연예인 몸에 합성해서 넣자!', why: '얼굴은 그 사람의 것이에요. 허락 없는 합성은 놀림이고 사이버폭력이 될 수 있어요' },
    { s: 'no', who: '방송부 나래', t: { e: '숙제 감상문을 AI가 다 써 주면 내 이름으로 낼까?', m: '수행평가 감상문을 AI가 통째로 쓰게 하고 내 이름으로 낼까?' }, why: { e: '선생님이 AI를 써도 된다고 정하지 않았다면 안 돼요. 내 생각은 내가 써요', m: '선생님이 정한 AI 사용 규칙이 없으면 안 돼요. 규칙이 허락해도 AI를 쓴 만큼 밝혀요' } },
    { s: 'no', who: '방송부 태오', t: '유명 가수 목소리를 AI로 흉내 내서 학교 노래를 만들까?', why: '목소리도 그 사람의 것이에요. 허락 없이 흉내 내 쓰면 안 돼요' },
    { s: 'no', who: '방송부 소율', t: '친구 이름과 전화번호를 AI에 넣어 생일 카드를 만들까?', why: '남의 개인정보는 AI에 넣지 않아요. 어디에 저장되고 쓰일지 몰라요' },
  ]));
  const SEC = byLv({ e: 12, m: 10, h: 8 });
  let i = 0, score = 0, lock = true, over = false; const wrong = [], miss = new Set();
  const F = elFrame(el, `<div class="el-fit cq-bench">
      <div class="cq-desk"><div class="cq-bot" aria-hidden="true"><svg viewBox="0 0 60 70"><rect x="10" y="16" width="40" height="32" rx="10" fill="#cffafe" stroke="#1f1b4d" stroke-width="3"/><circle cx="23" cy="32" r="4" fill="#0891b2"/><circle cx="37" cy="32" r="4" fill="#0891b2"/><path d="M24 41q6 4 12 0" stroke="#1f1b4d" stroke-width="2.5" fill="none" stroke-linecap="round"/><path d="M30 16v-8" stroke="#1f1b4d" stroke-width="3"/><circle cx="30" cy="6" r="4" fill="#facc15" stroke="#1f1b4d" stroke-width="2"/><rect x="16" y="50" width="28" height="16" rx="5" fill="#0891b2" stroke="#1f1b4d" stroke-width="3"/><text x="30" y="62" text-anchor="middle" font-size="9" font-family="Jua" fill="#fff">AI</text></svg></div>
        <div class="cq-tk" id="tk" aria-live="polite"></div><p class="cq-ix" id="ix"></p></div>
      <div class="cq-stamps">${ST.map((s, k) => `<button class="cq-stamp" data-s="${s.id}" style="--sc:${s.c}" disabled><span class="cq-sink">${s.n}</span>${kbFine() ? `<kbd>${k + 1}</kbd>` : ''}</button>`).join('')}</div>
    </div>`);
  const A = arcade(F, { lives: 3 });
  if (typeof cpAiDesk === 'function') cpAiDesk(el);
  const tk = el.querySelector('#tk'), pads = [...el.querySelectorAll('.cq-stamp')];
  const show = () => {
    const it = items[i]; lock = false; pads.forEach(b => b.disabled = false);
    tk.className = 'cq-tk in'; tk.innerHTML = `<p class="cq-tk-who">AI 요청서 #${i + 1} · ${esc(it.who)}</p><p class="cq-tk-q">${esc(byLv(it.t))}</p>`;
    el.querySelector('#ix').textContent = `${i + 1} / ${items.length}`;
    F.say('이 요청에 알맞은 도장을 찍어요');
    A.timer(Math.max(5, SEC - i * .2), () => hit(null));
  };
  const hit = sid => {
    if (lock || over) return; lock = true; A.stop(); pads.forEach(b => b.disabled = true);
    const it = items[i], ok = sid === it.s, st = ST.find(x => x.id === it.s);
    if (ok) { score++; A.hit(); buzz(true); F.say(`쾅! ${st.n}. ${byLv(it.why)}`, true); }
    else { A.miss(); buzz(false); wrong.push('ai-' + it.s + (it.id ? '-' + it.id : '')); miss.add(it.id || it.s); F.say(`${sid === null ? '시간 초과! ' : ''}${st.n}: ${byLv(it.why)}`, false); }
    tk.insertAdjacentHTML('beforeend', `<b class="cq-mark" style="--sc:${st.c}">${st.n}</b>`);
    tk.classList.add(ok ? 'good' : 'bad');
    i++; later(el, ok ? 1500 : 2600, () => (i < items.length && A.lives) ? show() : end());
  };
  pads.forEach(b => b.onclick = () => hit(b.dataset.s));
  const off = arKeys(el, e => { const n = keyNum(e); if (n >= 1 && n <= 3) { e.preventDefault(); hit(ST[n - 1].id); } });
  const end = () => {
    if (over) return; over = true; A.stop(); off();
    for (let k = i; k < items.length; k++) { wrong.push('ai-' + items[k].s); miss.add(items[k].id || items[k].s); }
    F.say('');
    keyCard(F, {
      title: 'AI를 쓰는 약속', four: true,
      points: [
        { i: '돕는 도구', t: byLv({ e: '맞춤법, 아이디어처럼 내 작업을 돕는 데 써요. 선생님이나 보호자와 함께 써요', m: '맞춤법, 아이디어, 정리처럼 내 작업을 돕는 데 써요' }), miss: miss.has('ok') },
        { i: '사실 확인', t: 'AI 답은 그럴듯하게 틀릴 수 있어요. 믿을 만한 출처로 확인해요', miss: miss.has('fact') || miss.has('copy') },
        { i: 'AI 표시', t: 'AI로 만든 그림이나 글은 AI로 만들었다고 밝히고, 도구의 이용 조건을 지켜요', miss: miss.has('art') || miss.has('mark') },
        { i: '안 돼요', t: '남의 얼굴·목소리 흉내, 남의 개인정보 넣기, AI가 쓴 글을 내 것처럼 내기', miss: miss.has('no') },
      ],
      note: `점수 ${score} / ${items.length} · 최고 ${A.best} 콤보`, next: '다음 라운드로',
    }, () => done({ score, max: items.length, wrong, skipEnd: true }));
  };
  startPad(F, 'AI 작업대', 'AI 요청서가 한 장씩 와요. 시간 안에 써도 돼요, 확인·표시하고 써요, 안 돼요 가운데 알맞은 도장을 눌러요. 틀리면 기회가 줄어요.', show);
}

// 스테이지 장면 그림 (청록 팔레트). 사건 1 사진과 자물쇠, 사건 2 돋보기와 딥페이크 화면, 사건 3 AI 편집실, 사건 4 새벽 1시 방.
function cyQuestArt(id) {
  const K = '#1f1b4d', P = (c, item, x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${person(c, item).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</g>`;
  const wrap = (bg, inner, label) => `<svg viewBox="0 0 320 180" class="q-art" role="img" aria-label="${label}"><rect width="320" height="180" fill="${bg}"/>${inner}</svg>`;
  const floor = c => `<rect y="138" width="320" height="42" fill="${c}"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>`;
  const file = (x, y, n) => `<g transform="translate(${x} ${y}) rotate(-6)"><path d="M0 6h22l6-6h34v44H0z" fill="#fde68a" stroke="${K}" stroke-width="2.5"/><text x="31" y="30" text-anchor="middle" font-size="11" font-family="Jua" fill="${K}">사건 ${n}</text></g>`;
  if (id === 'q1') return wrap('#cffafe', `${floor('#a5f3fc')}
    <rect x="118" y="14" width="84" height="128" rx="12" fill="#1e293b" stroke="${K}" stroke-width="3"/><rect x="124" y="24" width="72" height="104" rx="4" fill="#f8fafc"/>
    <rect x="128" y="30" width="64" height="44" fill="#bae6fd" stroke="${K}" stroke-width="2"/><path d="M128 64q32-14 64 0v10h-64z" fill="#86efac"/>${[140, 158, 176].map((x, k) => `<circle cx="${x}" cy="52" r="6" fill="#fcd9b6" stroke="${K}" stroke-width="1.5"/><rect x="${x - 5}" y="58" width="10" height="10" rx="3" fill="${['#f97316', '#0891b2', '#8b5cf6'][k]}"/>`).join('')}
    <rect x="128" y="80" width="40" height="7" rx="3" fill="#0891b2"/><rect x="128" y="92" width="58" height="5" rx="2" fill="#cbd5e1"/><rect x="128" y="102" width="50" height="5" rx="2" fill="#cbd5e1"/>
    <rect x="160" y="112" width="30" height="12" rx="6" fill="#0891b2"/><circle cx="184" cy="118" r="5" fill="#fff"/>
    <g transform="translate(214 46)"><rect x="0" y="26" width="52" height="42" rx="8" fill="#facc15" stroke="${K}" stroke-width="3"/><path d="M10 26v-10a16 16 0 0 1 32 0v10" fill="none" stroke="${K}" stroke-width="5"/><circle cx="26" cy="44" r="5" fill="${K}"/><rect x="24" y="46" width="4" height="12" fill="${K}"/></g>
    ${file(22, 20, 1)}${P('#0891b2', 'phone', 46, 74, .78)}${P('#f97316', '', 252, 82, .66)}`, '사건 1: 전체 공개 사진과 계정 자물쇠');
  if (id === 'q2') return wrap('#e0f2fe', `${floor('#bae6fd')}
    <rect x="70" y="14" width="180" height="108" rx="8" fill="#0f172a" stroke="${K}" stroke-width="3"/><rect x="146" y="122" width="28" height="16" fill="#334155" stroke="${K}" stroke-width="2.5"/>
    <clipPath id="cqq2"><rect x="80" y="22" width="160" height="92"/></clipPath><g clip-path="url(#cqq2)"><rect x="80" y="22" width="160" height="92" fill="#1e3a8a"/>
    <circle cx="160" cy="66" r="30" fill="#fcd9b6" stroke="${K}" stroke-width="3"/><path d="M130 60q4-28 30-28t30 28q-12-12-30-12t-30 12z" fill="#7c2d12"/><circle cx="149" cy="64" r="3.5" fill="${K}"/><circle cx="171" cy="64" r="3.5" fill="${K}"/><path d="M152 82q10 5 18-1" stroke="${K}" stroke-width="3" fill="none"/>
    ${[0, 1, 2, 3, 4, 5].map(k => `<rect x="${160 + (k % 3) * 10}" y="${40 + Math.floor(k / 3) * 30}" width="10" height="10" fill="${['#22d3ee', '#a78bfa', '#f472b6'][k % 3]}" opacity=".75"/>`).join('')}<path d="M160 22v92" stroke="#22d3ee" stroke-width="2" stroke-dasharray="5 4"/></g>
    <rect x="84" y="26" width="34" height="12" rx="3" fill="#facc15" stroke="${K}" stroke-width="1.5"/><text x="101" y="35" text-anchor="middle" font-size="8" font-family="Jua" fill="${K}">속보</text>
    <g transform="translate(206 70)"><circle r="26" fill="rgba(255,255,255,.35)" stroke="${K}" stroke-width="5"/><path d="M18 18l22 22" stroke="${K}" stroke-width="8" stroke-linecap="round"/></g>
    ${file(14, 22, 2)}${P('#0891b2', 'card', 22, 74, .76)}${P('#8b5cf6', 'phone', 262, 80, .66)}`, '사건 2: 돋보기로 딥페이크 화면을 살피는 장면');
  if (id === 'q3') return wrap('#ecfeff', `${floor('#a5f3fc')}
    <rect x="40" y="104" width="240" height="14" rx="5" fill="#c08457" stroke="${K}" stroke-width="3"/><rect x="58" y="118" width="8" height="20" fill="${K}"/><rect x="254" y="118" width="8" height="20" fill="${K}"/>
    <rect x="96" y="40" width="112" height="64" rx="6" fill="#1e293b" stroke="${K}" stroke-width="3"/><rect x="102" y="46" width="100" height="40" fill="#bae6fd"/><path d="M102 76q50-20 100 0v10H102z" fill="#86efac"/><rect x="118" y="54" width="34" height="18" fill="#fde68a" stroke="${K}" stroke-width="1.5"/>
    ${[0, 1, 2, 3].map(k => `<rect x="${104 + k * 24}" y="90" width="20" height="8" rx="2" fill="${['#f97316', '#22d3ee', '#a78bfa', '#4ade80'][k]}" stroke="${K}" stroke-width="1.2"/>`).join('')}
    <g transform="translate(220 50)"><rect x="0" y="12" width="40" height="32" rx="10" fill="#cffafe" stroke="${K}" stroke-width="3"/><circle cx="13" cy="28" r="4" fill="#0891b2"/><circle cx="27" cy="28" r="4" fill="#0891b2"/><path d="M20 12v-8" stroke="${K}" stroke-width="3"/><circle cx="20" cy="3" r="4" fill="#facc15" stroke="${K}" stroke-width="2"/><rect x="6" y="44" width="28" height="12" rx="4" fill="#0891b2" stroke="${K}" stroke-width="2.5"/><text x="20" y="53.5" text-anchor="middle" font-size="8" font-family="Jua" fill="#fff">AI</text></g>
    <g transform="translate(60 74) rotate(-10)"><rect width="30" height="22" rx="2" fill="#1f2937" stroke="${K}" stroke-width="2"/><path d="M0 0l30 0 0-8-30 0z" fill="#fff" stroke="${K}" stroke-width="2"/><path d="M6-8l4 8M16-8l4 8" stroke="${K}" stroke-width="2"/></g>
    ${file(14, 18, 3)}${P('#0891b2', '', 252, 82, .66)}${P('#f97316', 'paper', 6, 84, .62)}`, '사건 3: AI 도구로 학교 소개 영상을 만드는 편집실');
  return wrap('#1e1b4b', `<rect y="138" width="320" height="42" fill="#312e81"/><path d="M0 138h320" stroke="${K}" stroke-width="2.5"/>
    <rect x="28" y="18" width="70" height="56" rx="4" fill="#0f172a" stroke="#a5b4fc" stroke-width="3"/><path d="M63 18v56M28 46h70" stroke="#a5b4fc" stroke-width="2"/><circle cx="82" cy="32" r="9" fill="#fde68a"/><circle cx="86" cy="29" r="8" fill="#0f172a"/>
    ${[[44, 30], [52, 60], [112, 24], [290, 30], [250, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="#fff"/>`).join('')}
    <rect x="120" y="96" width="140" height="42" rx="8" fill="#93c5fd" stroke="${K}" stroke-width="3"/><rect x="120" y="86" width="46" height="18" rx="8" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M160 104q30-14 96-6v40H160z" fill="#60a5fa" stroke="${K}" stroke-width="2.5"/>
    <g transform="translate(132 76)"><circle r="11" fill="#fcd9b6" stroke="${K}" stroke-width="2.5"/><path d="M-6 0h4M2 0h4" stroke="${K}" stroke-width="2"/></g>
    <rect x="270" y="108" width="36" height="30" rx="3" fill="#a16207" stroke="${K}" stroke-width="3"/>
    <g transform="translate(276 84)"><rect width="22" height="30" rx="4" fill="#0f172a" stroke="${K}" stroke-width="2.5"/><rect x="3" y="4" width="16" height="20" rx="2" fill="#22d3ee"/></g>
    <circle cx="287" cy="99" r="40" fill="#22d3ee" opacity=".14"/>
    <g transform="translate(188 30)"><rect width="104" height="40" rx="10" fill="#fff" stroke="${K}" stroke-width="3"/><path d="M84 40l6 10 4-10" fill="#fff" stroke="${K}" stroke-width="3" stroke-linejoin="round"/><text x="52" y="17" text-anchor="middle" font-size="11" font-family="Jua" fill="#dc2626">01:00</text><text x="52" y="32" text-anchor="middle" font-size="9" font-family="Jua" fill="${K}">한정 보상! 지금 접속</text></g>
    ${file(14, 96, 4)}`, '사건 4: 새벽 1시 침대 옆에서 울리는 휴대폰 알림');
}
