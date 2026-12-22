# Secondary-source audit and maintenance protocol — detail for platform-ui-workflows.md §7/§8

Open when judging a tutorial/blog/video source against primary docs, or when re-verifying this reference after a platform change. § numbers/keys are `platform-ui-workflows.md`'s; read its §0 first. Dates are check dates, not today's.

## 7. Secondary-source audit: tutorials, blogs, and YouTube

Primary product documentation is the authority for current UI, limits, plan access, and cost. The following external/tutorial pass was still useful as a **staleness check**, not as a replacement authority.

| Source checked | Date / status | How it was used |
|---|---|---|
| [StackPicks: Higgsfield tutorial](https://stackpicks.dev/blog/how-to-use-higgsfield-ai-tutorial-2026) | Updated 16 Aug 2026 | Explicitly **not** used for feature facts: it claims 5–8-second clips and older preset counts, contradicting Higgsfield’s 12 Aug 4.0 guide (30 seconds, 30+ movements, 50 refs). This is the practical reason agents must reject even recent influencer/tutorial claims when the live primary source disagrees. |
| [OpenArt Image-to-Video YouTube tutorial](https://www.youtube.com/watch?v=r6k8EqCQzQY) | 7 Apr 2026 | Found as a beginner walkthrough. It can help a user see a basic upload→motion→generate flow, but it predates current Director, current suite navigation, and current model/tool list; no UI fact in these references depends on it. |
| [OpenArt official Tutorials](https://openart.ai/tutorials) | Current page | Preferred over third-party videos because it is maintained by the provider; still cross-check the screen/model dropdown. |
| [Runway Academy](https://academy.runwayml.com/) | Current | Preferred learning source for current Agent/Apps usage; current Help Centre remains the authority for constraints. |
| Higgsfield Academy / Creator Hub | Redesigned Aug 2026; courses again since 2026-10-16 | Preferred current learning source; the changelog records that old courses were retired in favour of video lessons/Keypoints, then a new course format ("AI Creation: First Steps") was added. |
| [Arcads Getting Started](https://intercom.help/arcads/en/articles/14531683-getting-started-with-arcads) | 2 July 2026 | Preferred current walkthrough for product → image → Talking Actor/Animated Actor/B-roll/Translate/Workflow routing; it supersedes older avatar-only Arcads videos. |

**Research discipline:** an external walkthrough can contribute a user-experience observation only when it matches a current primary source. It cannot establish a technical limit, price, supported input, plan entitlement, model availability, or button name. Screens in videos age faster than prompts.

---

## 8. Maintenance protocol

This reference is intentionally dated. Re-verify the marked volatile areas before any production run and update the document with the primary URL and date:

- model dropdown contents, model-specific input forms, reference counts, duration/resolution/audio options;
- each MCP server URL, exposed tool/schema list, client transport, account/workspace authorization, result destination and MCP-only billing/plan exceptions; never infer web-UI parity from an integration announcement;
- ChatGPT native image availability and the current `gpt-image-2.6` (flare/sunburst)/Image API/Responses API boundaries; distinguish ChatGPT plan/workspace limits from API credentials and billing; re-verify the Images-2.5 improvement claims (edit locality, identity/style hold, speed) against production before promoting them from 🔴 to 🟢;
- Arcads actor/voice/model/movement/localization forms, Mark abilities, Workflow node ports, MCP/API scope and credit requirements;
- all plan, credit, export, and commercial-use claims;
- current product names, especially Higgsfield Cinema Studio release names and Runway Apps;
- Higgsfield standalone perspective/storyboard tools referenced in production-pipeline ch. 9 and 16 (Angles, Shots, Start & End Frame, WAN Camera Control — Popcorn and DoP are already receipted in the §1 table in `platform-ui-higgsfield-tools.md`): confirm presence and current label in the live tool picker; if confirmed, add a row to that table with URL + date and replace the undated warning in ch. 16;
- release/retirement notices (Runway and OpenArt have recently retired entire prior surfaces; Google retired Veo from the Gemini API and most of Flow within six weeks; OpenAI discontinued Sora);
- regional availability: Higgsfield's Seedance 2.5 family is marked not available in the US; Google's uploaded-video edits are blocked in the EEA, CH and the UK;
- MCP authentication changes (Higgsfield switches DCR off on 2027-01-01: update the MCP client to a CIMD-capable version before then and authorize again if prompted; reconnecting a client that still uses DCR does not migrate it);
- any claim of native 4K, multi-minute generation, “unlimited,” “perfect consistency,” autonomous generation, or third-party model parity.

**Key history:** Arcads web and MCP keep the 2026-08-31 snapshot (`AR-WEB@2026-08-31`, `AR-MCP@2026-08-31`); `FILMFLOW-WEB@2026-09-07` was added and live-checked on 7 September 2026; the OpenAI image keys were refreshed to the **GPT Image 2.5** family on 9 September 2026 (`CGPT-IMG@gpt-image-2.5@2026-09-09`, `OPENAI-IMG-API@gpt-image-2.5@2026-09-09`, API model list live-read that day), superseded by the **GPT Image 2.6** keys `CGPT-IMG@gpt-image-2.6@2026-12-09` / `OPENAI-IMG-API@gpt-image-2.6@2026-12-09` (announcement and API guide read 2026-12-09, ChatGPT app not opened); `HF-MCP@2026-09-12` was added from a session tool-list read on 12 September 2026. The 2026-12-09 pass added `HF-CS4@2026-12-09` / `HF-WEB@2026-12-09` (vendor changelog and blog, shell not re-read), `HF-MCP@2026-12-09` (session tool-list read), `HF-API@2026-12-09` (Seedance 2.5 reference/edit/extend and Cinema Studio schemas), `FAL-WEB@2026-12-09` (named endpoint schemas), `RW-WEB@2026-12-09` (changelog), `OA-WEB@2026-12-09` (logged out), and the new surfaces `FLOW-WEB`, `GEMINI-APP`, `GEMINI-API`, `GEAP`, `KLING-WEB`, `KLING-API`, `DREAMINA-WEB`, `BYTEPLUS-API`, all @2026-12-09; every older key stays valid for the text that cites it.

When a source conflict remains unresolved—as with the Higgsfield output-form conflict recorded in §1 'Output configuration'—record the conflict, use the lower verified capability as the working assumption, and ask the user to read the live control rather than guessing.

Detail index (every detail file, what it holds, when to open it): `platform-ui-workflows.md`, Detail Files — open with `muse.read`.
