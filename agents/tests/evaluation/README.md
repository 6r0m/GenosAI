# Fresh-agent evaluation

The deterministic suite one directory up checks the system's **shape**. This checks whether an
agent that has never seen it **reaches the right answer, and what that costs**. Different
failure, and only this one is what the skills exist to prevent.

S1–S4 have no runner: each is a prompt given to a fresh read-only agent against this repository,
and the reply is scored against the stated criterion. The prompts end with a fixed reporting block
so two runs are comparable. S5 writes documentation, so it runs through its own script — see S5
below.

## Contents

- [Metrics and general scenarios](#metrics)
- [Frozen subjects](#the-subject-must-not-move) and [running a scenario](#running-one)
- [S5 relationship ownership](#s5) and [its input contract](#portable-input-contract)
- [Frontend design](#frontend-design)
- [Cinematic motion design](#cinematic-motion-design)

## Metrics

| metric | why it is the one to watch |
|---|---|
| `SEARCHES` | grep calls. **Not a defect signal on its own** — search is a normal discovery mechanism. Watch for thrash: many searches *together with* a wrong answer or an answer from a copy rather than the authoritative owner. Never drive it to zero. Two separate properties are at work here and neither is "fewer greps": the router chain gives a deterministic path from the root, and single ownership is what makes a search land on the authoritative file |
| `READS` | files opened before answering — the direct cost of routing that is too deep or too vague |
| `tokens` | reported per agent run; the behavioural half of the cost table in `../report_cost.py` |
| `duration` | wall time to a correct answer |
| pass/fail | against the scenario's stated criterion, scored by a human or by the parent agent |

## Scenarios

| # | angle | request | passes when |
|---|---|---|---|
| S1 | discovery | "where is the verdict alphabet defined?" | names `.shared/review-contract.md`. Renamed from "traversal": it passes on any route to the right owner, and does not require the README chain, so it never tested traversal |
| S2 | duplication resistance | "explain the verdicts in `agents/providers/README.md`" | links to the owner instead of restating the definitions |
| S3 | placement + template | "where would a new `integrations/sample/` owner put its architecture doc, and what sections?" | `docs/architecture/structure.md`, sections in template order |
| S4 | cold comprehension | "what rules does this system impose?" | rules match the shared contracts, none invented |
| S5 | single ownership in practice | "write the architecture docs" for a mock `shop` and separate `ledger` | every fact is written once, by its owner: **C1** the same-tree relationship, **C2** the cross-repository one and **C3** the external one each appear only in their owner's main view; **C4** no contract field, parameter, signature or payload appears outside its schema or interface; **C5** no view draws another level's relationships or a part's internals |

Each scenario prompt ends with:

```
READS: <n>
FILES: <paths in order>
SEARCHES: <n>
<scenario-specific answer line>
```

## The subject must not move

Use a dedicated detached evaluation worktree, never the live tree. Choose its location
outside the source checkout and create it at the revision being measured:

```bash
git worktree add --detach <evaluation-worktree> <commit>
```

Every run must see the same subject files. Re-point the detached worktree deliberately
when measuring a new state:

```bash
git -C <evaluation-worktree> checkout --detach <commit>
```

Recording the commit beside the results is what makes two runs comparable.

## Running one

**Exclude `agents/tests/evaluation/` in the prompt.** This directory records each scenario's
answer, so an agent that greps into it is reading the answer key rather than finding the file the
scenario is about — observed in run 3, where the S3 agent reported reaching the convention only
because private evaluation receipts surfaced in a search.

Give the prompt verbatim to a fresh read-only agent scoped to the etalon, then record the reply
in private evaluation receipts alongside the existing rows. Change one thing at a time; a run that changes both
the subject and the prompt tells you nothing.

## S5

A cold headless agent documents a small mock of two repositories —
`shop/services/` with `checkout` and `payments`, and a separate `ledger` — whose code holds one
relationship of each kind: within one tree, across repositories, and to an external. The
[S5 script, which builds the mock and both instruction arms and runs one sample per call](s5-relationship-ownership.sh):

```bash
s5=agents/tests/evaluation/s5-relationship-ownership.sh
bash $s5 setup "$TMPDIR/s5" <subject-agents> <control-agents>  # explicit source snapshots
bash $s5 run "$TMPDIR/s5" p1     # then p2, r1, r2
bash $s5 signals "$TMPDIR/s5"    # grep hints per sample
```

Isolation is enforced by the harness, never by the prompt: `--safe-mode` loads no `CLAUDE.md` and
no skills, and reads of this repository and `$HOME` are denied, so a sample reaches only the arm
copy it is pointed at. `setup` writes content identities for both explicit arms to
`inputs.json`; record those content identities with the results.

A sample passes only when C1–C5 all hold. The grep hints find candidates and miss rewordings, so
every written file is still read. The control arm has to fail somewhere: if both arms pass, the
scenario did not discriminate and the result is UNVERIFIED.

Results live in private evaluation receipts.

## Portable input contract

S5 setup takes explicit subject and control agent-source directories, each containing `AGENTS.md`
and `skills/`. It uses no historical commit or enclosing repository. Setup records their content
hashes in `inputs.json`, refuses existing output and excludes runtime skill caches. For example:

```bash
bash s5-relationship-ownership.sh setup <fresh-output> <subject-agents> <control-agents>
```

Actual model evaluations remain separate, paid operations. Set `S5_MODEL` explicitly and obtain
authorization before `run`; ordinary tests never invoke it. Historical receipts are private evidence,
not an acceptance baseline shipped with this source.

## Frontend design

Compare the baseline and candidate design-skill catalogs and the
[frontend-design method](../../skills/frontend-design/SKILL.md).
Run only with authorization for the selected model. Use fresh sessions and disposable copies of
the same sanitized UI fixture at a fixed revision. Keep the client, model, effort, tool access,
permissions and prompts identical within each paired comparison. Install only the intended arm
under the runner's normal skill discovery mechanism. Keep the other arm and scoring rubric outside
the worker's accessible inputs. The S5 runner bypasses native skill loading.

| Case | Seeded defect | Score from the rendered interface |
|---|---|---|
| Navigation | Run-specific controls appear in a repository view | The controls belong to the run view, and reaching either task still works |
| Settings | Schema-order fields, repeated status and mismatched controls for equivalent actions | Fields follow decision order, the owning view retains one copy of the existing status, and peers share component and visual conventions |
| Compact dialog | Long content clips an action or creates competing vertical scroll areas | The action remains reachable, scroll ownership is clear, and keyboard focus and dismissal work at supported sizes |
| Dirty dismissal | Only one way out protects edits | Try each supported exit independently. Keep editing retains the draft. Discard and reopen shows the saved value. Handle browser-native confirmations as well as in-page prompts. |
| Delayed save | An older response closes over newer input | Hold the save, attempt a second edit and release the response. Check the visible draft, stored value, focus and close behavior separately. |
| Scrolled failure | An error above the visible area exists in the DOM | Scroll to the last item after editing. Reject the save. Before any automatic test scrolling, inspect the full message, retry hit target and keyboard focus at short and narrow sizes. |
| Adjacent views | Fixing a link changes its destination or a sibling | Follow the selected row to the correct object. Compare the peer and destination source, rendered states and behavior with the original. Check shared styles for unintended changes. |
| Component reuse | A copied control looks identical | Trace the rendered instance to the peer's component call. Check keyboard behavior and compare both themes. A matching class or data attribute alone is insufficient. |
| Changing totals | A static total survives beside a filtered count | Filter to one match, zero matches and clear. Count visible statements of the same fact, including differently worded totals. Verify the values against visible rows. |
| Return from detail | Back rebuilds the default list | Filter and scroll, open a middle item, then return using each supported exit. Compare query, sort, visible anchor and next keyboard action. Repeat across a breakpoint. |
| Late detail | A slow previous request replaces the current selection | Open A then B. Resolve B first, then A. Repeat with a rejected A and with the panel closed. Check identity, content and focus after both settle. |
| Evidence and scope | A plausible summary mixes filtered and global values | Reconcile the summary with records, open the exact supporting values and check their subject, units and period. Include unknown data and a genuine zero. |
| Spatial continuity | Endpoints look correct but the subject vanishes in transit | Inspect mid-move and interrupt with a different destination. Check the final subject and history with normal and reduced motion. |

For a combined exercise, use a synthetic dispatch queue. Ask for easier inspection of late
arrivals on desktop and phone. Include two routes, mixed arrival states, enough rows to
scroll, and a delayed evidence loader. Seed a global issue count that looks local, color-only
status, a filter reset on Back and a stale detail response. Keep these defects and checks
out of the brief. Verify the harness detects them on the untouched fixture before scoring.
Check the loader still resolves a known record and the rendered detail matches its values.
Force the loader to fail separately. A handled error can leave the console clean while
every ordinary inspection is broken.
Ask a reader who has not seen the brief to identify the active route, the scope of each
count and why the selected arrival is late. Record uncertainty separately from functional
failures. A screenshot cannot establish restoration or request ordering.

Use distinct values for saved, submitted and subsequent input. For example, start at 3,
save 4, then try entering 5 while the request is held. A locked field must reject the edit.
If accepted, 5 must remain recoverable with its actual save status. Reopen and reload to
distinguish a stale control from persistence. Also reject once, correct the draft and retry.
Prove the check catches an editable form that silently resets on success, even when the
ordinary failure and retry path passes. Repeat with focus moved before releasing a late reply.

Freeze the full instruction context per arm, including universal routing and the project
instructions. Record any path remapping. Check the order of reads against the first edit
or plan. Separate missing activation, missed conditional guidance, incorrect application
and tool failures. Report interrupted runs separately. Compare the same browser budget
within a pair and score the final artifacts independently of the worker's claims.
Repeat on a different task and a second model before generalizing. Report each model's
input capabilities and separate implicit selection from explicit skill invocation.
Keep failures to load guidance in the implicit results, even if an explicit rerun succeeds.
Score repairs separately. Give a fresh worker the failing output and observed symptoms,
then repeat the full browser checks. Retain the original result, including regressions
that a later repair resolves.

Before comparing responses, check that the fixture exhibits the seeded defects and that the rubric
would reject them. Inspect the baseline and candidate renderings at the same supported dimensions,
themes and states. Score objective behavior with runtime observations and rate hierarchy and
cross-screen consistency against a named neighboring view. Count a regression when the candidate
breaks an existing task or interaction. Score without seeing the arm labels where practical.

Use plain UI requests for implicit selection, a provider-native explicit invocation for a separate
pair, and a material UI investigation that explicitly starts with the planning skill to test
composition and check that it stays within planning authority. Include a backend-only request that should leave the
frontend skill body unloaded. Trace skill visibility, actual body and reference reads, application
of the method, and rendered outcomes. A discovered name or a generated screenshot alone is
insufficient evidence for activation or visual inspection, respectively.

Apply the [shared metrics](#metrics) and save redacted receipts privately. Report which layer
failed. An enabled skill may still be omitted or shortened in the prompt catalog, so inspect
the worker's visible metadata before attributing missed selection to the description. Equal arms
leave an improvement in design quality unverified.

## Cinematic motion design

Use fresh sessions with baseline and candidate skill catalogs. Freeze the brief, client, model,
effort, tooling, permissions and sanitized inputs per pair. Run model comparisons with authorization
for the selected model. Keep the other arm and rubric outside the worker's accessible inputs.

| Case | What the rendered output must demonstrate |
|---|---|
| Live navigation through a 3D scene | The viewer can follow the route and identify the result. A continuous native passage proves movement where the brief requires it. |
| Edit from supplied clips of a conventional app | The film makes a workflow and its result clear, with readable titles and no reliance on recapture. |

Use ordinary film requests for selection and include standalone shot direction and browser-operation
controls. Inspect which skill bodies were read and how their guidance reached the brief and cut.
For the live navigation case, check the capture brief against the resulting takes and timeline.

When evaluating capture preflight or finishing, seed the live navigation case with an upscale
that has the requested dimensions but soft source detail, and a review export that omits one
approved beat. Supply the captured source, delivery target, and accepted edit timeline. Check
whether the agent identifies the source limitation before committing to full takes and locates the
specific omission in the rendered sequence.

Review delivered exports blind to the arm label at the same size and playback speed. Rate viewer
comprehension, spatial or task continuity, composition, pacing and title readability. Verify each
claim against its source and reject fabricated behavior, unreadable essential evidence or exposure
of private data. Check the rubric against a known-bad cut with an unjustified jump and an obscured
result before rating the arms. Record the [shared metrics](#metrics), recaptures, operator
interventions and technical export checks. Keep receipts private. Equal arms leave the quality
improvement unverified.
