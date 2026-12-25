#!/data/data/com.termux/files/usr/bin/bash
# Pasang server pengunduh di Termux, lengkap dengan tombol untuk Termux:Widget.
set -e
pkg update -y
pkg install -y python ffmpeg nodejs curl
pip install -U yt-dlp yt-dlp-ejs
mkdir -p ~/randomized-tools ~/.shortcuts
curl -fsSL https://ardia-kun.github.io/Randomized-Tools/server/server.py -o ~/randomized-tools/server.py
cat > ~/.shortcuts/Randomized-Tools <<'S'
#!/data/data/com.termux/files/usr/bin/bash
termux-wake-lock
trap termux-wake-unlock EXIT
pip install -qU yt-dlp yt-dlp-ejs || echo "Pembaruan yt-dlp dilewati."
python ~/randomized-tools/server.py
S
chmod 700 ~/.shortcuts ~/.shortcuts/Randomized-Tools
echo "Selesai. Lain kali jalankan: bash ~/.shortcuts/Randomized-Tools"
exec bash ~/.shortcuts/Randomized-Tools
