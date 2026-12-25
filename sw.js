/* Offline app shell. Increment CACHE when deploying a new app version. */
const CACHE='royalasia-online-shell-v4';
const SHELL=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];
const appUrls=new Set(['./','./index.html'].map(s=>new URL(s,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('royalasia-online-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request;if(r.method!=='GET')return;
 const url=new URL(r.url);url.search='';url.hash='';
 if(r.mode==='navigate'&&appUrls.has(url.href)){
  event.respondWith(fetch(r).then(response=>{if(!response.ok)throw Error('Offline');const copy=response.clone();caches.open(CACHE).then(c=>c.put('./index.html',copy));return response}).catch(()=>caches.match('./index.html')));
 }else if(SHELL.some(s=>new URL(s,self.registration.scope).href===url.href)){
  event.respondWith(caches.match(r).then(hit=>hit||fetch(r)));
 }
});
