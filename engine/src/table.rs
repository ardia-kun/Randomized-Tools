use crate::{Fail, Res};
use rust_xlsxwriter::{Format, Workbook, Worksheet};
use serde::Deserialize;

#[derive(Deserialize)]
struct Page { n: u32, items: Vec<Item> }
#[derive(Deserialize, Clone)]
struct Item { s: String, x: f32, y: f32, w: f32, size: f32, #[serde(default)] bold: bool }
struct Line { y: f32, size: f32, items: Vec<Item> }
#[derive(Clone)]
struct Cell { s: String, x: f32, r: f32, bold: bool }

fn lines(mut items: Vec<Item>) -> Vec<Line> {
    items.sort_by(|a, b| a.y.total_cmp(&b.y).then(a.x.total_cmp(&b.x)));
    let mut out: Vec<Line> = vec![];
    for it in items {
        match out.iter_mut().rev().take(6).find(|l| (l.y - it.y).abs() < (l.size.min(it.size) * 0.4).max(2.0)) {
            Some(l) => { l.size = l.size.max(it.size); l.items.push(it) }
            None => out.push(Line { y: it.y, size: it.size, items: vec![it] }),
        }
    }
    for l in &mut out { l.items.sort_by(|a, b| a.x.total_cmp(&b.x)); }
    out
}

/// Potong baris menjadi sel, lalu sejajarkan kolom untuk satu halaman.
fn table(lines: &[Line]) -> (Vec<(f32, f32)>, Vec<Vec<Option<Cell>>>) {
    let rows: Vec<Vec<Cell>> = lines.iter().map(|l| {
        let mut cells: Vec<Cell> = vec![];
        for i in &l.items {
            if let Some(c) = cells.last_mut() {
                let gap = i.x - c.r;
                if gap < l.size * 0.9 {
                    if gap > l.size * 0.14 && !c.s.ends_with(' ') { c.s.push(' '); }
                    c.s += &i.s; c.r = i.x + i.w; c.bold &= i.bold;
                    continue;
                }
            }
            cells.push(Cell { s: i.s.clone(), x: i.x, r: i.x + i.w, bold: i.bold });
        }
        cells
    }).collect();
    let max = rows.iter().map(Vec::len).max().unwrap_or(0);
    let need = max.div_ceil(2).max(2);
    let mut all: Vec<&Cell> = rows.iter().filter(|r| r.len() >= need).flatten().collect();
    all.sort_by(|a, b| a.x.total_cmp(&b.x));
    let mut cols: Vec<(f32, f32)> = vec![];
    for c in all {
        match cols.iter_mut().find(|k| c.x < k.1 && c.r > k.0) { Some(k) => { k.0 = k.0.min(c.x); k.1 = k.1.max(c.r) } None => cols.push((c.x, c.r)) }
    }
    if cols.is_empty() { cols.push((0.0, 300.0)); }
    let body = rows.into_iter().map(|r| {
        let (single, mut out) = (r.len() == 1, vec![None::<Cell>; cols.len()]);
        for c in r {
            let hit = |k: &(f32, f32)| c.r.min(k.1) - c.x.max(k.0);
            let i = if single && c.x < cols[0].1 { 0 } else { (0..cols.len()).max_by(|&a, &b| hit(&cols[a]).total_cmp(&hit(&cols[b]))).unwrap_or(0) };
            match &mut out[i] { Some(o) => { o.s.push(' '); o.s += &c.s } o => *o = Some(c) }
        }
        out
    }).collect();
    (cols, body)
}

/// Angka → (nilai, format). NIK, nomor telepon, dan kode berawalan nol sengaja tetap teks.
fn number(s: &str, loc: &str) -> Option<(f64, String)> {
    let (th, dc) = match loc { "id" => ('.', ','), "en" => (',', '.'), _ => return None };
    let mut t = s.trim();
    let paren = t.starts_with('(') && t.ends_with(')') && t.len() > 2;
    if paren { t = &t[1..t.len() - 1]; }
    let pct = t.ends_with('%');
    if pct { t = t[..t.len() - 1].trim_end(); }
    let neg = t.starts_with('-');
    if neg { t = t[1..].trim_start(); }
    let (int, dec) = match t.split_once(dc) { Some((a, b)) => (a, Some(b)), None => (t, None) };
    let digits = |x: &str| !x.is_empty() && x.bytes().all(|b| b.is_ascii_digit());
    if dec.is_some_and(|d| !digits(d)) { return None; }
    let g: Vec<&str> = int.split(th).collect();
    if !g.iter().all(|x| digits(x)) || (g.len() > 1 && (g[0].len() > 3 || g[1..].iter().any(|x| x.len() != 3))) { return None; }
    let clean = g.concat();
    if (clean.len() > 1 && clean.starts_with('0')) || clean.len() + dec.map_or(0, str::len) > 15 { return None; }
    let mut v: f64 = format!("{clean}.{}", dec.unwrap_or("0")).parse().ok()?;
    if neg || paren { v = -v; }
    if pct { v /= 100.0; }
    let f = format!("{}{}{}", if g.len() > 1 { "#,##0" } else { "0" }, dec.map_or(String::new(), |d| format!(".{}", "0".repeat(d.len()))), if pct { "%" } else { "" });
    Some((v, f))
}

pub fn to_xlsx(pages: &str, loc: &str, one: bool) -> Res<Vec<u8>> {
    let err = |e: rust_xlsxwriter::XlsxError| Fail(e.to_string());
    let pages: Vec<Page> = serde_json::from_str(pages)?;
    if pages.iter().all(|p| p.items.is_empty()) { return Err(Fail("NO_TEXT".into())); }
    let mut wb = Workbook::new();
    let (mut ws, mut row, mut wid): (Option<Worksheet>, u32, Vec<f64>) = (None, 0, vec![]);
    for p in pages.into_iter().filter(|p| !p.items.is_empty()) {
        if !one { if let Some(w) = ws.take() { wb.push_worksheet(w); } row = 0; wid.clear(); }
        if ws.is_none() { let mut w = Worksheet::new(); w.set_name(if one { "Data".into() } else { format!("Halaman {}", p.n) }).map_err(err)?; ws = Some(w); }
        let w = ws.as_mut().unwrap();
        let (cols, body) = table(&lines(p.items));
        for (i, c) in cols.iter().enumerate() {
            let v = ((c.1 - c.0) as f64 / 5.2 + 3.0).min(60.0);
            if wid.len() <= i { wid.push(0.0); }
            if v > wid[i] { wid[i] = v; w.set_column_width(i as u16, v).map_err(err)?; }
        }
        for r in body {
            for (k, c) in r.into_iter().enumerate() {
                let Some(c) = c else { continue };
                let f = if c.bold { Format::new().set_bold() } else { Format::new() };
                match number(&c.s, loc) {
                    Some((v, nf)) => w.write_number_with_format(row, k as u16, v, &f.set_num_format(nf)),
                    None => w.write_string_with_format(row, k as u16, c.s.trim(), &f),
                }.map_err(err)?;
            }
            row += 1;
        }
    }
    if let Some(w) = ws { wb.push_worksheet(w); }
    wb.save_to_buffer().map_err(err)
}

#[cfg(test)]
mod tests {
    use super::number;
    #[test]
    fn angka() {
        assert_eq!(number("1.234.567,89", "id"), Some((1234567.89, "#,##0.00".into())));
        assert_eq!(number("1.234", "id").unwrap().0, 1234.0);
        assert_eq!(number("1.234", "en").unwrap().0, 1.234);
        assert_eq!(number("(500)", "id").unwrap().0, -500.0);
        assert_eq!(number("12,5%", "id").unwrap().0, 0.125);
        for s in ["081234567890", "3502123456789012", "1.23", "12.3456", "", "-", "2024-01-02", "Rp 5"] { assert_eq!(number(s, "id"), None, "{s}"); }
        assert_eq!(number("0,5", "id").unwrap().0, 0.5);
        assert_eq!(number("5", "teks"), None);
    }
}
