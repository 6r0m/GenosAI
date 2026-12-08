# Native Pi previews for Bash output and thinking

**Status:** REVIEW REQUIRED. Compact Tools is the preferred tool-preview solution. Two upstream fixes are proposed. Managed rollout requires the accepted package and native Windows verification.

**Scope:** Compact Tools truncation warnings and HTML export parity. Thinking previews are a separate investigation.

**Stable documentation owners:** Compact Tools owns its renderer and supported tool coverage. Pi owns the render API and HTML export. [Managed Pi plugins](../agents/providers/pi/plugins/README.md) owns any later GenosAI acquisition and selection.

## Contents

- [Goal and authority](#goal)
- [Verified evidence](#verified-evidence)
- [Compact Tools trial results](#compact-tools-trial-results)
- [Current architecture and source of truth](#current-architecture-and-source-of-truth)
- [Decision and invariants](#decision)
- [Implementation tasks](#implementation-tasks)
- [Test-first and verification plan](#test-first-and-verification-plan)
- [Documentation, rollout, and completion](#documentation-plan)

## Goal

Use Compact Tools' two-line Bash display with independent expansion. Preserve an indication of native output truncation while collapsed and retain complete custom-tool HTML exports. Keep the separately collapsible thinking preview as an independent goal.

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

- **D8 [SUPERSEDED IN PART by D12]** Perform the reuse-first assessment before implementing an independent plugin. Prefer a native Pi contribution, then adapting an existing plugin. Proceed independently only if the approved behavior is evidenced and the comparative complexity and maintenance burden are lower.
  - Supersedes in part: D4 and D5, as described in their effects.
  - Effect: D12 gives Compact Tools priority for tool previews. The comparison requirement for any independent implementation survives.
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

- **D12** Prefer Compact Tools for tool previews and pursue the two fixes through its original maintainers. Preserve the existing two-line display and complete custom-tool exports. Verify native Windows before managed rollout and keep thinking previews separate.
  - Supersedes in part: D8 gives way to Compact Tools first for this scope. D12 uses the existing display in place of the earlier Bash row and setting proposals in A2 and A3. The native visibility behavior in A3 remains in force.
  - Effect: Investigate the warning indicator and export-safe renderer selection without a fork, UI redesign, new settings, or a Pi core change absent demonstrated necessity. Q4 gates external contact and Q3 gates adoption of a particular release.
  - Reason: The isolated trial showed the existing plugin handles compact Bash and independent expansion.
  - Date/source: 2026-12-08, Compact Tools preference and upstream improvement request.

### Operator gates

- **Q1 [CLOSED by D6]** Should commands entered with `!` and `!!` also gain clickable previews? Default while open: A1. Supporting those commands would add a separate component and interaction decision.
- **Q2 [OPEN - BLOCKING]** After prototype acceptance, approve the standalone source home, package identity, license and provenance, and release target in the packaging and publication review. This gates establishing a release and sending anything to a public service. Publication requires an explicit instruction naming the target and operation.
- **Q3 [OPEN - BLOCKING]** After a public release exists, approve the exact pinned artifact and its managed integration. This gates changes to GenosAI's acquisition and launch path.
- **Q4 [OPEN - BLOCKING]** Obtain operator authorization for the named upstream communication before posting. Pi's maintainer gate applies before a PR. This holds external contribution work only.
- **Q5 [OPEN - BLOCKING]** If the native route is declined or the operator chooses to leave it, review a narrowly scoped adaptation before authorizing an isolated comparison with a standalone prototype. Promote an independent implementation only when that comparison supports D8.
- **Q6 [OPEN - BLOCKING]** Approve the proposed whole-block acceptance contract in the Decision section before choosing a public API, setting or implementation. This gates replacing A2 and A3.
  - Applicability: D12 sets the Bash display for this investigation. Q6 remains relevant to a separate thinking design or a return to the independent whole-block proposal.

### Working assumptions

- **A1 [RESOLVED by D6 and D7]** Apply this to built-in agent-run `bash` only. Scope per-block mouse acceptance to Pi's native fullscreen mode. Preserve native keyboard controls in both TUI modes.
- **A2 [RESOLVED by D7]** Use three rendered content rows as the acceptance example. Bash keeps its native tail and elision hint. Thinking shows the head with a muted hidden-row count. Headers, warnings and hints sit outside the content budget.
- **A3 [RESOLVED by D4, D6, and D7]** Make the two proposed line limits independent, opt-in options of one managed plugin. Omission selects native behavior. Preserve the existing meaning and precedence of `hideThinkingBlock`; Pi decides when a thinking block is collapsed.
- **A4 [RESOLVED by D7]** Scope the new presentation to the interactive terminal. Preserve native HTML exports and print, JSON, and RPC behavior.
- **A5 [ACTIVE]** MIT is the candidate license for a standalone release, subject to Q2 and verification of source and dependency provenance.

## Non-goals

D2, D6, D9 and D12 apply. Transcript-wide focus modes, a GenosAI Pi pin change, transcript data format changes and changes to tool result retention are outside this review. The previous trial's wider tool coverage was accepted for evaluation. Permanent managed selection remains under Q3.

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

**Unverified:** Corrected package behavior, native Windows terminal acceptance, runtime behavior of the other candidates, and maintainer acceptance. The Compact Tools trial exercised the pinned WSL 1.8.0 CLI. No managed plugin integration was tested.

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

A follow-up probe ran the actual Pi 1.8.0 session exporter and renderer resolver on WSL and native Windows Node. A synthetic global resolver removed the custom header marker. Limiting the resolver to `bash` restored the complete custom header and still selected the Bash wrapper. Both runtimes excluded `bash`, `read`, `write`, `edit` and `ls` from extension export prerendering and included PowerShell, `grep`, `find` and the custom tool. This establishes the selection boundary on the pin. The probe did not load a corrected Compact Tools release or exercise Windows terminal interactions. [Pi export filter](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/index.ts)

## Current architecture and source of truth

- **Pi owns visibility, layout and output.** `ToolExecutionComponent` wraps its renderer in a native `MouseRegion`. Agent Bash places one width-aware `VisualLinePreview` in the collapsed result and emits warnings and timing as separate children. `AssistantMessageComponent.updateContent` builds one region per thinking run and owns its visibility overrides. `InteractiveMode` owns the global shortcuts. [Agent Bash renderer](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/tools/renderers/bash.ts) · [Tool row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/tool-execution.ts) · [Thinking row](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/assistant-message.ts) · [Visual truncation](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/visual-truncate.ts)
- **GenosAI owns optional extension selection.** [The plugin registry](../agents/providers/pi/runtime/plugins.js) validates and merges global and profile options. [The projector](../agents/providers/pi/runtime/configure.js) and [launcher](../agents/providers/pi/runtime/launch.sh) pass reviewed local entrypoints to the pinned CLI. The launcher already accepts an explicit local extension path for a disposable trial. The current plugin launch envelope computes route metadata because its present plugin uses it. [Plugin contract](../agents/providers/pi/plugins/README.md)
- **Permissions and preferences have separate owners.** The required [permission adapter](../agents/providers/pi/permissions/adapter.js) owns tool decisions. [Pi runtime preferences](../agents/providers/pi/runtime/README.md) document how the managed thinking default is seeded and how Pi saves its per-profile preference.

## Problem and root cause

Compact Tools picks the first eligible line from the native rendered result and discards Pi's visual omission hints. For a long Bash result, Pi appends the truncation and spill-file warning after the preview, so the one-line selection hides the warning. In the export path, the global resolver also wraps custom tools. Their header is rendered once in collapsed state, and HTML expansion swaps only the result view. [Compact Tools renderer](https://github.com/nicknisi/pi-extensions/blob/main/packages/compact-tools/index.ts) · [Native Bash warnings](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/tools/renderers/bash.ts) · [HTML template](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/template.js)

## Decision

1. **Truncation indication.** In Compact Tools' existing collapsed result line, reserve width for a small indicator when Pi's structured details identify actual native output truncation. For Bash, inspect `details.truncation.truncated` and the native full-output save error, using the public `BashToolDetails` shape. Preserve normal color and expansion controls. At narrow widths make room by trimming the excerpt first. Leave timing, paths and full diagnostics in the delegated expanded view. A normal five-row result preview and output that merely contains the word `Truncated` should produce no warning indicator. Other selected built-ins can use their own verified detail flags where they emit a native truncation warning. Avoid inferring metadata from ANSI, rendered strings or incidental viewport elision. Pi supplies structured details for streaming and completed shell results, including ordinary nonzero exits. Abort and timeout paths can surface text only. Keep the existing expanded error when structured detail is absent. [Public shell details and handling](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/tools/bash.ts)
2. **Complete HTML export.** Prefer Compact Tools' existing public resolver with selection narrowed to explicitly supported, template-exported tool names on the pinned Pi. Use `bash` as the smallest proven set and confirm any added names against stock export on each supported Pi version. Return `next()` for other tools so their original renderers, including deeper extension resolvers, supply the HTML. This also leaves those tools at stock presentation in the TUI. Check whether the maintainer accepts that coverage trade-off. Pi 1.8.0 and the inspected `main` expose no target in `ToolRendererResolver` or `ToolRenderContext`. Session mode, expansion state and `isPartial` are unsuitable because interactive `/export` shares the resolver and the render state overlaps live rows. If preserving compact custom tools in the TUI becomes a requirement, evidence supports asking for an explicit interactive-only resolver option with the current default preserved. That Pi proposal is conditional. [Public renderer contract](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/extensions/types.ts) · [Session export](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/agent-session.ts)

**Maintainer check.** The public issues and pull requests searched yielded no decision on either fix. The maintainer has moved Compact Tools to published Pi APIs and documents a two-line display across tools. That supports the warning change's fit and makes the narrower selection a behavior change to discuss. Under Q4, seek the maintainer's preference on the two changes separately. Use the short warning and custom-header reproductions, the two-line and native-export acceptance tests, and an explicit coverage trade-off. Follow the repository's conventional PR title and changeset rules for any later authorized contribution. [Compact Tools behavior](https://github.com/nicknisi/pi-extensions/blob/main/packages/compact-tools/README.md) · [Public API adoption](https://github.com/nicknisi/pi-extensions/pull/235) · [Contribution instructions](https://github.com/nicknisi/pi-extensions/blob/main/AGENTS.md)

**Thinking preview.** Keep Q6 and the prior rendered Markdown head-preview proposal available for a separate decision. Preserve `hideThinkingBlock`, empty-label suppression and per-run mouse handling. Compact Tools owns tool rows only. [Native thinking component](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/modes/interactive/components/assistant-message.ts)

### Premise / KISS gate

Compact Tools already owns width handling and the two-line wrapper. One conditional status on the existing output row and one selection check at its existing resolver are enough for the demonstrated scope. The narrow resolver gives up compact custom-tool rendering in the TUI. It needs no settings, new registry, lifecycle hook, duplicate exporter or GenosAI renderer. Verify supported names at Pi upgrade because the export exception list is a Pi implementation detail.

### Alternatives considered

1. **Keep the global wrapper.** Preserves broad compaction but the trial showed it loses custom-header detail in HTML. Delegating only the expanded result cannot restore that header.
2. **Request interactive-only selection from Pi.** Would preserve broad compaction and allow the native export to use downstream renderers. Reconsider only if the maintainer rejects the narrower coverage and that coverage is required. Keep Pi core and forks outside the current work.

## Required invariants

1. Retain the existing Compact Tools two-line frame, Pi colors, failure visibility, fullscreen per-block click and native keyboard toggle. Preserve the full delegated expanded view, including timing, all content available to Pi and diagnostic details. A native truncation indicator fits on the existing result row.
2. Keep the existing tool definition, command execution, permission decisions, exit status, model payloads, and session data. The extension adds no execution, network, storage, or provider hooks.
3. Preserve native settings precedence. An enabled thinking preview changes the look of a block Pi already considers collapsed. Expanding one block leaves the other blocks and the saved preference alone.
4. Preserve A4. Keep Compact Tools independently usable through Pi. GenosAI's later role is optional release acquisition and selection, with permission checks still required.
5. Keep version mismatch, missing components, foreign renderers, or successful removal recoverable through native presentation. Keep diagnostics free of transcript content and local identities.

## Implementation tasks

1. **Isolated trial, D11:** Complete. Use the captured stock and 0.3.5 behaviors as controls for both fixes.
2. **Upstream direction, Q4:** Ask the Compact Tools maintainer about the warning marker and export-safe scope using the Decision evidence. Keep the two fixes independently reviewable. If broader TUI coverage is required, record the specific gap before considering a narrow Pi registration change. Leave Q5 and Q6 on their separate paths.
3. **Compact Tools contribution:** Once approved for implementation, work in the existing package and test files. Add a changeset for each user-facing change as appropriate. Run `pnpm test -- packages/compact-tools/index.test.ts`, `pnpm typecheck`, `pnpm lint`, and the repository's formatting check. Use a conventional PR title for any authorized submission. [Compact Tools development](https://github.com/nicknisi/pi-extensions/blob/main/packages/compact-tools/README.md#development) · [Upstream instructions](https://github.com/nicknisi/pi-extensions/blob/main/AGENTS.md)
4. **Isolated acceptance before Q3:** Prove the accepted package on the pinned WSL and native Windows terminals and repeat against the exact published artifact through Pi's ordinary install route. Record screenshots, export parity, permission behavior and rollback before any managed rollout.
5. **Managed rollout, Q3:** Review an exact release and its integrity after acceptance. Use GenosAI's managed selection mechanism for the approved release and run the installed-provider checks. Keep rendering code and tool metadata interpretation in the upstream package.

## Test-first and verification plan

### Red evidence

| Case | Kind | Evidence and expected behavior |
|---|---|---|
| Truncation indication | Regression guard | Unchanged 0.3.5 hides the stock warning for 2,015 tagged Bash lines. Require a marker within the existing result row for native line and byte truncation and the full-output save error, using synthetic typed details for the latter. Cover streaming and final results, a nonzero exit, narrow width, ordinary output and warning-shaped stdout. Expansion still shows the native warning, path or save error. |
| Export parity | Regression guard | In the active TUI, export the same multiline Bash and custom tool with and without the candidate. Verify a final heredoc marker, the full retained result, a distinct final custom-header marker and the expanded custom result. The unchanged instance must fail the custom-header check. Include a selected built-in and an excluded non-template tool and verify downstream renderers still run. The same test must catch accidental selector broadening after a Pi upgrade. |
| Existing compact interaction | Acceptance | Compare stock, 0.3.5 and candidate at the same width. Verify two content rows, a visible running preview, failure color, only the clicked block expanding, `Ctrl+O`, and complete expanded command and result. Confirm routine timing and diagnostics stay collapsed and thinking visibility follows stock. |
| Permission and rollback | Regression guard | Keep the local allowed write, denied scratch staging with an empty index, saved session parity and removal checks from D11. Check print, JSON and RPC with the same synthetic state and confirm no change to dispatch or outputs. |

### Green evidence

- Run the same component and bundled-terminal fixtures against the accepted package using stored synthetic sessions or a loopback provider. Check repeat loading, resume, removal, other tools and manual shell.
- Before managed rollout, run the exact package on WSL and native Windows Pi 1.8.0 in fullscreen with real mouse input, plus regular-mode `Ctrl+O`. Capture fixed-width screenshots of streaming, failure, the collapsed warning, expanded content and a neighboring block. Use the native Windows shell path and permission adapter, full HTML export and clean install/removal. The Windows exporter probe proves resolver routing only.
- Apply the existing native Pi configuration, adapter, local endpoint, and permission checks to the later managed phase. Also run `make check`, `git diff --check`, and the repository offline suite for that phase. Run platform suites sequentially and compare unrelated failures with the same-host baseline. [GenosAI Pi verification](../agents/tests/providers/pi/README.md)

## Documentation plan

The upstream Compact Tools README owns supported tools, warning behavior and export compatibility. A later [managed plugin documentation](../agents/providers/pi/plugins/README.md) update owns acquisition, pin, selection and rollback. Pi continues to own the thinking preference, including how `hideThinkingBlock` or `Ctrl+T` makes a block start collapsed.

## Rollout and rollback

Capture and compare behavior in synthetic Pi homes. `pi remove` and restart must restore stock TUI and custom export without changing the saved session. Later managed rollback removes the optional selection through its owner and restarts Pi. Before any managed rollout or Pi pin change, rerun the export and renderer selection checks against the exact Pi and package pair.

## Completion criteria

An accepted Compact Tools release meets D12 and the verification matrix on WSL and native Windows. Record two-line display, streaming, native expansion, warning visibility, complete HTML export, permission parity and rollback. Managed work additionally requires Q3, an exact pin with integrity evidence, and passing installed-route checks. Thinking preview work closes separately.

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

### 2026-12-08 - Compact Tools upstream fixes

- D12 gives the existing plugin priority and keeps its two-line display. Moved the old shared row-setting proposal out of the active Bash path.
- Verified the export resolver boundary with a known-bad global wrapper and Bash-only selection on both installed Pi runtimes. Native Windows terminal acceptance of the corrected release remains required.
- Checked public maintainer history and contribution rules. Acceptance of either change remains open under Q4.
