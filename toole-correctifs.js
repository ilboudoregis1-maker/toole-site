/* TÕÕLé correctifs */
(function(){"use strict";if(window.__tcor)return;window.__tcor=1;var D=document,s=D.createElement("style");
s.textContent=[
"html body #twp .tb{display:flex!important;flex-wrap:wrap;gap:8px;overflow:visible}",
"html body #twp .tb button{width:auto!important;flex:1 1 auto!important;margin:0!important;padding:10px 14px!important;font-size:13px!important}",
"html body #twp .hd button{width:36px!important;margin:0!important;padding:0!important;flex:none}",
"html body #twp .gr button{margin:0!important;width:100%!important}",
"html body #twp .gr button.tl{padding:6px 4px 22px!important}",
"html body #twp .tl span{bottom:6px!important;font-size:12px!important}",
"html body #tzCam .top{display:flex!important;justify-content:space-between;align-items:center;background:transparent!important;box-shadow:none!important;border:0!important}",
"html body #tzCam .top button{width:auto!important;min-width:44px;height:44px;margin:0!important;padding:0 12px!important;flex:none;border-radius:22px!important;background:rgba(11,29,58,.65)!important;color:#fff!important}",
"html body #tzCam .top .len{display:flex;gap:6px}",
"html body #tzCam .top .len button.on{background:linear-gradient(135deg,#00c2e0,#2f6fe0)!important}",
"html body.tp-edit .v9-dl{display:none!important}"].join("\n");
D.head.appendChild(s);
var VIDE="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
setInterval(function(){D.body.classList.toggle("tp-edit",!!D.querySelector("#tcp,#tzCam"));
 D.querySelectorAll("#tzCam video").forEach(function(v){if(!v.poster)v.poster=VIDE;if(v.srcObject&&v.paused){v.muted=true;var p=v.play();if(p)p.catch(function(){})}})},400);
window.tpAccord=function(){return new Promise(function(ok){var o=D.createElement("div");
 o.style.cssText="position:fixed;inset:0;z-index:2147483647;background:rgba(11,29,58,.55);display:flex;align-items:center;justify-content:center;padding:24px";
 o.innerHTML='<div style="background:#fff;color:#0b1d3a;border-radius:20px;padding:20px;max-width:340px;font:600 15px/1.45 sans-serif"><div>Les sous-titres automatiques demandent un gros téléchargement (environ 100 Mo), une seule fois. Wi-Fi conseillé.</div><button style="margin:16px 0 4px">Télécharger</button><button style="background:#eef4ff;color:#0b1d3a;margin:0">Annuler</button></div>';
 D.body.appendChild(o);var b=o.querySelectorAll("button");b[0].onclick=function(){o.remove();ok(true)};b[1].onclick=function(){o.remove();ok(false)}})};
})();
