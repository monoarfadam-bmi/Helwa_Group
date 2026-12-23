const CACHE_NAME = "pos-helwa-v27";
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
  "./aruslkaspwa.html",
  "./ArusKaspwa.html",
  "./LabaRugipwa.html",
  "./Neracapwa.html",
  "./Userpwa.html",
  "./Mutasipwa.html"
];

// Samakan dengan nama file aktual di GitHub Pages (case-sensitive)
const ROUTE_ALIAS_MAP = Object.freeze({
  "login.html": "./Login.html",
  "loginpwa.html": "./Loginpwa.html",
  "dashboardpwa.html": "./Dashboardpwa.html",
  "aruslkaspwa.html": "./aruslkaspwa.html",
  "aruskaspwa.html": "./ArusKaspwa.html",
  "labarugipwa.html": "./LabaRugipwa.html",
  "neracapwa.html": "./Neracapwa.html",
  "userpwa.html": "./Userpwa.html",
  "mutasipwa.html": "./Mutasipwa.html",
  "index.html": "./index.html",
  "brandlogo.html": "./BrandLogo.html",
  "brandlogopwa.html": "./BrandLogopwa.html"
});

function scopeBaseUrl_() {
  return (self.registration && self.registration.scope) || self.location.href;
}

function resolveScopeUrl_(relPath) {
  return new URL(relPath, scopeBaseUrl_()).href;
}

function resolveAliasUrl_(url) {
  const scopePath = new URL(scopeBaseUrl_()).pathname.toLowerCase();
  const reqPath = url.pathname.toLowerCase();
  const relPath = reqPath.startsWith(scopePath)
    ? reqPath.slice(scopePath.length).replace(/^\/+/, "")
    : reqPath.replace(/^\/+/, "");
  const alias = ROUTE_ALIAS_MAP[relPath];
  return alias ? resolveScopeUrl_(alias) : url.href;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(ASSETS.map(resolveScopeUrl_));
      await Promise.allSettled(
        OPTIONAL_ASSETS.map((p) => cache.add(resolveScopeUrl_(p)))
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

  const targetUrl = resolveAliasUrl_(url);

  const isHtmlNav =
    req.mode === "navigate" ||
    (req.headers.get("accept") || "").includes("text/html");

  if (isHtmlNav) {
    event.respondWith(
      fetch(targetUrl, { cache: "no-store" })
        .then(async (res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(targetUrl, copy));
            return res;
          }
          const cached = await caches.match(targetUrl);
          return cached || res;
        })
        .catch(() =>
          caches.match(targetUrl).then(
            (m) =>
              m ||
              caches.match(resolveScopeUrl_("./Loginpwa.html")) ||
              caches.match(resolveScopeUrl_("./index.html"))
          )
        )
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
