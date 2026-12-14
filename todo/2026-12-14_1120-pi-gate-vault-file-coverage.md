# Pi/Claude guards miss the vault files, and block ordinary searches

**Status:** REVIEW REQUIRED  
**Scope:** the Pi permission gate's protected-path matcher and the Claude deny list  
**Stable documentation owners:** [Pi permissions](../agents/providers/pi/permissions/README.md), [Claude provider settings](../agents/providers/claude/README.md)

## Goal

The gate refuses content reads of this machine's actual credential files — the three working vaults
and every `.vault_pass*` key — while allowing ordinary code and documentation searches whose text
merely mentions them.

## Authority register

### Operator decisions

- **D1** Record these findings and proposed fixes as a reviewable todo; make no gate change from the
  consuming repository.
  - Effect: scope is this plan only. Reason: not stated. Date/source: operator request, 2026-12-11.
- **D2** Do not weaken the gate to solve a consuming repository's naming problem: no allowlist, no
  temporary disable.
  - Effect: rules out the two shortcuts below. Reason: as stated. Date/source: 2026-12-11.

### Operator gates

- **Q1 [OPEN - NON-BLOCKING]:** fund the vocabulary fix alone (F1), or also the reader-argument fix
  (F2)? Default while open: both — F1 closes a real read gap, F2 removes the false positives that
  push agents toward unchecked paths.
- **Q2 [OPEN - NON-BLOCKING]:** update the Claude deny list in the same change? Default while open:
  yes, with a consistency test so the providers cannot drift.

## Non-goals

- Closing the documented residuals: directory-scoped recursive reads, interpreters and `bash -c`,
  Git plumbing, variable-generated paths. The README states the model as "a tripwire, not a lock";
  a pre-tool text matcher cannot close these, and claiming otherwise would be worse than saying so.
- Output filtering, sandboxing, OS isolation, or any permission grant.
- A per-repository secret manifest: the rule would live inside the repository it guards, so the agent
  it guards could edit it. The vocabulary belongs to the gate, outside every guarded repository.

## Verified evidence

### Verified facts — the gate's own decisions, called with synthetic envelopes

