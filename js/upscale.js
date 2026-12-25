// Upscale foto dengan Real-ESRGAN versi ringkas (SRVGGNetCompact), dijalankan di GPU lewat WebGL.
import { canvas, pixels } from './photo.js';
import { UserError } from './ui.js';
const dir = new URL('../vendor/ai/', import.meta.url).href;
let net;
async function load() {
  const T = await import(dir + 'tf.js');
  if (!await T.setBackend('webgl').catch(() => false)) throw new UserError('Browser ini tidak mendukung pemrosesan GPU (WebGL), jadi upscale tidak bisa dijalankan.');
  await T.ready();
  const buf = new Uint16Array(await (await fetch(dir + 'upscale.bin')).arrayBuffer()), f = new Float32Array(buf.length);
  for (let i = 0; i < f.length; i++) { const h = buf[i], e = h >> 10 & 31, m = h & 1023, s = h >> 15 ? -1 : 1; f[i] = e ? s * 2 ** (e - 15) * (1 + m / 1024) : s * m / 1024 * 2 ** -14; }
  let p = 0; const take = n => f.subarray(p, p += n), conv = (i, o) => ({ w: T.tensor4d(take(9 * i * o), [3, 3, i, o]), b: T.tensor1d(take(o)) }), act = () => T.tensor1d(take(64));
  const layers = [[conv(3, 64), act()]]; for (let i = 0; i < 32; i++) layers.push([conv(64, 64), act()]); const last = conv(64, 48);
  if (p !== f.length) throw new Error('data model tidak lengkap');
  return { T, run(x) { return T.tidy(() => { let y = x; for (const [c, a] of layers) y = T.prelu(T.add(T.conv2d(y, c.w, 1, 'same'), c.b), a); y = T.depthToSpace(T.add(T.conv2d(y, last.w, 1, 'same'), last.b), 4, 'NHWC'); return T.clipByValue(T.add(y, T.image.resizeNearestNeighbor(x, [x.shape[1] * 4, x.shape[2] * 4])), 0, 1); }); } };
}
export async function upscale(photo, factor, say, stopped) {
  say('Menyiapkan AI…'); net ||= load().catch(e => { net = null; throw e; }); const { T, run } = await net;
  const W = photo.width, H = photo.height, out = canvas(W * factor, H * factor), ox = out.getContext('2d'), S = 160, P = 10, { data } = pixels(photo), n = Math.ceil(W / S) * Math.ceil(H / S); let k = 0, t0 = 0; ox.imageSmoothingQuality = 'high';
  for (let y = 0; y < H; y += S) for (let x = 0; x < W; x += S) {
    if (stopped()) return null;
    if (k === 1) t0 = performance.now(); const left = k > 1 ? Math.ceil((performance.now() - t0) / (k - 1) * (n - k) / 1000) : 0; say(`Mempertajam bagian ${k + 1} dari ${n}${left > 3 ? ` · sekitar ${left > 90 ? Math.round(left / 60) + ' menit' : left + ' detik'} lagi` : ''}`, k / n); k++;
    const w = Math.min(S, W - x), h = Math.min(S, H - y), N = S + 2 * P, a = new Float32Array(N * N * 3); // ukuran ubin tetap; tepi foto diulang
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const s = (Math.max(0, Math.min(H - 1, y + j - P)) * W + Math.max(0, Math.min(W - 1, x + i - P))) * 4, q = (j * N + i) * 3; a[q] = data[s] / 255; a[q + 1] = data[s + 1] / 255; a[q + 2] = data[s + 2] / 255; }
    const xt = T.tensor4d(a, [1, N, N, 3]), yt = run(xt), r = await yt.data(); T.dispose([xt, yt]);
    const im = new ImageData(w * 4, h * 4); for (let j = 0; j < h * 4; j++) for (let i = 0; i < w * 4; i++) { const s = ((j + P * 4) * N * 4 + i + P * 4) * 3, q = (j * w * 4 + i) * 4; im.data[q] = r[s] * 255 + .5; im.data[q + 1] = r[s + 1] * 255 + .5; im.data[q + 2] = r[s + 2] * 255 + .5; im.data[q + 3] = 255; }
    const t = canvas(w * 4, h * 4); t.getContext('2d').putImageData(im, 0, 0); ox.drawImage(t, x * factor, y * factor, w * factor, h * factor); await new Promise(z => setTimeout(z));
  }
  return out;
}
