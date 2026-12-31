const scope=self.registration.scope
const prefix='mardukat-static:'+scope+':'
const name=prefix+'94639951ee8eb7'
const files=["assets/cinzel-latin-700-normal-T8u2Zdor.woff2","assets/index-BgY_Smhc.css","assets/index-DK9YcACT.js","assets/lora-latin-600-normal-X_UkEWI9.woff2","assets/lora-latin-ext-600-normal-DIJTxLPJ.woff2","assets/manrope-cyrillic-wght-normal-CxyjsQmI.woff2","assets/manrope-extra-wght-normal-3zZWPSWo.woff2","assets/manrope-greek-wght-normal-v5EedjdI.woff2","assets/manrope-latin-ext-wght-normal-pZew50i2.woff2","assets/manrope-latin-wght-normal-DJf-PKTH.woff2","assets/manrope-vietnamese-wght-normal-DbIfQeFN.woff2","img/1.webp","img/10.webp","img/11.webp","img/12.webp","img/13.webp","img/15.webp","img/16.webp","img/17.webp","img/19.webp","img/2.webp","img/20.webp","img/21.webp","img/22.webp","img/24.webp","img/26.webp","img/27.webp","img/28.webp","img/29.webp","img/3.webp","img/30.webp","img/31.webp","img/32.webp","img/34.webp","img/4.webp","img/6.webp","img/8.webp","img/9.webp","img/forge.webp","img/slate.webp","index.html"].map(f=>new URL(f,scope).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(name).then(c=>c.addAll(files.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const old of await caches.keys())if(old.startsWith(prefix)&&old!==name)await caches.delete(old)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const url=new URL(e.request.url);url.search='';url.hash=''
 let target=url.href===scope?scope+'index.html':url.href
 if(!files.includes(target))return
 e.respondWith(caches.open(name).then(c=>c.match(target)).then(hit=>hit||fetch(e.request)))
})
