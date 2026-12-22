# Google, Kling and ByteDance first-party surfaces — detail for platform-ui-workflows.md §5b/§5c/§5d

Open when a run touches Flow/Gemini/Enterprise Veo, Kling's own web app or API, or Dreamina/BytePlus ModelArk Seedance. § numbers/keys are `platform-ui-workflows.md`'s; read its §0 first. Dates are check dates, not today's.

## 5b. Google: Flow, Gemini app, Gemini API and Gemini Enterprise Agent Platform

> **Version scope:** `FLOW-WEB@2026-12-09`, `GEMINI-APP@2026-12-09`, `GEMINI-API@2026-12-09`, `GEAP@2026-12-09` (ledger). Model capabilities and prompt syntax: platforms-models.md (Veo 3.1 and Omni profiles) and video-prompting ch. 12g; this section only says where each Google video model runs.

🟢 [G-off] Google's current video model is **Gemini Omni Flash 1.2** (2026-11-05). Veo has left most Google surfaces; there is no Veo 4 (the DeepMind model page still shows Veo 3.1). Genie 4 (`genie-4`, 2026-11-19) is an interactive world model, not a shot generator.

| Surface | Video models on 2026-12-09 | Route facts |
|---|---|---|
| **Flow** (web) | Omni Flash 1.2 and **Veo 3.1 Lite** only. Veo 3.1 Fast, Veo 3.1 Quality and Omni Flash 1.1 left Flow on 2026-12-05 (🟡 date from secondary reports quoting the earlier help page [P80]; the current menu is 🟢); Veo Extend in Flow ended 2026-11-05. | Modes, edit, credits and regions: below. |
| **Gemini app** | Omni 1.2 Flash: 3–10 s clips, up to 15 s on AI Ultra; up to 5 images + 1 video as input; multi-turn edits, extend by another 10 s, avatars (`@username`), GIFs. | Uploading a video for edits or avatars is not available in the EEA, Switzerland, the UK and some US states. |
| **Gemini API / AI Studio** | `gemini-omni-1.2-flash` (GA). `gemini-omni-1.1-flash` requests route to 1.2 since 2026-12-03; `gemini-omni-flash-preview` shut down 2026-10-22. **No Veo:** `veo-3.1-generate-preview`, `veo-3.1-fast-generate-preview` and `veo-3.1-lite-generate-preview` shut down 2026-10-22 (named replacement `gemini-omni-1.2-flash`); Veo 3.0 and 2.0 shut down 2026-06-30. | $0.07/s at 720p per the launch post. Editing and extending uploaded videos are not available in EEA/CH/UK. |
| **Gemini Enterprise Agent Platform** (the former Vertex AI) | The only Google surface with GA Veo: `veo-3.1-generate-001` and `veo-3.1-fast-generate-001` (GA since 2025-11-17, retirement "May 4, 2027 or later"), `veo-3.1-lite-generate-001` (Preview, no reference images); Omni 1.2 as well. | Provisioned Throughput or fixed quota only, "Pay-as-you-go: Not supported"; us-central1; English prompts. Veo: 4/6/8 s, reference-image-to-video 8 s only, 4K on the standard model only (Fast and Lite ≤1080p), Extend (preview) adds 7 s to a 1–30-s 24-fps MP4, up to 37 s in all. Omni Extend here adds 3–10 s onto up to the last 30 s of input, up to 40 s in all. |
| **Third-party hosts** | Veo 3.1 stays reachable on hosts: fal (13 variants, §2); Runway (§3; MCP row in `platform-ui-routes.md`). Omni Flash 1.2 on fal, Runway MCP and Higgsfield (§1); Adobe Firefly hosts Omni (Adobe MAX 2026-11-10 [P71]). | Record the host's model ID and mode; the host's limits, not Google's, apply. |

Routing consequence: without an Enterprise quota, Veo 3.1 runs only on a host (fal, Runway) or, as Veo 3.1 Lite, in Flow; a project planned on Veo 3.1 keeps its model there, any other Google route is Omni Flash 1.2.

### Flow (web): modes, edit, credits, regions

🟢 [G-off, `FLOW-WEB@2026-12-09`]

