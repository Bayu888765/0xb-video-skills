# Platforms & Cross-Model Profiles: Higgsfield CS, H3, Kling, Veo, Gemini Omni, Grok (ch. 13, 13b, 21)

**Contents (read only the part named):** routing · ch. 13 archive pointer · 13b live Cinema/Seedance patterns · ch. 21 profiles with a copy-ready instance per model, in the project's technique with the model's container order (12g). Tags/confidence: sources.md.

## Version/evidence routing

**Model prompt profiles and historical evidence**, not current UI/MCP selectors. Every production use carries the RECEIPT line (`live-checked <date>` or `from reference <KEY>`, rule 17).

- **Current Higgsfield UI/MCP authority:** [`platform-ui-workflows.md`](platform-ui-workflows.md) (`HF-CS4/WEB/MCP@2026-09-04`); selector names only from its §1.
- **Ch. 13** is `HF-CS3.5-HIST` / `HF-CS4-HIST@2026-08`: archival vocabulary, never current selectable controls (archive: Detail Files). **Ch. 13b** is version-independent live doctrine.
- **Ch. 21** is exact versions only (H3/Kling 3.0/Kling 4.0/Veo 3.1/Omni 1.2 Flash/Grok 1.5; profile keys and read dates in Detail Files), with no UI/MCP guarantee — verify syntax, mode and surface live before a paid run.
- Shots reach ch. 21 via renderability §6 (production-pipeline ch. 11 decides only inside Seedance). Never port prompts 1:1 (style-control §5b). Video-prompting 12g fixes only the camera position for these models, in every technique (rule 4); other content rules follow the project's technique chapter.

## 13. Higgsfield Cinema Studio — ARCHIVE

> **Hard routing stop:** never use this chapter to name a current Cinema Studio, standalone Video, or MCP setting. Read `platform-ui-workflows.md` first.

The 3.5 table/recipes and Aug 2026 CS 4.0 notes live in `platforms-models-archive-higgsfield.md`. Two things stay live: "**The prompt describes what happens. The settings describe the world it happens in**", and preset choice is causal, not aesthetic (candle scene + Soft Cross = hidden fill destroys atmosphere). Practicals when light lives in frame.

## 13b. Cinema Studio / Seedance prompt patterns — live doctrine [H-off/PP]

- **Dials before prompt:** camera, optics/aperture, light, color, tempo in settings; prompt carries scene, action, reference roles, timeline, continuity. No double control — unless the per-project A/B shows a control does not bite: then that aspect moves into the prompt and the setting stays Auto (`platform-ui-workflows.md` §1).
- **Settings are video controls, not still controls [PP]:** still prompts never reference them; settings apply at the draft-take batch (W3 step 5).
- **Style anchor duty:** CS/Seedance default to photorealism; Pixar/cartoon/anime need look-carrying references and/or an explicit style anchor, or they tip photoreal (style-control).
- **Official patterns:** DoP names as legal references ("References in spirit, fully original execution: Deakins, Hoytema…") · ANTI-IP as content decision (generic settings, unbranded props; exclusion only for an IP element that actually appeared, rule 6; never a score line, rule 10) · 60/30/10 colour only when deliberately steered (rule 7) · mid-sequence keyframe ("Reproduce the KEYFRAME composition EXACTLY at Shot 3 — BUT his action is changed: …") · CRITICAL handling ("ALWAYS by the HANDLE, NEVER on the blade") in POSITIVE LOCKS, or one sentence inside its beat in a Caption Spine (12h) — never its own block.
- **Multi-plate dialogue:** @room1 master + @room2 reverse + @room3 detail, "three angles of ONE set at ONE shared exposure"; name the 180° axis in every prompt. **Master-screen trick** for locked text: freeze it in the plate, lock in prompt ("exactly this one line, frozen and identical in every frame") — renderability §2 plate-locked exception.
- **Official builder template** (`/higgsfield-seedance-prompt`): scene context → references → shot-by-shot action → lighting → locks; real-world audio only, music in the edit. Invoke with a natural-language @tag brief ("@hero is searching @loc_cabin … finds @map_prop …"); one prompt covers a whole beat — cuts, dialogue, sound. [H-off Stage 3]
- **Named elements include anchors [PP]:** characters, locations, props and approved shot anchors (`@anchor_1A`, production-pipeline ch. 1) addressed directly ("@anchor_1A carries look, geometry and blocking" as reference; "start from @anchor_1A" only when chaining) — no manual upload, no wrong-image mistakes.
- **Zero-motion:** house form "The camera stays planted in one immovable position from the first frame to the last" plus the rack-focus sentence (hold on far anchor, rack once to near subject, follow focus toward lens; slow, no hunting/overshoot/breathing). The Academy's synonym stack is not a prompt to copy.
- **BEAT structure:** numbered beats, time ranges, one primary event each. Both negation kinds are official CS practice, governed by video-prompting ch. 14.

