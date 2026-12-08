# Skill improvement history

This record captures changes to the shared skills, the effects observed in evaluation, and the limits of that evidence. The [evaluation guide](tests/evaluation/README.md) owns the test method. Each skill entrypoint owns its current instructions.

## Frontend design

### 2026-11-25 — Product design and rendered verification

The original pinned visual guidance emphasized distinct identity, composition, typography and copy. Commits `4ed5885` and `0afe2ff` kept the `frontend-design` entrypoint and added product-level guidance on task flow, component reuse, dialog behavior and rendered checks. The pinned visual guide became a conditional reference for material visual work, including refinement of existing interfaces.

In one text-only comparison, fresh agents given the original and revised skill proposed the same core layout fixes for a compact repository cleanup dialog. The revised skill produced a more specific plan for comparison against a neighboring dialog and for focus during error recovery. The exercise measured planning with the skill supplied directly.

### 2026-11-25 — Composition and a rendered refinement pass

The next revision asked agents to decide visual reading order before building, apply different composition choices to operational and expressive surfaces, and correct the largest issue seen in the rendered interface before recapturing it. The trial compared the prior entrypoint at `0afe2ff` with the candidate identified by SHA-256 `c2d9b00a3a02d07d70308b8ec08e5556258693eff6d0335446a00c1640fb1394`. One fresh agent per version built both fixtures with the same briefs, assets and tools.

| Fixture | Observed effect |
|---|---|
| Night Field photography workshop | The candidate gave the photograph and type a more cohesive hero and carried the editorial layout through the itinerary and reservation form. The prior version supplied a punchier headline and a stronger button accent. The candidate was preferred in this pair. |
| Latch repository cleanup dialog | Both followed the neighboring Notifications dialog, removed unrelated run controls, and kept Save visible at 720 × 480 with all 40 exceptions. The candidate used a clearer branch count, and the prior version made the long list easier to scan with row dividers. No material visual winner. |

Each implementation passed 15 dialog-flow and five reservation-flow checks in Chrome. The visual comparison used desktop and narrow screenshots, including dark mode and a failed save for the dialog. The landing composition win supported promoting the tested [frontend-design entrypoint](skills/frontend-design/SKILL.md). The result was one paired observation with subjective visual judgment and direct skill supply.

### 2026-11-25 — Native selection and preserving status during layout changes

Fresh Windows Codex sessions selected the design skill on ordinary requests for two held-out Relay workbench surfaces. A native explicit invocation also exercised the skill. A planning turn combined the planning and design methods, wrote one implementation todo and preserved its fixture sources. A backend-only retry-range change passed three tests without reading the design skill body.

The first Delivery implementation improved the compact layout and reused the shared controls, but dropped the existing last-delivery value. The preservation step was made explicit in the skill. Fresh retests read the revision on ordinary requests and passed 63 Chrome assertions. Repositories reused the shared search and kept the Runs route intact. Delivery kept one last-delivery value in its owning view, reused the Notifications button treatment, and kept Save reachable at 700 × 440 in both themes with all 24 destinations and after a rejected save. Save retry, draft preservation and focus return passed. The peer screenshots matched their baselines pixel for pixel.

These results close the recorded layout, reuse and selection criteria for the tested client and fixtures. The sample covers two operational surfaces and the prior expressive-page comparison.

### 2026-11-25 — Explicit shared reuse and state coverage

A follow-up review found that the revised instructions treated neighboring views as visual references while leaving implementation reuse implicit. The [frontend-design skill](skills/frontend-design/SKILL.md) explicitly directs agents to reuse shared components, tokens and interaction patterns and fix shared behavior at its owner within scope. It also calls for inspecting relevant themes and applicable interface states. The 63 Chrome assertions and native selection results above describe the revision before this wording change.

## Cinematic motion design

### 2026-11-30 — Laniakea edit pilot

