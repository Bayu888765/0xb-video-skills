# Style Control: Enforcement, Model Mechanics, Vocabularies

**Contents (read only the § named):** §1 style stack · §2 GPT Image 2.6/2.5 · §3 Nano Banana (Pro, 2.1, 3) · §4 Soul Cinema/Seedream (+ FLUX, Midjourney) · §5 video layer · §5b per video model · §6 vocabularies + meta rule · §6b footage/era/optics · §6c medium-emulation + Master Style Block (technique C) · §7 reference protocol Rules 0–6 + diagnosis. By technique: A needs §1, §5, §6 placement, §7 Rule 1 · B needs §1, §5, §6, §7 · C needs §6c, §5b motion grammar, §7 Rule 1.

Style across image AND video models. Tags/confidence: legend in sources.md. 🟢 vocabulary packages may partly be citation echo — starting points; your motion-ladder test (post-audio-legal ch. 19) is the final judge. Pixar look: `pixar-look.md`. Binding rules here; evidence, tables and long forms in the detail files at the end.

## 1. Style stack hierarchy (all models)
🟢 Descending force: **(1) look-carrying reference images → (2) platform settings (CS 4.0 palette/lighting/camera) → (3) prompt style block → (4) model default (usually photorealism).** Video models do not re-stylize: photoreal plate + Pixar prompt = photoreal video. The look is won in the STILLS (production-pipeline ch. 1); the prompt only secures it. A single style word, unanchored, is overruled or decays after beat 1.
🟢 **Strongest stylized-3D carrier: a FIGURE in frame [PP].** Figure-less stylized environments default to photoreal; the character forces stylized mode. Inverted build order: pipeline ch. 1; figure-less prompt-only alternative: pixar-look §9 (brightness-dependent).
🟢 **Image vs. video placement.** IMAGE (GPT Image): style block FIRST (§2). VIDEO: no KEYWORD prefix in any technique — A (Caption Spine, 12h): ONE STYLE line, 8–10 positive tokens under the title sentence, light as a word in the beat [PP 2026-09-14]; B (blocks): distributed into governing blocks (§6). Higgsfield's Shotlist-Director emits one global look block per prompt [H-off, P38]; not adopted here — Seedance ignores a floating prefix in tests (⚠️ open conflict, ch. 12).
🟢 **Technique C** (SKILL rule 4): Master Style Block + story for medium-emulation looks — a 200–400-word physical-medium description, seven layers (§6c), not a keyword chain (P51: 33 prompts, Seedance 2.5). Medium looks usually C, may use A's STYLE line; photoreal/stylized-3D/era run A or B. Intake takes decide (12h); drift under C falls back to B; log any A/B winner in the bible. Long form: `style-control-gpt-image-rules.md`.

