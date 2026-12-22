// ============================================================
// SKILL VIDEO ANIME — UMUM, UNTUK SEMUA PROJECT VIDEO ANIME
// Bukan hanya Shan vs Aries. Itu hanya SATU contoh project.
// Prompt gaya JavaScript: kuat, terstruktur, tidak ambigu.
// Muse WAJIB menjalankan aturan ini di setiap project video anime,
// apapun karakter, cerita, dan dunianya.
// ============================================================

const SKILL_VIDEO_ANIME = {
  version: "2.0.0",
  scope: "ALL_ANIME_VIDEO_PROJECTS",
  owner: "raja kegelapan",

  // Cara pakai project baru:
  // 1. Baca referensi karakter pilihan user, item demi item.
  // 2. Isi template project dari referensi itu.
  // 3. Storyboard komik, user cek dulu.
  // 4. Generate klip pendek, cek frame, laporkan jujur.
  projectTemplate: {
    title: "<judul project>",
    characters: [{
      name: "<nama>", side: "LEFT | RIGHT | CENTER",
      face: "<wajah, tanda khas, ekspresi dasar>",
      hair: "<rambut: warna, gaya, panjang>",
      accessories: [{ item: "<tanduk/anting/dll>", count: 0, side: "<kiri/kanan>" }],
      outfit: "<pakaian persis referensi, warna per bagian>",
      props: [{ item: "<prop>", count: 0, shape: "<bentuk>", color: "<warna>", position: "<di mana>" }],
      weapon: "<senjata persis referensi>",
      lightColor: "<warna cahaya khas karakter>",
      voice: "<suara dan bahasa dialog>",
    }],
    world: "<dunia/setting, palet terbatas, lantai, atmosfer>",
    forbiddenDesigns: ["<varian salah yang pernah terlihat, sebut namanya>"],
    story: "<hook, konflik, klimaks, cliffhanger/ending>",
  },

  style: {
    studio: "MAPPA hand-drawn 2D anime",
    lineArt: "clean sharp, varied weight",
    shading: "flat cel, two-tone shadow",
    paletteRule: "terbatas, warna khas tiap karakter tidak berebut",
    forbidden: ["painterly", "3D", "CGI", "photorealistic", "AI slop",
                "morphing", "flickering", "melting faces", "extra fingers",
                "face change", "clothing change", "duplicated characters"],
  },

  laws: {
    studyReferenceFirst: true,
    establishingFirst: true,
    foregroundFraming: true,
    cameraLocked: true,
    oneActionPerShot: true,
    distanceFollowsTension: true,
    dialogueCloseUps: true,
    onlySpeakingMouthMoves: true,
    insertDetail: true,
    lightAsWeapon: true,
    smearOnlyOnSwingAndDash: true,
    fullMovement: true,
    cliffhangerOrCleanEnding: true,
  },

  shotFormula: [
    "EXTREME_WIDE_ESTABLISHING",
    "LOW_ANGLE_FOREGROUND",
    "WIDE_TWO_SHOT_APPROACH",
    "OTS_DIALOGUE_A",
    "CLOSEUP_B_POWER_IGNITES",
    "ONE_SMEAR_ATTACK",
    "REVERSE_DEFENSE_CRACKING",
    "INSERT_PROP_DETAIL",
    "POWER_CIRCLE_OR_AURA",
    "BEAM_OR_ULTIMATE_BLOCKED",
    "EXTREME_WIDE_FINAL_DASH",
    "CUT_TO_BLACK",
  ],

  transition: {
    lastFrameEqualsNextFirstFrame: true,
    lock: ["position", "facing", "weaponState", "lightDirection", "background"],
    eyelineMatch: true,
    unfinishedActionCarriesOver: true,
    audioBridgeNoGap: true,
    cutOnlyAtNamedPoints: true,
    teleport: false,
    sideSwap: false,
  },

  audio: {
    dialogue: "bahasa sesuai permintaan user, jelas di atas efek",
    ambience: "gemuruh/atmosfer dunia project",
    clash: "boom + dentang + flash cahaya tiap benturan",
    music: "mengikuti tensi, naik menuju klimaks",
  },

  gates: {
    storyboardComicCheckedByUser: "REQUIRED_BEFORE_GENERATE",
    checkFramesItemByItem: true,
    claimMatchOnlyAfterCheck: true,
    reportMismatchHonestly: true,
    labelPartialDraftAsDraft: true,
    neverSpendQuotaOnUncheckedDesign: true,
    verifyAccountAndQuotaFirst: true,
    stopImmediatelyWhenUserSaysStop: true,
  },
};

// Contoh pengisian template. Project lain isi karakternya sendiri.
const EXAMPLE_PROJECT_SHAN_ARIES = {
  title: "Shan vs Aries",
  characters: [
    { name: "ARIES", side: "LEFT", outfit: "black armored long coat red lining",
      weapon: "huge black greatsword red rune", lightColor: "RED" },
    { name: "SHAN", side: "RIGHT", outfit: "black tattered cloak, silver-white chest plate cyan",
      props: [{ item: "round flask", count: 4, shape: "round", color: "cyan", position: "hip" }],
      weapon: "dark staff cyan crystal", lightColor: "CYAN" },
  ],
};

function buatVideoAnime(project, clips) {
  assert(project && project.characters.length >= 1, "Project harus punya karakter terkunci");
  for (const c of project.characters) {
    assert(c.name && c.outfit && c.weapon, "Karakter belum terkunci item demi item");
  }
  for (const clip of clips) {
    assert(clip.camera === "LOCKED", "Kamera harus terkunci");
    assert(clip.actions.length === 1, "Satu aksi per shot");
    assert(clip.movement === "FULL", "Gerakan penuh tiap detik");
    assert(clip.transition.lastFrameEqualsNextFirstFrame, "Transisi harus pas");
    assert(clip.sideSwap === false, "Karakter tidak boleh tukar sisi");
  }
  return "GENERATE";
}

function assert(condition, message) {
  if (!condition) throw new Error("SKILL VIOLATION: " + message);
}

module.exports = { SKILL_VIDEO_ANIME, EXAMPLE_PROJECT_SHAN_ARIES, buatVideoAnime };
