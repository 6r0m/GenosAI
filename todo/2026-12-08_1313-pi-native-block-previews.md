# Native Pi previews for Bash output and thinking

**Status:** REVIEW REQUIRED. Reuse assessment complete. Native Pi is the recommended route. Standalone implementation is conditional.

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

A collapsed thinking block and a collapsed Bash result each show a short excerpt of their own content in Pi's native transcript. Clicking either block shows its full native view and leaves the other block alone.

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

### Operator gates

- **Q1 [CLOSED by D6]** Should commands entered with `!` and `!!` also gain clickable previews? Default while open: A1. Supporting those commands would add a separate component and interaction decision.
- **Q2 [OPEN - BLOCKING]** After prototype acceptance, approve the standalone source home, package identity, license and provenance, and release target in the packaging and publication review. This gates establishing a release and sending anything to a public service. Publication requires an explicit instruction naming the target and operation.
- **Q3 [OPEN - BLOCKING]** After a public release exists, approve the exact pinned artifact and its managed integration. This gates changes to GenosAI's acquisition and launch path.
- **Q4 [OPEN - BLOCKING]** Obtain operator authorization for the named upstream communication before posting. Pi's maintainer gate applies before a PR. This holds external contribution work only.
- **Q5 [OPEN - BLOCKING]** If the native route is declined or the operator chooses to leave it, review a narrowly scoped adaptation before authorizing an isolated comparison with a standalone prototype. Promote an independent implementation only when that comparison supports D8.

### Working assumptions

- **A1 [RESOLVED by D6 and D7]** Apply this to built-in agent-run `bash` only. Scope per-block mouse acceptance to Pi's native fullscreen mode. Preserve native keyboard controls in both TUI modes.
- **A2 [RESOLVED by D7]** Use three rendered content rows as the acceptance example. Bash keeps its native tail and elision hint. Thinking shows the head with a muted hidden-row count. Headers, warnings and hints sit outside the content budget.
- **A3 [RESOLVED by D4, D6, and D7]** Make the two proposed line limits independent, opt-in options of one managed plugin. Omission selects native behavior. Preserve the existing meaning and precedence of `hideThinkingBlock`; Pi decides when a thinking block is collapsed.
- **A4 [RESOLVED by D7]** Scope the new presentation to the interactive terminal. Preserve native HTML exports and print, JSON, and RPC behavior.

## Non-goals

D2 and D9 apply. D6 bounds the affected tools. A GenosAI Pi pin change, transcript format changes, and tool result retention changes are outside this review. D8 and Q2–Q5 govern subsequent work.

## Verified evidence

