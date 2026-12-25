import { h, dropzone, output, run, field, select, fileList, baseName, fmtSize, UserError } from '../ui.js';
import * as L from '../libs.js';
import { call } from '../engine.js';
export default (root, tool) => tool.id === 'kode-qr' ? qr(root) : image(root, tool);

function image(root, tool) {
  const small = tool.id === 'kompres-gambar', files = [], out = output(), list = fileList(files, sync);
  const fmt = select(small ? [['jpeg', 'JPG'], ['webp', 'WebP (lebih kecil)']] : [['jpeg', 'JPG'], ['png', 'PNG'], ['webp', 'WebP']]), q = select([['0.8', 'Seimbang'], ['0.6', 'Sekecil mungkin'], ['0.92', 'Tetap tajam']], small ? '0.8' : '0.92'), max = select([['0', 'Ukuran asli'], ['1920', 'Maks. 1920 px'], ['1280', 'Maks. 1280 px'], ['800', 'Maks. 800 px']]), kb = h('input', { type: 'number', min: 5, inputmode: 'numeric', placeholder: 'Bebas' });
  const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
    const res = []; let before = 0, after = 0; const type = 'image/' + fmt.value, ext = fmt.value === 'jpeg' ? 'jpg' : fmt.value;
    for (const [i, f] of files.entries()) {
      out.progress(`Gambar ${i + 1} dari ${files.length}`, i / files.length);
      const url = URL.createObjectURL(f), im = new Image(); im.src = url;
      try { await im.decode(); } catch { throw new UserError(`"${f.name}" tidak bisa dibaca sebagai gambar.`); } finally { URL.revokeObjectURL(url); }
      const W = im.naturalWidth || 1000, H = im.naturalHeight || 1000, k = Math.min(1, +max.value ? max.value / Math.max(W, H) : 1, Math.sqrt(4e7 / (W * H))), c = document.createElement('canvas');
      c.width = Math.max(1, Math.round(W * k)); c.height = Math.max(1, Math.round(H * k)); const x = c.getContext('2d'); if (ext === 'jpg') { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height);
      const b = small && +kb.value ? await under(c, type, kb.value * 1024) : await L.toBlob(c, type, +q.value); L.freeCanvas(c); if (b.type !== type) throw new UserError('Browser ini belum bisa membuat ' + ext.toUpperCase() + '. Pilih format lain.');
      before += f.size; after += b.size; res.push([baseName(f.name), b]);
    }
    const over = small && +kb.value && res.some(r => r[1].size > kb.value * 1024), note = over ? `belum bisa di bawah ${kb.value} KB, ini yang terkecil` : small ? (after < before ? `turun ${Math.round((1 - after / before) * 100)}% dari ${fmtSize(before)}` : 'gambar ini sudah ringkas, file aslinya lebih kecil') : files.length > 1 ? files.length + ' gambar' : '';
    if (res.length === 1) return out.done(res[0][1], `${res[0][0]}${small ? '-kecil' : ''}.${ext}`, note);
    const zip = new (await L.zipLib())(), used = {}; for (const [n, b] of res) { const c = used[n] = (used[n] || 0) + 1; zip.file(`${n}${c > 1 ? '-' + c : ''}.${ext}`, b); }
    out.done(await zip.generateAsync({ type: 'blob', compression: 'STORE' }), 'gambar.zip', note);
  }) }, small ? 'Kompres' : 'Ubah sekarang');
  const qf = field('Kualitas', q); kb.oninput = () => { qf.hidden = +kb.value > 0; }; fmt.onchange = () => { qf.hidden = fmt.value === 'png'; };
  const drop = dropzone({ accept: '.jpg,.jpeg,.png,.webp,.gif,.bmp,.avif,.svg', multiple: true, label: 'Pilih gambar', onfiles: fs => { files.push(...fs); list.draw(); sync(); } });
  const panel = h('div', { class: 'panel' }, h('div', { class: 'row' }, field('Format hasil', fmt), qf, field('Dimensi', max), small && field('Ukuran maksimal (KB)', kb)), h('div', { class: 'row end' }, btn));
  function sync() { panel.hidden = !files.length; drop.classList.toggle('small', !!files.length); out.clear(); }
  root.append(drop, list.el, panel, out.el); sync(); return () => out.clear();
}

// Cari kualitas tertinggi yang masih di bawah batas; bila tetap kebesaran, kecilkan dimensinya.
async function under(c, type, max) {
  let best = null; for (let k = 1; k > .15; k *= .8) {
    let src = c; if (k < 1) { src = document.createElement('canvas'); src.width = Math.max(1, c.width * k); src.height = Math.max(1, c.height * k); const x = src.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, src.width, src.height); }
    let lo = .4, hi = .95, ok = null; const low = await L.toBlob(src, type, lo); if (!best || low.size < best.size) best = low; if (low.size > max) continue;
    ok = low; for (let i = 0; i < 6; i++) { const m = (lo + hi) / 2, b = await L.toBlob(src, type, m); if (b.size <= max) { ok = b; lo = m; } else hi = m; } return ok;
  } return best;
}

function qr(root) {
  const text = h('textarea', { rows: 3, placeholder: 'Tautan, teks, atau nomor' }), col = h('input', { type: 'color', value: '#111111' }), out = output(), view = h('div', { class: 'qr' });
  const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
    if (!text.value.trim()) throw new UserError('Isi teks atau tautannya dulu.');
    const m = await call('qr', text.value.trim()), n = Math.sqrt(m.length), k = Math.ceil(1000 / (n + 8)), c = h('canvas', { width: (n + 8) * k, height: (n + 8) * k, role: 'img', 'aria-label': 'Kode QR' }), x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.fillStyle = col.value; m.forEach((v, i) => v && x.fillRect((i % n + 4) * k, (Math.floor(i / n) + 4) * k, k, k));
    out.done(await L.toBlob(c), 'kode-qr.png'); view.replaceChildren(c);
  }) }, 'Buat kode QR');
  root.append(h('div', { class: 'panel' }, field('Isi kode QR', text), h('div', { class: 'row end' }, col, btn)), view, out.el, h('p', { class: 'hint', style: 'margin-top:14px' }, 'Pakai warna gelap supaya mudah dipindai.'));
  return () => out.clear();
}
