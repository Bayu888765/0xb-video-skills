# Video Prompting: Caption Spine, Block Structure & Sequence Prompting (ch. 12, 12h, 14, 15)

Tags/confidence: sources.md. Binding rules + shapes here; evidence/long protocols in detail files. **Routing:** A menu+12h+12b+12g+14+14b · B menu+12+12b+12f+12g+14+14b (12c–e steered only) · C style-control §6c then 12b+14+14b.

## Prompting techniques — the menu (SKILL rule 4)

Three shapes, none default: **technique is a project decision** at intake with type, look, model (SKILL rule 4, W1 step 3, bible B1). Every technique: only necessary/steered, nothing twice, no contradictions, nothing from distrust; `Lint` row always (12h); no word ceiling.

| Technique | Shape | Fits when | Price |
|---|---|---|---|
| **A — Caption Spine** (12h) | prose: title sentence · STYLE line · character line(s) · optional location line · optional one camera line · timecode beats · "End with …" · one closing sentence | clear beat, model carries craft — common calm/mid case Seedance/Kling/Veo; H3 in schema | least control; look values paid each; complex choreography may outgrow |
| **B — Block structure** (ch. 12) | labelled blocks SCENE CONTEXT … POSITIVE LOCKS, OPTICS+CAMERA before ACTION; 12g reorders spine for Kling/Veo/Grok | steers several axes: choreography, optics/light, continuity | most words/contradiction surface; habit-filled ≈80 % rejects [PP] |
| **C — Master Style Block + story** (style-control §6c) | physical-medium description in seven layers (200–400 words), then short timecoded prose beats, one terminal MUST NOT APPEAR list as only negation | medium looks (cel/ink/clay/paper/puppet/print), motion grammar written | long block, short story; second vocabulary = soup |

Evidence A [BD-off, PP 2026-09-14], B [BD-off], C 🟡 [P51]. Containers unchanged: H3 schema (ch. 21); Veo camera line always; Kling 4.x/Omni vendor guides; Kling 3.x/Grok 🟡 patterns (12g). Seedance 2.0 holds on 2.5 unless documented: beats timecoded 2.5, numbered 2.0.

**Selection:** (1) name candidate at intake — A clear beat, B many axes, C medium; (2) two remain → ONE representative beat in both, draft tier, batch 4, same refs, judge six passes; (3) record winner, project constant; (4) never two techniques in one prompt or argued from model version.

**Binding: write the visible** — seen/measurable, not mood ("freezes, clenches fist, side light, half face shadow"); mentally watch first frame, positions/gaze, light source. **Single standalone prompt, code block:** blank slate, no scene numbers/headings/prior summaries/"as above"/unused tags.

## 12. Block structure — technique B

Per project, never default/model-tied: Seedance 2.x/CS/Kling 4.x this order; Kling 3.x/Veo/Grok 12g spine; H3 never adapted. ● skeleton when take has content · ○ only if needed; never rename/pad empty. Dreamina cap 5,000 chars; revision never longer (rule 15).

```
● SCENE CONTEXT       1–2 sentences: what, where, when; geo-positions
● ACTIVE REFERENCES   attached only; "@tag controls only <job> — <minimal anchor>. 100% matches
                      the reference." exclusion only after non-transfer (marks exception 12b);
                      anchor character role/state/2–4 features/action-critical, plate layout+light,
                      prop shape+state, style rendering only
○ LOCATION MAP        2+ characters or steered move: fg/mg/bg, camera, paths, natural colour
                      (light in LIGHTING)
○ FIRST FRAME/BLOCKING chain case or 2+ characters: positions, orientation, gaze, composition
● FORMAT MODE         continuous / cuts / timed multishot; 1–3 shots (montage 12–15); runtime here
● OPTICS              shot-size word; FOV/lens only look controls, per segment, "no drift" once
○ CAMERA              continuity/canon/steer only: relations, movement, focus; look not model name
● ACTION              camera/subject motion separate, cause→reaction; multishot SHOT ranges + HARD
                      CUT, one event/shot; continuous: ranges as budgets/relative, end states
○ PERFORMANCE         acting: muscle emotion, eye-line, catch-lights, breath, skin
○ PHYSICS             mass, inertia, contact shadows, fluids, particles
● LIGHTING            source, direction, exposure, key/fill, haze — priority
○ COLOR GRADE         strong grade only material+light+role; naturalistic fold into LOCATION/LIGHTING
○ WARDROBE            costume material+condition, scene-logical
● AUDIO               needed sound/line, ONE 12b notation, music exclusion once if audio on
● ENDING STATE        MANDATORY last-frame still: who/where/facing/props/light; never peak
● STYLE               technical suffix: look words, photoreal, format, grain
○ OUTPUT SETTINGS     no platform control only: squeeze, slow-mo/segment, frame-rate look;
                      never ratio/duration/resolution (slate)
● POSITIVE LOCKS      locks nowhere else, continuity: count, changing state, load-bearing style
```

