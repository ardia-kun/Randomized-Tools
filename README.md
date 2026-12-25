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

- **Dari PDF:** Word (termasuk tabel dan warna), Excel, JPG, PNG, teks
- **Jadi PDF:** Word (.docx, termasuk header, footer, dan nomor halaman), Excel (.xlsx, .csv), JPG, PNG
- **OCR:** PDF hasil scan dibaca otomatis saat diubah ke Word, Excel, atau teks, dan bisa dijadikan PDF yang dapat dicari
- **Edit PDF:** ubah teks, tambah teks, coret, stabilo, tanda tangan, gambar, dan sensor permanen
- **Olah PDF:** gabung, pisah, hapus halaman, urutkan dan putar, kompres, nomor halaman, watermark, kunci, dan buka kunci

### Gambar

- Kompres gambar
- Ubah format gambar (JPG, PNG, WebP)
- Buat kode QR

## Menyiapkan server pengunduh

GitHub Pages hanya bisa menyajikan halaman statis, sedangkan YouTube, Instagram, dan Facebook memblokir unduhan langsung dari browser. Karena itu dibutuhkan server kecil. Ada dua pilihan, dan keduanya boleh dipasang bersamaan: situs akan mencoba yang satu lagi kalau yang pertama gagal.

### Di HP (disarankan untuk YouTube)

Pasang [Termux](https://termux.dev), lalu jalankan:

```sh
curl -fsSLO https://ardia-kun.github.io/Randomized-Tools/server/termux.sh
bash termux.sh
```

Supaya bisa dinyalakan sekali ketuk, pasang juga Termux:Widget dari sumber yang sama dengan Termux, lalu tambahkan widget **Randomized-Tools** ke layar utama.

### Di cloud (gratis, Render)

Pakai **New → Web Service**, bukan Blueprint, karena Blueprint bisa meminta kartu.

1. Buka https://dashboard.render.com/web/new, pilih **Public Git Repository**, lalu isi `https://github.com/ardia-kun/Randomized-Tools`.
2. Isi **Language** `Docker`, **Root Directory** `server`, dan **Instance Type** `Free`.
3. Tambahkan Environment Variable `TOKEN` berisi kata sandi acak buatanmu, lalu tekan **Deploy**.
4. Isi alamat `.onrender.com` dan `TOKEN` tadi di situs: **Server pengunduh → Simpan & cek server**.

Paket gratisnya tertidur setelah 15 menit menganggur, jadi unduhan pertama bisa menunggu sekitar satu menit. YouTube sering menolak server cloud; untuk YouTube, pakai server di HP. Kalau unduhan mulai sering gagal, perbarui yt-dlp lewat **Manual Deploy → Clear build cache & deploy**.

### Di komputer

Siapkan Python, FFmpeg, dan Node.js, lalu:

```sh
pip install -U yt-dlp yt-dlp-ejs
curl -O https://ardia-kun.github.io/Randomized-Tools/server/server.py
python server.py
```

Pengaturan lewat variabel lingkungan:

| Variabel | Bawaan | Kegunaan |
| --- | --- | --- |
| `PORT` | `8787` | Port server |
| `HOST` | `127.0.0.1` | Alamat yang didengarkan |
| `TOKEN` | kosong | Kunci akses, wajib kalau `HOST` dibuka ke jaringan |
| `COOKIES` | kosong | Berkas `cookies.txt` untuk postingan yang meminta login |
| `MAX_MB` | tanpa batas | Batas ukuran per berkas |
| `LIGHT` | mati | Isi `1` supaya audio tetap M4A, untuk server ber-CPU kecil |
| `ORIGINS` | situs ini dan `localhost:8000` | Situs yang boleh memakai server |

Server [cobalt](https://github.com/imputnet/cobalt) milik sendiri juga bisa dipakai.

## Batasan

- OCR mengenali bahasa Indonesia dan Inggris. Tulisan tangan dan scan yang buram sering salah baca.
- Hasil OCR ke Word tidak membawa foto dan format tebal atau miring.
- Word ke PDF memakai font pengganti yang mirip Times New Roman, Arial, dan Calibri. Catatan kaki dipindah ke akhir dokumen.
- "Tutup putih" di editor hanya menutupi. Untuk data rahasia, pakai "Sensor": halamannya disimpan sebagai gambar sehingga tulisan di baliknya hilang.

## Teknologi

| Bagian | Dibuat dengan |
| --- | --- |
| Mesin PDF, Excel, dan QR (`engine/`) | Rust, dikompilasi ke WebAssembly |
| Tampilan (`index.html`, `css/`, `js/`) | HTML, CSS, dan JavaScript tanpa framework |
| OCR (`vendor/ocr/`) | Tesseract, dikompilasi ke WebAssembly |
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
