# Reference Locked Anime Video

## Read the reference before you write the lock

- Open every supplied character image with `muse.read` before you describe the character, and use the newest design the user chose when older designs also exist.

- Extract clear frames from a supplied clip with `muse.exec` and ffmpeg, covering the first, middle, and last seconds plus any close-up, then read those frames with `muse.read`.

- List each character item by item from what is visible, covering face and signature marks, hair, horns or head accessories with count and side, every garment and its colours, footwear, weapon shape, and each carried prop with its count, shape, colour, and where it hangs.

- Record the art style from the reference itself, covering line weight, shading, palette, and lighting, instead of naming a studio style and assuming the generator will match it. When the user names a studio, name the specific title approach they mean and describe it in those concrete terms.

- Mark any detail the frames do not show clearly as unreadable and ask for a clearer frame or the user's word on it, rather than inventing it or calling the lock exact.

- Never claim a prompt, storyboard, or result matches the reference, or that you checked it twice, unless you compared it against that item list and can name what you compared.

## Lock continuity for a continuation

- Write down the end state of the previous clip before you prompt the next one, covering where each character stands, what just happened, what the setting now looks like, and which way each character faces and moves.

- Open the continuation from that end state, with no repeated introduction, idle standing, or reset setting, unless the user asks for a restart.

- State movement direction in plain terms the generator cannot reverse, such as walking forward toward camera, and check the first generated seconds for reversed motion before you build on the clip.

- Reuse the same lock wording and the same reference images in every scene, and change only the action, camera, and dialogue between scenes.

## Get the storyboard checked before you spend quota

- Show a comic or storyboard version with the item list first when the user asks to check it, when a previous attempt drifted, or when the free quota is nearly gone.

- Wait for the user's check on that storyboard before generating, and fix the lock from their corrections instead of regenerating the same prompt and hoping.

- Give each shot one named camera angle and one main action chain, and say who hits, who blocks, and who dodges so the action stays readable.

- Put dialogue, voice, and battle or ambient sound in the prompt when the user asked for them, at a level that stays audible over the effects.

- Place the negative prompt where the chosen tool actually reads it, in its negative field when it has one and in an Avoid line when it does not, and tell the user which one you used.

- Name the wrong variants you have actually seen in the negative prompt, such as a changed prop shape or a redesigned outfit, instead of relying on generic quality words alone.

- Do not let contest judging criteria or a model feature override the shot grammar the user has settled, such as holding one wide long take for a whole fight because long takes score well. Name that tradeoff before you spend credits and let the user choose, because small distant characters with no close-up or cut read as a stage play, not a duel.

## Audit the prompt before you generate

- Check the prompt line by line against the item list before you call it final, and fix what you find instead of waiting for the user to spot the next bug.

- Lock the space in every clip, covering which side each character starts on, the distance between them, their relative scale, and the empty ground between them, because left and right alone lets characters merge, swap sides, or change size.

- Number the references exactly as the chosen tool binds uploads, clip by clip, and renumber when a character is absent from a clip so the remaining character does not inherit the wrong reference number.

- Keep a character sheet out of the start frame slot. Use a full scene image as the start frame, character images as references, and an end frame only for the clip it ends.

- Match weapon and prop orientation to the reference, such as a blade resting tip down, unless the action in that clip moves it.

- Cut only at named points. In a single-shot generation put no hard cut inside the clip and join clips in editing. In a multi-shot generation name each hard cut in the timed shot list, one shot every two to three seconds, instead of holding one wide shot for the whole fight.

- Lock each transition between clips so the last frame of one clip matches the first frame of the next in position, facing, weapon state, light direction, and background, with eyelines and the unfinished action carrying across.

## Keep the movement the user asked for

- Do not buy consistency by freezing the scene. A locked camera, standing characters, and one small gesture produce a living picture, so say that tradeoff plainly when a safe test prompt is deliberately still.

