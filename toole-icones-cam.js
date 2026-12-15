/* TÕÕLé : icônes vectorielles de la caméra (toutes langues) + vidéo qui reste en marche */
(function(){"use strict";var D=document;
var I={"✨":"<path d=\"M11 4l1.8 5.2L18 11l-5.2 1.8L11 18l-1.8-5.2L4 11l5.2-1.8z\"/><path d=\"M19 15v6M16 18h6M19 2v4M17 4h4\"/>","🎨":"<circle cx=\"12\" cy=\"8.5\" r=\"5.5\"/><circle cx=\"8.5\" cy=\"14.5\" r=\"5.5\"/><circle cx=\"15.5\" cy=\"14.5\" r=\"5.5\"/>","💆":"<circle cx=\"11\" cy=\"13\" r=\"8\"/><path d=\"M8 15.5q3 2.5 6 0M8.5 11h.01M13.5 11h.01M19 2v6M16 5h6\"/>","🔍":"<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"M15.5 15.5L21 21M10.5 8v5M8 10.5h5\"/>","↻":"<path d=\"M20 12a8 8 0 1 1-2.5-5.8\"/><path d=\"M20 3v5h-5\"/>","▦":"<rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3\"/><path d=\"M9.2 3.5v17M14.8 3.5v17M3.5 9.2h17M3.5 14.8h17\"/>"};
var s=D.createElement("style");s.textContent="#tzCam video.cv{object-fit:contain!important;background:#000}"
+"#tzCam .tp-pause{position:absolute;right:18%;bottom:48px;width:64px!important;height:48px;margin:0;border-radius:24px;background:#fff;color:#0b1d3a;font-weight:800;font-size:13px;z-index:9;display:none}#tzCam.rc .tp-pause{display:block}"
+"#tzCam .tmr{padding:8px 5px;border-radius:30px;background:linear-gradient(180deg,rgba(6,18,36,.78),rgba(6,18,36,.5));border:1px solid rgba(34,211,238,.4);box-shadow:0 0 18px rgba(34,211,238,.25),inset 0 0 14px rgba(34,211,238,.08)}"
+"#tzCam .tmr button i{background:rgba(8,28,52,.8)!important;border:1px solid rgba(34,211,238,.55)!important;color:#e6fbff;transition:transform .12s}"
+"#tzCam .tmr button i svg{width:24px;height:24px;filter:drop-shadow(0 0 4px #22d3ee)}"
+"#tzCam .tmr button.on i{background:linear-gradient(135deg,#00e5ff,#2f6fe0)!important;color:#fff;box-shadow:0 0 16px #22d3ee}"
+"#tzCam .tmr button:active i{transform:scale(.9)}";
D.head.appendChild(s);
function draw(){D.querySelectorAll("#tzCam .tmr button i").forEach(function(i){var p=I[i.textContent.trim()];
if(p)i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'})}
/* le sélecteur de musique met l'appli en arrière-plan : on relance la vidéo cachée de la caméra */
setInterval(function(){if(!D.getElementById("tzCam"))return;draw();
D.querySelectorAll("video[data-tcp]").forEach(function(v){if(v.paused&&v.srcObject){var p=v.play();if(p&&p.catch)p.catch(function(){})}})},300);
})();
