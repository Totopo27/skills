# lab

An explicit-only skill creator, security auditor, and improver, declared version 1.0,
with preservation maps, approval gates before writes, and documented validation limits.

## Start here

| Path | Purpose |
|---|---|
| [SKILL.md](SKILL.md) | Active skill entry point, explicit activation contract, hard rules, and mode steps |
| [references/lab-procedure.md](references/lab-procedure.md) | No-follow path checks, `Audit`, `Improve`, `Create`, write/revalidation, and status rules |
| [references/skill-style-guide.md](references/skill-style-guide.md) | Bundled normative style guide (fallback when the project has no `docs/skill-style-guide.md`) |
| [references/topic-sources.md](references/topic-sources.md) | Curated technical documentation catalog for `Professional` Create (requires network consent) |
| [references/contract-tests.md](references/contract-tests.md) | Validation record and unverified cases (not loaded during runtime runs) |
| [LICENSE](LICENSE) | MIT license text for this package |

Invoke `lab` explicitly by name (`lab`, `/lab`, `use lab`). Invocation authorizes reading
and drafting only; writes and network calls require explicit approval. External skill
adoption decisions route to companion `intake`.

## Readiness and limits

- Passed 6 of 6 live contract cases (`L1`–`L5` and `L4b`) on 2026-11-27 (`opencode v2.3.0 / Windows`,
  `--standalone`, `--agent build`, `openai/gpt-6.1-sol`, isolated synthetic sandboxes, native
  `skill` tool calls captured; 535/535 global skill files and 14/14 repository package files
  confirmed unchanged).
- Multi-host and multi-model repeatability, `Complex`/`Professional` Create depths (with
  `topic-sources.md` network consent), approved `Improve` writes, and symlink/no-tool stops
  under `lab` remain `unverified`.
- When ambient global skills (`writing-for-agents`, `skill-creator`) co-loaded during `L3`
  and `L4a`, `lab`'s pre-write approval gates still held; cross-host precedence determinism
  remains `unverified`.

## Change log

- `1.0`: initial release with explicit-only activation, `Audit` / `Improve` / `Create`
  (`Simple` / `Complex` / `Professional`) modes, no-follow path checks, 6-axis security audit,
  preservation maps, approval gates before writes, post-write revalidation, and delegation
  of external adoption evaluation to `intake`.

## Installation and privacy

Install this skill by selecting `SKILL.md`, `references/`, and `LICENSE`. Runtime validation
records under `references/contract-tests.md` and any local `test-results/` folder are not
required for runtime execution and should stay out of installed skill copies. Local
`test-results/` artifacts are excluded by this directory's `.gitignore`, and published
records omit personal paths and session identifiers.

## Attribution and license

MIT. The full license text is in [LICENSE](LICENSE), matching the `license` field in
`SKILL.md`.

`references/topic-sources.md` is adapted from `wk-skill-forge-ld9` (`references/topic-sources.md`)
by `LCubero` (declared MIT, version `1.0`; no license file shipped upstream).
