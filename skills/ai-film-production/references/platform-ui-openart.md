# OpenArt — detail for platform-ui-workflows.md §4

Open for an OpenArt run: navigation and persistent assets, Create Image/Video forms, Smart Shot, Director, Character/World/Brand, model list and dead routes. § numbers/keys are `platform-ui-workflows.md`'s; read its §0 first. Dates are check dates, not today's.

## 4. OpenArt — shot tools, persistent assets, Smart Shot, and Director

> **Version scope:** `OA-WEB@2026-09-04`. Values labelled “current default display” are observations of the linked **unversioned form and selected model/mode** on the snapshot date, not durable OpenArt defaults. `OA-MCP@2026-09-04` is a separate scope. `OA-WEB@2026-12-09` is a logged-out read and applies only to the passages that cite it.

### Current suite navigation and persistent assets

The current suite’s left navigation is useful evidence of the product’s information architecture:

- **Chat:** Agent Ori (quick requests) and Director (large projects).
- **Tools:** Video, Image, World, Character, Audio.
- **Assets:** Director Projects, Character & World, Brand Kit, Media.
- **Inspire** plus pinned/all tools.

This matters: OpenArt has a real reusable asset layer. For recurring people, locations, product identity, logo/colours, use saved Character/World/Brand Kit/Media assets and attach/tag them in the actual creation surface. Do not rely on prompt wording alone for continuity. [Current Video suite shell](https://openart.ai/suite/video) · [current Character shell](https://openart.ai/suite/character) · [current World shell](https://openart.ai/suite/world)

### Create Image: current user workflow

1. From Home choose **Create → Create Image**.
2. Select a prompt-only model when text is sufficient; select a reference-capable model when a face/product/pose/style image must guide the output. The picker can filter by capability (e.g. reference or 4K), but availability is dynamic.
3. Write a visually specific prompt. OpenArt’s current starter structure is: **shot type → subject and its attributes → environment and lighting → style**.
4. Set model-exposed resolution, quality, aspect ratio, and quantity. Quality/resolution options vary by model; do not promise them merely because another model supports them.
5. Click **Create**, review the result grid, then download, **Send to Edit Image**, or **Send to Video**. **Image Variations** is a separate tool.
6. Supporting prompt actions: **Prompt from Image** converts an uploaded image into editable text only; it does not turn that source into a visual reference. **Enhance Prompt** revises the text and must be reviewed; Clear Prompt starts over.

[Official current image guide](https://openart.ai/blog/how-to-generate-an-ai-image/)

### Video: direct shot-level routes

The current **Video** tool hub exposes these routes:

- Frame to Video; Text to Video; Smart Shot; Edit Video; Dub Video; Replace Background; Relight Video; VFX; Motion Sync; Lip-Sync; Upscale Video; Replace Character; Extend Video; Add Sound Effect; Restyle Video.

This is a menu of distinct tool modes, not a claim that one generic prompt screen has all controls at once. [Current Video tool hub](https://openart.ai/suite/video)

#### Current Create Video form

The current unauthenticated surface documents the following initial form state; subscription/model selection can alter it:

| Form area | What the user can select/add |
|---|---|
| Mode | **Start/End Frame** or **Text with Reference** |
| Model | Current default display: **Seedance 2.5**; change only through the active model selector |
| Prompt | “Describe your video” |
| Inputs | Upload Media; saved Characters; visual references (JPEG/PNG/WEBP; current hint says 30MB max and 300–6000px per side) |
| References | Current default Seedance view displays **0/50** |
| Controls | Camera; **Auto Polish** prompt; Audio toggle |
| Output | Aspect ratio, resolution, duration, and quantity; current default display is 16:9 / 480p / 5s and 1 of 8 |

This is the exact point at which an agent should say “check the output row after choosing your model,” rather than quoting a platform-wide max. [Current Create Video form](https://openart.ai/suite/create-video)

🟡 Logged-out read, `OA-WEB@2026-12-09` [P79]: the same URL redirected to the Seedance 2.0 page and showed "Model Seedance 2.0", references **0/15** (the 2.0 form's count, not the 2.5 form's 0/50), output 16:9 / 720p / 5 s, Audio On, Camera "Auto Polish". This does not overturn the table above: the signed-in default and the Seedance 2.5 form may differ, so read the signed-in form before quoting a default or a reference count.

🟡 Credit orders of magnitude on OpenArt, Aug 2026 [P56] — dated, read the live estimate: Seedance 2.0 ≈3,000 credits per 15 s at 1080p, ≈6,000 at 4K · Seedance 2.5 ≈1,955 per 15 s and ≈3,905 per 30 s at 720p (1080p not in the Aug 2026 test — read the live estimate) · MiniMax H3 ≈1,350 per 15 s at 2K · Flux 3 Video ≈4,000 per 20 s at 1080p. The same test dates the picker (Flux 3 Video, MiniMax H3 and both Seedance versions selectable in Aug 2026).

Use **Frame to Video** where a supplied still/approved opening image should determine the first frame; use **Text to Video** when there is no image anchor; use the Start/End option only when that option is visible for the selected model. Add a saved Character and separate visual references when identity/appearance must persist. Use Audio only after confirming it is on and supported by the chosen model.

#### Smart Shot, direct video edit, and extensions

- **Smart Shot** is OpenArt’s structured multi-angle/storyboard route. The current screen asks for a scene description, supports character/object and environment references (the visible state shows up to three), previews a **Shot Plan**, and shows an output configuration; its current default display is 16:9 / 480p / Pro / 20s. Treat its exact length/resolution/reference allowance as active-UI/model dependent. [Current Smart Shot form](https://openart.ai/suite/smart-shot)
- **Edit Video** accepts a selected/uploaded source and a text edit description. The current form’s default model is Gemini Omni Flash and its visible input constraint is MP4/MOV, up to 100MB, 1–10s, 720–2160px. The source needs to meet those constraints before the agent proposes an in-platform edit. [Current Edit Video form](https://openart.ai/suite/modify-video)
- Use the dedicated **Extend Video** tool for continuation, not an unsupported request to make a single generator run indefinitely. OpenArt’s public current page describes extensions of up to 10 seconds at a time; verify in the chosen model/tool before running. [Video feature guide](https://openart.ai/ai-video-generator/) 🟡 [P51, 2026-09-07]: All tools → Extend video with Seedance 2.5 selected → upload the clip → describe what happens next — worked on 480p animation clips; Upscale video (1080p / 2K / 4K) sits in the same tools tab and upscaled 480p animation cleanly. 🟡 [P52, 2026-08-06]: audio files attached directly "sometimes confuse" a run — the practitioner attaches voice references as black-screen MP4 video references addressed as `video 1` (post-audio-legal ch. 18); recheck against the current 50-slot Seedance 2.5 pool, which includes audio slots.
- For a local transformation, pick the dedicated mode—VFX, Relight, Replace Background/Character, Restyle, Dub, Lip-Sync, Motion Sync, Upscale, or Add Sound Effect—rather than asking a fresh T2V run to preserve a source video.

### Director: conversation-driven multi-scene production

**OpenArt Director** is distinct from Text/Frame-to-Video. It is a chat-led production route for a concept that should become a multi-scene cut.

1. Start in **Director** and describe the idea. Add an image, scene/person reference, soundtrack, voice, or video if useful; tag a saved Character or World where applicable.
2. Answer the resolution, aspect ratio, and tone questions or let Director choose the initial settings.
3. Review the generated storyboard scene-by-scene before accepting the work.
4. Give conversational changes. The official description says Director should redo the frame/scene requested rather than the entire work.
5. Retain the project in **Director Projects** and use its assets in later revisions.

🟡 [P51]: Agent Ori / Director also serve as the style reverse-engineering LLM of style-control §7 — upload your own drawing, ask for "a detailed master style prompt that recreates exactly this style", reuse the block across image and video runs. OpenArt markets Director as capable of coherent videos up to five minutes and edit-by-chat without a timeline. Treat that as a product capability claim—not a guarantee of perfect continuity, a substitute for reviewing the storyboard, or evidence of a frame-accurate conventional timeline. For precision cuts/finishing, the user may still choose individual tools or a conventional editor. [Director guide](https://openart.ai/blog/how-to-use-openart-director/)

### Characters, Worlds, and Brand continuity

| Asset type | Actual current route | What it gives the user | What it does **not** prove |
|---|---|---|---|
| **Character** | Tools → Character; current quick starts include Create Character, Character Image, Character Video, Talking Video, Motion Sync | A saved character library to attach in new visual/video generations. Character Builder also documents Look Vibe, Gender, Ethnicity, Age; Image-to-Character; and Text-to-Character. | Perfect identity or a particular non-human/anime style. The launch material initially limited Character Builder to photorealistic human characters; recheck current type choices. |
| **World** | Tools → World; quick starts include Create World, 3D World Cam, Cast in Scene | Persistent navigable environment from text/image, camera navigation, then a captured 2D image that can become a video keyframe or be edited. | A downloadable mesh/Gaussian-splat/Unreal/Blender asset. The launch source marks those exports as future work. |
| **Brand Kit** | Assets → Brand Kit | Saved recurring brand/logo/colour/style context in the suite. | That every chosen third-party model will obey logos, exact text, or brand identity without review. |

[Character Builder announcement](https://openart.ai/blog/character-builder-pr/) · [Worlds announcement](https://openart.ai/blog/openart-worlds-press-release/)

### OpenArt’s current platform-level model and workflow facts

- The platform currently lists a dynamic aggregation of leading video/image models (marketing page re-read 2026-09-04): video picker Seedance 2.5, Seedance 2.0, Happy Horse, Kling 3.0, Wan 2.7, Veo 3.1; model library additionally Sora 2, SwitchX, LTX-2.3, PixVerse, Gemini Omni Flash, plus a separate **WAN 3.0** model page, so both WAN 2.7 and WAN 3.0 labels exist (read the live picker); image models GPT Image 2, Grok Imagine, Qwen Image 3, Nano Banana 2, Seedream 5.0 Pro. Clip length: usually ≤15 s, 20 s on LTX 2.3, 30 s on Seedance 2.5 only; resolution up to 4K on many models, 1080p default. The presence of a name in the library does not make all of its modes/settings available in every tool. **Dead or dying routes in that list** (whether OpenArt still lists them was not re-checked): **Sora 2** is discontinued (app 2026-04-26, API 2026-09-24, no successor) 🟢 [OAI-off]; OpenAI shuts `gpt-image-2` down on 2027-02-10 [OAI-off]. Never route to Sora 2, and plan no asset on `gpt-image-2` that must be re-rendered after its shutdown. LTX-2.3 is no longer the newest LTX line: LTX-2.5 (open weights, 2026-08-11) followed it, and most 2.3 LoRAs run on it (renderability §6); read which one the picker offers. **Added since:** model pages for **Kling 4.0** (suite slug `kling-4-omni`) and **HappyWan** (`OA-WEB@2026-12-09`, 🟡 logged out). Model pages for **Seedance 2.6** and **Seedance 2.6 Flash** beside 2.5, 2.5 Flash and 2.5 Draft (`OA-WEB@2026-12-20`, model list only; limits and credits not read).
- The former **OpenArt Workflows** (ComfyUI community workflow area) was sunset on **18 January 2026**. Do not recommend creating or editing an OpenArt Workflow as a current production route; use the suite’s current Tools, Director, or external ComfyUI instead. [Sunset notice](https://openart.ai/workflows/home)
- Commercial rights and premium models/longer/higher-quality renders are plan dependent. Read the active plan/terms; current public material says commercial rights apply on Advanced and above, but this is a purchase/legal check, not a creative inference. [Video FAQ](https://openart.ai/ai-video-generator/)

### OpenArt learning sources

- [OpenArt Tutorials](https://openart.ai/tutorials) — official video tutorials; dates/screens must still be cross-checked with the active product form.
- [Create Image guide, 27 Aug 2026](https://openart.ai/blog/how-to-generate-an-ai-image/)
- [Video tool hub](https://openart.ai/suite/video) and [Director guide](https://openart.ai/blog/how-to-use-openart-director/)
- [OpenArt updates](https://openart.ai/blog/category/updates/) — use this to detect shipped/replaced products.

Detail index (every detail file, what it holds, when to open it): `platform-ui-workflows.md`, Detail Files — open with `muse.read`.
