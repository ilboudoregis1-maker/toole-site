(function(){
if(window.__face2)return;window.__face2=1;
var fl=null,st="Visage : chargement…",last=null,sel=-1,open=false,ovl=null,octx=null;
var PAL=[
 {n:"Faso",a:"#EF2B2D",b:"#009E49",c:"#FCD116"},
 {n:"Néon",a:"#00e5ff",b:"#ff3d9a",c:"#ffd166"},
 {n:"Or",a:"#ffd700",b:"#b8860b",c:"#fff3b0"},
 {n:"Rose",a:"#ff7eb6",b:"#ffb3d1",c:"#ffffff"},
 {n:"Nuit",a:"#1b1b2f",b:"#2e2e4d",c:"#7fe3ff"},
 {n:"Blanc",a:"#ffffff",b:"#dddddd",c:"#111111"},
 {n:"Vert",a:"#7CFF6B",b:"#2f8f3a",c:"#0b3d0b"},
 {n:"Violet",a:"#b388ff",b:"#6a3fd6",c:"#f3e8ff"},
 {n:"Feu",a:"#ff5a1f",b:"#ffb000",c:"#ff2e63"},
 {n:"Océan",a:"#00b4d8",b:"#0077b6",c:"#caf0f8"}
];
var KIND=["Lunettes","Oreilles","Couronne","Moustache","Nez","Bonnet","Bandeau","Lunettes fines","Cornes","Papillon"];
function map(p,vw,vh,W,H){
  var large=vw/vh>.62,s=large?Math.min(W/vw,H/vh):Math.max(W/vw,H/vh);
  return [W/2+(p.x*vw-vw/2)*s,H/2+(p.y*vh-vh/2)*s]}
function draw1(c,k,pal,L,vw,vh,W,H){
  var P=function(i){return map(L[i],vw,vh,W,H)};
  var eyeL=[(P(33)[0]+P(133)[0])/2,(P(33)[1]+P(133)[1])/2],eyeR=[(P(263)[0]+P(362)[0])/2,(P(263)[1]+P(362)[1])/2];
  var d=Math.hypot(eyeR[0]-eyeL[0],eyeR[1]-eyeL[1]),ang=Math.atan2(eyeR[1]-eyeL[1],eyeR[0]-eyeL[0]);
  var top=P(10),nose=P(1),chin=P(152),mL=P(61),mR=P(291),eL=P(234),eR=P(454);
  c.save();c.lineJoin="round";c.lineCap="round";
  if(k===0||k===7){
    var R=d*(k===0?.27:.22),lw=Math.max(2,d*(k===0?.05:.025));
    c.strokeStyle=pal.a;c.fillStyle=k===0?pal.b+"55":"rgba(255,255,255,.08)";c.lineWidth=lw;
    [eyeL,eyeR].forEach(function(e){c.beginPath();c.ellipse(e[0],e[1],R,R*.72,ang,0,Math.PI*2);c.fill();c.stroke()});
    c.beginPath();c.moveTo(eyeL[0]+R,eyeL[1]);c.lineTo(eyeR[0]-R,eyeR[1]);c.stroke()}
  else if(k===1){
    c.fillStyle=pal.a;c.strokeStyle=pal.b;c.lineWidth=Math.max(2,d*.03);
    [[eL,-1],[eR,1]].forEach(function(q){var e=q[0],s=q[1],h=d*.9,w=d*.45;
      c.beginPath();c.moveTo(e[0]+s*w*.1,e[1]-d*.1);c.lineTo(e[0]+s*w*.6,e[1]-h);c.lineTo(e[0]+s*w*1.1,e[1]-d*.1);c.closePath();c.fill();c.stroke()})}
  else if(k===2){
    var cw=d*1.5;c.fillStyle=pal.c;c.strokeStyle=pal.a;c.lineWidth=Math.max(2,d*.03);
    c.beginPath();c.moveTo(top[0]-cw/2,top[1]);
    for(var i=0;i<=4;i++){var x=top[0]-cw/2+cw*i/4,hh=(i%2?d*.25:d*.55);c.lineTo(x,top[1]-hh)}
    c.lineTo(top[0]+cw/2,top[1]);c.closePath();c.fill();c.stroke()}
  else if(k===3){
    c.strokeStyle=pal.a;c.lineWidth=Math.max(3,d*.09);
    var up=P(0);c.beginPath();c.moveTo(mL[0],mL[1]);c.quadraticCurveTo(up[0],up[1]+d*.1,mR[0],mR[1]);c.stroke()}
  else if(k===4){
    var rr=d*.13;c.fillStyle=pal.a;c.beginPath();c.arc(nose[0],nose[1],rr,0,Math.PI*2);c.fill();
    c.fillStyle="rgba(255,255,255,.6)";c.beginPath();c.arc(nose[0]-rr*.3,nose[1]-rr*.3,rr*.3,0,Math.PI*2);c.fill()}
  else if(k===5){
    var w=Math.hypot(eR[0]-eL[0],eR[1]-eL[1]),bx=top[0],by=top[1]-w*.05;
    c.fillStyle=pal.a;c.beginPath();c.arc(bx,by,w*.62,Math.PI,0);c.lineTo(bx+w*.62,by+w*.12);c.lineTo(bx-w*.62,by+w*.12);c.closePath();c.fill();
    c.fillStyle=pal.b;for(var j=-3;j<=3;j+=2){c.fillRect(bx+j*w*.1-w*.04,by-w*.6,w*.08,w*.72)}}
  else if(k===6){
    var bw=Math.hypot(eR[0]-eL[0],eR[1]-eL[1])*.9,bh=d*.22,fx=top[0],fy=top[1]+d*.05;
    c.save();c.translate(fx,fy);c.rotate(ang);
    for(var q=-4;q<=4;q++){c.fillStyle=(q%2?pal.a:pal.b);c.fillRect(q*bw/8,-bh/2,bw/8,bh)}
    c.restore()}
  else if(k===8){
    c.fillStyle=pal.a;c.strokeStyle=pal.b;c.lineWidth=Math.max(2,d*.03);
    [[eL,-1],[eR,1]].forEach(function(q){var e=q[0],s=q[1];
      c.beginPath();c.moveTo(e[0],e[1]-d*.2);c.quadraticCurveTo(e[0]+s*d*.5,e[1]-d*.9,e[0]+s*d*.15,e[1]-d*.95);c.quadraticCurveTo(e[0]+s*d*.25,e[1]-d*.5,e[0]-s*d*.05,e[1]-d*.15);c.closePath();c.fill();c.stroke()})}
  else if(k===9){
    var pw=d*.5,py=chin[1]+d*.1,pcx=chin[0];
    c.fillStyle=pal.a;c.strokeStyle=pal.b;c.lineWidth=Math.max(2,d*.03);
    [-1,1].forEach(function(s){c.beginPath();c.moveTo(pcx,py);c.lineTo(pcx+s*pw,py-pw*.5);c.lineTo(pcx+s*pw,py+pw*.5);c.closePath();c.fill();c.stroke()});
    c.fillStyle=pal.c;c.beginPath();c.arc(pcx,py,d*.07,0,Math.PI*2);c.fill()}
  c.restore()}
function ensureOvl(){
  var cam=document.querySelector("#tzCam"),s=cam&&cam.querySelector(".cv");if(!s)return null;
  if(!ovl||!ovl.isConnected){ovl=document.createElement("canvas");octx=ovl.getContext("2d");
    ovl.style.cssText="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none;z-index:2";
    s.parentNode.appendChild(ovl)}
  if(ovl.width!==s.width||ovl.height!==s.height){ovl.width=s.width;ovl.height=s.height}
  return {c:octx,W:ovl.width,H:ovl.height,v:document.querySelector("#tzCam video")}}
function frameLoop(){
  var o=ensureOvl();
  if(o){o.c.clearRect(0,0,o.W,o.H);
    if(sel>=0&&last&&o.v&&o.v.videoWidth){
      draw1(o.c,Math.floor(sel/10),PAL[sel%10],last,o.v.videoWidth,o.v.videoHeight,o.W,o.H)}}
  requestAnimationFrame(frameLoop)}
function thumbDraw(tc,tw,th,k,pal,L,v){
  var vw=v.videoWidth,vh=v.videoHeight,large=vw/vh>.62,s=large?Math.min(tw/vw,th/vh):Math.max(tw/vw,th/vh);
  var dw=vw*s,dh=vh*s;
  tc.clearRect(0,0,tw,th);tc.drawImage(v,(tw-dw)/2,(th-dh)/2,dw,dh);
  if(L)draw1(tc,k,pal,L,vw,vh,tw,th)}
function panel(){
  var cam=document.querySelector("#tzCam");if(!cam)return;
  var tray=document.getElementById("snapTray");
  if(tray&&tray.children[1]&&!document.getElementById("faceBtn")){
    var bar=tray.children[1];
    var fb=document.createElement("button");fb.id="faceBtn";fb.textContent="Filtres";
    fb.style.cssText="border:1px solid rgba(0,229,255,.45);border-radius:14px;padding:8px 12px;background:rgba(5,11,24,.7);color:#7fe3ff;font:700 12px sans-serif;white-space:nowrap";
    fb.onclick=function(e){e.stopPropagation();open=!open;var g=document.getElementById("faceGrid");if(g)g.style.display=open?"grid":"none"};
    bar.insertBefore(fb,bar.children[bar.children.length-1]);
  }
  if(document.getElementById("faceGrid"))return;
  var g=document.createElement("div");g.id="faceGrid";
  g.style.cssText="display:none;grid-template-columns:repeat(4,1fr);gap:6px;position:absolute;left:8px;right:8px;bottom:200px;max-height:48vh;overflow-y:auto;padding:8px;border-radius:16px;background:rgba(5,11,24,.9);border:1px solid rgba(0,229,255,.35);z-index:8;box-sizing:border-box";
  var none=document.createElement("button");none.textContent="Aucun";none.style.cssText=btnCss();none.onclick=function(e){e.stopPropagation();sel=-1};
  g.appendChild(none);
  for(var i=0;i<100;i++){(function(i){
    var cell=document.createElement("div");cell.style.cssText="display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer";
    var cv=document.createElement("canvas");cv.width=96;cv.height=128;cv.dataset.i=i;
    cv.style.cssText="width:100%;aspect-ratio:3/4;border-radius:10px;border:1px solid rgba(0,229,255,.3);background:#000";
    var lab=document.createElement("div");lab.textContent=KIND[Math.floor(i/10)]+" · "+PAL[i%10].n;
    lab.style.cssText="font:600 9px sans-serif;color:#7fe3ff;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%";
    cell.appendChild(cv);cell.appendChild(lab);
    cell.onclick=function(e){e.stopPropagation();sel=i};
    g.appendChild(cell)})(i)}
  cam.appendChild(g);
  setInterval(function(){
    if(!open)return;
    var v=document.querySelector("#tzCam video");if(!v||!v.videoWidth)return;
    var cvs=g.querySelectorAll("canvas");
    cvs.forEach(function(cv){var i=+cv.dataset.i;thumbDraw(cv.getContext("2d"),cv.width,cv.height,Math.floor(i/10),PAL[i%10],last,v)});
  },700);
}
function btnCss(){return "border:1px solid rgba(0,229,255,.4);border-radius:12px;padding:6px 8px;background:rgba(5,11,24,.7);color:#7fe3ff;font:600 11px sans-serif;white-space:nowrap"}
async function init(){
  try{
    st="Visage : chargement du moteur…";
    var m=await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14");
    var fs=await m.FilesetResolver.forVisionTasks("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm");
    st="Visage : chargement du modèle…";
    fl=await m.FaceLandmarker.createFromOptions(fs,{baseOptions:{modelAssetPath:"models/face_landmarker.task",delegate:"CPU"},runningMode:"VIDEO",numFaces:1});
    st="Visage : prêt";
  }catch(e){st="Visage : erreur — "+String((e&&e.message)||e).slice(0,90)}}
init();
requestAnimationFrame(frameLoop);
setInterval(function(){
  panel();
  var v=document.querySelector("#tzCam video");
  if(!fl||!v||!v.videoWidth||v.readyState<2)return;
  try{var r=fl.detectForVideo(v,performance.now());last=(r.faceLandmarks&&r.faceLandmarks[0])||null;
    st="Visage : prêt — "+(last?1:0)+" visage(s)"+(sel>=0?" · "+KIND[Math.floor(sel/10)]+" "+PAL[sel%10].n:"")}
  catch(e){st="Visage : détection — "+String((e&&e.message)||e).slice(0,80)}
},90);
})();
