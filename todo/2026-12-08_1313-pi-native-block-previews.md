# Native Pi previews for Bash output and thinking

**Status:** REVIEW REQUIRED. The isolated Compact Tools trial found custom-tool HTML export changes and hidden collapsed warnings. Managed selection and thinking previews remain separate decisions.

**Scope:** Native Pi block previews, with a standalone plugin and pinned managed consumption as the conditional fallback

**Stable documentation owners:** Pi owns native behavior if a change lands there. The standalone README would own fallback plugin behavior. [Managed Pi plugins](../agents/providers/pi/plugins/README.md) owns any later GenosAI acquisition and selection.

## Contents

- [Goal and authority](#goal)
- [Verified evidence](#verified-evidence)
- [Current architecture and source of truth](#current-architecture-and-source-of-truth)
- [Decision and invariants](#decision)
- [Implementation tasks](#implementation-tasks)
- [Test-first and verification plan](#test-first-and-verification-plan)
- [Documentation, rollout, and completion](#documentation-plan)

## Goal

A collapsed thinking block and a collapsed Bash block each occupy a few visual rows in Pi's native transcript. The Bash budget includes the command, output and expansion hint. Clicking either block shows its full native view and leaves other blocks alone.

## Authority register

### Operator decisions

- **D1** Preserve Pi's native appearance. Add a small preview for each thinking and Bash block with independent click-to-expand and click-to-collapse.
  - Reason: The operator wants reduced block height with the same transcript layout.
  - Date/source: 2026-12-08, native block preview request.
- **D2** Keep grouping, added timers, summaries, custom themes, tool replacement, and session metadata outside scope.
  - Reason: The operator wants only the two display changes in D1.
  - Date/source: 2026-12-08, native block preview request.
- **D3** Deliver an implementation todo for review. Keep the Pi 1.8.0 upgrade independent of this feature.
  - Reason: Not stated.
  - Date/source: 2026-12-08, managed runtime upgrade and investigation requests.

- **D4 [SUPERSEDED IN PART by D8]** The product is a standalone reusable open-source Pi plugin. Ordinary Pi users must be able to use it independently. GenosAI consumes its pinned published release through the existing managed plugin mechanism.
  - Effect: The standalone release and GenosAI consumption boundary survives for the independent fallback. D8 supersedes standalone ownership as the unconditional route. It does not authorize bundling a renderer into GenosAI.
  - Reason: Not stated.
  - Date/source: 2026-12-08, ownership correction.
- **D5 [SUPERSEDED IN PART by D8]** First prove the smallest standalone extension against Pi 1.8.0 in isolation. Review standalone packaging and publication separately after behavioral and visual acceptance. Integrate the published dependency only after that review and release.
  - Effect: D8 supersedes immediate prototype implementation. If the standalone fallback qualifies, the isolated Pi 1.8.0 prototype and subsequent separate reviews remain binding.
  - Reason: Not stated.
  - Date/source: 2026-12-08, ownership correction.
- **D6** Preserve Pi's native visibility preferences, document how users obtain collapsed previews by default, and keep manual shell commands outside the initial scope.
  - Reason: Not stated.
  - Date/source: 2026-12-08, ownership correction.
- **D7** Approve the remaining technical decisions and verification requirements. Keep implementation to the approved behavior without speculative abstractions or added features.
  - Effect: Confirms A1, A2, A4, and the renderer behavior and native preference semantics under A3, subject to D4–D6.
  - Reason: Not stated.
  - Date/source: 2026-12-08, technical approval.

- **D8** Perform the reuse-first assessment before implementing an independent plugin. Prefer a native Pi contribution, then adapting an existing plugin. Proceed independently only if the approved behavior is evidenced and the comparative complexity and maintenance burden are lower.
  - Supersedes in part: D4 and D5, as described in their effects.
  - Reason: Existing packages overlap with the requested behavior, and native Pi could own both preview limits.
  - Date/source: 2026-12-08, reuse-first review.
- **D9** Do not create a repository or introduce a dependency merely for publication purposes.
  - Reason: Not stated.
  - Date/source: 2026-12-08, reuse-first review.

- **D10** Evaluate whole-block preview height as the primary UX target, with Pi's native appearance and independent expansion.
  - Effect: Redirects the investigation in A2 and A3 from separate content limits to one budget per collapsed block. The precise budget, any setting and final acceptance contract remain proposed under Q6. Implementation remains under Q5.
  - Reason: Collapsing stdout alone leaves multiline commands tall in the operator's terminal.
  - Date/source: 2026-12-08, terminal screenshots and whole-block preview request.

- **D11** Trial the published `@nicknisi/pi-compact-tools@0.3.5` unchanged against isolated Pi 1.8.0. Evaluate its wider tool coverage and reconstructed frame. Keep thinking previews separate.
  - Effect: Authorizes this trial before any adaptation or native proposal. The existing display is the test subject. Managed integration requires review of the trial results and Q3. Custom implementation, Pi core changes and a new repository are outside this approval.
  - Reason: Not stated.
  - Date/source: 2026-12-08, isolated trial approval.

### Operator gates

- **Q1 [CLOSED by D6]** Should commands entered with `!` and `!!` also gain clickable previews? Default while open: A1. Supporting those commands would add a separate component and interaction decision.
- **Q2 [OPEN - BLOCKING]** After prototype acceptance, approve the standalone source home, package identity, license and provenance, and release target in the packaging and publication review. This gates establishing a release and sending anything to a public service. Publication requires an explicit instruction naming the target and operation.
- **Q3 [OPEN - BLOCKING]** After a public release exists, approve the exact pinned artifact and its managed integration. This gates changes to GenosAI's acquisition and launch path.
- **Q4 [OPEN - BLOCKING]** Obtain operator authorization for the named upstream communication before posting. Pi's maintainer gate applies before a PR. This holds external contribution work only.
- **Q5 [OPEN - BLOCKING]** If the native route is declined or the operator chooses to leave it, review a narrowly scoped adaptation before authorizing an isolated comparison with a standalone prototype. Promote an independent implementation only when that comparison supports D8.
- **Q6 [OPEN - BLOCKING]** Approve the proposed whole-block acceptance contract in the Decision section before choosing a public API, setting or implementation. This gates replacing A2 and A3.

### Working assumptions

- **A1 [RESOLVED by D6 and D7]** Apply this to built-in agent-run `bash` only. Scope per-block mouse acceptance to Pi's native fullscreen mode. Preserve native keyboard controls in both TUI modes.
- **A2 [RESOLVED by D7]** Use three rendered content rows as the acceptance example. Bash keeps its native tail and elision hint. Thinking shows the head with a muted hidden-row count. Headers, warnings and hints sit outside the content budget.
- **A3 [RESOLVED by D4, D6, and D7]** Make the two proposed line limits independent, opt-in options of one managed plugin. Omission selects native behavior. Preserve the existing meaning and precedence of `hideThinkingBlock`; Pi decides when a thinking block is collapsed.
- **A4 [RESOLVED by D7]** Scope the new presentation to the interactive terminal. Preserve native HTML exports and print, JSON, and RPC behavior.
- **A5 [ACTIVE]** MIT is the candidate license for a standalone release, subject to Q2 and verification of source and dependency provenance.

## Non-goals

D2 and D9 apply. D6 bounds the affected tools. Transcript-wide focus modes, a GenosAI Pi pin change, transcript data format changes and tool result retention changes are outside this review. D8 and Q2–Q6 govern subsequent work.

## Verified evidence

| Evidence | What it establishes |
|---|---|
| Installed WSL Pi 1.8.0 component probe with 25 distinct synthetic Bash lines | Agent Bash showed the last five content rows when collapsed and all 25 after its native click. The manual shell component showed 20 rows. Pi's HTML renderer independently produced five collapsed rows and all 25 expanded. |
| Operator screenshot and Pi 1.8.0 Bash source | The collapsed result showed a 42-earlier-lines hint and five output rows. The multiline command and its heredoc remained visible above the result. Stock `renderCall()` prints the full command regardless of expansion. [Bash call and result renderers](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/tools/renderers/bash.ts) |
| Pi 1.8.0 public renderer and interactive callers | `registerToolRenderer()` can wrap only `renderCall()` through `next()`. Pi supplies the per-block expansion state and wraps both header and result in its click handling. Clicking toggles the row once a result exists. [Extension types](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/extensions/types.ts) · [Native tool row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/tool-execution.ts) |
| Pi 1.8.0 `/export` and HTML renderer | The HTML template handles `bash`, `read`, `write`, `edit` and `ls` directly. A synthetic session export skipped both extension hooks for `bash` and invoked both for PowerShell and a custom tool. For tools using extension prerendering, the call header is rendered once with `expanded: false`, so a compact renderer can shorten that header in HTML. [Export filter](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/index.ts) · [HTML call rendering](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/tool-renderer.ts) · [Bash template](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/template.js) |
| Claude Code CLI documentation and public reports | Anthropic documents `Ctrl+O` opening the detailed transcript and `/focus` as a fullscreen view with a one-line tool-call summary. Public reports describe short Bash output excerpts and also tall multiline Bash blocks. The docs do not specify a universal whole-block cap or per-block mouse expansion. The three-row target is a Pi design proposal. [Interactive mode](https://code.claude.com/docs/en/interactive-mode#transcript-viewer) · [Focus command](https://code.claude.com/docs/en/commands) · [Bash output report](https://github.com/anthropics/claude-code/issues/12589) · [Multiline Bash report](https://github.com/anthropics/claude-code/issues/91827) |
| Installed WSL Pi 1.8.0 component probe with two thinking runs divided by assistant prose | A hidden run rendered a placeholder. Clicking the first revealed all four of its synthetic text blocks while the second stayed collapsed. The Markdown transformer received no visibility state. The settings schema exposed neither proposed option. |
| Bundled WSL Pi 1.8.0 under a fullscreen PTY, using a synthetic stored transcript and an offline diagnostic extension | The package entry point exposed the same `AssistantMessageComponent` and `ToolExecutionComponent` constructors as the live rows. An unbundled import alone would prove only the SDK route. The probe did not modify the prototypes. |
| Pi's current upstream source and contributor guide | The settings schema still has neither proposed option. Agent Bash still uses a fixed native preview, and thinking uses the existing per-run mouse region with full Markdown or placeholder content. Discussion #1576 proposes a tool-wide limit. It mentions read and edit and names the manual Bash component, so D1 covers only its agent-run Bash portion. Thinking previews are outside the discussion's request. No agreement to implement either preview is recorded there. A maintainer's `lgtm` is required before a Pi PR. That gate does not apply to independent local extension development. [Current Bash renderer](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/tools/renderers/bash.ts) · [Current settings schema](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/settings-schema.ts) · [Discussion #1576](https://github.com/earendil-works/pi/discussions/1576) · [Pi contribution guide](https://github.com/earendil-works/pi/blob/main/CONTRIBUTING.md) |

### Reuse assessment

The source comparison below covers published package archives. D11 selects the unchanged Compact Tools release as the first runtime trial. The trial evaluates its fixed two-row layout and wider tool coverage on their merits. The other candidates remain source-only comparisons.

| Candidate | Verified behavior and adaptation cost |
|---|---|
| `@nicknisi/pi-compact-tools` 0.3.5 | Native fullscreen clicks and delegation to the underlying renderer. Its own `renderShell: 'self'` adds a frame around expanded rows with default framing. Collapsed output is one hardcoded line, with normalization and structured-result summaries. No thinking renderer. Exact reuse would require retaining the stock shell and adding a separate thinking integration. [Compact Tools](https://pi.dev/packages/@nicknisi/pi-compact-tools) |
| `@99percentpeople/pi-thinking-fold` 0.1.12 | Supports a configurable completed preview and native Markdown. Its click handler toggles an extension-level global thinking state, and timer/summary rendering is part of the presentation. Matching D1 and D6 would require a mode that leaves Pi's per-run callbacks and saved preference in control, plus a separate Bash path. [Thinking Fold](https://pi.dev/packages/%4099percentpeople/pi-thinking-fold?name=web) |
| `pi-compact-activity` 0.5.5 | The current sources group consecutive activity and draw summaries, timing, and user-message folds. The behaviors live in multiple component wrappers. A setting that leaves only native preview height changes was not found. [Compact Activity](https://pi.dev/packages/pi-compact-activity?name=pi-coding-agent) |
| `pi-tidy` 0.14.0 | Can disable grouping and set `bashResultLines`. Source still routes through tool framing and custom result rendering. Its grouped thinking row deliberately ignores native `hideThinkingBlock`. Disabling grouping does not supply the desired persistent native thinking preview. [Pi Tidy](https://github.com/Andy8647/pi-tidy) |
| `@blazer2k/pi-tui-tweaks` 0.2.4 | Documents a three-line compact Bash and Codemode preview and uses a custom shell renderer, active duration timers, header/editor customization and a changed thinking label. Native header/editor choices exist, but its Bash preview runs through the replacement renderer and it has no completed thinking excerpt. [TUI Tweaks](https://pi.dev/packages/@blazer2k/pi-tui-tweaks?utm_source=chatgpt.com) |
| `pi-compact-display` 1.6.0 and `@schovest/pi-compact-display` 0.2.3 | Support per-tool line limits. The unscoped result renderer slices output lines in its own presentation. The scoped fork adds optional grouping and hidden or merged thinking. Neither provides an independently expandable thinking excerpt with the native visibility state. The scoped fork is GPL-3.0-only, which would require a provenance and license review before code reuse. [Compact Display](https://pi.dev/packages/pi-compact-display?utm_source=chatgpt.com) · [Scoped fork](https://pi.dev/packages/%40schovest/pi-compact-display?name=thinking) |
| `pi-open-tui` 0.4.10 and `pi-ui-extension` 1.20.5 | Open TUI's thinking excerpt exists during streaming only, with native or redesigned tool views. The UI Extension offers independently expandable thinking with its text hidden when collapsed and has separate sidebar UI. Configuration does not provide both persistent native previews. [Open TUI](https://pi.dev/packages/pi-open-tui?utm_source=chatgpt.com) · [PI UI Extension](https://pi.dev/packages/pi-ui-extension?utm_source=chatgpt.com) |

**Refuted premise:** The five-row result limit caps the whole Bash block. It caps only rendered output rows. [Bash renderer](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/tools/renderers/bash.ts)

**Refuted premise:** The HTML tool renderer is used for built-in Bash. Its caller filters built-in Bash before prerendering. Custom tool calls still use the registry. The public Markdown transformer sees thinking only when Pi constructs its Markdown component. [Export filter](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/index.ts) · [Thinking component](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/assistant-message.ts)

**Unverified:** Native Windows behavior, runtime behavior of the other candidates, and maintainer interest. The fullscreen probes and Compact Tools trial exercised the pinned WSL 1.8.0 CLI. No managed plugin integration was tested.

### Compact Tools trial results

The trial used stock and Compact Tools in a disposable WSL Pi 1.8.0 agent directory with a loopback model, the GenosAI permission adapter and a synthetic custom tool. The npm package was loaded unchanged through Pi's own install route.

| Check | Observed behavior |
|---|---|
| Multiline Bash and streaming | Compact Tools showed a one-row command and one-row output preview. It displayed live partial output during the command's pause and a compact settled result. |
| Expansion | A native fullscreen click expanded the full command and result while the adjacent Bash block stayed collapsed. A second click collapsed it. `Ctrl+O` expanded and collapsed both. |
| Errors and warnings | The collapsed row still indicated failure and showed the first error line. The exit-code diagnostic and native truncation warning with the full-output file were visible on expansion. Stock showed those diagnostics while collapsed. |
| `/export` | Built-in Bash kept the complete command and native results. The custom tool's second command-header line was absent from the exported view with Compact Tools enabled, even though its expanded result and stored call remained complete. |
| Permission behavior | The existing guard denied a synthetic staging request with the scratch index empty, and allowed a scratch file write. Both behaved the same on stock and with Compact Tools. |
| Rollback | Pi's package removal cleared the package and its dependency. Reopening the same session kept the transcript byte-identical and restored the stock custom-tool export. An unrelated scratch file survived. |

## Current architecture and source of truth

- **Pi owns visibility, layout and output.** `ToolExecutionComponent` wraps its renderer in a native `MouseRegion`. Agent Bash places one width-aware `VisualLinePreview` in the collapsed result and emits warnings and timing as separate children. `AssistantMessageComponent.updateContent` builds one region per thinking run and owns its visibility overrides. `InteractiveMode` owns the global shortcuts. [Agent Bash renderer](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/tools/renderers/bash.ts) · [Tool row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/tool-execution.ts) · [Thinking row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/assistant-message.ts) · [Visual truncation](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/visual-truncate.ts)
- **GenosAI owns optional extension selection.** [The plugin registry](../agents/providers/pi/runtime/plugins.js) validates and merges global and profile options. [The projector](../agents/providers/pi/runtime/configure.js) and [launcher](../agents/providers/pi/runtime/launch.sh) pass reviewed local entrypoints to the pinned CLI. The launcher already accepts an explicit local extension path for a disposable trial. The current plugin launch envelope computes route metadata because its present plugin uses it. [Plugin contract](../agents/providers/pi/plugins/README.md)
- **Permissions and preferences have separate owners.** The required [permission adapter](../agents/providers/pi/permissions/adapter.js) owns tool decisions. [Pi runtime preferences](../agents/providers/pi/runtime/README.md) document how the managed thinking default is seeded and how Pi saves its per-profile preference.

## Problem and root cause

Pi applies the five-row Bash limit to the result. The command header is rendered separately at full length and can dominate a collapsed block. The native thinking row chooses full Markdown or the placeholder before the Markdown transformation stage. Manual `!` and `!!` use a separate [shell execution component](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/bash-execution.ts) and remain outside D6.

## Decision

**Trial finding under D11:** The unchanged package meets the Bash compactness and expansion goal. Its collapsed warnings and custom-tool HTML export differ from stock. Keep adoption open under Q3. The design below remains a proposal for a separate decision because the trial leaves those requirements unmet.

**Proposed UX under Q6:** Target at most three rendered rows for a normal collapsed block, measured after terminal wrapping. Count the header, excerpt, any expansion hint and spacing inside the block. The surrounding transcript separator sits outside the block. Use the existing Pi styling and controls.

- **Agent Bash:** One command row, one output tail row and a combined expansion hint when content is hidden. Short content can use the space available without a hint. Preserve visible failures and native truncation or full-output warnings even when they take the block over budget. Review normal timing placement in the compact view under Q6. The expanded view keeps native timing, the full command and all output still available to Pi.
- **Thinking:** Up to two visual rows of native themed Markdown and a hint when content is hidden. Keep Pi's `hideThinkingBlock` preference, the empty-label suppression behavior and independent clicks. The expanded view keeps the full available thinking. Assistant answer text keeps its native rendering.
- **Configuration:** Prove the visual contract at three rows first. A shared opt-in `previewLines` value is a proposal. Defer naming, validation and the decision to make the value configurable until the UX is reviewed.

**Implementation candidates:**

- **Agent Bash:** `registerToolRenderer()` can compose the existing `renderCall()` and `renderResult()` with native clicks and delegate both expanded slots. Compact Tools demonstrates this public route. Built-in Bash HTML uses Pi's own template. Any candidate that also wraps other tools must verify their HTML independently. A header-only wrapper cannot meet D10 because the stock result can itself use five rows plus chrome.
- **Thinking:** The collapsed branch needs preview support. If an upstream UI control is warranted after Q6, follow the existing `ExtensionUIContext.setHiddenThinkingLabel()` lifecycle for existing and streaming rows, redraws and reset. Apply the preview without resetting per-run overrides. A guarded standalone adapter remains conditional under D8. [Interactive UI lifecycle](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/interactive-mode.ts)
- **Upstream and local work:** Issue #5137 records multiline Bash headers as a symptom and was closed after triage for its broader header-only tool proposal. Discussion #1576 asks for configurable result previews. Neither establishes approval for this design. Q4 gates external contact and Q5 gates the local comparison. An authorized local comparison can proceed while upstream is pending. [Issue #5137](https://github.com/earendil-works/pi/issues/5137) · [Discussion #1576](https://github.com/earendil-works/pi/discussions/1576)

### Premise / KISS gate

Pi already owns both render paths, width handling and expansion state. The Q6 proposal replaces separate header and result targets with one visible block budget. It gives up independent Bash result-height tuning in the first version. A public Bash wrapper needs a supported export boundary and a way to coordinate both render slots. Use the proof to count actual internal seams before choosing either route. A maintained Pi fork remains outside this plan.

### Alternatives considered

1. **Adapt an existing plugin:** After Q5, check the candidates above against the selected scope. For Compact Tools, assess whether it can coordinate header and result while delegating the expanded view and preserving the native tool shell and HTML. For Thinking Fold, assess an opt-in mode that preserves stock per-run clicks and visibility and suppresses the timer. Both must meet the approved matrix before adoption.
2. **Standalone fallback:** If Q5 is satisfied and comparative proof meets D8, keep one entrypoint independent of GenosAI. Prefer proven public hooks and guard each required internal seam with version and shape checks, native fallback, and idempotent teardown. D4–D5 bound ownership and release ordering. [Pi extension hooks](https://docs.pi.dev/latest/extensions)

## Required invariants

1. Preserve Pi's native block order, colors, Markdown, failure and warning visibility, expand/collapse callbacks and keyboard actions. Preserve the full expanded view, including timing. Q6 defines the permitted changes to collapsed spacing, excerpts and hints.
2. Keep the existing tool definition, command execution, permission decisions, exit status, model payloads, and session data. The extension adds no execution, network, storage, or provider hooks.
3. Preserve native settings precedence. An enabled thinking preview changes the look of a block Pi already considers collapsed. Expanding one block leaves the other blocks and the saved preference alone.
4. Preserve A4. The standalone extension runs in ordinary Pi with only Pi's own APIs and runtime modules. It takes no GenosAI configuration, launcher, profile, model, route, credential, or image-engine dependency. Later managed consumption preserves existing plugin acquisition, permissions, and provider checks.
5. Keep version mismatch, missing components, foreign renderers, or successful removal recoverable through native presentation. Keep diagnostics free of transcript content and local identities.

## Implementation tasks

1. **Isolated trial, D11:** Complete. Review the observed trade-offs before choosing an adoption path. No custom implementation follows from this approval.
2. **UX review, Q6:** Confirm the visible budget, overflow hint, short-block behavior, warning exceptions and timing before choosing an API or a setting.
3. **Reuse and public-API comparison, Q5:** Capture the Pi 1.8.0 stock baseline for the confirmed contract. Reassess the existing candidates, then check whether the public Bash resolver can compose the header and result without changing exports. Measure retained internal dependencies, changes to native presentation and click handling, and upgrade and rollback burden. Review with the relevant maintainer before depending on an adapted artifact. Q4 is independent of local work.
4. **Native Pi, Q4:** If a feature gap remains, ask for maintainer direction on the smallest Pi-owned change after the UX review. Follow Pi's contribution gate and run its targeted tests, `npm run check` and `./test.sh` before a PR. Use released native support once it passes the acceptance matrix. Review any runtime upgrade independently.
5. **Standalone fallback, Q5 then Q2–Q3:** If the comparison supports D8, prove the smallest candidate in isolation against Pi 1.8.0. Keep rendering and its configuration independent of GenosAI. Proceed beyond that proof only after behavioral and visual acceptance. Review the proposed MIT license with provenance and dependency terms under Q2 before any publication. After authorized publication, integrate an exact version and verified artifact through the existing managed Pi plugin mechanism under Q3.
6. **Community sharing, Q4:** After an independently usable release passes clean-home installation, use only an explicitly authorized destination and post. Include verified installation instructions, the tested Pi version and a synthetic collapsed/expanded screenshot. Describe exactly which Bash and thinking behavior the release covers. Discussion #1576 is relevant to output previews and covers tools outside D6.

## Test-first and verification plan

### Red evidence

| Case | Kind | Expected result on stock Pi |
|---|---|---|
| Whole agent-run Bash block | Acceptance | Use a long wrapped command with a tagged multiline heredoc and 25 tagged output rows. Stock retains the full header and five result rows. For Q6, count the complete collapsed block at fixed widths, including the hint and internal spacing, while streaming and after completion. Check that the normal case fits the budget and expansion restores the full native command and result. |
| Short Bash, failures and warnings | Regression guard | Include short and empty output, a failing call, and native truncation or full-output warnings. Exercise Unicode and ANSI at narrow widths. A hint appears only when content is hidden. Failures and warnings stay visible even when the approved exception exceeds the budget. |
| Two thinking runs with prose between them | Acceptance | Each collapsed run shows only a placeholder. Check the rendered Markdown head and hint against the approved budget. Clicking one run keeps its sibling collapsed, and a second click recollapses it. Keep assistant prose and empty-label suppression at stock behavior. |
| Native defaults and preferences | Regression guard | Stock has the existing `hideThinkingBlock` preference. Verify it and native Bash expansion behavior when the feature is inactive. Exercise reload, removal and invalid input if a setting is selected. |
| HTML export and noninteractive output | Regression guard | Export from the enabled TUI with `/export`. Assert that the complete command includes the final heredoc marker and both native output views remain intact. A control that truncates the HTML header must fail. Exercise print, JSON and RPC using the same synthetic session and compare stored session and request data. |
| Visual parity | Reviewer check | At the same width and theme, compare partial and settled rows, headings, ANSI styling, warnings, assistant prose, and native expanded views. Screen height is the requested difference. |

### Green evidence

- Run the same focused component and bundled-terminal fixtures with the candidate native build or, if approved, the standalone entrypoint. Check independent Bash and thinking toggles, native keyboard behavior, resize, resumed sessions, other tools, manual shell, companion custom renderers and unsupported seams. Check repeat loading and teardown. Use stored synthetic sessions or a loopback provider only.
- On WSL and native Windows use the Pi 1.8.0 baseline and the approved candidate in fullscreen with real terminal mouse input. Capture fixed-width before and after frames, verify independent click handling, and confirm regular-mode keyboard behavior. Exercise HTML and noninteractive modes on the same fixtures, with a known-bad control. Record any unverified platform or interaction explicitly before Q2.
- Apply the existing native Pi configuration, adapter, local endpoint, and permission checks to the later managed phase. Also run `make check`, `git diff --check`, and the repository offline suite for that phase. Run platform suites sequentially and compare unrelated failures with the same-host baseline. [GenosAI Pi verification](../agents/tests/providers/pi/README.md)

## Documentation plan

For a native contribution, Pi's usage docs own the preview behavior and any option semantics. For a standalone fallback, its README owns loading, options, compatibility, and fallback. Document `hideThinkingBlock: true` in Pi's own `settings.json`, or Pi's `Ctrl+T` toggle, to start with thinking collapsed. Bash starts collapsed in stock Pi. The feature keeps ownership of the visibility preference with Pi. Any later [managed plugin documentation](../agents/providers/pi/plugins/README.md) describes acquisition, pin, selection, and rollback and links to the behavior owner.

## Rollout and rollback

Capture and compare behavior in synthetic Pi homes. Document how to disable any opt-in native behavior while retaining Pi's visibility preference. For a standalone candidate, remove its optional selection and restart Pi. If a released Pi version eventually supports both previews, rerun the same acceptance matrix with stock Pi and verify the user's native visibility preference through the switch before retiring the optional managed dependency. Publication, community sharing, and managed rollout remain subject to their own gates.

## Completion criteria

The selected route meets the approved UX under Q6 and D1, D2, D6–D8 and D10 on WSL and native Windows. Record complete collapsed block heights, native expansion, warning visibility, stock defaults, HTML export parity and noninteractive parity. A native result is available through a released Pi version. For the standalone route, comparative proof satisfies D8, publication requires Q2 and clean-home artifact verification, and managed completion requires Q3, pin and integrity evidence, and passing installed-route checks.

## Review record

### 2026-12-08 - Initial investigation

- Recorded D1–D3, A1–A4, and Q1. The previously completed 1.8.0 upgrade files were already modified on entry and belong to that separate change.
- Verified the native component baseline and bundled WSL component identity offline with synthetic content. The three selected existing plugin selection and thinking settings tests passed on installed Pi 1.8.0.
- Evaluated the published package artifacts without installing or running them. The extension itself and its Windows render behavior await review and implementation.

### 2026-12-08 - Standalone ownership and staged approval

- Added D4–D7. Closed Q1 by D6 and added Q2–Q3 for the subsequent release and managed-consumption reviews.
- Replaced the GenosAI-owned rendering proposal with the standalone-first boundary. Kept the approved rendering and verification contracts.

### 2026-12-08 - Reuse-first review

- Added D8–D9 and Q4–Q5. D8 supersedes the unconditional standalone path while preserving D4–D5 for the fallback.
- Checked published package files and the current upstream settings, renderers, discussion, and contributor guide. Corrected the description of expanded Compact Tools output: it delegates rendering and rebuilds the frame. The native Pi path has fewer ongoing runtime dependencies if accepted.
- No exact existing implementation was established and no independence or comparative maintainability result was demonstrated. The standalone prototype remains conditional.

### 2026-12-08 - Independent release and community sharing review

- Accepted the scheduling correction. A local comparison remains gated by the operator's go-ahead under Q5, while Pi maintainer approval applies to an upstream PR under Q4. The reviewer recommendation does not close either gate or supersede D8.
- Rechecked the pinned rendering code, Pi's contribution guide, and discussion #1576. The thread seeks general tool preview limits. Agent-run Bash is a subset, and thinking is a separate capability. This corrects the scope of any future announcement.
- Recorded MIT as a candidate subject to Q2, the evidence required before sharing, and the conditions for retiring the standalone dependency. Standalone behavior, comparative burden, and a public artifact remain unverified.

### 2026-12-08 - Whole-block preview review

- The operator's screenshot showed the five-line Bash result limit already working. The full command header accounted for the extra height.
- Confirmed the public renderer can wrap the Bash call with native clicks, and `/export` shares the same resolver and draws the command header once. Recorded those limits for the broader whole-block comparison.
- Checked Claude Code's documented transcript viewer and fullscreen focus mode. D10 adopts compactness as the design target. Q6 holds the exact row budget and configuration contract for review. The previous Bash header-only suggestion does not meet the whole-block target on its own.

### 2026-12-08 - Unchanged Compact Tools trial

- D11 authorizes evaluation of the published package. Q3 remains open for managed adoption.
- Corrected the Bash HTML analysis at the export filter. The plugin's effect on the custom tool's rendered HTML was observed separately.
- Recorded the stock and plugin runtime comparison, permission checks and native rollback above. Kept thinking work separate.
