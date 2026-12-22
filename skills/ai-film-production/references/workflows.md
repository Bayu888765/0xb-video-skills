# Workflows: The Typical Jobs, as Runbooks (ch. 25)

**Contents · Read only the runbook the task names.** W1 new project · W2 asset & reference-pool build-out · W3 produce one shot · W4 build a scene/sequence · W5 repair a faulty take · W6 new angle / coverage · W7 define & lock a style · W8 a generation keeps failing · W9 session open & close · W10 storyboard-first production model (nine gated stages).

Ordered procedures; they add NO new rules, they chain the chapters in working order. Every prompt-writing step runs the per-prompt checklist (SKILL.md); every workflow ends by updating the production bible (rule 12); every external generation/edit first gets a RECEIPT line in that bible (SKILL.md Scope & version; state per rule 17). Pick by trigger; if two apply run the earlier-numbered first, except W10, the production MODEL: after intake every project runs storyboard-first (rule 1), W10 is the spine and calls W1–W3 and W7 at the stages it names. Citations: `production-pipeline ch. N` for chapters 1–11, `<file> §N` for section-numbered files.

Each runbook: order, gates, exit here; full text in Detail Files — open before executing.

## W1 — New project (trigger: a new film/short/ad/social video begins)
Full text: `workflows-intake.md`.
1. Genre named or evident? Read `genre-baselines.md` FIRST (craft defaults; files this project type needs).
2. Story intake gate (story-structures ch. 23a): story from the user; offer a dramaturgical container before craft settles.
3. ONE grouped intake message (contract + shape in detail file): story gaps + frame/technique items, defaults labelled `ASSUMED` if unanswered, logged B6 `<date> · ASSUMED: <item> = <value> · confirm`, answers/defaults to B1. "Just do it"/unavailable director → ASSUMED, canon gaps `PROPOSAL A/B · not canon` (rule 14); afterwards one question at a time; planning waiver ≠ asset approval.
4. Director/DoP/mood named → W7 (a genre alone does not open W7).
5. Create the bible (ch. 22/22b) BEFORE the first asset order, every project (rule 12), decisions as canon. Verify-line row never empty: recipe's line, or a DEFAULT VERIFY LINE of three binary checks (style anchor + genre defaults), labelled DEFAULT for W7 to replace.
Exit: bible exists, container chosen, look decided, model stack named (Render-ID tokens in B1), technique recorded (B1), Verify line present.

