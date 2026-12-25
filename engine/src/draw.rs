use crate::{images, pages, Fail, Res};
use lopdf::{dictionary, Dictionary, Document, Object, ObjectId, Stream};
use serde::Deserialize;
use std::{collections::HashMap, fmt::Write};

#[derive(Deserialize)]
struct PageOps { page: usize, ops: Vec<Op> }
/// Koordinat dalam titik, dari kiri-atas halaman seperti yang terlihat di layar.
#[derive(Deserialize)]
#[serde(tag = "t", rename_all = "lowercase")]
enum Op {
    /// `y` adalah garis dasar huruf; `rot` derajat berlawanan arah jarum jam.
    Text { s: String, x: f32, y: f32, size: f32, #[serde(default)] bold: bool, #[serde(default)] serif: bool, #[serde(default)] rot: f32, color: String, #[serde(default = "one")] op: f32 },
    /// Lapisan teks tak terlihat (hasil OCR) yang direntangkan selebar `w`.
    Hidden { s: String, x: f32, y: f32, size: f32, w: f32 },
    /// Hapus tulisan asli pada satu baris: garis dasar `y`, mulai dari `x` sampai `r`.
    Erase { x: f32, y: f32, r: f32, size: f32 },
    Rect { x: f32, y: f32, w: f32, h: f32, fill: Option<String>, stroke: Option<String>, #[serde(default = "one")] lw: f32, #[serde(default = "one")] op: f32, #[serde(default)] multiply: bool },
    Path { pts: Vec<[f32; 2]>, color: String, lw: f32, #[serde(default = "one")] op: f32 },
    /// `x`,`y` adalah sudut kiri-bawah gambar.
    Img { i: usize, x: f32, y: f32, w: f32, h: f32, #[serde(default)] rot: f32, #[serde(default = "one")] op: f32 },
}
fn one() -> f32 { 1.0 }

fn rgb(h: &str) -> Res<String> {
    let v = u32::from_str_radix(h.trim_start_matches('#'), 16).map_err(|_| Fail("COLOR".into()))?;
    let c = |s: u32| ((v >> s) & 255) as f32 / 255.0;
    Ok(format!("{:.3} {:.3} {:.3}", c(16), c(8), c(0)))
}

/// Unicode → WinAnsi. `None` bila ada huruf di luar font bawaan PDF.
pub fn encode(s: &str) -> Option<Vec<u8>> {
    const HI: &str = "€\u{81}‚ƒ„…†‡ˆ‰Š‹Œ\u{8d}Ž\u{8f}\u{90}‘’“”•–—˜™š›œ\u{9d}žŸ";
    s.chars().map(|c| match c as u32 {
        0x20..=0x7e | 0xa0..=0xff => Some(c as u32 as u8),
        9 => Some(b' '),
        _ => HI.chars().position(|h| h == c).map(|p| 0x80 + p as u8),
    }).collect()
}
const HELV: [u16; 95] = [278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
const BOLD: [u16; 95] = [278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
/// Lebar teks pada ukuran 1 titik.
pub fn width(s: &str, bold: bool) -> f32 {
    s.chars().map(|c| (c as usize).checked_sub(32).and_then(|i| if bold { &BOLD } else { &HELV }.get(i)).copied().unwrap_or(556) as f32).sum::<f32>() / 1000.0
}

fn rect_of(d: &Document, page: ObjectId, key: &[u8]) -> Option<[f32; 4]> {
    let o = pages::inherited(d, page, key)?;
    let a = d.dereference(&o).ok()?.1.as_array().ok()?;
    let v: Vec<f32> = a.iter().filter_map(|n| d.dereference(n).ok()?.1.as_float().ok()).collect();
    (v.len() == 4).then(|| [v[0].min(v[2]), v[1].min(v[3]), v[0].max(v[2]), v[1].max(v[3])])
}
/// Matriks dari ruang "halaman terlihat" (y ke atas) ke ruang PDF, plus tinggi halaman terlihat.
fn view(d: &Document, page: ObjectId) -> ([f32; 6], f32) {
    let m = rect_of(d, page, b"MediaBox").unwrap_or([0.0, 0.0, 612.0, 792.0]);
    let b = rect_of(d, page, b"CropBox").map(|c| [c[0].max(m[0]), c[1].max(m[1]), c[2].min(m[2]), c[3].min(m[3])]).filter(|c| c[2] > c[0] && c[3] > c[1]).unwrap_or(m);
    let (w, h) = (b[2] - b[0], b[3] - b[1]);
    match pages::rotation(d, page) {
        90 => ([0.0, 1.0, -1.0, 0.0, b[2], b[1]], w),
        180 => ([-1.0, 0.0, 0.0, -1.0, b[2], b[3]], h),
        270 => ([0.0, -1.0, 1.0, 0.0, b[0], b[3]], w),
        _ => ([1.0, 0.0, 0.0, 1.0, b[0], b[1]], h),
    }
}

pub fn overlay(data: &[u8], password: &str, ops: &str, blobs: &[Vec<u8>]) -> Res<Vec<u8>> {
    let mut d = pages::open(data, password)?;
    let plan: Vec<PageOps> = serde_json::from_str(ops)?;
    let ids: Vec<ObjectId> = d.get_pages().into_values().collect();
    let font = |n: &str| dictionary! { "Type" => "Font", "Subtype" => "Type1", "BaseFont" => n, "Encoding" => "WinAnsiEncoding" };
    let fonts = [d.add_object(font("Helvetica")), d.add_object(font("Helvetica-Bold")), d.add_object(font("Times-Roman")), d.add_object(font("Times-Bold"))];
    let mut imgs: HashMap<usize, ObjectId> = HashMap::new();
    for p in plan {
        let id = *ids.get(p.page).ok_or(Fail("RANGE".into()))?;
        let (m, vh) = view(&d, id);
        let gone: Vec<[f32; 4]> = p.ops.iter().filter_map(|o| if let Op::Erase { x, y, r, size } = o { Some([*x, vh - y, *r, *size]) } else { None }).collect();
        if !gone.is_empty() { erase(&mut d, id, m, &gone)?; }
        let mut c = format!("Q\nq {} {} {} {} {} {} cm\n", m[0], m[1], m[2], m[3], m[4], m[5]).into_bytes();
        let (mut gs, mut xo) = (Dictionary::new(), Dictionary::new());
        let mut state = |op: f32, mul: bool| -> String {
            if op >= 1.0 && !mul { return String::new(); }
            let n = format!("RTg{}{}", (op * 100.0) as i32, if mul { "m" } else { "" });
            gs.set(n.as_bytes(), dictionary! { "ca" => op, "CA" => op, "BM" => if mul { "Multiply" } else { "Normal" } });
            format!("/{n} gs ")
        };
        for o in p.ops {
            let mut s = String::from("q ");
            match o {
                Op::Text { s: t, x, y, size, bold, serif, rot, color, op } => {
                    let (sn, cs) = rot.to_radians().sin_cos();
                    let bytes = encode(&t).ok_or(Fail("ENCODE".into()))?;
                    write!(s, "{}{} rg BT /RTf{} {} Tf {:.5} {:.5} {:.5} {:.5} {:.3} {:.3} Tm <", state(op, false), rgb(&color)?, bold as u8 + 2 * serif as u8, size, cs, sn, -sn, cs, x, vh - y).unwrap();
                    for b in bytes { write!(s, "{b:02X}").unwrap(); }
                    s.push_str("> Tj ET");
                }
                Op::Hidden { s: t, x, y, size, w } => {
                    let bytes = encode(&t).ok_or(Fail("ENCODE".into()))?;
                    let z = (w / (width(&t, false) * size).max(0.01) * 100.0).clamp(10.0, 500.0);
                    write!(s, "BT 3 Tr /RTf0 {size:.2} Tf {z:.1} Tz 1 0 0 1 {x:.2} {:.2} Tm <", vh - y).unwrap();
                    for b in bytes { write!(s, "{b:02X}").unwrap(); }
                    s.push_str("> Tj ET");
                }
                Op::Erase { .. } => continue,
                Op::Rect { x, y, w, h, fill, stroke, lw, op, multiply } => {
                    s += &state(op, multiply);
                    if let Some(f) = &fill { write!(s, "{} rg ", rgb(f)?).unwrap(); }
                    if let Some(k) = &stroke { write!(s, "{} RG {lw} w ", rgb(k)?).unwrap(); }
                    write!(s, "{x:.3} {:.3} {w:.3} {h:.3} re {}", vh - y - h, match (&fill, &stroke) { (Some(_), Some(_)) => "B", (Some(_), None) => "f", _ => "S" }).unwrap();
                }
                Op::Path { pts, color, lw, op } => {
                    write!(s, "{}{} RG {lw} w 1 J 1 j", state(op, false), rgb(&color)?).unwrap();
                    for (i, q) in pts.iter().enumerate() { write!(s, " {:.2} {:.2} {}", q[0], vh - q[1], if i == 0 { "m" } else { "l" }).unwrap(); }
                    if pts.len() == 1 { write!(s, " {:.2} {:.2} l", pts[0][0], vh - pts[0][1]).unwrap(); }
                    s.push_str(" S");
                }
                Op::Img { i, x, y, w, h, rot, op } => {
                    let xid = match imgs.get(&i) { Some(v) => *v, None => { let v = images::embed(&mut d, blobs.get(i).ok_or(Fail("RANGE".into()))?)?.0; imgs.insert(i, v); v } };
                    let n = format!("RTi{i}");
                    xo.set(n.as_bytes(), xid);
                    let (sn, cs) = rot.to_radians().sin_cos();
                    write!(s, "{}{:.4} {:.4} {:.4} {:.4} {x:.3} {:.3} cm /{n} Do", state(op, false), w * cs, w * sn, -h * sn, h * cs, vh - y).unwrap();
                }
            }
            c.extend_from_slice(s.as_bytes());
            c.extend_from_slice(b" Q\n");
        }
        c.extend_from_slice(b"Q\n");
        attach(&mut d, id, c, fonts, gs, xo)?;
    }
    pages::save(d)
}

/// Pasang isi baru di atas isi lama; isi lama dibungkus q…Q agar tidak memengaruhi posisi.
fn attach(d: &mut Document, page: ObjectId, content: Vec<u8>, fonts: [ObjectId; 4], gs: Dictionary, xo: Dictionary) -> Res<()> {
    let old = d.get_page_contents(page);
    let pre = d.add_object(Stream::new(Dictionary::new(), b"q\n".to_vec()));
    let post = d.add_object(Stream::new(Dictionary::new(), [b"\n".to_vec(), content].concat()));
    let mut arr: Vec<Object> = vec![pre.into()];
    arr.extend(old.into_iter().map(Object::from));
    arr.push(post.into());
    let resolve = |d: &Document, o: Option<Object>| o.and_then(|o| d.dereference(&o).ok().and_then(|x| x.1.as_dict().ok().cloned())).unwrap_or_default();
    // Salin resource supaya halaman lain yang memakai resource sama tidak ikut berubah.
    let mut res = resolve(d, pages::inherited(d, page, b"Resources"));
    let mut fd = Dictionary::new();
    for (i, f) in fonts.iter().enumerate() { fd.set(format!("RTf{i}"), *f); }
    for (key, add) in [(&b"Font"[..], fd), (b"ExtGState", gs), (b"XObject", xo)] {
        if add.is_empty() { continue; }
        let mut cur = resolve(d, res.get(key).ok().cloned());
        for (k, v) in add.iter() { cur.set(k.clone(), v.clone()); }
        res.set(key, cur);
    }
    let p = d.get_dictionary_mut(page)?;
    p.set("Resources", res);
    p.set("Contents", arr);
    Ok(())
}

type M = [f32; 6];
/// a lalu b (konvensi PDF: titik × a × b).
fn mul(a: M, b: M) -> M {
    [a[0] * b[0] + a[1] * b[2], a[0] * b[1] + a[1] * b[3], a[2] * b[0] + a[3] * b[2], a[2] * b[1] + a[3] * b[3], a[4] * b[0] + a[5] * b[2] + b[4], a[4] * b[1] + a[5] * b[3] + b[5]]
}
const ID: M = [1.0, 0.0, 0.0, 1.0, 0.0, 0.0];

/// Buang perintah teks yang jatuh di baris-baris `gone` ([x, y ke atas, kanan, ukuran] di ruang terlihat).
/// Teks di dalam Form XObject tidak tersentuh; antarmuka memeriksa hasilnya setelah disimpan.
fn erase(d: &mut Document, page: ObjectId, view: M, gone: &[[f32; 4]]) -> Res<()> {
    let raw = d.get_page_content(page);
    let Ok(mut c) = lopdf::content::Content::decode(&raw) else { return Ok(()) };
    let det = view[0] * view[3] - view[1] * view[2];
    let inv = [view[3] / det, -view[1] / det, -view[2] / det, view[0] / det, (view[2] * view[5] - view[3] * view[4]) / det, (view[1] * view[4] - view[0] * view[5]) / det];
    let (mut ctm, mut stack, mut tm, mut tlm, mut lead) = (ID, vec![], ID, ID, 0.0f32);
    let mut moved = true; // posisi x pasti diketahui hanya tepat setelah perintah pindah
    let mut hits = 0;
    let mut out = Vec::with_capacity(c.operations.len());
    for mut o in c.operations.drain(..) {
        let n: Vec<f32> = o.operands.iter().filter_map(|v| v.as_float().ok()).collect();
        let next = |tlm: M, x: f32, y: f32| mul([1.0, 0.0, 0.0, 1.0, x, y], tlm);
        match (o.operator.as_str(), n.len()) {
            ("q", _) => stack.push(ctm),
            ("Q", _) => ctm = stack.pop().unwrap_or(ctm),
            ("cm", 6) => ctm = mul([n[0], n[1], n[2], n[3], n[4], n[5]], ctm),
            ("BT", _) => { tm = ID; tlm = ID; moved = true }
            ("Tm", 6) => { tlm = [n[0], n[1], n[2], n[3], n[4], n[5]]; tm = tlm; moved = true }
            ("Td", 2) => { tlm = next(tlm, n[0], n[1]); tm = tlm; moved = true }
            ("TD", 2) => { lead = -n[1]; tlm = next(tlm, n[0], n[1]); tm = tlm; moved = true }
            ("TL", 1) => lead = n[0],
            ("T*", _) => { tlm = next(tlm, 0.0, -lead); tm = tlm; moved = true }
            ("BDC", _) => if let Some(Object::Dictionary(p)) = o.operands.get_mut(1) { p.remove(b"ActualText"); },
            ("Tj" | "TJ" | "'" | "\"", _) => {
                let newline = matches!(o.operator.as_str(), "'" | "\"");
                if newline { tlm = next(tlm, 0.0, -lead); tm = tlm; moved = true; }
                let p = mul(mul(tm, ctm), inv);
                let known = std::mem::replace(&mut moved, false);
                if gone.iter().any(|g| (p[5] - g[1]).abs() < (g[3] * 0.25).max(1.0) && p[4] > g[0] - 3.0 && (!known || p[4] < g[2] + 2.0)) {
                    hits += 1;
                    if newline { out.push(lopdf::content::Operation::new("T*", vec![])); }
                    continue;
                }
            }
            _ => {}
        }
        out.push(o);
    }
    if hits == 0 { return Ok(()); }
    c.operations = out;
    let id = d.add_object(Stream::new(Dictionary::new(), c.encode()?));
    d.get_dictionary_mut(page)?.set("Contents", id);
    Ok(())
}

/// Ganti seluruh isi halaman dengan gambarnya, sehingga tulisan di bawah sensor benar-benar hilang.
pub fn flatten(data: &[u8], password: &str, list: &[u32], blobs: &[Vec<u8>]) -> Res<Vec<u8>> {
    let mut d = pages::open(data, password)?;
    let ids: Vec<ObjectId> = d.get_pages().into_values().collect();
    for (n, b) in list.iter().zip(blobs) {
        let id = *ids.get(*n as usize).ok_or(Fail("RANGE".into()))?;
        let (m, vh) = view(&d, id);
        let b0 = rect_of(&d, id, b"CropBox").or_else(|| rect_of(&d, id, b"MediaBox")).unwrap_or([0.0, 0.0, 612.0, 792.0]);
        let vw = if m[0] == 0.0 { b0[3] - b0[1] } else { b0[2] - b0[0] };
        let (im, _, _) = images::embed(&mut d, b)?;
        let c = d.add_object(Stream::new(Dictionary::new(), format!("q {} {} {} {} {} {} cm {vw} 0 0 {vh} 0 0 cm /I Do Q", m[0], m[1], m[2], m[3], m[4], m[5]).into_bytes()));
        pages::drop_annots(&mut d, id);
        let p = d.get_dictionary_mut(id)?;
        for k in [&b"Thumb"[..], b"PieceInfo", b"Metadata", b"StructParents"] { p.remove(k); }
        p.set("Contents", c);
        p.set("Resources", dictionary! { "XObject" => dictionary! { "I" => im } });
    }
    pages::forget(&mut d);
    pages::save(d)
}
