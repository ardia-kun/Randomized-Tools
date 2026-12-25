// Pembantu UI kecil, dipakai semua tool.
export function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'value') el.value = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...kids.flat(3).filter(k => k != null && k !== false && k !== ''));
  if (tag === 'textarea' && props?.value != null) el.value = props.value;
  if (tag === 'option' && props?.value != null) el.setAttribute('value', props.value);
  return el;
}
export const svgEl = (tag, attrs = {}) => {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
};
export const fmtSize = n => n < 1024 ? n + ' B' : n < 1048576 ? (n / 1024).toFixed(0) + ' KB' : (n / 1048576).toFixed(1).replace('.', ',') + ' MB';
export const baseName = n => n.replace(/\.[^.]+$/, '');
let tt;
export function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('on');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3500);
}
// File yang dipilih di beranda, dititipkan ke tool yang dibuka berikutnya.
export const handoff = { files: null };
export function dropzone({ accept, multiple, label, small, onfiles }) {
  const exts = accept.split(',').map(s => s.trim().toLowerCase());
  const take = list => {
    const all = [...list];
    const ok = all.filter(f => exts.some(e => f.name.toLowerCase().endsWith(e)));
    if (ok.length < all.length) toast('Ada file yang dilewati. Format yang didukung: ' + exts.join(', '));
    if (ok.length) onfiles(multiple ? ok : ok.slice(0, 1));
  };
  const input = h('input', { type: 'file', accept, multiple, onchange: () => { take(input.files); input.value = ''; } });
  const el = h('label', { class: 'drop' + (small ? ' small' : '') }, input,
    h('b', {}, label || 'Pilih file'), !small && h('small', {}, 'atau seret ke sini · ' + exts.join(', ')));
  el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('over'); });
  el.addEventListener('dragleave', () => el.classList.remove('over'));
  el.addEventListener('drop', e => { e.preventDefault(); el.classList.remove('over'); take(e.dataTransfer.files); });
  if (handoff.files) { const f = handoff.files; handoff.files = null; queueMicrotask(() => take(f)); }
  return el;
}
// Area hasil: progres, galat, dan tombol simpan.
export function output() {
  const el = h('div', { 'aria-live': 'polite' });
  let urls = [];
  const clear = () => { urls.forEach(u => URL.revokeObjectURL(u)); urls = []; el.replaceChildren(); };
  return {
    el, clear,
    progress(text, frac) {
      const p = h('div', { class: 'prog' + (frac == null ? ' ind' : '') }, text, h('i'));
      if (frac != null) p.style.setProperty('--p', Math.round(frac * 100) + '%');
      el.replaceChildren(p);
    },
    error(e) { console.error(e); clear(); el.append(h('p', { class: 'err' }, explain(e))); },
    done(blob, name, note) {
      clear();
      const url = URL.createObjectURL(blob); urls.push(url);
      const file = new File([blob], name, { type: blob.type });
      const canShare = navigator.canShare?.({ files: [file] });
      const card = h('div', { class: 'panel done' }, h('b', {}, name), h('p', { class: 'hint' }, fmtSize(blob.size) + (note ? ' · ' + note : '')),
        h('div', { class: 'row end' }, h('a', { class: 'btn pri', href: url, download: name }, 'Simpan file'),
          canShare && h('button', { onclick: () => navigator.share({ files: [file] }).catch(() => {}) }, 'Bagikan')));
      el.append(card); card.scrollIntoView({ block: 'nearest' });
    }
  };
}
export class UserError extends Error {}
export function explain(e) {
  if (e instanceof UserError) return e.message;
  const m = String(e?.message || e);
  const code = { PASSWORD: 'PDF ini butuh kata sandi yang benar.', BAD_PDF: 'File ini rusak atau bukan PDF.', NOT_LOCKED: 'PDF ini tidak dikunci, jadi bisa langsung dipakai.', NO_TEXT: 'Tidak ada teks di PDF ini. Sepertinya hasil scan, jadi isinya tidak bisa dibaca.', BAD_IMAGE: 'Gambar ini tidak bisa dibaca.', QR_TOO_LONG: 'Teksnya terlalu panjang untuk kode QR.' }[m];
  if (code) return code;
  if (/encrypted/i.test(m)) return 'PDF ini dikunci, jadi tidak bisa diolah. Buka kuncinya dulu, lalu coba lagi.';
  if (e?.name === 'PasswordException' || /worker was destroyed|loading aborted/i.test(m)) return 'PDF ini butuh kata sandi yang benar.';
  if (/Invalid PDF|No PDF header|Failed to parse/i.test(m)) return 'File ini rusak atau bukan PDF.';
  if (/central directory|zip file/i.test(m)) return 'File ini rusak, atau formatnya lama (.doc/.xls). Simpan ulang sebagai .docx/.xlsx dulu.';
  return 'Gagal memproses file: ' + m;
}
export async function run(btn, out, job) {
  btn.disabled = true;
  try { out.progress('Menyiapkan…'); await new Promise(r => setTimeout(r, 30)); await job(); }
  catch (e) { out.error(e); }
  finally { btn.disabled = false; }
}
export const field = (label, input) => h('label', { class: 'f' }, label, input);
export const select = (opts, val) => { const s = h('select', {}, opts.map(([v, t]) => h('option', { value: v }, t))); s.value = val ?? opts[0][0]; return s; };
// Daftar file yang bisa diurutkan; array files diubah langsung.
export function fileList(files, onchange) {
  const ul = h('ul', { class: 'files' });
  const draw = () => {
    const mv = (i, d) => { const [f] = files.splice(i, 1); files.splice(i + d, 0, f); draw(); onchange?.(); };
    ul.replaceChildren(...files.map((f, i) => h('li', {}, h('div', { class: 'nm' }, h('b', {}, f.name), h('span', { class: 'hint' }, fmtSize(f.size))),
      files.length > 1 && h('button', { class: 'ic', 'aria-label': 'Naikkan ' + f.name, disabled: i === 0, onclick: () => mv(i, -1) }, '↑'),
      files.length > 1 && h('button', { class: 'ic', 'aria-label': 'Turunkan ' + f.name, disabled: i === files.length - 1, onclick: () => mv(i, 1) }, '↓'),
      h('button', { class: 'ic bad', 'aria-label': 'Hapus ' + f.name, onclick: () => { files.splice(i, 1); draw(); onchange?.(); } }, '✕'))));
  };
  draw();
  return { el: ul, draw };
}
