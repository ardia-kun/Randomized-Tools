FROM denoland/deno:bin AS deno
FROM python:3.13-slim
RUN apt-get update && apt-get install -y --no-install-recommends ffmpeg && rm -rf /var/lib/apt/lists/*
COPY --from=deno /deno /usr/local/bin/deno
RUN pip install --no-cache-dir -U yt-dlp yt-dlp-ejs
COPY server.py /app/server.py
RUN useradd -m app
USER app
ENV HOST=0.0.0.0 PYTHONUNBUFFERED=1
CMD ["python", "/app/server.py"]
