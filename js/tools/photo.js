import { h, dropzone, output, run, field, select, baseName, toast } from '../ui.js';
import * as L from '../libs.js';
import { call, pdfBlob } from '../engine.js';
import { loadPhoto, cutout, cutoutStop, colorKey, canvas, pixels } from '../photo.js';
const ACC = '.jpg,.jpeg,.png,.webp,.avif,.bmp';
export default (root, tool) => ({ 'hapus-latar': latar, 'pas-foto': pasFoto, 'upscale-foto': upscaler })[tool.id](root);

function one(root, onfile) { // satu foto
  const drop = dropzone({ accept: ACC, label: 'Pilih foto', onfiles: ([f]) => { drop.classList.add('small'); drop.querySelector('b').textContent = 'Ganti foto · ' + f.name; onfile(f); } });
  root.append(drop); return drop;
}
const BG = [['', 'Transparan'], ['#ffffff', 'Putih'], ['#db1514', 'Merah'], ['#0b5ed7', 'Biru'], ['x', 'Warna lain']];
function latar(root) {
  const out = output(), view = h('div', { class: 'preview check', hidden: true }), mode = select([['ai', 'Foto (orang, barang, hewan)'], ['polos', 'Logo atau tanda tangan']]), tol = h('input', { type: 'range', min: 5, max: 120, value: 40 }), bg = select(BG), col = h('input', { type: 'color', value: '#22aa88', 'aria-label': 'Warna latar' });
  let file, photo, cut, seq = 0; const tf = field('Kepekaan', tol), panel = h('div', { class: 'panel', hidden: true }, h('div', { class: 'row' }, field('Jenis gambar', mode), field('Latar baru', bg), tf, col));
  const save = h('button', { class: 'pri', onclick: () => run(save, out, async () => { const c = canvas(photo.width, photo.height); paint(c); const v = value(); out.done(await L.toBlob(c, v ? 'image/jpeg' : 'image/png', .94), baseName(file.name) + (v ? '-latar.jpg' : '-transparan.png')); }) }, 'Simpan gambar'), bar = h('div', { class: 'row end', hidden: true }, save);
  const value = () => bg.value === 'x' ? col.value : bg.value;
  function paint(c) { const x = c.getContext('2d'), v = value(); x.clearRect(0, 0, c.width, c.height); if (v) { x.fillStyle = v; x.fillRect(0, 0, c.width, c.height); } x.drawImage(cut, 0, 0, c.width, c.height); }
  function show() { col.hidden = bg.value !== 'x'; tf.hidden = mode.value !== 'polos'; if (!cut) return; const k = Math.min(1, 1000 / Math.max(photo.width, photo.height)), c = canvas(photo.width * k, photo.height * k); paint(c); view.replaceChildren(c); view.hidden = bar.hidden = false; }
  async function work() { const my = ++seq; cut = null; view.hidden = bar.hidden = true; panel.hidden = false; show(); try { out.progress('Membuka foto…'); photo ||= await loadPhoto(file, 2600); const r = mode.value === 'ai' ? await cutout(photo, t => my === seq && out.progress(t)) : colorKey(photo, +tol.value); if (my !== seq) return; cut = r; out.clear(); show(); } catch (e) { if (my === seq) out.error(e); } }
  one(root, f => { file = f; photo = null; work(); }); mode.onchange = work; tol.onchange = work; bg.onchange = () => { out.clear(); show(); }; col.oninput = show;
  root.append(panel, view, bar, out.el, h('p', { class: 'hint', style: 'margin-top:14px' }, 'Hasil terbaik didapat dari foto dengan objek yang jelas dan latar yang tidak terlalu ramai.')); show(); return () => { seq++; out.clear(); cutoutStop(); };
}

