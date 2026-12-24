
const key='yeongseo-live-2026-v1'
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll([new Request('./index.html',{cache:'reload'}),new Request('./prayer.mp3',{cache:'reload'}),'./app.webmanifest'])).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope))return
 const path=e.request.mode==='navigate'?'./index.html':e.request
 e.respondWith(caches.open(key).then(c=>c.match(path)).then(r=>r||fetch(e.request)))
}
