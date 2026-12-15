(function(){"use strict";
if(window.__tvente)return;window.__tvente=1;
var D=document,TM=null,SEEN={},NM={},RING=null;
function ME(){try{return me()}catch(e){return null}}
function A(p,o){return window.api(p,o)}
function say(t){try{toast(t)}catch(e){}}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function E(t,css,h){var e=D.createElement(t);if(css)e.style.cssText=css;if(h!=null)e.innerHTML=h;return e}
function fmt(n){return Number(n||0).toLocaleString("fr-FR")+" FCFA"}
function hm(d){try{return new Date(d).toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"})}catch(e){return""}}
function day(d){try{var x=new Date(d);if(x.toDateString()===new Date().toDateString())return"Aujourd'hui";if(x.toDateString()===new Date(Date.now()-864e5).toDateString())return"Hier";return x.toLocaleDateString("fr-FR",{day:"numeric",month:"long"})}catch(e){return""}}
function ini(s){return String(s||"?").trim().slice(0,2).toUpperCase()||"?"}
function nm(i){return NM[i]||"Contact"}
async function names(ids){var u=[];ids.forEach(function(i){if(i&&!NM[i]&&u.indexOf(i)<0)u.push(i)});if(!u.length)return;
try{var r=await A("/rest/v1/profiles?select=id,pseudo&id=in.("+u.join(",")+")");(r||[]).forEach(function(x){NM[x.id]=x.pseudo||"Contact"})}catch(e){}}
window.__noMsg=function(){return Promise.resolve([])};
var FONT="font-family:system-ui,-apple-system,sans-serif;";
var BTN="border:0;border-radius:14px;padding:12px 16px;font-weight:800;font-size:15px;background:#2563eb;color:#fff;box-sizing:border-box;";
function ringStop(){if(!RING)return;clearInterval(RING.iv);clearInterval(RING.vb);try{if(RING.c)RING.c.close()}catch(e){}try{if(navigator.vibrate)navigator.vibrate(0)}catch(e){}RING=null}
function ringStart(){ringStop();RING={iv:0,vb:0,c:null};
try{var AC=window.AudioContext||window.webkitAudioContext;
if(AC){var c=new AC(),g=c.createGain();g.gain.value=0.25;g.connect(c.destination);RING.c=c;
if(c.state==="suspended")c.resume();
var burst=function(t0,d){var a=c.createOscillator(),b=c.createOscillator();a.frequency.value=440;b.frequency.value=480;a.connect(g);b.connect(g);a.start(t0);b.start(t0);a.stop(t0+d);b.stop(t0+d)};
var cycle=function(){var t=c.currentTime+0.05;burst(t,0.4);burst(t+0.6,0.4)};
cycle();RING.iv=setInterval(cycle,3000)}}catch(e){}
var vib=function(){try{if(navigator.vibrate)navigator.vibrate([400,200,400])}catch(e){}};vib();RING.vb=setInterval(vib,3000)}
function overlay(){var o=E("div","position:fixed;inset:0;z-index:10000;display:flex;flex-direction:column;background:#eef2f7;color:#0f172a;"+FONT);D.body.appendChild(o);return o}
function head(o,av,title,sub,onBack){
var h=E("div","display:flex;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px;background:#fff;border-bottom:1px solid #e2e8f0;flex:none");
var b=E("button","border:0;background:#eef2f7;color:#0f172a;border-radius:12px;width:40px;height:40px;padding:0;flex:none;font-size:22px","‹");b.type="button";
b.onclick=function(){clearInterval(TM);o.remove();if(onBack)onBack()};h.appendChild(b);
if(av)h.appendChild(E("div","width:40px;height:40px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#2563eb,#0ea5e9);color:#fff;font-weight:800;font-size:14px",esc(av)));
h.appendChild(E("div","min-width:0;flex:1","<div style='font-weight:800;font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>"+esc(title)+"</div><div style='font-size:12px;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>"+esc(sub||"")+"</div>"));
o.appendChild(h);return h}
function stepper(i){var L=["Discussion","Paiement","Terminé"];
return "<div style='display:flex;align-items:center;margin-top:10px'>"+L.map(function(t,k){var on=k<=i;
return "<div style='display:flex;align-items:center;flex:"+(k<2?"1":"0 0 auto")+"'><span style='width:18px;height:18px;border-radius:50%;flex:none;background:"+(on?"#16a34a":"#cbd5e1")+";color:#fff;font-size:11px;line-height:18px;text-align:center'>"+(on?"✓":"")+"</span><span style='margin:0 6px;font-size:12px;font-weight:"+(k===i?800:600)+";color:"+(on?"#0f172a":"#94a3b8")+"'>"+t+"</span>"+(k<2?"<span style='flex:1;height:2px;background:"+(k<i?"#16a34a":"#e2e8f0")+"'></span>":"")+"</div>"}).join("")+"</div>"}
async function orderStep(c){try{var r=await A("/rest/v1/business_orders?select=statut&buyer_id=eq."+c.buyer_id+"&seller_id=eq."+c.seller_id+"&product_id=eq."+encodeURIComponent(c.product_id)+"&order=created_at.desc&limit=1");
if(Array.isArray(r)&&r[0])return r[0].statut==="commande"?1:2}catch(e){}return 0}
async function openConv(conv,back){
var buyer=conv.buyer_id===ME(),other=buyer?conv.seller_id:conv.buyer_id;
await names([other]);
var o=overlay(),h=head(o,ini(nm(other)),nm(other),buyer?"Boutique "+(conv.shop_name||""):"Client",back);
var card=E("div","flex:none;margin:10px 12px 0;padding:12px;border-radius:16px;background:#fff;border:1px solid #e2e8f0");
function drawCard(i){card.innerHTML="<div style='display:flex;justify-content:space-between;gap:10px'><div style='min-width:0'><div style='font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>🛍️ "+esc(conv.product_name)+"</div><div style='font-size:12px;color:#64748b'>"+esc(conv.shop_name||"")+"</div></div><div style='font-weight:800;color:#2563eb;white-space:nowrap'>"+fmt(conv.price)+"</div></div>"+stepper(i)}
drawCard(0);o.appendChild(card);orderStep(conv).then(drawCard);
var L=E("div","flex:1;overflow-y:auto;padding:10px 12px;display:flex;flex-direction:column;gap:6px");o.appendChild(L);
var bar=E("div","flex:none;display:flex;align-items:center;gap:8px;padding:10px 12px calc(10px + env(safe-area-inset-bottom,0px));background:#fff;border-top:1px solid #e2e8f0");
var inp=E("input","flex:1;min-width:0;width:auto;box-sizing:border-box;height:46px;background:#f1f5f9;color:#0f172a;border:1px solid #e2e8f0;border-radius:23px;padding:0 16px;font-size:16px");inp.placeholder="Écrire un message";
var sd=E("button","width:46px;height:46px;flex:none;padding:0;border:0;border-radius:50%;background:#2563eb;color:#fff;font-size:20px;font-weight:800","➤");sd.type="button";
bar.appendChild(inp);bar.appendChild(sd);o.appendChild(bar);
var pay=null;
if(buyer){
var ring=E("button","border:0;border-radius:999px;padding:8px 12px;font-weight:800;font-size:13px;background:#16a34a;color:#fff;width:auto;flex:none","📞 Sonner");ring.type="button";
ring.onclick=async function(){ring.disabled=true;
try{await A("/rest/v1/vente_ring",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({conv_id:conv.id,caller:ME(),callee:conv.seller_id,product_name:conv.product_name})});say("Ça sonne chez le vendeur…")}catch(e){say("Impossible de sonner")}
setTimeout(function(){ring.disabled=false},20000)};h.appendChild(ring);
pay=E("button","position:absolute;right:14px;bottom:calc(84px + env(safe-area-inset-bottom,0px));display:none;width:auto;border:0;border-radius:999px;padding:12px 18px;font-weight:800;font-size:15px;background:#f59e0b;color:#fff;box-shadow:0 6px 16px rgba(0,0,0,.25);z-index:2","💳 Payer");pay.type="button";
pay.onclick=function(){var T=window.TooleCmd&&window.TooleCmd.__orig;if(!T){say("Paiement indisponible");return}
T({user_id:conv.seller_id,shop_name:conv.shop_name},{id:conv.product_id,name:conv.product_name,price:conv.price})};o.appendChild(pay)}
function render(r){L.innerHTML="";
if(!r.length){L.appendChild(E("div","margin:auto;text-align:center;color:#64748b;font-size:14px;line-height:1.5","💬<br>Écris ton premier message.<br>Précise le produit, la quantité et le lieu de livraison."));return}
var last="";
r.forEach(function(m){var d=day(m.created_at);
if(d!==last){last=d;L.appendChild(E("div","align-self:center;margin:10px 0 4px;padding:3px 12px;border-radius:999px;background:#dbe4ef;color:#475569;font-size:12px;font-weight:700",esc(d)))}
if(m.kind==="auto")L.appendChild(E("div","align-self:center;margin:2px 0;padding:4px 12px;border-radius:12px;background:#e0f2fe;color:#075985;font-size:12px;font-weight:700","📞 Appel répondu · "+hm(m.created_at)));
var mine=m.sender===ME();
L.appendChild(E("div","max-width:80%;padding:8px 12px 5px;border-radius:"+(mine?"16px 16px 4px 16px":"16px 16px 16px 4px")+";line-height:1.4;white-space:pre-wrap;word-break:break-word;align-self:"+(mine?"flex-end;background:#2563eb;color:#fff":"flex-start;background:#fff;color:#0f172a;border:1px solid #e2e8f0"),esc(m.body)+"<div style='font-size:10.5px;opacity:.65;text-align:right;margin-top:2px'>"+hm(m.created_at)+"</div>"))})}
var key="";
async function load(){var r;
try{r=await A("/rest/v1/vente_msg?select=id,sender,body,kind,created_at&conv_id=eq."+conv.id+"&order=id.asc&limit=300")}catch(e){return}
if(!Array.isArray(r))return;
var k=r.length+":"+(r.length?r[r.length-1].id:0);if(k===key)return;
var near=key===""||L.scrollHeight-L.scrollTop-L.clientHeight<140;key=k;
render(r);if(near)L.scrollTop=L.scrollHeight;
if(pay)pay.style.display=r.some(function(m){return m.sender!==ME()})?"block":"none"}
async function send(){var t=inp.value.trim();if(!t||sd.disabled)return;inp.value="";sd.disabled=true;
try{await A("/rest/v1/vente_msg",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({conv_id:conv.id,sender:ME(),body:t})});key="";await load()}
catch(e){inp.value=t;say("Message non envoyé")}sd.disabled=false}
sd.onclick=send;inp.onkeydown=function(e){if(e.key==="Enter")send()};
clearInterval(TM);TM=setInterval(load,3000);load()}
async function getConv(s,p){
var r=await A("/rest/v1/vente_conv?select=*&buyer_id=eq."+ME()+"&seller_id=eq."+s.user_id+"&product_id=eq."+encodeURIComponent(p.id)+"&limit=1");
if(Array.isArray(r)&&r[0])return r[0];
r=await A("/rest/v1/vente_conv",{method:"POST",headers:{Prefer:"return=representation"},body:JSON.stringify({buyer_id:ME(),seller_id:s.user_id,product_id:String(p.id),product_name:p.name,price:p.price,shop_name:s.shop_name})});
return Array.isArray(r)?r[0]:r}
async function start(s,p){
if(!ME()){say("Connecte-toi d'abord");return}
if(s.user_id===ME()){say("C'est ta propre boutique");return}
try{A("/rest/v1/business_interest",{method:"POST",headers:{Prefer:"resolution=ignore-duplicates,return=minimal"},body:JSON.stringify({product_id:p.id,user_id:ME()})}).catch(function(){});
var c=await getConv(s,p);if(!c||!c.id)throw 0;openConv(c)}catch(e){say("Conversation impossible, réessaie.")}}
async function list(){
var o=overlay();head(o,"","Conversations de vente","Achats et ventes");
var L=E("div","flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:8px","<div style='color:#64748b'>Chargement…</div>");o.appendChild(L);
var r,m=[];
try{r=await A("/rest/v1/vente_conv?select=*&or=(buyer_id.eq."+ME()+",seller_id.eq."+ME()+")&order=created_at.desc&limit=100")}catch(e){}
if(!Array.isArray(r)){L.textContent="Impossible de charger.";return}
if(!r.length){L.innerHTML="<div style='margin:auto;text-align:center;color:#64748b;line-height:1.5'>🛍️<br>Aucune conversation pour le moment.</div>";return}
await names(r.map(function(c){return c.buyer_id===ME()?c.seller_id:c.buyer_id}));
try{m=await A("/rest/v1/vente_msg?select=conv_id,body,created_at,sender&conv_id=in.("+r.map(function(c){return c.id}).join(",")+")&order=id.desc&limit=400")}catch(e){}
var LM={};(Array.isArray(m)?m:[]).forEach(function(x){if(!LM[x.conv_id])LM[x.conv_id]=x});
r.sort(function(a,b){return new Date((LM[b.id]||b).created_at)-new Date((LM[a.id]||a).created_at)});
L.innerHTML="";
r.forEach(function(c){var buyer=c.buyer_id===ME(),other=buyer?c.seller_id:c.buyer_id,lm=LM[c.id];
var b=E("button","display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;text-align:left;border:1px solid #e2e8f0;background:#fff;color:#0f172a;border-radius:16px;padding:12px",
"<div style='width:44px;height:44px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#2563eb,#0ea5e9);color:#fff;font-weight:800'>"+esc(ini(nm(other)))+"</div><div style='min-width:0;flex:1'><div style='display:flex;justify-content:space-between;gap:8px'><b style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>"+esc(nm(other))+"</b><span style='font-size:11px;color:#64748b;flex:none'>"+esc(hm((lm||c).created_at))+"</span></div><div style='font-size:12px;color:#2563eb;font-weight:700'>"+(buyer?"Achat":"Vente")+" · "+esc(c.product_name)+" · "+fmt(c.price)+"</div><div style='font-size:13px;color:#64748b;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>"+esc(lm?lm.body:"Aucun message")+"</div></div>");b.type="button";
b.setAttribute("data-cid",c.id);b.onclick=function(){if(b.__lp){b.__lp=0;return}o.remove();openConv(c,list)};
var tm;
function ask(){b.__lp=1;
var d=E("div","position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:24px","");
var bx=E("div","background:#fff;color:#0f172a;border-radius:18px;padding:20px;width:100%;max-width:360px","<div style='font-size:18px;font-weight:800;margin-bottom:6px'>Supprimer cette conversation ?</div><div style='color:#64748b;font-size:14px;margin-bottom:16px'>Les messages seront supprimés définitivement.</div>");
var row=E("div","display:flex;gap:10px","");
var no=E("button","flex:1;border:0;border-radius:12px;padding:12px;font-weight:700;background:#eef2f7;color:#0f172a","Annuler");no.type="button";no.onclick=function(){d.remove();setTimeout(function(){b.__lp=0},300)};
var yes=E("button","flex:1;border:0;border-radius:12px;padding:12px;font-weight:700;background:#dc2626;color:#fff","Supprimer");yes.type="button";
yes.onclick=async function(){d.remove();
try{await A("/rest/v1/vente_msg?conv_id=eq."+c.id,{method:"DELETE",headers:{Prefer:"return=minimal"}});
var x=await A("/rest/v1/vente_conv?id=eq."+c.id,{method:"DELETE",headers:{Prefer:"return=representation"}});
if(Array.isArray(x)&&!x.length)throw 0;
b.remove();say("Conversation supprimée")}catch(e){b.__lp=0;say("Suppression refusée par le serveur")}};
row.appendChild(no);row.appendChild(yes);bx.appendChild(row);d.appendChild(bx);D.body.appendChild(d)}
function st(){clearTimeout(tm);tm=setTimeout(ask,600)}
function cl(){clearTimeout(tm)}
b.addEventListener("touchstart",st,{passive:true});
["touchend","touchmove","touchcancel"].forEach(function(t){b.addEventListener(t,cl,{passive:true})});
b.addEventListener("contextmenu",function(e){e.preventDefault();ask()});
L.appendChild(b)})}
function patch(id,s){A("/rest/v1/vente_ring?id=eq."+id,{method:"PATCH",headers:{Prefer:"return=minimal"},body:JSON.stringify({status:s})}).catch(function(){})}
function incoming(r){
if(D.getElementById("tvIn"))return;
var o=E("div","position:fixed;inset:0;z-index:10001;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(56px + env(safe-area-inset-top,0px)) 24px calc(56px + env(safe-area-inset-bottom,0px));background:linear-gradient(165deg,#0b1f3a,#134e4a);color:#fff;text-align:center;box-sizing:border-box;"+FONT);o.id="tvIn";
o.innerHTML="<style>@keyframes tvp{0%{box-shadow:0 0 0 0 rgba(34,197,94,.6)}100%{box-shadow:0 0 0 44px rgba(34,197,94,0)}}</style><div style='font-size:14px;letter-spacing:2px;opacity:.75;font-weight:700'>APPEL CLIENT · TÕÕLé</div>"
+"<div><div style='width:110px;height:110px;margin:0 auto 22px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:#16a34a;font-size:46px;animation:tvp 1.4s infinite'>📞</div><div id='tvN' style='font-size:26px;font-weight:800'>Un client</div><div style='opacity:.8;margin-top:6px'>veut le produit</div><div style='font-size:21px;font-weight:800;margin-top:8px;color:#bbf7d0'>"+esc(r.product_name||"")+"</div><div id='tvP' style='margin-top:6px;opacity:.85'></div></div>";
var row=E("div","display:flex;gap:56px;align-items:center");
function rb(bg,ic,t){var w=E("div","display:flex;flex-direction:column;align-items:center;gap:8px;font-weight:700;font-size:14px");var b=E("button","width:72px;height:72px;border-radius:50%;border:0;padding:0;background:"+bg+";color:#fff;font-size:30px;display:flex;align-items:center;justify-content:center",ic);b.type="button";w.appendChild(b);w.appendChild(E("div","",t));row.appendChild(w);return b}
var no=rb("#dc2626","✕","Refuser"),ok=rb("#16a34a","📞","Répondre");
o.appendChild(row);D.body.appendChild(o);ringStart();
var to=setTimeout(function(){close();patch(r.id,"missed")},45000);
function close(){clearTimeout(to);ringStop();o.remove()}
(async function(){try{await names([r.caller]);var n=D.getElementById("tvN");if(n)n.textContent=nm(r.caller);
var c=await A("/rest/v1/vente_conv?select=price,shop_name&id=eq."+r.conv_id+"&limit=1");var p=D.getElementById("tvP");if(p&&Array.isArray(c)&&c[0])p.textContent=fmt(c[0].price)+" · "+(c[0].shop_name||"")}catch(e){}})();
ok.onclick=async function(){close();
try{await A("/rest/v1/vente_ring?id=eq."+r.id,{method:"PATCH",headers:{Prefer:"return=minimal"},body:JSON.stringify({status:"answered",answered_at:new Date().toISOString()})});
await A("/rest/v1/vente_msg",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({conv_id:r.conv_id,sender:ME(),body:"Bien reçu ✅",kind:"auto"})});
var c=await A("/rest/v1/vente_conv?select=*&id=eq."+r.conv_id+"&limit=1");if(Array.isArray(c)&&c[0])openConv(c[0])}catch(e){say("Réponse impossible")}};
no.onclick=function(){close();patch(r.id,"missed")}}
async function poll(){
if(!ME()||D.hidden)return;var r;
try{r=await A("/rest/v1/vente_ring?select=*&callee=eq."+ME()+"&status=eq.ring&created_at=gte."+encodeURIComponent(new Date(Date.now()-60000).toISOString())+"&order=id.desc&limit=1")}catch(e){return}
if(!Array.isArray(r)||!r[0]||SEEN[r[0].id])return;SEEN[r[0].id]=1;incoming(r[0])}
function fab(){
var shop=D.querySelector("#scrBoutique, #scrShop, [id*=outique]");
var vis=!!shop&&!shop.classList.contains("hide")&&shop.offsetParent!==null&&!!ME();
var b=D.getElementById("tvFab");
if(!vis){if(b)b.remove();return}
if(b)return;
b=E("button","position:fixed;right:14px;bottom:140px;z-index:9998;padding:9px 14px;border:0;border-radius:999px;background:#0f766e;color:#fff;font-weight:700;font-size:13px;width:auto;box-shadow:0 6px 16px rgba(0,0,0,.25)","💬 Ventes");
b.id="tvFab";b.type="button";b.onclick=list;D.body.appendChild(b)}
function hook(){var T=window.TooleCmd;if(T&&!T.__v){T.__orig=T.order;T.order=function(s,p){start(s,p)};T.__v=1}}
window.__tvPush=function(d,n){var t=String((d&&d.c)||(n&&n.body)||"");
if(t.indexOf("🛍️")!==0&&t.indexOf("Un client veut le produit")<0)return false;
var k=0,i=setInterval(function(){if(ME()){clearInterval(i);setTimeout(function(){if(t.indexOf("🛍️")===0)list();poll()},500)}else if(++k>60)clearInterval(i)},250);return true};
setInterval(hook,500);setInterval(fab,700);setInterval(poll,4000);hook();
try{var PN=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.PushNotifications;if(PN&&PN.createChannel)PN.createChannel({id:"sonnerie",name:"Sonnerie clients",description:"Un client veut un produit",importance:5,sound:"toole_ring.wav",visibility:1,vibration:true,lights:true})}catch(e){}
D.addEventListener("visibilitychange",function(){if(!D.hidden)setTimeout(poll,300)});
window.TooleVente={list:list,start:start};
})();
