const CACHE = 'yellowtech-ict-v8';
const ASSETS = [
  './',
  './index.html',
  './404.html',
  './about.html',
  './services.html',
  './digital-services.html',
  './agent-portal.html',
  './training.html',
  './team.html',
  './ceo.html',
  './gallery.html',
  './chatbot.html',
  './verify.html',
  './contact.html',
  './register.html',
  './login.html',
  './pending.html',
  './student-dashboard.html',
  './css/styles.css',
  './js/config.js',
  './js/pdf-docs.js',
  './js/nav.js',
  './manifest.json',
  './assets/images/brand/logo-mark.png',
  './assets/images/brand/logo-mark.svg',
  './assets/images/brand/logo.svg',
  './assets/images/brand/icon-192.png',
  './assets/images/brand/icon-512.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.allSettled(ASSETS.map((url) => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Never cache Firebase API calls
  if (url.hostname.includes('googleapis.com') || url.hostname.includes('firebase')) return;
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res && res.status === 200 && url.origin === self.location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(e.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
