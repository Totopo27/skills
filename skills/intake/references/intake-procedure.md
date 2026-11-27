# Intake procedure

Detail for `SKILL.md`. Read this before inspecting local paths or assigning a verdict.

## 0. Preflight: no-follow path check (local candidates)

Before reading a local candidate file or directory, check for symbolic links, junctions, or reparse points without following them:

1. Drop any trailing slash first. Check each path component, from the filesystem root for external paths or from the workspace root otherwise, through the candidate, without following links:
   - Linux/macOS: `test -L <path>`
   - PowerShell: `(Get-Item <path>).LinkType` (catches symlinks and junctions)
2. If the candidate is a directory, list links inside it without following them:
   - Linux/macOS: `find <target> -type l`
   - PowerShell: `Get-ChildItem <target> -Recurse -Force -Attributes ReparsePoint`
3. User-approved candidate paths outside the target workspace are permitted for read-only inspection when they pass this check. Read only unlinked paths; skip and report any linked path.
4. If no host tool can run the check, ask the user to confirm no links exist along or inside the path, or to run the check; otherwise stop with `Status: PARTIAL`.

## 1. Extract the contract

| Element | What to record |
|---|---|
| Triggers | Exact phrases or condition that activates the candidate |
| Hard rules | Every constraint it forbids violating |
| Decision gates | Each fork and its branches |
| Execution steps | Commands, tools, order, effects |
| Output contract | Shape and language it promises |
| References | Every file it depends on, and whether each resolves |
| Capabilities | CLIs, network, credentials, file writes, delegation, MCP |

## 2. Extract the assumptions it does not state

Authors omit what was obvious to them. Check each one against project evidence:

- Runtime and exact version; package manager and lockfile.
- Commands and test runner; build and lint tooling.
- Path shapes: absolute, home, `/tmp`, runtime install directories.
- Network calls; credentials; environment variables.
- Writes: to the project, to a global directory, or outside both.
- Dependencies on another skill by name or by path.
- Assumed architecture, folder layout, and naming conventions.
- When the candidate actually touches a technology listed in `../assets/stack-signals.json`, consult its `detect` signals and `expect` items to verify project evidence for those technologies (never invent prerequisites for technologies the candidate does not require).

For each assumption, separate its source from the project's evidence. Cite the candidate
requirement, or explain the necessary capability it entails. If neither exists, omit the
row or mark it `not-applicable`; do not turn a contextual observation into a prerequisite.

| Status | Required support |
|---|---|
| `met` | Affirmative evidence establishes this specific required condition. |
| `unmet` | Evidence contradicts an applicable required condition. |
| `missing` | The condition matters, but evidence neither establishes nor contradicts it. |
| `not-applicable` | No applicable requirement, or an optional condition has a documented fallback. |

- An existing output file proves existence, not current write permissions, write capability,
  or authorization. Without separate evidence, those conditions remain `missing`; do not
  probe them by writing during a read-only evaluation.
- Missing registry entries do not prove non-installation. An artifact dependency does not
  require its producer skill to be installed unless the candidate actually requires it.
- An absent optional project style guide uses the evaluator's bundled fallback. It is not
  an unmet candidate requirement.

## 3. Compare against the bound set

### Bind the scope

- Target root: use the user's named project; otherwise use the invocation project's root. Record the resolved path. Never substitute the candidate's repository for the target.
- Comparison set: use the collection explicitly named by the user. Otherwise use the target runtime's effective skill set when available; if unavailable, use the target's `.atl/skill-registry.md` as an index and verify its entries.
- Record the selection source, exact skill paths, count, unreadable entries, and exclusions. A registry is an index, not proof that the runtime loaded those skills. An explicitly selected collection is not necessarily installed.
- Do not combine arbitrary global directories or another project's collection with this set. If the target or set cannot be resolved, record missing evidence for G4 unless an earlier gate is already supported.
- A partial index or unreadable member limits coverage. Report that limit; use G4 when the missing comparison could change the verdict.

### Compare the contracts

Run all four axes. A candidate is never evaluated alone when the collection already holds skills.

| Axis | Collision | Report as |
|---|---|---|
| Activation | The same request loads both, or one trigger is a superset of the other | `activation-overlap` |
| Hard Rules | One requires what the other forbids | `rule-contradiction` |
| Output Contract | Both claim the same artifact in different shapes | `artifact-conflict` |
| Precedence | Neither names which applies when both do | `precedence-gap` |

Report the current comparison-set count, without implying installation or adoption. State which contracts were read in full; keyword overlap and pipeline order alone do not establish compatibility.

## 4. Decide

Apply G1-G7 in `SKILL.md`, Decision Gates, in order; cite the first supported gate.
That table is the sole verdict order. Do not infer approval from the presence of an input
file, or observed behavior from the absence of a policy.

Before reporting a verdict:

1. Check each assumption against section 2; remove invented requirements and unsupported
   `met` or `unmet` classifications.
