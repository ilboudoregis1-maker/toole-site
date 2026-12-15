/* TÕÕLé — grilles chics animées, thème clair Divertissement */
(function(){"use strict";if(window.__tchic)return;window.__tchic=1;
var D=document,K={"Aucun":"no","Aucune":"no","Zoom pulsé":"zoom","Secousse":"shake","Flash":"flash","Glitch":"glitch","Vague":"wave","Battement":"beat","Ken Burns":"ken","Vignette":"vig","Étincelles":"spark","Lueur":"glow","Arc-en-ciel":"rain","Apparition":"fade","Rebond":"bounce","Machine à écrire":"type","Pulsation":"beat","Glisse":"slide","Néon":"glow"};
var BG="radial-gradient(520px 300px at 100% -5%,rgba(0,194,224,.2),transparent),radial-gradient(480px 300px at 0 0,rgba(47,111,224,.14),transparent),linear-gradient(rgba(47,111,224,.05) 1px,transparent 1px) 0 0/30px 30px,linear-gradient(90deg,rgba(47,111,224,.05) 1px,transparent 1px) 0 0/30px 30px,#f4f8ff";
var A={zoom:"50%{transform:scale(1.35)}",shake:"25%{transform:translateX(-5px) rotate(-6deg)}75%{transform:translateX(5px) rotate(6deg)}",flash:"50%{opacity:.1}",glitch:"20%{transform:skewX(18deg) translateX(3px)}40%{transform:skewX(-14deg) translateX(-3px)}60%{transform:none}",wave:"25%{transform:translateY(-5px) rotate(-5deg)}75%{transform:translateY(5px) rotate(5deg)}",beat:"15%{transform:scale(1.25)}30%{transform:scale(1)}45%{transform:scale(1.18)}",ken:"50%{transform:scale(1.3) translateX(5px)}",vig:"50%{box-shadow:inset 0 0 18px #0b1d3a}",spark:"50%{filter:brightness(1.7) drop-shadow(0 0 6px #ffc940)}",glow:"50%{filter:drop-shadow(0 0 9px #00c2e0)}",rain:"to{filter:hue-rotate(360deg)}",fade:"0%{opacity:0}60%,100%{opacity:1}",bounce:"40%{transform:translateY(-9px)}60%{transform:translateY(0)}80%{transform:translateY(-4px)}",type:"0%{clip-path:inset(0 100% 0 0)}70%,100%{clip-path:inset(0)}",slide:"0%{transform:translateX(-24px);opacity:0}50%,100%{transform:none;opacity:1}"};
var c="#tcp,#twp .sh,#tpub{background:"+BG+"!important;color:#0b1d3a!important}"
+"#tcp .sub.on{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:10px!important}"
+"#tcp .sub.on button[data-a]{display:flex!important;flex-direction:column;align-items:center;gap:6px;height:auto!important;padding:8px 4px!important;font-size:11px!important}"
+"#tcp .sub.on button[data-a]::before{content:'Aa';display:grid;place-items:center;width:100%;height:42px;border-radius:12px;background:linear-gradient(135deg,#00c2e0,#2f6fe0);color:#fff;font:900 20px 'Exo 2',sans-serif}"
+"#tcp .sub.on button.on{outline:3px solid #00c2e0;outline-offset:1px}"
+"#tcp .sub.on button[data-w]{grid-column:1/-1;background:linear-gradient(135deg,#00c2e0,#2f6fe0)!important;color:#fff!important}"
+"#twp .gr button{border-radius:20px!important;background:linear-gradient(160deg,#fff,#e6f1ff)!important;box-shadow:0 6px 18px rgba(47,111,224,.2),inset 0 0 0 1px rgba(0,194,224,.35)!important}";
for(var k in A)c+="@keyframes tc-"+k+"{"+A[k]+"}#tcp .sub.on button[data-a="+k+"]::before{animation:tc-"+k+" 1.8s ease-in-out infinite}";
var s=D.createElement("style");s.textContent=c;D.head.appendChild(s);
function deco(){D.querySelectorAll("#tcp .sub.on button").forEach(function(b){var t=b.textContent.trim();if(t.indexOf("Styles WAOUH")>=0)b.setAttribute("data-w","1");else if(K[t]&&b.getAttribute("data-a")!==K[t])b.setAttribute("data-a",K[t])})}
new MutationObserver(deco).observe(D.body,{childList:true,subtree:true});
})();
