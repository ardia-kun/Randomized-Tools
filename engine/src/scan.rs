//! Pengolahan foto dokumen: mencari tepi kertas, meluruskan, dan menjernihkan; serta penghalusan masker latar.

type P = [f32; 2];
fn cross(o: P, a: P, b: P) -> f32 { (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]) }
fn area(p: &[P]) -> f32 { (0..p.len()).map(|i| { let (a, b) = (p[i], p[(i + 1) % p.len()]); a[0] * b[1] - a[1] * b[0] }).sum::<f32>().abs() / 2.0 }

fn hull(mut p: Vec<P>) -> Vec<P> {
    p.sort_by(|a, b| a[0].total_cmp(&b[0]).then(a[1].total_cmp(&b[1])));
    let half = |it: &mut dyn Iterator<Item = &P>| { let mut h: Vec<P> = vec![]; for &q in it { while h.len() > 1 && cross(h[h.len() - 2], h[h.len() - 1], q) <= 0.0 { h.pop(); } h.push(q); } h.pop(); h };
    let mut a = half(&mut p.iter());
    a.extend(half(&mut p.iter().rev()));
    a
}

/// Segi empat terluas di dalam selubung cembung.
fn best_quad(h: &[P]) -> Option<[P; 4]> {
    let step = (h.len() / 90).max(1);
    let h: Vec<P> = h.iter().copied().step_by(step).collect();
    let n = h.len();
    if n < 4 { return None; }
    let mut best = (0.0, None);
    for i in 0..n - 2 {
        for k in i + 2..n {
            let far = |r: &mut dyn Iterator<Item = usize>| r.map(|j| (cross(h[i], h[k], h[j]).abs(), j)).max_by(|a, b| a.0.total_cmp(&b.0));
            let (Some(a), Some(b)) = (far(&mut (i + 1..k)), far(&mut (k + 1..n).chain(0..i))) else { continue };
            if a.0 + b.0 > best.0 { best = (a.0 + b.0, Some([h[i], h[a.1], h[k], h[b.1]])); }
        }
    }
    best.1
}

/// Urutkan: kiri-atas, kanan-atas, kanan-bawah, kiri-bawah.
fn order(q: [P; 4]) -> [P; 4] {
    let c = [q.iter().map(|p| p[0]).sum::<f32>() / 4.0, q.iter().map(|p| p[1]).sum::<f32>() / 4.0];
    let mut v = q.to_vec();
    v.sort_by(|a, b| (a[1] - c[1]).atan2(a[0] - c[0]).total_cmp(&(b[1] - c[1]).atan2(b[0] - c[0])));
    let s = (0..4).min_by(|&a, &b| (v[a][0] + v[a][1]).total_cmp(&(v[b][0] + v[b][1]))).unwrap();
    [v[s], v[(s + 1) % 4], v[(s + 2) % 4], v[(s + 3) % 4]]
}

