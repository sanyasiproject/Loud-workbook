/* Offline support. Bump CACHE when you change any file so browsers pick it up. */
const CACHE = "out-loud-v17";

const SHELL = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./data/patterns.js",
  "./data/drills-1.js",
  "./data/drills-2.js",
  "./data/drills-3.js",
  "./data/phrases-1.js",
  "./data/phrases-2.js",
  "./data/scripts-1.js",
  "./data/scripts-2.js",
  "./data/words-1.js",
  "./data/words-2.js",
  "./data/words-3.js",
  "./data/prompts.js",
  "./data/warmups.js",
  "./data/course.js",
  "./manifest.webmanifest",
  "./assets/icon.svg"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.map(function (k) {
          return k === CACHE ? null : caches.delete(k);
        }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  const req = e.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);
  const isFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";
  const isLocal = url.origin === location.origin;
  if (!isFont && !isLocal) return;

  e.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && (res.ok || res.type === "opaque")) {
          const copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match("./index.html");
      });
    })
  );
});
