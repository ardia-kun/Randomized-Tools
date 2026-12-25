// Fungsi bersama untuk tool foto.
import { call } from './engine.js';
import { UserError } from './ui.js';
export const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
export const pixels = c => c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height);
export async function loadPhoto(file, max) {
  const url = URL.createObjectURL(file), im = new Image(); im.src = url;
  try { await im.decode(); } catch { throw new UserError(`"${file.name}" tidak bisa dibaca sebagai gambar.`); } finally { URL.revokeObjectURL(url); }
  const W = im.naturalWidth || 1000, H = im.naturalHeight || 1000, k = Math.min(1, max / Math.max(W, H)), c = canvas(W * k, H * k), x = c.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high'; x.drawImage(im, 0, 0, c.width, c.height); return c;
}
export function fromPixels(px, w, h) { const c = canvas(w, h); c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(px.buffer, px.byteOffset, px.length), w, h), 0, 0); return c; }
let worker;
export function cutoutStop() { worker?.terminate(); worker = null; }
export async function cutout(photo, say) { // → kanvas dengan latar transparan
  if (!worker) { say?.('Menyiapkan AI… Pertama kali perlu mengunduh sekitar 9 MB.'); worker = new Worker(new URL('./latar-worker.js', import.meta.url), { type: 'module' }); } else say?.('Memisahkan latar…');
  const s = canvas(320, 320), x = s.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(photo, 0, 0, 320, 320);
  const mask = await new Promise((ok, no) => {
    const fail = () => { worker?.terminate(); worker = null; no(new Error('AI gagal dimuat. Periksa koneksi internet.')); };
    worker.onmessage = ({ data }) => data.e ? (console.error(data.e), fail()) : ok(data.y); worker.onerror = e => { e.preventDefault?.(); fail(); }; worker.postMessage({ px: pixels(s).data });
  });
  // Tepi dihaluskan di ukuran sedang, lalu dipakai sebagai masker foto ukuran penuh.
  say?.('Merapikan tepi…'); const k = Math.min(1, 1200 / Math.max(photo.width, photo.height)), m = canvas(photo.width * k, photo.height * k); m.getContext('2d', { willReadFrequently: true }).drawImage(photo, 0, 0, m.width, m.height);
  const im = pixels(m), a = await call('matte', im.data, m.width, m.height, mask, 320, 320), d = im.data; for (let i = 0; i < a.length; i++) d[i * 4 + 3] = a[i]; m.getContext('2d').putImageData(im, 0, 0);
  const c = canvas(photo.width, photo.height), z = c.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(photo, 0, 0); z.globalCompositeOperation = 'destination-in'; z.drawImage(m, 0, 0, c.width, c.height); return c;
}
export function withAlpha(photo, a) { const im = pixels(photo); for (let i = 0; i < a.length; i++) im.data[i * 4 + 3] = Math.min(im.data[i * 4 + 3], a[i]); const c = canvas(photo.width, photo.height); c.getContext('2d').putImageData(im, 0, 0); return c; }
// Latar polos (logo, tanda tangan): warna tepi gambar dijadikan transparan.
export function colorKey(photo, tol) {
  const { data: d } = pixels(photo), W = photo.width, H = photo.height, a = new Uint8Array(W * H), seen = {}; let top = 0, bg = [255, 255, 255];
  const look = i => { const q = (d[i] >> 3) << 10 | (d[i + 1] >> 3) << 5 | d[i + 2] >> 3; if ((seen[q] = (seen[q] || 0) + 1) > top) { top = seen[q]; bg = [d[i], d[i + 1], d[i + 2]]; } };
  for (let x = 0; x < W; x++) { look(x * 4); look(((H - 1) * W + x) * 4); } for (let y = 0; y < H; y++) { look(y * W * 4); look((y * W + W - 1) * 4); }
  for (let i = 0; i < a.length; i++) { const e = Math.max(Math.abs(d[i * 4] - bg[0]), Math.abs(d[i * 4 + 1] - bg[1]), Math.abs(d[i * 4 + 2] - bg[2])); a[i] = Math.max(0, Math.min(255, (e - tol) / Math.max(10, tol) * 255)); }
  return withAlpha(photo, a);
}
