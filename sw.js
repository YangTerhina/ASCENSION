/* Versioned, scope-isolated PWA shell. Never cache user data. */
const SCOPE=self.registration.scope;
const CACHE='ascension-shell-100:'+SCOPE;
const FILES=['./','./index.html','./style.css?v=100','./game.js?v=100','./art.js?v=100','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const ASSETS=new Set(FILES.map(p=>new URL(p,SCOPE).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(FILES.map(p=>new Request(new URL(p,SCOPE),{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key!==CACHE&&key.startsWith('ascension-shell-')&&key.endsWith(':'+SCOPE))await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request;if(r.method!=='GET'||!r.url.startsWith(SCOPE))return;
 if(r.mode==='navigate'){
  event.respondWith(fetch(r).then(response=>{if(!response.ok)throw Error('Navigation unavailable');return response}).catch(async()=>{let c=await caches.open(CACHE);return await c.match(new URL('./index.html',SCOPE))||Response.error()}));return;
 }
 if(!ASSETS.has(r.url))return;
 event.respondWith((async()=>{const c=await caches.open(CACHE);return await c.match(r)||fetch(r)})());
});
