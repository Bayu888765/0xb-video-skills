# Seedance 2.5 and 2.6 on the fal API — detail for platform-ui-workflows.md §2

Open for a Seedance run on fal: endpoint suffixes, task values, media budgets, draft completion, moderation ledger, 2.6 differences and prices. § numbers/keys are `platform-ui-workflows.md`'s; read its §0 first. Dates are check dates, not today's.

## 2. fal.ai — model marketplace, test UI, and production API

> **Version scope:** `FAL-WEB@2026-09-04` applies to Gallery/Playground/Sandbox/Dashboard UI behaviour. For every actual model claim, replace the inherited scope with `endpoint_id + schema retrieved YYYY-MM-DD`; `FAL-MCP@2026-09-04` applies only to the MCP routes in `platform-ui-routes.md`. `FAL-WEB@2026-12-09` covers only the endpoint IDs in 'Current endpoint families' in `platform-ui-fal-platform.md`.

### Seedance 2.5 on the fal API

> **Version scope** · `FAL-API@2026-12-17` · fal.ai → API → queue → `bytedance/seedance-2.5/` plus the exact suffix below → Seedance 2.5 → linked schemas · live-checked 2026-12-17 [F]. In a project use rule 17. Keep the actual region, caller and endpoint. Read the selected [OpenAPI document](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=bytedance/seedance-2.5/reference-to-video) with its full `endpoint_id` before a run.

🟢 **Choose the operation by its inputs [F].** These are API paths. Send the task only where listed. Record the full path and effective settings in the slate, keeping internal operation names in the bible.

