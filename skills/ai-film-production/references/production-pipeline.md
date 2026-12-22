# Production Pipeline: Principles, Assets, QA, Coverage (ch. 1–11, 16)

Read only the chapter the spine, checklist or routing row names. This is the decision spine; templates, model tables, evidence and tool detail live in the chapter detail files at the end — open the named one before ordering assets, choosing a model, building geometry, staging dialogue/interviews, or using a named tool. Technique wording (A Caption Spine · B block structure) appears only in ch. 3 (large casts, type descriptions), ch. 6 and ch. 8 (clay base). Tags/confidence: sources.md.

## 1. Pipeline principles

Full evidence and verbatim lines: `production-pipeline-ch1-principles.md`.

🟢 **Stills-first:** derive each shot still from the approved scene master, verify the B7 row, then write the production video prompt (W3, [PP #67]). The look is won in the image; cheap iteration happens there.

🟢 **Approved still = REFERENCE anchor, not start frame [PP, P22]:** @Image reference (look/geometry/blocking) beside sheet and plate; take opens in motion (ch. 12). Literal start frame only for frame-exact joins: chunking at max take length without extension, or first/last interpolation between approved stills of one shot (ch. 16). Seedance 2.5 continuation = `video_extension`, not harvested frame (14b). Elsewhere start/end frames import plastic posed quality and freeze composition. Director insists: state trade-off once, follow call. 🟡 [P65] Exact-placement start frame → open on a different angle. **Multi-shot (rule 2):** every internal anchor attached, scoped to its shot/time ("@anchor_1A controls … SHOT 1 (0–5 s) only; @anchor_1B … SHOT 2 only, from the HARD CUT at 5 s — not before") — sanctioned exception to 12b.

🟢 **Feature proof [H-off, P24]:** "The Cully Hill Boys" (110 min, Aug 2026, $2M) ran text-to-video only, references + text. Rules: assets locked before generating; describe everything every time (identity in sheet + minimal anchor line, 12b); one change at a time; less freedom = corner/map/blockout, not prose; simplify the shot, not the words. "Everything" = agent-owned axes only, never composition/cutting/body mechanics/material/light.

🟡 **Before production assets [P39, PP #70]:** resolve the W10 stage 3 route test first, even on a direct request for sheets/plates; its disposable preview is separate from the motion look test.

🟢 **Build order (W2 step 1, W10 stage 5):** (a) default: location plates → characters → props → composite stills → draft takes → production takes; characters shot into approved plates. (b) Stylized 3D/Pixar: character sheets → figure-anchored plates → derived empty plates (pixar-look §8) — 🟢 hard rule [PP]: figure-less stylized environments default to photoreal; the figure forces stylized mode. Figure-less alternative: style-forcing (pixar-look §9); dark scenes need a bright style anchor. 🟡 [P32] Figure-anchored plate may enter video directly with the verbatim scale-only role line in the ch. 1 detail file. (c) Blockout projects (W10): character & prop sheets → 3D blockout → location plates. (c) overrides (a); (b)+(c): sheets → blockout → figure-anchored plates.

🟢 **Review loop:** generate → review against acceptance criteria (always including the project's Verify line: recipe's, or the W1 step 5 default) → repair remove → change → add in the next prompt → regenerate. 🟡 Still defects propagate into motion: ch. 19 "Still sign-off" before the director decides. 🟡 **Direct the event:** the take shows the event (crowd breaks, guard holds); leave gait/trajectories open unless decisive; fix a still that implies the event already happened.

🟢 Sheets (neutral light) feed identity; in-scene stills (scene light) feed the take. Every asset: stable @name verbatim in prompts, filenames, continuity ledger (post-audio-legal ch. 19). 🟢 **Reference pool is a deliverable (Seedance 2.5) [BD-off]:** one reference for every element that must stay consistent — wardrobe, props, style, motion, voice, clay; text-only elements drift (ch. 14b). 🟢 Register every approved anchor as a named element (`@anchor_1A`); rejected variants never. No element library → same tag as versioned file (production-bible 22c).

🟡 **Delegate to an agent:** organisation, blockout geometry, prompt drafts, rough assembly, colour/XML hand-off. Not shot/narrative decisions, SFX timing, composited VFX [P95, P94, P92, P87]. Director decides; agent builds/drafts.

## 2. Script & treatment for generability

Detail: `production-pipeline-ch2-script-storyboard.md` — open before writing any of these.

Story intake/container first (story-structures ch. 23); story comes from the user. 🟢 Logline → treatment → shot-level script, renderability pass at each stage, cut/rescue red elements. Synopsis ideation only on request, labeled proposals (23a). 🟢 **Deliverable shapes are fixed; do not invent columns.** Treatment = title · logline · premise · container · format/length/platform · style anchor · synopsis ≤1 page · scenes (heading, cause→effect beats, SKILL shot table) · pre-production · risk register. Shot list = same table, Shot IDs canon, dialogue verbatim in Action with speaker. "Screenplay" = shot-level script unless standard format is explicitly asked, then still plus shot table.

🟢 **Storyboard (W10 stage 3), four mandatory parts:** (1) setup system `K1…Kn` in words (numbers/focal length in bible B3b only; one setup/shot; W5 boundary test; recurring wides keep setup); (2) look-free panels, red arrows, `a/b` pairs, setup tags — checking view, never generation input; (3) take/cut table (keys in detail) + state ladder; (4) layout map, scale as relations. System/table/ladder/anchors bind; panels don't. No setup system = unusable. FilmFlow Pro only if look-free + schema-complete; else Markdown + grey sketches.

🟢 Shots numbered, director's camera/cut grammar, blocking anchored to set objects never screen directions, @names verbatim. Match-action / Establish→Action→Reaction→Detail are crew proposals in `Crew choices` when cut style is open. 🟢 Single shot default for calm beats [H-off, P47]; directed cut inside one = labelled internal shots. 🟢 Split physics from acting beats [H-off, P69] — two takes, edit join, not an in-generation HARD CUT. Opening is the director's call (2 s hook offered for feed); endings are their own beat/time range.

## 3. Characters

Detail: `production-pipeline-ch3-characters.md` (sheets) and `production-pipeline-ch3-asset-orders.md` (orders/prompts) — open before ordering/locking.

🟢 **One clean face source per character, always.** Selector: photoreal/likeness → headless 3-panel + two portraits · animation → one pose + 8 expressions [P17] · stylized 3D → CG turnaround [P23] · 5-panel minimal → stills/discovery only · real person + consent → hybrid face sheet [P69] · shared panel geometry → G-panel blank template [P52] · several wardrobes → one headless sheet each [P65] · Seedance 2.5 leads → sheet, 14b angle set only if 10/10 fails.

🟢 **Headless sheet [H-off, P24]:** front/back heads erased + large 3/4 portrait (only face source) + smiling portrait. Likeness from contract photography; only sheet enters shot. 🟡 [P83] Headless = fidelity, multi-angle = acting; hybrid; accessories need own ref. 🟡 Dialogue anchors `mouth closed, neutral` [P52]. Sheet locks: hands/limbs intact, skin matte low-sheen. One canonical face. Vendors: one reference, numbered roles, one change/turn, branch from master; templates are house doctrine.

🟢 **Size = relation on the sheet, never a measure** [PP 2026-09-14; rule 7]: comparison object beside the figure, same relation repeated downstream; `Format` row names it. 🟢 Persistent change = new state sheet, never an adjective; ledger tracks state per shot. 🟢 **Lock test [H-off, P24]:** 10 generations, varied pose/light, recognisable 10/10, before canon; fail = description wrong. Then 🟢 motion look test [H-off, P70] in intended combinations, findings into bible as project rules. A/B candidates on one fixed draft prompt, swap one variable; sheets on 18% grey, flat light [P48, P65].

🟢 Anti-drift: sheet always → verbatim line → checked frame-harvest → regenerate sheet. 🟡 Type stacks pull a famous face [P37]: photo + delete physical text; concrete identity facts stay. No labels in sheet images. 🟢 No face-degrading overlays (🟡 ≈15–20% likeness loss [P19]); refused face → ch. 20, never degraded sheet. 🟡 Strip tiny non-identity accessories [P20]. 🟢 Anchor = exact script match; deadline/cap never lower it. 🟡 Lock 3–5 imperfections against beautification drift [P19, P20]. Voice, animation, CG, crowd, large-cast rules: characters detail file.

**Asset order:** one Render Slate (rule 11) + standalone prompt block per @tag/state; extra rows `Format` · `Locks` · `Register as`; one line per order in treatment pre-production. Templates in detail file; gallery sheet is stills-only, never video identity.

## 4. Locations & props

Full treatment: `production-pipeline-ch4-locations-props.md`.

🟢 Generate for needed angles, never frontal [H-off, P24]; anchor object per location, staging tied to it. Photoreal kit: empty walkthrough, harvest reverses (rung 2); stylized figure-anchored first. **Plate for action geography [H-off, P69]** (“70% of final quality”): room for beats, no mush-clutter/cast leak, clean centre. Crowds: plate populated, draft-confirmed. Separate views per cut; CCTV third. Tricky anatomy → prop sheet; multi-face → one face/generation.

🟢 Master wide + 2–3 details, one exposure/palette. **Reverse decision up front:** counter-angles → multi-plate (13b); pass-through → one wide. Late reverses = costliest pipeline mistake (ch. 16). State props: pair/series + visible cause + ladder; damaged = edit of intact, own asset [H-off, P70]. Sheets only for recurring. Beat effect = effects sheet. Alpha untested in video refs 🟡: attach flattened. Layers 🟡 untested, must pass pixar-look §8. Light openings as geometry; scale/size by relation/mask only.

## 5. Image model selection

Detail: `production-pipeline-ch5-7-models-scenes.md`. Verify live labels/tiers (rule 17) first.

Defaults: Soul Cinema photoreal · GPT Image 2.6 geography/reverse/edits/text · Nano Banana Pro Pixar from scratch [PP] · Seedream 5.0 Pro texture/plates/reference sheets · Midjourney discovery only. SOUL 2.0, Nano Banana 3, Seedream 5.5, FLUX 3.1, Kling Image 4.0 untested/partly receipted — A/B first. ⚠️ GPT comparisons are gpt-image-2-era; A/B on 2.6 before 2027-02-10 shutdown. ⚠️ Nano Banana Pro ≠ 2/2.1/3: exact label + A/B still. Sheet model: judge by 10/10, not name. 🟢 Edits cost quality [H-off, P48]: composite, mask only change; context goes to LLM not generator; ~3 rounds then regenerate. 🟢 Mix per asset.

### 5b. Higgsfield UI object model ⚠️ version-volatile (verify in app)

🟢 Assets are **Elements** via @tags, cross-project since 2026-11; Soul ID appears as Character element [H-off, 2026-11-04]. 🟡 @-mention may resolve Name or Element ID: set Name = exact tag, record ID in bible. **Scene** = hero shot from elements → anchor still `@anchor_*` as reference (start-frame slot only for chained continuation); save explicitly. 🟢 Exact-name rule: mismatch silently unbinds. Details: platform-ui-workflows §1.

## 6. Video prompting basics

Detail: `production-pipeline-ch5-7-models-scenes.md`.

🟢 **Position lock:** canon start position + each beat's end state (rule 2); uninvolved object/gaze/mid-action pose only if canon demands or drift is observed (rule 15) — half-sentence in beat (Caption Spine, 12h) or one POSITIVE LOCKS line (technique B), verbatim across internal shots (W4 step 2). Rest: video-prompting.md, rules 6/10.

## 7. Dialogue scenes

Detail: `production-pipeline-ch5-7-models-scenes.md`.

🟢 Framing recycling (single ↔ over-shoulder, repeated setups) = continuous-scene coverage, same anchors/plates; two framings proposed when director leaves coverage open. Reverse references mandatory (13b); **180° lock** named once per take (axis + camera side), never as prohibition. Strongest lock: blockout (ch. 8) [P18]. One line per beat, platform speaker tags, never simultaneous speech.

## 7b. Interview scenes (documentary path)

Detail: `production-pipeline-ch5-7-models-scenes.md`; dramaturgy: story-structures ch. 23d.

🟢 **Audio first, face second:** lock answer audio (ch. 18), generate head to it; witnessed fillers/pauses written in. 🟢 **B-roll is the lip-sync budget:** opening/key/close on camera, rest under cutaways; director sets share. Two framings, same axis/eyeline side; opposing speakers opposing sides. One staging per person: off-lens single · counter-shot + noddies · direct-to-lens · in-situ. J-cut in, L-cut out. Real persons: consent/disclosure (ch. 20) first. Presenter rules/tells: detail file. Lower-thirds = post, never generated.

## 8. Geometry inputs (when language won't pin space)

Tools/protocols: `production-pipeline-ch8-geometry.md`; clay base/requirements/direct render: `production-pipeline-ch8-clay-direct.md` — open before layout/blockout/clay work.

🟢 Ladder: layout map → annotated sketch → arrow annotation → camera-path drawing → **3D blockout video (strongest)**. "One drawing tells the model what 10 sentences can't." Remove helper geometry not to be rendered. 🟢 Spatial-logic problems: stop describing, draw it [H-off, P69] (giant scale sketch; hand-sketched robbery shots as elements). Geometry from drawing, story from text.

🟡 Schedule blockout every project [PP #67]; only director shortens W10 (B6). One axis/flat geography: layout map may cover a waiver; flag skipping cost for vertical/multi-axis/drift. 🟢 Also block out timing quicker to animate than describe [H-off, P70]. W10 stage 6: test cameras against layout map.

🟢 **Tool-agnostic:** Clay Render is a ByteDance reference class, not Blender (lanes in detail: Blender, Maya/C4D/SketchUp, UE5, iClone, LLM-built, phone). Choose what the team knows. Gray-box split explicit: blockout = camera/timing, @refs = visuals; unblockables blank; offset follow; tweak in tool. 🟢 Mandatory companions [BD-off]: sheets + location + style still, or grey renders literally; lighting from image ref, never clay. Textureless · 3–5 s/move · ≈30 s budget · 24 fps · followed not copied · label shapes · strip overlays · frame wide [H-off, P70]. 🟡 Blockout carries no acting.

🟢 Validate 480p draft (structure), then target render; blockout stops camera/staging rerolls, not all rerolls (16-take case). 🟢 Two halves [P18]: structural (cuts/camera/timing) vs style (world look); notes touch one. Register layout schematic as element [H-off, P48]. X/Y coordinates: logged draft experiment only. 🟡 Exact interaction/legible detail/repeatable motion → offer direct final render vs generated take per shot [P122]; keep look reference apart from final-frame asset.

## 9. Alternative production paths

Detail: `production-pipeline-ch9-paths.md`.

🟢 Two storyboard roles, never mixed: planning (W10, never input) vs generation pre-viz (~70–80% adherence). Popcorn Auto/Manual/Instadump, 1–8 frames, 1–4 refs. Template/tag rule in detail. 🟡 GIF previs untested check only. 🟡 Performance capture [P55, P54]: phone act → 2.5 re-skin, refs first, over-act one notch, one ≤30 s clip, anti-plastic finish. 🟢 VFX hybrid/restyle. Extension ≈60 s ceiling then re-anchor; 180 s Dreamina beta only. 🟡 Bridged long take joins hidden in motivated events. Audio-to-video where supported.

## 10. QA & slop control

Detail: `production-pipeline-ch10-16-qa-coverage.md`.

🟢 **Five tells = reject:** plastic skin · face drift · shimmer · hectic cutting at hard motion · unasked floating follow (chosen follow = style). Fix: HARD CUTs, named setups/sizes. Rank tell-free by Murch; verdict order ch. 19. Harvest clean 2–4 s as coverage [P22; H-off, P25]; check live cost first. Log every run (B9), one fault/iteration; 10–15 misses = shot design, simplify [H-off, P24]. Structure right → batch of four, don't rewrite [H-off, P25]. Feature yield ≈1/100 (2.0): budget accordingly. Four drafts in full, six passes, adjacent shots together. Draft → standard → hero; 480/720p → target. Rest: detail file.

## 11. Model choice inside the Seedance family

Detail: `production-pipeline-ch10-16-qa-coverage.md`.

🟢 Per shot: 2.0 UGC realism/cost; 2.5 long takes, weighted choreography, transformations, multi-stage emotion, reflections, slow controlled camera. Draft on production model at draft resolution (W3 step 5); Mini/Fast/2.0 only beat-order checks, never lock source. 🔴 Cross-model re-render breaks this; re-validate on final model. 🟢 **2.6 vs 2.5 [2026-12-20]:** no relied-on capability added; gains vendor-claimed (🟡 acting/adherence [P129, P130]). Decisive: 2.6 has no 480p/Draft→Final — 720p draft rolls + fresh production generation; 2.5 keeps Draft→Final where offered (rule 13). Decide per shot with director, draft batch on each candidate where it matters; never lock 2.6 on 2.5 Draft/2.6 Flash rolls; mixing versions in a scene = look change, W5 check first.

## 16. Perspective changes & coverage (cost-ranked)

Detail: `production-pipeline-ch10-16-qa-coverage.md`.

Exhaust rungs in order. Planned reverses: walkthrough (rung 2) first, rung 3 if reverse test fails/layout map exists. **Rung 1:** internal shots/HARD CUTs in one generation — default. **Rung 2:** harvest video; frame only for own view [PP #66]; continuation last-frame or 2.5 `video_extension`; perspective edit = B-camera test; filmed clips re-generated, unseen detail invented, consent/surface check. **Rung 3:** angle tool or GPT Image 2.6 + layout map, never free-text reverse; reverse test after; dialogue multi-plate pre-produced. **Rung 4:** geometry (ch. 8).

Tools (receipts platform-ui-workflows §1, unverified §0): 🟡 Angles rung 3 (360°, 12/batch) · 🟡 Shots/"Multi shots" rung 3 grid + Cinematic Locations · 🟢 Popcorn rung 3 explorer · 🟢 DoP rung 2 ("preserve the original face, lighting, and geometry"; DoP-only preset+text double control) · 🟡 Start & End Frame mode (approved stills, simple beat, interpolation not acting) · 🟡 WAN Camera Control rung 2 (3-move stacking conflicts one-move rule; test budget only).

## Detail Files

- `references/production-pipeline-ch1-principles.md` — ch. 1 full evidence/verbatim lines. Open with `muse.read` when a ch. 1 rule is contested or a verbatim line is needed.
- `references/production-pipeline-ch2-script-storyboard.md` — ch. 2 shapes/schema/grammar. Open with `muse.read` before treatment/shot list/storyboard work.
- `references/production-pipeline-ch3-characters.md` — ch. 3 sheet variants/tests. Open with `muse.read` before ordering/locking character sheets.
- `references/production-pipeline-ch3-asset-orders.md` — order slate rows; headless/plate/prop-state prompts; gallery/expression/cast grids; multi-panel rules. Open with `muse.read` when delivering an asset order/template.
- `references/production-pipeline-ch4-locations-props.md` — ch. 4 full: plate rejects, populated crowds, views, state pairs, effects, alpha, layers, light/scale. Open with `muse.read` before plate/prop/effects orders.
- `references/production-pipeline-ch5-7-models-scenes.md` — ch. 5 matrix, 5b Elements, 6–7b scenes. Open with `muse.read` before model choice, Element registration, dialogue/interview staging.
- `references/production-pipeline-ch8-geometry.md` — ch. 8 ladder/tools/lanes/protocols. Open with `muse.read` before layout/blockout work.
- `references/production-pipeline-ch8-clay-direct.md` — ch. 8 clay base, requirements, companions, direct render. Open with `muse.read` before clay-base or direct-render work.
- `references/production-pipeline-ch9-paths.md` — ch. 9 full: storyboard template, Popcorn, GIF, performance-capture rules, extension/bridged take. Open with `muse.read` when choosing an alternative path.
- `references/production-pipeline-ch10-16-qa-coverage.md` — ch. 10–11, 16 QA/Seedance/coverage. Open with `muse.read` for take review, iteration counting, Seedance version, coverage/reverse planning.
