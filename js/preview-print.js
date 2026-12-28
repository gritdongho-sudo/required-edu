// PREVIEW ONLY - never merge. ?printcheck=1 measures the lesson sheet in print form for every hall x level.
(function(){
  if (!/printcheck=1/.test(location.search)) return;
  setTimeout(function(){
    var mm = 96/25.4, room = 277*mm - 6, out = [], ids = halls().map(function(h){return h.id;});
    ['e','m','h'].forEach(function(lv){ ids.forEach(function(id){
      S.llv = lv; lessonPage(id);
      var el = document.querySelector('.ls-sheet'); if(!el) return;
      el.classList.add('ls-pm','ls-mz');
      var hgt = el.getBoundingClientRect().height;
      out.push([id,lv,(hgt/mm).toFixed(1),(hgt>room?'OVER zoom '+Math.max(0.6,Math.floor(room/hgt*100)/100):'fit')].join(' '));
    });});
    var want = (location.search.match(/show=([a-z]+)-([emh])/)||[]);
    if (want[1]) { S.llv = want[2]; lessonPage(want[1]); var el=document.querySelector('.ls-sheet'); el.classList.add('ls-pm','ls-mz'); document.body.classList.add('pc-show'); }
    var pre = document.createElement('pre'); pre.id='pcout';
    pre.style.cssText='position:fixed;right:0;top:0;z-index:9999;background:#fff;color:#000;font:11px monospace;max-height:100vh;overflow:auto;border:2px solid red;padding:4px';
    pre.textContent = out.join('\n') + '\nPRINT CHECK DONE';
    if (!want[1]) document.body.appendChild(pre);
  }, 1500);
})();
