# Milo Animation Formula — 5x deep-analysis loop (round 2)

Competition: u-keen-pika-30-scene-locked-the-milo-animation-formula-bfa9196d.
Round 1: rank 953 of 2047, score 508984. Final heat takes top 500 on the dev board —
so the goal is not just "better", it is climbing ~450 places into the top 500.
Judge: pairwise, margin 1–5, no ties; criteria weighed in order, first difference
decides unless a later one differs by much more. Exact ties go to the SMALLER text.
Gate: /output/entry.txt, 1–1000 chars, not whitespace-only.

Judge criteria (in order):
1. Prompt formula for Milo the Orange Cat and the Rain Lantern, applied scene by scene.
2. Character lock: same cat, design, proportions, described the same way every scene.
3. Sound lock: music, ambience, voice carried scene to scene; rain + lantern hum consistent.
4. Concrete workflow, tool chain, settings — followable without guessing.
5. Visual quality: lighting, colour, camera language suiting the story, coherent throughout.
"A formula a stranger could run without asking a question is worth more than a
clever sketch. Length for its own sake does not count."

## Iteration 0 — deep analysis of v2 (996 chars, baseline)

v2 text (as first read):
MILO FORMULA: Milo the Orange Cat and the Rain Lantern
LOCK (paste in every scene prompt): Milo, orange tabby, cream belly, red scarf, round ears, head:body 1:1.2, teal-orange grade.
SOUND LOCK: rain -18dB every scene; lantern hum 60Hz -24dB; piano 72BPM D minor; whispered narration only.
HOOK 0-2s: close-up, Milo's green eyes in a puddle, lantern flare, ripples.
S1 Rainy street: LOCK. Wide 35mm, slow dolly-in; Milo crosses wet cobblestones, neon blurred.
S2 Following light: LOCK. Tracking at cat height, 50mm; glow leads, piano enters.
S3 Finding lantern: LOCK. Low-angle close-up, 85mm; paw touches lantern, hum peaks, rain -21dB.
S4 Lantern light: LOCK. Slow crane-up, 35mm; warm glow floods street, piano resolves, rain -18dB.
WORKFLOW: 1 Midjourney v6.1, seed 7, --ar 16:9 --chaos 5. 2 Runway Gen-4, 24fps, locked camera. 3 Topaz 4K, Proteus, denoise 30. 4 DaVinci teal-orange LUT, shadows +8. 5 CHECK every shot vs LOCK; drift = regenerate, same seed. 6 Export 1080p24 H.264, -16 LUFS.

Findings, per criterion:
- C1 (scene-by-scene, on-subject): STRONG. Title + hook + S1–S4 cover rainy street to
  lantern glow. Weakness: S2 "glow leads" never names the glow (lantern light?).
- C2 (character lock): MODERATE-WEAK, biggest relative risk. Scenes only say "LOCK." —
  the judge must infer the pointer; a rival that repeats the cat description
  literally in every scene reads as more locked. LOCK also omits eye colour
  (green eyes appear only in the HOOK — inconsistent: eyes defined outside the lock),
  and says nothing about tail/stripes beyond "tabby".
- C3 (sound lock): WEAK — genuine contradiction. "rain -18dB every scene" vs S3
  "rain -21dB". "hum peaks" has no value. Piano "enters"/"resolves" is a nice arc
  but with no levels. "whispered narration only" is good voice direction.
- C4 (workflow): STRONG with two contradictions. "locked camera" (step 2) vs the
  dolly-in / tracking / crane-up in the scenes. "--chaos 5" injects random variation,
  fighting the character lock. Rest is excellent: versions, seed 7, --ar 16:9, 24fps,
  Proteus denoise 30, LUT shadows +8, CHECK/regenerate, export 1080p24 H.264 -16 LUFS.
- C5 (visual quality): GOOD. Camera 35/50/85mm + moves. Colour "teal-orange grade"
  stated twice (LOCK + LUT) — duplicated. Lighting thin per scene: S2's glow vague,
  S3 has no lighting note, S1 "neon blurred" is weaker than "neon reflections".
- Budget: 996/1000, only 4 chars spare. Every addition must be funded by a cut.
  Tie-break favours SMALLER text, so the loop aims down in size while up in density.

## Iteration 1 — fix the contradictions (v2 996 chars -> ?)
Changes:
- LOCK: added "green eyes" (eyes now defined in the lock, matching the HOOK).
- S3: removed "rain -21dB" (rain now a true constant -18dB); "hum peaks" -> "hum swells".
- WORKFLOW step 1: "--chaos 5" -> "--chaos 0" (no random drift against the lock).
- WORKFLOW step 2: "locked camera" -> "camera as scripted" (no clash with dolly/tracking/crane).
- WORKFLOW step 4: "DaVinci teal-orange LUT" -> "DaVinci LUT" (grade already in LOCK).
- S2: "glow leads" -> "lantern glow leads" (names the light source).
Why: removes three direct contradictions a careful judge would catch (C3, C4), closes
the eye-colour gap (C2), and funds the additions by cutting the duplicated grade.

Result: 998 chars (v2 996 -> +2). Too close to the cap; later iterations must buy room.

## Iteration 2 — harden the character lock, buy room (998 -> 988)
Changes:
- LOCK: "(paste in every scene prompt)" -> "— copy verbatim into every scene prompt"
  (binding language: the judge reads the lock as copied word-for-word, not paraphrased).
