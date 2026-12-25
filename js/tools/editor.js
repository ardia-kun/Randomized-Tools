import { h, svgEl, run, baseName, toast, select, field } from '../ui.js';
import * as L from '../libs.js';
import { readPage, toLines } from '../layout.js';
import { call, bytes, passwords, pdfBlob, textPng } from '../engine.js';
import { single } from './pages.js';

const fam = o => o.serif ? 'Times New Roman, Tinos, Liberation Serif, Noto Serif, serif' : 'Helvetica, Arial, sans-serif';
const LH = 1.2; // jarak baris; koordinat objek memakai titik PDF dari kiri-atas
const TOOLS = [['ganti', 'Ubah teks'], ['teks', 'Tambah teks'], ['pena', 'Pena'], ['stabilo', 'Stabilo'], ['kotak', 'Kotak'], ['hapus', 'Tutup putih'], ['sensor', 'Sensor'], ['ttd', 'Tanda tangan'], ['gambar', 'Gambar']];
const HINT = { ganti: 'Ketuk baris teks yang mau diubah.', teks: 'Ketuk posisi teksnya.', pena: 'Coret langsung di halaman.', stabilo: 'Seret di atas teks.', kotak: 'Seret untuk membuat kotak.', hapus: 'Seret area yang mau ditutup.', sensor: 'Seret area rahasia. Isinya dihapus permanen saat disimpan.', pilih: 'Ketuk objek untuk memindah atau mengubahnya.' };

