(function(){"use strict";if(window.__tvl)return;window.__tvl=1;
var si=window.setInterval;
window.setInterval=function(f,t){var a=[].slice.call(arguments,2);
if(typeof f!=="function"||!(t<5000))return si.apply(window,arguments);
return si.call(window,function(){if(document.hidden)return;f.apply(this,a)},t)};
document.addEventListener("visibilitychange",function(){if(document.hidden){try{document.querySelectorAll("video").forEach(function(v){try{v.pause()}catch(e){}})}catch(e){}}});
})();
