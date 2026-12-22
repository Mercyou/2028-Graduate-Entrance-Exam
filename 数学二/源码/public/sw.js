const cacheName='mercyou-v1'
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url)
 if(r.method!=='GET'||u.origin!==location.origin||u.searchParams.has('_rsc')||!(r.mode==='navigate'&&u.pathname==='/'||/\.(js|css|png|svg|woff2|webmanifest)$/.test(u.pathname)))return
 e.respondWith((async()=>{let c=await caches.open(cacheName);try{
 const v=await fetch(r);if(v.ok&&!v.redirected&&(!v.headers.get('Content-Type')?.includes('text/html')||r.mode==='navigate'))await c.put(r,v.clone());return v
 }catch{return await c.match(r)||Response.error()}})())
})
