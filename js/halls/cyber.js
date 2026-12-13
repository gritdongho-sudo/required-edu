// 정보통신윤리관: 사진 올리기 전 점검 -> 영상 재료와 저작권 -> 하루 시계(스마트폰 과의존 예방). 한 화면 무대와 단계별 핵심 카드.
// 상담: 스마트쉼센터 1599-0075(한국지능정보사회진흥원 운영). 모든 인물과 장소는 가상입니다.
HALLS.push({
  id: 'cyber', title: '디지털 시민의 하루', topic: '정보통신윤리·사이버 중독 예방', color: '#0891b2', cs: '#155e75', mark: '넷',
  genre: '사진 편집기와 영상 편집실, 하루 시계 시뮬레이션',
  summary: '체험학습 사진을 올리기 전에 지킬 것을 찾고, 남의 저작물을 피해 영상을 만들고, 휴대폰 쓰는 하루를 설계해요.',
  story: {
    e: '가상초등학교 체험학습 날이에요. 친구들과 찍은 사진을 반 누리집에 올리고, 학교 소개 영상도 만들어요. 휴대폰과 함께 보내는 하루도 살펴봐요.',
    m: '가상중학교 체험학습 날이에요. 단체 사진을 SNS에 올리고, 누구나 보는 영상 채널에 올릴 학교 소개 영상도 만들어요. 휴대폰과 함께 보내는 하루도 설계해요.',
    h: '가상고등학교 방송부원이 되어 체험학습 사진과 학교 소개 영상을 공개 채널에 올려요. 초상권, 개인정보, 저작권을 지키고, 내 하루의 화면 시간도 설계해요.',
  },
  go: '편집실로',
  badge: '디지털 시민',
  help: ['1599-0075', '117', '1388'],
  stages: [
    { id: 'post', label: '사진 올리기', title: '올리기 전 3초', what: '사진과 글에서 친구 얼굴, 이름, 위치처럼 고쳐야 할 곳을 찾아 고쳐요.',
      run(el, done, ctx) { cyPost(el, done, ctx); } },
    { id: 'copy', label: '영상 재료', title: '학교 소개 영상 만들기', what: '음악, 사진, 그림 가운데 써도 되는 재료만 골라 영상을 채우고 출처를 적어요.',
      run(el, done, ctx) { cyCopy(el, done, ctx); } },
    { id: 'day', label: '하루 시계', title: '휴대폰과 함께하는 하루', what: '하루 시계에서 휴대폰을 꺼 둘 때를 정하고, 하루를 돌려 결과를 봐요.',
      run(el, done, ctx) { cyDay(el, done, ctx); } },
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
    later(el, 1000, () => {
      F.say('');
      const score = Math.max(0, N - (slip ? 1 : 0) - (rush ? 1 : 0));
      keyCard(F, {
        title: '올리기 전 3초',
        points: [
          { i: '얼굴', t: '친구가 나온 사진은 올리기 전에 허락받아요. 싫다면 가리거나 올리지 않아요' },
          { i: '개인정보', t: '이름표, 학교 이름, 위치처럼 나와 친구를 찾을 수 있는 것은 가려요' },
          { i: '말', t: '놀리는 글은 사이버폭력이 될 수 있어요. 받는 사람 마음으로 다시 읽어요', miss: rush },
        ],
        note: `점수 ${score} / ${N}`, next: '영상 만들기',
      }, () => done({ score, max: N, wrong, skipEnd: true }));
    });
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
    later(el, 1100, () => {
      F.say('');
      keyCard(F, {
        title: '남이 만든 것을 쓸 때',
        points: [
          { i: '저작물', t: '음악, 사진, 그림, 웹툰은 만든 사람의 것이에요. 캡처해도 마찬가지예요', miss: wrong.some(w => w !== 'credit') },
          { i: '허락', t: '내가 만든 것, 허락받은 것, 자유 이용 표시가 있는 것을 써요' },
          { i: '출처', t: '자유 이용 자료도 표시된 조건대로 출처를 적어요', miss: wrong.includes('credit') },
        ],
        note: `점수 ${score} / 4`, next: '하루 시계로',
      }, () => done({ score, max: 4, wrong, skipEnd: true }));
    });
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
    { t: '어른과 이야기하고 스마트쉼센터(1599-0075)에 상담한다', ok: true, why: '과의존은 상담과 함께 고치면 훨씬 쉬워요' },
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
          { i: '과의존 신호', t: '못 쓰면 불안하고, 줄이려 해도 안 되고, 잠과 공부가 줄어요' },
          { i: '도움', t: '스마트쉼센터 1599-0075에서 과의존 상담을 받을 수 있어요', miss: wrong.includes('help') },
        ],
        note: `점수 ${score} / ${max}`, next: '결말 보기',
      }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
    });
  });
}
