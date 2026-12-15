/* TÕÕLé — télécharger une vidéo de Découvrir avec la fermeture TÕÕLé à la fin */
(function () {
  "use strict";
  if (window.__tfin) return; window.__tfin = 1;
  var busy = false, OUT = 2.6;
  function E(t, css, x) { var e = document.createElement(t); if (css) e.style.cssText = css; if (x != null) e.textContent = x; return e; }
  function say(m) { var d = E("div", "position:fixed;left:16px;right:16px;bottom:90px;z-index:2147483600;padding:12px;border-radius:14px;background:#0f172a;color:#fff;font:600 14px sans-serif;text-align:center", m); document.body.appendChild(d); setTimeout(function () { d.remove(); }, 4000); }
  function get(path) {
    return Promise.resolve().then(function () { return fetch(window.tgUrl(path, "video")); }).then(function (r) { if (!r.ok) throw 1; return r.blob(); })
      .catch(function () { return fetch("https://res.cloudinary.com/mydh3xtz/video/upload/toole/" + path).then(function (r) { if (!r.ok) throw new Error("Vidéo introuvable"); return r.blob(); }); });
  }
  function outro(x, W, H, t, who) {
    var u = Math.min(W, H), k = Math.min(1, t / 0.6), e = 1 - Math.pow(1 - k, 3);
    var g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#2a7bff"); g.addColorStop(1, "#06195a");
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.save(); x.translate(W / 2, H / 2); x.textAlign = "center";
    x.strokeStyle = "rgba(255,255,255," + (0.35 * (1 - Math.min(1, t / 1.4))) + ")"; x.lineWidth = u * 0.012;
    x.beginPath(); x.arc(0, 0, u * (0.1 + t * 0.35), 0, 7); x.stroke();
    x.globalAlpha = e; x.scale(0.7 + 0.3 * e, 0.7 + 0.3 * e);
    x.fillStyle = "#fff"; x.font = "900 " + (u * 0.18) + "px sans-serif"; x.fillText("TÕÕLé", 0, 0);
    x.globalAlpha = Math.max(0, Math.min(1, (t - 0.5) * 2));
    x.font = "600 " + (u * 0.042) + "px sans-serif"; x.fillText("toujours plus proche de vous !", 0, u * 0.11);
    x.fillStyle = "#9fe8ff"; x.font = "800 " + (u * 0.055) + "px sans-serif"; x.fillText(who, 0, u * 0.23);
    x.restore();
  }
  function jingle(ac, dest) {
    [523, 784, 1047].forEach(function (f, i) {
      var o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + 0.1 + i * 0.16;
      o.frequency.value = f; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
      o.connect(g); g.connect(dest); o.start(t); o.stop(t + 0.75);
    });
  }
  function build(blob, who, prog, ctl) {
    return new Promise(function (ok, ko) {
      var M = window.MediaRecorder; if (!M) return ko(new Error("Non disponible sur ce téléphone"));
      var v = document.createElement("video"), url = window.URL.createObjectURL(blob), ac = null, rec = null, raf = 0, done = false, chunks = [], wd = 0;
      v.playsInline = true; v.preload = "auto";
      function stop(err) {
        if (done) return; done = true; cancelAnimationFrame(raf); clearTimeout(wd);
        try { v.pause(); } catch (e) { }
        if (err) { try { rec && rec.stop(); } catch (e) { } clean(); ko(err); }
      }
      function clean() { try { ac && ac.close(); } catch (e) { } window.URL.revokeObjectURL(url); }
      ctl.cancel = function () { stop(new Error("abort")); };
      v.onerror = function () { stop(new Error("Vidéo illisible")); };
      v.onloadeddata = function () {
        v.onloadeddata = null;
        var s = Math.min(1, 960 / Math.max(v.videoWidth, v.videoHeight)), W = Math.round(v.videoWidth * s / 2) * 2 || 540, H = Math.round(v.videoHeight * s / 2) * 2 || 960;
        var cv = document.createElement("canvas"); cv.width = W; cv.height = H; var x = cv.getContext("2d");
        var tracks = cv.captureStream(30).getVideoTracks(), dest = null;
        try { var AC = window.AudioContext || window.webkitAudioContext; ac = new AC(); ac.resume(); dest = ac.createMediaStreamDestination(); ac.createMediaElementSource(v).connect(dest); tracks = tracks.concat(dest.stream.getAudioTracks()); } catch (e) { }
        var mime = ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/webm;codecs=vp8,opus", "video/webm"].filter(function (m) { return M.isTypeSupported(m); })[0];
        if (!mime) return stop(new Error("Format non disponible"));
        rec = new M(new MediaStream(tracks), { mimeType: mime, videoBitsPerSecond: 2500000 });
        rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
        rec.onstop = function () { clean(); var type = mime.split(";")[0]; ok(new Blob(chunks, { type: type })); };
        var end = 0;
        function frame() {
          if (done) return;
          if (!end) {
            x.drawImage(v, 0, 0, W, H);
            x.font = "800 " + Math.round(W * 0.045) + "px sans-serif"; x.fillStyle = "rgba(255,255,255,.75)"; x.fillText("TÕÕLé " + who, W * 0.04, H * 0.05);
            if (isFinite(v.duration)) prog(v.currentTime / (v.duration + OUT));
            if (v.ended) { end = performance.now(); if (dest) jingle(ac, dest); }
          } else {
            var t = (performance.now() - end) / 1000; outro(x, W, H, t, who); prog(0.9 + 0.1 * t / OUT);
            if (t >= OUT) { done = true; clearTimeout(wd); rec.stop(); return; }
          }
          raf = requestAnimationFrame(frame);
        }
        wd = setTimeout(function () { stop(new Error("Trop long, réessaie")); }, ((isFinite(v.duration) ? v.duration : 120) + 30) * 1000);
        v.play().then(function () { rec.start(500); frame(); }).catch(function () { stop(new Error("Lecture refusée")); });
      };
      v.src = url;
    });
  }
  async function save(blob) {
    var name = "toole-video-" + Date.now() + (/mp4/.test(blob.type) ? ".mp4" : ".webm"), C = window.Capacitor;
    if (C && C.isNativePlatform && C.isNativePlatform()) {
      var P = C.Plugins || {}; if (!P.Filesystem || !P.Share) throw new Error("Enregistrement indisponible");
      var data = await new Promise(function (ok, ko) { var r = new FileReader(); r.onload = function () { ok(String(r.result).split(",")[1]); }; r.onerror = ko; r.readAsDataURL(blob); });
      var w = await P.Filesystem.writeFile({ path: name, data: data, directory: "CACHE" });
      await P.Share.share({ title: name, url: w.uri, dialogTitle: "Enregistrer la vidéo" });
    } else { var a = document.createElement("a"); a.href = window.URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
  }
  async function run(srcFn, who) {
    if (busy) return; busy = true;
    var ctl = { off: false, cancel: function () { ctl.off = true; } };
    var o = E("div", "position:fixed;inset:0;z-index:100070;background:rgba(5,10,25,.9);color:#fff;font:700 15px sans-serif;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;padding:30px;text-align:center");
    var t = E("div", "", "Chargement de la vidéo…"), bar = E("div", "width:80%;height:8px;border-radius:4px;background:#26304d;overflow:hidden"), f = E("div", "height:100%;width:0;background:linear-gradient(90deg,#00d4ff,#2f6fe0)"), c = E("div", "padding:10px 22px;border-radius:20px;background:#26304d", "Annuler");
    bar.appendChild(f); o.appendChild(t); o.appendChild(bar); o.appendChild(c); document.body.appendChild(o);
    c.onclick = function () { ctl.cancel(); o.remove(); };
    document.querySelectorAll("#tvScr video").forEach(function (v) { v.pause(); });
    try {
      var src = await srcFn(); if (ctl.off) return;
      var out = await build(src, who, function (p) { var n = Math.min(100, Math.round(p * 100)); f.style.width = n + "%"; t.textContent = "Préparation… " + n + " % · garde l'écran allumé"; }, ctl);
      o.remove(); await save(out);
    } catch (e) {
      o.remove(); if (!/abort|cancel|dismiss/i.test(String(e && (e.message || e)))) say("Téléchargement impossible : " + ((e && e.message) || e));
    } finally { busy = false; }
  }
  function download(path, who) { return run(function () { return get(path); }, who); }
  window.__tfinBlob = function (bl, who) { return run(function () { return Promise.resolve(bl); }, who || ""); };
  setInterval(function () {
    document.querySelectorAll("#tvScr .tvi").forEach(function (it) {
      var rail = it.querySelector(".tvr"); if (!rail || !it.__p || rail.querySelector(".tfin")) return;
      var b = E("button"); b.className = "tfin"; b.innerHTML = "<i>⬇️</i><span></span>";
      b.onclick = function (e) { e.stopPropagation(); var n = it.querySelector(".tvn b"); download(it.__p, n ? n.textContent : ""); };
      rail.appendChild(b);
    });
  }, 700);
})();

/*fin-obl*/
