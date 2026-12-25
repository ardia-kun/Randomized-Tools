import { h, field, select, toast } from '../ui.js';
export const SITES = { youtube: /(^|\.)(youtube\.com|youtu\.be)$/, tiktok: /(^|\.)tiktok\.com$/, instagram: /(^|\.)instagram\.com$/, facebook: /(^|\.)(facebook\.com|fb\.watch)$/ };
const EX = { youtube: 'https://youtu.be/…', tiktok: 'https://vt.tiktok.com/…', instagram: 'https://www.instagram.com/reel/…', facebook: 'https://www.facebook.com/share/r/…' };
const store = { get(k) { try { return localStorage.getItem(k) || ''; } catch { return ''; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };
export function detect(text) { // ambil tautan pertama dari teks yang ditempel
  const m = /https?:\/\/[^\s"'<>]+/i.exec(text) || /(?:[\w-]+\.)+(?:com|be|watch)\/[^\s"'<>]+/i.exec(text); if (!m) return null;
  try { const u = new URL(/^http/i.test(m[0]) ? m[0] : 'https://' + m[0]); return { url: u.href, site: Object.keys(SITES).find(k => SITES[k].test(u.hostname)) }; } catch { return null; }
}
export const pending = { url: '' };
class Fail extends Error {}

export default function (root, tool, menu) {
  let dead = false, last;
  const inp = h('input', { type: 'url', inputmode: 'url', placeholder: EX[tool.id], autocomplete: 'off', value: pending.url, 'aria-label': 'Tautan ' + tool.name }); const auto = pending.url; pending.url = '';
  const mode = select([['auto', 'Video'], ['audio', 'Audio saja']]), qual = select([['1080', '1080p'], ['720', '720p'], ['480', '480p'], ['max', 'Tertinggi']]);
  const res = h('div', { 'aria-live': 'polite' }), btn = h('button', { class: 'pri', type: 'submit' }, 'Unduh');
  const paste = navigator.clipboard?.readText && h('button', { type: 'button', onclick: async () => { try { inp.value = await navigator.clipboard.readText(); inp.dispatchEvent(new Event('input')); } catch { toast('Izin tempel ditolak. Tempel manual saja.'); } } }, 'Tempel');
  const form = h('form', { class: 'panel', novalidate: true, onsubmit: e => { e.preventDefault(); go(); } }, field('Tautan ' + tool.name, h('div', { class: 'join' }, inp, paste)), h('div', { class: 'row', style: 'margin-top:12px' }, field('Jenis', mode), field('Kualitas', qual)), h('div', { class: 'row end' }, btn));
  const old = store.get('rt-server'), isLocal = u => /^http:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|\/|$)/.test(u); // alamat dari versi lama
  const inLocal = h('input', { type: 'url', value: store.get('rt-local') || (isLocal(old) ? old : 'http://127.0.0.1:8787'), autocomplete: 'off' });
  const inCloud = h('input', { type: 'url', value: store.get('rt-cloud') || (old && !isLocal(old) ? old : ''), autocomplete: 'off', placeholder: 'https://….onrender.com' });
  const key = h('input', { type: 'password', value: store.get('rt-key'), autocomplete: 'off', placeholder: 'TOKEN dari Render' }), st = h('p', { class: 'hint', style: 'white-space:pre-line', 'aria-live': 'polite' });
  const clean = el => el.value.trim().replace(/\/+$/, '');
  const persist = () => { store.set('rt-local', clean(inLocal)); store.set('rt-cloud', clean(inCloud)); store.set('rt-key', key.value.trim()); };
  // YouTube sering menolak server cloud, jadi HP didahulukan; situs lain sebaliknya.
  const servers = () => { const l = { name: 'HP', base: clean(inLocal) }, c = { name: 'cloud', base: clean(inCloud), key: key.value.trim(), cloud: true }; return (tool.id === 'youtube' ? [l, c] : [c, l]).filter(x => x.base); };
  const cmd = `curl -fsSLO ${new URL('server/termux.sh', document.baseURI).href}\nbash termux.sh`;
  const copy = h('button', { type: 'button', onclick: () => navigator.clipboard?.writeText(cmd).then(() => toast('Perintah disalin'), () => toast('Gagal menyalin')) }, 'Salin perintah');
  const server = h('details', { class: 'panel' }, h('summary', {}, 'Server pengunduh'),
    h('p', { style: 'margin-top:8px' }, tool.id === 'tiktok' ? 'TikTok bisa langsung dipakai. Server ini hanya cadangan bila layanan TikTok sedang gagal.' : tool.id === 'youtube' ? 'YouTube butuh server. Server di HP paling bisa diandalkan, karena YouTube sering menolak server cloud.' : `${tool.name} butuh server. Pasang salah satu: di cloud atau di HP.`),
    h('h2', { class: 'sh' }, 'Di HP (Android)'),
    h('ol', {}, h('li', {}, 'Pasang Termux, lalu jalankan:', h('pre', {}, cmd), copy), h('li', {}, 'Biarkan Termux terbuka. Izinkan akses jaringan lokal kalau browser bertanya.')),
    field('Alamat server HP', inLocal),
    h('h2', { class: 'sh' }, 'Di cloud (bisa diminta kartu)'),
    h('ol', {}, h('li', {}, 'Buka ', h('a', { href: 'https://dashboard.render.com/web/new', target: '_blank', rel: 'noopener' }, 'Render → New Web Service'), ' dan pilih Public Git Repository:', h('pre', {}, 'https://github.com/ardia-kun/Randomized-Tools')),
      h('li', {}, 'Isi Language: Docker, Root Directory: server, Instance Type: Free.'), h('li', {}, 'Tambahkan Environment Variable bernama TOKEN, isi dengan kata sandi acak buatanmu, lalu Deploy.'), h('li', {}, 'Isi alamat .onrender.com dan TOKEN tadi di sini.')),
    h('div', { class: 'row' }, field('Alamat server cloud', inCloud), field('Kunci akses', key)),
    h('div', { class: 'row end' }, h('button', { type: 'button', onclick: async () => {
      persist(); const res = {}; const list = servers(), show = () => { st.textContent = list.map(s => `Server ${s.name}: ${res[s.name] || 'mengecek…'}`).join('\n'); }; show();
      await Promise.all(list.map(async s => { try { const i = await info(s); res[s.name] = i.randomized ? `terhubung, yt-dlp ${i.randomized.ytdlp}${i.randomized.auth === false ? ', tapi kunci aksesnya salah' : ''}` : i.cobalt ? 'terhubung (cobalt)' : 'bukan server pengunduh'; } catch (e) { res[s.name] = e.message; } show(); }));
    } }, 'Simpan & cek server'), st));
  inp.addEventListener('input', () => { const d = detect(inp.value); if (d?.site && d.site !== tool.id) { pending.url = d.url; location.hash = `#/downloader/${d.site}`; } });
  root.append(h('div', { class: 'seg' }, menu.tools.map(t => h('a', { href: `#/downloader/${t.id}`, 'aria-current': t === tool && 'page' }, t.name))), form, res, server, h('p', { class: 'hint', style: 'margin-top:14px' }, (tool.id === 'tiktok' ? 'Tautan TikTok dikirim ke layanan pihak ketiga tikwm.com untuk diproses. ' : '') + 'Unduh hanya video milikmu sendiri atau yang memang kamu punya izinnya.'));

  async function req(s, path, opt = {}, ms = 8000) {
    if (!/^https?:\/\//.test(s.base)) throw new Fail('alamatnya harus diawali http:// atau https://.');
    if (location.protocol === 'https:' && /^http:/.test(s.base) && !isLocal(s.base)) throw new Fail('server di luar perangkat ini harus memakai https://.');
    const headers = { ...opt.headers, ...(s.key && { Authorization: 'Api-Key ' + s.key }) };
    let r; try { r = await fetch(s.base + path, { ...opt, headers, signal: AbortSignal.timeout(ms) }); } catch { throw new Fail(s.cloud ? 'tidak menjawab. Coba lagi sebentar lagi.' : 'belum menyala atau aksesnya belum diizinkan browser.'); }
    try { return await r.json(); } catch { throw new Fail('jawabannya tidak dikenali.'); }
  }
  const info = s => req(s, '/', {}, s.cloud ? 100000 : 5000); // server cloud gratis tertidur bila menganggur
  async function viaServer(link) {
    const list = servers(), errs = []; persist();
    for (const s of list) {
      try { prog(s.cloud ? 'Menghubungi server cloud… Bisa sampai satu menit kalau servernya tertidur.' : 'Menghubungi server HP…'); return await ask(s, link); }
      catch (e) { if (!(e instanceof Fail)) throw e; errs.push(`Server ${s.name}: ${e.message}`); if (dead) throw e; }
    }
    throw Object.assign(new Fail(errs.join('\n')), { setup: true });
  }
  async function ask(s, link) {
    const i = await info(s), body = { url: link, videoQuality: qual.value, downloadMode: mode.value, filenameStyle: 'pretty', audioFormat: 'mp3' }; let timer;
    prog('Mengambil video…');
    if (i.randomized) { body.job = crypto.randomUUID(); timer = setInterval(async () => { try { const p = await req(s, '/progress/' + body.job); if (!dead && timer && p.percent != null) prog(`Mengunduh di server… ${p.percent}%`, p.percent); } catch {} }, 1500); }
    let r; try { r = await req(s, '/', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json' }, body: JSON.stringify(body) }, 1800000); } finally { clearInterval(timer); timer = null; }
    const abs = u => new URL(u, s.base + '/').href;
    if (r.status === 'tunnel' || r.status === 'redirect') return { items: [{ url: abs(r.url), name: r.filename || 'video' }] };
    if (r.status === 'picker') return { items: [...r.picker.map((p, n) => ({ url: abs(p.url), name: p.filename || `${p.type === 'photo' ? 'Foto' : 'Video'} ${n + 1}` })), ...(r.audio ? [{ url: abs(r.audio), name: 'Audio' }] : [])] };
    throw new Fail(r.error?.message || 'menolak tautan ini (' + (r.error?.code || 'tanpa keterangan') + ').');
  }
  async function viaTikwm(link) {
    let r; try { r = await (await fetch('https://www.tikwm.com/api/?hd=1&url=' + encodeURIComponent(link), { signal: AbortSignal.timeout(20000) })).json(); } catch { throw new Fail('Layanan TikTok sedang tidak terjangkau.'); }
    if (r.code !== 0 || !r.data) throw new Fail('Video TikTok ini tidak ditemukan atau privat.');
    const d = r.data, abs = u => new URL(u, 'https://www.tikwm.com').href, name = (d.title || 'tiktok-' + d.id).replace(/[\\/:*?"<>|#\n]+/g, ' ').trim().slice(0, 70) || 'tiktok', items = [];
    if (mode.value === 'audio') { if (d.music) items.push({ url: abs(d.music), name: name + '.mp3', grab: true }); }
    else if (d.images?.length) d.images.forEach((u, i) => items.push({ url: abs(u), name: `${name} ${i + 1}.jpg`, label: 'Foto ' + (i + 1), grab: true }));
    else { if (d.hdplay) items.push({ url: abs(d.hdplay), name: name + '.mp4', label: 'Video HD', grab: true }); if (d.play) items.push({ url: abs(d.play), name: name + '.mp4', label: d.hdplay ? 'Video ukuran kecil' : 'Video', grab: true }); }
    if (!items.length) throw new Fail('Tidak ada media di tautan ini.');
    return { title: d.title, items };
  }
  const prog = (t, p) => { const el = h('div', { class: 'prog' + (p == null ? ' ind' : '') }, t, h('i')); if (p != null) el.style.setProperty('--p', p + '%'); res.replaceChildren(el); };
  async function go() {
    const d = detect(inp.value); res.replaceChildren();
    if (!d) return res.replaceChildren(h('p', { class: 'err' }, 'Tempel tautan videonya dulu.')); if (!d.site) return res.replaceChildren(h('p', { class: 'err' }, 'Tautan ini bukan dari YouTube, TikTok, Instagram, atau Facebook.'));
    btn.disabled = true; prog('Mengambil video…');
    try {
      let r; if (tool.id === 'tiktok') { try { r = await viaTikwm(d.url); } catch (e) { if (!store.get('rt-cloud') && !store.get('rt-local')) throw e; r = await viaServer(d.url); } } else r = await viaServer(d.url);
      if (!dead) show(r);
    } catch (e) { if (!dead) { console.error(e); res.replaceChildren(h('p', { class: 'err' }, e instanceof Fail ? e.message : 'Gagal mengambil video. Coba lagi.')); if (e.setup) server.open = true; } }
    finally { btn.disabled = false; }
  }
  function show({ title, items }) {
    items = items.filter(i => /^https?:/.test(i.url));
    res.replaceChildren(h('div', { class: 'panel done' }, title && h('b', {}, title), h('div', { class: 'row', style: title ? 'margin-top:12px' : '' }, items.map((i, n) => { const a = h('a', { class: 'btn' + (n ? '' : ' pri'), href: i.url, target: '_blank', rel: 'noopener noreferrer', download: i.name }, 'Simpan ' + (i.label || i.name)); if (i.grab) a.addEventListener('click', e => grab(e, a, i)); return a; }))));
  }
  async function grab(e, a, i) { // ambil dulu supaya langsung tersimpan; bila ditolak, buka di tab baru
    e.preventDefault(); if (a.dataset.busy) return; a.dataset.busy = 1; const t = a.textContent; a.textContent = 'Menyimpan…';
    try { const r = await fetch(i.url, { referrerPolicy: 'no-referrer' }); if (!r.ok) throw 0; if (last) URL.revokeObjectURL(last); last = URL.createObjectURL(await r.blob()); h('a', { href: last, download: i.name }).click(); }
    catch { toast('Dibuka di tab baru. Tekan lama videonya untuk menyimpan.'); open(i.url, '_blank', 'noopener'); }
    a.textContent = t; delete a.dataset.busy;
  }
  if (auto) go();
  return () => { dead = true; if (last) URL.revokeObjectURL(last); };
}
