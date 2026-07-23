---
type: schema
tags: [meta, schema, llm-wiki]
updated: 2026-07-23
---

# Knowledge Wiki — Schema

This is an **LLM-maintained knowledge wiki** built on the [LLM Wiki pattern](https://karpathy.ai)
(three layers: raw sources → LLM-owned wiki → this schema). The LLM writes and maintains
every page here; humans curate sources and ask questions.

## Three layers

1. **Raw sources** — the source repos/documents, immutable. We do not vendor them here;
   each is captured as a `sources/*.md` page that links to the origin. Current sources:
   `paycodex`, `paycodex-onchain`, `velvet` (vendored at `/velvet`), `cmtat-course`,
   `carbonforge` (vendored at `/carbonforge`), `newman-energy-academy`.
2. **The wiki** — everything under `knowledge/` except this file: `index.md`, `log.md`,
   `sources/`, `concepts/`, `entities/`, `lint.md`.
3. **The schema** — this file. Conventions + workflows. Co-evolve it as the wiki grows.

## Page types & frontmatter

Every page starts with YAML frontmatter so Obsidian **Dataview** can query it:

```yaml
---
type: source | concept | entity | hub | log | schema
tags: [domain tags, kebab-case]
sources: [source-slug, ...]   # which sources this page draws from
updated: YYYY-MM-DD
---
```

- **source** (`sources/<repo>.md`) — one per raw source: what it is, its structure, key
  entities, and links into `concepts/` it feeds. The "ingest receipt" for that source.
- **concept** (`concepts/<slug>.md`) — a cross-cutting idea that connects ≥2 sources.
  These are the high-value synthesis nodes (e.g. [[concepts/cmtat]] links a security
  standard across a course, a compliance stack, and a static-analysis benchmark).
- **entity** (`entities/<slug>.md`) — a concrete org/standard/tool (CMTA, OpenZeppelin…).
- **hub** — an index/MOC node grouping others.

## Linking rules

- Link with Obsidian `[[wikilinks]]`; prefer `[[path/slug|label]]`.
- Every concept links **up** to its sources and **across** to related concepts.
- No orphans: every new page must be reachable from `index.md` or a hub. (The lint step
  enforces this — see `lint.md`.)

## Operations (workflow)

- **Ingest** — new source → write `sources/<slug>.md`, update `index.md`, touch every
  `concepts/*` it affects, append a `log.md` entry `## [DATE] ingest | <source>`.
- **Query** — read `index.md` first, drill into pages, synthesize with citations. File
  good answers back as new `concepts/*` pages so exploration compounds.
- **Lint** — periodically health-check: broken links, orphans, missing concept pages,
  contradictions, stale claims. Record results in `lint.md` + a `log.md` entry.

## Naming

- kebab-case slugs. Sources = repo name. Concepts = the idea, not the source.
- `log.md` entries begin `## [YYYY-MM-DD] <op> | <subject>` so
  `grep "^## \[" log.md` gives a parseable timeline.
