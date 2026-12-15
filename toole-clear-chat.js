(function(){"use strict";if(window.__tcl)return;window.__tcl=1;
function J(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}}
function uid(){try{return JSON.parse(localStorage.getItem("toole_session")).user.id}catch(e){return null}}
function KC(){return "tcl_"+uid()}
function sync(){try{var u=uid();if(!u)return;var o=J("tdc_"+u,"{}"),c=J(KC(),"{}"),ch=0;
Object.keys(o).forEach(function(i){if(!c[i]||o[i]>c[i]){c[i]=o[i];ch=1}});
if(ch)localStorage.setItem(KC(),JSON.stringify(c))}catch(e){}}
var dw=0,aw=0;
function wrapDel(){var f=window.__tdelChat;if(typeof f!=="function"||f.__tcl)return;
var w=function(){var r=f.apply(this,arguments);sync();return r};w.__tcl=1;window.__tdelChat=w;dw=1}
function wrapApi(){var a=window.api;if(aw||typeof a!=="function")return;aw=1;
var w=function(p,o){var r=a.apply(this,arguments),s=String(p);
if(s.indexOf("/rest/v1/messages")!==0||(o&&o.method&&o.method!=="GET"))return r;
return Promise.resolve(r).then(function(rows){if(!Array.isArray(rows))return rows;
var c=J(KC(),"{}");if(!Object.keys(c).length)return rows;var me=uid();
return rows.filter(function(m){if(!m||!m.created_at)return true;
var other=m.sender===me?m.receiver:(m.receiver===me?m.sender:null);if(!other)return true;
var t=c[other];return !(t&&m.created_at<=t)})})};
try{Object.keys(a).forEach(function(k){w[k]=a[k]})}catch(e){}
window.api=w}
sync();var n=0,iv=setInterval(function(){n++;wrapDel();wrapApi();sync();if((dw&&aw)||n>60)clearInterval(iv)},250);
})();
