(function(){"use strict";if(window.__tvd)return;window.__tvd=1;
var D=document;
function en(){try{return localStorage.getItem("toole_lang")==="en"}catch(e){return false}}
function T(f,e){return en()?e:f}
function say(m){var d=D.createElement("div");d.textContent=m;d.style.cssText="position:fixed;left:16px;right:16px;bottom:90px;z-index:2147483600;padding:12px;border-radius:14px;background:#0f172a;color:#fff;font:600 14px sans-serif;text-align:center";D.body.appendChild(d);setTimeout(function(){d.remove()},3000)}
function api(p,o){return window.api(p,o||{}).then(function(r){return r&&typeof r.json==="function"?r.json().catch(function(){return null}):r})}
function ask(cb){var d=D.createElement("div");d.style.cssText="position:fixed;inset:0;z-index:2147483500;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:24px;font-family:system-ui,sans-serif";
var bx=D.createElement("div");bx.style.cssText="background:#fff;color:#0f172a;border-radius:18px;padding:20px;width:100%;max-width:360px";
bx.innerHTML="<div style='font-size:18px;font-weight:800;margin-bottom:6px'>"+T("Supprimer cette conversation ?","Delete this conversation?")+"</div><div style='color:#64748b;font-size:14px;margin-bottom:16px'>"+T("Les messages seront supprimés définitivement.","Messages will be permanently deleted.")+"</div>";
var row=D.createElement("div");row.style.cssText="display:flex;gap:10px";
var no=D.createElement("button"),yes=D.createElement("button");no.type=yes.type="button";
no.textContent=T("Annuler","Cancel");yes.textContent=T("Supprimer","Delete");
no.style.cssText="flex:1;border:0;border-radius:12px;padding:12px;font-weight:700;background:#eef2f7;color:#0f172a";
yes.style.cssText="flex:1;border:0;border-radius:12px;padding:12px;font-weight:700;background:#dc2626;color:#fff";
no.onclick=function(){d.remove()};yes.onclick=function(){d.remove();cb()};
row.appendChild(no);row.appendChild(yes);bx.appendChild(row);d.appendChild(bx);D.body.appendChild(d)}
async function del(id){try{
await api("/rest/v1/vente_msg?conv_id=eq."+id,{method:"DELETE",headers:{Prefer:"return=minimal"}});
var x=await api("/rest/v1/vente_conv?id=eq."+id,{method:"DELETE",headers:{Prefer:"return=representation"}});
if(Array.isArray(x)&&!x.length)throw 0;
D.querySelectorAll('button[data-cid="'+id+'"]').forEach(function(e){e.remove()});
window.__tbH=null;say(T("Conversation supprimée","Conversation deleted"))}
catch(e){say(T("Suppression refusée par le serveur","Deletion refused by the server"))}}
var ICO='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>';
function scan(){D.querySelectorAll("button[data-cid]").forEach(function(b){if(b.__vd)return;b.__vd=1;
b.style.position="relative";b.style.paddingRight="40px";
var x=D.createElement("span");x.setAttribute("role","button");x.setAttribute("aria-label",T("Supprimer","Delete"));x.innerHTML=ICO;
x.style.cssText="position:absolute;right:4px;bottom:6px;width:34px;height:34px;display:flex;align-items:center;justify-content:center;border-radius:50%;color:#dc2626;background:rgba(220,38,38,.1)";
x.addEventListener("click",function(e){e.stopPropagation();e.preventDefault();ask(function(){del(b.getAttribute("data-cid"))})});
b.appendChild(x)})}
setInterval(scan,500);
})();
