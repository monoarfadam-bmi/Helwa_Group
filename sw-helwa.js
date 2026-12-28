/* sw-helwa.js — Service Worker aman untuk PWA POS Helwa Group + GAS bypass */
const CACHE_NAME = 'pos-helwa-v35';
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

function getScopeBase_() {
  return (self.registration && self.registration.scope) || self.location.origin + '/';
}

function toScopeKey(pathOrUrl) {
  return new URL(pathOrUrl, getScopeBase_()).href;
}

function isGasRequest(url) {
  return (
    url.hostname === 'script.google.com' ||
    url.hostname.endsWith('.googleusercontent.com') ||
    url.pathname.includes('/macros/s/') ||
    url.searchParams.has('callback')
  );
}

// 1. INSTALL: Pre-cache aman (tidak menggagalkan instalasi jika 1 file gagal)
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
              await cache.put(toScopeKey(asset), res.clone());
            }
          } catch (_) {}
        })
      );
      await self.skipWaiting();
    })()
  );
});

// 2. ACTIVATE: Hapus cache versi lama & ambil alih klien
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

// 3. MESSAGE: Dukungan update instan dari UI (tombol Muat Ulang / Update PWA)
self.addEventListener('message', (event) => {
  if (event && event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

// 4. FETCH: Bypass GAS & non-GET; Network-first untuk HTML; Cache-first + SWR untuk aset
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

  const cleanUrlKey = `${url.origin}${url.pathname}`;

  if (isHtmlNavigation) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) {
            const copy = fresh.clone();
            event.waitUntil(cache.put(cleanUrlKey, copy));
          }
          return fresh;
        } catch (_) {
          const exact = await cache.match(req);
          if (exact) return exact;
          const byPath = await cache.match(cleanUrlKey, { ignoreSearch: true });
          if (byPath) return byPath;
          return (
            (await cache.match(toScopeKey(OFFLINE_FALLBACK_URL), { ignoreSearch: true })) ||
            new Response('Offline — halaman belum tersedia di cache.', {
              status: 503,
              headers: { 'Content-Type': 'text/plain; charset=utf-8' }
            })
          );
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
            await cache.put(cleanUrlKey, fresh.clone());
          }
          return fresh;
        })
        .catch(() => null);

      if (cached) {
        event.waitUntil(networkFetch);
        return cached;
      }

      return (
        (await networkFetch) ||
        new Response('Offline — aset tidak tersedia.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' }
        })
      );
    })()
  );
});
