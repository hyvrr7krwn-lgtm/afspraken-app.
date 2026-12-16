'use strict';
const CACHE='vdw-werkplaats-shell-v15';
const SHELL=['./index.html','./manifest.webmanifest','./analytics-draft.js','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./assets/vanderwel-logo.png','./assets/italian-cycle-logo.png'];
const entry=new URL('./index.html',self.registration.scope).href;
const shellUrls=new Set(SHELL.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(async cache=>{
  await cache.add(new Request(entry,{cache:'reload'}));
  await Promise.allSettled(SHELL.slice(1).map(p=>cache.add(new Request(new URL(p,self.registration.scope),{cache:'reload'}))));
  await self.skipWaiting();
})));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('vdw-werkplaats-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  const url=new URL(req.url);
  const scope=new URL(self.registration.scope);
  if(req.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL(entry).pathname)){
    event.respondWith((async()=>{try{const res=await fetch(req,{cache:'no-cache'});if(res.ok){const cache=await caches.open(CACHE);await cache.put(entry,res.clone());}return res;}catch{ return (await caches.match(entry))||Response.error();}})());
  }else if(shellUrls.has(url.href)){
    event.respondWith((async()=>{try{const res=await fetch(req,{cache:'no-cache'});if(res.ok){const cache=await caches.open(CACHE);await cache.put(req,res.clone());}return res;}catch{return (await caches.match(req))||Response.error();}})());
  }
});