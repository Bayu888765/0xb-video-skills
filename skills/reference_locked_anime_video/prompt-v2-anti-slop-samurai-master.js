// PROMPT V2 ANTI-SLOP — Samurai dan Master Pedang
// Dibuat sesudah cek frame draft 30 detik 20 Des 2026.
// Kesalahan V1 yang diperbaiki di sini, satu-satu:
// 1. Latar painterly sangat detail, karakter cel datar -> tidak menyatu, terlihat AI.
// 2. Kamera wide diam terlalu lama, dialog berdiri kaku, tidak ada close-up.
// 3. Perampok muncul tiba-tiba sebagai sosok penuh buram, anggota tubuh kacau.
// 4. Tebasan jadi sinar energi cyan seperti laser, bukan busur baja katana.
// 5. Labu sake kakek dobel, mulut samurai berteriak melar, proporsi berubah.
// 6. Bloom cahaya berlebihan, kabut menelan detail, tidak ada impact frame.

const PROMPT_V2 = {
  styleLock: [
    "hand-drawn 2D TV anime, MAPPA sakuga style",
    "characters AND background same flat cel shading, two-tone shadows",
    "background simplified: flat teal bamboo silhouettes, few leaf shapes, no photoreal detail",
    "thick clean black outlines on characters, thinner outlines on background",
    "limited palette only: teal, indigo, brown, amber, white",
    "no bloom, no glow, no lens flare, no painterly gradients, no 3D depth blur",
    "animation on twos, held frames with smear frames on fast motion, like real anime",
  ],

  cameraLaw: {
    rule: "SETIAP SHOT kamera terkunci TAPI shot berganti tiap 2-3 detik, tidak pernah wide diam 10 detik",
    shotList: [
      "EXTREME_WIDE 3s: samurai kecil berjalan, daun jatuh, kabut tipis saja",
      "INSERT 2s: sandal melangkah di batu basah, riak air, suara langkah",
      "LOW_ANGLE_FOREGROUND 3s: kaki samurai blur depan, kakek tajam belakang minum sake",
      "OTS_CLOSEUP_SAMURAI 3s: wajah, bekas luka, dialog, hanya mulut bergerak",
      "CLOSEUP_KAKEK 3s: mata setengah tertutup, senyum, dialog balasan",
      "INSERT_TANGAN 2s: tangan samurai mengepal di gagang katana, gemetar",
      "WIDE_TWO_SHOT 2s: keduanya, bambu bergoyang, daun tiba-tiba berhenti jatuh = tanda bahaya",
      "CLOSEUP_MATA_SAMURAI 1s: mata menyipit, pantulan bayangan di pupil",
      "ACTION_WIDE 3s: SATU perampok saja melompat dari bambu kanan, samurai iaido satu tebasan",
      "IMPACT_FRAME 0.5s: hitam putih terbalik saat bilah menyentuh, percikan tunggal",
      "SLOW_AFTERMATH 3s: perampok jatuh, daun terbelah melayang, samurai menahan pose, napas",
      "REACTION_CLOSEUP_KAKEK 2s: mata terbuka sedikit, terkesan tapi tenang",
    ],
    forbiddenCamera: ["slow zoom terus-menerus", "orbit", "kamera melayang", "wide diam dialog", "shake berlebihan"],
  },

  banditLaw: {
    count: 1, // BUKAN gerombolan. Satu perampok, jelas, terkunci desainnya.
    design: "pria bertopeng kain hitam, kimono abu gelap robek, tanto pendek, ikat kepala merah",
    entrance: "daun berhenti jatuh, ranting patah bunyi, bayangan melintas di tanah DULU, baru ia melompat dari kanan frame",
    forbidden: ["muncul tiba-tiba di tengah frame", "sosok buram tanpa wajah", "anggota tubuh ekstra", "lebih dari satu perampok"],
    defeat: "katana samurai memotong tali topengnya dan tanto-nya patah, ia jatuh mundur lalu lari, tidak ada darah berlebihan",
  },

  slashLaw: {
    blade: "busur baja putih tipis mengikuti ayunan, satu garis cahaya tunggal",
    forbidden: ["sinar energi", "laser cyan", "beam", "ledakan cahaya", "garis kecepatan memenuhi frame"],
    speedLines: "hanya di tepi frame saat ayunan, latar tetap terbaca",
    impact: "satu impact frame hitam-putih, lalu diam setengah detik, daun terbelah jatuh",
  },

  characterLaw: {
    samurai: "topknot, bekas luka pipi kiri, kimono indigo, hakama abu, jubah, 1 katana kiri, proporsi tetap, mulut kecil natural",
    oldMan: "janggut putih panjang, botak samping putih, kimono cokelat tambalan, topi jerami punggung, tongkat kayu, TEPAT 1 labu sake",
    forbidden: ["labu dobel", "mulut melar berteriak", "wajah berubah", "pakaian berubah", "tangan ekstra", "katana dobel"],
  },

  dialogue: [
    { who: "SAMURAI", jp: "爺さん、剣の達人はどこにいる？", id: "Kek, di mana master pedang itu?" },
    { who: "KAKEK", jp: "達人？わしはただの旅人じゃ。", id: "Master? Aku hanya pengembara." },
    { who: "SAMURAI", jp: "俺はもっと強くなりたいんだ！", id: "Aku ingin lebih kuat!" },
    { who: "KAKEK", jp: "剣は速さではない。心じゃ。", id: "Pedang bukan kecepatan. Ini hati." },
    { who: "SAMURAI", jp: "お願いします！弟子にしてください！", id: "Kumohon, jadikan aku muridmu!" },
    { who: "KAKEK", jp: "よかろう。だが、道は険しいぞ。", id: "Baiklah. Tapi jalannya berat." },
  ],

  transition: "frame terakhir = frame pertama berikut, posisi/sisi/cahaya sama, audio hutan dan shamisen tidak putus",
  honesty: "Tetap tidak zero-risk. Perbaikan ini menutup sumber slop V1: latar menyatu cel, shot pendek berganti, satu perampok terkunci, tebasan baja bukan laser, prop tepat satu.",
};

module.exports = { PROMPT_V2 };
