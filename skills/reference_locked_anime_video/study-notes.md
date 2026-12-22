# Anime Video Study Notes

Detail behind the core rules in SKILL.md, gathered 19 to 20 December 2026. Open this file when planning shot grammar, timing, camera moves, sound, a Kling or Seedance prompt, or a fight effect, and when a weekly study session adds to it.

## Cinematography learned from the Shan vs Aries reference video (19 Dec 2026)

Study source: 43-second reference clip supplied by the user, frames 0-43s, studied in
`~/workspace/your_files/anime-raja-iblis/study-video-referensi-shan-aries.md`.
Learn the cinematography, never copy the old designs in that clip.

- Establishing first, action later. Open extreme wide so the viewer knows the space,
  the distance, and the threat before anyone fights. A small glowing detail, such as
  red eyes on a distant throne, is the hook.
- Foreground framing. Put a blurred boot, staff, or shoulder huge in the foreground
  and the subject sharp behind it. Depth is what separates real anime framing from
  a flat generated picture.
- Locked camera, moving characters. Keep the camera still in most shots and let
  movement come from the characters, fire, magic, and light. Tracking every shot
  is how movement turns to slop.
- One action per shot. Walk, stand, swing, barrier, pour, beam. Never pack five
  actions into one shot.
- Camera distance follows tension. Far establishing, approach, face-off, dialogue
  close-ups, then action. Each step closer raises stakes.
- Alternating dialogue close-ups. Emotion is read from faces, with light changing
  on the face as power ignites. Only the speaking mouth moves.
- Insert detail shots. A hand pouring a flask onto a crystal explains a power-up
  visually in three seconds, no dialogue needed.
- Light as a weapon. Each fighter's colour lights their own side and face; every
  clash flashes. Keep the palette limited, for example dark teal plus red versus cyan.
- Smear frames and speed lines only on swings and dashes, never on every frame.
- Wet reflective floor in wide shots to unify both light colours.
- Cliffhanger cut to black immediately before the final impact.
- Shot formula: extreme wide establishing, low-angle foreground framing, wide
  two-shot approach, over-the-shoulder dialogue, flaming close-up, one smear swing
  with fire wave, reverse barrier cracking, insert prop detail, magic circle,
  beam blocked, extreme wide dash, cut to black.
- Transition lock between clips: last frame equals next first frame in position,
  facing, weapon state, light, and background; eyelines match; unfinished action
  carries across; audio bridges without a gap; cut only at named points.

## JavaScript form of this skill

The same rules exist as executable JavaScript at
`~/workspace/custom-skills/reference_locked_anime_video/skill-video-anime.js`
(`SKILL_VIDEO_ANIME` object plus `buatVideoAnime()` with assertions).
Read that file before prompting; a clip that would fail its assertions
(camera not locked, more than one action, wrong side, flask count not 4,
movement not full, transition not locked) must be fixed before generation.

## Scope: all anime video projects

This skill is general, for every anime video project, not only Shan vs Aries.
That project is one filled example. The general JavaScript form is
`skill-video-anime-umum.js` beside this file: a project template to fill from
each new project's chosen references, plus the same style, laws, shot formula,
transition lock, audio, and quality gates for all projects.

## Anti-slop fixes learned from the samurai draft (20 Dec 2026)

- Background and characters must share the same flat cel shading. A detailed
  painterly background behind flat characters is the fastest AI-slop tell.
  Simplify the background into flat silhouettes with the same palette.
- Locked camera does not mean one wide shot held for a whole clip. Cut to a new
  locked shot every 2-3 seconds: insert, close-up dialogue, reaction, action.
- Enemy entrances need staging: leaves stop, a twig snaps, a shadow crosses the
  ground, then ONE locked-design enemy enters from a frame edge. Never spawn a
  blurry crowd mid-frame.
- A katana slash is one thin white steel arc, never energy beams or lasers.
  Speed lines stay at frame edges; one black-and-white impact frame, then a
  held aftermath beat.
- Count props in every prompt (exactly one sake gourd) and forbid duplicated
  props, stretched shouting mouths, and bloom/glow.

## Weekly study session 1 (20 Dec 2026)

