const CACHE_NAME = 'pos-helwa-v28';
const CORE_ASSETS = [
  './',
  './index.html',
  './Loginpwa.html',
  './manifest.webmanifest'
];
const OPTIONAL_ASSETS = [
  './BrandLogo.html',
  './BrandLogopwa.html',
  './Login.html',
  './Dashboardpwa.html',
  './ArusKaspwa.html',
  './LabaRugipwa.html',
  './Neracapwa.html',
  './Userpwa.html',
  './Mutasipwa.html'
];

const ROUTE_ALIAS_MAP = Object.freeze({
  'home': './index.html',
  'flow': './index.html',
  'flowproject': './index.html',
  'dashboard': './Dashboardpwa.html',
  'dashboardpwa': './Dashboardpwa.html',
  'aruskas': './ArusKaspwa.html',
  'aruskaspwa': './ArusKaspwa.html',
  'aruslkaspwa': './ArusKaspwa.html',
  'labarugi': './LabaRugipwa.html',
  'labarugipwa': './LabaRugipwa.html',
  'neraca': './Neracapwa.html',
  'neracapwa': './Neracapwa.html',
  'useradd': './Userpwa.html',
  'useraddpwa': './Userpwa.html',
  'userpwa': './Userpwa.html',
  'mutasi': './Mutasipwa.html',
  'mutasipwa': './Mutasipwa.html',
  'mutasihelwamart': './Mutasipwa.html',
  'login': './Loginpwa.html',
  'loginpwa': './Loginpwa.html'
});

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(CORE_ASSETS);
      await Promise.allSettled(OPTIONAL_ASSETS.map((url) => cache.add(url)));
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

function resolveRouteRequest(request) {
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return request;

  const pageParam = (url.searchParams.get('page') || '').trim().toLowerCase();
  if (pageParam && ROUTE_ALIAS_MAP[pageParam]) {
    return new Request(new URL(ROUTE_ALIAS_MAP[pageParam], self.location.origin).toString(), {
      headers: request.headers,
      mode: 'same-origin',
      credentials: request.credentials
    });
  }

  const lastSeg = (url.pathname.split('/').pop() || '').toLowerCase().replace(/\.html$/, '');
  if (lastSeg && ROUTE_ALIAS_MAP[lastSeg]) {
    const targetUrl = new URL(ROUTE_ALIAS_MAP[lastSeg], self.location.origin);
    if (targetUrl.pathname !== url.pathname) {
      return new Request(targetUrl.toString(), {
        headers: request.headers,
        mode: 'same-origin',
        credentials: request.credentials
      });
    }
  }
  return request;
}

function stripQueryKey(request) {
  const url = new URL(request.url);
  url.search = '';
  return new Request(url.toString(), { method: 'GET' });
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Jangan pernah cache Google Apps Script (POST/GET/JSONP)
  if (url.hostname.includes('script.google.com') || url.hostname.includes('script.googleusercontent.com')) {
    return;
  }

  const isSameOrigin = url.origin === self.location.origin;
  if (!isSameOrigin) return;

  const targetReq = resolveRouteRequest(req);
  const cacheKey = stripQueryKey(targetReq);
  const targetPathname = new URL(targetReq.url).pathname;
  const isHtml = req.mode === 'navigate' || targetPathname.endsWith('.html');

  // HTML / navigasi: network-first agar perubahan auth/UI cepat masuk
  if (isHtml) {
    event.respondWith(
      fetch(new Request(targetReq.url, { cache: 'no-store' }))
        .then((res) => {
          if (res && res.ok && res.type !== 'opaqueredirect') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () =>
          (await caches.match(cacheKey, { ignoreSearch: true })) ||
          (await caches.match('./Loginpwa.html', { ignoreSearch: true })) ||
          (await caches.match('./index.html', { ignoreSearch: true }))
        )
    );
    return;
  }

  // Aset statis same-origin: Stale-While-Revalidate
  event.respondWith(
    caches.match(cacheKey, { ignoreSearch: true }).then((cached) => {
      const networkFetch = fetch(targetReq)
        .then((res) => {
          if (res && res.ok && res.type !== 'opaqueredirect') {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
