# Native Pi previews for Bash output and thinking

**Status:** CLOSED. Compact Tools 0.3.5 is installed and enabled globally in managed Pi on WSL and native Windows.

**Scope:** Native Windows acceptance and optional managed selection of Compact Tools 0.3.5. Thinking previews are separate.

**Stable documentation owners:** Compact Tools owns its renderer and supported tool coverage. Pi owns the render API and HTML export. [Managed Pi plugins](../../agents/providers/pi/plugins/README.md) owns GenosAI acquisition and selection.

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

Use the upstream Compact Tools two-line display and native expansion in managed Pi. Verify it works on native Windows and preserve the package's current tool coverage.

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

- **D12 [SUPERSEDED IN PART by D13]** Prefer Compact Tools for tool previews and pursue the two fixes through its original maintainers. Preserve the existing two-line display and complete custom-tool exports. Verify native Windows before managed rollout and keep thinking previews separate.
  - Supersedes in part: D8 gives way to Compact Tools first for this scope. D12 uses the existing display in place of the earlier Bash row and setting proposals in A2 and A3. The native visibility behavior in A3 remains in force.
  - Effect: Investigate the warning indicator and export-safe renderer selection without a fork, UI redesign, new settings, or a Pi core change absent demonstrated necessity. Q4 gates external contact and Q3 gates adoption of a particular release.
  - Reason: The isolated trial showed the existing plugin handles compact Bash and independent expansion.
  - Date/source: 2026-12-08, Compact Tools preference and upstream improvement request.

- **D13** Accept the documented collapsed-warning and custom-tool HTML limitations in Compact Tools 0.3.5. Complete native Windows terminal acceptance and, if successful, integrate that exact upstream release through the managed Pi plugin mechanism. Keep its full tool coverage and prepare upstream issue drafts.
  - Supersedes in part: D12's upstream fixes and HTML parity cease to be adoption prerequisites. Windows verification, original package ownership, unchanged playback and separate thinking work survive.
  - Effect: Do not patch Compact Tools, restrict its tool coverage, fork it or change Pi core. Upstream drafts are independent of adoption and external posting remains under Q4.
  - Reason: The limitations are acceptable in the current workflow and narrowing coverage would remove useful compact rendering.
  - Date/source: 2026-12-08, workflow approval.

### Operator gates

The outstanding gates below apply to separate thinking, upstream contribution, or fallback work. Managed Compact Tools adoption under D13 is complete.

- **Q1 [CLOSED by D6]** Should commands entered with `!` and `!!` also gain clickable previews? Default while open: A1. Supporting those commands would add a separate component and interaction decision.
- **Q2 [OPEN - BLOCKING]** After prototype acceptance, approve the standalone source home, package identity, license and provenance, and release target in the packaging and publication review. This gates establishing a release and sending anything to a public service. Publication requires an explicit instruction naming the target and operation.
- **Q3 [CLOSED by D13]** After a public release exists, approve the exact pinned artifact and its managed integration. This gates changes to GenosAI's acquisition and launch path.
  - D13 authorizes 0.3.5 after native Windows terminal acceptance.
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

D2, D6, D9 and D13 apply. The Pi pin stays at 1.8.0. Pi retains ownership of native visibility preferences, transcript data and tool result retention. Package redesign and thinking preview implementation are outside this change.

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
- **GenosAI owns optional extension selection.** [The plugin registry](../../agents/providers/pi/runtime/plugins.js) validates and merges global and profile options. [The projector](../../agents/providers/pi/runtime/configure.js) and [launcher](../../agents/providers/pi/runtime/launch.sh) pass reviewed local entrypoints to the pinned CLI. The launcher accepts an explicit local extension path for a disposable trial. Route metadata serves the image-budget plugin. [Plugin contract](../../agents/providers/pi/plugins/README.md)
- **Permissions and preferences have separate owners.** The required [permission adapter](../../agents/providers/pi/permissions/adapter.js) owns tool decisions. [Pi runtime preferences](../../agents/providers/pi/runtime/README.md) document how the managed thinking default is seeded and how Pi saves its per-profile preference.

## Problem and root cause

