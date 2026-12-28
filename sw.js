const CDN='https://cdnjs.cloudflare.com/ajax/libs/';
const FILES=['./','index.html','manifest.json','icon-192.png','icon-512.png',
  CDN+'pdf.js/3.11.174/pdf.min.js',CDN+'pdf.js/3.11.174/pdf.worker.min.js',CDN+'jszip/3.10.1/jszip.min.js',
  'https://cdn.jsdelivr.net/npm/docx-preview@0.3.3/dist/docx-preview.min.js',CDN+'html2canvas/1.4.1/html2canvas.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open('print-v1').then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method==='POST'){
    e.respondWith((async()=>{
      const files=(await r.formData()).getAll('file'), c=await caches.open('shared');
      await Promise.all(files.map((f,n)=>c.put('shared-'+n,new Response(f,{headers:{'x-name':encodeURIComponent(f.name)}}))));
      return Response.redirect('./?shared='+files.length,303);
    })());
  } else e.respondWith(fetch(r).catch(()=>caches.match(r,{ignoreSearch:true})));
});