const SIZES = { '2x3': [2.15, 2.8], '3x4': [2.8, 3.8], '4x6': [3.8, 5.6] }; // ukuran cetak yang lazim di studio foto, dalam cm
function pasFoto(root) {
  const out = output(), size = select([['2x3', '2×3'], ['3x4', '3×4'], ['4x6', '4×6']], '3x4'), bg = select([['#db1514', 'Merah'], ['#0b5ed7', 'Biru'], ['#ffffff', 'Putih'], ['x', 'Warna lain'], ['', 'Latar asli']]), col = h('input', { type: 'color', value: '#888888', 'aria-label': 'Warna latar' }), zoom = h('input', { type: 'range', min: 100, max: 400, value: 100 }), paper = select([['4r', 'Kertas foto 4R'], ['a4', 'Kertas A4 (PDF)'], ['one', 'Satu foto saja (JPG)']]);
  const cv = h('canvas', { class: 'crop', 'aria-label': 'Pratinjau, geser untuk mengatur posisi' }), panel = h('div', { class: 'panel', hidden: true }); let file, photo, cut, box, px = 0, py = 0, seq = 0;
  const save = h('button', { class: 'pri', onclick: () => run(save, out, make) }, 'Buat pas foto');
  panel.append(h('div', { class: 'split' }, h('div', {}, cv, h('p', { class: 'hint', style: 'text-align:center;margin-top:6px' }, 'Geser foto untuk mengatur posisi')), h('div', { class: 'stack' }, field('Ukuran', size), field('Latar', h('div', { class: 'join' }, bg, col)), field('Perbesar', zoom), field('Cetak di', paper), save)));
  const ratio = () => SIZES[size.value][0] / SIZES[size.value][1];
  function draw(c = cv, W = 330) {
    if (!photo) return; const H = W / ratio(); c.width = Math.round(W); c.height = Math.round(H); const x = c.getContext('2d'), src = bg.value ? cut || photo : photo; x.imageSmoothingQuality = 'high'; x.fillStyle = bg.value === 'x' ? col.value : bg.value || '#fff'; x.fillRect(0, 0, c.width, c.height);
    const fit = Math.max(c.width / photo.width, c.height / photo.height), s = fit * zoom.value / 100, w = photo.width * s, ht = photo.height * s; px = Math.max(c.width / w / 2, Math.min(1 - c.width / w / 2, px)); py = Math.max(c.height / ht / 2, Math.min(1 - c.height / ht / 2, py)); x.drawImage(src, c.width / 2 - px * w, c.height / 2 - py * ht, w, ht);
  }
  function auto() { // kepala di bagian atas, badan di tengah
    const fit = Math.max(1 / photo.width, 1 / ratio() / photo.height); if (!box) { px = py = .5; zoom.value = 100; return; }
    const want = Math.min(box.h, box.shoulder * 1.15) / .92, z = Math.max(1, (1 / ratio()) / (want * fit)); zoom.value = Math.min(400, z * 100); const H = (1 / ratio()) / (fit * zoom.value / 100); px = box.cx / photo.width; py = (box.y - H * .1 + H / 2) / photo.height;
  }
  async function open() {
    const my = ++seq; panel.hidden = true; cut = box = null;
    try {
      out.progress('Membuka foto…'); photo = await loadPhoto(file, 2400); const r = await cutout(photo, t => my === seq && out.progress(t)); if (my !== seq) return; cut = r;
      const k = 200 / Math.max(photo.width, photo.height), s = canvas(photo.width * k, photo.height * k); s.getContext('2d').drawImage(cut, 0, 0, s.width, s.height); const { data } = pixels(s), rows = []; let y0 = -1, y1 = 0;
      for (let y = 0; y < s.height; y++) { let a = -1, b = 0; for (let x = 0; x < s.width; x++) if (data[(y * s.width + x) * 4 + 3] > 140) { if (a < 0) a = x; b = x; } rows.push([a, b]); if (b - a > s.width * .03 && a >= 0) { if (y0 < 0) y0 = y; y1 = y; } }
      if (y0 >= 0 && y1 - y0 > s.height * .2) { // perkirakan lebar kepala dari bagian atas siluet
        const head = rows.slice(y0, y0 + Math.max(4, Math.round((y1 - y0) * .22))).filter(r => r[0] >= 0), w = Math.max(...head.map(r => r[1] - r[0])), cx = head.reduce((n, r) => n + (r[0] + r[1]) / 2, 0) / head.length; box = { y: y0 / k, h: (y1 - y0) / k, cx: cx / k, shoulder: w / k * 2.5 };
      }
      out.clear(); panel.hidden = false; auto(); draw(); if (!box) toast('Wajah tidak terdeteksi, atur posisinya manual.');
    } catch (e) { if (my === seq) out.error(e); }
  }
  one(root, f => { file = f; open(); }); size.onchange = () => { out.clear(); auto(); draw(); }; for (const e of [bg, col, zoom, paper]) e.oninput = () => { out.clear(); col.hidden = bg.value !== 'x'; draw(); }; col.hidden = true;
  let drag; cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); drag = [e.clientX, e.clientY, px, py]; }; cv.onpointermove = e => { if (!drag) return; const k = cv.width / cv.getBoundingClientRect().width, s = Math.max(cv.width / photo.width, cv.height / photo.height) * zoom.value / 100; px = drag[2] - (e.clientX - drag[0]) * k / (photo.width * s); py = drag[3] - (e.clientY - drag[1]) * k / (photo.height * s); draw(); }; cv.onpointerup = cv.onpointercancel = () => { drag = null; out.clear(); };
  async function make() {
    const [w, ht] = SIZES[size.value], D = 300 / 2.54, one = canvas(1, 1); draw(one, w * D); const name = baseName(file.name) + '-' + size.value; if (paper.value === 'one') return out.done(await L.toBlob(one, 'image/jpeg', .95), name + '.jpg', '300 dpi');
    let [pw, ph] = paper.value === '4r' ? [15.2, 10.2] : [21, 29.7]; const g = .2, m = paper.value === '4r' ? .35 : .8, fit = (a, b) => [Math.floor((a - 2 * m + g) / (w + g)), Math.floor((b - 2 * m + g) / (ht + g))]; if (paper.value === '4r') { const A = fit(pw, ph), B = fit(ph, pw); if (B[0] * B[1] > A[0] * A[1]) [pw, ph] = [ph, pw]; }
    const [nx, ny0] = fit(pw, ph), ny = paper.value === 'a4' ? Math.min(ny0, 3) : ny0, c = canvas(pw * D, ph * D), x = c.getContext('2d'), ox = (pw - nx * w - (nx - 1) * g) / 2, oy = paper.value === 'a4' ? m : (ph - ny * ht - (ny - 1) * g) / 2; x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.strokeStyle = '#bbb'; x.lineWidth = 1;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const X = Math.round((ox + i * (w + g)) * D), Y = Math.round((oy + j * (ht + g)) * D); x.drawImage(one, X, Y); x.strokeRect(X - .5, Y - .5, one.width + 1, one.height + 1); }
    const note = `${nx * ny} foto ${size.value.replace('x', '×')} · cetak pada ukuran 100%`; if (paper.value === '4r') return out.done(await L.toBlob(c, 'image/jpeg', .95), name + '-4R.jpg', note);
    const P = [595.28, 841.89]; out.done(pdfBlob(await call('images_to_pdf', [{ pw: P[0], ph: P[1], x: 0, y: 0, w: P[0], h: P[1] }], [await L.toBytes(c, 'image/jpeg', .95)])), name + '-A4.pdf', note);
  }
  root.append(panel, out.el, h('p', { class: 'hint', style: 'margin-top:14px' }, 'Pakai foto menghadap depan dengan cahaya merata. Cek dulu aturan warna latar dari instansi yang meminta.')); return () => { seq++; out.clear(); cutoutStop(); };
}

