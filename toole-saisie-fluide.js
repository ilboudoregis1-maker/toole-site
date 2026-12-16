(function(){"use strict";if(window.__tsf)return;window.__tsf=1;
var D=document,st=D.createElement("style");
st.textContent=":is(#scrChat,#scrGroup) .bar .tsta{font-size:17px!important;line-height:1.45!important;letter-spacing:.1px;padding:12px 16px!important;caret-color:#2563eb;-webkit-text-size-adjust:100%;-webkit-font-smoothing:antialiased}:is(#scrChat,#scrGroup) .bar .tsta::placeholder{opacity:.65}";
D.head.appendChild(st);
var dsc=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value");
function lang(){try{return localStorage.getItem("toole_lang")==="en"?"en":"fr"}catch(e){return "fr"}}
function fix(ta){if(!ta||ta.__tsf)return;var inp=ta.nextElementSibling;if(!inp||inp.tagName!=="INPUT"||!inp._ta)return;ta.__tsf=1;
ta.removeAttribute("autocomplete");ta.setAttribute("spellcheck","true");ta.setAttribute("autocorrect","on");ta.setAttribute("autocapitalize","sentences");ta.setAttribute("lang",lang());ta.setAttribute("inputmode","text");
var raf=0;function grow(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;ta.style.height="auto";ta.style.height=Math.min(ta.scrollHeight,140)+"px"})}
ta.oninput=function(){dsc.set.call(inp,ta.value);grow();inp.dispatchEvent(new Event("input",{bubbles:true}))};
Object.defineProperty(inp,"value",{configurable:true,get:function(){return dsc.get.call(inp)},set:function(v){v=v==null?"":String(v);dsc.set.call(inp,v);if(ta.value!==v)ta.value=v;grow()}})}
function scan(){D.querySelectorAll("#scrChat .tsta,#scrGroup .tsta").forEach(fix)}
var q=0;new MutationObserver(function(){if(q)return;q=1;requestAnimationFrame(function(){q=0;scan()})}).observe(D.body,{childList:true,subtree:true});
D.addEventListener("focusin",function(e){var t=e.target;if(t&&t.classList&&t.classList.contains("tsta"))fix(t)},true);
scan();
})();
