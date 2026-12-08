# Native Pi previews for Bash output and thinking

**Status:** REVIEW REQUIRED

**Scope:** Managed Pi presentation on the pinned runtime

**Stable documentation owner:** [Managed Pi plugins](../agents/providers/pi/plugins/README.md)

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

### Operator gates

- **Q1 [OPEN - NON-BLOCKING]** Should commands entered with `!` and `!!` also gain clickable previews? Default while open: A1. Supporting those commands would add a separate component and interaction decision.

### Working assumptions

- **A1 [ACTIVE]** Apply this to built-in agent-run `bash` only. Scope per-block mouse acceptance to Pi's native fullscreen mode. Preserve native keyboard controls in both TUI modes.
- **A2 [ACTIVE]** Use three rendered content rows as the acceptance example. Bash keeps its native tail and elision hint. Thinking shows the head with a muted hidden-row count. Headers, warnings and hints sit outside the content budget.
- **A3 [ACTIVE]** Make the two proposed line limits independent, opt-in options of one managed plugin. Omission selects native behavior. Preserve the existing meaning and precedence of `hideThinkingBlock`; Pi decides when a thinking block is collapsed.
- **A4 [ACTIVE]** Scope the new presentation to the interactive terminal. Preserve native HTML exports and print, JSON, and RPC behavior.

## Non-goals

D2 applies. A1 bounds the affected tools. Public package publication, changes to Pi's pin, and changes to transcript formats or tool result retention are outside this todo.

## Verified evidence

