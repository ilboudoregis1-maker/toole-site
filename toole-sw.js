/* TÕÕLé SW v2 : lecture hors ligne (API, images, vidéos déjà vues) et connexion faible */
var V='v202612150001',AP='toole-api-'+V,IM='toole-img-'+V,VD='toole-svid-v1',SB='jbjeqxubpqqypysfsubd.supabase.co',NET=3500,MAXV=25*1048576;
var KEEP=[AP,IM,VD,'toole-vid-v1','toole-pimg-v1','toole-feed-v1'],ONCE=/(^|[\/_.-])once([\/_.-]|$)/i,busy={};
self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('toole-')===0&&KEEP.indexOf(n)<0}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
async function trim(c,n){var k=await c.keys();while(k.length>n)await c.delete(k.shift())}
function once(u){var s=u.pathname+u.search;try{s=decodeURIComponent(s)}catch(e){}return ONCE.test(s)}
function tmo(ms,v){return new Promise(function(r){setTimeout(function(){r(v)},ms)})}
async function netFirst(e,r){var c=await caches.open(AP),m=await c.match(r,{ignoreVary:true});
 var p=fetch(r.clone()).then(function(x){if(x.ok){c.put(r,x.clone()).then(function(){return trim(c,400)}).catch(function(){})}return x});
 if(!m)return p;e.waitUntil(p.catch(function(){}));
 return Promise.race([p.then(function(x){return x.ok?x:m},function(){return m}),tmo(NET,m)])}
async function cacheFirst(r,u){var c=await caches.open(IM),m=await c.match(r,{ignoreVary:true});if(m)return m;
 var x;try{x=r.url.indexOf(SB)>-1?await fetch(r.clone()):await fetch(r.url,{mode:'cors',credentials:'omit'})}catch(e){x=await fetch(r.clone())}
 if(x.ok&&!once(u)){c.put(r,x.clone()).then(function(){return trim(c,600)}).catch(function(){})}return x}
async function prefetch(u){if(busy[u])return;busy[u]=1;
 try{var c=await caches.open(VD);if(await c.match(u))return;
  var x=await fetch(u,{credentials:'omit'});if(x.status!==200)return;
  var len=+x.headers.get('content-length')||0;if(len>MAXV){try{x.body.cancel()}catch(e){}return}
  var b=await x.blob();if(!b.size||b.size>MAXV)return;
  await c.put(new Request(u),new Response(b,{status:200,headers:{'Content-Type':x.headers.get('content-type')||'video/mp4'}}));
  await trim(c,24);delete busy[u]}catch(e){delete busy[u]}}
async function vid(e,r,u){var c=await caches.open(VD),m=await c.match(r.url);
 if(m){var b=await m.blob(),n=b.size,s=0,en=n-1,rg=r.headers.get('range');
  if(rg){var g=/bytes=(\d*)-(\d*)/.exec(rg);if(g){if(g[1]!=='')s=+g[1];if(g[2]!=='')en=Math.min(+g[2],n-1);if(g[1]===''&&g[2]!==''){s=Math.max(0,n-(+g[2]));en=n-1}}}
  return new Response(b.slice(s,en+1),{status:rg?206:200,headers:{'Content-Type':m.headers.get('content-type')||'video/mp4','Accept-Ranges':'bytes','Content-Length':String(en-s+1),'Content-Range':'bytes '+s+'-'+en+'/'+n}})}
 var x=await fetch(r);if(!once(u))e.waitUntil(prefetch(r.url));return x}
function isVid(u){return (u.pathname.indexOf('/functions/v1/tg')===0&&/[?&]t=video/.test(u.search))||(u.hostname==='res.cloudinary.com'&&u.pathname.indexOf('/video/upload/')>-1)||(u.hostname===SB&&/\.(mp4|webm|mov|m4v)$/i.test(u.pathname))}
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);
 if(isVid(u)){e.respondWith(vid(e,r,u));return}
 if(r.headers.has('range'))return;
 if(u.hostname===SB){var p=u.pathname;
  if(p.indexOf('/rest/v1/')===0&&u.search.indexOf('created_at=gt.')<0)e.respondWith(netFirst(e,r));
  else if(p.indexOf('/storage/v1/object/')===0||p.indexOf('/functions/v1/tg')===0)e.respondWith(cacheFirst(r,u))}
 else if(u.hostname==='res.cloudinary.com'&&u.pathname.indexOf('/image/upload/')>-1)e.respondWith(cacheFirst(r,u))});
