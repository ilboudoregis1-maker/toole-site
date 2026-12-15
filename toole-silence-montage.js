/* TÕÕLé : pendant la caméra ou le montage, aucune vidéo du fil ne doit rester audible */
(function(){"use strict";var D=document;
var OV="#tcp,#tzEd,#tzCam,#snapTrim,#tvCap";
setInterval(function(){
  var ov=D.querySelector(OV);
  if(!ov)return;
  D.querySelectorAll("video,audio").forEach(function(m){
    if(ov.contains(m)||m.dataset.tcp||m.dataset.tzOwn)return;
    try{m.muted=true;if(!m.paused)m.pause()}catch(e){}
  });
},250);
})();