| Evidence | What it establishes |
|---|---|
| Installed WSL Pi 1.8.0 component probe with 25 distinct synthetic Bash lines | Agent Bash showed the last five content rows when collapsed and all 25 after its native click. The manual shell component showed 20 rows. Pi's HTML renderer independently produced five collapsed rows and all 25 expanded. |
| Installed WSL Pi 1.8.0 component probe with two thinking runs divided by assistant prose | A hidden run rendered a placeholder. Clicking the first revealed all four of its synthetic text blocks while the second stayed collapsed. The Markdown transformer received no visibility state. The settings schema exposed neither proposed option. |
| Bundled WSL Pi 1.8.0 under a fullscreen PTY, using a synthetic stored transcript and an offline diagnostic extension | The package entry point exposed the same `AssistantMessageComponent` and `ToolExecutionComponent` constructors as the live rows. An unbundled import alone would prove only the SDK route. The probe did not modify the prototypes. |
| Published extension packages and source inspected without loading them | `pi-compact-activity` 0.5.5 patches multiple component types and includes group and user-message rendering. `pi-tidy` 0.14.0 adds tool groups and framing. `pi-yancy-ui` 0.1.0 adds timers and summaries. `@schovest/pi-compact-display` 0.2.3 supports tool limits and optional grouping, along with separate component patches. `@99percentpeople/pi-thinking-fold` 0.1.12 previews active and optionally completed reasoning, but clicks toggle global state. The focused packages cover parts of D1. [Compact Activity](https://pi.dev/packages/pi-compact-activity?name=pi-coding-agent) · [Pi Tidy](https://github.com/Andy8647/pi-tidy) · [Yancy UI](https://github.com/Yancyz1/pi-yancy-ui) · [Compact Display](https://pi.dev/packages/%40schovest/pi-compact-display?name=thinking) · [Thinking Fold](https://pi.dev/packages/%4099percentpeople/pi-thinking-fold?name=web) |

**Refuted premise:** Public rendering hooks alone cover both previews while preserving all of A4. The Markdown transformer only sees content that is already visible. The tool renderer gets expansion state, but native HTML export calls the same registry. [Markdown transform](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/markdown-transform.ts) · [HTML export renderer](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/tool-renderer.ts)

**Unverified:** Exact extension implementation, hook teardown and composition with other renderers, Windows component identity, actual mouse hit-testing after clipping, and large-session redraw cost. The feasibility probes exercised stock components and the bundled WSL route.

## Current architecture and source of truth

- **Pi owns visibility, layout and output.** `ToolExecutionComponent` wraps its renderer in a native `MouseRegion`. Agent Bash places one width-aware `VisualLinePreview` in the collapsed result and emits warnings and timing as separate children. `AssistantMessageComponent.updateContent` builds one region per thinking run and owns its visibility overrides. `InteractiveMode` owns the global shortcuts. [Agent Bash renderer](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/tools/renderers/bash.ts) · [Tool row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/tool-execution.ts) · [Thinking row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/assistant-message.ts) · [Visual truncation](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/visual-truncate.ts)
- **GenosAI owns optional extension selection.** [The plugin registry](../agents/providers/pi/runtime/plugins.js) validates and merges global and profile options. [The projector](../agents/providers/pi/runtime/configure.js) and [launcher](../agents/providers/pi/runtime/launch.sh) pass reviewed local entrypoints to the pinned CLI. The launcher already accepts an explicit local extension path for a disposable trial. The current plugin launch envelope computes route metadata because its present plugin uses it. [Plugin contract](../agents/providers/pi/plugins/README.md)
- **Permissions and preferences have separate owners.** The required [permission adapter](../agents/providers/pi/permissions/adapter.js) owns tool decisions. [Pi runtime preferences](../agents/providers/pi/runtime/README.md) document how the managed thinking default is seeded and how Pi saves its per-profile preference.

## Problem and root cause

The native Bash row fixes its preview to five rendered lines. The native thinking row chooses full Markdown or the placeholder before the Markdown transformation stage. Neither is configurable in the pinned release. Manual `!` and `!!` use a separate [shell execution component](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/bash-execution.ts), with its own limit and no per-block click in that component.

## Decision

**Proposal.** Keep one optional local extension. Prefer two narrow, version-checked TUI adapters over transplanting a renderer. Carry the proposed `toolPreviewLines` and `thinkingPreviewLines` inside the existing managed plugin option envelope. They are GenosAI extension options, with no native settings projection.

- **Bash** Use the live `ToolExecutionComponent` result-renderer boundary as the candidate integration point. Delegate to the existing renderer and adjust only the native collapsed Bash preview's line limit when its component shape matches. Preserve native wrapping, hint, warnings, styling, and click target. Do not infer the rendering surface from flags such as `showImages` or `durationMs`.
- **Thinking** Use the exported assistant component's native update path as the candidate integration point. Decorate each eligible collapsed placeholder within its existing mouse region using native Markdown, theme and width behavior. Clip the rendered rows, without clipping input Markdown. Keep Pi's click callback and expanded branch. Fail back to the original component for absent, empty, redacted, or unrecognized thinking runs.
- **Compatibility** Require the reviewed runtime version and expected component shapes. Confirm both seams in the bundled CLI before committing to them. Missing or changed internals produce stock rendering and one local diagnostic, while Pi and the required permission adapter continue to load. Reuse Pi's row state and lifecycle. Verify teardown and idempotence across reload, and leave competing custom renderers alone. If the required scope needs a wider patch, return for design review.

### Premise / KISS gate

Pi already builds the rows, owns their click state and renders full content. The proposal adds one optional entrypoint and two component-level dependencies. It removes the need to recreate Bash styling, implement a second collapse state, or maintain a UI framework, patched runtime, new package dependency, or settings file. The narrower scope gives up previews for other tools and the manual shell under A1.

### Alternatives considered

- **Public resolver only.** `registerToolRenderer` is suitable for replacing Bash presentation and exposes expansion state. It has no terminal-only discriminator and no preview-length parameter for the renderer it delegates to. A Markdown transformer cannot replace the hidden thinking branch or tell a click expansion from an ordinary render. [Native extension APIs](https://docs.pi.dev/latest/extensions)
- **Modify Pi at source.** Putting both options in the native renderers would remove the local component hooks. Carrying a patched build would change acquisition and release verification. An upstream setting is a future option if Pi supports it. [Upstream preview-line discussion](https://github.com/earendil-works/pi/discussions/1576)
- **Adopt existing packages.** The inspected candidates require visible or behavioral changes outside D1, or leave part of D1 unsatisfied. The evidence table identifies the closest matches.

## Required invariants

1. Preserve Pi's native block order, colors, Markdown, timing and warning rows, expand/collapse callbacks and keyboard actions. Only the collapsed content and its elision hint may differ under D1 and A2.
2. Keep the existing tool definition, command execution, permission decisions, exit status, model payloads, and session data. The extension adds no execution, network, storage, or provider hooks.
3. Preserve native settings precedence. An enabled thinking preview changes the look of a block Pi already considers collapsed. Expanding one block leaves the other blocks and the saved preference alone.
4. Respect A4 and leave other providers, Pi tools, and profiles on their established routes. The optional display plugin must impose no model, endpoint, credential, or image-engine requirement. Preserve the image plugin's route validation and acquisition.
5. Keep version mismatch, missing components, foreign renderers, or successful removal recoverable through native presentation. Keep diagnostics free of transcript content and local identities.

## Implementation tasks

- [ ] Add the acceptance fixtures below and capture the red observations with the pinned bundled CLI. Use synthetic sessions or a loopback provider, with the same fixture for red and green.
- [ ] Prove the two component seams with an explicit local extension in a disposable profile. Preserve all native child components outside the affected slot. Verify normal install, replay, streaming, native mouse dispatch and reload before wiring configuration.
- [ ] Add one reviewed plugin entrypoint and two optional positive safe-integer options in the existing registry under A3. Make endpoint and image-engine data conditional on its existing consumer where needed. Keep the same launch path and avoid a new config owner, CLI wrapper, or parallel lifecycle.
- [ ] Cover fallback, conflicts and teardown. Admit future source and test files through the [source manifest](../tools/source-manifest.json) only after the public-source decision. Update the stable owner and run the acceptance matrix before diff review.

## Test-first and verification plan

### Red evidence

| Case | Kind | Expected result on stock Pi |
|---|---|---|
| Long Bash run | Acceptance | The last five of 25 short tagged lines render. With a three-row preference the desired baseline comparison is three content rows plus the native elision hint. Include a long wrapped ANSI or wide-character line, error result and a native truncation/file warning. |
| Two thinking runs with prose between them | Acceptance | After collapse, each run displays a placeholder and none of its tagged Markdown lines. Native click expands one run with its full text. The desired case adds a three-row head and hidden-row count before and after the click, and leaves the sibling collapsed. |
| Per-profile selection and independent options | Regression guard | The proposed option is not known to the registry and cannot choose a preview. Reject invalid numbers and unknown keys before projection. A profile opting in only for thinking must retain the five-row Bash baseline, and vice versa. |
| Terminal-only rendering and native fallback | Regression guard | Compare screenshots or rendered rows with stock behavior under different versions, missing component seams, alongside a custom renderer, and after reload or opt-out. Verify an intentionally switched export path fails an assertion if the HTML Bash preview changes. Compare representative stored session records and provider fixture payloads, and retain the existing permission refusal. |
| Visual parity | Reviewer check | At the same terminal width and theme, compare partial and settled rows, headings, ANSI styling, warnings, assistant prose and native expanded views. Screen height is the requested difference. |

### Green evidence

- Run the same matrix through a focused Node fixture, proposed `node --test agents/tests/providers/pi/preview.test.js`, with the pinned native CLI supplied using [the existing test setup](../agents/tests/providers/pi/README.md). Cover rows shorter than the budget, wrapping after resize, streaming completion, resumed sessions, two clicks on one block, and both global shortcuts. Verify duplicate loads do not stack adapters.
- On both WSL and native Windows, use the bundled `pi-sot` route in fullscreen and send real mouse input to a saved synthetic session. Capture before/after frames and compare only the affected rows. Confirm regular-mode keyboard behavior. Run the existing native Pi configuration and adapter suite with `PI_TEST_NATIVE_CLI` set and verify the installed local endpoint and permission tests still pass. Run platform suites sequentially.
- Run `make check`, `git diff --check`, and the repository offline suite. Compare any unrelated failures with the baseline for the same host. Exercise stock HTML and noninteractive modes on the same fixture under A4. Keep model traffic synthetic.

## Documentation plan

[Managed Pi plugins](../agents/providers/pi/plugins/README.md) owns opt-in configuration, scope, fallback, and how to disable the display extension. Keep [configuration](../agents/configuration.md) as the router. Cite [the runtime owner's preference section](../agents/providers/pi/runtime/README.md) for native collapse behavior and [the test owner](../agents/tests/providers/pi/README.md) for acceptance commands. Keep stable docs independent of this todo.

## Rollout and rollback

Try one disposable profile initially. Enable on a selected profile through the existing optional plugin configuration after both native platform checks. Roll back by removing that plugin entry and restarting Pi. Existing native preferences, sessions, and permissions remain available through their owners.

## Completion criteria

D1 and D2 hold in the native WSL and Windows render paths. The same fixture demonstrates the stock and opted-in display, per-row expansion, native fallback and A4. Registry validation, profile selection, and image and permission checks pass. The stable owner documents opt-in and rollback, and the final diff matches D3.

## Review record

### 2026-12-08 - Initial investigation

- Recorded D1–D3, A1–A4, and Q1. The previously completed 1.8.0 upgrade files were already modified on entry and belong to that separate change.
- Verified the native component baseline and bundled WSL component identity offline with synthetic content. The three selected existing plugin selection and thinking settings tests passed on installed Pi 1.8.0.
- Evaluated the published package artifacts without installing or running them. The extension itself and its Windows render behavior await review and implementation.
