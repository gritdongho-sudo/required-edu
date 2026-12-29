// PREVIEW ONLY - never merge. ?audit=1 walks every hall: map, briefs, rounds, reflection. Reports page sideways overflow and overlapping text outside games.
(function(){
  if (!/audit=1/.test(location.search)) return;
  var out=[], W=function(ms){return new Promise(function(r){setTimeout(r,ms);});};
  function leaves(root){ return [].slice.call(root.querySelectorAll('*')).filter(function(e){ if(e.closest('.game #g')) return false; var t=[].some.call(e.childNodes,function(n){return n.nodeType===3&&n.textContent.trim();}); if(!t) return false; var r=e.getBoundingClientRect(); return r.width>0&&r.height>0&&getComputedStyle(e).visibility!=='hidden'; }); }
  function check(tag){
    var sw=document.documentElement.scrollWidth, iw=innerWidth; if(sw>iw+1) out.push(tag+' SIDE-SCROLL '+sw+'>'+iw);
    var L=leaves(document.querySelector('main')), n=0;
    for(var i=0;i<L.length;i++){ var a=L[i].getBoundingClientRect(); if(a.right>iw+1) { out.push(tag+' OUT '+(L[i].className||L[i].tagName)+' '+L[i].textContent.trim().slice(0,14)); }
      for(var j=i+1;j<L.length&&n<4;j++){ if(L[i].contains(L[j])||L[j].contains(L[i])) continue; var b=L[j].getBoundingClientRect(); var ox=Math.min(a.right,b.right)-Math.max(a.left,b.left), oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top); if(ox>3&&oy>3){ n++; out.push(tag+' OVERLAP '+L[i].textContent.trim().slice(0,10)+' / '+L[j].textContent.trim().slice(0,10)); } } }
  }
  setTimeout(async function(){
    var ids=halls().map(function(h){return h.id;});
    for (var x=0;x<ids.length;x++){ var id=ids[x];
      location.hash='#hall-'+id; await W(700); check(id+' map');
      var q=window.__q; if(!q){out.push(id+' no __q'); continue;}
      for (var k=0;k<q.Q.length;k++){ try{ q.qBrief(k); await W(250); check(id+' brief'+k);
        for (var r=0;r<6;r++){ try{ q.stage(r); }catch(e){break;} await W(250); if(!document.querySelector('main .game')) break; check(id+' s'+k+'r'+r); } }catch(e){ out.push(id+' ERR '+e.message); } }
      try{ q.reflect(); await W(250); check(id+' reflect'); }catch(e){}
    }
    ['#teacher','#records','#lesson','#watch'].forEach(function(){});
    for (var p of ['#teacher','#records','#lesson','#watch']){ location.hash=p; await W(600); check(p); }
    var pre=document.createElement('pre'); pre.style.cssText='position:fixed;left:0;top:0;z-index:99999;background:#fff;color:#000;font:11px monospace;max-height:100vh;max-width:100vw;overflow:auto;border:2px solid red;white-space:pre-wrap';
    pre.textContent=(out.join('\n')||'clean')+'\nAUDIT DONE'; document.body.appendChild(pre);
  },1200);
})();
