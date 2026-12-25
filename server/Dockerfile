FROM denoland/deno:bin AS deno
FROM python:3.13-slim
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg && rm -rf /var/lib/apt/lists/*
COPY --from=deno /deno /usr/local/bin/deno
RUN pip install --no-cache-dir -U yt-dlp yt-dlp-ejs
COPY server.py /app/server.py
RUN useradd -m app
USER app
# Batas untuk hosting gratis: audio tetap M4A dan maksimal 300 MB per berkas.
ENV HOST=0.0.0.0 PYTHONUNBUFFERED=1 LIGHT=1 MAX_MB=300
CMD ["python", "/app/server.py"]
