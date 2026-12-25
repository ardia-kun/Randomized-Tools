import { h, dropzone, output, run, field, select, fileList, baseName, fmtSize, UserError } from '../ui.js';
import * as L from '../libs.js';
import { call, bytes, passwords, withFiles, pdfBlob, textPng } from '../engine.js';

export function parseRange(s, max) {
  const out = [];
  for (const part of s.split(/[,;\s]+/).filter(Boolean)) {
    const m = /^(\d+)(?:-(\d+))?$/.exec(part); if (!m) throw new UserError(`"${part}" bukan nomor halaman. Contoh yang benar: 1-3, 5`);
    const a = +m[1], b = +(m[2] || m[1]);
    if (a < 1 || b > max || a > b) throw new UserError(`Halaman ${part} tidak ada. PDF ini punya ${max} halaman.`);
    for (let i = a; i <= b; i++) if (!out.includes(i - 1)) out.push(i - 1);
  }
  if (!out.length) throw new UserError('Isi nomor halamannya dulu. Contoh: 1-3, 5');
  return out;
}
// items: [{i: indeks halaman, rot}]
const pick = (file, items) => withFiles([file], (d, p) => call('build', d, p, items.flatMap(x => [0, x.i, x.rot || 0])));
export default (root, tool) => ({ 'gabung-pdf': merge, 'hapus-halaman': arrange, 'atur-halaman': arrange, 'pisah-pdf': split, 'kompres-pdf': compress, 'nomor-halaman': stamp, 'watermark-pdf': stamp, 'kunci-pdf': lock, 'buka-kunci': unlock })[tool.id](root, tool);

function merge(root) {
  const files = [], out = output(), list = fileList(files, sync);
  const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
    const [res, total] = await withFiles(files, async (d, p) => {
      const n = await call('counts', d, p), plan = n.flatMap((c, s) => Array.from({ length: c }, (_, i) => [s, i, 0]).flat());
      return [await call('build', d, p, plan), n.reduce((a, b) => a + b, 0)];
    });
    out.done(pdfBlob(res), 'gabungan.pdf', total + ' halaman');
  }) }, 'Gabungkan');
  const drop = dropzone({ accept: '.pdf', multiple: true, label: 'Pilih beberapa PDF', onfiles: fs => { files.push(...fs); list.draw(); sync(); } });
  const bar = h('div', { class: 'row end' }, btn, h('span', { class: 'hint' }, 'Urutan di atas jadi urutan hasilnya.'));
  function sync() { drop.classList.toggle('small', files.length > 0); bar.hidden = files.length < 2; out.clear(); }
  root.append(drop, list.el, bar, out.el); sync();
  return () => out.clear();
}

// Satu file PDF: pilih, lalu tampilkan isi tool.
function single(root, build) {
  const box = h('div'); let off, doc, my = 0;
  const drop = dropzone({ accept: '.pdf', label: 'Pilih PDF', onfiles: async ([f]) => {
    const k = ++my; off?.(); off = null; doc?.close(); doc = null; box.replaceChildren(h('div', { class: 'prog ind' }, 'Membuka PDF…', h('i')));
    const out = output();
    try { const d = await L.openPdf(f); if (k !== my) return d.close(); doc = d; } catch (e) { if (k !== my) return; box.replaceChildren(out.el); return out.error(e); }
    drop.classList.add('small'); drop.querySelector('b').textContent = 'Ganti file · ' + f.name;
    box.replaceChildren(); off = build(box, f, doc, out);
  } });
  root.append(drop, box);
  return () => { my++; off?.(); doc?.close(); };
}
function thumbs(doc) { // gambar kecil dibuat saat terlihat di layar
  const cv = new Map(); let chain = Promise.resolve(), dead = false;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    chain = chain.then(async () => { if (dead) return; const n = cv.get(e.target), p = await doc.getPage(n), v = p.getViewport({ scale: 1 }); const { canvas } = await L.renderPage(p, 280 / Math.max(v.width, v.height)); e.target.width = canvas.width; e.target.height = canvas.height; e.target.getContext('2d').drawImage(canvas, 0, 0); p.cleanup(); }).catch(() => {});
  }), { rootMargin: '300px' });
  return { make(n) { const c = h('canvas', { width: 100, height: 140 }); cv.set(c, n); io.observe(c); return c; }, stop() { dead = true; io.disconnect(); } };
}

