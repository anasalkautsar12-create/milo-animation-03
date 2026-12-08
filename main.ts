import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `MILO FORMULA: Milo the Orange Cat and the Rain Lantern
LOCK — copy verbatim into every prompt: Milo, orange tabby, cream belly, striped tail, red scarf, green eyes, round ears, head:body 1:1.2, teal shadows, orange highlights.
SOUND LOCK: rain -18dB always; lantern hum 60Hz -24dB; piano 72BPM D minor; whispered narration only.
HOOK 0-2s: green eyes in a puddle, flare, ripples.
S1 Rainy street: LOCK. 35mm, slow dolly-in; Milo crosses cobblestones, neon reflections.
S2 Following light: LOCK. Tracking at cat height, 50mm; lantern glow leads, piano enters.
S3 Finding lantern: LOCK. Low-angle close-up, 85mm; paw touches it, rim-lit, hum swells to -18dB.
S4 Lantern light: LOCK. Crane-up, 35mm; warm glow floods, piano resolves, hum settles -24dB.
WORKFLOW: 1 Midjourney v6.1, seed 7 --ar 16:9. 2 Runway Gen-4, 24fps, camera as scripted. 3 Topaz 4K Proteus, denoise 30. 4 DaVinci LUT, shadows +8. 5 CHECK shots vs LOCK: cat, scarf, eyes; drift = regenerate. 6 Export 1080p24 H.264, -16 LUFS.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
