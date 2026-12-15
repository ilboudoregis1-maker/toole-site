/* TÕÕLé — Appels vocaux et vidéo (1 à 1) depuis une discussion.
   Signalisation : Supabase Realtime (broadcast). WebRTC pour le son et l'image. Aucun serveur TURN. */
(function(){
"use strict";
if(window.__tcall)return;window.__tcall=1;
var D=document,BASE="https://jbjeqxubpqqypysfsubd.supabase.co";
var WS=null,ref=0,hb=0,rt=0,tries=0,joined={},pend={},cur=null,ui=null,ringIv=0,actx=null,connIv=0;
var ICE={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}]};
var PHONE='<path d="M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>';
var HANG='<path d="M3 13c3-3 15-3 18 0l-2.5 3.5-3.5-1.5v-2.5c-2-.7-4-.7-6 0v2.5l-3.5 1.5z"/>';
var CAM='<path d="M3 7h12v10H3zM15 10l6-3v10l-6-3"/>';
var MIC='<path d="M12 3a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM5 11a7 7 0 0 0 14 0M12 18v3"/>';
var PH0='<svg viewBox="0 0 24 24"><path d="M6 3h4l2 5-2.5 1.5a11 11 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>';

function sess(){try{return JSON.parse(localStorage.getItem("toole_session"))}catch(e){return null}}
function myId(){var s=sess();return s&&s.user?s.user.id:null}
function tok(){var s=sess();return s?s.access_token:null}
function key(){return typeof KEY!=="undefined"?KEY:""}
function en(){try{return localStorage.getItem("toole_lang")==="en"}catch(e){return false}}
function L(fr,e){return en()?e:fr}
function say(m){try{if(typeof toast==="function")toast(m)}catch(x){}}
function rid(){return Math.random().toString(36).slice(2,10)+Date.now().toString(36)}
function myName(){var e=D.getElementById("pAcPsV");var t=e&&e.textContent?e.textContent.trim():"";return t&&t!=="-"?t:"TÕÕLé"}
function peerObj(){try{return typeof peer!=="undefined"?peer:window.peer}catch(e){return window.peer}}

/* ---------- signalisation ---------- */
function inbox(u){return "realtime:tcall-"+u}
function room(i){return "realtime:tcr-"+i}
function out(o){try{if(WS&&WS.readyState===1)WS.send(JSON.stringify(o))}catch(e){}}
function nref(){return String(++ref)}
function join(t){
  if(joined[t])return joined[t];
  var r=nref();
  var p=new Promise(function(res,rej){pend[r]={res:res,rej:rej};setTimeout(function(){if(pend[r]){delete pend[r];rej(new Error("timeout"))}},8000)});
  joined[t]=p;
  out({topic:t,event:"phx_join",payload:{config:{broadcast:{self:false,ack:false},presence:{key:""}},access_token:tok()},ref:r});
  p.catch(function(){delete joined[t]});
  return p;
}
function leave(t){if(!joined[t])return;delete joined[t];out({topic:t,event:"phx_leave",payload:{},ref:nref()})}
function bc(t,d){out({topic:t,event:"broadcast",payload:{type:"broadcast",event:"call",payload:d},ref:nref()})}
function retry(){if(rt)return;var d=Math.min(1000*Math.pow(2,tries++),20000);rt=setTimeout(function(){rt=0;connect()},d)}
function connect(){
  if(!myId()||!tok()||!key())return;
  if(WS&&WS.readyState<=1)return;
  var ws;
  try{ws=new WebSocket(BASE.replace(/^https/,"wss")+"/realtime/v1/websocket?apikey="+encodeURIComponent(key())+"&vsn=1.0.0")}catch(e){retry();return}
  WS=ws;
  ws.onopen=function(){
    tries=0;joined={};pend={};
    clearInterval(hb);hb=setInterval(function(){out({topic:"phoenix",event:"heartbeat",payload:{},ref:nref()})},25000);
    join(inbox(myId())).catch(function(){});
  };
  ws.onmessage=function(ev){
    var m;try{m=JSON.parse(ev.data)}catch(e){return}
    if(m.event==="phx_reply"&&pend[m.ref]){var p=pend[m.ref];delete pend[m.ref];(m.payload&&m.payload.status==="ok")?p.res():p.rej(new Error("join"));return}
    if(m.event==="broadcast"&&m.payload&&m.payload.event==="call")onMsg(m.payload.payload||{});
  };
  ws.onclose=function(){if(WS===ws){WS=null;joined={};clearInterval(hb);retry()}};
  ws.onerror=function(){try{ws.close()}catch(e){}};
}

