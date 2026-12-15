/* TÕÕLé ID — section dans l'écran du profil (pas de bouton flottant). */
(function(){
  var cache=null;
  function place(pr,sec){
    var av=pr.querySelector('img,.av,[class*="avatar"],[id*="avatar"],[id^="av"]'),top=av;
    while(top&&top.parentElement!==pr)top=top.parentElement;
    if(top&&top.parentElement===pr){pr.insertBefore(sec,top.nextSibling);return}
    var f=pr.firstElementChild;
    if(f&&f.nextSibling){pr.insertBefore(sec,f.nextSibling)}else pr.appendChild(sec)}
  function make(){
    var s=document.createElement('div');s.id='tiSec';
    s.style.cssText='margin:14px 16px;padding:16px;border-radius:20px;background:linear-gradient(135deg,#1565FF,#0b2a8a);color:#fff;display:flex;align-items:center;gap:14px;box-shadow:0 8px 22px rgba(21,101,255,.3);cursor:pointer;font-family:sans-serif;text-align:left';
    s.innerHTML='<div class="tq" style="width:82px;height:82px;background:#fff;border-radius:14px;padding:6px;flex:none;box-sizing:border-box"></div>'+
      '<div style="flex:1;min-width:0"><div style="font-weight:800;font-size:18px;letter-spacing:.5px">TÕÕLé ID</div>'+
      '<div style="opacity:.85;font-size:13px;margin-top:2px">Mon identité, un scan suffit</div>'+
      '<div class="tn" style="margin-top:9px;display:inline-block;padding:4px 9px;border-radius:9px;background:rgba(255,255,255,.18);font-family:monospace;font-size:12px">Chargement…</div></div>'+
      '<div style="font-size:28px;opacity:.9;line-height:1">›</div>';
    s.onclick=function(){TooleID.open()};
    (cache?Promise.resolve(cache):TooleID.myId()).then(function(id){
      if(!id)return;cache=id;
      s.querySelector('.tn').textContent=id.id_number;
      var q=s.querySelector('.tq');q.innerHTML=TooleID.qrSvg(id.public_token);
      var v=q.querySelector('svg');if(v){v.removeAttribute('width');v.removeAttribute('height');v.style.cssText='width:100%;height:100%;display:block'}
    }).catch(function(){s.querySelector('.tn').textContent='Indisponible'});
    return s}
  setInterval(function(){
    var pr=document.getElementById('scrProfil');
    if(!pr||pr.offsetHeight===0||getComputedStyle(pr).display==='none')return;
    if(!window.TooleID||typeof api!=='function'||typeof me!=='function')return;
    if(document.getElementById('tiSec')&&pr.contains(document.getElementById('tiSec')))return;
    var old=document.getElementById('tiSec');if(old)old.remove();
    place(pr,make())
  },700);
})();
