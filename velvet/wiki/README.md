# Velvet Knowledge-Graph Wiki

An auto-generated, interlinked wiki that turns Velvet's **100 detectors** into a
navigable **knowledge graph**. Every detector is a node; edges connect it to its
impact level, its category, its sibling detectors, and its test fixtures.

## Structure

```
wiki/
├── index.md              # graph root — entry point, links to every hub
├── impact/               # 5 hub nodes: HIGH, MEDIUM, LOW, INFORMATIONAL, OPTIMIZATION
├── categories/           # 69 hub nodes, one per detector family (reentrancy, arbitrary, erc, …)
├── detectors/            # 100 leaf nodes, one per detector rule
└── generate_wiki.py      # regenerates everything from src/velvet/detectors/
```

## The graph

Each detector node links out along four edge types:

| Edge | Target | Meaning |
|---|---|---|
| has-impact | `impact/<LEVEL>` | severity bucket |
| in-category | `categories/<family>` | detector family (rule prefix) |
| relates-to | sibling `detectors/*` | same category |
| tested-by | `fixtures/detectors/<rule>/` | safe/vulnerable test pairs |

Because every link is an Obsidian-style `[[wikilink]]` and every node carries YAML
frontmatter (`rule`, `impact`, `confidence`, `category`, `tags`), the folder opens
directly as a graph in **Obsidian**, **Foam**, or **Dendron** — or renders as a plain
linked wiki on GitHub.

## Regenerating

The wiki is **derived** from the detector source — never hand-edit the generated
`.md` files; edit the detectors (or the generator) and re-run:

```bash
python wiki/generate_wiki.py
```

Deterministic output → safe to commit and diff. When detectors are added or their
`DetectorDocs` change, regenerate so the graph stays in sync.

## Coverage snapshot

- **100** detector nodes (29 HIGH · 28 MEDIUM · 17 LOW · 21 INFORMATIONAL · 5 OPTIMIZATION)
- **69** category hubs · **5** impact hubs
- Descriptions/recommendations pulled from each detector's `DetectorDocs`

Start at [`index.md`](index.md).
