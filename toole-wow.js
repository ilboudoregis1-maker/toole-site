/* TÕÕLé WOW — stickers vectoriels animés, styles de texte (flamme, eau, foudre…) et voix off.
   Utilisé par l'éditeur vidéo (toole-capcut.js) et par le studio de statuts (toole-status.js). */
(function(){
"use strict";
if(window.TWOW)return;
var M=Math,sin=M.sin,cos=M.cos,PI=M.PI,TAU=PI*2;
function rnd(n){var x=sin(n*127.1+311.7)*43758.5453;return x-M.floor(x)}
function lerp(a,b,t){return a+(b-a)*t}
function lg(x,y0,y1,st){var g=x.createLinearGradient(0,y0,0,y1);st.forEach(function(s){g.addColorStop(s[0],s[1])});return g}
function rg(x,cx,cy,r0,r1,st){var g=x.createRadialGradient(cx,cy,r0,cx,cy,r1);st.forEach(function(s){g.addColorStop(s[0],s[1])});return g}
function star(x,cx,cy,R,r,n,rot){x.beginPath();for(var i=0;i<n*2;i++){var a=rot+i*PI/n-PI/2,rr=i%2?r:R;x[i?"lineTo":"moveTo"](cx+cos(a)*rr,cy+sin(a)*rr)}x.closePath()}
function spark(x,cx,cy,r,a){if(a<=0)return;x.save();x.globalAlpha*=a;x.beginPath();x.moveTo(cx,cy-r);x.quadraticCurveTo(cx,cy,cx+r,cy);x.quadraticCurveTo(cx,cy,cx,cy+r);x.quadraticCurveTo(cx,cy,cx-r,cy);x.quadraticCurveTo(cx,cy,cx,cy-r);x.fillStyle="#fff";x.shadowColor="#fff";x.shadowBlur=r*.8;x.fill();x.restore()}
function fl(x,w,h,yo,tx,k){x.beginPath();x.moveTo(0,yo);x.bezierCurveTo(-w*1.3,yo-h*.02,-w*.95,yo-h*.62,tx,yo-h);x.bezierCurveTo(w*.15+k*w*.3,yo-h*.6,w*1.3,yo-h*.4,0,yo);x.closePath()}
function heartPath(x,u){x.beginPath();x.moveTo(0,u*.78);x.bezierCurveTo(-u*1.25,u*.1,-u*.8,-u*.9,0,-u*.32);x.bezierCurveTo(u*.8,-u*.9,u*1.25,u*.1,0,u*.78);x.closePath()}
function jag(x,x0,y0,x1,y1,n,amp,seed){x.beginPath();x.moveTo(x0,y0);for(var i=1;i<n;i++){var f=i/n;x.lineTo(lerp(x0,x1,f)+(rnd(seed+i*3.1)-.5)*amp,lerp(y0,y1,f)+(rnd(seed+i*5.7)-.5)*amp*.5)}x.lineTo(x1,y1)}
function bolt(x,x0,y0,x1,y1,n,amp,seed,wd,col){x.save();x.lineCap="round";x.lineJoin="round";x.globalCompositeOperation="lighter";x.strokeStyle=col||"rgba(80,160,255,.6)";x.lineWidth=wd*4;x.shadowColor=col||"#5aa8ff";x.shadowBlur=wd*7;jag(x,x0,y0,x1,y1,n,amp,seed);x.stroke();x.strokeStyle="#fff";x.lineWidth=wd;x.shadowBlur=0;jag(x,x0,y0,x1,y1,n,amp,seed);x.stroke();x.restore()}
function badgeText(x,txt,size,fill,stroke,y){x.save();x.font='900 '+size+'px "Exo 2",Impact,"Arial Black",system-ui,sans-serif';x.textAlign="center";x.textBaseline="middle";x.lineJoin="round";x.lineWidth=size*.2;x.strokeStyle=stroke;x.strokeText(txt,0,y||0);x.fillStyle=fill;x.fillText(txt,0,y||0);x.restore()}

/* ============ STICKERS (dessinés au centre, demi-taille = u) ============ */
var FG=document.createElement("canvas");FG.width=240;FG.height=160;
var ST={};
ST.flame=function(x,u,t){
  x.fillStyle=rg(x,0,u*.3,u*.1,u*1.15,[[0,"rgba(255,150,0,.5)"],[1,"rgba(255,80,0,0)"]]);x.fillRect(-u*1.3,-u*1.3,u*2.6,u*2.6);
  var L=[["#d90a00","#ff5a00",1],["#ff7a00","#ffb800",.76],["#ffd000","#fff6a8",.5]],yo=u*.95;
  [-1,1].forEach(function(s,j){var h=u*.95*(1+sin(t*9+j*2)*.1),w=u*.3;x.save();x.translate(s*u*.55,0);fl(x,w,h,yo,s*u*.1+sin(t*6+j)*u*.06,s*.3);x.fillStyle=lg(x,yo-h,yo,[[0,"#ffb800"],[1,"#e11d00"]]);x.fill();x.restore()});
  L.forEach(function(l,i){var h=u*1.75*l[2]*(1+sin(t*8+i*1.7)*.07),w=u*.64*l[2]*(1+sin(t*6+i)*.05),tx=sin(t*5+i*2)*u*.13*l[2];fl(x,w,h,yo-i*u*.02,tx,sin(t*7+i));x.fillStyle=lg(x,yo-h,yo,[[0,l[1]],[1,l[0]]]);x.fill()});
  for(var i=0;i<7;i++){var p=(t*.8+rnd(i))%1;x.globalAlpha=1-p;x.fillStyle="#ffd36b";x.beginPath();x.arc((rnd(i+5)-.5)*u*1.1+sin(t*4+i)*u*.08,u*.2-p*u*1.2,u*.035+u*.03*rnd(i+9),0,TAU);x.fill()}x.globalAlpha=1};
ST.fireball=function(x,u,t){
  x.save();x.globalCompositeOperation="lighter";
  for(var i=0;i<10;i++){x.save();x.rotate(i*TAU/10+t*.9);x.translate(0,-u*.3);var h=u*(.7+.18*sin(t*9+i*1.3)),w=u*.2;fl(x,w,h,0,sin(t*6+i)*u*.07,sin(i));x.fillStyle=lg(x,-h,0,[[0,"rgba(255,210,60,.9)"],[1,"rgba(255,60,0,.9)"]]);x.fill();x.restore()}
  x.restore();
  x.fillStyle=rg(x,-u*.1,-u*.1,u*.05,u*.6,[[0,"#fffbd0"],[.35,"#ffd21a"],[.75,"#ff6a00"],[1,"#c40000"]]);x.shadowColor="#ff7a00";x.shadowBlur=u*.4;x.beginPath();x.arc(0,0,u*(.5+.03*sin(t*10)),0,TAU);x.fill()};
ST.boom=function(x,u,t){
  var R=u*(.95+.04*sin(t*14));star(x,0,0,R,R*.62,12,t*.6);x.fillStyle=rg(x,0,0,u*.1,u,[[0,"#fff7a0"],[.5,"#ffb400"],[1,"#ff3a00"]]);x.fill();x.lineJoin="round";x.lineWidth=u*.07;x.strokeStyle="#7a0f00";x.stroke();
  x.save();x.rotate(-.14);badgeText(x,"BOOM",u*.5,"#fff","#7a0f00");x.restore()};
ST.drop=function(x,u,t){
  for(var k=0;k<2;k++){var p=(t*.9+k*.5)%1;x.globalAlpha=(1-p)*.6;x.strokeStyle="#7fe3ff";x.lineWidth=u*.05;x.beginPath();x.ellipse(0,u*.95,u*(.2+p*.8),u*(.07+p*.12),0,0,TAU);x.stroke()}x.globalAlpha=1;
  var s=1+.05*sin(t*5);x.save();x.translate(0,-u*.05);x.scale(s,2-s);
  x.beginPath();x.moveTo(0,-u*.95);x.bezierCurveTo(u*.25,-u*.5,u*.7,-u*.1,u*.7,u*.28);x.arc(0,u*.28,u*.7,0,PI);x.bezierCurveTo(-u*.7,-u*.1,-u*.25,-u*.5,0,-u*.95);x.closePath();
  x.fillStyle=lg(x,-u,u,[[0,"#aef2ff"],[.5,"#1fb6ff"],[1,"#0a48d0"]]);x.shadowColor="#2fb8ff";x.shadowBlur=u*.35;x.fill();x.shadowBlur=0;
  x.fillStyle="rgba(255,255,255,.75)";x.beginPath();x.ellipse(-u*.28,u*.05,u*.1,u*.26,.35,0,TAU);x.fill();x.fillStyle="rgba(255,255,255,.5)";x.beginPath();x.arc(-u*.2,-u*.28,u*.05,0,TAU);x.fill();x.restore()};
ST.wave=function(x,u,t){
  x.save();x.beginPath();x.arc(0,0,u*.88,0,TAU);x.clip();x.fillStyle=lg(x,-u,u,[[0,"#d8f8ff"],[1,"#baf0ff"]]);x.fillRect(-u,-u,u*2,u*2);
  [["#56d0ff",.05,3,.02],["#1c8cf0",.06,4.2,.18],["#0a4fd0",.07,5,.36]].forEach(function(w,i){x.beginPath();x.moveTo(-u,u);for(var px=-u;px<=u;px+=u*.05)x.lineTo(px,-u*.1+w[3]*u+sin(px/u*4+t*w[2]+i)*u*w[1]);x.lineTo(u,u);x.closePath();x.fillStyle=w[0];x.fill()});
  x.restore();x.lineWidth=u*.09;x.strokeStyle="#fff";x.beginPath();x.arc(0,0,u*.88,0,TAU);x.stroke();x.lineWidth=u*.03;x.strokeStyle="#1c8cf0";x.beginPath();x.arc(0,0,u*.93,0,TAU);x.stroke()};
ST.bubbles=function(x,u,t){
  for(var i=0;i<9;i++){var p=(t*(.28+rnd(i)*.2)+rnd(i+4))%1,r=u*(.13+.2*rnd(i+8)),px=(rnd(i+2)-.5)*u*1.5+sin(t*2+i)*u*.08,py=u*.95-p*u*1.9;
    x.globalAlpha=p>.88?(1-p)/.12:1;x.fillStyle=rg(x,px-r*.3,py-r*.3,r*.1,r,[[0,"rgba(255,255,255,.9)"],[.4,"rgba(150,225,255,.35)"],[1,"rgba(40,150,255,.55)"]]);x.beginPath();x.arc(px,py,r,0,TAU);x.fill();x.strokeStyle="rgba(255,255,255,.85)";x.lineWidth=u*.025;x.stroke()}x.globalAlpha=1};
var BP=[[.25,-1],[-.52,.12],[-.08,.12],[-.3,1],[.56,-.24],[.1,-.24],[.46,-1]];
function boltPath(x,u,s){x.beginPath();BP.forEach(function(p,i){x[i?"lineTo":"moveTo"](p[0]*u*s,p[1]*u*s)});x.closePath()}
ST.bolt=function(x,u,t){
  var f=rnd(M.floor(t*9))>.55?1:0;
  x.fillStyle=rg(x,0,0,u*.1,u*1.2,[[0,"rgba(255,230,90,"+(.5+f*.4)+")"],[1,"rgba(255,160,0,0)"]]);x.fillRect(-u*1.3,-u*1.3,u*2.6,u*2.6);
  boltPath(x,u,.95);x.fillStyle=lg(x,-u,u,[[0,"#fffbd0"],[.5,"#ffd21a"],[1,"#ff8a00"]]);x.shadowColor="#ffb800";x.shadowBlur=u*(.3+f*.4);x.fill();x.shadowBlur=0;x.lineJoin="round";x.lineWidth=u*.06;x.strokeStyle=f?"#fff":"#9a4a00";x.stroke();
  for(var i=0;i<3;i++)spark(x,(rnd(i+M.floor(t*5))-.5)*u*1.4,(rnd(i+20)-.5)*u*1.6,u*.1,.8)};
ST.storm=function(x,u,t){
  var f=rnd(M.floor(t*3))>.45&&((t*3)%1)<.35;
  x.fillStyle="rgba(120,200,255,.8)";x.lineWidth=u*.03;x.strokeStyle="rgba(150,210,255,.8)";for(var i=0;i<9;i++){var p=(t*1.6+rnd(i))%1,px=-u*.8+i*u*.2;x.beginPath();x.moveTo(px,-u*.1+p*u*1.1);x.lineTo(px-u*.07,-u*.1+p*u*1.1+u*.18);x.stroke()}
  if(f){x.save();x.translate(0,u*.28);boltPath(x,u,.6);x.fillStyle="#fff2a0";x.shadowColor="#ffd21a";x.shadowBlur=u*.5;x.fill();x.restore()}
  var cl=f?"#e9f0ff":"#8e9bb5",cl2=f?"#c8d6f5":"#5e6a85";
  [[-.5,-.4,.38],[-.1,-.62,.5],[.38,-.42,.4],[.05,-.3,.5],[-.4,-.25,.35],[.55,-.25,.3]].forEach(function(c,i){x.fillStyle=i<3?cl:cl2;x.beginPath();x.arc(c[0]*u,c[1]*u,c[2]*u,0,TAU);x.fill()});
  x.fillStyle=cl2;x.fillRect(-u*.85,-u*.3,u*1.7,u*.22)};
ST.plasma=function(x,u,t){
  x.fillStyle=rg(x,0,0,u*.05,u,[[0,"rgba(255,255,255,1)"],[.25,"rgba(120,200,255,.9)"],[.6,"rgba(120,60,255,.45)"],[1,"rgba(90,0,200,0)"]]);x.beginPath();x.arc(0,0,u*(.95+.03*sin(t*12)),0,TAU);x.fill();
  var sd=M.floor(t*14)*17;for(var i=0;i<7;i++){var a=i*TAU/7+rnd(sd+i)*.8;bolt(x,0,0,cos(a)*u*.92,sin(a)*u*.92,7,u*.22,sd+i*9,u*.035,"rgba(130,170,255,.7)")}
  x.fillStyle="#fff";x.shadowColor="#9ad";x.shadowBlur=u*.3;x.beginPath();x.arc(0,0,u*.14,0,TAU);x.fill()};
ST.heart=function(x,u,t){
  var b=M.pow(M.max(0,sin(t*7)),3)*.14,s=1+b;x.save();x.scale(s,s);
  heartPath(x,u*.95);x.fillStyle=lg(x,-u,u,[[0,"#ff7a9c"],[.5,"#ee1d4d"],[1,"#8f0a2a"]]);x.shadowColor="#ff2d63";x.shadowBlur=u*(.3+b*2);x.fill();x.shadowBlur=0;x.lineJoin="round";x.lineWidth=u*.05;x.strokeStyle="#6e0620";x.stroke();
  x.fillStyle="rgba(255,255,255,.55)";x.beginPath();x.ellipse(-u*.42,-u*.38,u*.17,u*.28,.7,0,TAU);x.fill();x.restore();
  spark(x,u*.62,-u*.62,u*.14,.5+.5*sin(t*5))};
ST.hearts=function(x,u,t){
  var cols=["#ff2d63","#ff7aa5","#ff9ab8","#e0123f"];
  for(var i=0;i<9;i++){var p=(t*(.3+rnd(i)*.2)+rnd(i+3))%1,s=u*(.2+.28*rnd(i+6)),px=(rnd(i+1)-.5)*u*1.4+sin(t*2.4+i)*u*.12,py=u*.9-p*u*1.9;
    x.save();x.translate(px,py);x.rotate(sin(t*2+i)*.3);x.globalAlpha=p<.1?p/.1:p>.8?(1-p)/.2:1;heartPath(x,s);x.fillStyle=cols[i%4];x.fill();x.restore()}x.globalAlpha=1};
ST.flag=function(x,u,t){
  var c=FG.getContext("2d");c.clearRect(0,0,240,160);c.fillStyle="#ef2b2d";c.fillRect(0,0,240,80);c.fillStyle="#009e49";c.fillRect(0,80,240,80);
  star(c,120,80,38,15,5,0);c.fillStyle="#fcd116";c.fill();
  x.fillStyle="#6b4a2a";x.fillRect(-u*.9,-u*.85,u*.07,u*1.8);x.beginPath();x.arc(-u*.865,-u*.88,u*.07,0,TAU);x.fillStyle="#ffd21a";x.fill();
  var W=u*1.7,H=u*1.15,x0=-u*.82,y0=-u*.8,n=48;
  for(var i=0;i<n;i++){var f=i/n,dy=sin(f*7-t*6)*u*.07*(.2+f),sx=f*240,sw=240/n+1;x.drawImage(FG,sx,0,sw,160,x0+f*W,y0+dy,W/n+.8,H);var sh=cos(f*7-t*6);x.fillStyle=sh>0?"rgba(255,255,255,"+sh*.12+")":"rgba(0,0,0,"+(-sh)*.16+")";x.fillRect(x0+f*W,y0+dy,W/n+.8,H)}};
ST.star=function(x,u,t){
  var s=1+.06*sin(t*6);x.save();x.rotate(sin(t*2)*.18);x.scale(s,s);star(x,0,0,u*.95,u*.42,5,0);x.fillStyle=lg(x,-u,u,[[0,"#fff7a0"],[.5,"#ffd21a"],[1,"#f08a00"]]);x.shadowColor="#ffcf33";x.shadowBlur=u*.5;x.fill();x.shadowBlur=0;x.lineJoin="round";x.lineWidth=u*.06;x.strokeStyle="#b25b00";x.stroke();
  star(x,0,0,u*.5,u*.22,5,0);x.fillStyle="rgba(255,255,255,.35)";x.fill();x.restore();
  for(var i=0;i<4;i++)spark(x,cos(i*1.7+1)*u*.9,sin(i*2.3)*u*.9,u*.14,M.max(0,sin(t*4+i*1.6)))};
ST.drum=function(x,u,t){
  var b=M.pow(M.max(0,sin(t*6)),4);
  for(var k=0;k<3;k++){var p=(t*1.2+k/3)%1;x.globalAlpha=(1-p)*.7;x.strokeStyle="#ffd21a";x.lineWidth=u*.06;x.beginPath();x.arc(0,-u*.55,u*(.7+p*.35),PI*1.15,PI*1.85);x.stroke()}x.globalAlpha=1;
  x.beginPath();x.moveTo(-u*.62,-u*.5);x.bezierCurveTo(-u*.7,u*.05,-u*.25,u*.15,-u*.3,u*.4);x.bezierCurveTo(-u*.32,u*.65,-u*.5,u*.8,-u*.52,u*.92);x.lineTo(u*.52,u*.92);x.bezierCurveTo(u*.5,u*.8,u*.32,u*.65,u*.3,u*.4);x.bezierCurveTo(u*.25,u*.15,u*.7,u*.05,u*.62,-u*.5);x.closePath();
  x.fillStyle=lg(x,-u*.5,u,[[0,"#a8642c"],[.5,"#7a4219"],[1,"#4a2408"]]);x.fill();x.lineWidth=u*.04;x.strokeStyle="#2a1204";x.stroke();
  x.strokeStyle="#e8c27a";x.lineWidth=u*.04;for(var i=0;i<5;i++){var yy=-u*.4+i*u*.1,xx=u*(.58-i*.05);x.beginPath();x.moveTo(-xx,yy);x.lineTo(xx*.3,yy+u*.1);x.moveTo(xx,yy);x.lineTo(-xx*.3,yy+u*.1);x.stroke()}
  x.fillStyle="#f1d9a6";x.strokeStyle="#7a4219";x.lineWidth=u*.05;x.beginPath();x.ellipse(0,-u*.52,u*.64,u*(.2+.04*b),0,0,TAU);x.fill();x.stroke();
  x.fillStyle="rgba(120,70,20,.25)";x.beginPath();x.ellipse(0,-u*.52,u*.4,u*.1,0,0,TAU);x.fill()};
ST.crown=function(x,u,t){
  x.save();x.translate(0,sin(t*3)*u*.05);
  x.beginPath();[[-.82,.6],[-.9,-.42],[-.42,.05],[0,-.72],[.42,.05],[.9,-.42],[.82,.6]].forEach(function(p,i){x[i?"lineTo":"moveTo"](p[0]*u,p[1]*u)});x.closePath();
  x.fillStyle=lg(x,-u*.7,u*.6,[[0,"#fff3a0"],[.4,"#ffc926"],[1,"#b86e00"]]);x.shadowColor="#ffcf33";x.shadowBlur=u*.35;x.fill();x.shadowBlur=0;x.lineJoin="round";x.lineWidth=u*.06;x.strokeStyle="#7a4300";x.stroke();
  x.save();x.clip();var sx=((t*.6)%1.6-.3)*u*2-u;x.fillStyle="rgba(255,255,255,.55)";x.beginPath();x.moveTo(sx,-u);x.lineTo(sx+u*.3,-u);x.lineTo(sx-u*.2,u);x.lineTo(sx-u*.5,u);x.closePath();x.fill();x.restore();
  x.fillStyle="#b56a00";x.fillRect(-u*.82,u*.38,u*1.64,u*.22);
  [[-.9,-.42,"#ff3b5c"],[0,-.72,"#3bb6ff"],[.9,-.42,"#3be08a"]].forEach(function(g){x.fillStyle=g[2];x.beginPath();x.arc(g[0]*u,g[1]*u,u*.1,0,TAU);x.fill();x.strokeStyle="#fff";x.lineWidth=u*.025;x.stroke()});
  [-.45,0,.45].forEach(function(px,i){x.fillStyle=["#3bb6ff","#ff3b5c","#3be08a"][i];x.beginPath();x.arc(px*u,u*.49,u*.07,0,TAU);x.fill()});x.restore();
  spark(x,-u*.55,-u*.5,u*.15,M.max(0,sin(t*5)));spark(x,u*.6,-u*.1,u*.13,M.max(0,sin(t*5+2)))};
ST.confetti=function(x,u,t){
  var cols=["#ff3b5c","#ffd21a","#3bb6ff","#3be08a","#c05cff","#ff8a00"],ph=(t/1.8)%1;
  for(var i=0;i<30;i++){var a=-PI/2+(rnd(i)-.5)*2.4,sp=u*(.8+rnd(i+3)*1.1),px=cos(a)*sp*ph*1.1,py=sin(a)*sp*ph+u*1.4*ph*ph-u*.1;
    x.save();x.translate(px,py);x.rotate(t*6*(rnd(i+5)-.5)+i);x.globalAlpha=ph>.8?(1-ph)/.2:1;x.fillStyle=cols[i%6];x.fillRect(-u*.06,-u*.03,u*.12,u*.06*(1+sin(t*10+i)*.6));x.restore()}x.globalAlpha=1};
ST.firework=function(x,u,t){
  var cols=["#ff3b5c","#ffd21a","#3bd0ff"];
  for(var k=0;k<3;k++){var p=((t/2.2)+k/3)%1,cx=(rnd(k+M.floor(t/2.2+k/3)*3)-.5)*u*.9,cy=(rnd(k+7)-.5)*u*.7,n=16,R=u*.7*M.sqrt(p);
    for(var i=0;i<n;i++){var a=i*TAU/n,px=cx+cos(a)*R,py=cy+sin(a)*R+p*p*u*.3;x.globalAlpha=(1-p)*(p<.08?p/.08:1);x.strokeStyle=cols[k];x.lineWidth=u*.04;x.lineCap="round";x.beginPath();x.moveTo(px-cos(a)*u*.12*(1-p),py-sin(a)*u*.12*(1-p));x.lineTo(px,py);x.stroke();x.fillStyle="#fff";x.beginPath();x.arc(px,py,u*.025,0,TAU);x.fill()}}x.globalAlpha=1};
function bounce(t){return 1+.06*sin(t*6)}
ST.wow=function(x,u,t){var s=bounce(t);x.save();x.scale(s,s);x.rotate(sin(t*3)*.08);star(x,0,0,u*.98,u*.66,14,t*.3);x.fillStyle=lg(x,-u,u,[[0,"#fff36a"],[1,"#ff9a00"]]);x.fill();x.lineJoin="round";x.lineWidth=u*.07;x.strokeStyle="#a22200";x.stroke();badgeText(x,"WOW",u*.58,"#e0112b","#fff");x.restore()};
ST.mdr=function(x,u,t){var s=bounce(t);x.save();x.scale(s,s);x.rotate(sin(t*8)*.05);x.beginPath();x.moveTo(-u*.7,-u*.7);x.lineTo(u*.7,-u*.7);x.quadraticCurveTo(u*.95,-u*.7,u*.95,-u*.45);x.lineTo(u*.95,u*.25);x.quadraticCurveTo(u*.95,u*.5,u*.7,u*.5);x.lineTo(-u*.15,u*.5);x.lineTo(-u*.5,u*.95);x.lineTo(-u*.45,u*.5);x.lineTo(-u*.7,u*.5);x.quadraticCurveTo(-u*.95,u*.5,-u*.95,u*.25);x.lineTo(-u*.95,-u*.45);x.quadraticCurveTo(-u*.95,-u*.7,-u*.7,-u*.7);x.closePath();x.fillStyle=lg(x,-u,u,[[0,"#ffe45c"],[1,"#ff9d00"]]);x.fill();x.lineJoin="round";x.lineWidth=u*.07;x.strokeStyle="#7a3b00";x.stroke();badgeText(x,"MDR",u*.5,"#fff","#7a3b00",-u*.1);x.restore()};
ST.top=function(x,u,t){var s=bounce(t);x.save();x.scale(s,s);x.beginPath();for(var i=0;i<24;i++){var a=i*TAU/24,r=u*(i%2?.84:.95);x[i?"lineTo":"moveTo"](cos(a)*r,sin(a)*r)}x.closePath();x.fillStyle=lg(x,-u,u,[[0,"#fff3a0"],[.5,"#ffc926"],[1,"#b86e00"]]);x.shadowColor="#ffcf33";x.shadowBlur=u*.3;x.fill();x.shadowBlur=0;x.lineWidth=u*.05;x.strokeStyle="#7a4300";x.stroke();x.beginPath();x.arc(0,0,u*.72,0,TAU);x.lineWidth=u*.04;x.stroke();badgeText(x,"TOP",u*.6,"#fff","#8a4a00");x.restore();spark(x,-u*.6,-u*.6,u*.18,M.max(0,sin(t*4)))};
ST.nouveau=function(x,u,t){var s=bounce(t);x.save();x.scale(s,s);x.rotate(-.1);x.beginPath();x.roundRect?x.roundRect(-u*.95,-u*.42,u*1.9,u*.84,u*.2):x.rect(-u*.95,-u*.42,u*1.9,u*.84);x.fillStyle=lg(x,-u*.4,u*.4,[[0,"#ff5a7a"],[1,"#c4002b"]]);x.fill();x.lineWidth=u*.06;x.strokeStyle="#fff";x.stroke();badgeText(x,"NOUVEAU",u*.34,"#fff","#7a0017");x.restore()};
ST.live=function(x,u,t){x.save();x.beginPath();x.roundRect?x.roundRect(-u*.9,-u*.4,u*1.8,u*.8,u*.4):x.rect(-u*.9,-u*.4,u*1.8,u*.8);x.fillStyle="#e1102a";x.fill();x.lineWidth=u*.05;x.strokeStyle="#fff";x.stroke();var a=.55+.45*sin(t*7);x.fillStyle="rgba(255,255,255,"+a+")";x.shadowColor="#fff";x.shadowBlur=u*.2*a;x.beginPath();x.arc(-u*.55,0,u*.14,0,TAU);x.fill();x.shadowBlur=0;x.translate(u*.12,0);badgeText(x,"LIVE",u*.5,"#fff","#7a0017");x.restore()};
ST.cent=function(x,u,t){var s=bounce(t);x.save();x.scale(s,s);x.rotate(.08);x.beginPath();x.arc(0,0,u*.92,0,TAU);x.fillStyle=lg(x,-u,u,[[0,"#c05cff"],[1,"#5a1bd0"]]);x.fill();x.lineWidth=u*.07;x.strokeStyle="#fff";x.stroke();badgeText(x,"100%",u*.46,"#fff","#2a0a70");x.strokeStyle="#ffd21a";x.lineWidth=u*.06;x.beginPath();x.moveTo(-u*.55,u*.34);x.lineTo(u*.55,u*.34);x.moveTo(-u*.45,u*.5);x.lineTo(u*.45,u*.5);x.stroke();x.restore()};

var STL=[
 ["flame","feu","Flamme"],["fireball","feu","Boule de feu"],["boom","feu","Explosion"],
 ["drop","eau","Goutte"],["wave","eau","Vague"],["bubbles","eau","Bulles"],
 ["bolt","foudre","Éclair"],["storm","foudre","Orage"],["plasma","foudre","Plasma"],
 ["heart","coeur","Cœur"],["hearts","coeur","Pluie de cœurs"],
 ["flag","faso","Drapeau"],["star","faso","Étoile"],["drum","faso","Tam-tam"],
 ["crown","fete","Couronne"],["confetti","fete","Confettis"],["firework","fete","Feux d'artifice"],
 ["wow","mots","WOW"],["mdr","mots","MDR"],["top","mots","TOP"],["nouveau","mots","NOUVEAU"],["live","mots","LIVE"],["cent","mots","100%"]];
var CATS=[["feu","Feu"],["eau","Eau"],["foudre","Foudre"],["coeur","Cœurs"],["faso","Faso"],["fete","Fête"],["mots","Mots"]];

function sticker(x,id,sz,t){var f=ST[id];if(!f)return;var u=sz*.55;x.save();try{f(x,u,t||0)}catch(e){}x.restore()}

/* ============ STYLES DE TEXTE ============ */
var TMP=document.createElement("canvas"),TX=TMP.getContext("2d");
function setFont(c,sz){c.font='900 '+sz+'px "Exo 2",Impact,"Arial Black",system-ui,sans-serif';c.textAlign="center";c.textBaseline="middle"}
function layer(x,W,H,fn){var q=x.__q||1,pw=M.ceil(W*q),ph=M.ceil(H*q);if(TMP.width!==pw||TMP.height!==ph){TMP.width=pw;TMP.height=ph}else TX.clearRect(0,0,pw,ph);TX.save();TX.setTransform(q,0,0,q,pw/2,ph/2);fn(TX);TX.restore();return{pw:pw,ph:ph,q:q}}
function put(x,L,W,H){x.drawImage(TMP,0,0,L.pw,L.ph,-W/2,-H/2,W,H)}
var FX={};
FX.feu=function(x,txt,sz,t,w){
  var A=x.globalAlpha;x.save();x.globalCompositeOperation="lighter";var n=M.max(12,M.round(w/sz*8));
  for(var i=0;i<n;i++){var ph=(t*(.9+rnd(i)*.8)+rnd(i+9))%1,px=(rnd(i+3)-.5)*w*1.02+sin(t*6+i)*sz*.05,py=-sz*.18-ph*sz*(.8+rnd(i+5)*.7),r=sz*(.22+.18*rnd(i+7))*(1-ph*.85);
    x.fillStyle=rg(x,px,py,0,r,[[0,"rgba(255,235,130,"+.85*(1-ph)+")"],[.45,"rgba(255,110,0,"+.55*(1-ph)+")"],[1,"rgba(200,0,0,0)"]]);x.beginPath();x.arc(px,py,r,0,TAU);x.fill()}
  x.restore();x.save();x.lineJoin="round";x.shadowColor="rgba(255,120,0,"+(.8+.2*sin(t*20))+")";x.shadowBlur=sz*.45;x.lineWidth=sz*.16;x.strokeStyle="#4a0a00";x.strokeText(txt,0,0);x.shadowBlur=0;
  x.fillStyle=lg(x,-sz*.45,sz*.5,[[0,"#fff7b0"],[.35,"#ffd21a"],[.7,"#ff6a00"],[1,"#d40000"]]);x.fillText(txt,0,0);x.restore();
  for(var j=0;j<9;j++){var p=(t*.7+rnd(j+30))%1;x.globalAlpha=A*(1-p);x.fillStyle="#ffd36b";x.beginPath();x.arc((rnd(j+40)-.5)*w+sin(t*3+j)*sz*.1,-sz*.2-p*sz*1.4,sz*.03,0,TAU);x.fill()}x.globalAlpha=A};
FX.eau=function(x,txt,sz,t,w){
  var A=x.globalAlpha,W=w+sz*1.4,H=sz*2.4;
  var L=layer(x,W,H,function(c){setFont(c,sz);c.lineJoin="round";c.lineWidth=sz*.16;c.strokeStyle="#052f66";c.strokeText(txt,0,0);c.fillStyle=lg(c,-sz*.45,sz*.5,[[0,"#7fe6ff"],[.5,"#1aa7ff"],[1,"#0a3fd0"]]);c.fillText(txt,0,0);c.globalCompositeOperation="source-atop";
    c.beginPath();c.moveTo(-W/2,-sz);for(var px=-W/2;px<=W/2;px+=4)c.lineTo(px,-sz*.1+sin(px/sz*5+t*3.2)*sz*.07);c.lineTo(W/2,-sz);c.closePath();c.fillStyle="rgba(255,255,255,.4)";c.fill();
    c.beginPath();c.moveTo(-W/2,sz);for(var qx=-W/2;qx<=W/2;qx+=4)c.lineTo(qx,sz*.2+sin(qx/sz*4+t*2.4+1)*sz*.06);c.lineTo(W/2,sz);c.closePath();c.fillStyle="rgba(0,30,150,.35)";c.fill()});
  x.save();x.shadowColor="rgba(40,170,255,.8)";x.shadowBlur=sz*.25;put(x,L,W,H);x.restore();
  for(var i=0;i<8;i++){var p=(t*(.3+rnd(i)*.25)+rnd(i+4))%1,r=sz*(.05+.07*rnd(i+8)),px2=(rnd(i+2)-.5)*w,py=sz*.5-p*sz*1.3;x.globalAlpha=A*(p>.8?(1-p)/.2:1);x.strokeStyle="rgba(255,255,255,.9)";x.fillStyle="rgba(120,215,255,.3)";x.lineWidth=sz*.02;x.beginPath();x.arc(px2,py,r,0,TAU);x.fill();x.stroke()}
  for(var d=0;d<4;d++){var q=(t*.8+d*.27)%1,dx=(rnd(d+60)-.5)*w*.8,dy=sz*.42+q*sz*.5;x.globalAlpha=A*(1-q);x.fillStyle="#6fd8ff";x.beginPath();x.ellipse(dx,dy,sz*.035,sz*(.06+q*.05),0,0,TAU);x.fill()}x.globalAlpha=A};
FX.foudre=function(x,txt,sz,t,w){
  var A=x.globalAlpha,st=M.floor(t*9),f=rnd(st)>.6?1:0,ph=(t*9)%1;
  x.save();x.lineJoin="round";x.shadowColor="rgba(90,170,255,"+(.75+f*.25)+")";x.shadowBlur=sz*(.4+f*.5);x.lineWidth=sz*.15;x.strokeStyle="#0b1a4a";x.strokeText(txt,0,0);x.restore();
  x.fillStyle=lg(x,-sz*.45,sz*.5,[[0,"#ffffff"],[.5,f?"#ffffff":"#c4e2ff"],[1,"#4aa3ff"]]);x.fillText(txt,0,0);
  for(var i=0;i<4;i++){var px=(rnd(st*3+i)-.5)*w,py=(rnd(st*5+i)-.5)*sz*.5;bolt(x,px,py,px+(rnd(st+i*7)-.5)*sz*.7,py+(rnd(st+i*2)-.5)*sz*.7,4,sz*.18,st*11+i,sz*.018)}
  if(f){x.globalAlpha=A*(1-ph);for(var k=0;k<2;k++){var bx=(rnd(st*7+k)-.5)*w*.9;bolt(x,bx,-sz*1.1,bx+(rnd(st+k)-.5)*sz*.8,sz*1.0,9,sz*.4,st*13+k*5,sz*.04)}x.fillStyle=rg(x,0,0,0,w*.5+sz,[[0,"rgba(150,200,255,.22)"],[1,"rgba(150,200,255,0)"]]);x.fillRect(-w,-sz*1.6,w*2,sz*3.2)}
  x.globalAlpha=A};
FX.neon=function(x,txt,sz,t,w,o){
  var A=x.globalAlpha,col="hsl("+((310+sin(t*1.2)*70+360)%360)+",100%,60%)",fk=rnd(M.floor(t*12))>.94?.45:1;x.save();x.globalAlpha=A*fk;x.lineJoin="round";x.strokeStyle=col;x.shadowColor=col;
  [[1,.16],[.55,.13],[.2,.1]].forEach(function(p){x.shadowBlur=sz*p[0];x.lineWidth=sz*p[1];x.strokeText(txt,0,0)});
  x.shadowBlur=0;x.fillStyle="#fff";x.fillText(txt,0,0);x.restore();x.globalAlpha=A};
FX.or=function(x,txt,sz,t,w){
  var A=x.globalAlpha,W=w+sz*1.4,H=sz*2.4;x.save();x.lineJoin="round";x.shadowColor="rgba(0,0,0,.65)";x.shadowOffsetY=sz*.06;x.shadowBlur=sz*.18;x.lineWidth=sz*.17;x.strokeStyle="#4a2b00";x.strokeText(txt,0,0);x.restore();
  var L=layer(x,W,H,function(c){setFont(c,sz);c.fillStyle=lg(c,-sz*.45,sz*.5,[[0,"#fff3b0"],[.3,"#f7c52b"],[.52,"#b9780a"],[.72,"#ffe27a"],[1,"#a35f00"]]);c.fillText(txt,0,0);c.globalCompositeOperation="source-atop";var sx=((t*.55)%1.5-.25)*W-W/2;c.save();c.transform(1,0,-.4,1,0,0);c.fillStyle=lg(c,0,0,[[0,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,0)"]]);var g=c.createLinearGradient(sx,0,sx+sz*.8,0);g.addColorStop(0,"rgba(255,255,255,0)");g.addColorStop(.5,"rgba(255,255,255,.85)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(sx,-H/2,sz*.8,H);c.restore()});
  put(x,L,W,H);for(var i=0;i<5;i++){var a=M.max(0,sin(t*3.5+i*1.9));spark(x,(rnd(i+11)-.5)*w,(rnd(i+17)-.5)*sz*.7,sz*.17*a,a)}x.globalAlpha=A};
FX.glace=function(x,txt,sz,t,w){
  var A=x.globalAlpha;x.save();x.lineJoin="round";x.shadowColor="rgba(120,220,255,.95)";x.shadowBlur=sz*.4;x.lineWidth=sz*.16;x.strokeStyle="#0b3a66";x.strokeText(txt,0,0);x.restore();
  x.fillStyle=lg(x,-sz*.45,sz*.5,[[0,"#ffffff"],[.5,"#aee8ff"],[1,"#4aa8e8"]]);x.fillText(txt,0,0);
  x.save();x.lineWidth=sz*.025;x.strokeStyle="rgba(255,255,255,.85)";x.strokeText(txt,0,-sz*.015);x.restore();
  for(var i=0;i<10;i++){var p=(t*(.25+rnd(i)*.2)+rnd(i+4))%1;x.globalAlpha=A*(1-p);x.fillStyle="#fff";x.beginPath();x.arc((rnd(i+2)-.5)*w*1.05+sin(t*2+i)*sz*.08,-sz*.8+p*sz*1.7,sz*(.02+.025*rnd(i+8)),0,TAU);x.fill()}x.globalAlpha=A;
  for(var j=0;j<4;j++){var a=M.max(0,sin(t*3+j*1.7));spark(x,(rnd(j+21)-.5)*w,(rnd(j+27)-.5)*sz*.7,sz*.16*a,a)}};
FX.glitch=function(x,txt,sz,t,w,o){
  var A=x.globalAlpha,st=M.floor(t*14),g=rnd(st)>.62?1:0,d=sz*(.02+g*.07),W=w+sz*1.6,H=sz*2.2;
  x.save();x.globalAlpha=A*.9;x.fillStyle="#ff2d55";x.fillText(txt,d+g*sz*.03,0);x.fillStyle="#19e6ff";x.fillText(txt,-d-g*sz*.03,0);x.restore();
  var L=layer(x,W,H,function(c){setFont(c,sz);c.lineJoin="round";c.lineWidth=sz*.1;c.strokeStyle="#000";c.strokeText(txt,0,0);c.fillStyle="#fff";c.fillText(txt,0,0)});
  if(!g)put(x,L,W,H);else{var n=7,sh=H/n;for(var i=0;i<n;i++){var sx=(rnd(st*9+i)-.5)*sz*.5*(rnd(st+i*3)>.4?1:0);x.drawImage(TMP,0,i*sh*L.q,L.pw,sh*L.q,-W/2+sx,-H/2+i*sh,W,sh)}}
  x.globalAlpha=A};
FX.fete=function(x,txt,sz,t,w){
  var A=x.globalAlpha,cols=["#ff3b5c","#ffd21a","#3bb6ff","#3be08a","#c05cff","#ff8a00"];
  for(var i=0;i<18;i++){var p=(t*(.4+rnd(i)*.3)+rnd(i+3))%1;x.save();x.translate((rnd(i+1)-.5)*w*1.1,-sz*.9+p*sz*1.9);x.rotate(t*5*(rnd(i+9)-.5)+i);x.globalAlpha=A*(p>.85?(1-p)/.15:1);x.fillStyle=cols[i%6];x.fillRect(-sz*.04,-sz*.02,sz*.08,sz*.04*(1+sin(t*9+i)*.6));x.restore()}
  x.globalAlpha=A;var ch=Array.from(txt),ws=ch.map(function(c){return x.measureText(c).width}),tot=ws.reduce(function(a,b){return a+b},0),pos=-tot/2;x.textAlign="left";x.lineJoin="round";
  ch.forEach(function(c,i){var dy=sin(t*6+i*.7)*sz*.1;x.lineWidth=sz*.16;x.strokeStyle="#2a0a40";x.strokeText(c,pos,dy);x.fillStyle="hsl("+((i*42+t*140)%360)+",95%,60%)";x.fillText(c,pos,dy);pos+=ws[i]});x.textAlign="center"};
var FXL=[["feu","Flamme"],["eau","Eau"],["foudre","Foudre"],["neon","Néon"],["or","Or"],["glace","Glace"],["glitch","Glitch"],["fete","Fête"]];
function text(x,o,sz,t,mw,q){
  var f=FX[o.fx];if(!f)return;var txt=o.t||"";if(!txt)return;x.save();if(q)x.__q=q;setFont(x,sz);var w=x.measureText(txt).width,sc=mw&&w>mw?mw/w:1;if(sc<1)x.scale(sc,sc);
  try{f(x,txt,sz,t||0,w,o)}catch(e){}x.restore()}

/* ============ Éléments DOM animés (studio de statuts) ============ */
var reg=[],raf=0;
function frame(ts){raf=0;var t=ts/1000;reg=reg.filter(function(r){if(r.cv.isConnected)r.miss=0;else if(++r.miss>8)return false;return true});
  reg.forEach(function(r){if(!r.cv.isConnected||!r.cv.width)return;var x=r.cv.getContext("2d"),q=r.q;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,r.cv.width,r.cv.height);x.setTransform(q,0,0,q,r.cv.width/2,r.cv.height/2);x.__q=q;
    if(r.o.k)sticker(x,r.o.k,r.px*1.1,t);else text(x,r.o,r.px,t,r.mw,q)});
  if(reg.length)raf=requestAnimationFrame(frame)}
function domMount(o,el){var cv=document.createElement("canvas");cv.style.cssText="display:block;pointer-events:none";el.appendChild(cv);o._cv=cv;reg.push({o:o,cv:cv,miss:0,q:1,px:40,mw:9999});if(!raf)raf=requestAnimationFrame(frame)}
function domSize(o,el,px,stageW){var r=null;for(var i=0;i<reg.length;i++)if(reg[i].o===o)r=reg[i];if(!r)return;var q=M.min(2,window.devicePixelRatio||1),cs,w,h;
  if(o.k){w=h=M.round(px*1.6)}else{var c=document.createElement("canvas").getContext("2d");setFont(c,px);var tw=c.measureText(o.t||"").width;r.mw=(stageW||360)*.92;w=M.min(tw,r.mw)+px*2.2;h=px*3.6}
  r.q=q;r.px=px;o._cv.style.width=w+"px";o._cv.style.height=h+"px";o._cv.width=M.ceil(w*q);o._cv.height=M.ceil(h*q)}

/* ============ Panneaux de choix (stickers / styles) ============ */
var css=null,PL=[],praf=0;
function ensureCss(){if(css)return;css=document.createElement("style");css.textContent="#twp{position:fixed;inset:0;z-index:2147483600;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;font-family:'Exo 2',system-ui,sans-serif}#twp .sh{width:100%;max-height:68vh;min-height:48vh;display:flex;flex-direction:column;background:#10121a;color:#fff;border-radius:22px 22px 0 0;padding:12px 12px calc(env(safe-area-inset-bottom,0px)+12px);box-shadow:0 -10px 40px rgba(0,0,0,.5);animation:twpIn .22s ease}@keyframes twpIn{from{transform:translateY(40px);opacity:0}}#twp .hd{display:flex;align-items:center;gap:8px;padding:2px 4px 10px}#twp .hd b{flex:1;font-size:15px;letter-spacing:1px}#twp .hd button{width:34px;height:34px;border-radius:50%;background:#232734;color:#fff;border:0;font-size:16px}#twp .tb{display:flex;gap:6px;overflow-x:auto;padding:0 2px 10px;flex:none}#twp .tb button{flex:none;border:0;border-radius:18px;padding:8px 14px;background:#232734;color:#cfd3e4;font:700 12px inherit;font-family:inherit}#twp .tb button.on{background:linear-gradient(135deg,#00d4ff,#2f6fe0);color:#04222b}#twp .gr{display:grid;gap:10px;overflow-y:auto;padding:2px;-webkit-overflow-scrolling:touch}#twp .tl{border:0;padding:0;border-radius:16px;background:radial-gradient(circle at 50% 30%,#2a2f45,#171a26);position:relative;display:block;color:#fff;overflow:hidden}#twp .tl canvas{width:100%;height:100%;display:block}#twp .tl span{position:absolute;left:0;right:0;bottom:3px;text-align:center;font:700 10px sans-serif;color:#aab0c6}#twp .tl:active{transform:scale(.95)}";document.head.appendChild(css)}
function ploop(ts){praf=0;var t=ts/1000;PL.forEach(function(p){if(!p.cv.isConnected)return;var x=p.cv.getContext("2d"),q=p.q;x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,p.cv.width,p.cv.height);x.setTransform(q,0,0,q,p.cv.width/2,p.cv.height/2);x.__q=q;p.draw(x,t,p.w,p.h)});if(PL.length&&document.getElementById("twp"))praf=requestAnimationFrame(ploop)}
function sheet(title,tabs,itemsFor,cols,ratio,mk,cb){
  ensureCss();var old=document.getElementById("twp");if(old)old.remove();PL=[];
  var ov=document.createElement("div");ov.id="twp";ov.innerHTML='<div class="sh"><div class="hd"><b></b><button aria-label="Fermer">✕</button></div><div class="tb"></div><div class="gr"></div></div>';document.body.appendChild(ov);
  ov.querySelector("b").textContent=title;function close(){ov.remove();PL=[]}
  ov.querySelector(".hd button").onclick=close;ov.onclick=function(e){if(e.target===ov)close()};
  var tb=ov.querySelector(".tb"),gr=ov.querySelector(".gr");gr.style.gridTemplateColumns="repeat("+cols+",1fr)";var cur=0;
  function show(i){cur=i;PL=[];gr.innerHTML="";gr.scrollTop=0;Array.prototype.forEach.call(tb.children,function(b,j){b.classList.toggle("on",j===i)});
    var q=M.min(2,window.devicePixelRatio||1);itemsFor(i).forEach(function(it){var b=document.createElement("button");b.className="tl";b.style.aspectRatio=ratio;var cv=document.createElement("canvas");b.appendChild(cv);var sp=document.createElement("span");sp.textContent=it[2];b.appendChild(sp);gr.appendChild(b);
      var w=0,h=0;b.onclick=function(){close();cb(it[0])};
      requestAnimationFrame(function(){w=b.clientWidth;h=b.clientHeight;cv.width=M.ceil(w*q);cv.height=M.ceil(h*q);PL.push({cv:cv,q:q,w:w,h:h,draw:mk(it)});if(!praf)praf=requestAnimationFrame(ploop)})})}
  if(tabs){tabs.forEach(function(tt,i){var b=document.createElement("button");b.textContent=tt[1];b.onclick=function(){show(i)};tb.appendChild(b)})}else tb.style.display="none";
  show(0)}
function pickSticker(cb){sheet("STICKERS WAOUH",CATS,function(i){return STL.filter(function(s){return s[1]===CATS[i][0]})},3,"1/1",function(it){return function(x,t,w,h){sticker(x,it[0],M.min(w,h)*.8,t)}},cb)}
function pickFx(sample,cb){var s=(sample||"WAOUH").slice(0,14);sheet("STYLE DU TEXTE",null,function(){return[["","","Sans style"]].concat(FXL.map(function(f){return[f[0],"",f[1]]}))},2,"2/1",function(it){return function(x,t,w,h){var sz=M.min(h*.46,w*.2);if(!it[0]){x.save();setFont(x,sz);x.lineJoin="round";x.lineWidth=sz*.14;x.strokeStyle="#000";x.strokeText(s,0,-h*.06);x.fillStyle="#fff";x.fillText(s,0,-h*.06);x.restore();return}x.save();x.translate(0,-h*.06);text(x,{t:s,fx:it[0]},sz,t,w*.9,x.__q);x.restore()}},function(id){cb(id||null)})}

/* ============ Voix off (TTS) ============ */
function speak(txt,lang){var l=lang==="en"?"en-US":"fr-FR";
  try{var C=window.Capacitor,P=C&&C.Plugins&&C.Plugins.TextToSpeech;if(P&&P.speak){try{P.stop&&P.stop()}catch(e){}P.speak({text:txt,lang:l,rate:1,pitch:1,volume:1,category:"ambient"});return true}}catch(e){}
  try{var u=new SpeechSynthesisUtterance(txt);u.lang=l;speechSynthesis.cancel();speechSynthesis.speak(u);return true}catch(e){}return false}
function b64buf(b){b=String(b).replace(/^data:[^,]*,/,"");var s=atob(b),n=s.length,u=new Uint8Array(n);for(var i=0;i<n;i++)u[i]=s.charCodeAt(i);return u.buffer}
function chunks(t){var out=[],cur="";t.replace(/\s+/g," ").split(/(?<=[.!?;:,])\s+/).forEach(function(p){while(p.length>170){var k=p.lastIndexOf(" ",170);if(k<40)k=170;if(cur)out.push(cur),cur="";out.push(p.slice(0,k));p=p.slice(k).trim()}if((cur+" "+p).length>170){out.push(cur);cur=p}else cur=(cur+" "+p).trim()});if(cur)out.push(cur);return out.filter(Boolean)}
function http(url){var C=window.Capacitor,o={url:url,method:"GET",responseType:"blob",headers:{"User-Agent":"Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36"}};
  if(C&&C.Plugins&&C.Plugins.CapacitorHttp)return C.Plugins.CapacitorHttp.request(o);if(C&&C.nativePromise)return C.nativePromise("CapacitorHttp","request",o);return Promise.reject(new Error("pas de réseau natif"))}
function ttsBuffer(txt,lang){
  var AC=window.OfflineAudioContext||window.webkitOfflineAudioContext;if(!AC)return Promise.resolve(null);var dc=new AC(1,1,44100),tl=lang==="en"?"en":"fr";
  return Promise.all(chunks(txt).map(function(c){return http("https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl="+tl+"&q="+encodeURIComponent(c)).then(function(r){if(!r||r.status>=400||!r.data)throw new Error("tts "+(r&&r.status));return dc.decodeAudioData(b64buf(r.data))})})).then(function(bs){
    var tot=bs.reduce(function(a,b){return a+b.length},0),rate=bs[0].sampleRate,out=new AC(1,tot||1,rate).createBuffer(1,tot||1,rate),ch=out.getChannelData(0),off=0;bs.forEach(function(b){ch.set(b.getChannelData(0),off);off+=b.length});return out}).catch(function(){return null})}
var lastT=-1,lastEx=false,live=[];
function stopAll(){live.forEach(function(s){try{s.stop()}catch(e){}});live=[]}
function tick(S,actx,dest){var L=S.tts;if(!L||!L.length){return}var on=S.playing||S.ex;
  if(S.ex!==lastEx||S.t<lastT-.25){L.forEach(function(it){it._p=0});stopAll()}lastEx=S.ex;lastT=S.t;
  if(!on){L.forEach(function(it){it._p=0});stopAll();return}
  L.forEach(function(it){var d=it.b!=null?it.b-it.a:(it.buf?it.buf.duration:.6);if(it._p||S.t<it.a||S.t>=it.a+d)return;it._p=1;
    if(it.buf&&actx){try{var s=actx.createBufferSource(),g=actx.createGain();s.buffer=it.buf;g.gain.value=1;s.connect(g);if(dest)g.connect(dest);if(!S.ex)g.connect(actx.destination);s.start(0,(it.o||0)+(S.t-it.a),Math.max(.05,it.a+d-S.t));live.push(s)}catch(e){}}
    else if(!S.ex)speak(it.t,it.lang)})}

window.TWOW={STL:STL,CATS:CATS,FXL:FXL,FXK:FXL.map(function(f){return f[0]}),FXN:FXL.map(function(f){return f[1]}),sticker:sticker,text:text,
  pickSticker:pickSticker,pickFx:pickFx,domMount:domMount,domSize:domSize,speak:speak,ttsBuffer:ttsBuffer,tick:tick,stopAll:stopAll};
})();
