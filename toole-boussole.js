/* TÕÕLé — bouton bouton boussole distinct de la loupe + ouverture fiable de Découvrir */
(function(){"use strict";if(window.__tdnav)return;window.__tdnav=1;
function $(i){return document.getElementById(i)}
function openDec(e){
if(e){e.preventDefault();e.stopPropagation()}
if(window.openDecouvrir){window.openDecouvrir();return}
var tab=document.querySelector('#tabs button[data-t="decouvrir"]');
if(tab){tab.click()}
var s=$("scrDecouvrir");
if(s&&s.classList.contains("hide")){
[].forEach.call(document.querySelectorAll(".scr"),function(x){x.classList.add("hide")});
s.classList.remove("hide")}
}
function ensureBtn(){
var hdr=document.querySelector("#scrList .hdr");if(!hdr)return;
var old=hdr.querySelector(".zd-ic");if(old&&old.__ok)return;
if(old)old.remove();
var b=document.createElement("button");
b.className="ic zd-ic";b.type="button";b.__ok=1;
b.setAttribute("aria-label","À la une");b.title="À la une";
b.style.cssText="background:none;border:0;padding:0;display:inline-flex;align-items:center;justify-content:center;pointer-events:auto;position:relative;z-index:5";
b.innerHTML='<svg viewBox="0 0 40 40" width="36" height="36" style="display:block"><circle cx="20" cy="20" r="19" fill="#1f7bff"/><path fill="#fff" d="M19 9l2.6 7.4L29 19l-7.4 2.6L19 29l-2.6-7.4L9 19l7.4-2.6z"/><path fill="#fff" fill-opacity=".9" d="M29 24l1.1 3 3 1.1-3 1.1L29 32.2l-1.1-3-3-1.1 3-1.1z"/></svg>';
b.addEventListener("click",openDec,true);
var nw=$("newIc");
if(nw)hdr.insertBefore(b,nw);else hdr.appendChild(b)}
function tick(){ensureBtn()}
tick();setInterval(tick,800);
})();

/* Icone Nouveautes : etincelle bleue (remplace le losange violet) */
(function(){
var S='<span data-tz="1" style="display:flex;width:38px;height:38px"><svg viewBox="0 0 40 40" width="38" height="38"><defs><linearGradient id="tzg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#00c2e0"/><stop offset="1" stop-color="#2f6fe0"/></linearGradient></defs><circle cx="20" cy="20" r="19" fill="url(#tzg)"/><path fill="#fff" d="M19 9l2.6 7.4L29 19l-7.4 2.6L19 29l-2.6-7.4L9 19l7.4-2.6z"/><path fill="#fff" fill-opacity=".9" d="M29 24l1.1 3 3 1.1-3 1.1L29 32.2l-1.1-3-3-1.1 3-1.1z"/></svg></span>';
function go(){
  var z=document.querySelector("#scrList .hdr .zd-ic");if(!z)return;
  if(z.firstChild&&z.firstChild.getAttribute&&z.firstChild.getAttribute("data-tz"))return;
  var bd=z.querySelector(".dc-badge");
  z.style.cssText+=";background:none;border:0;box-shadow:none;filter:none;animation:none;width:44px;height:44px;display:flex;align-items:center;justify-content:center;position:relative";
  z.innerHTML=S;if(bd)z.appendChild(bd);
}
setInterval(function(){try{go()}catch(e){}},300);
})();