- **Omni 1.2 without a plan:** Text to Video, Frames to Video (web only), Ingredients and V2V edit, all 3–10 s. **With Plus, Pro or Ultra:** 3–15 s; Omni Extend adds 3–10 s with up to 3 image references (web only); upscale from 360p to 1080p (4K on Ultra); custom voices.
- **Veo 3.1 Lite in Flow:** 720p, 4/6/8 s, first frame or first + last frame, Ingredients 8 s only; no edit, no extend.
- **V2V edit:** upload up to 60 s / 1 GB and trim to at most 30 s; edit a segment of at most 10 s (15 s on a plan); up to 3 conversational turns; a Flow Agent toggle; **Scenebuilder** arranges, trims and downloads; "Save frame as ingredient" turns a frame into a reference.
- **Credits (pricing that changes the workflow):** 50 free per day; monthly add-ons Plus +200, Pro +1,000, Ultra +10,000 (the $100 tier) or +25,000 (the $200 tier). Omni costs 1 credit/s at 360p and 3 credits/s at 720p, and seconds 11–15 cost double; Veo 3.1 Lite costs 10 credits per clip (5 on Ultra). Omni drafts at 360p cost a third of 720p per second; upscaling the kept take needs a plan (read the live estimate). Without a subscription, video generation may be unavailable at peak demand, roughly 14:00–17:00 UTC; check availability before scheduling a run.
- **Regions:** Flow itself is available in Germany (the EEA country checked); editing uploaded videos and Avatars are not available in the EEA, Switzerland and the UK; editing or generating speech in uploaded videos is blocked everywhere; prominent people cannot be generated. From the EEA, CH or the UK, a generative re-render of the user's own footage therefore cannot run in Flow or the Gemini app: route it to Higgsfield Editing Room (§1), Runway Edit Studio (§3) or another V2V surface.

