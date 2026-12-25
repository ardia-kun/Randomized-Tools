// Membaca susunan teks & gambar dari halaman PDF (koordinat titik, y ke bawah).
const mul = (a, b) => [a[0]*b[0]+a[2]*b[1], a[1]*b[0]+a[3]*b[1], a[0]*b[2]+a[2]*b[3], a[1]*b[2]+a[3]*b[3], a[0]*b[4]+a[2]*b[5]+a[4], a[1]*b[4]+a[3]*b[5]+a[5]];

const isColor = a => { const v = typeof a?.[0] === 'string' ? [1, 3, 5].map(i => parseInt(a[0].slice(i, i + 2), 16)) : a || []; return Math.max(v[0], v[1], v[2]) - Math.min(v[0], v[1], v[2]) > 24; };
// Ambil warna huruf dan warna latar sel dari gambar halaman.
export function pickColors(canvas, W, items, cells) {
  const k = canvas.width / W, ctx = canvas.getContext('2d', { willReadFrequently: true }), hex = v => v.map(n => n.toString(16).padStart(2, '0')).join('');
  for (const i of items) {
    const w = Math.max(1, Math.round(Math.min(i.w, i.size * 6) * k)), h = Math.max(1, Math.round(i.size * 0.7 * k)), x = Math.round(i.x * k), y = Math.round((i.y - i.size * 0.7) * k); if (x < 0 || y < 0) continue;
    const d = ctx.getImageData(x, y, w, h).data; const seen = {}; let top = 0, bg = [255, 255, 255]; // latar = warna yang paling sering muncul
    for (let p = 0; p < d.length; p += 4) { const q = (d[p] >> 4) << 8 | (d[p + 1] >> 4) << 4 | d[p + 2] >> 4; if ((seen[q] = (seen[q] || 0) + 1) > top) { top = seen[q]; bg = [d[p], d[p + 1], d[p + 2]]; } }
    let best = -1, c = null; for (let p = 0; p < d.length; p += 4) { const e = Math.abs(d[p] - bg[0]) + Math.abs(d[p + 1] - bg[1]) + Math.abs(d[p + 2] - bg[2]); if (e > best) { best = e; c = [d[p], d[p + 1], d[p + 2]]; } }
    if (c && best > 90 && (Math.max(...c) - Math.min(...c) > 40 || Math.min(...c) > 200)) i.color = hex(c.map(n => Math.round(n / 8) * 8 > 255 ? 255 : Math.round(n / 8) * 8));
  }
  return (cells || []).map(([x, y]) => { const d = ctx.getImageData(Math.round(x * k), Math.round(y * k), 1, 1).data; return Math.min(d[0], d[1], d[2]) < 248 ? hex([d[0], d[1], d[2]]) : null; });
}

export async function readPage(page, OPS) {
  const vp = page.getViewport({ scale: 1 });
  const [ops, tc] = [await page.getOperatorList(), await page.getTextContent()];
  const names = {};
  const fontOf = id => names[id] ??= (() => { try { const f = page.commonObjs.has(id) && page.commonObjs.get(id); return f ? { n: f.name || '', b: f.bold || f.black, i: f.italic } : { n: '' }; } catch { return { n: '' }; } })();
  const items = [];
  for (const t of tc.items) {
    if (!t.str || !t.str.trim()) continue;
    const m = mul(vp.transform, t.transform);
    if (Math.abs(m[1]) > Math.abs(m[0])) continue; // teks tegak (mis. label sumbu) dilewati
    const size = Math.hypot(m[2], m[3]) || t.height, f = fontOf(t.fontName), st = tc.styles[t.fontName]?.fontFamily || '';
    items.push({ s: t.str, x: m[4], y: m[5], w: t.width, size, bold: !!f.b || /bold|black|heavy|medium|demi/i.test(f.n), italic: !!f.i || /italic|oblique/i.test(f.n), serif: /serif/.test(st) && !/sans/.test(st), mono: /mono/.test(st) });
  }
  return { w: vp.width, h: vp.height, items, images: findImages(ops, OPS, vp), rules: findRules(ops, OPS, vp), colorful: ops.fnArray.some((f, i) => f === OPS.setFillRGBColor && isColor(ops.argsArray[i])) };
}

