// Kode situs: jaringan dulu supaya selalu terbaru, simpanan bila offline.
// vendor/ (pustaka besar): simpanan dulu, lalu diperbarui di belakang layar.
const NAME = 'rt-1', BASE = ['./', 'css/style.css', 'icon.svg', 'manifest.webmanifest', 'vendor/archivo.woff2', 'js/app.js', 'js/ui.js', 'js/tools/downloader.js'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(NAME).then(c => c.addAll(BASE)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(Promise.all([caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('rt-') && n !== NAME).map(n => caches.delete(n)))), self.clients.claim()])));
const keep = async (req, res) => { if (res.ok && res.status === 200) { try { await (await caches.open(NAME)).put(req, res.clone()); } catch {} } return res; };
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), root = new URL('./', self.registration.scope); if (e.request.method !== 'GET' || u.origin !== root.origin || !u.pathname.startsWith(root.pathname) || e.request.headers.has('range')) return;
  const nav = e.request.mode === 'navigate', key = nav ? root.href : e.request, hit = () => caches.open(NAME).then(c => c.match(key, { ignoreSearch: nav })), net = () => fetch(e.request).then(r => keep(key, r));
  if (u.pathname.includes('/vendor/')) { e.respondWith(hit().then(r => { if (!r) return net(); e.waitUntil(fetch(e.request, { cache: 'no-cache' }).then(x => keep(key, x)).catch(() => {})); return r; })); return; }
  e.respondWith((async () => { const old = await hit(); if (!old) return net(); let t; const slow = new Promise(ok => { t = setTimeout(() => ok(old), 4000); }); try { return await Promise.race([net(), slow]); } catch { return old; } finally { clearTimeout(t); } })());
});
self.addEventListener('message', e => { if (e.data !== 'offline') return; e.waitUntil((async () => {
  const say = m => e.source.postMessage(m); let list; try { list = await (await fetch('offline.json', { cache: 'no-cache' })).json(); } catch { return say({ off: 1, fail: 1 }); }
  const c = await caches.open(NAME); let n = 0, fail = 0, i = 0;
  await Promise.all(Array.from({ length: 4 }, async () => { while (i < list.length) { const f = list[i++]; try { const r = await fetch(f, { cache: 'no-cache' }); if (!r.ok) throw 0; await c.put(new URL(f, self.registration.scope).href, r); } catch { fail++; } say({ off: Math.min(.99, ++n / list.length) }); } })); say({ off: 1, fail });
})()); });