function upscaler(root) {
  const out = output(), fac = select([['2', '2× lebih besar'], ['4', '4× lebih besar']]), mode = select([['cepat', 'Cepat'], ['detail', 'Detail (jauh lebih lama)']]), info = h('p', { class: 'hint', style: 'margin-top:10px' }), cmp = h('div'); let file, photo, dead = false, seq = 0, stopAI = () => {};
  // Beban AI sebanding dengan jumlah piksel yang dibaca, bukan ukuran hasilnya.
  const plan = () => { const F = +fac.value, A = photo.width * photo.height, fast = mode.value === 'cepat', out = Math.min(1, Math.sqrt(16e6 / (A * F * F))), W2 = Math.round(photo.width * F * out), k = Math.min(1, W2 / photo.width, fast ? Math.max(.6, Math.sqrt(.45e6 / A)) : 1, Math.sqrt((fast ? 1.2e6 : 2.5e6) / A)); return { W2, H2: Math.round(photo.height * W2 / photo.width), k, capped: out < 1 }; };
  const stop = h('button', { hidden: true, onclick: () => { seq++; stopAI(); out.clear(); btn.disabled = false; stop.hidden = true; } }, 'Batalkan');
  const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
    const my = ++seq; cmp.replaceChildren(); stop.hidden = false; const { upscale, upscaleStop } = await import('../upscale.js'); stopAI = upscaleStop; const { W2, k } = plan(), src = canvas(photo.width * k, photo.height * k), x = src.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, src.width, src.height); x.imageSmoothingQuality = 'high'; x.drawImage(photo, 0, 0, src.width, src.height);
    let r; try { r = await upscale(src, W2, (t, p) => my === seq && out.progress(t, p), () => dead || my !== seq); } catch (e) { if (my !== seq) return; throw e; } finally { if (my === seq) stop.hidden = true; } if (!r || my !== seq) return;
    out.done(await L.toBlob(r, 'image/jpeg', .94), `${baseName(file.name)}-${fac.value}x.jpg`, `${r.width} × ${r.height} piksel`); compare(photo, r, r.width / photo.width);
  }) }, 'Tingkatkan foto');
  function compare(a, b, F) { const S = Math.min(260, a.width, a.height), sx = (a.width - S) / 2, sy = (a.height - S) / 3, mk = (im, k, t) => { const c = canvas(S * 2, S * 2), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(im, sx * k, sy * k, S * k, S * k, 0, 0, S * 2, S * 2); return h('figure', {}, c, h('figcaption', { class: 'hint' }, t)); }; cmp.replaceChildren(h('div', { class: 'compare' }, mk(a, 1, 'Sebelum'), mk(b, F, 'Sesudah'))); }
  const panel = h('div', { class: 'panel', hidden: true }, h('div', { class: 'row' }, field('Ukuran hasil', fac), field('Mode', mode)), info, h('div', { class: 'row end' }, btn, stop)); const tell = () => { if (!photo) return; const p = plan(); info.textContent = `${photo.width} × ${photo.height} jadi ${p.W2} × ${p.H2} piksel.` + (p.capped ? ' Dibatasi 16 megapiksel supaya HP kuat.' : '') + (photo.width * photo.height > 4e6 ? ' Foto ini sudah besar, jadi hasilnya mungkin tidak terlihat jauh berbeda.' : ''); };
  one(root, async f => { file = f; seq++; out.clear(); cmp.replaceChildren(); try { photo = await loadPhoto(f, 4000); panel.hidden = false; tell(); } catch (e) { panel.hidden = true; out.error(e); } }); fac.onchange = mode.onchange = () => { out.clear(); tell(); };
  root.append(panel, out.el, cmp, h('p', { class: 'hint', style: 'margin-top:14px' }, 'AI menebak detail yang hilang, jadi hasilnya bisa sedikit berbeda dari aslinya, terutama wajah dan tulisan kecil.')); return () => { dead = true; out.clear(); stopAI(); };
}
