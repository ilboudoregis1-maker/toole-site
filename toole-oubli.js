(function(){"use strict";
if(window.__toubli)return;window.__toubli=1;
var D=document;
function E(t,css,h){var e=D.createElement(t);if(css)e.style.cssText=css;if(h!=null)e.innerHTML=h;return e}
function A(p,o){return window.api(p,o)}
function say(t){try{toast(t)}catch(e){}}
function norm(v){
if(typeof window.ph2e==="function")return window.ph2e(v).split("@")[0];
var d=String(v||"").replace(/[^0-9]/g,"").replace(/^00/,"");if(/^\d{8}$/.test(d))d="226"+d;
if(!/^226\d{8}$/.test(d))throw new Error("Numéro du Burkina Faso uniquement (+226 XX XX XX XX)");return d}
var INP="display:block;width:100%;box-sizing:border-box;margin:8px 0;padding:14px;border:1px solid #cbd5e1;border-radius:14px;font-size:16px;background:#fff;color:#0f172a";
var BTN="display:block;width:100%;box-sizing:border-box;margin:10px 0;padding:14px;border:0;border-radius:14px;font-size:16px;font-weight:800;background:#2563eb;color:#fff";
var GH="display:block;width:100%;box-sizing:border-box;margin:6px 0;padding:12px;border:0;border-radius:14px;font-size:15px;font-weight:700;background:#e8eef7;color:#1e3a8a";
function shell(title){
var o=E("div","position:fixed;inset:0;z-index:10050;overflow-y:auto;background:#f4f7fb;color:#0f172a;font-family:system-ui,sans-serif;padding:calc(16px + env(safe-area-inset-top,0px)) 18px 24px");
var h=E("div","display:flex;align-items:center;gap:10px;margin-bottom:14px");
var b=E("button","border:0;background:#e8eef7;color:#0f172a;border-radius:12px;width:40px;height:40px;font-size:22px;flex:none","‹");b.type="button";b.onclick=function(){o.remove()};
h.appendChild(b);h.appendChild(E("div","font-weight:800;font-size:19px",title));o.appendChild(h);
var body=E("div","max-width:460px;margin:0 auto");o.appendChild(body);D.body.appendChild(o);return{o:o,b:body}}
function ask(){
var s=shell("Mot de passe oublié"),b=s.b,em=D.getElementById("em");
b.appendChild(E("p","line-height:1.5;opacity:.85","Saisis ton numéro. L’équipe TÕÕLé vérifie que c’est bien toi, puis t’envoie un code valable 7 jours."));
var inp=E("input",INP);inp.type="tel";inp.inputMode="tel";inp.placeholder="Numéro de téléphone";inp.value=em?em.value:"";b.appendChild(inp);
var er=E("div","color:#dc2626;font-size:14px;min-height:18px");b.appendChild(er);
var go=E("button",BTN,"Envoyer la demande");go.type="button";b.appendChild(go);
var has=E("button",GH,"J’ai déjà un code");has.type="button";b.appendChild(has);
has.onclick=function(){var p;try{p=norm(inp.value)}catch(e){er.textContent=e.message;return}s.o.remove();code(p)};
go.onclick=async function(){var p;try{p=norm(inp.value)}catch(e){er.textContent=e.message;return}
go.disabled=true;er.textContent="";
try{await A("/rest/v1/rpc/request_pwd_reset",{method:"POST",body:JSON.stringify({p_phone:p})});
b.innerHTML="";
b.appendChild(E("div","padding:16px;border-radius:16px;background:#ecfdf5;border:1px solid #86efac;line-height:1.5","✅ <b>Demande envoyée.</b><br>L’équipe TÕÕLé va te contacter (WhatsApp ou appel) pour vérifier que c’est bien toi, puis t’envoyer un code. Garde ton téléphone à portée de main."));
var nx=E("button",BTN,"J’ai reçu mon code");nx.type="button";nx.onclick=function(){s.o.remove();code(p)};b.appendChild(nx);
var cl=E("button",GH,"Fermer");cl.type="button";cl.onclick=function(){s.o.remove()};b.appendChild(cl)}
catch(e){go.disabled=false;er.textContent="Envoi impossible. Vérifie ta connexion et réessaie."}}}
function code(ph){
var s=shell("Nouveau mot de passe"),b=s.b;
b.appendChild(E("p","line-height:1.5;opacity:.85","Numéro : <b>+"+ph+"</b><br>Saisis le code reçu et choisis ton nouveau mot de passe."));
var c=E("input",INP+";letter-spacing:6px;text-align:center;font-size:22px");c.type="tel";c.inputMode="numeric";c.maxLength=6;c.placeholder="Code à 6 chiffres";b.appendChild(c);
var p1=E("input",INP);p1.type="password";p1.placeholder="Nouveau mot de passe (6 caractères min)";b.appendChild(p1);
var p2=E("input",INP);p2.type="password";p2.placeholder="Répète le mot de passe";b.appendChild(p2);
var er=E("div","color:#dc2626;font-size:14px;min-height:18px");b.appendChild(er);
var go=E("button",BTN,"Changer mon mot de passe");go.type="button";b.appendChild(go);
go.onclick=async function(){
var cv=c.value.replace(/\D/g,"");
if(cv.length!==6){er.textContent="Le code a 6 chiffres.";return}
if(p1.value.length<6){er.textContent="Mot de passe : 6 caractères minimum.";return}
if(p1.value!==p2.value){er.textContent="Les deux mots de passe sont différents.";return}
go.disabled=true;er.textContent="";
try{var r=await A("/functions/v1/reset-password",{method:"POST",body:JSON.stringify({phone:ph,code:cv,password:p1.value})});
if(r&&r.ok===false)throw new Error(r.error||"Code invalide ou expiré.");
s.o.remove();
var em=D.getElementById("em"),pw=D.getElementById("pw");if(em)em.value=ph;if(pw)pw.value=p1.value;
say("Mot de passe changé");
if(typeof login==="function")login()}
catch(e){go.disabled=false;var m=String(e&&e.message||"");
er.textContent=/fetch|network|timeout|offline/i.test(m)?"Connexion impossible. Réessaie.":(/^Mot de passe/.test(m)?m:"Code invalide ou expiré.")}}}
function inject(){var up=D.getElementById("up");if(!up||D.getElementById("tfOubli"))return;
var b=E("button","","Mot de passe oublié ?");b.id="tfOubli";b.type="button";b.className=up.className;b.onclick=ask;up.parentNode.insertBefore(b,up.nextSibling)}
setInterval(inject,800);inject();
window.TooleOubli={ask:ask};
})();
