import { h, toast } from './ui.js';
import { detect, pending } from './tools/downloader.js';
// Tambah tool baru: tambahkan satu entri di sini, lalu modulnya di js/tools/.
const T = (id, name, desc, icon, mod, group) => ({ id, name, desc, icon, mod, group });
const MENUS = [
  { id: 'downloader', name: 'Downloader', desc: 'Tempel tautan, simpan videonya.', tools: [
    T('youtube', 'YouTube', 'Video, Shorts, atau audio', 'play', 'downloader'),
    T('tiktok', 'TikTok', 'Video, foto, atau audio', 'note', 'downloader'),
    T('instagram', 'Instagram', 'Reels dan video postingan', 'cam', 'downloader'),
    T('facebook', 'Facebook', 'Video dan Reels publik', 'chat', 'downloader')] },
  { id: 'dokumen', name: 'Dokumen', desc: 'Ubah format dan edit PDF, semuanya di perangkatmu.', tools: [
    T('pdf-ke-word', 'PDF ke Word', 'Jadi .docx yang bisa diedit', 'doc', 'convert', 'Dari PDF'),
    T('pdf-ke-excel', 'PDF ke Excel', 'Ambil tabel jadi .xlsx', 'grid', 'convert', 'Dari PDF'),
    T('pdf-ke-teks', 'PDF ke teks', 'Ambil tulisannya jadi .txt', 'text', 'convert', 'Dari PDF'),
    T('pdf-ke-jpg', 'PDF ke JPG', 'Tiap halaman jadi foto', 'img', 'convert', 'Dari PDF'),
    T('pdf-ke-png', 'PDF ke PNG', 'Tiap halaman, gambar tajam', 'img', 'convert', 'Dari PDF'),
    T('word-ke-pdf', 'Word ke PDF', 'Dari .docx', 'doc', 'convert', 'Jadi PDF'),
    T('excel-ke-pdf', 'Excel ke PDF', 'Dari .xlsx atau .csv', 'grid', 'convert', 'Jadi PDF'),
    T('jpg-ke-pdf', 'JPG ke PDF', 'Gabungkan foto jadi PDF', 'img', 'convert', 'Jadi PDF'),
    T('png-ke-pdf', 'PNG ke PDF', 'Gabungkan gambar jadi PDF', 'img', 'convert', 'Jadi PDF'),
    T('edit-pdf', 'Edit PDF', 'Ubah teks, sensor, tanda tangan', 'pen', 'editor', 'Olah PDF'),
    T('ocr-pdf', 'OCR PDF scan', 'Hasil scan jadi bisa dicari dan disalin', 'scan', 'convert', 'Olah PDF'),
    T('gabung-pdf', 'Gabung PDF', 'Beberapa PDF jadi satu', 'merge', 'pages', 'Olah PDF'),
    T('hapus-halaman', 'Hapus halaman', 'Buang halaman yang dipilih', 'trash', 'pages', 'Olah PDF'),
    T('atur-halaman', 'Atur halaman', 'Urutkan dan putar halaman', 'sort', 'pages', 'Olah PDF'),
    T('pisah-pdf', 'Pisah PDF', 'Ambil atau pecah halaman', 'split', 'pages', 'Olah PDF'),
    T('kompres-pdf', 'Kompres PDF', 'Perkecil ukuran file', 'zip', 'pages', 'Olah PDF'),
    T('nomor-halaman', 'Nomor halaman', 'Tambahkan nomor otomatis', 'num', 'pages', 'Olah PDF'),
    T('watermark-pdf', 'Watermark', 'Cap teks di tiap halaman', 'stamp', 'pages', 'Olah PDF'),
    T('kunci-pdf', 'Kunci PDF', 'Pasang kata sandi', 'lock', 'pages', 'Olah PDF'),
    T('buka-kunci', 'Buka kunci PDF', 'Lepas kata sandi yang kamu tahu', 'unlock', 'pages', 'Olah PDF')] },
  { id: 'gambar', name: 'Gambar', desc: 'Kecilkan, ubah format, dan buat kode QR.', tools: [
    T('kompres-gambar', 'Kompres gambar', 'Perkecil foto sekaligus banyak', 'zip', 'image'),
    T('ubah-gambar', 'Ubah format gambar', 'JPG, PNG, WebP', 'img', 'image'),
    T('kode-qr', 'Buat kode QR', 'Dari tautan atau teks', 'qr', 'image')] }
];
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
  stamp: '<path d="M9.500 13c.5-3-1.500-4-1.500-6a4 4 0 0 1 8 0c0 2-2 3-1.500 6H19v4H5v-4zM5 21h14"/>'
};
const icon = n => { const t = document.createElement('template'); t.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">${I[n]}</svg>`; return t.content.firstChild; };

const main = document.getElementById('main'), nav = document.getElementById('nav');
const grid = (m, list) => h('ul', { class: 'tools' }, list.map(t => h('li', {}, h('a', { href: `#/${m.id}/${t.id}` }, icon(t.icon), h('span', {}, h('b', {}, t.name), h('small', {}, t.desc))))));
const groups = m => [...new Set(m.tools.map(t => t.group))].map(g => [g, m.tools.filter(t => t.group === g)]);
const section = (m, H = 'h2') => h('section', { class: 'sec' }, h('div', { class: 'sechead' }, h(H, {}, m.name), h('p', {}, m.desc)),
  h('div', {}, groups(m).map(([g, l]) => [g && h('h3', {}, g), grid(m, l)])));
const side = (m, cur) => h('aside', { class: 'side', 'aria-label': 'Tool lain di ' + m.name }, groups(m).map(([g, l]) => [h('h2', {}, g || m.name), l.map(t => h('a', { href: `#/${m.id}/${t.id}`, 'aria-current': t === cur && 'page' }, icon(t.icon), t.name))]));
function hero() {
  const inp = h('input', { type: 'url', inputmode: 'url', placeholder: 'Tempel tautan video', 'aria-label': 'Tautan video', autocomplete: 'off' });
  return h('section', { class: 'hero' }, h('h1', {}, 'Unduh video dan bereskan dokumen di satu tempat'),
    h('p', {}, 'Gratis dan tanpa akun. PDF dan gambarmu diproses di perangkat ini, tidak diunggah.'),
    h('form', { class: 'join', novalidate: true, onsubmit: e => { e.preventDefault(); const d = detect(inp.value); if (!d?.site) return toast('Tempel tautan YouTube, TikTok, Instagram, atau Facebook.'); pending.url = d.url; location.hash = '#/downloader/' + d.site; } }, inp, h('button', { class: 'pri' }, 'Unduh')));
}
let cleanup, seq = 0;
async function route(first) {
  const my = ++seq;
  const [mid, tid] = location.hash.replace(/^#\/?/, '').split('/');
  const menu = MENUS.find(m => m.id === mid), tool = menu?.tools.find(t => t.id === tid);
  cleanup?.(); cleanup = null;
  nav.replaceChildren(...MENUS.map(m => h('a', { href: '#/' + m.id, 'aria-current': m === menu && 'page' }, m.name)));
  document.title = (tool ? tool.name + ' · ' : menu ? menu.name + ' · ' : '') + 'Randomized Tools';
  if (!menu) main.replaceChildren(hero(), ...MENUS.map(m => section(m)));
  else if (!tool) main.replaceChildren(section(menu, 'h1'));
  else {
    const body = h('div');
    main.replaceChildren(h('div', { class: 'work' }, side(menu, tool), h('div', { class: 'body' }, h('a', { class: 'back', href: '#/' + menu.id }, '← ' + menu.name), h('h1', {}, tool.name), h('p', { class: 'sub' }, tool.desc), body)));
    try {
      const m = await import(`./tools/${tool.mod}.js`);
      if (my !== seq) return;
      cleanup = m.default(body, tool, menu);
    } catch (e) { console.error(e); body.append(h('p', { class: 'err' }, 'Tool gagal dimuat. Periksa koneksi lalu muat ulang halaman.')); }
  }
  if (first !== true) { scrollTo(0, 0); main.focus({ preventScroll: true }); }
}
addEventListener('hashchange', route);
route(true);
