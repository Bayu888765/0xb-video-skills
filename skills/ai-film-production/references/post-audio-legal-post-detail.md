# Post detail (for post-audio-legal.md ch. 17)

Topaz model/spec record and the wrong-cadence composite diagnosis behind the ch. 17 rules in `post-audio-legal.md`. Tags/confidence: `sources.md`.

🟢 **Topaz record [P106, W]:** Topaz Video was formerly Topaz Video AI. Starlight Precise 2.6 suits solid structure with soft/"plastic" skin, material, texture or text; three sharpness levels, level 3 = the 2.5 look; Topaz Video 1.7+. Astra is Topaz's cloud app, not the AI-footage model; Astra 2 is a creative upscaler. Starlight Precise is diffusion-based: long renders, no preview, 4K output cap, 12 GB VRAM minimum (16 GB recommended; Mac 16/24 GB), heavy motion blur can come back as texture — test on a short clip instead of a preview. Alternatives integrated in Resolve/Premiere (Topaz also ships a cloud panel for Premiere); open-source Video2X/Real-ESRGAN.
🟡 Practitioners run Topaz at 4K/60 fps for cartoons [P34] — the interpolation behind the native-rate rule in `post-audio-legal.md` ch. 17.

🟡 **Wrong-cadence case [P122]:** practitioner case from a code-rendered launch video, no generated take in it — animated piano hands advancing at 24 fps inside a 60 fps video. Applying the check to a generated take composited into a master at another frame rate is a derivation (Seedance renders 24 fps, production-pipeline ch. 8), not observed in a generated pipeline. Review-note example (illustrative timecode): `0:12–0:15, the hands on the keys, upper left: they jump in uneven steps while the camera glides; expected: the hands move as smoothly as the camera`.

🟡 **Reframe evidence [P61]:** Higgsfield Reframe (NLE plugin and MCP tool, platform-ui-workflows §1) recomposed a 16:9 master for 9:16 and recovered a prop that had left the frame.