function arrange(root, tool) {
  const del = tool.id === 'hapus-halaman';
  return single(root, (box, file, doc, out) => {
    const T = thumbs(doc), items = Array.from({ length: doc.numPages }, (_, i) => ({ i, rot: 0, sel: false })), wrap = h('div', { class: 'thumbs' });
    const status = h('span', { class: 'hint' });
    const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
      const keep = items.filter(x => !x.sel); if (!keep.length) throw new UserError('Sisakan minimal satu halaman.');
      out.done(pdfBlob(await pick(file, keep)), baseName(file.name) + (del ? '-dihapus' : '-diatur') + '.pdf', keep.length + ' halaman');
    }) }, del ? 'Hapus & simpan' : 'Simpan PDF');
    for (const it of items) {
      const n = it.i + 1, cv = T.make(n), no = h('div', { class: 'no' });
      const toggle = () => { it.sel = !it.sel; sync(); };
      const mv = d => { const a = items.indexOf(it), b = a + d; if (b < 0 || b >= items.length) return; items.splice(a, 1); items.splice(b, 0, it); d < 0 ? wrap.insertBefore(it.el, items[b + 1].el) : items[b - 1].el.after(it.el); sync(); };
      it.pv = h('button', { class: 'pv', 'aria-pressed': null, 'aria-label': (del ? 'Pilih halaman ' : 'Halaman ') + n, onclick: del ? toggle : null }, cv);
      it.x = h('button', { 'aria-label': 'Hapus halaman ' + n, title: 'Hapus', onclick: toggle }, '✕');
      it.a = h('button', { 'aria-label': `Majukan halaman ${n}`, title: 'Majukan', onclick: () => mv(-1) }, '←'); it.b = h('button', { 'aria-label': `Mundurkan halaman ${n}`, title: 'Mundurkan', onclick: () => mv(1) }, '→');
      it.no = no;
      it.el = h('div', { class: 'th' }, it.pv, no, !del && h('div', { class: 'ctl' }, it.a, h('button', { 'aria-label': `Putar halaman ${n}`, title: 'Putar', onclick: () => { it.rot = (it.rot + 90) % 360; cv.style.transform = `rotate(${it.rot}deg)`; sync(); } }, '⟳'), it.x, it.b));
      wrap.append(it.el);
    }
    function sync() {
      const s = items.filter(x => x.sel).length;
      items.forEach((x, k) => { x.el.classList.toggle('sel', x.sel); x.no.textContent = x.sel ? 'Dihapus' : 'Halaman ' + (x.i + 1); x.x.textContent = x.sel ? '↺' : '✕'; x.a.disabled = !k; x.b.disabled = k === items.length - 1; });
      status.textContent = del ? (s ? `${s} dari ${items.length} halaman akan dihapus` : 'Ketuk halaman yang mau dihapus') : `${items.length - s} halaman`;
      btn.disabled = s === items.length || (del && !s); out.clear();
    }
    box.append(h('div', { class: 'edbar row' }, btn, status), out.el, wrap); sync();
    return () => { T.stop(); out.clear(); };
  });
}

function split(root) {
  return single(root, (box, file, doc, out) => {
    const n = doc.numPages, mode = select([['ambil', 'Ambil halaman tertentu'], ['tiap', 'Pecah setiap beberapa halaman']]), rng = h('input', { placeholder: 'Contoh: 1-3, 5', autocomplete: 'off' }), every = h('input', { type: 'number', min: 1, value: 1, inputmode: 'numeric' });
    const f1 = field('Halaman', rng), f2 = field('Jumlah halaman per file', every); mode.onchange = () => { f1.hidden = mode.value !== 'ambil'; f2.hidden = !f1.hidden; }; mode.onchange();
    const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
      const name = baseName(file.name);
      if (mode.value === 'ambil') { const r = parseRange(rng.value, n); return out.done(pdfBlob(await pick(file, r.map(i => ({ i })))), name + '-halaman.pdf', r.length + ' halaman'); }
      const k = Math.floor(+every.value); if (!(k >= 1)) throw new UserError('Isi jumlah halaman minimal 1.');
      const zip = new (await L.zipLib())(); let c = 0;
      for (let a = 0; a < n; a += k) { out.progress(`Halaman ${a + 1} dari ${n}`, a / n); const idx = []; for (let i = a; i < Math.min(n, a + k); i++) idx.push({ i }); zip.file(`${name}-${String(++c).padStart(3, '0')}.pdf`, await pick(file, idx)); }
      out.done(await zip.generateAsync({ type: 'blob' }), name + '-pisah.zip', c + ' file PDF');
    }) }, 'Pisahkan');
    box.append(h('div', { class: 'panel' }, h('p', { class: 'hint', style: 'margin-bottom:12px' }, `PDF ini punya ${n} halaman.`), h('div', { class: 'row' }, field('Cara', mode), f1, f2), h('div', { class: 'row end' }, btn)), out.el);
    return () => out.clear();
  });
}

