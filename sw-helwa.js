/* sw-helwa.js — Service Worker aman untuk PWA POS Helwa Group + GAS bypass */
const CACHE_NAME = 'pos-helwa-v33';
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
              await cache.put(req, res.clone());
            }
          } catch (_) {
            // Abaikan asset yang gagal saat install agar SW tetap terpasang
          }
        })
      );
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

  if (isHtmlNavigation) {
    event.respondWith(
      (async () => {
        try {
          const fresh = await fetch(req);
          if (fresh && fresh.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(req, fresh.clone());
          }
          return fresh;
        } catch (_) {
          const cached = await caches.match(req);
          return cached || (await caches.match(OFFLINE_FALLBACK_URL));
        }
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cached = await caches.match(req);
      const networkFetch = fetch(req)
        .then(async (fresh) => {
          if (fresh && fresh.ok) {
            const cache = await caches.open(CACHE_NAME);
            cache.put(req, fresh.clone());
          }
          return fresh;
        })
        .catch(() => null);

      return cached || (await networkFetch) || Response.error();
    })()
  );
});
