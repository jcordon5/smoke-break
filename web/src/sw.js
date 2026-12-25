// Primero la red, y si no hay, lo último que se guardó. Así nunca se queda anticuada.
const C = 'smoke-break', F = FICHEROS;
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
addEventListener('activate', e => e.waitUntil(clients.claim()));
addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || u.pathname.includes('/packs/')) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then(c => c.put(e.request, k))); } return r; }).catch(async x => { const r = await caches.match(e.request, { ignoreSearch: true }); if (r) return r; throw x; }));
});