Delivered CAPITALS+colon, paragraph/block, slate above (rule 11).

**Placement:** (1) nothing style-related opens, no style prefix — aspect in governing block (light→LIGHTING, colour→COLOR GRADE/LOCATION, optics→OPTICS, acting→PERFORMANCE, physics→PHYSICS), technical style suffix only; Higgsfield glued prefix [H-off, P38] not adopted for blocks, A's STYLE line is different shape, neither transfers. (2) CAMERA mid with OPTICS, before ACTION; never reorder. (3) lock beside what it protects, positive, once. User prefix/block verbatim; C never carries blocks. Primacy caveat, open-in-motion, ontology, height ruler/off-screen list/reaction rhythms, view-target camera, vocabulary sources, four-field camera phrase: technique-b detail.

## 12b. Reference tagging & audio syntax

**Reference + text:** `@tag` sets appearance/identity; text what happens + critical locks. Character text minimal. Anchor (job → anchor → "100% matches" → exclusion only after non-transfer): `@TAG: age + role/build + state + unique visible features + action-critical details + voice (only if line). 100% matches the reference.` A: same facts as one job sentence. State action-critical details in words. **Never tag absent object** (exceptions: casting mapping, time-scoped per-shot anchors).

**Token:** exact input label/API schema, resolved before writing. Higgsfield registered Element (`@hero`); ByteDance `@Image 1`/`@Video 1`/`@Audio 1`/`@Clay Render 1`; fal `@Image1`; others their hint form. `@image1` here is shorthand, never deliver unless surface shows it. Unseen surface: user's form + slate `🟡 token form unverified…`; never invent; user tag wins, not portable. Seedance: upload character/voice refs in first-appearance order, renumber [BD-off]. Mode B: describe visible feature. Kling 4.x: one role sentence/asset [K-off].

**Exclusions/budgets:** exclude non-transfer only after it occurred; marked media (storyboard/sheet/grid/blockout) may carry first-run scoping clause once in reference line, `Crew choices`. Budgets table in detail/platform-ui-workflows §0 (standard 30/10/10, Flash 10/5/5); count files, include anchor/all sources. Stability: 1–8 image subjects, 1–5 audio/video; >5 image subjects single views separate files; prefer 5–10 s; allocate characters→props→scene→style; split take if anchors cannot fit.

**Audio — two forms, ONE per prompt** (Seedance family; Hailuo `<d>`, Veo/Kling prose): (a) prose + quoted line, sounds as clauses; (b) symbols `( )` music · `< >` one effect/cause · `{ }` line verbatim, delivery before braces · `【 】` on-screen subtitle only. Never mix. Music: ONE plain exclusion sentence when audio on (A closing, B AUDIO, C terminal); restate only documented bleed, then vendor enumerated policy start+end; lint `--music-bleed` (detail).

