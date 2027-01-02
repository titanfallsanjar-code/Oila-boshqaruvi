self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request).catch(()=>new Response('Internet yo‘q',{headers:{'Content-Type':'text/plain; charset=utf-8'}})))});
