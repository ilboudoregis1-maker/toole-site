(function(){
function SI(){return window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.SendIntent}
function msg(t){try{toast(t)}catch(e){}}
var FILE=null,TEXT=null,ov=null;
function rows(){
  var out=[],seen={};
  var sel=["#recent>*","#scrList .row","#scrList .chat-row","#scrList .conv","#scrList [data-id]","#scrList .item"];
  for(var i=0;i<sel.length&&!out.length;i++){
    document.querySelectorAll(sel[i]).forEach(function(r){
      var tx=(r.innerText||r.textContent||"").split("\n").map(function(x){return x.trim()}).filter(Boolean);
      var nm=tx.filter(function(x){return x.length>2&&!/^(toi|vous)\s*:/i.test(x)&&!/^\d{1,2}[:h]\d{2}$/.test(x)})[0]||tx[0];if(!nm||nm.length>40||seen[nm])return;
      seen[nm]=1;out.push({name:nm,el:r});
    });
  }
  return out;
}
function done(){FILE=null;TEXT=null;if(ov){ov.remove();ov=null}}
function sendNow(){
  var t=document.getElementById("txt");
  if(TEXT){t.value=TEXT;if(typeof send==="function")send();done();return}
  var ty=FILE.type||"";
  if(ty.indexOf("image/")===0&&window.__tsendPhoto)window.__tsendPhoto(FILE);
  else if(ty.indexOf("video/")===0&&window.__tsendVideo)window.__tsendVideo(FILE);
  else if(window.__tsendFile)window.__tsendFile(FILE);
  else msg("Type de fichier non géré");
  done();
}
function pick(r){
  if(ov)ov.style.display="none";
  r.el.click();
  var n=0,iv=setInterval(function(){
    var t=document.getElementById("txt");
    if(t&&t.offsetParent){clearInterval(iv);setTimeout(sendNow,400)}
    else if(++n>25){clearInterval(iv);msg("Discussion non ouverte");if(ov)ov.style.display="flex"}
  },200);
}
function show(){
  if(ov)ov.remove();
  ov=document.createElement("div");
  ov.style.cssText="position:fixed;inset:0;z-index:99999;background:rgba(5,10,26,.55);display:flex;align-items:flex-end;justify-content:center";
  var b=document.createElement("div");
  b.style.cssText="width:100%;max-width:520px;max-height:75vh;overflow:auto;background:#fff;color:#0b1f3a;border-radius:22px 22px 0 0;padding:18px 16px calc(env(safe-area-inset-bottom,0px) + 18px)";
  var h=document.createElement("div");h.textContent="Envoyer à…";h.style.cssText="font-size:19px;font-weight:800;margin-bottom:10px";b.appendChild(h);
  var L=rows();
  if(!L.length){var e=document.createElement("div");e.textContent="Aucune discussion trouvée. Ouvre une discussion puis touche Envoyer.";e.style.cssText="padding:12px 0;color:#5b6b82";b.appendChild(e);
    var go=document.createElement("button");go.textContent="Envoyer ici";go.style.cssText="border:0;border-radius:12px;padding:12px 16px;font-weight:800;background:#1f7bff;color:#fff";go.onclick=function(){var t=document.getElementById("txt");if(t&&t.offsetParent){sendNow()}else msg("Ouvre d'abord une discussion")};b.appendChild(go)}
  L.forEach(function(r){
    var x=document.createElement("button");x.type="button";x.textContent=r.name;
    x.style.cssText="display:block;width:100%;text-align:left;border:0;background:#eef4ff;color:inherit;font-size:17px;font-weight:700;padding:14px;border-radius:14px;margin-top:8px";
    x.onclick=function(){pick(r)};b.appendChild(x);
  });
  var c=document.createElement("button");c.textContent="Annuler";c.style.cssText="display:block;width:100%;border:0;background:none;color:#1f7bff;font-size:16px;font-weight:700;padding:14px;margin-top:6px";c.onclick=done;b.appendChild(c);
  /*TCONTACTS*/
  (function(){
    if(typeof window.__tcLoad!=="function")return;
    try{window.__tcLoad()}catch(e){}
    setTimeout(function(){
      var box=document.getElementById("tcList");if(!box||!ov)return;
      var have={};L.forEach(function(r){have[r.name]=1});
      var wrap=document.createElement("div"),any=false;
      var h=document.createElement("div");h.textContent="Contacts";h.style.cssText="font-size:15px;font-weight:800;color:#5b6b82;margin:16px 0 4px";wrap.appendChild(h);
      [].slice.call(box.children).forEach(function(el){
        var tx=(el.innerText||"").split("\n").map(function(x){return x.trim()}).filter(Boolean);
        var nm=tx.filter(function(x){return x.length>2})[0];
        if(!nm||nm.length>40||have[nm])return;have[nm]=1;any=true;
        var x=document.createElement("button");x.type="button";x.textContent=nm;
        x.style.cssText="display:block;width:100%;text-align:left;border:0;background:#eef4ff;color:inherit;font-size:17px;font-weight:700;padding:14px;border-radius:14px;margin-top:8px";
        x.onclick=function(){
          ov.style.display="none";el.click();
          var n=0,iv=setInterval(function(){
            var t=document.getElementById("txt"),o=document.getElementById("ciOpen");
            if(t&&t.offsetParent){clearInterval(iv);setTimeout(sendNow,400)}
            else if(o){o.click()}
            else if(++n>40){clearInterval(iv);msg("Discussion non ouverte");if(ov)ov.style.display="flex"}
          },200);
        };
        wrap.appendChild(x);
      });
      if(any)b.insertBefore(wrap,c);
    },900);
  })();
  ov.onclick=function(e){if(e.target===ov)done()};
  ov.appendChild(b);document.body.appendChild(ov);
}
async function check(){
  var p=SI();if(!p)return;
  try{
    var r=await p.checkSendIntentReceived();if(!r)return;
    if(r.url){
      var u=window.Capacitor.convertFileSrc?Capacitor.convertFileSrc(decodeURIComponent(r.url)):r.url;
      var b=await (await fetch(u)).blob();
      FILE=new File([b],r.title||"partage",{type:r.type||b.type});TEXT=null;show();
    }else if(r.title&&/^text\//.test(r.type||"")){TEXT=r.title;FILE=null;show()}
  }catch(e){}
}
window.addEventListener("sendIntentReceived",check);
document.addEventListener("resume",check);
setTimeout(check,1500);
})();
