/* TÕÕLé — accès à Découvrir depuis l'en-tête + barre du bas (v4nav) */
(function(){"use strict";if(window.__tdnav)return;window.__tdnav=1;
function $(i){return document.getElementById(i)}
function openDec(){var b=document.querySelector('#tabs button[data-t="decouvrir"]');if(b)b.click();var n=$("v4nav");if(n)n.classList.add("on")}
function ensureBtn(){var hdr=document.querySelector("#scrList .hdr");if(!hdr||hdr.querySelector(".zd-ic"))return;
var ics=hdr.querySelectorAll(".ic"),b=document.createElement("button");b.className="ic zd-ic";b.type="button";b.setAttribute("aria-label","Découvrir");
b.innerHTML='<svg viewBox="0 0 40 40" width="36" height="36" style="display:block"><circle cx="20" cy="20" r="19" fill="#1f7bff"/><path fill="#fff" d="M19 9l2.6 7.4L29 19l-7.4 2.6L19 29l-2.6-7.4L9 19l7.4-2.6z"/><path fill="#fff" fill-opacity=".9" d="M29 24l1.1 3 3 1.1-3 1.1L29 32.2l-1.1-3-3-1.1 3-1.1z"/></svg>';
b.onclick=openDec;if(ics.length>1)hdr.insertBefore(b,ics[1]);else hdr.appendChild(b)}
function wireNav(){var n=$("v4nav");if(!n||n.__zd)return;n.__zd=1;
n.addEventListener("click",function(){var s=$("scrDecouvrir");if(s)s.classList.add("hide")},true);
new MutationObserver(function(){var s=$("scrDecouvrir");if(s&&!s.classList.contains("hide")&&!n.classList.contains("on"))n.classList.add("on")}).observe(n,{attributes:true,attributeFilter:["class"]})}
function tick(){ensureBtn();wireNav()}
tick();setInterval(tick,1500);
})();