/// Cari kertas pada gambar kecil. Hasil: 8 angka 0..1, atau kosong bila tidak yakin.
pub fn find_quad(px: &[u8], w: usize, h: usize) -> Vec<f32> {
    if w < 20 || h < 20 || px.len() < w * h * 4 { return vec![]; }
    // Kertas cenderung terang dan tidak berwarna: pakai kanal terkecil, lalu diburamkan.
    let g: Vec<f32> = px.chunks_exact(4).map(|p| p[0].min(p[1]).min(p[2]) as f32).collect();
    let r = (w.max(h) / 130).max(1);
    let b = boxf(&boxf(&g, w, h, r), w, h, r);
    let mut hist = [0u32; 256];
    for &v in &b { hist[v as usize & 255] += 1; }
    let total = b.len() as f32;
    let sum: f32 = hist.iter().enumerate().map(|(i, &n)| i as f32 * n as f32).sum();
    let (mut wb, mut sb, mut otsu) = (0.0f32, 0.0f32, (0.0f32, 128.0f32));
    for (i, &n) in hist.iter().enumerate() {
        wb += n as f32; sb += i as f32 * n as f32;
        if wb == 0.0 || wb == total { continue; }
        let d = sb / wb - (sum - sb) / (total - wb);
        let s = wb * (total - wb) * d * d;
        if s > otsu.0 { otsu = (s, i as f32); }
    }
    let mut best: (f32, Option<[P; 4]>) = (0.0, None);
    for t in [-28.0, -14.0, 0.0, 14.0, 28.0, 42.0].map(|d| otsu.1 + d) {
        if !(20.0..250.0).contains(&t) { continue; }
        let mut seen = vec![false; w * h];
        for s in (0..w * h).step_by(7) {
            if seen[s] || b[s] <= t { continue; }
            let (mut st, mut n, mut rows) = (vec![s], 0usize, vec![(usize::MAX, 0usize); h]);
            seen[s] = true;
            while let Some(i) = st.pop() {
                n += 1;
                let (x, y) = (i % w, i / w);
                rows[y].0 = rows[y].0.min(x); rows[y].1 = rows[y].1.max(x);
                for j in [(x > 0).then(|| i - 1), (x + 1 < w).then(|| i + 1), (y > 0).then(|| i - w), (y + 1 < h).then(|| i + w)].into_iter().flatten() {
                    if !seen[j] && b[j] > t { seen[j] = true; st.push(j); }
                }
            }
            if (n as f32) < total * 0.1 { continue; }
            let pts: Vec<P> = rows.iter().enumerate().filter(|(_, r)| r.0 != usize::MAX).flat_map(|(y, r)| [[r.0 as f32, y as f32], [r.1 as f32 + 1.0, y as f32 + 1.0]]).collect();
            let hl = hull(pts);
            let Some(q) = best_quad(&hl) else { continue };
            let (ah, aq) = (area(&hl), area(&q));
            let (fill, fit) = (n as f32 / ah, aq / ah);
            // Seluruh foto terang bukan berarti kertas ditemukan.
            let edge = q.iter().filter(|p| p[0] < 2.0 || p[1] < 2.0 || p[0] > w as f32 - 2.0 || p[1] > h as f32 - 2.0).count();
            if fill < 0.6 || fit < 0.88 || aq < total * 0.12 || edge >= 3 { continue; }
            let score = aq / total * fill * fit.powi(6) * if edge > 1 { 0.7 } else { 1.0 };
            if score > best.0 { best = (score, Some(q)); }
        }
    }
    best.1.map(|q| order(q).iter().flat_map(|p| [(p[0] / w as f32).clamp(0.0, 1.0), (p[1] / h as f32).clamp(0.0, 1.0)]).collect()).unwrap_or_default()
}

fn boxf(a: &[f32], w: usize, h: usize, r: usize) -> Vec<f32> {
    let mut t = vec![0.0; a.len()];
    let mut o = vec![0.0; a.len()];
    for y in 0..h {
        let row = &a[y * w..(y + 1) * w];
        let mut s: f32 = row[..r.min(w)].iter().sum();
        for x in 0..w {
            if x + r < w { s += row[x + r]; }
            if x > r { s -= row[x - r - 1]; }
            t[y * w + x] = s / ((x + r).min(w - 1) - x.saturating_sub(r) + 1) as f32;
        }
    }
    let mut s = vec![0.0f32; w];
    for y in 0..r.min(h) { for x in 0..w { s[x] += t[y * w + x]; } }
    for y in 0..h {
        for x in 0..w {
            if y + r < h { s[x] += t[(y + r) * w + x]; }
            if y > r { s[x] -= t[(y - r - 1) * w + x]; }
            o[y * w + x] = s[x] / ((y + r).min(h - 1) - y.saturating_sub(r) + 1) as f32;
        }
    }
    o
}

/// Homografi dari persegi satuan ke segi empat.
fn homography(q: &[f32]) -> [f32; 8] {
    let (x0, y0, x1, y1, x2, y2, x3, y3) = (q[0], q[1], q[2], q[3], q[4], q[5], q[6], q[7]);
    let (dx1, dx2, dy1, dy2) = (x1 - x2, x3 - x2, y1 - y2, y3 - y2);
    let (sx, sy) = (x0 - x1 + x2 - x3, y0 - y1 + y2 - y3);
    let d = dx1 * dy2 - dx2 * dy1;
    let d = if d.abs() < 1e-6 { 1e-6 } else { d };
    let (g, h) = ((sx * dy2 - dx2 * sy) / d, (dx1 * sy - sx * dy1) / d);
    [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h]
}

