const CACHE_NAME = "bloomora-shell-v6";
const APP_FILES = ["./", "./index.html", "./style.css", "./app.js", "./i18n.js", "./money.js", "./extras.js", "./manifest.webmanifest", "./icon.svg", "./icon-192.png", "./icon-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(APP_FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("bloomora-") && k !== CACHE_NAME).map(k => caches.delete(k))))); self.clients.claim(); });
// Online: ambil versi terbaru. Offline: pakai cache.
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.location.origin)) return;
  const network = fetch(e.request, { cache: "no-cache" }).then(async res => {
    if (res.ok) await (await caches.open(CACHE_NAME)).put(e.request, res.clone());
    return res;
  });
  e.waitUntil(network.catch(() => {}));
  // Sinyal lemot: setelah 2 detik pakai cache, unduhan tetap lanjut.
  e.respondWith((async () => {
    const cached = await caches.match(e.request, { ignoreSearch: true });
    if (!cached) return network.catch(async () => (e.request.mode === "navigate" && await caches.match("./index.html")) || Response.error());
    return Promise.race([network.then(r => r.ok ? r : cached), new Promise(r => setTimeout(() => r(cached), 2000))]).catch(() => cached);
  })());
});
