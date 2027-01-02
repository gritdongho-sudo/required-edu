// PREVIEW ONLY - never merge. "바뀐 장면" button: one tap opens a changed scene directly.
(function(){
  var SCENES = [
    { hall:'cpr', name:'심폐소생술관', items:[
      { t:'체험관 첫 화면: 누르면 피가 도는 몸 안', k:null },
      { t:'30번 누르기: 누를 때마다 심장이 눌려 피가 돌아요', k:1, r:0, then:function(){ click('.cp-spot[data-s="mid"]'); setTimeout(function(){ click('.cp-hand[data-h="lock"]'); }, 500); } },
      { t:'리듬 챌린지: 깊이와 박자에 따라 피 흐름이 달라져요', k:1, r:1 },
      { t:'쓰러진 순간: 누운 사람과 목격자', k:0, r:1 },
      { t:'자동심장충격기 패드 붙이기', k:2, r:0 },
      { t:'목에 걸렸어요: 서 있는 사람', k:3, r:1 }
    ]},
    { hall:'safety', name:'안전교육관', items:[
      { t:'체험관 첫 화면: 천장부터 차는 연기, 낮게 걷는 사람', k:null },
      { t:'교실 점검: 원근 교실에서 위험한 곳 찾기', k:0, r:0 },
      { t:'복도 순찰: 소화기 바늘, 방화문, 비상구 확인', k:0, r:1 },
      { t:'불이야: 연기가 내려오고 비상벨 빛이 교실을 훑어요', k:1, r:0 },
      { t:'연기 피해 대피 지도: 번지는 연기와 불길', k:1, r:1 },
      { t:'문손잡이 확인: 문틈의 열기와 새어 나오는 연기', k:1, r:2 },
      { t:'지진: 흔들리는 교실, 떨어지는 책, 책상 아래로', k:2, r:0 },
      { t:'하굣길 지진: 위에서 본 동네 길', k:2, r:1 },
      { t:'지금이 바로 그때: 커지는 불과 내 자세', k:2, r:2 },
      { t:'비상 배낭: 담을수록 저울이 늘어나고 배낭이 처져요', k:3, r:0 },
      { t:'우리 동네 만날 곳: 비스듬히 본 동네 지도', k:3, r:1 },
      { t:'결정의 순간: 고른 대로 움직이는 다섯 장면', k:3, r:2 }
  ]},
    { hall:'gamble', name:'도박 예방관', items:[
      { t:'체험관 첫 화면: 코인 기계와 내려가는 코인 그래프', k:null },
      { t:'코인 기계: 버튼을 누르면 돌아가는 기계, 벽 화면 그래프', k:0, r:0 },
      { t:'20명 시뮬레이터: 코인 더미가 줄어 금고로 가요', k:0, r:1 },
      { t:'뽑기 상자: 손에 든 휴대폰 속 상자와 친구 100명', k:0, r:2 },
      { t:'광고 해부: 휴대폰 광고에 이름표 붙이기', k:1, r:0 },
      { t:'광고 돋보기: 웹툰 아래 뜬 광고', k:1, r:1 },
      { t:'빚 그래프: 날짜마다 쌓이는 지폐 더미', k:2, r:0 },
      { t:'빚 눈덩이: 굴러오는 눈덩이, 곁에 늘어나는 도움', k:2, r:1 },
      { t:'멈춤 브레이크: 길을 걷다 신호 앞에서 멈춰요', k:3, r:0 },
      { t:'결정의 순간: 내 방, 교실, 복도에서 고른 대로 움직여요', k:3, r:1 }
    ]},
    { hall:'drug', name:'약물 예방관', items:[
      { t:'체험관 첫 화면: 내 몸 지도, 네 구역이 차례로 켜져요', k:null },
      { t:'우리 집 약장: 거울 약장 문을 열고 고른 곳으로 약이 날아가요', k:0, r:0 },
      { t:'라벨 돋보기: 책상 위 약 상자, 움직이는 돋보기', k:0, r:1 },
      { t:'약 시간표: 창밖 하늘과 벽시계가 흐르는 식탁', k:0, r:2 },
      { t:'편의점 돋보기: 계산대 뒤 점원, 진열대와 냉장고', k:1, r:0 },
      { t:'연기 피해 가기: 비스듬히 본 동네 길, 피었다 걷히는 연기', k:1, r:1 },
      { t:'광고 속 진실: 지하철 광고판 은박을 손가락으로 긁어요', k:1, r:2 },
      { t:'거절 회로: 다가오는 선배와 내 말풍선', k:2, r:0 },
      { t:'캠프의 밤: 모닥불 둘레에서 손드는 사람', k:2, r:1 },
      { t:'미끼 형광펜: 손에 든 휴대폰 메시지, 움직이는 형광펜', k:3, r:0 },
      { t:'결정의 순간: 학원 앞, 거실, 명절, 내 방, 복도', k:3, r:1 }
    ]},
    { hall:'cyber', name:'정보통신윤리관', items:[
      { t:'체험관 첫 화면: 사건 파일 네 장이 차례로 넘어가요', k:null },
      { t:'게시물 점검: 휴대폰 속 게시물에서 숨은 정보 찾기', k:0, r:0 },
      { t:'계정 잠금: 설정을 바꾸면 공격이 방패에 튕겨 나가요', k:0, r:1 },
      { t:'피드 수사: 휴대폰 피드에서 가짜 표시 찾기', k:1, r:0 },
      { t:'가짜 실험실: 책상 위 게시물, 돋보기와 출처 메모', k:1, r:1 },
      { t:'메시지 방어: 저녁 방, 날아오는 말풍선 막기', k:1, r:2 },
      { t:'편집실: 사진, 그림, 음악이 모니터에 채워져요', k:2, r:0 },
      { t:'AI 방송실: 모니터 속 AI 도우미와 도장 찍는 손', k:2, r:1 },
      { t:'댓글 지킴이: 영상 아래 댓글을 가리고 퍼짐 막기', k:2, r:2 },
      { t:'하루 시간표: 창밖 하늘이 밤으로 바뀌는 내 방', k:3, r:0 },
      { t:'결정의 순간: 버스, 내 방, 밤 DM, 방송실, 침대', k:3, r:1 }
    ]},
    { hall:'violence', name:'학교폭력 예방관', items:[
      { t:'첫 화면: 한 학기 동안 교실 온도계가 내려가요', k:null },
      { t:'교실 돋보기: 점심시간 교실에서 괴롭힘 흔적 찾기', k:0, r:0 },
      { t:'유형 분류함: 카드가 날아가 상자에 쌓여요', k:0, r:1 },
      { t:'체육대회 온도 지도: 달아오른 곳을 식혀요', k:1, r:0 },
      { t:'말 방패: 반 친구들 말이 지호에게 날아가요', k:1, r:1 },
      { t:'그 순간: 교실, 운동장, 복도, 밤 단톡방', k:1, r:2 },
      { t:'단톡방 막기: 캡처하면 카메라 플래시', k:2, r:0 },
      { t:'힘이 되는 메시지: 휴대폰 DM 창 채우기', k:2, r:1 },
      { t:'117 신고 연습: 내 방과 상담실이 나란히', k:2, r:2 },
      { t:'진짜 사과: 뺀 문장이 휴지통으로 날아가요', k:3, r:0 },
      { t:'결정의 순간: 교실, 밤 DM, 복도, 학급회의, SNS', k:3, r:1 }
    ]},
    { hall:'rights', name:'학생인권관', items:[
      { t:'첫 화면: 나침반이 돌 때마다 교실, 학생회실, 가게, 상담소', k:null },
      { t:'권리 나침반: 바늘을 돌려 상황에 맞는 권리 가리키기', k:0, r:0 },
      { t:'짝 찾기: 책상 위에서 권리와 책임 카드 맞추기', k:0, r:1 },
      { t:'말 가르기: 친구 말이 날아가 상자에 쌓여요', k:1, r:0 },
      { t:'학생회 회의: 메모가 게시판에 붙고 손을 들어요', k:1, r:1 },
      { t:'근로계약서: 사장님 앞에서 빈칸 채우고 도장', k:2, r:0 },
      { t:'근무표 고치기: 끝나는 시간 따라 창밖이 밤으로', k:2, r:1 },
      { t:'직원 게시판: 권리를 해치는 공지 찾기', k:2, r:2 },
      { t:'권리 상담소: 손님이 앉아 고민을 말해요', k:3, r:0 },
      { t:'불공정 조건 격추: 밤 가게에서 떨어지는 조건', k:3, r:1 },
      { t:'결정의 순간: 가게, 계산대, 밤 마감, 집 거실', k:3, r:2 }
    ]},
    { hall:'disability', name:'장애인식관', items:[
      { t:'첫 화면: 안내문, 경사로, 보치아, 그림판 주문까지 축제 3주', k:null },
      { t:'회의실: 낮추는 말을 누르면 줄이 그어지고 쉬운 말로', k:0, r:0 },
      { t:'안내문: 쉬운 글 카드를 줄에 붙이면 벽보가 바뀌어요', k:0, r:1 },
      { t:'축제장 단서: 계단, 점자블록 위 물건 찾기', k:1, r:0 },
      { t:'편의시설 배치: 경사로, 점자블록, 쉼터를 놓으면 소음 파도가 줄어요', k:1, r:1 },
      { t:'이어달리기: 규칙 카드에 따라 콘, 줄, 안내 주자가 달라져요', k:2, r:0 },
      { t:'보치아: 공을 굴리고, 경사로 선수의 말대로 도우미가 맞춰요', k:2, r:1 },
      { t:'응원석: 말한 사람 머리 위 번호를 보고 편견 말만 막기', k:2, r:2 },
      { t:'주문 부스: 그림판, 메모, 수어 손님 주문을 쟁반에', k:3, r:0 },
      { t:'결정의 순간: 무대 경사로, 복도 안내, 모둠 회의, 단톡방, 피구', k:3, r:1 }
    ]},
    { hall:'election', name:'선거관', items:[
      { t:'첫 화면: 원칙 도장, 게시판, 투표소, 개표까지 선거 주간', k:null },
      { t:'선거 일정: 달력이 넘어가며 등록, 연설, 투표, 개표', k:0, r:1 },
      { t:'게시판 수사: 반칙 포스터를 떼면 구겨져 통으로', k:1, r:1 },
      { t:'명부 확인: 친구가 학생증을 내밀고 명부에 서명', k:2, r:0 },
      { t:'투표소: 규칙 어긴 사람 찾고, 기표소에 숨어 직접 찍기', k:2, r:1 },
      { t:'결정의 순간: 복도, 거실, 토론회, 투표소, 결과 게시판', k:2, r:2 },
      { t:'개표: 투표지가 후보 상자로 날아가 쌓여요', k:3, r:0 },
      { t:'공약 지킴이: 소식 카드를 게시판 칸에 꽂고 소문은 통에', k:3, r:1 },
      { t:'학급 회의: 손 든 친구 가운데 덜 말한 친구를 가리켜요', k:3, r:2 }
    ]},
    { hall:'family', name:'안전한 집관', items:[
      { t:'첫 화면: 마음 우체국의 봄, 여름, 가을, 겨울', k:null },
      { t:'암호 편지: 푼 낱말이 벽 게시판에 한 장씩 꽂혀요', k:0, r:0 },
      { t:'교실 돋보기: 눈 오는 날 하린이 자리의 걱정 신호', k:0, r:1 },
      { t:'비밀 가르기: 쪽지를 우편함이나 비밀 상자로', k:0, r:2 },
      { t:'마음 이름표: 이은 마음 칸에 편지가 꽂혀요', k:1, r:0 },
      { t:'안전 동그라미: 놓은 어른이 칸으로 걸어와 곁에 서요', k:1, r:1 },
      { t:'도움 우체통: 낮과 밤이 바뀌는 골목 우체통', k:2, r:0 },
      { t:'도움 청할 때: 교실, 교무실 앞, 밤의 내 방, 벤치', k:2, r:1 },
      { t:'답장 봉투: 편지지에 적고 접어서 봉투에', k:3, r:0 },
      { t:'결정의 순간: 교실 구석, 교무실, 밤, 단톡방, 복도', k:3, r:1 }
    ]},
    { hall:'life', name:'생명존중관', items:[
      { t:'첫 화면: 꺼진 마음 별자리 네 개가 차례로 켜져요', k:null },
      { t:'신호 별 잇기: 언덕 벤치에서 올려다본 별자리가 켜져요', k:0, r:0 },
      { t:'자리 돋보기: 오후 교실, 엎드린 도윤이 자리', k:0, r:1 },
      { t:'기다려 듣기: 해 질 녘 벤치, 말이 끝날 때까지', k:1, r:0 },
      { t:'벤치 대화: 대답이 닿을수록 곁으로, 마음의 문', k:1, r:1 },
      { t:'힘이 되는 말: 보낸 말만큼 등이 켜져요', k:1, r:2 },
      { t:'도움 지도: 놓은 곳에 불이 켜지는 동네 지도', k:2, r:0 },
      { t:'함께 가는 복도: 고른 문이 열리고 함께 걸어가요', k:2, r:1 },
      { t:'곁에 있어 주기: 교실, 벤치, 상담실 앞, 저녁의 집', k:2, r:2 },
      { t:'내 마음 배터리: 계획표 쪽지와 등불', k:3, r:0 },
      { t:'결정의 순간: 교실, 벤치, 상담실 앞, 밤의 내 방', k:3, r:1 }
    ]}
  ];
  function click(sel){ var e=document.querySelector(sel); if(e) e.click(); }
  var W=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
  async function jump(hall, it){
    close();
    location.hash='#hall-x'; await W(120); location.hash='#hall-'+hall; await W(900);
    var q=window.__q; if(!q) return;
    if(it.badge){ try{ q.badge(false); }catch(e){} window.scrollTo(0,0); return; }
    if(it.k==null){ window.scrollTo(0,0); return; }
    q.qBrief(it.k); await W(300);
    if(it.r!=null){ q.stage(it.r); await W(400); var s=document.querySelector('.ar-start .btn, .keycard .btn.primary'); if(it.then) it.then(); }
    window.scrollTo(0,0);
  }
  var box;
  function close(){ if(box){ box.remove(); box=null; } }
  function open(){
    if(box){ close(); return; }
    box=document.createElement('div'); box.className='pj-sheet'; box.setAttribute('role','dialog'); box.setAttribute('aria-label','바뀐 장면');
    box.innerHTML='<div class="pj-head"><b>바뀐 장면</b><button type="button" class="pj-x" aria-label="닫기">닫기</button></div>'+SCENES.map(function(h,hi){return [h,hi];}).reverse().map(function(p){var h=p[0],hi=p[1];return '<p class="pj-hall">'+h.name+'</p><ol>'+h.items.map(function(it,ii){return '<li><button type="button" data-h="'+hi+'" data-i="'+ii+'">'+it.t+'</button></li>';}).join('')+'</ol>';}).join('')+'<p class="pj-note">미리보기에서만 보이는 버튼이에요.</p>';
    document.body.appendChild(box);
    box.querySelector('.pj-x').onclick=close;
    box.querySelectorAll('button[data-h]').forEach(function(b){ b.onclick=function(){ var h=SCENES[+b.dataset.h]; jump(h.hall, h.items[+b.dataset.i]); }; });
  }
  function init(){
    var st=document.createElement('style');
    st.textContent='.pj-btn{position:fixed;right:12px;bottom:64px;z-index:9999;padding:10px 14px;border:0;border-radius:10px;background:#15181d;color:#fff;font:600 14px/1.2 inherit;box-shadow:0 6px 18px rgba(0,0,0,.25)}'+
      '.pj-sheet{position:fixed;left:12px;right:12px;bottom:112px;z-index:9999;max-width:420px;margin-left:auto;max-height:70vh;overflow:auto;padding:16px;border-radius:14px;background:#fff;color:#15181d;box-shadow:0 12px 32px rgba(0,0,0,.28);font-size:14px}'+
      '.pj-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:8px}.pj-head b{font-size:16px}.pj-x{border:1px solid #d6d6d1;border-radius:8px;background:#fff;padding:6px 10px}'+
      '.pj-hall{margin:8px 0 4px;color:#5b6270;font-size:12px;font-weight:700}.pj-sheet ol{list-style:none;margin:0;padding:0;display:grid;gap:6px}'+
      '.pj-sheet li button{width:100%;text-align:left;padding:10px 12px;border:1px solid #e2e2de;border-radius:8px;background:#f7f7f4;color:#15181d;font:inherit;line-height:1.4}'+
      '.pj-note{margin:10px 0 0;color:#7a808a;font-size:12px}';
    document.head.appendChild(st);
    var b=document.createElement('button'); b.type='button'; b.className='pj-btn'; b.textContent='바뀐 장면'; b.onclick=open; document.body.appendChild(b);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
