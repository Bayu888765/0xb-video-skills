# Arcads — detail for platform-ui-workflows.md §5

Open for an Arcads ad run: Studio, Talking/Animated Actor, B-roll, Translate, Mark Agent, Workflows, the safe ad loop and the MCP boundary. § numbers/keys are `platform-ui-workflows.md`'s; read its §0 first. Dates are check dates, not today's.

## 5. Arcads — UGC/performance-ad production, not a generic video generator

> **Version scope:** `AR-WEB@2026-08-31`; the Getting Started flow cited below is dated 2 Jul 2026. The connector/API material is separately `AR-MCP@2026-08-31`; do not use a Studio/Mark/Workflow statement as an MCP feature without a live tool check.

### What Arcads is actually for

Arcads is a connected **creative-testing and UGC-ad** workspace. Its current product model is: product/campaign context → actors, images, B-roll and ad scenes → localization/variations → reviewed outputs or reusable workflow. It can contain third-party image/video models, but its actor, script, product-placement, subtitle, translation and batch controls belong to **Arcads**, not to those underlying models. An agent must therefore not relabel an Arcads ad feature as “a Seedance setting” or suggest Arcads for a conventional narrative-film workflow merely because it has B-roll/video generation. [Current platform overview](https://www.arcads.ai/) · [Getting Started, 2 July 2026](https://intercom.help/arcads/en/articles/14531683-getting-started-with-arcads)

The current platform has three higher-level routes with different ownership:

| Surface | What the user supplies/chooses | Correct agent interpretation |
|---|---|---|
| **Studio / project** | Product image, image-generation model, scene prompt, selected image/output and downstream ad tools. Arcads auto-detects the uploaded product in its getting-started flow. | The product asset is the campaign anchor. Use it before asking a model to invent packaging, logo, or product details. |
| **Mark Agent** | Product site/assets, brand and audience information, competitor or winning-ad references, then a campaign request. | A conversational campaign-production route: Mark proposes angles/hooks/scripts, selects actors/scenes and produces an assembled UGC ad. It is not a reason to skip approval of factual claims, brand voice, product depiction, or the final ad. |
| **Workflows** | Explicit input/model/tool nodes, connected assets/prompts/actors, then Run. | A reusable batch pipeline. Treat each node’s visible input/output ports as canonical; do not assume that a Studio or Mark control exists as a node, or vice versa. |

[Mark Agent workflow](https://agent.arcads.ai/) · [Workflow feature guide](https://intercom.help/arcads/en/articles/15393713-what-is-the-workflow-feature)

### Arcads: which form owns which user choice

| User objective | Correct current route and verified direct choices | Do not transfer it to |
|---|---|---|
| Create product/lifestyle stills | **New Project → product upload → image generation**: product image, scene prompt, selected image model; the current flow also offers Prompt Builder and downstream changes to colours/background/elements. | Talking Actor, B-roll, or a generic Seedance/FLUX request without first checking the active model form. |
| Make a person deliver a UGC script | **Talking Actor**: choose a character from the generated image, choose a library voice or clone a voice, add script, optionally let Arcads add emotions, and preview audio before full video. | Animated Actor movement or a generic video model. The actor/script/voice/emotion form is its own surface. |
| Give the actor body/action movement | **Animated Actors**: select the visible movement model (current examples: Clean, Dance, Work), then its duration/aspect-ratio fields; after generation, voice/captions can be swapped. | Talking Actor speech settings, B-roll camera generation, or Cinema Studio camera controls. |
| Produce a product cutaway | **B-roll**: start from a product image, describe the shot, select the active B-roll model, then use that form’s short-clip/batch controls. The current guide gives Seedance 2.0 only as an example, not as a platform default. | Actor/voice/emotion options or a claim that every Arcads model exposes the same controls. |
| Localize an approved ad | **Translate**: choose target language and accent; Arcads describes automatic lip-motion matching. Review the language, claims and lip-sync result per locale. | A new Talking Actor or a text-only translation that is assumed to edit the old video automatically. |
| Generate many creative tests | **Workflow**: choose nodes, connect them, run the pipeline; current examples reuse a product image, script and character avatars across actors/languages. | A promise that an ad Agent/Studio generation will automatically preserve every node-level parameter. |

### Safe ad-production loop for an agent

1. Establish the **campaign boundary**: product, market, approved benefit/offer, audience, platform format, brand restrictions, and whether real-person likeness/voice is authorized.
2. Upload/select the approved product asset and decide the execution: product still, Talking Actor UGC, Animated Actor, B-roll, or a complete Mark/Workflow batch.
3. Set choices only in the selected route’s live form. In particular, choose **actor + voice + script** in Talking Actor; choose **movement** in Animated Actors; choose **model + shot description** in B-roll; choose **locale/accent** in Translate.
4. Review one ad for product accuracy, spoken wording, subtitles, actor/voice appropriateness, localization and visual continuity before generating a batch. Neither a good source product image nor an automated emotion pass approves advertising claims.
5. For scale, turn the approved structure into a Workflow and keep the product, script, actor set, locale and output set explicit at the workflow inputs. Review the batch before publish/export.

### Agent/MCP boundary

Arcads now offers a hosted MCP endpoint as an integration path, in addition to its browser surfaces and public API. It requires an Arcads account and an active subscription with remaining credits; a connected agent must retain the same review/credit boundary as a user in Studio. Current public MCP material advertises operations such as competitor-ad analysis and adapting a hook/static ad, but that is a capability description—not permission to make unverified comparative claims, use an unlicensed likeness/creative, or publish without approval. [Arcads MCP help](https://intercom.help/arcads/en/articles/15655699-arcads-mcp) · [Arcads API guide](https://intercom.help/arcads/en/articles/10538922-arcads-ai-api-documentation)

### Arcads learning sources

- [Arcads Help Centre: complete platform guide collection](https://intercom.help/arcads/en/collections/7500987-how-to-use-arcads-platform)
- [Getting Started walkthrough](https://intercom.help/arcads/en/articles/14531683-getting-started-with-arcads) — current UI baseline; recheck the selected model/mode form.
- [Workflow Feature](https://intercom.help/arcads/en/articles/15393713-what-is-the-workflow-feature) — current node/batch concepts and examples.
- [MCP documentation](https://intercom.help/arcads/en/articles/15655699-arcads-mcp) — integration only; does not replace user approval.

Detail index (every detail file, what it holds, when to open it): `platform-ui-workflows.md`, Detail Files — open with `muse.read`.
