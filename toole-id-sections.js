(function(){
var st=document.createElement('style');
st.textContent=[
'.tid-ttl{font-size:12px;font-weight:800;letter-spacing:1.4px;text-transform:uppercase;opacity:.55;margin:22px 6px 10px}',
'.tid-tiles{gap:12px!important}',
'.tid-tile{border-radius:20px!important;box-shadow:0 8px 22px rgba(11,59,122,.14);transition:transform .15s,box-shadow .15s}',
'.tid-tile:active{transform:scale(.94);box-shadow:0 3px 10px rgba(11,59,122,.12)}',
'.tid-row{border-radius:18px!important;box-shadow:0 4px 14px rgba(11,59,122,.10);transition:transform .15s}',
'.tid-row:active{transform:scale(.98)}',
'.tid-row.d{box-shadow:0 4px 14px rgba(220,60,60,.12)}'
].join('');
document.head.appendChild(st);
function lab(t){var d=document.createElement('div');d.className='tid-ttl';d.textContent=t;return d}
function put(sel,t){var e=document.querySelector(sel);if(e&&e.parentNode)e.parentNode.insertBefore(lab(t),e)}
function deco(){
var t=document.querySelector('.tid-tiles');
if(!t||t.getAttribute('data-dec'))return;
t.setAttribute('data-dec','1');
put('.tid-tiles','Actions rapides');
put('.tid-a4','Mon profil ID');
put('.tid-a7','Sécurité');
}
new MutationObserver(deco).observe(document.body,{childList:true,subtree:true});
})();
(function(){
var s=document.createElement('style');
s.textContent=[
'#tiSec{margin:14px 16px!important;padding:16px!important;gap:16px!important;box-shadow:0 12px 28px rgba(21,101,255,.30);transition:transform .15s}',
'#tiSec:active{transform:scale(.98)}',
'#tiSec .tq{box-shadow:0 6px 16px rgba(0,0,0,.25)}',
'#tiSec .tn{letter-spacing:1.2px!important;border:1px solid rgba(255,255,255,.25)}',
'#tiSec>div:last-child{width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;font-size:24px!important;flex:none}'
].join('');
document.head.appendChild(s);
})();
(function(){
var s=document.createElement('style');
s.textContent=[
'.tid-menu{position:fixed;right:12px;top:calc(env(safe-area-inset-top,0px) + 58px);z-index:99998;min-width:230px;padding:8px;border-radius:18px;background:#fff;color:#0b1f44;box-shadow:0 16px 40px rgba(11,31,68,.28);animation:tidm .18s}',
'@keyframes tidm{from{opacity:0;transform:translateY(-6px) scale(.97)}to{opacity:1;transform:none}}',
'.tid-mi{display:flex;align-items:center;gap:12px;padding:12px;border-radius:12px;font-size:15px;font-weight:600}',
'.tid-mi:active{background:#eef4ff}',
'.tid-mi svg{width:22px;height:22px;flex:none;stroke:#1565FF;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}'
].join('');
document.head.appendChild(s);
})();
(function(){
var DOTS='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg>';
var I1='<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="11" r="2"/><path d="M6 16c.6-1.5 2-2 3-2s2.4.5 3 2M14 10h4M14 13h3"/>';
var I2='<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>';
var I3='<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>';
function close(){var m=document.getElementById('tidMenu');if(m)m.remove()}
function item(ic,t,f){var d=document.createElement('div');d.className='tid-mi';d.innerHTML='<svg viewBox="0 0 24 24">'+ic+'</svg><span>'+t+'</span>';d.onclick=function(){close();f()};return d}
function openMenu(){
if(document.getElementById('tidMenu')){close();return}
var m=document.createElement('div');m.id='tidMenu';m.className='tid-menu';
m.appendChild(item(I1,'Carte ID TÕÕLé',function(){if(window.TooleID&&TooleID.open)TooleID.open()}));
m.appendChild(item(I2,'Scanner un ID',function(){if(window.TooleIDScan)window.TooleIDScan()}));
m.appendChild(item(I3,'Ma fiche publique',function(){if(!window.TooleID||!window.TooleIDOpenFiche)return;TooleID.myId().then(function(id){if(id)window.TooleIDOpenFiche(id.public_token)})}));
document.body.appendChild(m);
setTimeout(function(){document.addEventListener('click',close,{once:true})},0)}
function ensure(){
var h=document.querySelector('#scrList .hdr');
if(!h||document.getElementById('tidMore'))return;
var b=document.createElement('span');b.className='ic';b.id='tidMore';b.setAttribute('aria-label','Menu TÕÕLé ID');
b.innerHTML=DOTS;b.onclick=openMenu;h.appendChild(b)}
setInterval(ensure,700);
})();
(function(){
var s=document.createElement('style');
s.textContent=[
'.tid-scr{background:radial-gradient(120% 55% at 100% -5%,rgba(0,194,224,.22),transparent 55%),radial-gradient(90% 45% at -10% 28%,rgba(42,123,255,.16),transparent 55%),linear-gradient(180deg,#f4f8ff,#eaf2ff)}',
'.tid-scr .tid-back{background:rgba(255,255,255,.85);border:1px solid rgba(21,101,255,.18);box-shadow:0 6px 16px rgba(21,101,255,.15)}',
'.tid-h{background:linear-gradient(90deg,#0a2a66,#1565FF 55%,#00b4d8);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}',
'.tid-tile,.tid-row,.tid-grp,.tid-sec{background:rgba(255,255,255,.82);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid rgba(21,101,255,.13)}',
'.tid-ttl:before{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#00b4d8;box-shadow:0 0 8px #00b4d8;margin-right:8px;vertical-align:1px}',
'.tid-ic{background:linear-gradient(135deg,#1565FF,#00b4d8);animation:tidGlow 3s ease-in-out infinite}',
'@keyframes tidGlow{0%,100%{box-shadow:0 8px 20px rgba(0,194,224,.30)}50%{box-shadow:0 8px 28px rgba(0,194,224,.55)}}'
].join('');
document.head.appendChild(s);
})();
(function(){
var s=document.createElement('style');
s.textContent=[
'.tid-ri{background:linear-gradient(135deg,#eaf1ff,#d9f6fb);box-shadow:inset 0 0 0 1px rgba(21,101,255,.12)}',
'.tid-row.d .tid-ri{background:#ffe9e7}',
'.tid-scr .tid-btn{background:linear-gradient(135deg,#1565FF,#00b4d8);box-shadow:0 10px 24px rgba(0,180,216,.35)}',
'.tid-scr .tid-in:focus{border-color:#00b4d8;box-shadow:0 0 0 4px rgba(0,180,216,.15)}',
'.tid-scr .tid-add{border-color:#7fdcec;background:rgba(0,194,224,.06)}',
'.tid-sw input:checked+span{background:linear-gradient(90deg,#1565FF,#00b4d8);box-shadow:0 0 10px rgba(0,180,216,.5)}',
'#tidDet .tid-sr span{color:#5b6b85;font-weight:600}',
'#tidDet .tid-sr b{color:#1565FF;font-size:14px}'
].join('');
document.head.appendChild(s);
})();
(function(){
function toast(m){var t=document.createElement('div');t.className='tid-toast';t.textContent=m;document.body.appendChild(t);setTimeout(function(){t.remove()},1800)}
function cp(v){try{navigator.clipboard.writeText(String(v));toast('Copié ✓')}catch(e){toast('Copie impossible')}}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function row(l,v,k){return '<div class="tid-sr"'+(k?' data-cp="'+esc(k)+'"':'')+'><span>'+l+'</span><b>'+v+'</b></div>'}
function n(a,old){return Array.isArray(a)&&a.length?a.length:(old?1:0)}
async function fill(box){
try{
var id=await TooleID.myId();if(!id)return;
var v=((await api('/rest/v1/toole_id_visibility?select=*&user_id=eq.'+me()))||[])[0]||{};
var K=['show_name','show_job','show_bio','show_phone','show_email','show_links','show_address','show_photo'];
var on=K.filter(function(k){return v[k]===true}).length,tk=String(id.public_token||'');
var h=row('Numéro ID',esc(id.id_number||'—'),id.id_number);
h+=row('Statut',id.status==='suspendu'?'<span style="color:#c4281c">Suspendu</span>':'<span style="color:#0a9b6b">Actif</span>');
h+=row('Jeton du QR',esc(tk.slice(0,4)+'••••'+tk.slice(-4)));
h+=row('Infos visibles au scan',on+' sur '+K.length);
h+=row('Numéros enregistrés',n(v.phones,v.phone));
h+=row('E-mails enregistrés',n(v.emails,v.public_email));
h+=row('Liens enregistrés',n(v.link_list));
if(id.created_at)h+=row('Carte créée le',new Date(id.created_at).toLocaleDateString('fr-FR'));
box.innerHTML=h;
box.querySelectorAll('[data-cp]').forEach(function(r){r.onclick=function(){cp(r.getAttribute('data-cp'))}});
}catch(e){box.innerHTML=row('Détails','Indisponibles')}}
function build(a7){
if(a7.parentNode.querySelector('#tidDet'))return;
var ref=a7.previousElementSibling;if(!ref||!ref.classList.contains('tid-ttl'))ref=a7;
var t=document.createElement('div');t.className='tid-ttl';t.textContent='Détails de ma carte';
var g=document.createElement('div');g.id='tidDet';g.className='tid-grp';g.innerHTML=row('Chargement','…');
ref.parentNode.insertBefore(g,ref);ref.parentNode.insertBefore(t,g);fill(g)}
new MutationObserver(function(){var a=document.querySelector('.tid-a7');if(a)build(a)}).observe(document.body,{childList:true,subtree:true});
})();