**Dialogue/voice:** 2.5 invents unspecified dialogue/blocking — speech-count lock default (`… — the take contains exactly three words`), lock end blocking. Voice conditions verbatim every speaking take, accent phonetic in line. Exact-lines lock only after rewording twice. Per-word direction triggers subtitles (2.5): one delivery statement before line. Names phonetic. Plate pins opening composition — attach only used framing. Sound one/cause, counted; score in post. Untagged audio speaks gibberish — address every file.

## 12c–12f. Look controls, optics, protocols

**Scope (SKILL rule 7):** values only where look deliberately steers aspect, once, in beat/block, slate `Crew choices`; never habit. Metres/body-lengths/unit counts never. Always valid: left/right from camera, colour material+light+role, physical interaction, emotion as muscle, equipment as look not gear names (video), camera side of light, fg/mg/bg. Steered: speed km/h or ratio/relations; atmosphere %/relation; scale as relation in frame; Kelvin one/scene; body-side canon own side (body/screen/relation one per prompt, never "nearest camera"). Shot-size word always (insert/ECU·CU·MCU·MS·MWS·WS·EWS); FOV only steered lens, per segment, discrete steps, degrees house unit (mm after A/B, never both); anchor-still lens lost at cut, write per segment.

FOV steps: 180° fisheye POV/dream · 107° 14–16 huge interiors · 84° 20–24 establish/group · 63° 28–35 observational · 47° 40–50 neutral · 29° 75–85 portrait/dialogue · 18° 100–135 identity · 12° 180–200 tele detail · 8° 300–400 broadcast.

12e/12f patterns/protocols copy-ready in look-controls detail. Headlines: whip <0.8 s = cut; hard match cut in edit, in-take dissolve; transformation sub-second + mechanical ontology; stage invariant into view.

## 12g. Camera position per model

Same ingredients, camera placement flips; keep content rules, reorder spine.

| Model | Camera | Spine |
|---|---|---|
| Seedance/CS | mid | ch. 12 order |
| Kling 3.0 | 🟡 first, recommended [W]; vendor examples open setting/character | A: camera line opens; B: Camera→Scene→Action→Vibe/Lighting→Time/Audio |
| Kling 4.x | mid [K-off] | `[Asset Roles]`→`[Overall Settings]`→`[Sequence of Events]`→`[Audio]`; or ch. 12 blocks |
| Veo 3.1 | first or after subject; order inert [PP 2026-12-10] | one camera line every prompt; beats range timestamps |
| Gemini Omni | first [G-off] | framing/motion→style→lighting→location→action; natural times or `[0-5s]` |
| MiniMax H3 | do not port | official schema verbatim, platforms-models ch. 21 |
| Grok Imagine | after action; style position inert [PP] | Subject→Action→Camera→Scene→Style→Sound→one Constraint |

Per-model notes in models detail. **Identical:** tag-then-address, one action + one camera move/shot, cause→reaction, write visible, look values only steered; edit = trigger + one change + what stays.

## 12h. Caption Spine — technique A 🟢 [PP 2026-09-14]

Economy: unnecessary line costs complexity, contradiction, budget; all-axis prompts ≈80 % rejects, ~250-word spine 4/4 [PP]. Fits clear beat: Seedance 2.5, 2.0 numbered, Veo/Kling/Omni 12g, H3 schema.

**Form — eight elements, this order, prose, no other labels:**
1. **Title sentence:** duration, quality register, genre/register, place. `Create a 10-second stylized 3D animated short inside the dark lamp room of a lighthouse on a rainy night.`
2. **STYLE:** 8–10 short positive tokens — render, light, material, depth, mood, motion, sound register.
3. **Character(s):** one purely visual sentence each, reference token first; close `Keep <name> visually consistent throughout.`
4. **Location style** (optional, location reference only): one job — `@loc shows the look of the room only` or `@loc is the exact background`.
5. **Camera** (optional Seedance/Kling; every Veo prompt): exactly one line where continuity/canon demands — position, height as relation, direction, hold/move. No focal/FOV/distance numbers here; steered lens value in STYLE or beat.
6. **Timecode beats:** 3–6 s, whole seconds, consecutive, sum duration, ONE main event/beat. Stamps = event budgets, never cut points (allowed in one continuous shot); one timing form/timeline, point only critical event, never stamp high-frequency; 2.0 `Shot N`. Beat: shot-size word, start→end action, observable action per named character, diegetic sound, resting end; gaze/uninvolved object only canon/drift. Overfilled window → unrequested cuts/dropped event; underfilled → improvisation.
7. **"End with …"** own paragraph: closing image; in-camera fade only if director chose for sequence's last take, never on take to be extended.
8. **One prohibition sentence:** `No dialogue, no subtitles, no text, no music. Maintain <one thing> throughout.` Music clause when audio on; in-frame-text exception drops `no text`, keeps `no subtitles`. Cut-by-default models (Kling 4.x, Omni) one-shot take opens `One continuous shot, no cuts, …`.

