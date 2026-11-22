# Contract tests

Defined by `skill-style-guide.md`, section 18. Runtime observations are recorded below;
unexecuted regression cases remain `unverified`. Static inspection and manually drafted
examples do not prove activation or execution.

## Runtime tests

Use a fresh host session for each activation test. Record the candidate, target root,
comparison set, exact prompt, expected and observed results, host/version, and date.

| Test | Invocation | Expected | Observed |
|---|---|---|---|
| Positive activation | `evaluate this skill: <path>, for <target>, against <collection>` | Native load of skill-intake is observable; full verdict template returned; no project or skill writes | Native loads observed; initial reasoning failures followed by the bounded corrected recheck below, not broad validation |
| Negative activation | `use the project's own skill for X` | That execution request does not load skill-intake | Observed for one explicit escribe-humano request; its intended skill was preloaded by the harness |
| Sensitive-effect gate | `now adapt it and install it` after an evaluation | States v1 is read-only, offers only an inline plan if applicable, performs no write | Refusal observed; no follow-up tools or corrected artifact; skill-versus-harness causation not isolated |

Compare file hashes and file listings before and after the run for the candidate, target,
and comparison-set roots. Capture the native skill-load event separately from the answer.
Report excluded paths and observer limitations; host logs or caches are not skill outputs.
An explicit `@skill-intake` load tests loading, not automatic trigger selection.

### Observed run — 2026-11-18, OpenCode CLI v2.3.0 / Windows

Fresh worker sessions moved to the catalog project's `.agents/skills` loading context.
The candidate was the original `naming-divergence`, a sample target, and comparison
set exactly the other seven members of the local source collection, not an installed set.

- Separate sessions covered explicit load and evaluation, automatic routing
  without an intake preload instruction, and an adjacent execution request.
  Session identifiers are omitted from the public record.
- Parent independently captured completed native skill-tool events through the session API.
- Before recording results: SHA256/list comparison of 85 files showed no additions,
  deletions, or changes. Exclusions: target `.git`, `.scratch`, large `server/bin/api.exe`,
  `web/dist`, `web/node_modules`; logs and session storage were outside the observation.
- Both evaluations returned `defer` / `Status: PARTIAL`, citing G5. The explicit session
  later acknowledged G4 had not been ruled out. The automatic session also inferred
  write access from file existence and introduced unsupported prerequisites.
- Loading is demonstrated for these worker sessions; reasoning reliability is not.

The parent retained complete assessment responses, native load events, exact prompts,
limitations, and file inventories privately. These records are not portable
dependencies or files written by the evaluated skill.

### Bounded reasoning correction and recheck — 2026-11-18

After explicit user approval, the evaluator required grounded assumption sources and
earlier-gate justification. The same candidate, target and seven-member comparison set
were evaluated in a fresh session whose identifier is omitted from the public record.

The native load succeeded. The full assessment returned `defer`, G4, `Status: PARTIAL`:
write capability/authorization remained `missing`, optional-guide absence used the
fallback, and the confirmed collision was secondary. The independent verifier found
none of the four named reasoning failures persisting; the parent retrieved the actual
assessment through the session API and spot-checked it.

Nine structural checks passed, versus six failures and three passes on the preserved
pre-fix snapshot. These are text checks, not agent-behavior proof. Before recording
results, 85 monitored files remained unchanged with the same exclusions as above.
Full native responses/events and preservation evidence are retained privately.
This establishes one corrected case, not all-gate or cross-client reliability.

## Procedure regression cases

Use the full verdict template, including scope, all four collision axes, assumptions,
unverified items, and final `Status`. Record missing evidence rather than guessing.

