// offline cache for the interactive physics booklet (3rd intermediate): network first, stored copy when offline
const C = 'phys3-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './manifest.webmanifest', './icon-192.png']))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.open(C).then(async c => {
    const nav = r.mode === 'navigate';
    const net = () => { if (!nav) return fetch(r); try { return fetch(r, { cache: 'no-cache' }).catch(() => fetch(r)); } catch (x) { return fetch(r); } };
    try { const res = await net(); if (res && res.ok) c.put(nav ? r.url.split('#')[0].split('?')[0] : r, res.clone()); return res; }
    catch (err) { const hit = await c.match(r, { ignoreSearch: true }); if (hit) return hit; throw err; }
  }));
});
