// ============================================================
// SKILL VIDEO ANIME — SHAN vs ARIES
// Prompt gaya JavaScript: kuat, terstruktur, tidak ambigu.
// Muse WAJIB menjalankan aturan ini setiap membuat video anime.
// ============================================================

const SKILL_VIDEO_ANIME = {
  version: "1.0.0",
  owner: "raja kegelapan",
  source: "video referensi Shan vs Aries, dipelajari 19 Des 2026",

  // ---------- KARAKTER TERKUNCI ----------
  characters: {
    ARIES: {
      side: "LEFT",
      hair: "messy crimson",
      horn: { count: 1, color: "black", shape: "curved" },
      eyes: "red",
      outfit: "black armored long coat, red lining, high red collar",
      chest: "glowing red Aries symbol on black armor",
      weapon: "huge ornate black greatsword, red rune line down blade",
      light: "RED",
    },
    SHAN: {
      side: "RIGHT",
      hair: "very long black, covering one side of face",
      face: "pale, tired, half-lidded sleepy eyes, eye bags",
      outfit: "black tattered hooded cloak",
      chest: "silver-white plate, glowing cyan lines",
      flasks: { count: 4, shape: "round", liquid: "glowing cyan", position: "hip" },
      weapon: "tall ornate dark staff, large faceted cyan crystal",
      light: "CYAN",
    },
    forbiddenDesigns: [
      "olive cloak", "cylindrical vials", "twisted wooden staff",
      "cream sleeves", "extra horn", "missing horn", "flask count != 4",
    ],
  },

  // ---------- GAYA VISUAL ----------
  style: {
    studio: "MAPPA hand-drawn 2D anime",
    lineArt: "clean sharp, varied weight",
    shading: "flat cel, two-tone shadow",
    palette: ["dark teal", "red", "cyan"], // TIDAK ADA warna lain berebut
    floor: "wet reflective stone",
    forbidden: ["painterly", "3D", "CGI", "photorealistic", "AI slop",
                "morphing", "flickering", "melting faces", "extra fingers"],
  },

  // ---------- HUKUM SINEMATOGRAFI ----------
  laws: {
    establishingFirst: true,     // atmosfer & jarak dulu, aksi belakangan
    foregroundFraming: true,     // benda blur besar di depan, subjek tajam
    cameraLocked: true,          // kamera diam, KARAKTER yang bergerak
    oneActionPerShot: true,      // satu shot = satu aksi, tidak menjejalkan
    distanceFollowsTension: true,// jauh -> mendekat -> berhadapan -> close-up -> aksi
    dialogueCloseUps: true,      // bergantian, emosi dari wajah
    onlySpeakingMouthMoves: true,
    insertDetail: true,          // tangan/botol/kristal = storytelling
    lightAsWeapon: true,         // tiap benturan = flash cahaya
    smearOnlyOnSwingAndDash: true,
    cliffhangerCutToBlack: true, // potong SEBELUM benturan terakhir
    fullMovement: true,          // bergerak tiap detik, tanpa idle
  },

  // ---------- RUMUS SHOT ----------
  shotFormula: [
    "EXTREME_WIDE_ESTABLISHING", // Shan kecil -> tahta jauh, mata merah menyala
    "LOW_ANGLE_FOREGROUND",      // sepatu/tongkat blur, Aries berdiri, pedang berapi
    "WIDE_TWO_SHOT_APPROACH",    // mendekat, berhenti berhadapan
    "OTS_DIALOGUE_SHAN",         // wajah lelah, kristal cyan
    "CLOSEUP_ARIES_FLAMING",     // seringai, tangan berapi menerangi wajah
    "ONE_SMEAR_SWING",           // gelombang api raksasa
    "REVERSE_BARRIER_CRACKING",  // barrier cyan retak dari tengah
    "INSERT_FLASK_POUR",         // tuang botol -> rune menyala
    "MAGIC_CIRCLE_SPIRAL",
    "BEAM_BLOCKED",              // beam cyan ditangkis pedang, percikan
    "EXTREME_WIDE_DASH",         // keduanya meluncur ke tengah
    "CUT_TO_BLACK",              // cliffhanger
  ],

  // ---------- TRANSISI TERKUNCI ----------
  transition: {
    lastFrameEqualsNextFirstFrame: true,
    lock: ["position", "facing", "weaponState", "lightDirection", "background"],
    eyelineMatch: true,          // Shan menatap Aries, Aries menatap Shan
    unfinishedActionCarriesOver: true,
    audioBridgeNoGap: true,      // gemuruh & musik tidak putus di sambungan
    cutOnlyAtNamedPoints: true,
    teleport: false,
    sideSwap: false,
  },

  // ---------- AUDIO ----------
  audio: {
    dialogue: "Japanese, clearly above rumble",
    battleRumble: "deep thunderous, world-shaking",
    clash: "boom + metallic clang + light flash",
    music: "dark orchestral choir, rising with fight",
  },

  // ---------- GERBANG KUALITAS ----------
  gates: {
    storyboardComicCheckedByUser: "REQUIRED_BEFORE_GENERATE",
    checkFramesItemByItem: true, // wajah, pakaian, senjata, botol, kamera
    claimMatchOnlyAfterCheck: true,
    reportMismatchHonestly: true,
    labelPartialDraftAsDraft: true,
    neverSpendQuotaOnUncheckedDesign: true,
    stopImmediatelyWhenUserSaysStop: true,
  },
};

// ---------- FUNGSI EKSEKUSI ----------
function buatVideoAnime(clips) {
  for (const clip of clips) {
    assert(clip.camera === "LOCKED", "Kamera harus terkunci");
    assert(clip.actions.length === 1, "Satu aksi per shot");
    assert(clip.characters.ARIES.side === "LEFT", "Aries selalu kiri");
    assert(clip.characters.SHAN.side === "RIGHT", "Shan selalu kanan");
    assert(clip.characters.SHAN.flasks.count === 4, "Botol Shan tepat 4");
    assert(clip.movement === "FULL", "Gerakan penuh tiap detik");
    assert(clip.transition.lastFrameEqualsNextFirstFrame, "Transisi harus pas");
  }
  return "GENERATE"; // hanya setelah storyboard dicek raja kegelapan
}

function assert(condition, message) {
  if (!condition) throw new Error("SKILL VIOLATION: " + message);
}

module.exports = { SKILL_VIDEO_ANIME, buatVideoAnime };
