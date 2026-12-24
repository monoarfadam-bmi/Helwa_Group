const CACHE_NAME = "pos-helwa-v32";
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

// Samakan dengan nama file aktual di GitHub Pages (case-sensitive)
const ROUTE_ALIAS_MAP = Object.freeze({
  "home": "./index.html",
  "flow": "./index.html",
  "flowproject": "./index.html",
  "dashboard": "./Dashboardpwa.html",
  "dashboardpwa": "./Dashboardpwa.html",
  "aruskas": "./ArusKaspwa.html",
  "aruskaspwa": "./ArusKaspwa.html",
  "aruslkaspwa": "./ArusKaspwa.html",
  "labarugi": "./LabaRugipwa.html",
  "labarugipwa": "./LabaRugipwa.html",
  "neraca": "./Neracapwa.html",
  "neracapwa": "./Neracapwa.html",
  "useradd": "./Userpwa.html",
  "useraddpwa": "./Userpwa.html",
  "userpwa": "./Userpwa.html",
  "mutasi": "./Mutasipwa.html",
  "mutasipwa": "./Mutasipwa.html",
  "mutasihelwamart": "./Mutasipwa.html",
  "login": "./Loginpwa.html",
  "loginpwa": "./Loginpwa.html",
  "login.html": "./Login.html",
  "loginpwa.html": "./Loginpwa.html",
  "dashboardpwa.html": "./Dashboardpwa.html",
  "aruskaspwa.html": "./ArusKaspwa.html",
  "aruslkaspwa.html": "./ArusKaspwa.html",
  "labarugipwa.html": "./LabaRugipwa.html",
  "neracapwa.html": "./Neracapwa.html",
  "userpwa.html": "./Userpwa.html",
  "mutasipwa.html": "./Mutasipwa.html",
  "index.html": "./index.html",
  "brandlogo.html": "./BrandLogo.html",
  "brandlogopwa.html": "./BrandLogopwa.html"
});

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await cache.addAll(ASSETS);
      await Promise.allSettled(
        OPTIONAL_ASSETS.map((url) => cache.add(url))
      );
    })
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function resolveRouteRequest(request) {
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return request;

  const pageParam = (url.searchParams.get("page") || "").trim().toLowerCase();
  if (pageParam && ROUTE_ALIAS_MAP[pageParam]) {
    return new Request(new URL(ROUTE_ALIAS_MAP[pageParam], self.location.origin).toString(), {
      headers: request.headers,
      mode: "same-origin",
      credentials: request.credentials
    });
  }

  const lastSeg = (url.pathname.split("/").pop() || "").toLowerCase();
  if (lastSeg && ROUTE_ALIAS_MAP[lastSeg]) {
    const targetUrl = new URL(ROUTE_ALIAS_MAP[lastSeg], self.location.origin);
    if (targetUrl.pathname !== url.pathname) {
      return new Request(targetUrl.toString(), {
        headers: request.headers,
        mode: "same-origin",
        credentials: request.credentials
      });
    }
  }
  return request;
}

function getCacheKeyWithoutQuery(request) {
  const url = new URL(request.url);
  url.search = "";
  return new Request(url.toString(), { method: "GET" });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  const url = new URL(req.url);

  // Jangan intercept POST atau panggilan API Apps Script / lintas origin
  if (req.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  const targetReq = resolveRouteRequest(req);
  const cacheKey = getCacheKeyWithoutQuery(targetReq);
  const isHtml = req.mode === "navigate" || (new URL(targetReq.url).pathname || "").endsWith(".html");

  if (isHtml) {
    event.respondWith(
      fetch(targetReq)
        .then((res) => {
          if (res && res.ok && res.type !== "opaqueredirect") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          return (
            (await caches.match(cacheKey, { ignoreSearch: true })) ||
            (await caches.match("./Loginpwa.html", { ignoreSearch: true })) ||
            (await caches.match("./index.html", { ignoreSearch: true }))
          );
        })
    );
    return;
  }

  event.respondWith(
    caches.match(cacheKey, { ignoreSearch: true }).then(async (cached) => {
      if (cached) return cached;
      try {
        const res = await fetch(targetReq);
        if (res && res.ok && res.type !== "opaqueredirect") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(cacheKey, copy)).catch(() => {});
        }
        return res;
      } catch (_) {
        return Response.error();
      }
    })
  );
});
