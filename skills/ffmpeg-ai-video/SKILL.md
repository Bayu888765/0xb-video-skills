# ffmpeg-ai-video

## STATUS — BACA DULU

**TERINSTAL + TERVERIFIKASI JALAN (4 Des 2026, ~22:05 WIB).**
Video tes pertama BERHASIL: `~/workspace/notes/ffmpeg-ai-test/output/beach-volleyball-test.mp4`
(22,1 detik, 1080×1920, h264+aac, 10,6 MB) + thumbnail. Naskah tes:
`~/workspace/notes/ffmpeg-ai-test/script.json`. Suara narasi Piper
(en_US-lessac-medium, offline, kualitas robotik tapi jelas) — BUKAN
edge-tts. Caption karaoke GAGAL (faster-whisper: `open() got an
unexpected keyword argument 'metadata_errors'`) — video jadi tanpa
caption bakar. Render ulang ~5–6 menit (TTS + gambar ter-cache).

Tiga jebakan VM ini (semuanya sudah dites 4 Des 2026):
1. **edge-tts MATI**: websocket ke speech.platform.bing.com gagal
   `SSL: WRONG_VERSION_NUMBER` (proxy egress tidak mendukungnya).
   **gTTS juga MATI**: 403 dari translate.google.com (file 0 byte).
   Jalan keluar: Piper TTS lokal — `uv run --with piper-tts python -m
   piper.download_voices en_US-lessac-medium` (model 63 MB dari
   HuggingFace, egress HF jalan), sintesis 5 teks ke WAV → MP3,
   lalu isi cache TTS pipeline (`~/.cache/ffmpeg-ai/jobs/<slug>/tts/`
   + `hash.txt` = sha256(voice+rate+teks)[:16], voice
   `en-US-JennyNeural`, rate shorts `+12%`, urutan teks hook, cta,
   lalu segmen) supaya pipeline melewati tahap TTS.
2. **httpx MATI kalau NO_PROXY berisi `[::1]`**: `InvalidURL: Invalid
   port: ':1]'` di tahap gambar (Pollinations). Jalan keluar: jalankan
   dengan `NO_PROXY= no_proxy=` dikosongkan.
3. **`-o` HARUS nama file .mp4, bukan direktori**: `-o .../output`
   (direktori) membuat export gagal di detik terakhir
   (`Unable to choose an output format`). Pakai
   `-o .../output/beach-volleyball-test.mp4`.

Perintah jalan yang terverifikasi:
`NO_PROXY= no_proxy= .venv/bin/ffmpeg-ai generate "beach volleyball sunny summer" --script ~/workspace/notes/ffmpeg-ai-test/script.json -o ~/workspace/notes/ffmpeg-ai-test/output/beach-volleyball-test.mp4`
(dari `~/workspace/tools/ffmpeg-ai`).

## Nama

ffmpeg-ai-video — pembuat video slideshow AI gratis (gambar + voiceover +
caption) via CLI Python `ffmpeg-ai`.

## Deskripsi

Tool open-source (MIT, github.com/numbpill3d/ffmpeg-ai) yang mengubah satu
topik teks menjadi video MP4 lengkap: naskah dari LLM gratis, gambar AI,
voiceover TTS, caption karaoke yang dibakar ke video, dan thumbnail.
**JUJUR: ini BUKAN video gerak AI sejati seperti Kling/Runway/Sora.**
Outputnya adalah slideshow gambar diam dengan efek zoom/pan Ken Burns +
transisi xfade + narasi suara + teks. Cocok untuk YouTube Shorts / video
penjelasan, TIDAK cocok untuk adegan karakter bergerak (misal voli pantai).

## Kapan dipakai

- User minta video gratis dari topik teks (Shorts 9:16 ≤58 detik, atau
  landscape 16:9 sampai 10 menit).
- User sudah punya OpenRouter API key gratis, ATAU mau jalur tanpa LLM
  (lihat "Jalur tanpa key" di bawah).
- JANGAN dipakai untuk: animasi karakter, image-to-video gerak,
  video dari foto orang (tidak ada fitur itu).

## Cara kerja (pipeline)

1. Naskah: OpenRouter LLM gratis (fallback 6 model) → hook + segmen + CTA
   + visual prompt per segmen. **Butuh `OPENROUTER_API_KEY`.**
2. Voiceover: edge-tts (Microsoft Edge, tanpa key), paralel per segmen.
3. Gambar: 7 provider berurutan, fallback otomatis:
   bfl → fal → prodia → **pollinations (gratis, tanpa key)** →
   huggingface → stable_horde (guest key bawaan) → together.
   Kalau semua gagal → placeholder gradient PIL (gambar polos + teks).
4. Video: tiap gambar jadi klip Ken Burns (`zoompan`), digabung dengan
   transisi xfade, audio narasi digabung, caption dari faster-whisper
   lokal (base, int8, CPU) dibakar sebagai subtitle karaoke.
5. Opsional: musik latar (sidechain ducking), thumbnail JPG, laporan
   `run_report.json`. Cache job di `~/.cache/ffmpeg-ai/jobs/<slug>/`.

## Instalasi (HANYA SETELAH PERSETUJUAN USER)

