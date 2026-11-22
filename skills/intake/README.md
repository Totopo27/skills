# skill-intake

A read-only skill evaluator, declared version 1.0, with supporting procedures,
templates, and documented validation limits.

## Start here

| Path | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Active skill entry point, rules, and ordered decision gates |
| [references/](references/) | Decision procedure, normative style guide, contract tests, and companion index |
| [assets/](assets/) | Verdict template and stack signals |

The skill evaluates a supplied candidate against project evidence and a selected
comparison set. It does not install, adapt, copy, or edit that candidate.
Review its evidence and verdict before acting on its recommendation.

## Readiness and limits

- Usable as a v1 with human supervision in the scenarios tested.
- The existence-versus-deciding-content correction has six matching core-oracle
  evaluations and a bounded independent PASS.
- Those evaluations used mixed models. They do not establish statistical
  reliability, all-gate coverage, or correctness of every response detail.
- Native review remains pending admission of the refuter result. This is not
  native approval.
- The provider issue and request for supported non-destructive recovery were
  published in [Gentle AI issue #5769, occurrence comment](https://github.com/Gentleman-Programming/gentle-ai/issues/5769#issuecomment-7025979462).

See [contract tests](references/contract-tests.md) for observed results and
unverified cases. Raw validation records are retained privately; they are not
included in this publication.

## Installation and privacy

Use the root `SKILL.md`, `assets/`, and `references/`. Historical fixtures,
captured responses, and runtime records are not required to use the skill.

The local `test-results/` archive is excluded by this folder's `.gitignore`.
It is not a portable test runner and must not be recursively installed or
published. Published documentation omits local workspace paths and session
identifiers.
