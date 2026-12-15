(function(){
if(window.__tperf)return;window.__tperf=1;
var si=window.setInterval;
window.setInterval=function(fn,ms){
  if(typeof fn!=="function"||!(ms<1000))return si.apply(window,arguments);
  var src="";try{src=Function.prototype.toString.call(fn)}catch(e){}
  if(/wrapUp|E1\.|crypto\.subtle/.test(src))return si.apply(window,arguments);
  var a=[].slice.call(arguments,2),d=Math.max(ms||0,500);
  return si(function(){if(document.hidden)return;fn.apply(this,a)},d);
};
var MO=window.MutationObserver;if(!MO)return;
function P(cb){
  var q=[],t=0,o;
  o=new MO(function(recs){
    for(var i=0;i<recs.length;i++)q.push(recs[i]);
    if(q.length>600)q.splice(0,q.length-600);
    if(t)return;
    t=requestAnimationFrame(function(){
      t=0;var r=q;q=[];
      if(r.length){try{cb.call(o,r,o)}catch(e){console.error(e)}}
    });
  });
  return o;
}
P.prototype=MO.prototype;
window.MutationObserver=P;
})();
