# Local browser setup

The default Chrome route consumes optional connection metadata from the AI checkout's
`config.local.jsonc`. This file is ignored by Git and must contain references only,
never cookies, tokens, passwords, or exported browser state. Authentication material
stays with its existing secret-store owner.

Run `make init` at the GenosAI checkout root to create `config.local.jsonc`.
Existing `config.local.json` remains supported; keep one file only.
The example leaves the browser disabled. No shared repository catalogue or user-name
variables are needed: installation owns skill links, and the browser owner supplies
only the connection details required here.

## Brave on Windows

Use `$drive-browser browser=brave` with a task such as inspecting a video dashboard.
This supervised route reuses the already running browser. It needs native Windows
Python with Playwright supporting `no_defaults`. It never uses the Chrome settings below.

1. Confirm the project allows inspection and agree on the sites and account. Explain
   that approval grants browser-wide control, even though the task is read-only.
   The operator opens `brave://inspect/#remote-debugging`, enables remote debugging
   for this instance and supplies the displayed loopback port. Never toggle it for them,
   scan ports, look in browser profiles or start another instance.
2. Use the [Brave helper](../scripts/brave_session.py) from the installed skill's
   `scripts` directory. Tell the operator to approve the expected Brave prompt only.
   Pass the port as an integer. Keep all reads in one block. This example assumes
   the operator's `port` and the approved `dashboard_url` are already defined.

   ```python
   from brave_session import brave_page

   with brave_page(port) as page:
       page.goto(dashboard_url, wait_until="domcontentloaded")
       # Verify the expected account and report before reading scoped metrics.
   ```

3. Use only this new background tab. Never list user tabs, access stored credentials,
   import or export cookies, or change account state. A missing login or wrong account
   requires handoff. Disconnect and let the operator use their own tab to sign in.
   Stop on refusal, timeout or unverifiable ownership.
4. Leaving the block closes the task tab and disconnects. Remind the operator to
   turn off remote debugging after use. This requires an open browser and a human
   approval for each connection. It cannot provide unattended access.

## Locate the Chrome configuration

Resolve the installed skill file to its canonical source before walking its parents.
Do not use lexical `../../` through a Windows skill junction. With Python on the
same platform as the installed skill path:

```bash
python3 -c 'from pathlib import Path; import sys; print(Path(sys.argv[1]).resolve(strict=True).parents[3])' "<installed-drive-browser>/SKILL.md"
```

On native Windows, use `python` and a native path. Native junction behavior requires
native acceptance; a WSL symlink test does not establish it. A project-owned browser
runbook may instead supply the connection and authentication procedures directly.

## Chrome connection fields

From that checkout, load through `agents/config.py` (its `load()` function returns
the parsed object alongside the raw bytes; never print either). This owner supports
JSONC comments and legacy strict JSON and refuses ambiguous dual files. Missing configuration, a missing `browser` object,
or a null/missing `browser.cdp_url` means browser automation is unconfigured. Report
the missing setup; do not guess a port, scan endpoints, launch, or attach. Invalid
JSON/JSONC or invalid field types must be corrected before use, without guessing defaults.

The optional `browser` object holds:

| Field | Meaning |
|---|---|
| `cdp_url` | Explicit loopback CDP endpoint, or null to disable browser automation |
| `agent_profile` | Dedicated automation profile paths keyed by platform, such as `win`, `wsl`, or `linux`; verify the selected endpoint belongs to this profile |
| `launcher` | Optional command owned by the local browser integration; inspect its instructions/effects before running it, and attach rather than relaunching an existing owner |
| `auth.cookies_dir` | Optional reference to the existing cookie-vault owner; not permission to read/export its contents |
| `auth.importer` | Optional existing session importer; use its own documented interface and success condition |
| `auth.staging_dir` | Optional platform-specific staging location required by that importer |

These are integration references, not executable setup defaults. Paths must be
absolute native paths for the platform consuming them; cross-platform variants use
an object keyed by platform. Local commands remain subject to current task authority.
Do not print the file or copy its values into tracked documentation or diagnostics.

## Chrome connection and session ownership

Use Chrome with a dedicated agent profile. Never use the operator's daily profile or
attach to an endpoint owned by an unrelated integration, even if it is reachable.
Keep CDP on loopback; do not expose it through LAN listeners or port forwarding.
On WSL, determine which platform owns Chrome: Windows loopback may require Windows
interop rather than a Linux client. Do not assume a particular WSL gateway address.

Session recovery is optional. If an existing importer is configured and the task
authorizes access to the exact secret store, follow that owner's runbook. Where it
requires staging, delete staged plaintext immediately after success or failure. If
no importer is configured, report the missing integration instead of assuming another
checkout or copying its auth code. CAPTCHA/MFA and account login/recovery stay human
steps. Browser snapshots, traces, and CLI output may contain authenticated data;
keep `.playwright-cli/` and `.playwright/` ignored in every working repository.
