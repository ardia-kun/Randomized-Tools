use crate::{pages, Fail, Res};
use image::{codecs::jpeg::JpegEncoder, imageops::FilterType, DynamicImage, GenericImageView, ImageDecoder, ImageFormat};
use lopdf::{dictionary, Dictionary, Document, Object, ObjectId, Stream};
use serde::Deserialize;
use std::io::Cursor;

fn xobject(w: u32, h: u32, cs: &str, data: Vec<u8>) -> Stream {
    Stream::new(dictionary! { "Type" => "XObject", "Subtype" => "Image", "Width" => w as i64, "Height" => h as i64, "ColorSpace" => cs, "BitsPerComponent" => 8 }, data)
}

/// Tanam JPEG (apa adanya) atau PNG (tanpa kehilangan kualitas, transparansi dipertahankan).
pub fn embed(d: &mut Document, data: &[u8]) -> Res<(ObjectId, u32, u32)> {
    let bad = |_| Fail("BAD_IMAGE".into());
    if data.starts_with(&[0xff, 0xd8]) {
        let dec = image::codecs::jpeg::JpegDecoder::new(Cursor::new(data)).map_err(bad)?;
        let (w, h) = dec.dimensions();
        let cs = if dec.color_type().channel_count() == 1 { "DeviceGray" } else { "DeviceRGB" };
        let mut s = xobject(w, h, cs, data.to_vec()).with_compression(false);
        s.dict.set("Filter", "DCTDecode");
        return Ok((d.add_object(s), w, h));
    }
    let img = image::load_from_memory_with_format(data, ImageFormat::Png).map_err(bad)?;
    let (w, h) = img.dimensions();
    let rgba = img.to_rgba8();
    let mut s = xobject(w, h, "DeviceRGB", rgba.pixels().flat_map(|p| [p[0], p[1], p[2]]).collect());
    if rgba.pixels().any(|p| p[3] != 255) {
        let mut m = xobject(w, h, "DeviceGray", rgba.pixels().map(|p| p[3]).collect());
        m.compress()?;
        let id = d.add_object(m);
        s.dict.set("SMask", id);
    }
    s.compress()?;
    Ok((d.add_object(s), w, h))
}

#[derive(Deserialize)]
struct Lay { pw: f32, ph: f32, x: f32, y: f32, w: f32, h: f32 }

pub fn to_pdf(layout: &str, blobs: &[Vec<u8>]) -> Res<Vec<u8>> {
    let lay: Vec<Lay> = serde_json::from_str(layout)?;
    let mut d = Document::with_version("1.7");
    let pid = d.new_object_id();
    let mut kids: Vec<Object> = vec![];
    for (l, b) in lay.iter().zip(blobs) {
        let (im, _, _) = embed(&mut d, b)?;
        let c = d.add_object(Stream::new(Dictionary::new(), format!("q {} 0 0 {} {} {} cm /I Do Q", l.w, l.h, l.x, l.ph - l.y - l.h).into_bytes()));
        kids.push(d.add_object(dictionary! { "Type" => "Page", "Parent" => pid, "MediaBox" => vec![0.into(), 0.into(), l.pw.into(), l.ph.into()], "Contents" => c, "Resources" => dictionary! { "XObject" => dictionary! { "I" => im } } }).into());
    }
    let n = kids.len() as i64;
    if n == 0 { return Err(Fail("EMPTY".into())); }
    d.objects.insert(pid, dictionary! { "Type" => "Pages", "Kids" => kids, "Count" => n }.into());
    let root = d.add_object(dictionary! { "Type" => "Catalog", "Pages" => pid });
    d.trailer.set("Root", root);
    pages::save(d)
}

