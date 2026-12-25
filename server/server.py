#!/usr/bin/env python3
"""Server pengunduh untuk Randomized Tools.

Berjalan di perangkatmu sendiri (Termux, PC, atau VPS) dan memakai yt-dlp.
API-nya kompatibel dengan cobalt: POST / dengan {"url": "..."}.

    python server.py                 # hanya bisa diakses dari perangkat ini
    TOKEN=rahasia HOST=0.0.0.0 python server.py   # untuk VPS (pasang HTTPS di depannya)

Variabel lain: PORT (8787), COOKIES (berkas cookies.txt), ORIGINS (dipisah koma),
MAX_MB (batas ukuran per berkas), LIGHT=1 (audio tetap M4A, untuk server ber-CPU kecil).
"""
import hmac, json, os, re, secrets, shutil, sys, tempfile, threading, time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import quote, urlsplit

try:
    import yt_dlp
except ImportError:
    sys.exit("yt-dlp belum terpasang. Jalankan: pip install -U yt-dlp yt-dlp-ejs")

HOST, PORT = os.environ.get("HOST", "127.0.0.1"), int(os.environ.get("PORT", "8787"))
TOKEN, COOKIES = os.environ.get("TOKEN", ""), os.environ.get("COOKIES", "")
ORIGINS = {o.strip() for o in os.environ.get("ORIGINS", "https://ardia-kun.github.io,http://localhost:8000,http://127.0.0.1:8000").split(",")}
SITES = ("youtube.com", "youtu.be", "tiktok.com", "instagram.com", "facebook.com", "fb.watch")
MAX_MB, LIGHT = int(os.environ.get("MAX_MB", "0")), os.environ.get("LIGHT") == "1"
FFMPEG = bool(shutil.which("ffmpeg"))
RUNTIMES = {n: {} for n in ("deno", "node", "bun") if shutil.which(n)}
KEEP = 3600  # detik sebelum hasil unduhan dihapus
files, progress, slots = {}, {}, threading.BoundedSemaphore(3)


def allowed(url):
    try:
        p = urlsplit(url)
        host = (p.hostname or "").lower()
    except ValueError:
        return False
    return p.scheme in ("http", "https") and any(host == s or host.endswith("." + s) for s in SITES)


def sweep(everything=False):
    for k, (path, _, t) in list(files.items()):
        if everything or time.time() - t > KEEP:
            files.pop(k, None)
            shutil.rmtree(path.parent, ignore_errors=True)


def options(folder, audio, quality, job):
    def hook(d):
        total = d.get("total_bytes") or d.get("total_bytes_estimate")
        if job and total:
            progress[job] = round(d.get("downloaded_bytes", 0) / total * 100)

    o = {
        "outtmpl": str(folder / "%(title).80B [%(id)s].%(ext)s"), "quiet": True, "no_warnings": True, "noprogress": True,
        "noplaylist": True, "playlist_items": "1:10", "progress_hooks": [hook], "retries": 3, "socket_timeout": 25,
    }
    if RUNTIMES:
        o["js_runtimes"] = RUNTIMES
    if COOKIES:
        o["cookiefile"] = COOKIES
    if MAX_MB:
        o["max_filesize"] = MAX_MB * 1024 * 1024
    if audio:
        o["format"] = "ba[ext=m4a]/ba/b" if LIGHT else "ba/b"
        if FFMPEG and not LIGHT:
            o["postprocessors"] = [{"key": "FFmpegExtractAudio", "preferredcodec": "mp3", "preferredquality": "192"}]
    else:
        o["format"] = "bv*+ba/b" if FFMPEG else "b"
        o["format_sort"] = [f"res:{quality}", "vcodec:h264", "acodec:aac"]
        if FFMPEG:
            o["merge_output_format"] = "mp4"
    return o


def explain(e):
    m = re.sub(r"\x1b\[[0-9;]*m", "", str(e)).replace("ERROR: ", "")
    low = m.lower()
    if "not a bot" in low:
        return "YouTube menolak alamat internet server ini. Pakai server di HP."
    if "login" in low or "sign in" in low or "cookies" in low or "rate-limit" in low:
        return "Situs ini meminta login. Coba lagi nanti, atau jalankan server dengan COOKIES=cookies.txt."
    if "private" in low:
        return "Postingan ini privat."
    if "unsupported url" in low or "no video" in low:
        return "Tidak ada video di tautan ini."
    return m[:300]


