---
name: video-master
description: Satu pintu semua skill video user. Pakai untuk video anime/film AI, duel, storyboard, prompt Kling/Seedance/Veo/Muse Video/SandBase, klip podcast Ruang Lega, reel vertikal, edit ffmpeg. Baca skill sumber yang ditunjuk peta di bawah sebelum kerja; file ini gabungan aturan, bukan pengganti detail sumber.
---

# Video Master — gabungan semua skill video (20 Des 2026)

User adalah sutradara, asisten kru. Bahasa percakapan Indonesia, prompt siap tempel Inggris, dialog Jepang tetap Jepang. Zero risiko tidak ada; risiko diturunkan, diakui, dicek frame kontak sebelum serah.

## Peta skill sumber (baca yang relevan sebelum kerja)
- `reference_locked_anime_video` — inti anime: baca referensi item per item, lock karakter/ruang/transisi, storyboard dicek sebelum kuota, gerakan penuh, benturan, Muse Video satu efek per klip.
- `ai-film-production` — lapisan produksi: stills-first, shot list, render slate, production bible, checklist 7 langkah, repair sebelum reroll, Seedance/Kling/Veo/Higgsfield.
- `anime-cinematic-studio` — character bible/sheet, consistency lock, prompt per shot Veo/Kling/Runway/Pika, dialog/kamera/lighting/QC.
- `text-to-video-generator` — naskah jadi video.
- `ffmpeg-ai-video` — edit deterministik ffmpeg: potong, gabung, subtitle, kompres, impact frame/hitstop frame-exact di edit.
- `podcast_clip_channel` — Ruang Lega: suara+video asli, judul besar, subtitle kuning, nama pembicara + link sumber di video, review user dulu, upload hanya atas kata jalan, verifikasi akun dan channel Ruang Lega.
- `reel-house-rules` + reel-* — vertikal 9:16, safe area, caption, level audio, render deterministik.
- `anime-puppet-studio`, `cartoon-3d-short`, `minecraft-*`, `bang-motion`, `captions`, blender-* — gaya/pipeline khusus, pakai hanya bila proyeknya itu; puppet/zoom tidak pernah disajikan setara animasi generate.

## Aturan gabungan yang selalu aktif
1. Studi dulu: buka gambar referensi, ekstrak frame klip referensi, daftar item per item, tandai yang tidak terbaca, jangan mengarang.
2. Storyboard/komik dicek user sebelum bakar kuota/kredit. Akun, kuota, durasi, biaya diverifikasi di layar; akun mirip dibaca ulang persis.
3. Lock diulang persis tiap klip: style, karakter dengan hitungan persis prop, ruang kiri-kanan-jarak-skala, eyeline, keadaan senjata, arah cahaya.
4. Kamera: establishing dulu, makin dekat saat tensi naik, terkunci kebanyakan shot, satu gerakan per shot, hard cut, whip pan hanya transisi dash, tanpa whip-pan blur saat kontak/handheld.
5. Gerakan: anticipation-aksi-follow-through, spacing ease-in/out, held pose, ma, tanpa idle, tanpa gerakan robotik seragam.
6. Efek satu kalimat urutan, berakhir di puncak. Katana satu busur baja putih, bukan energy beam. Speed line di tepi frame.
7. Benturan: kontak tengah frame terlihat penuh, serangan+blok masuk frame, satu benturan per shot, tanpa penetrasi/grip menyatu/bilah meleleh/tukar sisi, impact frame+hitstop di edit, frame kontak dicek asisten sebelum serah, clash tidak terbaca diakui+diperbaiki.
8. Presentasi: extreme wide, VS card, teleport simetris, reaction penonton, power-up close-up, winner card; presentasi shot terpisah, bukan dijejalkan ke klip fight.
9. Audio: dialog menang mix, whoosh sebelum kontak, transient tepat frame kontak, ambience menyeberang cut.
10. Prompt diaudit baris per baris melawan lock sebelum final; bug prompt sendiri ditemukan sebelum user menemukan (timing per shot, keadaan senjata, aksi kedua petarung).
11. Repair sebelum reroll; take 90% benar diedit, bukan diacak ulang.
12. Hasil dicek frame per frame melawan lock; mismatch dilaporkan duluan termasuk yang user belum lihat. File kecil yang bisa diputar dikirim dulu dari your_files.
13. Klip asli tidak diganti suara/visual AI diam-diam; kredit sumber selalu; risiko copyright jujur.
14. Berhenti seketika saat user bilang berhenti/tidak usah; tidak generate/beli kredit tanpa kata user.

## Yang sudah dipelajari (ringkas, detail di skill sumber + catatan)
- Shot grammar anime, ma, impact frame/hitstop, warna 70:25:5, timing/spacing, expression sheet, anticipation/follow-through, kamera bernama, cel background + integration pass, match cut, sound spotting.
- Kling 4.5: 3-45 dtk, shot list timestamp ~5 dtk/shot, satu gerakan kamera, ulang wording persis, dialog Jepang dalam kutip, negative di prompt utama.
- Seedance/HappyWan: reference-to-video, satu efek per klip pendek, rangkai transition lock.
- Muse Video: klip pendek, kuota mingguan, 403 wilayah putus-nyambung, satu efek per klip.
- Presentasi Ogkyoo + efek dogukanbuilds (20 Des 2026).
- Kegagalan nyata: V1 HappyWan long take kamera aneh, V3 clash tidak jelas, samurai draft AI slop, storyboard panel benturan karakter hilang, gem dobel.
- Referensi angle kamera dan gaya bertarung 23 Des 2026 dari dua kompilasi anime pilihan user berlaku untuk setiap prompt pertarungan: ritme ma-niat-dash-kontak-akibat-reaksi, jarak kamera jauh-dekat-medium-jauh, kontak terbaca sebelum efek, satu serangan besar per shot, arena berubah, warna elemen tetap, insert sebelum serangan penentu, pose akhir sebagai jembatan, ma sesudah dampak, impact frame hemat, ending menjauh. Detail: `deliverables/duel-penyihir-padang/studi-angle-kamera-gaya-bertarung-23des.md`.
- Angle studio 23 Des 2026: hindari kamera memutar mengelilingi petarung, lari jauh, lari melengkung/melingkar, trail lingkaran/X, dan exchange berputar. Pakai angle terkunci berubah lewat hard cut, maksimal tiga langkah sebelum kontak, medium terkunci untuk kontak, kamera diam samping untuk locked blades.
- `camera-continuity-prompt-tutor` — tutor prompt kamera dan kontinuitas 23 Des 2026: rumus shot operator kamera, pembuka jauh, hold/burst, spatial map, damage ledger, motion budget, kontak empat tahap, QC 0/25/50/75/100 persen. Dipakai bersama reference_locked_anime_video, prioritas instruksi user dan storyboard disetujui di atas tutorial.