/* ---------- journal dans la discussion ---------- */
function logMsg(c,text){
  var body=(c.video?"📹 ":"📞 ")+text;
  try{fetch(BASE+"/rest/v1/messages",{method:"POST",headers:{apikey:key(),Authorization:"Bearer "+tok(),"Content-Type":"application/json",Prefer:"return=minimal"},body:JSON.stringify({sender:myId(),receiver:c.peer,body:body})}).catch(function(){})}catch(e){}
}

/* ---------- interface ---------- */
function btn(id,label,bg,path){return '<button id="'+id+'" type="button" aria-label="'+label+'" style="width:68px;height:68px;border-radius:50%;border:0;background:'+bg+';display:flex;align-items:center;justify-content:center;margin:0 auto"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg></button>'}
function buildUI(){
  if(ui)return ui;
  ui=D.createElement("div");ui.id="tcUI";
  ui.style.cssText="position:fixed;inset:0;z-index:2147483600;display:none;flex-direction:column;align-items:center;justify-content:space-between;background:linear-gradient(160deg,#0b1d3a,#050b18);color:#fff;font-family:sans-serif;overflow:hidden";
  ui.innerHTML='<video id="tcRemote" autoplay playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none;background:#000"></video>'
  +'<video id="tcLocal" autoplay playsinline muted style="position:absolute;right:12px;top:48px;width:110px;height:150px;object-fit:cover;border-radius:14px;border:2px solid #00e5ff;display:none;background:#000;z-index:2;transform:scaleX(-1)"></video>'
  +'<div id="tcTop" style="position:relative;z-index:1;margin-top:16vh;text-align:center;padding:0 16px"><div id="tcAv" style="width:112px;height:112px;border-radius:50%;margin:0 auto;background:linear-gradient(135deg,#00e5ff,#2f7bff);display:flex;align-items:center;justify-content:center;font:800 40px sans-serif"></div><div id="tcName" style="margin-top:16px;font:800 22px sans-serif"></div><div id="tcStatus" style="margin-top:8px;opacity:.85;font:500 15px sans-serif"></div></div>'
  +'<div id="tcRingBtns" style="position:relative;z-index:1;display:none;justify-content:space-around;width:100%;max-width:320px;margin-bottom:9vh">'+btn("tcDec",L("Refuser","Decline"),"#e53935",HANG)+btn("tcAcc",L("Répondre","Answer"),"#22c55e",PHONE)+'</div>'
  +'<div id="tcActBtns" style="position:relative;z-index:1;display:none;justify-content:space-around;width:100%;max-width:320px;margin-bottom:9vh">'+btn("tcMute",L("Micro","Mic"),"rgba(255,255,255,.2)",MIC)+btn("tcCam",L("Caméra","Camera"),"rgba(255,255,255,.2)",CAM)+btn("tcEnd",L("Raccrocher","Hang up"),"#e53935",HANG)+'</div>';
  D.body.appendChild(ui);
  D.getElementById("tcAcc").onclick=accept;
  D.getElementById("tcDec").onclick=decline;
  D.getElementById("tcEnd").onclick=hangup;
  D.getElementById("tcMute").onclick=function(){if(!cur||!cur.stream)return;cur.muted=!cur.muted;cur.stream.getAudioTracks().forEach(function(t){t.enabled=!cur.muted});this.style.background=cur.muted?"#e53935":"rgba(255,255,255,.2)"};
  D.getElementById("tcCam").onclick=function(){if(!cur||!cur.stream||!cur.video)return;cur.camOff=!cur.camOff;cur.stream.getVideoTracks().forEach(function(t){t.enabled=!cur.camOff});this.style.background=cur.camOff?"#e53935":"rgba(255,255,255,.2)"};
  return ui;
}
function setStatus(t){var s=D.getElementById("tcStatus");if(s)s.textContent=t}
function showCall(){
  buildUI();var c=cur;
  D.getElementById("tcName").textContent=c.pname||L("Contact","Contact");
  D.getElementById("tcAv").textContent=((c.pname||"?").trim().charAt(0)||"?").toUpperCase();
  var ringing=c.role==="callee"&&c.state==="ringing";
  D.getElementById("tcRingBtns").style.display=ringing?"flex":"none";
  D.getElementById("tcActBtns").style.display=ringing?"none":"flex";
  D.getElementById("tcLocal").style.display=(c.video&&c.stream&&!ringing)?"block":"none";
  D.getElementById("tcCam").style.display=c.video?"":"none";
  D.getElementById("tcMute").style.background="rgba(255,255,255,.2)";
  D.getElementById("tcCam").style.background="rgba(255,255,255,.2)";
  ui.style.display="flex";
}
function hideCall(){if(ui)ui.style.display="none"}
function startTimer(c){
  c.t0=Date.now();clearInterval(c.iv);
  c.iv=setInterval(function(){var s=Math.floor((Date.now()-c.t0)/1000);setStatus(String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0"))},1000);
}

/* ---------- sonnerie ---------- */
function ringStart(){
  ringStop();
  try{actx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){actx=null}
  function beep(){
    try{if(actx){var o=actx.createOscillator(),g=actx.createGain();o.frequency.value=480;o.connect(g);g.connect(actx.destination);var t=actx.currentTime;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.05);g.gain.linearRampToValueAtTime(0,t+.7);o.start(t);o.stop(t+.75)}}catch(e){}
    try{if(navigator.vibrate)navigator.vibrate([500,300,500])}catch(e){}
  }
  beep();ringIv=setInterval(beep,2000);
}
function ringStop(){
  clearInterval(ringIv);ringIv=0;
  try{if(navigator.vibrate)navigator.vibrate(0)}catch(e){}
  try{if(actx)actx.close()}catch(e){}
  actx=null;
}

/* ---------- WebRTC ---------- */
function media(video){return navigator.mediaDevices.getUserMedia({audio:true,video:video?{facingMode:"user",width:{ideal:640},height:{ideal:480}}:false})}
function mkpc(c){
  var pc=new RTCPeerConnection(ICE);c.pc=pc;c.pend=[];
  c.stream.getTracks().forEach(function(t){pc.addTrack(t,c.stream)});
  pc.onicecandidate=function(e){if(e.candidate)bc(room(c.id),{kind:"ice",id:c.id,c:e.candidate})};
  pc.ontrack=function(e){var v=D.getElementById("tcRemote");if(!v)return;if(v.srcObject!==e.streams[0]){v.srcObject=e.streams[0];try{v.play().catch(function(){})}catch(x){}}
    if(c.video)v.style.display="block"};
  pc.onconnectionstatechange=function(){
    if(cur!==c)return;
    var s=pc.connectionState;
    if(s==="connected"){if(!c.t0){setStatus("00:00");startTimer(c)}}
    else if(s==="failed"){endCall(L("Connexion impossible","Could not connect"),true)}
  };
  return pc;
}
function addIce(c,cand){if(c.pc&&c.pc.remoteDescription&&c.pc.remoteDescription.type)c.pc.addIceCandidate(cand).catch(function(){});else c.pend.push(cand)}
function flush(c){c.pend.forEach(function(x){c.pc.addIceCandidate(x).catch(function(){})});c.pend=[]}

/* ---------- cycle d'appel ---------- */
function endCall(msg,sendBye){
  var c=cur;if(!c)return;
  cur=null;
  clearTimeout(c.timer);clearTimeout(c.t2);clearInterval(c.iv);ringStop();
  if(sendBye)bc(room(c.id),{kind:"bye",id:c.id});
  setTimeout(function(){leave(room(c.id))},600);
  try{if(c.pc)c.pc.close()}catch(e){}
  try{if(c.stream)c.stream.getTracks().forEach(function(t){t.stop()})}catch(e){}
  var rv=D.getElementById("tcRemote");if(rv){rv.srcObject=null;rv.style.display="none"}
  var lv=D.getElementById("tcLocal");if(lv){lv.srcObject=null;lv.style.display="none"}
  if(msg&&ui&&ui.style.display!=="none"){
    setStatus(msg);
    setTimeout(hideCall,1500);
  }else hideCall();
}
function hangup(){
  if(!cur)return;
  if(cur.role==="callee"&&cur.state==="ringing"){decline();return}
  if(cur.state==="calling"){logMsg(cur,L("Appel annulé","Call cancelled"));endCall(null,true);return}
  endCall(null,true);
}
function decline(){
  if(!cur)return;var c=cur;
  bc(room(c.id),{kind:"decline",id:c.id});
  endCall(null,false);
}
function accept(){
  var c=cur;if(!c||c.state!=="ringing")return;
  ringStop();clearTimeout(c.timer);
  c.state="connecting";
  setStatus(L("Connexion…","Connecting…"));
  showCall();
  media(c.video).then(function(s){
    if(cur!==c){s.getTracks().forEach(function(t){t.stop()});return}
    c.stream=s;
    var lv=D.getElementById("tcLocal");if(lv&&c.video){lv.srcObject=s;try{lv.play().catch(function(){})}catch(e){}}
    mkpc(c);
    return join(room(c.id)).then(function(){
      bc(room(c.id),{kind:"accept",id:c.id});
      showCall();
      c.t2=setTimeout(function(){if(cur===c&&!(c.pc&&c.pc.connectionState==="connected"))endCall(L("Appel interrompu","Call interrupted"),true)},25000);
    });
  }).catch(function(){
    if(cur!==c)return;
    bc(room(c.id),{kind:"decline",id:c.id});
    endCall(L("Micro ou caméra refusés","Mic or camera denied"),false);
  });
}
function startCall(p,video){
  if(cur){say(L("Un appel est déjà en cours","A call is already in progress"));return}
  if(!WS||WS.readyState!==1){say(L("Connexion en cours, réessaie","Connecting, try again"));connect();return}
  var pid=p.id;if(!pid)return;
  media(video).then(function(stream){
    var c={id:rid(),peer:pid,pname:p.pseudo||L("Contact","Contact"),video:!!video,role:"caller",state:"calling",stream:stream};
    cur=c;
    showCall();setStatus(L("Appel en cours…","Calling…"));
    return join(room(c.id)).then(function(){return join(inbox(pid))}).then(function(){
      bc(inbox(pid),{kind:"invite",id:c.id,from:myId(),fromName:myName(),to:pid,video:!!video});
      leave(inbox(pid));
      try{fetch(BASE+"/functions/v1/send-call",{method:"POST",headers:{apikey:key(),Authorization:"Bearer "+tok(),"Content-Type":"application/json"},body:JSON.stringify({to:pid,call_id:c.id,from_name:myName(),video:!!video})}).catch(function(){})}catch(e){}
      c.timer=setTimeout(function(){
        if(cur===c&&c.state==="calling"){logMsg(c,L("Appel manqué","Missed call"));endCall(L("Ne répond pas","No answer"),true)}
      },30000);
    });
  }).catch(function(){
    if(cur&&cur.role==="caller"&&cur.state==="calling"){endCall(null,false)}
    else if(!cur){}
    say(L("Impossible d'appeler (micro, caméra ou connexion)","Could not call (mic, camera or connection)"));
  });
}
function onRoom(d){
  var c=cur;if(!c||d.id!==c.id)return;
  if(d.kind==="accept"&&c.role==="caller"&&!c.pc&&c.state==="calling"){
    clearTimeout(c.timer);c.state="connecting";setStatus(L("Connexion…","Connecting…"));
    mkpc(c);
    var lv=D.getElementById("tcLocal");if(lv&&c.video){lv.srcObject=c.stream;try{lv.play().catch(function(){})}catch(e){}}
    c.pc.createOffer().then(function(o){return c.pc.setLocalDescription(o)}).then(function(){bc(room(c.id),{kind:"sdp",id:c.id,d:c.pc.localDescription})})
      .catch(function(){endCall(L("Erreur d'appel","Call error"),true)});
  }else if(d.kind==="sdp"&&c.pc){
    if(d.d.type==="answer"&&c.role==="caller"){c.pc.setRemoteDescription(d.d).then(function(){flush(c)}).catch(function(){})}
    else if(d.d.type==="offer"&&c.role==="callee"){
      c.pc.setRemoteDescription(d.d).then(function(){flush(c);return c.pc.createAnswer()}).then(function(a){return c.pc.setLocalDescription(a)})
        .then(function(){bc(room(c.id),{kind:"sdp",id:c.id,d:c.pc.localDescription})})
        .catch(function(){endCall(L("Erreur d'appel","Call error"),true)});
    }
  }else if(d.kind==="ice"&&c.pc){addIce(c,d.c)}
  else if(d.kind==="decline"&&c.role==="caller"){logMsg(c,L("Appel refusé","Call declined"));endCall(L("Appel refusé","Call declined"),false)}
  else if(d.kind==="bye"){endCall(c.state==="ringing"?null:L("Appel terminé","Call ended"),false)}
}
function incoming(d){
  if(d.to!==myId()||!d.from||!d.id)return;
  if(cur){return}
  cur={id:d.id,peer:d.from,pname:d.fromName||L("Contact","Contact"),video:!!d.video,role:"callee",state:"ringing",stream:null};
  var c=cur;
  try{if(window.TooleRing)TooleRing.cancel()}catch(e){}
  join(room(c.id)).catch(function(){});
  showCall();setStatus(d.video?L("Appel vidéo entrant…","Incoming video call…"):L("Appel vocal entrant…","Incoming voice call…"));
  ringStart();
  c.timer=setTimeout(function(){if(cur===c&&c.state==="ringing")endCall(null,false)},30000);
}
function whenReady(fn,n){n=n||0;if(WS&&WS.readyState===1){fn();return}if(n>15){say(L("Connexion impossible","Could not connect"));return}connect();setTimeout(function(){whenReady(fn,n+1)},1000)}
function pendingAccept(d){
  if(!d||!d.id||!d.from)return;
  if(cur)return;
  d.to=myId();
  whenReady(function(){
    if(!cur)incoming(d);
    if(cur&&cur.id===d.id&&cur.state==="ringing")accept();
  });
}
function onMsg(d){if(d.kind==="invite")return incoming(d);onRoom(d)}

/* ---------- boutons dans la discussion ---------- */
function addBtns(){
  var h=D.querySelector("#scrChat .chead");if(!h||h.querySelector(".tcbtn"))return;
  function mk(video,label,path){
    var b=D.createElement("button");b.type="button";b.className="tcbtn";b.setAttribute("aria-label",label);b.title=label;
    b.style.cssText="width:40px;height:40px;border-radius:50%;border:0;flex:0 0 auto;margin-left:6px;background:rgba(0,229,255,.14);color:#00c2e0;display:inline-flex;align-items:center;justify-content:center;padding:0";
    b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+path+'</svg>';
    b.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();var p=peerObj();if(!p||!p.id){say(L("Ouvre une discussion","Open a chat"));return}startCall(p,video)});
    return b;
  }
  /* appel retiré */
  /* appel retiré */
}