- Choreograph continuous movement beat by beat with timings when the user asks for a moving scene, covering anticipation, the strike or dodge, impact, and follow through on hair, coats, and cloaks, with held poses before and after a big action for contrast, and no idle seconds that carry neither movement nor tension.

- Write a weapon swing as a body chain, not a pose change. Feet plant, hips rotate first, shoulders follow, the weapon comes last, and hair, scarf, and coat lag behind the body, with slow anticipation, a fast swing, and a slowing follow through. Uniform spacing and pose to pose movement are the stiffness the user rejects, even when every pose is correct.

- Make a brutal fight brutal through contact and consequence, not speed alone. Each fight clip needs a hard contact that lands, someone hit or knocked back, a weapon that vibrates after contact, ground or scenery that breaks, and visible exhaustion, with a held beat after a big hit so the weight registers. Fast dodging and circling with minimal contact reads as not brutal however fast it moves.

- Test the riskiest movement first in the cheapest short clip, such as the first swing or the first hard contact, and stop and change the model or prompt there if it is stiff, instead of generating the whole scene and finding the stiffness at the end.

- Repeat that recorded style lock in every clip, including what to avoid such as painterly gradients or a 3D look, so the style does not drift between clips.

- State plainly that full movement raises drift risk and that zero risk does not exist in any video model, then lower the risk with shorter clips and the lock rather than promising a perfect shot.

## Verify the account, quota, and duration first

- Read the exact account the user named back to them and verify it on screen before any login or generation, because similar account names are easy to swap under speed.

- Check the remaining free generations, credit cost, and the tool's real duration limit on screen before you promise a length, and split the scene to that limit instead of asking one generation for more than it can make.

- Spend the last free generation only on a prompt and storyboard the user has checked, and stop at once when the user says stop or the quota runs out.

- Say plainly when a tool, plan, or upgrade will not unlock the generation the user wants, instead of letting them pay or wait on a guess.

- When the user changes the duration or prompt while a generation is already running, check whether it was already submitted and charged before you say it was updated. Report plainly that the result may still land at the old duration or prompt, and do not cancel a paid generation to chase the change without the user's word.

## Check the result against the lock

- Extract frames from the generated clip and compare face, clothing, weapon, props, graphics, and camera angle against the item list before you present it as matching.

- Report each mismatch you find in plain words, including ones the user has not spotted yet, and fix the first clip before you make the next one.

- Ask what is missing when the user says something is missing without naming it, and do not regenerate blind or guess the fix.

- Check the climax contact frames on their own before you present or submit the clip. Both weapons or the attack and the block must be visible, the contact point inside the frame, and the clash readable before any freeze or cut to black. Report an unclear clash yourself instead of leaving the user to spot it.

- Watch your own edit before you send it, frame by frame from the opening through every splice, and extract frames at each join to confirm the shot you spliced in is the shot you meant. Theory and a correct plan do not substitute for looking at the edited result, and an unchecked opening fix is how a wrong first shot reaches the user.

- Fix only what the user asked you to fix. When the user notes a flaw without asking for a repair, name the repair you would make and let them choose, and stop at once when they say stop instead of sending another version.

## Report blocks, partial results, and deliver an openable file

- Treat one region or availability refusal as one refusal, not proof of a permanent block, and retry only as often as the user asks or agreed. Report intermittent availability as intermittent when successes and refusals alternate.

- Label a stitched draft with missing clips as partial, name the missing clips, and never present it as the full episode the user asked for.

- Copy the deliverable into `~/workspace/your_files/` before you attach it, because an attachment pointing at a project folder may not open in chat.

- Send a compressed copy first when the file is large, keep the full size version and per clip copies ready as fallback, and check the attached path exists before you say the video is sent.

## Shoot it like anime, not a stage play

- This skill is for every anime video project, not one named project. Fill the character, world, and story lock from each new project's chosen references.

- Open establishing first and action later, so the viewer knows the space, the distance, and the threat before anyone fights. Bring the camera closer as tension rises, through approach and face-off to dialogue close-ups, then action.

