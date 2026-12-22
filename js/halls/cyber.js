// 정보통신윤리관: 사진 올리기 전 점검 -> 영상 재료와 저작권 -> 하루 시계(스마트폰 과의존 예방). 한 화면 무대와 단계별 핵심 카드.
// 상담: 스마트쉼센터 1599-0075(한국지능정보사회진흥원 운영). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'cyber', title: '디지털 시민의 하루', topic: '정보통신윤리·사이버 중독 예방', color: '#0891b2', cs: '#155e75', mark: '넷',
  genre: '비법 카드와 6라운드: 사진 올리기, 피드 돋보기, 영상 재료, 댓글창 지키기, 사기 문자 격추, 결정의 순간',
  summary: '체험학습 사진을 올리기 전에 지킬 것을 찾고, 남의 저작물을 피해 영상을 만들고, 휴대폰 쓰는 하루를 설계해요.',
  story: {
    e: '가상초등학교 체험학습 날이에요. 친구들과 찍은 사진을 반 누리집에 올리고, 학교 소개 영상도 만들어요. 휴대폰과 함께 보내는 하루도 살펴봐요.',
    m: '가상중학교 체험학습 날이에요. 단체 사진을 SNS에 올리고, 누구나 보는 영상 채널에 올릴 학교 소개 영상도 만들어요. 휴대폰과 함께 보내는 하루도 설계해요.',
    h: '가상고등학교 방송부원이 되어 체험학습 사진과 학교 소개 영상을 공개 채널에 올려요. 초상권, 개인정보, 저작권을 지키고, 내 하루의 화면 시간도 설계해요.',
  },
  go: '편집실로',
  badge: '디지털 시민',
  help: ['1599-0075', '117', '1388'],
  cards: [
    { t: '올리기 전 3초', b: '친구 얼굴, 이름, 학교, 위치가 보이는지 확인해요. 친구가 나온 사진은 허락받고 올려요.' },
    { t: '만든 사람의 권리', b: '음악, 그림, 영상에는 만든 사람의 권리가 있어요. 써도 되는 재료를 고르고 출처를 적어요.' },
    { t: '퍼뜨리기 전 확인', b: '출처 없는 소식, 수상한 링크, 악플은 멈춰요. 사이버폭력은 117, 신고하고 어른에게 알려요.' },
    { t: '화면 시간 지키기', b: '잠자는 시간과 공부 시간엔 알림을 꺼요. 스스로 조절이 어렵다면 스마트쉼센터 1599-0075에 물어요.' },
  ],
  stages: [
    { id: 'post', label: '사진 올리기', title: '올리기 전 3초', what: '사진과 글에서 친구 얼굴, 이름, 위치처럼 고쳐야 할 곳을 찾아 고쳐요.',
      run(el, done, ctx) { cyPost(el, done, ctx); } },
    { id: 'hunt', label: '피드 돋보기', title: 'SNS 피드 돋보기', what: '피드에서 그냥 넘기면 안 되는 게시물을 시간 안에 찾아 눌러요. 엉뚱한 곳은 하트가 줄어요.',
      run(el, done, ctx) { cyHunt(el, done, ctx); } },
    { id: 'copy', label: '영상 재료', title: '학교 소개 영상 만들기', what: '음악, 사진, 그림 가운데 써도 되는 재료만 골라 영상을 채우고 출처를 적어요.',
      run(el, done, ctx) { cyCopy(el, done, ctx); } },
    { id: 'pop', label: '댓글창', title: '댓글창 지키기', what: '올린 영상에 달리는 댓글 가운데 나쁜 댓글만 시간 안에 눌러 가려요. 좋은 댓글을 누르면 하트가 줄어요.',
      run(el, done, ctx) { cyPop(el, done, ctx); } },
    { id: 'shoot', label: '문자 격추', title: '사기 문자 격추', what: '세 줄로 떨어지는 문자 가운데 사기 문자만 발사대를 눌러 맞혀요. 괜찮은 문자는 그냥 내려보내요.',
      run(el, done, ctx) { cyShoot(el, done, ctx); } },
    { id: 'decide', label: '결정의 순간', title: '결정의 순간: 디지털 시민의 하루', what: '시간 막대가 줄기 전에 정해요. 선택마다 계기판과 결말이 달라져요.',
      run(el, done, ctx) { decide(el, done, ctx, CYBER_DC); } },
  ],
  reflect: {
    e: '친구가 나온 사진을 올리기 전에 꼭 할 일과 그 까닭을 써 보세요.',
    m: '사진을 올리거나 남이 만든 자료를 쓸 때 지킬 약속 두 가지를 오늘 체험과 함께 써 보세요.',
    h: '공개된 곳에 올린 사진이나 영상이 나와 친구에게 오래 남는 까닭과, 내 하루의 화면 시간을 지키는 나만의 규칙을 써 보세요.',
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
        four: true, note: `점수 ${score} / ${max}`, next: '피드 돋보기로',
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
  const pk = el.querySelector('#pk');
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
        four: true, note: `점수 ${score} / ${4 + w.max}`, next: '댓글창으로',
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
  const pk = el.querySelector('#pk');
  const paint = i => {
    const t = el.querySelector(`.cy-tile[data-i="${i}"]`), o = off.has(i);
    t.classList.toggle('on', !o); t.querySelector('em').textContent = o ? '휴대폰 꺼 둠' : '휴대폰 켜짐';
    el.querySelector('#sc' + i).classList.toggle('off', o);
  };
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
        note: `점수 ${score} / ${max}`, next: '결말 보기',
      }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
    });
  });
}

