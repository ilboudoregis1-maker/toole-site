(function(){"use strict";var D=document;
function en(){try{return localStorage.getItem('toole_lang')==='en'}catch(e){return false}}
function svg(p){return '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>'}
var st=D.createElement('style');
st.textContent=`#nvx .ch .lg,#nvx .sg .cv{background:#fff!important;color:#2bb3ff!important;border:1.5px solid #bfe6ff;display:grid;place-items:center;font-weight:900;letter-spacing:-.5px}
#nvx .ch .lg{font-size:15px}#nvx .sg .cv{font-size:19px}
.tcz-hide #tzCam{visibility:hidden!important}
#tcz{position:fixed;inset:0;z-index:2147483000;background:rgba(10,42,102,.45);display:flex;align-items:flex-end}`;
st.textContent+=`#tcz .sh{width:100%;background:#fff;border-radius:26px 26px 0 0;padding:14px 18px calc(env(safe-area-inset-bottom,0px) + 22px);animation:tczup .22s ease-out}
@keyframes tczup{from{transform:translateY(100%)}to{transform:none}}
#tcz .gr{width:42px;height:5px;border-radius:3px;background:#d5e3f5;margin:0 auto 14px}
#tcz h3{margin:0 0 12px;font:800 18px sans-serif;color:#0a2a66;text-align:center}
#tcz .op{width:100%;display:flex;align-items:center;gap:14px;border:1px solid #d9eaff;background:#f4f9ff;border-radius:18px;padding:14px;margin-bottom:10px;text-align:left;font:800 16px sans-serif;color:#0a2a66}
#tcz .ic{flex:none;width:46px;height:46px;border-radius:14px;display:grid;place-items:center;background:linear-gradient(135deg,#00c2e0,#2f6fe0);color:#fff}
#tcz small{display:block;font:500 13px sans-serif;color:#5b7299;margin-top:2px}
#tcz .cn{width:100%;border:0;background:none;padding:10px;font:700 15px sans-serif;color:#5b7299}`;
D.head.appendChild(st);
function close(){var o=D.getElementById('tcz');if(o)o.remove()}
function go(btn,m){close();var g=m==='gal',h=D.documentElement;
if(g)h.classList.add('tcz-hide');btn.click();
if(!g)return;var n=0,iv=setInterval(function(){var b=D.querySelector('#tzCam .bot .sd');
if(b){clearInterval(iv);b.click();setTimeout(function(){h.classList.remove('tcz-hide')},500)}
else if(++n>40){clearInterval(iv);h.classList.remove('tcz-hide')}},50)}
function sheet(btn){close();var o=D.createElement('div');o.id='tcz';
var cam=svg('<rect x="2" y="6" width="14" height="12" rx="3"/><path d="M16 10l6-3v10l-6-3z"/>');
var gal=svg('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>');
var E=en();
o.innerHTML='<div class="sh"><div class="gr"></div><h3>'+(E?'New video':'Nouvelle vidéo')+'</h3>'
+'<button class="op" data-m="cam"><span class="ic">'+cam+'</span><span>'+(E?'Film a video':'Filmer une vidéo')+'<small>'+(E?'Open the camera':'Ouvrir la caméra')+'</small></span></button>'
+'<button class="op" data-m="gal"><span class="ic">'+gal+'</span><span>'+(E?'Import':'Importer')+'<small>'+(E?'From your gallery':'Depuis ta galerie')+'</small></span></button>'
+'<button class="cn">'+(E?'Cancel':'Annuler')+'</button></div>';
o.onclick=function(e){var b=e.target.closest('.op');if(b){go(btn,b.dataset.m);return}
if(e.target===o||e.target.closest('.cn'))close()};D.body.appendChild(o)}
window.addEventListener('click',function(e){if(!e.isTrusted)return;
var b=e.target&&e.target.closest&&e.target.closest('#tvFeed .tvp');if(!b)return;
e.preventDefault();e.stopImmediatePropagation();sheet(b)},true);
var GI=svg('<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-5-5L5 21"/>');
var TI=svg('<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>');
function fixCam(){var c=D.getElementById('tzCam');if(!c)return;
[].forEach.call(c.querySelectorAll('.bot .sd i'),function(i){var t=i.textContent;
if(t.indexOf('🖼')>-1)i.innerHTML=GI;else if(t.indexOf('⏱')>-1)i.innerHTML=TI})}
new MutationObserver(fixCam).observe(D.body,{childList:true});
})();
