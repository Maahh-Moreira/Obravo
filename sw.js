const CACHE='obravo-shell-91-6-brand-near-content';
const FILES=['./','./index.html','./app.js','./cloud.js','./cloud.css','./firebase-config.js','./manifest.json','./icon-192.png','./icon-512.png','./login-obra.webp'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('obravo-shell-')&&k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('./index.html')));return}if(!FILES.some(f=>new URL(f,self.registration.scope).href===u.href))return;e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
