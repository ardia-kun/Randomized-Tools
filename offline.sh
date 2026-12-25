#!/bin/sh
# Perbarui daftar file untuk "Simpan semua untuk offline" dan versi simpanan vendor/ di sw.js. Jalankan setelah menambah atau menghapus file.
cd "$(dirname "$0")"
{ echo '['; find index.html icon.svg manifest.webmanifest css js wasm vendor icons -type f ! -name '*.md' ! -path '*/cmaps/*' | sort | sed 's/.*/"&",/'; echo '"./"]'; } > offline.json
V=$(find vendor -type f ! -name '*.md' | sort | xargs sha256sum | sha256sum | cut -c1-10)
sed -i "s/^const VENDOR = .*/const VENDOR = '$V';/" sw.js
