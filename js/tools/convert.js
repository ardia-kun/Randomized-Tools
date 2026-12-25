import { h, dropzone, output, run, field, select, fileList, baseName, UserError } from '../ui.js';
import * as L from '../libs.js';
import { readPage, toLines, gutter, readingOrder, toParagraphs, pickColors, ruledTables, alignedTables } from '../layout.js';
import { call, pdfBlob, bytes, passwords } from '../engine.js';
import { ocrPage, ocrStop, OCR_LANES } from '../ocr.js';
import { docxToDef } from '../docx.js';
import { pptxToDef } from '../pptx.js';

const MIME = { docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
const DEF = {
  'pdf-ke-word': { accept: '.pdf', job: pdfToWord, opts: () => ({ mode: ['Hasil', select([['teks', 'Teks bisa diedit'], ['gambar', 'Persis aslinya (gambar)']])] }),
    note: 'Teks, tabel, format huruf, dan gambar ikut terbawa. Halaman hasil scan dibaca dengan OCR, jadi periksa lagi ejaannya.' },
  'pdf-ke-excel': { accept: '.pdf', job: pdfToExcel, opts: () => ({ num: ['Format angka di PDF', select([['id', '1.234,56 (Indonesia)'], ['en', '1,234.56 (Inggris)'], ['teks', 'Biarkan sebagai teks']])], sheet: ['Lembar', select([['page', 'Satu lembar per halaman'], ['one', 'Semua di satu lembar']])] }),
    note: 'Halaman hasil scan dibaca dengan OCR. Cek ulang angka penting.' },
  'pdf-ke-teks': { accept: '.pdf', job: pdfToText, note: 'Halaman hasil scan dibaca dengan OCR bahasa Indonesia dan Inggris.' },
  'ocr-pdf': { accept: '.pdf', job: ocrPdf, note: 'Tampilannya tetap sama. Hanya ditambah lapisan teks supaya bisa dicari dan disalin.' },
  'pdf-ke-jpg': { accept: '.pdf', job: (f, o, out) => pdfToImages(f, o, out, 'jpg'), opts: () => ({ dpi: ['Kualitas', dpi()] }) },
  'pdf-ke-png': { accept: '.pdf', job: (f, o, out) => pdfToImages(f, o, out, 'png'), opts: () => ({ dpi: ['Kualitas', dpi()] }) },
  'word-ke-pdf': { accept: '.docx', job: wordToPdf, note: 'Header, footer, nomor halaman, tabel, dan gambar ikut terbawa. Font diganti yang paling mirip, jadi pergantian halaman bisa sedikit berbeda.' },
  'ppt-ke-pdf': { accept: '.pptx', job: (f, o, out) => officeToPdf(f, out, pptxToDef, 'Membaca slide…'), note: 'Teks, bentuk, gambar, dan tabel ikut terbawa. Animasi hilang, dan grafik belum didukung.' },
  'excel-ke-pdf': { accept: '.xlsx,.csv', job: excelToPdf, opts: () => ({ dir: ['Arah kertas', select([['auto', 'Otomatis'], ['portrait', 'Tegak'], ['landscape', 'Mendatar']])] }), note: 'Grafik dan gambar di dalam Excel tidak ikut.' },
  'jpg-ke-pdf': { accept: '.jpg,.jpeg,.png,.webp', multiple: true, job: imagesToPdf, opts: imgOpts },
  'png-ke-pdf': { accept: '.png,.jpg,.jpeg,.webp', multiple: true, job: imagesToPdf, opts: imgOpts }
};
function dpi() { return select([['110', 'Ringan (110 dpi)'], ['170', 'Sedang (170 dpi)'], ['300', 'Tajam (300 dpi)']], '170'); }
function imgOpts() { return { size: ['Ukuran halaman', select([['a4', 'A4'], ['fit', 'Seukuran gambar']])], margin: ['Tepi', select([['0', 'Tanpa tepi'], ['24', 'Tipis'], ['48', 'Lebar']], '24')] }; }

export default function (root, tool) {
  const d = DEF[tool.id], files = [], opts = d.opts?.() || {}, out = output();
  const list = fileList(files, sync);
  const btn = h('button', { class: 'pri', onclick: () => run(btn, out, () => {
    const o = Object.fromEntries(Object.entries(opts).map(([k, [, el]]) => [k, el.value]));
    return d.job(d.multiple ? files : files[0], o, out);
  }) }, 'Ubah sekarang');
  const drop = dropzone({ accept: d.accept, multiple: d.multiple, label: d.multiple ? 'Pilih gambar' : 'Pilih file', onfiles: fs => { if (!d.multiple) files.length = 0; files.push(...fs); list.draw(); sync(); } });
  const panel = h('div', { class: 'panel' }, Object.keys(opts).length > 0 && h('div', { class: 'row' }, Object.values(opts).map(([l, el]) => field(l, el))),
    h('div', { class: 'row', style: Object.keys(opts).length ? 'margin-top:16px' : '' }, btn));
  function sync() { panel.hidden = !files.length; drop.classList.toggle('small', !!files.length); out.clear(); }
  root.append(drop, list.el, panel, out.el); if (d.note) root.append(h('p', { class: 'hint', style: 'margin-top:14px' }, d.note));
  sync();
  return () => { out.clear(); ocrStop(); };
}

// Baca satu halaman; bila tidak ada teksnya, pakai OCR. Halaman berikutnya dikerjakan lebih dulu di inti CPU lain.
async function smartRead(page, doc, out, i, n) {
  const jobs = doc.ocr ||= {}, start = k => jobs[k] ||= (async () => {
    const pg = k === i ? page : await doc.getPage(k), P = await readPage(pg, doc.OPS); if (P.items.length) return P;
    return ocrPage(pg, p => { if (doc.at === k) out.progress(`OCR halaman ${k} dari ${n}`, (k - 1 + p) / n); }, t => out.progress(t));
  })();
  doc.at = i; const now = start(i);
  if (OCR_LANES > 1 && i < n) page.getTextContent().then(t => { if (!t.items.some(x => x.str?.trim())) start(i + 1).catch(() => {}); }).catch(() => {}); // hanya bila halaman ini memang hasil scan
  try { return await now; } finally { delete jobs[i]; }
}
export async function ocrPdf(file, o, out) {
  const doc = await L.openPdf(file), n = doc.numPages, plan = []; let words = 0, skip = 0;
  try {
    for (let i = 1; i <= n; i++) {
      const page = await doc.getPage(i), had = (await page.getTextContent()).items.some(t => t.str?.trim()); if (had) { skip++; continue; }
      const P = await smartRead(page, doc, out, i, n), u = page.userUnit || 1; page.cleanup(); if (!P.items.length) continue;
      const ok = await call('measure', P.items.map(t => t.s), false); words += P.items.length;
      plan.push({ page: i - 1, ops: P.items.map((t, k) => ({ t: 'hidden', s: ok[k].ok ? t.s : t.s.replace(/[^\x20-\x7e\xa0-\xff]/g, '?'), x: t.x / u, y: t.y / u, size: t.size / u, w: t.w / u })) });
    }
  } finally { doc.close(); }
  if (skip === n) throw new UserError('Teks di PDF ini sudah bisa dicari dan disalin, jadi tidak perlu OCR.');
  if (!words) throw new UserError('Tidak ada tulisan yang terbaca. Coba scan dengan cahaya lebih terang dan posisi tegak.');
  out.progress('Menyusun PDF…');
  out.done(pdfBlob(await call('overlay', await bytes(file), passwords.get(file) || '', plan, [])), baseName(file.name) + '-ocr.pdf', `${words} kata terbaca`);
}

async function pdfToImages(file, o, out, ext) {
  const doc = await L.openPdf(file), n = doc.numPages, type = ext === 'jpg' ? 'image/jpeg' : 'image/png', name = baseName(file.name);
  try {
    const blobs = [];
    for (let i = 1; i <= n; i++) {
      out.progress(`Halaman ${i} dari ${n}`, (i - 1) / n);
      const { canvas } = await L.renderPage(await doc.getPage(i), o.dpi / 72);
      blobs.push(await L.toBlob(canvas, type, 0.9)); L.freeCanvas(canvas);
    }
    if (n === 1) return out.done(blobs[0], `${name}.${ext}`);
    const zip = new (await L.zipLib())();
    blobs.forEach((b, i) => zip.file(`${name}-${String(i + 1).padStart(String(n).length, '0')}.${ext}`, b));
    out.done(await zip.generateAsync({ type: 'blob', compression: 'STORE' }), `${name}-${ext}.zip`, n + ' gambar');
  } finally { doc.close(); }
}

async function pdfToWord(file, o, out) {
  const D = await L.docxLib(), doc = await L.openPdf(file), n = doc.numPages, sections = [];
  let scans = 0; const BORD = { style: 'single', size: 4, color: '000000' }, NONE = { style: 'none', size: 0, color: 'auto' };
  const pic = async (canvas, x, y, w, ht, W, H) => {
    let c = canvas;
    if (w != null) { const s = canvas.width / W; c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w * s)); c.height = Math.max(1, Math.round(ht * s)); c.getContext('2d').drawImage(canvas, x * s, y * s, w * s, ht * s, 0, 0, c.width, c.height); }
    else { w = W; ht = H; }
    const data = await L.toBytes(c, 'image/jpeg', 0.9);
    return { data, w, ht };
  };
  const img = (p, k = 1) => new D.ImageRun({ type: 'jpg', data: p.data, transformation: { width: p.w * k * 96 / 72, height: p.ht * k * 96 / 72 } });
  try {
    for (let i = 1; i <= n; i++) {
      out.progress(`Halaman ${i} dari ${n}`, (i - 1) / n);
      const page = await doc.getPage(i), P = o.mode === 'gambar' ? { ...(v => ({ w: v.width, h: v.height }))(page.getViewport({ scale: 1 })), items: [] } : await smartRead(page, doc, out, i, n);
      if (P.ocr) scans++;
      const size = { width: Math.round(P.w * 20), height: Math.round(P.h * 20) };
      if (o.mode === 'gambar' || !P.items.length) {
        const { canvas } = await L.renderPage(page, 2.2), p = await pic(canvas, 0, 0, null, null, P.w, P.h); L.freeCanvas(canvas);
        const k = (P.h - 24) / P.h; // sisakan ruang agar tidak meluap ke halaman kosong
        sections.push({ properties: { page: { size, margin: { top: 60, bottom: 0, left: Math.round(P.w * (1 - k) * 10), right: 0, header: 0, footer: 0 } } }, children: [new D.Paragraph({ spacing: { before: 0, after: 0 }, children: [img(p, k)] })] });
        continue;
      }
      const all = toLines(P.items), g = gutter(all, P.w), inside = (t, i) => i.x + i.w / 2 > t.x && i.x + i.w / 2 < t.r && i.y - i.size * 0.3 > t.y && i.y - i.size * 0.3 < t.b;
      let tables = ruledTables(P.rules).filter(t => P.items.some(i => inside(t, i)) && (t.r - t.x) * (t.b - t.y) > 400);
      tables = tables.filter(t => !tables.some(u => u !== t && u.x <= t.x + 1 && u.y <= t.y + 1 && u.r >= t.r - 1 && u.b >= t.b - 1));
      let free = P.items.filter(i => !tables.some(t => inside(t, i)));
      if (!g) { const more = alignedTables(toLines(free)); tables.push(...more); free = free.filter(i => !more.some(t => inside(t, i))); }
      if (P.colorful) {
        const { canvas: c } = await L.renderPage(page, 2), cells = tables.filter(t => t.ruled).flatMap(t => t.cells.map(q => [q, t.xs[q.col] + 1.6, t.ys[q.row] + 1.6]));
        pickColors(c, P.w, P.items, cells.map(([, x, y]) => [x, y])).forEach((f, k) => { cells[k][0].fill = f; }); L.freeCanvas(c);
      }
      const groups = readingOrder(toLines(free), g);
      const left = Math.min(...all.map(l => l.x), ...tables.map(t => t.x)), right = Math.max(...all.map(l => l.r));
      const pics = P.images.filter(m => m.w * m.h < P.w * P.h * 0.85 && !P.images.some(b => b !== m && b.x <= m.x && b.y <= m.y && b.x + b.w >= m.x + m.w && b.y + b.h >= m.y + m.h && b.w * b.h > m.w * m.h && b.w * b.h < P.w * P.h * 0.85)).slice(0, 40);
      let canvas = pics.length ? (await L.renderPage(page, 2)).canvas : null;
      const blocks = [];
      for (const grp of groups.filter(x => x.length)) {
        const gl = Math.min(...grp.map(l => l.x)), gr = Math.max(...grp.map(l => l.r));
        const wide = !g || grp.wide;
        for (const p of toParagraphs(grp, wide ? left : gl, wide ? right : gr)) blocks.push({ y: p.y, x: gl, p, b: p.end });
      }
      for (const m of pics) {
        const p = await pic(canvas, m.x, m.y, m.w, m.h, P.w, P.h);
        const at = blocks.findIndex(b => b.y > m.y && (!g || Math.abs(b.x - m.x) < P.w * 0.3));
        blocks.splice(at < 0 ? blocks.length : at, 0, { y: m.y, x: m.x, b: m.y + m.h, p: null, pic: p, mid: Math.abs(m.x + m.w / 2 - P.w / 2) < 20 });
      }
      for (const t of tables) { const at = blocks.findIndex(b => b.y > t.y && (!g || Math.abs(b.x - t.x) < P.w * 0.3)); blocks.splice(at < 0 ? blocks.length : at, 0, { y: t.y, x: t.x, b: t.b, table: t }); }
      // Jarak di sekitar tabel dan gambar dihitung dari tepinya, bukan dari baris teks sebelumnya.
      blocks.forEach((b, k) => { const q = blocks[k - 1]; if (!q || b.y < q.b) { if (q && !q.p && b.p) b.p.before = 0; return; } if (b.p && !q.p) b.p.before = b.y - q.b; else if (!b.p && q.p) q.p.after = Math.max(0, b.y - q.b - q.p.size * 0.3); });
      if (canvas) L.freeCanvas(canvas);
      const tw = v => Math.round(v * 20);
      const top = Math.max(18, Math.min(...all.map(l => l.y - l.size), ...pics.map(m => m.y), ...tables.map(t => t.y)));
      sections.push({
        properties: { page: { size, margin: { top: tw(top), bottom: tw(Math.min(36, Math.max(12, P.h - all.at(-1).y - 12))), left: tw(Math.max(18, left)), right: tw(Math.max(18, Math.min(P.w - right, left + 20))), header: 0, footer: 0 } } },
        children: blocks.flatMap(({ p, pic, mid, table }, bi) => {
          if (table) return [makeTable(table), ...(bi === blocks.length - 1 || blocks[bi + 1].table ? [new D.Paragraph({ spacing: { before: 0, after: 0, line: 120 }, children: [] })] : [])];
          if (pic) { const k = Math.min(1, (P.w - Math.max(18, left) * 2) / pic.w); return new D.Paragraph({ alignment: mid ? 'center' : 'left', children: [img(pic, k)] }); }
          return para(p, !g);
        })
      });
      function makeTable(t) {
        const inner = t.ruled ? BORD : NONE, R = t.ys.length - 1, rows = Array.from({ length: R }, () => []);
        for (const c of t.cells) {
          const x0 = t.xs[c.col], x1 = t.xs[c.col + c.cs], y0 = t.ys[c.row], y1 = t.ys[c.row + c.rs];
          const its = P.items.filter(i => { const cx = i.x + i.w / 2, cy = i.y - i.size * 0.3; return cx > x0 && cx < x1 && cy > y0 && cy < y1; });
          const ls = toLines(its), pad = ls.length ? Math.min(6, Math.max(1, Math.min(...ls.map(l => l.x)) - x0)) : 4, ps = ls.length ? toParagraphs(ls, x0 + pad, x1 - pad) : [];
          ps.forEach((q, k) => { if (!k) q.before = 0; q.before = Math.min(q.before, 8); });
          const midV = ls.length && y1 - y0 > ls[0].size * 2 && Math.abs((ls[0].y - ls[0].size * 0.8 - y0) - (y1 - ls.at(-1).y)) < 5 && ls[0].y - ls[0].size - y0 > 4;
          rows[c.row].push(new D.TableCell({ width: { size: tw(x1 - x0), type: 'dxa' }, columnSpan: c.cs > 1 ? c.cs : undefined, rowSpan: c.rs > 1 ? c.rs : undefined, shading: c.fill ? { type: 'clear', fill: c.fill, color: 'auto' } : undefined, verticalAlign: midV ? 'center' : 'top',
            margins: { left: tw(pad), right: tw(Math.min(pad, 3)), top: 0, bottom: 0, marginUnitType: 'dxa' }, borders: { top: inner, bottom: inner, left: inner, right: inner }, children: ps.length ? ps.map(q => para(q, true)) : [new D.Paragraph({ spacing: { before: 0, after: 0 }, children: [] })] }));
        }
        return new D.Table({ rows: rows.map((c, r) => new D.TableRow({ height: { value: tw(t.ys[r + 1] - t.ys[r]), rule: 'atLeast' }, children: c })), width: { size: tw(t.r - t.x), type: 'dxa' }, columnWidths: t.xs.slice(1).map((x, k) => tw(x - t.xs[k])), layout: 'fixed', indent: { size: tw(Math.max(0, t.x - Math.max(18, left))), type: 'dxa' }, borders: { top: inner, bottom: inner, left: inner, right: inner, insideHorizontal: inner, insideVertical: inner } });
      }
      function para(p, keep) {
        return new D.Paragraph({
          alignment: p.centered ? 'center' : p.right ? 'right' : p.n > 2 && p.full >= (p.n - 1) * 0.7 ? 'both' : 'left',
          indent: p.centered || p.right ? undefined : !keep ? { firstLine: tw(Math.max(0, p.first - p.indent)) } : { left: tw(p.indent), ...(p.first >= p.indent ? { firstLine: tw(p.first - p.indent) } : { hanging: tw(p.indent - p.first) }) },
          tabStops: p.stops.map(x => ({ type: 'left', position: tw(x) })),
          spacing: { before: tw(Math.min(p.before, 60) + Math.max(0, p.before - 60) * 0.85), after: tw(Math.min(p.after || 0, 200) * 0.9), line: p.step ? Math.round(Math.min(2.2, Math.max(1, p.step / p.size / 1.17)) * 240) : 240 },
          children: p.runs.map(r => new D.TextRun({ children: r.s.split(/(\t)/).filter(Boolean).map(s => s === '\t' ? new D.Tab() : s.replace(/[\u0000-\u0008\u000b-\u001f]/g, '')), bold: r.bold, italics: r.italic, color: r.color, size: Math.max(2, Math.round(r.size * 2)), font: r.mono ? 'Courier New' : r.serif ? 'Times New Roman' : 'Arial' }))
        });
      }
      page.cleanup();
    }
  } finally { doc.close(); }
  out.progress('Menyusun file Word…');
  const blob = await D.Packer.toBlob(new D.Document({ sections }));
  out.done(new Blob([blob], { type: MIME.docx }), baseName(file.name) + '.docx', scans ? `${scans} halaman dibaca dengan OCR` : '');
}

