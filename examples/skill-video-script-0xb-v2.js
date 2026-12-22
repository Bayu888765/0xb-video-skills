// ============================================================
// SKILL VIDEO SCRIPT — karya 0xb agent 1, 21 Des 2026, V2 hasil audit diri
// Untuk dijalankan di AI agent lain. Bahasa: JavaScript.
// V2 memperbaiki bug V1 yang ditemukan audit sendiri sebelum diserahkan:
// timing terbalik/bertumpuk diterima, input kosong crash tanpa pesan jelas,
// effectFormula kosong menghasilkan kalimat rusak, tidak ada contoh/self-test,
// dan ekspor hanya CommonJS. Jalankan selfTest() untuk membuktikan skill jalan.
// Prinsip: user sutradara, agent kru. Zero risiko tidak ada.
// Risiko diturunkan, diakui, dicek sebelum serah.
// ============================================================

const SKILL = {
  name: "video-script-0xb",
  version: "2.0.0",
  author: "0xb agent 1",
  language: { chat: "id-ID", prompt: "en", dialogue: "ja" },
};

// ---------- 1. LOCK: baca referensi sebelum menulis ----------
const lockRules = [
  "Open every reference image before describing the character.",
  "List item by item: face, marks, hair, horns count+side, garments+colours, footwear, weapon shape, every prop count+shape+colour+where it hangs.",
  "Mark unreadable details as unreadable. Never invent, never call it exact.",
  "Repeat lock wording verbatim in every clip. Change only action, camera, dialogue.",
  "Space lock every clip: side, distance, relative scale, empty ground between. Left/right alone lets characters merge or swap.",
  "Weapon state lock: sheathed where, drawn when, which hand, never returns to sheath by itself.",
];

// ---------- 2. SHOT GRAMMAR ----------
const shotGrammar = {
  order: ["establishing", "foreground framing", "dialogue close-up", "action", "reaction", "power-up", "impact", "winner card"],
  camera: "Locked most shots; characters and effects move. One named camera move per shot, never stacked, never whip-pan blur, never handheld shake. Camera closer as tension rises.",
  cuts: "Hard cuts only. One action chain per shot. Say who hits, who blocks, who dodges.",
  depth: "Blurred shoulder/boot/weapon huge in foreground, subject sharp behind. Background flat cel, same shading as characters; painterly background = AI slop tell.",
  entrance: "Sound, shadow, or stopped leaves first; then one locked character enters from frame edge. Never spawn a crowd mid-frame.",
};

// ---------- 3. GERAKAN ----------
const movement = {
  chain: ["anticipation", "action", "follow-through hair/cloth/ribbons"],
  spacing: { accelerate: "ease-in", arrive: "ease-out", take: "ease-in-out" },
  ma: "Held stillness before and after big actions. No idle seconds without movement or tension. Uniform smooth motion reads robotic.",
  expression: "Prompt eyebrows + eyelids + pupils + cheeks + mouth together, never one emotion word.",
};

// ---------- 4. EFEK: satu kalimat urutan ----------
const effectFormula = (whatMoves, order, howItEnds) => {
  const parts = [whatMoves, order, howItEnds];
  if (parts.some((p) => typeof p !== "string" || !p.trim()))
    throw new Error("effectFormula butuh tiga bagian terisi: apa yang bergerak, urutannya, bagaimana berakhir.");
  return `${whatMoves.trim()}, ${order.trim()}, ${howItEnds.trim()}. End the shot at the effect peak.`;
};
const effects = {
  waterRibbon: effectFormula("a ribbon of water follows the raised hand", "circles the body once", "bursts into round drops hanging in air"),
  auraBurst: effectFormula("light rises from the ground in flame bands", "stones and droplets lift, hair and clothes pushed up, air wobbles with heat", "held one beat at peak"),
  katanaSlash: "One thin white steel arc, never an energy beam. Speed lines at frame edges only.",
  impactFrame: "Added in edit frame-exact, never requested from the model: contact, picture flips black and white three drawings rough brush edges, white burst at contact, colour returns, ring races out.",
};

