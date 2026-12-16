
const SET='corner-pulse:'+self.registration.scope+':';
const CACHE=SET+"f0149f861e56e3b9";
const FILES=["./","./index.html","./assets/timber-DixT_Kuh.webp","./assets/city-rain-road-DldjTcwJ.webp","./assets/city-facades-Cda8cz9u.webp","./assets/floor-weHYSYkO.webp","./assets/needles-C6STT4aX.webp","./assets/stone-DCVNqZQy.webp","./assets/generated-asphalt-BekLYXQA.webp","./assets/ridge-vista-4nHn7AUw.webp","./assets/desert-sand-BfaZhJ8i.webp","./assets/ridge-ice-CvigfWfE.webp","./assets/desert-stone-By_SE4J0.webp","./assets/carbon-fiber-B1BrcFg6.webp","./assets/launchport-ring-sky-BjZUdf6X.webp","./assets/race-iPPzR1Ac.css","./assets/practice-ocCTSdhG.css","./assets/race-DG0Cz8ZT.js","./assets/practice-Bsk8eak6.js","./assets/three.module-DnLhV3jz.js","./practice.html"];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(SET)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url),base=new URL(self.registration.scope);
 if(e.request.method!=='GET'||url.origin!==base.origin||!url.href.startsWith(base.href))return;
 if(e.request.mode==='navigate'){
  e.respondWith(fetch(e.request).catch(()=>caches.open(CACHE).then(async c=>(await c.match(e.request,{ignoreSearch:true}))||c.match('./index.html'))));
 } else if(FILES.some(x=>new URL(x,base).href===url.href)) {
  e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));
 }
});