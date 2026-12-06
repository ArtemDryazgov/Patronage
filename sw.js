'use strict';
const prefix='patronazhi:'+self.registration.scope+':';
const name=prefix+'v2-final';
const paths=['./','./index.html','./style.css','./app.js','./backup.js','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png'];
const urls=new Set(paths.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(paths.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'}))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);u.search='';if(!urls.has(u.href))return;e.respondWith(caches.open(name).then(async c=>(await c.match(u.href))||fetch(r)));});