/* ---------- écran Appels (onglet) ---------- */
var T={fr:{t:"Appels",h:"Appels vocaux et vidéo",p:"Ouvre une discussion avec un contact, puis touche l'icône téléphone pour un appel vocal, ou la caméra pour un appel vidéo. Le contact doit avoir TÕÕLé ouvert pour recevoir l'appel.",b:"Dans une discussion"},
       en:{t:"Calls",h:"Voice and video calls",p:"Open a chat with a contact, then tap the phone icon for a voice call, or the camera icon for a video call. The contact needs TÕÕLé open to receive the call.",b:"From a chat"}};
function show(){
  var t=T[en()?"en":"fr"],s=D.getElementById("scrCalls");
  if(!s){s=D.createElement("section");s.id="scrCalls";s.className="scr hide";D.body.appendChild(s)}
  s.innerHTML='<div class="hdr"><span class="ttl">'+t.t+'</span></div><div class="apw"><div class="api">'+PH0+'</div><h2>'+t.h+'</h2><p>'+t.p+'</p><div class="app">'+t.b+'</div></div>';
  if(window.showOnly)window.showOnly("scrNone");
  s.classList.remove("hide");
  if(window.__v4sync)window.__v4sync();
}
D.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest('#v4nav button[data-n="calls"]');if(!b)return;e.preventDefault();e.stopImmediatePropagation();show()},true);

/* ---------- démarrage ---------- */
setInterval(addBtns,600);
setInterval(function(){try{if(window.TooleRing&&typeof TooleRing.take==="function"){var s=TooleRing.take();if(s)pendingAccept(JSON.parse(s))}}catch(e){}},1000);
setInterval(function(){if(!WS&&!rt&&myId()&&tok())connect()},5000);
D.addEventListener("visibilitychange",function(){if(!D.hidden)connect()});
connect();
window.TOOLE_CALLS={start:startCall,state:function(){return cur&&{id:cur.id,role:cur.role,state:cur.state}}};
})();
