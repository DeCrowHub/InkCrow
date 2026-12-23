const C='inkcrow-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','https://cdnjs.cloudflare.com/ajax/libs/dompurify/3.2.6/purify.min.js'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||!r.url.startsWith('http'))return;
  const own=new URL(r.url).origin===location.origin;
  const get=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(C).then(c=>c.put(r,copy))}return res});
  /* own files: newest first, so updates arrive; fonts and libraries: cached first */
  e.respondWith(own?get.catch(()=>caches.match(r,{ignoreSearch:true})):caches.match(r).then(h=>h||get));
});
