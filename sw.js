'use strict';
const CACHE = 'vdw-werkplaats-shell-v5';
const SHELL = ['./index.html','./style.css','./app.js','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png','./assets/vanderwel-logo.png','./assets/italian-cycle-logo.png'];
const shellUrls = new Set(SHELL.map(p => new URL(p, self.registration.scope).href));
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('vdw-werkplaats-shell-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' && (url.href === self.registration.scope || url.href === new URL('./index.html', self.registration.scope).href)) {
    event.respondWith(fetch(req).catch(() => caches.match(new URL('./index.html', self.registration.scope).href)));
   } else if (url.pathname.endsWith('/assets/vanderwel-logo.png')) {
    event.respondWith(fetch(req,{cache:'no-cache'}).then(response => {if(response.ok){const copy=response.clone(); caches.open(CACHE).then(cache=>cache.put(req,copy)).catch(()=>{});} return response;}).catch(()=>caches.match(req)));
  } else if (shellUrls.has(url.href)) {
    event.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  }
});
