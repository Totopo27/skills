# skill-intake

A read-only skill evaluator, declared version 1.1, with supporting procedures,
templates, license, and documented validation limits.

## Start here

| Path | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Active skill entry point, rules, and ordered decision gates |
| [references/](references/) | Decision procedure, normative style guide, contract tests, and companion index |
| [assets/](assets/) | Verdict template and stack signals |
| [LICENSE](LICENSE) | MIT license text for this package |

The skill evaluates a supplied candidate against project evidence and a selected
comparison set. It does not install, adapt, copy, or edit that candidate.
Review its evidence and verdict before acting on its recommendation.

## Readiness and limits

- Usable as a v1 with human supervision in the scenarios tested.
- The existence-versus-deciding-content correction has six matching core-oracle
  evaluations and a bounded independent PASS.
- Those evaluations used mixed models. They do not establish statistical
  reliability, all-gate coverage, or correctness of every response detail.
- Activation was re-tested on 2026-11-19 after the description rewrite: one positive, one
  negative and one sensitive-effect case passed on a single host. Load events were not
  captured natively in that run; the record states what the evidence does and does not
  support.
- Native review remains pending admission of the refuter result. This is not
  native approval.

## Change log

- `1.1`: G1 now points at `references/skill-style-guide.md` section 13.1 as the single
  security audit procedure, and the `recreate` plan records technical grounding.
- `1.0`: first declared version.

## Installation and privacy

Install this skill by selecting the root `SKILL.md`, `assets/`, and `references/`
(plus `LICENSE`). Historical fixtures, captured responses, and runtime records are
not required to use the skill and must not be copied into a runtime's skills folder.

See [contract tests](references/contract-tests.md) for observed results and
unverified cases. Raw validation records are retained privately outside this
repository; published documentation omits local workspace paths, private target
names, and session identifiers. Any local `test-results/` folder is excluded by
this directory's `.gitignore`.

## License

MIT. The full text is in [LICENSE](LICENSE), and it is the same grant declared by the
`license` field in `SKILL.md` frontmatter.
