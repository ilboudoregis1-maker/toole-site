/* TÕÕLé — modifier un message (appui long) : le serveur remplace l'ancien texte */
(function () {
  "use strict";
  if (window.__tedit) return; window.__tedit = 1;
  var ED = {}, busy = false, lastKey = "", lastT = 0;
  function $(i) { return document.getElementById(i); }
  function say(t) { try { toast(t); } catch (e) { } }
  function visible(i) { var e = $(i); return !!e && e.offsetParent !== null; }
  function ctx() {
    try { if (visible("gMsgs") && gCur) return { g: true, id: gCur.id, box: "gMsgs" }; } catch (e) { }
    try { if (visible("chat") && peer) return { g: false, id: peer.id, box: "chat" }; } catch (e) { }
    return null;
  }
  function editable(m, mine) {
    return !!(mine && m && m.id && !m.audio_path && typeof m.body === "string" && !/^(\[\[|📷|🔒)/.test(m.body));
  }
  function reload(g, other) {
    try {
      if (g) { loadGroupMsgs(); return; }
      localStorage.removeItem("tmh:tmc:" + me() + ":" + other); /* force la relecture complète */
      loadMsgs();
    } catch (e) { }
  }
  function paint() {
    var c = ctx(); if (!c) return;
    var list = $(c.box).querySelectorAll(".m[data-mid]");
    for (var i = 0; i < list.length; i++) {
      var d = list[i], r = ED[(c.g ? "g" : "u") + d.dataset.mid];
      if (!r) continue;
      for (var n = d.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3 && n.nodeValue.trim()) { if (n.nodeValue !== r.body) n.nodeValue = r.body; break; }
      }
      if (!d.querySelector(".tedit")) {
        var s = document.createElement("span"); s.className = "tedit"; s.textContent = "modifié · ";
        s.style.cssText = "font-size:11px;font-style:italic;opacity:.7";
        var t = d.querySelector(".t");
        if (t) t.insertBefore(s, t.firstChild); else d.appendChild(s);
      }
    }
  }
  function sync() {
    var c = ctx(); if (!c || busy || document.hidden) return;
    var key = (c.g ? "g" : "u") + c.id;
    if (key === lastKey && Date.now() - lastT < 10000) return;
    lastKey = key; lastT = Date.now(); busy = true;
    var id = me();
    var q = c.g ? "/rest/v1/group_messages?select=*&group_id=eq." + c.id + "&edited_at=not.is.null"
      : "/rest/v1/messages?select=*&or=(and(sender.eq." + id + ",receiver.eq." + c.id + "),and(sender.eq." + c.id + ",receiver.eq." + id + "))&edited_at=not.is.null";
    Promise.resolve(window.api(q)).then(function (rows) {
      var fresh = false;
      (Array.isArray(rows) ? rows : []).forEach(function (r) {
        if (/^(E1\.|G1\.|🔒)/.test(r.body)) return;
        var k = (c.g ? "g" : "u") + r.id, seen = "tedit:" + k;
        ED[k] = r;
        if (localStorage.getItem(seen) !== r.edited_at) { localStorage.setItem(seen, r.edited_at); fresh = true; }
      });
      if (fresh) reload(c.g, c.id);
      paint();
    }).catch(function () { }).then(function () { busy = false; });
  }
  async function save(m, g, other, text) {
    if (typeof window.__e2eEnc !== "function") throw new Error("Chiffrement indisponible");
    var row = g ? { group_id: other, body: text } : { receiver: other, body: text };
    await window.__e2eEnc(row, g); /* chiffré comme un envoi normal */
    var ok = await window.api("/rest/v1/rpc/edit_message", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify({ p_id: String(m.id), p_body: row.body, p_group: g }) });
    if (ok === false) throw new Error("Message introuvable");
  }
  function editor(m, g) {
    var c = ctx(); if (!c) return;
    var other = c.id, o = document.createElement("div");
    o.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(5,25,50,.5);display:flex;align-items:flex-start;justify-content:center;padding:18vh 16px 0";
    var box = document.createElement("div");
    box.style.cssText = "width:100%;max-width:420px;background:#fff;color:#0b2a5b;border-radius:20px;padding:16px;box-sizing:border-box";
    var h = document.createElement("div"); h.textContent = "Modifier le message"; h.style.cssText = "font-weight:800;margin-bottom:10px";
    var ta = document.createElement("textarea"); ta.value = m.body; ta.rows = 4;
    ta.style.cssText = "width:100%;box-sizing:border-box;border:1px solid #9fd8ee;border-radius:12px;padding:10px;font:inherit;background:#fff;color:#0b2a5b";
    var bar = document.createElement("div"); bar.style.cssText = "display:flex;gap:8px;margin-top:12px";
    function btn(label, bg, fg, f) {
      var b = document.createElement("div"); b.textContent = label;
      b.style.cssText = "flex:1;text-align:center;padding:11px;border-radius:18px;font-weight:800;background:" + bg + ";color:" + fg;
      b.onclick = f; bar.appendChild(b); return b;
    }
    btn("Annuler", "#e8f2ff", "#0b2a5b", function () { o.remove(); });
    var sending = false;
    btn("Enregistrer", "linear-gradient(135deg,#00c2e0,#2f6fe0)", "#fff", function () {
      var text = ta.value.trim();
      if (sending || !text) return;
      if (text === m.body) { o.remove(); return; }
      sending = true;
      save(m, g, other, text).then(function () {
        o.remove(); m.body = text; ED[(g ? "g" : "u") + m.id] = { body: text };
        paint(); reload(g, other); say("Message modifié");
      }, function (e) { sending = false; say("Modification impossible : " + (e && e.message)); });
    });
    box.appendChild(h); box.appendChild(ta); box.appendChild(bar); o.appendChild(box); document.body.appendChild(o);
    ta.focus();
  }
  function wrap(name, g, p) {
    var f = window[name]; if (typeof f !== "function" || f.__tedit) return;
    var w = function (m, mine) {
      var r = f.apply(this, arguments);
      var c = $(p + "C");
      if (c && editable(m, mine) && !$(p + "E")) {
        var b = document.createElement("button"); b.className = "sa"; b.id = p + "E"; b.textContent = "Modifier";
        b.onclick = function () { try { closeSheet(); } catch (e) { } editor(m, g); };
        c.parentNode.insertBefore(b, c);
      }
      return r;
    };
    w.__tedit = 1; w.__tdel = f.__tdel; window[name] = w;
  }
  function start() {
    wrap("openSheet", false, "sm"); wrap("gOpenMenu", true, "gm");
    ["chat", "gMsgs"].forEach(function (i) { var e = $(i); if (e) new MutationObserver(paint).observe(e, { childList: true }); });
    setInterval(sync, 1500);
  }
  if (document.readyState === "complete") start(); else window.addEventListener("load", start);
})();
