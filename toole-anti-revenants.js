(function(){"use strict";if(window.__tar)return;window.__tar=1;
function J(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}}
function uid(){try{return JSON.parse(localStorage.getItem("toole_session")).user.id}catch(e){return null}}
function dead(){var u=uid(),s={};if(!u)return s;
Object.keys(J("tdc_"+u,"{}")).forEach(function(i){s[i]=1});
var h=J("toole_hidden","[]");if(Array.isArray(h))h.forEach(function(i){s[i]=1});return s}
function names(){var u=uid(),n={},d=dead();if(!u)return n;
[J("tdn_"+u,"{}"),J("toole_hidden_names","{}")].forEach(function(m){Object.keys(m).forEach(function(i){if(d[i]&&m[i])n[m[i]]=1})});return n}
function cleanCache(){try{var u=uid();if(!u)return;var d=dead(),k="home:"+u,l=J(k,"[]");
if(!Array.isArray(l))return;var c=l.filter(function(x){return !(x&&x.id!=null&&d[String(x.id)])});
if(c.length!==l.length)localStorage.setItem(k,JSON.stringify(c))}catch(e){}}
cleanCache();
var st=document.createElement("style");st.id="tarS";
st.textContent="#recent{opacity:0!important}";
(document.head||document.documentElement).appendChild(st);
var done=0,qt=0;
var st2=document.createElement("style");st2.textContent="#recent{transition:opacity .2s ease}";
(document.head||document.documentElement).appendChild(st2);
function reveal(){if(done)return;done=1;clearTimeout(qt);var s=document.getElementById("tarS");if(s)s.remove()}
function sweep(){try{var n=names();if(!Object.keys(n).length)return;
document.querySelectorAll("#recent .row").forEach(function(r){var t=((r.querySelector(".rn")||{}).textContent||"");if(n[t])r.remove()})}catch(e){}}
function start(){
try{new MutationObserver(function(){sweep();if(!done){clearTimeout(qt);if(document.querySelector("#recent .row")||document.querySelector("#recent .sx-s"))qt=setTimeout(reveal,260)}}).observe(document.documentElement,{childList:true,subtree:true})}catch(e){reveal()}
sweep()}
start();
setTimeout(reveal,2000);
var raw=Storage.prototype.setItem;
Storage.prototype.setItem=function(k,v){var r=raw.apply(this,arguments);
if(this===localStorage&&(k==="toole_hidden"||String(k).indexOf("tdc_")===0))cleanCache();return r};
})();
