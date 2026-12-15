(function(){
function msg(t){try{toast(t)}catch(e){alert(t)}}
async function save(url){
  try{
    msg("Téléchargement…");
    var r=await fetch(url),b=await r.blob(),ext=(b.type.split("/")[1]||"jpg").replace("jpeg","jpg");
    var name="TOOLE_"+Date.now()+"."+ext;
    var FS=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.Filesystem;
    if(FS){
      var d=await new Promise(function(ok,ko){var fr=new FileReader();fr.onload=function(){ok(String(fr.result).split(",")[1])};fr.onerror=ko;fr.readAsDataURL(b)});
      await FS.writeFile({path:"TOOLE/"+name,data:d,directory:"DOCUMENTS",recursive:true});
      msg("Photo enregistrée dans Documents/TOOLE");return;
    }
    var file=new File([b],name,{type:b.type});
    if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file]});return}
    var a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();msg("Photo téléchargée");
  }catch(e){msg("Téléchargement impossible")}
}
function scan(){
  document.querySelectorAll('[class*="dc-"] img,[id*="dc"] img,[class*="nv"] img,[id*="nv"] img').forEach(function(im){
    if(im.dataset.tdl||im.closest("#scrChat,#scrGroup,.hdr"))return;
    var r=im.getBoundingClientRect();if(r.width<150||r.height<100||!im.src||im.src.indexOf("data:")===0)return;
    im.dataset.tdl="1";var p=im.parentElement;
    if(getComputedStyle(p).position==="static")p.style.position="relative";
    var b=document.createElement("button");b.type="button";b.textContent="⬇";b.setAttribute("aria-label","Télécharger");
    b.style.cssText="position:absolute;right:10px;bottom:10px;z-index:5;width:42px;height:42px;border-radius:50%;border:0;background:rgba(10,30,70,.72);color:#fff;font-size:20px;display:flex;align-items:center;justify-content:center";
    b.onclick=function(e){e.preventDefault();e.stopPropagation();save(im.currentSrc||im.src)};
    p.appendChild(b);
  });
}
setInterval(function(){try{scan()}catch(e){}},900);
})();