// ---------- 5. BENTURAN: titik bug langganan ----------
const collisionLaw = [
  "Contact point centre frame, fully visible. Attack and block both in frame.",
  "One collision per shot. Cause beat before contact: the attack must be seen coming.",
  "No penetration, no grip merging into hand, no blade melting, no side swapping.",
  "Freeze or cut to black never hides a contact that did not happen.",
  "Check contact frames yourself before delivery. Unclear clash: admit it, repair it, never cover it.",
  "Ellipsis beats simulation: ending just before weapons meet removes the hardest bug class.",
];

// ---------- 6. AUDIO ----------
const audio = [
  "Dialogue wins the mix; effects ducked under every line.",
  "Whoosh starts before the swing, ends just before contact. Transient exactly on contact frame, late beats early.",
  "Ambience bed runs across cuts. Music drops out before impact, returns after.",
  "One timed sound or lighting cue can replace a dialogue line and removes lip-sync risk.",
];

// ---------- 7. PROMPT BUILDER ----------
// Builder menolak input rusak dengan pesan jelas, bukan diam-diam
// menghasilkan prompt cacat: timing harus maju, berurutan tanpa celah
// atau tumpukan, dan setiap shot/karakter wajib lengkap.
function validatePromptInput(input) {
  if (!input || typeof input !== "object") throw new Error("buildPrompt butuh satu objek input.");
  const { style, characters, space, shots, audioLines = [], negatives = [] } = input;
  const filled = (v) => typeof v === "string" && v.trim().length > 0;
  if (!filled(style)) throw new Error("style lock kosong.");
  if (!filled(space)) throw new Error("space lock kosong: sisi, jarak, skala relatif wajib disebut.");
  if (!Array.isArray(characters) || characters.length === 0) throw new Error("characters kosong: minimal satu karakter terkunci.");
  characters.forEach((c, i) => {
    if (!c || !filled(c.side) || !filled(c.looking) || !filled(c.lock))
      throw new Error(`karakter ${i + 1} belum lengkap: side, looking, dan lock item per item wajib terisi.`);
  });
  if (!Array.isArray(shots) || shots.length === 0) throw new Error("shots kosong: minimal satu shot bertiming.");
  shots.forEach((s, i) => {
    if (!s || typeof s.from !== "number" || typeof s.to !== "number" || !(s.to > s.from))
      throw new Error(`shot ${i + 1} timing rusak: to harus lebih besar dari from.`);
    if (!filled(s.size) || !filled(s.camera) || !filled(s.action))
      throw new Error(`shot ${i + 1} belum lengkap: size, satu gerakan kamera, dan action wajib terisi.`);
    if (i > 0 && s.from !== shots[i - 1].to)
      throw new Error(`shot ${i + 1} mulai di ${s.from}s padahal shot sebelumnya berakhir ${shots[i - 1].to}s: celah/tumpukan timing.`);
  });
  if (!Array.isArray(audioLines) || !Array.isArray(negatives))
    throw new Error("audioLines dan negatives harus array (boleh kosong, tidak boleh hilang bentuknya).");
  return { style, characters, space, shots, audioLines, negatives };
}
function buildPrompt(input) {
  const { style, characters, space, shots, audioLines, negatives } = validatePromptInput(input);
  const shotList = shots.map((s, i) =>
    `Shot ${i + 1} (${s.from}-${s.to}s) ${s.size} ${s.camera}: ${s.action}`).join("\n");
  return [
    `STYLE LOCK: ${style}`,
    ...characters.map((c, i) => `CHARACTER ${i + 1} (${c.side}, looking ${c.looking}): ${c.lock}`),
    `SPACE LOCK: ${space}`,
    `SHOT LIST (hard cut each shot):\n${shotList}`,
    ...(audioLines.length ? [`AUDIO: ${audioLines.join(" ")}`] : []),
    ...(negatives.length ? [`NEGATIVE: ${negatives.join(", ")}`] : []),
  ].join("\n\n");
}

