const CACHE_NAME = "pos-helwa-v23";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest"
];
const OPTIONAL_ASSETS = [
  "./BrandLogo.html",
  "./BrandLogopwa.html",
  "./Login.html",
  "./Loginpwa.html",
  "./Dashboardpwa.html"
];

function baseOriginUrl_(relPath) {
  return new URL(relPath, self.location.origin).href;
}

function normalizeAssetKey_(pathOrUrl) {
  const raw = String(pathOrUrl || "").trim();
  if (!raw) return baseOriginUrl_("./index.html");
  try {
    const url = new URL(raw, self.location.origin);
    const pathname = url.pathname.toLowerCase();
    if (pathname.endsWith("/")) return baseOriginUrl_("./index.html");
    if (pathname.endsWith("/login.html")) return baseOriginUrl_("./Login.html");
    if (pathname.endsWith("/loginpwa.html")) return baseOriginUrl_("./Loginpwa.html");
    if (pathname.endsWith("/dashboardpwa.html")) return baseOriginUrl_("./Dashboardpwa.html");
    if (pathname.endsWith("/index.html")) return baseOriginUrl_("./index.html");
    if (pathname.endsWith("/brandlogo.html")) return baseOriginUrl_("./BrandLogo.html");
    if (pathname.endsWith("/brandlogopwa.html")) return baseOriginUrl_("./BrandLogopwa.html");
    return url.href;
  } catch (_) {
    return raw;
  }
}

self.addEventListener("message", (event) => {
  const data = event && event.data;
  if (data && data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(ASSETS);

      await Promise.all(
        OPTIONAL_ASSETS.map(async (asset) => {
          try {
            const res = await fetch(asset, { cache: "reload" });
            if (res && res.ok && res.type !== "opaque") {
              await cache.put(normalizeAssetKey_(asset), res.clone());
            }
          } catch (_) {}
        })
      );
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

function offlineResponse_(isHtml = false) {
  if (isHtml) {
    return new Response(
      "<!doctype html><html lang='id'><meta charset='utf-8'><meta name='viewport' content='width=device-width,initial-scale=1'><title>Offline — Helwa Group</title><body style='font-family:system-ui,sans-serif;padding:32px;text-align:center;color:#0f2238'><h2>Koneksi Terputus</h2><p>Halaman belum tersedia di cache. Periksa jaringan lalu muat ulang.</p><button onclick='location.reload()' style='padding:10px 16px;border-radius:8px;border:0;background:#0b4fa2;color:#fff;font-weight:700'>Muat Ulang</button></body></html>",
      {
        status: 503,
        statusText: "Offline",
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store"
        }
      }
    );
  }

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
    if (!res || !res.ok || res.type === "opaque") return null;
    const cache = await caches.open(CACHE_NAME);
    await cache.put(cacheKey, res.clone());
    return res;
  } catch (_) {
    return null;
  }
}

function resolveNavCacheKey_(url) {
  const pathname = (url.pathname || "/").toLowerCase();
  if (pathname.endsWith("/")) return baseOriginUrl_("./index.html");
  if (pathname.endsWith("/login.html")) return baseOriginUrl_("./Login.html");
  if (pathname.endsWith("/loginpwa.html")) return baseOriginUrl_("./Loginpwa.html");
  if (pathname.endsWith("/dashboardpwa.html")) return baseOriginUrl_("./Dashboardpwa.html");
  if (pathname.endsWith("/index.html")) return baseOriginUrl_("./index.html");
  return new URL(pathname, self.location.origin).href;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (url.pathname.toLowerCase().endsWith("/sw-helwa.js")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      (async () => {
        const navKey = resolveNavCacheKey_(url);
        const cache = await caches.open(CACHE_NAME);

        try {
          const preloadRes = await event.preloadResponse;
          if (preloadRes && preloadRes.ok && preloadRes.type !== "opaque") {
            await cache.put(navKey, preloadRes.clone());
            return preloadRes;
          }
        } catch (_) {}

        const networkRes = await putCacheSafe_(
          new Request(request.url, { cache: "no-store" }),
          navKey
        );
        if (networkRes) return networkRes;

        const cachedKey = await cache.match(navKey);
        if (cachedKey) return cachedKey;

        const fallbackIndex = await cache.match(baseOriginUrl_("./index.html"));
        return fallbackIndex || offlineResponse_(true);
      })()
    );
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cacheKey = normalizeAssetKey_(request.url);
      const cached = await cache.match(cacheKey);
      const revalidate = putCacheSafe_(request, cacheKey);

      if (cached) {
        event.waitUntil(revalidate);
        return cached;
      }

      const networkRes = await revalidate;
      return networkRes || offlineResponse_(false);
    })()
  );
});