## 21. Cross-model syntax profiles

### MiniMax H3 (Hailuo 3)

Built on MiniMax's official guides [MM-off]; earlier single-guide syntax retired where it conflicted. Technique mapping, camera/dialogue/mode syntax, budgets, failure modes, local builds: `platforms-models-h3-detail.md` — open it before writing beyond the base template.

4–15 s, native stereo, ratios 21:9…9:16. **768P is native; 2K/4K upscale a 768P base** — plan small text like 768p. One beat per shot. The internal LLM rewrite forgives sloppy prompts, but fixed structure allows per-axis iteration (rule 15). Economy binds inside the fields: one statement per thing, one job sentence per reference, one closing negation, never ch. 12 blocks. Never omit audio on an audio-on shot; deliberate silence sets `generate_audio: false`.

**Base mode (T2VA/I2VA/FL2VA/L2VA) — three fixed fields, blank-line separated [MM-off]:**
```
integrated_multimodal_description: [Shot 1] Live-action, cinematic, a medium-wide shot frames …
[Shot 2] At 00:03.500, the camera cuts to …

overall_soundscape: 1–4 sentences — ambience + physical + non-verbal human sound (N/A only for total silence)

non_diegetic_music: instrumentation / tempo / dynamics — or N/A
```
Timestamps are **cut points, not ranges**: Shot 1 has none, later ones strictly increase. Fixed cut verbs ("the camera cuts to / transitions to / switches to"); dissolve/fade/wipe only on explicit request; a cut must add information, a distance change is a camera move. `non_diegetic_music: N/A` is the no-score switch (rule 10).

**Ref2VA — six sections, fixed order:** `subject_definitions` / `summary` / `retention_analysis` / `detailed_description` / `overall_soundscape` / `non_diegetic_music`; style in 1–2 sentences before `[Shot 1]`, 350–500 words. Field names, `<Subject/Picture/Video/Audio N>` labels, retention strings and `[Shot N] At MM:SS.mmm,` are verbatim tokens (label/retention/prefix rules: detail file).
```
subject_definitions: <Subject 1> = the courier (appearance from <Picture 1>, walking motion from <Video 1>) …
summary: [reference generation] One sentence of what the target video is.
retention_analysis: <Subject 1> fully_preserved; <Picture 2> attribute_transfer (palette only); <Audio 1> reference
detailed_description: Style in 1–2 sentences. [Shot 1] … [Shot 2] At 00:04.000, the camera cuts to …
overall_soundscape: …
non_diegetic_music: N/A
```