## 2. GPT Image 2.6/2.5: style mechanics
🟢 **Identity (2026-12-09):** **2.6** (2026-11-04) — `-flare` fast iteration, `-sunburst` detail/layout/edit accuracy. 2.5 available. **`gpt-image-2` shuts down 2027-02-10** (replacement 2.6); mechanics here are [PP] on `gpt-image-2` — re-validate every [PP] number on 2.6 before then. ⚠️ 2.5/2.6 claims (edit locality, identity hold, text) 🔴 until production A/B; keep [PP] defaults. Detail: `style-control-image-models.md`.
🟢 **Reasoning model, not a keyword matcher.** House format descriptive prose (keyword-chain opener failed [PP]); format-neutral per OpenAI's guide. Empty quality words carry nothing. ONE dominant style; density (5–12 concrete nouns + 2–4 material/light constraints) beats adjectives.
🟢 **Style first, HARD budget 100–300 words** (>~500: early instructions ignored). Anchor → subject → details → rendering specs. Budget belongs to model+VERSION [PP] — measure on the routed model, record in bible (H3 Ref2VA 350–500; video no ceiling). A 1259-word prompt's instructions were both ignored; at ~300 both landed. Over-budget failure is silent and mimics a model limit (SKILL rule 15). Lint stills vs. ch. 24i.
🟢 **4-section Pixar structure [PP]:**
```
[1 FRAME]  A Pixar-quality 3D animation still, [aspect ratio]. Cinematic feature-film look, [lighting].
[2 SCENE]  Concrete scene, specific objects/materials/light — 5–12 concrete nouns.
[3 CHARACTER]  Figure, "expressive, slightly oversized eyes (classic Pixar proportions)",
           sculpted detail, believable surface.
[4 ART DIRECTION]  "full-CG Pixar aesthetic — subsurface scattering on [surfaces], physically
           based materials, soft shadow ambient occlusion, [light cues]. Clean stylised shapes
           consistent with [2–3 Pixar film titles] — not photoreal uncanny-valley."
```
The [4] anti-pattern closer is essential (without it: photoreal drift); its negations never port to video (ch. 14). Film titles = lineage (§6 IP); characters original. Compact [4] vocabulary: `style-control-image-models.md`.
🟢 **Repel photoreal:** (a) **ONE anchor** at the end of [4] ('not photoreal uncanny-valley' / 'NOT a photograph, NOT photorealistic'), never a second earlier (SKILL rule 6; ~80% photoreal without); (b) cues: `subsurface scattering on all surfaces` (strongest), `soft ambient occlusion`, `soft global illumination`, `painted CG material — rendered, not photographed`, `cinematic warm-cool color grade`. "A still from a $200M animated feature" beats adjectives.
🟢 **Max 3 edits per asset**, then rewrite/regenerate; one variable per round; preserve list every edit.
🟢 **Size: relation or mask; fractions only where measured [PP].** Small-object "% of width" failed silently; percent held 4/4 at 8–16% of width on 2.5/2.6 (A/B 2026-12-10), relation held on 2.5 not 2.6. Use (a) ONE relational anchor (stacking averages out), or (b) hard-mask inpaint for hard size in edits (GPT mask is guidance only — preserve list, expect overflow). **Detail demand inflates size:** describe detail as it reads at target size, or mask. Ch. 24.
🟢 **Contact lock [PP]:** "resting on/overhanging" + shadow still floats. Write "bottom face flush on the surface, full contact, weight settled — no gap." No overhang phrasing for small objects.
🟢 Weak at painterly atmosphere (stronger style block); strong structured/text-heavy. In-image text: quoted, 1–5 words, position stated. Resolution: detail file. 🟡 Ice/snow/glass/water/metal render photoreal — anchor + negate: "matte powdery surface like fresh dry snow — NOT wet, NOT glossy, NOT transparent. Reads as painted CG material."

### Selector (before any stylized still)
- **Figure IN frame** → 4-section structure, section 3 mandatory.
- **Figure-LESS from scratch** → pixar-look §9 five-block template verbatim (swap Scene/Composition/Camera/Lighting-palette; Avoid cut to five protected traps + seen scene forms; generic wording, no studio/title; dark: bright-anchor). Supersedes [STYLE]-first openers.
- **Derived figure-less plate** → edit prompt (remove figure + preserve list), no fresh template.
- **Photoreal** → capture-context phrases, one frame (detail file).

### Structured patterns [G2-gallery]
🟢 **Layout before subject** on every still: canvas/aspect/grid first; ratio in prompt AND UI (rule 11 governs video only). 🟢 **Prompt ratio does not bind [PP]** ("ultra-wide 16:9" → SQUARE); UI/API size decides. JSON/director-lineage/capture patterns: `style-control-image-models.md`.

## 3. Nano Banana (Pro, 2.1, 3)
🟡 Tested on Pro; **2.1** (2026-10-06) and **3** (2026-12-08, native 1K/2K) are not relabels — hypothesis only, exact-label receipt, one A/B before relying. NB3 specs/guide: detail file. From that guide: reference roles in Rule 1b form; style-at-END unverified on NB3.
🟢 **Transfer with feature lock:** "Same character as the reference image, redrawn in the style of [X]. Maintain [scar, hair, earrings…]." Repeat garment specifics at every zoom. **Placement inverse to GPT Image:** facial tokens, **new medium at the END**; outfit+pose identical first transfer. "Too realistic": stronger style keywords + style reference (1–3, separate jobs). Multi-character: left-to-right map; from 3, scaffold one at a time (~5 characters/14 objects, Pro). Manga: full page, not panels.

