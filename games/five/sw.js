// ഒരു പ്രാവശ്യം തുറന്നാൽ പിന്നെ ഇന്റർനെറ്റ് ഇല്ലാതെയും കളി നടക്കും.
//
// BUILD: ഓരോ റിലീസിലും ഇത് മാറണം. കൈകൊണ്ട് മാറ്റേണ്ടതല്ല - `./build.sh` ഇത്
// ഫയലുകളുടെ ഉള്ളടക്കത്തിൽ നിന്ന് കണക്കാക്കി എഴുതും. മുദ്ര മാറിയില്ലെങ്കിൽ
// പഴയ കാഷെ തന്നെ തുടരും, കുട്ടികൾക്ക് പഴയ ഫയൽ കിട്ടും.
const BUILD = 'speed1-20261231';
const V = 'rumman-games-' + BUILD;

const SHELL = [
  './',
  'index.html',
  'style.css',
  'levels.js',
  'art.js',
  'audio.js',
  'games.js',
  'app.js',
];

const MEDIA = [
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

// Mobile speed: install caches only the shell. Fonts and audio are
// cached by the fetch handler below the first time each one is used,
// so first open does not download every sound and font at once.
const FILES = [...SHELL];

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

// ആപ്പിന്റെ ഫയലുകൾ: ആദ്യം ഇന്റർനെറ്റ്, കിട്ടിയില്ലെങ്കിൽ കാഷെ. അതുകൊണ്ട് ഒരു ഫയൽ
// മാറിയാൽ അടുത്ത തവണ ഓൺലൈനിൽ തുറക്കുമ്പോൾ തന്നെ പുതിയത് കിട്ടും.
// ശബ്ദവും ഫോണ്ടും: ആദ്യം കാഷെ (അവ മാറില്ല).
const isShell = url => SHELL.some(f => url.endsWith('/' + f.replace(/^\.\//, '')) || (f === './' && url.endsWith('/')));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // ഖുർആൻ വായന ഒരിക്കലും കാഷെ ചെയ്യില്ല

  if (isShell(url.pathname + (url.pathname.endsWith('/') ? '' : ''))) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(V).then(c => c.put(req, copy));
        return res;
      }).catch(() => caches.match(req).then(hit => hit || caches.match('index.html')))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then(hit => hit || fetch(req).then(res => {
      const copy = res.clone();
      caches.open(V).then(c => c.put(req, copy));
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
