# Vault-file coverage and scoped searches in Pi and Claude

**Status:** CLOSED. The operator accepted the production implementation in `9e09ea3`.

**Scope:** Pi's protected-path matcher and startup probe, native Pi search, and Claude's vault deny rules.

**Stable documentation owners:** [Pi permissions](../../agents/providers/pi/permissions/README.md), [Claude provider settings](../../agents/providers/claude/README.md)

## Contents

- [Goal and authority](#goal)
- [Implementation and boundaries](#current-architecture-and-source-of-truth)
- [Verification results](#verification-results)
- [Completion criteria and review record](#completion-criteria)

## Goal

Refuse explicitly targeted vault reads within each provider's documented tripwire coverage. Let Pi
search known non-sensitive content for text that mentions vaults or `secrets`.

## Authority register

### Operator decisions

- **D1 [SUPERSEDED IN PART by D3]** Record these findings and proposed fixes as a reviewable todo; make no gate change from the
  consuming repository.
  - Effect: scope is this plan only. Reason: not stated. Date/source: operator request, 2026-12-11.
  - D3 supersedes the plan-only limit for GenosAI. The consuming-repository boundary survives.
- **D2** Do not weaken the gate to solve a consuming repository's naming problem: no allowlist, no
  temporary disable.
  - Effect: preserves the existing protected-path checks. Reason: as stated. Date/source: 2026-12-11.
- **D3** Accept the implemented direction. Resolve F2 through native Pi `grep` and verify vault
  coverage through each provider's own mechanism. Close this todo with the documented tripwire
  boundaries and observed results.
  - Supersedes in part: D1's plan-only limit for GenosAI.
  - Effect: closure is limited to this todo. The case-sensitive release fixture is outside scope.
  - Date/source: operator acceptance, 2026-12-14.

### Operator gates

- **Q1 [CLOSED by D3]:** fund the vocabulary fix alone (F1), or also the reader-argument fix (F2)?
- **Q2 [CLOSED by D3]:** update the Claude deny list in the same change?

## Current architecture and source of truth

Pi's [gate](../../agents/providers/pi/permissions/gate.py) evaluates explicit paths and supported
shell reader arguments. The [adapter](../../agents/providers/pi/permissions/adapter.js) uses the
startup probe and per-call decisions to control gated tools. Claude owns its native defaults in
[user-settings.json](../../agents/providers/claude/user-settings.json) and projects them through its
reviewed settings apply flow. The provider documentation linked above owns the operational limits.

## Problem and root cause

The original matcher covered the `secrets/` directory and the exact `.vault_pass` basename. The
vault YAML filenames and suffixed password filenames did not match. Pi's shell reader check also
treated a search term such as `secrets` as a potential path, so `grep -rn "secrets" docs` was refused.

## Decision

| Finding | Implemented resolution |
|---|---|
| F1 | The existing Pi matcher covers `.vault_pass*`, `secrets.yml`, `secrets.yaml`, `secrets-*.yml` and `secrets-*.yaml`. The startup probe includes representative vault paths. Dotted examples such as `secrets.example.yml` fall outside the new convention. |
| F2 | `pi-sot --tools +grep` enables the native tool. Search `pattern` and `path` are separate inputs, so Pi checks the supplied path independently. The proposed positional skip was rejected because `grep -f` takes a file operand. Bash `grep -rn "secrets" docs` still triggers the conservative reader check. |
| F3 | Claude uses filesystem-rooted `Read` denies for the vault names. Its regression verifies projection of those rules, and native smoke tests verify Claude's direct `Read` behavior. Provider-wide parity is outside the accepted contract. |

The implementation reuses the existing matcher, adapter, native search and settings projection.
Existing credential rules and shell checks remain in force. The guarded repository needs no
permission configuration for this change.

## Verification results

| Check | Observed result |
|---|---|
| Pi regression controls | Before the fix, synthetic vault path decisions allowed reads that the new tests expected to deny. The updated path-tool and Bash reader cases pass. The native `grep` case permits the docs path and refuses explicit protected paths. [Pi gate tests](../../agents/tests/providers/pi/test_gate.py) |
| Pi startup and native search | Startup reports healthy. Simulating a missed match for each of the three representative vault paths makes the probe unhealthy. On Windows and WSL, installed Pi leaves `grep` inactive by default. With it enabled, native search returns the synthetic documentation match and the adapter refuses the explicitly targeted vault path. [Pi adapter tests](../../agents/tests/providers/pi/adapter.test.js) |
| Claude projection | The regression initially failed on the missing rules. The approved-plan projection now contains all five filesystem-rooted vault denies. [Claude settings tests](../../agents/tests/test_claude_settings.py) |
| Claude native reads | Installed Claude Code on Windows and WSL refused five directly addressed synthetic vault files, including nested and outside-workspace paths. The loopback control allowed those five reads. The two ordinary files remained readable with the rules active. |
| Repository checks | The source check passed on WSL and Windows. The focused Windows provider run reported 57 tests with 6 skipped. The full WSL `make test` passed on case-sensitive ext4 with 316 tests reported and 21 skipped. The Windows-backed WSL mount collapsed the two names needed by the unrelated case-collision fixture. |

Native smoke checks used synthetic data. Claude's normal reviewed apply flow governs rollout of the
tracked defaults to live settings.

## Completion criteria

- [x] Pi refuses explicit vault paths through gated path tools and supported reader arguments.
  Representative existing denies and ordinary-file allows pass regression checks. Startup becomes
  unhealthy when a representative vault path is erroneously allowed.
- [x] With native `grep` enabled, a scoped documentation search for `secrets` succeeds. An explicit
  protected path is refused. Pi judges only the supplied search path for a directory search.
- [x] Claude's reviewed projection carries the five vault rules. Native `Read` checks deny the
  representative direct paths and allow ordinary files. Each provider has its own verification.
- [x] Claims stay within supervised accident prevention. Indirect reads and implicit recursive
  traversal fall outside Pi's documented coverage. Claude's shell coverage depends on the commands
  it can analyze. The provider documentation owns the complete limitations.

## Review record

### 2026-12-11 — Investigation from the consuming repository

- The gate denied code under a directory named `secrets` while the vault filenames escaped the
  filename rules. Two ordinary shell greps were refused. Synthetic gate decisions established the
  gaps. D1 and D2 were recorded, and Q1 and Q2 opened.

### 2026-12-14 — Implementation review and closure

- GenosAI implemented the narrow filename convention and provider-specific checks in `9e09ea3`.
  Review confirmed the native Pi search route and dropped positional shell parsing and universal
  provider parity from the proposed work.
- The operator accepted the implementation. D3 closes Q1 and Q2 and authorizes archival of this todo.