def fetch(body):
    audio = body.get("downloadMode") == "audio"
    q = str(body.get("videoQuality", "1080"))
    folder, job = Path(tempfile.mkdtemp(dir=ROOT)), str(body.get("job", ""))[:40]
    try:
        with slots, yt_dlp.YoutubeDL(options(folder, audio, q if q.isdigit() else "4320", job)) as y:
            y.download([body["url"]])
        got = sorted(p for p in folder.iterdir() if p.is_file() and p.suffix not in (".part", ".ytdl"))
        if not got:
            raise RuntimeError(f"Berkas lebih besar dari batas {MAX_MB} MB. Pilih kualitas lebih rendah." if MAX_MB else "no video")
    except BaseException:
        shutil.rmtree(folder, ignore_errors=True)
        raise
    finally:
        progress.pop(job, None)
    out = []
    for p in got:
        key = secrets.token_urlsafe(18)
        own = Path(tempfile.mkdtemp(dir=ROOT)) / p.name
        p.rename(own)
        files[key] = (own, p.name, time.time())
        out.append((key, p.name))
    shutil.rmtree(folder, ignore_errors=True)
    return out


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, fmt, *args):
        print(time.strftime("%H:%M:%S"), self.command, self.path.split("?")[0][:20], args[1] if len(args) > 1 else "")

    def origin_ok(self):
        o = self.headers.get("Origin")
        return o in ORIGINS

    def auth_ok(self):
        return not TOKEN or hmac.compare_digest(self.headers.get("Authorization", "").encode(), f"Api-Key {TOKEN}".encode())

    def cors(self):
        if self.origin_ok():
            self.send_header("Access-Control-Allow-Origin", self.headers["Origin"])
            self.send_header("Access-Control-Allow-Headers", "Content-Type, Accept, Authorization")
            self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
            self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Vary", "Origin")

    def reply(self, data, code=200):
        raw = json.dumps(data).encode()
        self.send_response(code)
        self.cors()
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def fail(self, text, code=400):
        self.close_connection = True
        self.reply({"status": "error", "error": {"code": "server", "message": text}}, code)

    def do_HEAD(self):
        self.send_response(200)
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.cors()
        self.send_header("Content-Length", "0")
        self.end_headers()

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/":
            return self.reply({"randomized": {"ytdlp": yt_dlp.version.__version__, "ffmpeg": FFMPEG, "js": bool(RUNTIMES), "auth": self.auth_ok()}})
        if path.startswith("/progress/"):
            return self.reply({"percent": progress.get(path[10:])})
        item = files.get(path[8:]) if path.startswith("/tunnel/") else None
        if not item or not item[0].exists():
            return self.fail("Berkas sudah dihapus. Unduh ulang dari situsnya.", 404)
        self.send_response(200)
        self.cors()
        self.send_header("Content-Type", "application/octet-stream")
        self.send_header("Content-Length", str(item[0].stat().st_size))
        self.send_header("Content-Disposition", "attachment; filename*=UTF-8''" + quote(item[1]))
        self.end_headers()
        try:
            with item[0].open("rb") as f:
                shutil.copyfileobj(f, self.wfile, 1 << 18)
        except (BrokenPipeError, ConnectionResetError):
            self.close_connection = True

    def do_POST(self):
        sweep()
        if not self.origin_ok():
            return self.fail("Situs ini tidak diizinkan memakai server.", 403)
        if not self.auth_ok():
            return self.fail("Kunci akses salah.", 401)
        try:
            size = int(self.headers.get("Content-Length", 0))
            body = json.loads(self.rfile.read(size)) if 0 < size < 10000 else {}
            url = body.get("url", "")
        except (ValueError, AttributeError):
            return self.fail("Permintaan tidak valid.")
        if not isinstance(url, str) or not allowed(url):
            return self.fail("Hanya tautan YouTube, TikTok, Instagram, dan Facebook yang didukung.")
        try:
            got = fetch(body)
        except Exception as e:
            print("  gagal:", str(e)[:300])
            return self.fail(explain(e))
        items = [{"type": "video", "url": f"/tunnel/{k}", "filename": n} for k, n in got]
        self.reply({"status": "tunnel", **items[0]} if len(items) == 1 else {"status": "picker", "picker": items})


if __name__ == "__main__":
    if HOST not in ("127.0.0.1", "localhost", "::1") and not TOKEN:
        sys.exit("Isi TOKEN dulu kalau server dibuka ke jaringan.")
    ROOT = tempfile.mkdtemp(prefix="randomized-")
    if not FFMPEG:
        print("Peringatan: ffmpeg tidak ada. Kualitas video terbatas dan MP3 tidak tersedia.")
    if not RUNTIMES:
        print("Peringatan: Node.js/Deno tidak ada. Sebagian video YouTube bisa gagal.")
    print(f"Server siap di http://{HOST}:{PORT} (Ctrl+C untuk berhenti)")
    try:
        ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        shutil.rmtree(ROOT, ignore_errors=True)
