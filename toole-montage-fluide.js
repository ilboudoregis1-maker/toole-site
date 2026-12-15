(function(){"use strict";
function P(){return window.Capacitor&&window.Capacitor.Plugins}
function b64(bl){return new Promise(function(ok,ko){var r=new FileReader();r.onload=function(){ok(String(r.result).split(",")[1])};r.onerror=ko;r.readAsDataURL(bl)})}
function dims(f){return new Promise(function(ok){var v=document.createElement("video"),u=URL.createObjectURL(f),t=0;
function end(){clearTimeout(t);var r={w:v.videoWidth||0,h:v.videoHeight||0};try{URL.revokeObjectURL(u);v.removeAttribute("src");v.load()}catch(e){}ok(r)}
v.preload="metadata";v.muted=true;v.onloadedmetadata=end;v.onerror=end;t=setTimeout(end,3000);v.src=u})}
function msg(m){if(!document.getElementById("tpst")){var s=document.createElement("style");s.id="tpst";s.textContent="@keyframes tpr{to{transform:rotate(360deg)}}@keyframes tpb{0%{left:-40%}100%{left:100%}}#tpo{position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;background:rgba(6,12,28,.72);backdrop-filter:blur(10px);font-family:system-ui,sans-serif}#tpo .c{width:78%;max-width:320px;padding:26px 20px;border-radius:24px;background:linear-gradient(160deg,#0f1b38,#16294f);color:#fff;text-align:center;box-shadow:0 0 0 1px rgba(0,229,255,.35),0 18px 50px rgba(0,0,0,.5)}#tpo .r{width:46px;height:46px;margin:0 auto 14px;border-radius:50%;border:4px solid rgba(255,255,255,.15);border-top-color:#00e5ff;animation:tpr .9s linear infinite}#tpo b{display:block;font-size:16px;margin-bottom:6px}#tpo span{font-size:13px;color:#9ec5ff}#tpo .p{position:relative;height:6px;margin-top:16px;border-radius:4px;background:rgba(255,255,255,.14);overflow:hidden}#tpo .p i{position:absolute;top:0;width:40%;height:100%;border-radius:4px;background:linear-gradient(90deg,#06b6d4,#2563eb);animation:tpb 1.2s ease-in-out infinite}";document.head.appendChild(s)}var d=document.createElement("div");d.id="tpo";d.innerHTML='<div class="c"><div class="r"></div><b>Préparation du montage</b><span>Ta vidéo est optimisée pour un aperçu ultra fluide…</span><div class="p"><i></i></div></div>';document.body.appendChild(d);return d}
window.__tprep=async function(f){
var note=null;
try{
var pl=P();if(!pl||!pl.Filesystem||!pl.VideoEditor||!f||f.__prep)return f;
var i=await dims(f);
var lourd=Math.max(i.w,i.h)>720||f.size>6*1048576||/webm/.test(f.type||"");
if(!lourd)return f;
note=msg("Préparation de la vidéo pour un montage fluide…");
var FS=pl.Filesystem,VE=pl.VideoEditor,name="tp_"+Date.now()+".mp4",CH=3*1048576,first=true;
for(var o=0;o<f.size;o+=CH){var d=await b64(f.slice(o,o+CH));
if(first){await FS.writeFile({path:name,directory:"CACHE",data:d});first=false}
else await FS.appendFile({path:name,directory:"CACHE",data:d})}
var u=await FS.getUri({path:name,directory:"CACHE"});
var res=await VE.edit({path:u.uri,transcode:{width:720,height:720,keepAspectRatio:true,fps:30}});
var p=res&&res.file&&res.file.path;if(!p)throw new Error("sortie");
var r=await fetch(window.Capacitor.convertFileSrc(p.indexOf("file://")===0?p:"file://"+p));
if(!r.ok)throw new Error("lecture");
var b=await r.blob();
try{await FS.deleteFile({path:name,directory:"CACHE"})}catch(e){}
if(!b||b.size<1000)throw new Error("vide");
var g=new File([b],"montage-"+Date.now()+".mp4",{type:"video/mp4"});
g.__prep=1;if(f.__snap)g.__snap=f.__snap;
return g}
catch(e){return f}
finally{if(note)note.remove()}};
})();