| call | verdict |
|---|---|
| `read scripts/secrets/vault_io.py` (pure code) | denied — false positive |
| `read scripts/vault/vault_io.py` (after the consuming repo's rename) | allowed |
| `read secrets.yml` / `secrets-manual.yml` / `secrets-archive.yml` | **allowed** |
| `read .vault_pass_auto` | **allowed** |
| `head -c 5 secrets.yml` · `cp secrets.yml /tmp/x` | **allowed** |
| `read .vault_pass` · `read .env` | denied |
| `grep -rn "secrets" docs` | **denied** — the pattern is path-resolved |
| `grep -rn x .` · `python3 -c "open('secrets.yml')"` | allowed (documented residuals) |

### Verified facts — current rules and coverage

- `gate.py`: `SECRET_PARTS = {'.ssh', '.gnupg', '.aws', '.kube', '.docker', 'secrets'}` matched
  against path *components*; `name in {'.vault_pass', '.env'}` is an exact match; `auth.json` under
  Pi/agent directories. Readers (`cat`, `head`, `tail`, `grep`, `rg`, `cp`, `sed`, `awk`, …) are
  checked per **file argument**, so a directory argument is never inspected.
- `tests/providers/pi/test_gate.py::test_secret_paths_and_readers` pins today's vocabulary: hidden
  `~/.ssh`, `.env`, `.env.local`, `secrets/x.key`, `sub/secrets/x`, `~/.aws`, `ansible/.vault_pass`;
  visible `docs/secrets.md`, `.envrc`.
- `providers/claude/user-settings.json` denies `Read` for `//**/.ssh/**`, `.gnupg`, `.aws`, `.kube`,
  `.docker`, `./.env`, `./.env.*` — the same dotfile families, and the same two gaps (no vault
  names, no `.vault_pass_auto`).
- `providers/pi/permissions/README.md`: "Text matching can produce false positives"; the residuals
  list explicitly includes "implicit recursive searches through protected directories".

### Inferences

- The false positive is not cosmetic: the two blocked commands in one consuming-repository session
  were ordinary greps. An agent that learns to reach for `python` instead has moved to the one path
  the guard does not inspect.

## Current architecture and source of truth

- One decision point: `gate.py::decide` → `secret()` for path tools, and the reader-argument loop for
  `bash`. The adapter refuses the call unless a positive marker comes back.
- The same matcher feeds the startup probe, so a new rule is exercised at session start.
- Claude's equivalent is declarative: `permissions.deny` rules in the tracked settings.
- The two providers share the write/delete guards but not this vocabulary; nothing currently tests
  that they agree.

## Problem

1. **Vocabulary gap.** `secrets.yml`, `secrets-manual.yml`, `secrets-archive.yml` and
   `.vault_pass_auto` are readable with no trip, because the rule matches a *directory* named
   `secrets` and an *exact* `.vault_pass`. These are generic Ansible conventions, not one project's
   names.
2. **Pattern as path.** Every non-flag argument is resolved as a path, so `grep -rn "secrets" docs`
   is denied. Consequence: the guard blocks normal work and teaches a workaround it cannot see.

## Decision

### F1 — cover the real files with two generic shapes

```python
VAULT_NAME = re.compile(r'^secrets[^/]*\.(?:ya?ml|json)$', re.IGNORECASE)

# inside secret(), where the file name is already computed:
if name.startswith('.vault_pass'):                 # .vault_pass, .vault_pass_auto, .vault_pass.prod
    return True
if VAULT_NAME.match(name) and not re.search(r'\.(?:example|sample|template|dist)\b', name):
    return True                                    # secrets.yml, secrets-manual.yml
```

### F2 — patterns are not paths

```python
PATTERN_SLOT = {'grep': 1, 'rg': 1, 'sed': 1, 'awk': 1}   # 1-based, first non-flag argument
```

Skip that slot in the reader loop; `grep -e` / `rg -e` keep every explicit pattern checked. No other
reader changes.

### F3 — delete the drift risk between providers

Add one test asserting the Claude deny list contains a `Read` rule for every family the Pi matcher
knows, and add the two new families there (`Read(./.vault_pass*)`, `Read(./secrets*.yml)`,
`Read(./secrets*.yaml)`).

### Premise / KISS gate

The gate already owns this decision and already ships a probe; the change is two conditions, one
table and tests — no new module, parser, manifest, process or configuration. The one capability
given up: none; every deny case that passes today keeps passing.

### Alternatives considered

- **Project-owned secret manifest** — the guarded repository would own the rule that guards it.
  Rejected.
- **Whole-tree walk to detect a directory containing protected files** — cost grows with the tree
  and the residual is documented; rejected.
- **Deny all recursive readers** — blocks ordinary work and teaches workarounds; rejected.
- **Leave it to `AGENTS.md` prose** — a rule an agent must remember is not a trip; rejected.

## Required invariants

1. Every path denied today stays denied.
2. `secrets.example.yml`, `.envrc`, `docs/secrets.md`, `ssh -i ~/.ssh/id_x` stay allowed.
3. A reader's pattern argument is never path-resolved; every other argument still is.
4. The startup probe covers the new rules, so a broken matcher blocks gated calls.
5. No new dependency, no new file read at gate time beyond what exists today.

## Implementation tasks

- [ ] Red: extend `test_secret_paths_and_readers` with the deny/allow matrix below; add the deny
      cases first and observe them fail.
- [ ] F1 in `secret()`.
- [ ] F2 in the reader loop.
- [ ] F3: Claude deny entries + the consistency test.
- [ ] Update `providers/pi/permissions/README.md` credentials row to name the two new shapes, and the
      residuals sentence if the reader change alters it.
- [ ] Run the provider test entry and the startup probe.

## Test-first and verification plan

### Red evidence (must fail before the change)

- `read secrets.yml`, `secrets-manual.yml`, `secrets-archive.yml` → allow today, deny after.
- `read .vault_pass_auto`, `head -c 5 .vault_pass_auto` → allow today, deny after.
- `cp secrets.yml /tmp/x`, `head -c 5 secrets.yml` → allow today, deny after.
- `grep -rn "secrets" docs` → deny today, allow after (proves the false positive).
- Claude consistency test → fails today (no vault families in the deny list).

### Green evidence

The same matrix passing, the full Pi gate suite, the adapter tests, and the startup probe reporting
healthy.

## Documentation plan

- **Authoritative owner:** `providers/pi/permissions/README.md` — credentials family row and, if
  needed, the residuals sentence.
- **Provider asymmetry:** `providers/claude/user-settings.json` gains the deny entries; its README
  already owns the registration shape.
- **No duplication:** the residual list stays in one place; this todo carries the narrative only.

## Completion criteria

- The matrix is green; every previously denied path is still denied.
- A consuming repository can grep its own docs for the word `secrets` and cannot read its vaults.
- No new mechanism, and the two providers agree by test.

## Review record

### 2026-12-11 — investigation round (from the consuming repository)

- **Trigger:** the gate denied reads of pure code under a directory named `secrets`, while allowing
  reads of the vault files themselves; two ordinary greps were blocked in the same session.
- **Root cause:** component matching for directories, exact matching for file names, and
  path-resolution of every reader argument.
- **Fix:** F1–F3 above.
- **Verification:** probe matrix only; no code change made.
- **Authority:** D1, D2 added; Q1, Q2 opened.
