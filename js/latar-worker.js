// Memisahkan objek utama dari latarnya (model U²-Net kecil) di thread terpisah.
import * as ort from '../vendor/ai/ort.wasm.min.mjs';
const dir = new URL('../vendor/ai/', import.meta.url).href;
ort.env.wasm.wasmPaths = dir; ort.env.wasm.numThreads = self.crossOriginIsolated ? Math.min(4, navigator.hardwareConcurrency || 2) : 1; ort.env.logLevel = 'error';
const model = ort.InferenceSession.create(dir + 'latar.onnx');
onmessage = async ({ data: { px } }) => { // px: RGBA 320×320
  try {
    const s = await model, N = 320 * 320, x = new Float32Array(N * 3); let max = 1; for (let i = 0; i < px.length; i++) if (i % 4 < 3 && px[i] > max) max = px[i];
    for (let i = 0; i < N; i++) for (let c = 0; c < 3; c++) x[c * N + i] = (px[i * 4 + c] / max - [0.485, 0.456, 0.406][c]) / [0.229, 0.224, 0.225][c];
    const r = await s.run({ [s.inputNames[0]]: new ort.Tensor('float32', x, [1, 3, 320, 320]) }, [s.outputNames[0]]), y = Float32Array.from(r[s.outputNames[0]].data);
    let a = Infinity, b = -Infinity; for (const v of y) { if (v < a) a = v; if (v > b) b = v; } for (let i = 0; i < y.length; i++) y[i] = (y[i] - a) / (b - a || 1);
    postMessage({ y }, [y.buffer]);
  } catch (e) { postMessage({ e: String(e?.message || e) }); }
};
