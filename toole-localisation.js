(function(){
if(window.__tloc)return;window.__tloc=1;
var MAPS="https://www.google.com/maps?q=";
var RX=/https:\/\/www\.google\.com\/maps\?q=(-?\d+\.\d+),(-?\d+\.\d+)/;
var INPS="display:block;width:100%;box-sizing:border-box;margin-top:8px;padding:11px;border-radius:10px;border:1px solid rgba(128,128,128,.4);font-size:15px;background:transparent;color:inherit";
var BTNS="display:block;width:100%;margin-top:8px;border:0;border-radius:12px;padding:11px;font-size:14px;font-weight:800;color:#fff;background:linear-gradient(135deg,#00c2e0,#2f6fe0)";
var F=null;

function E(t,c,h){var e=document.createElement(t);if(c)e.style.cssText=c;if(h!=null)e.innerHTML=h;return e}
function say(t){try{toast(t)}catch(e){}}

/* Position GPS : plugin Capacitor si installé, sinon géolocalisation du navigateur */
function get(){
  var G=window.Capacitor&&window.Capacitor.Plugins&&window.Capacitor.Plugins.Geolocation;
  if(G&&G.getCurrentPosition){
    var asked=G.requestPermissions?G.requestPermissions().catch(function(){}):Promise.resolve();
    return asked.then(function(){return G.getCurrentPosition({enableHighAccuracy:true,timeout:15000})})
      .then(function(p){return{lat:p.coords.latitude,lng:p.coords.longitude}});
  }
  return new Promise(function(res,rej){
    if(!navigator.geolocation)return rej(new Error("nogeo"));
    navigator.geolocation.getCurrentPosition(
      function(p){res({lat:p.coords.latitude,lng:p.coords.longitude})},
      function(){rej(new Error("denied"))},
      {enableHighAccuracy:true,timeout:15000,maximumAge:60000});
  });
}

/* Envoi de position dans une conversation (individuelle ou boutique) */
function share(cb){
  say("Localisation en cours…");
  get().then(function(p){
    cb("📍 Ma position : "+MAPS+p.lat.toFixed(5)+","+p.lng.toFixed(5));
  }).catch(function(){say("Active la localisation pour envoyer ta position")});
}

function pinBtn(){
  var b=E("button","border:0;background:transparent;font-size:20px;padding:0 4px;width:auto;flex:none;box-shadow:none;margin:0 2px;line-height:1","📍");
  b.type="button";b.title="Envoyer ma position";return b;
}

/* Bouton 📍 dans la barre de saisie : chat individuel + conversation boutique */
function addBtns(){
  var t=document.getElementById("txt");
  if(false){
    var b=pinBtn();b.id="tlocB";
    t.parentNode.insertBefore(b,document.getElementById("vmic")||t.nextSibling);
    b.onclick=function(){share(function(m){t.value=m;if(typeof send==="function")send()})};
  }
  document.querySelectorAll('input[placeholder="Écrire un message"]').forEach(function(inp){
    if(inp.id==="txt"||inp.dataset.tloc)return;
    inp.dataset.tloc=1;
    var sd=inp.nextElementSibling;if(!sd)return;
    var b=pinBtn();inp.parentNode.insertBefore(b,sd);
    b.onclick=function(){share(function(m){inp.value=m;sd.click()})};
  });
}

/* Transforme le texte "📍 Ma position : https://www.google.com/maps?q=…" en lien cliquable */
function fix(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null),list=[],n;
  while((n=w.nextNode())){
    if(RX.test(n.nodeValue)&&!(n.parentNode&&n.parentNode.tagName==="A"))list.push(n);
  }
  list.forEach(function(tn){
    var m=RX.exec(tn.nodeValue),p=tn.parentNode;if(!p)return;
    var a=E("a","color:inherit;font-weight:800;text-decoration:underline","📍 Voir sur la carte");
    a.href=m[0];a.target="_blank";a.rel="noopener";
    p.insertBefore(document.createTextNode(tn.nodeValue.slice(0,m.index)),tn);
    p.insertBefore(a,tn);
    p.insertBefore(document.createTextNode(tn.nodeValue.slice(m.index+m[0].length)),tn);
    p.removeChild(tn);
  });
}

/* Bloc localité dans le formulaire d'ouverture de boutique */
function formBlock(){
  var go=null;
  document.querySelectorAll("button").forEach(function(b){
    if(!go&&!b.dataset.tloc&&b.textContent.trim()==="Envoyer la demande")go=b;
  });
  if(!go)return;
  go.dataset.tloc=1;
  var box=E("div","margin:0 0 4px");
  var loc=E("input",INPS);loc.maxLength=80;loc.placeholder="Ta localité (ville, quartier)";
  var gp=E("button",BTNS,"📍 Utiliser ma position GPS");gp.type="button";
  var st=E("div","font-size:12px;opacity:.75;margin-top:6px;line-height:1.4","");
  F={loc:loc,pos:null};
  gp.onclick=function(){
    gp.disabled=true;
    get().then(function(p){F.pos=p;st.textContent="Position enregistrée ✓"})
      .catch(function(){st.textContent="Active la localisation puis réessaie."})
      .then(function(){gp.disabled=false});
  };
  box.appendChild(loc);box.appendChild(gp);box.appendChild(st);
  go.parentNode.insertBefore(box,go);
}

/* Ajoute localite / lat / lng à la demande d'ouverture de boutique */
function installApi(){
  var _api=window.api;
  if(typeof _api!=="function"||window.__tlocApi)return;window.__tlocApi=1;
  window.api=function(p,o){
    try{
      if(p==="/rest/v1/business_requests"&&o&&o.method==="POST"&&F&&F.loc){
        var b=JSON.parse(o.body||"{}");
        b.localite=F.loc.value.trim()||null;
        b.lat=F.pos?F.pos.lat:null;
        b.lng=F.pos?F.pos.lng:null;
        o=Object.assign({},o,{body:JSON.stringify(b)});
      }
    }catch(e){}
    return _api.call(this,p,o);
  };
}

var pend=false;
function tick(){pend=false;try{addBtns();formBlock()}catch(e){}}
var mo=new MutationObserver(function(muts){
  muts.forEach(function(m){
    m.addedNodes.forEach(function(n){
      if(n.nodeType===1)fix(n);
      else if(n.nodeType===3&&n.parentNode)fix(n.parentNode);
    });
  });
  if(!pend){pend=true;requestAnimationFrame(tick)}
});
function start(){
  installApi();
  mo.observe(document.body,{childList:true,subtree:true});
  fix(document.body);tick();
  setInterval(tick,1500);
}
if(document.readyState==="complete")start();else window.addEventListener("load",start);
window.TooleLoc={get:get,share:share};
})();