function compress(root) {
  return single(root, (box, file, doc, out) => {
    const lv = select([['1600,72', 'Seimbang'], ['1100,55', 'Sekecil mungkin'], ['2400,82', 'Tetap tajam']]), kb = h('input', { type: 'number', min: 10, inputmode: 'numeric', placeholder: 'Bebas' });
    const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
      const [side, q] = lv.value.split(',').map(Number);
      out.progress('Mengecilkan gambar di dalam PDF…');
      const max = +kb.value * 1024, b = await withFiles([file], (d, p) => max ? call('compress_to', d[0], p[0], max) : call('compress', d[0], p[0], side, q));
      if (max && file.size <= max) throw new UserError(`PDF ini sudah di bawah ${kb.value} KB (${fmtSize(file.size)}), jadi bisa langsung dipakai.`);
      if (b.length >= file.size * 0.98) throw new UserError(`PDF ini sudah ringkas (${fmtSize(file.size)}). Tidak ada yang bisa dikecilkan lagi, jadi pakai file aslinya saja.`);
      out.done(pdfBlob(b), baseName(file.name) + '-kecil.pdf', `turun ${Math.round((1 - b.length / file.size) * 100)}% dari ${fmtSize(file.size)}` + (max && b.length > max ? ` · belum bisa di bawah ${kb.value} KB, ini yang terkecil` : ''));
    }) }, 'Kompres');
    const lf = field('Tingkat', lv); kb.oninput = () => { lf.hidden = +kb.value > 0; };
    box.append(h('div', { class: 'panel' }, h('div', { class: 'row' }, lf, field('Ukuran maksimal (KB)', kb)), h('p', { class: 'hint', style: 'margin-top:10px' }, 'Yang dikecilkan hanya gambar. Teks tetap tajam dan bisa diseleksi.'), h('div', { class: 'row end' }, btn)), out.el);
    return () => out.clear();
  });
}

const pass = () => h('input', { type: 'password', autocomplete: 'new-password' });
function lock(root) {
  return single(root, (box, file, doc, out) => {
    const a = pass(), b = pass(), btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
      if (!a.value) throw new UserError('Isi kata sandinya dulu.');
      if (a.value !== b.value) throw new UserError('Kedua kata sandi tidak sama.');
      out.done(pdfBlob(await withFiles([file], (d, p) => call('protect', d[0], p[0], a.value))), baseName(file.name) + '-terkunci.pdf', 'enkripsi AES-256');
    }) }, 'Kunci PDF');
    box.append(h('div', { class: 'panel' }, h('div', { class: 'row' }, field('Kata sandi', a), field('Ulangi kata sandi', b)), h('p', { class: 'note' }, 'Simpan kata sandinya baik-baik. Kalau lupa, file ini tidak bisa dibuka lagi.'), h('div', { class: 'row end' }, btn)), out.el);
    return () => out.clear();
  });
}
function unlock(root) {
  const out = output(); let file;
  const pw = h('input', { type: 'password', autocomplete: 'off' }), btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
    let r; try { r = await call('unlock', await bytes(file), pw.value); } catch (e) { if (e.message === 'PASSWORD') throw new UserError(pw.value ? 'Kata sandinya salah.' : 'PDF ini butuh kata sandi. Isi dulu di atas.'); throw e; }
    out.done(pdfBlob(r), baseName(file.name) + '-terbuka.pdf');
  }) }, 'Buka kunci');
  const panel = h('div', { class: 'panel', hidden: true }, field('Kata sandi PDF', pw), h('div', { class: 'row end' }, btn));
  const drop = dropzone({ accept: '.pdf', label: 'Pilih PDF yang terkunci', onfiles: ([f]) => { file = f; panel.hidden = false; out.clear(); drop.classList.add('small'); drop.querySelector('b').textContent = 'Ganti file · ' + f.name; pw.focus(); } });
  root.append(drop, panel, out.el, h('p', { class: 'hint', style: 'margin-top:14px' }, 'Kamu perlu tahu kata sandinya. Tool ini tidak menebak kata sandi.'));
  return () => out.clear();
}

