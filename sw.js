// アプリ本体だけを端末に保存してオフラインでも開けるようにする（音声は含まない）
const CACHE = 'tango-v1';
const FILES = ['./', 'index.html', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  // 音声データは取り込み先に保存するので、ここでは二重に保存しない
  if (e.request.method !== 'GET' || /\.(bin|json)(\?|$)/.test(e.request.url)) return;
  // 通信できるときは最新版、できないときは保存版
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