**Copy-ready instance (T2VA, 6 s, one cut):**
```
integrated_multimodal_description: A woman crosses a night alley to its one lamp. Live-action, cinematic photoreal, fine film grain. She has short black hair with a silver streak at the left temple and wears a grey wool coat. A rain-slick alley, wet brick walls left and right, a sodium lamp overhead; hard top light, cold blue fill from the street behind her, wet reflections on the ground. [Shot 1] A medium-wide shot frames her at the wall; she turns from it and walks toward the lamp. [Shot 2] At 00:03.500, the camera cuts to a medium close-up: she stops directly under the lamp and looks up into the light, breath visible. End with her still under the lamp, face lifted into the light. No dialogue, no subtitles, no on-screen text.

overall_soundscape: steady rain on metal, her heels on wet stone.

non_diegetic_music: N/A
```

### Kling 3.0

Strengths: multi-shot storytelling, directed movement, elements, native audio, MotionControl. Previous generation since Kling 4.0 GA 2026-10-15; still on API/fal with its negative field. Rules scoped to 3.0.

**Spine:** project technique (rule 4); camera-first is 🟡 practitioner advice (12g), not a vendor rule — official examples open on setting/character [K-off]. Caption Spine: written camera line opens, then title, STYLE, subject, beats with motion endpoint, "End with …", one closing sentence. Blocks: Camera → Scene → Subject+Action (one subject, one action, endpoint) → Vibe/Lighting → Time/Audio. Plain prose, no headers; lens only as deliberate look control (rule 7); camera line one line in `Crew choices`, move-only with an input image. **Repeat the identical subject descriptor, style keywords and style reference in every prompt of a sequence** (generations are independent and drift). Anime 5–8 s, 2–3× reroll; realism+anime mix has no documented failure — one draft batch if wanted.

**References follow surface/mode, not model:** Kling's own app binds subjects in the interface ("Bind Subject to Enhance Consistency"), no @; VIDEO 3.0 Omni and Higgsfield References mode use `@Name` in-prompt and `Shot N (Xs): <shot size>. …`. Element budget unverified (2026-12-09): read the live panel, record in receipt. **Exclusions:** negative field, bare keywords, most critical first, each a protected rule or a fault shown in this take (24f); never "no …" object sentences in the body; "no music" once as the closing sentence (rule 6).

**Copy-ready instance (T2V, 6 s):**
```
Slow dolly push forward, camera at chest height. A rain-slick alley at night, one sodium lamp overhead, wet brick walls left and right. A woman with short black hair, a silver streak at the left temple, in a grey wool coat turns from the wall and walks toward the lamp, then settles into a stop directly under it. Hard top light, cold blue fill from the street behind her, wet reflections on the ground. 6 s, real time; audio: rain on metal, her heels on wet stone, no music.
```
Negative field: empty first iteration except a documented systematic leak; then bare keywords, most critical first, never a quality word. Shot 5 of the sequence repeats the subject descriptor word for word.

### Kling 4.0

3–30 s, to 4K/HDR, native stereo speech, multi-shot and audio-visual sync always on, prompt ≤8,000 tokens. **Two entry points, never combined:** Omni Reference (default), ≤15 assets (10 images, 5 videos, 7 elements, 3 voice profiles; audio uploads voices only) — and Keyframes, ≤10 images. Flash = cheap draft tier. Static sign held 4/4, timed subtitles missed 2/4 [PP 2026-12-10]; full specs: Detail Files.

**Container [K-off]:** `[Asset Roles]` (one role sentence per asset, "@Image1 defines …; preserve its …", plus what must not carry over) → `[Overall Settings]` (scene/texture, style, camera tone) → `[Sequence of Events]` in time ranges → `[Audio]`; multi-shot `Shot N (Xs): …`; long form adds LOCATION MAP/OPTICS/CAMERA/PHYSICS/LIGHTING, camera mid-prompt. Assets numbered by upload order; no stated role = model decides. One-shot beats say "one continuous shot". **No negative field**; only "no subtitles" and "no background music" (both added by default) go in the body as the closing sentence unless wanted. Edit trigger: "Edit @Video1, change … to … Keep everything else unchanged." — "Reference @Video1" routes to a new generation. Storyboard images need "do not render the storyboard itself"; clay/depth-map videos work as references. Dialogue in quotes, target language. 🟡 Whether blocks help on 3.0: open A/B.

