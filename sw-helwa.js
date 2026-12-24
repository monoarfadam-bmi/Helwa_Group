/* sw-helwa.js — Template aman untuk PWA POS + GAS bypass */
const CACHE_NAME = 'pos-helwa-v28';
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

// Bypass endpoint Google Apps Script dan request non-GET
function isGasRequest(url) {
  return (
    url.hostname === 'script.google.com' ||
    url.hostname.endsWith('.googleusercontent.com') ||
    url.pathname.includes('/macros/s/')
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
            if (res.ok) {
              await cache.put(asset, res);
            }
          } catch (err) {
            console.warn('[SW] Gagal pre-cache:', asset, err);
          }
        })
      );
      await self.skipWaiting();
    })()
  );
});

// 2. ACTIVATE: Hapus cache lama yang tidak cocok dengan CACHE_NAME aktif
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })()
  );
});

// 3. FETCH: Bypass GAS & POST, Network-First untuk HTML, Cache-First untuk aset lokal
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Jangan pernah intercept POST/PUT/DELETE atau endpoint GAS
  if (request.method !== 'GET' || isGasRequest(url)) {
    return;
  }

  // Navigasi halaman (HTML): Network-First -> Cache -> Fallback Offline
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        try {
          const networkRes = await fetch(request);
          if (networkRes && networkRes.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(request, networkRes.clone());
          }
          return networkRes;
        } catch (err) {
          const cachedPage = await caches.match(request);
          if (cachedPage) return cachedPage;

          const fallback = await caches.match(OFFLINE_FALLBACK_URL);
          return fallback || new Response('Offline — halaman belum tersedia di cache.', {
            status: 503,
            headers: { 'Content-Type': 'text/plain; charset=utf-8' }
          });
        }
      })()
    );
    return;
  }

  // Aset statis same-origin: Cache-First dengan update latar belakang
  if (url.origin === self.location.origin) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        const cachedRes = await cache.match(request);

        const networkFetch = fetch(request)
          .then((networkRes) => {
            if (networkRes && networkRes.status === 200 && networkRes.type === 'basic') {
              cache.put(request, networkRes.clone());
            }
            return networkRes;
          })
          .catch(() => null);

        if (cachedRes) {
          return cachedRes;
        }

        const freshRes = await networkFetch;
        return freshRes || new Response('', { status: 504, statusText: 'Gateway Timeout' });
      })()
    );
  }
});
