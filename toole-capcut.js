window.__tmk=window.__tmk||function(x){try{x.__ed=1}catch(e){}return x};
window.snapImport=function(ev){
  try{
    ev.forEach(function(e){
      if(e.vk){S.texts.push({t:" ",vk:e.vk,a:e.t,b:e.t+(e.dur||6),x:e.x,p:e.y,s:34,c:"#ffffff",st:1,an:2})}
      else{S.texts.push({t:e.txt,a:e.t,b:e.t+(e.dur||6),p:e.y,x:e.x,s:34,c:"#ffffff",st:1,an:2})}
    });
    layout();draw();toast("Effets caméra reçus : "+ev.length,3500)
  }catch(e){}};

/* Studio Pro : filtres d'export en WebGL (remplace ctx.filter, plus rapide) */
(function(){
var cv=document.createElement("canvas"),gl=null;
try{gl=cv.getContext("webgl",{premultipliedAlpha:false,preserveDrawingBuffer:true})}catch(e){}
if(!gl){window.glFx=null;return}
function sh(t,src){var s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);return s}
var pr=gl.createProgram();
gl.attachShader(pr,sh(gl.VERTEX_SHADER,"attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,1.-(p.y*.5+.5));gl_Position=vec4(p,0.,1.);}"));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,"precision mediump float;varying vec2 u;uniform sampler2D t;uniform mat4 M;void main(){vec4 c=texture2D(t,u);vec4 o=M*vec4(c.rgb,1.);gl_FragColor=vec4(clamp(o.rgb,0.,1.),c.a);}"));
gl.linkProgram(pr);gl.useProgram(pr);
var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);
gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
var loc=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
var tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
var uM=gl.getUniformLocation(pr,"M");
function I(){return [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]}
function mul(a,b){var o=[];for(var r=0;r<4;r++)for(var c=0;c<4;c++){var s=0;for(var k=0;k<4;k++)s+=a[r*4+k]*b[k*4+c];o[r*4+c]=s}return o}
function mix(m3,a){var r=I();for(var i=0;i<3;i++)for(var j=0;j<3;j++){var id=i===j?1:0;r[i*4+j]=id*(1-a)+m3[i*3+j]*a}return r}
function tok(n,a){
  var k,cs,sn,t;
  if(n==="brightness")return [a,0,0,0, 0,a,0,0, 0,0,a,0, 0,0,0,1];
  if(n==="contrast"){t=.5-.5*a;return [a,0,0,t, 0,a,0,t, 0,0,a,t, 0,0,0,1]}
  if(n==="grayscale")return mix([.2126,.7152,.0722,.2126,.7152,.0722,.2126,.7152,.0722],Math.min(1,a));
  if(n==="sepia")return mix([.393,.769,.189,.349,.686,.168,.272,.534,.131],Math.min(1,a));
  if(n==="saturate")return [.213+.787*a,.715-.715*a,.072-.072*a,0, .213-.213*a,.715+.285*a,.072-.072*a,0, .213-.213*a,.715-.715*a,.072+.928*a,0, 0,0,0,1];
  if(n==="hue-rotate"){k=a*Math.PI/180;cs=Math.cos(k);sn=Math.sin(k);return [
    .213+cs*.787-sn*.213, .715-cs*.715-sn*.715, .072-cs*.072+sn*.928, 0,
    .213-cs*.213+sn*.143, .715+cs*.285+sn*.140, .072-cs*.072-sn*.283, 0,
    .213-cs*.213-sn*.787, .715-cs*.715+sn*.715, .072+cs*.928+sn*.072, 0, 0,0,0,1]}
  return I();
}
function matOf(fl){var M=I(),re=/([a-z-]+)\(\s*([-\d.]+)/g,m;
  while((m=re.exec(fl))){M=mul(tok(m[1],parseFloat(m[2])),M)}return M}
function fx(src,fl){
  var w=src.width,h=src.height;if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  gl.viewport(0,0,w,h);gl.bindTexture(gl.TEXTURE_2D,tex);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  var m=matOf(fl),col=new Float32Array(16);
  for(var r=0;r<4;r++)for(var c=0;c<4;c++)col[c*4+r]=m[r*4+c];
  gl.uniformMatrix4fv(uM,false,col);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  return cv;
}
window.glFx=fx;
})();
/* TÕÕLé — Studio Pro : montage multi-clips (v2)
   v2 : chargement vidéo robuste (plus d'écran noir), vignettes, Annuler, Dupliquer,
        export annulable avec progression, en-tête corrigé, repli propre si vidéo illisible. */
