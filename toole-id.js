/* TÕÕLé ID v1.1 — utilise les fonctions globales de l'app : api(chemin, options) et me().
   Prérequis : www/lib/qrcode.js (expose `qrcode`). */
(function () {
  var BASE = 'https://ilboudoregis1-maker.github.io/toole-officiel/id.html?t=';
  function J(o) { return JSON.stringify(o); }
  function ok() { return typeof api === 'function' && typeof me === 'function'; }
  function el(h) { var d = document.createElement('div'); d.innerHTML = h.trim(); return d.firstChild; }

  async function myId() {
    var r = await api('/rest/v1/toole_id?select=*&user_id=eq.' + me());
    return r && r[0];
  }
  function qrSvg(token) {
    var q = qrcode(0, 'M'); q.addData(BASE + token); q.make();
    return q.createSvgTag({ cellSize: 6, margin: 4 });
  }
  function saveVisibility(patch) {
    return api('/rest/v1/toole_id_visibility?user_id=eq.' + me(), { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: J(patch) });
  }
  function rotateQR() { return api('/rest/v1/rpc/toole_id_rotate', { method: 'POST', body: '{}' }); }
  function orderCard(templateId) {
    return api('/rest/v1/toole_card_orders', { method: 'POST', headers: { Prefer: 'return=minimal' }, body: J({ user_id: me(), template_id: templateId || 1 }) });
  }
  function myOrders() { return api('/rest/v1/toole_card_orders?select=*&order=created_at.desc&user_id=eq.' + me()); }
  function fetchPublic(token) { return api('/rest/v1/rpc/toole_id_public', { method: 'POST', body: J({ p_token: token }) }); }

  // Secrétariat (RLS : réservé aux membres de toole_id_staff)
  async function staffOrders() {
    var o = (await api('/rest/v1/toole_card_orders?select=*&order=created_at.asc')) || [];
    if (!o.length) return o;
    var ids = o.map(function (x) { return x.user_id; }).join(',');
    var t = (await api('/rest/v1/toole_id?select=user_id,id_number,public_token&user_id=in.(' + ids + ')')) || [];
    var m = {}; t.forEach(function (x) { m[x.user_id] = x; });
    o.forEach(function (x) { x.toole_id = m[x.user_id] || null; });
    return o;
  }
  function staffSetStatus(id, status) {
    return api('/rest/v1/toole_card_orders?id=eq.' + id, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: J({ status: status, updated_at: new Date().toISOString() }) });
  }

  async function openTooleId() {
    if (!ok()) return alert('TÕÕLé ID : api() ou me() introuvable');
    var id; try { id = await myId(); } catch (e) { return alert('Erreur : ' + (e.message || e)); }
    if (!id) return alert('TÕÕLé ID indisponible pour ce compte');
    var ov = el('<div style="position:fixed;inset:0;z-index:99999;background:#fff;overflow:auto;padding:20px;font-family:sans-serif;text-align:center">' +
      '<h2 style="color:#1565FF;margin:8px 0 0">TÕÕLé ID</h2><p style="color:#555;margin:4px 0">Mon identité, un scan suffit</p>' +
      '<div style="max-width:260px;margin:12px auto">' + qrSvg(id.public_token) + '</div><b>' + id.id_number + '</b>' +
      (id.status === 'suspendu' ? '<p style="color:#c00">QR suspendu</p>' : '') +
      '<div style="display:grid;gap:10px;max-width:320px;margin:18px auto">' +
      '<button id="ti-share">Partager mon QR Code</button><button id="ti-card">Commander ma carte physique</button>' +
      '<button id="ti-rot">Remplacer mon QR Code</button><button id="ti-close">Fermer</button></div></div>');
    document.body.appendChild(ov);
    ov.querySelector('#ti-close').onclick = function () { ov.remove(); };
    ov.querySelector('#ti-share').onclick = function () {
      var u = BASE + id.public_token;
      if (navigator.share) navigator.share({ title: 'TÕÕLé ID', url: u }); else prompt('Lien', u);
    };
    ov.querySelector('#ti-card').onclick = async function () {
      try { await orderCard(1); alert('Demande envoyée au secrétariat'); } catch (e) { alert('Erreur : ' + (e.message || e)); }
    };
    ov.querySelector('#ti-rot').onclick = async function () {
      if (!confirm("L'ancien QR ne fonctionnera plus. Continuer ?")) return;
      try { await rotateQR(); ov.remove(); openTooleId(); } catch (e) { alert('Erreur : ' + (e.message || e)); }
    };
  }

  window.TooleID = { open: openTooleId, myId: myId, qrSvg: qrSvg, saveVisibility: saveVisibility, rotateQR: rotateQR,
    orderCard: orderCard, myOrders: myOrders, fetchPublic: fetchPublic, staffOrders: staffOrders, staffSetStatus: staffSetStatus };
})();
