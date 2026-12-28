/* sw-helwa.js — Service Worker aman untuk PWA POS Helwa Group + GAS bypass */
const CACHE_NAME = 'pos-helwa-v29';
const OFFLINE_FALLBACK_URL = './index.html';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './Loginpwa.html',
  './Dashboardpwa.html',
  './ArusKaspwa.html',
  './LabaRugipwa.html',
  './Mutasipwa.html',
  './Neracapwa.html',
  './Userpwa.html',
  './BrandLogopwa.html'
];

function isGasRequest(url) {
  return (
    url.hostname === 'script.google.com' ||
    url.hostname.endsWith('.googleusercontent.com') ||
    url.pathname.includes('/macros/s/')
  );
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await Promise.all(
        PRECACHE_ASSETS.map(async (asset) => {
          try {
            const req = new Request(asset, { cache: 'reload' });
            const res = await fetch(req);
            if (res && res.ok) {
              await cache.put(asset, res.clone());
            }
          } catch (_) {}
        })
      );
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith('pos-helwa-') && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event && event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin || isGasRequest(url)) {
    return;
  }

  const isHtmlNavigation =
    req.mode === 'navigate' ||
    (req.headers.get('accept') || '').includes('text/html');

  if (isHtmlNavigation) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) {
            event.waitUntil(cache.put(url.pathname, fresh.clone()));
          }
          return fresh;
        } catch (_) {
          const exact = await cache.match(req);
          if (exact) return exact;
          const byPath = await cache.match(url.pathname, { ignoreSearch: true });
          return byPath || (await cache.match(OFFLINE_FALLBACK_URL, { ignoreSearch: true }));
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(req, { ignoreSearch: true });

      const networkFetch = fetch(req)
        .then(async (fresh) => {
          if (fresh && fresh.ok) {
            await cache.put(req, fresh.clone());
          }
          return fresh;
        })
        .catch(() => null);

      event.waitUntil(networkFetch);
      return cached || (await networkFetch) || Response.error();
    })()
  );
});
