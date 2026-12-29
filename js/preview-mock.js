// PREVIEW ONLY - never merge. ?mock=rows|empty|err fakes the teacher API (no network) with made-up records.
(function(){
  var M=new URLSearchParams(location.search).get('mock'); if(!M) return;
  try{ CONFIG.API_BASE='https://mock.invalid'; }catch(e){}
  if(M==='out') sessionStorage.removeItem('reqedu.teacher'); else sessionStorage.setItem('reqedu.teacher',JSON.stringify({token:'mock',expires:new Date(Date.now()+36e5).toISOString(),school:'가상중학교',teacher:'가상',code:'ABC123'}));
  var H=['violence','rights','disability','election','family','life','safety','cpr','gamble','cyber','drug'];
  var R=['친구가 놀림을 받을 때 모른 척하지 않고 선생님께 알리는 게 중요하다는 걸 알았다. 다음에는 먼저 말을 걸어 보겠다.','아르바이트 근로계약서를 꼭 쓰고 최저임금을 확인해야 한다는 것을 처음 알았다. 친구에게도 알려 주고 싶다.','장애가 있는 친구도 함께 즐길 수 있게 규칙을 바꾸는 방법을 생각해 보았다. 축제 준비에 직접 써 보고 싶다.'];
  var names=[['10101','김가상','남'],['10102','이연습','여'],['10103','박예시','여'],['10104','최보기','남'],['10105','정시험','여'],['10106','한모의','남']];
  var rows=[],id=1;
  names.forEach(function(n,i){ var hs=[]; for(var k=0;k<3+(i%4);k++){ var h=H[(i*2+k)%H.length]; hs.push({id:h,lv:'m',date:'2026-12-2'+(k%9),score:3+(k%2),max:4,stars:2+(k%2),reflect:(i===4&&k===0&&h)?'요즘 너무 힘들어서 죽고 싶다는 생각이 들 때가 있다. 그래도 오늘 109 번호를 알게 됐다.':R[(i+k)%R.length],fx:''}); }
    rows.push({id:id++,sid:n[0],name:n[1],gender:n[2],created_at:'2026-12-2'+i+'T03:00:00Z',halls:hs}); });
  var J=function(o,st){return Promise.resolve(new Response(JSON.stringify(o),{status:st||200,headers:{'content-type':'application/json'}}));};
  var f0=window.fetch.bind(window);
  window.fetch=function(u,o){ u=String(u); if(u.indexOf('/api/')<0) return f0(u,o);
    var m=(o&&o.method)||'GET';
    if(M==='err') return J({ok:false,error:'서버에서 문제가 생겼어요 (500). 잠시 뒤 다시 해 주세요.'},500);
    if(u.indexOf('/api/teacher/rows')>=0&&m==='GET') return J({ok:true,rows:M==='empty'?[]:rows.slice().reverse()});
    if(u.indexOf('/api/teacher/rows')>=0&&m==='DELETE') return J({ok:true});
    if(u.indexOf('/api/teacher/csv')>=0) return Promise.resolve(new Response('\ufeff학번,이름\n10101,김가상\n',{status:200}));
    return J({ok:true});
  };
})();