/// Luruskan area `q` (piksel) menjadi `ow`×`oh`. mode: 0 asli, 1 jernih, 2 abu-abu, 3 hitam-putih.
pub fn warp(px: &[u8], w: usize, h: usize, q: &[f32], ow: usize, oh: usize, mode: u8) -> Vec<u8> {
    if q.len() < 8 || px.len() < w * h * 4 || ow * oh == 0 || w < 2 || h < 2 { return vec![]; }
    let m = homography(q);
    let mut out = vec![255u8; ow * oh * 4];
    // Rata-ratakan 4 titik bila hasilnya lebih kecil dari sumber, agar tulisan tidak bergerigi.
    let shrink = ((q[2] - q[0]).hypot(q[3] - q[1]) / ow as f32).max(1.0) > 1.4;
    let offs: &[(f32, f32)] = if shrink { &[(0.25, 0.25), (0.75, 0.25), (0.25, 0.75), (0.75, 0.75)] } else { &[(0.5, 0.5)] };
    for y in 0..oh {
        for x in 0..ow {
            let mut acc = [0.0f32; 3];
            for (ox, oy) in offs {
                let (u, v) = ((x as f32 + ox) / ow as f32, (y as f32 + oy) / oh as f32);
                let z = m[6] * u + m[7] * v + 1.0;
                let sx = ((m[0] * u + m[1] * v + m[2]) / z - 0.5).clamp(0.0, w as f32 - 1.001);
                let sy = ((m[3] * u + m[4] * v + m[5]) / z - 0.5).clamp(0.0, h as f32 - 1.001);
                let (ix, iy) = (sx as usize, sy as usize);
                let (fx, fy) = (sx - ix as f32, sy - iy as f32);
                let i = (iy * w + ix) * 4;
                for c in 0..3 {
                    acc[c] += (px[i + c] as f32 * (1.0 - fx) + px[i + 4 + c] as f32 * fx) * (1.0 - fy) + (px[i + w * 4 + c] as f32 * (1.0 - fx) + px[i + w * 4 + 4 + c] as f32 * fx) * fy;
                }
            }
            let o = (y * ow + x) * 4;
            for c in 0..3 { out[o + c] = (acc[c] / offs.len() as f32 + 0.5) as u8; }
        }
    }
    if mode > 0 { clean(&mut out, ow, oh, mode); }
    out
}

/// Hilangkan bayangan: perkirakan warna kertas per blok, lalu bagi setiap piksel dengannya.
fn clean(px: &mut [u8], w: usize, h: usize, mode: u8) {
    let b = (w.max(h) / 70).max(8);
    let (bw, bh) = (w.div_ceil(b), h.div_ceil(b));
    let mut paper = [vec![0.0f32; bw * bh], vec![0.0; bw * bh], vec![0.0; bw * bh]];
    for by in 0..bh {
        for bx in 0..bw {
            for (c, pl) in paper.iter_mut().enumerate() {
                let mut hist = [0u32; 256];
                let mut n = 0;
                for y in (by * b..((by + 1) * b).min(h)).step_by(2) { for x in (bx * b..((bx + 1) * b).min(w)).step_by(2) { hist[px[(y * w + x) * 4 + c] as usize] += 1; n += 1; } }
                let (mut k, mut v) = (0, 255);
                while v > 0 { k += hist[v]; if k * 8 >= n { break; } v -= 1; }
                pl[by * bw + bx] = v as f32;
            }
        }
    }
    for pl in paper.iter_mut() {
        // Bayangan berubah perlahan, sedangkan foto dan blok hitam berubah mendadak:
        // nilai kertas menjalar ke sekitarnya dengan penurunan 2% per blok.
        for pass in 0..4 {
            for k in 0..bw * bh {
                let i = if pass % 2 == 0 { k } else { bw * bh - 1 - k };
                let (x, y) = (i % bw, i / bw);
                let near = [(x > 0).then(|| i - 1), (x + 1 < bw).then(|| i + 1), (y > 0).then(|| i - bw), (y + 1 < bh).then(|| i + bw)].into_iter().flatten().map(|j| pl[j]).fold(0.0f32, f32::max);
                pl[i] = pl[i].max(near * 0.98).max(40.0);
            }
        }
        *pl = boxf(&boxf(pl, bw, bh, 1), bw, bh, 1);
    }
    let lv = |v: f32, lo: f32, hi: f32| ((v - lo) / (hi - lo)).clamp(0.0, 1.0);
    for y in 0..h {
        let fy = ((y as f32 + 0.5) / b as f32 - 0.5).clamp(0.0, bh as f32 - 1.0);
        let (y0, y1) = (fy as usize, (fy as usize + 1).min(bh - 1));
        let ty = fy - y0 as f32;
        for x in 0..w {
            let fx = ((x as f32 + 0.5) / b as f32 - 0.5).clamp(0.0, bw as f32 - 1.0);
            let (x0, x1) = (fx as usize, (fx as usize + 1).min(bw - 1));
            let tx = fx - x0 as f32;
            let i = (y * w + x) * 4;
            let mut v = [0.0f32; 3];
            for c in 0..3 {
                let p = &paper[c];
                let bg = (p[y0 * bw + x0] * (1.0 - tx) + p[y0 * bw + x1] * tx) * (1.0 - ty) + (p[y1 * bw + x0] * (1.0 - tx) + p[y1 * bw + x1] * tx) * ty;
                v[c] = px[i + c] as f32 / bg;
            }
            if mode > 1 { let l = v[0] * 0.3 + v[1] * 0.59 + v[2] * 0.11; v = [l; 3]; }
            for c in 0..3 { px[i + c] = (if mode == 3 { lv(v[c], 0.62, 0.8) } else { lv(v[c], 0.12, 0.93).powf(1.15) } * 255.0 + 0.5) as u8; }
        }
    }
}