function findImages(ops, OPS, vp) {
  let ctm = vp.transform; const stack = [], out = [];
  const kinds = new Set([OPS.paintImageXObject, OPS.paintInlineImageXObject, OPS.paintImageMaskXObject]);
  ops.fnArray.forEach((fn, i) => {
    const a = ops.argsArray[i];
    if (fn === OPS.save) stack.push(ctm);
    else if (fn === OPS.restore) ctm = stack.pop() || ctm;
    else if (fn === OPS.transform) ctm = mul(ctm, a);
    else if (fn === OPS.paintFormXObjectBegin) { stack.push(ctm); if (a?.[0]) ctm = mul(ctm, a[0]); }
    else if (fn === OPS.paintFormXObjectEnd) ctm = stack.pop() || ctm;
    else if (kinds.has(fn)) {
      const xs = [ctm[4], ctm[4]+ctm[0], ctm[4]+ctm[2], ctm[4]+ctm[0]+ctm[2]], ys = [ctm[5], ctm[5]+ctm[1], ctm[5]+ctm[3], ctm[5]+ctm[1]+ctm[3]];
      const x = Math.max(0, Math.min(...xs)), y = Math.max(0, Math.min(...ys));
      const w = Math.min(vp.width, Math.max(...xs)) - x, h = Math.min(vp.height, Math.max(...ys)) - y;
      if (w > 12 && h > 12) out.push({ x, y, w, h });
    }
  });
  return out;
}

