// PREVIEW ONLY - never merge. ?audit=1[&zoom=1.3][&halls=a,b] walks every hall: map, briefs, every round, gate, reflection.
// Reports SIDE (page scrolls sideways), OUT (element past right edge, not inside a sideways scroller), CLIP (text cut inside a box with hidden overflow).
(function(){
  var Q=new URLSearchParams(location.search);
  if(Q.get('fresh')&&!sessionStorage.getItem('fr')){ try{ var K='reqedu.v1', st=JSON.parse(localStorage.getItem(K)||'{}'); st.done={}; st.quest={}; if(Q.get('lv')) st.level=Q.get('lv'); localStorage.setItem(K,JSON.stringify(st)); sessionStorage.setItem('fr','1'); location.reload(); return; }catch(e){} }
  if(Q.get('gate')){ var g=Q.get('gate').split('-'); setTimeout(function(){ location.hash='#hall-'+g[0]; setTimeout(function(){ var q=window.__q; if(!q) return; var k=+(g[1]||'1')-1, sc=g[2]==='no'?1:3; q.qBrief(k); q.ctx.results=[0,1,2,3].map(function(){return {score:sc,max:4};}); q.stage(99); window.scrollTo(0,0); },900); },1200); return; }
  if(Q.get('audit')!=='1') return;
  var z=parseFloat(Q.get('zoom')||'1'); if(z!==1) document.documentElement.style.zoom=z;
  var out=[],W=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
  function inScroller(e){for(var p=e.parentElement;p&&p!==document.body;p=p.parentElement){var o=getComputedStyle(p).overflowX;if(o==='auto'||o==='scroll')return true;}return false;}
  function hasText(e){return [].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim();});}
  function check(tag){
    var iw=document.documentElement.clientWidth, sw=document.documentElement.scrollWidth; if(sw>iw+1) out.push(tag+' SIDE '+sw+'>'+iw);
    var all=document.querySelectorAll('main *'),n=0;
    for(var i=0;i<all.length&&n<6;i++){var e=all[i],r=e.getBoundingClientRect(); if(!r.width||!r.height) continue; var cs=getComputedStyle(e); if(cs.visibility==='hidden'||cs.position==='fixed') continue;
      if(hasText(e)&&r.right>iw+2&&!inScroller(e)){n++;out.push(tag+' OUT '+(e.className||e.tagName)+' "'+e.textContent.trim().slice(0,12)+'" '+Math.round(r.right)+'>'+iw);}
      if(hasText(e)&&(cs.overflow==='hidden'||cs.overflowY==='hidden'||cs.overflowX==='hidden')&&cs.textOverflow!=='ellipsis'&&!/-webkit-box/.test(cs.display)&&(e.scrollHeight>e.clientHeight+3||e.scrollWidth>e.clientWidth+3)&&e.clientHeight>0){n++;out.push(tag+' CLIP '+(e.className||e.tagName)+' ['+cs.display+' '+e.scrollHeight+'/'+e.clientHeight+'] "'+e.textContent.trim().slice(0,12)+'"');}
    }
  }
  setTimeout(async function(){
    if(Q.get('notimer')){ try{ window.arcadeTimerOnly=function(){return {timer:function(){},stop:function(){}};}; var _r=window.ring; if(_r) window.ring=function(a,b,c){return _r(a,9999,c);}; }catch(e){} }
    if(Q.get('dcn')){ ['SAFETY_DC','GAMBLE_DC','DRUG_DC','CYBER_DC','VIOLENCE_DC','RIGHTS_DC','DISABILITY_DC','ELECTION_DC','FAMILY_DC','LIFE_DC'].forEach(function(n){ try{ (0,eval)(n).start=Q.get('dcn'); }catch(e){} }); }
    var ids=Q.get('halls')?Q.get('halls').split(','):halls().map(function(h){return h.id;});
    for(var x=0;x<ids.length;x++){var id=ids[x]; location.hash='#hall-x'; await W(100); location.hash='#hall-'+id; await W(800);
      var q=window.__q; if(!q){out.push(id+' no-map'); continue;} check(id+' map');
      for(var k=0;k<q.Q.length;k++){ try{ q.qBrief(k); await W(300); check(id+' b'+k);
        for(var r=0;r<7;r++){ try{ q.stage(r);}catch(e){break;} await W(350); if(!document.querySelector('main .game')) break; check(id+' s'+(k+1)+'r'+(r+1)); if(Q.get('stop')===id+'-s'+(k+1)+'r'+(r+1)){out.push('STOPPED');return fin();} } }catch(e){out.push(id+' ERR '+e.message);} }
      try{ q.reflect(); await W(300); check(id+' reflect'); }catch(e){}
      window.__q=null;
    }
    fin();
  },1200);
  function fin(){
    var pre=document.createElement('pre'); pre.id='auditout'; pre.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#fff;color:#000;font:11px monospace;max-height:100vh;max-width:100vw;overflow:auto;border:2px solid red;white-space:pre-wrap';
    pre.textContent='W'+document.documentElement.clientWidth+' z'+z+'\n'+(out.join('\n')||'clean')+'\nAUDIT DONE'; if(Q.get('stop'))pre.style.display='none'; pre.setAttribute('data-done','1'); document.body.appendChild(pre); document.title='AUDIT DONE';
  }
})();
