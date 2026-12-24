// Membaca susunan teks & gambar dari halaman PDF (koordinat titik, y ke bawah).
const mul = (a, b) => [a[0]*b[0]+a[2]*b[1], a[1]*b[0]+a[3]*b[1], a[0]*b[2]+a[2]*b[3], a[1]*b[2]+a[3]*b[3], a[0]*b[4]+a[2]*b[5]+a[4], a[1]*b[4]+a[3]*b[5]+a[5]];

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
  return { w: vp.width, h: vp.height, items, images: findImages(ops, OPS, vp) };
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
      const last = runs.at(-1), key = [i.bold, i.italic, Math.round(i.size * 2)].join();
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
      (centered || (right - prev.r < Math.max(colW * 0.06, wordW(l)) && li <= cur.lastIndent + l.size * 0.8));
    if (join) {
      const last = cur.runs.at(-1);
      const hy = /[a-z]-$/.test(last.s) && /^[a-z]/.test(runs[0].s);
      if (hy) last.s = last.s.slice(0, -1); else if (!/\s$/.test(last.s)) last.s += ' ';
      if (last.key === runs[0].key) { last.s += runs[0].s; cur.runs.push(...runs.slice(1)); } else cur.runs.push(...runs);
      cur.step ||= gap; cur.n++; cur.full += Math.abs(ri) < 3 ? 1 : 0; cur.indent = Math.min(cur.indent, li);
    } else {
      cur = { runs, stops, centered, tabs, first: li, indent: li, y: l.y - l.size, size: l.size, before: prev ? Math.max(0, gap - l.size * 1.25) : 0, n: 1, full: Math.abs(ri) < 3 ? 1 : 0, right: !centered && li > colW * 0.5 && Math.abs(ri) < 4 };
      paras.push(cur);
    }
    cur.lastIndent = li; prev = l;
  }
  return paras;
}