**Copy-ready instance (T2V, 6 s):**
```
[Overall Settings]
Scene and texture: a rain-slick alley at night, wet brick walls left and right, one sodium lamp overhead, wet reflections on the ground. Visual style: cinematic photoreal, fine film grain. Camera tone: slow dolly push forward at chest height, one continuous shot.
[Sequence of Events]
[00:00–00:03] A woman with short black hair, a silver streak at the left temple, in a grey wool coat turns from the wall and walks toward the lamp.
[00:03–00:06] She settles into a stop directly under the lamp and looks up into the light, breath visible; hard top light, cold blue fill from the street behind her.
[Audio]
Steady rain on metal, her heels on wet stone. No subtitles, no background music.
```

### Veo 3.1

No longer Google's default (Omni replaced it; Flow Lite only; Enterprise/third-party still serve it — Detail Files). 4/6/8 s, reference-to-video 8 s only, to 4K (standard only), 16:9/9:16, English, negative field; no Veo 4. Strengths: cinematic realism, environments, integrated audio, ingredients, first/last frames.

**Spine:** project technique; camera-first and subject-first both admissible [G-off], one order per prompt — measured inert, and a written push-in was ignored 7 of 8 rolls, so a must-land move goes through start/end frames or another channel (rule 15; measurements: Detail Files). Caption: camera line opens or follows subject, beats as range timestamps. Blocks: Cinematography → Subject → Action → Context → Style & Ambiance (or Subject first), then one Audio line. Natural language, no headers, no Seedance audio syntax; lens only as deliberate look control. The camera line is written in every prompt (one line, `Crew choices`; move-only with an input image): "lateral tracking shot, camera moves with subject". Physics-correct motion fights stylized looks — prompt the motion grammar along (style-control §5b).

**One scene per clip (exception to rule 2)** [G-off; PP 2026-12-10]: two shots in one 6-s clip merged into one take 4/4; two 4-s clips cut cleanly 4/4 but broke continuity 3/4 without a reference. Cut in the edit; continuity rides on an anchor as start frame/ingredient; range timestamps are event budgets inside one shot. Name the character with a voice style ("In a voice that is crisp and clear … Clara says: It has to be here"), paste the description verbatim every prompt, keep the seed; I2V carries motion only, generic noun ("the woman"). Continuity phrases only in multi-shot clips after drift; attached references carry it via their job sentence. Exclusions: negative field, bare keywords, never "no"/"don't"; `subtitles` is the sole first-iteration entry. Dialogue quoted or colon form both measured clean and verbatim — one form per prompt.

**Copy-ready instances (two single-scene 4-s clips, cut in the edit):**
```
Lateral tracking shot, camera moves with the subject at chest height. A woman with short black hair, a silver streak at the left temple, in a grey wool coat walks along a rain-slick night alley toward a single sodium lamp. Wet brick walls, hard top light, cold blue fill from the street behind her. Cinematic photoreal, shallow depth of field, fine film grain. Audio: steady rain on metal, her heels on wet stone, no music.
```
```
Static medium close-up. A woman with short black hair, a silver streak at the left temple, in a grey wool coat stops under a single sodium lamp in a rain-slick night alley and looks up into the light, breath visible. Wet brick walls, hard top light, cold blue fill from the street behind her. Cinematic photoreal, shallow depth of field, fine film grain. Audio: steady rain on metal, no music.
```

### Gemini Omni 1.2 Flash

Google's current video model (API GA 2026-11-05). API: 3–15 s, native ≤720p (1080p/4K upscale), 16:9/9:16 only, ≤6 reference images, extension to 30 s, multi-turn edits; no negative parameter/audio inputs; uploaded-video edit/extend unavailable in EEA/Switzerland/UK; English only evaluated; SynthID. Weak spots: fast sports, rapid script changes, complex physics. Full specs and 🔴 launch claims: Detail Files.

