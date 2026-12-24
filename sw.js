const CACHE="kls-shell-v2";
const ASSETS=["./","./index.html","./app.js","./manifest.webmanifest"];
self.addEventListener("install",e=>e.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(ASSETS);await self.skipWaiting()})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim()})()));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;e.respondWith((async()=>{const url=new URL(e.request.url);if(url.origin!==location.origin)return fetch(e.request);if(e.request.mode==="navigate"){try{return await fetch(e.request,{cache:"no-store"})}catch{return (await caches.match("./index.html"))||Response.error()}}const cached=await caches.match(e.request);if(cached)return cached;const res=await fetch(e.request);if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return res})())}));
