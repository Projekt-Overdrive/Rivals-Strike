/* CURSOR-LOCK-PATCH:START */
(function(){
  function cv(){ return document.querySelector('#canvas-wrap canvas'); }
  function shown(id){ var e=document.getElementById(id); return !!e && getComputedStyle(e).display!=='none'; }
  function playing(){ return shown('hud') && !shown('mobile-controls'); }
  function lock(){ var c=cv(); if(!c||document.pointerLockElement) return; try{ var p=c.requestPointerLock(); if(p&&p.catch) p.catch(function(){}); }catch(e){} }
  document.addEventListener('mousedown', function(e){
    if(!playing()||document.pointerLockElement) return;
    if(e.target.closest && e.target.closest('button,input,select,textarea')) return;
    lock();
  }, true);
  setInterval(function(){ var c=cv(); if(c) c.style.cursor = (playing() && document.pointerLockElement) ? 'none' : ''; }, 400);
})();
/* CURSOR-LOCK-PATCH:END */