// Garis mendatar/tegak (termasuk kotak tipis) yang mungkin membentuk tabel: {v: tegak?, p: posisi, a, b: ujung}.
function findRules(ops, OPS, vp) {
  let ctm = vp.transform; const stack = [], out = [];
  const seg = (x0, y0, x1, y1) => { // titik sudah di ruang halaman
    if (Math.abs(x1 - x0) < 0.8 && Math.abs(y1 - y0) > 4) out.push({ v: true, p: (x0 + x1) / 2, a: Math.min(y0, y1), b: Math.max(y0, y1) });
    else if (Math.abs(y1 - y0) < 0.8 && Math.abs(x1 - x0) > 4) out.push({ v: false, p: (y0 + y1) / 2, a: Math.min(x0, x1), b: Math.max(x0, x1) });
  };
  const at = (x, y) => [ctm[0] * x + ctm[2] * y + ctm[4], ctm[1] * x + ctm[3] * y + ctm[5]];
  const strokes = new Set([OPS.stroke, OPS.closeStroke, OPS.fillStroke, OPS.eoFillStroke, OPS.closeFillStroke, OPS.closeEOFillStroke]), fills = new Set([OPS.fill, OPS.eoFill]);
  ops.fnArray.forEach((fn, i) => {
    const a = ops.argsArray[i];
    if (fn === OPS.save) stack.push(ctm);
    else if (fn === OPS.restore) ctm = stack.pop() || ctm;
    else if (fn === OPS.transform) ctm = mul(ctm, a);
    else if (fn === OPS.paintFormXObjectBegin) { stack.push(ctm); if (a?.[0]) ctm = mul(ctm, a[0]); }
    else if (fn === OPS.paintFormXObjectEnd) ctm = stack.pop() || ctm;
    else if (fn === OPS.constructPath && out.length < 20000) {
      const d = a[1]?.[0], stroke = strokes.has(a[0]); if (!d?.length || !(stroke || fills.has(a[0]))) return;
      let sub = [], start = null; const subs = [sub];
      for (let k = 0; k < d.length;) {
        const op = d[k++];
        if (op === 0) { sub = [at(d[k], d[k + 1])]; subs.push(sub); start = sub[0]; k += 2; }
        else if (op === 1) { sub.push(at(d[k], d[k + 1])); k += 2; }
        else if (op === 2) { sub.curve = true; sub.push(at(d[k + 4], d[k + 5])); k += 6; }
        else if (op === 3) { sub.curve = true; sub.push(at(d[k + 2], d[k + 3])); k += 4; }
        else if (op === 4) { if (start) sub.push(start); }
        else return;
      }
      for (const q of subs) {
        if (q.length < 2 || q.curve) continue;
        if (stroke) for (let k = 1; k < q.length; k++) seg(...q[k - 1], ...q[k]);
        else { // isian: hanya kotak yang sangat tipis yang dianggap garis
          const xs = q.map(t => t[0]), ys = q.map(t => t[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
          if (x1 - x0 < 2.6 && y1 - y0 > 4) seg((x0 + x1) / 2, y0, (x0 + x1) / 2, y1); else if (y1 - y0 < 2.6 && x1 - x0 > 4) seg(x0, (y0 + y1) / 2, x1, (y0 + y1) / 2);
        }
      }
    }
  });
  return out;
}

const uniq = (v, tol) => { const o = []; for (const x of v.sort((a, b) => a - b)) if (!o.length || x - o.at(-1) > tol) o.push(x); return o; };
// Susun garis menjadi tabel: {x, y, r, b, xs, ys, cells: [{row, col, rs, cs}]}.
export function ruledTables(rules) {
  const T = 3, left = new Set(rules), out = [];
  const touch = (a, b) => a.v === b.v ? Math.abs(a.p - b.p) < T && a.a < b.b + T && b.a < a.b + T : a.p > b.a - T && a.p < b.b + T && b.p > a.a - T && b.p < a.b + T;
  while (left.size && out.length < 40) {
    const first = left.values().next().value, g = [first]; left.delete(first);
    for (let i = 0; i < g.length; i++) for (const r of left) if (touch(g[i], r)) { g.push(r); left.delete(r); }
    const V = g.filter(r => r.v), H = g.filter(r => !r.v), xs = uniq(V.map(r => r.p), 4), ys = uniq(H.map(r => r.p), 4), R = ys.length - 1, C = xs.length - 1;
    if (C < 1 || R < 1 || C * R < 2 || C > 40 || R > 200) continue;
    const cover = (list, p, a, b) => { let n = 0; for (const [s, e] of list.filter(r => Math.abs(r.p - p) < 4).map(r => [Math.max(a, r.a), Math.min(b, r.b)]).sort((q, w) => q[0] - w[0])) if (e > s) { n += e - Math.max(s, a); a = Math.max(a, e); } return n; };
    const vb = (r, c) => cover(V, xs[c], ys[r], ys[r + 1]) > (ys[r + 1] - ys[r]) * 0.5, hb = (r, c) => cover(H, ys[r], xs[c], xs[c + 1]) > (xs[c + 1] - xs[c]) * 0.5;
    const used = new Set(), cells = [];
    for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {
      if (used.has(r * 100 + c)) continue;
      let cs = 1, rs = 1; while (c + cs < C && !used.has(r * 100 + c + cs) && !vb(r, c + cs)) cs++;
      const open = k => { for (let q = c; q < c + cs; q++) if (hb(k, q) || used.has(k * 100 + q)) return false; return true; };
      while (r + rs < R && open(r + rs)) rs++;
      for (let i = r; i < r + rs; i++) for (let j = c; j < c + cs; j++) used.add(i * 100 + j);
      cells.push({ row: r, col: c, rs, cs });
    }
    if (cells.length > 1) out.push({ x: xs[0], y: ys[0], r: xs[C], b: ys[R], xs, ys, cells, ruled: true });
  }
  return out;
}
// Tabel tanpa garis: minimal tiga baris berurutan dengan kolom yang sejajar.
export function alignedTables(lines) {
  const out = []; let run = [];
  const split = l => { const c = []; for (const i of l.items) { const k = c.at(-1); if (k && i.x - k.r < l.size * 1.5) { k.r = Math.max(k.r, i.x + i.w); k.items.push(i); } else c.push({ x: i.x, r: i.x + i.w, items: [i] }); } return c; };
  const flush = () => {
    const rows = run; run = []; if (rows.length < 3) return;
    const cols = []; for (const c of rows.flatMap(r => r.cells).sort((a, b) => a.x - b.x)) { const k = cols.find(k => c.x < k.r + 2 && c.r > k.x - 2); if (k) { k.x = Math.min(k.x, c.x); k.r = Math.max(k.r, c.r); } else cols.push({ x: c.x, r: c.r }); }
    if (cols.length < 2 || (cols.length === 2 && rows.every(r => /^:/.test(r.cells[1]?.items[0].s.trim() || ':'))) || rows.some(r => r.cells.length > cols.length) || rows.filter(r => r.cells.length >= Math.max(2, cols.length - 1)).length < rows.length * 0.7) return;
    cols.sort((a, b) => a.x - b.x);
    const xs = [cols[0].x - 2, ...cols.slice(1).map(c => c.x - 4), cols.at(-1).r + 6], ys = [...rows.map(r => r.l.y - r.l.size), rows.at(-1).l.y + 3];
    out.push({ x: xs[0], y: ys[0], r: xs.at(-1), b: ys.at(-1), xs, ys, cells: rows.flatMap((_, row) => cols.map((_, col) => ({ row, col, rs: 1, cs: 1 }))) });
  };
  for (const l of lines) {
    const cells = split(l), prev = run.at(-1);
    if (cells.length < 2 || /\.{5,}/.test(l.items.map(i => i.s).join(''))) { flush(); continue; }
    if (prev && l.y - prev.l.y > l.size * 3) flush();
    run.push({ l, cells });
  }
  flush(); return out;
}

// Kelompokkan potongan teks menjadi baris; tiap baris berisi potongan urut kiri-kanan.
export function toLines(items) {
  const lines = [];
  for (const it of [...items].sort((a, b) => a.y - b.y || a.x - b.x)) {
    const l = lines.findLast(l => Math.abs(l.y - it.y) < Math.max(2, Math.min(l.size, it.size) * 0.4));
    if (l) { l.items.push(it); l.size = Math.max(l.size, it.size); }
    else lines.push({ y: it.y, size: it.size, items: [it] });
  }
  for (const l of lines) {
    l.items.sort((a, b) => a.x - b.x);
    l.x = l.items[0].x; l.r = Math.max(...l.items.map(i => i.x + i.w));
  }
  return lines.sort((a, b) => a.y - b.y);
}

// Naskah dua kolom (mis. jurnal): kembalikan posisi celah tengah, atau null.
export function gutter(lines, w) {
  if (lines.length < 12) return null;
  let best = null;
  for (let x = w * 0.4; x <= w * 0.6; x += 3) {
    const cross = lines.filter(l => l.items.some(i => i.x < x - 2 && i.x + i.w > x + 2)).length;
    if (!best || cross < best.cross) best = { x, cross };
  }
  if (best.cross > lines.length * 0.25) return null;
  const width = side => { // rata-rata lebar isi tiap sisi; tabel punya isi pendek, naskah punya isi penuh
    const v = lines.map(l => l.items.filter(i => side ? i.x >= best.x - 2 : i.x + i.w <= best.x + 2)).filter(a => a.length)
      .map(a => a.reduce((n, i) => n + i.w, 0));
    return v.length < 6 ? 0 : v.reduce((a, b) => a + b, 0) / v.length;
  };
  return width(0) > w * 0.27 && width(1) > w * 0.27 ? best.x : null;
}

// Perkiraan lebar kata pertama: bila kata itu tidak muat di baris sebelumnya, berarti barisnya memang penuh.
const wordW = l => { const i = l.items[0], w = i.s.trim().split(/\s+/)[0]; return i.w * Math.min(1, w.length / Math.max(1, i.s.length)) + l.size * 0.7; };

// Urutan baca: baris lebar (judul) tetap utuh, sisanya kolom kiri lalu kolom kanan.
export function readingOrder(all, g) {
  if (!g) return [all];
  const groups = [], cross = l => l.items.some(t => t.x < g - 2 && t.x + t.w > g + 2);
  let buf = [];
  const flush = () => { if (!buf.length) return; for (const s of [0, 1]) groups.push(toLines(buf.flatMap(l => l.items).filter(t => (t.x + t.w / 2 > g) === !!s))); buf = []; };
  for (const l of all) if (cross(l)) { flush(); const last = groups.at(-1); if (last?.wide) last.push(l); else groups.push(Object.assign([l], { wide: true })); } else buf.push(l);
  flush();
  return groups.filter(x => x.length);
}

// Gabungkan baris menjadi paragraf dengan perataan dan format huruf.
export function toParagraphs(lines, left, right) {
  const paras = []; let cur = null, prev = null;
  const colW = right - left;
  for (const l of lines) {
    const runs = [], stops = [];
    let end = null;
    for (const i of l.items) {
      const gap = end == null ? 0 : i.x - end;
      const sep = end == null ? '' : gap > l.size * 1.8 ? '\t' : gap > l.size * 0.14 ? ' ' : '';
      if (sep === '\t') stops.push(i.x - left);
      const last = runs.at(-1), key = [i.bold, i.italic, Math.round(i.size * 2), i.color].join();
      if (last && last.key === key) last.s += (sep && !/\s$/.test(last.s) ? sep : '') + i.s;
      else runs.push({ ...i, s: sep + i.s, key });
      end = i.x + i.w;
    }
    const li = l.x - left, ri = right - l.r;
    const centered = li > colW * 0.06 && Math.abs(li - ri) < Math.max(6, colW * 0.03);
    const tabs = runs.some(r => r.s.includes('\t'));
    const bullet = /^\s*([•▪●○◦‣–-]|\(?\d{1,3}[.)]|\(?[a-zA-Z][.)])\s/.test(l.items.map(i => i.s).join(' ') + ' ');
    const gap = prev ? l.y - prev.y : 0;
    const join = cur && !tabs && !cur.tabs && !bullet && cur.centered === centered &&
      Math.abs(prev.size - l.size) < 1 && gap < l.size * (cur.step ? Math.max(1.35, cur.step / l.size * 1.2) : 2.1) &&
      runs[0].bold === cur.runs.at(-1).bold &&
      (li <= colW * 0.35 || centered || right - prev.r < 4) &&
      (centered ? prev.r - prev.x + wordW(l) > colW * 0.75 : (right - prev.r < Math.max(colW * 0.06, wordW(l)) && li <= cur.lastIndent + l.size * 0.8));
    if (join) {
      const last = cur.runs.at(-1);
      const hy = /[a-z]-$/.test(last.s) && /^[a-z]/.test(runs[0].s);
      if (hy) last.s = last.s.slice(0, -1); else if (!/\s$/.test(last.s)) last.s += ' ';
      if (last.key === runs[0].key) { last.s += runs[0].s; cur.runs.push(...runs.slice(1)); } else cur.runs.push(...runs);
      cur.step ||= gap; cur.n++; cur.end = l.y; cur.full += Math.abs(ri) < 3 ? 1 : 0; cur.indent = Math.min(cur.indent, li);
    } else {
      cur = { runs, stops, end: l.y, centered, tabs, first: li, indent: li, y: l.y - l.size, size: l.size, before: prev ? Math.max(0, gap - l.size * 1.25) : 0, n: 1, full: Math.abs(ri) < 3 ? 1 : 0, right: !centered && li > colW * 0.5 && Math.abs(ri) < 4 };
      paras.push(cur);
    }
    cur.lastIndent = li; prev = l;
  }
  return paras;
}
