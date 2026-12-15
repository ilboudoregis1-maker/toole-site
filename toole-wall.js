/* TOOLE - palette / fond de conversation (redessinée) */
(function () {
  "use strict";
  var LS = "toole_wall", W = {};
  try { W = JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { }
  function save() { try { localStorage.setItem(LS, JSON.stringify(W)); } catch (e) { alert("Espace plein"); } }
  function fr() { return localStorage.getItem("toole_lang") !== "en"; }
  function $(id) { return document.getElementById(id); }
  function vis(id) { var e = $(id); return !!e && !e.classList.contains("hide"); }
  function key() {
    try { if (vis("scrGroup") && typeof gCur !== "undefined" && gCur) return "g:" + gCur.id; } catch (e) { }
    try { if (vis("scrChat") && typeof peer !== "undefined" && peer) return "u:" + peer.id; } catch (e) { }
    return null;
  }
  function G(a, b, d) { return "linear-gradient(" + (d || 160) + "deg," + a + "," + b + ")"; }
  function dots(c, a, b) { return "radial-gradient(" + c + " 1.6px,transparent 1.8px)," + G(a, b); }
  function stripes(c, a, b) { return "repeating-linear-gradient(45deg," + c + " 0 10px,transparent 10px 20px)," + G(a, b); }
  function T(svg, a, b) { return 'url("data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>" + svg + "</svg>") + '"),' + G(a, b); }
  function M(a, b, c, base) { return "radial-gradient(circle at 15% 12%," + a + ",transparent 55%),radial-gradient(circle at 88% 30%," + b + ",transparent 50%),radial-gradient(circle at 40% 100%," + c + ",transparent 55%)," + base; }
  function heart(x, y, s, c) { return "<path transform='translate(" + x + " " + y + ") scale(" + s + ")' fill='" + c + "' fill-opacity='.22' d='M0 8C-12 -2 -14 -12 -7 -15 -3 -17 0 -14 0 -11 0 -14 3 -17 7 -15 14 -12 12 -2 0 8z'/>"; }
  function wax(a, b) { return "<g fill='none' stroke='" + a + "' stroke-opacity='.2' stroke-width='2'><circle cx='40' cy='40' r='28'/><circle cx='40' cy='40' r='17'/><circle cx='120' cy='120' r='28'/><circle cx='120' cy='120' r='17'/></g><g fill='" + b + "' fill-opacity='.24'><circle cx='40' cy='40' r='7'/><circle cx='120' cy='120' r='7'/><circle cx='120' cy='40' r='10'/><circle cx='40' cy='120' r='10'/></g><g fill='" + a + "' fill-opacity='.16'><circle cx='80' cy='80' r='4'/><circle cx='0' cy='80' r='4'/><circle cx='160' cy='80' r='4'/><circle cx='80' cy='0' r='4'/><circle cx='80' cy='160' r='4'/></g>"; }
  var BOGO = "<g fill='none' stroke='#5b3a1e' stroke-opacity='.22' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M0 40l20-16 20 16 20-16 20 16 20-16 20 16 20-16'/><path d='M0 120l20-16 20 16 20-16 20 16 20-16 20 16 20-16'/></g><g fill='#5b3a1e' fill-opacity='.22'><circle cx='20' cy='80' r='3'/><circle cx='60' cy='80' r='3'/><circle cx='100' cy='80' r='3'/><circle cx='140' cy='80' r='3'/></g>";
  var WAVES = "<g fill='none' stroke='#0a7cff' stroke-opacity='.18' stroke-width='2.5' stroke-linecap='round'><path d='M0 30q20-14 40 0t40 0t40 0t40 0'/><path d='M-20 70q20-14 40 0t40 0t40 0t40 0t40 0'/><path d='M0 110q20-14 40 0t40 0t40 0t40 0'/><path d='M-20 150q20-14 40 0t40 0t40 0t40 0t40 0'/></g>";
  var LEAVES = "<g fill='#2f9e5b' fill-opacity='.17'><path transform='translate(30 60) rotate(-20)' d='M0 0C0-20 14-30 30-30 30-12 18 0 0 0z'/><path transform='translate(120 55) rotate(160) scale(.8)' d='M0 0C0-20 14-30 30-30 30-12 18 0 0 0z'/><path transform='translate(60 145) rotate(40) scale(.9)' d='M0 0C0-20 14-30 30-30 30-12 18 0 0 0z'/><path transform='translate(145 135) rotate(-150) scale(.7)' d='M0 0C0-20 14-30 30-30 30-12 18 0 0 0z'/></g>";
  var CONFETTI = "<g fill-opacity='.4'><rect x='20' y='20' width='12' height='4' rx='2' fill='#f43f5e' transform='rotate(30 26 22)'/><circle cx='90' cy='30' r='3.5' fill='#0a7cff'/><rect x='130' y='20' width='12' height='4' rx='2' fill='#f59e0b' transform='rotate(-35 136 22)'/><circle cx='40' cy='80' r='3' fill='#16a34a'/><rect x='100' y='78' width='12' height='4' rx='2' fill='#8b5cf6' transform='rotate(50 106 80)'/><circle cx='145' cy='90' r='3.5' fill='#f43f5e'/><rect x='25' y='130' width='12' height='4' rx='2' fill='#0a7cff' transform='rotate(-20 31 132)'/><circle cx='85' cy='140' r='3' fill='#f59e0b'/><rect x='125' y='140' width='12' height='4' rx='2' fill='#16a34a' transform='rotate(40 131 142)'/></g>";
  var DOTS = "<g fill='#0a7cff' fill-opacity='.14'><circle cx='20' cy='20' r='4'/><circle cx='100' cy='20' r='4'/><circle cx='60' cy='60' r='4'/><circle cx='140' cy='60' r='4'/><circle cx='20' cy='100' r='4'/><circle cx='100' cy='100' r='4'/><circle cx='60' cy='140' r='4'/><circle cx='140' cy='140' r='4'/></g>";
  var DIAM = "<g fill='none' stroke='#0a7cff' stroke-opacity='.16' stroke-width='2'><path d='M0 80l40-40 40 40-40 40z'/><path d='M80 80l40-40 40 40-40 40z'/><path d='M40 0l40 40 40-40M40 160l40-40 40 40'/></g>";
  var STARS = "<g fill='#fff'><circle cx='18' cy='24' r='1.3' fill-opacity='.9'/><circle cx='70' cy='12' r='1' fill-opacity='.6'/><circle cx='140' cy='30' r='1.5' fill-opacity='.85'/><circle cx='40' cy='70' r='1' fill-opacity='.6'/><circle cx='95' cy='85' r='1.4' fill-opacity='.8'/><circle cx='150' cy='110' r='1' fill-opacity='.6'/><circle cx='20' cy='130' r='1.4' fill-opacity='.8'/><circle cx='75' cy='150' r='1' fill-opacity='.6'/><circle cx='120' cy='140' r='1.3' fill-opacity='.85'/><path fill-opacity='.8' d='M110 38l2.5 7.5 7.5 2.5-7.5 2.5-2.5 7.5-2.5-7.5-7.5-2.5 7.5-2.5z'/><path fill-opacity='.7' d='M38 108l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'/></g>";
  var FLAGSTAR = "<path fill='#facc15' fill-opacity='.6' d='M80 66L83.29 75.47 93.31 75.67 85.33 81.73 88.23 91.33 80 85.6 71.77 91.33 74.67 81.73 66.69 75.67 76.71 75.47z'/>";
  var CATS = [
    ["Élégant", "Elegant", "✨", [
      M("rgba(160,196,255,.5)", "rgba(200,220,255,.55)", "rgba(255,255,255,.9)", G("#f7faff", "#e9f1ff")),
      M("rgba(196,181,253,.55)", "rgba(165,180,252,.4)", "rgba(244,194,255,.35)", G("#faf7ff", "#eee8ff")),
      M("rgba(251,182,206,.6)", "rgba(253,214,153,.4)", "rgba(244,170,200,.35)", G("#fff8fa", "#ffe9f0")),
      M("rgba(110,231,183,.5)", "rgba(125,211,252,.35)", "rgba(190,242,100,.25)", G("#f3fffa", "#dff7ec")),
      M("rgba(253,224,171,.65)", "rgba(252,196,160,.4)", "rgba(255,244,214,.8)", G("#fffaf0", "#f7ead2")),
      M("rgba(125,211,252,.6)", "rgba(147,197,253,.5)", "rgba(199,236,255,.6)", G("#f0faff", "#d6edff"))
    ], ["Perle", "Lavande", "Rose poudré", "Menthe", "Sable", "Ciel"]],
    ["Dégradés", "Gradients", "🌅", [
      M("rgba(255,183,120,.75)", "rgba(255,143,170,.6)", "rgba(255,226,150,.6)", G("#fff3e3", "#ffd3c0")),
      M("rgba(139,92,246,.55)", "rgba(244,114,182,.55)", "rgba(251,191,36,.45)", G("#7c5cc4", "#e07aa8")),
      M("rgba(255,127,110,.65)", "rgba(255,189,89,.5)", "rgba(255,160,160,.5)", G("#fff1ec", "#ffc7b8")),
      M("rgba(45,212,191,.6)", "rgba(56,189,248,.55)", "rgba(167,243,208,.5)", G("#e6fffb", "#9fe9e0")),
      M("rgba(52,211,153,.6)", "rgba(99,102,241,.5)", "rgba(34,211,238,.45)", G("#d9f7ee", "#b9c4ff")),
      M("rgba(251,191,36,.65)", "rgba(249,115,22,.45)", "rgba(253,224,71,.5)", G("#fff8dc", "#ffd98a"))
    ], ["Aube", "Crépuscule", "Corail", "Lagon", "Aurore", "Or du soir"]],
    ["Afrique", "Africa", "🌍", [
      T(wax("#0a7cff", "#f59e0b"), "#f4f9ff", "#e3efff"),
      T(wax("#ea580c", "#16a34a"), "#fff8ef", "#ffe8cc"),
      T(BOGO, "#f6ecd9", "#e6d2ac"),
      T(FLAGSTAR, "#fbc4bd", "#b9e8c6"),
      M("rgba(251,191,36,.6)", "rgba(234,88,12,.35)", "rgba(250,204,21,.4)", G("#fff4d6", "#f3c26b"))
    ], ["Wax bleu", "Wax orange", "Bogolan", "Burkina", "Savane"]],
    ["Nature", "Nature", "🌿", [
      T(LEAVES, "#f2fbf1", "#dcf1d8"),
      M("rgba(34,197,94,.55)", "rgba(21,128,61,.45)", "rgba(132,204,22,.4)", G("#dff5e3", "#9fd8ad")),
      T(WAVES, "#e4f4ff", "#bfe3ff"),
      M("rgba(14,116,144,.55)", "rgba(37,99,235,.5)", "rgba(6,182,212,.5)", G("#bfe9ff", "#4f9cf0"))
    ], ["Feuilles", "Forêt", "Vagues", "Océan"]],
    ["Motifs", "Patterns", "💠", [
      T(heart(40, 40, 1.1, "#ec4899") + heart(120, 40, .7, "#ec4899") + heart(80, 110, 1.1, "#ec4899") + heart(10, 120, .7, "#ec4899") + heart(150, 125, .7, "#ec4899"), "#fff5f8", "#ffe0ea"),
      T(CONFETTI, "#ffffff", "#f3f0ff"),
      T(DOTS, "#ffffff", "#e8f1ff"),
      T(DIAM, "#f7faff", "#e5eeff")
    ], ["Cœurs", "Confettis", "Pois", "Losanges"]],
    ["Nuit", "Night", "🌙", [
      T(STARS, "#1b2750", "#0b1127"),
      M("rgba(99,102,241,.45)", "rgba(59,130,246,.35)", "rgba(139,92,246,.35)", G("#1a2142", "#0a0f24")),
      M("rgba(52,211,153,.4)", "rgba(99,102,241,.45)", "rgba(34,211,238,.3)", G("#10243a", "#0a1426")),
      M("rgba(249,115,22,.4)", "rgba(239,68,68,.35)", "rgba(251,191,36,.25)", G("#2a1a1a", "#120a0a")),
      G("#2d333b", "#14171c")
    ], ["Nuit étoilée", "Minuit", "Aurore nocturne", "Braise", "Graphite"], 1]
  ];
  if(window.__twallX){try{window.__twallX(CATS,G)}catch(e){}}
  function sizeOf(v) { if (/^url\("data:image\/svg/.test(v)) return "160px 160px, cover"; if (/1\.6px,transparent 1\.8px/.test(v)) return "22px 22px, cover"; return "cover"; }
  function apply() {
    var k = key();
    [["chat", "u"], ["gMsgs", "g"]].forEach(function (p) {
      var e = $(p[0]); if (!e) return;
      var v = (k && k.charAt(0) === p[1]) ? W[k] : null;
      if (v) {
        e.style.setProperty("background-image", v, "important");
        e.style.setProperty("background-size", sizeOf(v), "important");
        e.style.setProperty("background-position", "center", "important");
      } else {
        e.style.removeProperty("background-image");
        e.style.removeProperty("background-size");
        e.style.removeProperty("background-position");
      }
    });
  }
  function setWall(v) {
    var k = key(); if (!k) return;
    if (v) W[k] = v; else delete W[k];
    save(); apply(); try{window.__wallSync&&window.__wallSync.changed(k,v)}catch(e){}
  }
  function pickPhoto() {
    var f = document.createElement("input"); f.type = "file"; f.accept = "image/*";
    f.onchange = function () {
      var file = f.files && f.files[0]; if (!file) return;
      var u = window.URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        var s = Math.min(1, 900 / Math.max(im.width, im.height));
        var c = document.createElement("canvas");
        c.width = Math.round(im.width * s); c.height = Math.round(im.height * s);
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        window.URL.revokeObjectURL(u);
        setWall("url(" + c.toDataURL("image/jpeg", 0.6) + ")");
      };
      im.src = u;
    };
    f.click();
  }
  function openSheet() {
    if (!key()) return;
    var old = $("wSheet"); if (old) old.remove();
    var o = document.createElement("div"); o.id = "wSheet";
    o.style.cssText = "position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;background:rgba(0,0,0,.18);display:flex;align-items:flex-end";
    var s = document.createElement("div");
    s.style.cssText = "background:#fff;width:100%;max-height:82vh;overflow:auto;border-radius:26px 26px 0 0;padding:10px 16px calc(env(safe-area-inset-bottom) + 16px);color:#0F1B24;box-shadow:0 -10px 40px rgba(0,0,0,.25)";
    var gr = document.createElement("div"); gr.style.cssText = "width:44px;height:5px;border-radius:3px;background:#d5dde3;margin:0 auto 12px"; s.appendChild(gr);
    var h = document.createElement("div");
    h.textContent = "🎨 " + (fr() ? "Palette de la discussion" : "Chat palette");
    h.style.cssText = "font-weight:800;font-size:18px";
    var sub = document.createElement("div");
    sub.textContent = fr() ? "Touche un thème : il s'applique tout de suite, des deux côtés." : "Tap a colour: it applies instantly.";
    sub.style.cssText = "font-size:12.5px;color:#6B7C8D;margin:2px 0 6px";
    s.appendChild(h); s.appendChild(sub);
    var btns = [];
    function mark() {
      var cur = W[key()] || null;
      btns.forEach(function (x) {
        var on = x[1] === cur;
        x[0].style.boxShadow = on ? "0 0 0 3px #0a7cff,0 4px 12px rgba(10,124,255,.35)" : "0 2px 8px rgba(0,0,0,.16)";
        x[0].style.transform = on ? "scale(1.05)" : "none";
        x[0].firstChild.style.display = on ? "flex" : "none";
      });
    }
    CATS.forEach(function (c) {
      var t = document.createElement("div");
      t.textContent = c[2] + "  " + (fr() ? c[0] : c[1]);
      t.style.cssText = "font-weight:800;font-size:15px;color:#0F1B24;margin:20px 0 10px";
      s.appendChild(t);
      var row = document.createElement("div"); row.style.cssText = "display:grid;grid-template-columns:repeat(2,1fr);gap:14px 12px";
      c[3].forEach(function (v, i) {
        var w = document.createElement("div");
        var b = document.createElement("button"); b.type = "button";
        b.style.cssText = "position:relative;display:block;width:100%;height:140px;border-radius:18px;border:0;padding:0;overflow:hidden;transition:transform .15s,box-shadow .15s;background-image:" + v + ";background-size:" + sizeOf(v) + ";background-position:center";
        var ck = document.createElement("span"); ck.textContent = "✓";
        ck.style.cssText = "display:none;position:absolute;right:8px;top:8px;z-index:2;width:24px;height:24px;border-radius:50%;background:#0a7cff;color:#fff;font-size:14px;font-weight:800;align-items:center;justify-content:center";
        b.appendChild(ck);
        function bub(css, bg) { var d = document.createElement("span"); d.style.cssText = "position:absolute;height:22px;border-radius:13px;" + css + ";background:" + bg; b.appendChild(d); }
        var rc = c[5] ? "rgba(255,255,255,.22)" : "rgba(255,255,255,.96);box-shadow:0 1px 3px rgba(0,0,0,.14)";
        bub("left:10px;top:34px;width:52%", rc);
        bub("right:10px;top:66px;width:44%", "#0a7cff");
        bub("left:10px;top:98px;width:34%", rc);
        b.onclick = function () { setWall(v); mark(); };
        btns.push([b, v]);
        var nm = document.createElement("div"); nm.textContent = (c[4] && c[4][i]) || "";
        nm.style.cssText = "text-align:center;font-size:13px;font-weight:700;color:#52667a;margin-top:6px";
        w.appendChild(b); w.appendChild(nm); row.appendChild(w);
      });
      s.appendChild(row);
    });
    var bar = document.createElement("div"); bar.style.cssText = "display:flex;gap:8px;margin-top:18px";
    function act(label, fn, main) {
      var b = document.createElement("button"); b.type = "button"; b.textContent = label;
      b.style.cssText = "flex:1;padding:12px 6px;border-radius:14px;font-weight:700;font-size:14px;border:1.5px solid " + (main ? "#0a7cff" : "#E3ECF0") + ";background:" + (main ? "#0a7cff" : "#F4F8FA") + ";color:" + (main ? "#fff" : "#0F1B24");
      b.onclick = fn; bar.appendChild(b);
    }
    act(fr() ? "Sans fond" : "None", function () { setWall(null); mark(); });
    act(fr() ? "Terminé" : "Done", function () { o.remove(); }, true);
    s.appendChild(bar);
    o.onclick = function (e) { if (e.target === o) o.remove(); };
    o.appendChild(s); document.body.appendChild(o); mark();
  }
  function addBtn() {
    [["#scrChat .chead", "wBtnU"], ["#scrGroup .hdr", "wBtnG"]].forEach(function (p) {
      var h = document.querySelector(p[0]); if (!h || $(p[1])) return;
      var b = document.createElement("button"); b.id = p[1]; b.type = "button";
      b.setAttribute("aria-label", "Fond"); b.textContent = "🎨";
      b.style.cssText = "width:40px;height:40px;border:0;border-radius:50%;background:transparent;font-size:20px;padding:0;margin:0 2px;flex:none";
      b.onclick = openSheet; h.appendChild(b);
    });
  }
  window.__wallW={get:function(){return W},put:function(k,v){if(v)W[k]=v;else delete W[k];save();apply()},key:key,cats:CATS,fr:fr};
  setInterval(function () { addBtn(); apply(); }, 700);
})();
