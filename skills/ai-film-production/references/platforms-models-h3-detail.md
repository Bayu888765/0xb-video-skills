# MiniMax H3 detail (for platforms-models.md ch. 21)

Technique mapping, dialogue/text/mode syntax, budgets, failure modes and local-build notes behind the H3 profile in `platforms-models.md`, which holds the base/Ref2VA templates and copy-ready instance. Tags/confidence: `sources.md`.

## Technique mapping inside the schema

The official fields are the container for the project's technique (SKILL rule 4); scale as relations (rule 7), no prose numbers beyond cut-point timestamps unless a deliberate look control.

- A: title/STYLE/character/location sentences before `[Shot 1]`, beats as `[Shot N] At MM:SS.mmm,` paragraphs, "End with …" as the last shot's resting state, the closing sentence at the end of `integrated_multimodal_description` (or `detailed_description`) without a music clause (`non_diegetic_music: N/A` carries it, rule 10), sound in `overall_soundscape`.
- B: block content without headers in the same places — SCENE CONTEXT/LOCATION/LIGHTING/STYLE → sentences before `[Shot 1]`, ACTION → `[Shot N]` paragraphs, POSITIVE LOCKS → one lock sentence inside the shot it protects, ACTIVE REFERENCES → `subject_definitions` + `retention_analysis` (Ref2VA) or the I2VA first line, AUDIO → `overall_soundscape`; negations once per governing field.
- C: the Master Style Block condensed to the 1–2 style sentences before `[Shot 1]` inside the vendor's 350–500-word Ref2VA target [MM-off] — a 200–400-word block does not fit; the intake draft takes decide whether H3 carries technique C at all.

6-layer formula: Subject (specific!) + Action (active verbs with direction/speed) + Scene + Visual Style (one, committed) + Camera (official layer; written only where continuity or the look demands one move, otherwise omitted and listed in `Crew choices`) + Audio (never omit on an audio-on shot, otherwise random ambience; a deliberately silent shot sets `generate_audio: false` [MM-off]).

Shot budget as guidance: 4–6 s → 1–2 shots · 7–10 s → 2–3 · 11–15 s → 3–5 (a 6-shot/15-s pass reported [P43]); shots 2–5 s, never <1.5 s; fast-motion shots ≤2 s or faces drift [P43]. The earlier `MM:SS.mmm–MM:SS.mmm` range form is retired; ranges like `[0-2s]:` still run through the LLM rewrite [P46] but are not the documented channel.

Camera vocabulary (exact terms, prose inside the shot) [MM-off]: Zoom In/Out · Push In / Pull Out · Pan Left/Right · Truck Left/Right · Tilt Up/Down · Pedestal Up/Down · Arc Shot · Tracking Shot · Static Shot · Shake Slightly/Strongly · POV · Roll CW/CCW — with modifiers "with small/large amplitude", "at slow/fast speed" ("The camera pushes in with small amplitude at slow speed toward …").
## Dialogue, text, modes [MM-off]

Dialogue: `<d>[English] line text</d>` inline in the shot — only the language tag and the verbatim line inside; speaker identity and delivery outside the tag, stable speaker IDs `(S1)`, `(S2)`, compound `(S1,S2)` across shots. Voice-over: the exact phrase "says in an off-screen voiceover" followed by "while his lips remain completely closed". `<scenetrans>` on both sides of a line that crosses a cut; `<cutoff>` for speech truncated by the video's end. Max 1–2 sentences per shot. Prefix every line with a visible descriptor, not just a name ("Nicole, the girl wearing pink shoes: …"), or the line is spoken by the wrong character [P33]. 🟡 A voice reference reached high similarity in one test [P43] — test before defaulting to external VO replacement (post-audio-legal ch. 18).

On-screen text: visible text in double quotes, verbatim, untranslated (`a neon sign reading "营业中"`) — syntax documented; result quality practitioner-rated (renderability §2 exception b).

Modes: **T2VA** describe everything · **I2VA** first line verbatim `For the target video, at 0.00 seconds into the target video, <Picture 1> (from [Shot 1]) is fully referenced.`, then anchor the image's style/subjects/composition briefly and develop (anchor → onset → development → result) — never re-describe at length · **FL2VA / L2VA** `How the reference pictures align with the target video — Picture 1 (from Shot 1) aligns with the 0.00-second mark; Picture 2 (from Shot N) aligns with the S.SS-second mark`; FL2VA favours a single shot; L2VA generates the events before the image (a poster assembling from blank [P46]) · **Ref2VA** (full-reference/"omni"): reference steers subject, style, motion, audio; the scene is new.