/* Ajoute "Position" dans le menu Photo / Vidéo / Fichier */
(function(){
function sendPos(){
  var t=document.getElementById("txt");
  try{toast("Localisation en cours…")}catch(e){}
  window.TooleLoc.get().then(function(p){
    t.value="📍 Ma position : https://www.google.com/maps?q="+p.lat.toFixed(5)+","+p.lng.toFixed(5);
    if(typeof send==="function")send();
  }).catch(function(){try{toast("Active la localisation pour envoyer ta position")}catch(e){}});
}
function closeIt(row){
  try{closeSheet()}catch(e){}
  var o=row;while(o&&o!==document.body&&getComputedStyle(o).position!=="fixed")o=o.parentElement;
  if(o&&o!==document.body)o.remove();
}
function scan(){
  var all=document.querySelectorAll("button,div,li,a,span");
  for(var i=0;i<all.length;i++){
    var e=all[i];
    if(e.children.length||e.textContent.trim()!=="Fichier")continue;
    var row=e;
    while(row.parentElement&&!(row.parentElement.children.length>=3&&/Photo/.test(row.parentElement.textContent)&&/Vid/.test(row.parentElement.textContent)))row=row.parentElement;
    var par=row.parentElement;
    if(!par||par===document.body||par.querySelector("[data-tpos]"))continue;
    var c=row.cloneNode(true);c.setAttribute("data-tpos","1");
    var w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT),tn,done=false;
    while(tn=w.nextNode()){
      var v=tn.nodeValue.trim();if(!v)continue;
      if(v==="Fichier")tn.nodeValue="Position";else if(!done){tn.nodeValue="📍";done=true}
    }
    [].slice.call(c.querySelectorAll("svg,img")).forEach(function(s){var sp=document.createElement("span");sp.textContent="📍";sp.style.fontSize="26px";s.replaceWith(sp)});
    c.onclick=function(ev){ev.preventDefault();ev.stopPropagation();closeIt(c);sendPos()};
    row.after(c);
  }
}
new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
})();
