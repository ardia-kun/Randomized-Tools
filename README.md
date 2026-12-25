# Randomized Tools

Kumpulan 36 tools gratis untuk PDF, foto, dan video, ditambah pengunduh video.

**Buka situsnya: https://ardia-kun.github.io/Randomized-Tools/**

Dokumen, foto, dan video diproses di perangkatmu sendiri. Tidak ada file yang diunggah ke server.

## Fitur

### Dokumen

- **Scan dokumen:** foto kertas diluruskan, dibersihkan dari bayangan, lalu dijadikan PDF
- **Edit PDF:** ubah teks, coret, stabilo, tanda tangan, gambar, dan sensor permanen
- **Isi formulir PDF:** ketik langsung di kolomnya
- **OCR:** hasil scan bisa dicari, disalin, atau diubah ke Word, Excel, dan teks
- **Dari PDF:** Word, Excel, teks, JPG, PNG
- **Jadi PDF:** Word (.docx), Excel (.xlsx, .csv), PowerPoint (.pptx), JPG, PNG
- **Rapikan PDF:** gabung, pisah, hapus dan atur halaman, kompres (bisa dengan batas KB), nomor halaman, watermark, kunci, dan buka kunci

### Foto

- **Pas foto:** ganti latar dan susun ukuran 2×3, 3×4, atau 4×6 siap cetak
- **Hapus latar** foto, logo, atau tanda tangan
- **Upscale foto** 2× dan 4× dengan AI
- Kompres (bisa dengan batas KB), ubah format, dan buat kode QR

### Video

- Potong video tanpa menurunkan kualitas
- Kompres video, bisa dengan batas MB
- Ambil MP3 dari video

### Downloader

| Tool | Perlu server sendiri? |
| --- | --- |
| TikTok | Tidak. Tautannya diproses oleh layanan pihak ketiga tikwm.com |
| YouTube, Instagram, Facebook | Ya |

### Dipasang sebagai aplikasi

Di Chrome Android, tekan **Pasang** atau pilih **Tambahkan ke layar utama**. Setelah itu, tautan video bisa langsung dibagikan dari aplikasi lain ke Randomized Tools. Tombol **Simpan semua untuk offline** di bagian bawah halaman membuat tools dokumen, foto, dan video bisa dipakai tanpa internet.

## Menyiapkan server pengunduh

GitHub Pages hanya bisa menyajikan halaman statis, sedangkan YouTube, Instagram, dan Facebook memblokir unduhan langsung dari browser. Karena itu dibutuhkan server kecil. Ada dua pilihan, dan keduanya boleh dipasang bersamaan: situs akan mencoba yang satu lagi kalau yang pertama gagal.

### Di HP (disarankan untuk YouTube)

Pasang [Termux](https://termux.dev), lalu jalankan:

```sh
curl -fsSLO https://ardia-kun.github.io/Randomized-Tools/server/termux.sh
bash termux.sh
```

Supaya bisa dinyalakan sekali ketuk, pasang juga Termux:Widget dari sumber yang sama dengan Termux, lalu tambahkan widget **Randomized-Tools** ke layar utama.

### Di cloud (Render)

Render bisa meminta kartu untuk verifikasi, tergantung akunnya. Kalau tidak mau mengisi kartu, pakai server di HP saja.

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

- Hapus latar, pas foto, dan upscale mengandalkan AI. Tepi rambut bisa kurang rapi, dan upscale menebak detail yang hilang.
- PowerPoint ke PDF belum mendukung grafik dan SmartArt.
- Kompres video butuh browser yang punya encoder video, misalnya Chrome atau Edge terbaru.

## Teknologi

| Bagian | Dibuat dengan |
| --- | --- |
| Mesin PDF, Excel, QR, dan scan (`engine/`) | Rust, dikompilasi ke WebAssembly |
| Tampilan (`index.html`, `css/`, `js/`) | HTML, CSS, dan JavaScript tanpa framework |
| AI foto (`vendor/ai/`) | U²-Net dan Real-ESRGAN, lewat ONNX Runtime dan TensorFlow.js |
| Video (`vendor/media/`) | Mediabunny dengan encoder bawaan browser |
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

Untuk menambah tool, daftarkan di `js/app.js`, lalu buat modulnya di `js/tools/`. Setelah menambah file, jalankan `./offline.sh`.

## Ketentuan pemakaian

Unduh hanya konten milikmu sendiri atau yang memang kamu punya izinnya, dan ikuti ketentuan tiap platform.
