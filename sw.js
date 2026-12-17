const C='grill-v1',F=["index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "fonts/heebo-hebrew-400-normal.woff2", "fonts/heebo-hebrew-500-normal.woff2", "fonts/heebo-hebrew-700-normal.woff2", "fonts/heebo-latin-400-normal.woff2", "fonts/heebo-latin-500-normal.woff2", "fonts/heebo-latin-700-normal.woff2", "fonts/karantina-hebrew-700-normal.woff2", "fonts/karantina-latin-700-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('grill-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// הדף עצמו: קודם רשת, כדי שעדכונים יגיעו. בלי רשת: מהזיכרון.
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.mode==='navigate')e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put('index.html',y)))}return x}).catch(()=>caches.match('index.html')));
 else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
