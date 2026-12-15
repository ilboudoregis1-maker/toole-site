/* TÕÕLé — Demande de commande : confirmation, appel au vendeur (disponible / plus tard), attente côté acheteur.
   Se charge après toole-vente.js et toole-commande.js. Ne modifie pas le paiement existant. */
(function(){
"use strict";
if(window.__tcmd)return;window.__tcmd=1;
var D=document,SEEN={},actx=null;
function en(){try{return localStorage.getItem("toole_lang")==="en"}catch(e){return false}}
function L(f,e){return en()?e:f}
function ME(){try{return me()}catch(e){return null}}
function A(p,o){return window.api(p,o)}
function say(t){try{toast(t)}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function E(t,css,h){var e=D.createElement(t);if(css)e.style.cssText=css;if(h!=null)e.innerHTML=h;return e}
function fmt(n){return Number(n||0).toLocaleString(en()?"en-US":"fr-FR")+" FCFA"}
function errText(e){return String((e&&e.message)||e||"")}
var FONT="font-family:system-ui,-apple-system,sans-serif;";
var BTN="border:0;border-radius:14px;padding:13px 16px;font-weight:800;font-size:15px;background:#2563eb;color:#fff;width:100%;box-sizing:border-box;margin-top:10px";
var BTN2="border:1px solid rgba(128,128,128,.45);border-radius:14px;padding:13px 16px;font-weight:700;font-size:15px;background:transparent;color:inherit;width:100%;box-sizing:border-box;margin-top:10px";

function box(){
  var o=E("div","position:fixed;inset:0;z-index:10002;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(2,6,23,.55);"+FONT);
  var c=E("div","width:100%;max-width:420px;max-height:90vh;overflow-y:auto;border-radius:20px;padding:20px;background:#fff;color:#0f172a;box-sizing:border-box;box-shadow:0 20px 50px rgba(0,0,0,.35)");
  o.appendChild(c);D.body.appendChild(o);o.inner=c;return o;
}
function close(o){try{o.remove()}catch(e){}}
function info(msg){var o=box(),c=o.inner;c.innerHTML="<div style='font-size:16px;line-height:1.5'>"+esc(msg)+"</div>";
  var b=E("button",BTN,esc(L("OK","OK")));b.type="button";b.onclick=function(){close(o)};c.appendChild(b)}

/* 1. Confirmation */
function confirmAsk(p,done){
  var o=box(),c=o.inner;
  c.innerHTML="<div style='font-weight:800;font-size:18px'>"+esc(L("Voulez-vous vraiment commander ce produit ?","Do you really want to order this product?"))+"</div>"
   +"<div style='margin-top:8px;font-weight:700'>"+esc(p.name)+" · "+fmt(p.price)+"</div>"
   +"<div style='margin-top:12px;font-size:14px;line-height:1.5;color:#334155'>"+esc(L("Aucun paiement n'est fait à cette étape. Le vendeur sera appelé et pourra répondre : « Je suis à votre disponibilité » ou « Je vous fais signe plus tard ». Vous ne pourrez payer qu'après sa réponse.","No payment is made at this step. The seller will be called and can answer \"I'm available\" or \"I'll get back to you later\". You can only pay after the seller answers."))+"</div>"
   +"<div style='margin-top:8px;font-size:13px;color:#64748b;line-height:1.5'>"+esc(L("Une seule demande par produit toutes les 15 minutes. Tes demandes et les réponses sont conservées.","One request per product every 15 minutes. Your requests and the answers are kept on record."))+"</div>";
  var yes=E("button",BTN,esc(L("Oui, demander au vendeur","Yes, ask the seller")));yes.type="button";
  var no=E("button",BTN2,esc(L("Non","No")));no.type="button";
  c.appendChild(yes);c.appendChild(no);
  no.onclick=function(){close(o)};
  yes.onclick=function(){close(o);done()};
}

/* 2. Conversation (même table que la messagerie de vente) */
async function getConv(s,p){
  var r=await A("/rest/v1/vente_conv?select=*&buyer_id=eq."+ME()+"&seller_id=eq."+s.user_id+"&product_id=eq."+encodeURIComponent(p.id)+"&limit=1");
  if(Array.isArray(r)&&r[0])return r[0];
  r=await A("/rest/v1/vente_conv",{method:"POST",headers:{Prefer:"return=representation"},body:JSON.stringify({buyer_id:ME(),seller_id:s.user_id,product_id:String(p.id),product_name:p.name,price:p.price,shop_name:s.shop_name})});
  return Array.isArray(r)?r[0]:r;
}

/* 3. Demande + appel au vendeur */
async function request(s,p){
  var w=box(),c=w.inner;
  c.innerHTML="<div style='text-align:center'><div style='font-size:40px'>📞</div><div style='font-weight:800;font-size:17px;margin-top:8px'>"+esc(L("Appel au vendeur…","Calling the seller…"))+"</div><div style='margin-top:8px;color:#64748b;font-size:14px'>"+esc(L("En attente de sa réponse","Waiting for the answer"))+"</div></div>";
  var row;
  try{row=await A("/rest/v1/rpc/order_request",{method:"POST",body:JSON.stringify({p_product:String(p.id)})})}
  catch(e){close(w);
    var m=errText(e);
    if(/COOLDOWN/.test(m))return info(L("Tu as déjà demandé ce produit il y a moins de 15 minutes.","You already asked for this product less than 15 minutes ago."));
    if(/AUTO_COMMANDE/.test(m))return info(L("Tu ne peux pas commander ton propre produit.","You cannot order your own product."));
    if(/PRODUIT_INDISPONIBLE/.test(m))return info(L("Ce produit n'est plus disponible.","This product is no longer available."));
    return say(L("Demande impossible, réessaie.","Request failed, try again."));
  }
  if(Array.isArray(row))row=row[0];
  if(!row||!row.id){close(w);return say(L("Demande impossible, réessaie.","Request failed, try again."))}
  var conv,ringOk=true;
  try{conv=await getConv(s,p)}catch(e){conv=null}
  if(!conv||!conv.id){close(w);return say(L("Conversation impossible, réessaie.","Could not open the conversation, try again."))}
  try{await A("/rest/v1/vente_ring",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({conv_id:conv.id,caller:ME(),callee:s.user_id,product_name:p.name,status:"order",order_id:row.id})})}
  catch(e){ringOk=false}
  if(!ringOk){close(w);return say(L("Appel impossible, réessaie.","Could not call the seller, try again."))}
  watch(w,s,p,row.id);
}

/* 4. Attente de la réponse côté acheteur */
function watch(w,s,p,oid){
  var t0=Date.now(),iv=0;
  function fin(){clearInterval(iv)}
  iv=setInterval(async function(){
    if(Date.now()-t0>150000){fin();close(w);return info(L("Le vendeur n'a pas répondu. Tu pourras redemander dans 15 minutes.","The seller did not answer. You can ask again in 15 minutes."))}
    var r;try{r=await A("/rest/v1/rpc/order_status",{method:"POST",body:JSON.stringify({p_order:oid})})}catch(e){return}
    var v=String(Array.isArray(r)?r[0]:(r||"")).replace(/"/g,"");
    if(v==="commande"){fin();close(w);say(L("Le vendeur est disponible. Tu peux payer dans la discussion.","The seller is available. You can pay in the chat."));if(window.TooleVente)window.TooleVente.start(s,p)}
    else if(v==="plus_tard"){fin();close(w);info(L("Le vendeur vous fera signe plus tard. Tu pourras redemander dans 15 minutes.","The seller will get back to you later. You can ask again in 15 minutes."))}
    else if(v==="sans_reponse"){fin();close(w);info(L("Le vendeur n'a pas répondu. Tu pourras redemander dans 15 minutes.","The seller did not answer. You can ask again in 15 minutes."))}
  },3000);
}

/* 5. Côté vendeur : appel entrant avec les deux réponses */
function beep(){
  try{if(navigator.vibrate)navigator.vibrate([400,200,400])}catch(e){}
  try{var AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;if(!actx)actx=new AC();
    var o=actx.createOscillator(),g=actx.createGain();o.frequency.value=480;g.gain.value=0.25;o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+0.6)}catch(e){}
}
function patch(id,st){A("/rest/v1/vente_ring?id=eq."+id,{method:"PATCH",headers:{Prefer:"return=minimal"},body:JSON.stringify({status:st})}).catch(function(){})}
async function answer(r,ans,done){
  try{await A("/rest/v1/rpc/order_answer",{method:"POST",body:JSON.stringify({p_order:r.order_id,p_answer:ans})})}
  catch(e){done();return say(L("Réponse impossible, réessaie.","Could not answer, try again."))}
  var txt=ans==="disponible"?L("✅ Je suis à votre disponibilité pour ce produit.","✅ I'm available for this product."):L("⏳ Je vous fais signe plus tard pour ce produit.","⏳ I'll get back to you later about this product.");
  try{await A("/rest/v1/vente_msg",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({conv_id:r.conv_id,sender:ME(),body:txt})})}catch(e){}
  done();patch(r.id,"answered");
}
function incomingOrder(r){
  if(D.getElementById("tcmdIn"))return;
  var o=E("div","position:fixed;inset:0;z-index:10003;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(56px + env(safe-area-inset-top,0px)) 24px calc(40px + env(safe-area-inset-bottom,0px));background:linear-gradient(165deg,#0b1f3a,#134e4a);color:#fff;text-align:center;box-sizing:border-box;"+FONT);
  o.id="tcmdIn";
  o.innerHTML="<div style='font-size:14px;letter-spacing:2px;opacity:.75;font-weight:700'>"+esc(L("DEMANDE DE COMMANDE · TÕÕLé","ORDER REQUEST · TÕÕLé"))+"</div>"
   +"<div><div style='width:110px;height:110px;margin:0 auto 22px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#f59e0b;font-size:46px'>🛍️</div>"
   +"<div id='tcmdN' style='font-size:24px;font-weight:800'></div><div style='opacity:.85;margin-top:6px'>"+esc(L("veut commander","wants to order"))+"</div>"
   +"<div style='font-size:20px;font-weight:800;margin-top:8px;color:#fde68a'>"+esc(r.product_name||"")+"</div><div id='tcmdP' style='margin-top:6px;opacity:.9'></div></div>";
  var bx=E("div","width:100%;display:flex;flex-direction:column;gap:12px");
  var yes=E("button","border:0;border-radius:16px;padding:16px;font-weight:800;font-size:16px;background:#16a34a;color:#fff;width:100%",esc(L("Je suis à votre disponibilité pour ce produit","I'm available for this product")));yes.type="button";
  var later=E("button","border:0;border-radius:16px;padding:16px;font-weight:700;font-size:16px;background:#e2e8f0;color:#0f172a;width:100%",esc(L("Je vous fais signe plus tard","I'll get back to you later")));later.type="button";
  bx.appendChild(yes);bx.appendChild(later);o.appendChild(bx);D.body.appendChild(o);
  beep();var iv=setInterval(beep,2500);
  var to=setTimeout(function(){done();patch(r.id,"missed")},60000);
  function done(){clearInterval(iv);clearTimeout(to);try{if(navigator.vibrate)navigator.vibrate(0)}catch(e){};o.remove()}
  A("/rest/v1/profiles?select=pseudo&id=eq."+r.caller).then(function(x){var el=D.getElementById("tcmdN");if(el)el.textContent=(x&&x[0]&&x[0].pseudo)||L("Un client","A customer")}).catch(function(){});
  A("/rest/v1/vente_conv?select=price&id=eq."+r.conv_id+"&limit=1").then(function(x){var el=D.getElementById("tcmdP");if(el&&x&&x[0])el.textContent=fmt(x[0].price)}).catch(function(){});
  yes.onclick=function(){answer(r,"disponible",done)};
  later.onclick=function(){answer(r,"plus_tard",done)};
}
async function poll(){
  if(!ME()||D.hidden)return;
  var r;try{r=await A("/rest/v1/vente_ring?select=*&callee=eq."+ME()+"&status=eq.order&created_at=gte."+encodeURIComponent(new Date(Date.now()-90000).toISOString())+"&order=id.desc&limit=1")}catch(e){return}
  if(!Array.isArray(r)||!r[0]||SEEN[r[0].id])return;
  SEEN[r[0].id]=1;incomingOrder(r[0]);
}

/* Branchement : « Commander » ouvre la confirmation ; « Payer » dans la discussion ouvre Mes achats */
function order(s,p){
  if(!ME()){say(L("Connecte-toi d'abord","Log in first"));return}
  if(s.user_id===ME()){say(L("C'est ta propre boutique","This is your own shop"));return}
  confirmAsk(p,function(){request(s,p)});
}
function setup(){
  var T=window.TooleCmd;
  if(!T||!window.TooleVente)return false;
  T.__orig=function(){T.achats()};
  T.order=order;T.__v=1;
  return true;
}
var tries=0,st=setInterval(function(){if(setup()||++tries>100)clearInterval(st)},300);
setInterval(poll,3000);
D.addEventListener("visibilitychange",function(){if(!D.hidden)setTimeout(poll,300)});
})();