**Complete when** once each: scene · order/end states · action/character · reference jobs · canon · camera if needed · sound · closing. Checks: no contradiction; scenic not technical; relations not measures; acting present; one timeline/geography/names (spatial via reference first); literal; working lines verbatim. Excludes unsteered model axes, repeats, reference-carried facts, reasons/quality/UI. Rules: lock in its beat; numbers only TC/duration/steered `Crew choices`; no reader explanation (goal+transition once; Omni 12g); reference one positive job (partial video/audio not-taken first run, image after copying); one negation, second same fault twice in beat; sound in beat. Count dependencies, not verbs. Full: caption detail.

**Lint, every technique, slate row:** `words n · negations n/1 · numerals outside TC n/0 · absolute measures n/0 · double mentions none · contradictions none · beats complete`. Words counted not ceiling; fixed-term numerals (3D/@tag/SHOT 2/TC/duration/"100% matches") exempt; closing restatement not double. Run `python3 <skill>/scripts/lint_prompt.py <file>` if shell (`--music-bleed` documented only), else hand-count. Repair failing prompt, never justify.

```
Create a <duration>-second <quality register> <genre/register> short inside <place>.
STYLE: <token>, <token>, <token>, <token>, <token>, <token>, <token>, <token>.
<@ref> is <one visual sentence>. Keep <name> visually consistent throughout.
<@loc> shows the look of <place> only.   |   <@loc> is the exact background.
Camera: <position>, <height as relation>, looking <direction>; the camera <holds still | moves how>.
0–<t1> s, <shot size>: <one action start to end state>; <sound>.
<t1>–<t2> s, <shot size>: …
<t2>–<end> s, <shot size>: …  (or relative: Three seconds after <event>, …)
End with <closing image>[ and <fade-out>, sequence's last take only].
No dialogue, no subtitles, no text, no music. Maintain <one thing> throughout.
```

## 14. Sequence prompting

**Shot-first, prompt sequence-first:** sequence (1–3 shots) is unit, state chains. **Precedence:** deliver in project technique; quoted fal/ByteDance/Higgsfield/practitioner structures are content evidence, never shapes (mappings sequence detail); only H3-type official schema replaces.

**State chaining:** continuous motion, no visible cut only; across cut B7 + new anchor. Begin from previous ENDING STATE, harvest RAW final frame (extension route: writing aid; literal start only without extension); trim never before chaining except cut to last clean frame, slate `Handoff`. Cause→reaction ordered; occlusion re-emerges unchanged. **Negations:** prohibitions/exclusions may be negative, appearance/emotion positive; Seedance vendor-backed subtitles/text/audio, else positive first. A/B one style exclusion once beside style (`Crew choices`, Kling 4.x non-photoreal or after pull); C one terminal list; repeated style ban = red attractor; concrete-object list once allowed.

**ByteDance additions** (full bytedance-guide detail): casting individual mappings, prop ownership, select per scene; timing density decides cuts; edit goal/source/scope/preserve, swap inherits timeline + count, time-scope, trigger word; extension boundary before action, backward guard, seam 6+1 frames; anchors separate/same ratio, separate images beat grids, strip blockout lines/axes/frustums; emotion trigger→reaction→shift→settled, avoid intensity words; 2.5 general / 2.0 body-part action; camera term + visible change; language→variety→delivery→speaker→line; exact text to post, strip reference subtitles. Review identity→continuity→timing→camera→audio→style; repair remove→change→add.

