//! Mesin dokumen Randomized Tools. Semua fungsi menerima dan mengembalikan byte di memori;
//! tidak ada akses jaringan atau disk.
mod draw;
mod images;
mod pages;
mod scan;
mod table;

use wasm_bindgen::prelude::*;

/// Galat dengan kode singkat; pesan untuk pengguna disusun di sisi antarmuka.
#[derive(Debug, PartialEq)]
pub struct Fail(pub String);
pub type Res<T> = Result<T, Fail>;
impl From<lopdf::Error> for Fail {
    fn from(e: lopdf::Error) -> Self { Fail(format!("PDF: {e}")) }
}
impl From<serde_json::Error> for Fail {
    fn from(e: serde_json::Error) -> Self { Fail(format!("JSON: {e}")) }
}
fn js<T>(r: Res<T>) -> Result<T, JsError> { r.map_err(|e| JsError::new(&e.0)) }

/// Menampung satu atau beberapa PDF sumber, lalu menyusun PDF baru dari halaman-halamannya.
#[wasm_bindgen]
#[derive(Default)]
pub struct Job { docs: Vec<lopdf::Document> }

#[wasm_bindgen]
impl Job {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Job { Job::default() }
    /// Menambah sumber; mengembalikan jumlah halamannya.
    pub fn add(&mut self, data: &[u8], password: &str) -> Result<usize, JsError> {
        let d = js(pages::open(data, password))?;
        let n = d.get_pages().len();
        self.docs.push(d);
        Ok(n)
    }
    /// `plan`: rangkaian (nomor sumber, indeks halaman, putaran tambahan).
    pub fn build(&self, plan: &[u32]) -> Result<Vec<u8>, JsError> { js(pages::build(&self.docs, plan)) }
}

/// Wadah gambar untuk `overlay` dan `images_to_pdf`.
#[wasm_bindgen]
#[derive(Default)]
pub struct Blobs { list: Vec<Vec<u8>> }

#[wasm_bindgen]
impl Blobs {
    #[wasm_bindgen(constructor)]
    pub fn new() -> Blobs { Blobs::default() }
    pub fn push(&mut self, data: Vec<u8>) -> usize { self.list.push(data); self.list.len() - 1 }
}

#[wasm_bindgen]
pub fn overlay(data: &[u8], password: &str, ops: &str, blobs: &Blobs) -> Result<Vec<u8>, JsError> { js(draw::overlay(data, password, ops, &blobs.list)) }
#[wasm_bindgen]
pub fn flatten(data: &[u8], password: &str, list: &[u32], blobs: &Blobs) -> Result<Vec<u8>, JsError> { js(draw::flatten(data, password, list, &blobs.list)) }
#[wasm_bindgen]
pub fn images_to_pdf(layout: &str, blobs: &Blobs) -> Result<Vec<u8>, JsError> { js(images::to_pdf(layout, &blobs.list)) }
#[wasm_bindgen]
pub fn compress(data: &[u8], password: &str, max_side: u32, quality: u8) -> Result<Vec<u8>, JsError> { js(images::compress(data, password, max_side, quality)) }
#[wasm_bindgen]
pub fn unlock(data: &[u8], password: &str) -> Result<Vec<u8>, JsError> { js(pages::unlock(data, password)) }
#[wasm_bindgen]
pub fn protect(data: &[u8], old: &str, new: &str) -> Result<Vec<u8>, JsError> { js(pages::protect(data, old, new)) }
#[wasm_bindgen]
pub fn tables_to_xlsx(pages: &str, locale: &str, one_sheet: bool) -> Result<Vec<u8>, JsError> { js(table::to_xlsx(pages, locale, one_sheet)) }
#[wasm_bindgen]
pub fn can_encode(s: &str) -> bool { draw::encode(s).is_some() }
#[wasm_bindgen]
pub fn text_width(s: &str, bold: bool) -> f32 { draw::width(s, bold) }
#[wasm_bindgen]
pub fn find_quad(px: &[u8], w: usize, h: usize) -> Vec<f32> { scan::find_quad(px, w, h) }
#[wasm_bindgen]
pub fn warp(px: &[u8], w: usize, h: usize, quad: &[f32], ow: usize, oh: usize, mode: u8) -> Vec<u8> { scan::warp(px, w, h, quad, ow, oh, mode) }
#[wasm_bindgen]
pub fn matte(px: &[u8], w: usize, h: usize, mask: &[f32], mw: usize, mh: usize) -> Vec<u8> { scan::matte(px, w, h, mask, mw, mh) }
#[wasm_bindgen]
pub fn drop_form(data: &[u8]) -> Result<Vec<u8>, JsError> { js(pages::drop_form(data)) }
/// Kode QR sebagai deretan 0/1 persegi; sisi = akar panjangnya.
#[wasm_bindgen]
pub fn qr(text: &str) -> Result<Vec<u8>, JsError> {
    let c = qrcode::QrCode::with_error_correction_level(text, qrcode::EcLevel::M).map_err(|_| JsError::new("QR_TOO_LONG"))?;
    Ok(c.to_colors().iter().map(|c| (*c == qrcode::Color::Dark) as u8).collect())
}
