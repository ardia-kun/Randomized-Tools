import { h, dropzone, output, run, field, select, fileList, baseName, UserError } from '../ui.js';
import * as L from '../libs.js';
import { readPage, toLines, gutter, readingOrder, toParagraphs } from '../layout.js';
import { call, pdfBlob } from '../engine.js';

const MIME = { docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' };
const DEF = {
  'pdf-ke-word': { accept: '.pdf', job: pdfToWord, opts: () => ({ mode: ['Hasil', select([['teks', 'Teks bisa diedit'], ['gambar', 'Persis aslinya (gambar)']])] }),
    note: 'Teks, format huruf, dan gambar ikut terbawa. Tabel rumit bisa bergeser; untuk tabel pakai PDF ke Excel.' },
  'pdf-ke-excel': { accept: '.pdf', job: pdfToExcel, opts: () => ({ num: ['Format angka di PDF', select([['id', '1.234,56 (Indonesia)'], ['en', '1,234.56 (Inggris)'], ['teks', 'Biarkan sebagai teks']])], sheet: ['Lembar', select([['page', 'Satu lembar per halaman'], ['one', 'Semua di satu lembar']])] }),
    note: 'Hanya untuk PDF yang teksnya bisa diseleksi, bukan hasil scan. Cek ulang angka penting.' },
  'pdf-ke-teks': { accept: '.pdf', job: pdfToText },
  'pdf-ke-jpg': { accept: '.pdf', job: (f, o, out) => pdfToImages(f, o, out, 'jpg'), opts: () => ({ dpi: ['Kualitas', dpi()] }) },
  'pdf-ke-png': { accept: '.pdf', job: (f, o, out) => pdfToImages(f, o, out, 'png'), opts: () => ({ dpi: ['Kualitas', dpi()] }) },
  'word-ke-pdf': { accept: '.docx', job: wordToPdf, note: 'Teks, tabel, daftar, dan gambar ikut terbawa. Header, footer, dan font khusus tidak.' },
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
  return () => out.clear();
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
  let scans = 0;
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
      const page = await doc.getPage(i), P = await readPage(page, doc.OPS);
      const size = { width: Math.round(P.w * 20), height: Math.round(P.h * 20) };
      if (o.mode === 'gambar' || !P.items.length) {
        if (!P.items.length) scans++;
        const { canvas } = await L.renderPage(page, 2.2), p = await pic(canvas, 0, 0, null, null, P.w, P.h); L.freeCanvas(canvas);
        const k = (P.h - 24) / P.h; // sisakan ruang agar tidak meluap ke halaman kosong
        sections.push({ properties: { page: { size, margin: { top: 60, bottom: 0, left: Math.round(P.w * (1 - k) * 10), right: 0, header: 0, footer: 0 } } }, children: [new D.Paragraph({ spacing: { before: 0, after: 0 }, children: [img(p, k)] })] });
        continue;
      }
      const all = toLines(P.items), g = gutter(all, P.w);
      const groups = readingOrder(all, g);
      const left = Math.min(...all.map(l => l.x)), right = Math.max(...all.map(l => l.r));
      const pics = P.images.filter(m => m.w * m.h < P.w * P.h * 0.85 && !P.images.some(b => b !== m && b.x <= m.x && b.y <= m.y && b.x + b.w >= m.x + m.w && b.y + b.h >= m.y + m.h && b.w * b.h > m.w * m.h && b.w * b.h < P.w * P.h * 0.85)).slice(0, 40);
      let canvas = pics.length ? (await L.renderPage(page, 2)).canvas : null;
      const blocks = [];
      for (const grp of groups.filter(x => x.length)) {
        const gl = Math.min(...grp.map(l => l.x)), gr = Math.max(...grp.map(l => l.r));
        const wide = !g || grp.wide;
        for (const p of toParagraphs(grp, wide ? left : gl, wide ? right : gr)) blocks.push({ y: p.y, x: gl, p });
      }
      for (const m of pics) {
        const p = await pic(canvas, m.x, m.y, m.w, m.h, P.w, P.h);
        const at = blocks.findIndex(b => b.y > m.y && (!g || Math.abs(b.x - m.x) < P.w * 0.3));
        blocks.splice(at < 0 ? blocks.length : at, 0, { y: m.y, x: m.x, p: null, pic: p, mid: Math.abs(m.x + m.w / 2 - P.w / 2) < 20 });
      }
      if (canvas) L.freeCanvas(canvas);
      const tw = v => Math.round(v * 20);
      const top = Math.max(18, Math.min(...all.map(l => l.y - l.size), ...pics.map(m => m.y)));
      sections.push({
        properties: { page: { size, margin: { top: tw(top), bottom: tw(Math.min(36, Math.max(12, P.h - all.at(-1).y - 12))), left: tw(Math.max(18, left)), right: tw(Math.max(18, Math.min(P.w - right, left + 20))), header: 0, footer: 0 } } },
        children: blocks.map(({ p, pic, mid }) => {
          if (pic) { const k = Math.min(1, (P.w - Math.max(18, left) * 2) / pic.w); return new D.Paragraph({ alignment: mid ? 'center' : 'left', children: [img(pic, k)] }); }
          return new D.Paragraph({
            alignment: p.centered ? 'center' : p.right ? 'right' : p.n > 2 && p.full >= (p.n - 1) * 0.7 ? 'both' : 'left',
            indent: p.centered || p.right ? undefined : g ? { firstLine: tw(Math.max(0, p.first - p.indent)) } : { left: tw(p.indent), ...(p.first >= p.indent ? { firstLine: tw(p.first - p.indent) } : { hanging: tw(p.indent - p.first) }) },
            tabStops: p.stops.map(x => ({ type: 'left', position: tw(x) })),
            spacing: { before: tw(Math.min(p.before, 60)), after: 0, line: p.step ? Math.round(Math.min(2.2, Math.max(1, p.step / p.size / 1.17)) * 240) : 240 },
            children: p.runs.map(r => new D.TextRun({ children: r.s.split(/(\t)/).filter(Boolean).map(s => s === '\t' ? new D.Tab() : s.replace(/[\u0000-\u0008\u000b-\u001f]/g, '')), bold: r.bold, italics: r.italic, size: Math.max(2, Math.round(r.size * 2)), font: r.mono ? 'Courier New' : r.serif ? 'Times New Roman' : 'Arial' }))
          });
        })
      });
      page.cleanup();
    }
  } finally { doc.close(); }
  out.progress('Menyusun file Word…');
  const blob = await D.Packer.toBlob(new D.Document({ sections }));
  out.done(new Blob([blob], { type: MIME.docx }), baseName(file.name) + '.docx', scans && o.mode === 'teks' ? `${scans} halaman hasil scan dimasukkan sebagai gambar` : '');
}