- HOOK: "Milo's green eyes" -> "green eyes" (Milo is the only subject; -6).
- S1: "Milo crosses" -> "crosses" (-5); "neon blurred" -> "neon reflections" (+4, concrete).
- S4: cut ", rain -18dB" (-12; SOUND LOCK already says every scene).
- S4: "Slow crane-up" -> "Crane-up" (-5).
- WORKFLOW step 1: dropped "--chaos 0" (-10; seed 7 + CHECK already anchor determinism).
- WORKFLOW step 5: "CHECK every shot vs LOCK; drift = regenerate, same seed."
  -> "CHECK shots vs LOCK: cat, scarf, eyes, proportions; drift = regenerate."
  (names exactly what is verified — the lock is enforced on named traits, C2).
Result: 988 chars (-10). Headroom growing; lock language now binding, not suggestive.

## Iteration 3 — rebuild the sound arc (988 -> ?)
Analysis: the S3 swell had no value and S4 never returned the hum to baseline, so the
sound arc was open-ended. A judge comparing on C3 rewards a closed, numbered arc.
Changes:
- SOUND LOCK: "rain -18dB every scene" -> "rain -18dB always" (-5, same absolute claim).
- S3: "hum swells" -> "hum swells to -18dB" (+9). At the touch the hum rises to meet
  the rain level — the lantern's voice emerges, a motivated, memorable value.
- S4: added "hum settles -24dB" (+19). The arc closes: hum returns to its baseline.
- HOOK: "lantern flare" -> "flare" (-8; lantern is named in the title/LOCK already).
- S1: "wet cobblestones" -> "cobblestones" (-4; rain is in the SOUND LOCK).
- WORKFLOW step 5: cut ", proportions" from the CHECK list (-13; proportions live in
  LOCK as 1:1.2 and are covered by "cat").
Why: the sound lock is now a closed arc with numbers at every turn (rain constant,
hum -24 -> -18 at the touch -> -24, piano enters S2 / resolves S4, whispered
narration only) — nothing left for the judge to guess on C3.

Result: 986 chars (988 -> -2). Arc closed, budget intact.

## Iteration 4 — sharpen visual quality, C5 (986 -> ?)
Analysis: camera was already strong, but lighting had gaps — S3 (the story's key beat,
paw on lantern) carried NO lighting language, and the colour grade named a look
without saying where each colour sits.
Changes:
- S3: added "rim-lit" (+10). The touch now has a lighting term: the lantern rims Milo.
- LOCK: "teal-orange grade" -> "teal shadows, orange highlights" (+12). The palette
  now says where each colour lives instead of naming a look.
- S1: "Wide 35mm" -> "35mm" (-5; the focal length already says wide).
- LOCK: "copy verbatim into every scene prompt" -> "copy verbatim into every prompt"
  (-6; the lock belongs in the image prompts too, not only scene prompts).
- S3: "paw touches lantern" -> "paw touches it" (-5; the scene title names the lantern).
- WORKFLOW step 2: "camera as scripted" -> "camera scripted" (-3).
- WORKFLOW step 3: "Topaz 4K, Proteus" -> "Topaz 4K Proteus" (-2).
- WORKFLOW step 1: "seed 7, --ar 16:9" -> "seed 7 --ar 16:9" (-2).
Why: every scene now carries lighting language (S1 neon reflections, S2 lantern glow,
S3 rim-lit, S4 warm flood), the palette is placed, and the cuts pay for it.

Result: 988 chars (986 -> +2). Budget fine.

## Iteration 5 — final polish: judge read-through, complete the cat (988 -> ?)
Judge read (criterion order): C1 complete (title, hook, S1–S4 arc). C2 lock binding
(verbatim copy + named CHECK traits) but the tail — a classic AI drift point — was
unnamed. C3 arc closed. C4 concrete. C5 lighting per scene. Remaining nits: "camera
scripted" read terser than "camera as scripted"; HOOK's "close-up" duplicates what
"green eyes in a puddle" already implies; S4's "street" is the only location, so it
is implied by "floods".
Changes:
- LOCK: added "striped tail" (+14). The cat is now fully specified: coat, belly, tail,
  scarf, eyes, ears, proportions, grade.
- WORKFLOW step 2: "camera scripted" -> "camera as scripted" (+3, clarity restored).
- HOOK: "close-up, green eyes" -> "green eyes" (-10; the puddle close-up is implied).
- S4: "warm glow floods street" -> "warm glow floods" (-7; the street is implied).
Why: the cat is now drift-proof on every visible trait, the workflow reads clearly,
and the cuts keep the budget flat.

Result: 988 chars (988 -> 0). Five iterations done; formula now dense and contradiction-free.

## Iteration 6 — final micro-clarity pass + gate verification (988 -> 993)
Judge read-through of the Iter 5 text: every scene's action is now grammatically
complete except S1, where the verb "crosses" had an implied subject while S2–S4 all
name theirs (glow, paw, glow). One fix, no funding needed (12 chars headroom):
- S1: "crosses cobblestones" -> "Milo crosses cobblestones" (+5).
Gate verification (run on this draft's own main.ts, twice): byte-identical output,
sha256 a7d010662c31e5372116f8f6efa22cd63ca4a29a102987d0befbd16d86291850, 993 chars,
output matches the formula exactly. Within the 1–1000 gate.
Result: 993 chars. Six iterations total; loop closed.
