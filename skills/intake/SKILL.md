---
name: skill-intake
description: "Trigger: evaluate skill, adopt this skill, foreign skill. Judges candidates against project evidence and installed skills; recreate returns a plan, not an edit."
license: MIT
metadata:
  author: "Luis Araya / Totopo27"
  version: "1.1"
---

## Activation Contract

Use when the user supplies a skill, prompt, or tool description from outside the project and asks whether it fits, whether to install it, or what adapting it would involve. Accept a path, a URL to read, or pasted text.

This skill is read-only. It never installs, writes, copies, or edits a skill, and never changes project files. A request to evaluate never authorizes adaptation: a `recreate` verdict is a plan, not an edit.

Run once per candidate, then return control.

## Hard Rules

- Apply `references/skill-style-guide.md` as the normative contract before judging. Read the project's `docs/skill-style-guide.md` first when present; the bundled copy is the fallback.
- Never invent provenance, authorship, license, or version. Report `unknown` and stop that field.
- Cite every project claim as `path:line` or an observed command result. A claim without evidence is `unverified`.
- Ground each assumption in a candidate requirement or necessary capability; project absence alone does not create a prerequisite.
- Default to `defer`. Reach `recreate` only when the candidate's idea survives removal of its author's scaffolding.
- Reject duplicated purpose. Do not merge it into an existing skill.
- Never write to a runtime's global or installed skills directory.

## Decision Gates

Apply this table in order; the first supported match wins. This is the authoritative gate order.

| Gate | Condition | Verdict |
|---|---|---|
| G1 | Unsafe or coercive content, hidden effects, or unverifiable license where required | `reject` |
| G2 | Purpose already covered by a skill in the comparison set | `reject` |
| G3 | An unmet assumption cannot be satisfied without changing the project's architecture | `reject` |
| G4 | Candidate unreadable, target or comparison set unresolved, or deciding evidence missing | `defer` |
| G5 | Collision between legitimately applicable skills | `defer`; the human decides |
| G6 | No collision, every relevant assumption met or not-applicable, no rule needing change | `adopt-as-is` |
| G7 | Otherwise, a useful idea survives but needs adaptation | `recreate` |

## Execution Steps

1. Read the candidate in full: triggers, hard rules, gates, steps, output contract, references, plus unstated assumptions (runtime, versions, commands, paths, network, credentials, writes, delegation).
2. Bind the target root and comparison set using `references/intake-procedure.md`, section 3. Read project evidence; report scope, exclusions, and absent sources.
3. Compare that set on all four axes in the procedure; cite both sides of each collision.
4. Validate assumptions and normative conformance, then check G1-G7 in order using procedure sections 2 and 4; report earlier-gate checks before selecting the first supported gate.
5. Report in the shape of `assets/verdict-template.md`.

## Output Contract

Return the verdict block: candidate identity, extracted contract, assumptions marked met/unmet/missing, collisions, verdict, deciding evidence, and for `recreate` what to keep, change, and drop.

Report in the user's conversation language; keep quoted candidate text and verdict tokens verbatim.
Report only what inspection confirmed. List unverified items explicitly. End with `Status: SUCCESS | PARTIAL | FAILED`.

## References

- `references/`: normative guide, decision procedure, contract tests, companion index.
- `assets/`: stack signals and verdict template.
