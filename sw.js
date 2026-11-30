/* Missão Farda · service worker (offline + lembrete) */
const V = 'oa-1796079249';
const CORE = ['./', 'index.html', 'banco.json', 'fb.mjs', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const CACHE_HOSTS = ['fonts.googleapis.com', 'fonts.gstatic.com', 'www.gstatic.com', 'cdnjs.cloudflare.com'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), same = u.origin === self.location.origin;
  if (same && (r.mode === 'navigate' || /\.(html|json|mjs)$/.test(u.pathname) || u.pathname.endsWith('/'))) {
    e.respondWith(fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; })
      .catch(() => caches.match(r).then(m => m || caches.match('index.html'))));
    return;
  }
  if (same || CACHE_HOSTS.includes(u.hostname)) {
    e.respondWith(caches.match(r).then(m => { const net = fetch(r).then(res => { if (res.ok || res.type === 'opaque') { const cp = res.clone(); caches.open(V).then(c => c.put(r, cp)); } return res; }).catch(() => m); return m || net; }));
  }
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('periodicsync', e => {
  if (e.tag === 'lembrete') e.waitUntil(self.registration.showNotification('Hora de estudar', { body: 'Suas missões de hoje estão esperando no Missão Farda.', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'lembrete', data: { url: './#plano' } }));
});
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(self.clients.matchAll({ type: 'window' }).then(cs => { const c = cs[0]; if (c) { c.focus(); return c.navigate((e.notification.data || {}).url || './'); } return self.clients.openWindow((e.notification.data || {}).url || './'); })); });