Prasyarat di VM ini: Python 3.12.3 ✅, ffmpeg 8.1.2 ✅, `uv` ❌
(belum terinstal — instal dulu dari https://github.com/astral-sh/uv
atau `pip install uv`).

```bash
cd ~/workspace/tools/ffmpeg-ai
uv pip install -e ".[dev]"        # butuh uv; atau: pip install -e .
cp .env.example .env              # isi OPENROUTER_API_KEY
```

Key gratis OpenRouter — **USER YANG BUAT SENDIRI, JANGAN dibuatkan
atas nama user**:
1. Buka https://openrouter.ai → daftar (email / Google / GitHub).
2. Keys → Create Key → salin key-nya.
3. Tempel ke `~/workspace/tools/ffmpeg-ai/.env` sebagai
   `OPENROUTER_API_KEY=sk-or-...` (jangan pernah kirim key lewat chat).
4. Model gratis yang dipakai: `openai/gpt-oss-120b:free` dkk.
   (limit rate free tier berlaku; tool otomatis fallback antar model.)

## Jalur tanpa key (tanpa LLM sama sekali)

Pipeline mendukung naskah dari file (`--script`), jadi video BISA dibuat
tanpa OpenRouter key: tulis sendiri `script.json`, gambar dari
Pollinations (tanpa key), TTS edge-tts (tanpa key), whisper lokal.
Perintahnya (setelah instalasi disetujui):

```bash
ffmpeg-ai generate "topik" --script ~/path/script.json --providers pollinations
```

Format `script.json` (contoh minimal):

```json
{
  "title": "Pantai Musim Panas",
  "hook": {"text": "Satu kalimat pembuka yang mengejutkan.",
           "visual_prompts": ["pantai tropis cerah, pasir putih, ombak, fotorealistik"]},
  "segments": [
    {"text": "Satu sampai tiga kalimat narasi.",
     "visual_prompts": ["prompt gambar 1", "prompt gambar 2"]}
  ],
  "cta": {"text": "Satu-dua kalimat penutup dan pertanyaan.",
          "visual_prompts": ["prompt gambar penutup"]},
  "viral_package": {"hashtags": ["#pantai"], "description": "deskripsi singkat",
                    "thumbnail_prompt": "thumbnail kontras tinggi"}
}
```

Catatan: `--dry-run` (naskah saja, tanpa render) tetap butuh LLM/key,
jadi BUKAN jalur tanpa key.

## Perintah utama

```bash
ffmpeg-ai generate "sejarah bulan"                              # Shorts 9:16
ffmpeg-ai generate "sejarah romawi" --mode landscape -d 300     # 16:9, 5 mnt
ffmpeg-ai generate "topik" --render-mode kenburns               # sinematik
ffmpeg-ai generate "topik" --render-mode fast-preview           # cek cepat
ffmpeg-ai generate "topik" --style dramatic                     # preset gaya
ffmpeg-ai generate "topik" --images-dir ~/gambar-saya/          # gambar sendiri
ffmpeg-ai generate "topik" --music ~/musik/ambient.mp3          # musik latar
ffmpeg-ai batch topics.txt -o ~/Videos/batch/                   # banyak topik
ffmpeg-ai gui                                                    # panel desktop
```

Mode: shorts 1080×1920 ≤58 detik (default kenburns); landscape
1920×1080 ≤10 menit (default storyboard). Output: h.264 + aac,
caption karaoke (default) / plain / bold-center.

## Batasan jujur

- Slideshow gambar + Ken Burns, BUKAN video gerak AI. Jangan janjikan
  gerakan karakter/objek.
- Tanpa key OpenRouter, naskah harus ditulis manual (file JSON).
- Pollinations gratis tapi rate-limit per IP (VM ini IP bersama) —
  kalau 429, gambar bisa jadi placeholder polos. Provider berbayar
  (BFL/Fal/Prodia) opsional dan TIDAK dipakai tanpa key user.
- Voiceover edge-tts: suara Inggris (en-US/en-GB/dll) — tidak ada
  suara Indonesia di daftar voice tool ini.
- faster-whisper model base di CPU: caption butuh waktu render tambahan.
- Fitur auto-upload YouTube (`auto/youtube.py`, OAuth Google) opsional —
  jangan dipakai tanpa persetujuan eksplisit user (butuh
  `client_secrets.json` dari Google Cloud + login Google user).
- Fitur `channels`/`auto` (panen topik Reddit/HN, auto-publish):
  di luar kebutuhan user; jangan aktifkan tanpa diminta.
- Total kode sumber ~7.200 baris (bukan ~550) — studi baca hanya
  mencakup file inti; `video/composer.py`, `video/captions.py`,
  `channels/*`, `auto/harvest.py`, `auto/music.py`, `gui.py`
  belum dibaca baris-per-baris.

## File terkait

- Repo: `~/workspace/tools/ffmpeg-ai/` (clone 4 Des 2026)
- Skill ini: `~/workspace/custom-skills/ffmpeg-ai-video/SKILL.md`
- Catatan instalasi/laporan: lihat laporan agen 4 Des 2026
  (status instalasi + uji video masih tertunda persetujuan user).