async function pdfToExcel(file, o, out) {
  const doc = await L.openPdf(file), n = doc.numPages, pages = [];
  try {
    for (let i = 1; i <= n; i++) {
      out.progress(`Halaman ${i} dari ${n}`, (i - 1) / n);
      const page = await doc.getPage(i), P = await smartRead(page, doc, out, i, n); page.cleanup();
      pages.push({ n: i, items: P.items.map(({ s, x, y, w, size, bold }) => ({ s, x, y, w, size, bold })) });
    }
  } finally { doc.close(); }
  out.progress('Menyusun Excel…');
  out.done(new Blob([await call('tables_to_xlsx', pages, o.num, o.sheet === 'one')], { type: MIME.xlsx }), baseName(file.name) + '.xlsx');
}
async function pdfToText(file, o, out) {
  const doc = await L.openPdf(file), n = doc.numPages, parts = [];
  try {
    for (let i = 1; i <= n; i++) {
      out.progress(`Halaman ${i} dari ${n}`, (i - 1) / n);
      const page = await doc.getPage(i), P = await smartRead(page, doc, out, i, n); page.cleanup();
      const all = toLines(P.items), groups = readingOrder(all, gutter(all, P.w));
      parts.push(groups.filter(x => x.length).map(l => toParagraphs(l, Math.min(...l.map(a => a.x)), Math.max(...l.map(a => a.r))).map(p => p.runs.map(r => r.s).join('')).join('\n')).join('\n'));
    }
  } finally { doc.close(); }
  if (!parts.some(Boolean)) throw new Error('NO_TEXT');
  out.done(new Blob([parts.join('\n\n')], { type: 'text/plain' }), baseName(file.name) + '.txt');
}

