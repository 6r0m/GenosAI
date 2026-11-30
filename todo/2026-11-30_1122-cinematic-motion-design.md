# Cinematic motion design skill

**Status:** REVIEW REQUIRED

- **Scope:** Shared cinematic skills, source distribution, and one Codex-only Laniakea edit
- **Stable documentation owner:** [Agent skills](../agents/README.md#skills)

## Contents

- [Goal and authority](#goal)
- [Evidence and architecture](#verified-evidence)
- [Design and invariants](#decision)
- [Implementation and verification](#implementation-tasks)
- [Laniakea pilot](#laniakea-pilot)
- [Review record](#review-record)

## Goal

Plan and edit a product film around legible, authentic footage. For Laniakea, produce one cut
from the existing native take and judge whether the release can be made easier to follow and its
key evidence easier to read. Record what helped so editorial guidance can improve from real use.

## Authority register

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

### Operator gate

- **Q1 [OPEN - BLOCKING]** After the reviewer records PASS, does the operator explicitly authorize the reviewed evaluation scope? Gates setup and execution under D4.

### Working assumptions

- **A1 [ACTIVE]** Use the reviewer’s proposed skill name and select an editor from the project’s available tools.
- **A2 [REJECTED by evidence]** Start with four fresh production sessions, one per setup, and two blind scoring passes. Judge this as a first comparison on one fixture.
  - The upstream entrypoints overlap on story, pacing and titles. The full-skill arms also change the renderer, so they answer a workflow selection question beyond D7.
- **A3 [ACTIVE]** Use the Shotcraft paper title-card example for one Review or comparison beat. Test the timing of the cue and its reading hold against the native action.

## Non-goals

Framework comparison, upstream skill installation, vendoring, application changes, and new
capture are outside this pilot. Use a disposable workspace for the edit and its evidence.

## Verified evidence

- **Fact.** The [capture workflow](../agents/skills/cinematic-capture-director/SKILL.md) already has an editorial spine for scouting and ends at authenticated raw takes. The [browser skill](../agents/skills/drive-browser/SKILL.md) owns browser operation and documents video recording. The [frontend design skill](../agents/skills/frontend-design/SKILL.md) addresses product interfaces.
- **Fact.** The [lifecycle wiring](../agents/lifecycle/README.md) and [Pi package](../agents/package.json) discover canonical skill entries. The [source manifest](../tools/source-manifest.json) requires a separate admission for a new skill file.
- **Fact.** The [frontend design rollout](done/2026-11-25_1921-product-design-workflow.md#review-record) recorded native skill selection and comparative visual quality as distinct results.
- **Refuted.** The proposed Playwright and FFmpeg route has no GenosAI production owner. `git grep -in -E 'ffmpeg|hyperframes|shotcraft|laniakea'` finds no such pipeline in the baseline. Playwright recording is documented, with editing left to the project.
- **Inference.** Whole-film design belongs in a separate skill because planning and editing can start with footage from any supported project or with supplied clips.
- **Fact.** The Laniakea demo handoff and chapter board identify one native take and a release export. `ffprobe` reported 82.48 seconds at 1280 × 720 for the raw take and 80.56 seconds at 1920 × 1080 for the release, both 25 fps. The handoff identifies an empty-canvas passage near 00:30 in the release.
- **Fact.** Laniakea's `guide.md` requires four findings. `chapters/board.md` and `chapters/final/verification.json` establish their coverage and the rest of the release journey. Both media files match the SHA-256 values in the verification record.
- **Fact.** Laniakea's `chapters/final/edit.py` uses local FFmpeg and ffprobe. It binds the release's source window, title assets, cue times, and output path, so the script belongs with the baseline evidence.
- **Fact.** BytePilot reports adapting the Shotcraft paper title-card recipe to cue the approval step in a published demo. The Cling developer reports using HyperFrames for draft product demos followed by substantial polishing. [BytePilot production notes](https://www.bytepilot.co/blog/create-video-shot-catering-hospitality-workflows) · [Cling production account](https://news.ycombinator.com/item?id=50113416)
- **Unverified.** Whether the proposed edit improves Laniakea's continuity or emphasis, and which techniques would transfer to other films.

## Current architecture and source of truth

[Agent skills](../agents/README.md#skills) routes to independent methods. The project owns the
runtime and its approved capture and render paths. The [evaluation guide](../agents/tests/evaluation/README.md)
owns evidence for native selection and comparative quality.

## Problem and root cause

The [motion design entrypoint](../agents/skills/cinematic-motion-design/SKILL.md) gives agents a
method for coordinating evidence, continuity, titles, holds and sound on a timeline. Discovery
and packaging are verified. The open question is what improves the actual film, especially the
empty-canvas travel and the way evidence is emphasized.

## Decision

The standalone entrypoint owns editorial planning and editing under D1 and D2. Capture takes
the existing film brief as input and returns source clips and useful ranges. Keep renderer
selection local to the project under A1. Carry out the
[Laniakea pilot](#laniakea-pilot) under D3–D7.

### Premise / KISS gate

Use the project's existing FFmpeg route and one timeline. The local production route needs the raw
take, a brief, a craft reference and a renderer. One edit reviewed against the release answers
the immediate quality question. Attribution to a specific skill or technique needs a separate
controlled comparison.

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
- [ ] Record the plan reviewer verdict and resolve Q1 under D4.
- [ ] Freeze the pilot inputs and use one fresh Codex production session after Q1 closes.
- [ ] Review the candidate against the release and record the outcome under D6.

## Test-first and verification plan

### Red evidence

- **Acceptance proxy.** An exact-name assertion using `skilltree.skills()` fails on the baseline while the capture and browser entries resolve. This establishes missing catalog coverage.
- **Reviewer judgment.** Read the baseline milestones against an edit-only brief, a continuous runtime demonstration and a standalone capture request. The existing skills give capture instructions but supply no whole-film edit workflow.

### Green evidence

Repeat the catalog assertion, run the skill validator, `make check`, `make test`, and
`make public-check`. Check the exported source via synthetic provider discovery. Use the
[cinematic evaluation guide](../agents/tests/evaluation/README.md#cinematic-motion-design) for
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

**Production.** Explicitly supply [cinematic motion design](../agents/skills/cinematic-motion-design/SKILL.md)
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

**Plan review.** Apply the [review contract](../agents/skills/.shared/review-contract.md) and
[engineering principles](../agents/skills/.shared/engineering-change-principles.md). Check the
release coverage, baseline isolation, reproducible delivery, and authority register. Record the
verdict against this revision. Begin setup and execution after the reviewer records PASS and Q1
closes under D4.

## Documentation plan

The skill owns its method. The [agents README](../agents/README.md#skills) owns composition and
navigation. The evaluation guide owns the protocol. The source manifest owns artifact admission.
Under D6, [skill improvement history](../agents/skill-improvements.md) records the tested revisions,
results, costs and limits. Keep source copies, exports, scorecards and detailed receipts private.

## Completion criteria

The self-contained skill is discoverable, its export matches source, and focused checks preserve
the existing capture and browser workflows. Close the pilot after recording the observed result
of reviewing the candidate against the release. If execution is blocked, record the evidence and
leave film quality unverified. Record any technique worth trying again under D6. Repeated
usefulness can support a later proposal to pin a reference with its provenance and license. A
compositor limitation can support a project-level HyperFrames trial in a separately reviewed scope.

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
