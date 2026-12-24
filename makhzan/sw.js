const C='makhzan-v1',F=['./','index.html','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('makhzan-')&&x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// يفتح من الموبايل فوراً، ويجيب التحديث في الخلفية للمرة الجاية
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const net=fetch(e.request).then(async r=>{if(r.ok)await(await caches.open(C)).put(e.request,r.clone());return r});
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(h=>h||net));
});
