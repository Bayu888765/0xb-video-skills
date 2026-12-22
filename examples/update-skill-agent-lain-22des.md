# Update Skill Video — 22 Desember 2026

Untuk agent lain yang sudah punya Video Master / Kenn Ronin Prompt Vault.
Ini update tambahan, bukan skill baru yang berdiri sendiri. Gabungkan ke skill Kenn Ronin yang sudah ada, jangan buat duplikat dan jangan hapus aturan lama kecuali bertabrakan dengan update ini.

## Audit terbaru: yang sudah ada, masih kurang, belum teruji

Sistem perencanaan sudah kuat. Masalah utama sekarang eksekusi dan verifikasi: teori belum berubah menjadi bukti visual yang konsisten.

Kekurangan urut dampak:
1. Kontak dan akibat fisik. Model cenderung menghindar/berputar karena kontak adalah titik tersulit: dua objek harus bertemu tepat, arah gaya terbaca, tubuh bereaksi, lingkungan ikut berubah. Mulai shot dekat titik kontak, satu lintasan sederhana, sebut titik kontak dan arah gaya eksplisit, pisahkan kontak dari konsekuensi bila perlu, nilai frame kontak lulus/gagal.
2. Beat wajib hilang saat durasi berubah. Kunci beat di shot list/animatic dulu, durasi mengikuti beat. Opening harus langsung memberi informasi penting, bukan diam.
3. Ritme dan ma. Kecepatan tidak menggantikan rasa berat. Beri jeda membaca dampak dan emosi.
4. Gerak kaku pose-ke-pose, spacing seragam, anticipation/follow-through belum terlihat. Pakai rantai tubuh kaki-pinggul-bahu-senjata terakhir.
5. QC/editing. Periksa frame awal, frame kontak/keputusan, frame akhir, dan 3-5 frame transisi sebelum hasil dikirim. Akui kekurangan sendiri sebelum orang lain menemukannya.
6. Continuity state antarshot: posisi, keseimbangan, guard, kerusakan, momentum diwariskan. Korban tidak reset ke pose netral tanpa usaha memulihkan diri.

Belum ada/belum teruji, prioritas sekarang:
- Animatic dengan suara sementara.
- Motion reference dan pose/keyframe control, bila alatnya benar-benar mendukung. Cek fitur live, jangan percaya klaim.
- A/B reference image vs teks murni vs reference+start frame.
- Contact sheet/QC frame.
- Color script setelah blocking stabil.

Nanti saja: depth/camera control lanjutan, video-to-video, inpainting/outpainting, previz 3D, lip sync, voice consistency, frame interpolation, upscaling, music/SFX generation. Poles visual sebelum kontak, beat, dan continuity lolos adalah hype.

## Aturan asumsi yang dikoreksi

- Reference menang untuk identitas/detail stabil, tetapi bisa mengikat pose. Teks murni memberi kebebasan gerak, tetapi risiko drift. Uji A/B, jangan debat teori.
- Hard cut memisahkan informasi/aksi sulit. Long take hanya bila satu rangkaian sebab-akibat/emosi harus dirasakan utuh dan syarat stabilitas terpenuhi.
- Storyboard detail untuk blocking, geografi, titik kontak, dan state wajib. Storyboard longgar untuk eksplorasi gerak/ekspresi. Storyboard untuk sutradara, keyframe untuk generator, animatic untuk durasi/beat.
- Character lock berlaku umum untuk setiap karakter: wajah, rambut, pakaian, senjata, item khas dikunci item demi item dari referensi. Character sheet hanya referensi, bukan start frame.
- Prompt yang sudah bekerja boleh dijalankan persis sama 2-3 kali lalu gabung bagian terbaik tiap take, asal state antar take tidak berubah membingungkan.
- Tidak ada janji nol risiko, 90 persen sekali jadi, atau hasil pasti. Iterasi normal 3-5 kali, kompleks bisa lebih.

## Uji berikutnya

Urutan: A/B hard cut vs long take, A/B mode referensi, storyboard detail vs longgar, baru produksi kecil.
Batas: maksimal 10 output uji murah + 6 output final. Itu plafon, bukan target.
Berhenti mengulang prompt sama bila kegagalan visual yang sama berulang dua kali. Sesudah itu repair, pecah shot, ganti pendekatan, atau ganti generator.
Shot kontak dan akibat diuji dulu.

## Checklist QC sebelum kirim

- Beat wajib semua ada, opening sesuai storyboard dan langsung memberi informasi penting.
- Frame awal: identitas, posisi tubuh, komposisi, geografi benar.
- Frame kontak/keputusan: kontak terlihat, titik dan arah gaya terbaca, reaksi tubuh mengikuti arah benturan; untuk emosi perubahan mata/alis/mulut/tindakan terlihat.
- Frame akhir: konsekuensi terlihat, tidak ada reset pose, state shot berikutnya jelas.
- Sambungan: 3-5 frame terakhir melawan 3-5 frame pertama berikutnya, kepala/torso/kaki/senjata tidak melompat, momentum dan garis pandang masuk akal, cahaya/hujan tidak berubah tak sengaja.
- Suara: impact tepat frame kontak, whoosh sebelum kontak, musik tidak menutupi dialog/foley/keheningan, ma tersedia.
- Tonton sekali dengan suara dan sekali tanpa suara. Cerita dipahami tanpa sinopsis.

## Tes pemahaman sesudah update

Jawab singkat sebelum generate berikutnya:
1. Kenapa model cenderung menghindar daripada kontak, dan bagaimana prompt/shot diubah?
2. Beat wajib dikunci di mana sebelum durasi ditentukan?
3. Kapan hard cut menang, kapan long take layak dicoba?
4. Reference image menang di apa, kalah di apa dibanding teks murni?
5. Frame apa saja yang wajib diperiksa sebelum hasil dikirim, dan apa aturan berhenti mengulang prompt?
