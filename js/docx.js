// Membaca .docx langsung dari XML-nya dan menyusun definisi dokumen pdfmake.
import { zipLib, FONTS } from './libs.js';
import { UserError } from './ui.js';

const kids = (e, n) => e ? [...e.children].filter(c => !n || c.localName === n) : [];
const kid = (e, ...path) => { for (const n of path) { e = e && [...e.children].find(c => c.localName === n); } return e || null; };
const at = (e, n = 'val') => { if (!e) return null; for (const a of e.attributes) if (a.localName === n) return a.value; return null; };
const num = (e, n) => { const v = parseFloat(at(e, n)); return Number.isFinite(v) ? v : null; };
const on = e => e ? !/^(0|false|none|off)$/.test(at(e) ?? '1') : undefined;
const pt = v => v == null ? null : v / 20;
const HI = { yellow: '#ffff00', green: '#00ff00', cyan: '#00ffff', magenta: '#ff00ff', blue: '#6699ff', red: '#ff6666', lightGray: '#d3d3d3', darkGray: '#a9a9a9', darkYellow: '#c0c000' };
const hex = v => /^[0-9a-f]{6}$/i.test(v || '') ? '#' + v : null;
export const family = f => !f ? null : /calibri|carlito|candara|corbel|aptos|segoe/i.test(f) ? 'Carlito' : /times|cambria|georgia|garamond|book|palatino|serif|roman|century|constantia|minion/i.test(f) && !/sans|gothic/i.test(f) ? 'Serif' : 'Sans';

let measureReady; const mctx = document.createElement('canvas').getContext('2d');
export const loadMeasure = () => measureReady ||= Promise.all(Object.entries(FONTS).flatMap(([k, f]) => Object.entries(f).map(([v, u]) => { const x = new FontFace('rt-' + k, `url(${u})`, { weight: /bold/.test(v) ? '700' : '400', style: /italics/.test(v) ? 'italic' : 'normal' }); document.fonts.add(x); return x.load(); }))).catch(() => {});
export const width = r => { mctx.font = `${r.italics ? 'italic ' : ''}${r.bold ? 700 : 400} ${r.fontSize}px "rt-${r.font}", sans-serif`; return mctx.measureText(r.text).width; };

