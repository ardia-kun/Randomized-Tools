// Jaringan Real-ESRGAN ringkas (SRVGGNetCompact) di GPU, di thread terpisah supaya halaman tetap lancar.
// WebGPU dicoba dulu karena paling cepat; bila tidak ada atau hasilnya janggal, pakai WebGL.
const dir = new URL('../vendor/ai/', import.meta.url).href;
let weights;
async function load(kind) {
  const T = await import(dir + (kind === 'webgpu' ? 'tf-gpu.js' : 'tf.js'));
  if (kind === 'webgl') T.env().set('WEBGL_DELETE_TEXTURE_THRESHOLD', 64e6); // lepas memori GPU lebih cepat
  if (!await T.setBackend(kind)) throw new Error('tanpa ' + kind); await T.ready();
  if (!weights) {
    const buf = new Uint16Array(await (await fetch(dir + 'upscale.bin')).arrayBuffer()); weights = new Float32Array(buf.length);
    for (let i = 0; i < buf.length; i++) { const h = buf[i], e = h >> 10 & 31, m = h & 1023, s = h >> 15 ? -1 : 1; weights[i] = e ? s * 2 ** (e - 15) * (1 + m / 1024) : s * m / 1024 * 2 ** -14; }
  }
  let p = 0; const take = n => weights.slice(p, p += n), conv = (i, o) => ({ w: T.tensor4d(take(9 * i * o), [3, 3, i, o]), b: T.tensor1d(take(o)) }), act = () => T.tensor1d(take(64));
  const layers = [[conv(3, 64), act()]]; for (let i = 0; i < 32; i++) layers.push([conv(64, 64), act()]); const last = conv(64, 48);
  if (p !== weights.length) throw new Error('data model tidak lengkap');
  return { kind, async run(a, N) {
    const x = T.tensor4d(a, [1, N, N, 3]), y = T.tidy(() => { let y = x; for (const [c, k] of layers) y = T.prelu(T.add(T.conv2d(y, c.w, 1, 'same'), c.b), k); y = T.depthToSpace(T.add(T.conv2d(y, last.w, 1, 'same'), last.b), 4, 'NHWC'); return T.clipByValue(T.add(y, T.image.resizeNearestNeighbor(x, [N * 4, N * 4])), 0, 1); });
    const r = await y.data(); T.dispose([x, y]); return r;
  } };
}
// Hasil yang benar selalu mirip gambar asalnya; driver GPU yang bermasalah menghasilkan warna acak.
async function sane(net) { const N = 32, a = new Float32Array(N * N * 3); for (let i = 0; i < a.length; i++) a[i] = .5 + .4 * Math.sin(i / 97); const r = await net.run(a, N); let e = 0; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) for (let c = 0; c < 3; c++) e += Math.abs(r[((y * 4 + 1) * N * 4 + x * 4 + 1) * 3 + c] - a[(y * N + x) * 3 + c]); return e / a.length < .12; }
let net = (async () => {
  if (navigator.gpu) try { if (await navigator.gpu.requestAdapter()) { const n = await load('webgpu'); if (await sane(n)) return n; } } catch (e) { console.warn('WebGPU dilewati:', e.message); }
  return load('webgl');
})(); net.catch(() => {});
onmessage = async ({ data: { a, N } }) => {
  try { const n = await net; if (!a) return postMessage({ kind: n.kind }); const r = await n.run(a, N); postMessage({ r }, [r.buffer]); } catch (e) { postMessage({ e: String(e?.message || e) }); }
};
