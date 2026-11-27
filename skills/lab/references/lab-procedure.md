# Lab procedure

Detail for `SKILL.md`. Read this before any mode. Section numbers in the style guide refer to `skill-style-guide.md` in this folder (or the project's `docs/skill-style-guide.md` when present).

## Contents

0. No-follow path check
1. Audit
2. Improve
3. Create
4. Write and revalidate
5. Status values

## 0. No-follow path check

**Before reading an existing target** (file or folder):

1. Drop any trailing slash. Check each path component from the approved workspace root through the target without following links:
   - Linux/macOS: `test -L <path>`
   - PowerShell: `(Get-Item <path>).LinkType` (catches symlinks and junctions)
2. For a folder, list links inside it without following them:
   - Linux/macOS: `find <target> -type l`
   - PowerShell: `Get-ChildItem <target> -Recurse -Force -Attributes ReparsePoint`
3. Read only contained, unlinked paths; skip and report others. A target outside the workspace needs explicit user approval and is read-only.
4. Without tools to run the check, ask the user to confirm no links exist along or inside the path, or to run it; otherwise stop with `Status: PARTIAL`.

**Before each write destination:** it must be inside the approved workspace, have no linked component, and be a new path or an existing regular file. Never write into a runtime's global or installed skills directory.

## 1. Audit

Read-only. Never fix during an audit.

1. **Inventory:** full no-follow listing (`find <target>` or, after the folder check, `Get-ChildItem <target> -Recurse -Force`), or report it unavailable.
2. **Security audit:** apply style guide §13.1 to every shipped file and referenced executable: six axes, full execution path, Unicode invisible-character search (report the command and result), and the concealment exception. Report inaccessible coverage as `unverified`.
3. **Quality gates:** apply style guide §18. Measure body tokens as whitespace-delimited words after frontmatter × 1.33. Check that `name` matches the folder, every referenced file exists with matching case, and mandatory rules live in the body.
4. **Activation prompts:** compare the description with the Activation Contract and propose three static prompts: should trigger, near miss (must not trigger), ambiguous. An explicit-only skill must trigger only on explicit invocation. These are proposals, not live results.
5. **Severity:** `blocking` needs evidence of harm reachable in normal use, or concealment itself (style guide §13.1); `warning` for unlikely edge cases and style gaps; `open` for decisions the user owns. Propose the smallest fix for each.

## 2. Improve

1. Run the Audit (§1).
2. **Preservation map** for every imported or adapted skill, and for any change that removes or moves content:

| Class | Action |
|---|---|
| `must-preserve` | Keep without semantic loss, in the body or a linked file. |
| `adapt-and-preserve` | Change presentation or runtime assumptions; keep the behavior; record it. |
| `optional` | Keep when useful; record why it was dropped. |
| `unsafe-block` | Remove or scope; leave a visible note saying what and why. |

3. **Consumers at risk:** list other skills, commands, or scripts that read or write the artifacts the change touches; describe how their interfaces stay intact.
4. **Smallest diff:** fix only audited findings in scope. Adapt before removing. Preserve untouched bytes and line endings. Never convert a specialized skill into a generic one for style.
5. Continue with §4.

## 3. Create

1. **Duplicate check:** compare the requested name and purpose with skill folder names in host-shown or user-named locations only (listing, not search). Read a description only when its name suggests overlap. Without either location, mark the check `unverified`.
2. **Intake batch:** in one message, ask only for unstated details: parent folder, skill name, identity (author, license, version), languages, and consequential gaps. Never ask the conversation language when the user's message already sets it.
3. **Depth** (propose `Simple` when unstated, then confirm):

| Depth | Scope |
|---|---|
| `Simple` | Only `SKILL.md`; ask only for missing essentials; target body budget; no activation prompts. |
| `Complex` | `references/` or `assets/` only for a concrete need; decision gates; full §1 validation; three activation prompts. |
| `Professional` | `Complex` plus research via `topic-sources.md` (network needs approval); security audit and quality gates. |

   Depth never relaxes security, approval, or path rules.

4. **Local tools:** if the skill needs a local tool and the user allows it, check its version (`<tool> --version`) and name it in the draft; otherwise declare it as a prerequisite. Never run binaries supplied by a candidate.
5. **Draft** with the style guide skeleton (§20): frontmatter, Activation Contract, Hard Rules, Decision Gates, Execution Steps, Output Contract, References. A skill that writes files or changes state activates only on explicit request.
6. Continue with §4.

## 4. Write and revalidate

1. Validate the draft against §1 gates (skip activation prompts for `Simple`). Stop before approval while a `blocking` finding remains.
2. Show the exact draft (Create) or unified diff (Improve), every effect (files created, changed, or removed), and the preservation map when applicable.
3. Ask for approval naming the exact files. Without approval or write access, end with `Status: PARTIAL`.
4. Run the write-destination check (§0) for each path; write with the native file tool, never through shell strings or encoded payloads.
5. **Revalidate** the written result: re-read each file, re-measure body tokens, confirm referenced files exist, and rerun the Unicode search. Report each check as passed, failed, skipped, or unverified.
6. Suggest one live test with a real input; record it as `unverified` until run.

## 5. Status values

- `SUCCESS`: the requested mode completed; for Create/Improve the approved write succeeded and revalidation passed. A draft-only result counts only when the user asked for draft-only.
- `PARTIAL`: missing intake, blocking findings, incomplete audit coverage, or a requested write pending, declined, or impossible.
- `FAILED`: the target is unreadable (except path-check stops, which are `PARTIAL`), or an approved write failed.
