(function(){
var st=document.createElement("style");
st.textContent="#tlocB{display:none!important}";
document.head.appendChild(st);
function sendPos(){
  var t=document.getElementById("txt");if(!t)return;
  try{toast("Localisation en cours…")}catch(e){}
  window.TooleLoc.get().then(function(p){
    t.value="📍 Ma position : https://www.google.com/maps?q="+p.lat.toFixed(5)+","+p.lng.toFixed(5);
    if(typeof send==="function")send();
  }).catch(function(){try{toast("Active la localisation pour envoyer ta position")}catch(e){}});
}
function scan(){
  var all=document.querySelectorAll("button,div,li,a,span,p,b");
  for(var i=0;i<all.length;i++){
    var e=all[i];
    if(e.children.length||e.textContent.trim()!=="Fichier")continue;
    var r=e.getBoundingClientRect();if(r.width===0)continue;
    var row=e;
    while(row.parentElement&&row.parentElement!==document.body&&row.parentElement.children.length<3)row=row.parentElement;
    var par=row.parentElement;
    if(!par||par===document.body||par.querySelector("[data-tpos]"))continue;
    var c=row.cloneNode(true);
    [].slice.call(c.attributes).forEach(function(a){if(a.name!=="class"&&a.name!=="style")c.removeAttribute(a.name)});
    [].slice.call(c.querySelectorAll("*")).forEach(function(x){[].slice.call(x.attributes).forEach(function(a){if(a.name!=="class"&&a.name!=="style")x.removeAttribute(a.name)})});
    c.setAttribute("data-tpos","1");
    [].slice.call(c.querySelectorAll("svg,img")).forEach(function(s){var sp=document.createElement("span");sp.textContent="📍";sp.style.fontSize="26px";s.replaceWith(sp)});
    var w=document.createTreeWalker(c,NodeFilter.SHOW_TEXT),tn,done=false;
    while(tn=w.nextNode()){
      var v=tn.nodeValue.trim();if(!v)continue;
      if(v==="Fichier")tn.nodeValue="Position";else if(!done){tn.nodeValue="📍";done=true}
    }
    c.addEventListener("click",function(ev){
      ev.preventDefault();ev.stopPropagation();ev.stopImmediatePropagation();
      try{closeSheet()}catch(x){}
      var o=c;while(o&&o!==document.body&&getComputedStyle(o).position!=="fixed")o=o.parentElement;
      if(o&&o!==document.body)o.remove();
      sendPos();
    },true);
    row.after(c);
  }
}
setInterval(function(){try{scan()}catch(e){}},400);
})();
