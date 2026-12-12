const nameV="apex44-shell-46d50423ef", assets=["./", "manifest.webmanifest", "mark.svg", "icon-192.png", "icon-512.png", "style.css?v=63cfb358de", "models.js?v=e0d399dfd4", "data.js?v=3a9028a7a8", "insights.js?v=5c5a6f40f2", "studio.js?v=f895f9a03c", "storage.js?v=c284cb47b3", "watch.js?v=d38231e92f", "engine.js?v=42edfda001", "parallel.js?v=efc5f8cca8", "universe.js?v=9168653c46", "app.js?v=daaa2fb07e"]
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