## 4. Soul Cinema & Seedream — style role
🟢 Soul Cinema: photoreal default, REALISTIC from scratch, not the stylization specialist. Stylized sheets/anchors: Nano Banana Pro (pixar-look §8; 2026-12: GPT Image 2.6 level, Pro backend unverified); geography/edits/derived: GPT Image; figure-less stylized: GPT Image only; matrix pipeline ch. 5. Seedream: texture-preserving edits (4.5+), 5.5 native RGBA; stylized-3D untested. FLUX/Midjourney: detail file.

## 5. Video layer (Seedance 2.x / Cinema Studio)
🟢 Style from references: anchor still as tagged reference (start frame chain-only, pipeline ch. 1); prompt secures it — A STYLE line + light in beats; B **distributed, not a prefix** (LIGHTING / COLOR GRADE / OPTICS / PERFORMANCE / PHYSICS; 4–8 tokens STYLE suffix). Lock once: POSITIVE LOCKS only if unstated; A's "Maintain … throughout" names one aspect. Bleed excluded by job sentence ("@X shows the layout and light only"; B's "Do not copy its photographic rendering." only after a bleed). Declare mixed styles. Motion matches style (limited = static + tableau; Pixar = squash & stretch, weight). ⚠️ "@image is the first keyframe and style reference" superseded: style/geometry reference.
🟢 CS 4.0 settings before prompt, no double control; verify the dial bites, else carry in-block.

## 5b. Style control per video model
🟢 No universal winner: **motion ladder** per style+model (portrait → turn → walk → fast → interaction); never copy prompts 1:1. Long form: `style-control-video-reference-rules.md`.

### Seedance 2.0/2.5
🟢 **Flat 2D harder than stylized 3D** ("lines crawl, the whole frame boils") — simpler motion, stricter control. **Anti-3D:** flat terminology ("solid vector lineart, unlit flat tones, traditional anime cel-shading, flat sRGB color space") + positive depth suppression ("every surface a flat colour plane, no shading gradient, outlines carry all form"); ≤1 exclusion, never repeated "no 3D".
🟢 Carry per technique (A STYLE line; B suffix + lock if unstated; C layers 2–3, 7) + limited palette + character refs; drafts Mini/2.0, finals full. Name technique, not mood.
🟡 **Medium motion grammar [P51]: name how the medium MOVES or it is a filter** — cadence (twos/threes, 8–12 drawings/s, holds), fast motion drawn (smears, duplicated limbs, speed lines, never digital motion blur), face economy, hair/cloth as masses, physical lag (marionette settle, print-layer lag, glass ghosts, charcoal ghost, joint pivots); anti-interpolation once, positively ("slight stutter of photographed cels") + ≤1 exclusion. Placement C layer 7 / B PERFORMANCE·PHYSICS·STYLE / A STYLE token + beat sentence. Artefacts "subtle, not damaged". Packages: `style-control-medium-emulation.md`.
🟢 **Texture load [H-off, P70]:** dense texture dies on a moving hero (watercolour taxi = "PNG stretched over 3D geometry" until sheet went clean). Hero ref clean form/colour; texture in plates + style line; brief background props may keep it. Test in motion look test, not still.
🟢 Lock "Maintain consistent 2D anime illustration style throughout."; per-element mixed media declared; B lock POSITIVE LOCKS/declaration STYLE, A Maintain clause, once. One style reference per prompt. Also viable: pixel art, moving-brushstroke oil.

### MiniMax H3 · Kling 3.0 · Veo 3.1 · Grok Imagine (1.5)
🟢 H3: holds 2D/anime line/proportions, realism plastic; 4–15 s, 24 fps, 768P native (2K/4K upscale); one beat/shot; own formats, no Seedance port; action chain; 🟡 LoRA lock unshown method.
🟢 Kling: strongest stylization (photoreal class), multi-shot holds style; anime 2–3× rerolls; drifts per generation — identical keywords + same reference every prompt; never mix realism/anime; MotionControl face binding.
🟢 Veo: photoreal-first, correct physics fights anime — prompt grammar ("12 fps judder… preserve handmade imperfection"; "squash-and-stretch, impact frames, speed lines", on-model).
🟢 Grok: native cartoon/Pixar drift; negatives unreliable → qualifier early (🟡, 12g); plan upscale for 720p modes.

