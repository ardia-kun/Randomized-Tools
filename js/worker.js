// Mesin Rust berjalan di thread terpisah supaya tampilan tetap lancar.
import init, * as E from '../wasm/engine.js';
const ready = init({ module_or_path: new URL('../wasm/engine_bg.wasm', import.meta.url) });
const blobs = list => { const b = new E.Blobs(); list.forEach(x => b.push(x)); return b; };
const API = {
  build(files, pws, plan) { const j = new E.Job(); try { files.forEach((f, i) => { try { j.add(f, pws[i]); } catch (e) { throw Object.assign(e, { index: i }); } }); return j.build(new Uint32Array(plan)); } finally { j.free(); } },
  counts(files, pws) { return files.map((f, i) => { const j = new E.Job(); try { return j.add(f, pws[i]); } catch (e) { throw Object.assign(e, { index: i }); } finally { j.free(); } }); },
  overlay(data, pw, ops, list) { const b = blobs(list); try { return E.overlay(data, pw, JSON.stringify(ops), b); } finally { b.free(); } },
  flatten(data, pw, pages, list) { const b = blobs(list); try { return E.flatten(data, pw, new Uint32Array(pages), b); } finally { b.free(); } },
  images_to_pdf(lay, list) { const b = blobs(list); try { return E.images_to_pdf(JSON.stringify(lay), b); } finally { b.free(); } },
  tables_to_xlsx: (p, loc, one) => E.tables_to_xlsx(JSON.stringify(p), loc, one),
  measure: (list, bold) => list.map(s => ({ ok: E.can_encode(s), w: E.text_width(s, bold) })),
  compress: E.compress, unlock: E.unlock, protect: E.protect, qr: E.qr
};
onmessage = async ({ data: { id, fn, args } }) => {
  try { await ready; const r = API[fn](...args); postMessage({ id, r }, r?.buffer ? [r.buffer] : []); }
  catch (e) { postMessage({ id, e: { message: String(e?.message || e), index: e?.index, fatal: e instanceof WebAssembly.RuntimeError } }); }
};