**Container [G-off]:** less prescriptive than Veo; framing/motion first, then style, lighting, location, action. **Defaults to several shots and its own narrative** — one-shot beats carry "single continuous shot, no scene cuts". Timing in natural language ("After 3 seconds …") or `[0-3s]` timecodes; extension 0 s = start of the added part. Image roles in natural language (`<FIRST_FRAME>` etc. deprecated). No negative field; short in-prompt negations work ("No dialogue."); describe audio explicitly ("Sound design: …"). Edits: short prompt + "Keep everything else the same". Dialogue quoted after a colon (vendor form; unquoted also measured clean).

**Copy-ready instance (T2V, 6 s, two shots):**
```
[00:00–00:03] Lateral tracking shot at chest height, moving with her. Cinematic photoreal, fine film grain. Hard top light from a single sodium lamp, cold blue fill from the street behind her. A rain-slick night alley, wet brick walls. A woman with short black hair, a silver streak at the left temple, in a grey wool coat walks toward the lamp. [00:03–00:06] Static medium close-up: she stops under the lamp and looks up into the light, breath visible. Sound design: steady rain on metal, her heels on wet stone. No dialogue, no music.
```

### Grok Imagine 1.5

Fast iteration, native audio, strong movement/pacing/transition following; stylization bias (cartoon/anime/art-directed) — use for stylized shots, mood tests, fast exploration. **Spine:** project technique; style statement may open or close (position measured inert); xAI documents no order. Caption: STYLE may open, title, character, beats, optional camera after action, "End with …", closing sentence as wanted state. Blocks: STYLE → SUBJECT → ACTION → CAMERA → SCENE → AUDIO → one positive lock. Negatives unreliable: phrase exclusions as the wanted state; "no music" is the sole admissible negation; no negative field. Strong I2V: short verb-led form, still carries the look.

**Specs [xAI-off; full record Detail Files]:** 1–15 s (default 8); 480p default — set resolution explicitly; 1.5 native 1080p T2V/I2V, R2V/classic ≤720p; Lite = cheap draft tier. Audio on, lip-synced (`generate_audio=False` silent). R2V ≤14 references, ≤3 preset voices; `last_frame` interpolates (same image twice = loop), `keyframes` ≤4; edit/extend classic only, whole-clip not scoped. Tags `<IMAGE_0>`, `<AUDIO_0>`. R2V: one role, fixed place per reference, small cast, static props.

**Copy-ready instance (T2V, 6 s):**
```
Painterly anime, cel-shaded, flat colour. A woman with short black hair, a silver streak at the left temple, in a grey wool coat walks toward a sodium lamp and stops under it. Slow push-in, camera at chest height. A rain-slick night alley, wet brick walls, one lamp overhead. Hard top light, cold blue fill, visible rain streaks. Sound: rain on metal, her heels, no music. Keep her face and coat identical from first to last frame.
```
**Copy-ready instance (I2V, still carries the look):**
```
She blinks slowly, then looks up into the lamp. Slow push-in. Rain continues.
```

## Detail Files

- `references/platforms-models-archive-higgsfield.md` — ch. 13 archive: Cinema Studio 3.5 table/recipes, Aug 2026 CS 4.0 notes, Seedance 2.5 edit surface, resolution states. Open with `muse.read` for historical vocabulary or dated evidence only, never current selectors.
- `references/platforms-models-h3-detail.md` — H3 technique mapping, camera/dialogue/mode syntax, variants, reference budgets and prompt caps, failure modes, local/ComfyUI. Open with `muse.read` before writing an H3 prompt beyond the base template, planning references, or debugging H3.
- `references/platforms-models-surfaces-history.md` — dated surfaces/specs for Kling, Veo, Omni, Grok (shutdowns, ids, tiers, hosts, read 2026-12-09) and the PP 2026-12-10 measurements. Open with `muse.read` when choosing a surface or checking a route still exists; verify live before a paid run.