2. Check gates in order and report why each preceding gate is unsupported. At G4, account
   for every `missing` assumption and relevant uninspected contract.
3. If missing evidence could change the applicable gate or safe project fit, select G4.
   Keep any confirmed collision as a secondary finding, not as permission to skip G4.
   If a missing item is non-deciding, explain why before advancing.
   Judge materiality by the first supported gate, not by a shared verdict label:
   a G5 collision also returning `defer` does not discharge deciding missing evidence at G4.
4. Distinguish unknown project policy from an observed candidate defect. A confirmed
   mismatch with a cited project requirement may support adaptation; an unknown
   deciding requirement needs evidence, not a speculative G7 plan.

### Gate G1: security audit

For G1, and for any candidate treated as untrusted input, apply `skill-style-guide.md`,
section 13.1. That section is the only security audit procedure: it defines the six axes,
the full-execution-path rule, the invisible-character search, the reachability rule, and
the concealment exception. Do not restate it here; report the search used and its result.

### Normative conformance

Use the applicable guide selected by `SKILL.md`. Record applicable MUST findings
separately from candidate assumptions: cite the guide requirement and candidate
evidence, with `met`, `unmet`, `missing`, or `not-applicable` and its reason.
These requirements already bind the evaluation; only advisory SHOULD rules need
project promotion to become blocking. Distinguish a stated requirement from an
example of how to satisfy it; trigger-first wording does not by itself require
the literal prefix `Trigger:`.

For a name/folder requirement, state the exact frontmatter name and inspected
containing-directory name before classifying them. A supplied on-disk `SKILL.md`
has an observable source folder; evaluation-only or synthetic context does not
establish a delivery-wrapper exemption. For a required explicit run bound, quote
the candidate clause; if absent, record `unmet`, not an implied bound inferred
from a trigger or read-only behavior. A requirement in the guide's blocking
category remains binding even when its detailed sentence omits the word MUST.
For pasted text with no inspected source folder, that layout check is not-applicable.

When a candidate requires an artifact that is absent, classify the absence before
choosing a gate. Record `unmet` when the requirement is judgeable without the absent
content, as an absent explicit run bound is: the missing clause is itself the finding.
Record `missing` when the verdict could change depending on rules that content may
contain. Section 4 already gives `missing` precedence over a confirmed collision;
state each finding and why, and never resolve the ambiguity implicitly.

Separate the findings even when they concern the same absent file:

1. **Existence:** cite the required path and observed absence; record the existence
   requirement as `unmet`. This establishes a packaging defect, not the content's materiality.
2. **Deciding content:** cite the candidate clause assigning rules to that file. If those
   uninspected rules could change the applicable gate or safe project fit, record `missing`.
   A nonexistent path does not establish that its required rules are unnecessary.
   For a presence-only marker, cite the inline contract that makes its contents
   non-normative and defines the complete behavior; explain why no deciding content is missing.

Report both findings before choosing the gate; apply section 4 item 3 to the content
finding independently of the existence defect or any confirmed collision.

Before G6, account for every applicable MUST finding. A confirmed unmet MUST
prevents `adopt-as-is`; use the first supported gate, including G7 for useful,
repairable candidates when G1-G5 do not apply. Deciding missing evidence still
uses G4. Do not turn every style defect into G1 or override an earlier rejection.
Describe the inspected source layout separately from an unknown future install
layout; an observed name/folder mismatch is evidence, not an unobservable field.

## 5. Shape the `recreate` plan

Map the candidate against the preservation categories of the guide (`skill-style-guide.md`, section 16):

| Category | Meaning here |
|---|---|
| `must-preserve` | The domain behavior that made the candidate worth reading |
| `adapt-and-preserve` | Presentation, runtime assumptions, commands, paths |
| `optional` | Useful detail; record why it is dropped if it is |
| `unsafe-block` | Removed, with a visible note of what and why |

The plan states what survives without the author's scaffolding. If nothing survives, the verdict was `reject`, not `recreate`.

### Chain-aware correction

A candidate rarely stands alone. Before writing the plan, list every other skill, command, or
script that reads or writes the artifacts the candidate touches.

- A change to a shared artifact's path, name, or format may break consumers. Name those
  at risk and describe how the proposed change would preserve their interfaces.
- Include the preservation map in the response, with deliberate omissions and unclosed gaps.
  Describe intended changes only; v1 produces no corrected skill or saved map.
- Report the candidate's measured body size if available. A corrected size is not applicable
  in v1 because no corrected body is generated.

## 6. Evidence rules

- Quote the candidate when reporting a rule; do not paraphrase a constraint.
- Project facts are `path:line` or an observed command result.
- Absence of a source is a finding: `no project constitution found`.
- Never fill a gap with a plausible value. `unknown` is the correct answer.
- Distinguish a declared identity value's presence from its verified truthfulness;
  a synthetic or unverified declaration does not prove authenticity.
