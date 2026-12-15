(function(){
function col(){return (getComputedStyle(document.documentElement).getPropertyValue("--main")||"").trim()||"#0a6cff"}
function badge(){var c=col();return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 38" width="38" height="38" style="display:block"><defs><linearGradient id="tng" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+c+'"/><stop offset="1" stop-color="'+c+'" stop-opacity=".72"/></linearGradient></defs><rect width="38" height="38" rx="12" fill="url(#tng)"/><path fill="#fff" d="M18 8l2.4 6.6L27 17l-6.6 2.4L18 26l-2.4-6.6L9 17l6.6-2.4z"/><path fill="#fff" fill-opacity=".9" d="M28 22l1 2.8 2.8 1-2.8 1L28 30l-1-3.2-2.8-1 2.8-1z"/></svg>'}
function nouv(){return;
  var w=innerWidth,h=innerHeight;
  var e=document.elementFromPoint(w*0.6,h*0.094);
  if(!e||e===document.body||e===document.documentElement)return;
  if(e.closest&&e.closest("[data-tn-wrap]"))return;
  while(e.parentElement&&e.parentElement!==document.body){
    var pr=e.parentElement.getBoundingClientRect();
    if(pr.width>w*0.2||pr.height>h*0.08||(e.parentElement.textContent||"").trim())break;
    e=e.parentElement;
  }
  var r=e.getBoundingClientRect();
  if(r.width<10||r.width>w*0.2||(e.textContent||"").trim())return;
  var sp=document.createElement("span");
  sp.setAttribute("data-tn-wrap","1");
  sp.style.cssText="width:38px;height:38px;flex:none;display:flex;align-items:center;justify-content:center;background:none;border:0;padding:0;box-shadow:none;filter:none;animation:none";
  sp.innerHTML=badge();
  var cs=getComputedStyle(e);
  if(/^(IMG|CANVAS|SVG|VIDEO)$/i.test(e.tagName)){
    if(e.parentElement&&getComputedStyle(e.parentElement).display!=="none"){e.style.display="none";e.parentElement.insertBefore(sp,e)}
  }else{
    [].forEach.call(e.children,function(k){k.style.display="none"});
    e.style.cssText+=";background:none;border:0;box-shadow:none;filter:none;animation:none";
    e.appendChild(sp);
  }
}
function rep(){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),t,p=null;
  while(t=w.nextNode()){if(/Aide-nous à améliorer/.test(t.nodeValue)){p=t.parentElement;break}}
  if(!p)return;
  var card=p.parentElement;while(card&&!card.querySelector("button")&&card!==document.body)card=card.parentElement;
  if(!card||card.getAttribute("data-tpro"))return;
  card.setAttribute("data-tpro","1");
  var c=col();
  card.style.cssText+=";background:#fff;border:1px solid #dbe6f7;border-radius:16px;padding:16px;box-shadow:0 2px 10px rgba(16,40,90,.07)";
  p.style.cssText+=";font-size:17px;font-weight:800;color:#0b1f3a";
  if(p.nextElementSibling)p.nextElementSibling.style.cssText+=";font-size:14px;color:#5b6b82;line-height:1.4;margin:4px 0 6px";
  [].forEach.call(card.querySelectorAll("button"),function(b,i){
    var tw=document.createTreeWalker(b,NodeFilter.SHOW_TEXT),x;
    while(x=tw.nextNode()){if(x.nodeValue.trim()){x.nodeValue=x.nodeValue.replace(/^[^A-Za-zÀ-ÿ0-9]+/,"");break}}
    var prim=i===0;
    b.style.cssText+=";width:100%;height:48px;border-radius:12px;margin-top:10px;font-size:15px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;"+(prim?"background:"+c+";color:#fff;border:0":"background:#fff;color:"+c+";border:1.5px solid "+c);
  });
}
function run(){try{nouv();rep()}catch(e){}}
setInterval(run,700);run();
})();

/* v3 : remplace le losange en scannant l'en-tête */
(function(){
var st=document.createElement("style");
st.textContent=".tn-hide,.tn-hide::before,.tn-hide::after{background:none!important;background-image:none!important;content:none!important;box-shadow:none!important;filter:none!important;animation:none!important;border:0!important}.tn-hide>*{display:none!important}img.tn-hide,svg.tn-hide,canvas.tn-hide{display:none!important}";
document.head.appendChild(st);
function col(){return (getComputedStyle(document.documentElement).getPropertyValue("--main")||"").trim()||"#0a6cff"}
function badge(){var c=col();return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38 38" width="34" height="34" style="display:block"><rect width="38" height="38" rx="12" fill="'+c+'"/><path fill="#fff" d="M18 8l2.4 6.6L27 17l-6.6 2.4L18 26l-2.4-6.6L9 17l6.6-2.4z"/><path fill="#fff" fill-opacity=".9" d="M28 22l1 2.8 2.8 1-2.8 1L28 30l-1-3.2-2.8-1 2.8-1z"/></svg>'}
function go(){return;
  var hdr=document.querySelector("#scrList .hdr");if(!hdr)return;
  if(hdr.querySelector("[data-tn3]"))return;
  var W=innerWidth,hr=hdr.getBoundingClientRect();if(hr.width<50)return;
  var all=hdr.querySelectorAll("*"),pick=null;
  for(var i=0;i<all.length;i++){
    var e=all[i];if(e.tagName==="BUTTON"&&/search|rech|menu|plus/i.test((e.getAttribute("aria-label")||"")))continue;
    var r=e.getBoundingClientRect(),cx=(r.left+r.width/2)/W;
    if(r.width<18||r.width>W*0.2||r.height<18)continue;
    if(cx<0.5||cx>0.7)continue;
    if((e.textContent||"").trim())continue;
    pick=e;break;
  }
  if(!pick)return;
  pick.classList.add("tn-hide");
  var sp=document.createElement("span");sp.setAttribute("data-tn3","1");
  sp.style.cssText="width:36px;height:36px;flex:none;display:flex;align-items:center;justify-content:center";
  sp.innerHTML=badge();
  pick.parentNode.insertBefore(sp,pick);
}
setInterval(function(){try{go()}catch(e){}},700);
})();
