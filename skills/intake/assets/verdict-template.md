# Verdict template

Lead with 2–3 lines summarizing the candidate, verdict, `Status`, and any decision needed, then return this shape. Keep the order. Omit no section; write `none found` or `unknown`
rather than deleting one.

```markdown
## Candidate

- Source: <url, path, or `pasted text`>
- Name and claimed version: <as stated, or `unknown`>
- Provenance: <publisher> | Author: <as stated, or `unknown`> | License: <as stated, or `unknown`>

## Extracted contract

- Triggers: <quoted>
- Hard rules: <quoted, one line each>
- Decision gates: <count and the meaningful forks>
- Execution steps: <count and the side effects they produce>
- Output contract: <shape claimed>

## Assumptions

Include only candidate requirements or necessary capabilities in this table.
Guide-derived requirements and advisory coverage belong in normative conformance below,
not in invented candidate prerequisites.

| Assumption | Requirement source | Status | Project evidence |
|---|---|---|---|
| <runtime, version, command, path, network, credential, write> | <candidate quote and location, or necessary-capability derivation> | met / unmet / missing / not-applicable | `path:line` or command result |

Normative conformance: <applied guide; applicable MUST findings with requirement and
candidate citations, status, and reason; keep these separate from candidate assumptions.
Before G6, explain why no applicable MUST remains unmet or missing.
For applicable name/folder and explicit-run-bound requirements, give the two exact
names and the quoted bound or its confirmed absence, not a blanket conformance claim.
For an absent required artifact, record `unmet` or `missing` with the materiality
reason instead of choosing implicitly; `unmet` only when the requirement is judgeable
without the absent content.
Separate existence and deciding-content findings per procedure section 4; give
the observed absence and the content-materiality reason as distinct entries.
Distinguish advisory SHOULD findings and example syntax from binding requirements.>

## Collisions

- Target root: <resolved project path>
- Comparison set: <user-selected collection / target runtime effective set / target registry index>
- Selection evidence: <source and exact member paths; identify unreadable entries>
- Coverage and exclusions: <contracts read in full, omitted sources, and limits>

| Axis | Compared skill | Detail |
|---|---|---|
| activation-overlap / rule-contradiction / artifact-conflict / precedence-gap | <name or `none`> | <both sides cited> |

Current comparison-set count: <n or unknown>. This is not an installation action or a size limit.

## Verdict

`adopt-as-is | recreate | reject | defer`

Deciding evidence: <G1-G7 from SKILL.md and the evidence supporting the first matching gate>

Earlier-gate checks: <why each preceding gate is unsupported; before passing G4,
account for every missing assumption and relevant uninspected contract, explaining
why any remaining gap cannot change the first supported gate or safe project fit
under procedure section 4 item 3, rather than relying on a shared verdict label>

## If recreate

- Keep (`must-preserve`): <domain behavior worth the adaptation>
- Change (`adapt-and-preserve`): <presentation, runtime assumptions, commands>
- Drop (`optional` / `unsafe-block`): <what and why>
- Consumers at risk: <other skills, commands, or scripts that read the artifacts this change touches>
- Technical grounding: <authoritative specs, official documentation, or standards to consult; `unknown` when none can be named>
- Body size: <candidate measurement and method, or unknown>; corrected size: not-applicable (v1 is read-only)

This section is an inline plan and preservation map, not a corrected skill or a saved file.
For other verdicts, write `not-applicable` here.

## Not verified

- <each item that was not inspectable, with the reason>

Status: SUCCESS | PARTIAL | FAILED
```

## Status values

- `SUCCESS`: every section completed from confirmed evidence.
- `PARTIAL`: verdict reached, but at least one input the verdict depends on rests on
  named missing evidence. A `missing` row that this report explicitly rules
  non-deciding does not by itself force `PARTIAL`.
- `PARTIAL` also covers a stop before reading because the link check could not be
  completed; no verdict is returned.
- `FAILED`: the candidate could not be read, or no verdict was possible.
