import { h, svgEl, dropzone, output, run, field, select, toast } from '../ui.js';
import * as L from '../libs.js';
import { call, pdfBlob } from '../engine.js';
import { loadPhoto, canvas, pixels, fromPixels } from '../photo.js';
import { ocrPdf } from './convert.js';
import { ocrStop } from '../ocr.js';

const MODES = [['1', 'Jernih (berwarna)'], ['2', 'Abu-abu'], ['3', 'Hitam putih'], ['0', 'Foto asli']];
// Masuk sedikit dari tepi supaya alas meja tidak ikut.
const inset = q => { const cx = (q[0] + q[2] + q[4] + q[6]) / 4, cy = (q[1] + q[3] + q[5] + q[7]) / 4; return q.map((v, i) => v + ((i % 2 ? cy : cx) - v) * .016); };
export default function (root) {
  const pages = [], out = output(), wrap = h('div', { class: 'thumbs' }), edit = h('div'), mode = select(MODES), ocr = h('input', { type: 'checkbox' }), busy = h('div'); let dead = false, chain = Promise.resolve();
  const cam = h('input', { type: 'file', accept: 'image/*', capture: 'environment', onchange: () => { add([...cam.files]); cam.value = ''; } }), camBtn = h('label', { class: 'btn pri cam' }, cam, 'Ambil foto');
  const drop = dropzone({ accept: '.jpg,.jpeg,.png,.webp', multiple: true, small: true, label: 'Pilih dari galeri', onfiles: add });
  const btn = h('button', { class: 'pri', onclick: () => run(btn, out, async () => {
    const lay = [], blobs = [];
    for (const [i, p] of pages.entries()) { out.progress(`Halaman ${i + 1} dari ${pages.length}`, i / pages.length); const c = await flat(p, 2200), land = c.width > c.height, [pw, ph] = land ? [841.89, 595.28] : [595.28, 841.89], k = Math.min(pw / c.width, ph / c.height); lay.push({ pw, ph, x: (pw - c.width * k) / 2, y: (ph - c.height * k) / 2, w: c.width * k, h: c.height * k }); blobs.push(await L.toBytes(c, 'image/jpeg', p.mode > 1 ? .8 : .86)); L.freeCanvas(c); }
    const pdf = pdfBlob(await call('images_to_pdf', lay, blobs)); if (ocr.checked) return ocrPdf(new File([pdf], 'scan.pdf'), {}, out); out.done(pdf, 'scan.pdf', pages.length + ' halaman');
  }) }, 'Simpan PDF');
  const bar = h('div', { class: 'panel', hidden: true }, h('div', { class: 'row' }, field('Tampilan', mode), h('label', { class: 'ck' }, ocr, 'Bisa dicari dan disalin (OCR)')), h('div', { class: 'row end' }, btn));
  root.append(h('div', { class: 'two' }, camBtn, drop), busy, edit, wrap, bar, out.el, h('p', { class: 'hint', style: 'margin-top:14px' }, 'Letakkan kertas di alas yang lebih gelap supaya tepinya mudah dikenali.'));
  mode.onchange = () => { pages.forEach(p => { p.mode = +mode.value; thumb(p); }); out.clear(); };

  function add(files) { for (const f of files) chain = chain.then(() => dead || one(f)).catch(e => { console.error(e); toast(e.message); }).finally(() => busy.replaceChildren()); }
  async function one(f) {
    busy.replaceChildren(h('div', { class: 'prog ind' }, 'Mencari tepi kertas…', h('i'))); const src = await loadPhoto(f, 3000), k = 400 / Math.max(src.width, src.height), s = canvas(src.width * k, src.height * k); s.getContext('2d').drawImage(src, 0, 0, s.width, s.height);
    const q = Array.from(await call('find_quad', pixels(s).data, s.width, s.height)), p = { src, found: q.length === 8, q: q.length === 8 ? inset(q) : [0, 0, 1, 0, 1, 1, 0, 1], mode: +mode.value }; if (!p.found) toast('Tepi kertas tidak ditemukan. Ketuk halamannya untuk mengatur sudut.');
    const no = h('div', { class: 'no' }); p.cv = h('canvas'); p.no = no; const mv = d => { const a = pages.indexOf(p), b = a + d; if (b < 0 || b >= pages.length) return; pages.splice(a, 1); pages.splice(b, 0, p); wrap.replaceChildren(...pages.map(x => x.el)); sync(); };
    p.el = h('div', { class: 'th' }, h('button', { class: 'pv', 'aria-label': 'Atur sudut halaman', onclick: () => corners(p) }, p.cv), no, h('div', { class: 'ctl' }, h('button', { title: 'Majukan', 'aria-label': 'Majukan halaman', onclick: () => mv(-1) }, '←'), h('button', { title: 'Putar', 'aria-label': 'Putar halaman', onclick: () => { p.q = [...p.q.slice(6), ...p.q.slice(0, 6)]; thumb(p); out.clear(); } }, '⟳'), h('button', { title: 'Hapus', 'aria-label': 'Hapus halaman', onclick: () => { pages.splice(pages.indexOf(p), 1); p.el.remove(); sync(); } }, '✕'), h('button', { title: 'Mundurkan', 'aria-label': 'Mundurkan halaman', onclick: () => mv(1) }, '→')));
    pages.push(p); wrap.append(p.el); sync(); await thumb(p);
  }
  function sync() { pages.forEach((p, i) => { p.no.textContent = 'Halaman ' + (i + 1); }); bar.hidden = !pages.length; out.clear(); }
  function dims(p, max) { const { src: { width: W, height: H }, q } = p, d = (a, b) => Math.hypot((q[a] - q[b]) * W, (q[a + 1] - q[b + 1]) * H); let w = (d(0, 2) + d(6, 4)) / 2, ht = (d(0, 6) + d(2, 4)) / 2; const r = Math.max(w, ht) / Math.min(w, ht); if (p.found && r > 1.24 && r < 1.58) w > ht ? ht = w / Math.SQRT2 : w = ht / Math.SQRT2; const k = Math.min(1, max / Math.max(w, ht)); return [Math.max(8, Math.round(w * k)), Math.max(8, Math.round(ht * k))]; }
  async function flat(p, max) { const im = p.src, [w, ht] = dims(p, max), px = await call('warp', pixels(im).data, im.width, im.height, new Float32Array(p.q.map((v, i) => v * (i % 2 ? im.height : im.width))), w, ht, p.mode); return fromPixels(px, w, ht); }
  async function thumb(p) { const my = p.t = (p.t || 0) + 1, c = await flat(p, 700); if (my !== p.t) return; p.cv.width = c.width; p.cv.height = c.height; p.cv.getContext('2d').drawImage(c, 0, 0); }
  function corners(p) {
    const W = p.src.width, H = p.src.height, k = Math.min(1, 1100 / Math.max(W, H)), c = canvas(W * k, H * k); c.getContext('2d').drawImage(p.src, 0, 0, c.width, c.height); const svg = svgEl('svg', { viewBox: `0 0 ${W} ${H}`, class: 'draw' }), poly = svgEl('polygon', { fill: '#0b6a5b33', stroke: '#19c3a6', 'stroke-width': Math.max(W, H) / 250 }), dots = [0, 1, 2, 3].map(() => svgEl('circle', { r: Math.max(W, H) / 32, fill: '#fff9', stroke: '#19c3a6', 'stroke-width': Math.max(W, H) / 160 })), q = p.q.slice(); svg.append(poly, ...dots);
    const draw = () => { poly.setAttribute('points', [0, 2, 4, 6].map(i => `${q[i] * W},${q[i + 1] * H}`).join(' ')); dots.forEach((d, i) => { d.setAttribute('cx', q[i * 2] * W); d.setAttribute('cy', q[i * 2 + 1] * H); }); }; draw();
    let on = -1; const at = e => { const r = svg.getBoundingClientRect(); return [Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)), Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))]; };
    svg.onpointerdown = e => { const [x, y] = at(e); let b = 9; for (let i = 0; i < 4; i++) { const d = Math.hypot((q[i * 2] - x) * W, (q[i * 2 + 1] - y) * H) / Math.max(W, H); if (d < b) { b = d; on = i; } } svg.setPointerCapture(e.pointerId); }; svg.onpointermove = e => { if (on < 0) return; [q[on * 2], q[on * 2 + 1]] = at(e); draw(); }; svg.onpointerup = svg.onpointercancel = () => { on = -1; };
    edit.replaceChildren(h('div', { class: 'panel' }, h('b', {}, 'Seret titik ke sudut kertas'), h('div', { class: 'stage', style: `max-width:min(100%,calc(62vh*${W / H}))` }, c, svg), h('div', { class: 'row' }, h('button', { class: 'pri', onclick: () => { p.q = q; p.found = true; edit.replaceChildren(); thumb(p); out.clear(); } }, 'Terapkan'), h('button', { onclick: () => { q.splice(0, 8, 0, 0, 1, 0, 1, 1, 0, 1); draw(); } }, 'Pakai seluruh foto'), h('button', { onclick: () => edit.replaceChildren() }, 'Batal')))); edit.scrollIntoView({ block: 'start' });
  }
  return () => { dead = true; out.clear(); ocrStop(); };
}