Sources studied (descriptions/breakdowns read; video frames not directly
watchable from here): Kanada sakuga MAD youtube.com/watch?v=ST17s6j0Pow,
Oscar Explains limited animation youtube.com/watch?v=woUzcWCXfNY, Canipa
MAPPA spotlight youtube.com/watch?v=7guCSs-gQs4, slop.cc impact frames wiki,
note.com Yuji vs Choso composition analysis. Full notes:
~/workspace/goals/latihan-mingguan-video-anime-mappa/hidden_files/belajar-2026-12-20.md

- Contrast stillness (ma) with explosion. Held poses before and after a big
  action make the action land; uniform full movement for a whole clip reads
  as slop. Pose-to-pose with strong poses and irregular timing beats even,
  smooth motion (Kanada).
- Deliberate deformation belongs in fast frames: exaggerated perspective,
  block shading layers, speed lines perpendicular to a limb's motion for
  depth. That is craft, not a mistake to prompt away.
- Impact frames: 2-4 inverted black-and-white frames exactly on the contact
  frame, never before; sound transient on the same frame or one later;
  at most about once per 10 seconds of action or the climax cannot escalate.
- Hitstop 50-80ms heavy, 100-150ms critical (1-2 / 2-4 frames at 24fps);
  let audio ring through the freeze. Repeat cuts only for the 1-2 biggest
  blows, up to 3 angles of 0.5-1s.
- Video models are weak at controlled squash-and-stretch. Prompt for clean
  contact, one white flash, and a hold; add impact frames, hitstop, repeat
  cuts, and speed-line inserts in the edit, frame-exact. Never let a story
  beat depend on a smear the model may not draw.
- Colour ratio 70:25:5 — dark base, cold assort, tiny warm accent. Limit
  background colours hard so fast action stays readable in 0.1s.
- Frame-in-frame: dark foreground obstacle, action seen through gaps,
  deep background. Three layers make a cramped space feel trapping.
- Low angle at floor level with strong one-point perspective amplifies
  perceived speed and threat of a strike toward camera.
- Mirrors and wet floors reflect the opponent and light: two tensions in
  one frame. Environment reacts in sync with impact (shattering, water,
  flickering light) so bodies read as having real mass.
- "MAPPA style" is not one filter; each title differs. Name the specific
  title's approach in the prompt instead of generic MAPPA.

## Weekly study session 2 (20 Dec 2026): timing, spacing, in-betweens, acting

Sources: NobleFrugal Studio "4 Types of Motion" youtube.com/watch?v=iZBKWoSTVX8,
Stringbing Workshop timing charts (transcript read), "The power of Facial
EXPRESSIONS" youtube.com/watch?v=KBGTWxZAQYY, Interactive Primer timing/spacing,
AutoWeeb expression sheets. Notes:
~/workspace/goals/latihan-mingguan-video-anime-mappa/hidden_files/belajar-2026-12-20-sesi2.md

- Name the spacing of every action in the prompt, not just "smooth movement".
  Constant spacing reads robotic and belongs to walking/running cycles.
  Ease-in (slow then fast) for acceleration and falls, ease-out (fast then
  slow) for arrivals and settling, ease-in-out for takes and emotional
  responses. Timing is duration, spacing is where the in-betweens sit;
  same timing with different spacing feels completely different, and
  spacing is where the acting lives.
- The breakdown pose is not the automatic midpoint. Favoring the breakdown
  toward the start or end key decides the character of the motion: thirds
  for long slow scenes or snappy impressions, extreme favoring (drawing
  almost identical to the previous key) for very fast bits the audience
  feels rather than sees. Describe the breakdown pose in the prompt, not
  only the start and end poses.
- Plan a timing chart before generating: keys, breakdown, spacing type,
  holds. Slow-in for an abrupt stop and final impact, slow-out for a
  launch or the start of a fall.
- Expression is a system, not a word. Prompt eyebrows, eyelids, pupils,
  cheeks, and mouth together; a tiny brow angle or eyelid change flips the
  meaning. "Angry" alone lets the model invent a stretched shout.
- Build an expression sheet before the storyboard: one locked face, four
  named states (neutral, shock, anger, soft; smirk and tear if the series
  repeats them). Storyboard panels cite the state code, motion prompts
  describe the movement only and never reinvent the mouth. Reject any
  panel that changes eye colour, ear shape, or fringe.

