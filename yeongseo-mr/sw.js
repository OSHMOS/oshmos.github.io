
const key='yeongseo-live-2026-v1'
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(key)
 const audio=await c.match('./12.mp3?v=3360c45') ?? await fetch('./12.mp3?v=3360c45',{cache:'no-store'})
 if(!audio.ok||(await audio.clone().blob()).size!==9564052)throw Error('Incomplete track 12')
 await c.put('./12.mp3?v=3360c45',audio.clone())
 await c.put('./12.mp3',audio)
 const song=await fetch('./15.mp3?v=b971b3d',{cache:'no-store'})
 if(!song.ok||(await song.clone().blob()).size!==8117537)throw Error('Incomplete track 15')
 await c.put('./15.mp3?v=b971b3d',song.clone())
 await c.put('./15.mp3',song)
 await c.addAll([new Request('./index.html',{cache:'no-store'}),'./app.webmanifest'])
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{
 if(!e.request.url.startsWith(self.registration.scope))return
 const path=e.request.mode==='navigate'?'./index.html':e.request
 e.respondWith(caches.open(key).then(c=>c.match(path)).then(r=>r||fetch(e.request)))
}
