use crate::{Fail, Res};
use lopdf::{dictionary, encryption::crypt_filters::{Aes256CryptFilter, CryptFilter}, Dictionary, Document, EncryptionState, EncryptionVersion, Object, ObjectId, Permissions, SaveOptions};
use std::{collections::{BTreeMap, HashMap, HashSet}, sync::Arc};

pub fn open(data: &[u8], password: &str) -> Res<Document> {
    let r = if password.is_empty() { Document::load_mem(data) } else { Document::load_mem_with_password(data, password) };
    let d = match r {
        Ok(d) => d,
        // PDF tak terkunci tetap boleh dibuka walau kata sandi diisi.
        Err(e) => match Document::load_mem(data) { Ok(d) if !d.is_encrypted() => d, Ok(_) => return Err(Fail("PASSWORD".into())), Err(_) => { let m = e.to_string().to_lowercase(); return Err(Fail(if m.contains("password") || m.contains("crypt") { "PASSWORD".into() } else { "BAD_PDF".into() })) } },
    };
    if d.is_encrypted() { return Err(Fail("PASSWORD".into())); }
    if d.get_pages().is_empty() { return Err(Fail("BAD_PDF".into())); }
    Ok(d)
}

pub fn save(mut d: Document) -> Res<Vec<u8>> {
    d.encryption_state = None;
    d.trailer.remove(b"Encrypt");
    d.prune_objects();
    d.renumber_objects();
    d.compress();
    if d.version.as_str() < "1.5" { d.version = "1.5".into(); }
    let mut out = Vec::new();
    d.save_with_options(&mut out, SaveOptions::builder().use_object_streams(true).use_xref_streams(true).build()).map_err(|e| Fail(e.to_string()))?;
    Ok(out)
}

/// Atribut halaman yang boleh diwarisi dari node induk.
pub fn inherited(d: &Document, page: ObjectId, key: &[u8]) -> Option<Object> {
    let (mut id, mut hops) = (page, 0);
    loop {
        let dict = d.get_dictionary(id).ok()?;
        if let Ok(v) = dict.get(key) { return Some(v.clone()); }
        id = dict.get(b"Parent").ok()?.as_reference().ok()?;
        hops += 1;
        if hops > 64 { return None; }
    }
}

pub fn rotation(d: &Document, page: ObjectId) -> i64 {
    let r = inherited(d, page, b"Rotate").and_then(|o| d.dereference(&o).ok().and_then(|x| x.1.as_i64().ok())).unwrap_or(0);
    r.rem_euclid(360) / 90 * 90
}

pub fn build(docs: &[Document], plan: &[u32]) -> Res<Vec<u8>> {
    if plan.is_empty() || plan.len() % 3 != 0 { return Err(Fail("EMPTY".into())); }
    let mut out = Document::with_version("1.7");
    let pages_id = out.new_object_id();
    let mut lists: HashMap<u32, Vec<ObjectId>> = HashMap::new();
    let (mut fields, mut form): (Vec<Object>, Option<Dictionary>) = (vec![], None);
    for (si, src) in docs.iter().enumerate() {
        let si = si as u32;
        let used: HashSet<u32> = plan.chunks(3).filter(|c| c[0] == si).map(|c| c[1]).collect();
        if used.is_empty() { continue; }
        let mut d = src.clone();
        d.renumber_objects_with(out.max_id + 1);
        let ids: Vec<ObjectId> = d.get_pages().into_values().collect();
        for &id in &ids {
            for key in [&b"Resources"[..], b"MediaBox", b"CropBox", b"Rotate"] {
                if let Some(v) = inherited(&d, id, key) { d.get_dictionary_mut(id)?.set(key, v); }
            }
        }
        if let Some(f) = d.catalog().ok().and_then(|c| c.get(b"AcroForm").ok()).and_then(|o| d.dereference(o).ok()).and_then(|x| x.1.as_dict().ok()).cloned() {
            if let Some(a) = f.get(b"Fields").ok().and_then(|o| d.dereference(o).ok()).and_then(|x| x.1.as_array().ok()) { fields.extend(a.iter().cloned()); }
            if form.is_none() { form = Some(f); }
        }
        // Halaman yang dibuang benar-benar dihapus isinya, bukan sekadar disembunyikan.
        let dropped: HashSet<ObjectId> = ids.iter().enumerate().filter(|(i, _)| !used.contains(&(*i as u32))).map(|(_, id)| *id).collect();
        for &id in &dropped {
            for w in annots(&d, id) { d.objects.remove(&w); }
        }
        for id in &dropped { d.objects.remove(id); }
        out.max_id = d.max_id.max(out.max_id);
        out.objects.extend(d.objects);
        lists.insert(si, ids);
    }
    let (mut kids, mut seen): (Vec<Object>, HashSet<ObjectId>) = (vec![], HashSet::new());
    for c in plan.chunks(3) {
        let &src = lists.get(&c[0]).and_then(|l| l.get(c[1] as usize)).ok_or(Fail("RANGE".into()))?;
        let rot = (rotation(&out, src) + c[2] as i64).rem_euclid(360);
        let mut page = out.get_dictionary(src)?.clone();
        page.set("Parent", pages_id);
        page.set("Rotate", rot);
        let id = if seen.insert(src) { src } else { page.remove(b"Annots"); out.new_object_id() };
        out.objects.insert(id, page.into());
        kids.push(id.into());
    }
    let count = kids.len() as i64;
    out.objects.insert(pages_id, dictionary! { "Type" => "Pages", "Kids" => kids, "Count" => count }.into());
    let mut cat = dictionary! { "Type" => "Catalog", "Pages" => pages_id };
    if let Some(mut f) = form {
        fields.retain(|o| o.as_reference().map(|r| alive(&out, r, 0)).unwrap_or(false));
        if !fields.is_empty() { f.set("Fields", fields); f.remove(b"XFA"); f.remove(b"CO"); cat.set("AcroForm", f); }
    }
    let root = out.add_object(cat);
    out.trailer.set("Root", root);
    save(out)
}