async function pdfToExcel(file, o, out) {
  const doc = await L.openPdf(file), n = doc.numPages, pages = [];
  try {
    for (let i = 1; i <= n; i++) {
      out.progress(`Halaman ${i} dari ${n}`, (i - 1) / n);
      const page = await doc.getPage(i), P = await readPage(page, doc.OPS); page.cleanup();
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
      const page = await doc.getPage(i), P = await readPage(page, doc.OPS); page.cleanup();
      const all = toLines(P.items), groups = readingOrder(all, gutter(all, P.w));
      parts.push(groups.filter(x => x.length).map(l => toParagraphs(l, Math.min(...l.map(a => a.x)), Math.max(...l.map(a => a.r))).map(p => p.runs.map(r => r.s).join('')).join('\n')).join('\n'));
    }
  } finally { doc.close(); }
  if (!parts.some(Boolean)) throw new Error('NO_TEXT');
  out.done(new Blob([parts.join('\n\n')], { type: 'text/plain' }), baseName(file.name) + '.txt');
}

const makePdf = async def => { const pm = await L.pdfMakeLib(); return await pm.createPdf(def).getBlob(); };
const drawable = async (src, max = 2400) => { // gambar apa pun → JPEG/PNG yang aman dipakai
  const im = new Image(); im.src = src; await im.decode();
  const w = im.naturalWidth || 300, ht = im.naturalHeight || 300, k = Math.min(1, max / Math.max(w, ht)), c = document.createElement('canvas');
  c.width = Math.max(1, w * k); c.height = Math.max(1, ht * k); const x = c.getContext('2d'); if (/jpe?g/i.test(src.slice(0, 20))) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); } x.drawImage(im, 0, 0, c.width, c.height);
  return { c, w, ht };
};
async function wordToPdf(file, o, out) {
  const M = await L.mammothLib(), Z = await L.zipLib(), conv = await L.htmlToPdfLib(), buf = await file.arrayBuffer();
  const xml = await (await Z.loadAsync(buf)).file('word/document.xml')?.async('string');
  if (!xml) throw new UserError('File ini bukan dokumen Word .docx yang valid.');
  const nums = (tag, keys, def) => { const t = [...xml.matchAll(new RegExp(`<w:${tag}\\b[^>]*>`, 'g'))].at(-1)?.[0] || ''; return keys.map((k, i) => { const m = new RegExp(`w:${k}="(-?\\d+)"`).exec(t); return m ? Math.abs(m[1] / 20) : def[i]; }); };
  const [w, ht] = nums('pgSz', ['w', 'h'], [595.28, 841.89]), [ml, mt, mr, mb] = nums('pgMar', ['left', 'top', 'right', 'bottom'], [72, 72, 72, 72]);
  out.progress('Membaca dokumen…');
  const AL = { center: 'center', right: 'right', end: 'right', both: 'justify' };
  const res = await M.convertToHtml({ arrayBuffer: buf }, {
    transformDocument: M.transforms.paragraph(p => AL[p.alignment] && !p.numbering && (!p.styleName || !/heading|title|judul/i.test(p.styleName)) ? { ...p, styleId: 'al', styleName: 'al-' + AL[p.alignment] } : p),
    styleMap: ['center', 'right', 'justify'].map(a => `p[style-name='al-${a}'] => p.al-${a}:fresh`).concat(["p[style-name='Title'] => h1.al-center:fresh", 'u => u', "br[type='page'] => hr.pb"])
  });
  const dom = new DOMParser().parseFromString(res.value, 'text/html');
  for (const im of dom.querySelectorAll('img')) {
    try { const { c, w: iw } = await drawable(im.src); im.src = c.toDataURL('image/png'); im.setAttribute('width', Math.min(w - ml - mr, iw * 0.75)); } catch { im.remove(); }
  }
  for (const b of dom.querySelectorAll('hr.pb')) { // ganti halaman: naikkan ke tingkat teratas supaya bisa dijadikan pemisah
    let top = b; while (top.parentNode !== dom.body) top = top.parentNode;
    const m = dom.createElement('div'); m.textContent = '\ue000'; top.before(m); b.remove(); if (!top.textContent.trim() && !top.querySelector?.('img')) top.remove(); else if (top !== b) top.after(m);
  }
  dom.querySelectorAll('a:not([href])').forEach(a => a.replaceWith(...a.childNodes));
  dom.querySelectorAll('a[href^="#"]').forEach(a => a.replaceWith(...a.childNodes)); // tautan dalam dokumen: teksnya saja
  if (!dom.body.textContent.trim() && !dom.images.length) throw new UserError('Dokumen ini kosong.');
  out.progress('Menyusun PDF…');
  const content = conv(dom.body.innerHTML, { window, tableAutoSize: false, defaultStyles: { a: { color: '#0b57d0', decoration: 'underline' }, h1: { fontSize: 18, bold: true, marginBottom: 8 }, h2: { fontSize: 14, bold: true, marginTop: 6, marginBottom: 5 }, h3: { fontSize: 12, bold: true, marginTop: 4, marginBottom: 4 }, p: { margin: [0, 0, 0, 7] }, table: { marginBottom: 8 } } });
  const walk = x => { if (Array.isArray(x)) return x.forEach(walk); if (!x || typeof x !== 'object') return;
    if (x.text === '\ue000' || x.text?.[0]?.text === '\ue000') { for (const k of Object.keys(x)) delete x[k]; Object.assign(x, { text: '', pageBreak: 'after', fontSize: 1 }); return; }
    if (x.table) { const n = Math.max(...x.table.body.map(r => r.length)); x.table.widths = Array(n).fill('*'); x.table.body.forEach(r => { while (r.length < n) r.push(''); }); }
    for (const k of ['stack', 'text', 'ul', 'ol', 'columns']) if (typeof x[k] === 'object') walk(x[k]); if (x.table) x.table.body.forEach(walk); };
  walk(content);
  const blob = await makePdf({ content, pageSize: { width: w, height: ht }, pageMargins: [ml, mt, mr, mb], defaultStyle: { fontSize: 11, lineHeight: 1.15 }, styles: { 'al-center': { alignment: 'center' }, 'al-right': { alignment: 'right' }, 'al-justify': { alignment: 'justify' } }, info: { title: baseName(file.name) } });
  out.done(blob, baseName(file.name) + '.pdf');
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
