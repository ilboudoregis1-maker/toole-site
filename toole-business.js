(function(){
if(window.__tbiz)return;window.__tbiz=1;
var BOX=null,busy=false;
var BTN="display:block;width:100%;margin-top:10px;border:0;border-radius:12px;padding:12px;font-size:15px;font-weight:800;color:#fff;background:linear-gradient(135deg,#00c2e0,#2f6fe0)";
var INP="display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:11px;border-radius:10px;border:1px solid rgba(128,128,128,.4);font-size:15px;background:transparent;color:inherit";
function ic(n,s,m){return window.TIco?window.TIco(n,s,m):""}function E(t,c,h){var e=document.createElement(t);if(c)e.style.cssText=c;if(h!=null)e.innerHTML=h;return e}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function ME(){try{if(typeof me==="function")return me()}catch(e){}try{return sess().user.id}catch(e){return null}}
async function A(path,opt){var r=await api(path,opt||{});if(r&&typeof r.json==="function"){try{r=await r.json()}catch(e){r=null}}return r}
async function state(){
var u=ME();
var acc=await A("/rest/v1/business_accounts?select=shop_name,localite&user_id=eq."+u);
if(acc&&acc.length)return{k:"actif",n:acc[0].shop_name,loc:acc[0].localite||""};
var rq=await A("/rest/v1/business_requests?select=statut,shop_name&user_id=eq."+u+"&order=created_at.desc&limit=1");
if(rq&&rq.length)return{k:rq[0].statut,n:rq[0].shop_name};
return{k:"aucun"}}
function form(){
var n=E("input",INP);n.maxLength=60;n.placeholder="Nom de ta boutique";
var d=E("textarea",INP+";min-height:80px");d.maxLength=500;d.placeholder="Description : produits, services…";
var go=E("button",BTN,"Envoyer la demande");go.type="button";
var er=E("div","font-size:13px;color:#e5484d;margin-top:8px");
BOX.appendChild(n);BOX.appendChild(d);BOX.appendChild(go);BOX.appendChild(er);
go.onclick=async function(){
var nm=n.value.trim();if(nm.length<2){er.textContent="Donne un nom à ta boutique (2 lettres minimum).";return}
go.disabled=true;er.textContent="";
try{await A("/rest/v1/business_requests",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({user_id:ME(),shop_name:nm,description:d.value.trim()||null})});draw({k:"en_attente",n:nm})}
catch(e){go.disabled=false;er.textContent=/duplicate|23505|une_ouverte/i.test(String(e&&e.message))?"Tu as déjà une demande en attente.":"Envoi impossible. Réessaie."}}}
function locBlock(s){
var w=E("div","margin-top:12px;padding-top:12px;border-top:1px solid rgba(128,128,128,.3)");
var cur=E("div","font-size:13px;opacity:.85;margin-top:4px",s.loc?"📍 "+esc(s.loc):"Aucune localité enregistrée");
var inp=E("input",INP);inp.maxLength=80;inp.placeholder="Ville, quartier (ex. Ouaga 2000)";inp.value=s.loc||"";
var sv=E("button",BTN,"Enregistrer par nom");sv.type="button";
var gp=E("button",BTN,"📍 Utiliser ma position GPS");gp.type="button";
var er=E("div","font-size:13px;color:#e5484d;margin-top:8px");
async function saveLoc(body,msg){
 try{await A("/rest/v1/business_accounts?user_id=eq."+ME(),{method:"PATCH",headers:{Prefer:"return=minimal"},body:JSON.stringify(body)});cur.textContent=msg;er.textContent=""}
 catch(e){er.textContent="Enregistrement impossible. Réessaie."}
}
sv.onclick=function(){var v=inp.value.trim();if(v.length<2){er.textContent="Écris une ville ou un quartier.";return}saveLoc({localite:v,lat:null,lng:null},"📍 "+v)};
gp.onclick=async function(){gp.disabled=true;er.textContent="";
 try{var p=await window.TooleLoc.get();await saveLoc({lat:p.lat,lng:p.lng,localite:inp.value.trim()||s.loc||null},"📍 Position GPS enregistrée")}
 catch(e){er.textContent="Active la localisation puis réessaie."}
 gp.disabled=false};
w.appendChild(E("div","font-weight:800;font-size:14px","Localité de la boutique"));
w.appendChild(cur);w.appendChild(inp);w.appendChild(sv);w.appendChild(gp);w.appendChild(er);
BOX.appendChild(w);
}
function draw(s){
BOX.innerHTML="";
BOX.appendChild(E("div","font-weight:800;font-size:16px;margin-bottom:6px",ic("store",18)+"Compte business"));
var m=E("div","font-size:14px;opacity:.85;line-height:1.4");BOX.appendChild(m);
if(s.k==="actif"){m.innerHTML=ic("check",16)+"Compte business actif : <b>"+esc(s.n)+"</b>";locBlock(s);return}
if(s.k==="en_attente"){m.innerHTML=ic("clock",16)+"Demande envoyée pour « <b>"+esc(s.n)+"</b> ». Elle sera traitée prochainement.";return}
m.textContent=s.k==="refusee"?"Ta dernière demande a été refusée. Tu peux en faire une nouvelle.":"Ouvre ta boutique sur TÕÕLé : présente tes produits et reçois des commandes.";
BOX.appendChild(E("div","margin-top:10px;padding:10px 12px;border-radius:12px;background:rgba(245,165,36,.14);border:1px solid rgba(245,165,36,.5);font-size:13px;line-height:1.45;text-align:left","<b>💳 Boutique payante</b><br>L’ouverture d’une boutique est payante : <b>1000 FCFA</b>, à régler une fois ta demande traitée."));var b=E("button",BTN,s.k==="refusee"?"Faire une nouvelle demande":"Créer un compte business");b.type="button";BOX.appendChild(b);
b.onclick=function(){b.remove();if(window.TooleCmd)window.TooleCmd.demande(BOX,draw);else form()}}
async function render(){
var body=(window.__tbizHost&&window.__tbizHost.isConnected?window.__tbizHost:null);if(!body||busy)return;busy=true;
try{var s=await state();
if(!BOX||!BOX.isConnected){BOX=E("div","margin:14px 0;padding:14px;border-radius:16px;border:1px solid rgba(47,111,224,.35);background:rgba(47,111,224,.07)");body.insertBefore(BOX,body.firstChild)}
draw(s)}catch(e){}
busy=false}
function hook(){var o=window.openSettings;if(typeof o!=="function"||o.__tb)return;var f=function(){var r=o.apply(this,arguments);setTimeout(render,80);return r};f.__tb=1;window.openSettings=f}
function skin(){var c=getComputedStyle(document.body),bg=c.backgroundColor;if(!bg||bg==="transparent"||bg==="rgba(0, 0, 0, 0)"){bg=getComputedStyle(document.documentElement).backgroundColor;if(!bg||bg==="transparent"||bg==="rgba(0, 0, 0, 0)")bg="#fff"}return{bg:bg,fg:c.color||"#111"}}
function ovl(title){var k=skin(),o=E("div","position:fixed;left:0;top:0;right:0;bottom:0;z-index:2147480000;overflow-y:auto;background:"+k.bg+";color:"+k.fg+";font-family:system-ui,sans-serif;padding:calc(12px + env(safe-area-inset-top,0px)) 14px calc(16px + env(safe-area-inset-bottom,0px))");
var h=E("div","display:flex;align-items:center;gap:8px;margin-bottom:12px"),b=E("button","border:0;background:transparent;font-size:24px;padding:2px 8px;color:inherit;width:auto!important;margin:0!important;flex:none;box-shadow:none","←");b.type="button";b.onclick=function(){o.remove()};h.appendChild(b);h.appendChild(E("div","font-weight:800;font-size:17px",esc(title)));o.appendChild(h);document.body.appendChild(o);return o}
function mine(){var o=ovl("Ma boutique");BOX=E("div","margin:14px 0;padding:14px;border-radius:16px;border:1px solid rgba(47,111,224,.35);background:rgba(47,111,224,.07)");o.appendChild(BOX);BOX.textContent="Chargement…";state().then(draw).catch(function(){BOX.textContent="Indisponible pour le moment."})}
window.__tbTab=function(){if(document.getElementById("tbTab"))return;var o=ovl("Boutique");o.id="tbTab";
var a=E("button",BTN,ic("store",18)+" Voir les boutiques");a.type="button";a.onclick=function(){o.remove();if(window.TooleBiz&&window.TooleBiz.list)window.TooleBiz.list()};
var b=E("button",BTN,ic("plus",18)+" Ma boutique / Ouvrir ma boutique");b.type="button";b.onclick=function(){o.remove();mine()};
o.appendChild(a);o.appendChild(b)};
window.__tbMine=mine;hook();setInterval(hook,1500);
})();
