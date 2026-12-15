(function(){
var s=document.createElement('style');s.id='stkClair';
s.textContent=[
'.zo-home{gap:12px!important}',
'.zo-b{background:rgba(255,255,255,.9)!important;color:#0a2a66;border:1px solid hsl(var(--h,200),70%,88%);border-radius:20px;padding:14px 6px 12px;box-shadow:0 8px 20px hsla(var(--h,200),80%,45%,.14)}',
'.zo-b i{width:52px;height:52px;border-radius:16px;display:flex;align-items:center;justify-content:center;font-size:28px;background:linear-gradient(135deg,hsl(var(--h,200),85%,93%),hsl(calc(var(--h,200) + 28),85%,86%));box-shadow:inset 0 0 0 1px hsla(var(--h,200),70%,50%,.2)}',
'.zo-b b{color:#0a2a66;font-size:12.5px}',
'.zo-b span{color:hsl(var(--h,200),70%,34%);background:hsl(var(--h,200),90%,95%);padding:2px 9px;border-radius:10px;font-weight:700;opacity:1}',
'.zo-bar button{background:linear-gradient(135deg,#1565FF,#00b4d8);box-shadow:0 6px 14px rgba(0,180,216,.3)}',
'.zo-bar b{color:#0a2a66}'
].join('');
document.head.appendChild(s);
})();
(function(){
function mark(){document.querySelectorAll('.zo-b:not([data-h])').forEach(function(b){
var m=/hsl\((\d+)/.exec(b.getAttribute('style')||'');
b.setAttribute('data-h','1');b.style.setProperty('--h',m?m[1]:'200')})}
new MutationObserver(mark).observe(document.body,{childList:true,subtree:true});
mark();
})();