fn annots(d: &Document, page: ObjectId) -> Vec<ObjectId> {
    d.get_dictionary(page).ok().and_then(|p| p.get(b"Annots").ok()).and_then(|o| d.dereference(o).ok()).and_then(|x| x.1.as_array().ok())
        .map(|a| a.iter().filter_map(|o| o.as_reference().ok()).collect()).unwrap_or_default()
}
/// Kolom formulir masih punya kotak isian di halaman yang tersisa?
fn alive(d: &Document, id: ObjectId, depth: u8) -> bool {
    let Ok(f) = d.get_dictionary(id) else { return false };
    match f.get(b"Kids").ok().and_then(|o| d.dereference(o).ok()).and_then(|x| x.1.as_array().ok()) {
        Some(k) if depth < 32 => k.iter().filter_map(|o| o.as_reference().ok()).any(|r| alive(d, r, depth + 1)),
        _ => true,
    }
}

pub fn unlock(data: &[u8], password: &str) -> Res<Vec<u8>> {
    if let Ok(d) = Document::load_mem(data) { if !d.is_encrypted() && !d.was_encrypted() { return Err(Fail("NOT_LOCKED".into())); } }
    save(open(data, password)?)
}

pub fn protect(data: &[u8], old: &str, new: &str) -> Res<Vec<u8>> {
    let mut d = Document::load_mem(&save(open(data, old)?)?)?;
    let mut key = [0u8; 32];
    getrandom::fill(&mut key).map_err(|e| Fail(e.to_string()))?;
    if d.trailer.get(b"ID").is_err() {
        let mut r = [0u8; 16];
        getrandom::fill(&mut r).map_err(|e| Fail(e.to_string()))?;
        let id = Object::String(r.to_vec(), lopdf::StringFormat::Hexadecimal);
        d.trailer.set("ID", vec![id.clone(), id]);
    }
    let cf: Arc<dyn CryptFilter> = Arc::new(Aes256CryptFilter);
    let state = EncryptionState::try_from(EncryptionVersion::V5 {
        encrypt_metadata: true, crypt_filters: BTreeMap::from([(b"StdCF".to_vec(), cf)]), file_encryption_key: &key,
        stream_filter: b"StdCF".to_vec(), string_filter: b"StdCF".to_vec(), owner_password: new, user_password: new, permissions: Permissions::all(),
    })?;
    d.version = "1.7".into();
    d.encrypt(&state)?;
    let mut out = Vec::new();
    d.save_to(&mut out).map_err(|e| Fail(e.to_string()))?;
    Ok(out)
}

/// Hapus anotasi dan kotak formulir sebuah halaman beserta isinya.
pub fn drop_annots(d: &mut Document, page: ObjectId) {
    for w in annots(d, page) {
        let parent = d.get_dictionary(w).ok().and_then(|x| x.get(b"Parent").ok()).and_then(|o| o.as_reference().ok());
        // Nilai formulir bisa tersimpan di induknya, bukan di kotaknya.
        if let Some(p) = parent.filter(|p| *p != page) { if let Ok(f) = d.get_dictionary_mut(p) { f.remove(b"V"); f.remove(b"DV"); } }
        d.objects.remove(&w);
    }
    if let Ok(p) = d.get_dictionary_mut(page) { p.remove(b"Annots"); }
}
/// Buang salinan isi dokumen di luar halaman: struktur aksesibilitas, metadata, daftar isi, dan XFA.
pub fn forget(d: &mut Document) {
    if let Ok(c) = d.catalog_mut() { for k in [&b"StructTreeRoot"[..], b"MarkInfo", b"Metadata", b"Outlines", b"PieceInfo"] { c.remove(k); } }
    let form = d.catalog().ok().and_then(|c| c.get(b"AcroForm").ok()).and_then(|o| o.as_reference().ok());
    if let Some(f) = form { if let Ok(f) = d.get_dictionary_mut(f) { f.remove(b"XFA"); } }
    else if let Ok(Object::Dictionary(f)) = d.catalog_mut().and_then(|c| c.get_mut(b"AcroForm")) { f.remove(b"XFA"); }
}

/// Buang kotak formulir setelah isinya digambar ke halaman; tautan dan catatan lain tetap ada.
pub fn drop_form(data: &[u8]) -> Res<Vec<u8>> {
    let mut d = open(data, "")?;
    let ids: Vec<ObjectId> = d.get_pages().into_values().collect();
    for id in ids {
        let Some(list) = d.get_dictionary(id).ok().and_then(|p| p.get(b"Annots").ok()).and_then(|o| d.dereference(o).ok()).and_then(|x| x.1.as_array().ok()).cloned() else { continue };
        let keep: Vec<Object> = list.into_iter().filter(|o| !d.dereference(o).ok().and_then(|x| x.1.as_dict().ok()).and_then(|a| a.get(b"Subtype").ok()).and_then(|s| s.as_name().ok()).is_some_and(|n| n == b"Widget")).collect();
        d.get_dictionary_mut(id)?.set("Annots", keep);
    }
    d.catalog_mut()?.remove(b"AcroForm");
    save(d)
}