Stock Pi caps the Bash result preview and renders the whole command header. Compact Tools bounds both and delegates expansion. Its one-line output preview omits the native truncation warning until expansion. Its global renderer also shortens the header for custom tools that Pi prerenders for HTML. Native Bash uses the HTML template and keeps its full command. [Compact Tools renderer](https://github.com/nicknisi/pi-extensions/blob/main/packages/compact-tools/index.ts) · [Pi HTML exporter](https://github.com/earendil-works/pi/blob/v1.8.0/packages/coding-agent/src/core/export-html/index.ts)

## Decision

D13 keeps the unchanged upstream package and its full tool coverage. Both observed limitations are accepted for 0.3.5. No upstream change or reply gates adoption. GenosAI owns optional selection and the exact installed dependency pin. Thinking stays under its separate investigation.

Compact Tools and its dependency are acquired in the existing Pi runtime prefix by the generated npm lock. The launcher passes the published entrypoint only when a profile selects it. Compact Tools requests no route metadata and runs alongside the existing permission adapter.

### Upstream tracking

Both reports were verified open with zero comments on 2026-12-08. They cover Pi 1.8.0 with Compact Tools 0.3.5.

- The collapsed Bash preview omits the native truncation warning until expansion. [Issue #267](https://github.com/nicknisi/pi-extensions/issues/267)
- Custom-tool HTML exports omit later header lines. [Issue #268](https://github.com/nicknisi/pi-extensions/issues/268)

## Implementation tasks

1. Verify the unchanged package in the native Windows terminal using the WSL fixture as a baseline. Observe streaming, a successful and a failed command, the truncation warning after expansion, native mouse and keyboard toggles, the existing permission adapter, built-in and custom HTML, and rollback.
2. On native Windows acceptance, pin the released package and use the existing optional plugin registry and launcher. Keep rendering in the upstream package and leave active profiles unselected by default.
3. Verify both native managed launch routes using disposable homes, including selected and unselected profiles, a missing or invalid pin, permission startup, and opt-out.
4. **Upstream reports filed.** See [upstream tracking](#upstream-tracking). Any further external contribution remains under Q4.

## Test-first and verification plan

Use stock and 0.3.5 with tagged multiline Bash output, live partial output, a failing exit, truncation past 2,000 lines, an unrelated sibling block and a multiline custom-tool header. Verify complete expansion and the two accepted limitations in the actual native terminal and HTML export. Check the existing guard with an allowed scratch write and a denied Git operation. Remove the extension and reopen the same transcript.

For managed adoption, validate profile selection and option rejection, exact archive integrity in the existing lock, acquisition through the owned installer, actual native loading, a missing or invalid pin refusal before projection, and rollback through opt-out. Compare unselected behavior and the required permission adapter on WSL and native Windows.

## Documentation plan

[Managed Pi plugins](../../agents/providers/pi/plugins/README.md) owns the pin, opt-in and rollback instructions, and the two known limitations. Compact Tools owns rendering. Pi owns thinking visibility.

## Rollout and rollback

Select the optional plugin on a new managed Pi launch once the runtime prefix contains the pin. Remove its selection and restart to restore stock tool rendering. Preserve sessions, visibility preferences, permissions and unrelated packages.

## Completion criteria

The same 0.3.5 release passes native WSL and Windows terminal checks. Managed opt-in and opt-out work through the actual launcher, and the exact release and its dependency are locked. Both limitations are filed in the upstream tracker.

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

### 2026-12-08 - Managed Compact Tools 0.3.5

- D13 accepts the two known limitations and closes Q3 for the exact release after native Windows acceptance.
- Native Windows ConPTY verified streaming, independent mouse expansion, keyboard toggles, failures, truncation warnings on expansion, the required permission adapter and rollback. HTML reproduced the same Bash and custom tool behavior as the WSL trial.
- Installed both locked packages with npm on WSL and Windows and checked their registry archive integrity and installed entrypoints. The managed launcher on both platforms rendered the selected profile compactly, kept the unselected profile stock, and restored stock after opt-out. Reopened transcripts stayed byte-identical.
- Prepared both upstream issue drafts. Q4 remains open for external communication.

### 2026-12-08 - Upstream reports filed

- Verified the posted reports and their status in [upstream tracking](#upstream-tracking). D13 keeps adoption independent of their resolution.

### 2026-12-08 - Live enablement and closure

- Refreshed both managed runtimes with `make install PROVIDER=pi PLATFORM=both RUNTIME=1` and selected Compact Tools once in the global Pi configuration.
- Verified that both live Pi 1.8.0 runtimes resolve and load Compact Tools 0.3.5. Local configuration checks passed.
- Closed the managed adoption todo. The upstream reports remain tracked separately from adoption, and thinking previews retain their own scope.
