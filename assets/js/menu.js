// Menu Serviços: fecha ao clicar fora ou apertar Esc
(function(){
  var m=document.querySelector('.menu'); if(!m) return;
  document.addEventListener('click',function(e){ if(!m.contains(e.target)) m.removeAttribute('open'); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') m.removeAttribute('open'); });
})();
