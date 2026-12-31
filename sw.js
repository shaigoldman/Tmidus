const CACHE='tmidus-v5';
const ASSETS=['./','./index.html','./style.css','./app.js','./data.json','./rashi.json','./calendar.js','./manifest.webmanifest','./icon.svg','./README.md','./LICENSE-HEBCAL.txt','./LICENSE-HEBCAL-core.txt','./LICENSE-HEBCAL-hdate.txt','./LICENSE-HEBCAL-noaa.txt','./LICENSE-QUICK-LRU.txt'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('tmidus-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{if(event.request.method!=='GET'||new URL(event.request.url).origin!==location.origin)return;event.respondWith(caches.match(event.request).then(response=>response||fetch(event.request)))});
