const CACHE_NAME = "pos-helwa-v19";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest"
];
const OPTIONAL_ASSETS = [
  "./BrandLogo.html",
  "./Login.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(ASSETS);

      await Promise.all(
        OPTIONAL_ASSETS.map(async (asset) => {
          try {
            const res = await fetch(asset, { cache: "reload" });
            if (res && res.ok && res.type !== "opaque") {
              await cache.put(asset, res.clone());
            }
          } catch (_) {}
        })
      );

      await self.skipWaiting();
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      if (self.registration && self.registration.navigationPreload) {
        try {
          await self.registration.navigationPreload.enable();
        } catch (_) {}
      }

      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith("pos-helwa-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      );

      await self.clients.claim();
    })()
  );
});

function offlineResponse_() {
  return new Response("Offline", {
    status: 503,
    statusText: "Offline",
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

async function putCacheSafe_(request, cacheKey = request) {
  try {
    const res = await fetch(request);
    if (!res || !res.ok || res.type === "opaque") return res;
    const copy = res.clone();
    const cache = await caches.open(CACHE_NAME);
    await cache.put(cacheKey, copy);
    return res;
  } catch (_) {
    return null;
  }
}

function resolveNavCacheKey_(url) {
  const pathname = url.pathname || "/";
  if (pathname.endsWith("/")) return "./index.html";
  if (pathname.toLowerCase().endsWith("/login.html")) return "./Login.html";
  if (pathname.toLowerCase().endsWith("/index.html")) return "./index.html";
  return url.href;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const navKey = resolveNavCacheKey_(url);

        try {
          const preloadRes = await event.preloadResponse;
          if (preloadRes && preloadRes.ok && preloadRes.type !== "opaque") {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(navKey, preloadRes.clone());
            return preloadRes;
          }
        } catch (_) {}

        const networkRes = await putCacheSafe_(request, navKey);
        if (networkRes) return networkRes;

        const cache = await caches.open(CACHE_NAME);
        const cachedReq = await cache.match(request);
        if (cachedReq) return cachedReq;

        const cachedKey = await cache.match(navKey);
        if (cachedKey) return cachedKey;

        if (navKey === "./Login.html") {
          const cachedLogin = await cache.match("./Login.html");
          if (cachedLogin) return cachedLogin;
        }

        const fallbackIndex = await cache.match("./index.html");
        return fallbackIndex || offlineResponse_();
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(request);
      const revalidate = putCacheSafe_(request, request);

      if (cached) {
        event.waitUntil(revalidate);
        return cached;
      }

      const networkRes = await revalidate;
      return networkRes || offlineResponse_();
    })()
  );
});
