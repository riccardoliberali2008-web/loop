// Tiene l'app sul telefono: si apre anche senza internet e si aggiorna quando c'e' rete.
const V='loop-a270cca2c4',F=["./", "manifest.webmanifest", "stella.png", "unbounded.woff2", "outfit.woff2", "stella-rossa-180.png", "stella-rossa-192.png", "stella-rossa-512.png"];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('loop-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.open(V).then(async c=>(await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)))});