/// Kecilkan gambar di dalam PDF; teks dan garis tidak disentuh.
pub fn compress(data: &[u8], password: &str, max_side: u32, quality: u8) -> Res<Vec<u8>> {
    let mut d = pages::open(data, password)?;
    let ids: Vec<ObjectId> = d.objects.iter().filter(|(_, o)| o.as_stream().is_ok_and(|s| s.dict.get(b"Subtype").and_then(Object::as_name).is_ok_and(|n| n == b"Image"))).map(|(k, _)| *k).collect();
    for id in ids {
        let Some((img, gray)) = decode(&d, id) else { continue };
        let (w, h) = img.dimensions();
        let img = if w.max(h) > max_side { img.resize(max_side, max_side, FilterType::CatmullRom) } else { img };
        let (nw, nh) = img.dimensions();
        let mut buf = Vec::new();
        let enc = JpegEncoder::new_with_quality(&mut buf, quality);
        let ok = if gray { img.to_luma8().write_with_encoder(enc) } else { img.to_rgb8().write_with_encoder(enc) };
        if ok.is_err() { continue; }
        let Ok(s) = d.get_object_mut(id).and_then(Object::as_stream_mut) else { continue };
        if buf.len() as f32 > s.content.len() as f32 * 0.92 { continue; }
        s.dict.set("Width", nw as i64);
        s.dict.set("Height", nh as i64);
        s.dict.set("BitsPerComponent", 8);
        s.dict.set("ColorSpace", if gray { "DeviceGray" } else { "DeviceRGB" });
        s.dict.set("Filter", "DCTDecode");
        s.dict.remove(b"DecodeParms");
        s.set_content(buf);
        s.allows_compression = false;
    }
    if let Ok(c) = d.catalog_mut() { c.remove(b"Metadata"); c.remove(b"PieceInfo"); }
    pages::save(d)
}

/// Hanya gambar 8-bit abu-abu/RGB biasa; format khusus (CMYK, masker, indeks) dilewati agar warnanya tidak rusak.
fn decode(d: &Document, id: ObjectId) -> Option<(DynamicImage, bool)> {
    let s = d.get_object(id).ok()?.as_stream().ok()?;
    let get = |k: &[u8]| s.dict.get(k).ok().and_then(|o| d.dereference(o).ok()).map(|x| x.1);
    if get(b"ImageMask").is_some_and(|o| o.as_bool().unwrap_or(false)) || get(b"Mask").is_some() || get(b"Decode").is_some() || get(b"BitsPerComponent")?.as_i64().ok()? != 8 { return None; }
    // SMask milik gambar lain juga berupa gambar abu-abu; aman dikecilkan, tetapi artefak JPEG di tepi transparan mengganggu.
    if d.objects.values().any(|o| o.as_stream().is_ok_and(|x| x.dict.get(b"SMask").and_then(Object::as_reference).is_ok_and(|r| r == id))) { return None; }
    let gray = match get(b"ColorSpace")? {
        Object::Name(n) if n == b"DeviceRGB" => false,
        Object::Name(n) if n == b"DeviceGray" => true,
        Object::Array(a) => match a.first()?.as_name().ok()? {
            b"ICCBased" => match d.dereference(a.get(1)?).ok()?.1.as_stream().ok()?.dict.get(b"N").ok()?.as_i64().ok()? { 1 => true, 3 => false, _ => return None },
            b"CalRGB" => false,
            b"CalGray" => true,
            _ => return None,
        },
        _ => return None,
    };
    let (w, h) = (get(b"Width")?.as_i64().ok()? as u32, get(b"Height")?.as_i64().ok()? as u32);
    if (w as u64) * (h as u64) < 10_000 || (w as u64) * (h as u64) > 60_000_000 { return None; }
    let filters: Vec<Vec<u8>> = match get(b"Filter") { None => vec![], Some(Object::Name(n)) => vec![n.clone()], Some(Object::Array(a)) => a.iter().filter_map(|o| o.as_name().ok().map(|n| n.to_vec())).collect(), _ => return None };
    match filters.iter().map(|f| f.as_slice()).collect::<Vec<_>>()[..] {
        [b"DCTDecode"] => { let i = image::load_from_memory_with_format(&s.content, ImageFormat::Jpeg).ok()?; (i.dimensions() == (w, h)).then_some((i, gray)) }
        [] | [b"FlateDecode"] | [b"LZWDecode"] => {
            let raw = s.get_plain_content().ok()?;
            let i = if gray { DynamicImage::ImageLuma8(image::GrayImage::from_raw(w, h, raw)?) } else { DynamicImage::ImageRgb8(image::RgbImage::from_raw(w, h, raw)?) };
            Some((i, gray))
        }
        _ => None,
    }
}