// ---------- 8. AUDIT PROMPT SEBELUM GENERATE ----------
const auditChecklist = [
  "Timing per shot present? 9 shots in 20s without allocation squeezes the clash.",
  "Impact frame requested from model? Remove it; edit adds it.",
  "Weapon state locked across shots? Sheathed/drawn/hand named.",
  "Both fighters given an action in the clash shot, not just 'weapons meet'?",
  "Music stopped that never started? Audio lines consistent?",
  "Same scale vs giant foreground contradiction resolved per shot?",
  "Prop counts exact and countable? One pendant, four flasks.",
  "Text corrections fighting the reference image? Image-weighted models repeat image bugs; prefer clean references.",
  "Storyboard checked by user? Account, quota, duration, cost verified on screen?",
  "Negative names wrong variants actually seen, not generic quality words?",
];

// ---------- 9. REPAIR SEBELUM REROLL ----------
const repairLaw = [
  "A take 90% right is edited, never re-diced.",
  "Local fault, local repair: crop the fault area, fix the crop, composite back with feathered edge, re-review the whole frame.",
  "Still review restarts at step 1 after every correction; a fixed detail can coexist with a broken grip elsewhere.",
  "Report mismatches you found before the user spots them.",
  "Deliver a small playable copy first; label partial drafts partial, name missing clips.",
];

// ---------- 10. GATE ----------
const gates = {
  beforeSpend: "Storyboard checked + account/quota/cost verified + user said go. No generation or credit purchase without the user's word.",
  stop: "Stop at once on stop/cancel. Never re-pitch a skipped project.",
  honesty: "Full movement raises drift risk. Zero risk does not exist in any video model. Say so, then lower the risk.",
};

// ---------- 11. SELF-TEST: bukti jalan, bukan klaim ----------
// Agent penerima wajib menjalankan ini dulu. Kalau throw, skill rusak
// di lingkungannya dan itu dilaporkan, bukan ditutupi.
function selfTest() {
  const prompt = buildPrompt({
    style: "cinematic 2D anime, crisp ink linework, flat cel shading",
    characters: [
      { side: "left", looking: "right", lock: "long black hair over one side of a tired face, exactly four round cyan potion flasks at the hip, tall dark staff with cyan crystal" },
      { side: "right", looking: "left", lock: "messy crimson hair, exactly one curved black horn, red rectangular earring, black greatsword with red rune line" },
    ],
    space: "several wide paces apart across wet flagstones, empty ground between, same scale",
    shots: [
      { from: 0, to: 3, size: "wide", camera: "locked", action: "rain courtyard establishing, both fighters still, ma held" },
      { from: 3, to: 6, size: "medium-wide", camera: "slow push-in", action: "left fighter lunges raising the staff, right fighter sweeps the greatsword upward, end just before weapons meet" },
    ],
    audioLines: ["heavy rain bed across cuts, crystal chime, flame whoosh, no music"],
    negatives: ["morphing", "extra fingers", "weapon melting", "side swapping"],
  });
  const checks = [
    prompt.includes("exactly four"), prompt.includes("exactly one curved"),
    prompt.includes("Shot 2 (3-6s)"), effects.waterRibbon.endsWith("End the shot at the effect peak."),
  ];
  let rejected = 0;
  for (const bad of [
    () => buildPrompt({ style: "x", characters: [{ side: "left", looking: "right", lock: "A" }], space: "y", shots: [{ from: 5, to: 3, size: "wide", camera: "locked", action: "clash" }] }),
    () => buildPrompt({ style: "x", characters: [{}], space: "y", shots: [{ from: 0, to: 2, size: "wide", camera: "locked", action: "a" }] }),
    () => effectFormula("", "", ""),
  ]) { try { bad(); } catch { rejected++; } }
  if (checks.some((c) => !c) || rejected !== 3)
    throw new Error(`selfTest gagal: checks=${checks} rejected=${rejected}/3`);
  return { ok: true, version: SKILL.version, rejectedBadInputs: rejected, prompt };
}

const api = { SKILL, lockRules, shotGrammar, movement, effectFormula, effects, collisionLaw, audio, validatePromptInput, buildPrompt, auditChecklist, repairLaw, gates, selfTest };
if (typeof module !== "undefined" && module.exports) module.exports = api;
if (typeof window !== "undefined") window.VideoScript0xb = api;