function stamp(root, tool) {
  const wm = tool.id === 'watermark-pdf';
  return single(root, (box, file, doc, out) => {
    const text = h('input', { value: 'RAHASIA', maxlength: 80 }), op = select([['0.12', 'Samar'], ['0.25', 'Sedang'], ['0.5', 'Jelas']], '0.25'), dir = select([['45', 'Miring'], ['0', 'Mendatar']]), col = h('input', { type: 'color', value: wm ? '#b3261e' : '#222222' });
    const pos = select([['bc', 'Bawah tengah'], ['br', 'Bawah kanan'], ['bl', 'Bawah kiri'], ['tc', 'Atas tengah'], ['tr', 'Atas kanan']]), fmt = select([['n', '1'], ['h', 'Halaman 1'], ['of', '1 / ' + doc.numPages]]), start = h('input', { type: 'number', value: 1, min: 0 }), skip = h('input', { type: 'number', value: 0, min: 0, max: doc.numPages - 1 });
    const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
      if (wm && !text.value.trim()) throw new UserError('Isi teks watermark-nya dulu.');
      const n = doc.numPages, sk = Math.max(0, Math.floor(+skip.value) || 0), st = Math.floor(+start.value) || 0, t = text.value.trim(), blobs = [], plan = [];
      const label = i => { const k = st + i - sk; return fmt.value === 'n' ? '' + k : fmt.value === 'h' ? 'Halaman ' + k : `${k} / ${st + n - sk - 1}`; };
      const m = await call('measure', wm ? [t] : Array.from({ length: n }, (_, i) => label(i)), wm);
      let pic; if (wm && !m[0].ok) { pic = await textPng(t, 60, col.value, true); blobs.push(pic.data); }
      for (let i = wm ? 0 : sk; i < n; i++) {
        if (i % 20 === 0) out.progress(`Halaman ${i + 1} dari ${n}`, i / n);
        const pg = await doc.getPage(i + 1), V = pg.getViewport({ scale: 1 }), W = V.width / (pg.userUnit || 1), H = V.height / (pg.userUnit || 1);
        if (wm) {
          const a = +dir.value * Math.PI / 180, unit = pic ? pic.w / 60 : m[0].w, size = Math.min(110, (a ? Math.hypot(W, H) * 0.62 : W * 0.8) / unit), w = unit * size, up = pic ? pic.h * size / 60 : size * 0.7;
          const x = W / 2 - Math.cos(a) * w / 2 + Math.sin(a) * up / 2, y = H / 2 + Math.sin(a) * w / 2 + Math.cos(a) * up / 2;
          plan.push({ page: i, ops: [pic ? { t: 'img', i: 0, x, y, w, h: up, rot: +dir.value, op: +op.value } : { t: 'text', s: t, x, y, size, bold: true, rot: +dir.value, color: col.value, op: +op.value }] });
        } else {
          const w = m[i].w * 10.5, p = pos.value;
          plan.push({ page: i, ops: [{ t: 'text', s: label(i), x: p[1] === 'c' ? (W - w) / 2 : p[1] === 'r' ? W - 40 - w : 40, y: p[0] === 'b' ? H - 24 : 32, size: 10.5, color: col.value }] });
        }
      }
      out.done(pdfBlob(await call('overlay', await bytes(file), passwords.get(file) || '', plan, blobs)), baseName(file.name) + (wm ? '-watermark.pdf' : '-bernomor.pdf'), n + ' halaman');
    }) }, wm ? 'Tambahkan watermark' : 'Tambahkan nomor');
    box.append(h('div', { class: 'panel' }, h('div', { class: 'row' }, wm ? [field('Teks', text), field('Kejelasan', op), field('Arah', dir)] : [field('Posisi', pos), field('Bentuk', fmt), field('Mulai dari angka', start), field('Lewati halaman awal', skip)], field('Warna', col)), h('div', { class: 'row end' }, btn)), out.el);
    return () => out.clear();
  });
}
export { single };
