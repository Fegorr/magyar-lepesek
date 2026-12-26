const C="magyar-v3",F=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
// Network first, so your edits show up; the saved copy is used when offline.
// Audio goes straight to the network: partial-file requests break if the app's cache gets in the way.
self.addEventListener("fetch",e=>{if(e.request.destination==="audio"||e.request.headers.has("range"))return;e.respondWith(fetch(e.request.url,{cache:"no-store"}).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