(function(){"use strict";if(window.__tcp)return;window.__tcp=2;
var D=document,ORIG=null,W=540,H=960,RW=360,RH=640,bgT=0,lastDT=-1,lastUi=0,BGC,BGX,CV,X,BC,BX,R,PH,G=[],cur=-1,raf=0,actx=null,gain=null,dest=null,hist=[],urls=[];
var l=D.createElement("link");l.rel="stylesheet";var st=D.createElement("style");st.textContent="#tcp{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;background:#0a0b10;color:#fff;font-family:system-ui,sans-serif;padding-top:env(safe-area-inset-top,0px);animation:tcpIn .25s ease}\n@keyframes tcpIn{from{opacity:0;transform:translateY(30px)}}\n#tcp *{box-sizing:border-box}\n#tcp button{width:auto;margin:0;border:0;background:none;color:#fff;font:inherit;box-shadow:none;cursor:pointer}\n#tcp button:active{transform:scale(.93)}\n#tcp .vh{position:fixed;width:2px;height:2px;opacity:0;pointer-events:none}\n#tcp .h{display:flex;align-items:center;gap:8px;padding:8px 12px;flex:none}\n#tcp .h b{flex:1;font-size:13px;letter-spacing:2px;text-align:center;opacity:.8}\n#tcp .h .bx{width:38px;height:38px;border-radius:50%;background:#1b1d26;font-size:17px}\n#tcp .h .bs{padding:9px 12px;border-radius:20px;background:#1b1d26;font-size:12px;font-weight:700}\n#tcp .h .ok{padding:9px 18px;border-radius:20px;background:linear-gradient(135deg,#00d4ff,#2f6fe0);font-size:14px;font-weight:800}\n#tcp .pv{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:6px}\n#tcp .pv canvas{height:100%;max-width:100%;object-fit:contain;border-radius:14px;background:#000}\n#tcp .ctl{display:flex;align-items:center;justify-content:center;gap:14px;padding:6px;flex:none}\n#tcp .ctl .pp{width:44px;height:44px;border-radius:50%;background:#fff;color:#0a0b10;font-size:16px}\n#tcp .tt{font:700 13px monospace;color:#9fe8ff}\n#tcp .tl{flex:none;overflow-x:auto;padding:6px 0;background:#12141c}\n#tcp .trk{position:relative;display:flex;gap:3px;padding:0 40px 14px 12px;width:max-content;min-width:100%;height:76px}\n#tcp .c{flex:none;height:58px;border-radius:10px;background:#263354 center/auto 100% repeat-x;border:2px solid transparent;padding:4px 6px;font-size:10px;font-weight:700;overflow:hidden;white-space:nowrap}\n#tcp .c.on{border-color:#fff;box-shadow:0 0 0 2px #00d4ff}\n#tcp .tx{position:absolute;bottom:3px;height:8px;border-radius:4px;background:#ffb020}\n#tcp .tx.on{background:#fff}\n#tcp .ph{position:absolute;left:0;top:-4px;bottom:0;width:2px;background:#fff;box-shadow:0 0 8px #00d4ff}\n#tcp .rg{display:flex;gap:14px;padding:4px 14px;flex:none}\n#tcp .rg label{flex:1;display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;color:#8b90a3}\n#tcp .rg input{flex:1;min-width:0;accent-color:#00d4ff}\n#tcp .sub{display:none;flex:none;gap:8px;overflow-x:auto;padding:8px 12px;background:#161922}\n#tcp .sub.on{display:flex;animation:tcpIn .2s ease}\n#tcp .sub button{flex:none;display:flex;flex-direction:column;align-items:center;gap:4px;padding:8px 12px;border-radius:12px;background:#232734;font-size:12px;font-weight:700}\n#tcp .sub button.on{background:#00d4ff;color:#04222b}\n#tcp .sub button i{display:block;width:46px;height:60px;border-radius:8px;background:#394466 center/cover}\n#tcp .tools{display:flex;overflow-x:auto;flex:none;padding:8px 6px calc(env(safe-area-inset-bottom,0px) + 10px);background:#0a0b10;border-top:1px solid #1d202b}\n#tcp .tools button{flex:none;width:66px;display:flex;flex-direction:column;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#d6d9e6}\n#tcp .tools svg{width:23px;height:23px}\n#tcp .pg{display:none;position:absolute;inset:0;z-index:5;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:rgba(5,6,10,.92);padding:30px;text-align:center}\n#tcp .pg.on{display:flex}\n#tcp .pg>div{width:80%;height:8px;border-radius:4px;background:#232734;overflow:hidden}\n#tcp .pg i{display:block;height:100%;width:0;background:linear-gradient(90deg,#00d4ff,#2f6fe0)}\n#tcp .pg .cx{padding:10px 22px;border-radius:20px;background:#232734}\n#tcp .as{position:absolute;left:12px;right:12px;top:28%;z-index:6;display:flex;gap:8px;padding:12px;border-radius:16px;background:#1b1e29}\n#tcp .as input{flex:1;min-width:0;border:0;border-radius:10px;padding:11px;font-size:16px}\n#tcp .as .ok,#tcp .dg .ok{padding:10px 16px;border-radius:10px;background:#00d4ff;color:#04222b;font-weight:800}\n#tcp .dg{position:absolute;inset:0;z-index:7;overflow:auto;background:#0a0b10;padding:60px 16px;display:flex;flex-direction:column;gap:10px}\n#tcp .dg pre,#tcp .dbgp{white-space:pre-wrap;font-size:11px}";D.head.appendChild(st);var SRC={};
var F=[["Normal",""],["N&B","grayscale(1) contrast(1.1)"],["Chaud","sepia(.3) saturate(1.5) hue-rotate(-12deg) brightness(1.05)"],["Froid","hue-rotate(18deg) saturate(1.2) brightness(1.05)"],["Vintage","sepia(.55) contrast(1.1) brightness(.95) saturate(1.2)"],["Contraste","contrast(1.4) saturate(1.3)"],["Vif","saturate(1.9) contrast(1.08)"],["Néon","saturate(2.2) contrast(1.2) hue-rotate(160deg)"]];
/*mt3*/
F.push(["Éclat","brightness(1.08) contrast(1.12) saturate(1.35)"],["Doré","sepia(.55) saturate(1.8) hue-rotate(-18deg) brightness(1.05)"],["Rêve","brightness(1.12) saturate(1.25) contrast(.9)"],["Nuit","brightness(.82) contrast(1.25) hue-rotate(200deg) saturate(1.2)"],["Pop","saturate(2.6) contrast(1.15) brightness(1.05)"]);
var FX=["Aucun","Zoom pulsé","Secousse","Flash","Glitch","Vague","Battement","Ken Burns","Vignette","Étincelles","Lueur","Arc-en-ciel"];
var TN=["Aucune","Fondu","Flash blanc","Zoom","Glisser","Rotation"];
var AD=[["Normal",""],["Lumineux","brightness(1.15) contrast(1.05)"],["Sombre","brightness(.85) contrast(1.1)"],["Contrasté","contrast(1.35)"],["Saturé","saturate(1.6)"],["Délavé","saturate(.6) brightness(1.1)"],["Flou doux","blur(1.2px)"]];
var AN=["Aucune","Apparition","Rebond","Machine à écrire","Pulsation","Glisse","Arc-en-ciel","Vague","Néon"];
var STK=["🔥","❤️","😂","😍","🇧🇫","🥁","💃","👑","⭐","💯","🎉","✨","😎","🙌"];
var MTH=null,TCV=null,LOGO=null,mtOB=0;
try{LOGO=new Image();LOGO.src="logo.png"}catch(e){LOGO=null}
function mtTheme(){if(MTH)return MTH;try{return localStorage.getItem("toole_mtheme")==="dark"?"dark":"light"}catch(e){return "light"}}
function mtOutOn(){try{return localStorage.getItem("toole_outro")!=="0"}catch(e){return true}}
function mtFlt(c){var a=(F[c.fl|0]||F[0])[1]||"",b=(AD[c.ad|0]||AD[0])[1]||"",r=(a+" "+b).trim();return r||"none"}
function rnd(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function tmp(){if(!TCV)TCV=D.createElement("canvas");if(TCV.width!==RW||TCV.height!==RH){TCV.width=RW;TCV.height=RH}return TCV}
function star(x,y,r,a,col){X.save();X.translate(x,y);X.globalAlpha=a;X.fillStyle=col;X.beginPath();for(var i=0;i<8;i++){var q=i%2?r*.28:r,an=i*Math.PI/4;X.lineTo(Math.cos(an)*q,Math.sin(an)*q)}X.closePath();X.fill();X.restore()}

/* style : thème clair par défaut + animations de l'interface */
var st2=D.createElement("style");st2.textContent=
"#tcp .h b{font-size:12px;letter-spacing:1px}#tcp .h .th{font-size:16px}"
+"#tcp.lt{background:#f3f7fd;color:#0a2a66}#tcp.lt .h b{opacity:1;color:#1b5fcf}"
+"#tcp.lt .h .bx,#tcp.lt .h .bs{background:#e1ebf8;color:#0a2a66}"
+"#tcp.lt .pv{background:#e8f0fa}#tcp.lt .pv canvas{box-shadow:0 6px 22px rgba(10,42,102,.22)}"
+"#tcp.lt .ctl .pp{background:#0a2a66;color:#fff}#tcp.lt .tt{color:#1b5fcf}"
+"#tcp.lt .tl{background:#e4edf9}#tcp.lt .c{background-color:#6e93d1}"
+"#tcp.lt .c.on{border-color:#0a2a66;box-shadow:0 0 0 2px #2f9bff}"
+"#tcp.lt .ph{background:#0a2a66;box-shadow:0 0 8px #2f9bff}"
+"#tcp.lt .rg label{color:#46608a}#tcp.lt .rg input{accent-color:#2f6fe0}"
+"#tcp.lt .sub{background:#e0eaf7}#tcp.lt .sub button{background:#fff;color:#0a2a66;box-shadow:0 1px 3px rgba(10,42,102,.16)}"
+"#tcp.lt .sub button.on{background:#2f6fe0;color:#fff}"
+"#tcp.lt .tools{background:#fff;border-top:1px solid #d3e1f2}#tcp.lt .tools button{color:#27406b}"
+"#tcp.lt .pg{background:rgba(243,247,253,.96);color:#0a2a66}#tcp.lt .pg>div{background:#cddcf0}#tcp.lt .pg .cx{background:#dce8f6;color:#0a2a66}"
+"#tcp.lt .as{background:#fff;box-shadow:0 8px 30px rgba(10,42,102,.25)}#tcp.lt .as input{background:#eef4fb;color:#0a2a66}"
+"#tcp.lt .dg{background:#f3f7fd;color:#0a2a66}"
+"#tcp .vh{width:16px!important;height:16px!important;opacity:.02!important}"
+"@keyframes mtPop{from{opacity:0;transform:translateY(10px) scale(.85)}to{opacity:1;transform:none}}"
+"@keyframes mtShine{0%,70%{background-position:200% 0}100%{background-position:-100% 0}}"
+"@keyframes mtBeat{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}"
+"#tcp .tools button{animation:mtPop .4s cubic-bezier(.2,.9,.3,1.2) both}"
+"#tcp .tools button:nth-child(2){animation-delay:.03s}#tcp .tools button:nth-child(3){animation-delay:.06s}#tcp .tools button:nth-child(4){animation-delay:.09s}#tcp .tools button:nth-child(5){animation-delay:.12s}#tcp .tools button:nth-child(6){animation-delay:.15s}#tcp .tools button:nth-child(7){animation-delay:.18s}#tcp .tools button:nth-child(8){animation-delay:.21s}#tcp .tools button:nth-child(n+9){animation-delay:.25s}"
+"#tcp .sub button{animation:mtPop .25s ease both}"
+"#tcp .h .ok{background-size:220% 100%;background-image:linear-gradient(110deg,#00d4ff 0%,#2f6fe0 40%,#8fe9ff 50%,#2f6fe0 60%,#00d4ff 100%);animation:mtShine 3.2s linear infinite}"
+"#tcp .ctl .pp:active{animation:mtBeat .3s ease}";
D.head.appendChild(st2);

/* effets animés + transitions (appliqués au rendu : aperçu ET export) */
function mtP(c){var t=S.t-startOf(Math.max(0,cur));return{t:t,d:cl(c),g:S.t,e:Math.max(0,Math.min(1,t/(c.td||.6)))}}
function mtW(c){var p=mtP(c),a=c.fa==null?0:c.fa,b=c.fb==null?1e9:c.fb;return p.t>=a-.001&&p.t<=b+.001}
function mtB(c){var fx=mtW(c)?c.fx|0:0,tn=c.tn|0,m=!!c.mi,on=S.playing||S.ex;
if(!fx&&!tn&&!m)return false;
var p=mtP(c),g=p.g,t=p.t,z=1,dx=0,dy=0,rot=0,u=1-p.e;
if(tn&&on&&t<(c.td||.6)){if(tn===3)z*=1+.5*u*u;else if(tn===4)dx=RW*u*u*u;else if(tn===5){rot+=.4*u*u;z*=1+.2*u}}
if(fx===1)z*=1+.07*Math.abs(Math.sin(g*Math.PI*1.7));
else if(fx===2){dx+=Math.sin(g*46)*RW*.013;dy+=Math.cos(g*57)*RH*.008;rot+=Math.sin(g*33)*.007;z*=1.035}
else if(fx===6)z*=1+.06*Math.exp(-((g*2)%1)*7);
else if(fx===7){var q=Math.min(1,t/Math.max(.5,p.d));z*=1+.14*q;dx-=RW*.025*q;dy-=RH*.015*q}
X.fillStyle="#000";X.fillRect(0,0,RW,RH);
X.save();X.translate(RW/2+dx,RH/2+dy);X.rotate(rot);X.scale(m?-z:z,z);X.translate(-RW/2,-RH/2);return true}
function mtE(c,on){if(on)X.restore();X.filter="none";
var fx=mtW(c)?c.fx|0:0,tn=c.tn|0,p=mtP(c),g=p.g,t=p.t,u=1-p.e,i,T,tx,gr;
if(fx===3){var a=Math.pow(Math.max(0,Math.sin(g*Math.PI*1.4)),10)*.6;if(a>.01){X.fillStyle="rgba(255,255,255,"+a+")";X.fillRect(0,0,RW,RH)}}
else if(fx===4&&!(mtLite&&!S.ex)){var f=Math.floor(g*12);if(rnd(Math.floor(g*3))>.45){T=tmp();tx=T.getContext("2d");tx.drawImage(CV,0,0);for(i=0;i<6;i++){var y=rnd(f*7+i)*RH,h=8+rnd(f*3+i)*RH*.06,sh=(rnd(f*5+i)-.5)*RW*.14;X.drawImage(T,0,y,RW,h,sh,y,RW,h)}X.fillStyle="rgba(0,255,255,.07)";X.fillRect(0,0,RW,RH);X.fillStyle="rgba(255,0,90,.06)";X.fillRect(RW*.015,0,RW,RH)}}
else if(fx===5&&!(mtLite&&!S.ex)){T=tmp();tx=T.getContext("2d");tx.drawImage(CV,0,0);var s2=Math.max(3,Math.round(RH/80));for(var yy=0;yy<RH;yy+=s2){X.drawImage(T,0,yy,RW,s2,Math.sin(g*4+yy/RH*10)*RW*.012,yy,RW,s2)}}
else if(fx===8){gr=X.createRadialGradient(RW/2,RH/2,Math.min(RW,RH)*.25,RW/2,RH/2,Math.max(RW,RH)*.7);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,.7)");X.fillStyle=gr;X.fillRect(0,0,RW,RH)}
else if(fx===9){for(i=0;i<(mtLite&&!S.ex?10:26);i++){var ph=(g*.35+rnd(i))%1,r=RW*(.012+rnd(i*5)*.02),al=Math.sin(ph*Math.PI)*(.55+.45*Math.sin(g*9+i));star(rnd(i*3+1)*RW+Math.sin(g*2+i)*RW*.02,RH-ph*RH*1.1,r*2.2,Math.max(0,al),i%3?"#fff6c2":"#9fe8ff")}}
else if(fx===10&&!(mtLite&&!S.ex)){T=mtSm();tx=T.getContext("2d");tx.drawImage(CV,0,0,T.width,T.height);X.globalCompositeOperation="screen";X.globalAlpha=.3+.12*Math.sin(g*3);X.drawImage(T,0,0,RW,RH);X.globalAlpha=1;X.globalCompositeOperation="source-over"}
else if(fx===11){gr=X.createLinearGradient(0,0,RW,RH);for(i=0;i<=4;i++)gr.addColorStop(i/4,"hsl("+((g*90+i*70)%360)+",95%,55%)");X.globalCompositeOperation="soft-light";X.globalAlpha=.8;X.fillStyle=gr;X.fillRect(0,0,RW,RH);X.globalAlpha=1;X.globalCompositeOperation="source-over"}
if(tn&&(S.playing||S.ex)&&t<(c.td||.6)){if(tn===1){X.fillStyle="rgba(0,0,0,"+u+")";X.fillRect(0,0,RW,RH)}else if(tn===2){X.fillStyle="rgba(255,255,255,"+u*u+")";X.fillRect(0,0,RW,RH)}else if(tn===3||tn===5){X.fillStyle="rgba(0,0,0,"+u*.55+")";X.fillRect(0,0,RW,RH)}}}

/* textes et stickers animés */
function mtPickSk(){if(!window.TWOW)return;TWOW.pickSticker(function(id){snap();S.texts.push({t:"",sk:id,a:S.t,b:Math.min(S.t+3,Math.max(S.t+.5,total())),p:.5,x:.5,s:150,c:"#ffffff",e:1,an:2});S.ts=S.texts.length-1;layout();draw()})}
function mtTtsAdd(v){if(!window.TWOW)return;var it={t:v,a:S.t,lang:S.ttsLang||"fr",buf:null,_p:0};S.tts.push(it);layout();toast("Création de la voix…",2500);TWOW.ttsBuffer(v,it.lang).then(function(b){it.buf=b;it.b=null;if(R)layout();toast(b?"Voix prête ✓ (incluse dans l'export)":"Pas de réseau : voix audible ici mais absente de l'export",4000)})}
function mtTts(){S.tts=S.tts||[];var L=S.tts,lg=S.ttsLang||"fr";sub(["＋ Écrire une voix","Lire le texte choisi","Langue : "+lg.toUpperCase(),"Écouter","Suppr. dernière ("+L.length+")"],-1,function(i){
if(i===0){ask("Texte à dire à voix haute…",function(v){mtTtsAdd(v)});return}
if(i===1){var o=S.texts[S.ts];if(!o||!o.t){toast("Choisis d'abord un texte",2000);return}mtTtsAdd(o.t);return}
if(i===2){S.ttsLang=lg==="fr"?"en":"fr";toast("Langue : "+S.ttsLang.toUpperCase(),1500);mtTts();return}
if(i===3){var l=L[L.length-1];if(l)TWOW.speak(l.t,l.lang);else toast("Aucune voix ajoutée",1800);return}
if(L.length){L.pop();toast("Voix supprimée",1500);mtTts()}})}
function mtTx(k){try{if(window.TWOW)TWOW.tick(S,actx,dest)}catch(e){}S.texts.forEach(function(o){if(S.t<o.a||S.t>o.b)return;
var an=o.an|0,anim=S.playing||S.ex,tl=anim?S.t-o.a:9,left=o.b-S.t,x=(o.x==null?.5:o.x)*RW,y=o.p*RH,sz=o.s*k,txt=o.t,al=1,sc=1,col=o.c,mw=RW-40*k,q;
if(an===1){q=Math.min(1,tl/.5);al=q;y+=(1-q)*RH*.05}
else if(an===2){q=Math.min(1,tl/.6);sc=q>=1?1:1-Math.exp(-5*q)*Math.cos(q*12)}
else if(an===5){q=Math.min(1,tl/.5);x-=Math.pow(1-q,3)*RW;al=q}
else if(an===4)sc=1+.1*Math.sin(S.t*8);
else if(an===6)col="hsl("+((S.t*200)%360)+",95%,62%)";
if(an&&anim)al*=Math.min(1,Math.max(0,left/.3));
if((o.sk||o.fx)&&window.TWOW){X.save();X.globalAlpha=Math.max(0,Math.min(1,al));X.translate(x,y);X.rotate(o.r||0);X.scale(sc,sc);if(o.sk)TWOW.sticker(X,o.sk,sz,S.t);else TWOW.text(X,o,sz,S.t,mw,1);X.restore();return}
X.save();X.globalAlpha=Math.max(0,Math.min(1,al));X.translate(x,y);X.rotate(o.r||0);X.scale(sc,sc);X.font="800 "+sz+"px sans-serif";X.textBaseline="alphabetic";X.lineJoin="round";X.lineWidth=7*k;X.strokeStyle="#000";X.fillStyle=col;
if(an===3||an===7){var w=Math.min(X.measureText(o.t).width,mw),pos=-w/2,ch=Array.from(o.t),n=an===3?Math.floor(tl*12):ch.length;X.textAlign="left";
for(var i=0;i<ch.length&&i<n;i++){var cw=X.measureText(ch[i]).width,dy=an===7?Math.sin(S.t*6+i*.7)*sz*.14:0;if(!o.e)X.strokeText(ch[i],pos,dy);X.fillText(ch[i],pos,dy);pos+=cw}}
else{X.textAlign="center";if(an===8){X.shadowColor=o.c;X.shadowBlur=sz*(.45+.2*Math.sin(S.t*6))}if(!o.e)X.strokeText(txt,0,0,mw);X.fillText(txt,0,0,mw)}
X.restore()})}

/* fin « TÕÕLé, toujours plus proche de vous ! » */
function mtJingle(){if(!actx||!dest)return;try{var t0=actx.currentTime+.05;
[[523.25,0],[659.25,.14],[783.99,.28],[1046.5,.42],[1318.5,.6]].forEach(function(n){var o=actx.createOscillator(),g=actx.createGain();o.type="triangle";o.frequency.value=n[0];g.gain.setValueAtTime(.0001,t0+n[1]);g.gain.exponentialRampToValueAtTime(.22,t0+n[1]+.03);g.gain.exponentialRampToValueAtTime(.0001,t0+n[1]+1.1);o.connect(g);g.connect(dest);o.start(t0+n[1]);o.stop(t0+n[1]+1.2)});
var o2=actx.createOscillator(),g2=actx.createGain();o2.type="sine";o2.frequency.value=261.63;g2.gain.setValueAtTime(.0001,t0);g2.gain.exponentialRampToValueAtTime(.16,t0+.1);g2.gain.exponentialRampToValueAtTime(.0001,t0+2.2);o2.connect(g2);g2.connect(dest);o2.start(t0);o2.stop(t0+2.3)}catch(e){}}
var TAGL="toujours plus proche de vous !";
function mtCard(t){var dark=mtTheme()==="dark",u=Math.min(RW,RH),cx=RW/2,cy=RH/2,i,g=X.createLinearGradient(0,0,RW,RH);
X.globalAlpha=1;X.filter="none";X.globalCompositeOperation="source-over";X.shadowBlur=0;
if(dark){g.addColorStop(0,"#0b2a73");g.addColorStop(1,"#050b24")}else{g.addColorStop(0,"#ffffff");g.addColorStop(1,"#cfe8ff")}
X.fillStyle=g;X.fillRect(0,0,RW,RH);
var ink=dark?"#ffffff":"#0a2a66",acc=dark?"#7fe3ff":"#2f6fe0";
for(i=0;i<3;i++){var bx=cx+Math.cos(t*.8+i*2.1)*RW*.3,by=cy+Math.sin(t*.7+i*1.7)*RH*.2,br=u*(.35+.08*i),rg=X.createRadialGradient(bx,by,0,bx,by,br);rg.addColorStop(0,dark?"rgba(47,155,255,.28)":"rgba(0,194,224,.22)");rg.addColorStop(1,"rgba(0,0,0,0)");X.fillStyle=rg;X.fillRect(0,0,RW,RH)}
var ly=cy-u*.2;
for(i=0;i<3;i++){var tt=t-.15*i;if(tt<0)continue;var q=(tt%1.4)/1.4;X.strokeStyle=acc;X.globalAlpha=(1-q)*.45;X.lineWidth=u*.012;X.beginPath();X.arc(cx,ly,u*(.12+q*.55),0,7);X.stroke()}
X.globalAlpha=1;
var e=Math.min(1,t/.7),s=e>=1?1:1-Math.exp(-6*e)*Math.cos(e*11),ls=u*.28*Math.max(0,s);
if(ls>1){X.save();X.translate(cx,ly);X.shadowColor="rgba(10,42,102,.35)";X.shadowBlur=u*.04;X.shadowOffsetY=u*.012;X.fillStyle="#fff";X.beginPath();X.arc(0,0,ls/2,0,7);X.fill();X.shadowBlur=0;X.shadowOffsetY=0;
if(LOGO&&LOGO.complete&&LOGO.naturalWidth){X.beginPath();X.arc(0,0,ls/2,0,7);X.clip();X.drawImage(LOGO,-ls/2,-ls/2,ls,ls)}X.restore()}
var wa=Math.max(0,Math.min(1,(t-.35)/.5)),wy=cy+u*.07+(1-wa)*u*.05;
X.save();X.globalAlpha=wa;X.textAlign="center";X.textBaseline="alphabetic";X.font="900 "+(u*.17)+"px sans-serif";
var wg=X.createLinearGradient(cx-u*.3,0,cx+u*.3,0);wg.addColorStop(0,dark?"#ffffff":"#0a2a66");wg.addColorStop(1,dark?"#9fe8ff":"#2f6fe0");X.fillStyle=wg;X.fillText("TÕÕLé",cx,wy);X.restore();
var fs=u*.062;X.font="700 "+fs+"px sans-serif";var tw=X.measureText(TAGL).width;if(tw>RW*.88){fs*=RW*.88/tw;X.font="700 "+fs+"px sans-serif";tw=RW*.88}
var n=Math.max(0,Math.min(TAGL.length,Math.floor((t-.9)/1.1*TAGL.length)));
if(n>0){X.save();X.textAlign="left";X.textBaseline="alphabetic";X.fillStyle=ink;var px=cx-tw/2;for(i=0;i<n;i++){var cw=X.measureText(TAGL[i]).width,age=(t-.9)-i*1.1/TAGL.length,pp=Math.max(0,Math.min(1,age/.18));X.globalAlpha=pp;X.fillText(TAGL[i],px,cy+u*.185+(1-pp)*u*.02);px+=cw}X.restore()}
var lp=Math.max(0,Math.min(1,(t-1.7)/.55));
if(lp>0){var L=Math.min(RW*.5,u*.5),y2=cy+u*.235,cs=["#009e49","#fcd116","#ef2b2d"];X.lineCap="round";X.lineWidth=u*.012;for(i=0;i<3;i++){var a0=cx-L/2+L/3*i,a1=a0+L/3*Math.max(0,Math.min(1,lp*3-i));if(a1>a0){X.strokeStyle=cs[i];X.beginPath();X.moveTo(a0+u*.004,y2);X.lineTo(a1-u*.004,y2);X.stroke()}}}
for(i=0;i<16;i++){var sa=Math.max(0,Math.min(1,(t-.5-i*.04)/.4))*(.5+.5*Math.sin(t*5+i*1.9)),ang=i*2.399+t*.25,rad=u*(.3+.22*rnd(i+3));star(cx+Math.cos(ang)*rad*1.05,cy-u*.05+Math.sin(ang)*rad*.9,u*(.012+.014*rnd(i+9)),sa*.9,i%2?"#ffcf33":acc)}
var fo=Math.max(0,Math.min(1,(2.9-t)/.25));if(fo<1){X.fillStyle=dark?"rgba(5,11,36,"+(1-fo)+")":"rgba(255,255,255,"+(1-fo)+")";X.fillRect(0,0,RW,RH)}}
async function OUTRO(prev){if(!prev&&!mtOutOn())return;if(S.cancel||mtOB)return;mtOB=1;
var t0=performance.now(),T=2.9,sv=CV.style.filter;
try{if(!prev){mtJingle();if(R)Q(".pg span").textContent="Ajout de la fin TÕÕLé…"}else CV.style.filter="";
await new Promise(function(done){(function f(){var t=(performance.now()-t0)/1000;if(S.cancel||!R||t>=T){done();return}mtCard(t);requestAnimationFrame(f)})()})}
catch(e){}
mtOB=0;if(prev){CV.style.filter=sv;CV.__f="@";draw()}}

/* nouveaux outils */
function mtPrev(){pause();goto(startOf(S.sel));play()}
function MT(k,c){
if(k==="fx"){if(c)sub(FX,c.fx|0,function(i){snap();c.fx=i;mtPrev();again()});return true}
if(k==="tn"){if(c)sub(TN,c.tn|0,function(i){snap();c.tn=i;mtPrev();again()});return true}
if(k==="ad"){if(c)sub(AD.map(function(a){return a[0]}),c.ad|0,function(i){snap();c.ad=i;draw();again()});return true}
if(k==="mi"){S.tool="";if(c){snap();c.mi=c.mi?0:1;draw();toast(c.mi?"Miroir activé":"Miroir désactivé",1500)}return true}
if(k==="st"){if(window.TWOW&&!S.texts.some(function(q){return q.sk}))mtPickSk();sub(["＋ Stickers","Centrer","Supprimer"],-1,function(i){var o=S.texts[S.ts];
if(i===0){mtPickSk();return}
if(!o){toast("Ajoute d'abord un sticker ou un texte");return}
snap();if(i===1){o.x=.5;o.p=.5;o.r=0}else{S.texts.splice(S.ts,1);S.ts=S.texts.length-1}
layout();draw()});return true}
if(k==="an"){var o2=S.texts[S.ts];if(!o2){S.tool="";toast("Ajoute d'abord un texte ou un sticker");return true}
sub(["★ Styles WAOUH"].concat(AN),(o2.an|0)+1,function(i){if(i===0){if(o2.sk){toast("Les stickers sont déjà animés",1800);return}if(window.TWOW)TWOW.pickFx(o2.t||"",function(fx){snap();o2.fx=fx;if(fx&&o2.s<70)o2.s=72;layout();draw()});return}snap();o2.an=i-1;pause();goto(Math.max(0,o2.a-.01));play();again()});return true}
if(k==="tts"){mtTts();return true}
if(k==="mu"){mtMusTool();return true}
if(k==="ou"){sub(["✓ Fin activée","✗ Sans fin","▶ Aperçu"],mtOutOn()?0:1,function(i){if(i===2){pause();OUTRO(true);return}try{localStorage.setItem("toole_outro",i?"0":"1")}catch(e){}toast(i?"Fin TÕÕLé désactivée":"Fin « toujours plus proche de vous ! » activée",2200);again()});return true}
return false}
function mtApply(){if(!R)return;var l=mtTheme()==="light";R.classList.toggle("lt",l);var b=Q(".th");if(b)b.textContent=l?"🌙":"☀️"}
function MTB(){mtApply();var b=Q(".th");if(b)b.onclick=function(){MTH=mtTheme()==="light"?"dark":"light";try{localStorage.setItem("toole_mtheme",MTH)}catch(e){}mtApply()}}

/*mt4*/
var TRK=[
 {id:"afro",n:"Afro Vibes",e:"🥁",bpm:104,root:45,k:[0,6,10],s:[4,12],h:[0,2,4,6,8,10,12,14],t:[[3,200],[7,160],[11,200],[15,240]],b:[[0,0,3],[6,0,2],[8,5,2],[10,3,2],[14,0,2]],l:[[0,12,2],[3,15,1],[6,19,2],[10,17,2],[12,15,2]],p:[0,5,3,7],w:"sawtooth"},
 {id:"tam",n:"Tam-Tam Faso",e:"🪘",bpm:96,root:43,k:[0,8],s:[],h:[2,6,10,14],t:[[0,110],[2,180],[3,220],[4,150],[6,200],[7,260],[8,110],[10,180],[11,220],[12,150],[14,200],[15,300]],b:[[0,0,4],[8,7,4]],l:[],p:[0,0,5,5],w:"sine"},
 {id:"ama",n:"Amapiano Chill",e:"🎹",bpm:112,root:41,k:[0,8],s:[4,12],h:[2,6,10,14],t:[],b:[[0,0,2],[3,0,1],[6,7,2],[10,5,2],[13,3,2]],l:[[0,24,4],[4,22,2],[8,19,4],[12,17,2]],p:[0,3,5,2],w:"sine"},
 {id:"trap",n:"Hype Trap",e:"🔥",bpm:140,root:36,k:[0,3,10],s:[8],h:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],t:[],b:[[0,0,3],[3,0,1],[10,3,3]],l:[[0,24,2],[6,27,2],[10,24,2],[14,22,2]],p:[0,0,5,3],w:"square"},
 {id:"soft",n:"Douceur",e:"🌅",bpm:78,root:48,k:[0,10],s:[8],h:[4,12],t:[],b:[[0,0,6],[8,7,6]],l:[[0,12,4],[4,16,4],[8,19,4],[12,16,4]],p:[0,5,7,3],w:"triangle"}];
var MUS=null,MVOL=.8,mg2=null,mpv2=null,mnb=null,mau=null,mas=null,msch={iv:0,step:0,next:0,tr:null,sg:null},mtLite=0,mtEma=0,SMC=null;
function mtSm(){if(!SMC)SMC=D.createElement("canvas");var w=Math.max(8,RW>>3),h=Math.max(8,RH>>3);if(SMC.width!==w||SMC.height!==h){SMC.width=w;SMC.height=h}return SMC}
function mtPerf(ms){mtEma=mtEma?mtEma*.9+ms*.1:ms;if(!S.ex&&!mtLite&&mtEma>22){mtLite=1;toast("Aperçu allégé pour rester fluide (l'export reste complet)",3200)}}
function mFq(m){return 440*Math.pow(2,(m-69)/12)}
function mEnv(g,t,a,d,pk){g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function mKick(t,o){var s=actx.createOscillator(),g=actx.createGain();s.frequency.setValueAtTime(160,t);s.frequency.exponentialRampToValueAtTime(45,t+.12);mEnv(g,t,.002,.3,.95);s.connect(g);g.connect(o);s.start(t);s.stop(t+.35)}
function mNoise(t,o,hp,d,pk){var s=actx.createBufferSource(),f=actx.createBiquadFilter(),g=actx.createGain();s.buffer=mnb;f.type="highpass";f.frequency.value=hp;mEnv(g,t,.002,d,pk);s.connect(f);f.connect(g);g.connect(o);s.start(t);s.stop(t+d+.05)}
function mTone(t,o,fr,d,pk,type,f2,lp){var s=actx.createOscillator(),g=actx.createGain();s.type=type||"sine";s.frequency.setValueAtTime(fr,t);if(f2)s.frequency.exponentialRampToValueAtTime(f2,t+Math.min(.25,d));var n=s;if(lp){var f=actx.createBiquadFilter();f.type="lowpass";f.frequency.value=lp;s.connect(f);n=f}mEnv(g,t,.01,d,pk);n.connect(g);g.connect(o);s.start(t);s.stop(t+d+.05)}
function mtPump(){var tr=msch.tr;if(!tr||!actx||!msch.sg)return;var sd=60/tr.bpm/4;
while(msch.next<actx.currentTime+.14){var n=msch.step,s=n%16,bar=Math.floor(n/16),pr=tr.p[bar%tr.p.length],t=msch.next,g=msch.sg;
if(tr.k.indexOf(s)>=0)mKick(t,g);
if(tr.s.indexOf(s)>=0){mNoise(t,g,1400,.17,.45);mTone(t,g,190,.1,.3,"triangle")}
if(tr.h.indexOf(s)>=0)mNoise(t,g,7000,.05,s%4===2?.2:.1);
tr.t.forEach(function(x){if(x[0]===s)mTone(t,g,x[1],.28,.55,"sine",x[1]*.6)});
tr.b.forEach(function(x){if(x[0]===s)mTone(t,g,mFq(tr.root+pr+x[1]),x[2]*sd,.5,tr.w==="square"?"sine":tr.w,0,380)});
tr.l.forEach(function(x){if(x[0]===s)mTone(t,g,mFq(tr.root+pr+x[1]),Math.max(.12,x[2]*sd),.16,tr.w==="sawtooth"?"triangle":tr.w==="square"?"square":"triangle",0,3000)});
msch.next+=sd;msch.step++}}
function mtMusStop(){clearInterval(msch.iv);if(msch.sg){var g=msch.sg;try{g.gain.setTargetAtTime(0,actx.currentTime,.02)}catch(e){}setTimeout(function(){try{g.disconnect()}catch(e){}},250);msch.sg=null}if(mau){try{mau.pause()}catch(e){}}}
function mtMusGo(){if(!MUS||!S.playing||!actx||!dest)return;
if(!mg2||mg2.context!==actx){mg2=actx.createGain();mg2.gain.value=MVOL;mpv2=actx.createGain();mpv2.gain.value=S.ex?0:1;mg2.connect(mpv2);mpv2.connect(actx.destination);mg2.connect(dest);mnb=actx.createBuffer(1,actx.sampleRate,actx.sampleRate);var d=mnb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}
try{actx.resume()}catch(e){}
mtMusStop();
if(MUS.file){if(!mau||mau.__u!==MUS.url){mau=window.__tmk(new Audio());mau.__u=MUS.url;mau.loop=true;mau.src=MUS.url;try{mas=actx.createMediaElementSource(mau);mas.connect(mg2)}catch(e){}}
try{mau.currentTime=0}catch(e){}var p=mau.play();if(p&&p.catch)p.catch(function(){})}
else{msch.tr=MUS.tr;msch.step=0;msch.next=actx.currentTime+.05;msch.sg=actx.createGain();msch.sg.connect(mg2);msch.iv=setInterval(mtPump,25);mtPump()}}
function mtMusMute(m){if(mpv2)mpv2.gain.value=m?0:1}
function mtMusReset(){MUS=null;mtMusStop();mau=null;mas=null;mtLite=0;mtEma=0}
function mtPickAudio(cb){if(window.__tpick&&window.__tpick("audio/*",cb))return;var i=D.createElement("input");i.type="file";i.accept="audio/*";i.style.display="none";D.body.appendChild(i);i.onchange=function(){var f=i.files&&i.files[0];if(f)cb(f);setTimeout(function(){i.remove()},60000)};i.click()}
function mtMusTool(){var nm=["🚫 Aucune"].concat(TRK.map(function(t){return t.e+" "+t.n}),["📁 Mon fichier","Vol −","Vol +"]),cur=0;
if(MUS)cur=MUS.file?TRK.length+1:1+TRK.map(function(t){return t.id}).indexOf(MUS.id);
sub(nm,cur,function(i){
if(i===0){MUS=null;mtMusStop();toast("Musique retirée",1500);again();return}
if(i<=TRK.length){MUS={id:TRK[i-1].id,n:TRK[i-1].n,tr:TRK[i-1]};toast("♫ "+MUS.n,1500);pause();play();again();return}
if(i===TRK.length+1){mtPickAudio(function(f){MUS={id:"file",n:(f.name||"Ma musique").replace(/\.[^.]+$/,""),file:f,url:window.URL.createObjectURL(f)};toast("♫ "+MUS.n+" · appuie sur ▶",2500);pause();again()});return}
MVOL=Math.max(0,Math.min(1.5,MVOL+(i===TRK.length+2?-.15:.15)));if(mg2)mg2.gain.value=MVOL;toast("Volume musique "+Math.round(MVOL*100)+" %",1200)})}
var S={clips:[],texts:[],tts:[],sel:0,t:0,playing:false,fit:"fit",ex:false,ts:-1,tool:"",lim:30,done:null,onend:null,msg:"",busy:0,cancel:0};
var V=window.__tmk(D.createElement("video"));V.playsInline=true;V.setAttribute("playsinline","");V.preload="auto";V.dataset.tcp="1";V.className="vh";
var LG=[],t0=0,PRE=null;function L(m){LG.push(((performance.now()-t0)/1000).toFixed(1)+" "+m);if(LG.length>16)LG.shift();if(PRE)PRE.textContent=LG.join("\n")}
function MAXS(){try{return window.__tvDur?window.__tvDur():30}catch(e){return 30}}
function E(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function Q(s){return R&&R.querySelector(s)}
function toast(m,ms){var d=E("div","",m);d.style.cssText="position:fixed;left:16px;right:16px;bottom:130px;z-index:2147483600;padding:12px;border-radius:14px;background:#0f172a;color:#fff;font:600 14px sans-serif;text-align:center";D.body.appendChild(d);setTimeout(function(){d.remove()},ms||3500)}
function mm1(s){s=Math.max(0,s||0);return Math.floor(s/60)+":"+("0"+Math.floor(s%60)).slice(-2)+"."+Math.floor((s%1)*10)}
function pickMime(){var M=window.MediaRecorder;if(!M||!M.isTypeSupported)return "";return ["video/webm;codecs=vp8,opus","video/webm;codecs=vp9,opus","video/webm"].filter(function(m){return M.isTypeSupported(m)})[0]||""}
function cl(c){return (c.out-c.in)/c.sp}
function total(){return S.clips.reduce(function(a,c){return a+cl(c)},0)}
function startOf(i){var a=0;for(var k=0;k<i;k++)a+=cl(S.clips[k]);return a}
function locate(t){var a=0;for(var i=0;i<S.clips.length;i++){var n=cl(S.clips[i]);if(t<a+n||i===S.clips.length-1)return{i:i,off:t-a};a+=n}return null}

/* ── historique (Annuler) ── */
function snap(){if(!S.clips.length)return;hist.push(JSON.stringify({c:S.clips,t:S.texts,s:S.sel,ts:S.ts}));if(hist.length>30)hist.shift()}
function undo(){if(!hist.length){toast("Rien à annuler");return}pause();var o=JSON.parse(hist.pop());S.clips=o.c;S.texts=o.t;S.sel=Math.min(o.s,o.c.length-1);S.ts=o.ts;cur=-1;layout();rngs();goto(Math.min(S.t,Math.max(0,total()-.01)))}

/* ── lecture des métadonnées : robuste (élément dans le DOM, plusieurs événements, délai max) ── */
function meta(u,log){log=log||[];return new Promise(function(ok){
var v=D.createElement("video"),done=0,tm=0,stage=0;
v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute("playsinline","");v.preload="auto";v.dataset.tcp="1";
v.style.cssText="position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none";
D.body.appendChild(v);
function end(r){if(done)return;done=1;clearTimeout(tm);v.onloadedmetadata=v.onloadeddata=v.ondurationchange=v.onerror=v.onseeked=null;try{v.pause();v.removeAttribute("src");v.load()}catch(e){}if(v.parentNode)v.remove();ok(r)}
function info(th,err){var d=v.duration;end({d:isFinite(d)?d:0,w:v.videoWidth,h:v.videoHeight,th:th||null,err:err||0})}
function shot(){var th=null;try{if(v.videoWidth){var c=D.createElement("canvas");c.width=54;c.height=96;var x=c.getContext("2d"),s=Math.max(54/v.videoWidth,96/v.videoHeight);x.drawImage(v,(54-v.videoWidth*s)/2,(96-v.videoHeight*s)/2,v.videoWidth*s,v.videoHeight*s);th=c.toDataURL("image/jpeg",.6)}}catch(e){}info(th)}
function ready(){if(stage)return;var d=v.duration;if(!isFinite(d)||d<=0)return;stage=1;clearTimeout(tm);tm=setTimeout(shot,1800);v.onseeked=function(){v.onseeked=null;shot()};try{v.currentTime=Math.min(.3,d/2)}catch(e){shot()}}
v.onloadedmetadata=function(){var d=v.duration;log.push("metadata d="+d+" "+v.videoWidth+"x"+v.videoHeight);
if(d===Infinity||isNaN(d)){v.ondurationchange=function(){if(isFinite(v.duration)&&v.duration>0){v.ondurationchange=null;try{v.currentTime=0}catch(e){}ready()}};try{v.currentTime=1e7}catch(e){}}
else ready()};
v.onloadeddata=function(){log.push("loadeddata");ready()};
v.onerror=function(){var e=v.error;log.push("ERREUR code="+(e?e.code:"?")+" "+(e&&e.message||""));end({d:0,w:0,h:0,th:null,err:"erreur"})};
tm=setTimeout(function(){L("meta DELAI");log.push("DELAI 9s readyState="+v.readyState+" networkState="+v.networkState);info(null,"délai")},4000);
v.src=u;try{v.load()}catch(e){}})}

function diag(f,log,first){
var d=S.done,o=E("div","dg");
var t=["Impossible de lire cette vidéo dans le montage.","",
"Fichier : "+(f.name||"?")+" · "+(f.size/1048576).toFixed(1)+" Mo","Type : "+(f.type||"(vide)"),
"mp4/h264 : "+(D.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E, mp4a.40.2"')||"non"),
""].concat(log).join("\n");
var pre=E("pre","",t);var b1=E("button","ok","Publier sans montage"),b2=E("button","","Fermer");
b1.onclick=function(){shut();if(d)d(f)};b2.onclick=function(){shut();if(d)d(null)};
o.appendChild(pre);o.appendChild(b1);o.appendChild(b2);R.appendChild(o)}
async function addFile(f,first){
var log=["essai 1 : fichier tel quel"],u=window.URL.createObjectURL(f);urls.push(u);S.msg="Chargement de la vidéo…";ui();
var m=await meta(u,log);L("essai1 d="+m.d+" "+m.w+"x"+m.h+" "+(m.err||"ok"));
if(R&&!m.d&&!/webm/.test(f.type||"")){log.push("essai 2 : type forcé video/mp4");var f2=new File([f],f.name||"video.mp4",{type:"video/mp4"});u=window.URL.createObjectURL(f2);urls.push(u);m=await meta(u,log);L("essai2 d="+m.d+" "+(m.err||"ok"));if(m.d)f=f2}
S.msg="";
if(!R)return;
if(!m.d){
  if(first){diag(f,log,first);return}
  toast("Vidéo illisible : "+(log[log.length-1]||""),4500);ui();return}
if(S.clips.length)snap();
SRC[u]=f;S.clips.push({u:u,d:m.d,in:0,out:m.d,sp:1,vol:1,fl:0,th:m.th});L("clip ajouté, miniature="+(m.th?"oui":"non"));
S.sel=S.clips.length-1;if(first&&window.snapImport)window.snapImport((f&&f.__snap)||window.snapLastEvents||[]);window.snapLastEvents=null;layout();L("layout ok");rngs();L("rngs ok");goto(startOf(S.sel));L("goto ok");setTimeout(function(){if(PRE)PRE.style.display="none"},4000)}

/* ── audio ── */
async function aud(){
if(actx&&gain){try{await actx.resume()}catch(e){}return}
try{var A=window.AudioContext||window.webkitAudioContext,c=new A();try{await c.resume()}catch(e){}
if(c.state!=="running"){try{c.close()}catch(e){}return}
window.__tmk(V);var s=c.createMediaElementSource(V),g=c.createGain(),d=c.createMediaStreamDestination();
var dl=c.createDelay(1);dl.delayTime.value=0.12;s.connect(dl);dl.connect(g);g.connect(d);g.connect(c.destination);actx=c;gain=g;dest=d;V.volume=1;var k=S.clips[cur];if(k)setVol(k)}
catch(e){actx=null;gain=null;dest=null}}
function setVol(c){if(gain)gain.gain.value=c.vol;else V.volume=Math.min(1,c.vol)}

/* ── rendu ── */
function setRes(w,h){RW=w;RH=h;CV.width=w;CV.height=h;if(BGC){BGC.width=w;BGC.height=h}bgT=0}
function draw(){if(!X)return;var c=S.clips[cur],fl=c?mtFlt(c):"none";
/* aperçu : filtre appliqué par le CSS (GPU) ; export : filtre dans le canvas */
if(S.ex){X.filter=window.glFx?"none":fl;CV.style.filter="";CV.__f=""}else{X.filter="none";var cf=fl==="none"?"":fl;if(CV.__f!==cf){CV.__f=cf;CV.style.filter=cf}}
var _mt=c?mtB(c):false;if(c&&V.videoWidth){var vw=V.videoWidth,vh=V.videoHeight;
if(S.fit==="fit"){var now=performance.now();
if(!bgT||now-bgT>(S.ex?120:300)){bgT=now;var s0=Math.max(BC.width/vw,BC.height/vh);BX.drawImage(V,(BC.width-vw*s0)/2,(BC.height-vh*s0)/2,vw*s0,vh*s0);
BGX.fillStyle="#000";BGX.fillRect(0,0,RW,RH);BGX.globalAlpha=.55;BGX.drawImage(BC,0,0,RW,RH);BGX.globalAlpha=1}
var s1=Math.min(RW/vw,RH/vh),dw=vw*s1,dh=vh*s1,dx=(RW-dw)/2,dy=(RH-dh)/2;
if(dx>.5){X.drawImage(BGC,0,0,dx,RH,0,0,dx,RH);X.drawImage(BGC,dx+dw,0,RW-dx-dw,RH,dx+dw,0,RW-dx-dw,RH)}
if(dy>.5){X.drawImage(BGC,0,0,RW,dy,0,0,RW,dy);X.drawImage(BGC,0,dy+dh,RW,RH-dy-dh,0,dy+dh,RW,RH-dy-dh)}
X.drawImage(V,dx,dy,dw,dh)}
else{var s2=Math.max(RW/vw,RH/vh);X.drawImage(V,(RW-vw*s2)/2,(RH-vh*s2)/2,vw*s2,vh*s2)}}
else{X.fillStyle="#000";X.fillRect(0,0,RW,RH)}
if(c)mtE(c,_mt);X.filter="none";if(S.ex&&window.glFx&&fl!=="none"){var gfx=window.glFx(CV,fl);X.clearRect(0,0,RW,RH);X.drawImage(gfx,0,0,RW,RH)}var k=RW/W;
mtTx(k);if(window.snapDrawFx)window.snapDrawFx(X,S.t,RW,RH,S.texts)}
function goto(t){var T=total();S.t=Math.max(0,Math.min(t,Math.max(0,T-.001)));var q=locate(S.t);if(!q)return;
var c=S.clips[q.i],pos=c.in+q.off*c.sp;V.defaultPlaybackRate=c.sp;setVol(c);
if(cur!==q.i){cur=q.i;bgT=0;V.src=c.u;var f=function(){V.removeEventListener("loadedmetadata",f);V.playbackRate=c.sp;try{V.currentTime=pos}catch(e){}};V.addEventListener("loadedmetadata",f);V.load();var ci=cur;setTimeout(function(){if(R&&cur===ci&&V.readyState<2&&!V.error)toast("Aperçu lent… readyState="+V.readyState+" réseau="+V.networkState,5000)},3500)}
else{V.playbackRate=c.sp;try{V.currentTime=pos}catch(e){}}
ui()}
function play(){if(!S.clips.length)return;if(S.t>=total()-.05)goto(0);S.playing=true;var p=V.play();if(p&&p.catch)p.catch(function(){});aud().then(function(){mtMusGo()});tick();ui()}
function pause(){S.playing=false;try{V.pause()}catch(e){}cancelAnimationFrame(raf);mtMusStop();ui()}
function tick(){if(!S.playing)return;var c=S.clips[cur];
if(c){var st=startOf(cur);S.t=Math.max(st,st+(V.currentTime-c.in)/c.sp);
if(V.currentTime>=c.out-.03||V.ended){if(cur<S.clips.length-1){goto(startOf(cur+1));var p=V.play();if(p&&p.catch)p.catch(function(){})}else{S.t=total();pause();draw();if(S.onend)S.onend();return}}}
if(S.ex&&S.t>=S.lim){pause();draw();if(S.onend)S.onend();return}
if(V.currentTime!==lastDT){lastDT=V.currentTime;var _p=performance.now();draw();mtPerf(performance.now()-_p)}
var nw=performance.now();if(nw-lastUi>250){lastUi=nw;ui()}
raf=requestAnimationFrame(tick)}

/* ── timeline ── */
function xOfT(t){for(var i=0;i<G.length;i++){var n=cl(S.clips[i]);if(t<G[i].s+n||i===G.length-1)return G[i].x+Math.min(1,(t-G[i].s)/n)*G[i].w}return 12}
function tOfX(x){for(var i=0;i<G.length;i++){if(x<=G[i].x+G[i].w||i===G.length-1)return G[i].s+Math.max(0,Math.min(1,(x-G[i].x)/G[i].w))*cl(S.clips[i])}return 0}
function layout(){var trk=Q(".trk");if(!trk)return;trk.innerHTML="";G=[];var x=12;
S.clips.forEach(function(c,i){var w=Math.max(44,cl(c)*60);G.push({x:x,w:w,s:startOf(i)});
var b=E("div","c"+(i===S.sel?" on":""),(i+1)+" · "+mm1(cl(c))+(c.sp!==1?" · "+c.sp+"×":""));b.style.width=w+"px";
if(c.th)b.style.backgroundImage="linear-gradient(rgba(10,42,102,.30),rgba(10,42,102,.55)),url("+c.th+")";
trk.appendChild(b);x+=w+3});
S.texts.forEach(function(o,k){var a=xOfT(o.a),b=xOfT(Math.min(o.b,total()));var d=E("div","tx"+(k===S.ts?" on":""));d.style.left=a+"px";d.style.width=Math.max(8,b-a)+"px";trk.appendChild(d)});
PH=E("div","ph");trk.appendChild(PH);ui();tpElts()}
/*tp-doigt*/
function tpNom(o){if(o.sk){var n="Sticker";try{TWOW.STL.forEach(function(s){if(s[0]===o.sk)n=s[2]})}catch(e){}return n}/*tp-nom*/if(o.fx){var f={feu:"Flamme",eau:"Eau",foudre:"Foudre",neon:"Néon",or:"Or",glace:"Glace",glitch:"Glitch",fete:"Fête"}[o.fx];if(f)return f+" · "+o.t}return o.t}
function tpElts(){if(!R)return;var z=Q(".els");if(!z){z=E("div","els");var tl=Q(".tl");tl.parentNode.insertBefore(z,tl.nextSibling)}z.innerHTML="";var T=total();if(!T)return;
S.texts.forEach(function(o,k){var l=E("div","el"+(k===S.ts?" on":"")),nom=E("span","nm",tpNom(o)),pi=E("div","pi"),bar=E("div","br"),g=E("i","g"),d=E("i","d"),tx=E("b");
 bar.appendChild(g);bar.appendChild(tx);bar.appendChild(d);pi.appendChild(bar);l.appendChild(nom);l.appendChild(pi);z.appendChild(l);
 function peindre(){var a=Math.max(0,Math.min(o.a,T)),b=Math.min(o.b,T);bar.style.left=(a/T*100)+"%";bar.style.width=Math.max(3,(b-a)/T*100)+"%";tx.textContent=(b-a).toFixed(1)+" s"}peindre();
 var mode="",x0,a0,b0;
 function choisir(){S.ts=k;[].forEach.call(z.children,function(c){c.classList.remove("on")});l.classList.add("on");pause();if(S.t<o.a||S.t>o.b)goto(o.a+.05);draw()}
 nom.onclick=function(){if(o.st&&S.ts===k)ask("Corriger : "+o.t,function(v){o.t=v;layout();draw()});else choisir()};
 bar.onpointerdown=function(e){e.preventDefault();e.stopPropagation();snap();mode=e.target===g?"g":e.target===d?"d":"m";x0=e.clientX;a0=o.a;b0=Math.min(o.b,T);bar.setPointerCapture(e.pointerId);choisir()};
 bar.onpointermove=function(e){if(!mode)return;var dt=(e.clientX-x0)/pi.clientWidth*T;
  if(mode==="g")o.a=Math.max(0,Math.min(b0-.3,a0+dt));else if(mode==="d")o.b=Math.max(o.a+.3,Math.min(T,b0+dt));else{var n=b0-a0;o.a=Math.max(0,Math.min(T-n,a0+dt));o.b=o.a+n}
  peindre();goto(mode==="d"?Math.max(o.a,o.b-.05):o.a+.02);draw()};
 bar.onpointerup=bar.onpointercancel=function(){if(mode){mode="";layout()}};
});
/*tp-fx*/
S.clips.forEach(function(c,j){if(!c.fx)return;var s0=startOf(j),L=cl(c),l=E("div","el"+(j===S.sel?" on":"")),pi=E("div","pi"),br=E("div","br"),g=E("i","g"),d=E("i","d"),tx=E("b");
 br.style.background="linear-gradient(135deg,#7b5cff,#2f6fe0)";br.appendChild(g);br.appendChild(tx);br.appendChild(d);pi.appendChild(br);l.appendChild(E("span","nm",FX[c.fx]));l.appendChild(pi);z.appendChild(l);
 function A(){return c.fa==null?0:Math.max(0,Math.min(c.fa,L-.3))}
 function B(){return c.fb==null?L:Math.max(A()+.3,Math.min(c.fb,L))}
 function peindre(){br.style.left=((s0+A())/T*100)+"%";br.style.width=Math.max(3,(B()-A())/T*100)+"%";tx.textContent=(B()-A()).toFixed(1)+" s"}peindre();
 var m="",x0,a0,b0;
 br.onpointerdown=function(e){e.preventDefault();e.stopPropagation();snap();S.sel=j;pause();m=e.target===g?"g":e.target===d?"d":"m";x0=e.clientX;a0=A();b0=B();br.setPointerCapture(e.pointerId)};
 br.onpointermove=function(e){if(!m)return;var dt=(e.clientX-x0)/pi.clientWidth*T,n=b0-a0;
  if(m==="g"){c.fa=Math.max(0,Math.min(b0-.3,a0+dt));c.fb=b0}else if(m==="d"){c.fa=a0;c.fb=Math.max(a0+.3,Math.min(L,b0+dt))}else{var na=Math.max(0,Math.min(L-n,a0+dt));c.fa=na;c.fb=na+n}
  peindre();goto(s0+(m==="d"?B()-.05:A()+.02));draw()};
 br.onpointerup=br.onpointercancel=function(){if(m){m="";layout()}}});
S.clips.forEach(function(c,j){if(!c.tn)return;var s0=startOf(j),l=E("div","el"+(j===S.sel?" on":"")),pi=E("div","pi"),br=E("div","br"),tx=E("b");
 br.style.background="linear-gradient(135deg,#ff7ac6,#7b5cff)";br.appendChild(tx);pi.appendChild(br);l.appendChild(E("span","nm",(typeof TN!=="undefined"&&TN[c.tn])||"Transition"));l.appendChild(pi);z.appendChild(l);
 function peindre(){var w=c.td||.6;br.style.left=(s0/T*100)+"%";br.style.width=Math.max(6,w/T*100)+"%";tx.textContent=w.toFixed(1)+" s"}peindre();
 var m=0,x0,d0;
 br.onpointerdown=function(e){e.preventDefault();e.stopPropagation();snap();S.sel=j;pause();m=1;x0=e.clientX;d0=c.td||.6;br.setPointerCapture(e.pointerId)};
 br.onpointermove=function(e){if(!m)return;var dt=(e.clientX-x0)/pi.clientWidth*T;c.td=Math.max(.2,Math.min(2,Math.min(cl(c),d0+dt)));peindre();goto(s0+.02);draw()};
 br.onpointerup=br.onpointercancel=function(){if(m){m=0;layout()}}});;tpVoix(z,T)}
/*tp-voix*/
function tpVoix(z,T){(S.tts||[]).forEach(function(it){var l=E("div","el"),nm=E("span","nm","✕ Voix"),pi=E("div","pi"),br=E("div","br"),g=E("i","g"),d=E("i","d"),tx=E("b");
 br.appendChild(g);br.appendChild(tx);br.appendChild(d);pi.appendChild(br);l.appendChild(nm);l.appendChild(pi);z.appendChild(l);
 function max(){return it.buf?it.buf.duration:Math.max(1,.4+it.t.length*.07)}
 if(it.b==null)it.b=it.a+max();
 function peindre(){br.style.left=(it.a/T*100)+"%";br.style.width=Math.max(3,(Math.min(it.b,T)-it.a)/T*100)+"%";br.style.background="linear-gradient(135deg,#12c48b,#0a8fb5)";tx.textContent="🎙 "+(it.b-it.a).toFixed(1)+" s"}peindre();
 nm.onclick=function(){S.tts.splice(S.tts.indexOf(it),1);TWOW.stopAll();layout()};
 var m="",x0,a0,b0,o0;
 br.onpointerdown=function(e){e.preventDefault();pause();m=e.target===g?"g":e.target===d?"d":"m";x0=e.clientX;a0=it.a;b0=it.b;o0=it.o||0;br.setPointerCapture(e.pointerId)};
 br.onpointermove=function(e){if(!m)return;var t=(e.clientX-x0)/pi.clientWidth*T;
  if(m==="m"){it.a=Math.max(0,Math.min(T-.3,a0+t));it.b=it.a+b0-a0}
  else if(m==="d")it.b=Math.max(it.a+.3,Math.min(it.a+max()-o0,b0+t));
  else{var k=Math.max(-Math.min(o0,a0),Math.min(b0-a0-.3,t));it.a=a0+k;it.o=o0+k}
  peindre()};
 br.onpointerup=br.onpointercancel=function(){if(m){m="";it._p=0;layout()}};
})}
function tpGestes(){var pts={},o=null,dep=null;CV.style.touchAction="none";
function pos(e){var r=CV.getBoundingClientRect(),s=Math.min(r.width/CV.width,r.height/CV.height);return{x:(e.clientX-r.left-(r.width-CV.width*s)/2)/s,y:(e.clientY-r.top-(r.height-CV.height*s)/2)/s}}
function touche(p){var k=RW/W;for(var i=S.texts.length-1;i>=0;i--){var q=S.texts[i];if(S.t<q.a||S.t>q.b)continue;var sz=q.s*k,cx=(q.x==null?.5:q.x)*RW,cy=q.p*RH-(q.sk||q.fx?0:sz*.35),hw=q.sk?sz*.8:Math.min(RW*.48,Math.max(sz,(q.t||"").length*sz*.3)),hh=q.sk?sz*.8:sz*.9;if(Math.abs(p.x-cx)<hw+10&&Math.abs(p.y-cy)<hh+10)return i}return -1}
function repartir(){var l=Object.keys(pts).map(function(i){return pts[i]});if(!o||!l.length){dep=null;return}var a=l[0],b=l[1];dep={n:b?2:1,x:a.x,y:a.y,ox:o.x==null?.5:o.x,op:o.p,s:o.s,r:o.r||0,d:b?Math.hypot(b.x-a.x,b.y-a.y)||1:0,an:b?Math.atan2(b.y-a.y,b.x-a.x):0}}
CV.onpointerdown=function(e){if(S.ex)return;e.preventDefault();var p=pos(e);if(!Object.keys(pts).length){var i=touche(p);if(i<0){o=null;return}pause();snap();S.ts=i;o=S.texts[i];draw()}if(!o)return;pts[e.pointerId]=p;try{CV.setPointerCapture(e.pointerId)}catch(x){}repartir()};
CV.onpointermove=function(e){if(!pts[e.pointerId]||!o||!dep)return;pts[e.pointerId]=pos(e);var l=Object.keys(pts).map(function(i){return pts[i]}),a=l[0],b=l[1];
 if(dep.n===2&&b){o.s=Math.max(24,Math.min(260,dep.s*Math.hypot(b.x-a.x,b.y-a.y)/dep.d));o.r=dep.r+Math.atan2(b.y-a.y,b.x-a.x)-dep.an}
 else{var x=dep.ox+(a.x-dep.x)/RW,y=dep.op+(a.y-dep.y)/RH;if(Math.abs(x-.5)<.025)x=.5;if(Math.abs(y-.5)<.015)y=.5;o.x=Math.max(.02,Math.min(.98,x));o.p=Math.max(.04,Math.min(.98,y))}draw()};
CV.onpointerup=CV.onpointercancel=function(e){if(!pts[e.pointerId])return;delete pts[e.pointerId];repartir();if(!Object.keys(pts).length){o=null;layout();draw()}}}
var tpCss=D.createElement("style");tpCss.textContent="#tcp .els{flex:none;max-height:17vh;overflow-y:auto;padding:2px 10px}#tcp .els:empty{display:none}#tcp .el{display:flex;align-items:center;gap:8px;margin:4px 0}#tcp .el .nm{width:72px;flex:none;font-size:11px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#tcp .el .pi{position:relative;flex:1;height:30px;border-radius:10px;background:rgba(47,111,224,.12)}#tcp .el .br{position:absolute;top:2px;bottom:2px;min-width:44px;display:flex;align-items:center;justify-content:space-between;border-radius:8px;background:linear-gradient(135deg,#ffb020,#ff7a45);color:#fff;touch-action:none;overflow:hidden}#tcp .el.on .br{background:linear-gradient(135deg,#00c2e0,#2f6fe0);box-shadow:0 0 0 2px #fff,0 0 10px rgba(47,111,224,.6)}#tcp .el .br i{width:14px;align-self:stretch;background:rgba(255,255,255,.7);border-left:5px solid transparent;border-right:5px solid transparent;background-clip:padding-box}#tcp .el .br b{font-size:11px;pointer-events:none;white-space:nowrap}";D.head.appendChild(tpCss);
function rngs(){var c=S.clips[S.sel];if(!c)return;var a=Q(".ri"),b=Q(".ro");a.min=b.min=0;a.max=b.max=c.d;a.step=b.step=.05;a.value=c.in;b.value=c.out}
function ui(){if(!R)return;var T=total(),M=MAXS();
Q(".tt").textContent=S.msg||(mm1(S.t)+" / "+mm1(T)+(T>M?"  · max "+M+" s":""));
Q(".pp").textContent=S.playing?"❚❚":"▶";
if(PH&&G.length&&S.clips.length){var x=xOfT(S.t);PH.style.transform="translateX("+x+"px)";if(S.playing){var tl=Q(".tl"),vx=x-tl.scrollLeft;if(vx>tl.clientWidth-40||vx<20)tl.scrollLeft=x-60}}
if(S.ex){var p=Math.min(100,Math.round(S.t/Math.max(.1,S.lim)*100));Q(".pg i").style.width=p+"%";Q(".pg span").textContent="Export du montage… "+p+" %"}}
function ask(ph,cb){var a=E("div","as"),i=E("input"),b=E("button","ok","OK");i.placeholder=ph;a.appendChild(i);a.appendChild(b);R.appendChild(a);i.focus();
var go=function(){var v=i.value.trim();a.remove();if(v)cb(v)};b.onclick=go;i.onkeydown=function(e){if(e.key==="Enter")go()}}
function sub(items,on,cb){var s=Q(".sub");s.innerHTML="";items.forEach(function(n,i){var b=E("button",i===on?"on":"",n);b.onclick=function(){cb(i)};s.appendChild(b)});s.classList.add("on")}

/* ── outils ── */
function split(){var q=locate(S.t);if(!q)return;var c=S.clips[q.i],p=c.in+q.off*c.sp;
if(p-c.in<.3||c.out-p<.3){toast("Place la tête de lecture au milieu du clip");return}
snap();var n=JSON.parse(JSON.stringify(c));n.in=p;c.out=p;S.clips.splice(q.i+1,0,n);S.sel=q.i+1;layout();rngs()}
function del(){if(S.clips.length<2){toast("Il faut garder au moins un clip");return}
snap();S.clips.splice(S.sel,1);S.sel=Math.max(0,S.sel-1);cur=-1;layout();rngs();goto(startOf(S.sel))}
function dup(){var c=S.clips[S.sel];if(!c)return;snap();S.clips.splice(S.sel+1,0,JSON.parse(JSON.stringify(c)));S.sel++;layout();rngs();goto(startOf(S.sel))}
function pickFile(){var cb=function(f){if(f)addFile(f,false)};
if(window.__tpick&&window.__tpick("video/*",cb))return;
var i=E("input");i.type="file";i.accept="video/*";i.onchange=function(){if(i.files&&i.files[0])addFile(i.files[0],false)};i.click()}
var SP=[.5,1,1.5,2,3],VO=[0,.5,1,1.5,2],TC=["#ffffff","#00e5ff","#ffd84a","#ff4d4d"],TP=[.2,.5,.82];
function again(){var t=S.tool;S.tool="";tool(t)}
function tool(k){var c=S.clips[S.sel],s=Q(".sub");
if(S.tool===k&&k!=="plus"){S.tool="";s.classList.remove("on");return}
S.tool=k;s.classList.remove("on");
if(k==="plus"){S.tool="";pickFile()}
else if(k==="cut"){S.tool="";split()}
else if(k==="del"){S.tool="";del()}
else if(k==="un"){S.tool="";undo()}
else if(k==="dup"){S.tool="";dup()}
else if(MT(k,c)){}else if(!c){return}
else if(k==="sp"){sub(["0.5×","1×","1.5×","2×","3×"],SP.indexOf(c.sp),function(i){snap();c.sp=SP[i];layout();goto(startOf(S.sel));again()})}
else if(k==="vo"){sub(["Muet","50%","100%","150%","200%"],VO.indexOf(c.vol),function(i){snap();c.vol=VO[i];setVol(c);again()})}
else if(k==="fl"){sub(F.map(function(f){return f[0]}),c.fl,function(i){snap();c.fl=i;draw();again()});[].forEach.call(Q(".sub").children,function(b,i){var p=E("i");if(c.th)p.style.backgroundImage="url("+c.th+")";p.style.filter=F[i][1]||"none";b.insertBefore(p,b.firstChild)})}
else if(k==="ft"){sub(["Ajuster (fond flou)","Remplir l'écran"],S.fit==="fit"?0:1,function(i){S.fit=i?"fill":"fit";draw();again()})}
else if(k==="tx"){sub(["＋ Texte","Centrer","Blanc","Cyan","Jaune","Rouge","Supprimer"],-1,function(i){var o=S.texts[S.ts];
if(i===0){ask("Ton texte…",function(v){snap();S.texts.push({t:v,a:S.t,b:S.t+3,p:.5,s:56,c:"#ffffff"});S.ts=S.texts.length-1;layout();draw();if(window.TWOW)TWOW.pickFx(v,function(fx){var q=S.texts[S.ts];if(q&&fx){snap();q.fx=fx;q.s=72;q.an=q.an||2;layout();draw()}})});return}
if(!o){toast("Ajoute d'abord un texte");return}
snap();if(i===1){o.x=.5;o.p=.5;o.r=0}else if(i<=5)o.c=TC[i-2];else{S.texts.splice(S.ts,1);S.ts=S.texts.length-1}
layout();draw()})}}

/* ── interface ── */
function build(){R=E("div");R.id="tcp";
R.innerHTML='<div class="h"><button class="bx">✕</button><b>STUDIO PRO</b><button class="bx th" aria-label="Thème clair ou sombre">🌙</button><button class="bs">Stickers ›</button><button class="ok bk">Publier</button></div><div class="pv"><canvas></canvas></div><div class="ctl"><button class="pp">▶</button><span class="tt"></span></div><div class="tl"><div class="trk"></div></div><div class="rg"><label>Début<input class="ri" type="range"></label><label>Fin<input class="ro" type="range"></label></div><div class="sub"></div><div class="tools"></div><div class="pg"><span>Export du montage…</span><div><i></i></div><button class="cx">Annuler</button></div>';
D.body.appendChild(R);R.appendChild(V);PRE=E("pre","dbgp");PRE.style.display="none";R.appendChild(PRE);
CV=Q("canvas");CV.width=RW;CV.height=RH;X=CV.getContext("2d");BC=E("canvas");BC.width=27;BC.height=48;BX=BC.getContext("2d");BGC=E("canvas");BGC.width=RW;BGC.height=RH;BGX=BGC.getContext("2d");
var TI={"tts":"<path d=\"M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v3\"/>","plus": "<path d=\"M12 5v14M5 12h14\"/>", "cut": "<circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><path d=\"M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12\"/>", "del": "<path d=\"M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6\"/>", "dup": "<rect x=\"9\" y=\"9\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1\"/>", "un": "<path d=\"M9 14 4 9l5-5\"/><path d=\"M4 9h11a5 5 0 0 1 0 10h-4\"/>", "sp": "<path d=\"M3 18a9 9 0 1 1 18 0\"/><path d=\"m12 18 5-6\"/>", "vo": "<path d=\"M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13\"/>", "fl": "<circle cx=\"9\" cy=\"9\" r=\"6\"/><circle cx=\"15\" cy=\"15\" r=\"6\"/>", "tx": "<path d=\"M5 7V5h14v2M12 5v14M9 19h6\"/>", "ft": "<rect x=\"6\" y=\"3\" width=\"12\" height=\"18\" rx=\"2\"/>","mu":"<path d=\"M9 18V5l11-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"17\" cy=\"16\" r=\"3\"/>","fx":"<path d=\"M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z\"/><path d=\"M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z\"/>","tn":"<path d=\"M4 8h13M13 4l4 4-4 4\"/><path d=\"M20 16H7M11 12l-4 4 4 4\"/>","ad":"<circle cx=\"12\" cy=\"12\" r=\"4\"/><path d=\"M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2\"/>","mi":"<path d=\"M12 3v18\"/><path d=\"M8 7 3 17h5zM16 7l5 10h-5z\"/>","st":"<circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M8.5 14c1 1.6 2.2 2.4 3.5 2.4s2.5-.8 3.5-2.4M9 9.5h.01M15 9.5h.01\"/>","an":"<path d=\"M4 19 10 5l6 14M6.5 14h7\"/><path d=\"M19 6v6M16 9h6\"/>","ou":"<path d=\"M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z\"/>"};var T=[["plus","＋","Clip"],["cut","✂","Diviser"],["del","⌫","Suppr."],["dup","⧉","Dupl."],["un","↶","Annuler"],["sp","»","Vitesse"],["vo","♪","Volume"],["mu","♫","Musique"],["fl","◐","Filtre"],["fx","✦","Effets"],["tn","⇄","Transition"],["tx","T","Texte"],["st","☺","Stickers"],["tts","♪","Voix off"],["an","Aa","Style texte"],["ft","▭","Format"],["ad","☼","Ajust."],["mi","⇋","Miroir"],["ou","★","Fin TÕÕLé"]],tb=Q(".tools");
T.forEach(function(t){var b=E("button");b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+TI[t[0]]+"</svg>"+t[2];b.onclick=function(){tool(t[0])};tb.appendChild(b)});
Q(".pp").onclick=function(){S.playing?pause():play()};tpGestes();
Q(".tl").onclick=function(e){var tl=Q(".tl"),x=e.clientX-tl.getBoundingClientRect().left+tl.scrollLeft;
for(var i=0;i<G.length;i++){if(x<=G[i].x+G[i].w+3||i===G.length-1){S.sel=i;break}}
pause();layout();rngs();goto(tOfX(x))};
Q(".ri").onpointerdown=Q(".ro").onpointerdown=function(){snap()};
Q(".ri").oninput=function(){var c=S.clips[S.sel];if(!c)return;c.in=Math.min(+this.value,c.out-.3);this.value=c.in;layout();goto(startOf(S.sel))};
Q(".ro").oninput=function(){var c=S.clips[S.sel];if(!c)return;c.out=Math.max(+this.value,c.in+.3);this.value=c.out;layout();goto(startOf(S.sel)+cl(c)-.05)};
Q(".bx").onclick=function(){if(S.ex)return;var d=S.done;shut();if(d)d(null)};
Q(".bk").onclick=function(){fin(false)};
Q(".bs").onclick=function(){fin(true)};
Q(".cx").onclick=function(){S.cancel=1;pause();if(S.onend)S.onend()};
if(!ORIG)Q(".bs").style.display="none";MTB()}
function shut(){PRE=null;try{window.TWOW&&TWOW.stopAll()}catch(e){}pause();urls.forEach(function(u){try{window.URL.revokeObjectURL(u)}catch(e){}});urls=[];hist=[];try{V.removeAttribute("src");V.load()}catch(e){}cur=-1;if(R){R.remove();R=null}S.clips=[];S.texts=[];S.tts=[];S.msg="";mtMusReset()}

/* ── export ── */
async function exp(){if(!S.clips.length)return null;
pause();await aud();var M=MAXS();if(total()>M+.3)toast("Durée limitée à "+M+" s : la fin sera coupée",4200);
S.ex=true;S.cancel=0;S.lim=Math.min(total(),M);setRes(W,H);Q(".pg").classList.add("on");
var cs=CV.captureStream(30);if(dest)dest.stream.getAudioTracks().forEach(function(t){cs.addTrack(t)});
var mt=pickMime(),rec,ch=[],res=null;
try{rec=new MediaRecorder(cs,mt?{mimeType:mt,videoBitsPerSecond:8000000,audioBitsPerSecond:192000}:{videoBitsPerSecond:8000000,audioBitsPerSecond:192000})}
catch(e){toast("Export impossible ici");S.ex=false;setRes(360,640);if(R)Q(".pg").classList.remove("on");return null}
rec.ondataavailable=function(e){if(e.data&&e.data.size)ch.push(e.data)};
var stopped=new Promise(function(ok){rec.onstop=ok});
if(gain&&actx)try{gain.disconnect(actx.destination)}catch(e){}mtMusMute(1);
try{
  goto(0);await new Promise(function(r){setTimeout(r,450)});
  if(!S.cancel){var ended=new Promise(function(ok){S.onend=ok});rec.start(500);play();await ended;S.onend=null;await OUTRO(false);
    if(rec.state!=="inactive")rec.stop();await stopped}
  if(!S.cancel){var b=new Blob(ch,{type:mt||"video/webm"});
    if(b.size>0)res=new File([b],"montage-"+Date.now()+".webm",{type:b.type});else toast("Export vide : réessaie")}
}catch(e){toast("Export impossible : "+((e&&e.message)||e))}
if(gain&&actx)try{gain.connect(actx.destination)}catch(e){}mtMusMute(0);
S.ex=false;S.onend=null;setRes(360,640);if(R)Q(".pg").classList.remove("on");draw();
return res}
async function fin(chain){if(S.busy)return;S.busy=1;
try{var c0=S.clips[0],o=c0&&SRC[c0.u],MB=window.__tvMax?window.__tvMax():18;var same=!MUS&&!mtOutOn()&&!(c0&&(c0.fx||c0.tn||c0.ad||c0.mi))&&o&&S.clips.length===1&&!S.texts.length&&!(S.tts&&S.tts.length)&&c0.in<.05&&c0.out>c0.d-.05&&c0.sp===1&&c0.vol===1&&!c0.fl&&S.fit==="fit"&&c0.d<=MAXS()+.3&&o.size<=MB*1048576;var f=same?o:await exp();if(!f)return;var d=S.done;shut();if(chain&&ORIG&&ORIG!==mine)ORIG(f,d);else if(d)d(f)}
finally{S.busy=0}}
function mine(f,done){if(D.getElementById("tcp"))return;
S.clips=[];S.texts=[];S.tts=[];S.sel=0;S.t=0;S.playing=false;S.fit="fit";S.ex=false;S.ts=-1;S.tool="";S.msg="";S.busy=0;S.cancel=0;S.done=done||function(){};cur=-1;hist=[];urls=[];
LG=[];t0=performance.now();
try{build();L("v2.7 build ok");L("fichier "+(f&&f.name)+" "+(f&&f.size)+" o type="+(f&&f.type));
if(!V.__lg){V.__lg=1;["loadstart","loadedmetadata","loadeddata","canplay","seeked","stalled","suspend","emptied","error"].forEach(function(n){V.addEventListener(n,function(){L("V:"+n+" rs="+V.readyState+" "+V.videoWidth+"x"+V.videoHeight)})})}
if(!window.__tcpErr){window.__tcpErr=1;window.addEventListener("error",function(e){L("ERR "+e.message)});window.addEventListener("unhandledrejection",function(e){L("REJET "+((e.reason&&e.reason.message)||e.reason))})}
V.onseeked=V.onloadeddata=V.oncanplay=function(){draw()};
V.onerror=function(){var e=V.error;toast("Lecture impossible pour ce clip (code "+(e?e.code:"?")+")",5000)};
(window.__tprep?window.__tprep(f):Promise.resolve(f)).then(function(g){return addFile(g||f,true)}).catch(function(e){L("ERR addFile: "+((e&&e.message)||e))})}
catch(e){L("ERR mine: "+((e&&e.message)||e))}}
setInterval(function(){if(window.tooleEdit!==mine){ORIG=window.tooleEdit;window.tooleEdit=mine}},800);
})();
/* Pendant le montage, coupe le son/lecture des vidéos du fil (sauf celles du studio) */
(function(){setInterval(function(){var open=!!document.getElementById("tcp");
document.querySelectorAll("video").forEach(function(v){if(v.dataset&&v.dataset.tcp)return;
if(open){if(v.__tm===undefined)v.__tm=v.muted;v.muted=true;if(!v.paused)v.pause()}
else if(v.__tm!==undefined){v.muted=v.__tm;delete v.__tm}})},250)})();

/*mt3-tail*/
/* Correctif : plus aucun bouton « télécharger » ne passe au-dessus d'un montage ou d'une publication */
(function(){
var st=document.createElement("style");
st.textContent=".dc-vid{position:relative;isolation:isolate;z-index:0}.tt-dl{z-index:1!important}"
+"body.tm-busy .tt-dl,body.tm-busy .tfin,body.tm-busy .tk-dw{display:none!important}";
document.head.appendChild(st);
var SEL="#tcp,#tzEd,#tzCam,#tvCap,#tvUp,.tcp-open,[id*=Publish],[id*=publish],[id*=dcPub],[id*=dcNew],[class*=pubsheet]";
setInterval(function(){var b=false;try{b=!!document.querySelector(SEL)}catch(e){}
if(document.body)document.body.classList.toggle("tm-busy",b);
if(b)document.querySelectorAll("#tcp .tt-dl,#tcp .tfin,#tvCap .tt-dl,#tvCap .tfin,#tzEd .tt-dl,#tzCam .tt-dl").forEach(function(x){x.remove()})},250);
})();

/*mt4-cam*/
/* Caméra Studio : toujours en PORTRAIT 9:16, avec filtres, effets, beauté, zoom et grille en direct */
(function(){"use strict";if(window.__tmcam)return;window.__tmcam=1;
var md=navigator.mediaDevices;if(!md||!md.getUserMedia)return;
var D=document,orig=md.getUserMedia.bind(md),CW=540,CH=960;
var FL=[["Normal",""],["Éclat","brightness(1.08) contrast(1.12) saturate(1.35)"],["N&B","grayscale(1) contrast(1.1)"],["Chaud","sepia(.3) saturate(1.5) hue-rotate(-12deg) brightness(1.05)"],["Froid","hue-rotate(18deg) saturate(1.2) brightness(1.05)"],["Vintage","sepia(.55) contrast(1.1) brightness(.95) saturate(1.2)"],["Néon","saturate(2.2) contrast(1.2) hue-rotate(160deg)"],["Rêve","brightness(1.12) saturate(1.25) contrast(.9)"],["Doré","sepia(.55) saturate(1.8) hue-rotate(-18deg) brightness(1.05)"],["Pop","saturate(2.6) contrast(1.15) brightness(1.05)"]];
var EF=["Aucun","Vignette","Étincelles","Cœurs","Drapeaux","Confettis","Flash","Glitch","Arc-en-ciel","Lueur","Zoom pulsé","Battement"];
var st={f:0,e:0,b:0,z:1,g:0,r:0};try{st.r=(+localStorage.getItem("toole_camrot")||0)%360}catch(e){}
function rnd(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
var SM=null,TM=null;
function sm(w,h){if(!SM)SM=D.createElement("canvas");if(SM.width!==w||SM.height!==h){SM.width=w;SM.height=h}return SM}
function star(x,px,py,r,a,col){x.save();x.translate(px,py);x.globalAlpha=a;x.fillStyle=col;x.beginPath();for(var i=0;i<8;i++){var q=i%2?r*.28:r,an=i*Math.PI/4;x.lineTo(Math.cos(an)*q,Math.sin(an)*q)}x.closePath();x.fill();x.restore()}
function emo(x,t,ch,n,sp){x.textAlign="center";x.textBaseline="middle";for(var i=0;i<n;i++){var ph=(t*sp+rnd(i))%1,sz=CW*(.05+.06*rnd(i+4));x.globalAlpha=Math.sin(ph*Math.PI)*.9;x.font=sz+"px 'Noto Color Emoji','Apple Color Emoji',sans-serif";x.fillText(ch,rnd(i*3+1)*CW+Math.sin(t*2+i)*CW*.03,CH-ph*CH*1.12)}x.globalAlpha=1}
function frame(x,v,t){var vw=v.videoWidth,vh=v.videoHeight;if(!vw||!vh)return false;
var rot=st.r,sw=rot%180?vh:vw,sh=rot%180?vw:vh,z=st.z,e=st.e,i,T,tx,gr;
if(e===10)z*=1+.07*Math.abs(Math.sin(t*Math.PI*1.7));else if(e===11)z*=1+.06*Math.exp(-((t*2)%1)*7);
var large=false,s=(large?Math.min(CW/sw,CH/sh):Math.max(CW/sw,CH/sh))*z;
x.fillStyle="#000";x.fillRect(0,0,CW,CH);
if(large){var f=Math.max(CW/sw,CH/sh)*1.1;x.save();x.filter="blur(18px) brightness(.6)";x.translate(CW/2,CH/2);x.rotate(rot*Math.PI/180);x.scale(f,f);x.drawImage(v,-vw/2,-vh/2);x.restore()}
x.save();x.filter=FL[st.f][1]||"none";x.translate(CW/2,CH/2);x.rotate(rot*Math.PI/180);x.scale(s,s);x.drawImage(v,-vw/2,-vh/2);x.restore();x.filter="none";
if(st.b){T=sm(CW>>3,CH>>3);T.getContext("2d").drawImage(x.canvas,0,0,T.width,T.height);x.globalAlpha=.32;x.drawImage(T,0,0,CW,CH);x.globalAlpha=1;x.globalCompositeOperation="soft-light";x.fillStyle="rgba(255,225,215,.2)";x.fillRect(0,0,CW,CH);x.globalCompositeOperation="source-over"}
if(e===1){gr=x.createRadialGradient(CW/2,CH/2,CW*.25,CW/2,CH/2,CH*.7);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,.7)");x.fillStyle=gr;x.fillRect(0,0,CW,CH)}
else if(e===2){for(i=0;i<24;i++){var ph=(t*.35+rnd(i))%1,r=CW*(.012+rnd(i*5)*.02),al=Math.sin(ph*Math.PI)*(.55+.45*Math.sin(t*9+i));star(x,rnd(i*3+1)*CW+Math.sin(t*2+i)*CW*.02,CH-ph*CH*1.1,r*2.2,Math.max(0,al),i%3?"#fff6c2":"#9fe8ff")}}
else if(e===3)emo(x,t,"❤️",10,.25);
else if(e===4)emo(x,t,"🇧🇫",9,.22);
else if(e===5){var cs=["#ff3b6b","#ffd400","#00e5ff","#4ade80","#a78bfa","#ffffff"];for(i=0;i<36;i++){var p2=(t*.4+rnd(i*2))%1;x.save();x.translate(rnd(i*3)*CW+Math.sin(t*3+i)*20,-20+p2*(CH+40));x.rotate(t*4+i);x.fillStyle=cs[i%6];x.fillRect(-5,-8,10,16);x.restore()}}
else if(e===6){var a=Math.pow(Math.max(0,Math.sin(t*Math.PI*1.4)),10)*.6;if(a>.01){x.fillStyle="rgba(255,255,255,"+a+")";x.fillRect(0,0,CW,CH)}}
else if(e===7){var f=Math.floor(t*12);if(rnd(Math.floor(t*3))>.45){T=sm(CW,CH);tx=T.getContext("2d");tx.drawImage(x.canvas,0,0);for(i=0;i<6;i++){var y=rnd(f*7+i)*CH,h=8+rnd(f*3+i)*CH*.06,sh2=(rnd(f*5+i)-.5)*CW*.14;x.drawImage(T,0,y,CW,h,sh2,y,CW,h)}x.fillStyle="rgba(0,255,255,.07)";x.fillRect(0,0,CW,CH);x.fillStyle="rgba(255,0,90,.06)";x.fillRect(CW*.015,0,CW,CH)}}
else if(e===8){gr=x.createLinearGradient(0,0,CW,CH);for(i=0;i<=4;i++)gr.addColorStop(i/4,"hsl("+((t*90+i*70)%360)+",95%,55%)");x.globalCompositeOperation="soft-light";x.globalAlpha=.8;x.fillStyle=gr;x.fillRect(0,0,CW,CH);x.globalAlpha=1;x.globalCompositeOperation="source-over"}
else if(e===9){T=sm(CW>>3,CH>>3);T.getContext("2d").drawImage(x.canvas,0,0,T.width,T.height);x.globalCompositeOperation="screen";x.globalAlpha=.3+.12*Math.sin(t*3);x.drawImage(T,0,0,CW,CH);x.globalAlpha=1;x.globalCompositeOperation="source-over"}
return true}
function wrap(src,face){
if(!(st.f||st.e||st.b||st.z>1||st.r))return src;
if(!(st.f||st.e||st.b||st.z>1||st.r))return src;
if(!(st.f||st.e||st.b||st.z>1||st.r))return src;
if(!(st.f||st.e||st.b||st.z>1||st.r))return src;
if(!(st.f||st.e||st.b||st.z>1||st.r))return src;
if(!(st.f||st.e||st.b||st.z>1||st.r))return src;
if(!(st.f||st.e||st.b||st.z>1||st.r))return src;
var vt=src.getVideoTracks()[0];if(!vt)return src;
try{var cp=vt.getCapabilities&&vt.getCapabilities();if(cp&&cp.zoom&&vt.applyConstraints)vt.applyConstraints({advanced:[{zoom:cp.zoom.min}]}).catch(function(){})}catch(e){}
var v=D.createElement("video");v.muted=true;v.defaultMuted=true;v.playsInline=true;v.setAttribute("playsinline","");v.dataset.tcp="1";
v.style.cssText="position:fixed;left:0;top:0;width:4px;height:4px;opacity:.02;pointer-events:none;z-index:-1";
v.srcObject=new MediaStream([vt]);D.body.appendChild(v);var pl=v.play();if(pl&&pl.catch)pl.catch(function(){});
var cv=D.createElement("canvas");cv.width=CW;cv.height=CH;var x=cv.getContext("2d",{alpha:false});
var out=cv.captureStream(30),ot=out.getVideoTracks()[0];
src.getAudioTracks().forEach(function(a){out.addTrack(a)});
var alive=true,t0=performance.now(),last=0,hinted=0;
function kill(){if(!alive)return;alive=false;try{src.getTracks().forEach(function(t){try{t.stop()}catch(e){}})}catch(e){}try{v.srcObject=null;v.remove()}catch(e){}}
var os=ot.stop.bind(ot);ot.stop=function(){kill();try{os()}catch(e){}};
(function loop(now){if(!alive)return;
if(!D.getElementById("tzCam")){kill();return}
requestAnimationFrame(loop);
if(now-last<28)return;last=now;
if(frame(x,v,(performance.now()-t0)/1000)&&!hinted&&v.videoWidth>v.videoHeight&&!st.r){hinted=1;mini("Image couchée ? Appuie sur ↻ Rotation")}})(performance.now());
return out}
md.getUserMedia=function(c){
var cam=D.getElementById("tzCam");
if(!(c&&c.video)||!cam)return orig(c);
var face=c.video&&c.video.facingMode;if(face&&typeof face==="object")face=face.ideal||face.exact;face=face||"user";
var nc={audio:c.audio,video:{facingMode:face,width:{ideal:1280},height:{ideal:720},frameRate:{ideal:30}}};
return orig(nc).catch(function(){return orig(c)}).then(function(s){return wrap(s,face)})};
/* interface */
function mini(m){var c=D.getElementById("tzCam");if(!c)return;var d=D.createElement("div");d.textContent=m;d.style.cssText="position:absolute;left:16px;right:16px;top:30%;z-index:6;padding:10px;border-radius:14px;background:rgba(15,23,42,.9);color:#fff;font:600 14px sans-serif;text-align:center;pointer-events:none";c.appendChild(d);setTimeout(function(){d.remove()},2200)}
var css=D.createElement("style");css.textContent=
"#tzCam .tmr{position:absolute;right:8px;top:calc(env(safe-area-inset-top,0px) + 76px);display:flex;flex-direction:column;gap:12px;z-index:4}"
+"#tzCam .tmr button{border:0;background:none;color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;font-weight:700;text-shadow:0 1px 5px #000;width:54px;padding:0}"
+"#tzCam .tmr button i{font-style:normal;width:42px;height:42px;border-radius:50%;background:rgba(0,0,0,.45);border:1px solid rgba(255,255,255,.25);display:grid;place-items:center;font-size:20px}"
+"#tzCam .tmr button.on i{background:linear-gradient(135deg,#00e5ff,#2f6fe0);border-color:#fff}"
+"#tzCam .tmp{position:absolute;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 150px);z-index:4;display:none;align-items:center;gap:8px;overflow-x:auto;padding:12px;background:linear-gradient(transparent,rgba(0,0,0,.6))}"
+"#tzCam .tmp.on{display:flex}#tzCam .tmp input{width:100%;accent-color:#00e5ff}"
+"#tzCam .tmp button{flex:none;border:0;border-radius:16px;padding:8px 14px;background:rgba(255,255,255,.16);color:#fff;font-weight:800;font-size:13px}#tzCam .tmp button.on{background:#fff;color:#0a2a66}"
+"#tzCam .tmg{position:absolute;inset:0;pointer-events:none;z-index:1;display:none;background:linear-gradient(90deg,transparent calc(33.3% - 1px),rgba(255,255,255,.35) 33.3%,transparent calc(33.3% + 1px),transparent calc(66.6% - 1px),rgba(255,255,255,.35) 66.6%,transparent calc(66.6% + 1px)),linear-gradient(transparent calc(33.3% - 1px),rgba(255,255,255,.35) 33.3%,transparent calc(33.3% + 1px),transparent calc(66.6% - 1px),rgba(255,255,255,.35) 66.6%,transparent calc(66.6% + 1px))}"
+"#tzCam .tmg.on{display:block}#tzCam.rc .tmr,#tzCam.rc .tmp{opacity:0;pointer-events:none}";
D.head.appendChild(css);
function build(cam){if(cam.querySelector(".tmr"))return;
var rail=D.createElement("div"),pn=D.createElement("div"),gr=D.createElement("div"),mode="",bt={};
rail.className="tmr";pn.className="tmp";gr.className="tmg";
function chips(list,key){pn.innerHTML="";list.forEach(function(n,i){var b=D.createElement("button");b.textContent=Array.isArray(n)?n[0]:n;if(st[key]===i)b.className="on";b.onclick=function(){st[key]=i;[].forEach.call(pn.children,function(y){y.className=""});b.className="on"};pn.appendChild(b)})}
function show(m){if(mode===m){mode="";pn.classList.remove("on");mark();return}
mode=m;pn.classList.add("on");
if(m==="e")chips(EF,"e");else if(m==="f")chips(FL,"f");
else{pn.innerHTML="";var r=D.createElement("input");r.type="range";r.min=1;r.max=3;r.step=.05;r.value=st.z;r.oninput=function(){st.z=+r.value};pn.appendChild(r)}
mark()}
function mark(){bt.e.className=mode==="e"||st.e?"on":"";bt.f.className=mode==="f"||st.f?"on":"";bt.z.className=mode==="z"||st.z>1?"on":"";bt.b.className=st.b?"on":"";bt.g.className=gr.classList.contains("on")?"on":""}
[["e","✨","Effets",function(){show("e")}],["f","🎨","Filtres",function(){show("f")}],["b","💆","Beauté",function(){st.b=st.b?0:1;mini(st.b?"Beauté activée":"Beauté désactivée");mark()}],["z","🔍","Zoom",function(){show("z")}],["r","↻","Rotation",function(){st.r=(st.r+90)%360;try{localStorage.setItem("toole_camrot",String(st.r))}catch(e){}mini("Rotation "+st.r+"°")}],["g","▦","Grille",function(){gr.classList.toggle("on");mark()}]].forEach(function(a){
var b=D.createElement("button");b.innerHTML="<i>"+a[1]+"</i><span>"+a[2]+"</span>";b.onclick=function(ev){ev.stopPropagation();a[3]()};rail.appendChild(b);bt[a[0]]=b});
cam.appendChild(gr);cam.appendChild(rail);cam.appendChild(pn);mark()}
new MutationObserver(function(){var c=D.getElementById("tzCam");if(c&&!c.querySelector(".tmr"))build(c)}).observe(D.body,{childList:true});
})();

/* Pendant le montage : coupe le son et la lecture du fil Découvrir et de tout média extérieur */
(function(){
var P=HTMLMediaElement.prototype,op=P.play;
function ed(){var v=null;document.querySelectorAll("video").forEach(function(x){if(x.__ed&&x.isConnected&&x.getClientRects().length)v=x});return v}
function root(v){var o=v;while(o&&o!==document.body&&getComputedStyle(o).position!=="fixed")o=o.parentElement;return(o&&o!==document.body)?o:null}
function foreign(m,r){return !m.__ed&&!(m.dataset&&m.dataset.tcp)&&!(r&&r.contains(m))}
P.play=function(){var v=ed();if(v&&foreign(this,root(v))){try{this.pause();this.muted=true}catch(e){}return Promise.resolve()}return op.apply(this,arguments)};
setInterval(function(){var v=ed();if(!v)return;var r=root(v);
document.querySelectorAll("video,audio").forEach(function(m){if(foreign(m,r)&&!m.paused){try{m.pause();m.muted=true}catch(e){}}})},250);
})();
