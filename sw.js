// عامل تثبيت بسيط: لا يخزن index.html ولا data.js ولا أي صفحة، حتى لا يحبس نسخاً قديمة.
self.addEventListener('install',event=>{self.skipWaiting();});
self.addEventListener('activate',event=>{event.waitUntil(self.clients.claim());});
self.addEventListener('fetch',event=>{event.respondWith(fetch(event.request));});
