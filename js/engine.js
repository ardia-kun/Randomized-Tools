// Jembatan ke mesin Rust/WebAssembly.
import { UserError } from './ui.js';
let w, n = 0; const wait = new Map();
function reset(msg) { w?.terminate(); w = null; wait.forEach(p => p.no(new Error(msg))); wait.clear(); }
// Lepas memori mesin saat pengguna pindah tool.
export function rest() { if (w && !wait.size) { w.terminate(); w = null; } }
export function call(fn, ...args) {
  if (!w) {
    w = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    w.onmessage = ({ data }) => { const p = wait.get(data.id); wait.delete(data.id); if (!data.e) return p?.ok(data.r); p?.no(Object.assign(new Error(data.e.message), { index: data.e.index })); if (data.e.fatal) reset('mesin dimulai ulang, coba lagi'); };
    w.onerror = e => { e.preventDefault?.(); reset('mesin dokumen gagal dimuat. Muat ulang halaman, atau perbarui browser.'); };
  }
  return new Promise((ok, no) => { const id = ++n; wait.set(id, { ok, no }); w.postMessage({ id, fn, args }); });
}
export const passwords = new WeakMap(); // kata sandi yang sudah dimasukkan, per file, hanya di memori
export const bytes = async f => new Uint8Array(await f.arrayBuffer());
// Panggil mesin untuk file yang mungkin terkunci; tanya kata sandi bila perlu.
export async function withFiles(files, fn) {
  const data = await Promise.all(files.map(bytes));
  for (let tries = 0; ; tries++) {
    try { return await fn(data, files.map(f => passwords.get(f) || '')); }
    catch (e) {
      const f = files[e.index || 0];
      if (e.message === 'BAD_PDF') throw new UserError(`"${f.name}" rusak atau bukan PDF.`);
      if (e.message !== 'PASSWORD') throw e;
      const p = tries < 5 ? prompt(`${passwords.get(f) ? 'Kata sandi salah. ' : ''}Kata sandi untuk "${f.name}":`) : null;
      if (p == null) throw new UserError(`"${f.name}" butuh kata sandi yang benar.`);
      passwords.set(f, p);
    }
  }
}
export const pdfBlob = b => new Blob([b], { type: 'application/pdf' });
// Huruf di luar font bawaan PDF (emoji, aksara Jawa, dll.) dijadikan gambar.
export async function textPng(text, size, hex, bold, family = 'Helvetica, Arial, sans-serif') {
  const k = 4, c = document.createElement('canvas'), x = c.getContext('2d'), font = `${bold ? 700 : 400} ${size * k}px ${family}`;
  x.font = font; c.width = Math.ceil(x.measureText(text).width + 2 * k); c.height = Math.ceil(size * 1.5 * k);
  x.font = font; x.fillStyle = hex; x.fillText(text, 0, size * k);
  const b = await new Promise(r => c.toBlob(r));
  return { data: await bytes(b), w: c.width / k, h: c.height / k, down: size * 0.5 }; // down: jarak garis dasar ke tepi bawah
}
