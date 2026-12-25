import { h, run, baseName, UserError } from '../ui.js';
import * as L from '../libs.js';
import { call, bytes, passwords, pdfBlob, textPng } from '../engine.js';
import { single } from './pages.js';

export default root => single(root, (box, file, doc, out) => {
  const wrap = h('div'), btn = h('button', { class: 'pri', onclick: () => run(btn, out, save) }, 'Simpan PDF'), info = h('span', { class: 'hint' }), values = new Map(), radios = new Map(), views = []; let dead = false, io;
  box.append(h('div', { class: 'edbar row' }, btn, info), out.el, wrap, h('p', { class: 'hint', style: 'margin-top:14px' }, 'Setelah disimpan, isian menyatu dengan halaman dan kolomnya tidak bisa diubah lagi. Simpan juga file aslinya.'));
  (async () => {
    let total = 0; out.progress('Mencari kolom formulir…');
    for (let i = 1; i <= doc.numPages && !dead; i++) {
      const p = await doc.getPage(i), v = p.getViewport({ scale: 1 }), list = (await p.getAnnotations()).filter(a => a.subtype === 'Widget' && !a.hidden && !a.pushButton && ['Tx', 'Btn', 'Ch'].includes(a.fieldType)), stage = h('div', { class: 'stage form', style: `aspect-ratio:${v.width}/${v.height}` }); if (!list.length) continue; total += list.length;
      const view = { i, p, W: v.width, H: v.height, stage, fields: [] }; views.push(view);
      for (const a of list) {
        const r = [...v.convertToViewportPoint(a.rect[0], a.rect[1]), ...v.convertToViewportPoint(a.rect[2], a.rect[3])], x = Math.min(r[0], r[2]), y = Math.min(r[1], r[3]), w = Math.abs(r[2] - r[0]), ht = Math.abs(r[3] - r[1]), id = a.fieldName || a.id, label = a.alternativeText || a.fieldName || 'Kolom', size = a.defaultAppearanceData?.fontSize || (a.multiLine ? Math.min(11, ht * .7) : Math.max(5, Math.min(12, ht * .68))), F = { a, x, y, w, h: ht, size, id }, st = `left:${x / v.width * 100}%;top:${y / v.height * 100}%;width:${w / v.width * 100}%;height:${ht / v.height * 100}%;font-size:${size / v.width * 100}cqw`, set = z => { values.set(id, z); views.forEach(q => q.fields.forEach(f => f !== F && f.id === id && f.a.fieldType !== 'Btn' && f.el.value !== z && (f.el.value = z))); out.clear(); };
        const dis = a.readOnly, first = Array.isArray(a.fieldValue) ? a.fieldValue[0] : a.fieldValue;
        if (a.fieldType === 'Tx') { F.el = h(a.multiLine ? 'textarea' : 'input', { 'aria-label': label, title: label, style: st + (a.textAlignment ? `;text-align:${['left', 'center', 'right'][a.textAlignment]}` : ''), maxlength: a.maxLen || null, disabled: dis, value: first || '', autocomplete: 'off', oninput: () => set(F.el.value) }); if (!values.has(id)) values.set(id, first || ''); }
        else if (a.fieldType === 'Ch') { const opts = (a.options || []).map(o => [o.exportValue, o.displayValue]); F.opts = Object.fromEntries(opts); F.el = h('select', { 'aria-label': label, style: st, disabled: dis, onchange: () => set(F.el.value) }, h('option', { value: '' }, ''), opts.map(([z, t]) => h('option', { value: z }, t))); F.el.value = first ?? ''; if (!values.has(id)) values.set(id, F.el.value); }
        else { const radio = a.radioButton, own = radio ? a.buttonValue : a.exportValue, on = first === own && own != null && first !== 'Off'; F.el = h('input', { type: radio ? 'radio' : 'checkbox', name: 'f-' + id, 'aria-label': label + (radio ? ' ' + own : ''), title: label, style: st, disabled: dis, onchange: () => out.clear() }); F.el.checked = on; if (radio) (radios.get(id) || radios.set(id, []).get(id)).push(F); }
        view.fields.push(F); stage.append(F.el);
      }
      wrap.append(h('p', { class: 'hint', style: 'margin-top:14px' }, 'Halaman ' + i), stage);
    }
    if (dead) return; if (!total) { btn.hidden = true; return out.error(new UserError('PDF ini tidak punya kolom formulir. Pakai Edit PDF untuk menambahkan teks di halamannya.')); }
    info.textContent = total + ' kolom'; out.clear();
    io = new IntersectionObserver(es => es.forEach(async e => { if (!e.isIntersecting) return; io.unobserve(e.target); const q = views.find(z => z.stage === e.target); const { canvas } = await L.renderPage(q.p, Math.min(2.5, 820 * Math.min(2, devicePixelRatio) / q.W)); if (!dead) q.stage.prepend(canvas); }), { rootMargin: '500px' }); views.forEach(q => io.observe(q.stage));
  })().catch(e => out.error(e));

  async function save() {
    const plan = [], blobs = [];
    for (const { i, fields } of views) {
      const ops = [];
      for (const f of fields) {
        const { a, x, y, w, h: ht } = f, m = Math.min(w, ht);
        if (a.fieldType === 'Btn') { if (!f.el.checked) continue; if (a.radioButton) ops.push({ t: 'path', pts: [[x + w / 2, y + ht / 2]], color: '#111111', lw: m * .5 }); else ops.push({ t: 'path', pts: [[x + w / 2 - m * .28, y + ht / 2 + m * .02], [x + w / 2 - m * .06, y + ht / 2 + m * .24], [x + w / 2 + m * .3, y + ht / 2 - m * .26]], color: '#111111', lw: Math.max(.8, m * .11) }); continue; }
        const text = String((a.fieldType === 'Ch' ? f.opts[f.el.value] ?? f.el.value : f.el.value) || ''); if (!text.trim()) continue; const S = f.size, lines = [];
        const wid = async s => (await call('measure', [s], false))[0]; for (const para of text.split('\n')) { if (!a.multiLine) { lines.push(para); continue; } let cur = ''; for (const word of para.split(' ')) { const t = cur ? cur + ' ' + word : word; if (cur && (await wid(t)).w * S > w - 4) { lines.push(cur); cur = word; } else cur = t; } lines.push(cur); }
        if (a.comb && a.maxLen) { const cw = w / a.maxLen; for (const [k, ch] of [...text].slice(0, a.maxLen).entries()) { const q = await wid(ch); if (q.ok) ops.push({ t: 'text', s: ch, x: x + cw * (k + .5) - q.w * S / 2, y: y + ht / 2 + S * .35, size: S, color: '#111111' }); } continue; }
        for (const [k, s] of lines.entries()) { if (!s.trim()) continue; const q = await wid(s); let z = S; if (!a.multiLine && q.w * z > w - 4) z = Math.max(4, (w - 4) / q.w); const tw = q.w * z, X = a.textAlignment === 1 ? x + (w - tw) / 2 : a.textAlignment === 2 ? x + w - tw - 2 : x + 2, Y = a.multiLine ? y + 2 + z * (.85 + 1.18 * k) : y + ht / 2 + z * .35; if (Y > y + ht + z) break; if (q.ok) ops.push({ t: 'text', s, x: X, y: Y, size: z, color: '#111111' }); else { const p = await textPng(s, z, '#111111'); ops.push({ t: 'img', i: blobs.push(p.data) - 1, x: X, y: Y + p.down, w: p.w, h: p.h }); } }
      }
      if (ops.length) plan.push({ page: i - 1, ops });
    }
    if (!plan.length) throw new UserError('Belum ada kolom yang diisi.');
    out.done(pdfBlob(await call('drop_form', await call('overlay', await bytes(file), passwords.get(file) || '', plan, blobs))), baseName(file.name) + '-terisi.pdf');
  }
  return () => { dead = true; io?.disconnect(); out.clear(); };
});
