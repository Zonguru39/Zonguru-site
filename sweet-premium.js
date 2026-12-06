/* Sweet Premium button feedback — interaction only, no request/loading interception. */
(function(){
 'use strict';
 if(window.__sweetPremiumPressInstalled)return;
 window.__sweetPremiumPressInstalled=true;
 document.addEventListener('click',function(event){
  var button=event.target&&event.target.closest?event.target.closest('button,.btn,a.btn,[role="button"]'):null;
  if(!button||button.disabled||button.getAttribute('aria-disabled')==='true')return;
  button.classList.remove('sweet-clicked');
  void button.offsetWidth;
  button.classList.add('sweet-clicked');
  window.setTimeout(function(){button.classList.remove('sweet-clicked')},360);
 },true);
})();