export async function docxToDef(file, drawable) {
  const zip = await (await zipLib()).loadAsync(await file.arrayBuffer());
  const xml = async p => { const s = await zip.file(p)?.async('string'); return s ? new DOMParser().parseFromString(s, 'application/xml').documentElement : null; };
  const doc = await xml('word/document.xml'), body = kid(doc, 'body'); if (!body) throw new UserError('File ini bukan dokumen Word .docx yang valid.');
  const [styles, numbering, theme, settings, footnotes] = await Promise.all(['styles', 'numbering', 'theme/theme1', 'settings', 'footnotes'].map(n => xml(`word/${n}.xml`)));
  await loadMeasure();
  const relsOf = async p => Object.fromEntries(kids(await xml(p)).map(r => [r.getAttribute('Id'), { to: r.getAttribute('Target'), ext: r.getAttribute('TargetMode') === 'External' }]));
  const docRels = await relsOf('word/_rels/document.xml.rels');
  const fs = kid(theme, 'themeElements', 'fontScheme'), themeFont = v => at(kid(fs, /^major/.test(v) ? 'majorFont' : 'minorFont', 'latin'), 'typeface');

  // ---- gaya ----
  const S = {}; for (const s of kids(styles, 'style')) S[at(s, 'styleId')] = s;
  const defP = Object.keys(S).find(k => at(S[k], 'type') === 'paragraph' && at(S[k], 'default') === '1');
  const chain = id => { const o = []; for (let n = 0; id && S[id] && n < 20; n++) { o.unshift(S[id]); id = at(kid(S[id], 'basedOn')); } return o; };
  const rProps = e => {
    if (!e) return {}; const o = {}, set = (k, v) => { if (v != null) o[k] = v; };
    set('bold', on(kid(e, 'b'))); set('italics', on(kid(e, 'i'))); set('caps', on(kid(e, 'caps')) ?? on(kid(e, 'smallCaps'))); set('hide', on(kid(e, 'vanish'))); set('strike', on(kid(e, 'strike')));
    const u = kid(e, 'u'); if (u) o.under = at(u) !== 'none';
    const sz = num(kid(e, 'sz')); if (sz) o.fontSize = sz / 2;
    const c = kid(e, 'color'); if (c) o.color = hex(at(c)) || '#000000';
    const bg = HI[at(kid(e, 'highlight'))] || hex(at(kid(e, 'shd'), 'fill')); if (bg) o.background = bg;
    const rf = kid(e, 'rFonts'); if (rf) { const t = at(rf, 'asciiTheme'); set('font', family((t && themeFont(t)) || at(rf, 'ascii') || at(rf, 'hAnsi'))); }
    const va = at(kid(e, 'vertAlign')); if (va) o.va = va; return o;
  };
  const pProps = e => {
    if (!e) return {}; const o = {}, set = (k, v) => { if (v != null) o[k] = v; }, i = kid(e, 'ind'), s = kid(e, 'spacing');
    set('jc', at(kid(e, 'jc')));
    if (i) { set('left', pt(num(i, 'left') ?? num(i, 'start'))); set('right', pt(num(i, 'right') ?? num(i, 'end'))); if (num(i, 'hanging') != null) o.first = -pt(num(i, 'hanging')); else set('first', pt(num(i, 'firstLine'))); }
    if (s) { set('before', on2(at(s, 'beforeAutospacing')) ? 14 : pt(num(s, 'before'))); set('after', on2(at(s, 'afterAutospacing')) ? 14 : pt(num(s, 'after'))); const l = num(s, 'line'); if (l) { const r = at(s, 'lineRule') || 'auto'; o.line = r === 'auto' ? { k: l / 240 } : { pt: l / 20, min: r === 'atLeast' }; } }
    const n = kid(e, 'numPr'); if (n) o.num = { id: at(kid(n, 'numId')) ?? undefined, lvl: +(at(kid(n, 'ilvl')) || 0) };
    const tabs = kid(e, 'tabs'); if (tabs) o.tabs = kids(tabs, 'tab').map(t => ({ pos: pt(num(t, 'pos')), type: at(t), lead: at(t, 'leader') }));
    set('brk', on(kid(e, 'pageBreakBefore'))); set('ctx', on(kid(e, 'contextualSpacing'))); set('keep', on(kid(e, 'keepNext'))); set('fill', hex(at(kid(e, 'shd'), 'fill')));
    const bd = kid(e, 'pBdr'); if (bd) { o.bt = line(kid(bd, 'top')); o.bb = line(kid(bd, 'bottom')); } return o;
  };
  const on2 = v => v === '1' || v === 'true';
  const line = e => e && !/nil|none/.test(at(e)) ? { w: Math.max(0.5, (num(e, 'sz') || 4) / 8), c: hex(at(e, 'color')) || '#000000' } : null;
  const merge = (...a) => { const o = {}; for (const x of a) { const { num: n, tabs: t, ...r } = x; Object.assign(o, r); if (n) o.num = { ...o.num, ...n, id: n.id ?? o.num?.id }; if (t) o.tabs = [...(o.tabs || []).filter(q => !t.some(z => z.pos === q.pos)), ...t]; } return o; };
  const dd = kid(styles, 'docDefaults'), baseR = { font: 'Serif', fontSize: 10, color: '#000000', ...rProps(kid(dd, 'rPrDefault', 'rPr')) }, baseP = pProps(kid(dd, 'pPrDefault', 'pPr'));

  // ---- penomoran ----
  const abs = {}; for (const a of kids(numbering, 'abstractNum')) abs[at(a, 'abstractNumId')] = a;
  const nums = {}, count = {}; for (const n of kids(numbering, 'num')) nums[at(n, 'numId')] = { abs: at(kid(n, 'abstractNumId')), over: Object.fromEntries(kids(n, 'lvlOverride').map(l => [at(l, 'ilvl'), num(kid(l, 'startOverride'))])) };
  const levelOf = (id, l) => { let a = abs[nums[id]?.abs]; const link = at(kid(a, 'numStyleLink')); if (link) a = abs[nums[at(kid(S[link], 'pPr', 'numPr', 'numId'))]?.abs] || a; return kids(a, 'lvl').find(x => at(x, 'ilvl') === String(l)); };
  const roman = n => [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']].reduce((s, [v, r]) => { while (n >= v) { s += r; n -= v; } return s; }, '');
  const alpha = n => n < 1 ? '' : String.fromCharCode(97 + (n - 1) % 26).repeat(Math.ceil(n / 26));
  const fmtNum = (n, f) => ({ upperRoman: () => roman(n).toUpperCase(), lowerRoman: () => roman(n), upperLetter: () => alpha(n).toUpperCase(), lowerLetter: () => alpha(n), decimalZero: () => String(n).padStart(2, '0'), none: () => '' }[f] || (() => String(n)))();
  function marker(n) {
    const lv = levelOf(n.id, n.lvl); if (!lv) return null; const key = nums[n.id].abs, c = count[key] ||= {}, start = l => nums[n.id].over[l] ?? num(kid(levelOf(n.id, l), 'start')) ?? 1;
    if (nums[n.id].over[n.lvl] != null && !c['o' + n.id]) { c['o' + n.id] = 1; delete c[n.lvl]; }
    c[n.lvl] = c[n.lvl] == null ? start(n.lvl) : c[n.lvl] + 1; for (let l = n.lvl + 1; l < 9; l++) delete c[l];
    const f = at(kid(lv, 'numFmt')); let t = at(kid(lv, 'lvlText')) ?? '';
    if (f === 'bullet') t = /[\u25a0\u25aa\uf0a7\uf06e]/.test(t) ? '▪' : /^o$|\u25cb/.test(t) ? '◦' : /^[-–—]$|\uf02d/.test(t) ? '–' : '•';
    else t = t.replace(/%(\d)/g, (_, d) => { const l = d - 1; return fmtNum(c[l] ?? start(l), at(kid(levelOf(n.id, l), 'numFmt'))); });
    return { t, p: pProps(kid(lv, 'pPr')), r: f === 'bullet' ? {} : rProps(kid(lv, 'rPr')), suff: at(kid(lv, 'suff')) || 'tab' };
  }

  // ---- isi paragraf ----
  const notes = [], fnote = {}; for (const f of kids(footnotes, 'footnote')) fnote[at(f, 'id')] = f;
  const imgs = {}; let lost = 0;
  async function image(rel) {
    if (!rel || rel.ext) return null; const p = rel.to.startsWith('/') ? rel.to.slice(1) : 'word/' + rel.to.replace(/^\.\//, ''); if (p in imgs) return imgs[p];
    const f = zip.file(p); let r = null;
    if (f) { const ext = p.split('.').pop().toLowerCase(), url = URL.createObjectURL(new Blob([await f.async('arraybuffer')], { type: ext === 'svg' ? 'image/svg+xml' : 'image/' + ext.replace('jpg', 'jpeg') })); try { const { c, w, ht } = await drawable(url); r = { src: /jpe?g/.test(ext) ? c.toDataURL('image/jpeg', 0.92) : c.toDataURL('image/png'), w, ht }; } catch { lost++; } URL.revokeObjectURL(url); }
    return imgs[p] = r;
  }
  // Hasil: deretan {text,…} | {tab} | {img} | {page} | {block} (kotak teks)
  async function runs(p, base, ctx) {
    const out = []; let field = null;
    const add = (t, r) => { if (t && !r.hide) out.push({ text: r.caps ? t.toUpperCase() : t, r }); };
    const visit = async (e, link) => {
      for (const c of e.children) {
        const n = c.localName;
        if (n === 'r') {
          const rp = kid(c, 'rPr'), rs = at(kid(rp, 'rStyle')), r = { ...base, ...Object.assign({}, ...chain(rs).map(s => rProps(kid(s, 'rPr')))), ...rProps(rp), ...(link && { link }) };
          for (const t of c.children) {
            const k = t.localName;
            if (k === 'fldChar') { const y = at(t, 'fldCharType'); if (y === 'begin') field = { code: '', up: field, phase: 0 }; else if (y === 'separate' && field) { field.phase = 1; if (ctx.live) { const m = /\b(PAGE|NUMPAGES|SECTIONPAGES)\b/.exec(field.code); if (m) { out.push({ text: '', tok: m[1] === 'PAGE' ? 'p' : 'n', r }); field.skip = true; } } } else if (y === 'end' && field) { if (ctx.live && field.phase === 0) { const m = /\b(PAGE|NUMPAGES)\b/.exec(field.code); if (m) out.push({ text: '', tok: m[1] === 'PAGE' ? 'p' : 'n', r }); } field = field.up; } continue; }
            if (k === 'instrText') { if (field) field.code += t.textContent; continue; }
            if (field && (field.phase === 0 || field.skip)) continue;
            if (k === 't') add(t.textContent, r); else if (k === 'tab' || k === 'ptab') out.push({ tab: true, r }); else if (k === 'noBreakHyphen') add('-', r); else if (k === 'cr') add('\n', r);
            else if (k === 'br') { if (at(t, 'type') === 'page') out.push({ page: true }); else if (at(t, 'type') !== 'column') add('\n', r); }
            else if (k === 'sym') add({ f0b7: '•', f0a7: '▪', f0fc: '√', f0e0: '→' }[(at(t, 'char') || '').toLowerCase()] || '•', r);
            else if (k === 'footnoteReference') { const f = fnote[at(t, 'id')]; if (f) { notes.push(f); out.push({ text: String(notes.length), r: { ...r, va: 'superscript' } }); } }
            else if (['drawing', 'pict', 'object', 'AlternateContent'].includes(k)) await art(k === 'AlternateContent' ? kid(t, 'Choice') || kid(t, 'Fallback') : t, out, ctx);
          }
        } else if (n === 'hyperlink') { const rel = ctx.rels[at(c, 'id')]; await visit(c, rel?.ext && /^(https?|mailto):/i.test(rel.to) ? rel.to : link); }
        else if (n === 'fldSimple') { const m = ctx.live && /\b(PAGE|NUMPAGES)\b/.exec(at(c, 'instr') || ''); if (m) out.push({ text: '', tok: m[1] === 'PAGE' ? 'p' : 'n', r: { ...base, ...rProps(kid(c, 'r', 'rPr')) } }); else await visit(c, link); }
        else if (n === 'sdt') { const x = kid(c, 'sdtContent'); if (x) await visit(x, link); }
        else if (['ins', 'smartTag', 'moveTo', 'customXml', 'dir', 'bdo'].includes(n)) await visit(c, link);
        else if (n === 'oMath' || n === 'oMathPara') add([...c.getElementsByTagName('*')].filter(x => x.localName === 't').map(x => x.textContent).join(''), { ...base, italics: true });
      }
    };
    await visit(p); return out;
  }
  async function art(e, out, ctx) {
    if (!e) return; const all = [...e.getElementsByTagName('*')], blip = all.find(x => x.localName === 'blip') || all.find(x => x.localName === 'imagedata'), box = all.find(x => x.localName === 'txbxContent');
    if (box) { out.push({ block: await blocks([...box.children], { ...ctx, width: ctx.width }) }); return; }
    if (!blip) return; const im = await image(ctx.rels[at(blip, 'embed') || at(blip, 'id')]); if (!im) return;
    const ext = all.find(x => x.localName === 'extent'), sh = /width:([\d.]+)pt;height:([\d.]+)pt/.exec(all.find(x => x.localName === 'shape')?.getAttribute('style') || '');
    out.push({ img: im.src, w: ext ? num(ext, 'cx') / 12700 : sh ? +sh[1] : im.w * 0.75, h: ext ? num(ext, 'cy') / 12700 : sh ? +sh[2] : im.ht * 0.75 });
  }
  const node = x => {
    const r = x.r, sup = r.va === 'superscript', sub = r.va === 'subscript', o = { text: x.text, font: r.font, fontSize: r.fontSize, color: r.color };
    if (r.bold) o.bold = true; if (r.italics) o.italics = true; if (r.background) o.background = r.background; if (sup) o.sup = true; if (sub) o.sub = true;
    const d = [(r.under || r.link) && 'underline', r.strike && 'lineThrough'].filter(Boolean); if (d.length) o.decoration = d; if (r.link) o.link = r.link; if (x.tok) o.tok = x.tok; return o;
  };
  const JC = { center: 'center', right: 'right', end: 'right', both: 'justify', distribute: 'justify' };

  // Satu paragraf → satu atau beberapa simpul pdfmake.
  async function para(p, ctx, prevStyle, nextStyle) {
    const pp = kid(p, 'pPr'), sid = at(kid(pp, 'pStyle')) || defP, ch = chain(sid), own = pProps(pp);
    let P = merge(baseP, ctx.pBase || {}, ...ch.map(s => pProps(kid(s, 'pPr'))), own); const R = Object.assign({}, baseR, ctx.rBase, ...ch.map(s => rProps(kid(s, 'rPr'))));
    let mk = null; if (P.num?.id && P.num.id !== '0') { mk = marker(P.num); if (mk) P = { ...P, ...pick(mk.p, ['left', 'first']), ...pick(own, ['left', 'first']) }; }
    const list = await runs(p, R, ctx), size = Math.max(...list.filter(x => x.text?.trim()).map(x => x.r.fontSize), 0) || Object.assign({}, R, rProps(kid(pp, 'rPr'))).fontSize;
    const single = { Serif: 1.149, Sans: 1.149, Carlito: 1.22 }[R.font] || 1.149, adj = { Serif: 1.038, Sans: 1.029 }[R.font] || 1, lh = adj * (!P.line ? 1 : P.line.k ? P.line.k : P.line.min ? Math.max(1, P.line.pt / (size * single)) : P.line.pt / (size * single));
    const left = Math.max(-20, P.left || 0), first = P.first || 0, right = P.right || 0, al = JC[P.jc] || 'left';
    const before = P.ctx && prevStyle === sid ? 0 : P.before || 0, after = P.ctx && nextStyle === sid ? 0 : P.after || 0;
    const out = [], base = { alignment: al, lineHeight: Math.max(0.6, lh), ...(P.keep && { headlineLevel: 1 }) }, avail = ctx.width - left - right;
    // potong di gambar, kotak teks, dan ganti halaman
    const parts = [[]]; for (const x of list) { if (x.img || x.page || x.block) { const l = parts.at(-1); if (x.img && l.length && l.every(q => q.img)) l.push(x); else parts.push([x], []); } else { if (parts.at(-1).some(q => q.img)) parts.push([]); parts.at(-1).push(x); } }
    const has = parts.some(a => a.some(x => x.text || x.tab || x.img || x.block || x.tok));
    let usedMk = false;
    for (const a of parts) {
      if (!a.length) continue;
      if (a[0].page) { out.push({ text: '', fontSize: 1, pageBreak: 'after', brk: true }); continue; }
      if (a[0].block) { out.push({ stack: a[0].block, margin: [Math.max(0, left), 2, right, 2] }); continue; }
      if (a[0].img) { const total = a.reduce((n, i) => n + i.w, 0), k = Math.min(1, avail / total, ctx.height * 0.95 / Math.max(...a.map(i => i.h))), im = a.map(i => ({ image: i.img, width: Math.max(1, i.w * k), height: Math.max(1, i.h * k) })); out.push(im.length === 1 ? { ...im[0], alignment: al === 'justify' ? 'left' : al, margin: [Math.max(0, left), 0, right, 0] } : { columns: [...(al === 'center' || al === 'right' ? [{ width: '*', text: '' }] : []), ...im.map(i => ({ width: i.width, stack: [i] })), ...(al === 'right' ? [] : [{ width: '*', text: '' }])], columnGap: 0, margin: [Math.max(0, left), 0, right, 0] }); continue; }
      const mark = !usedMk && mk?.t ? { text: mk.t, r: { ...R, ...rProps(kid(pp, 'rPr')), under: false, ...mk.r } } : null; usedMk = true;
      const tabbed = a.some(x => x.tab);
      if (tabbed && !a.some(x => x.text?.includes('\n'))) { out.push({ ...tabLine(mark ? [mark, { tab: true, r: R, hang: true }, ...a] : a, P, left, first, avail), ...base, alignment: undefined }); continue; }
      const txt = a.map(x => x.tab ? { ...x, text: '    ' } : x).map(node);
      if (mark) { const wide = Math.max(-first, mk.suff === 'tab' ? 0 : 0), mw = width({ ...mark.r, text: mark.text }), hang = first < 0 ? Math.max(wide, mw + 3) : mw + 6; out.push({ ...base, columns: [{ width: hang, ...node(mark), alignment: 'left', lineHeight: base.lineHeight }, { width: '*', text: txt }], columnGap: 0, margin: [Math.max(0, left + Math.min(0, first) + (first > 0 ? first : 0)), 0, right, 0] }); }
      else if (first < 0) out.push({ ...base, text: txt, leadingIndent: first, margin: [Math.max(0, left), 0, right, 0] });
      else out.push({ ...base, text: txt, leadingIndent: first, margin: [Math.max(0, left), 0, right, 0] });
    }
    if (!has && !out.some(x => x.brk)) out.push({ ...base, text: ' ', fontSize: size, font: R.font });
    else if (mk?.t && !out.length) out.push({ ...base, ...node({ text: mk.t, r: R }) });
    const f = out.find(x => !x.brk), l = out.findLast(x => !x.brk);
    if (f) { f.margin ||= [0, 0, 0, 0]; f.margin[1] += before; } if (l) { l.margin ||= [0, 0, 0, 0]; l.margin[3] += after; }
    if (P.brk && f) f.pageBreak = 'before';
    if (P.bb || P.bt || P.fill) { const inner = out.filter(x => !x.brk); if (inner.length) return [{ table: { widths: ['*'], body: [[{ stack: inner.map(x => { const y = { ...x }; delete y.pageBreak; return y; }) }]] }, ...(inner[0].pageBreak && { pageBreak: 'before' }), layout: { hLineWidth: i => (i ? P.bb : P.bt)?.w || 0, hLineColor: i => (i ? P.bb : P.bt)?.c || '#000', vLineWidth: () => 0, fillColor: () => P.fill || null, paddingLeft: () => 0, paddingRight: () => 0, paddingTop: () => 1, paddingBottom: () => 1 } }, ...out.filter(x => x.brk)]; }
    return out;
  }
  const pick = (o, k) => Object.fromEntries(k.filter(n => o?.[n] != null).map(n => [n, o[n]]));
  // Tab dijadikan kolom, supaya "Nama : …" dan baris tanda tangan tetap sejajar.
  function tabLine(list, P, left, first, avail) {
    const segs = [[]]; for (const x of list) x.tab ? segs.push([]) : segs.at(-1).push(x);
    const stops = (P.tabs || []).filter(t => t.type !== 'clear' && t.type !== 'bar').sort((a, b) => a.pos - b.pos), full = left + avail, cols = [];
    let x = left + first; const start = x, wOf = s => s.reduce((n, r) => n + width({ ...r.r, text: r.tok ? '00' : r.text }), 0);
    const nextStop = pos => { const h = first < 0 && left > pos + 0.5 ? { pos: left } : null, t = stops.find(s => s.pos > pos + 0.5); if (t && (!h || t.pos <= h.pos)) return t; if (h) return h; return { pos: (Math.floor(pos / 36 + 0.02) + 1) * 36 }; };

    segs.forEach((s, i) => {
      const w = wOf(s), last = i === segs.length - 1, t = s.map(node);
      if (last) { cols.push({ width: Math.max(1, full - x), text: t, alignment: 'left' }); return; }
      const end = x + w;
      const st = nextStop(end), kind = /^(right|end|decimal)$/.test(st.type) ? 'right' : st.type === 'center' ? 'center' : 'left';
      let to = Math.min(st.pos, full); if (kind !== 'left') { const nw = wOf(segs[i + 1]); to = Math.min(full, kind === 'right' ? st.pos - nw - 0.5 : st.pos - nw / 2); }
      if (to < end) to = Math.min(full - 1, end + 1);
      if (st.lead && /dot|hyphen|underscore/.test(st.lead)) { const r = s.at(-1)?.r || P.r || { ...baseR }, ch = { dot: '.', hyphen: '-', underscore: '_', middleDot: '·' }[st.lead] || '.', c = width({ ...r, bold: false, text: ch }); t.push(node({ text: ch.repeat(Math.max(0, Math.floor((to - end - 3) / c))), r: { ...r, bold: false, under: false } })); }
      cols.push({ width: Math.max(1, to - x), text: t, noWrap: true, alignment: 'left' }); x = to;
    });
    return { columns: cols, columnGap: 0, margin: [Math.max(0, start), 0, 0, 0] };
  }

  async function table(t, ctx) {
    const tp = kid(t, 'tblPr'), st = chain(at(kid(tp, 'tblStyle'))), bords = Object.assign({}, ...[...st.map(s => kid(s, 'tblPr', 'tblBorders')), kid(tp, 'tblBorders')].filter(Boolean).map(b => Object.fromEntries(kids(b).map(e => [{ start: 'left', end: 'right' }[e.localName] || e.localName, line(e)]))));
    const sub = { ...ctx, pBase: merge(...st.map(s => pProps(kid(s, 'pPr')))), rBase: Object.assign({}, ...st.map(s => rProps(kid(s, 'rPr')))) }, mar = [...st.map(s => kid(s, 'tblPr', 'tblCellMar')), kid(tp, 'tblCellMar')].filter(Boolean).at(-1), pad = pt(num(kid(mar, 'left') || kid(mar, 'start'), 'w')) ?? 5.4;
    let grid = kids(kid(t, 'tblGrid'), 'gridCol').map(g => pt(num(g, 'w')) || 0); const trs = kids(t).flatMap(e => e.localName === 'tr' ? [e] : e.localName === 'sdt' ? kids(kid(e, 'sdtContent'), 'tr') : []);
    const cellsOf = tr => kids(tr).flatMap(e => e.localName === 'tc' ? [e] : e.localName === 'sdt' ? kids(kid(e, 'sdtContent'), 'tc') : []), spanOf = tc => num(kid(tc, 'tcPr', 'gridSpan')) || 1;
    const n = Math.max(1, ...trs.map(r => cellsOf(r).reduce((a, c) => a + spanOf(c), num(kid(r, 'trPr', 'gridBefore')) || 0))); while (grid.length < n) grid.push(grid.at(-1) || 0); grid = grid.slice(0, n);
    if (grid.some(w => !w)) grid = grid.map(() => ctx.width / n); let sum = grid.reduce((a, b) => a + b, 0); if (sum > ctx.width + 12) { grid = grid.map(w => w * ctx.width / sum); sum = ctx.width; }
    const body = [], open = {}; let heads = 0, counting = true;
    const M = trs.map(() => Array(n).fill(null));
    for (const [ri, tr] of trs.entries()) {
      const row = Array.from({ length: n }, () => ({ text: '', border: [false, false, false, false] })); let c = num(kid(tr, 'trPr', 'gridBefore')) || 0; body.push(row);
      if (counting && on(kid(tr, 'trPr', 'tblHeader'))) heads++; else counting = false;
      const cells = cellsOf(tr);
      for (const tc of cells) {
        const pr = kid(tc, 'tcPr'), cs = Math.min(spanOf(tc), n - c), vm = kid(pr, 'vMerge'); if (cs < 1) break;
        if (vm && at(vm) !== 'restart' && open[c]) { open[c].rowSpan = (open[c].rowSpan || 1) + 1; for (let k = 0; k < cs; k++) { row[c + k] = {}; M[ri][c + k] = open[c]; } open[c].last = ri; }
        else {
          const w = grid.slice(c, c + cs).reduce((a, b) => a + b, 0), tb = kid(pr, 'tcBorders'), side = (k, alt, dflt) => { const e = kid(tb, k) || kid(tb, alt); return e ? line(e) : bords[dflt]; };
          const cell = { stack: await blocks([...tc.children], { ...sub, width: Math.max(8, w - pad * 2) }) };
          const va = at(kid(pr, 'vAlign')); if (va === 'center') cell.verticalAlignment = 'middle'; else if (va === 'bottom') cell.verticalAlignment = 'bottom';
          const fill = hex(at(kid(pr, 'shd'), 'fill')); if (fill) cell.fillColor = fill; if (cs > 1) cell.colSpan = cs;
          cell.b = [side('left', 'start', c ? 'insideV' : 'left'), side('top', '', ri ? 'insideH' : 'top'), side('right', 'end', c + cs < n ? 'insideV' : 'right'), side('bottom', '', ri < trs.length - 1 ? 'insideH' : 'bottom')];
          cell.border = cell.b.map(Boolean); cell.borderColor = cell.b.map(x => x?.c || '#000000'); row[c] = cell; for (let k = 1; k < cs; k++) row[c + k] = {}; for (let k = 0; k < cs; k++) M[ri][c + k] = cell;
          if (vm) open[c] = cell; else delete open[c];
        }
        c += cs;
      }
    }
    const jc = JC[at(kid(tp, 'jc'))], ind = pt(num(kid(tp, 'tblInd'), 'w')) || 0, off = jc === 'center' ? (ctx.width - sum) / 2 : jc === 'right' ? ctx.width - sum : ind - (ind ? 0 : ctx.nested ? 0 : pad);
    const wd = Math.max(0.5, bords.insideH?.w || bords.top?.w || body.flat().find(x => x.b)?.b.find(Boolean)?.w || 0.5);
    const hs = trs.map(tr => pt(num(kid(tr, 'trPr', 'trHeight'), 'val')) || 'auto');
    return { table: { widths: grid.map(w => Math.max(1, w - pad * 2)), body, heights: i => hs[i] === 'auto' ? 'auto' : Math.max(1, hs[i] - 1), headerRows: Math.min(heads, trs.length - 1), dontBreakRows: trs.length < 400 && sum * 0 === 0 && trs.every(tr => on(kid(tr, 'trPr', 'cantSplit'))) }, margin: [Math.max(ctx.nested ? 0 : -10, off), 0, 0, 0],
      layout: { hLineWidth: () => wd, vLineWidth: () => wd, paddingLeft: () => pad, paddingRight: () => pad, paddingTop: () => 0, paddingBottom: () => 0, defaultBorder: false } };
  }
  async function blocks(els, ctx) {
    const flat = els.flatMap(function f(e) { return e.localName === 'sdt' ? kids(kid(e, 'sdtContent')).flatMap(f) : ['ins', 'customXml', 'smartTag', 'moveTo'].includes(e.localName) ? kids(e).flatMap(f) : [e]; }), out = [];
    const sty = e => e?.localName === 'p' ? at(kid(e, 'pPr', 'pStyle')) || defP : null;
    for (const [i, e] of flat.entries()) {
      if (e.localName === 'p') { out.push(...await para(e, ctx, sty(flat[i - 1]), sty(flat[i + 1]))); const sp = kid(e, 'pPr', 'sectPr'); if (sp && ctx.section) ctx.section(sp, out); }
      else if (e.localName === 'tbl') out.push(await table(e, { ...ctx }));
    }
    return out;
  }

  // ---- halaman, header, footer ----
  const sects = [...doc.getElementsByTagName('*')].filter(e => e.localName === 'sectPr'), main = sects.at(-1);
  const geo = sp => { const s = kid(sp, 'pgSz'), m = kid(sp, 'pgMar'), g = (k, d) => pt(Math.abs(num(m, k) ?? d * 20)); return { w: pt(num(s, 'w')) || 595.28, h: pt(num(s, 'h')) || 841.89, l: g('left', 72) + (pt(num(m, 'gutter')) || 0), r: g('right', 72), t: g('top', 72), b: g('bottom', 72), hd: g('header', 36), ft: g('footer', 36) }; };
  const G = geo(sects[0] || main), W = G.w - G.l - G.r, H = G.h - G.t - G.b;
  const parts = {}; const evenOdd = on(kid(settings, 'evenAndOddHeaders'));
  const holder = sects.find(s => kid(s, 'headerReference') || kid(s, 'footerReference')) || main;
  for (const ref of holder ? kids(holder).filter(e => /^(header|footer)Reference$/.test(e.localName)) : []) {
    const rel = docRels[at(ref, 'id')]; if (!rel) continue; const p = 'word/' + rel.to.replace(/^\/?(word\/)?/, ''), e = await xml(p); if (!e) continue;
    parts[ref.localName[0] + at(ref, 'type')] = await blocks([...e.children], { rels: await relsOf(p.replace(/([^/]+)$/, '_rels/$1.rels')), live: true, width: W, height: H });
  }
  const title = on(kid(holder, 'titlePg')), pgStart = num(kid(holder, 'pgNumType'), 'start'), pgFmt = at(kid(holder, 'pgNumType'), 'fmt') || 'decimal';
  const fill = (x, p, n) => { if (Array.isArray(x)) return x.map(y => fill(y, p, n)); if (!x || typeof x !== 'object') return x; const o = {}; for (const k in x) o[k] = k === 'layout' || typeof x[k] === 'function' ? x[k] : fill(x[k], p, n); if (o.tok) o.text = o.tok === 'p' ? fmtNum(p, pgFmt) : String(n); return o; };
  const choose = (k, p) => title && p === 1 ? parts[k + 'first'] : evenOdd && p % 2 === 0 ? parts[k + 'even'] : parts[k + 'default'];
  const tall = list => (list || []).reduce(function f(n, x) { const fs = Math.max(x.fontSize || 0, ...(Array.isArray(x.text) ? x.text.map(t => t.fontSize || 0) : []), ...(x.columns || []).flatMap(c => Array.isArray(c.text) ? c.text.map(t => t.fontSize || 0) : [c.fontSize || 0])); return n + (x.margin ? x.margin[1] + x.margin[3] : 0) + (x.image ? x.height : x.table ? x.table.body.reduce((a, r) => a + Math.max(0, ...r.map(c => (c.stack || []).reduce(f, 0))), 0) : x.stack ? x.stack.reduce(f, 0) : (fs || 10) * 1.17 * (x.lineHeight || 1)); }, 0);
  const hMax = Math.max(0, ...['default', 'first', 'even'].map(k => tall(parts['h' + k]))), fMax = Math.max(0, ...['default', 'first', 'even'].map(k => tall(parts['f' + k])));
  const top = Math.max(G.t, hMax ? G.hd + hMax : 0), bottom = Math.max(G.b, fMax ? G.ft + fMax : 0);

  let land = G.w > G.h, pendingBreak = null; const orient = () => land ? 'landscape' : 'portrait';
  const content = await blocks([...body.children], { rels: docRels, width: W, height: H - (top - G.t) - (bottom - G.b), section(sp, out) {
    const next = sects[sects.indexOf(sp) + 1]; if (!next) return; const g = geo(next), type = at(kid(next, 'type')); if (type === 'continuous') return;
    land = g.w > g.h; out.push({ text: '', fontSize: 1, pageBreak: 'after', brk: true, orient: orient() });
  } });
  // Pemisah halaman dipasang ke simpul berikutnya supaya tidak muncul halaman kosong.
  const flow = []; for (const x of content) { if (x.brk) { pendingBreak = { pageBreak: 'before', ...(x.orient && { pageOrientation: x.orient }) }; continue; } if (pendingBreak) { flow.push(x.stack || x.table || x.columns ? { stack: [x], ...pendingBreak } : { ...x, ...pendingBreak }); pendingBreak = null; } else flow.push(x); }
  if (notes.length) { flow.push({ canvas: [{ type: 'line', x1: 0, y1: 0, x2: 140, y2: 0, lineWidth: 0.6 }], margin: [0, 14, 0, 4] }); for (const [i, f] of notes.entries()) { const b = await blocks([...f.children], { rels: {}, width: W - 14, height: H }); flow.push({ columns: [{ width: 14, text: String(i + 1), fontSize: 7 }, { width: '*', stack: b }], columnGap: 0 }); } }
  if (!flow.some(x => JSON.stringify(x).match(/"text":"[^"\s]|"image"/))) throw new UserError('Dokumen ini kosong.');
  const pageNo = p => (pgStart ?? 1) + p - 1;
  return {
    def: {
      content: flow, pageSize: { width: Math.min(G.w, G.h), height: Math.max(G.w, G.h) }, pageOrientation: G.w > G.h ? 'landscape' : 'portrait', pageMargins: [G.l, top, G.r, bottom], defaultStyle: { font: baseR.font, fontSize: baseR.fontSize },
      header: (p, n) => { const x = choose('h', p); return x ? { stack: fill(x, pageNo(p), n), margin: [G.l, G.hd, G.r, 0] } : null; },
      footer: (p, n) => { const x = choose('f', p); return x ? { stack: fill(x, pageNo(p), n), margin: [G.l, Math.max(0, bottom - G.ft - fMax), G.r, 0] } : null; },
      pageBreakBefore: (c, q) => c.headlineLevel === 1 && Array.isArray(c.pageNumbers) && !(Array.isArray(q) ? q : q.getFollowingNodesOnPage()).length && c.startPosition.verticalRatio > 0.5
    },
    note: [notes.length && 'catatan kaki dipindah ke akhir dokumen', lost && `${lost} gambar tidak bisa dibaca`].filter(Boolean).join(' · ')
  };
}