/// Perbesar masker kecil ke ukuran foto dengan mengikuti tepi foto (guided filter).
pub fn matte(px: &[u8], w: usize, h: usize, mask: &[f32], mw: usize, mh: usize) -> Vec<u8> {
    if px.len() < w * h * 4 || mask.len() < mw * mh || w * h == 0 { return vec![]; }
    let g: Vec<f32> = px.chunks_exact(4).take(w * h).map(|p| (p[0] as f32 * 0.3 + p[1] as f32 * 0.59 + p[2] as f32 * 0.11) / 255.0).collect();
    let mut a = vec![0.0f32; w * h];
    for y in 0..h {
        let fy = ((y as f32 + 0.5) * mh as f32 / h as f32 - 0.5).clamp(0.0, mh as f32 - 1.0);
        let (y0, ty) = (fy as usize, fy.fract());
        let y1 = (y0 + 1).min(mh - 1);
        for x in 0..w {
            let fx = ((x as f32 + 0.5) * mw as f32 / w as f32 - 0.5).clamp(0.0, mw as f32 - 1.0);
            let (x0, tx) = (fx as usize, fx.fract());
            let x1 = (x0 + 1).min(mw - 1);
            a[y * w + x] = (mask[y0 * mw + x0] * (1.0 - tx) + mask[y0 * mw + x1] * tx) * (1.0 - ty) + (mask[y1 * mw + x0] * (1.0 - tx) + mask[y1 * mw + x1] * tx) * ty;
        }
    }
    let r = (w.max(h) / 160).max(2);
    let bx = |v: &[f32]| boxf(v, w, h, r);
    let mul = |p: &[f32], q: &[f32]| p.iter().zip(q).map(|(a, b)| a * b).collect::<Vec<f32>>();
    let (mg, ma, mga, mgg) = (bx(&g), bx(&a), bx(&mul(&g, &a)), bx(&mul(&g, &g)));
    let k: Vec<f32> = (0..w * h).map(|i| (mga[i] - mg[i] * ma[i]) / (mgg[i] - mg[i] * mg[i] + 1e-4)).collect();
    let b: Vec<f32> = (0..w * h).map(|i| ma[i] - k[i] * mg[i]).collect();
    let (mk, mb) = (bx(&k), bx(&b));
    (0..w * h).map(|i| { let v = ((mk[i] * g[i] + mb[i] - 0.12) / 0.76).clamp(0.0, 1.0); (v * v * (3.0 - 2.0 * v) * 255.0 + 0.5) as u8 }).collect()
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn kertas_miring_ditemukan() {
        let (w, h) = (200usize, 260usize);
        let q = [[40.0, 30.0], [165.0, 45.0], [155.0, 220.0], [30.0, 205.0]];
        let mut px = vec![0u8; w * h * 4];
        for y in 0..h { for x in 0..w {
            let p = [x as f32, y as f32];
            let inside = (0..4).all(|i| cross(q[i], q[(i + 1) % 4], p) >= 0.0);
            let v = if inside { if y % 12 < 2 && x > 60 && x < 140 { 60 } else { 225 } } else { 90 };
            px[(y * w + x) * 4..][..4].copy_from_slice(&[v, v, if inside { v } else { 50 }, 255]);
        } }
        let r = find_quad(&px, w, h);
        assert_eq!(r.len(), 8);
        for (i, p) in q.iter().enumerate() { assert!((r[i * 2] * w as f32 - p[0]).abs() < 5.0 && (r[i * 2 + 1] * h as f32 - p[1]).abs() < 5.0, "{r:?}"); }
        assert!(find_quad(&vec![230; w * h * 4], w, h).is_empty());
    }
}