const makePdf = async def => { const pm = await L.pdfMakeLib(); return await pm.createPdf({ ...def, defaultStyle: { font: 'Sans', ...def.defaultStyle } }).getBlob(); };
const drawable = async (src, max = 2400) => { // gambar apa pun → JPEG/PNG yang aman dipakai
  const im = new Image(); im.src = src; await im.decode();
  const w = im.naturalWidth || 300, ht = im.naturalHeight || 300, k = Math.min(1, max / Math.max(w, ht)), c = document.createElement('canvas');
  c.width = Math.max(1, w * k); c.height = Math.max(1, ht * k); const x = c.getContext('2d'); if (/jpe?g/i.test(src.slice(0, 20))) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } x.drawImage(im, 0, 0, c.width, c.height);
  return { c, w, ht };
};
function wordToPdf(file, o, out) { return officeToPdf(file, out, docxToDef, 'Membaca dokumen…'); }
async function officeToPdf(file, out, read, say) {
  out.progress(say); const { def, note } = await read(file, drawable); out.progress('Menyusun PDF…');
  out.done(await makePdf({ ...def, info: { title: baseName(file.name) } }), baseName(file.name) + '.pdf', note);
}

function parseCsv(t) {
  t = t.replace(/^\ufeff/, ''); const first = t.split('\n')[0], sep = [';', '\t', ','].sort((a, b) => first.split(b).length - first.split(a).length)[0];
  const rows = [[]]; let c = '', q = false;
  for (let i = 0; i < t.length; i++) { const ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"' && !c) q = true; else if (ch === sep) { rows.at(-1).push(c); c = ''; }
    else if (ch === '\n') { rows.at(-1).push(c.replace(/\r$/, '')); c = ''; rows.push([]); } else c += ch; }
  rows.at(-1).push(c.replace(/\r$/, '')); return rows.filter(r => r.some(x => x.trim()));
}
export function cellText(cell) {
  let v = cell.value; if (v == null) return '';
  if (typeof v === 'object' && !(v instanceof Date)) { if (v.richText) return v.richText.map(r => r.text).join(''); if ('result' in v || v.formula || v.sharedFormula) v = v.result ?? ''; else if (v.text != null) v = v.text?.richText ? v.text.richText.map(r => r.text).join('') : v.text; else if (v.error) return v.error; }
  if (v?.error) return v.error;
  const f = cell.numFmt || '';
  if (v instanceof Date) { const time = v.getUTCHours() + v.getUTCMinutes(); if (v.getUTCFullYear() < 1901) return v.toISOString().slice(11, 16); return v.toLocaleDateString('id-ID', { timeZone: 'UTC', day: '2-digit', month: '2-digit', year: 'numeric' }) + (time ? ' ' + v.toISOString().slice(11, 16) : ''); }
  if (typeof v === 'number') {
    const p = f.split(';')[0], pct = p.includes('%'), dec = (/\.(0+)/.exec(p)?.[1] || '').length, general = !p || /general/i.test(p);
    if (/[eE]\+/.test(p)) return v.toExponential(dec);
    const cur = /Rp/.test(p) ? 'Rp' : /\$(?!-)|USD/.test(p.replace(/\[\$-[^\]]*\]/g, '').replace(/\[\$Rp[^\]]*\]/g, '')) ? '$' : '';
    const pad = /^0{2,}$/.test(p) ? p.length : 1;
    return (cur && v < 0 ? '-' : '') + cur + (cur ? Math.abs(v) : pct ? v * 100 : v).toLocaleString('id-ID', { useGrouping: /#,|,#|,0/.test(p), minimumFractionDigits: general ? 0 : dec, maximumFractionDigits: general ? 10 : dec, minimumIntegerDigits: pad }) + (pct ? '%' : '');
  }
  if (typeof v === 'boolean') return v ? 'TRUE' : 'FALSE';
  return String(v);
}
async function excelToPdf(file, o, out) {
  const sheets = []; let empty = 0;
  if (/\.csv$/i.test(file.name)) {
    const rows = parseCsv(await file.text()), n = Math.max(0, ...rows.map(r => r.length));
    sheets.push({ name: baseName(file.name), widths: Array.from({ length: n }, (_, i) => Math.min(40, Math.max(6, ...rows.slice(0, 300).map(r => (r[i] || '').length)))), body: rows.map(r => Array.from({ length: n }, (_, i) => ({ text: r[i] || '' }))) });
  } else {
    const X = await L.excelLib(), wb = new X.Workbook(); await wb.xlsx.load(await file.arrayBuffer());
    for (const ws of wb.worksheets) {
      if (ws.state !== 'visible') continue;
      let R = 0, C = 0; ws.eachRow((r, i) => r.eachCell((c, k) => { if (c.value != null && c.value !== '') { R = Math.max(R, i); C = Math.max(C, k); } }));
      if (!R) continue;
      const cols = []; for (let c = 1; c <= C; c++) if (!ws.getColumn(c).hidden) cols.push(c);
      const rowsN = []; for (let r = 1; r <= R; r++) if (!ws.getRow(r).hidden) rowsN.push(r);
      const spans = {}; for (const m of Object.values(ws._merges || {})) spans[m.top + ',' + m.left] = [rowsN.filter(r => r >= m.top && r <= m.bottom).length, cols.filter(c => c >= m.left && c <= m.right).length];
      const body = rowsN.map(r => cols.map(c => {
        const cell = ws.getCell(r, c); if (cell.isMerged && cell.master !== cell) return {};
        const x = { text: cellText(cell) }, a = cell.alignment?.horizontal, sp = spans[r + ',' + c], fill = cell.fill?.fgColor?.argb, col = cell.font?.color?.argb, raw = cell.value?.result ?? cell.value;
        if ((cell.value?.formula || cell.value?.sharedFormula) && cell.value.result == null) empty++;
        if (cell.font?.bold) x.bold = true; if (cell.font?.italic) x.italics = true;
        x.alignment = ['center', 'right', 'justify'].includes(a) ? a : typeof raw === 'number' && a !== 'left' ? 'right' : 'left';
        if (cell.fill?.pattern === 'solid' && fill) x.fillColor = '#' + fill.slice(-6); if (col) x.color = '#' + col.slice(-6);
        if (sp) { if (sp[0] > 1) x.rowSpan = sp[0]; if (sp[1] > 1) x.colSpan = sp[1]; }
        return x;
      }));
      sheets.push({ name: ws.name, body, widths: cols.map(c => ws.getColumn(c).width || 9) });
    }
  }
  if (!sheets.length) throw new UserError('Tidak ada data di file ini.');
  out.progress('Menyusun PDF…');
  const content = sheets.map((s, i) => {
    const total = s.widths.reduce((a, b) => a + b, 0), dir = o.dir === 'auto' ? (total > 95 ? 'landscape' : 'portrait') : o.dir;
    const n = s.widths.length, avail = (dir === 'landscape' ? 841.89 : 595.28) - 56 - n * 6.5, k = Math.min(5.6, avail / total);
    const fs = Math.max(4, Math.min(9, 9 * k / 4.6));
    return { fontSize: fs, stack: [sheets.length > 1 && { text: s.name, bold: true, fontSize: 12, margin: [0, 0, 0, 6] }, { table: { widths: s.widths.map(w => Math.max(4, w * k)), body: s.body, dontBreakRows: s.body.length < 3000 }, layout: { hLineWidth: () => .4, vLineWidth: () => .4, hLineColor: () => '#b5bdbb', vLineColor: () => '#b5bdbb', paddingLeft: () => 3, paddingRight: () => 3, paddingTop: () => 2, paddingBottom: () => 2 } }].filter(Boolean), pageOrientation: dir, ...(i && { pageBreak: 'before' }) };
  });
  out.done(await makePdf({ content, pageSize: 'A4', pageOrientation: content[0].pageOrientation, pageMargins: [28, 28, 28, 28], info: { title: baseName(file.name) } }), baseName(file.name) + '.pdf', [sheets.length > 1 && sheets.length + ' lembar', empty && `${empty} rumus kosong karena belum pernah dihitung. Buka dan simpan dulu file-nya di Excel`].filter(Boolean).join(' · '));
}

