/* Guarda o site no aparelho para abrir mais rápido e funcionar sem internet.
   Mude VERSAO sempre que publicar arquivos novos. */
var VERSAO = 'bd-32';
var BASE = ['./', 'index.html', 'atividades.html', 'creditos.html', 'widget.html', 'manifest.webmanifest', 'favicon/favicon.svg', 'favicon/android-chrome-192x192.png'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSAO).then(function (c) { return c.addAll(BASE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSAO; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
/* páginas: tenta a internet primeiro; arquivos do site: usa o que estiver guardado e atualiza por trás */
self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then(function (res) { var c = res.clone(); caches.open(VERSAO).then(function (k) { k.put(r, c); }); return res; })
      .catch(function () { return caches.match(r, { ignoreSearch: true }).then(function (x) { return x || caches.match('index.html'); }); }));
    return;
  }
  e.respondWith(caches.match(r).then(function (x) {
    var rede = fetch(r).then(function (res) { if (res.ok) { var c = res.clone(); caches.open(VERSAO).then(function (k) { k.put(r, c); }); } return res; }).catch(function () { return x; });
    return x || rede;
  }));
});
