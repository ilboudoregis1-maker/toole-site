/* TÕÕLé : si l'aperçu caméra reste figé (musique / micro), on relance le flux */
(function(){"use strict";var D=document,last={},since={};
function kick(v){try{var s=v.srcObject;v.srcObject=null;v.srcObject=s;v.muted=true;var p=v.play();if(p&&p.catch)p.catch(function(){})}catch(e){}}
setInterval(function(){
  if(!D.getElementById("tzCam"))return;
  D.querySelectorAll("#tzCam video, video[data-tcp]").forEach(function(v){
    if(!v.srcObject)return;
    var k=v.__wid||(v.__wid=Math.random().toString(36).slice(2));
    var now=Date.now();
    if(last[k]!==v.currentTime){last[k]=v.currentTime;since[k]=now;return}
    if(!v.paused && now-(since[k]||now)>1500){since[k]=now;kick(v)}
    else if(v.paused){kick(v)}
  });
},500);
})();