- Frame with depth. Put a blurred shoulder, boot, or weapon huge in the foreground and the subject sharp behind it, and keep background and characters in the same flat cel shading and limited palette, because a detailed painterly background behind flat characters is the fastest AI slop tell.

- Keep the camera locked in most shots and let the characters, magic, and light move. When a shot does move, name one camera move for that shot, never a dynamic camera, and never stack moves.

- Stage every entrance. A sound, a shadow, or stopped leaves first, then one locked-design character enters from a frame edge. Never spawn a blurry crowd mid-frame.

- Prompt expression as a system of eyebrows, eyelids, pupils, cheeks, and mouth together, not one emotion word, and build an expression sheet from the locked face before the storyboard when dialogue matters.

- Name the spacing of each action, ease-in for acceleration and falls, ease-out for arrivals, ease-in-out for takes, with an anticipation beat before a strike and follow-through after it. Uniform smooth movement reads robotic.

- Write each effect as one sentence of ordered events, what moves, in what order, how it ends, and end the shot at the effect peak. A katana slash is one thin white steel arc, never an energy beam, and speed lines stay at the frame edges.

- Add impact frames, hitstop, and speed-line inserts in the edit, frame-exact, rather than asking the model to draw them, and never let a story beat depend on a smear the model may not draw.

- Spot sound to the locked cut, whoosh before contact, transient on the contact frame, dialogue winning the mix with effects ducked under every line.

- Full study detail, sources, timing and spacing, match cuts, cel background work, and Kling and Seedance prompt rules live in the study notes listed at the end of this file. Open them before a fight scene, a new tool, or a weekly study session.

## Package and merge skills without clashes

- When the user asks for a skill to run on another or a new agent, deliver a complete beginner proof package that stands alone without this conversation, and attach the actual file in the same message so the user never has to ask where it is.

- Run and audit your own script skill before you deliver it, including a self test and broken inputs that must fail with clear messages, and fix what the audit finds instead of letting the other agent find it.

- Read the actual files before you merge two skills or claim they do not clash, name the points that could conflict and which rule wins, and keep the precedence that the user's latest instruction and the approved storyboard outrank any skill. A character sheet as reference and a scene image as start frame are different slots, not a clash.

## Available connectors

- Use `muse.connector_search` to find other connectors and `muse.skill_search` to find related skills.

- If nothing here fits, look on the web for a maintained API or MCP server and set it up with [Custom Connectors and MCPs](/opt/muse/skills/custom-connector-setup/SKILL.md), or build a custom connector.

## Alternatives for better results

- Crop a clean close-up of each face and signature prop from the reference and pass those crops with the full-body image, so small details survive generation.

- Keep a dated folder per project with the chosen references, the item list, each prompt version, and the result frames, so a later scene locks to the same source instead of to memory.

## Detail files

- `~/workspace/custom-skills/reference_locked_anime_video/study-notes.md` holds the dated study detail behind the shot grammar, covering cinematography from a supplied reference clip, anti-slop fixes, timing and spacing, expression, anticipation and camera moves, Kling 4.5 rules as studied 20 December 2026, cel background and match cut and sound, and fight presentation and effect prompts. Open it with `muse.read` when planning a fight, choosing a tool, or adding a study session.

- `~/workspace/custom-skills/reference_locked_anime_video/skill-video-anime-umum.js` is the general JavaScript form of this skill, a project template plus style, laws, shot formula, transition, audio, and quality gates for all anime projects. Open it with `muse.read` when the user asks for the skill in JavaScript form or a new project is being set up from the template.

- `~/workspace/custom-skills/reference_locked_anime_video/skill-video-anime.js` is the same form filled in for one project, Shan vs Aries, including its character counts and assertions. Open it with `muse.read` only for that project, never as the lock for another one.

- `~/workspace/custom-skills/reference_locked_anime_video/prompt-v2-anti-slop-samurai-master.js` is a worked anti-slop prompt for the samurai and master project, listing the draft faults it fixes. Open it with `muse.read` when revising that project or as a worked example of the anti-slop fixes.
