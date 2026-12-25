// Kode situs: jaringan dulu supaya selalu terbaru, simpanan bila offline.
// vendor/ (pustaka besar): sekali unduh, dipakai terus sampai isinya berubah (VENDOR diisi oleh offline.sh).
const VENDOR = 'bb19bb59a7';
const CODE = 'rt-1', BIG = 'rt-v-' + VENDOR, BASE = ['./', 'css/style.css', 'icon.svg', 'manifest.webmanifest', 'js/app.js', 'js/ui.js', 'js/engine.js', 'js/tools/downloader.js'];
const isBig = u => u.includes('/vendor/'), store = u => caches.open(isBig(u) ? BIG : CODE);
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CODE).then(c => c.addAll(BASE)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const n of await caches.keys()) if (n.startsWith('rt-') && n !== CODE && n !== BIG) await caches.delete(n);
  const c = await caches.open(CODE); for (const r of await c.keys()) if (isBig(r.url)) await c.delete(r); // sisa versi lama
  await self.clients.claim();
})()));
// Header isolasi membuka WebAssembly multi-thread, sehingga AI foto memakai beberapa inti CPU.
const isolate = r => { if (!r || r.type === 'opaque' || r.type === 'opaqueredirect' || r.status === 0) return r; const h = new Headers(r.headers); h.set('Cross-Origin-Opener-Policy', 'same-origin'); h.set('Cross-Origin-Embedder-Policy', 'credentialless'); h.set('Cross-Origin-Resource-Policy', 'same-origin'); return new Response(r.body, { status: r.status, statusText: r.statusText, headers: h }); };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), root = new URL('./', self.registration.scope); if (e.request.method !== 'GET' || u.origin !== root.origin || !u.pathname.startsWith(root.pathname) || e.request.headers.has('range')) return;
  const nav = e.request.mode === 'navigate', key = nav ? root.href : u.origin + u.pathname;
  e.respondWith((async () => {
    const c = await store(u.pathname), old = await c.match(key), net = () => fetch(e.request).then(r => {
      // Simpan hanya bila berubah, supaya HP tidak menulis ulang file besar setiap kali.
      if (r.status === 200 && !(old && r.headers.get('etag') && old.headers.get('etag') === r.headers.get('etag'))) { const copy = r.clone(); e.waitUntil(c.put(key, copy).catch(() => {})); } return r;
    });
    if (!old) return isolate(await net()); if (isBig(u.pathname)) return isolate(old);
    let t; const slow = new Promise(ok => { t = setTimeout(() => ok(old), 3000); });
    try { return isolate(await Promise.race([net(), slow])); } catch { return isolate(old); } finally { clearTimeout(t); }
  })());
});
self.addEventListener('message', e => { if (e.data !== 'offline') return; e.waitUntil((async () => {
  const say = m => e.source.postMessage(m); let list; try { list = await (await fetch('offline.json', { cache: 'no-cache' })).json(); } catch { return say({ off: 1, fail: 1 }); }
  let n = 0, fail = 0, i = 0;
  await Promise.all(Array.from({ length: 3 }, async () => { while (i < list.length) { const url = new URL(list[i++], self.registration.scope).href; try { const c = await store(url); if (!isBig(url) || !await c.match(url)) { const r = await fetch(url, { cache: 'no-cache' }); if (!r.ok) throw 0; await c.put(url, r); } } catch { fail++; } say({ off: Math.min(.99, ++n / list.length) }); } })); say({ off: 1, fail });
})()); });