// ---- 라운드를 늘린 부분: 피드 돋보기, 댓글창 지키기, 결정의 순간 ----
function cyHunt(el, done, ctx) {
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
    intro: '휴대폰 피드에 그냥 넘기면 안 되는 것 5가지가 있어요. 시간 안에 찾아 눌러요. 엉뚱한 곳을 누르면 하트가 줄어요.',
    say: '멈춰야 할 게시물을 찾아요', sec: { e: 100, m: 80, h: 65 }, next: '영상 만들기',
  });
}

function cyPop(el, done, ctx) {
  popRush(el, done, ctx, {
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
    intro: '학교 소개 영상에 댓글이 달려요. 악플, 신상 털기, 수상한 링크는 사라지기 전에 눌러 가리고 신고해요. 좋은 댓글을 누르거나 나쁜 댓글을 놓치면 하트가 줄어요.',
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
  meters: [{ id: 'respect', label: '존중', color: '#0891b2' }, { id: 'check', label: '확인', color: '#8b5cf6' }, { id: 'balance', label: '균형', color: '#f59e0b' }],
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
    deco: `<svg class="sh-deco" viewBox="0 0 400 250" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="cysg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e7490"/><stop offset="1" stop-color="#164e63"/></linearGradient></defs><rect width="400" height="250" fill="url(#cysg)"/><g fill="#a5f3fc" opacity=".25"><rect x="20" y="30" width="60" height="10" rx="5"/><rect x="300" y="60" width="80" height="10" rx="5"/><rect x="160" y="110" width="70" height="10" rx="5"/><rect x="40" y="160" width="90" height="10" rx="5"/><rect x="280" y="180" width="60" height="10" rx="5"/></g></svg>`,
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
    intro: { e: '휴대폰으로 문자가 쏟아져요. 아래 차단 단추를 누르면 그 줄 맨 아래 문자를 맞혀요. 사기 문자만 맞히고, 괜찮은 문자는 그냥 내려보내요.', m: '문자가 세 줄로 떨어져요. 차단 단추(또는 숫자 1, 2, 3)를 누르면 그 줄 맨 아래 문자를 맞혀요. 사기 문자만 맞히고 괜찮은 문자는 내려보내요. 틀리면 하트가 줄어요.' },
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
    next: '결정의 순간으로',
  });
}
