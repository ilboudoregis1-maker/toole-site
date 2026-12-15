/* TÕÕLé — reprise de la dernière section + bouton Nouveautés redessiné */
(function(){"use strict";if(window.__tplus)return;window.__tplus=1;
var D=document,K="toole_reprise",pret=false,touche=false;
function $(i){return D.getElementById(i)}
function vu(i){var e=$(i);return !!(e&&!e.classList.contains("hide"))}
function uid(){try{return JSON.parse(localStorage.getItem("toole_session")).user.id}catch(e){return null}}
var ECR=["scrChat","scrGroup","scrProfil","scrParam","scrGroupes","scrStatuts","scrCanix","scrList"];
function etat(){
  if($("tvFeed"))return{s:"videos"};
  if(vu("scrDecouvrir"))return{s:"dec"};
  for(var i=0;i<ECR.length;i++){var n=ECR[i];if(!vu(n))continue;var o={s:n};
    if(n==="scrChat"){if(typeof peer==="undefined"||!peer)return null;o.id=peer.id;o.p=peer.pseudo}
    if(n==="scrGroup"){if(typeof gCur==="undefined"||!gCur)return null;o.g=gCur}
    return o}
  return null}
function garder(){if(!pret)return;var u=uid(),o=etat();if(!u||!o)return;o.u=u;try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}}
D.addEventListener("visibilitychange",garder);window.addEventListener("pagehide",garder);setInterval(garder,700);
function ouvrir(o){
  try{
    if(o.s==="videos"){if(!window.__tvOpen)return false;window.__tvOpen()}
    else if(o.s==="dec"){if(!window.openDecouvrir)return false;window.openDecouvrir()}
    else if(o.s==="scrChat")openChat(o.id,o.p);
    else if(o.s==="scrGroup")openGroup(o.g);
    else if(o.s==="scrProfil")openProfil();
    else if(o.s==="scrParam"){if(typeof openSettings==="function")openSettings();else openParam()}
    else if(o.s==="scrGroupes")openGroupes();
    else if(o.s==="scrStatuts")openStatuts();
    else if(o.s==="scrCanix")showOnly("scrCanix");
  }catch(e){return false}
  return true}
var but=null;try{but=JSON.parse(localStorage.getItem(K))}catch(e){}
if(true||!but||but.s==="scrList"||but.u!==uid()){pret=true}
else{
  D.addEventListener("pointerdown",function(){touche=true},{capture:true,once:true});
  var t0=Date.now(),ouvert=0,iv=setInterval(function(){
    var age=Date.now()-t0;
    if(touche||age>15000||(ouvert&&Date.now()-ouvert>6000)){clearInterval(iv);pret=true;return}
    if($("splash")||!vu("scrList"))return;
    if(ouvrir(but)&&!ouvert)ouvert=Date.now();
  },300);
}

/* ── bouton Nouveautés ── */
var ico="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 36 36'><defs><linearGradient id='f' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#101a4a'/><stop offset='1' stop-color='#3b1d8f'/></linearGradient><linearGradient id='e' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#67f5ff'/><stop offset='1' stop-color='#a78bfa'/></linearGradient></defs><rect width='36' height='36' fill='url(#f)'/><ellipse cx='18' cy='18' rx='14' ry='6' fill='none' stroke='#67f5ff' stroke-opacity='.45' stroke-width='1.2' transform='rotate(-32 18 18)'/><path d='M17 7c1.2 6.3 4.7 9.8 11 11-6.3 1.2-9.8 4.7-11 11-1.2-6.3-4.7-9.8-11-11 6.3-1.2 9.8-4.7 11-11z' fill='url(#e)'/><circle cx='28' cy='9' r='2.4' fill='#ffd54a'/><circle cx='9' cy='28' r='1.3' fill='#fff'/></svg>";
var B="html body #scrList .hdr button.zd-ic.zd-ic";
var st=D.createElement("style");st.textContent=
 B+"{width:36px!important;height:36px!important;min-width:36px!important;border-radius:13px!important;position:relative!important;overflow:visible!important;animation:tpGlow 2.6s ease-in-out infinite!important}"
+B+" svg{display:none!important}"
+B+"::before{content:'';position:absolute;inset:0;border-radius:13px;background:url(\"data:image/svg+xml,"+encodeURIComponent(ico)+"\") center/cover}"
+B+":active{transform:scale(.9)}"
+"@keyframes tpGlow{0%,100%{box-shadow:0 3px 10px rgba(59,29,143,.35)}50%{box-shadow:0 3px 18px rgba(103,245,255,.85)}}";
D.head.appendChild(st);
})();

/* tp-losange : etincelle bleue */
(function(){
var g="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><defs><linearGradient id='a' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#00c2e0'/><stop offset='1' stop-color='#2f6fe0'/></linearGradient></defs><circle cx='20' cy='20' r='19' fill='url(#a)'/><path fill='#fff' d='M19 9l2.6 7.4L29 19l-7.4 2.6L19 29l-2.6-7.4L9 19l7.4-2.6z'/><path fill='#fff' fill-opacity='.9' d='M29 24l1.1 3 3 1.1-3 1.1L29 32.2l-1.1-3-3-1.1 3-1.1z'/></svg>";
var B="html:root:root:root:root body #scrList .hdr button.zd-ic.zd-ic";
var s=document.createElement("style");
s.textContent=B+"{width:40px!important;height:40px!important;min-width:40px!important;background:none!important;border:0!important;box-shadow:none!important;animation:none!important}"
+B+"::before{border-radius:50%!important;background:url(\""+"data:image/svg+xml,"+encodeURIComponent(g)+"\") center/contain no-repeat!important;animation:none!important;filter:none!important}";
document.head.appendChild(s);
})();
