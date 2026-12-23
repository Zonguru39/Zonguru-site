const CACHE="zonguru-v5";
const CORE=["/","/index.html","/login.html","/register.html","/manifest.json"];
self.addEventListener("install",e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("zonguru-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const url=new URL(e.request.url);
 // Never cache API responses or authenticated requests. They are user-specific.
 if(url.origin!==self.location.origin || url.pathname.includes("/api/") ||
    e.request.headers.has("Authorization") || e.request.headers.has("X-Vip-Channel-Token")){
  e.respondWith(fetch(e.request,{cache:"no-store"}));
  return;
 }
 if(url.origin===self.location.origin && (url.pathname.endsWith(".html")||url.pathname.endsWith("manifest.json"))){
  e.respondWith(fetch(e.request,{cache:"no-store"}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r}).catch(()=>caches.match(e.request)));
  return;
 }
 e.respondWith(caches.match(e.request).then(x=>x||fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(e.request,c));}return r}).catch(()=>x)));
});