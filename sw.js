'use strict';
const prefix='patronazhi:'+self.registration.scope+':';
const name=prefix+'v1';
const assets=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const urls=new Set(assets.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',ev=>ev.waitUntil(caches.open(name).then(c=>c.addAll(assets))));
self.addEventListener('activate',ev=>ev.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',ev=>{const req=ev.request;if(req.method!=='GET'||!urls.has(req.url))return;ev.respondWith(caches.open(name).then(async cache=>(await cache.match(req))||fetch(req)));});
