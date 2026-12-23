# 0xb Video Skills

Kumpulan skill video yang dibuat dan diuji untuk workflow AI video: anime reference-locked, storyboard sebelum generate, prompt per shot, kontak dan konsekuensi, QC frame, pickup insert, dan perbaikan satu variabel.

## Mulai dari sini

Baca `skills/video-master/SKILL.md` dulu. Itu pintu masuknya. Skill lain adalah detail per pipeline.

## Isi

- `skills/video-master` — peta semua skill video dan aturan gabungan.
- `skills/reference_locked_anime_video` — anime dengan referensi karakter terkunci, storyboard, shot list, QC.
- `skills/camera-continuity-prompt-tutor` — tutor prompt kamera dan kontinuitas: pembuka jauh, hold/burst, spatial map, damage ledger, kontak empat tahap, QC per persen klip.
- `skills/ai-film-production` — produksi film AI, stills-first, storyboard-first, repair-before-reroll.
- `skills/anime-cinematic-studio` — character bible, character sheet, consistency lock, scene prompt.
- `skills/text-to-video-generator` — workflow text-to-video umum.
- `skills/ffmpeg-ai-video` — editing dan finishing dengan ffmpeg.
- `skills/kenn-ronin-prompt-vault` — prompt vault, pickup insert, director cut, audit celah eksekusi.
- `skills/podcast_clip_channel` — klip podcast pendek dengan suara dan video asli.
- `skills/reel-house-rules` — aturan reel pendek.
- `examples/` — versi JavaScript portable dan update skill untuk agent lain.

## Aturan inti

1. Storyboard atau comic panel dicek sebelum menghabiskan kredit generate.
2. Referensi karakter dikunci item per item. Character sheet adalah referensi, bukan start frame.
3. Satu shot satu aksi utama, satu gerakan kamera.
4. Brutal berarti kontak terlihat dan ada konsekuensi, bukan blur dan kecepatan saja.
5. Cek frame awal, frame kontak, frame akhir, dan transisi sebelum bilang bagus.
6. Kalau satu shot meleset, perbaiki shot itu sebagai pickup. Jangan ulang semua.
7. Kalau kegagalan visual yang sama berulang dua kali, berhenti reroll prompt sama. Ubah satu variabel, pecah shot, atau ganti pendekatan.
8. Tidak ada janji nol risiko. Model video tetap bisa morphing, menghilangkan beat, dan menghindari kontak.

## Cara pakai di agent lain

Salin folder `skills/` ke folder custom skills agent tujuan, lalu suruh agent membaca `video-master/SKILL.md` lebih dulu. Untuk agent yang hanya menerima satu file, pakai `examples/skill-video-script-0xb-v2.js` atau gabungkan isi skill yang dibutuhkan.

## Catatan

Repo ini dipublish di GitHub: https://github.com/Bayu888765/0xb-video-skills Jangan masukkan API key, token, password, seed phrase, atau data pribadi ke repo ini.
