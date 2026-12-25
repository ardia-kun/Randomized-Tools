import { h, toast, handoff } from './ui.js';
import { rest } from './engine.js';
import { detect, pending } from './tools/downloader.js';
// Tambah tool baru: tambahkan satu entri di sini, lalu modulnya di js/tools/.
// ext: jenis file yang diterima, kw: kata kunci tambahan untuk pencarian.
const T = (id, name, desc, icon, mod, group, ext = '', kw = '') => ({ id, name, desc, icon, mod, group, ext: ext.split(' ').filter(Boolean), kw });
const PDF = 'pdf', PIC = 'jpg jpeg png webp', VID = 'mp4 mov webm mkv m4v';
const MENUS = [
  { id: 'dokumen', name: 'Dokumen', desc: 'Ubah format, edit, dan rapikan PDF.', tools: [
    T('scan-dokumen', 'Scan dokumen', 'Foto kertas jadi PDF yang rapi', 'camera', 'scanner', 'Utama', PIC, 'kamera cam scanner foto kertas ktp'),
    T('edit-pdf', 'Edit PDF', 'Ubah teks, sensor, tanda tangan', 'pen', 'editor', 'Utama', PDF, 'ttd stabilo coret sensor redact'),
    T('isi-formulir', 'Isi formulir PDF', 'Ketik langsung di kolomnya', 'form', 'form', 'Utama', PDF, 'form formulir'),
    T('gabung-pdf', 'Gabung PDF', 'Beberapa PDF jadi satu', 'merge', 'pages', 'Utama', PDF, 'merge satukan'),
    T('kompres-pdf', 'Kompres PDF', 'Perkecil, bisa pakai batas KB', 'zip', 'pages', 'Utama', PDF, 'kecilkan ukuran kb mb'),
    T('ocr-pdf', 'OCR PDF scan', 'Hasil scan jadi bisa dicari dan disalin', 'scan', 'convert', 'Utama', PDF, 'baca tulisan gambar teks'),
    T('pdf-ke-word', 'PDF ke Word', 'Jadi .docx yang bisa diedit', 'doc', 'convert', 'Dari PDF', PDF, 'docx konversi'),
    T('pdf-ke-excel', 'PDF ke Excel', 'Ambil tabel jadi .xlsx', 'grid', 'convert', 'Dari PDF', PDF, 'xlsx tabel'),
    T('pdf-ke-teks', 'PDF ke teks', 'Ambil tulisannya jadi .txt', 'text', 'convert', 'Dari PDF', PDF, 'txt'),
    T('pdf-ke-jpg', 'PDF ke JPG', 'Tiap halaman jadi foto', 'img', 'convert', 'Dari PDF', PDF, 'jpeg gambar'),
    T('pdf-ke-png', 'PDF ke PNG', 'Tiap halaman, gambar tajam', 'img', 'convert', 'Dari PDF', PDF, 'gambar'),
    T('word-ke-pdf', 'Word ke PDF', 'Dari .docx', 'doc', 'convert', 'Jadi PDF', 'docx', 'doc'),
    T('excel-ke-pdf', 'Excel ke PDF', 'Dari .xlsx atau .csv', 'grid', 'convert', 'Jadi PDF', 'xlsx csv', 'xls'),
    T('ppt-ke-pdf', 'PowerPoint ke PDF', 'Dari .pptx', 'slide', 'convert', 'Jadi PDF', 'pptx', 'ppt presentasi slide'),
    T('jpg-ke-pdf', 'JPG ke PDF', 'Gabungkan foto jadi PDF', 'img', 'convert', 'Jadi PDF', PIC, 'jpeg gambar'),
    T('png-ke-pdf', 'PNG ke PDF', 'Gabungkan gambar jadi PDF', 'img', 'convert', 'Jadi PDF', PIC, 'gambar'),
    T('atur-halaman', 'Atur halaman', 'Urutkan dan putar halaman', 'sort', 'pages', 'Rapikan PDF', PDF, 'rotate susun pindah'),
    T('hapus-halaman', 'Hapus halaman', 'Buang halaman yang dipilih', 'trash', 'pages', 'Rapikan PDF', PDF, 'remove'),
    T('pisah-pdf', 'Pisah PDF', 'Ambil atau pecah halaman', 'split', 'pages', 'Rapikan PDF', PDF, 'split potong'),
    T('nomor-halaman', 'Nomor halaman', 'Tambahkan nomor otomatis', 'num', 'pages', 'Rapikan PDF', PDF, 'angka'),
    T('watermark-pdf', 'Watermark', 'Cap teks di tiap halaman', 'stamp', 'pages', 'Rapikan PDF', PDF, 'cap tanda air'),
    T('kunci-pdf', 'Kunci PDF', 'Pasang kata sandi', 'lock', 'pages', 'Rapikan PDF', PDF, 'password proteksi'),
    T('buka-kunci', 'Buka kunci PDF', 'Lepas kata sandi yang kamu tahu', 'unlock', 'pages', 'Rapikan PDF', PDF, 'password')] },
  { id: 'gambar', name: 'Foto', desc: 'Pertajam, ganti latar, dan kecilkan foto.', tools: [
    T('pas-foto', 'Pas foto', '2×3, 3×4, 4×6 siap cetak', 'person', 'photo', '', PIC, 'cpns ijazah latar merah biru'),
    T('hapus-latar', 'Hapus latar', 'Jadi transparan atau warna lain', 'cut', 'photo', '', PIC, 'background remove bg transparan logo'),
    T('upscale-foto', 'Upscale foto', 'Perbesar dan pertajam dengan AI', 'up', 'photo', '', PIC, 'hd jernih perbesar enhance'),
    T('kompres-gambar', 'Kompres foto', 'Perkecil, bisa pakai batas KB', 'zip', 'image', '', PIC, 'gambar kecilkan ukuran kb'),
    T('ubah-gambar', 'Ubah format gambar', 'JPG, PNG, WebP', 'img', 'image', '', PIC, 'convert konversi'),
    T('kode-qr', 'Buat kode QR', 'Dari tautan atau teks', 'qr', 'image', '', '', 'barcode qris link')] },
  { id: 'media', name: 'Video', desc: 'Potong, kecilkan, dan ambil suaranya.', tools: [
    T('potong-video', 'Potong video', 'Ambil bagian yang perlu saja', 'scissors', 'media', '', VID, 'trim cut'),
    T('kompres-video', 'Kompres video', 'Perkecil, bisa pakai batas MB', 'film', 'media', '', VID, 'whatsapp status kecilkan ukuran'),
    T('video-ke-mp3', 'Video ke MP3', 'Ambil suara dari video', 'note', 'media', '', VID + ' mp3 wav ogg m4a aac flac', 'audio lagu musik')] },
  { id: 'downloader', name: 'Downloader', desc: 'Tempel tautan, simpan videonya.', tools: [
    T('tiktok', 'TikTok', 'Video, foto, atau audio', 'note', 'downloader', '', '', 'tt unduh download'),
    T('youtube', 'YouTube', 'Video, Shorts, atau audio', 'play', 'downloader', '', '', 'yt unduh download'),
    T('instagram', 'Instagram', 'Reels dan video postingan', 'cam', 'downloader', '', '', 'ig unduh download'),
    T('facebook', 'Facebook', 'Video dan Reels publik', 'chat', 'downloader', '', '', 'fb unduh download')] }
];
const ALL = MENUS.flatMap(m => m.tools.map(t => ({ ...t, menu: m })));
const TOP = ['scan-dokumen', 'edit-pdf', 'pas-foto', 'upscale-foto', 'pdf-ke-word', 'kompres-pdf', 'tiktok', 'kompres-video'];
const I = {
  play: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
  note: '<circle cx="8" cy="17" r="3.5"/><path d="M11.5 17V4c.5 3 2.5 5 6 5"/>',
  cam: '<rect x="3" y="7" width="18" height="13" rx="3"/><path d="m8 7 2-3h4l2 3"/><circle cx="12" cy="13.5" r="3.5"/>',
  chat: '<path d="M4 4h16v13H11l-5 4v-4H4z"/><path d="m10 7.500 5 3-5 3z"/>',
  doc: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
  grid: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M10 4v16"/>',
  img: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 4-5 5 6"/>',
  pen: '<path d="M4 20l1-5L16 4l4 4L9 19z"/><path d="m13 7 4 4"/>',
  merge: '<path d="M6 3v4l6 5v9M18 3v4l-6 5"/><path d="m9 18 3 3 3-3"/>',
  split: '<path d="M12 3v7l-6 5v6M12 10l6 5v6"/><path d="m3 18 3 3 3-3M15 18l3 3 3-3"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14M10 11v6M14 11v6"/>',
  sort: '<path d="M8 4v16m0 0-4-4m4 4 4-4M16 20V4m0 0-4 4m4-4 4 4"/>',
  zip: '<path d="M4 9h5V4M20 9h-5V4M4 15h5v5M20 15h-5v5"/>',
  num: '<path d="M6 3h12v18H6z"/><path d="m11 14 1.500-1v5"/>',
  text: '<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.500-2"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2M20 14v2M14 20h2M18 18h2v2"/>',
  scan: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 9h8M8 12h8M8 15h5"/>',
  stamp: '<path d="M9.500 13c.5-3-1.500-4-1.500-6a4 4 0 0 1 8 0c0 2-2 3-1.500 6H19v4H5v-4zM5 21h14"/>',
  camera: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><circle cx="12" cy="12" r="3.5"/>',
  form: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h4"/><path d="m13 16 1.500 1.500L18 14"/>',
  slide: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8M8 12V9M12 12V7M16 12v-2"/>',
  person: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="2.700"/><path d="M8 17c.5-2.500 2-3.500 4-3.500s3.500 1 4 3.500"/>',
  cut: '<path d="M4 12a8 8 0 0 1 8-8" stroke-dasharray="2.500 2.500"/><path d="M4 12a8 8 0 0 0 8 8" stroke-dasharray="2.500 2.500"/><path d="M12 4a8 8 0 0 1 0 16z"/>',
  up: '<path d="M4 14v6h6M4 20l7-7M20 10V4h-6M20 4l-7 7"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.500h4M3 14.500h4M17 9.500h4M17 14.500h4"/>',
  scissors: '<circle cx="6" cy="6" r="2.500"/><circle cx="6" cy="18" r="2.500"/><path d="M8 7.500 20 17M8 16.500 20 7"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m20 20-4.500-4.500"/>',
  file: '<path d="M12 16V4m0 0L7.500 8.500M12 4l4.500 4.500M4 16v4h16v-4"/>'
};
const icon = n => { const t = document.createElement('template'); t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${I[n]}</svg>`; return t.content.firstChild; };

const main = document.getElementById('main'), nav = document.getElementById('nav');
const card = (t, m = t.menu) => h('li', {}, h('a', { href: `#/${m.id}/${t.id}`, 'data-c': m.id }, icon(t.icon), h('span', {}, h('b', {}, t.name), h('small', {}, t.desc))));
const grid = (list, m, cls = '') => h('ul', { class: 'tools ' + cls }, list.map(t => card(t, m)));
const groups = m => [...new Set(m.tools.map(t => t.group))].map(g => [g, m.tools.filter(t => t.group === g)]);
const section = (m, H = 'h2') => h('section', { class: 'sec' }, h('div', { class: 'sechead' }, h(H, {}, m.name), h('p', {}, m.desc)),
  h('div', {}, groups(m).map(([g, l]) => [g && h('h3', {}, g), grid(l, m)])));
const side = (m, cur) => h('aside', { class: 'side', 'aria-label': 'Tool lain di ' + m.name }, groups(m).map(([g, l]) => [h('h2', {}, g || m.name), l.map(t => h('a', { href: `#/${m.id}/${t.id}`, 'aria-current': t === cur && 'page' }, icon(t.icon), t.name))]));

const plain = s => s.toLowerCase().replace(/[×]/g, 'x').replace(/[^a-z0-9 ]+/g, ' ');
function search(q) { const w = plain(q).split(' ').filter(Boolean); return ALL.map(t => { const n = plain(t.name), all = n + ' ' + plain(t.desc + ' ' + t.kw + ' ' + t.menu.name + ' ' + t.ext.join(' ')); return w.every(x => all.includes(x)) ? [w.reduce((s, x) => s + (n.startsWith(x) ? 3 : n.includes(x) ? 2 : 1), 0), t] : null; }).filter(Boolean).sort((a, b) => b[0] - a[0]).map(x => x[1]); }

function home() {
  const rest = h('div'), found = h('div', { 'aria-live': 'polite' }), inp = h('input', { type: 'search', placeholder: 'Cari tool atau tempel link', 'aria-label': 'Cari tool atau tempel tautan video', autocomplete: 'off', enterkeyhint: 'go' });
  const link = () => { const d = detect(inp.value); if (!d) return false; if (!d.site) { toast('Tautan yang didukung: YouTube, TikTok, Instagram, dan Facebook.'); return true; } pending.url = d.url; location.hash = '#/downloader/' + d.site; return true; };
  const show = (title, list, close) => { found.replaceChildren(h('section', { class: 'found' }, h('div', { class: 'row' }, h('h2', {}, title), h('button', { onclick: close }, 'Tutup')), list.length ? grid(list) : h('p', { class: 'hint' }, 'Tidak ada tool yang cocok. Coba kata lain, misalnya "pdf" atau "foto".'))); rest.hidden = true; };
  const reset = () => { handoff.files = null; found.replaceChildren(); rest.hidden = false; };
  inp.oninput = () => { const v = inp.value.trim(); if (/^https?:\/\/\S{6}/i.test(v)) { link(); return; } if (!v) return reset(); handoff.files = null; const r = search(v); show(r.length ? `${r.length} tool ditemukan` : 'Tidak ditemukan', r, () => { inp.value = ''; reset(); }); };
  const pick = h('input', { type: 'file', multiple: true, onchange: () => { take([...pick.files]); pick.value = ''; } });
  function take(fs) { if (!fs.length) return; const ext = f => f.name.toLowerCase().split('.').pop(), list = ALL.filter(t => fs.every(f => t.ext.includes(ext(f)))); if (!list.length) return toast(`Belum ada tool untuk file .${ext(fs[0])}.`); handoff.files = fs; inp.value = ''; show(fs.length > 1 ? `Mau diapakan ${fs.length} file ini?` : `Mau diapakan "${fs[0].name}"?`, list, reset); found.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  const drop = h('label', { class: 'herodrop' }, pick, icon('file'), h('b', {}, 'Punya file? Pilih di sini'), h('small', {}, 'Nanti ditunjukkan apa saja yang bisa dilakukan'));
  drop.ondragover = e => { e.preventDefault(); drop.classList.add('over'); }; drop.ondragleave = () => drop.classList.remove('over'); drop.ondrop = e => { e.preventDefault(); drop.classList.remove('over'); take([...e.dataTransfer.files]); };
  rest.append(h('section', { class: 'sec flat' }, h('h2', {}, 'Paling sering dipakai'), grid(TOP.map(id => ALL.find(t => t.id === id)), undefined, 'top8')), ...MENUS.map(m => section(m)),
    h('section', { class: 'facts' }, [['File tetap di perangkatmu', 'Dokumen, foto, dan video diproses di browser. Tidak ada yang diunggah.'], ['Tanpa akun dan tanpa watermark', 'Buka, pakai, simpan. Tidak ada batas harian.'], ['Bisa dipakai tanpa internet', 'Pasang ke layar utama, lalu simpan semua tool untuk offline.']].map(([a, b]) => h('div', {}, h('h3', {}, a), h('p', {}, b)))));
  return [h('section', { class: 'hero' }, h('div', {}, h('h1', {}, 'Semua urusan dokumen, foto, dan video di satu tempat'), h('p', {}, `${ALL.length} tools gratis yang bekerja langsung di browser.`),
    h('form', { class: 'omni', novalidate: true, onsubmit: e => { e.preventDefault(); if (link()) return; const r = search(inp.value); if (r[0]) location.hash = `#/${r[0].menu.id}/${r[0].id}`; } }, icon('search'), inp, h('button', { class: 'pri' }, 'Buka'))), drop), found, rest];
}

let cleanup, seq = 0;
async function route(first) {
  const my = ++seq;
  const [mid, tid] = location.hash.replace(/^#\/?/, '').split('/');
  const menu = MENUS.find(m => m.id === mid), tool = menu?.tools.find(t => t.id === tid);
  if (!tool?.ext.length) handoff.files = null;
  cleanup?.(); cleanup = null; rest();
  nav.replaceChildren(...MENUS.map(m => h('a', { href: '#/' + m.id, 'aria-current': m === menu && 'page' }, m.name)));
  document.title = (tool ? tool.name + ' · ' : menu ? menu.name + ' · ' : '') + 'Randomized Tools';
  if (!menu) main.replaceChildren(...home());
  else if (!tool) main.replaceChildren(section(menu, 'h1'));
  else {
    const body = h('div'), near = menu.tools.filter(t => t !== tool && t.group === tool.group).slice(0, 4);
    main.replaceChildren(h('div', { class: 'work' }, side(menu, tool), h('div', { class: 'body' }, h('nav', { class: 'crumb', 'aria-label': 'Lokasi' }, h('a', { href: '#/' }, 'Beranda'), h('a', { href: '#/' + menu.id }, menu.name)), h('header', { class: 'toolhead', 'data-c': menu.id }, icon(tool.icon), h('div', {}, h('h1', {}, tool.name), h('p', { class: 'sub' }, tool.desc))), body, near.length > 0 && menu.id !== 'downloader' && h('section', { class: 'near' }, h('h2', {}, 'Tool lain'), grid(near, menu)))));
    try {
      const m = await import(`./tools/${tool.mod}.js`);
      if (my !== seq) return;
      cleanup = m.default(body, tool, menu);
    } catch (e) { console.error(e); body.append(h('p', { class: 'err' }, navigator.onLine === false ? 'Tool ini belum tersimpan untuk offline. Sambungkan internet dulu.' : 'Tool gagal dimuat. Periksa koneksi lalu muat ulang halaman.')); }
  }
  if (first !== true) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
}

// ---- kaki halaman ----
document.getElementById('foot').replaceChildren(...MENUS.map(m => h('div', {}, h('h2', {}, h('a', { href: '#/' + m.id }, m.name)), h('ul', {}, (m.id === 'dokumen' ? m.tools.slice(0, 8) : m.tools).map(t => h('li', {}, h('a', { href: `#/${m.id}/${t.id}` }, t.name))), m.id === 'dokumen' && h('li', {}, h('a', { href: '#/dokumen' }, `Semua ${m.tools.length} tool dokumen`))))));
document.getElementById('find').onclick = () => { const go = () => { const i = main.querySelector('.omni input'); i?.focus(); i?.scrollIntoView({ block: 'center' }); }; if (main.querySelector('.omni')) go(); else { location.hash = '#/'; setTimeout(go, 60); } };

// ---- aplikasi (PWA) ----
const offBtn = document.getElementById('offline'), instBtn = document.getElementById('install'); let ask;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); ask = e; instBtn.hidden = false; });
addEventListener('appinstalled', () => { instBtn.hidden = true; toast('Aplikasi terpasang.'); });
instBtn.onclick = async () => { ask?.prompt(); await ask?.userChoice; ask = null; instBtn.hidden = true; };
if ('serviceWorker' in navigator && (location.protocol === 'https:' || new URLSearchParams(location.search).has('sw'))) {
  navigator.serviceWorker.register('sw.js').then(() => { offBtn.hidden = false; }).catch(e => console.warn(e));
  navigator.serviceWorker.addEventListener('message', ({ data: d }) => { if (d.off == null) return; offBtn.textContent = d.off < 1 ? `Menyimpan… ${Math.round(d.off * 100)}%` : d.fail ? 'Sebagian gagal, coba lagi' : 'Tersimpan untuk offline'; offBtn.disabled = d.off < 1; });
  offBtn.onclick = async () => { offBtn.disabled = true; offBtn.textContent = 'Menyimpan… 0%'; (await navigator.serviceWorker.ready).active.postMessage('offline'); };
}
// Tautan yang dibagikan dari aplikasi lain (menu Bagikan di Android).
const sh = new URLSearchParams(location.search), shared = [sh.get('url'), sh.get('text'), sh.get('title')].filter(Boolean).join(' ');
if (shared) { const d = detect(shared); history.replaceState(null, '', location.pathname + (d?.site ? '#/downloader/' + d.site : '#/')); if (d?.site) pending.url = d.url; else toast('Tautan ini belum didukung.'); }
addEventListener('hashchange', route);
route(true);
