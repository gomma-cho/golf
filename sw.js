// 새 버전을 올릴 때는 VERSION 숫자를 올리세요. 화면(index.html)은 항상 인터넷에서 먼저 가져오고, 연결이 없을 때만 저장본을 씁니다.
const VERSION='bbgolf-gh-v16';
const FILES=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const url=new URL(req.url);if(url.origin!==location.origin)return;
  e.respondWith(fetch(req,{cache:'no-cache'}).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(req,cp));}return res;}).catch(()=>caches.match(req).then(m=>m||caches.match('./index.html'))));
});
