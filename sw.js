/* Aktenzeichen — Service Worker (network-first für Seite, Skripte, CSS und Daten) */
const CACHE="aktenzeichen-v7";
const SHELL=["./","./index.html","./cases.js","./flow-core.js","./flow.js","./flow.css","./manifest.json","./icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys()
 .then(ks=>Promise.all(ks.filter(k=>k.startsWith("aktenzeichen-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener("message",e=>{if(e.data==="skipWaiting")self.skipWaiting()});
self.addEventListener("fetch",e=>{
 const req=e.request;if(req.method!=="GET")return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 const live=req.mode==="navigate"||/\.(html|js|css|json)$/.test(url.pathname)||url.pathname.endsWith("/");
 if(live){e.respondWith(fetch(req).then(res=>{if(res.ok){const c=res.clone();
   caches.open(CACHE).then(x=>x.put(req,c)).catch(()=>{})}return res})
  .catch(async()=>{const h=await caches.match(req);if(h)return h;
   if(req.mode==="navigate")return (await caches.match("./index.html"))||Response.error();
   return Response.error()}))}
 else{e.respondWith(caches.match(req).then(h=>h||fetch(req).then(res=>{if(res.ok){const c=res.clone();
   caches.open(CACHE).then(x=>x.put(req,c)).catch(()=>{})}return res})))}
});
