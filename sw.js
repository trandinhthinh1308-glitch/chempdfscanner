const F=['./','index.html','jspdf.js','manifest.json','icon-192.png','icon-512.png','logo.png','tesseract.min.js'];
self.oninstall=e=>e.waitUntil(caches.open('quet-v11').then(c=>c.addAll(F)));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=='quet-v11').map(n=>caches.delete(n)))));
self.onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok&&e.request.method==='GET'){const c=n.clone();caches.open('quet-v11').then(x=>x.put(e.request,c))}return n})));