Ref2VA labels: `<Subject N>` reusable visible content, may combine assets ("appearance from <Picture 1>, walking motion from <Video 1>") · `<Picture N>` only when the image is a literal frame/storyboard anchor · `<Video N>` edit source / continuation / temporal structure · `<Audio N>`; Video and Audio numbered independently, upload order = index on every surface (fal `Image1 Video1 Audio1`, Hailuo UI `@Image 1`, ComfyUI `<Picture 1>`). `summary` task prefixes: `[reference generation]`, `[video editing + audio reuse]`, `keyframe completion`, `video continuation`, `audio reference` — bracketed forms with brackets, bare forms bare. Retention markers: visual `fully_preserved / partially_preserved / attribute_transfer / weak_reference`, audio `fully_copy / partially_copy / reference / weak_reference` — the machine-readable form of SKILL rule 5 (`@tag` ↔ `<Subject N>`). Two audio roles [P42]: voice clone (`reference`: timbre only, line written in the prompt) vs seed audio (`fully_copy`: "Audio 1 is Matt's line and this is what he says" — the model transcribes it).

Specs behind the profile: fal's reference endpoint starts at 5 s [F]; 32-kHz stereo; Auto ratio in reference mode. 2K is a 1440-px short edge via MiniMax's Video Regeneration endpoint; fal's schema (read 2026-12-09) states "480P and 768P are native generation modes; 2K and 4K upscale a 768P base result" (default 2K); the 2026-08-02 hosted snapshot reading 2K as native [P42] is retired. The LLM rewrite is exposed as the H3-Context-IR endpoint (structured prompt, no video) and fal's `prompt_expansion_mode` disabled/fast/balanced/quality [F]; 🟡 untested whether a finished schema prompt does better with expansion disabled, or Context-IR output beats it. Don'ts: transitions other than cuts unless asked · slideshow prompts (each shot needs continuous motion) · FPS/frame counts · meta words ("high quality", "viral") · overlapping/decreasing timestamps · mapping labels written into reference images. Strengths: 2D line quality, comparatively stable UI/text 🟡, identity mapping per image.
## Variants and reference budgets

- API variants [MM-off]: H3, H3-Highspeed, H3-Lite, H3-Max, H3-Max-Turbo, H3-MG, H3-NC (all except MG at 480P/768P without the 2K pass); `generate_audio: false` gives a silent video. Local builds set resolution by megapixels and hold identity worse when quantized [P46].
- Reference budgets (hosted Omni, snapshot 2026-08-02 [P42]; ComfyUI node [P46]): per-pool maxima 9 images / 3 videos / 3 audio, 12 files in total; video/audio pools 15 s each, clips 2–15 s; audio needs ≥1 image/video; images 256–5760 px.
- Prompt cap ≈7,000 chars raw model (unchanged in the MiniMax API docs, 2026-12-09) is the working cap on every surface; fal's API schema accepts up to 50,000 characters [F, 2026-12-09], and the ≈2,000 seen on the fal web form (snapshot 2026-08-02) is not re-verified in a logged-in form 🟡.
- Don't re-describe a reference; declare its job ("Image 1 defines Matt") and use the bare name. Video refs: "use for motion and timing, don't copy people or location"; "when the reference is accurate, say 'strictly refer to Video 1' and stop describing". Base modes: no official word target and no house ceiling — state what belongs, once (video-prompting 12h).
## Failure modes and fixes 🟡

Hosted tests [P43], local V2V [P44]:

- An unlocked prop (a rifle) appeared → lock prop ownership explicitly ("no duplicate props; only `<Subject 1>` holds the …").
- Filtered violent action → choreography verbs, not outcome verbs ("engages", not "kills").
- Assigned per-zone actions collapse → over the per-shot action ceiling, split generations.
- Plastic product → surface imperfection + one hard key.
- Crowds: background figures morph/vanish; hero identity inside the crowd held (renderability §2).
- Motion transfer survives a prompted camera-angle change.
- A low-training-data prop could not be oriented toward the character → separate close-up refs, not a collage.
- V2V: motion not fully mimicked, longer clips drift from the reference motion, unrequested beats appear (SKILL rule 14 canon risk).
## Local / ComfyUI [P44, P46]

Weights split FL2VA family (T2V + I2V) vs Ref2VA. VRAM tiers: BF16 66 GB · pruned BF16 >32 GB · INT8 ≥24 GB · pruned INT8 12 GB with offload · FP8 for RTX 40/50. Ref2VA node: 12 media inputs max. V2V is prompt-driven — DWPose or Depth Anything V2 alone suffices (bypass one). Transparent-background PNG character refs accepted (🟡 "more accurate"). Text-only additive VFX (fire, snow, faster push-in) with no masks, clean edges. LoRA training for style/character/motion lock (style-control §5b, method still unshown 🟡).
