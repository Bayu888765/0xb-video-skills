// ============================================================
// SKILL PROMPT GENERATE VIDEO ANIME — PORTABLE
// Untuk diberikan ke agent pribadi lain. Copy-paste seluruh file ini
// sebagai instruksi/skill agent tersebut.
// Hasil belajar: video referensi Shan vs Aries, draft samurai,
// dan sesi belajar YouTube 20 Des 2026 (sakuga Kanada, limited
// animation/ma, MAPPA spotlight, timing/spacing, inbetweening,
// ekspresi, anticipation, follow-through, kamera anime Otsu,
// prompt Kling/Seedance).
// Target: hasil setara Kling 4.5 atau lebih baik dalam staging,
// timing, dan konsistensi. Jujur: model video menebak frame,
// animator memutuskan frame. Keunggulan datang dari pra-produksi.
// ============================================================

const SKILL_VIDEO_ANIME = {
  version: "3.0.0",
  scope: "ALL_ANIME_VIDEO_PROJECTS",

  // ---------- 1. PRA-PRODUKSI WAJIB ----------
  preProduction: {
    studyReferenceFirst: true,      // baca referensi karakter pilihan user item demi item
    characterLock: "wajah, tanda khas, rambut, aksesori+jumlah+sisi, pakaian per bagian, prop+jumlah+bentuk+posisi, senjata, warna cahaya, suara",
    expressionSheet: "1 wajah terkunci, 4 state berkode: neutral, shock, anger, soft. Storyboard mengutip kodenya",
    storyboardComicCheckedByUser: "REQUIRED_BEFORE_GENERATE",
    timingChartBeforeGenerate: "key pose, breakdown, jenis spacing, hold, per aksi",
    referenceDivision: {
      referenceImages: "identitas karakter saja",
      keyframeStartFrame: "komposisi shot saja, BUKAN character sheet",
      promptText: "yang tidak boleh berubah + aksi + kamera + audio",
      rule: "satu file jangan memikul semua tugas",
    },
    characterLabels: "label karakter persis sama di seluruh prompt, jangan ganti sebutan di tengah",
  },

  // ---------- 2. GAYA VISUAL ANTI-SLOP ----------
  style: {
    studio: "hand-drawn 2D TV anime, sebut pendekatan judul MAPPA spesifik, bukan MAPPA generik",
    celUnity: "karakter DAN latar shading cel datar yang sama. Latar painterly detail + karakter datar = slop tercepat",
    background: "disederhanakan jadi siluet datar, sedikit bentuk daun/bangunan, palet sama",
    lineArt: "outline hitam tebal bersih di karakter, lebih tipis di latar",
    palette: "terbatas 70:25:5, warna khas tiap karakter tidak berebut",
    forbidden: ["painterly", "3D", "CGI", "photorealistic", "bloom", "glow", "lens flare",
                "AI slop", "morphing", "flickering", "melting faces", "extra fingers/limbs",
                "face change", "clothing change", "duplicated characters/props", "energy beams for katana"],
  },

  // ---------- 3. HUKUM SINEMATOGRAFI ----------
  laws: {
    establishingFirst: true,        // atmosfer & jarak dulu, aksi belakangan, hook visual kecil
    foregroundFraming: true,        // benda blur besar depan, subjek tajam belakang, frame-in-frame 3 lapis
    lockedCameraCutOften: true,     // kamera terkunci TAPI shot berganti tiap 2-3 detik, tidak wide diam 10 detik
    oneActionPerShot: true,
    distanceFollowsTension: true,   // jauh -> mendekat -> berhadapan -> close-up -> aksi
    dialogueCloseUps: true,         // bergantian, emosi dari wajah, hanya mulut bicara bergerak
    insertDetail: true,             // tangan/prop = storytelling tanpa dialog
    lightAsWeapon: true,            // tiap benturan flash, lingkungan bereaksi seirama impact
    cliffhangerOrCleanEnding: true,
  },

  // ---------- 4. TIMING, SPACING, GERAK ----------
  motion: {
    maContrast: "diam (ma) vs meledak. Gerakan penuh rata terus = slop. Tahan gambar, lalu ledakkan",
    spacingNamedPerAction: {
      constant: "hanya jalan/lari, rata = robotik untuk aksi lain",
      easeIn_slowIn: "mulai lambat, akhir cepat",
      easeOut_slowOut: "meledak cepat, berhenti pelan. Iaido = slow-out lalu hold",
      easeInOut: "lambat-cepat-lambat, gerakan natural berat",
    },
    breakdownFavoring: "breakdown bukan titik tengah. Condong ke pose awal/akhir menentukan karakter gerak",
    anticipation: "gerak persiapan berlawanan arah: lutut menekuk, bahu turun, torso chamber, sebelum aksi utama",
    followThrough: "rambut, jubah, lengan melewati titik berhenti badan lalu mereda berosilasi. Berhenti serentak = manekin kayu",
    overlapping: "bagian badan tidak bergerak serentak, ada jeda antar bagian",
    smearFrames: "hanya di ayunan/dash cepat, deformasi disengaja adalah craft bukan kesalahan",
    impactFrame: "2-4 frame hitam-putih terbalik tepat di kontak, maks 1x per 10 detik",
    hitstop: "beku 50-80ms pukulan biasa, 100-150ms pukulan terbesar, audio tetap berbunyi",
    editingDivision: "model lemah squash-stretch. Prompt minta kontak bersih+flash+hold, impact/hitstop/repeat cut ditambah di editing frame-exact",
    slashLaw: "katana = satu busur baja putih tipis. Bukan laser, bukan beam energi. Speed lines hanya di tepi frame",
  },

  // ---------- 5. KAMERA ANIME ----------
  camera: {
    principle: "anime tidak punya kamera fisik, gerak kamera adalah instruksi layout. Sebut nama geraknya, satu gerak per shot",
    namedMoves: ["locked/static", "pan left/right", "pan up/down", "tsuke follow pan",
                 "memori pan", "micchaku multiplane parallax", "low angle one-point perspective",
                 "dutch tilt", "push-in pelan untuk dialog saja"],
    forbidden: ["kamera dinamis kabur", "orbit terus", "zoom terus-menerus", "shake berlebihan", "kamera melayang"],
  },

  // ---------- 6. EKSPRESI ----------
  expression: {
    system: "alis + kelopak + pupil + pipi + mulut disebut bersama, bukan satu kata emosi",
    forbidden: ["mulut berteriak melar", "wajah berubah antar shot", "mata kosong"],
  },

  // ---------- 7. MUSUH & AKSI ----------
  actionStaging: {
    enemyCount: "satu musuh terkunci desain lebih baik dari gerombolan buram",
    enemyEntrance: "daun berhenti jatuh, ranting patah, bayangan melintas di tanah, BARU musuh masuk dari tepi frame",
    forbidden: ["musuh muncul tiba-tiba tengah frame", "sosok buram tanpa wajah", "anggota tubuh ekstra"],
    aftermath: "beat diam sesudah benturan: daun terbelah melayang, napas, reaksi wajah",
  },

  // ---------- 8. RUMUS SHOT UMUM ----------
  shotFormula: [
    "EXTREME_WIDE_ESTABLISHING", "INSERT_DETAIL", "LOW_ANGLE_FOREGROUND",
    "OTS_DIALOGUE_A", "CLOSEUP_B_POWER_IGNITES", "INSERT_HAND_WEAPON",
    "WIDE_TWO_SHOT_STILLNESS", "EXTREME_CLOSEUP_EYES", "ONE_SMEAR_ATTACK",
    "IMPACT_FRAME", "SLOW_AFTERMATH", "REACTION_CLOSEUP", "CUT_TO_BLACK_OR_SUNRISE",
  ],

  // ---------- 9. TRANSISI & AUDIO ----------
  transition: {
    lastFrameEqualsNextFirstFrame: true,
    lock: ["position", "facing", "weaponState", "lightDirection", "background"],
    eyelineMatch: true, unfinishedActionCarriesOver: true,
    audioBridgeNoGap: true, cutOnlyAtNamedPoints: true,
    teleport: false, sideSwap: false,
  },
  audio: {
    dialogue: "bahasa sesuai user, jelas di atas efek, hanya mulut bicara bergerak",
    ambience: "atmosfer dunia project, musik mengikuti tensi",
    clash: "boom + dentang + flash tiap benturan, hitstop audio tetap jalan",
  },

  // ---------- 10. FORMAT PROMPT GENERATE ----------
  promptFormat: {
    writeAs: "shot list timeline per detik, bukan paragraf puitis",
    perClip: "klip pendek 10 detik, 4-5 shot terkunci di dalamnya, satu aksi per shot",
    include: ["character lock verbatim", "style lock", "shot+camera name+spacing per aksi",
              "dialogue persis dalam tanda kutip", "transition lock", "avoid list spesifik"],
    avoidList: "sebut varian salah yang pernah terlihat namanya, bukan kata kualitas generik",
  },

  // ---------- 11. GERBANG KUALITAS ----------
  gates: {
    storyboardCheckedByUser: "REQUIRED",
    checkFramesItemByItem: true,     // wajah pakaian senjata prop jumlah kamera
    claimMatchOnlyAfterCheck: true,
    reportMismatchHonestly: true,    // sebut meleset yang user belum lihat juga
    labelPartialDraftAsDraft: true,
    neverSpendQuotaOnUncheckedDesign: true,
    verifyAccountQuotaDurationFirst: true,
    stopImmediatelyWhenUserSaysStop: true,
    zeroRiskDoesNotExist: true,      // jangan janji persis studio, janjikan prosesnya
  },
};

function buatVideoAnime(project, clips) {
  assert(project.characters.length >= 1, "karakter harus terkunci");
  for (const clip of clips) {
    assert(clip.shots.every(s => s.cameraNamed), "sebut nama gerak kamera tiap shot");
    assert(clip.shots.every(s => s.actions.length === 1), "satu aksi per shot");
    assert(clip.shots.every(s => s.spacing), "spacing disebut per aksi");
    assert(clip.transition.lastFrameEqualsNextFirstFrame, "transisi harus pas");
    assert(clip.sideSwap === false, "tidak tukar sisi");
  }
  return "GENERATE"; // hanya sesudah storyboard dicek user
}
function assert(c, m) { if (!c) throw new Error("SKILL VIOLATION: " + m); }
module.exports = { SKILL_VIDEO_ANIME, buatVideoAnime };
