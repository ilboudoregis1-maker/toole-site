/* TÕÕLé — statut avec l'éditeur de Divertissement (clair) + grilles + icônes */
(function(){"use strict";if(window.__tps)return;window.__tps=1;
var D=document,MARK="\u2063TSX1:";
function E(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function S(p,n){return '<svg viewBox="0 0 24 24" width="'+(n||20)+'" height="'+(n||20)+'" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex:none;vertical-align:middle">'+p+'</svg>'}
var P={afro:'<ellipse cx="12" cy="9" rx="8" ry="3"/><path d="M4 9v8c0 1.7 3.6 3 8 3s8-1.3 8-3V9M8 12l2 7M16 12l-2 7"/>',
tam:'<ellipse cx="12" cy="5" rx="7" ry="2.5"/><path d="M5 5c0 5 4 6 4 9s-2 4-2 6h10c0-2-2-3-2-6s4-4 4-9"/>',
piano:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M9 5v14M15 5v14"/>',
trap:'<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 3-6 1 1.5 1.5 2.5 1.5 3.5C12 10 13 7 12 3z"/>',
doux:'<path d="M3 18h18M6 18a6 6 0 0 1 12 0M12 5v4M4.5 10L7 12M19.5 10L17 12"/>',
non:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
fichier:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>'};
var NOMS=[["Afro Vibes","afro"],["Tam-Tam Faso","tam"],["Amapiano Chill","piano"],["Hype Trap","trap"],["Douceur","doux"],["Sans musique","non"],["Aucune","non"],["Ma musique","fichier"],["Mon fichier","fichier"]];
function icones(){D.querySelectorAll("#tzEd button,#tcp button").forEach(function(b){
  if(b.querySelector("svg"))return;var t=b.textContent;if(!/^\s*(🥁|🪘|🎹|🔥|🌅|🚫|📁)\s+\S/.test(t))return;
  for(var i=0;i<NOMS.length;i++)if(t.indexOf(NOMS[i][0])>=0){b.innerHTML=S(P[NOMS[i][1]])+"<span></span>";b.lastChild.textContent=t.replace(/^\s*\S+\s+/,"");return}})}

var st=E("style");st.textContent=[
/* grilles des sous-menus */
"#tcp .sub.on{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;max-height:26vh;overflow-y:auto;overflow-x:hidden;padding:10px 12px}",
"#tcp .sub.on button{width:auto!important;min-width:0;min-height:52px;justify-content:center;border-radius:16px!important;text-align:center;line-height:1.2;border:1px solid rgba(47,111,224,.22)!important;box-shadow:0 3px 10px rgba(47,111,224,.12)!important}",
"#tcp.lt .sub.on button:not(.on){background:linear-gradient(160deg,#fff,#eaf4ff)!important;color:#0f2a55!important}",
"#tcp.lt .sub.on button.on{background:linear-gradient(135deg,#00c2e0,#2f6fe0)!important;color:#fff!important}",
/* grille effets et textes animés */
"#twp{background:rgba(15,42,85,.25)!important}#twp .sh{background:#fff!important;color:#0f2a55!important;box-shadow:0 -10px 40px rgba(47,111,224,.25)!important}",
"#twp .hd button,#twp .tb button{background:#eef4ff!important;color:#0f2a55!important;border:0!important}#twp .tb button.on{background:linear-gradient(135deg,#00c2e0,#2f6fe0)!important;color:#fff!important}",
"#twp .gr{gap:10px!important;padding:4px 2px}#twp .gr button{background:linear-gradient(160deg,#e9f6ff,#d9e4ff)!important;border:1px solid rgba(47,111,224,.25)!important;border-radius:18px!important;color:#0f2a55!important;box-shadow:0 4px 12px rgba(47,111,224,.16)!important;overflow:hidden}#twp .gr button span{color:#0f2a55!important;text-shadow:none!important;font-weight:800}",
/* écran de publication */
"#tpub{position:fixed;inset:0;z-index:99997;background:#f4f8ff;color:#0f2a55;display:flex;flex-direction:column;gap:10px;padding:calc(env(safe-area-inset-top,0px) + 10px) 14px calc(env(safe-area-inset-bottom,0px) + 12px);font-family:'Exo 2',system-ui,sans-serif}",
"#tpub button{width:auto;margin:0;border:0;border-radius:14px;padding:11px 14px;background:#e4eeff;color:#0f2a55;font-weight:800;font-size:14px}",
"#tpub video{flex:1;min-height:0;width:100%;object-fit:contain;border-radius:18px;background:#e4eeff}",
"#tpub input{width:100%;box-sizing:border-box;margin:0;border:1px solid #bcd0f5;background:#fff;color:#0f2a55;border-radius:14px;padding:12px;font-size:16px}",
"#tpub .h{display:flex;gap:6px;align-items:center;font-size:13px}#tpub .h button{flex:1;padding:9px 4px}#tpub .h button.on,#tpub .go{background:linear-gradient(135deg,#00c2e0,#2f6fe0)!important;color:#fff!important}"
].join("");D.head.appendChild(st);

function toast(m){var d=E("div","",m);d.style.cssText="position:fixed;left:16px;right:16px;bottom:96px;z-index:2147483600;padding:12px;border-radius:14px;background:#0f2a55;color:#fff;font:600 14px sans-serif;text-align:center";D.body.appendChild(d);setTimeout(function(){d.remove()},3200)}
function max(){try{return window.__tvDur?window.__tvDur():30}catch(e){return 30}}
function choisir(acc,cb){if(window.__tpick&&window.__tpick(acc,cb))return;var i=E("input");i.type="file";i.accept=acc;i.style.display="none";D.body.appendChild(i);i.onchange=function(){if(i.files&&i.files[0])cb(i.files[0]);setTimeout(function(){i.remove()},60000)};i.click()}
function monter(f){if(!window.tooleEdit)return publier(f);window.tooleEdit(f,function(g){if(g)publier(g)})}

/* photo -> clip de 10 s, pour le même éditeur */
function photoEnClip(f){
  var u=window.URL.createObjectURL(f),im=new Image();
  im.onerror=function(){toast("Photo illisible")};
  im.onload=function(){
    var W=720,H=1280,c=E("canvas");c.width=W;c.height=H;var x=c.getContext("2d");
    var o=E("div");o.id="tpub";o.style.justifyContent="center";o.style.textAlign="center";var t=E("b","","Préparation de la photo…"),an=E("button","","Annuler");o.appendChild(t);o.appendChild(an);D.body.appendChild(o);
    var s1=Math.max(W/im.width,H/im.height),s2=Math.min(W/im.width,H/im.height);
    function dessin(){x.fillStyle="#e4eeff";x.fillRect(0,0,W,H);x.globalAlpha=.35;x.drawImage(im,(W-im.width*s1)/2,(H-im.height*s1)/2,im.width*s1,im.height*s1);x.globalAlpha=1;x.drawImage(im,(W-im.width*s2)/2,(H-im.height*s2)/2,im.width*s2,im.height*s2)}
    var mt=["video/webm;codecs=vp8","video/webm"].filter(function(m){return window.MediaRecorder&&MediaRecorder.isTypeSupported(m)})[0],rec,ch=[],stop=false,t0=Date.now();
    try{dessin();rec=new MediaRecorder(c.captureStream(30),{mimeType:mt,videoBitsPerSecond:2500000})}catch(e){o.remove();toast("Photo impossible sur cet appareil");return}
    an.onclick=function(){stop=true;try{rec.stop()}catch(e){}o.remove()};
    rec.ondataavailable=function(e){if(e.data.size)ch.push(e.data)};
    rec.onstop=function(){window.URL.revokeObjectURL(u);if(stop)return;o.remove();monter(new File([new Blob(ch,{type:"video/webm"})],"photo.webm",{type:"video/webm"}))};
    rec.start(500);
    (function boucle(){if(stop||rec.state!=="recording")return;var s=(Date.now()-t0)/1000;if(s>=10)return rec.stop();dessin();t.textContent="Préparation de la photo… "+Math.round(s*10)+" %";requestAnimationFrame(boucle)})();
  };im.src=u;
}

function config(){return fetch("cloudinary-voice.js").then(function(r){return r.text()}).then(function(t){var a=t.match(/CLOUD\s*=\s*["']([^"']+)/),b=t.match(/PRESET\s*=\s*["']([^"']+)/);if(!a||!b)throw new Error("Configuration d'envoi introuvable");return{c:a[1],p:b[1]}})}
function envoyer(f,suivi){return config().then(function(c){return new Promise(function(ok,ko){var x=new XMLHttpRequest(),d=new FormData();d.append("file",f);d.append("upload_preset",c.p);d.append("tags","statut");x.open("POST","https://api.cloudinary.com/v1_1/"+c.c+"/video/upload");x.upload.onprogress=function(e){if(e.lengthComputable)suivi(Math.round(e.loaded/e.total*100))};x.onload=function(){var j={};try{j=JSON.parse(x.responseText)}catch(e){}j.secure_url?ok(j):ko(new Error((j.error&&j.error.message)||"Envoi refusé"))};x.onerror=function(){ko(new Error("Pas de connexion"))};x.send(d)})})}
function publier(f){
  var u=window.URL.createObjectURL(f),o=E("div");o.id="tpub";window.__tsHours=0;
  var x=E("button","","✕"),v=E("video");v.src=u;v.autoplay=v.loop=v.playsInline=true;
  var h=E("div","h");h.appendChild(E("b","","Durée"));[[3,"3 h"],[5,"5 h"],[12,"12 h"],[0,"Standard"]].forEach(function(k){var b=E("button",k[0]?"":"on",k[1]);b.onclick=function(){window.__tsHours=k[0];[].forEach.call(h.querySelectorAll("button"),function(y){y.className=""});b.className="on"};h.appendChild(b)});
  var cap=E("input");cap.placeholder="Légende (facultatif)";cap.maxLength=200;var go=E("button","go","Publier le statut ›");
  x.style.alignSelf="flex-start";[x,v,h,cap,go].forEach(function(n){o.appendChild(n)});D.body.appendChild(o);v.play().catch(function(){});
  function fermer(){v.pause();o.remove();window.URL.revokeObjectURL(u)}x.onclick=fermer;
  go.onclick=function(){go.disabled=true;v.pause();
    envoyer(f,function(p){go.textContent="Envoi "+p+" %"}).then(function(j){var dur=j.duration>0?j.duration:max();
      return api("/rest/v1/statuts",{method:"POST",headers:{Prefer:"return=minimal"},body:JSON.stringify({author:me(),body:cap.value.trim()+MARK+JSON.stringify({v:j.secure_url,p:null,m:null,l:max(),a:0,b:Math.round(dur*10)/10+.2,ms:0,s:[],h:window.__tsHours||0})})})})
    .then(function(){fermer();toast("Statut publié");loadStatuts()})
    .catch(function(e){go.disabled=false;go.textContent="Réessayer ›";toast((e&&e.message)||"Envoi impossible")})};
}
window.tpsStatut=function(mode){if(mode==="photo")choisir("image/*",photoEnClip);else choisir("video/*",monter)};

var att=0;new MutationObserver(function(){if(!att){att=1;requestAnimationFrame(function(){att=0;icones()})}}).observe(D.body,{childList:true,subtree:true});
})();
