window.__twallX=function(CATS,G){
function T(svg,a,b){return 'url("data:image/svg+xml,'+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>"+svg+"</svg>")+'"),'+G(a,b)}
function M(a,b,c,base){return "linear-gradient(transparent,transparent),radial-gradient(circle at 15% 12%,"+a+",transparent 55%),radial-gradient(circle at 88% 30%,"+b+",transparent 50%),radial-gradient(circle at 40% 100%,"+c+",transparent 55%),"+base}
function S(c,o,w,inner){return "<g fill='none' stroke='"+c+"' stroke-opacity='"+o+"' stroke-width='"+w+"' stroke-linecap='round' stroke-linejoin='round'>"+inner+"</g>"}
function hr(x,y,s,c){return "<path transform='translate("+x+" "+y+") scale("+s+")' fill='"+c+"' fill-opacity='.22' d='M0 8C-12 -2 -14 -12 -7 -15 -3 -17 0 -14 0 -11 0 -14 3 -17 7 -15 14 -12 12 -2 0 8z'/>"}
function sp(x,y,s,c,o){return "<path transform='translate("+x+" "+y+") scale("+s+")' fill='"+c+"' fill-opacity='"+o+"' d='M0-10C1-3 3-1 10 0 3 1 1 3 0 10-1 3-3 1-10 0-3-1-1-3 0-10z'/>"}
function HEARTS(c){return hr(40,40,1.1,c)+hr(120,40,.7,c)+hr(80,110,1.1,c)+hr(10,120,.7,c)+hr(150,125,.7,c)}
function SPARK(c,o){return sp(30,30,1,c,o)+sp(110,25,.7,c,o)+sp(70,85,1.2,c,o)+sp(140,100,.8,c,o)+sp(25,135,.8,c,o)+sp(100,145,.6,c,o)}
function wax(a,b){return S(a,.2,2,"<circle cx='40' cy='40' r='28'/><circle cx='40' cy='40' r='17'/><circle cx='120' cy='120' r='28'/><circle cx='120' cy='120' r='17'/>")+"<g fill='"+b+"' fill-opacity='.24'><circle cx='40' cy='40' r='7'/><circle cx='120' cy='120' r='7'/><circle cx='120' cy='40' r='10'/><circle cx='40' cy='120' r='10'/></g><g fill='"+a+"' fill-opacity='.16'><circle cx='80' cy='80' r='4'/><circle cx='0' cy='80' r='4'/><circle cx='160' cy='80' r='4'/><circle cx='80' cy='0' r='4'/><circle cx='80' cy='160' r='4'/></g>"}
var BOGO=S("#5b3a1e",.22,3,"<path d='M0 40l20-16 20 16 20-16 20 16 20-16 20 16 20-16'/><path d='M0 120l20-16 20 16 20-16 20 16 20-16 20 16 20-16'/>")+"<g fill='#5b3a1e' fill-opacity='.22'><circle cx='20' cy='80' r='3'/><circle cx='60' cy='80' r='3'/><circle cx='100' cy='80' r='3'/><circle cx='140' cy='80' r='3'/></g>";
function WV(c){return S(c,.18,2.5,"<path d='M0 30q20-14 40 0t40 0t40 0t40 0'/><path d='M-20 70q20-14 40 0t40 0t40 0t40 0t40 0'/><path d='M0 110q20-14 40 0t40 0t40 0t40 0'/><path d='M-20 150q20-14 40 0t40 0t40 0t40 0t40 0'/>")}
var LEAVES="<g fill='#2f9e5b' fill-opacity='.17'><path transform='translate(30 60) rotate(-20)' d='M0 0C0-20 14-30 30-30 30-12 18 0 0 0z'/><path transform='translate(120 55) rotate(160) scale(.8)' d='M0 0C0-20 14-30 30-30 30-12 18 0 0 0z'/><path transform='translate(60 145) rotate(40) scale(.9)' d='M0 0C0-20 14-30 30-30 30-12 18 0 0 0z'/><path transform='translate(145 135) rotate(-150) scale(.7)' d='M0 0C0-20 14-30 30-30 30-12 18 0 0 0z'/></g>";
var DUNES=S("#b45309",.2,2.5,"<path d='M0 50q40-30 80 0t80 0'/><path d='M0 100q40-30 80 0t80 0'/><path d='M0 150q40-30 80 0t80 0'/>");
var CONF="<g fill-opacity='.4'><rect x='20' y='20' width='12' height='4' rx='2' fill='#f43f5e' transform='rotate(30 26 22)'/><circle cx='90' cy='30' r='3.5' fill='#0a7cff'/><rect x='130' y='20' width='12' height='4' rx='2' fill='#f59e0b' transform='rotate(-35 136 22)'/><circle cx='40' cy='80' r='3' fill='#16a34a'/><rect x='100' y='78' width='12' height='4' rx='2' fill='#8b5cf6' transform='rotate(50 106 80)'/><circle cx='145' cy='90' r='3.5' fill='#f43f5e'/><rect x='25' y='130' width='12' height='4' rx='2' fill='#0a7cff' transform='rotate(-20 31 132)'/><circle cx='85' cy='140' r='3' fill='#f59e0b'/><rect x='125' y='140' width='12' height='4' rx='2' fill='#16a34a' transform='rotate(40 131 142)'/></g>";
var DOTS="<g fill='#0a7cff' fill-opacity='.14'><circle cx='20' cy='20' r='4'/><circle cx='100' cy='20' r='4'/><circle cx='60' cy='60' r='4'/><circle cx='140' cy='60' r='4'/><circle cx='20' cy='100' r='4'/><circle cx='100' cy='100' r='4'/><circle cx='60' cy='140' r='4'/><circle cx='140' cy='140' r='4'/></g>";
var DIAM=S("#0a7cff",.16,2,"<path d='M0 80l40-40 40 40-40 40z'/><path d='M80 80l40-40 40 40-40 40z'/><path d='M40 0l40 40 40-40M40 160l40-40 40 40'/>");
function ZIG(c){return S(c,.2,3,"<path d='M0 30l20-18 20 18 20-18 20 18 20-18 20 18 20-18'/><path d='M0 80l20-18 20 18 20-18 20 18 20-18 20 18 20-18'/><path d='M0 130l20-18 20 18 20-18 20 18 20-18 20 18 20-18'/>")}
function TRI(c){return "<g fill='"+c+"' fill-opacity='.12'><path d='M0 80l40-70 40 70z'/><path d='M80 160l40-70 40 70z'/><path d='M100 60l30-50 30 50z'/><path d='M0 160l25-45 25 45z'/></g>"}
function HEX(c){return S(c,.2,2,"<path d='M40 10l30 17v35l-30 17-30-17v-35z'/><path d='M120 90l30 17v35l-30 17-30-17v-35z'/><path d='M120 -70l30 17v35l-30 17-30-17v-35z'/>")}
function GRID(c){return S(c,.12,1.5,"<path d='M0 0h160M0 40h160M0 80h160M0 120h160M0 160h160M0 0v160M40 0v160M80 0v160M120 0v160M160 0v160'/>")}
function CIR(c){return S(c,.18,2,"<circle cx='40' cy='40' r='30'/><circle cx='40' cy='40' r='18'/><circle cx='120' cy='120' r='30'/><circle cx='120' cy='120' r='18'/><circle cx='120' cy='40' r='10'/><circle cx='40' cy='120' r='10'/>")}
var PETALS="<g fill='#ec4899' fill-opacity='.2'><ellipse cx='40' cy='40' rx='7' ry='14' transform='rotate(30 40 40)'/><ellipse cx='125' cy='55' rx='6' ry='12' transform='rotate(-40 125 55)'/><ellipse cx='75' cy='110' rx='7' ry='14' transform='rotate(70 75 110)'/><ellipse cx='20' cy='135' rx='5' ry='10' transform='rotate(-20 20 135)'/><ellipse cx='140' cy='140' rx='6' ry='12' transform='rotate(20 140 140)'/></g>";
var STARS="<g fill='#fff'><circle cx='18' cy='24' r='1.3' fill-opacity='.9'/><circle cx='70' cy='12' r='1' fill-opacity='.6'/><circle cx='140' cy='30' r='1.5' fill-opacity='.85'/><circle cx='40' cy='70' r='1' fill-opacity='.6'/><circle cx='95' cy='85' r='1.4' fill-opacity='.8'/><circle cx='150' cy='110' r='1' fill-opacity='.6'/><circle cx='20' cy='130' r='1.4' fill-opacity='.8'/><circle cx='75' cy='150' r='1' fill-opacity='.6'/><circle cx='120' cy='140' r='1.3' fill-opacity='.85'/></g>"+sp(110,48,.9,"#fff",.8)+sp(40,110,.7,"#fff",.7);
var FLAG="<path fill='#facc15' fill-opacity='.6' d='M80 66L83.29 75.47 93.31 75.67 85.33 81.73 88.23 91.33 80 85.6 71.77 91.33 74.67 81.73 66.69 75.67 76.71 75.47z'/>";
var LINES=S("#ffffff",.5,3,"<circle cx='80' cy='80' r='28'/><path d='M0 80h52M108 80h52'/>");
var BALL="<g fill='#111827' fill-opacity='.14'><path d='M80 55l22 16-8 26h-28l-8-26z'/><circle cx='20' cy='20' r='9'/><circle cx='140' cy='20' r='9'/><circle cx='20' cy='140' r='9'/><circle cx='140' cy='140' r='9'/></g>";
var C=[
["Élégant","Elegant","✨",[
M("rgba(160,196,255,.5)","rgba(200,220,255,.55)","rgba(255,255,255,.9)",G("#f7faff","#e9f1ff")),
M("rgba(196,181,253,.55)","rgba(165,180,252,.4)","rgba(244,194,255,.35)",G("#faf7ff","#eee8ff")),
M("rgba(251,182,206,.6)","rgba(253,214,153,.4)","rgba(244,170,200,.35)",G("#fff8fa","#ffe9f0")),
M("rgba(110,231,183,.5)","rgba(125,211,252,.35)","rgba(190,242,100,.25)",G("#f3fffa","#dff7ec")),
M("rgba(253,224,171,.65)","rgba(252,196,160,.4)","rgba(255,244,214,.8)",G("#fffaf0","#f7ead2"))],
["Perle","Lavande","Rose poudré","Menthe","Sable"]],
["Dégradés","Gradients","🌅",[
M("rgba(255,183,120,.75)","rgba(255,143,170,.6)","rgba(255,226,150,.6)",G("#fff3e3","#ffd3c0")),
M("rgba(139,92,246,.55)","rgba(244,114,182,.55)","rgba(251,191,36,.45)",G("#7c5cc4","#e07aa8")),
M("rgba(255,127,110,.65)","rgba(255,189,89,.5)","rgba(255,160,160,.5)",G("#fff1ec","#ffc7b8")),
M("rgba(45,212,191,.6)","rgba(56,189,248,.55)","rgba(167,243,208,.5)",G("#e6fffb","#9fe9e0")),
M("rgba(52,211,153,.6)","rgba(99,102,241,.5)","rgba(34,211,238,.45)",G("#d9f7ee","#b9c4ff"))],
["Aube","Crépuscule","Corail","Lagon","Aurore"]],
["Afrique","Africa","🌍",[
T(wax("#0a7cff","#f59e0b"),"#f4f9ff","#e3efff"),
T(wax("#ea580c","#16a34a"),"#fff8ef","#ffe8cc"),
T(BOGO,"#f6ecd9","#e6d2ac"),
T(FLAG,"#fbc4bd","#b9e8c6"),
M("rgba(251,191,36,.6)","rgba(234,88,12,.35)","rgba(250,204,21,.4)",G("#fff4d6","#f3c26b"))],
["Wax bleu","Wax orange","Bogolan","Burkina","Savane"]],
["Nature","Nature","🌿",[
T(LEAVES,"#f2fbf1","#dcf1d8"),
M("rgba(34,197,94,.55)","rgba(21,128,61,.45)","rgba(132,204,22,.4)",G("#dff5e3","#9fd8ad")),
T(WV("#0a7cff"),"#e4f4ff","#bfe3ff"),
M("rgba(14,116,144,.55)","rgba(37,99,235,.5)","rgba(6,182,212,.5)",G("#bfe9ff","#4f9cf0")),
T(DUNES,"#fff6e5","#f6dfb4")],
["Feuilles","Forêt","Vagues","Océan","Dunes"]],
["Motifs","Patterns","💠",[
T(HEARTS("#ec4899"),"#fff5f8","#ffe0ea"),
T(CONF,"#ffffff","#f3f0ff"),
T(DOTS,"#ffffff","#e8f1ff"),
T(DIAM,"#f7faff","#e5eeff"),
T(ZIG("#0a7cff"),"#f7faff","#e3eeff")],
["Cœurs","Confettis","Pois","Losanges","Zigzag"]],
["Géométrique","Geometric","🔷",[
T(TRI("#6366f1"),"#f8f7ff","#e9e7ff"),
T(HEX("#0ea5e9"),"#f2fbff","#d9f1ff"),
T(GRID("#0a7cff"),"#ffffff","#eef4ff"),
T(CIR("#f43f5e"),"#fff7f8","#ffe4e8"),
T(WV("#8b5cf6"),"#faf7ff","#ebe3ff")],
["Triangles","Hexagones","Grille","Cercles","Ondes"]],
["Amour","Love","💕",[
M("rgba(244,63,94,.5)","rgba(251,113,133,.45)","rgba(253,164,175,.5)",G("#fff1f3","#ffc2cc")),
T(HEARTS("#e11d48"),"#fff1f2","#ffd5da"),
M("rgba(192,132,252,.5)","rgba(244,114,182,.5)","rgba(251,207,232,.6)",G("#fdf4ff","#f5c9ea")),
T(PETALS,"#fff7fa","#ffe3ec"),
T(HEARTS("#0a7cff"),"#f4f9ff","#dcebff")],
["Rose passion","Cœurs rouges","Romance","Pétales","Cœurs bleus"]],
["Fête","Party","🎉",[
T(SPARK("#f59e0b",.45),"#fffaf0","#ffedb8"),
T(CONF,"#ffffff","#f3f0ff"),
T(CONF,"#fff0f8","#ece7ff"),
M("rgba(244,114,182,.5)","rgba(96,165,250,.5)","rgba(253,224,71,.5)",G("#fff7fb","#e8f0ff")),
M("rgba(248,113,113,.4)","rgba(96,165,250,.45)","rgba(74,222,128,.4)",G("#fff8e8","#eaf6ff"))],
["Étoiles dorées","Confettis","Pastel","Bonbon","Arc-en-ciel"]],
["Foot","Football","⚽",[
"repeating-linear-gradient(90deg,rgba(255,255,255,.12) 0 36px,rgba(0,0,0,0) 36px 72px),"+G("#4ade80","#16a34a"),
T(LINES,"#3fbf6a","#1f9d4f"),
"repeating-linear-gradient(90deg,rgba(10,124,255,.2) 0 28px,rgba(255,255,255,0) 28px 56px),"+G("#ffffff","#eef5ff"),
"repeating-linear-gradient(90deg,rgba(239,68,68,.18) 0 28px,rgba(34,197,94,.18) 28px 56px),"+G("#fffdf5","#f6f1de"),
T(BALL,"#ffffff","#eef2f7")],
["Pelouse","Terrain","Maillot bleu","Maillot Burkina","Ballons"]],
["Nuit","Night","🌙",[
T(STARS,"#1b2750","#0b1127"),
M("rgba(99,102,241,.45)","rgba(59,130,246,.35)","rgba(139,92,246,.35)",G("#1a2142","#0a0f24")),
M("rgba(52,211,153,.4)","rgba(99,102,241,.45)","rgba(34,211,238,.3)",G("#10243a","#0a1426")),
M("rgba(249,115,22,.4)","rgba(239,68,68,.35)","rgba(251,191,36,.25)",G("#2a1a1a","#120a0a")),
G("#2d333b","#14171c")],
["Nuit étoilée","Minuit","Aurore nocturne","Braise","Graphite"],1]
];
CATS.length=0;C.forEach(function(x){CATS.push(x)});
};
