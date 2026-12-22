# Continuity review detail (for post-audio-legal.md ch. 19)

Mirror checklist, still sign-off, take/scene review and the duplicate/light measurements behind the binding verdict order and six passes in `post-audio-legal.md` ch. 19. Open before approving a still, mirroring a shot, or clearing a take, scene or cut. Tags/confidence: `sources.md`.

## Mirroring a shot

🟢 **Mirror checklist [PP 2026-12, the owner's production experience; narrows the NLE mirror repair of P28]** — every item clear for the take and its neighbouring shots, or no mirror (`post-audio-legal.md` ch. 19). Geometry inputs for the replacement roll: layout map, annotated plate, 3D blockout or blockout frame (production-pipeline ch. 8). In most scenes at least one item fails; a very simple frame (one figure, plain background, no text, no geography the neighbours establish) can pass.
  - **Figure:** no face that must match its neighbours (faces are asymmetric; a mirrored face reads as a slightly different person across the cut) · no side-bound mark (mole, scar, eye patch, sling), hair parting or asymmetric haircut · no visible handedness (writing, drinking, a weapon, a gesture, the gait) · no wardrobe with a side (button or zip side, ring hand, watch wrist, breast pocket, holster, badge, print).
  - **Writing and recognisable things:** no readable text (signs, logos, labels, number plates, clock faces, screens, the platform's visible watermark) · no known place, skyline or landmark · no instrument played on screen (guitar hand, piano bass side) · no vehicle whose side shows (steering wheel, traffic side).
  - **Space:** no other figure or object whose screen direction would flip with it · no eyeline or 180-degree axis a shot/reverse pair depends on · no room layout or geography a neighbouring shot establishes · no key-light side, shadow or sun position the neighbours fix (ledger row) · no movement direction that matters (vehicles, smoke, wind, water, a camera move a match cut relies on) · in a multi-shot take every internal shot passes, since all of them flip.
  - **Sound:** no source whose stereo position must match the picture (flipping the audio too breaks the match to the neighbours instead).
  - **Pipeline:** no take chains from its last frame, nothing is extended or edited from it, no frame of it goes into the reference pool; each would carry the flipped world on. A mirrored clip is a finishing step in the cut.

## Still sign-off

🟡 [PP still review] Review **each generated or edited still separately** before proposing approval or using it. Include sheets (every panel), plates, props, masters and shot anchors. Start again at 1 on every correction, even a masked fix, crop, mirror or upscale. Finish all applicable checks even when the first one fails.

1. **Picture editor.** Open the exact output yourself, even under “no questions”. Read the whole composition first, including edges and background. Who is doing what, to whom, with what? Inspect the full image at native resolution. If the viewer shrinks it, cover it with source-resolution tiles and trace connections across their edges. A thumbnail, edit mask, prior verdict or clean prompt lint cannot clear an image.
2. **Check the physical action.** Trace each visible limb back towards its owner. Could the intended bodies occupy those positions and reach that far? Follow each interaction from grip through contact, attachment and support to the object under load. Look for an extra owner, a missing connection or a prop that changes shape. Judge against the intended world and style. For hands entering from opposite edges, test whether one person's shoulders and elbows could account for both at the planned angle. A hidden shoulder alone proves no fault.
3. **Script supervisor.** Compare the image with the approved brief, identity sheet (including body details), every visible B7 cell, master and neighbours as applicable. Check light motivation and direction, materials, unwanted game look, reverse coverage, crop safety and the project's Verify line. On revisions compare with the source and protected details (B4b). Check the requested fix **last**. Report surviving defects and new losses anywhere. If a previous file is unavailable, mark the change unverified. Decide the current image from the brief if the missing comparison is optional.
4. **Decide per image.** Use the first applicable row after the full review. Record the version, views actually inspected, observations across the frame, change and verdict in B3 or a short review note. Keep these checks out of the generation prompt.

🟡 [PP still review] **Filter findings before reporting** (SKILL rule 14). The brief names requirements. Silence about a harmless detail leaves it free. For instance, a prescribed coat colour permits incidental trim. Omit such details entirely from findings, questions and corrections.

| Verdict | Evidence | Next step |
|---|---|---|
| Reject | A visible physical failure or conflict with a requirement | Locate each fault and explain its consequence. Preserve what works. Restart at 1 on the repair. |
| Pending | The full image or evidence for a required check is missing or unreadable | Obtain the missing view and restart at 1. If blocked, name the gap. Under “no questions” log it in B8. |
| Clear | The complete review supports all applicable checks | Offer this version for artistic approval with its ID and decisive evidence. |

🟡 [PP still review] A contact sheet can present reviewed choices but cannot clear a batch. Keep failed or pending versions for diagnosis or repair only. Request no dependent video approval or budget, write no dependent motion prompt and start no dependent render until the director approves the cleared version. Preserve prior approval for its own version only.

## Take review

🟡 **Editor’s first viewing [PP review].** Hide the proposed verdict and prompt. Watch the entire version in order with sound. Describe the action in plain verbs. For each required result ask what would still look the same if the character failed. Find the moment that rules that out. A violinist lifting a bow could still miss the entrance. Hearing the first note on cue with a matching stroke can establish success. Keep the method free.

🟡 [PP review] **Trace the interaction.** Across contact, occlusion and release follow the same object, its support, the participant and the effect on the other side. Follow extras through the cue as well. A plausible reappearance can suffice. A visible loss followed by an unexplained substitute breaks continuity. For an ellipsis verify both the setup and its payoff. If the required event itself was cut out, reject. Judge the cut at speed too. A single correct frame can be unreadable in context.

🟡 **Pass 3, action evidence [PP direction].** Watch the passage in context first. Describe what actually happens before reading the prompt as a possible explanation. Compare B7 and any B4b source at the corresponding event, even when its time moved. For each required action record one short observation with Take ID and frame range or timecodes. Inspect the cue, response and consequence, including interacting extras. Check intentional holds through the cue and ellipses across the cut. Use contact sheets to locate the event. When samples can miss a brief action, inspect the intervening frames at source cadence before judging it. For sound, listen to the relevant interval. Report dramatic impact as editorial judgment separately.

- **Reject before ranking** if a required beat is visibly absent, contradicted or lost in revision. A tracking camera following a stationary runner cannot prove a sprint. A planned still reaction can pass. Neither pixel change nor matching endpoints establish a performance.
- **Pending** when the evidence cannot decide. Use the actual media capabilities available. With only stills or samples, report only what they establish. Ask for the missing interval or a targeted director observation, for example “After the bell, does the reader look up before returning to the page?” With questions ruled out, carry it in B8. A clear failure elsewhere still rejects.
- **Clear this check** only with supporting observations. Recheck after edits, including trims and sound bridges. The other passes and director approval still apply.

- **Frame review by the agent (SKILL checklist step 7):** when the agent can reach the result file, has a shell with ffmpeg and can view images, it reviews every roll itself instead of handing the review on, also under "don't ask, just decide". Per roll: a contact sheet at 2 frames per second (`ffmpeg -i TK03.mp4 -vf "fps=2,scale=480:-1,tile=5x4" TK03_sheet_%02d.png`, 20 frames per sheet in reading order, 0.5 s apart, the first one at 0 s); the last frame at full size, the ENDING STATE the next take starts from (`ffmpeg -sseof -0.1 -i TK03.mp4 -update 1 TK03_last.png`); every turn, entrance or internal cut the sheet shows, at full size (`ffmpeg -ss <seconds> -i TK03.mp4 -frames:v 1 TK03_<seconds>.png`). On these frames it runs identity, continuity (every ledger row of the shot; side-bound details in each frame where visible), timing against the beat times, camera and style; audio needs listening. If listening is unavailable, pass 5 goes to the director as a question or stays `review pending (director)`. A side-bound detail in a frame where the character faces the lens is checked on a horizontally flipped copy (`ffmpeg -i TK03_6.5.png -vf hflip TK03_6.5_flip.png`): flipped, the character's own left lies on image-left as in a mirror, so "left shoulder" is looked for where it is written, with no side turned around in the head. Only for a frame with one figure squarely facing the lens; profile, three-quarter and back views and frames with several figures facing different ways are checked unflipped. The flipped copy is a review aid, never a repair (verdict order (3), `post-audio-legal.md` ch. 19). The review names the frames it rests on (`TK03: sheet frames 9–14, full frame at 6.5 s`). Commands checked on ffmpeg 9.0, 2026-12.

🟡 **Scene review, pass 2 [PP #64, #66, #67].** Before showing footage, watch the full sequence in order, including internal cuts and the final assembly after trims. Compare each shot with its B7 row field by field. Count visible background figures, check their activity, every projected fixed side, attachment, prop count and wardrobe state. Inspect all visible body sides throughout playback, stepping through ambiguous motion. A contact sheet samples motion and cannot clear unseen frames. 🟡 [PP review] Report actual coverage. Extracting frames is not viewing them. Waveforms and spectrograms cannot replace listening. If full playback is unavailable, inspect the complete ordered frame sequence for visible events and keep any unsupported motion, timing or sound claims pending. Reject even one deviation before ranking. Never deliver a known fault with a note.

For each shot, show the establishing frame beside a three-up view (previous last kept frame, current sheet, next first kept frame). At an edge label the missing side sequence start or end. Trace what remains ahead and behind. Record the six W5 checks, comparing the last and first kept frames at **each** boundary. An unrendered neighbour permits provisional source selection against the approved plan for dependent work only. Keep the sequence pending until actual joins pass. Reject known faults immediately even if another check is pending. Recheck all affected rows after repair.

🔴 **Duplicate-picture veto [PP #66, FF, provisional house ceiling].** For each visible cut export the last outgoing and first incoming frame as lossless PNGs from the same timeline before overlays, at matching full picture size and colour conversion. Exclude identical letterboxing. Compare whole pictures, never the light crops. Run:

```bash
ffmpeg -v error -xerror -i outgoing.png -i incoming.png -filter_complex "[0:v]format=gray[a];[1:v]format=gray[b];[a][b]ssim=stats_file=-" -frames:v 1 -f null -
```

Record cut ID, frame IDs, `All` and verdict. Reject **All ≥ 0.980000** as a near duplicate unless W5 records a directed exception for this cut. This conservative threshold is uncalibrated. Low texture can inflate similarity and small shifts can lower it. A lower value never clears framing, action or state. Apply the W5 visual test independently. Missing pairs, incompatible inputs, failed measurement or non-finite scores keep an otherwise viable cut pending. Never estimate a reading from prose.

🔴 **Light measurement [PP #64, #66, provisional tolerance].** Compare ambient level, colour balance and shared features visually even when averages agree. Use the same SDR conversion. With matched composition use full frames. When size or foreground coverage differs, extract a corresponding patch of the same lit subject or material under the same light in each frame, recording crop coordinates and rationale. Whole-frame averages can then only inform diagnosis. Without comparable samples keep the check pending. Save the existing adjacent join samples and this shot's first, middle and last under the names below. Include only real neighbours in the list. Run from their directory (Python 3 and ffmpeg).

```bash
python3 - <<'PYLIGHT'
import subprocess
for name in ("before", "first", "middle", "last", "after"):
    rgb = subprocess.check_output(["ffmpeg", "-v", "error", "-xerror", "-i",
        name + ".png", "-frames:v", "1", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"])
    r, g, b = (sum(rgb[i::3]) / (len(rgb) // 3) for i in range(3))
    print(name, "Y", 0.2126*r + 0.7152*g + 0.0722*b, "B", b, "R", r)
PYLIGHT
```

Record frame IDs and all sampled mean luma (Y), blue and red triples on the 0–255 scale in the review note. Compare each new frame against each join separately. Reject if any absolute difference exceeds 15 levels in any metric. At a sequence edge use only the existing neighbour. With none, judge against the approved look and mark inter-shot comparison inapplicable. Missing required frames or readings leave the check pending and block acceptance. A deliberate lighting change needs its own approved target before review.
