#!/bin/sh
# Perbarui daftar file untuk "Simpan semua untuk offline". Jalankan setelah menambah atau menghapus file.
cd "$(dirname "$0")"
{ echo '['; find index.html icon.svg manifest.webmanifest css js wasm vendor icons -type f ! -name '*.md' ! -path '*/cmaps/*' | sort | sed 's/.*/"&",/'; echo '"./"]'; } > offline.json
