// network first and past the browser's own 10-minute cache, so updates arrive at once; cache is the fallback when there is no signal
const N='cam-1',F=['./','manifest.webmanifest','icon-180.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request.url,{cache:'no-cache'}).then(r=>{const k=r.clone();caches.open(N).then(c=>c.put(e.request.url.split('?')[0],k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
