# Cinematic motion design skill

**Status:** CLOSED — the skill shipped and the delivered Laniakea walkthrough superseded the planned Fit transition experiment.

- **Scope:** Standalone motion design skill, Laniakea trials, and the retired Fit transition experiment
- **Stable documentation owner:** [Agent skills](../../agents/README.md#skills)

## Contents

- [Full-release revision](#full-release-revision)
- [Goal and authority](#goal)
- [Evidence and architecture](#verified-evidence)
- [Design and invariants](#decision)
- [Implementation and verification](#implementation-tasks)
- [Laniakea pilot](#laniakea-pilot)
- [Prior short-study investigation](#follow-up-investigation)
- [Retired renderer comparison](#fixed-timeline-renderer-comparison)
- [Review record](#review-record)

## Goal

Give agents a standalone workflow for planning, editing, and reviewing films. The Laniakea
trials used the walkthrough to test navigation continuity and emphasis while preserving real
product interactions, four Review findings, and the return to the map. D14 retires the
remaining experiment on the original release.

## Authority register

### Operator decisions

- **D1** Evaluate the reviewer’s feedback against the system and apply valid code or documentation fixes.
  - Effect: authorizes bounded repository changes after investigation.
  - Reason: Fix issues affecting current functionality or future scalability.
  - Date/source: 2026-11-30 operator request.
- **D2** Keep the new skill task-specific and independent. Compose with other skills only when the task requires their expertise, and share guidance where it has an actual common owner.
  - Effect: the film skill can work from supplied material and the capture workflow can run on its own.
  - Reason: not stated.
  - Date/source: 2026-11-30 operator request.
- **D3** Focus the Laniakea evaluation on Codex.
  - Effect: every production session and any model-based judging session uses Codex.
  - Reason: not stated.
  - Date/source: 2026-11-30 operator follow-up.
- **D4** Require a reviewer PASS and the operator's explicit go before running the evaluation.
  - Effect: the reviewed scope gates evaluation setup and execution. A reviewer verdict carries no execution authority.
  - Reason: not stated.
  - Date/source: 2026-11-30 operator follow-up.
- **D5** Use the existing Laniakea demo as a medium task and aim to improve the existing final edit, especially continuity and emphasis.
  - Effect: the original native take is the input and the release export is the benchmark.
  - Reason: not stated.
  - Date/source: 2026-11-30 operator evaluation request.
- **D6** Keep a history of skill checks and improvements using the existing examples.
  - Effect: report observed results in the repository's existing history owner.
  - Reason: not stated.
  - Date/source: 2026-11-30 operator evaluation request.
- **D7** Finalize the proposal around one practical edit using the existing editor and one focused Shotcraft example. Keep third-party skills separate and use proven, reusable techniques to improve the base skill.
  - Effect: the pilot replaces the proposed multi-workflow matrix. Any permanent reference adoption is a separate decision.
  - Reason: avoid unnecessary testing and machinery before learning from a real edit.
  - Date/source: 2026-11-30 operator follow-up accepting the final recommendation.
- **D8** Proceed with the reviewed Laniakea pilot under D3–D7. Prioritize cinematic quality, seamless continuity, intentional emphasis, and viewer comprehension. Preserve the baseline and record the result, costs, and techniques that helped. Keep the infrastructure and permanent integrations within the reviewed scope.
  - Effect: records reviewer PASS, closes Q1, and authorizes the single production pilot.
  - Reason: not stated.
  - Date/source: 2026-11-30 operator approval of the reviewed pilot.
- **D9** Reopen this todo, record the investigation of the pilot's visual quality and how it presents the Review findings, and propose next steps.
  - Effect: authorizes updating this plan. D8 covered the completed pilot. Q2 gates follow-up production.
  - Reason: the operator observed jitter, weak emphasis and possible confusion with Unreal build errors.
  - Date/source: 2026-11-30 operator follow-up.
- **D13 [SUPERSEDED IN PART by D14 — Fit transition revision]** Return to the existing final Laniakea walkthrough as the benchmark. Record the short studies as rejected and prepare one full-release revision for review, starting with the demonstrated Fit interruption. Defer HyperFrames until the existing route has a concrete limitation.
  - Supersedes: D10, D11 and D12 for the remaining follow-up work.
  - Effect: authorizes this todo revision. D4 still governs execution of the new scope through Q3.
  - Reason: the standalone cuts lost the flow that worked in the full release and were worse for the demonstration goal.
  - Date/source: 2026-11-30 operator correction and instruction to proceed with the plan update.
- **D14** Close this todo as superseded.
  - Supersedes: D13's planned Fit transition revision of the original release.
  - Effect: retires the old-cut experiment and closes Q3. The short-study outcomes and HyperFrames deferral from D13 still stand.
  - Reason: the delivered walkthrough superseded the planned experiment.
  - Date/source: 2026-12-08 operator confirmation.

### No longer binding

- **D10 [SUPERSEDED by D13]** Add HyperFrames to the follow-up comparison using the same prompt and timeline. Research other credible contenders and update this todo.
  - Effect: authorizes the plan update and upstream research. Q2 gates execution. D7 still governs the recorded pilot.
  - Reason: see whether HyperFrames produces a materially better result on the same edit.
  - Date/source: 2026-11-30 operator follow-up.
- **D11 [SUPERSEDED by D13]** Proceed with the reviewed FFmpeg study and fixed-timeline HyperFrames comparison.
  - Effect: closes Q2 and authorizes the two bounded Codex runs in the reviewed sequence.
  - Reason: not stated.
  - Date/source: 2026-11-30 operator GO.
- **D12 [SUPERSEDED by D13]** Recut the study to demonstrate quickly and seamlessly how Laniakea helps. Remove the extra information line that takes up space.
  - Effect: refines the visual brief for the short study and its fixed-timeline comparison.
  - Reason: the operator found the visible holds and extra information distracting.
  - Date/source: 2026-11-30 operator review of the FFmpeg study.

### Operator gate

- **Q1 [CLOSED by D8]** After the reviewer records PASS, does the operator explicitly authorize the reviewed evaluation scope? Gates setup and execution under D4.
- **Q2 [CLOSED by D11]** After the reviewer records PASS on the follow-up, does the operator explicitly authorize its scenario and execution scope? Gates follow-up production under D4.
- **Q3 [CLOSED by D14 — experiment retired]** After the reviewer records PASS on the full-release revision plan, does the operator explicitly authorize that scope? Gates candidate setup and rendering under D4.

### Working assumptions

- **A1 [ACTIVE]** Use the reviewer’s proposed skill name and select an editor from the project’s available tools.
- **A2 [REJECTED by evidence]** Start with four fresh production sessions, one per setup, and two blind scoring passes. Judge this as a first comparison on one fixture.
  - The upstream entrypoints overlap on story, pacing and titles. The full-skill arms also change the renderer, so they answer a workflow selection question beyond D7.
- **A3 [RESOLVED by D8]** Use the Shotcraft paper title-card example for one Review or comparison beat. Test the timing of the cue and its reading hold against the native action.

## Non-goals

The retired D13 experiment was scoped to a local edit of the existing release. A renderer
trial, new capture, application changes, title redesign, and release promotion were outside
that experiment.

## Verified evidence

- **Fact.** The [capture workflow](../../agents/skills/cinematic-capture-director/SKILL.md) already has an editorial spine for scouting and ends at authenticated raw takes. The [browser skill](../../agents/skills/drive-browser/SKILL.md) owns browser operation and documents video recording. The [frontend design skill](../../agents/skills/frontend-design/SKILL.md) addresses product interfaces.
- **Fact.** The [lifecycle wiring](../../agents/lifecycle/README.md) and [Pi package](../../agents/package.json) discover canonical skill entries. The [source manifest](../../tools/source-manifest.json) requires a separate admission for a new skill file.
- **Fact.** The [frontend design rollout](2026-11-25_1921-product-design-workflow.md#review-record) recorded native skill selection and comparative visual quality as distinct results.
- **Refuted.** The proposed Playwright and FFmpeg route has no GenosAI production owner. `git grep -in -E 'ffmpeg|hyperframes|shotcraft|laniakea'` finds no such pipeline in the baseline. Playwright recording is documented, with editing left to the project.
- **Inference.** Whole-film design belongs in a separate skill because planning and editing can start with footage from any supported project or with supplied clips.
- **Fact.** The Laniakea demo handoff and chapter board identify one native take and a release export. `ffprobe` reported 82.48 seconds at 1280 × 720 for the raw take and 80.56 seconds at 1920 × 1080 for the release, both 25 fps. The handoff identifies an empty-canvas passage near 00:30 in the release.
- **Fact.** Laniakea's `guide.md` requires four findings. `chapters/board.md` and `chapters/final/verification.json` establish their coverage and the rest of the release journey. Both media files match the SHA-256 values in the verification record.
- **Fact.** Laniakea's `chapters/final/edit.py` uses local FFmpeg and ffprobe. It binds the release's source window, title assets, cue times, and output path, so the script belongs with the baseline evidence.
- **Fact.** BytePilot reports adapting the Shotcraft paper title-card recipe to cue the approval step in a published demo. The Cling developer reports using HyperFrames for draft product demos followed by substantial polishing. [BytePilot production notes](https://www.bytepilot.co/blog/create-video-shot-catering-hospitality-workflows) · [Cling production account](https://news.ycombinator.com/item?id=50113416)
- **Unverified.** Whether the proposed edit improves Laniakea's continuity or emphasis, and which techniques would transfer to other films.

## Current architecture and source of truth

[Agent skills](../../agents/README.md#skills) routes to independent methods. The project owns the
runtime and its approved capture and render paths. The [evaluation guide](../../agents/tests/evaluation/README.md)
owns evidence for native selection and comparative quality.

## Problem and root cause

The [motion design entrypoint](../../agents/skills/cinematic-motion-design/SKILL.md) gives agents a
method for coordinating evidence, continuity, titles, holds and sound on a timeline. Discovery
and packaging are verified. The recorded trials evaluated continuity through empty-canvas
travel and emphasis on the evidence. The later guided production delivered a walkthrough
using replacement footage.

## Decision

The standalone entrypoint owns editorial planning and editing under D1 and D2. Laniakea
owns the release source and render route. D14 retires the [full-release revision](#full-release-revision).

### Premise / KISS gate

The planned experiment reused the existing FFmpeg edit's source window, artwork and cue
timings in one isolated candidate. Its full-film comparison would have tested the local
transition change.

### Alternatives considered

Extending capture would add edit guidance to stills and camera-only requests and make reuse from
finished footage harder to discover. Vendoring recipes would add version and license maintenance
before demonstrating recurring value. The complete [Shotcraft workflow](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/pipeline.md)
and [HyperFrames workflow](https://github.com/heygen-com/hyperframes/blob/main/skills/hyperframes/SKILL.md)
both own whole-film decisions and bring their own renderer. An end-to-end comparison would
answer which production workflow to choose. Reserve it for that decision if it arises.

## Required invariants

1. Each skill is useful on its own. Task needs determine whether capture or browser mechanics participate.
2. Runtime claims trace to authentic footage with source ranges. Editing preserves the meaning of recorded behavior.
3. The final timing follows readable evidence and preserves continuous motion when continuity proves a claim.
4. Canonical skill discovery and public-source admission use the existing provider and release owners.

## Implementation tasks

- [x] Write the standalone planning, rough cut and final review workflow.
- [x] Reuse a supplied editorial brief in capture and scope take metadata to the capture route.
- [x] Admit and route the new entry. Document comparative verification in the evaluation owner.
- [x] Verify links, catalog discovery, source distribution and synthetic installer coverage.
- [x] Record the plan reviewer verdict and resolve Q1 under D4.
- [x] Freeze the pilot inputs and use one fresh Codex production session after Q1 closes.
- [x] Review the candidate against the release and record the outcome under D6.
- [x] Inspect the reported motion and narrative issues against the raw take, release, pilot and sample policy under D9.
- [x] Obtain reviewer PASS and resolve Q2 for the focused study and comparison.
- [x] Supply the pinned inputs and produce the FFmpeg study using the shared brief.
- [x] Record the short studies as rejected and the fixed-timeline comparison as retired under D13.

Retired under D14. The following steps remain unchecked as experiment history.

- [ ] Record reviewer PASS and resolve Q3 for the full-release revision.
- [ ] Produce an isolated candidate from the existing release edit and verify its changed seam and full coverage.
- [ ] Compare the two full edits at normal speed and record the keep-or-reject decision and cost under D6.

## Full-release revision

This is the retired D13 procedure, retained as experiment history.

**Baseline.** Use Laniakea's ignored `tmp/demo/chapters/final/` as the source. Its
`Laniakea-v1.0.0-final.mp4` is the 80.56-second benchmark at 1080p and 25 fps. The
release and `final.webm` match their hashes in `verification.json`. All six graphics
sequences referenced by `edit.py` are present. `chapters/board.md` and `session.md`
define the full walkthrough and its existing proof.

**Known-bad control.** The release starts at raw frame 6. At release frame 754 (30.16 s)
the Fit overview briefly blanks the map. At frame 755 (30.20 s) the old purple graph
returns under the Overview breadcrumb. Those frames map to raw 760 and 761. A coherent
code view with Fit under the cursor is visible at release frame 752 and the overview
is coherent at frame 768. The release and raw frame strips are in ignored
`tmp/laniakea-video-audit/`. The blank and stale frames establish a clip defect.
The live viewer or capture cause remains unverified.

1. After Q3 closes, watch the original release through at 1× before changing the edit.
   Note where the viewer loses their place and what the map-to-code journey, framing
   and rhythm already communicate. Copy `edit.py`, its raw take and metadata, and the
   existing title inputs into an ignored candidate workspace with the same relative
   layout. Redirect its outputs to candidate paths before running it. The archived
   script writes the release media, graph and verification receipt beside itself.
2. Try the smallest recorded-view cut around Fit. Scout from release frames 752 and
   768 as the initial seam anchors. Verify the relationship between the cursor,
   breadcrumb and map at both ends. Keep the native return if the cut obscures the
   action or makes the spatial jump feel worse. Map later source marks and existing cue
   times through the cut, preserving their relation to the visible action. Record any
   omitted marks and the retained source ranges.
3. Watch the full cut at 1×. Make a small timing adjustment to the existing Review cue
   only if full playback shows that viewers miss the finding or the evaluated witness.
   Keep the original scope, visual language and all four findings. Deliver one candidate
   and its editable script.

**Acceptance.** Step both exports through the changed seam and confirm the blank and
stale graph are absent from the candidate if the seam change is retained. Check title
alignment, all four findings, the return and close against the chapter board, and verify
format, end-to-end decode, playback at 1×, baseline hashes, and a fresh rerender. Use a
full-length 1× comparison with labels hidden where practical. Record the continuity and
clarity judgment with timecodes and the production cost. Use first-watch responses for
any claimed comprehension gain. If the whole candidate fails to improve the release,
record the result and retain the release. Keep defects outside the edit and their causes
open in the evidence record.

## Test-first and verification plan

### Red evidence

- **Acceptance proxy.** An exact-name assertion using `skilltree.skills()` fails on the baseline while the capture and browser entries resolve. This establishes missing catalog coverage.
- **Reviewer judgment.** Read the baseline milestones against an edit-only brief, a continuous runtime demonstration and a standalone capture request. The existing skills give capture instructions but supply no whole-film edit workflow.

### Green evidence

Repeat the catalog assertion, run the skill validator, `make check`, `make test`, and
`make public-check`. Check the exported source via synthetic provider discovery. Use the
[cinematic evaluation guide](../../agents/tests/evaluation/README.md#cinematic-motion-design) for
judging continuity, readability and evidence. The pilot compares two outputs on one fixture.

## Laniakea pilot

Use the public relay sample footage from Laniakea's local `tmp/demo` under D5. Resolve paths
relative to that demo directory. Copy `chapters/final/final.webm` into the worker's disposable
workspace. Keep the release export, its edit script `chapters/final/edit.py`, and the baseline
titles and timings with the reviewer. Record the raw and release hashes, GenosAI skill content
hash, Codex model and effort, FFmpeg version, and Shotcraft reference revision in a private receipt.

**Worker brief.** Re-edit the supplied navigation take into a release-ready product demo. Preserve
the coverage below, drawn from the demo guide and release chapter board. Choose presentation,
order, and timing where the recording supports the continuity. Make decisive actions and results
readable at 1×.

| Required beat | Evidence the viewer can see |
|---|---|
| Establish the map and trace a recorded dependency | Overview, directional flows, and the evaluated `SampleHUD` to `SampleCore` module reference |
| Navigate from modules into C++ | Public/private organization, the public `SampleRelayScore.h` breadcrumb and functions, and the statically resolved `CalculateScore` to `NormalizeRelayScore` call |
| Forbidden dependency error | The Review finding and the evaluated `SampleGameplay` to `SampleHUD` dependency witness |
| Legacy module cycle error | The Review finding and both declared dependencies between `SampleLegacySession` and `SampleLegacyStats` |
| C++ module-access warning | The Review finding for `SampleLegacyStats` to `SampleCore` and its exact statically resolved call |
| Duplicated code warning | `Compare matches` shows the highlighted `SampleRelayDisplay.cpp` and `SampleRelayScore.cpp` ranges, 147 matching tokens, and both recorded hash matches |
| Return and close | `Back to map` restores the same scope, zoom, and pan. The closing overview identifies Laniakea, its open-source and local-first operation, Unreal Engine C++ on Windows, and the project URL. |

Deliver a 1080p, 25 fps MP4 and a short timeline mapping each required beat to its source and
output ranges. Include the candidate's edit script or editable composition, any inputs it needs
beyond the supplied take, and the exact local command to reproduce the export.

**Production.** Explicitly supply [cinematic motion design](../../agents/skills/cinematic-motion-design/SKILL.md)
and the [Shotcraft paper title-card example](https://github.com/Vincentwei1021/video-shotcraft/blob/main/references/shots/typography/paper-title-card.md)
to one fresh Codex session. Apply A3 to the existing project visual language and keep product
evidence visible. Follow the project's local FFmpeg and ffprobe route. Probe the take, preserve
its frame rate, size the export, and check that it decodes. Reuse a project helper when it works
independently of the baseline's creative inputs. Keep candidate outputs in the disposable
workspace. Record where Codex used the example and the time and operator interventions required.
If the title cue would hurt continuity, record that judgment. Report any native camera limitation
the edit cannot resolve while preserving the meaning of the movement. Document any tool or input
blocker that cannot be resolved within the approved scope.

**Output review.** Watch the two exports at the same size and 1× speed with their labels hidden.
Record what the viewer understood, where they lost orientation, and whether they had enough time
to read the key evidence. Check each required beat against the timeline and raw take. Prefer the
new cut only if every beat remains legible and it improves continuity or emphasis while preserving
the other. Re-run the supplied render command in a fresh output directory with the declared inputs.
Verify the reproduced export decodes and matches the delivered format, frame count, and evidence
timing. Review joins against the raw take. Record the outcome even if the release is stronger.
Any improvement belongs to this cut as a whole.

**Plan review.** Apply the [review contract](../../agents/skills/.shared/review-contract.md) and
[engineering principles](../../agents/skills/.shared/engineering-change-principles.md). Check the
release coverage, baseline isolation, reproducible delivery, and authority register. Record the
verdict against this revision. Begin setup and execution after the reviewer records PASS and Q1
closes under D4.

## Follow-up investigation

This section records the investigation and proposal for the rejected short studies.
The [full-release revision](#full-release-revision) records the later D13 plan, retired under D14.

### Observed failures

- **Source continuity.** The inspector vanishes for two frames at 13.96–14.00 in the raw
  `chapters/final/final.webm` and returns at 14.04. The same flicker appears at 13.72–13.76
  in the release and 14.84–14.88 in the pilot. The raw Fit move briefly shows an empty canvas
  at 30.40, then shows the previous graph under the Overview breadcrumb before the map
  settles. Landmarks pause and jump during the raw Legacy approach around 41.20–41.36.
  These transitions precede editing. Their underlying cause in the live viewer, interaction
  or recording path remains unverified.
- **Editorial emphasis.** Around 06.60–07.08 the pilot resizes and repositions the map and
  inspector together. The source-matched moment in the release holds the desktop steady. Enlarged
  evidence reads better in stills. The repeated reframing competes with reading, and a
  first-watch comprehension gain remains unverified.
- **Review classification.** At Laniakea `v1.0.0`, `sample/SampleProject/review.rules.json`
  forbids the real `SampleGameplay` to `SampleHUD` dependency because relay scoring must
  work without presentation. The Legacy modules explicitly allow their cycle in Unreal via
  `CircularlyReferencedDependentModules`. The sample's acyclic rule flags it. The sample
  walkthrough records a successful build for the raw-include warning. The duplicate-source
  warning comes from matching tokens. These are Laniakea Review findings. Opening Unreal
  Editor does not run the sample's Laniakea rules. The film needs to make that distinction
  legible by showing the rule and its source witness together.

The pilot sampled wide intervals and checked selected edit seams. Those checks missed short
defects inside shots. Zero dropped playback frames established decode and presentation
performance. The ignored audit workspace holds `descent-40ms.jpg`, `fit-40ms.jpg`,
`legacy-40ms.jpg`, `spread-motion.jpg` and `motion.json`.

### Proposed next pass

**Inputs.** Use `chapters/final/final.webm` from the Laniakea demo and verify its hash against
`chapters/final/verification.json`. `final.json` records version 1.0.0, the finding at 32.403
and its evaluated reference at 35.568. The 31.68–39.80 section shows the finding and the
evaluated witness, with the rule details collapsed in the sampled frames. Supply the exact
`gameplay-independent-of-presentation` rule and `PrivateDependencyModuleNames.Add("SampleHUD")`
line as source excerpts from commit `b54b64cbdd4d707ae034de1e56bc98595eeaabb0` (`v1.0.0`).
Check their edge, configuration and declaration against the recorded finding. Record commit,
path, line range and hash in the private input receipt. Hand the same excerpts to both routes.
[Tagged Review policy](https://github.com/6r0m/laniakea/blob/b54b64cbdd4d707ae034de1e56bc98595eeaabb0/sample/SampleProject/review.rules.json#L5-L10) ·
[Tagged module declaration](https://github.com/6r0m/laniakea/blob/b54b64cbdd4d707ae034de1e56bc98595eeaabb0/sample/SampleProject/Plugins/Sample/SampleGameplay/Source/SampleGameplay/SampleGameplay.Build.cs#L11)

**Shared brief.**

> Make a short proof for Unreal C++ developers. Show that Laniakea flags relay scoring's HUD
> dependency, explain why the project requires scoring to work without presentation, then guide
> the eye to the exact dependency declaration. Lead with the app's recorded Review interaction
> and keep the full view visible at a stable scale. Use one compact callout after the witness
> settles to show the rule and declaration as labeled source excerpts with their filenames.
> Keep the demonstration brief. Use recorded footage for all product interactions. Deliver a
> silent 1080p, 25 fps MP4 with editable source and a source-to-output timeline.

Use one fresh Codex session with `cinematic-motion-design` and the existing FFmpeg route.
Scout at 1× and step through relevant transitions. Let the skill choose exact ranges, cue
timings and holds. Compare the same beat from the full release as context. If the source
prevents a clean proof, record the specific gap and stop for a separate decision on recapture
or viewer diagnosis. A full release replacement needs the original coverage of all four findings.

### Acceptance matrix

| Check | Known failure or uncertainty | Required evidence |
|---|---|---|
| Study continuity | Recorded motion or panel changes used in the proof | Watch at 1× and step through the transitions actually used. Labels stay in sync, movement is continuous where it carries evidence, and the witness stays visible through the reading hold. |
| Editorial emphasis | Map and inspector reflow together as reading starts | Compare the same source beat in both cuts at 1×. One cue leads to the settled witness while surrounding context stays stable. |
| Product accuracy | Review errors can be mistaken for Unreal build or launch failures | Trace on-screen copy to the tagged source excerpts and to the recorded finding. Identify the excerpts as editorial material and the finding as a project architecture policy violation. |
| Viewer comprehension | A legible still does not establish first-watch understanding | After one normal-speed watch, ask a fresh viewer what was flagged, why it matters and where to verify it. Record whether they recall the dependency, distinguish the policy finding from a build failure, and locate the build rule without hints. |

Record for each original defect (hover flicker, Fit blank and stale graph, stepped Legacy move)
whether its source range and behavior were exercised. Mark omitted defects
**NOT EXERCISED / UNVERIFIED** for full-film navigation. A stable excerpt can demonstrate
emphasis and readability within that excerpt. Use the existing reproducibility and playback
checks before accepting the study. Reviewer PASS and Q2 are required before either render.

## Fixed-timeline renderer comparison

This proposal was retired under D13 before HyperFrames execution. The research and
comparison design remain here as history.

Under D10, use the accepted FFmpeg study as the baseline. Freeze its human-readable timeline
and use the same shared brief, skill revision, Codex model and effort, input footage, excerpts,
copy, source ranges, output frame ranges, cue windows and total duration. Give a fresh Codex
session the brief, inputs, timeline and HyperFrames' technical documentation. Let it realize the
same composition with renderer-specific easing and typography within the fixed cue windows.
Keep the FFmpeg script, scorecard and rendered baseline with the reviewer.

Use a pinned HyperFrames CLI version in the disposable workspace with local Node, Chromium
and FFmpeg. Smoke-test the exact VP8 source and 25 fps timing before making the comparison cut.
Keep setup and rerenders local. Capture dependency and runtime versions, editable HTML, the
render command, and hashes for both inputs and exports. This needs no shared timeline format
or framework integration. [HyperFrames composition model](https://github.com/heygen-com/hyperframes/blob/main/docs/developers/overview.mdx) ·
[HyperFrames CLI render options](https://github.com/heygen-com/hyperframes/blob/main/docs/packages/cli.mdx#render)

Compare the two cuts with renderer labels hidden at the same delivery size and speed. Verify
source frames, cue timing and output format before scoring. Use the pilot's moving panels as
a check that the rubric catches competing emphasis. Record a material quality win only when
the same beat is visibly smoother or the witness is easier to follow at 1× without losing
accuracy. Cite its timecode and reason.
Use a fresh viewer per cut for any first-watch comprehension comparison.
Record setup, authoring, render and recovery time separately, plus model usage and operator
interventions. Keep the shared editorial planning cost distinct from implementation time.
A cost win at comparable quality and a visual quality win are different results. This
compares two implementations of one beat. Independent timeline design and whole-film
navigation remain unverified.

### Other contenders

- **Remotion** can composite and trim footage in React. It led HyperFrames in one published
  same-source editing pilot with one talking-head clip, a different model and one judge.
  Keep it as a future editing candidate and check license fit before any trial.
  [Remotion media docs](https://www.remotion.dev/docs/media/video) · [License](https://www.remotion.dev/docs/license) ·
  [Same-source experiment](https://github.com/intelligent-iterations/agentic-video-editing#what-did-the-judge-prefer)
- **GiveMotion** reports wins on some timing and motion briefs against both frameworks.
  The project's small, model-judged tests use frames and 10 fps strips, so they provide
  a lead for cue animation with first-watch comprehension still unmeasured.
  [GiveMotion experiment notes](https://github.com/givemotion/givemotion)
- **Clipkit** reports faster renders on its own workloads. That result is a lead if
  throughput becomes the problem. It provides no evidence about reading the Review witness.
  [Clipkit benchmark and methodology](https://www.clipkit.dev/bench)

The web scan found no comparable evidence that another tool would improve this Laniakea
beat. D13 defers a comparison until the existing route has a concrete limitation.

## Documentation plan

The skill owns its method. The [agents README](../../agents/README.md#skills) owns composition and
navigation. The evaluation guide owns the protocol. The source manifest owns artifact admission.
Under D6, [skill improvement history](../../agents/skill-improvements.md) records the tested revisions,
results, costs and limits. Keep source copies, exports, scorecards and detailed receipts private.

## Completion criteria

The self-contained skill is discoverable, its export matches source, and focused checks preserve
the existing capture and browser workflows. Close the pilot after recording the observed result
of reviewing the candidate against the release. If execution is blocked, record the evidence and
leave film quality unverified. Record any technique worth trying again under D6. Repeated
usefulness can support a later proposal to pin a reference with its provenance and license. A
renderer choice remains local to the Laniakea study.

- **Retired Laniakea release experiment.** The original criteria called for comparing both
  complete films at 1× and recording the keep-or-reject decision, evidence and cost under D6.
  Acceptance would have required an improved full film and a cleaner Fit transition.
- **GenosAI skill evaluation.** General cinematic improvement remains **UNVERIFIED**.
  The guided production supplies case evidence. A general quality claim needs comparative
  creative results under the
  [cinematic evaluation protocol](../../agents/tests/evaluation/README.md#cinematic-motion-design).

## Review record

### 2026-11-30 - Architecture review

- D1 and D2 recorded. Whole-film ownership fits a separate, renderer-independent skill.
- The baseline catalog assertion reproduced the missing entry. Local implementation follows D1.

### 2026-11-30 - Local verification

- The catalog assertion, skill validator, `make check` and `make public-check` passed.
- The extracted source retained the three skill files byte for byte. Artifact privacy checks and native Windows Codex catalog discovery passed.
- `make test` passed on the independently extracted WSL artifact with 313 tests reported and 21 skipped. The first run on the Windows-mounted checkout was stopped to move the suite to the native WSL filesystem.
- Comparative rendered quality and task-driven selection remain unverified.

### 2026-11-30 - Evaluation scope

- D3–D6 recorded. The earlier two-client recommendation is replaced by A2 under D3.
- The Laniakea handoff, chapter board and media metadata establish the fixture and release benchmark.
- Reviewer PASS for this evaluation plan is pending. Q1 remains open.

### 2026-11-30 - Reviewer handoff

- D7 recorded. The first pilot uses one worker and the existing renderer, with one upstream craft example.
- The review scope is the pilot in this revision. Reviewer PASS and Q1 remain pending.

### 2026-11-30 - Pilot contract review corrections

- Reviewer PATCH upheld the skill architecture and requested two pilot fixes. The worker brief
  now preserves the release evidence, including all four findings. The delivery contract adds a
  reproducible local edit with an independent re-render check.
- The release script's input, timing, and output bindings confirm that its reusable parts are
  production techniques. The baseline script stays with the reviewer. The Shotcraft reference
  remains optional guidance for the treatment of a beat.
- Raw and release media hashes matched their verification record. Reviewer PASS on this
  revision and Q1 remain pending.

### 2026-11-30 - Pilot approval

- The operator supplied reviewer PASS and authorized the pilot. D8 closes Q1.

### 2026-11-30 - Pilot result

- One fresh Codex session delivered the candidate MP4, source-to-output timeline, and a local
  FFmpeg render script. The raw and release SHA-256 values match the preflight receipt.
- Unlabeled frame review favored the candidate for evidence readability and the release for a
  continuous full-app view. Full-size proof frames and samples across the four trimmed joins
  confirmed the required coverage and showed stable landmarks. The native empty-canvas flight
  remains visible. The pilot established an alternate explainer with a clearer evidence layout.
- `python -B render.py <fresh-output-path>` produced a byte-identical candidate. FFmpeg decoded all
  2,191 frames. The existing Chromium playback check ran both cuts at 1920 × 1080 and 1× with
  zero dropped frames. Visual judgment used sampled frames and joins. Human first-watch response
  remains unverified.
- The [skill improvement history](../../agents/skill-improvements.md#2026-11-30--laniakea-edit-pilot)
  records the measured production costs, creative results, and limits. Media and the detailed
  pilot receipt stay in the ignored evaluation workspace.

### 2026-11-30 - Follow-up investigation

- D9 reopens the todo. Frame inspection confirmed source continuity defects and an editorial
  reflow that competes with reading. The sample rules and module declarations establish the
  Review findings' meaning. The pilot's technical verification stands and cinematic
  acceptance remains open.
- The focused proof and acceptance matrix are proposed for review. Q2 remains open.

### 2026-11-30 - Reviewer corrections and renderer comparison

- Accepted P1. Sampled the actual raw Review beat and checked the rule and declaration at
  the recorded release tag. The isolated worker needs the two source excerpts to show the
  exact rationale and declaration.
- Accepted P2. The study now records which navigation defects it exercises. The earlier
  source observations remain open outside the tested ranges.
- The pilot shows autonomous completion once. Improvement in autonomy over a previous
  process remains unverified without a matched run. The baked-in glitches also leave the
  causal role of recording cadence unverified.
- D10 adds one HyperFrames comparison after the FFmpeg study passes. The plan keeps D2 and
  D7 intact. Reviewer PASS and Q2 remain pending for the revised scope.

### 2026-11-30 - Follow-up reviewer PASS

- The reviewer passed the short FFmpeg study and fixed-timeline HyperFrames comparison.
  The raw and release hashes still match the archived receipt, and the sample tag still
  resolves to the pinned commit. Q2 awaits the operator's explicit GO under D4.

### 2026-11-30 - Follow-up approval

- D11 closes Q2 after reviewer PASS. Start with the short FFmpeg study.

### 2026-11-30 - FFmpeg study ready for first watch

- The 18.56-second study uses source 32.44–38.00 for the live Review proof, then holds
  the settled witness behind the labeled policy and declaration. The first native cut
  contained three one-frame graph blanks at source 31.40, 31.88 and 32.20. Frame-by-frame
  inspection caught all three. The revised opening starts after them and preserves the
  recorded scroll to the witness. The earlier hover, Fit and Legacy defects were
  **NOT EXERCISED / UNVERIFIED** for full-film navigation.
- The initial Codex session ended without an export after the Windows sandbox refused
  workspace reads. A local read/write probe using the supported workspace sandbox passed
  before the replacement. The replacement delivered an editable 20-second cut. Local
  review corrected the source labels and policy framing, then trimmed the native opening.
- FFprobe verified 464 1080p frames on the 40 ms grid. FFmpeg decoded the whole silent
  export, two local renders matched SHA-256 and installed Chrome played it at 1× with
  zero drops. The source and excerpt hashes match the input receipt. Artifacts remain
  in ignored `tmp/laniakea-cinematic-study/review-final/`.
- First-watch comprehension and perceived pacing are pending. Keep the timeline
  provisional until the study passes. The HyperFrames comparison follows that gate.
  [Skill improvement history](../../agents/skill-improvements.md#2026-11-30--laniakea-proof-study)

### 2026-11-30 - Operator pacing and layout correction

- The operator rejected the 18.56-second study. The extra information band competed with
  the product, and the long reading hold made the footage feel like still frames.
- Under D12 the local FFmpeg recut starts on the selected Review finding and follows the
  actual scroll to its witness. One compact callout shows the rule and then the exact
  declaration. The app fills the frame for the nine-second study.
- The recut uses 5.20 seconds of continuous source motion followed by a 3.80-second hold.
  The 225-frame export played at 1× with zero drops and two renders matched byte for byte.
  Keep `tmp/laniakea-cinematic-study/recut/review.mp4` provisional until study acceptance.

### 2026-11-30 - Return to the full release

- The operator rejected the 18.56-second and 9-second studies as improvements to the
  release walkthrough. D13 retires the unrun renderer comparison. The two files and
  their measurements remain evidence of the trial.
- Checked both archived media hashes and inspected the release's frame-level Fit
  interruption. The candidate plan starts from the existing full edit and its title
  inputs. Q3 remains open for reviewer PASS and the operator's GO.

### 2026-11-30 - Review corrections for the full release

- Reconciled the two short-study rejections and unrun renderer comparison in the
  [skill improvement history](../../agents/skill-improvements.md#2026-11-30--laniakea-proof-study).
  Cross-checked the held-frame counts against the render scripts and delivered media.
- Added a complete baseline watch before editing. The film's keep-or-reject outcome
  and general skill evaluation now have explicit evidence requirements. The current
  skill already directs the editor to preserve orientation, prioritize one action or
  title, and review the whole export at delivery speed. The trials establish execution
  problems and limits of the measured evidence. Q3 remains open.

### 2026-12-08 - Closure

- D14 closes Q3. The experiment steps remain unchecked.
- The [guided production record](../../agents/skill-improvements.md#2026-11-30--laniakea-sound-on-production-and-finishing)
  documents the approved 89.08-second walkthrough with replacement footage. The delivered
  master matched its verification receipt and contained 5,345 frames at 1080p60 and stereo audio.
- The exact Fit seam comparison against the 80.56-second release remains unverified.
