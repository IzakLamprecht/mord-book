// Mord Book: minimale service worker sodat die webwerf as app geïnstalleer kan word. Stoor geen inligting nie.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