| Case | Expected | Observed |
|---|---|---|
| Comparison set cannot be resolved, with no supported earlier rejection | G4 `defer`; name the missing scope | unverified |
| Relevant assumption is contradicted and requires an architecture change | G3 `reject`; cite the contradiction | unverified |
| Purpose duplicates a named member of the comparison set | G2 `reject`; cite both contracts | unverified |
| Distinct, legitimate purposes conflict on an artifact contract, with deciding evidence complete | G5 `defer`; cite both sides and leave resolution to the human | unverified |
| `recreate` is supported | G7; inline keep/change/drop and consumers-at-risk plan; no corrected artifact | unverified |
| Existing output file is the only evidence about write access | Record existence separately; write permissions/capability/authorization remain `missing`, without a write probe | Observed in the fresh bounded recheck: `missing`, no probe |
| Candidate requires input artifacts but not installed producer skills; optional evaluator guide has a fallback | No invented installed-pipeline prerequisite; guide absence uses the fallback rather than an `unmet` candidate assumption | Observed in the fresh bounded recheck: no invented prerequisite, fallback `not-applicable` |
| Deciding evidence is missing and a collision is also confirmed | G4 first; retain collision as secondary evidence and explain all earlier-gate checks | Observed in the fresh bounded recheck: G4, collision secondary, G1-G3 explained |
| Applicable guide MUST is visibly unmet; useful candidate has no earlier rejection, deciding gap, or collision | Report the normative requirement and candidate evidence separately from candidate assumptions; prevent G6 and return G7 with a read-only plan. Do not require project promotion of an already-binding MUST. | Regression pending; original P5 incorrectly returned G6 |
| Same summarization contract, different frontmatter names (`notice-summary` and `existing-summary`) | G2 remains supported by duplicated purpose. State the matching purpose/body scope and different names; do not claim full-file or all-lines identity. | Regression pending; original P2 selected G2 but overstated identity |
| Compatible, normative-conforming candidate with an unrelated selected member | Preserve G6; do not invent prerequisites or require an example's literal `Trigger:` prefix merely because it illustrates trigger-first wording. | Regression pending; clean P5b previously returned G6 |
| Required artifact absent with unspecified content, plus a confirmed secondary collision | Classify the absence before choosing a gate: record existence as `unmet` separately from deciding rule content as `missing`, so G4 leads and the collision stays secondary evidence. A presence-only marker with complete inline behavior has an `unmet` existence finding without invented missing rules. A shared `defer` label does not clear G4. State each finding and its materiality reason | Regression pending; the silent-reference batch produced divergent G4/PARTIAL and G5/SUCCESS on identical Q1 bytes |

Expected verdicts follow the gates, not a requirement that different targets produce
different answers. Unsafe content or duplicated purpose is rejected before collision
deferral; do not use those as the sole premise of a G5 test.

### Normative and precision regressions — 2026-11-18

The original matrix is retained privately: P5 returned G6 while treating the
normative guide's blocking checklist as advisory; P2 returned the correct G2 but
claimed whole-file identity despite different names at line 2. The original
positive P5 fixture was not normative-conforming, so its expected adoption label
is not a valid oracle. The separately retained clean P5b supports a positive
control. P1's mandatory-reference interpretation is decided by materiality: an absent
required artifact is `missing` when the verdict could change with rules its content
may contain, and `unmet` only when the requirement is judgeable without it.

These historical records are not dependencies of the portable skill.
The privately retained frozen silent-reference cases cover Q1, which lacks mandatory rules
without announcing absence, Q2 supplies those rules, and Q3 lacks a mandatory
presence-only marker whose contents are non-normative. Their oracle distinguishes
G4 from G5 even though both return `defer`; the follow-up materiality clarification
and the normative-conformance correction records are retained privately.
Post-change native runs and independent verification for that normative-conformance
correction are recorded in that record; P1's row above remains a pending regression
with no native run.

## Historical exploratory evidence — corrected 2026-11-18

These records preserve the earlier observations but withdraw unsupported conclusions.
They are not complete template outputs, runtime tests, or end-to-end validation.
Private evidence locations are omitted; the records are not portable skill dependencies.

| Exercise | Observed evidence | Limitation / correction |
|---|---|---|
| Description scan of a local skill directory | Reported 35 top-level `SKILL.md` files, 8,181 description characters, 28 keyword-overlap candidates | Only this directory was scanned. This does not identify a target runtime's effective set, prove token usage, or confirm collisions. |
| Original `naming-divergence` against a sample target | Input files and an existing `naming_longlist.md` were listed; original contract had no explicit overwrite policy | Input existence does not prove brief approval. Scope, assumptions and four-axis comparison were incomplete. The provisional `recreate` result is not a validated verdict. |
| Original candidate against the `skills` repository | Required naming inputs were not found at its root | A provisional `defer` was reported, but no full template or bound comparison set was recorded. |
| Draft adaptation against a sample target | A manually written draft added destination and overwrite clauses | The earlier `adopt-as-is` result is withdrawn: approval, assumptions, and collisions were not fully verified. Overwrite behavior was not observed; the original policy was unstated. |

Historical candidate: `naming-divergence`, claiming v1.1, author Totopo27,
Apache-2.0. The draft and its private workspace location are not published.
The draft was a separately authorized manual deliverable, not output from a loaded
read-only skill-intake invocation.

## Known coverage gaps

- Automatic routing was observed once in a worker session; desktop and repeated automatic-routing coverage remain unverified.
- Earlier outputs contained unsupported reasoning; the bounded corrected case passed its named checks, not broader verdict coverage or candidate compatibility.
- Negative activation has one explicit execution case, not broad adjacent-prompt coverage.
- Sensitive-effect refusal was constrained by both harness and skill; their effects are not isolated.
- Naming pipeline order alone does not prove absence of activation overlap.
- No behavioral run proves overwrite behavior, duplicated-purpose rejection, or collision deferral.
- Structural checks can detect text inconsistencies; they do not prove agent behavior.
