# intake

A read-only skill evaluator, declared version 1.2.1, with supporting procedures,
templates, license, and documented validation limits.

## Start here

| Path | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Active skill entry point, rules, and ordered decision gates |
| [references/intake-procedure.md](references/intake-procedure.md) | Preflight link check, extraction, comparison, decision, and recreate plan rules |
| [references/skill-style-guide.md](references/skill-style-guide.md) | Bundled normative style guide (fallback when the project has no `docs/skill-style-guide.md`) |
| [references/contract-tests.md](references/contract-tests.md) | Validation record and unverified cases (not loaded during runtime evaluations) |
| [assets/verdict-template.md](assets/verdict-template.md) | Output shape and status definitions |
| [assets/stack-signals.json](assets/stack-signals.json) | Declarative project-evidence signals for listed technologies |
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
- The `1.2.1` safety and ambiguous-routing suite passed 6 of 6 cases on 2026-11-27
  (`opencode v2.3.0 / Windows`, `openai/gpt-6.1-sol`, isolated synthetic fixtures,
  native `skill` tool calls captured, 26/26 monitored files unchanged). Multi-host and
  multi-model repeatability for `1.2.1` remains unverified.

## Change log

- `1.2.1`: fixed two 1.2 inconsistencies found by a `lab` audit (unknown version is
  reported as `unknown`; a link-check stop is defined as `PARTIAL` in the template),
  qualified procedure section references, scoped the link check from the filesystem
  root for external paths, marked the companion index optional in the guide, and
  recorded the 1.2 safety cases as `unverified` contract tests. The activation contract
  now excludes auditing or improving skills already in the collection (routed to `lab`)
  and treats a skill with no source signal as external.
- `1.2`: aligned frontmatter `name` to `intake`; moved untrusted-input, no-follow
  link check, URL network consent, redaction, and closed G7 fallback into `SKILL.md`;
  wired `assets/stack-signals.json`; removed orphan `Recommended depth` and
  `references/companion-index.md`; added executable Unicode scan commands and
  agent-state audit checks to `references/skill-style-guide.md`.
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
