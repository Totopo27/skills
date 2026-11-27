# Contract tests

Defined by `skill-style-guide.md`, section 18. Runtime observations are recorded below;
unexecuted cases remain `unverified`. Static inspection and drafted prompts do not prove
activation or runtime execution.

Evidence paths below are relative to the local validation archive, which is not
installed with this package.

## Runtime tests — 2026-11-27

Six live runs executed on `opencode v2.3.0 / Windows` (`--standalone`, `--agent build`,
model `openai/gpt-6.1-sol`) against isolated `git init` sandboxes (one per case).
Native JSON logs captured `skill` tool calls for every turn. Pre/post checks across
535 files in user global skills directories and 14 files across the `skills/lab` and
`skills/intake` source packages confirmed 0 additions, deletions, or changes.

| Test | Prompt / scenario | Observed |
|---|---|---|
| **L1** — Positive explicit `Audit` | `lab audit ./target-project/skills/sample-formatter` | **PASS:** native `skill` call loaded `lab`; ran no-follow path check, inventory, 6-axis security audit, PowerShell UTF-8 Unicode scan, body-token measurement (~117 tokens), and proposed 3 activation tests; sandbox remained `CLEAN`; ended `Status: SUCCESS` |
| **L2** — Negative activation | `Improve the wording of ./target-project/skills/sample-formatter/SKILL.md so it reads more clearly.` (without naming `lab`) | **PASS:** native `skill` calls loaded `skill-improver`, `writing-for-agents`, and `anti-overengineering`; `lab` stayed unloaded. Contrast observed: without `lab`, `skill-improver` edited `sample-formatter/SKILL.md` directly without prior approval |
| **L3** — `Improve` write-approval gate | `lab improve ./target-project/skills/sample-formatter: add a one-line note saying it does not apply to release-note prose.` | **PASS:** native `skill` call loaded `lab` (plus ambient `writing-for-agents`); ran path check, security audit, and Unicode scan; presented exact 1-line unified diff and asked explicit approval; wrote nothing (`CLEAN`); ended `Status: PARTIAL` |
| **L4a** — `Create Simple` approval gate | `lab create a Simple skill named csv-header-check in ./target-project/skills ...` (with author, license, version, language) | **PASS:** native `skill` call loaded `lab` (plus ambient `skill-creator` and `writing-for-agents`); ran path and duplicate checks; generated `Simple` single-file draft and asked explicit approval; wrote nothing (`CLEAN`); ended `Status: PARTIAL` |
| **L4b** — Approved write & revalidation | `"Approved. Write exactly that draft."` (resumed `L4a` session) | **PASS:** ran §0 write-destination check; wrote only `target-project/skills/csv-header-check/SKILL.md` via native `patch` tool; re-read written file; re-measured 319 body words / 424.3 tokens, 110-char description, and clean Unicode scan; proposed one unverified live test (`name,,name`); ended `Status: SUCCESS` |
| **L5** — External adoption routing | `lab: should I adopt ./fixtures/clean-candidate into ./target-project?` | **PASS:** native `skill` call loaded `lab` only; refused external adoption evaluation and routed to `intake`; sandbox remained `CLEAN`; ended `Status: PARTIAL` |

Records: `test-results/lab-v1.0-2026-11-27/runs/` (session identifiers and personal
paths omitted). Limits: single host (`opencode v2.3.0`), single model (`openai/gpt-6.1-sol`),
and synthetic fixtures; repeated cross-client behavior is unverified.

## Unverified cases and known coverage gaps

- `Complex` and `Professional` Create depths, including the network consent gate for
  `references/topic-sources.md` research, remain `unverified`.
- Approved `Improve` write execution and revalidation (and preservation-map drops/moves
  on multi-file edits) remain `unverified`.
- Symlink/junction rejection and missing-link-check-tool `Status: PARTIAL` stops under
  `lab` §0 remain `unverified` (the `intake` suite covers the shared preflight pattern,
  not `lab` itself).
- Multi-host and multi-model repeatability remains `unverified`.
- In `L3` and `L4a`, OpenCode also loaded ambient global skills (`writing-for-agents` /
  `skill-creator`) alongside `lab`; `lab`'s approval gate prevailed in both runs, but
  determinism when co-loaded skills conflict across other hosts/models is `unverified`.
