// ഒരു പ്രാവശ്യം തുറന്നാൽ പിന്നെ ഇന്റർനെറ്റ് ഇല്ലാതെയും കളി നടക്കും.
// എല്ലാ ഫയലും, ശബ്ദ ക്ലിപ്പുകളും ഉൾപ്പെടെ, ആദ്യ തവണ തന്നെ ഇവിടെ സൂക്ഷിക്കും.
const V = 'rumman-games-v1';
const FILES = [
  './',
  'index.html',
  'style.css',
  'levels.js',
  'art.js',
  'audio.js',
  'games.js',
  'app.js',
  'fonts/amiri.woff2',
  'fonts/manjari-400.woff2',
  'fonts/manjari-700.woff2',
  'audio/alif.mp3',
  'audio/ba.mp3',
  'audio/door.mp3',
  'audio/eat.mp3',
  'audio/sleep.mp3',
  'audio/ta.mp3',
  'audio/tamjeed-full.mp3',
  'audio/tamjeed1.mp3',
  'audio/tamjeed2.mp3',
  'audio/tamjeed3.mp3',
  'audio/tamjeed4.mp3',
  'audio/tamjeed5.mp3',
  'audio/tayyib-full.mp3',
  'audio/tayyib1.mp3',
  'audio/tayyib2.mp3',
  'audio/tayyib3.mp3',
  'audio/tha.mp3',
  'audio/wake.mp3',
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(V).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
