// Memotong foto menjadi ubin, mengirimnya ke upscale-worker.js, lalu menyusun hasilnya.
import { canvas, pixels } from './photo.js';
import { UserError } from './ui.js';
let worker;
export function upscaleStop() { worker?.terminate(); worker = null; }
const ask = m => new Promise((ok, no) => { worker.onmessage = ({ data }) => data.e ? no(new Error(data.e)) : ok(data); worker.onerror = e => { e.preventDefault?.(); no(new Error('AI gagal dimuat. Periksa koneksi internet.')); }; worker.postMessage(m, m.a ? [m.a.buffer] : []); });
export async function upscale(photo, W2, say, stopped) { // W2: lebar hasil
  say('Menyiapkan AI…'); worker ||= new Worker(new URL('./upscale-worker.js', import.meta.url), { type: 'module' });
  try { await ask({}); } catch (e) { console.error(e); upscaleStop(); throw new UserError('AI tidak bisa dijalankan. Browser ini mungkin tidak mendukung pemrosesan GPU, atau internetnya terputus.'); }
  const W = photo.width, H = photo.height, F = W2 / W, out = canvas(W2, H * F), ox = out.getContext('2d'), S = 128, P = 8, N = S + 2 * P, { data } = pixels(photo), n = Math.ceil(W / S) * Math.ceil(H / S); let k = 0, t0 = 0; ox.imageSmoothingQuality = 'high';
  for (let y = 0; y < H; y += S) for (let x = 0; x < W; x += S) {
    if (stopped()) { upscaleStop(); return null; }
    if (k === 1) t0 = performance.now(); const left = k > 1 ? Math.ceil((performance.now() - t0) / (k - 1) * (n - k) / 1000) : 0; say(`Mempertajam ${Math.round(k / n * 100)}%${left > 3 ? ` · sekitar ${left > 90 ? Math.round(left / 60) + ' menit' : left + ' detik'} lagi` : ''}`, k / n); k++;
    const w = Math.min(S, W - x), h = Math.min(S, H - y), a = new Float32Array(N * N * 3); // tepi foto diulang
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const s = (Math.max(0, Math.min(H - 1, y + j - P)) * W + Math.max(0, Math.min(W - 1, x + i - P))) * 4, q = (j * N + i) * 3; a[q] = data[s] / 255; a[q + 1] = data[s + 1] / 255; a[q + 2] = data[s + 2] / 255; }
    const { r } = await ask({ a, N }); if (stopped()) { upscaleStop(); return null; }
    const im = new ImageData(w * 4, h * 4), d = im.data; for (let j = 0; j < h * 4; j++) { let s = ((j + P * 4) * N * 4 + P * 4) * 3, q = j * w * 16; for (let i = 0; i < w * 4; i++) { d[q++] = r[s++] * 255 + .5; d[q++] = r[s++] * 255 + .5; d[q++] = r[s++] * 255 + .5; d[q++] = 255; } }
    const t = canvas(w * 4, h * 4); t.getContext('2d').putImageData(im, 0, 0);
    const x0 = Math.round(x * F), y0 = Math.round(y * F); ox.drawImage(t, x0, y0, Math.round((x + w) * F) - x0, Math.round((y + h) * F) - y0); t.width = t.height = 0;
  }
  return out;
}