| Evidence | What it establishes |
|---|---|
| Installed WSL Pi 1.8.0 component probe with 25 distinct synthetic Bash lines | Agent Bash showed the last five content rows when collapsed and all 25 after its native click. The manual shell component showed 20 rows. Pi's HTML renderer independently produced five collapsed rows and all 25 expanded. |
| Installed WSL Pi 1.8.0 component probe with two thinking runs divided by assistant prose | A hidden run rendered a placeholder. Clicking the first revealed all four of its synthetic text blocks while the second stayed collapsed. The Markdown transformer received no visibility state. The settings schema exposed neither proposed option. |
| Bundled WSL Pi 1.8.0 under a fullscreen PTY, using a synthetic stored transcript and an offline diagnostic extension | The package entry point exposed the same `AssistantMessageComponent` and `ToolExecutionComponent` constructors as the live rows. An unbundled import alone would prove only the SDK route. The probe did not modify the prototypes. |
| Pi's current upstream source and contributor guide | The settings schema still has neither proposed option. Agent Bash still uses a fixed native preview, and thinking uses the existing per-run mouse region with full Markdown or placeholder content. Discussion #1576 proposed tool output limits, including paths outside D6. It contains no evidence of agreement to implement both settings. A maintainer's `lgtm` is required before a PR. [Current Bash renderer](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/tools/renderers/bash.ts) · [Current settings schema](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/src/core/settings-schema.ts) · [Discussion #1576](https://github.com/earendil-works/pi/discussions/1576) · [Pi contribution guide](https://github.com/earendil-works/pi/blob/main/CONTRIBUTING.md) |

### Reuse assessment

Configuration and implementation checked against published package archives. No candidate was installed or run. The verified gaps below are sufficient to reject configuration-only reuse for the approved scope. They do not measure runtime performance or predict upstream acceptance.

| Candidate | Verified behavior and adaptation cost |
|---|---|
| `@nicknisi/pi-compact-tools` 0.3.5 | Native fullscreen clicks and delegation to the underlying renderer. Its own `renderShell: 'self'` adds a frame around expanded rows with default framing. Collapsed output is one hardcoded line, with normalization and structured-result summaries. No thinking renderer. Exact reuse would require retaining the stock shell and adding a separate thinking integration. [Compact Tools](https://pi.dev/packages/@nicknisi/pi-compact-tools) |
| `@99percentpeople/pi-thinking-fold` 0.1.12 | Supports a configurable completed preview and native Markdown. Its click handler toggles an extension-level global thinking state, and timer/summary rendering is part of the presentation. Matching D1 and D6 would require a mode that leaves Pi's per-run callbacks and saved preference in control, plus a separate Bash path. [Thinking Fold](https://pi.dev/packages/%4099percentpeople/pi-thinking-fold?name=web) |
| `pi-compact-activity` 0.5.5 | The current sources group consecutive activity and draw summaries, timing, and user-message folds. The behaviors live in multiple component wrappers. A setting that leaves only native preview height changes was not found. [Compact Activity](https://pi.dev/packages/pi-compact-activity?name=pi-coding-agent) |
| `pi-tidy` 0.14.0 | Can disable grouping and set `bashResultLines`. Source still routes through tool framing and custom result rendering. Its grouped thinking row deliberately ignores native `hideThinkingBlock`. Disabling grouping does not supply the desired persistent native thinking preview. [Pi Tidy](https://github.com/Andy8647/pi-tidy) |
| `@blazer2k/pi-tui-tweaks` 0.2.4 | Documents a three-line compact Bash and Codemode preview and uses a custom shell renderer, active duration timers, header/editor customization and a changed thinking label. Native header/editor choices exist, but its Bash preview runs through the replacement renderer and it has no completed thinking excerpt. [TUI Tweaks](https://pi.dev/packages/@blazer2k/pi-tui-tweaks?utm_source=chatgpt.com) |
| `pi-compact-display` 1.6.0 and `@schovest/pi-compact-display` 0.2.3 | Support per-tool line limits. The unscoped result renderer slices output lines in its own presentation. The scoped fork adds optional grouping and hidden or merged thinking. Neither provides an independently expandable thinking excerpt with the native visibility state. The scoped fork is GPL-3.0-only, which would require a provenance and license review before code reuse. [Compact Display](https://pi.dev/packages/pi-compact-display?utm_source=chatgpt.com) · [Scoped fork](https://pi.dev/packages/%40schovest/pi-compact-display?name=thinking) |
| `pi-open-tui` 0.4.10 and `pi-ui-extension` 1.20.5 | Open TUI's thinking excerpt exists during streaming only, with native or redesigned tool views. The UI Extension offers independently expandable thinking with its text hidden when collapsed and has separate sidebar UI. Configuration does not provide both persistent native previews. [Open TUI](https://pi.dev/packages/pi-open-tui?utm_source=chatgpt.com) · [PI UI Extension](https://pi.dev/packages/pi-ui-extension?utm_source=chatgpt.com) |

**Refuted premise:** Public rendering hooks alone cover both previews while preserving all of A4. The Markdown transformer only sees content that is already visible. The tool renderer gets expansion state, but native HTML export calls the same registry. [Markdown transform](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/markdown-transform.ts) · [HTML export renderer](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/tool-renderer.ts)

**Unverified:** Maintainer interest, candidate adaptation acceptance, runtime behavior of third-party packages, and the behavior and redraw cost of any implementation. The component and fullscreen probes exercised stock Pi on WSL with the bundled 1.8.0 CLI.

## Current architecture and source of truth

- **Pi owns visibility, layout and output.** `ToolExecutionComponent` wraps its renderer in a native `MouseRegion`. Agent Bash places one width-aware `VisualLinePreview` in the collapsed result and emits warnings and timing as separate children. `AssistantMessageComponent.updateContent` builds one region per thinking run and owns its visibility overrides. `InteractiveMode` owns the global shortcuts. [Agent Bash renderer](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/tools/renderers/bash.ts) · [Tool row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/tool-execution.ts) · [Thinking row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/assistant-message.ts) · [Visual truncation](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/visual-truncate.ts)
- **GenosAI owns optional extension selection.** [The plugin registry](../agents/providers/pi/runtime/plugins.js) validates and merges global and profile options. [The projector](../agents/providers/pi/runtime/configure.js) and [launcher](../agents/providers/pi/runtime/launch.sh) pass reviewed local entrypoints to the pinned CLI. The launcher already accepts an explicit local extension path for a disposable trial. The current plugin launch envelope computes route metadata because its present plugin uses it. [Plugin contract](../agents/providers/pi/plugins/README.md)
- **Permissions and preferences have separate owners.** The required [permission adapter](../agents/providers/pi/permissions/adapter.js) owns tool decisions. [Pi runtime preferences](../agents/providers/pi/runtime/README.md) document how the managed thinking default is seeded and how Pi saves its per-profile preference.

## Problem and root cause

The native Bash row fixes its preview to five rendered lines. The native thinking row chooses full Markdown or the placeholder before the Markdown transformation stage. Neither is configurable in the pinned release. Manual `!` and `!!` use a separate [shell execution component](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/bash-execution.ts), with its own limit and no per-block click in that component.

## Decision

**Recommend the native Pi route under D8.** Propose two optional preview lengths scoped to the current native Bash and thinking rows. Omitted values retain current Pi behavior. Reuse native settings validation, line wrapping, theme, row construction, and click state. Discussion #1576 supplies prior demand for tool previews. D1 and D6 define a narrower Bash target, and thinking is a separate proposal. A locally carried Pi fork carries its own build and pin burden and is outside this decision.

- **Agent Bash:** Make the existing native collapsed preview take the optional budget at its interactive call site. Preserve the tail, warnings, elision hint, tool definition, and existing `ToolExecutionComponent` mouse region. The shell renderer is also used for PowerShell and HTML, so the Bash override must be passed from the scoped interactive branch. A change to the shared default would broaden the feature.
- **Thinking:** Build the native themed Markdown component in the collapsed branch only when the preview option applies, and clip its rendered rows. Preserve the full expanded branch, Pi's `hideThinkingBlock` preference, existing run grouping and `MouseRegion` handler, and stock behavior for missing or empty thinking. Reuse native width handling for the excerpt and elision count.
- **Upstream acceptance:** The two settings and exact names are design proposals. Review the current Pi checkout and contribution rules after Q4 is satisfied. Native code belongs with Pi. GenosAI does not add a renderer, a package source, a lock entry, or a redundant preference writer for a native solution.

### Premise / KISS gate

Pi owns the two row types, their visibility, width handling, and their native preference storage. A native change adds two optional values and reuses both render paths, resulting in zero compatibility adapters and zero new runtime dependencies for users of a release that includes it. It keeps D6 and A4 by scoping the native values to the intended terminal rows. The trade-off is upstream review and release timing. Two existing extensions would keep two upgrade and configuration surfaces and would still need work to preserve Bash framing and independent thinking state. One independent plugin is a conditional fallback with two version-checked component seams and a release lifecycle of its own.

### Alternatives considered

1. **Adapt an existing plugin:** Consider one narrow optional contribution only after Q5. For Compact Tools, assess separating native Bash preview length from its own frame and structured summaries. For Thinking Fold, assess an opt-in mode that leaves stock per-run clicks and visibility in control and suppresses the timer. Neither is currently a configuration-only solution. An adaptation must cover the missing surface and meet the complete approved matrix before adoption.
2. **Standalone fallback:** If Q5 is satisfied and a comparative proof meets D8, keep one Pi-native entrypoint independent of GenosAI. Use the reviewed `ToolExecutionComponent` and assistant component seams, version and shape checks, native fallbacks, and idempotent installation and teardown. Public `registerToolRenderer` alone also affects export, and the Markdown transformer has no collapsed visibility input. D4–D5 bound ownership and release ordering if this route proceeds. [Pi extension hooks](https://docs.pi.dev/latest/extensions)

## Required invariants

1. Preserve Pi's native block order, colors, Markdown, timing and warning rows, expand/collapse callbacks and keyboard actions. Only the collapsed content and its elision hint may differ under D1 and A2.
2. Keep the existing tool definition, command execution, permission decisions, exit status, model payloads, and session data. The extension adds no execution, network, storage, or provider hooks.
3. Preserve native settings precedence. An enabled thinking preview changes the look of a block Pi already considers collapsed. Expanding one block leaves the other blocks and the saved preference alone.
4. Preserve A4. The standalone extension runs in ordinary Pi with only Pi's own APIs and runtime modules. It takes no GenosAI configuration, launcher, profile, model, route, credential, or image-engine dependency. Later managed consumption preserves existing plugin acquisition, permissions, and provider checks.
5. Keep version mismatch, missing components, foreign renderers, or successful removal recoverable through native presentation. Keep diagnostics free of transcript content and local identities.

## Implementation tasks

1. **Reuse assessment:** Complete. No inspected published artifact meets D1, D2, D6, and A4 through its documented settings. The evidence supports native-first prioritization, without proving a standalone solution simpler or more reliable.
2. **Native Pi, Q4:** Ask for maintainer direction through the authorized contribution route before a PR. Once approved, develop the narrow settings change in a Pi checkout with its current instructions. Capture the stock baseline first and run the acceptance matrix. Follow Pi's targeted test guidance and its `npm run check` and `./test.sh` PR requirements. Use Pi's published support if it lands. Review any later runtime upgrade independently.
3. **Existing-extension adaptation, Q5:** If the native route does not proceed, compare a narrowly scoped candidate against the same native fixtures. Measure retained internal dependencies, how much presentation and click handling must change, and whether upgrade and rollback remain bounded. Review with the relevant maintainer before depending on an artifact.
4. **Standalone fallback, Q5 then Q2–Q3:** If the adaptation review justifies an isolated comparison, use a Pi 1.8.0 prototype to gather the comparative evidence D8 requires. Proceed beyond that proof only after behavioral and visual acceptance, then review packaging and publication separately. Integrate an exact published version and verified artifact later through the existing managed Pi plugin mechanism. Keep provider metadata with the existing consumers that need it.

## Test-first and verification plan

### Red evidence

| Case | Kind | Expected result on stock Pi |
|---|---|---|
| Agent Bash | Acceptance | The last five of 25 short tagged lines render. The target shows three content rows plus the native elision hint. Include wrapped ANSI and wide characters, errors, and native truncation/file warnings. |
| Two thinking runs with prose between them | Acceptance | Each collapsed run shows only a placeholder. The target adds three head rows and a hidden-row count. Clicking one run preserves the sibling's collapse state, and a second click recollapses it. |
| Independent options and native defaults | Regression guard | Stock lacks both options. Validate input, omission, and native `hideThinkingBlock` preference in both states. With one option selected, the other surface retains stock behavior. |
| Scope and compatibility | Regression guard | Match stock HTML and noninteractive output. Exercise custom renderers, missing or unsupported seams, reload, and opt-out. Compare stored session and request data using synthetic input. A known-bad export change must fail the parity check. |
| Visual parity | Reviewer check | At the same width and theme, compare partial and settled rows, headings, ANSI styling, warnings, assistant prose, and native expanded views. Screen height is the requested difference. |

### Green evidence

- Run the same focused component and bundled-terminal fixtures with the candidate native build or, if approved, the standalone entrypoint. Cover short and long output, resize and wrapping, streaming, resumed sessions, two clicks on one block, and both global shortcuts. Check repeat loading and teardown. Use stored synthetic sessions or a loopback provider only.
- On WSL and native Windows use the Pi 1.8.0 baseline and the approved candidate in fullscreen with real terminal mouse input. Capture fixed-width before and after frames, verify independent click handling, and confirm regular-mode keyboard behavior. Exercise HTML and noninteractive modes on the same fixtures, with a known-bad control. Record any unverified platform or interaction explicitly before Q2.
- Apply the existing native Pi configuration, adapter, local endpoint, and permission checks to the later managed phase. Also run `make check`, `git diff --check`, and the repository offline suite for that phase. Run platform suites sequentially and compare unrelated failures with the same-host baseline. [GenosAI Pi verification](../agents/tests/providers/pi/README.md)

## Documentation plan

For a native contribution, Pi's settings and usage docs own option meanings and defaults. For a standalone fallback, its README owns loading, options, compatibility, and fallback. Document `hideThinkingBlock: true` in Pi's own `settings.json`, or Pi's `Ctrl+T` toggle, to start with thinking collapsed. Bash starts collapsed in stock Pi. The feature keeps ownership of the visibility preference with Pi. Any later [managed plugin documentation](../agents/providers/pi/plugins/README.md) describes acquisition, pin, selection, and rollback and links to the behavior owner.

## Rollout and rollback

Capture and compare behavior in synthetic Pi homes. A release carrying native settings can be tried with only the desired options present. Removing those options restores stock rendering while retaining Pi's visibility preference. For a standalone candidate, remove its optional selection and restart Pi. Publication and managed rollout remain subject to their own gates.

## Completion criteria

The selected route meets D1, D2, and D6–D8 on WSL and native Windows with preserved native defaults and no export or noninteractive regression. A native result is available through a released Pi version. For the standalone route, comparative proof satisfies D8, publication requires Q2 and clean-home artifact verification, and managed completion requires Q3, pin and integrity evidence, and passing installed-route checks. The plan stays open through the applicable gates.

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
