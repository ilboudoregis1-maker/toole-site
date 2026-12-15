/* Rétablit le son des vidéos du flux dès le premier geste de l'utilisateur */
(function(){
if(window.__sonFix)return;window.__sonFix=1;
function unmute(){
  document.querySelectorAll(".tvi video").forEach(function(v){
    if(v.muted){v.muted=false;var p=v.play();if(p&&p.catch)p.catch(function(){})}
  })}
document.addEventListener("pointerdown",unmute,{capture:true,passive:true});
setInterval(function(){
  document.querySelectorAll(".tvi video").forEach(function(v){
    if(v.muted&&v.__userTouched)v.muted=false;
  })},1000);
document.addEventListener("pointerdown",function(){
  document.querySelectorAll(".tvi video").forEach(function(v){v.__userTouched=true})},{capture:true,passive:true});
})();
