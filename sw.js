const SH="pokefold-shell-v8",IM="pokefold-img-v2",FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","apple-touch-icon.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(SH).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(clients.claim())});
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);
if(["assets.tcgdex.net","cdn.pokemon-tcg.exchange","cdn.jsdelivr.net"].includes(u.hostname)){e.respondWith(caches.open(IM).then(async c=>{const m=await c.match(e.request.url);if(m)return m;let r;try{r=await fetch(e.request.url,{mode:"cors",referrerPolicy:"no-referrer"});if(!r.ok)throw 0}catch(x){r=await fetch(e.request.url,{mode:"no-cors",referrerPolicy:"no-referrer"})}if(r&&(r.ok||r.type==="opaque"))c.put(e.request.url,r.clone());return r}));return}
if(u.origin===location.origin){e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(m=>{const n=fetch(e.request).then(r=>{if(r.ok)caches.open(SH).then(c=>c.put(e.request,r.clone()));return r}).catch(()=>m);return m||n}))}});
