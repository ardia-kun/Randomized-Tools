import { h, dropzone, output, run, field, select, baseName, fmtSize, UserError } from '../ui.js';
const lib = () => import(new URL('../../vendor/media/mediabunny.js', import.meta.url).href);
const VID = '.mp4,.mov,.webm,.mkv,.m4v', AUD = '.mp3,.wav,.ogg,.m4a,.aac,.flac,.opus';
const clock = t => { t = Math.max(0, t || 0); const m = Math.floor(t / 60), s = t % 60; return `${m}:${s < 10 ? '0' : ''}${s.toFixed(1)}`; };
const parse = s => { const p = String(s).replace(',', '.').split(':').map(Number); return p.some(Number.isNaN) ? NaN : p.reduce((a, b) => a * 60 + b, 0); };

export default function (root, tool) {
  const kind = tool.id, mp3 = kind === 'video-ke-mp3', out = output(), stage = h('div', { class: 'player', hidden: true }); let file, dur = 0, a = 0, b = 0, conv, url, dead = false, el;
  const A = h('input', { inputmode: 'decimal', autocomplete: 'off' }), B = h('input', { inputmode: 'decimal', autocomplete: 'off' }), ra = h('input', { type: 'range', min: 0, step: .05, 'aria-label': 'Awal' }), rb = h('input', { type: 'range', min: 0, step: .05, 'aria-label': 'Akhir' }), len = h('p', { class: 'hint' });
  const res = select([['0', 'Resolusi asli'], ['1080', '1080p'], ['720', '720p'], ['480', '480p'], ['360', '360p']], '720'), lv = select([['0.6', 'Seimbang'], ['0.35', 'Sekecil mungkin'], ['1', 'Tetap tajam']]), mb = h('input', { type: 'number', min: 1, inputmode: 'numeric', placeholder: 'Bebas' }), mute = select([['0', 'Dengan suara'], ['1', 'Tanpa suara']]), kb = select([['128000', '128 kbps'], ['192000', '192 kbps'], ['320000', '320 kbps']], '192000');
  const set = (x, y, seek) => { a = Math.max(0, Math.min(x, dur - .1)); b = Math.min(dur, Math.max(y, a + .1)); A.value = clock(a); B.value = clock(b); ra.value = a; rb.value = b; len.textContent = `Durasi hasil ${clock(b - a)}`; if (el && seek != null) el.currentTime = seek ? b : a; out.clear(); };
  ra.oninput = () => set(+ra.value, b, 0); rb.oninput = () => set(a, +rb.value, 1); A.onchange = () => { const v = parse(A.value); set(Number.isNaN(v) ? a : v, b, 0); }; B.onchange = () => { const v = parse(B.value); set(a, Number.isNaN(v) ? b : v, 1); };
  const btn = h('button', { class: 'pri', onclick: () => run(btn, out, work) }, { 'potong-video': 'Potong video', 'kompres-video': 'Kompres video', 'video-ke-mp3': 'Ambil MP3' }[kind]), stop = h('button', { hidden: true, onclick: () => conv?.cancel() }, 'Batalkan');
  const trim = h('div', { class: 'stack' }, ra, rb, h('div', { class: 'row' }, field('Mulai', A), field('Selesai', B)), h('div', { class: 'row' }, h('button', { onclick: () => set(el.currentTime, b) }, 'Mulai dari sini'), h('button', { onclick: () => set(a, el.currentTime) }, 'Akhiri di sini'), len));
  const panel = h('div', { class: 'panel', hidden: true }, h('div', { class: 'stack' }, kind === 'kompres-video' && h('div', { class: 'row' }, field('Resolusi', res), field('Kualitas', lv), field('Ukuran maksimal (MB)', mb)), kind !== 'kompres-video' && trim, mp3 ? field('Kualitas MP3', kb) : field('Suara', mute), h('div', { class: 'row' }, btn, stop)));
  const drop = dropzone({ accept: mp3 ? VID + ',' + AUD : VID, label: mp3 ? 'Pilih video atau audio' : 'Pilih video', onfiles: ([f]) => {
    file = f; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(f); out.clear(); drop.classList.add('small'); drop.querySelector('b').textContent = 'Ganti file · ' + f.name; const audio = AUD.split(',').some(e => f.name.toLowerCase().endsWith(e));
    el = h(audio ? 'audio' : 'video', { src: url, controls: true, playsinline: true, preload: 'metadata' }); stage.replaceChildren(el); stage.hidden = false; panel.hidden = false; btn.disabled = true;
    (async () => { const { Input, ALL_FORMATS, BlobSource } = await lib(), i = new Input({ source: new BlobSource(f), formats: ALL_FORMATS }); dur = await i.computeDuration(); ra.max = rb.max = dur; set(0, dur); btn.disabled = false; })().catch(e => { console.error(e); panel.hidden = true; out.error(new UserError('File ini tidak bisa dibaca. Coba format MP4, MOV, atau WebM.')); });
  } });
  root.append(drop, stage, panel, out.el, h('p', { class: 'hint', style: 'margin-top:14px' }, kind === 'potong-video' ? 'Titik potong mengikuti keyframe video, jadi awalnya bisa meleset sedikit. Kualitas gambar tidak berubah.' : 'Semua diproses di perangkatmu. Jangan tutup atau pindah tab selama proses berjalan.'));

  async function work() {
    const M = await lib(), input = new M.Input({ source: new M.BlobSource(file), formats: M.ALL_FORMATS }), vt = await input.getPrimaryVideoTrack(), at = await input.getPrimaryAudioTrack(), o = { input, tracks: 'primary', showWarnings: false }; let format, ext, note = '';
    if (kind !== 'kompres-video' && (a > .05 || b < dur - .05)) o.trim = { start: a, end: b };
    if (mp3) { if (!at) throw new UserError('Video ini tidak punya suara.'); if (!await M.canEncodeAudio('mp3')) M.registerMp3Encoder(); format = new M.Mp3OutputFormat(); ext = 'mp3'; o.video = { discard: true }; o.audio = { codec: 'mp3', bitrate: +kb.value }; }
    else {
      if (!vt) throw new UserError('File ini tidak punya gambar video.'); const webm = /\.webm$/i.test(file.name); if (mute.value === '1') o.audio = { discard: true };
      if (kind === 'potong-video') { format = webm ? new M.WebMOutputFormat() : new M.Mp4OutputFormat({ fastStart: 'in-memory' }); ext = webm ? 'webm' : 'mp4'; }
      else {
        const W = await vt.getDisplayWidth?.() ?? vt.displayWidth, H = await vt.getDisplayHeight?.() ?? vt.displayHeight, side = Math.min(W, H), to = +res.value && +res.value < side ? +res.value : side, k = to / side, w = Math.round(W * k / 2) * 2, ht = Math.round(H * k / 2) * 2, rate = w * ht * 30 * .1 * lv.value, sound = at && mute.value !== '1' ? 96000 : 0; let bit = Math.max(120000, Math.round(rate));
        if (+mb.value) { const t = +mb.value * 1048576 * 8 * .94 / dur - sound; if (t < 60000) throw new UserError(`Video ini terlalu panjang untuk ${mb.value} MB. Naikkan batasnya, kecilkan resolusinya, atau potong dulu.`); bit = Math.min(bit, Math.round(t)); }
        const codec = await M.getFirstEncodableVideoCodec(['avc', 'hevc', 'vp9', 'av1', 'vp8'], { width: w, height: ht, bitrate: bit }); if (!codec) throw new UserError('Browser ini belum bisa mengompres video. Coba Chrome versi terbaru.');
        const mp4 = codec !== 'vp8'; format = mp4 ? new M.Mp4OutputFormat({ fastStart: 'in-memory' }) : new M.WebMOutputFormat(); ext = mp4 ? 'mp4' : 'webm'; o.video = { width: w, height: ht, fit: 'fill', codec, bitrate: bit, forceTranscode: true };
        if (sound) { if (mp4 && !await M.canEncodeAudio('aac')) M.registerAacEncoder(); o.audio = { codec: mp4 ? 'aac' : 'opus', bitrate: sound, forceTranscode: true }; }
      }
    }
    const target = new M.BufferTarget(); o.output = new M.Output({ format, target }); conv = await M.Conversion.init(o); if (!conv.isValid) { console.error(conv.discardedTracks); throw new UserError('Jenis video ini belum didukung browser ini. Coba Chrome versi terbaru.'); }
    const t0 = performance.now(); conv.onProgress = p => { if (dead) return; const s = (performance.now() - t0) / 1000, left = p > .03 && s > 3 ? Math.ceil(s / p - s) : 0; out.progress(`Memproses ${Math.round(p * 100)}%${left > 3 ? ` · sekitar ${left > 90 ? Math.round(left / 60) + ' menit' : left + ' detik'} lagi` : ''}`, p); }; stop.hidden = false; out.progress('Memproses…', 0);
    try { await conv.execute(); } catch (e) { if (dead) return; if (/cancel/i.test(e?.name + e?.message)) throw new UserError('Dibatalkan.'); throw e; } finally { stop.hidden = true; conv = null; }
    const blob = new Blob([target.buffer], { type: mp3 ? 'audio/mpeg' : 'video/' + ext });
    if (kind === 'kompres-video') { if (blob.size >= file.size) throw new UserError(`Video ini sudah ringkas (${fmtSize(file.size)}). Hasilnya malah ${fmtSize(blob.size)}. Coba resolusi atau kualitas yang lebih rendah.`); note = `turun ${Math.round((1 - blob.size / file.size) * 100)}% dari ${fmtSize(file.size)}` + (+mb.value && blob.size > mb.value * 1048576 ? ` · masih di atas ${mb.value} MB` : ''); }
    out.done(blob, baseName(file.name) + { 'potong-video': '-potong', 'kompres-video': '-kecil', 'video-ke-mp3': '' }[kind] + '.' + ext, note);
  }
  return () => { dead = true; conv?.cancel(); if (url) URL.revokeObjectURL(url); out.clear(); };
}