### Wan · LTX · Restyle
`style-control-video-models.md`. Binding: Wan 3.0 fails outright on an unattached addressed reference — Rule 0 enforced (§7).

## 6. Vocabularies (placement per model)
**Placement:** GPT Image §2 style-first · Nano Banana Pro medium at END (unverified 2.1/3) · Seedance/CS A 8–10 STYLE tokens, B split by aspect + 4–8 suffix (lock only if unstated), C §6c block · Grok START · Kling/Veo ch. 21 spine · H3 own schema.
🟢 **Meta rule:** tokens reused verbatim, compact (B 4–8 · A 8–10 · C none). More words = soup = drift. One sub-style per prompt; mixes only per-element (§5). Style-contract paragraph in the bible.
**Pixar/stylized 3D:** **80% rendering quality, 20% character design** — cues carry, not the word; package in `style-control-vocabularies.md`. Warm-cool grade unless color script replaces it. GPT Image via §2, never keyword chain. "Unreal/Octane" risk game look; "Pixar Renderman quality" safer. **IP:** style/title lineage free; Pixar CHARACTERS protected — never named characters.
**Uncanny valley:** ~70%-real faces unsettle; stylized or photoreal. Deliberate in-between = director's call (bible). Chunkier geometry, soft-edged shadows.
Other packages (Hanna-Barbera, rubber hose, anime variants, manga, chibi, Ghibli-like, claymation, flat 2D/cutout, Saturday-morning): `style-control-vocabularies.md`.

## 6b. Footage, era, optics
🟢 **Four-tell rule:** (1) format (camcorder/dashcam/bodycam/CCTV/webcam), (2) burned-in tell (timecode/REC/battery light), (3) ONE in-frame light, (4) non-cinematic camera. Name artifacts: "scanline softness on a 1990s shoulder-camcorder, dust in a headlamp beam."
🟢 **Restraint:** action readable under damage; heaviness director's call. Degraded looks mask artifacts — legitimate rescue style.
🟢 **Year as hard bound [H-off, P24]:** "nothing in frame is newer than 2011: no smartphones, no glowing screens, no modern cars." Twin sets: patina-vs-polish contrast locks + never-clause each way. **Vintage** (shot back then) vs. **retro** (modern subjects, old capture): decide, record in bible, else the model mixes.
Sub-vocabularies, film stocks, era blocks, signatures, optics: `style-control-vocabularies.md`.

## 6c. Medium-emulation + Master Style Block (technique C)
🟡 [P51] 30-medium table (tokens/motion/trap; sponsored, Seedance 2.5/OpenArt 480p — ladder first) + filled Sumi-e example: `style-control-medium-emulation.md`. ONE row expanded into seven layers, never a second (soup). Placement C block / B split / A cadence token + beat signature. Named studios/shows out (ch. 20). Stills: ≤100-word condensation of layers 1–4, 6 (layer 7 video-only); medium must be in the anchors (§1). P51 lens mm vs. 12d FOV degrees recorded in 12d.
**Master Style Block (🟡 [P51 + PP 2026-09-12]):** seven layers, physical-medium description (200–400 words), opening block. Story: short timecoded prose beats, 'End with …', no ch. 12 blocks/second STYLE line; terminal MUST NOT APPEAR = the one negation (rule-10 music exclusion inside, audio on); no ceiling; never restated downstream.
```
MASTER STYLE: Render the entire video as <medium, era, production context>.
[1 SURFACE/MEDIUM] what it is made of/photographed from — visible, not implied.
[2 CONSTRUCTION] linework/form grammar, characters vs. backgrounds, hair/cloth as masses.
[3 COLOUR] named pigments/inks, shadow shapes, what the medium cannot do.
[4 LIGHT] as the medium makes it, never simulated; day sentence, night sentence.
[5 CAMERA LANGUAGE] native moves; forbidden moves.
[6 ANALOGUE CHARACTER] grain/weave/registration/dust/halation: "subtle, not damaged".
[7 MOTION GRAMMAR] §5b cadence/holds/smears/face economy/lag + ONE positive
   anti-interpolation sentence.
MUST NOT APPEAR: one terminal list, 5–12 words, once (C exception, SKILL rule 6).
```

