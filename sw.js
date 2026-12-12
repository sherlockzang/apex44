const nameV="apex44-shell-74823d8390", assets=["./", "manifest.webmanifest", "mark.svg", "icon-192.png", "icon-512.png", "style.css?v=0cdd0d23c5", "models.js?v=e0d399dfd4", "data.js?v=7a17dbd165", "insights.js?v=5c5a6f40f2", "studio.js?v=f895f9a03c", "storage.js?v=3e1abc189f", "watch.js?v=93aadaa233", "engine.js?v=42edfda001", "parallel.js?v=2a54068bb6", "universe.js?v=222f4df105", "archive.js?v=25d82c12b5", "calendar.js?v=fb9a621732", "history.js?v=027b29ca29", "desk.js?v=0e645ef325", "app.js?v=0b437c5bcc"]
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(nameV)
 await cache.addAll(assets.map(path=>new Request(path,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('apex44-shell-')&&k!==nameV)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
  const cache=await caches.open(nameV)
  if(e.request.mode==='navigate'){
   try{const response=await fetch(e.request);if(response.ok)return response}catch{}
   return cache.match('./')
  }
  return await cache.match(e.request)||fetch(e.request)
 })())
})