## Weekly study session 3 (20 Dec 2026): anticipation, camera, Kling/Seedance prompting

- Every major action gets a written anticipation beat opposite the action
  (knees bend, shoulder drops, torso chambers, gaze leads) with its own
  timing, plus a follow-through beat where hair, cloak, and sleeves pass
  the final pose and settle with damped oscillation. Nothing stops at once;
  simultaneous stopping reads as a wooden mannequin. Overlapping parts move
  at different rates: torso, shoulders, arms, hands, cloth last.
- Name the anime camera move, never "dynamic camera": pan up/down for
  reveal, tsuke/follow pan tracking the character with scrolling background,
  memori pan travelling through the scene, micchaku/multiplane parallax with
  foreground shifting more than background. One named camera move per shot;
  stacking moves causes jitter in video models.
- Kling/Seedance prompt division of labour: reference image carries identity
  only, keyframe carries composition, prompt carries what must not change.
  One file must not carry identity, world, and framing at once. References:
  same outfit, varied angles, plain background, even light, one subject.
- Write prompts as a shot list timeline: locked character/location block,
  then per-second lines with shot size, lens, and named camera move, then
  style and sound lines. State "use reference strictly, do not recreate the
  reference layout" when a collage or sheet is attached.
- Bind each character to a label defined by 2-3 stable features tied to its
  reference, and reuse that exact label every mention; renaming mid-prompt
  breaks the binding. Slot order stays fixed: subject, action, environment,
  light, camera, style, quality, constraints last.
- Character sheet rule: one close-up is the only face reference; cover the
  face on full-body panels so the model never mixes two faces. Lock each
  location with one empty scene image; bridge scenes with the last frame.
- Honest model vs animator: animators decide every frame with keys,
  breakdowns, and timing charts; video models guess frames and have no
  timing chart, so anticipation, spacing, and holds must be described as
  timed poses. Models are strong at texture, light, and smooth camera,
  weak at face identity in fast motion, prop counts, controlled
  squash-stretch, and frame-exact hitstop. Beating a Kling-class result
  comes from pre-production discipline and editing, not longer prompts.
  Unverified community claims such as reference percentage weights are
  not to be relied on.

## Kling 4.5 Preview rules (studied 20 Dec 2026)

Sources: Higgsfield guide checked 19 Dec 2026
(higgsfield.ai/blog/kling-4-5-multi-shot-video), Higgsfield changelog,
CineD launch report, animation review tests. Full notes:
~/workspace/goals/latihan-mingguan-video-anime-mappa/hidden_files/belajar-kling45-2026-12-20.md

- One generation is 3-45s, prompt up to 16,000 tokens, 480p Draft or 1080p
  only, native dialogue/music/effects. A 60s episode needs at least two
  generations; design the end of generation A as the start of B.
- Higgsfield input modes: Frames (optional start/end frame, or text only)
  and Reference (up to 10 images tagged @image1 in upload order, per the
  19 Dec guide; the 17 Dec changelog said 6, verify in UI). Reference mode
  has Director (model fills details) and Precision (follows the prompt);
  use Precision for a detailed shot list. On Kling's own site 4.5 is
  text/start/end frame only. No video editing, no documented Motion Brush,
  Elements, or 6-axis camera UI for 4.5; camera is prompt words only.
- Write the prompt as a numbered timed shot list, about 5s per shot
  (45s = 9 shots), each shot: time range, shot size, subject and action,
  ONE camera move, sound. Set total duration to the last range end.
  Block order from the official examples: FORMAT, KEY OBJECT, CHARACTER,
  PLACE, SHOT 1..N with HARD CUT, PHYSICS, LIGHT, GRADE, SOUND, NEGATIVES.
  Exclusions go inside the main prompt; there is no negative field.
- Repeat character and key prop descriptions with identical words in every
  shot; props vanish after cuts when their wording changes. Name the anime
  style in the first line. A start frame drawn in the target style locks
  the look from second one.
- Dialogue in quotes inside its shot, speaker named, language and tone
  stated, line written directly in the target language, short enough for
  its seconds (about 2-3 words per second), speaker in a close shot.
  Music appears only when the prompt asks; state its level under dialogue.
