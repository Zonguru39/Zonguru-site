// Sweet VIP static-host worker: never serve cached HTML from an older platform build.
self.addEventListener("install",event=>event.waitUntil(self.skipWaiting()));
self.addEventListener("activate",event=>event.waitUntil(
  caches.keys()
    .then(keys=>Promise.all(keys.filter(key=>key.startsWith("zonguru-")||key.startsWith("sweet-vip-")).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim())
));
self.addEventListener("fetch",event=>{
  if(event.request.method!=="GET")return;
  const url=new URL(event.request.url);
  if(url.origin===self.location.origin&&(url.pathname.endsWith(".html")||url.pathname.endsWith("manifest.json")||url.pathname==="/")){
    event.respondWith(fetch(event.request,{cache:"no-store"}));
  }
});