One Codex 0.172.0 session with GPT-6.2 Astra at high effort used the [motion design skill](skills/cinematic-motion-design/SKILL.md) from `05577ed`, the native relay-sample take, local FFmpeg and a [Shotcraft title reference](https://github.com/Vincentwei1021/video-shotcraft/blob/e1d15d91374490c59bbbc1a05c2da7efde429828/references/shots/typography/paper-title-card.md). It produced an 87.64-second cut that retained all four findings and the return to the map. The session took 16 min 53 s with zero operator interventions after approval. Codex reported 5,011,127 input tokens, including 4,897,536 cached, and 20,102 output tokens.

The unlabeled, timed-frame comparison against the 80.56-second release favored the candidate for explaining the evidence. At 00:34 a settled cue directed attention from the Review list to the idea of a recorded witness. Enlarging the evidence pane alongside a crop from the same map frame preserved orientation while making the exact dependency and call witnesses easier to read. At 01:12 the paired source crops made both hash confirmations readable and gave the 147-token result a clear headline.

The release carried a steadier full-app view. The candidate retained the native empty-canvas flight, added 9.60 seconds of settled-frame holds, and ran 7.08 seconds longer overall. There was no clear overall continuity win in the frame review. Both exports played at 1× in Chromium with zero drops. An independent 74-second re-render reproduced the candidate byte for byte and decoded all 2,191 frames. The raw and release hashes still matched their records. This was one practical edit and a sampled visual review. Human first-watch comprehension and the separate effect of the Shotcraft reference remain unverified.

### 2026-11-30 — Laniakea proof study

The [motion design skill](skills/cinematic-motion-design/SKILL.md) and local FFmpeg produced a 20-second Gameplay-to-HUD proof from the original take and two tagged source excerpts. Codex 0.172.0 with GPT-6.2 Astra at high effort completed the export in 437.95 seconds. It reported 879,672 input tokens, including 810,112 cached, and 10,181 output tokens. The initial Windows sandbox misconfiguration cost 31.96 seconds and produced no export. The replacement used the verified workspace sandbox.

The edit kept the map and evidence panel at a fixed scale, explained the rule in a dedicated reading beat, and underlined the dependency argument after the full declaration appeared. Frame stepping exposed three one-frame blank maps during the opening selection despite zero dropped frames in Chrome. Local review moved the opening after the flashes, kept the real scroll to the witness, and replaced the scratch excerpt names with source filenames and line numbers. The 18.56-second revision decoded all 464 frames at 1080p and 25 fps and played at 1× with zero drops. Separate 7.48 and 8.22-second renders matched byte for byte. The native view held the same frame for 13 seconds, or 325 of 464 frames, behind changing source overlays. The operator rejected the cut for its static hold and extra information.

A local nine-second recut opened on the recorded Review scroll, used the whole app viewport, and revealed the rule and declaration in one compact callout. The native hold fell to 3.80 seconds, or 95 of 225 frames. Two renders took 3.14 and 3.10 seconds and matched byte for byte. Chrome played the recut at 1× with zero drops. The operator rejected it as an improvement to the full walkthrough and retained the 80.56-second release as the creative benchmark. The HyperFrames comparison was retired before execution. First-watch comprehension remains unverified.

The trials exposed why a revision needs the accepted cut as its starting point. In this demo the path from the map to the code and back showed what the product does. The source callout made the rule and declaration readable in frame review. The longer holds weakened the journey the operator wanted. Preserve motion that carries the product story and judge any new emphasis in the complete film at delivery speed. Frame stepping and playback telemetry supplied distinct evidence for the native flashes and delivery performance. General improvement from the motion-design skill remains unverified.

### 2026-11-30 — Creative direction and revision guidance

The [motion design skill](skills/cinematic-motion-design/SKILL.md) now asks for an intended viewer experience and visual idea, protects accepted cuts as creative baselines, and directs the timing of authored and secondary motion around one focal action. It favors native motion and shorter copy before extending a hold. Its review distinguishes whole-film judgment, frame-level defect diagnosis, and technical delivery checks. The editing and choreography guidance draws on [Murch's editing criteria](https://bpb-us-w2.wpmucdn.com/portfolio.newschool.edu/dist/2/14941/files/2017/06/Murch-Walter-in-the-blink-of-an-eye-RULEofSIX-1tly3uz.pdf), [IBM's animation principles](https://www.ibm.com/design/language/animation/classic-principles/), [Material Design's choreography guidance](https://m1.material.io/motion/choreography.html), and [School of Motion's production workflow](https://schoolofmotion.com/blog/guide-completing-motion-design-project).

These are instruction changes informed by the recorded trials. Their effects on agent behavior and cinematic quality remain unverified under the [cinematic evaluation protocol](tests/evaluation/README.md#cinematic-motion-design).

### 2026-11-30 — Audiovisual timing and mix guidance

The [Match sound to footage](skills/cinematic-motion-design/SKILL.md#match-sound-to-footage) section now covers auditioning tracks against representative raw footage, testing selected cues in a rough edit, and mapping picture and sound through one timeline into the final mix. Early music selection applies when music leads the film. The guidance draws on [Larry Jordan's motion-graphics workflow](https://larryjordan.com/articles/create-the-audio-first-for-a-motion-graphic-video/), [Adobe's footage and music walkthrough](https://www.adobe.com/learn/premiere-pro/web/add-music-to-travel-videos), and [Frame.io's final-mix guidance](https://workflow.frame.io/guide#final-mix).

This is practice-informed guidance. The Laniakea trials were silent, so effects on agent behavior, synchronization, and cinematic quality remain unverified.

### 2026-11-30 — Guided production checkpoints

The [Approval checkpoints](skills/cinematic-motion-design/SKILL.md#approval-checkpoints) section now prompts for approval of the rough timeline, raw selects with trim handles, sound direction, complete rough composition, and checked export when the user directs the film. For music-led work the selected track shapes the rough assembly before picture timing is locked. The checkpoints describe the intended workflow. Observed approval behavior and creative outcomes remain unverified.

### 2026-11-30 — Laniakea sound-on production and finishing

In the guided follow-up, the operator approved a title sample before it was applied across the cut and reviewed the closing transition in context. A rough assembly required a correction to restore all requested shots. A later replacement take made the flow from module to namespace, source groups, and functions explicit. The approved 89.08-second cut retained five chapters, four individual findings, and the closing return. The 1080p60 master used the approved stereo stream.

The early opening take was 1280 × 720 at approximately 0.73 Mbps. Its 1080p preview showed soft text and blocky gradients. A later tab capture probe established native image size and motion cadence before the final takes. Frame inspection found an isolated map redraw in one of the new takes. The delivered master decoded all 5,345 frames and completed 1× Chrome playback with zero reported drops.

The [capture probe](skills/cinematic-capture-director/SKILL.md#8-pick-the-adapter-by-what-the-shot-must-prove), [treatment sample](skills/cinematic-motion-design/SKILL.md#creative-direction), and [approved edit check](skills/cinematic-motion-design/SKILL.md#review-the-export) reflect those observations. This was one guided production. The effect of the revised instructions on a fresh agent remains unverified.