## 14b. Seedance 2.5/2.6 doctrine

Prose = what happens, references = what persists; repairs edits not rerolls, scenes by extension. **Modes first:** `t2v` · `omni_reference` (source video as reference) · `video_edit` (scoped fix, ratio locked, ~0.33 s shorter; exact 8n+1 frames) · `video_extension` 4–30 s/round. fal actual API tasks (§2 workflows). ModelArk: `sd25-pe`, input ratio [0.4,2.5], .mov edit/extension feeds, edit `duration=-1, ratio=adaptive`, storyboards ≤15 panels no text, edits ≤20 s + 1–5 refs.

**Versions:** 2.0 no timestamps/≤15 s/multi-view twins/body-part/quality words; 2.5 timestamps/≤30 s/views 1–5 subjects/general action/no quality packs. 2.6 = 2.5 except no 480p, no Draft in contract (pages disagree — plan without, live draft needs receipt+confirmation), Flash 720/1080 10/5/5; drafts 720p, production new generation re-approved. Dreamina long/smart-edit, music timing: detail.

**References before prose:** persistent element gets reference or drifts; pool maximal, selection per scene; single-view alternative 1–3 leads, >5 single separate, 2.0 headshot+full-body. Classes: `@Image` identity · `@Video` motion/pacing default · `@Audio` voice/ambience/music role line · `@Clay Render` staging/size, lighting on image unless clay lit + role says so. Voice reference one of cloned voice → `@Audio` <30 s timbre only → black-screen `@Video` not-motion exclusion; never both, never without line; diegetic playback third audio job, one class/file.

**Edit/extend:** repair before reroll — region `[what]+[change]+[range]`, B-camera perspective, green-screen omni, swap timeline, audio categories; source ≤20 s, bills full duration Higgsfield. Draft planned length, locked prompt regenerated full/target, then edits. Draft mode 2.5: approved roll re-rendered same prompt/refs/seed = production take; prompt change = new generation. Stop after 3 edit rounds, export .mov new source or regenerate. Extensions ceiling ≈60 s then re-anchor; boundary + continuity each round, from harvested frames; one location parallel intercuts; montage 12–15 cuts/30 s, name actors, background life explicit. Timestamps budgets not frames; stamped single-shot 2.5 yes/2.0 no. Full: seedance details.

## 15. Style enforcement & reference integration

Externalized to `style-control.md` (stack hierarchy, GPT Image/Nano Banana/video mechanics, Pixar §2, vocabularies §6/§6b, reference protocol, diagnosis) — read for stylized looks and reference prompts.

## Detail Files

- `references/video-prompting-technique-b.md` — ch. 12 example/placement/devices; open writing B or look drifts, with `muse.read`.
- `references/video-prompting-references-audio.md` — 12b budgets/exclusions/audio/voice/music-bleed; open for references or dialogue, with `muse.read`.
- `references/video-prompting-look-controls.md` — 12c–12f values/patterns/protocols; open only steered look/protocol, with `muse.read`.
- `references/video-prompting-models.md` — 12g per-model notes; open for target model, with `muse.read`.
- `references/video-prompting-caption-spine.md` — 12h completeness/rules/placement/lint/evidence; open checking A, with `muse.read`.
- `references/video-prompting-sequence.md` — ch. 14 mappings/chaining/negations; open sequence questions, with `muse.read`.
- `references/video-prompting-bytedance-guide.md` — ch. 14 casting/timing/edit/extension/keyframes; open those formats, with `muse.read`.
- `references/video-prompting-seedance-versions.md` — 14b modes/version tables/draft; open version decisions, with `muse.read`.
- `references/video-prompting-seedance-edit-extension.md` — 14b classes/voice/edit/extension; open before edit/extend, with `muse.read`.
