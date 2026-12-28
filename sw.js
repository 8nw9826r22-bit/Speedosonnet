const C='speedo-v1',F=['./','index.html','manifest.json','apple-touch-icon.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// network first, cache when offline
self.addEventListener('fetch',e=>e.respondWith(fetch(e.request).then(r=>{
  if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r
}).catch(()=>caches.match(e.request,{ignoreSearch:true}))));
