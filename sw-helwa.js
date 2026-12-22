const CACHE_NAME = "pos-helwa-v25";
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
  "./Dashboardpwa.html",
  "./ArusKaspwa.html",
  "./LabaRugipwa.html",
  "./Neracapwa.html",
  "./Userpwa.html",
  "./Mutasipwa.html"
];

const ROUTE_ALIAS_MAP = Object.freeze({
  "/login.html": "./Login.html",
  "/loginpwa.html": "./Loginpwa.html",
  "/dashboardpwa.html": "./Dashboardpwa.html",
  "/aruskaspwa.html": "./ArusKaspwa.html",
  "/labarugipwa.html": "./LabaRugipwa.html",
  "/neracapwa.html": "./Neracapwa.html",
  "/userpwa.html": "./Userpwa.html",
  "/mutasipwa.html": "./Mutasipwa.html",
  "/index.html": "./index.html",
  "/brandlogo.html": "./BrandLogo.html",
  "/brandlogopwa.html": "./BrandLogopwa.html"
});

function baseOriginUrl_(relPath) {
  return new URL(relPath, self.location.origin).href;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(ASSETS.map(baseOriginUrl_));
      await Promise.allSettled(
        OPTIONAL_ASSETS.map((p) => cache.add(baseOriginUrl_(p)))
      );
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((k) => k.startsWith("pos-helwa-") && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const isCrossOriginApi =
    url.hostname.includes("script.google.com") ||
    url.hostname.includes("googleusercontent.com");

  if (isCrossOriginApi || url.searchParams.has("action")) {
    return;
  }

  if (url.origin !== self.location.origin) return;

  const alias = ROUTE_ALIAS_MAP[url.pathname.toLowerCase()];
  const targetUrl = alias ? baseOriginUrl_(alias) : req.url;

  const isHtmlNav =
    req.mode === "navigate" ||
    (req.headers.get("accept") || "").includes("text/html");

  if (isHtmlNav) {
    event.respondWith(
      fetch(targetUrl, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(targetUrl, copy));
          }
          return res;
        })
        .catch(() => caches.match(targetUrl).then((m) => m || caches.match(baseOriginUrl_("./Loginpwa.html"))))
    );
    return;
  }

  event.respondWith(
    caches.match(targetUrl).then((cached) => {
      if (cached) return cached;
      return fetch(targetUrl).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(targetUrl, copy));
        }
        return res;
      });
    })
  );
});
