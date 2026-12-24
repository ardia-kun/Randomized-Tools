# Randomized Tools

Kumpulan tools gratis untuk mengunduh video serta mengolah PDF dan gambar.

**Buka situsnya: https://ardia-kun.github.io/Randomized-Tools/**

PDF dan gambar diproses di perangkatmu sendiri. Tidak ada file yang diunggah ke server.

## Fitur

### Downloader

| Tool | Perlu server sendiri? |
| --- | --- |
| YouTube | Ya |
| Instagram | Ya |
| Facebook | Ya |
| TikTok | Tidak. Tautannya diproses oleh layanan pihak ketiga tikwm.com |

### Dokumen

- **Dari PDF:** Word, Excel, JPG, PNG, teks
- **Jadi PDF:** Word (.docx), Excel (.xlsx, .csv), JPG, PNG
- **Olah PDF:** edit (ubah teks, coret, stabilo, tanda tangan, gambar), gabung, pisah, hapus halaman, urutkan dan putar, kompres, nomor halaman, watermark, kunci, dan buka kunci

### Gambar

- Kompres gambar
- Ubah format gambar (JPG, PNG, WebP)
- Buat kode QR

## Menyiapkan server pengunduh

GitHub Pages hanya bisa menyajikan halaman statis, sedangkan YouTube, Instagram, dan Facebook memblokir unduhan langsung dari browser. Karena itu, ketiganya butuh server kecil yang berjalan di perangkatmu.

Di Android, pasang [Termux](https://termux.dev), lalu jalankan:

```sh
pkg install -y python ffmpeg nodejs
pip install -U yt-dlp yt-dlp-ejs
curl -O https://ardia-kun.github.io/Randomized-Tools/server/server.py
python server.py
```

Di komputer, siapkan Python, FFmpeg, dan Node.js, lalu mulai dari baris kedua.

Biarkan server menyala, buka situsnya, lalu tekan **Server pengunduh → Cek server**. Izinkan akses jaringan lokal kalau browser bertanya.

Pengaturan lewat variabel lingkungan:

| Variabel | Bawaan | Kegunaan |
| --- | --- | --- |
| `PORT` | `8787` | Port server |
| `HOST` | `127.0.0.1` | Alamat yang didengarkan |
| `TOKEN` | kosong | Kunci akses, wajib kalau `HOST` dibuka ke jaringan |
| `COOKIES` | kosong | Berkas `cookies.txt` untuk postingan yang meminta login |
| `ORIGINS` | situs ini dan `localhost:8000` | Situs yang boleh memakai server |

Server [cobalt](https://github.com/imputnet/cobalt) milik sendiri juga bisa dipakai.

Kalau unduhan tiba-tiba gagal, perbarui yt-dlp dulu: `pip install -U yt-dlp yt-dlp-ejs`.

## Batasan

- Hasil PDF ke Word mempertahankan teks, format huruf, dan gambar, tetapi tabel rumit bisa bergeser.
- PDF hasil scan tidak bisa diubah menjadi teks atau Excel karena belum ada OCR.
- Word ke PDF tidak membawa header, footer, dan font khusus.
- "Ubah teks" dan "Tutup putih" di editor menimpa tulisan lama, tidak menghapusnya dari file. Jangan dipakai untuk menyensor data rahasia.

## Teknologi

| Bagian | Dibuat dengan |
| --- | --- |
| Mesin PDF, Excel, dan QR (`engine/`) | Rust, dikompilasi ke WebAssembly |
| Tampilan (`index.html`, `css/`, `js/`) | HTML, CSS, dan JavaScript tanpa framework |
| Server pengunduh (`server/`) | Python dan yt-dlp |

Mesin Rust berjalan di Web Worker supaya tampilan tidak macet. Pustaka lain di `vendor/` dimuat hanya saat tool terkait dipakai.

## Pengembangan

Menjalankan situs di komputer:

```sh
python3 -m http.server 8000
```

Membangun ulang mesin Rust setelah mengubah `engine/`:

```sh
rustup target add wasm32-unknown-unknown
cargo install wasm-bindgen-cli --version 0.2.130
./engine/build.sh
```

Untuk menambah tool, daftarkan di `js/app.js`, lalu buat modulnya di `js/tools/`.

## Ketentuan pemakaian

Unduh hanya konten milikmu sendiri atau yang memang kamu punya izinnya, dan ikuti ketentuan tiap platform.
