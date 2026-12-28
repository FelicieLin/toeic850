// 讓 APP 離線也能開。改了程式後，把 v1 改成 v2、v3… 手機才會抓到新版
const CACHE = "toeic850-v16";
const FILES = ["./", "index.html", "style.css", "app.js", "words.js", "grammar.js", "grammar2.js", "grammar3.js", "grammar4.js", "grammar5.js", "grammar6.js", "grammar7.js", "grammar8.js", "weak.js", "notes.js", "manifest.json", "icon-192.png", "icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});
// 先用網路抓最新版，沒網路時才用快取
self.addEventListener("fetch", (e) => {
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