## 7. Reference integration protocol
Cases/long form: `style-control-video-reference-rules.md`.
🟢 **Style donor [H-off, P23]:** name which reference donates rendering style to which, dose harder/softer; in donor's line ('@hero … donates his rendering style to @loc_highway and @taxi') — the ONE two-job reference. Pixar-look §10.
🟢 **Reverse-engineer via LLM [P17]:** look references first, written style as reusable base, refine per asset. 🟡 Own sketch photo + "write a detailed master style prompt that recreates exactly this style" = IP-clean anchor [P51].
🟢 **Rule 0:** a reference exists only if addressed; UI attachment alone is undefined. "Use text to direct. Use images to preserve appearance." **Rule 0b [PP]:** literal `@token` verbatim; "the reference image" does not bind. Slot = delivery, token = address; unverified marker in slate `Inputs`.
🟢 **Rule 1:** one line per reference = the JOB. A: positive sentence, token first, no exclusion if used whole (part-used video/audio names exclusions) [PP 2026-09-14, 4/4]. B: "controls only [one job]" + "Do not copy…" only after that fault; identity merged in-line. No tag without job, no job without tag.
🟢 **Rule 1b [PP]:** one SENTENCE per reference (stills preferred); paragraph blocks cost 150–200/300 words, bind no better. **"Ice material and render level as in @asset; its forms, lighting and composition are not used."** Job clause + class retirement (enumeration = pink elephant, 24f). Long form only: edit preserve lists, donors. 🟡 Flat PNG mascot → 3D identity [P35]: anchor features/colour to art.
🟢 **Rule 2:** syntax before writing (@image order/@element/Mode B), tags not portable. **Rule 3:** checklist = slate `Inputs` row, never in prompt. **Rule 4:** style refs same discipline ("@image2 controls only the rendering style." / A `@image2 shows the rendering style only.`; exclusion only after copy fault).
🟡 **Rule 5 [P52]:** restyle transforms CONSTRUCTION, not surface — shape grammar named, face/outfit identifying, fake forbidden once ("do not fake the style with sepia or film dirt"). Texture over unchanged anatomy is a filter.
🟢 **Rule 6 [H-off, P70]:** any reference showing a subject is an identity reference; image beats sheet AND written lock (headphones case — retouching the frame fixed it). Check persistent details; retouch image, don't add words. "Ignore any minor design deviations…" cannot rescue a missing detail.
🟢 **Diagnosis:** photoreal despite style word → word, not anchor. Fix: (1) look reference, (2) package at model placement (+ GPT anchor), (3) locks. Never sprinkle a third time.

## Detail Files
- `references/style-control-gpt-image-rules.md` — §1–§2 long form/evidence. Open with `muse.read` when a condensed rule needs its reasoning.
- `references/style-control-image-models.md` — GPT identity/shutdowns, [4] vocabulary, structured patterns, resolution, Nano Banana 3, FLUX/Midjourney. Open with `muse.read` for structured stills or version/resolution checks.
- `references/style-control-video-reference-rules.md` — §5/§5b/§7 long form with cases. Open with `muse.read` for per-model prompts or reference lines beyond the condensed rule.
- `references/style-control-video-models.md` — Wan/LTX and video-to-video restyle. Open with `muse.read` when routing there or restyling footage.
- `references/style-control-vocabularies.md` — §6 packages, §6b footage/stocks/era/optics. Open with `muse.read` when picking tokens for a named look.
- `references/style-control-medium-emulation.md` — 30-row medium table + Sumi-e example. Open with `muse.read` for a medium/era-animation look.