export default root => single(root, (box, file, doc, out) => {
  const pages = Array.from({ length: doc.numPages }, () => ({ objs: [] }));
  let cur = 0, mode = 'pilih', sel = null, W = 0, H = 0, lines = null, pageCanvas = null, seq = 0, color = '#d0021b', lw = 2;
  const undo = []; const mark = () => { undo.push([cur, structuredClone(pages[cur].objs)]); if (undo.length > 60) undo.shift(); ub.disabled = false; out.clear(); };
  const svg = svgEl('svg', { role: 'application', 'aria-label': 'Halaman PDF' }), holder = h('div'), stage = h('div', { class: 'stage' }, holder, svg), props = h('div', { class: 'props' }), hint = h('p', { class: 'hint' });
  const btns = Object.fromEntries(TOOLS.map(([id, n]) => [id, h('button', { 'aria-pressed': 'false', onclick: () => id === 'ttd' ? sign() : id === 'gambar' ? imgIn.click() : setMode(mode === id ? 'pilih' : id) }, n)]));
  const imgIn = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: async () => { const f = imgIn.files[0]; imgIn.value = ''; if (f) { const u = URL.createObjectURL(f); try { await addImg(u); } catch { toast('Gambar ini tidak bisa dibaca.'); } URL.revokeObjectURL(u); } } });
  const ub = h('button', { disabled: true, onclick: () => { const u = undo.pop(); if (!u) return; pages[u[0]].objs = u[1]; ub.disabled = !undo.length; sel = null; if (u[0] !== cur) go(u[0]); else draw(); } }, 'Urungkan');
  const prev = h('button', { class: 'ic', 'aria-label': 'Halaman sebelumnya', onclick: () => go(cur - 1) }, '←'), next = h('button', { class: 'ic', 'aria-label': 'Halaman berikutnya', onclick: () => go(cur + 1) }, '→'), num = h('span', { class: 'hint' });
  const saveBtn = h('button', { class: 'pri', onclick: () => run(saveBtn, out, save) }, 'Simpan PDF');
  box.append(h('div', { class: 'edbar' }, h('div', { class: 'edtools' }, Object.values(btns)), props, hint), stage, h('div', { class: 'row', style: 'justify-content:center' }, prev, num, next, ub, saveBtn), imgIn, out.el,
    h('p', { class: 'hint', style: 'margin-top:14px' }, 'Untuk data rahasia, pakai Sensor: halamannya disimpan sebagai gambar, jadi tulisan di baliknya benar-benar hilang. Tutup putih hanya menutupi.'));

  function setMode(m) { mode = m; if (m !== 'pilih') sel = null; for (const k in btns) btns[k].setAttribute('aria-pressed', k === m); svg.classList.toggle('draw', ['pena', 'stabilo', 'kotak', 'hapus', 'sensor'].includes(m)); draw(); }
  async function go(n) {
    if (n < 0 || n >= pages.length) return;
    cur = n; sel = null; const my = ++seq; prev.disabled = !n; next.disabled = n === pages.length - 1; num.textContent = `${n + 1} / ${pages.length}`;
    const p = await doc.getPage(n + 1), v = p.getViewport({ scale: 1 }), { canvas } = await L.renderPage(p, Math.min(3, Math.max(1.5, 820 * (devicePixelRatio || 1) / v.width))), r = await readPage(p, doc.OPS);
    if (my !== seq) return;
    W = v.width; H = v.height; lines = toLines(r.items); if (pageCanvas) L.freeCanvas(pageCanvas); pageCanvas = canvas;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); holder.replaceChildren(canvas); draw();
  }
  const measure = (() => { const x = document.createElement('canvas').getContext('2d'); return o => { x.font = `${o.bold ? 700 : 400} ${o.size}px ${fam(o)}`; const l = o.s.split('\n'); return [Math.max(8, ...l.map(t => x.measureText(t).width)), l.length * o.size * LH]; }; })();
  const bbox = o => o.t === 'text' ? [o.x, o.y, ...measure(o)] : o.t === 'path' ? (() => { const xs = o.pts.map(p => p[0]), ys = o.pts.map(p => p[1]), x = Math.min(...xs), y = Math.min(...ys); return [x, y, Math.max(...xs) - x, Math.max(...ys) - y]; })() : [o.x, o.y, o.w, o.h];
  function draw() {
    svg.replaceChildren();
    if (mode === 'ganti') for (const l of lines || []) svg.append(svgEl('rect', { x: l.x - 1, y: l.y - l.size * .85, width: l.r - l.x + 2, height: l.size * 1.12, fill: '#0b6a5b14', stroke: '#0b6a5b66', 'stroke-width': .5 }));
    for (const o of pages[cur].objs) {
      const g = svgEl('g', { class: 'ob' }); g.__o = o;
      if (o.t === 'text') { if (o.bg) g.append(svgEl('rect', { x: o.cover[0], y: o.cover[1], width: o.cover[2], height: o.cover[3], fill: o.bg })); o.s.split('\n').forEach((s, i) => { const t = svgEl('text', { x: o.x, y: o.y + o.size * (.8 + i * LH), 'font-size': o.size, fill: o.color, 'font-weight': o.bold ? 700 : 400, 'font-family': fam(o), style: 'white-space:pre;user-select:none' }); t.textContent = s; g.append(t); }); const [x, y, w, ht] = bbox(o); g.append(svgEl('rect', { x, y, width: w, height: ht, fill: 'transparent' })); }
      else if (o.t === 'path') { const d = 'M' + o.pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join('L') + (o.pts.length === 1 ? 'l.01 0' : ''), a = { d, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }; g.append(svgEl('path', { ...a, stroke: 'transparent', 'stroke-width': Math.max(18, o.lw) }), svgEl('path', { ...a, stroke: o.color, 'stroke-width': o.lw })); }
      else if (o.t === 'img') g.append(svgEl('image', { x: o.x, y: o.y, width: o.w, height: o.h, href: o.src, preserveAspectRatio: 'none' }));
      else g.append(svgEl('rect', { x: o.x, y: o.y, width: o.w, height: o.h, fill: o.fill || 'transparent', stroke: o.stroke || 'none', 'stroke-width': o.lw || 0, ...(o.multiply && { style: 'mix-blend-mode:multiply' }) }));
      svg.append(g);
    }
    if (sel) { const [x, y, w, ht] = bbox(sel), u = W / (svg.clientWidth || W); svg.append(svgEl('rect', { x: x - 3 * u, y: y - 3 * u, width: w + 6 * u, height: ht + 6 * u, fill: 'none', stroke: '#0b6a5b', 'stroke-width': 1.5 * u, 'stroke-dasharray': `${5 * u} ${4 * u}`, 'pointer-events': 'none' })); if (sel.t !== 'path') { const k = svgEl('circle', { cx: x + w + 3 * u, cy: y + ht + 3 * u, r: 10 * u, fill: '#0b6a5b', stroke: '#fff', 'stroke-width': 2 * u, class: 'ob', style: 'cursor:nwse-resize' }); k.__h = true; svg.append(k); } }
    panel();
  }
  let shown = null;
  function panel() {
    hint.textContent = sel ? 'Seret untuk memindah, tarik titik hijau untuk mengubah ukuran.' : HINT[mode];
    const key = sel || mode; if (shown === key) return; shown = key; props.replaceChildren(); props.hidden = true;
    const col = (v, f) => h('input', { type: 'color', value: v, 'aria-label': 'Warna', oninput: e => f(e.target.value) });
    if (sel) {
      props.hidden = false; const o = sel, row = h('div', { class: 'row' });
      if (o.t === 'text') {
        const ta = h('textarea', { rows: 2, 'aria-label': 'Isi teks', value: o.s, oninput: () => { o.s = ta.value; out.clear(); draw(); } }); props.append(ta);
        const step = d => () => { o.size = Math.max(4, Math.min(200, Math.round((o.size + d) * 2) / 2)); draw(); };
        const b = h('button', { class: 'ic', 'aria-label': 'Tebal', 'aria-pressed': !!o.bold + '', onclick: () => { o.bold = !o.bold; b.setAttribute('aria-pressed', o.bold); draw(); } }, 'B');
        row.append(h('button', { class: 'ic', 'aria-label': 'Kecilkan huruf', onclick: step(-1) }, 'A−'), h('button', { class: 'ic', 'aria-label': 'Besarkan huruf', onclick: step(1) }, 'A+'), b, col(o.color, v => { o.color = v; draw(); }));
        if (o.fresh) { delete o.fresh; setTimeout(() => { ta.focus({ preventScroll: true }); ta.select(); }, 30); }
      } else if (o.t === 'path') row.append(col(o.color, v => { o.color = v; draw(); })); else if (o.stroke) row.append(col(o.stroke, v => { o.stroke = v; draw(); })); else if (o.fill && !o.secret) row.append(col(o.fill, v => { o.fill = v; draw(); }));
      row.append(h('button', { class: 'bad', onclick: () => { mark(); pages[cur].objs = pages[cur].objs.filter(x => x !== o); sel = null; draw(); } }, 'Hapus'), h('button', { onclick: () => { sel = null; draw(); } }, 'Selesai')); props.append(row);
    } else if (mode === 'pena' || mode === 'kotak') { props.hidden = false; const s = select([['1', 'Tipis'], ['2', 'Sedang'], ['5', 'Tebal']], '' + lw); s.onchange = () => { lw = +s.value; }; props.append(h('div', { class: 'row' }, col(color, v => { color = v; }), field('Garis', s))); }
  }
  const pt = e => { const r = svg.getBoundingClientRect(); return [Math.max(0, Math.min(W, (e.clientX - r.left) * W / r.width)), Math.max(0, Math.min(H, (e.clientY - r.top) * H / r.height))]; };
  const hex = d => '#' + [0, 1, 2].map(i => d[i].toString(16).padStart(2, '0')).join('');
  let act = null;
  svg.addEventListener('pointerdown', e => {
    if (e.button || !lines) return; const p = pt(e), t = e.target;
    if (mode === 'pilih') {
      const o = t.parentNode?.__o; if (t.__h) act = { k: 'size', p, b: bbox(sel), o0: structuredClone(sel) }; else if (o) { sel = o; act = { k: 'move', p, o0: structuredClone(o) }; } else { sel = null; draw(); return; }
      svg.setPointerCapture(e.pointerId); draw();
    } else if (mode === 'pena') { mark(); act = { k: 'pen', o: { t: 'path', pts: [p], color, lw } }; pages[cur].objs.push(act.o); svg.setPointerCapture(e.pointerId); draw(); }
    else if (['stabilo', 'kotak', 'hapus', 'sensor'].includes(mode)) { mark(); const s = { stabilo: { fill: '#ffe34d', multiply: true }, kotak: { stroke: color, lw }, hapus: { fill: '#ffffff' }, sensor: { fill: '#000000', secret: true } }[mode]; act = { k: 'box', p, o: { t: 'rect', x: p[0], y: p[1], w: 0, h: 0, ...s } }; pages[cur].objs.push(act.o); svg.setPointerCapture(e.pointerId); }
  });
  svg.addEventListener('pointermove', e => {
    if (!act) return; const p = pt(e), dx = p[0] - act.p?.[0], dy = p[1] - act.p?.[1];
    if (act.k === 'pen') { const l = act.o.pts.at(-1); if (Math.hypot(p[0] - l[0], p[1] - l[1]) > .8) act.o.pts.push(p); }
    else if (act.k === 'box') Object.assign(act.o, { x: Math.min(p[0], act.p[0]), y: Math.min(p[1], act.p[1]), w: Math.abs(dx), h: Math.abs(dy) });
    else { if (!act.moved) { if (Math.hypot(dx, dy) < 2) return; act.moved = true; mark(); }
      const o = sel, z = act.o0;
      if (act.k === 'move') { if (o.t === 'path') o.pts = z.pts.map(q => [q[0] + dx, q[1] + dy]); else { o.x = z.x + dx; o.y = z.y + dy; } }
      else { const [, , w, ht] = act.b; if (o.t === 'text') o.size = Math.max(4, Math.min(200, z.size * Math.max(.1, (w + dx) / w))); else if (o.t === 'img') { const k = Math.max(8 / w, (w + dx) / w); o.w = w * k; o.h = ht * k; } else { o.w = Math.max(3, w + dx); o.h = Math.max(3, ht + dy); } } }
    draw();
  });
  const end = () => { if (!act) return; const a = act; act = null; if (a.k === 'box' && (a.o.w < 3 || a.o.h < 3)) { pages[cur].objs.pop(); undo.pop(); ub.disabled = !undo.length; draw(); } };
  svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  svg.addEventListener('click', e => {
    if (!lines) return; const p = pt(e);
    if (mode === 'teks') { mark(); const o = { t: 'text', s: 'Teks', x: p[0], y: Math.max(0, p[1] - 8), size: 14, color: '#111111', fresh: true }; pages[cur].objs.push(o); setMode('pilih'); sel = o; draw(); }
    else if (mode === 'ganti') {
      const l = lines.find(l => p[0] >= l.x - 4 && p[0] <= l.r + 4 && p[1] >= l.y - l.size && p[1] <= l.y + l.size * .35); if (!l) return toast('Tidak ada teks di situ. Untuk hasil scan, pakai Tutup putih lalu Tambah teks.');
      let end = null, s = ''; for (const i of l.items) { if (end != null && i.x - end > l.size * .14 && !s.endsWith(' ')) s += ' '; s += i.s; end = i.x + i.w; }
      const k = pageCanvas.width / W, cv = [l.x - 1.5, l.y - l.size * .92, l.r - l.x + 3, l.size * 1.2], x = pageCanvas.getContext('2d', { willReadFrequently: true });
      const g = x.getImageData(Math.max(0, Math.round(cv[0] * k - 2)), Math.max(0, Math.round((l.y - l.size * .4) * k)), 1, 1).data; // warna latar di kiri baris
      const area = x.getImageData(Math.round(l.x * k), Math.max(0, Math.round((l.y - l.size * .7) * k)), Math.max(1, Math.round(Math.min(l.r - l.x, 120) * k)), Math.max(1, Math.round(l.size * .7 * k))).data;
      let far = -1, ink = [17, 17, 17]; for (let i = 0; i < area.length; i += 4) { const d = Math.abs(area[i] - g[0]) + Math.abs(area[i + 1] - g[1]) + Math.abs(area[i + 2] - g[2]); if (d > far) { far = d; ink = [area[i], area[i + 1], area[i + 2]]; } }
      mark(); const o = { t: 'text', s, x: l.x, y: l.y - l.size * .8, size: Math.round(l.size * 10) / 10, color: hex(ink), bold: l.items[0].bold, serif: l.items[0].serif, bg: hex(g), cover: cv, erase: { t: 'erase', x: l.x, y: l.y, r: l.r, size: l.size }, was: s, fresh: true }; pages[cur].objs.push(o); setMode('pilih'); sel = o; draw();
    }
  });
  async function addImg(src) {
    const im = new Image(); im.src = src; await im.decode();
    const k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.max(1, im.naturalWidth * k); c.height = Math.max(1, im.naturalHeight * k); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
    const w = Math.min(W * .4, c.width), ht = w * c.height / c.width;
    mark(); const o = { t: 'img', src: c.toDataURL('image/png'), x: (W - w) / 2, y: (H - ht) / 2, w, h: ht }; pages[cur].objs.push(o); setMode('pilih'); sel = o; draw();
  }
  function sign() {
    setMode('pilih'); sel = null; draw(); shown = 'ttd'; props.hidden = false;
    const c = h('canvas', { class: 'sign', 'aria-label': 'Area tanda tangan' }); let ink = '#0b2a6b', last = null, b = null;
    props.replaceChildren(h('div', {}, c, h('div', { class: 'row' }, h('input', { type: 'color', value: ink, 'aria-label': 'Warna tinta', oninput: e => { ink = e.target.value; } }), h('button', { onclick: () => { c.width = c.width; b = null; x.scale(k, k); } }, 'Ulangi'), h('button', { onclick: () => { shown = null; panel(); } }, 'Batal'),
      h('button', { class: 'pri', onclick: async () => { if (!b) return toast('Gambar tanda tangannya dulu.'); const o = document.createElement('canvas'), m = 4 * k, w = (b[2] - b[0]) * k + 2 * m, ht = (b[3] - b[1]) * k + 2 * m; o.width = w; o.height = ht; o.getContext('2d').drawImage(c, m - b[0] * k, m - b[1] * k); shown = null; await addImg(o.toDataURL()); } }, 'Pakai'))));
    const k = 3, r = c.getBoundingClientRect(); c.width = r.width * k; c.height = r.height * k; const x = c.getContext('2d'); x.scale(k, k);
    const at = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const line = p => { x.strokeStyle = ink; x.lineWidth = 2.6; x.lineCap = x.lineJoin = 'round'; x.beginPath(); x.moveTo(...last); x.lineTo(...p); x.stroke(); b = b ? [Math.min(b[0], p[0]), Math.min(b[1], p[1]), Math.max(b[2], p[0]), Math.max(b[3], p[1])] : [...p, ...p]; last = p; };
    c.onpointerdown = e => { c.setPointerCapture(e.pointerId); last = at(e); line(last); }; c.onpointermove = e => { if (last) line(at(e)); }; c.onpointerup = c.onpointercancel = () => { last = null; };
  }
  async function save() {
    if (!pages.some(p => p.objs.length)) { out.clear(); return toast('Belum ada yang diubah.'); }
    const blobs = [], plan = [], check = [];
    for (const [page, { objs }] of pages.entries()) {
      if (!objs.length) continue; const ops = [];
      for (const o of objs) {
        if (o.t === 'text') {
          if (o.erase) { ops.push(o.erase); check.push([page, o.erase, o.was]); }
          if (o.bg) ops.push({ t: 'rect', x: o.cover[0], y: o.cover[1], w: o.cover[2], h: o.cover[3], fill: o.bg });
          const ls = o.s.split('\n'), m = await call('measure', ls, !!o.bold);
          for (const [i, s] of ls.entries()) { if (!s.trim()) continue; const y = o.y + o.size * (.8 + i * LH); if (m[i].ok) ops.push({ t: 'text', s, x: o.x, y, size: o.size, bold: !!o.bold, serif: !!o.serif, color: o.color }); else { const p = await textPng(s, o.size, o.color, o.bold, fam(o)); ops.push({ t: 'img', i: blobs.push(p.data) - 1, x: o.x, y: y + p.down, w: p.w, h: p.h }); } }
        } else if (o.t === 'img') ops.push({ t: 'img', i: blobs.push(await bytes(await fetch(o.src))) - 1, x: o.x, y: o.y + o.h, w: o.w, h: o.h });
        else ops.push(o);
      }
      plan.push({ page, ops });
    }
    let res = await call('overlay', await bytes(file), passwords.get(file) || '', plan, blobs), note = '';
    const secret = pages.flatMap((p, i) => p.objs.some(o => o.secret) ? [i] : []);
    if (secret.length || check.length) {
      const d = await L.openPdf(pdfBlob(res));
      try {
        // Pastikan tulisan lama memang sudah hilang dari file, bukan hanya tertutup.
        let left = 0; const same = t => t.replace(/\s+/g, '');
        for (const [page, e, was] of check) { if (secret.includes(page)) continue; const p = await d.getPage(page + 1), t = toLines((await readPage(p, d.OPS)).items).filter(l => Math.abs(l.y - e.y) < e.size * 0.3).map(l => l.items.map(i => i.s).join('')).join(''); if (same(t).includes(same(was)) && !pages[page].objs.some(o => o.t === 'text' && same(o.s).includes(same(was)))) left++; }
        if (left) note = `${left} teks lama tertutup, tapi masih tersimpan di dalam file`;
        if (secret.length) {
          const pics = []; for (const [k, i] of secret.entries()) { out.progress(`Menyensor halaman ${i + 1}`, k / secret.length); const { canvas } = await L.renderPage(await d.getPage(i + 1), 200 / 72); pics.push(await L.toBytes(canvas, 'image/jpeg', 0.9)); L.freeCanvas(canvas); }
          res = await call('flatten', res, '', secret, pics); note = [`${secret.length} halaman tersensor disimpan sebagai gambar`, note].filter(Boolean).join(' · ');
        }
      } finally { d.close(); }
    }
    out.done(pdfBlob(res), baseName(file.name) + '-edit.pdf', note);
  }
  setMode('pilih'); go(0).catch(e => out.error(e));
  return () => { seq++; out.clear(); };
});
