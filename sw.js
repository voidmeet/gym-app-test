// Keeps the app on the phone so it opens without a connection. The screens are fetched fresh when there is one.
const KEEP = 'gymapp-app-7', SHELL = ['./', 'index.html', 'app.css', 'app.js', 'data.js', 'engine.js', 'grade.js', 'lang.js', 'live.js', 'member.js', 'moves.js', 'staff.js', 'stats.js', 'ui.js', 'words.js', 'app.webmanifest', 'icon-192.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(KEEP).then((c) => Promise.allSettled(SHELL.map((u) => c.add(u))))); });
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((all) => Promise.all(all.filter((k) => k.startsWith('gymapp-app-') && k !== KEEP).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
const put = async (q, r) => { if (r.ok && r.status === 200) { const c = r.clone(); caches.open(KEEP).then((b) => b.put(q, c)).catch(() => {}); } return r; };
self.addEventListener('fetch', (e) => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || /model\.json|\.tflite|\.task$/.test(u.pathname)) return; // the camera models keep their own copy
  if (/\/(figs|fonts|vendor)\//.test(u.pathname)) e.respondWith(caches.match(q).then((r) => r || fetch(q).then((x) => put(q, x)))); // these change their address when they change
  else e.respondWith(fetch(q).then((r) => put(q, r)).catch(() => caches.match(q, { ignoreSearch: true }).then((r) => r || caches.match('index.html'))));
});
