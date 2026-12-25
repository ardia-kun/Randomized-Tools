// OCR (membaca tulisan dari gambar) dengan Tesseract, sepenuhnya di perangkat pengguna.
import { renderPage, freeCanvas } from './libs.js';
const dir = new URL('../vendor/ocr/', import.meta.url).href;
// Dua halaman sekaligus bila HP punya cukup inti CPU dan memori.
export const OCR_LANES = (navigator.hardwareConcurrency || 2) >= 4 && (navigator.deviceMemory || 4) >= 4 ? 2 : 1;
let lanes = [];
const open = () => { const l = { pct: null, busy: Promise.resolve(), load: 0 }; l.worker = import(dir + 'tesseract.esm.min.js').then(({ default: T }) => T.createWorker(['ind', 'eng'], 1, {
  workerPath: dir + 'worker.min.js', corePath: dir + 'tesseract-core-simd-lstm.wasm.js', langPath: dir.slice(0, -1), gzip: true, workerBlobURL: false,
  logger: m => m.status === 'recognizing text' && l.pct?.(m.progress), errorHandler: () => {}
})).catch(e => { lanes = []; console.error(e); throw new Error('OCR gagal dimuat. Periksa koneksi internet.'); }); lanes.push(l); return l; };
export async function ocrStop() { const all = lanes; lanes = []; for (const l of all) l.worker.then(w => w.terminate()).catch(() => {}); }

// Garis tabel mengganggu OCR: hapus dari gambar, tetapi catat posisinya untuk menyusun tabel.
function stripRules(canvas, scale) {
  const W = canvas.width, H = canvas.height, ctx = canvas.getContext('2d', { willReadFrequently: true }), im = ctx.getImageData(0, 0, W, H), d = im.data, dark = new Uint8Array(W * H), kill = new Uint8Array(W * H), out = [];
  for (let i = 0; i < dark.length; i++) dark[i] = d[i * 4] + d[i * 4 + 1] + d[i * 4 + 2] < 420 ? 1 : 0;
  const MIN = Math.round(scale * 18), THICK = Math.round(scale * 2.4);
  const scan = v => {
    const N = v ? W : H, M = v ? H : W, at = v ? (p, q) => q * W + p : (p, q) => p * W + q, open = [];
    for (let p = 0; p < N; p++) {
      const runs = []; let s = -1, gap = 0;
      for (let q = 0; q <= M; q++) { if (q < M && dark[at(p, q)]) { if (s < 0) s = q; gap = 0; } else if (s >= 0 && (++gap > 2 || q === M)) { if (q - gap + 1 - s >= MIN / 3) runs.push([s, q - gap + 1]); s = -1; } }
      for (const [a, b] of runs) { // sambung potongan yang bergeser sedikit karena scan miring
        const g = open.find(g => p - g.last <= 2 && a < g.b1 + 6 && b > g.a1 - 6);
        if (g) { g.last = p; g.a = Math.min(g.a, a); g.b = Math.max(g.b, b); g.a1 = a; g.b1 = b; g.px += b - a; g.runs.push([p, a, b]); } else open.push({ p0: p, last: p, a, b, a1: a, b1: b, px: b - a, runs: [[p, a, b]] });
      }
    }
    for (const g of open) {
      const len = g.b - g.a; if (len < MIN) continue; const thick = g.px / len; if (thick > THICK || (g.last - g.p0) > THICK + len * 0.05) continue;
      for (const [p, a, b] of g.runs) for (let q = Math.max(0, a - 2); q < Math.min(M, b + 2); q++) for (let z = -2; z <= 2; z++) if (p + z >= 0 && p + z < N) kill[at(p + z, q)] = 1;
      out.push({ v, p: (g.p0 + g.last) / 2 / scale, a: g.a / scale, b: g.b / scale });
    }
  };
  scan(false); scan(true); if (!out.length) return out;
  for (let i = 0; i < kill.length; i++) if (kill[i]) d[i * 4] = d[i * 4 + 1] = d[i * 4 + 2] = 255;
  ctx.putImageData(im, 0, 0); return out;
}

// Hasilnya berbentuk sama dengan readPage: potongan teks beserta posisi dalam titik PDF.
export async function ocrPage(page, pct, say) {
  if (!lanes.length) say?.('Menyiapkan OCR… Pertama kali perlu mengunduh sekitar 8 MB.');
  let l = lanes.find(l => !l.load); if (!l) l = lanes.length < OCR_LANES ? open() : lanes.reduce((a, b) => b.load < a.load ? b : a);
  l.load++; const turn = l.busy, mine = turn.then(() => read(page, pct, l)); l.busy = mine.catch(() => {}); try { return await mine; } finally { l.load--; }
}
async function read(page, pct, l) {
  const w = await l.worker, v = page.getViewport({ scale: 1 });
  const { canvas, scale } = await renderPage(page, 230 / 72); l.pct = pct; pct?.(0); const rules = stripRules(canvas, scale);
  let data; try { ({ data } = await w.recognize(canvas, {}, { text: false, blocks: true })); } finally { l.pct = null; freeCanvas(canvas); }
  const items = [], lines = (data.blocks || []).flatMap(b => b.paragraphs.flatMap(p => p.lines));
  const sizes = [];
  for (const l of lines) {
    const words = l.words.filter(x => x.confidence > 35 && x.text.trim()); if (!words.length) continue;
    const { x0, y0, x1, y1 } = l.baseline, a = l.rowAttributes, slope = x1 > x0 ? (y1 - y0) / (x1 - x0) : 0;
    if (Math.abs(slope) > 0.2) continue;
    const mid = (l.bbox.x0 + l.bbox.x1) / 2, y = (y0 + slope * (mid - x0)) / scale, size = Math.max(4, (a?.rowHeight || a?.row_height || (l.bbox.y1 - l.bbox.y0)) / scale * 0.98);
    sizes.push(size);
    for (const x of words) items.push({ s: x.text, x: x.bbox.x0 / scale, y, w: (x.bbox.x1 - x.bbox.x0) / scale, size, bold: false, italic: false, serif: true, mono: false });
  }
  // Ukuran huruf dari OCR sedikit bergoyang; samakan dengan ukuran yang paling umum.
  sizes.sort((p, q) => p - q); const med = sizes[sizes.length >> 1] || 11;
  for (const i of items) i.size = Math.abs(i.size - med) < med * 0.22 ? Math.round(med * 2) / 2 : Math.round(i.size);
  return { w: v.width, h: v.height, items, images: [], rules, ocr: true };
}
