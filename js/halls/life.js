// 생명존중(자살예방)관: 알림 속 신호 보기 -> 운동장 벤치에서 듣기 -> 믿을 어른에게 잇기. 한 화면 무대와 단계별 핵심 카드.
// 방법이나 장소는 다루지 않고, 신호 알아채기와 들어 주기, 어른과 상담 창구로 잇기만 다룹니다. 모든 인물과 학교는 가상입니다.
HALLS.push({
  id: 'life', title: '마음 신호 잇기', topic: '생명존중 (자살예방)', color: '#22c55e', cs: '#15803d', mark: '잇',
  genre: '보고, 듣고, 잇기',
  summary: '친구의 알림 속 마음 신호를 알아채고, 끝까지 들어 주고, 믿을 수 있는 어른에게 함께 가요.',
  story: {
    e: '가상초등학교 5학년 도윤이가 요즘 말이 줄었어요. 도윤이 마음이 보내는 신호를 알아채고, 이야기를 들어 주고, 믿을 수 있는 어른에게 함께 가요.',
    m: '가상중학교 2학년 도윤이의 SNS 알림이 요즘 마음에 걸려요. 마음이 보내는 신호를 알아채고, 끝까지 들어 주고, 믿을 수 있는 어른과 상담 창구로 이어 줘요.',
  },
  go: '알림 확인하기',
  badge: '마음 잇는 사람',
  help: ['109', '1388', 'wee', '112'],
  stages: [
    { id: 'see', label: '보기', title: '도윤이의 알림', what: '휴대전화에 뜨는 알림 가운데 마음에 걸리는 신호를 눌러 핀을 꽂아요.',
      run(el, done, ctx) { lifeSee(el, done, ctx); } },
    { id: 'listen', label: '듣기', title: '운동장 벤치에서', what: '도윤이 말을 듣고 내 대답을 골라요. 마음의 문이 얼마나 열리는지 봐요.',
      run(el, done, ctx) { lifeListen(el, done, ctx); } },
    { id: 'link', label: '잇기', title: '함께 가는 복도', what: '도윤이와 함께 복도를 걸으며 도움을 줄 어른이 있는 문을 골라요.',
      run(el, done, ctx) { lifeLink(el, done, ctx); } },
  ],
  reflect: {
    e: '친구가 힘들어 보일 때 내가 건넬 수 있는 말 한마디와, 함께 찾아갈 어른을 써 보세요.',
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
        { i: '비밀 대신', t: '안전이 걸린 비밀은 약속하지 않고 함께 어른에게 가요', miss: !picks[2] },
      ],
      note: `점수 ${score} / ${turns.length} · 마음의 문 ${Math.round(door / turns.length * 100)}%`, next: '함께 걸어가기',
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
  const end = () => {
    F.say('');
    const max = need + 1;
    const g = endGrade(ctx, score, max, [{ grade: 'S', title: '끝까지 곁에 있은 친구' }, { grade: 'A', title: '마음을 이은 친구' }, { grade: 'B', title: '한 번 더 다가갈 친구' }, { grade: 'C', title: '다시 볼 마음 신호' }]);
    keyCard(F, {
      title: '잇기: 혼자 두지 않기',
      points: [
        { i: '함께 가기', t: '"같이 가자" 힘든 친구를 혼자 보내지 않아요', miss: !together },
        { i: '어른에게', t: '담임, 상담, 보건 선생님, 보호자에게 바로 알려요', miss: tries > need },
        { i: '109', t: '자살예방 상담전화, 24시간. 문자도 109로 보낼 수 있어요' },
        { i: '나도 돌보기', t: '들어 준 나도 마음이 무거울 수 있어요. 나도 상담받아도 돼요' },
      ],
      note: `점수 ${score} / ${max} · 지금 위험하면 112`, next: '결말 보기',
    }, () => done(Object.assign({ score, max, wrong, skipEnd: true }, g)));
  };
}
