---
type: log
tags: [log]
updated: 2026-07-23
---

# Log

Append-only. Entries: `## [YYYY-MM-DD] <op> | <subject>`.
Timeline: `grep "^## \[" log.md`.

## [2026-07-23] init | LLM Wiki instantiated
Created the wiki per the LLM Wiki pattern: [[SCHEMA]], [[index]], this log. Three layers set up.

## [2026-07-23] ingest | paycodex + paycodex-onchain
Ingested the two cash-management knowledge graphs as [[sources/paycodex]] /
[[sources/paycodex-onchain]]. Extracted structure + entities. Spawned concepts
[[concepts/tokenized-deposit-vs-stablecoin]], [[concepts/erc-3643-trex]].

## [2026-07-23] ingest | velvet + cmtat-course + carbonforge + newman-energy-academy
Ingested the static-analysis framework and three academies. Spawned [[concepts/cmtat]]
(4-source hub) and [[concepts/static-analysis]]. Linked carbonforge's missing reentrancy
lesson to velvet's detectors.

## [2026-07-23] lint | source-graph health audit
Measured both paycodex graphs (see [[lint]]). paycodex healthy; **paycodex-onchain has 26%
broken links + 28% orphans** — flagged for repair. Both lack frontmatter.

## [2026-07-23] repair | paycodex-onchain link rot
Fixed 182 broken links (stubbed 92 missing concepts) + 52 orphans → 0%/0%. See [[lint]].
Pushed to the source repo.