| Standard suffix | US suffix | Flash suffix | Inputs and purpose |
|---|---|---|---|
| [text-to-video](https://fal.ai/models/bytedance/seedance-2.5/text-to-video/api) | [us/text-to-video](https://fal.ai/models/bytedance/seedance-2.5/us/text-to-video/api) | [flash/text-to-video](https://fal.ai/models/bytedance/seedance-2.5/flash/text-to-video/api) | Required `prompt`, no media arrays. A text trial cannot clear a reference job. |
| [image-to-video](https://fal.ai/models/bytedance/seedance-2.5/image-to-video/api) | [us/image-to-video](https://fal.ai/models/bytedance/seedance-2.5/us/image-to-video/api) | [flash/image-to-video](https://fal.ai/models/bytedance/seedance-2.5/flash/image-to-video/api) | Required `image_url`, optional `end_image_url`, ≤30 MB each. `aspect_ratio` is fixed at `auto`. Literal frames only (rule 1). |
| [reference-to-video](https://fal.ai/models/bytedance/seedance-2.5/reference-to-video/api) | [us/reference-to-video](https://fal.ai/models/bytedance/seedance-2.5/us/reference-to-video/api) | [flash/reference-to-video](https://fal.ai/models/bytedance/seedance-2.5/flash/reference-to-video/api) | Tagged anchors, guidance, editing or extension. Use `task` and the arrays below. |
| [draft/complete](https://fal.ai/models/bytedance/seedance-2.5/draft/complete/api) | [us/draft/complete](https://fal.ai/models/bytedance/seedance-2.5/us/draft/complete/api) | No draft | Complete one approved production draft on its originating route. |

🟢 **Reference tasks [F].** `reference` (default) steers a new take, including stills-only guidance or motion from a clip. Put the source for `editing` or `extension` in `video_urls`. Editing forces both `aspect_ratio` and `duration` to `auto`. Extension forces `aspect_ratio` to `auto` and accepts a duration. For a free ratio the reference schema accepts `auto`, `21:9`, `16:9`, `4:3`, `1:1`, `3:4` or `9:16`. These task overrides affect timing and framing only. The schema lists the other switches at endpoint level. The fourth task value, `auto`, leaves task selection to the model. Select the intended job explicitly. Never send `omni_reference`, `video_edit` or `video_extension` as fal tasks.

🟢 **Count each array independently [F].** Both standard reference routes allow **50 total** including the source. Map each project asset to one job and one indexed token per array in first-appearance order. The [overview](https://fal.ai/models/bytedance/seedance-2.5/reference-to-video) illustrates brackets. Use the API schema's unspaced @ form below, also used with images in [PP #59]. Keep distinct subject guidance separate (ch. 12b).

| Array | First token | Standard / US | Flash | Per file |
|---|---|---|---|---|
| `image_urls` | `@Image1` | 30 | 10 | ≤30 MB |
| `video_urls` | `@Video1` | 10 | 5 | MP4/MOV ≤200 MB, 300–6000 px per side, ratio 0.4–2.5, 24–60 fps |
| `audio_urls` | `@Audio1` | 10 | 5 | MP3/WAV ≤15 MB |

🟢 [F] On these reference routes each clip or audio file must run 1.8–30.2 s. Sum video and audio separately, each ≤30.2 s. Free slots cannot compensate for excess duration. Preserve every required job. If distinct jobs exceed a limit, mark that configuration infeasible. Split the take or propose a compatible route. Never merge or drop required jobs to make a set fit. Only a **single video for extension** may run up to 120 s. The model sees its final 30.2 s at most. Check the boundary there. The ch. 14b chain guideline describes generated continuity across multiple clips, independently of this input limit. An edit or guidance job needs a shorter input. Recheck the cut and get approval for any loss of required content.

🟢 **Draft and handoff [F].** Standard and US generation accept `duration` as a string (`"4"` through `"30"` or `"auto"`), `resolution` of `480p`, `720p`, `1080p` or `4k`, and `generate_audio` (default true). Respect the task overrides above. Flash generation uses the same duration options and audio default, offers 480p/720p and has no `draft` switch.

1. For a linked preview set `draft: true`. This overrides resolution to 480p. A plain 480p render cannot be completed this way. Keep the returned `draft_id` separate from the queue request ID. Log both, original caller, creation time, expiry and verdict in B1b/B4b. Keep IDs in the private ledger. Verify the rendered boundary in step 3.
2. Within **14 days**, the original caller can submit the chosen production draft to the corresponding completion path with e.g. `{"draft_id":"<returned ID>","resolution":"4k"}`. Choices are `1080p` (default) and `4k`, plus optional `codec` and `output_format`. No prompt, references, seed or last-frame switch on completion. Missing ID, expiry, different caller or changed inputs → stop and offer a fresh generation for approval. Never promote a feasibility test.
3. On generation, `return_last_frame: true` asks for the optional `last_frame` image. Inspect it against the returned video. For completion, a missing image or a trimmed cut, extract the actual last kept frame from the reviewed output (ch. 19). A draft frame cannot certify a final join. Use the source clip for extension.

🟢 **Moderation [F].** The [fal FAQ](https://fal.ai/docs/documentation/model-apis/faq) classifies `content_policy_violation` as a non-retryable 422. Read the error `type`, since 422 alone can also mean invalid fields. Save the exact message and any returned categories in B1b. The [error guide](https://fal.ai/docs/documentation/model-apis/errors#content_policy_violation) covers both fal and partner checks. Preserve the reported stage even if it differs from the general description. Follow W10 on the first refusal.

🟡 **Moderation ledger [PP #70].** Public evidence links point to the reported request IDs. Store actual IDs for new attempts in the private project B1b. Each line below describes the same close-up beat, with different inputs across routes.

| Date | Seedance 2.5 route | Result | Request ID evidence |
|---|---|---|---|
| 2026-12-11–12 | Higgsfield, exact surface unreported | Rendered | Not reported |
| 2026-12-12 | fal `us/text-to-video`, text only | Declined | Not reported |
| 2026-12-12 | fal `us/text-to-video`, revised wording | Declined | Not reported |
| 2026-12-14 | fal `reference-to-video`, two stills, 4 s draft | Declined | [Third attempt](https://github.com/iret77/ai-film-production/issues/70) |
| 2026-12-14 | Same fal path and inputs, revised wording | Declined | [Fourth attempt](https://github.com/iret77/ai-film-production/issues/70#issuecomment-7705060420) |

All four declines named sensitive output. Other shots passed. Neither the triggering element nor a provider-wide acceptance rate can be inferred.

### Seedance 2.6 on the fal API

> **Version scope** · `FAL-API@2026-12-20` · fal.ai → API → queue → `bytedance/seedance-2.6/text-to-video`, `/image-to-video`, `/reference-to-video` → Seedance 2.6 → [OpenAPI schemas](https://fal.ai/api/openapi/queue/openapi.json?endpoint_id=bytedance/seedance-2.6/reference-to-video) read 2026-12-20, no call made [F]. Version differences: video-prompting ch. 14b.

🟢 **Three endpoints, nothing else [F].** fal's catalogue lists only standard `text-to-video`, `image-to-video` and `reference-to-video` for 2.6, all dated 2026-12-18: **no Flash, no US and no draft/complete path**. A 2.6 production on fal therefore drafts at 720p on the same endpoint and generates the production take fresh (SKILL rule 13). The 2.5 endpoints above stay active.

🟢 **What carries over from 2.5 [F].** `reference-to-video` keeps the `task` values (`reference` default, `editing`, `extension`, `auto`) with the same overrides, the arrays `image_urls` 30, `video_urls` 10, `audio_urls` 10, 50 files in all, the tokens `@Image1` / `@Video1` / `@Audio1`, clips of 1.8–30.2 s with each modality ≤30.2 s combined, the single-video extension exception (up to 120 s, the model sees the last 30.2 s), and `seed` (reference-to-video only: "results may still vary slightly even with the same seed"). `image-to-video` keeps `image_url` plus optional `end_image_url`, `aspect_ratio` fixed at `auto`.

🟢 **What differs from 2.5 [F].** `resolution` is `720p` (default), `1080p` or `4k`: no 480p. `duration` `"4"`–`"30"` or `"auto"`; the default is `"auto"`, where the model picks the length, so send the take's planned length explicitly (a slate value). All three endpoints take `bitrate_mode` (`standard` default, `high`), `codec` (`auto`, `H264`, `H265`), `output_format` (`mp4` default, `mov` for edit and extension sources, ch. 14b) and `return_last_frame`; text- and image-to-video have no `seed` input. Audio does not change the price ("The cost of video generation is the same regardless of whether audio is generated or not").

🟢 **Price [F, reference-to-video page, read 2026-12-20].** "$0.0226 per 1,000 tokens for 720p, $0.0248 per 1,000 tokens for 1080p and $0.0100 per 1,000 tokens for 4K video. With a video input, it costs $0.0136 per 1,000 tokens for 720p, $0.0148 for 1080p and $0.0062 for 4K", tokens ≈ height × width × (input video seconds + output seconds) × 24 / 1024. A 5-s 1280×720 take is about 108,000 tokens, about $2.44 (arithmetic, not an invoice). Read the quote before spending.

🟡 **Moderation:** no fal decline on 2.6 has been reported to this skill yet; the 2.5 ledger above and W10 apply unchanged.

Detail index (every detail file, what it holds, when to open it): `platform-ui-workflows.md`, Detail Files — open with `muse.read`.