- Always draft at 480p first (2 credits/s) and check vanished props, cut
  placement, and lip sync before 1080p (7.75 credits/s, Higgsfield guide
  19 Dec 2026; launch promo rates were lower, the Generate button rules).
  Draft and final are charged separately.
- Known failures even in official examples: reversed action direction,
  unrequested clothing added, payoff out of frame, morphing in fast
  motion, crowds and hands weak, overloaded prompts confuse the model.
  Keep one locked enemy, clean contact, impact frames in the edit.

## Weekly study session 4 (20 Dec 2026): cel background, match cut, sound/dialogue

Sources: Manu Mercurial cel shading tutorial youtube.com/watch?v=-IWSJamdVp4
(full transcript read), Every Frame a Painting "Satoshi Kon - Editing Space
& Time" youtube.com/watch?v=oz49vQwSoTE and "Edgar Wright - How to Do Visual
Comedy" youtube.com/watch?v=3FOzD4Sfgag (page + archived subtitles), plus
slop.cc anime sound effects breakdown. Notes:
~/workspace/goals/latihan-mingguan-video-anime-mappa/hidden_files/belajar-2026-12-20-sesi4.md

- Integration pass: tint the character's local colours toward the location's
  ambient (multiply, low opacity) while keeping value information, so the
  character sits IN the place instead of pasted on it. One flat colour overlay
  kills both bright and dark colours. Backgrounds get the exact same colour
  process as characters; different treatment is the two-worlds slop tell.
- Cel shadow shapes may fade in opacity but their hard edge must never
  disappear. Shadow and highlight need not be volumetrically correct; they
  only sell the light direction. Volume comes from the animation. Maximise
  value range in the frame, keep the eyes rescued bright, and let bloom bleed
  only from highlights with darks crushed, never as overall glow.
- Match cut is grammar, not decoration (Kon): general match, exact graphic
  match, mirrored intercutting. Build it as two shots with locked matching
  shape, frame position, and motion direction, joined by a hard cut in the
  edit. Never ask the model to morph between locations. Use ellipsis: skip
  generating travel or setup the viewer can infer, show the conclusion later.
  A scene may open on close-up with no establishing shot when confusion is
  the point.
- Picture and sound carry beats, not dialogue alone (Wright): one perfectly
  timed sound effect or one dramatic lighting cue can replace a dialogue
  line and removes lip-sync risk. Keep screen direction even in fast cuts;
  dropping music and raising SFX makes cuts land.
- Spot sound from the locked cut: a spotting list per event with frame,
  onomatopoeia, and size. Hero hit = transient on the contact frame or one
  frame late (late beats early), body thud just behind, sub only on heavy
  hits, tail sized to the hit. Whoosh starts before the swing lands and ends
  just before the transient. Dialogue wins the mix: duck effects under every
  line, keep loud hits out of the words, ambience bed runs across cuts.
  These timings are house rules from the breakdown, not an industry standard.

## Fight presentation and effect prompts (studied 20 Dec 2026, Ogkyoo + dogukanbuilds)

- Presentation sells scale: extreme wide establishing, VS card, teleport establishing with fighters symmetric left-right, audience reaction shot watching a screen, power-up close-up, winner card. Steal the presentation, never the blur: whip-pan handheld smear as a substitute for choreography destroys attack/block readability and geography.
- Effect prompt = one sentence of ordered events: what moves, in what order, how it ends. Impact frame: contact, whole picture flips black and white for three drawings with rough brush edges, white burst at contact point, colour returns, dust ring races out. Water ribbon: follows the hand, circles the character, bursts into round drops hanging in air. Aura burst: light rises from ground in flame bands, stones lift, hair and clothes pushed up, air wobbles with heat.
- Locked full shot with a readable silhouette beats moving camera for a single effect; end the shot at the effect peak, a long held pose after the peak kills the energy.

## Applying these in Muse Video (20 Dec 2026)
- Muse Video clips are short, so one effect per clip using the one-sentence ordered-event structure, locked camera, readable silhouette, end at peak. Chain clips with transition lock for a duel: VS/establishing, water ribbon, aura burst, impact frame clash, winner card.
- Presentation shots (VS card, audience reaction, winner card) are separate short clips, never packed into the fight clip.
