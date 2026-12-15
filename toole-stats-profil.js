(function(){"use strict";if(window.__tst)return;window.__tst=1;
var D=document,U="https://jbjeqxubpqqypysfsubd.supabase.co",K="sb_publishable_bYKnve2bIrsZu1XG_g-syw_8CnA8qPR";
function en(){try{return localStorage.getItem("toole_lang")==="en"}catch(e){return false}}
function sess(){try{return JSON.parse(localStorage.getItem("toole_session"))}catch(e){return null}}
var st=D.createElement("style");st.textContent=".stats>div{min-width:0}.stats b{font-variant-numeric:tabular-nums;line-height:1.15}.stats span{display:block;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}";
D.head.appendChild(st);
var CFG=[["stMsg","Message","Messages","Message","Messages"],["stGrp","Groupe","Groupes","Group","Groups"],["stFr","Ami","Amis","Friend","Friends"]];
var total=null,lastF=0,busy=0;
function fmt(n){return n.toLocaleString(en()?"en-US":"fr-FR")}
function apply(){if(busy)return;busy=1;try{CFG.forEach(function(c){var e=D.getElementById(c[0]);if(!e)return;
var n=(c[0]==="stMsg"&&total!=null)?total:(parseInt(String(e.textContent).replace(/\D/g,""),10)||0);
var t=fmt(n);if(e.textContent!==t)e.textContent=t;
var s=e.nextElementSibling;if(s){var l=en()?(n>1?c[4]:c[3]):(n>1?c[2]:c[1]);if(s.textContent!==l)s.textContent=l}})}catch(x){}busy=0}
function count(){var s=sess();if(!s||!s.access_token||!s.user||Date.now()-lastF<15000)return;lastF=Date.now();
fetch(U+"/rest/v1/messages?select=id&sender=eq."+s.user.id,{method:"HEAD",headers:{apikey:K,Authorization:"Bearer "+s.access_token,Prefer:"count=exact"}})
.then(function(r){var m=/\/(\d+)$/.exec(r.headers.get("content-range")||"");if(m){total=+m[1];apply()}}).catch(function(){})}
function tick(){var p=D.getElementById("scrProfil");if(p&&!p.classList.contains("hide")){count();apply()}}
try{var p=D.getElementById("scrProfil");if(p)new MutationObserver(apply).observe(p,{childList:true,subtree:true,characterData:true,attributes:true})}catch(e){}
setInterval(tick,800);
})();
