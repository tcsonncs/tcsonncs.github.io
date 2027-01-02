const CACHE_NAME = "glowgrammar7-v03";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./manifest.webmanifest",
  "./data/units_1_3.js",
  "./data/units_4_6.js",
  "./data/units_7_9.js",
  "./data/units_10_12_adv.js",
  "./assets/mira_chao.jpg",
  "./assets/mira_co_vu.jpg",
  "./assets/mira_vo_tay.jpg",
  "./assets/mira_an_mung.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request).then((cached) => cached || fetch(e.request))
  );
});
