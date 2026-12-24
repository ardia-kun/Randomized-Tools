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
  const url = h('input', { type: 'url', value: store.get('rt-server') || 'http://127.0.0.1:8787', autocomplete: 'off' }), key = h('input', { type: 'password', value: store.get('rt-key'), autocomplete: 'off', placeholder: 'Kosongkan bila tidak ada' }), st = h('p', { class: 'hint', 'aria-live': 'polite' });
  const persist = () => { store.set('rt-server', base()); store.set('rt-key', key.value.trim()); };
  const base = () => url.value.trim().replace(/\/+$/, '');
  const cmd = `pkg install -y python ffmpeg nodejs\npip install -U yt-dlp yt-dlp-ejs\ncurl -O ${new URL('server/server.py', document.baseURI).href}\npython server.py`;
  const server = h('details', { class: 'panel' }, h('summary', {}, 'Server pengunduh'),
    h('p', { style: 'margin-top:8px' }, tool.id === 'tiktok' ? 'TikTok bisa langsung dipakai. Server ini hanya cadangan bila layanan TikTok sedang gagal.' : `GitHub Pages hanya menyajikan halaman, dan ${tool.name} memblokir unduhan langsung dari browser. Karena itu dibutuhkan server kecil di HP atau komputermu.`),
    h('ol', {}, h('li', {}, 'Di Android, pasang Termux. Di komputer, siapkan Python, FFmpeg, dan Node.js.'), h('li', {}, 'Jalankan perintah ini (tanpa baris pertama kalau di komputer):', h('pre', {}, cmd), h('button', { type: 'button', onclick: () => navigator.clipboard?.writeText(cmd).then(() => toast('Perintah disalin'), () => toast('Gagal menyalin')) }, 'Salin perintah')), h('li', {}, 'Biarkan Termux terbuka, lalu tekan Cek server. Izinkan akses jaringan lokal kalau browser bertanya.')),
    h('div', { class: 'row' }, field('Alamat server', url), field('Kunci akses', key)), h('div', { class: 'row end' }, h('button', { type: 'button', onclick: async () => { persist(); st.textContent = 'Mengecek…'; try { const i = await info(); st.textContent = i.randomized ? `Terhubung. yt-dlp ${i.randomized.ytdlp}${i.randomized.ffmpeg ? '' : ' · FFmpeg belum ada, jadi MP3 tidak tersedia'}` : i.cobalt ? 'Terhubung ke server cobalt.' : 'Alamat ini bukan server pengunduh.'; } catch (e) { st.textContent = e.message; } } }, 'Cek server'), st),
    h('p', { class: 'hint', style: 'margin-top:12px' }, 'Alamat server cobalt milikmu sendiri juga bisa dipakai di sini.'));
  inp.addEventListener('input', () => { const d = detect(inp.value); if (d?.site && d.site !== tool.id) { pending.url = d.url; location.hash = `#/downloader/${d.site}`; } });
  root.append(h('div', { class: 'seg' }, menu.tools.map(t => h('a', { href: `#/downloader/${t.id}`, 'aria-current': t === tool && 'page' }, t.name))), form, res, server, h('p', { class: 'hint', style: 'margin-top:14px' }, (tool.id === 'tiktok' ? 'Tautan TikTok dikirim ke layanan pihak ketiga tikwm.com untuk diproses. ' : '') + 'Unduh hanya video milikmu sendiri atau yang memang kamu punya izinnya.'));

  async function req(path, opt = {}, ms = 8000) {
    if (!/^https?:\/\//.test(base())) throw new Fail('Alamat server harus diawali http:// atau https://.');
    if (location.protocol === 'https:' && /^http:/.test(base()) && !/^http:\/\/(127\.0\.0\.1|localhost|\[::1\])(:|$)/.test(base())) throw new Fail('Server di luar perangkat ini harus memakai https://.');
    let r; try { r = await fetch(base() + path, { ...opt, signal: AbortSignal.timeout(ms) }); } catch { throw new Fail('Server pengunduh tidak terjangkau di ' + base() + '. Pastikan sudah dijalankan.'); }
    try { return await r.json(); } catch { throw new Fail('Jawaban server tidak dikenali.'); }
  }
  const info = () => req('/');
  async function viaServer(link) {
    const i = await info(), body = { url: link, videoQuality: qual.value, downloadMode: mode.value, filenameStyle: 'pretty', audioFormat: 'mp3' }; let timer;
    if (i.randomized) { body.job = crypto.randomUUID(); timer = setInterval(async () => { try { const p = await req('/progress/' + body.job); if (!dead && timer && p.percent != null) prog(`Mengunduh di server… ${p.percent}%`, p.percent); } catch {} }, 1500); }
    let r; try { r = await req('/', { method: 'POST', headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...(key.value.trim() && { Authorization: 'Api-Key ' + key.value.trim() }) }, body: JSON.stringify(body) }, 1800000); } finally { clearInterval(timer); timer = null; }
    persist();
    const abs = u => new URL(u, base() + '/').href;
    if (r.status === 'tunnel' || r.status === 'redirect') return { items: [{ url: abs(r.url), name: r.filename || 'video' }] };
    if (r.status === 'picker') return { items: [...r.picker.map((p, n) => ({ url: abs(p.url), name: p.filename || `${p.type === 'photo' ? 'Foto' : 'Video'} ${n + 1}` })), ...(r.audio ? [{ url: abs(r.audio), name: 'Audio' }] : [])] };
    throw new Fail(r.error?.message || 'Server menolak tautan ini (' + (r.error?.code || 'tanpa keterangan') + ').');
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
      let r; if (tool.id === 'tiktok') { try { r = await viaTikwm(d.url); } catch (e) { if (!store.get('rt-server')) throw e; r = await viaServer(d.url); } } else r = await viaServer(d.url);
      if (!dead) show(r);
    } catch (e) { if (!dead) { console.error(e); res.replaceChildren(h('p', { class: 'err' }, e instanceof Fail ? e.message : 'Gagal mengambil video. Coba lagi.')); if (/Server pengunduh/.test(e.message)) server.open = true; } }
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
