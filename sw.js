
const SET='corner-pulse:'+self.registration.scope+':';
const CACHE=SET+"7838945e35924804";
const FILES=["./","./index.html","./assets/ridge-ice-CvigfWfE.webp","./assets/desert-stone-BygUSK9-.webp","./assets/generated-asphalt-BekLYXQA.webp","./assets/launchport-ring-sky-BjZUdf6X.webp","./assets/carbon-fiber-B1BrcFg6.webp","./assets/race-DbAbFfYv.css","./assets/practice-ocCTSdhG.css","./assets/race-AYTc_MLU.js","./assets/practice-BrveUKCo.js","./assets/three.module-BArJ1rwI.js","./practice.html"];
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