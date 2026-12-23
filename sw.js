const CACHE="zonguru-v6";
const appUrl=(path)=>new URL(path,self.registration.scope).toString();
const CORE=["","index.html","login.html","register.html","manifest.json","sweet-app-icon.svg"].map(appUrl);
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("zonguru-")&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",event=>{
 const request=event.request;
 if(request.method!=="GET")return;
 const url=new URL(request.url);
 if(url.origin!==self.location.origin || url.pathname.includes("/api/") || request.headers.has("Authorization") || request.headers.has("X-Vip-Channel-Token")){
  event.respondWith(fetch(request,{cache:"no-store"}));
  return;
 }
 if(request.mode==="navigate" || /\.html$/.test(url.pathname) || /manifest\.json$/.test(url.pathname)){
  event.respondWith(fetch(request,{cache:"no-store"}).then(response=>{
   if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
   return response;
  }).catch(()=>caches.match(request).then(cached=>cached||caches.match(appUrl("login.html")))));
  return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
  if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
  return response;
 })));
});