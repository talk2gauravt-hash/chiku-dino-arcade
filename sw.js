/* CHIKU Dino Arcade — offline cache.
   Every game is a single self-contained file, so caching the eight files
   below makes the whole arcade work with no network at all. Bump CACHE on
   every release; the old one is deleted on activate. */
const CACHE = 'chiku-arcade-v2';

const FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './favicon-32.png',
  './games/chiku-trex-jungle-adventure.html',
  './games/chiku-dino-trivia.html',
  './games/chiku-marathon-indore.html',
  './games/chiku-dinosaur-fight.html',
  './games/chiku-dino-olympics-8bit.html',
  './games/chiku-dino-olympics.html'
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // addAll fails the whole install if any one file 404s, so take them
    // one at a time: a missing extra must not cost us the games.
    await Promise.all(FILES.map(f => c.add(f).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const url = new URL(r.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith((async () => {
    // Cache first — these files never change between releases, and a child
    // on a weak connection should not wait for the network to time out.
    const hit = await caches.match(r, { ignoreSearch: true });
    if (hit) {
      // Refresh it quietly in the background for the next launch.
      fetch(r).then(res => {
        if (res && res.ok) caches.open(CACHE).then(c => c.put(r, res.clone()));
      }).catch(() => {});
      return hit;
    }
    try {
      const res = await fetch(r);
      if (res && res.ok) {
        const c = await caches.open(CACHE);
        c.put(r, res.clone());
      }
      return res;
    } catch (err) {
      // Offline and never seen: fall back to the hub so the app still opens.
      const home = await caches.match('./index.html');
      if (home && r.mode === 'navigate') return home;
      throw err;
    }
  })());
});
