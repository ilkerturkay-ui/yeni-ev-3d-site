// Otomatik üretildi (vite.config.js) — elle düzenlemeyin.
const CACHE = 'yeni-ev-3b-2026-12-22T03:55:34.930Z';
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./assets/rialto-Bf-IoXHk.webp",
  "./assets/ville-CbtkhkyD.webp",
  "./assets/sedona-BlUHYt9I.webp",
  "./assets/sahra-D86_pr1V.webp",
  "./assets/kirecli-C1DIa_UP.webp",
  "./assets/riva-mGmYdHzu.webp",
  "./assets/mermer-Brnh3Yt5.webp",
  "./assets/krem-B-VqwMe0.webp",
  "./assets/beton-DOzzWfNg.webp",
  "./assets/liberte-CpsnYJAE.webp",
  "./assets/index-C01GZYQX.css",
  "./assets/index-DLFOKrpr.js"
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (req.mode === 'navigate') {
    // Sayfa: önce ağ (GitHub Pages max-age önbelleğini atlayıp güncel sürümü al), yoksa önbellek
    event.respondWith(
      fetch(req, { cache: 'no-cache' })
        .then((res) => {
          // Yalnızca gerçek sayfayı sakla. Erişim kilidinin giriş yönlendirmesi (oturum süresi dolunca)
          // önbelleğe yazılırsa uygulama internetsiz açılamaz.
          if (res.ok && res.type === 'basic' && !res.redirected) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Varlıklar: önce önbellek (dosya adları içerik özetli, değişmez)
  event.respondWith(
    caches.match(req).then(
      (hit) =>
        hit ||
        fetch(req).then((res) => {
          if (res.ok && res.type === 'basic' && !res.redirected) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
    )
  );
});
