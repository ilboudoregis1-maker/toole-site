(function(){"use strict";
if(window.__tsStatN)return;window.__tsStatN=1;
function me0(){try{return me()}catch(e){return null}}
function openStatuts(){
  var bs=[].slice.call(document.querySelectorAll("#v4nav button,#tabs button"));
  var b=bs.filter(function(x){return /stat/i.test((x.getAttribute("data-n")||"")+" "+(x.getAttribute("data-t")||""))})[0]
    ||bs.filter(function(x){return /statut/i.test(x.textContent||"")})[0];
  if(b){b.click();return true}
  return false}
window.__tsStat=function(d,n){
  var t=String((d&&d.c)||(n&&n.body)||"");
  if(!/📣 a publié un statut|à ton statut/.test(t))return false;
  var k=0,i=setInterval(function(){
    if(me0()&&typeof showOnly==="function"){clearInterval(i);
      setTimeout(function(){if(!openStatuts()){try{if(typeof goList==="function")goList()}catch(e){}try{toast("Ouvre l’onglet Statuts pour le voir")}catch(e){}}},400)}
    else if(++k>60)clearInterval(i)},250);
  return true};
})();