async function imagesToPdf(files, o, out) {
  const m = +o.margin, lay = [], blobs = [];
  for (const [i, f] of files.entries()) {
    out.progress(`Gambar ${i + 1} dari ${files.length}`, i / files.length);
    const url = URL.createObjectURL(f); let r;
    try { r = await drawable(url, 3500); } catch { throw new UserError(`"${f.name}" tidak bisa dibaca sebagai gambar.`); } finally { URL.revokeObjectURL(url); }
    blobs.push(/\.png$/i.test(f.name) ? await L.toBytes(r.c, 'image/png') : await L.toBytes(r.c, 'image/jpeg', 0.92));
    L.freeCanvas(r.c);
    let pw, ph; if (o.size === 'fit') { const k = Math.min(1, 1400 / Math.max(r.w, r.ht)); pw = r.w * k + m * 2; ph = r.ht * k + m * 2; } else [pw, ph] = r.w > r.ht ? [841.89, 595.28] : [595.28, 841.89];
    const k = Math.min((pw - m * 2) / r.w, (ph - m * 2) / r.ht), w = r.w * k, ht = r.ht * k;
    lay.push({ pw, ph, x: (pw - w) / 2, y: (ph - ht) / 2, w, h: ht });
  }
  out.progress('Menyusun PDF…');
  out.done(pdfBlob(await call('images_to_pdf', lay, blobs)), files.length === 1 ? baseName(files[0].name) + '.pdf' : 'gambar.pdf', files.length + ' halaman');
}
