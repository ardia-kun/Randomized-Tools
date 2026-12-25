// Pustaka dimuat hanya saat dibutuhkan.
import { passwords } from './engine.js';
const root = new URL('../vendor/', import.meta.url).href;
const cache = {};
const script = f => cache[f] ||= new Promise((ok, no) => {
  const s = document.createElement('script');
  s.src = root + f; s.onload = ok;
  s.onerror = () => { delete cache[f]; no(new Error('Gagal memuat ' + f + '. Periksa koneksi internet.')); };
  document.head.append(s);
});
export const docxLib = async () => (await script('docx.min.js'), window.docx);
export const zipLib = async () => (await script('jszip.min.js'), window.JSZip);
export const excelLib = async () => (await script('exceljs.min.js'), window.ExcelJS);
// Font setara: Liberation Sans/Serif ≈ Arial/Times New Roman, Carlito ≈ Calibri.
export const FONTS = Object.fromEntries([['Sans', 'LiberationSans'], ['Serif', 'LiberationSerif'], ['Carlito', 'Carlito']].map(([k, f]) => [k, Object.fromEntries([['normal', 'Regular'], ['bold', 'Bold'], ['italics', 'Italic'], ['bolditalics', 'BoldItalic']].map(([a, b]) => [a, `${root}fonts/${f}-${b}.ttf`]))]));
export const pdfMakeLib = async () => { await script('pdfmake.min.js'); window.pdfMake.setFonts?.(FONTS); window.pdfMake.fonts = FONTS; return window.pdfMake; };
let pj;
export async function openPdf(file) {
  pj ||= import(root + 'pdfjs/pdf.min.mjs').then(m => { m.GlobalWorkerOptions.workerSrc = root + 'pdfjs/pdf.worker.min.mjs'; return m; }).catch(e => { pj = null; throw e; });
  const lib = await pj;
  const task = lib.getDocument({
    data: new Uint8Array(await file.arrayBuffer()), password: passwords.get(file),
    cMapUrl: root + 'pdfjs/cmaps/', cMapPacked: true, fontExtraProperties: true, standardFontDataUrl: root + 'pdfjs/standard_fonts/',
    wasmUrl: root + 'pdfjs/wasm/', iccUrl: root + 'pdfjs/iccs/'
  });
  task.onPassword = (set, reason) => {
    const p = prompt(reason === 2 ? 'Kata sandi salah. Coba lagi:' : 'PDF ini memakai kata sandi. Masukkan kata sandinya:');
    if (p == null) task.destroy(); else { passwords.set(file, p); set(p); }
  };
  const doc = await task.promise;
  return { numPages: doc.numPages, getPage: n => doc.getPage(n), OPS: lib.OPS, close: () => task.destroy() };
}
// Dibatasi 16 juta piksel supaya browser HP tidak kehabisan memori.
export async function renderPage(page, scale) {
  const v1 = page.getViewport({ scale: 1 });
  scale = Math.min(scale, Math.sqrt(16e6 / (v1.width * v1.height)));
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(viewport.width); canvas.height = Math.ceil(viewport.height);
  await page.render({ canvas, viewport, background: '#ffffff' }).promise;
  return { canvas, scale };
}
export const toBlob = (c, type = 'image/png', q) => new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(new Error('gambar terlalu besar untuk browser ini')), type, q));
export const toBytes = async (c, type, q) => new Uint8Array(await (await toBlob(c, type, q)).arrayBuffer());
export const freeCanvas = c => { c.width = c.height = 0; };