[Flow models](https://support.google.com/flow/answer/16352836) · [credits](https://support.google.com/flow/answer/16526234) · [edit](https://support.google.com/flow/answer/16935718) · [regions](https://support.google.com/flow/answer/16353544)

---

## 5c. Kling: own web app and API

> **Version scope:** `KLING-WEB@2026-12-09`, `KLING-API@2026-12-09` (ledger). Model profile and prompt syntax: platforms-models ch. 21 and video-prompting ch. 12g; this section is the surface only.

🟢 [K-off]

- **Line-up:** Kling 4.0 (early access 2026-09-28, GA 2026-10-15) and Kling 4.0 Flash; before that Kling 3.0 native 4K (2026-04-23), Kling 3.0 Turbo with upgraded 3.0 Omni editing (2026-06-17); Kling Image 4.0 (2026-11-17). The API model list reads 4.0, 4.0 Flash, 3.0 Turbo, 3.0 & 3.0 Omni, O1, 2.6, 2.5 Turbo, Motion Control, Multi-element editing, Avatar.
- **Web app, Kling 4.0:** two separate entries that do not combine in one task. **Omni Reference** takes up to 15 assets: 10 images, 5 videos (30 s in all, shared between the edit video and video elements), 7 elements (at most 3 video elements, each built from 3–8 s of footage), 3 voice profiles (5–30 s of audio each); audio upload is voice only, music and effects are described in the prompt. **Keyframes** takes up to 10 images (first, last, middle frames) and no other reference type. Smart Storyboard (multi-shot) and audio-visual sync are always on, with no toggle. 3–30 s in 1-s steps; 720p, 1080p or 4K, 10-bit HDR at 1080p and 4K. Video editing: up to 5 clips, 1 primary. Extension to 2 min is announced "coming soon", not shipped. **Kling 4.0 Flash:** 3–20 s, 720p, SDR only, no first/last frame or keyframes, no voice cloning.
- **Finishing:** one-click Dolby Vision on Kling 4.0, early access for Premier plans and above (2026-12-01).
- **API:** `/omni-video/kling-4.0`, `/image-to-video/kling-4.0`, `/text-to-video/kling-4.0`; content types `refer_image` and `feature_video` (reference) versus `base_video` (edit), `element` (`element_id`), `voice` (`voice_id`); the prompt addresses assets as `@id`; the Omni endpoint classifies the prompt's intent (generate or edit) and routes it; `resolution` (default 1080p), `dynamic_range` (sdr / hdr). It needs a Flagship resource pack.
- **Hosts differ from Kling's own app:** Higgsfield's Kling 4.0 entry offers 720p or 1080p and the modes References / Frames / Edit video (§1); fal's `kling/v4/*` has no negative field (§2); Runway, fal and the Higgsfield API use a "Kling O3" name that Kling's docs do not use (🔴 mapping unverified, probably 3.0 Omni). Write the host's own label.
- 🟡 **Vendor agent skill:** "Kling Skills" (klingai-dev, updated 2026-10-28; video, image and element management through the Kling API, for Claude Code, Codex, Cursor and others) [P81]; contents not audited. An optional API route, never a dependency of this skill.

---

## 5d. ByteDance first-party Seedance surfaces: Dreamina / CapCut and BytePlus ModelArk

> **Version scope:** `DREAMINA-WEB@2026-12-09`, `BYTEPLUS-API@2026-12-09` (ledger); Seedance 2.6 lines `DREAMINA-WEB@2026-12-20`, `BYTEPLUS-API@2026-12-20`. Seedance doctrine: video-prompting ch. 14b; Seedance on Higgsfield: §1.

- **Dreamina (web), Seedance 2.6** (`DREAMINA-WEB@2026-12-20`, product page only, form not seen) [BD-off]: "Seedance 2.6" and "Seedance 2.6 Flash", 4–30 s, longer footage by multi-round extension. 2.6: 720p, 1080p and "native 4K for eligible accounts" (4K "restricted to allowlisted users"), up to 50 references (30/10/10); Flash: 720p/1080p, up to 20 (10/5/5), "Choose Flash for quick variations and switch to Seedance 2.6 when you need native 4K output or more than 20 references." Launch credits at 720p: 37 per second for 2.6 and 14 for Flash (29 and 10 during the launch offer). ⚠️ The page offers "Draft mode for 480p previews before rendering a final video at up to 1080p" on 2.6, which the API contract does not have (video-prompting ch. 14b settles it). Long video, Smart Edit and the 5,000-character cap are not confirmed for 2.6.
- **Dreamina (web):** Seedance 2.5 Flash runs in AI video, AI Canvas and AI Agent, in the modes "Omni reference" and "First and last frames" (labels as on the product page; 🟡 the form itself was not seen). Dreamina positions Flash as the preview tier: "Reuse the prompt and references in Seedance 2.5 for a higher-quality version" 🟢 [BD-off]. 🔴 Not re-checked since 2026-08: Long video and Smart Edit (video-prompting ch. 14b, P29/P30), Agent and Canvas changes, CapCut's Seedance workspace. Write a Dreamina mode as `omni_reference ("Omni reference")` only after reading the live form, otherwise `id (label unverified)` as in §1.
- **BytePlus ModelArk (API)** 🟢 [BD-off]: model IDs include `dreamina-seedance-2-5-flash-261115`, `dreamina-seedance-2-0-fast-260128` and `dreamina-seedance-2-0-mini-260615` (read the live model list for the others).
  - **Mode as a parameter:** `omni_reference_task_type` ∈ {`auto`, `reference`, `edit`, `extend`} (default `auto`; 2.5 series and 2.6, `BYTEPLUS-API@2026-12-20`). An explicit type is validated synchronously (`InvalidParameter.TaskTypeMismatch`, `InvalidParameter.TaskTypeConstraint`); `auto` lets the model infer edit, extend or reference from the prompt and a wrong guess surfaces only asynchronously. Set it explicitly: the API form of naming the mode. Under `auto` the tutorial requires the intent in words: an edit prompt contains at least one of "edit the video", "add", "delete/remove", "modify/replace/change"; an extension prompt one of "extend forward/backward", "continue", "continue the story".
  - **Seedance 2.6** (`BYTEPLUS-API@2026-12-20`): `dreamina-seedance-2-6-261215`, "publicly available" for trials and API calls, ap-southeast-1 only (Volcano Engine in mainland China: `doubao-seedance-2-6-261215`). Same tasks, inputs and parameters as 2.5 except: resolution `720p` (default), `1080p` or `4k` only, no `draft` (tutorial: "Draft mode is supported only by Seedance-2.5"), offline `flex` tier not supported. `dreamina-seedance-2-6-flash-261215` (720p/1080p, 10 images / 5 videos / 5 audio) has a model page and prices, but "online trials and API calls will be available soon". Prices per million tokens without / with video input: 2.6 $11.70 / $7.00 at 720p, $12.80 / $7.70 at 1080p, $5.20 / $3.20 at 4K; 2.6 Flash $4.70 / $2.80 at 720p, $4.20 / $2.50 at 1080p; 2.5 $10.70 / $6.40 at 720p. A 5-s 16:9 clip without video input: 2.6 $1.264 / $3.110 / $5.054, Flash $0.508 / $1.021 (pricing page; the 2.6 launch page quotes $11.30, so read the live estimate). Moderation failures are not billed. Version comparison: video-prompting ch. 14b.
  - **Draft Mode** (Seedance 2.5 only; not Flash, not 2.0): `draft: true` renders at 480p and bills as 480p; the final is a call with `content.draft_task.id` plus `resolution` 1080p or 4k that reuses the draft's prompt, references, duration, ratio, seed, `generate_audio` and `omni_reference_task_type` (sending them again is an error) and bills at the target resolution. Draft task IDs created from 2026-10-28 10:00 UTC+8 stay valid 14 days, older ones 7 days.
  - **Ratios:** output 21:9, 16:9, 4:3, 1:1, 3:4, 9:16 or `adaptive`; [0.4, 2.5] is the allowed ratio of INPUT images and videos. An off-list output ratio (e.g. 5:4) arises only by inheritance: an edit, an extension, or a first/last frame with `adaptive`.
  - **Retention:** output URLs stay 24 h (at most 100 downloads), non-draft task IDs 7 days: the slate's `Store in` row downloads at once.

[BytePlus Seedance 2.5 tutorial](https://docs.byteplus.com/en/docs/modelark/seedance-2-5) · [Dreamina Seedance 2.5 Flash](https://dreamina.capcut.com/seedance/seedance-2-5-flash)

Detail index (every detail file, what it holds, when to open it): `platform-ui-workflows.md`, Detail Files — open with `muse.read`.
