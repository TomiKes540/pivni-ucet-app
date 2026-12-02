'use strict';
const prefix='pivni-ucet:'+self.registration.scope+':';
const cacheName=prefix+'1';
const shell=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(shell)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const req=event.request, url=new URL(req.url);
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 if(req.mode==='navigate'){
   const home=new URL('./',self.registration.scope), index=new URL('./index.html',self.registration.scope);
   if(url.pathname!==home.pathname&&url.pathname!==index.pathname)return;
   event.respondWith(fetch(req).then(response=>{
     if(response.ok&&response.type==='basic'){const copy=response.clone();event.waitUntil(caches.open(cacheName).then(c=>c.put('./index.html',copy)).catch(()=>{}))}
     return response
   }).catch(()=>caches.open(cacheName).then(c=>c.match('./index.html'))));
 }else if(shell.some(x=>new URL(x,self.registration.scope).href===url.href)){
   event.respondWith(caches.open(cacheName).then(c=>c.match(req)).then(hit=>hit||fetch(req)));
 }
});
