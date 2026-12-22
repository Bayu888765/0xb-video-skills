# Runway surfaces, Tool Mode, Apps, Edit Studio, Agent, Workflows — detail for platform-ui-workflows.md §3

Open for any Runway run: surface selection, Gen-4 Image / Gen-4.5 controls, Apps list, Aleph 2.0 Edit Studio, third-party models and finishing tools. § numbers/keys are `platform-ui-workflows.md`'s; read its §0 first. Dates are check dates, not today's.

## 3. Runway — Tool Mode, Apps, Agent, Workflows, and timeline assembly

> **Version scope:** `RW-WEB@2026-09-04`. The named model/tool is part of the version record: e.g. a Gen-4.5 fact means `RW-WEB@2026-09-04 / Gen-4.5 / stated mode`, not all Runway video models. `RW-MCP@2026-09-04` is separate. Third-party models and finishing tools: `RW-WEB@2026-12-09` (changelog read; the domain is now runway.com, help articles still on help.runwayml.com).

### Surface selection: the first decision

Runway deliberately offers several overlapping ways to create. The user’s goal determines the correct one.

| Surface | Use when | What an agent must not assume |
|---|---|---|
| **Tool Mode** | A single image/video generation or a named model’s direct settings | That an App’s convenience control will appear here. |
| **Apps** | A known operation such as keyframes, character swap, product video, relight, remove, or upscale | That Runway's first-party Apps are API-accessible — they are not; only a Workflow published as a custom App/endpoint is (see 'Agent and Workflows'). |
| **Agent** | A conversational multi-asset/multi-shot task, planning, scripts, moodboards, an assembled cut, or a guided iteration | That it should act without an outline/review. The user should review its plan before credit-spending. |
| **Workflows** | A reusable, explicit node graph/automation, including custom Apps | That it is an ordinary NLE timeline. It is a graph of model/utility nodes. |
| **Timeline Studio** | Trimming and arranging clips into a shorter cut | That it replaces an advanced local editor for a feature/complex finishing job. |

