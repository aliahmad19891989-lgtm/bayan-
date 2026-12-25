const C="bayan-v42",F=["./","index.html","manifest.json","icon-192.png","icon-512.png","audio.mp3"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(F.map(u=>fetch(new Request(u,{cache:"reload"})).then(r=>r.ok?c.put(u,r):0).catch(()=>0)))).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||r.headers.has("range"))return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(u.origin===location.origin&&/(\.(html|js|json)|\/)$/.test(u.pathname)){e.respondWith(fetch(new Request(r.url,{cache:"no-store"})).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match("index.html"))))}
else e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok&&u.origin===location.origin){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})))});
self.addEventListener("push",e=>{e.waitUntil((async()=>{
const cs=await clients.matchAll({type:"window",includeUncontrolled:true}),vis=cs.some(c=>c.visibilityState==="visible");
await self.registration.showNotification("حكايتنا 💌",{body:"في رسالة جديدة إلك 💗",icon:"icon-192.png",badge:"icon-192.png",tag:"msg",renotify:true,dir:"rtl",lang:"ar"});
if(vis)setTimeout(async()=>{const l=await self.registration.getNotifications({tag:"msg"});l.forEach(n=>n.close())},1500)})())});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(cs=>{for(const c of cs){if("focus" in c)return c.focus()}return clients.openWindow("./")}))});
