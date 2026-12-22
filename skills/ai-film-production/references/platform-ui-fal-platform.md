# fal.ai surfaces, Playground, API patterns and endpoint families — detail for platform-ui-workflows.md §2

Open when using fal's Gallery/Playground/Sandbox, proposing a fal API call pattern, or checking a non-Seedance endpoint family (Kling, H3, HappyWan, Omni, Veo). § numbers/keys are `platform-ui-workflows.md`'s; read its §0 first. Dates are check dates, not today's.

### The key correction: fal is not a universal editing studio

fal gives access to 1,000+ image, video, audio, 3D, and other endpoints. It has a useful browser UI, but its core product is a unified API/endpoint platform. Its individual controls are generated from a model’s input schema; two video models can expose completely different fields. Therefore an agent may suggest **“open this exact endpoint and inspect its form”**, but may not invent a shared camera panel, storyboard, persistent character system, multi-shot editor, or prompt syntax for all fal models. [Model APIs overview](https://fal.ai/docs/documentation/model-apis/overview)

### The browser surfaces a user can use

| Surface | What it is for | Actual UI behavior |
|---|---|---|
| **Model Gallery / model page** | Find a provider/model or operation | Each model page provides its own Playground and API documentation, pricing, average latency, and copyable examples. |
| **Playground** | Validate one specific model and reproduce the exact request | Fill its auto-generated form, click **Run**, see result(s), change fields and run again. The result retains generated code in Python, JavaScript, and cURL for that exact request. |
| **Sandbox** | Compare alternatives before committing | Run matching input/prompt across multiple models side-by-side; see estimated cost before submitting; search prior generations by text, image similarity, or dominant colour; share a preview link. It does **not** generate integration code. |
| **Dashboard** | Developer/account operations | Manage apps, API keys, billing, monitoring/analytics, requests, errors, and deployments. This is not the creative editing surface. |
| **Free browser tools** | Single-file utility jobs | Some background/remove/upscale/extend/resize tools run in-browser. Video-generation entries direct to Playground, require sign-in, and bill compute per second. |

[Playground manual](https://fal.ai/docs/documentation/model-apis/playground) · [Sandbox manual](https://fal.ai/docs/documentation/model-apis/sandbox) · [Dashboard/resources map](https://fal.ai/docs/documentation/setting-up/resources) · [free tools scope](https://fal.ai/tools)

### What the Playground actually exposes
Model-form fact (MiniMax H3): 🟡 [P42, snapshot 2026-08-02] the fal form capped the prompt at ≈2,000 characters; the live API schema of 2026-12-09 allows 50,000 🟢 [F, `FAL-WEB@2026-12-09`], and the form's own current limit was not re-checked. Working cap: the raw model's ≈7,000 characters (platforms-models ch. 21); if the form still refuses, condense the official six-section Ref2VA prompt. 15 s / 2K / 21:9 took ≈10 min inference [P42].

The model author’s schema drives the form. Required fields and `ui.important` fields appear in the main form; optional fields with defaults normally sit under **Additional Settings**. An agent must open the selected endpoint’s **API** tab and treat that schema as canonical.

| Schema pattern / metadata | Browser control rendered by Playground |
|---|---|
| `prompt` or `*_prompt` | Multi-line text area |
| `bool` | Toggle |
| bounded integer/float | Slider plus number input |
| `seed` | Number input plus randomize button |
| enum / literal | Dropdown |
| `*_image_url` / image field | Drag-drop, paste, or URL image upload and preview |
| `*_video_url` / video field | Video upload and preview |
| `*_audio_url` / audio field | Audio upload/player and microphone recording |
| `*_mask_image_url` / `*_mask_url` | Image input with built-in mask painter linked to the image field |
| `face_image_url` | Camera capture plus image upload |
| `camera_control` metadata | Visual movement selector with movement type/value |

Outputs render as galleries/players only when the schema identifies them as Image, Video, or Audio; otherwise they may be raw JSON/download links. A model having a `prompt` does not imply it supports a negative prompt, a seed, a reference image, end frame, mask, audio, or camera UI—only its active schema can establish that. [Full UI mapping](https://fal.ai/docs/documentation/development/handle-inputs-and-outputs)

### User workflow: visual exploration → reliable integration

1. **State the operation, not a brand preference:** text-to-image, image edit, text-to-video, image-to-video, video edit/restyle, upscale, audio, etc.
2. **Use Sandbox for a fair A/B test.** Pick models that accept the same source type, use the same source/prompt, inspect the displayed estimate, then compare outputs. Save/share the winning result.
3. **Open the winner’s individual Playground.** Fill every field from its current schema, including model-specific aspect ratio, duration, output format, safety, reference, seed, or audio controls.
4. **Run and evaluate.** Keep the resulting parameter set; the Playground result can produce exact Python/JS/cURL code.
5. **Only then automate.** Call the endpoint using its identifier and exact request. For a production batch, use a queue/async pattern and retain the returned request ID and output URL(s).
6. **For an internal custom UI/model, deploy an App.** `fal deploy` supplies the App with its own Playground; authors control safe field rendering through their schema.

### API workflow an implementation agent may propose

| Need | fal call pattern | Important boundary |
|---|---|---|
| Quick local prototype / fast request | `run()` | Direct call, no queue/retry/polling. |
| “Synchronous” developer convenience | `subscribe()` | Uses the queue but waits and handles polling. |
| Production parallel/batch work | `submit()` then status/result or webhook | Recommended route for control and reliability; it returns immediately. |
| Progressive updates | `stream()` | Only where endpoint supports it. |
| Very-low-latency interaction | `realtime()` | Persistent WebSocket, only for explicit real-time endpoints. |

An app must keep `FAL_KEY` server-side; a browser frontend uses a server proxy rather than exposing the key. This is an implementation constraint, not a creative setting. [Inference methods](https://fal.ai/docs/documentation/model-apis/inference) · [client setup](https://fal.ai/docs/documentation/model-apis/inference/client-setup)

### Correct and incorrect fal advice

**Safe:** “In Sandbox, compare the current image-to-video endpoints that accept one source image; then open the selected model’s Playground, check duration/reference/audio fields, and copy the exact request.”

**Unsafe:** “fal’s video editor can mask the actor and use a dolly preset.” That may be true for a particular endpoint schema but is not a fal-wide feature.

**Safe:** “A Playground may provide a mask painter when that endpoint has a matching mask field.”

**Unsafe:** “The results will remain as a permanent project asset.” fal returns CDN URLs/metadata; application-level preservation, asset naming, and editorial assembly are the user’s/pipeline’s responsibility unless their custom App implements them.

### Current endpoint families relevant to this skill (`FAL-WEB@2026-12-09`)

🟢 [F] Schemas and explore pages read 2026-12-09; re-fetch the schema before a paid run. Model capabilities and prompt syntax: platforms-models ch. 21.

| Endpoint family | Fields that change the workflow | Do not assume |
|---|---|---|
| `kling/v4/{text-to-video, image-to-video, reference-to-video, video-to-video/edit}` + a flash family | `multi_prompt` (shots of `KlingV4Shot`: prompt ≤512 characters each, duration 1–30), `hdr`, `keep_audio`, `voice_ids` (`@Voice1`), `elements` (`@Element1`), `middle_image_urls` (≤8), `start_image_url` / `end_image_url`; tokens `@Image1` / `@Video1` | A negative field or `cfg_scale`: Kling 4 has neither. A multi-shot prompt must fit 512 characters per shot. |
| `fal-ai/kling-video/v3/pro/*` | `negative_prompt` (default "blur, distort, and low quality", ≤2,500 characters), `cfg_scale` (0.5), `shot_type` (customize / intelligent), `multi_prompt` with 1–15-s shots, `generate_audio` (Chinese/English; other languages are translated to English) | That the Kling 4 fields exist here. A "Kling O3" family (17 variants) is fal's label; 🔴 its mapping to Kling's own names is unverified (§5c). |
| `minimax/h3/{text-to-video, reference-to-video}` | `prompt` ≤50,000 characters; `prompt_expansion_mode` (disabled / fast / balanced / quality; quality adds up to ≈30 s) controls H3's internal rewrite; `target_audio_url` pins a soundtrack and cannot be combined with reference audio; `resolution` 480P / 768P / 2K / 4K, where 480P and 768P are native and 2K / 4K upscale a 768P base (default 2K); the reference endpoint's minimum duration is 5 s; the prompt names assets "Image 1, Video 1, Audio 1" | That 2K is native. 🟡 Set `prompt_expansion_mode: disabled` when the prompt is already a finished shot prompt (open A/B: disabled vs balanced). |
| `alibaba/happy-wan/{text-to-video, image-to-video, reference-to-video, edit-video, extend-video}` | HappyWan (Alibaba, 2026-12-07; API-only, no weights): up to 45 s in one pass, 480p/720p/1080p, native audio [P73]; 50% launch discount for the first 7 days | A verified prompting guide: none exists yet. |
| `google/gemini-omni-flash` (v1.2: t2v, i2v, reference-to-video, edit, upscale) and 13 Veo 3.1 variants | Omni listed at $0.0273/s (🟡 not cross-checked against Google's $0.07/s at 720p); Veo 3.1 stays reachable here after its Gemini API shutdown (§5b) | Google's own limits on a fal endpoint: read the fal schema. |
| Grok Imagine 1.5; LTX 2.3 | Listed on the explore pages | 🟡 LTX-2.5 availability on fal was not checked. |

fal also runs an agent (fal Agent) and a ChatGPT plugin 🟢 [F]; both are fal's own routes, outside the MCP tool list in `platform-ui-routes.md`.

### fal learning sources

- [Playground](https://fal.ai/docs/documentation/model-apis/playground) and [Sandbox](https://fal.ai/docs/documentation/model-apis/sandbox)
- [Model API reference](https://fal.ai/docs/model-api-reference) — concrete endpoint schemas and prompt/output examples.
- [Documentation index for agents](https://fal.ai/docs/llms.txt) — discover current pages before describing an endpoint.
- [Examples](https://fal.ai/docs/examples) — text/image/video integration examples, including ComfyUI deployment.

Detail index (every detail file, what it holds, when to open it): `platform-ui-workflows.md`, Detail Files — open with `muse.read`.