Tools, Apps, and Agent automatically create a **Session**, which organizes the outputs generated there. Assets can be reused from the Runway library. [Getting started with generative video](https://help.runwayml.com/hc/en-us/articles/37425232841875-Getting-Started-with-Generative-Video) · [long-form workflow](https://help.runwayml.com/hc/en-us/articles/26871350018835-How-to-create-longer-videos-and-films)

### Tool Mode: current base image and video paths

#### Gen-4 Image

Open **Generate Image** from the Dashboard, then choose Gen-4/Gen-4 Turbo Image from the Runway group in the lower-left model selector. Current Gen-4 Image controls are:

- Prompt (text; up to 1,000 characters) and optional image reference; **Describe Image** can make an editable prompt from an upload.
- Aspect ratio: 16:9, 9:16, 1:1, 4:3, 3:4, or 21:9.
- Quantity: 1 or 4 images.
- Advanced: 720p/1080p, Aesthetic Range 0–5, random or fixed seed.
- After generation: **Use** sends the image to generative video; **Vary** starts a new set based on one output.

For persistent/reusable image references, turn on References, upload or pick an Asset, and tag it with a name. A single generation supports up to **three** References. Reference image quality, neutral expression/light, and separate character/environment iteration paths matter more than repeating prose. [Gen-4 Image manual](https://help.runwayml.com/hc/en-us/articles/37053594806419-Creating-with-Gen-4-Image) · [References manual](https://help.runwayml.com/hc/en-us/articles/40042718905875-Creating-with-Gen-4-Image-References)

#### Gen-4.5 video

In Tool Mode with **Video** selected, select **Gen-4.5** in the model picker. The current guide confirms Text-to-Video and Image-to-Video only; it says additional input support is coming, so do not offer unsupported reference/keyframe/audio modes as Gen-4.5 features.

| Setting | Current verified value |
|---|---|
| Inputs | Text for T2V; text + one image for I2V |
| Duration | 2–10 seconds |
| Aspect ratios | 16:9, 9:16, 1:1, 4:3, 3:4, 21:9 |
| Output | 720p |
| Frame rate | 24 or 25 fps, in Advanced settings |
| Price | 12 credits per second |
| Iteration | Generate; then favorite, upscale, download, or **Use** the result |

For I2V, the image supplies composition, subject, lighting, and style; prompt primarily for motion/camera/temporal change. Check the image for implied motion that contradicts the requested movement. For T2V, describe both visual content and motion. Runway's own pattern is 'The camera [motion] as the subject [action]' — write the camera half only when the move is deliberately steered (SKILL division of labour); otherwise the subject half alone. [Gen-4.5 creation guide](https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5) · [I2V prompting guide](https://help.runwayml.com/hc/en-us/articles/48324313115155-Image-to-Video-Prompting-Guide)

#### Export choice

On eligible plans, Gen-4.5 Tool Mode and Aleph 2.0 Edit Studio can choose **MP4**, **ProRes** (six listed profiles), or a **PNG sequence** at generation time. ProRes/PNG adds 5 credits per second to the base generation cost. Check the plan and the current dialog; it is not a universal free download option. [Export guide](https://help.runwayml.com/hc/en-us/articles/54396547993491-Exporting-Videos-in-ProRes-and-PNG-Sequence-Formats)

### Apps: current named operations

Open **Apps** in the left sidebar, search or browse, then select an App. Apps are the right answer when a user asks for one of their clearly scoped operations. Input type and credit cost are shown inside the active App; some may support Explore Mode and others require Credits Mode. The iOS app does not currently expose Apps (a mobile browser can). [Apps manual](https://help.runwayml.com/hc/en-us/articles/45570040112531-Creating-with-Apps)

**Video Apps (current list):**

- Performance Capture with **Act-Two**; Animate with Keyframes; Backdrop; Character Swap; Color Grade; Image to Dialogue; Edit Studio; Lighting; Motion Sketch; Multi-Shot; Product Shot Video Builder; References; Remove; Stitch Video; Stylize Video; Time of Day; Upscale; Weather.

**Image Apps (current list):**

- Ad Concepter; Ad Localization; Character Renderer; Cinematic Brainstorm; Create Ad; Expand Image; Mockup; Panel Upscaler; Product Reshoot; Runway Look; Scene Builder; Slide Maker; Story Panels; Stylize Image; Upscale Image; Vary Image; Vary Ad.

**Audio Apps (current list):**

- Stylize Audio; SFX.

Important concrete App routes:

| Request | Current Runway route | Verified constraints / behavior |
|---|---|---|
| Transfer an actor’s performance to an image/video character | **Apps → Performance Capture with Act-Two** | Needs a driving performance video plus character image/video; up to 30 seconds at 24fps. Gesture control applies to character-image input, not character-video input. |
| Transition from a supplied first to end frame | **Apps → Animate with Keyframes** | Use this rather than claiming Gen-4.5 has keyframe input. |
| Prompted transformation of a supplied clip | **Apps → Edit Studio** (Aleph 2.0) | Current mode is Single edit; choose a keyframe, write a precise change, optionally limit a frame range, then generate across the footage. |
| Combine clips | **Apps → Stitch Video** or **Timeline Studio** | Stitch can combine files up to 60 minutes; selection/order is still the user’s editorial decision. |
| One prompted multi-cut asset | **Apps → Multi-Shot** | Official current app list says up to five shots from one text prompt. |
| Video 4K enhancement | **Apps → Upscale** | App listing says upload a video up to 40 seconds for 4K output. |

For Act-Two, use well-lit single-subject source media, typically waist-up or closer, with clear facial features and no interrupting cuts. An image target can receive environmental/gesture motion; a video target preserves its existing scene/camera motion and has no gesture control. [Act-Two manual](https://help.runwayml.com/hc/en-us/articles/42311337895827-Performance-Capture-with-Act-Two)

### Edit Studio / Aleph 2.0: an actual repair route

Open **Apps → Video → Edit Studio**, or search it. Upload/select a Runway asset or drag/drop a video. Current accepted source conditions are conventional aspect ratio, over 2 seconds and under 30 seconds (longer files are trimmed), 480p–1080p, 24–30fps, and no more than 10 cuts/shot changes. An unsupported source should be conformed/split externally before promising an in-platform edit.

Current **Single edit** procedure:

1. Select a keyframe that shows the thing to alter clearly (wide for an environment; close for e.g. eye colour).
2. Use a short, specific change prompt: action verb + desired transformation, e.g. “change the outfit and bag to soft yellow.”
3. Optionally work on a frame range; only the chosen time range spends Aleph generation credits.
4. The keyframe is rendered with an image model, then Aleph applies that appearance through the clip. Review the propagation before accepting it.

Supported creative intents documented by Runway: VFX, relight, background/product/object/wardrobe swap, restyle, and weather/season transformation. **Multi-edit and Expand are marked “coming soon” in the current manual**; do not offer them as an available Edit Studio mode. [Edit Studio manual](https://help.runwayml.com/hc/en-us/articles/51683104370451-Creating-with-Edit-Studio) · [Aleph 2.0 prompting](https://help.runwayml.com/hc/en-us/articles/52150503729171-Aleph-2-0-Prompting-Guide)

### Agent and Workflows

**Runway Agent** is a conversational creative partner. It can plan and generate images, single/multi-shot video, audio/music/voiceover, create storyboards/reference sheets/character sheets, edit images/video, and build/render a timeline. It selects a model automatically (including Gen-4.5 and supported third-party models), but the user may ask for a model. In a sensible workflow the user supplies a brief/assets, reviews Agent’s outline/intent, then asks it to generate or revise the specific scene. A slash command can invoke an Agent Skill such as an ad campaign or mood board. [Agent guide](https://help.runwayml.com/hc/en-us/articles/51601639579667-Creating-with-Runway-Agent)

**Workflows** are node graphs. Create one from **Workflows → + New Workflow**, add input/model/utility nodes, connect compatible ports, use **Run** on one node for isolated testing or **Run All** for the graph, and inspect/cancel parallel runs in Active Runs. Workflows can later be published as custom Apps/endpoints. The canonical stills-first graph is Text → Gen-4 Image → Gen-4 Video, with separate text nodes for still and motion prompting. [First Workflow tutorial](https://help.runwayml.com/hc/en-us/articles/45769159004691-Building-your-first-Workflows)

### Third-party models and finishing tools (`RW-WEB@2026-12-09`)

🟢 [R-off] Runway released no new first-party video model since Gen-4.5 (help page unchanged); it now hosts third-party models next to it, so a Runway run names the selected model and mode like any other surface, and the Gen-4.5 table above never applies to them. Changelog dates:

- **Seedance 2.5:** MCP 2026-08-11, 1080p on all surfaces 2026-08-15; **Draft mode** in Agent 2026-10-02 and in Workflows 2026-11-05 (480p drafts, enhance the favourite to 1080p or 4K; drafts and enhanced versions stay grouped); **Seedance 2.5 Flash** 2026-11-12 (480p/720p, up to 10 image, 5 video and 5 audio references, edit and extend).
- **Seedance 2.6** (`RW-WEB@2026-12-20`, [product page](https://runway.com/product/seedance-2.6), read 2026-12-20; no changelog date read): 4–30 s with sound at 720p, 1080p or 4K, ratios 21:9 to 9:16, prompt, first frame, first and last frame, or image, video and audio references ("Video references can add up to 30 seconds in total, and so can audio references"), edit and extend; also on the Runway API through Runway Dev; "Both are available on Runway" (2.5 stays). Per-modality counts, credits, a 2.6 Draft mode and MCP exposure were not on the page: read the live form.
- **Others:** MiniMax Hailuo 3.0 on Runway Dev (API) 2026-08-05; Grok Imagine 1.5 (MCP) 2026-08-13; Wan 3.0 in Tool Mode and Workflows 2026-08-24 (480p/720p/1080p, image, video and audio references); Kling on the MCP 2026-09-18 (names in the MCP table in `platform-ui-routes.md`); Gemini Omni 1.2 Flash (MCP) 2026-11-10; HappyWan and HappyWan Prime on all plans 2026-12-07 (20 credits/s at 1080p per the Runway Dev page). A Kling 4.0 product page exists (runway.com/product/models/kling-4.0); 🟡 its release date is not in the changelog.
- **Model Router** (Runway Dev API, 2026-07-21): the API picks the model per request; its routing history (Activity tab of the dev portal, or the API) shows which model ran. Write the routed model into the receipt, never "Model Router".
- **Finishing:** Runway Ruby converts SDR video (any model's or your own) to HDR (2026-08-20; its own Tool Mode model 2026-08-31; HDR10, HLG or HDR ProRes through the MCP 2026-08-28; Max+ plans); Enhance Frame Rate (2026-09-17, Max+); LTX Alphagen returns a matte with a separate alpha channel and ProRes output (2026-11-13).
- **Host integrations:** panels inside Premiere Pro and After Effects (2026-09-08) and DaVinci Resolve (2026-09-23) generate, restyle with Aleph 2 and place results on the timeline with the user's plan and credits.
- **3D references:** bring or generate (Tripo) a 3D model in Tool Mode and turn it to any angle as a reference; the 3D Turnaround node in Workflows renders a set of 2D views (2026-10-28, Pro+).

### Long-form rule and historical traps

- Runway’s own current film guide treats generative clips as short building blocks, typically 5–10-second storyboard shots. Make character and environment plates first; use references to carry them through shots; assemble with Timeline Studio for short pieces or a full editor for complex/long finishing. [Long-form guide](https://help.runwayml.com/hc/en-us/articles/26871350018835-How-to-create-longer-videos-and-films)
- **Gen-3 Alpha and Gen-3 Alpha Turbo were retired in July 2026.** Never give a new user a Gen-3, Act-One, old Video-to-Video, or Gen-3 keyframe workflow. The current replacement routes are Gen-4.5 for T2V/I2V, Animate with Keyframes for keyframes, and Aleph 2.0 Edit Studio for video transformation. [Runway retirement notice](https://help.runwayml.com/hc/en-us/articles/33350169138323-Creating-with-Video-to-Video-on-Gen-3-Alpha-and-Turbo)

### Runway learning sources

- [Help Centre: current product sections](https://help.runwayml.com/hc/en-us/categories/1500001930562-Video-Editing)
- [Prompting guides and current model manuals](https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5)
- [Runway Academy](https://academy.runwayml.com/) — current short video lessons, including [Agent 2.0](https://academy.runwayml.com/tutorial/agent-2).
- [Apps reference](https://help.runwayml.com/hc/en-us/articles/45570040112531-Creating-with-Apps) — recheck this list before routing to an App.

Detail index (every detail file, what it holds, when to open it): `platform-ui-workflows.md`, Detail Files — open with `muse.read`.