## W2 — Asset & reference-pool build-out (trigger: bible exists, no approved assets; or new character/location/prop)
Full text: `workflows-assets-style-session.md`.
1. 🟡 [PP #70] Check W10 stage 3 route test + B1b (scope, resume decision) first; hold dependent orders while unresolved. Build order (production-pipeline ch. 1): (a) default plates → characters → props → composites; (b) stylized 3D/Pixar sheets → figure-anchored plates → derived empty plates (pixar-look §8); (c) blockout projects sheets → blockout → plates.
2. Character: minimal sheet (animation: 1 pose + 8 expressions), anatomy locks, one-face rule, anchor standard (ch. 3); persistent state change = NEW state sheet, never adjectives; order = Render Slate + still prompt.
3. Location: master + 2–3 detail plates, ONE exposure, reverses UP FRONT (setup system IS that decision). Counter-angles now: walkthrough (rule 1 approvals) or layout map; rung 3 angle tool if live, or GPT Image WITH layout/master, never free-text reverse; reverse-test vs master. W6 never delays planned plates.
4. 🟡 ch. 19 "Still sign-off" before approval of any still/edit. Reference POOL (ch. 14b) = bible B3: wardrobe, props, style stills, motion, voice/audio, clay — one ref per consistency element, classed @Image/@Video/@Audio/@Clay Render.
5. Exact tag names (@hero, @loc_x, @anchor_1A); mismatch or missing literal `@token` in prompt TEXT silently unbinds — "the reference image" does not bind (ch. 5b, ch. 12b, style-control §7 Rule 0b).
6. Lead lock gate: ten-of-ten stress test (10 draft-tier stills, varied pose/light, recognisable 10/10; fail = sheet/description wrong, fix and re-run) before approved → locked (user approval still required); cameos/extras/one-scene props stop at approved. Motion ladder is W7's per-model gate, not per asset.
Exit: all script elements approved tagged references; leads lock-gated; B3 updated.

## W3 — Produce one shot (trigger: a numbered shot needs its first take)
Full text: `workflows-shot-and-scene.md`. Order: canon → route receipt → renderability lint → derive inputs from B7 → draft batch of 4 → production take.
1. CANON: rule 1, W10 route decision, B7 approval or explicit waiver (read B7 for a replacement even if an anchor is missing), W5 sequence fit, beat in treatment/script/bible (rule 14). Content before platform.
2. ROUTE RECEIPT: resume keeps B1b KEY/date/model/mode together, no silent substitution or pairing stored KEY with later feature. New route: mint/reuse KEY, rule-17 state (`live-checked <date>` / `from reference <KEY>`; latter drafts, live check gates Generate). No controls before receipt.
3. Lint vs `renderability.md` §2/§3 before spending a render. 🟡 [PP #67] Last visible action verb before each cut vs B7: hidden fine handling/counted motion → cut before its first turn; never smuggle a turn into the lead-in. Show intention, then approved finished state.
4. Derive inputs from B7 (detail): edit scene master per shot, "Still sign-off" every B7 cell, climax reference only in intended role, register `@anchor_<shot>`, stop on missing/stale/wrong anchor; validate attachments, map continuity to approved assets. Light ref: plate/non-adjacent source (full neighbour frame pulled camera back 4/4), planned light ref from first run. Preflight: play beat in its time from starting pose; cheapest mistake first.
5. Draft batch of 4, draft tier (480/720p; 480p Seedance 2.5 Draft; 720p 2.6, no Draft), planned length (10 s default), tagged anchor, opening in motion (start-frame only rule 1 cases, path in slate), technique + `Lint` row. Watch all four (one odd = roll, four = prompt); Verify line + shot criteria; cannot view → director six passes. No bible → rule-4 menu or `ASSUMED: technique = A`.
6. Production after drafts sit (rule 13): 2.5 Draft → complete at 1080p/4K; 2.6/elsewhere → new generation, locked prompt, target resolution (same Render ID), re-approved, never draft extension. Higgsfield API 2.5 ≤1080p, no Draft (`HF-API@2026-12-09`); 4K via UI/upscale. Exception: reroll loses scale/structure → draft → `video_edit`/upscale, new Take ID; draft pixels never final.
Exit: approved take; anchor, statuses, render/take log in bible.

## W4 — Build a scene/sequence (trigger: several shots of one scene; longer than one take)
Full text: `workflows-shot-and-scene.md`.
1. Approved B7 + W5 boundary checks first (rule 1). Plan in shots, generate in takes of 1–3 internal shots (1 for calm single-event, 2–3 only for pace/coverage, production-pipeline ch. 2), anchors attached and time-scoped, explicit ENDING STATE. A take continued by chaining/extension never ends on a dramatic peak (rule 2, ch. 14); stand-alone/hard-cut/final takes may, director's call, join risk named if ever chained.
2. Uncut continuation: state chaining from ENDING STATE, ONE join mechanism/model. Seedance 2.5 extension (fal `task=extension`), one round (~60 s/30 s base), boundary last clean raw frame, re-anchor from originals; no cold stitch/harvested frame. Omni lookback (10 s, ≤30 s) → re-name elements outside window. No extension (2.0) → harvest final frame as start frame (rule 1a; 1b interpolation; else anchor = reference). Hidden joins: long takes + bridges (ch. 12f).
3. Dialogue: shot/reverse-shot, multi-plate set + 180° lock (production-pipeline ch. 7; platforms-models ch. 13b); strongest = 3D blockout (ch. 8). No recipe overrides the axis lock.
4. Assemble, review every boundary in order (ch. 19), score in post (rule 10). 🟡 Judge actual export with B7 "Production checks" at `cut`, retained join intervals included even if similarity looks good; multi-generation continuation can violate a single-generation brief — record method, get authority for any change first.
Exit: scene cut from approved takes; continuity ledger (B7) updated (ch. 19).

## W5 · Repair a faulty take or change a shot in an existing sequence
Full text, fault tables, sequence fit: `workflows-repair.md`. Also for a rejected roll eligible for local repair; only a corrected, review-passing version enters ranking. Before changing prompt/input/take use B4b even for a clean rewrite; agent compares, director sees only a real trade-off. Intervention unclear → one `direction-examples.md` case (Dance excessive control, Diner missing trigger, Truck misleading input, Sedan local edit).
1. **Script supervisor:** B7+B4b, recover comparisons, fault vs cause, protect what works, never restore superseded detail.
2. **Assistant director:** prompt+refs+settings, lift restrictions first, one smallest intervention (rule 15), risk/test in B4b, keep/replace/verify per input (contradictory anchor outlives a fixed sentence); bad roll ≠ new direction.
3. **Compare:** B4b vs both bodies via `scripts/check_revision.py … --keep` per passage/source or side by side; missing/lost wording holds check.
4. **Editor:** meaning/order/refs/off-screen/joins even on exit 0; hold regressions; ch. 19 recheck; full still sign-off; conflicts to director, prior selection kept.
Diagnose jumps/handoffs before changing action (detail file): last usable cause vs first usable consequence, approved coverage/trim first, LAST visible act vs next opening, remove resets undoing the trigger, end handoffs on the last approved motivating action, reopen B7 for changed staging, W3 preflight on replacement.
Routing (detail tables): Seedance 2.5/2.6 never reroll approved take for local fault (rule 13) — `video_edit`/camera edit (one test)/relocation/subject swap/audio edit/`video_extension` by fault. Higgsfield: Genjutsu Object Swap or Editing Room (both untested, receipts/limits in detail). Kling 4.x/Omni/Grok classic whole-clip edit, judge whole clip. No edit route: harvest 2–4 s, remove→change→add, regenerate. Global: REMOVE control first. Source ≤20 s, 1–5 refs, edits bill full duration, ≤3 rounds then branch best export as @Video 1; each edit new Take ID. Vendor fixes: detail file.
**Sequence fit, all shots incl. replacements** 🟡 [PP #40, #57, #64, #66, #67] (detail file): board before prompting, edit before approval, model cuts included. B7 rows in order with change (columns in detail); trace cropped subjects, two landmarks, no "off-screen". Six checks, repeated on roll: no repeat · no redone beat · joins in · hands over · geography · light. Boundary: ~30°+ position change or full shot size + state/action/axis/light continuity; sole exception explicit canon/director style intent at that cut (B6 + `Crew choices`), never inferred. All safer angles failing → PROPOSAL (rule 14), or keep fitting angle+risk stated. Slate `Sequence fit` row; withhold sequence until clear.
Exit: fixed take approved; RECEIPT KEY + render/take log in bible.

## W6 — New angle / coverage (trigger: reverse/insert/B-camera on an EXISTING take, still set or filmed clip; planned plates → W2 step 3)
Full text: `workflows-assets-style-session.md`. Recheck B7 + W5 first; W3 step 4 governs frame reuse on every rung (ch. 16).
1. Internal shots of the SAME take (cheapest, most reliable).
2. Scoped crops from approved footage as references, or ONE camera-perspective edit (B-camera, [PP]-unproven, one test budgeted, bills full source duration; filmed clips same routes; edit keeps timing, reference re-creates scene). Failed test → rung 3, not a second edit.
3. Still needed: live Higgsfield angle tool if present (verify picker, fresh receipt) or GPT Image (2.6 Sunburst) WITH layout map, never free-text "same scene from behind"; reverse-test vs master (anchors, openings, light side, palette).
4. Nothing pins → 3D blockout/clay render (production-pipeline ch. 8; ch. 14b).
Exit: coverage passing the reverse test.

## W7 — Define & lock a style (trigger: director/film/mood named, or look drifts)
Full text: `workflows-assets-style-session.md`.
1. `director-recipes.md` selection index; cap ONE director recipe + at most ONE DoP signature, one dominant; two directors → synthesis, never side by side.
2. Style anchor from look references (LLM reverse-engineering, style-control §7) or vocabulary packages (§6); look tokens 8–10 Caption Spine, 4–8 block structure, none technique C.
3. Stylized 3D: figure anchor or style-forcing blocks (rule 9; pixar-look §8/§9).
4. Validate plan at intake; after B7 sign-off + W10 route decision ONE still, then after master/anchor approvals one motion-ladder test per model (style-control §5b); recipe Verify line becomes reroll gate, replacing any DEFAULT.
5. Anchor + tokens into bible B2 = canon, distributed into every prompt (SKILL.md Workflow step 4).
Exit: anchor, tokens, Verify line in bible; validation tracked in B8 until still + motion tests pass.

## W8 — A generation keeps failing (trigger: same axis failed a batch of 4, or two iterations running)
Full text: `workflows-assets-style-session.md`. 🟡 [PP #70] Policy refusal exits straight to W10 route test + B1b, even first attempt; ladder below is for rendered faults only.
1. Suspect PROMPT first (~8/10 presumed limits were prompt faults, rule 15): stills count words vs model budget BEFORE reading (over-budget drops silently); then over-instruction (`Lint` + B4b, W5), contradictions, missing lock, stacking, meta; stills eight-check lint.
1b. Held take fails after an asset changed → references, not prompt [H-off, P70]: restore framing with last good take's frame as composition key (checked/retouched vs new sheet, style-control §7 Rule 6), re-draft every approved shot using the changed asset; asset swap is never a drop-in.
2. Rule 15 counts: iteration = batch of 4 · remove → change → add · 3 failed = short rewrite + channel change · 2 clean failures on ≥2 channels = model limit · 10–15 = simplify shot. Routes: other model (§6), rescue (§3), kept risk in register (rule 11).
Exit: working result, or documented model limit with rescue.

## W9 — Session open & close (trigger: every session in an existing project)
Full text: `workflows-assets-style-session.md`.
Open bible FIRST (rule 12); after handoff recover brief/B7/B6, reopen W3 preflight/W5/ch. 19 criteria, verify verdicts vs files. Resume B8, B4b vs B6, check B5/B1b (held orders, expiring drafts), carry unresolved evidence; newest ≠ best. Frame decisions constant; read only named files; revalidate RECEIPTs (rule 17). Close: `[edit]` Verify checks (never gate reroll), bible LAST (KEYs/rows B4b, statuses on approval only, risks to Risk→rescue, `TKnn — review pending (director)`); nothing outside bible canon. Feedback-to-skill offer ONCE/project (B6).

## W10 · Storyboard-first production for every project
Full nine stages, route test, house rules: `workflows-storyboard-first.md`.
🟡 [PP #67] All nine stages even for a short scene; only a director instruction shortens the route (rule 1), skipped parts logged exactly in B6, a waived plan is never an approved one. Each stage (detail file) names Deliverable, Gate (blocks next stage if unmet) and Reads (only files opened). W10 fixes the order W1–W3/W7 run in and inserts camera setup system, take/cut table and timed animatic.
1. **Idea & brainstorming:** director's idea, agent moderates (23a/23f/23g). Deliverable logline + beat chain as DRAFT (rule 14), agent beats cause→effect (rule 16). Gate: director confirms both; unconfirmed beat not drawn in stage 3.
2. **Briefing/bible:** bible (22b) + renderability lint of EVERY beat vs §2 red classes (detail file) — rescue (§3) or cut BEFORE storyboard. Deliverable B1–B3 + risk register. Gate: red beats decided, top refusal risk named.
3. **Storyboard:** paper first, route test in B7 before panels/orders. Four parts: setup system, look-free panels (tags, a/b), take/cut table + state ladder, layout map; system+table+ladder+anchors bind. FilmFlow Pro (`FILMFLOW-WEB@2026-09-07`) only if look-free + agent-readable export. B7 alongside, action evidence/shot, director sees plan/risks pre-render. Gate: sign-off B7 + parts, linked B3b version/date; prompts from panel+setup+take row, never prose.
   **Route test** 🟡 [PP #70] (detail): rank refusal risk; none credible → record why, no test. Plan (ID/risk/route/inputs/price/fallback + pass/refusal/inconclusive consequences), separate plan + test approvals. One representative preview, dependents held, risky elements preserved, cheapest tier; proxy clears nothing; "Feasibility only", never draft/take; attempts in B1b. Pass releases those conditions only; decline stops dependents; error/unreviewed inconclusive; no auto-retry/provider switch.
4. **Animatic before sheets:** timed reel (`Len` holds, scratch audio) for montage/rhythm/causality/duration. R1 still+audio (default) · R2 deterministic camera · R3 sub-shot panels (action/timing only, never canon). Gate: sign-off; `Len`/cuts to B3b/B4, changed B7 reapproved pre-sheets; never a look reference.
5. **Sheets (Elements):** case (c) with blockout, else W2 (a)/(b) if stage 6 waived, rejoin stage 7; W2 steps 2/5/6, state pairs per ladder, anchor standard exact. Gate: sheets approved (leads via lock gate), scale as object relations in B3.
6. **3D blockout:** by default (rule 1), one scene/location, panels as cameras; render 24 fps, overlays off, 3–5 s/move, ≈30 s budget, as `@Clay Render`. Blockout = camera/blocking/timing, images = look. Gate: frames match panels (framing/position/gaze); fix blockout or mark panel, never redraw panel to match blockout.
7. **Location anchors:** plates after blockout, geography from blockout/layout, look from B2, light openings as geometry; panels never enter a generation. Gate: anchors exact (light/scale/geography); scene master with extras/light, "Still sign-off", director approval, B3 registration; shot stills derived/approved under W3 step 4 before video prompts.
8. **Draft takes** at draft tier (720p; 480p Seedance 2.5 Draft; 720p 2.6), W3 steps 1–5 per take. Gate: cuts vs take table, continuity, identity, B7 action evidence (missing response = structural failure even with perfect endpoints), ch. 19 before ranking, polish deferred.
9. **Production takes** 1080p/4K per W3 step 6 incl. draft→`video_edit`/upscale exception; draft pixels never in final; recheck performance after completion and in sequence after trims/sound; picture lock → audio → grade dated (ch. 17/18, B6/B8).
Exit: plan/storyboard/system/table canon (B3b/B4), shots ≥ take, picture lock dated. House rules in detail file (anchor standard, visible cause, position lock, scale relations, light geometry, two-state actions, panels≠consistency, setup system required, B3b canon).

## Detail Files
- `~/workspace/custom-skills/ai-film-production/references/workflows-intake.md` — W1 full: interaction contract, grouped intake message. Open with `muse.read` before writing a new project's intake.
- `~/workspace/custom-skills/ai-film-production/references/workflows-assets-style-session.md` — W2, W6–W9 full: asset build-out/lock gate, coverage ladder, style lock, failure ladder, session open/close. Open with `muse.read` for the named runbook.
- `~/workspace/custom-skills/ai-film-production/references/workflows-shot-and-scene.md` — W3–W4 full: B7 input derivation, light-reference/preflight, draft/production routes, chaining per model. Open with `muse.read` before drafting a shot or chaining takes.
- `~/workspace/custom-skills/ai-film-production/references/workflows-repair.md` — W5 full: fault→fix and vendor tables, complete sequence fit + boundary test. Open with `muse.read` before repairing/replacing a take or running sequence fit.
- `~/workspace/custom-skills/ai-film-production/references/workflows-storyboard-first.md` — W10 full: nine stages with Deliverable/Gate/Reads, route test, animatic ladder, house rules. Open with `muse.read` at stage entry, before route test/animatic.
