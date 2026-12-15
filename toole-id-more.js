/* TÕÕLé ID v4 — écran moderne, confidentialité, carte à imprimer soi-même (PDF).
   Charger après toole-id.js. Remplace TooleID.open. N'utilise ni alert() ni confirm() (illisibles dans l'app). */
(function(){
  var SITE='https://ilboudoregis1-maker.github.io/toole-officiel/';
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
  function J(o){return JSON.stringify(o)}
  function real(n){return n&&!/^(joueur|player|utilisateur)$/i.test(String(n).trim())?n:null}
  var IC={
   share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.6" y1="13.5" x2="15.4" y2="17.5"/><line x1="15.4" y1="6.5" x2="8.6" y2="10.5"/>',
   scan:'<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/>',
   card:'<rect x="2" y="5" width="20" height="14" rx="3"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.6 1.7-2.3 3-2.3s2.4.7 3 2.3M14 10h5M14 14h4"/>',
   edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
   refresh:'<polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"/>',
   chev:'<polyline points="9 18 15 12 9 6"/>',
   eye:'<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
   shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/>',
   user:'<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
   job:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
   doc:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
   phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
   mail:'<path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"/><polyline points="22 6 12 13 2 6"/>',
   globe:'<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
   pin:'<path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
   camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>'};
  function ico(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[n]+'</svg>'}
  function cap(){return window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform()}
  function plug(n){var C=window.Capacitor;if(!C)return null;if(C.Plugins&&C.Plugins[n])return C.Plugins[n];try{return C.registerPlugin?C.registerPlugin(n):null}catch(e){return null}}

  // ---------- Style
  if(!document.getElementById('tid-css')){var st=document.createElement('style');st.id='tid-css';st.textContent=
   '.tid-scr{position:fixed;inset:0;z-index:99999;background:#f2f6ff;overflow:auto;font-family:system-ui,-apple-system,Roboto,sans-serif;color:#0a2a66;padding:calc(env(safe-area-inset-top,0px) + 16px) 16px 110px;box-sizing:border-box}'+
   '.tid-scr *{box-sizing:border-box}.tid-scr button,.tid-scr input,.tid-scr textarea{all:unset;box-sizing:border-box}'+
   '.tid-top{display:flex;align-items:center;gap:12px;margin-bottom:16px}'+
   '.tid-scr .tid-back{width:44px;height:44px;flex:none;border-radius:50%;background:#fff;box-shadow:0 2px 8px rgba(10,42,102,.12);display:flex;align-items:center;justify-content:center;cursor:pointer}'+
   '.tid-h{margin:0;font-size:21px;font-weight:800;color:#0a2a66}'+
   '.tid-card{position:relative;overflow:hidden;border-radius:28px;padding:22px 20px;background:linear-gradient(145deg,#2a7bff,#1250d8 45%,#0a2a8a);color:#fff;box-shadow:0 18px 38px rgba(21,101,255,.4);text-align:center}'+
   '.tid-card:before{content:"";position:absolute;right:-70px;top:-70px;width:220px;height:220px;border-radius:50%;background:rgba(255,255,255,.12)}'+
   '.tid-card:after{content:"";position:absolute;left:-60px;bottom:-80px;width:200px;height:200px;border-radius:50%;background:rgba(255,255,255,.08)}'+
   '.tid-card>*{position:relative;z-index:1}'+
   '.tid-chip svg{width:14px;height:14px;vertical-align:-2px;margin-right:5px}'+
   '.tid-ic{width:54px;height:54px;border-radius:18px;background:linear-gradient(135deg,#2a7bff,#0b2a8a);color:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 9px;box-shadow:0 8px 16px rgba(21,101,255,.35)}.tid-ic svg{width:26px;height:26px}'+
   '.tid-rl{display:flex;align-items:center;gap:12px}.tid-ri{width:40px;height:40px;border-radius:13px;background:#eaf1ff;color:#1565FF;display:flex;align-items:center;justify-content:center;flex:none}.tid-ri svg{width:21px;height:21px}'+
   '.tid-row.d .tid-ri{background:#ffe9e7;color:#c4281c}.tid-cv{color:#9fb0cf;display:flex}.tid-cv svg{width:20px;height:20px}'+
   '@keyframes tidUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}'+
   '.tid-scr .bd>*{animation:tidUp .45s both}.tid-scr .bd>*:nth-child(2){animation-delay:.07s}.tid-scr .bd>*:nth-child(3){animation-delay:.14s}.tid-scr .bd>*:nth-child(4){animation-delay:.21s}.tid-scr .bd>*:nth-child(5){animation-delay:.28s}'+
   '.tid-tile:active,.tid-row:active{transform:scale(.97)}'+
   '.tid-qr{width:min(240px,70vw);margin:14px auto;padding:12px;background:#fff;border-radius:22px;box-shadow:0 0 0 6px rgba(255,255,255,.2),0 14px 30px rgba(0,0,0,.28)}.tid-qr svg{width:100%;height:auto;display:block}'+
   '.tid-chip{display:inline-block;padding:4px 12px;border-radius:20px;background:rgba(255,255,255,.2);font-size:12px;font-weight:700;letter-spacing:.5px}'+
   '.tid-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:16px 0}'+
   '.tid-tile{background:#fff;border-radius:18px;padding:14px 4px;text-align:center;font-size:13px;font-weight:700;box-shadow:0 2px 10px rgba(10,42,102,.08);cursor:pointer}'+
   ''+
   '.tid-row{display:flex;align-items:center;justify-content:space-between;background:#fff;border-radius:16px;padding:16px;margin:10px 0;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 2px 10px rgba(10,42,102,.06)}'+
   '.tid-row.d{color:#c4281c}'+
   '.tid-grp{background:#fff;border-radius:18px;padding:4px 16px;margin:10px 0 18px;box-shadow:0 2px 10px rgba(10,42,102,.06)}'+
   '.tid-sr{display:flex;align-items:center;justify-content:space-between;padding:14px 0;border-bottom:1px solid #eef3ff;font-size:15px;font-weight:600}.tid-sr:last-child{border:0}'+
   '.tid-sw{position:relative;width:48px;height:28px;flex:none}.tid-sw input{position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer;z-index:2}'+
   '.tid-sw span{position:absolute;inset:0;border-radius:20px;background:#cdd8ee;transition:.2s}.tid-sw span:after{content:"";position:absolute;left:3px;top:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.3)}'+
   '.tid-sw input:checked+span{background:#1565FF}.tid-sw input:checked+span:after{left:23px}'+
   '.tid-lb{font-size:13px;font-weight:700;color:#5b6b85;margin:12px 2px 6px;display:block}'+
   '.tid-scr .tid-in{display:block;width:100%;padding:13px 14px;border:1.5px solid #cfe0ff;border-radius:14px;background:#fff;font-size:15px;color:#0a2a66;min-height:48px;-webkit-user-select:text;user-select:text;font-family:inherit}'+
   '.tid-scr .tid-ta{min-height:84px;overflow:auto;white-space:pre-wrap}'+
   '.tid-scr .tid-btn{display:block;width:100%;text-align:center;padding:16px;border-radius:16px;background:#1565FF;color:#fff;font-weight:800;font-size:16px;cursor:pointer;box-shadow:0 8px 18px rgba(21,101,255,.3)}'+
   '.tid-bar{position:fixed;left:0;right:0;bottom:0;padding:12px 16px calc(env(safe-area-inset-bottom,0px) + 14px);background:linear-gradient(transparent,#f2f6ff 35%)}'+
   '.tid-chips{display:flex;gap:8px;margin:14px 0}.tid-chp{flex:1;text-align:center;padding:11px 4px;border-radius:14px;border:2px solid;font-weight:800;font-size:14px;background:#fff;cursor:pointer}'+
   '.tid-hint{color:#5b6b85;font-size:14px;line-height:1.45;margin:0 0 14px}'+
   '.tid-sec{background:#fff;border-radius:18px;padding:14px 16px 16px;margin:12px 0;box-shadow:0 2px 10px rgba(10,42,102,.06)}'+
   '.tid-sh{display:flex;align-items:center;justify-content:space-between;gap:10px}.tid-sh b{font-size:16px}.tid-sh small{display:block;color:#5b6b85;font-size:12px;font-weight:600;margin-top:2px}'+
   '.tid-li{display:flex;gap:8px;align-items:center;margin-top:10px}.tid-li .tid-in{flex:1;min-width:0}'+
   '.tid-scr .tid-tg{flex:none;width:96px;height:48px;line-height:48px;text-align:center;border-radius:14px;background:#eef3ff;color:#1565FF;font-weight:800;font-size:13px;cursor:pointer}'+
   '.tid-scr .tid-rm{flex:none;width:40px;height:48px;line-height:48px;text-align:center;color:#c4281c;font-size:20px;font-weight:800;cursor:pointer}'+
   '.tid-scr .tid-add{display:block;margin-top:12px;padding:12px;border:2px dashed #b7cdfb;border-radius:14px;text-align:center;color:#1565FF;font-weight:800;font-size:14px;cursor:pointer}'+
   '.tid-toast{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 90px);transform:translateX(-50%);max-width:88vw;background:#0a2a66;color:#fff;padding:13px 20px;border-radius:30px;font:600 14px system-ui,sans-serif;z-index:2147483000;box-shadow:0 8px 24px rgba(0,0,0,.3);text-align:center}'+
   '.tid-ov{position:fixed;inset:0;z-index:2147483000;background:rgba(10,20,50,.55);display:flex;align-items:center;justify-content:center;padding:24px}'+
   '.tid-dlg{background:#fff;border-radius:22px;padding:22px;max-width:360px;width:100%;color:#0a2a66;font-family:system-ui,sans-serif}'+
   '.tid-dlg p{margin:0 0 18px;font-size:16px;line-height:1.45;font-weight:600}.tid-dlg .r{display:flex;gap:10px}.tid-dlg button{all:unset;box-sizing:border-box;flex:1;text-align:center;padding:13px;border-radius:14px;font-weight:800;cursor:pointer}';
   document.head.appendChild(st)}

  function toast(m){var t=document.createElement('div');t.className='tid-toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},3200)}
  window.TooleIDToast=toast;
  function ask(m,ok){return new Promise(function(res){var o=document.createElement('div');o.className='tid-ov';
    o.innerHTML='<div class="tid-dlg"><p>'+esc(m)+'</p><div class="r"><button class="tid-n" style="background:#eef3ff;color:#0a2a66">Annuler</button><button class="tid-y" style="background:#c4281c;color:#fff">'+esc(ok||'OK')+'</button></div></div>';
    document.body.appendChild(o);o.querySelector('.tid-n').onclick=function(){o.remove();res(false)};o.querySelector('.tid-y').onclick=function(){o.remove();res(true)}})}
  function screen(title,body,bar){
    var ov=document.createElement('div');ov.className='tid-scr';
    ov.innerHTML='<div class="tid-top"><button class="tid-back"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a2a66" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><h2 class="tid-h">'+title+'</h2></div><div class="bd">'+body+'</div>'+(bar?'<div class="tid-bar">'+bar+'</div>':'');
    document.body.appendChild(ov);ov.querySelector('.tid-back').onclick=function(){ov.remove()};return ov}

  // ---------- Enregistrer / partager un fichier (le téléchargement direct ne marche pas dans l'app)
  function b64(blob){return new Promise(function(ok,ko){var r=new FileReader();r.onload=function(){ok(String(r.result).split(',')[1])};r.onerror=ko;r.readAsDataURL(blob)})}
  async function saveFile(blob,name){
    if(cap()){
      var FS=plug('Filesystem'),SH=plug('Share');if(!FS||!SH)throw new Error('plugin fichier indisponible');
      var w=await FS.writeFile({path:name,data:await b64(blob),directory:'CACHE'});
      await SH.share({title:name,url:w.uri,dialogTitle:'Enregistrer ou imprimer ma carte'});
    }else dlBlob(blob,name)}
  async function shareLink(u){
    try{
      if(cap()){var SH=plug('Share');if(!SH)throw new Error('partage indisponible');await SH.share({title:'Mon TÕÕLé ID',text:'Voici mon TÕÕLé ID',url:u,dialogTitle:'Partager mon TÕÕLé ID'})}
      else if(navigator.share){await navigator.share({title:'TÕÕLé ID',url:u})}
      else{await navigator.clipboard.writeText(u);toast('Lien copié')}
    }catch(e){if(!/cancel|abort|dismiss/i.test(String(e&&(e.message||e))))toast('Partage impossible : '+(e.message||e))}}

  // ---------- Carte physique (canvas 300 dpi : 1011 x 638 px = 85,6 x 54 mm)
  function img(src){return new Promise(function(ok,ko){var i=new Image();i.onload=function(){ok(i)};i.onerror=ko;i.src=src})}
  function shade(h,f){var n=parseInt(String(h).replace('#',''),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255,t=f<0?0:255,p=Math.abs(f);
    function m(c){return Math.round((t-c)*p+c)}return 'rgb('+m(r)+','+m(g)+','+m(b)+')'}
  async function drawCard(d,accent){
    var W=1011,H=638,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
    var acc=accent||'#1565FF',deep=shade(acc,-0.5);
    function rr(a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
    function wrap(t,px,py,mw,lh){var w=String(t||'').split(' '),l='';w.forEach(function(k){var n=l?l+' '+k:k;if(x.measureText(n).width>mw&&l){x.fillText(l,px,py);py+=lh;l=k}else l=n});if(l)x.fillText(l,px,py);return py+lh}
    function logo(cx,cy,s,col,al,dot,outline){
      x.save();x.globalAlpha=al;
      x.save();x.translate(cx,cy);x.rotate(-0.5);x.beginPath();x.ellipse(0,0,s*.62,s*.26,0,0,Math.PI*2);x.strokeStyle=col;x.lineWidth=s*.07;x.stroke();x.restore();
      var bw=s*.78,bh=s*.58,bx=cx-bw/2,by=cy-bh/2-s*.04;rr(bx,by,bw,bh,s*.2);
      if(outline){x.strokeStyle='#fff';x.lineWidth=s*.07;x.stroke()}
      x.fillStyle=col;x.fill();
      x.beginPath();x.moveTo(bx+bw*.24,by+bh-3);x.lineTo(bx+bw*.1,by+bh+s*.2);x.lineTo(bx+bw*.46,by+bh-3);x.closePath();
      if(outline){x.strokeStyle='#fff';x.lineWidth=s*.05;x.stroke()}x.fill();
      x.fillStyle=dot;for(var i=-1;i<=1;i++){x.beginPath();x.arc(cx+i*s*.19,by+bh/2,s*.065,0,Math.PI*2);x.fill()}
      x.restore()}
    function grad(x0,y0,x1,y1,c0,c1){var g=x.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,c0);g.addColorStop(1,c1);return g}
    // fond clair
    x.fillStyle=grad(0,0,W,H,'#ffffff','#e3ecff');x.fillRect(0,0,W,H);
    // grand logo en filigrane
    logo(W*.74,H*.52,430,acc,.13,'#fff',false);
    // vague haut-droite
    x.beginPath();x.moveTo(W*.55,0);x.bezierCurveTo(W*.60,H*.12,W*.66,H*.22,W*.78,H*.24);x.bezierCurveTo(W*.88,H*.255,W*.95,H*.24,W,H*.215);x.lineTo(W,0);x.closePath();
    x.fillStyle=grad(W*.55,0,W,H*.2,deep,acc);x.fill();
    x.beginPath();x.moveTo(W*.545,0);x.bezierCurveTo(W*.595,H*.125,W*.655,H*.225,W*.78,H*.25);x.bezierCurveTo(W*.88,H*.265,W*.95,H*.25,W,H*.225);
    x.strokeStyle=shade(acc,.45);x.lineWidth=6;x.stroke();
    // vague bas-gauche
    x.beginPath();x.moveTo(0,H*.88);x.bezierCurveTo(W*.05,H*.95,W*.16,H*.985,W*.30,H);x.lineTo(0,H);x.closePath();x.fillStyle=grad(0,H*.88,W*.30,H,acc,deep);x.fill();
    // vague bas-droite (bande claire puis zone sombre)
    x.beginPath();x.moveTo(W*.40,H);x.bezierCurveTo(W*.58,H*.93,W*.82,H*.80,W,H*.64);x.lineTo(W,H);x.closePath();x.fillStyle=grad(W*.4,H,W,H*.5,acc,shade(acc,.25));x.fill();
    x.beginPath();x.moveTo(W*.48,H);x.bezierCurveTo(W*.65,H*.96,W*.84,H*.86,W,H*.74);x.lineTo(W,H);x.closePath();x.fillStyle=grad(W*.5,H,W,H*.6,deep,shade(acc,-0.2));x.fill();
    // tour et arbre (silhouettes)
    x.fillStyle='rgba(6,20,80,.55)';x.beginPath();x.moveTo(W*.885,H*.93);x.lineTo(W*.898,H*.77);x.lineTo(W*.908,H*.77);x.lineTo(W*.922,H*.93);x.closePath();x.fill();
    x.fillRect(W*.891,H*.745,W*.024,H*.03);
    x.beginPath();x.arc(W*.80,H*.88,30,0,Math.PI*2);x.arc(W*.83,H*.87,24,0,Math.PI*2);x.fill();x.fillRect(W*.808,H*.88,10,H*.05);
    // drapeau
    var fw=112,fh=72,fx=W-fw-36,fy=H-fh-34;rr(fx,fy,fw,fh,10);x.save();x.clip();
    x.fillStyle='#e8312a';x.fillRect(fx,fy,fw,fh/2);x.fillStyle='#1f9b4d';x.fillRect(fx,fy+fh/2,fw,fh/2);
    x.fillStyle='#ffd21f';x.beginPath();for(var i=0;i<10;i++){var ang=-Math.PI/2+i*Math.PI/5,rad=i%2?9:22;(i?x.lineTo:x.moveTo).call(x,fx+fw/2+Math.cos(ang)*rad,fy+fh/2+Math.sin(ang)*rad)}x.closePath();x.fill();x.restore();
    // en-tête gauche : logo + nom + slogan
    logo(W*.105,H*.155,118,acc,1,'#fff',true);
    x.strokeStyle=deep;x.globalAlpha=.7;x.lineWidth=2;x.beginPath();x.moveTo(W*.195,H*.075);x.lineTo(W*.195,H*.235);x.stroke();x.globalAlpha=1;
    x.fillStyle=deep;x.font='bold 74px sans-serif';x.fillText('TÕÕLé',W*.215,H*.195);
    x.font='italic bold 19px sans-serif';x.fillText('La messagerie pensée pour le Burkina Faso',W*.215,H*.24);
    // en-tête droit : bouclier + TÕÕLé ID (aligné à droite)
    x.font='bold 40px sans-serif';var tw=x.measureText('TÕÕLé ID').width,tx=W-34-tw,sx=tx-34,sy=H*.105,ss=30;
    x.beginPath();x.moveTo(sx,sy-ss);x.bezierCurveTo(sx+ss*.3,sy-ss*.85,sx+ss*.7,sy-ss*.8,sx+ss*.8,sy-ss*.75);x.lineTo(sx+ss*.8,sy+ss*.05);
    x.bezierCurveTo(sx+ss*.8,sy+ss*.6,sx+ss*.35,sy+ss*.9,sx,sy+ss);x.bezierCurveTo(sx-ss*.35,sy+ss*.9,sx-ss*.8,sy+ss*.6,sx-ss*.8,sy+ss*.05);x.lineTo(sx-ss*.8,sy-ss*.75);
    x.bezierCurveTo(sx-ss*.7,sy-ss*.8,sx-ss*.3,sy-ss*.85,sx,sy-ss);x.closePath();x.fillStyle='#fff';x.fill();
    x.strokeStyle=deep;x.lineWidth=ss*.17;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(sx-ss*.38,sy+ss*.02);x.lineTo(sx-ss*.1,sy+ss*.32);x.lineTo(sx+ss*.42,sy-ss*.3);x.stroke();
    x.fillStyle='#fff';x.fillText('TÕÕLé ID',tx,H*.125);
    // QR avec coins
    var qx=70,qy=184,qs=270;
    x.save();x.shadowColor='rgba(10,42,102,.25)';x.shadowBlur=18;x.fillStyle='#fff';rr(qx,qy,qs,qs,26);x.fill();x.restore();
    var q=qrcode(0,'M');q.addData(SITE+'id.html?t='+d.token);q.make();var qi=await img(q.createDataURL(10,0));
    x.drawImage(qi,qx+18,qy+18,qs-36,qs-36);
    x.strokeStyle=acc;x.lineWidth=9;x.lineCap='round';var L=54,o=-8;
    [[qx+o,qy+o,1,1],[qx+qs-o,qy+o,-1,1],[qx+o,qy+qs-o,1,-1],[qx+qs-o,qy+qs-o,-1,-1]].forEach(function(k){x.beginPath();x.moveTo(k[0],k[1]+k[3]*L);x.lineTo(k[0],k[1]);x.lineTo(k[0]+k[2]*L,k[1]);x.stroke()});
    // slogan sous le QR
    x.fillStyle=deep;x.font='italic bold 34px sans-serif';x.fillText('Mon identité, un scan suffit.',70,H*.80);
    x.strokeStyle=deep;x.lineWidth=4;x.beginPath();x.moveTo(90,H*.83);x.quadraticCurveTo(190,H*.815,300,H*.823);x.stroke();
    // identité du porteur : la carte ne montre que le nom, le pseudo et le numéro (le détail est sur la fiche)
    var X=420,MW=W-X-70;
    function fit(t,mw){t=String(t||'');if(x.measureText(t).width<=mw)return t;while(t.length>1&&x.measureText(t+'…').width>mw)t=t.slice(0,-1);return t+'…'}
    function lines(t,mw,max){var w=String(t).split(/\s+/),o=[],l='';w.forEach(function(k){var n=l?l+' '+k:k;if(x.measureText(n).width>mw&&l){o.push(l);l=k}else l=n});if(l)o.push(l);if(o.length>max){o=o.slice(0,max);o[max-1]=fit(o[max-1]+'…',mw)}return o}
    var nm=d.name||d.pseudo||'';x.font='bold 48px sans-serif';var nl=lines(nm,MW,2);if(nl.length>1)x.font='bold 40px sans-serif';
    var lh=nl.length>1?44:0,y=nl.length>1?248:272;
    x.fillStyle=deep;nl.forEach(function(t,i){x.fillText(t,X,y+i*lh)});y+=lh;
    if(d.name&&d.pseudo){y+=46;x.fillStyle=acc;x.font='bold 30px sans-serif';x.fillText(fit('@'+d.pseudo,MW),X,y)}
    y+=40;x.fillStyle='#5b6b85';x.font='bold 21px monospace';x.fillText(fit(d.id_number||'',MW),X,y);
    y+=22;x.strokeStyle=acc;x.globalAlpha=.35;x.lineWidth=2;x.beginPath();x.moveTo(X,y);x.lineTo(X+MW,y);x.stroke();x.globalAlpha=1;
    x.fillStyle='#5b6b85';x.font='italic 21px sans-serif';lines('Scannez le QR code pour voir mes informations',MW,2).forEach(function(t,i){x.fillText(t,X,y+36+i*28)});
    return c}
  // PDF : plusieurs cartes par page A4 (2 x 5), recto seulement, traits de découpe
  function jpg(c){var b=atob(c.toDataURL('image/jpeg',0.95).split(',')[1]),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u}
  function pdfCards(canvases){
    var E=new TextEncoder(),parts=[],len=0,off={};
    function put(b){if(typeof b==='string')b=E.encode(b);parts.push(b);len+=b.length}
    var N=canvases.length,per=10,PG=Math.ceil(N/per),total=2+N+2*PG;
    var CW=242.64,CH=153.0,PW=595.28,PH=841.89,X0=(PW-2*CW)/2,Y0=(PH-5*CH)/2;
    put('%PDF-1.4\n');
    off[1]=len;put('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    var kids=[];for(var p=0;p<PG;p++)kids.push((3+N+2*p+1)+' 0 R');
    off[2]=len;put('2 0 obj\n<< /Type /Pages /Count '+PG+' /Kids ['+kids.join(' ')+'] >>\nendobj\n');
    canvases.forEach(function(c,i){var n=3+i,j=jpg(c);off[n]=len;
      put(n+' 0 obj\n<< /Type /XObject /Subtype /Image /Width '+c.width+' /Height '+c.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+j.length+' >>\nstream\n');put(j);put('\nendstream\nendobj\n')});
    for(var pg=0;pg<PG;pg++){var cn=3+N+2*pg,pn=cn+1,cs='',xo='';
      for(var k=0;k<per;k++){var idx=pg*per+k;if(idx>=N)break;var col=k%2,row=Math.floor(k/2),x=X0+col*CW,y=PH-Y0-(row+1)*CH;
        cs+='q '+CW+' 0 0 '+CH+' '+x.toFixed(2)+' '+y.toFixed(2)+' cm /Im'+(3+idx)+' Do Q\n0.6 G 0.4 w '+x.toFixed(2)+' '+y.toFixed(2)+' '+CW+' '+CH+' re S\n';xo+='/Im'+(3+idx)+' '+(3+idx)+' 0 R '}
      off[cn]=len;put(cn+' 0 obj\n<< /Length '+cs.length+' >>\nstream\n'+cs+'endstream\nendobj\n');
      off[pn]=len;put(pn+' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+PW+' '+PH+'] /Resources << /XObject << '+xo+'>> >> /Contents '+cn+' 0 R >>\nendobj\n')}
    var xr=len;put('xref\n0 '+(total+1)+'\n0000000000 65535 f \n');
    for(var n=1;n<=total;n++)put(String(off[n]).padStart(10,'0')+' 00000 n \n');
    put('trailer\n<< /Size '+(total+1)+' /Root 1 0 R >>\nstartxref\n'+xr+'\n%%EOF');
    return new Blob(parts,{type:'application/pdf'})}
  function dlBlob(b,name){var a=document.createElement('a');a.href=window.URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove()}
  function dl(c,name){c.toBlob(function(b){var a=document.createElement('a');a.href=window.URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove()},'image/png')}

  function arr(v,old){return Array.isArray(v)&&v.length?v:(old?[{l:'Mobile',v:old}]:[])}
  async function myVis(){return ((await api('/rest/v1/toole_id_visibility?select=*&user_id=eq.'+me()))||[])[0]||{}}
  async function myCardData(id){
    var p=((await api('/rest/v1/profiles?select=pseudo,name&id=eq.'+me()))||[])[0]||{},v=await myVis();
    return {id_number:id.id_number,token:id.public_token,pseudo:p.pseudo,name:v.show_name===false?null:(v.full_name||real(p.name))}}

  // ---------- Écrans
  // ---------- Mes informations (données réelles, plusieurs numéros / e-mails / liens)
  var PL=['Mobile','WhatsApp','Bureau','Autre'],LL=['Site web','Facebook','TikTok','Instagram','LinkedIn','YouTube','Autre'],EL=['Perso','Pro'];
  async function infos(){
    var v=await myVis(),p=((await api('/rest/v1/profiles?select=name&id=eq.'+me()))||[])[0]||{};
    var S={ph:arr(v.phones,v.phone).map(function(z){return{l:z.l,v:z.v}}),em:arr(v.emails,v.public_email).map(function(z){return{l:z.l&&z.l!=='Mobile'?z.l:'Perso',v:z.v}}),li:arr(v.link_list).map(function(z){return{l:z.l,v:z.v}})};
    var LIM={ph:5,em:3,li:6},OPT={ph:PL,em:EL,li:LL},DEF={ph:'Mobile',em:'Perso',li:'Site web'},PH={ph:'+226 70 00 00 00',em:'nom@exemple.com',li:'Adresse ou nom d\'utilisateur'};
    function sw(k,t,sub,ic){return '<div class="tid-sh"><div class="tid-rl"><span class="tid-ri">'+ico(ic)+'</span><div><b>'+t+'</b><small>'+sub+'</small></div></div><label class="tid-sw"><input type="checkbox" data-k="'+k+'" '+(v[k]?'checked':'')+'><span></span></label></div>'}
    var h='<p class="tid-hint">Écris uniquement des informations réelles. Elles s\'affichent sur ta fiche quand on scanne ton QR, pas sur la carte. L\'interrupteur de chaque bloc décide s\'il est visible.</p>'+
      '<div class="tid-sec">'+sw('show_name','Nom complet','Visible au scan','user')+'<input data-f="full_name" class="tid-in" style="margin-top:10px" maxlength="60" placeholder="Prénom et nom" value="'+esc(v.full_name||(p.name&&!/^(joueur|player|utilisateur)$/i.test(p.name.trim())?p.name:''))+'"></div>'+
      '<div class="tid-sec">'+sw('show_job','Profession et entreprise','Visible au scan','job')+'<input data-f="job" class="tid-in" style="margin-top:10px" maxlength="60" placeholder="Profession ou activité" value="'+esc(v.job)+'"><input data-f="company" class="tid-in" style="margin-top:8px" maxlength="60" placeholder="Entreprise ou organisation" value="'+esc(v.company)+'"></div>'+
      '<div class="tid-sec">'+sw('show_bio','Description','Visible au scan (160 caractères max.)','doc')+'<textarea data-f="bio" class="tid-in tid-ta" style="margin-top:10px" maxlength="160" placeholder="Quelques mots sur toi">'+esc(v.bio)+'</textarea></div>'+
      '<div class="tid-sec">'+sw('show_phone','Téléphones','Visible au scan · jusqu\'à 5 numéros','phone')+'<div class="L" data-l="ph"></div><div class="tid-add" data-a="ph">+ Ajouter un numéro</div></div>'+
      '<div class="tid-sec">'+sw('show_email','E-mails','Visible au scan · jusqu\'à 3 adresses','mail')+'<div class="L" data-l="em"></div><div class="tid-add" data-a="em">+ Ajouter une adresse e-mail</div></div>'+
      '<div class="tid-sec">'+sw('show_links','Liens et réseaux sociaux','Visible au scan · jusqu\'à 6 liens','globe')+'<div class="L" data-l="li"></div><div class="tid-add" data-a="li">+ Ajouter un lien</div></div>'+
      '<div class="tid-sec">'+sw('show_address','Adresse ou ville','Visible au scan','pin')+'<input data-f="address" class="tid-in" style="margin-top:10px" maxlength="90" placeholder="Quartier, ville, pays" value="'+esc(v.address)+'"></div>'+
      '<div class="tid-sec">'+sw('show_photo','Photo de profil','Visible au scan','camera')+'</div>'+
      '<p class="tid-hint">Tu peux modifier ces informations à tout moment : la fiche se met à jour sans changer ton QR.</p>';
    var ov=screen('Mes informations',h,'<button class="tid-btn tid-sv">Enregistrer</button>');
    function draw(k){var box=ov.querySelector('[data-l="'+k+'"]');box.innerHTML='';
      S[k].forEach(function(it,i){var r=document.createElement('div');r.className='tid-li';
        r.innerHTML='<button class="tid-tg">'+esc(it.l||DEF[k])+'</button><input class="tid-in" maxlength="90" placeholder="'+esc(PH[k])+'" value="'+esc(it.v)+'"><button class="tid-rm">✕</button>';
        r.querySelector('.tid-tg').onclick=function(){var o=OPT[k],n=(o.indexOf(it.l)+1)%o.length;it.l=o[n];this.textContent=it.l};
        r.querySelector('input').oninput=function(){it.v=this.value};
        r.querySelector('.tid-rm').onclick=function(){S[k].splice(i,1);draw(k)};box.appendChild(r)});
      var ad=ov.querySelector('[data-a="'+k+'"]');ad.style.display=S[k].length>=LIM[k]?'none':'block'}
    ['ph','em','li'].forEach(function(k){draw(k);ov.querySelector('[data-a="'+k+'"]').onclick=function(){S[k].push({l:DEF[k],v:''});draw(k)}});
    ov.querySelector('.tid-sv').onclick=async function(){
      var P={},bad=null;
      ov.querySelectorAll('[data-k]').forEach(function(i){P[i.dataset.k]=i.checked});
      ov.querySelectorAll('[data-f]').forEach(function(i){var x=(i.value!==undefined?i.value:i.textContent)||'';P[i.dataset.f]=x.trim()||null});
      if(P.full_name&&P.full_name.length<2)bad='Le nom complet est trop court';
      function clean(a){return a.map(function(z){return{l:z.l,v:String(z.v||'').trim()}}).filter(function(z){return z.v})}
      var ph=clean(S.ph),em=clean(S.em),li=clean(S.li);
      ph.forEach(function(z){if(!/^\+?[0-9][0-9 ().-]{6,18}$/.test(z.v)||z.v.replace(/\D/g,'').length<8)bad='Numéro invalide : '+z.v});
      em.forEach(function(z){if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(z.v))bad='E-mail invalide : '+z.v});
      var dup={};ph.concat(em,li).forEach(function(z){var k=z.v.toLowerCase();if(dup[k])bad='Doublon : '+z.v;dup[k]=1});
      if(bad)return toast(bad);
      P.phones=ph;P.emails=em;P.link_list=li;P.phone=ph[0]?ph[0].v:null;P.public_email=em[0]?em[0].v:null;
      try{await TooleID.saveVisibility(P);toast('Informations enregistrées ✓');ov.remove()}catch(e){toast('Erreur : '+(e.message||e))}}}
  var privacy=infos;

  // ---------- Mise en page et ouverture rapide (le dessin de la carte n'est pas modifié)
  if(!document.getElementById('tid-css2')){var s2=document.createElement('style');s2.id='tid-css2';s2.textContent=
   '.tid-scr.tx{display:flex;flex-direction:column}.tid-scr.tx>.bd{display:flex;flex-direction:column;flex:1 0 auto}'+
   '.tid-scr.tx .tid-card{padding:18px 16px;flex:none}.tid-scr.tx .tid-qr{width:min(200px,54vw);margin:12px auto}'+
   '.tid-scr.tx .tid-card .tx-sh{position:absolute;z-index:2;top:0;bottom:0;width:45%;left:-60%;background:linear-gradient(105deg,transparent,rgba(255,255,255,.22),transparent);animation:txShine 4.5s ease-in-out .6s infinite;pointer-events:none}'+
   '@keyframes txShine{0%{left:-60%}35%,100%{left:130%}}'+
   '.tx-t{font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#7a8bab;margin:18px 6px 8px}'+
   '.tx-box{background:#fff;border-radius:20px;box-shadow:0 6px 18px rgba(10,42,102,.08);overflow:hidden}'+
   '.tid-scr.tx .tx-box .tid-row{margin:0;border-radius:0;box-shadow:none;border-bottom:1px solid #eef3ff}.tid-scr.tx .tx-box .tid-row:last-child{border:0}'+
   '.tx-stage{border-radius:28px;padding:30px 16px;background:radial-gradient(120% 100% at 50% 0%,#2a6be8,#0a2a8a 60%,#061a55);box-shadow:0 18px 36px rgba(10,42,138,.35);perspective:900px}'+
   '.tx-stage canvas{animation:txFlip .6s cubic-bezier(.2,.8,.2,1) both}@keyframes txFlip{from{opacity:0;transform:rotateX(35deg) translateY(24px)}to{opacity:1;transform:none}}'+
   '.tx-wait{aspect-ratio:1011/638;border-radius:16px;background:linear-gradient(100deg,rgba(255,255,255,.12) 30%,rgba(255,255,255,.3) 50%,rgba(255,255,255,.12) 70%);background-size:200% 100%;animation:txW 1.1s linear infinite}@keyframes txW{to{background-position:-200% 0}}'+
   '.tx-themes{display:flex;gap:10px;margin:2px 0}.tx-th{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:7px;padding:12px 4px;border-radius:18px;background:#fff;border:2px solid transparent;box-shadow:0 4px 14px rgba(10,42,102,.08);font-size:13px;font-weight:800;text-align:center;cursor:pointer}'+
   '.tx-th i{width:30px;height:30px;border-radius:50%;display:block}.tx-th:active{transform:scale(.96)}'+
   '.tx-steps{display:flex;gap:10px;margin-top:18px}.tx-steps div{flex:1;text-align:center;font-size:12px;font-weight:700;color:#5b6b85;line-height:1.35}.tx-steps b{display:flex;width:32px;height:32px;margin:0 auto 6px;border-radius:50%;background:#e3edff;color:#1565FF;align-items:center;justify-content:center;font-size:14px}';
   document.head.appendChild(s2)}

  var DEF_TPL=[{id:1,accent:'#1565FF',name:'Bleu classique'}],MEM={};
  function ckey(){return 'tid_cardcache_'+me()}
  function cached(){if(MEM[ckey()])return MEM[ckey()];try{return JSON.parse(localStorage.getItem(ckey())||'null')}catch(e){return null}}
  function load(){
    var k=ckey();
    return Promise.all([
      api('/rest/v1/toole_card_templates?select=*&active=eq.true&order=id'),
      api('/rest/v1/profiles?select=pseudo,name&id=eq.'+me()),
      myVis()
    ]).then(function(r){var p=(r[1]||[])[0]||{},v=r[2];
      var o={tpl:r[0]&&r[0].length?r[0]:DEF_TPL,pseudo:p.pseudo,name:v.show_name===false?null:(v.full_name||real(p.name))};
      MEM[k]=o;try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}return o})}

  var cardOpen=null;
  function card(id,pre){
    if(cardOpen&&cardOpen.isConnected)return;
    var h='<div class="tx-stage"><div class="tid-pv"><div class="tx-wait"></div></div></div><div class="tx-t">Choisis ton style</div><div class="tx-themes"></div>'+
      '<div class="tx-steps"><div><b>1</b>Télécharge<br>le PDF</div><div><b>2</b>Imprime<br>10 cartes</div><div><b>3</b>Découpe<br>et partage</div></div>';
    var ov=screen('Ma carte',h,'<button class="tid-btn tid-d1">Télécharger ma carte (PDF)</button>'),pv=ov.querySelector('.tid-pv'),box=ov.querySelector('.tx-themes');
    ov.classList.add('tx');cardOpen=ov;
    var data=null,d=null,cur=null,cv=null,turn=0,drawn='';
    function mark(){box.querySelectorAll('.tx-th').forEach(function(b){var on=b.dataset.t==cur.id;b.style.borderColor=on?b.dataset.a:'transparent';b.style.color=on?b.dataset.a:'#0a2a66'})}
    async function show(){
      var key=JSON.stringify([cur.accent,d]);mark();if(key===drawn)return;
      var n=++turn,c=await drawCard(d,cur.accent);if(n!==turn)return;
      drawn=key;cv=c;c.style.cssText='width:100%;border-radius:16px;box-shadow:0 14px 28px rgba(0,0,0,.35);display:block';pv.innerHTML='';pv.appendChild(c)}
    function use(o){
      data=o;d={id_number:id.id_number,token:id.public_token,pseudo:o.pseudo,name:o.name};
      var old=cur&&cur.id;cur=o.tpl.filter(function(t){return t.id===old})[0]||o.tpl[0];
      box.innerHTML=o.tpl.map(function(t){return '<div class="tx-th" data-t="'+esc(t.id)+'" data-a="'+esc(t.accent)+'"><i style="background:'+esc(t.accent)+'"></i>'+esc(t.name)+'</div>'}).join('');
      box.querySelectorAll('.tx-th').forEach(function(b){b.onclick=function(){cur=data.tpl.filter(function(t){return t.id==b.dataset.t})[0];show().catch(fail)}});
      return show()}
    function fail(e){toast('Erreur : '+(e.message||e))}
    var old=cached();if(old)use(old).catch(fail);
    var fresh=(pre||load()).then(use).catch(function(e){if(!data){pv.innerHTML='';fail(e)}});
    ov.querySelector('.tid-d1').onclick=async function(){
      try{toast('Préparation du PDF…');await fresh;if(!d)return toast('Vérifie ta connexion');
        var c=await drawCard(d,cur.accent),L=[];for(var i=0;i<10;i++)L.push(c);
        await saveFile(pdfCards(L),'ma-carte-toole-id.pdf')}
      catch(e){if(!/cancel|dismiss/i.test(String(e&&(e.message||e))))fail(e)}}}

  var hubBusy=false;
  async function hub(){
    if(hubBusy)return;hubBusy=true;
    try{
    var id=await TooleID.myId();if(!id)return toast('TÕÕLé ID indisponible pour ce compte');
    var pre=load();pre.catch(function(){});
    var p={},vz={};try{var r=await Promise.all([api('/rest/v1/profiles?select=pseudo,name&id=eq.'+me()),myVis()]);p=(r[0]||[])[0]||{};vz=r[1]}catch(e){}p.name=vz.full_name||p.name;
    var link=SITE+'id.html?t='+id.public_token,off=id.status==='suspendu';
    function row(c,i,t){return '<div class="tid-row '+c+'"><span class="tid-rl"><span class="tid-ri">'+ico(i)+'</span>'+t+'</span><span class="tid-cv">'+ico('chev')+'</span></div>'}
    var h='<div class="tid-card"><i class="tx-sh"></i><span class="tid-chip">'+ico('shield')+(off?'SUSPENDU':'TÕÕLé ID · ACTIF')+'</span><div class="tid-qr">'+TooleID.qrSvg(id.public_token)+'</div>'+
      '<div style="font-size:21px;font-weight:800">'+esc(real(p.name)||p.pseudo||'')+'</div>'+(p.pseudo&&real(p.name)?'<div style="opacity:.85;margin-top:2px">@'+esc(p.pseudo)+'</div>':'')+
      '<div style="margin-top:8px;font-family:monospace;font-size:13px;opacity:.9">'+esc(id.id_number)+'</div></div>'+
      '<div class="tid-tiles"><div class="tid-tile tid-a1"><span class="tid-ic">'+ico('share')+'</span>Partager</div>'+
      '<div class="tid-tile tid-a2"'+(window.TooleIDScan?'':' style="opacity:.4"')+'><span class="tid-ic">'+ico('scan')+'</span>Scanner</div>'+
      '<div class="tid-tile tid-a3"><span class="tid-ic">'+ico('card')+'</span>Ma carte</div></div>'+
      '<div><div class="tx-t" style="margin-top:2px">Mon profil</div><div class="tx-box">'+row('tid-a4','edit','Mes informations')+row('tid-a5','eye','Voir ma fiche comme les autres')+'</div></div>'+
      '<div><div class="tx-t">Sécurité</div><div class="tx-box">'+row('d tid-a7','refresh','Remplacer mon QR Code')+'</div></div>';
    var ov=screen('TÕÕLé ID',h);ov.classList.add('tx');function on(c,f){var e=ov.querySelector(c);if(e)e.onclick=f}
    on('.tid-a1',function(){shareLink(link)});on('.tid-a2',function(){if(window.TooleIDScan)window.TooleIDScan()});on('.tid-a3',function(){card(id,pre);pre=null});on('.tid-a4',function(){pre=null;privacy()});on('.tid-a5',function(){openFiche(id.public_token)});
    on('.tid-a7',async function(){if(!(await ask("L'ancien QR ne fonctionnera plus. Les cartes déjà imprimées seront à refaire. Continuer ?",'Remplacer')))return;
      try{await TooleID.rotateQR();ov.remove();hub();toast('QR remplacé ✓')}catch(e){toast('Erreur : '+(e.message||e))}})
    }finally{hubBusy=false}}

  function openFiche(token){
    var ov=document.createElement('div');ov.className='tid-scr';ov.style.cssText+=';padding:0;overflow:hidden;background:#fff';
    ov.innerHTML='<button class="tid-back tid-fx" style="position:fixed;top:calc(env(safe-area-inset-top,0px) + 12px);left:12px;z-index:3;background:rgba(255,255,255,.95)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0a2a66" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button><iframe src="'+SITE+'id.html?app=1&t='+encodeURIComponent(token)+'" style="border:0;width:100%;height:100%;display:block;background:#fff"></iframe>';
    document.body.appendChild(ov);ov.querySelector('.tid-fx').onclick=function(){ov.remove()}}
  window.TooleIDOpenFiche=openFiche;
  function wait(){if(window.TooleID){window.TooleID.open=function(){hub().catch(function(e){toast('Erreur : '+(e.message||e))})}}else setTimeout(wait,300)}
  wait();
})();
