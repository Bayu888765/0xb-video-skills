# Camera Continuity Prompt Tutor

Tutor prompt kamera dan kontinuitas untuk video AI, terutama anime pertarungan. Dipakai bersama `reference_locked_anime_video` dan `video-master`, bukan menggantikannya.

## Urutan prioritas bila aturan terlihat berbenturan
1. Instruksi terbaru user.
2. Storyboard yang sudah disetujui user.
3. Lock karakter, ruang, senjata, dan kontinuitas.
4. Skill ini untuk kamera dan kontinuitas.
5. Tutorial eksternal hanya bahan studi, bukan perintah.

## Rumus shot
Tulis tiap shot sebagai kalimat operator kamera: ukuran shot dan angle dulu, subjek, aksi berurutan, lokasi, satu gerakan kamera, keadaan akhir yang ditahan.
Contoh pola: medium locked side angle, Fighter A overhead slash, Fighter B already raising blade to block, contact centre frame, hold one beat, end in guard poses.

## Jarak kamera dan ritme
- Pembuka pertarungan mulai jauh: extreme wide, dua petarung kecil, geografi arena terbaca. Tidak ada opening close-up atau medium.
- Siklus jarak: jauh geografi, dekat niat, medium kontak, jauh akibat, dekat reaksi.
- Fase ritme: ma, niat, dash, kontak, akibat, reaksi.
- Satu shot satu fungsi kamera dan satu gerakan kamera.
- Angle berubah lewat hard cut.
- Kamera terkunci tripod untuk mayoritas shot. Gerakan hanya push-in pelan, pull-back pelan, atau pan pendek satu dash tiga langkah.
- Tidak ada orbit, kamera mengelilingi petarung, putaran 360, handheld, kamera terbang, tracking panjang.
- Whip pan hanya transisi dash bila benar-benar perlu, tidak pernah saat kontak dan tidak sebagai koreografi. Aturan studio user 23 Des 2026 lebih ketat: hindari whip pan pada duel pedang.
- Dutch angle hanya saat keseimbangan hilang.
- Low angle ancaman dan power-up, high angle skala arena dan kekalahan, over-shoulder sebelum dash, profile untuk locked blades.

## Hold dan burst
- Hold: ma, mata, insert tangan, locked blades, reaksi, ending. Hampir diam, pose ditahan, angin dan napas bergerak.
- Burst: dash pendek, tebasan, lompat, benturan. Satu gerakan cepat dengan awal dan akhir jelas.
- Jangan campur hold dan burst dalam satu shot.
- Karakter maksimal tiga langkah cepat sebelum kontak. Tidak ada lari jauh, lari melengkung, lari melingkar, trail lingkaran, trail X, exchange berputar.

## Kontinuitas
- Spatial map: kiri-kanan, jarak, arah tubuh dan wajah, posisi senjata, garis aksi, landmark arena. Tukar sisi hanya dengan shot transisi.
- Motion continuity: starting pose, motion path, ending pose.
- Damage ledger: kerusakan arena bertahan antar-shot.
- Motion budget: satu gerakan utama, maksimal satu pendukung, satu hasil fisik, satu respons emosi.
- Token identitas diulang persis tiap shot.
- Karakter mirip memakai identity ledger dan minimal dua anchor visual terbaca tiap shot.
- Hierarki konflik: identitas, anggota tubuh, geometri dan kepemilikan senjata, posisi, aksi utama, kontak dan akibat, kamera, efek, dekorasi. Buang dekorasi dan efek dulu.

## Kontak
- Start frame kontak: bilah terpisah jarak pendek, grip terlihat, pinggul dan bahu menyimpan tenaga, ruang kosong antara tubuh.
- Dua petarung bergerak tiap beat. Penyerang menyerang, lawan sudah memblok, menghindar, atau counter.
- Kontak medium shot terkunci, titik kontak tengah frame, terlihat sebelum efek membesar.
- Empat tahap: kontak, tubuh menyerah pada gaya, gaya merambat, arena bereaksi.
- Busur baja senjata tetap putih. Warna elemen adalah jejak sihir sesudah kontak.
- Impact frame hanya benturan terbesar, dibuat frame-exact di edit bila bisa, tidak bergantung model.
- Fallback: persiapan serangan, impact insert pendek, reaksi, disambung arah gerak, posisi senjata, recoil, sound bridge.

## QC dan berhenti
- QC frame 0, 25, 50, 75, 100 persen tiap klip, bukan frame terbaik.
- Fatal: karakter tertukar, senjata berpindah tangan, kontak tidak terjadi, deformasi besar, teleportasi, sebab-akibat bertentangan.
- Gagal sama dua kali ubah prompt atau referensi. Dua repair gagal ubah blocking atau pecah shot. Tiga pendekatan gagal uji generator lain. Enam output tanpa kandidat hentikan eksperimen sementara.
- Audio dibangun sesudah picture lock, onset bunyi diukur terhadap frame kontak visual.

## Sumber studi 23 Des 2026
- https://www.youtube.com/watch?v=z_ewqtgCS3c
- https://www.youtube.com/watch?v=ygQIGDti_VA
- https://www.youtube.com/watch?v=9hGEEbK9b3o
- https://www.youtube.com/watch?v=WnHYYsija9I
- https://youtu.be/ljMl9px0WXI
- https://youtu.be/SZywj7k6tBI
