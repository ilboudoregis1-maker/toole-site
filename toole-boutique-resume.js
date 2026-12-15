/* TÕÕLé — Bloc « Conversations » en haut de la boutique : 3 dernières conversations (acheteurs et vendeurs).
   Appuyer sur une ligne ou « Voir tout » ouvre la liste des conversations de vente. */
(function(){
"use strict";
if(window.__tbres)return;window.__tbres=1;
var D=document,LAST=0,BUSY=false;
function en(){try{return localStorage.getItem("toole_lang")==="en"}catch(e){return false}}
function L(f,e){return en()?e:f}
function ME(){try{if(typeof me==="function")return me()}catch(e){}try{return JSON.parse(localStorage.getItem("toole_session")).user.id}catch(e){return null}}
function A(p){return window.api(p,{}).then(function(r){return r&&typeof r.json==="function"?r.json().catch(function(){return null}):r}).catch(function(){return null})}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function fmt(n){return Number(n||0).toLocaleString(en()?"en-US":"fr-FR")+" FCFA"}
function hm(d){try{return new Date(d).toLocaleTimeString(en()?"en-US":"fr-FR",{hour:"2-digit",minute:"2-digit"})}catch(e){return""}}
function ini(s){return(String(s||"?").trim().charAt(0)||"?").toUpperCase()}

function card(c,names,last){
  var buyer=c.buyer_id===ME(),other=buyer?c.seller_id:c.buyer_id,lm=last[c.id]||null;
  var tag=buyer?L("Achat","Buying"):L("Vente","Selling");
  var col=buyer?"#2563eb":"#16a34a";
  return '<button type="button" data-open="1" data-cid="'+c.id+'" style="display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;border:0;background:transparent;color:inherit;padding:10px 4px;border-top:1px solid rgba(128,128,128,.18)">'
   +'<div style="width:42px;height:42px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#2563eb,#0ea5e9);color:#fff;font-weight:800">'+esc(ini(names[other]))+'</div>'
   +'<div style="min-width:0;flex:1">'
   +'<div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(names[other]||L("Contact","Contact"))+'</b>'
   +'<span style="font-size:11px;color:#fff;background:'+col+';border-radius:10px;padding:1px 7px;flex:none;font-weight:700">'+tag+'</span></div>'
   +'<div style="font-size:12px;color:'+col+';font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(c.product_name||"")+' · '+fmt(c.price)+'</div>'
   +'<div style="font-size:13px;opacity:.7;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'+esc(lm?lm.body:L("Aucun message","No message"))+'</div>'
   +'</div><span style="font-size:11px;opacity:.6;flex:none">'+esc(hm((lm||c).created_at))+'</span></button>';
}

function build(t){
  var b=D.createElement("div");b.className="tbres";
  b.style.cssText="margin:10px 12px 6px;padding:12px 14px;border-radius:20px;background:rgba(128,128,128,.07);border:1px solid rgba(128,128,128,.2);font-family:system-ui,-apple-system,sans-serif;color:inherit;box-sizing:border-box";
  b.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px"><b style="font-size:15px">'+esc(L("Conversations","Conversations"))+'</b><button type="button" data-all="1" style="border:0;background:transparent;color:#2563eb;font-weight:700;font-size:13px;padding:4px 2px">'+esc(L("Voir tout","See all"))+' ›</button></div><div data-list="1" style="font-size:13px;opacity:.7;padding:8px 0">'+esc(L("Chargement…","Loading…"))+'</div>';
  b.addEventListener("click",function(e){
    var x=e.target.closest&&e.target.closest("[data-open],[data-all]");if(!x)return;
    e.preventDefault();openList();
  });
  return b;
}

function openList(){
  var tb=D.getElementById("tbTab");if(tb)tb.remove();
  if(window.TooleVente&&typeof window.TooleVente.list==="function")window.TooleVente.list();
}

async function load(b){
  if(BUSY)return;BUSY=true;
  try{
    var me=ME();if(!me)return;
    var rows=await A("/rest/v1/vente_conv?select=*&or=(buyer_id.eq."+me+",seller_id.eq."+me+")&order=created_at.desc&limit=3");
    var list=b.querySelector('[data-list="1"]');
    if(list&&window.__tbH&&!list.__h){list.innerHTML=window.__tbH;list.__h=window.__tbH;list.style.cssText="padding:0;opacity:1";list.__st=1}
    if(!Array.isArray(rows)){if(list)list.textContent=L("Impossible de charger.","Could not load.");return}
    if(!rows.length){if(list)list.textContent=L("Aucune conversation pour le moment.","No conversation yet.");return}
    var ids=rows.map(function(c){return c.id}),uids=[];
    rows.forEach(function(c){var o=c.buyer_id===me?c.seller_id:c.buyer_id;if(o&&uids.indexOf(o)<0)uids.push(o)});
    var msgs=await A("/rest/v1/vente_msg?select=conv_id,body,created_at,sender&conv_id=in.("+ids.join(",")+")&order=id.desc&limit=60");
    var last={};(Array.isArray(msgs)?msgs:[]).forEach(function(m){if(!last[m.conv_id])last[m.conv_id]=m});
    var pr=await A("/rest/v1/profiles?select=id,pseudo&id=in.("+uids.join(",")+")");
    var names={};(Array.isArray(pr)?pr:[]).forEach(function(x){names[x.id]=x.pseudo||L("Contact","Contact")});
    if(list){var h=rows.map(function(c){return card(c,names,last)}).join("");
      if(list.__h!==h){list.innerHTML=h;list.__h=h}
      window.__tbH=h;
      if(!list.__st){list.style.cssText="padding:0;opacity:1";list.__st=1}}
  }finally{BUSY=false}
}

function place(t){
  if(t.querySelector(".tbres"))return;
  var b=build(t);
  var sc=Array.prototype.find.call(t.children,function(x){return /auto|scroll/.test(getComputedStyle(x).overflowY)});
  if(sc)sc.insertBefore(b,sc.firstChild);else t.insertBefore(b,t.children[1]||null);
  load(b);
}

setInterval(function(){
  var t=D.getElementById("tbTab");
  if(!t||!ME())return;
  if(!t.querySelector(".tbres")){place(t);return}
  if(Date.now()-LAST>20000){LAST=Date.now();load(t.querySelector(".tbres"))}
},800);
})();
