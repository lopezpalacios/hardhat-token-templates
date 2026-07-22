#!/usr/bin/env python3
"""
Velvet Knowledge-Graph Wiki generator.

Reads the detector classes under ../src/velvet/detectors/ and emits an
interlinked Markdown wiki (Obsidian-style [[wikilinks]]) that forms a
navigable knowledge graph:

    detector node  --[has impact]-->  impact hub
    detector node  --[in category]--> category hub
    detector node  --[relates to]-->  sibling detectors (same category)
    detector node  --[tested by]-->   fixtures/detectors/<rule>/

Run from this directory:  python generate_wiki.py
Deterministic: same detectors -> same output (safe to commit + diff).
"""
import os
import re
import glob
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)                      # velvet/
DET_DIR = os.path.join(ROOT, "src", "velvet", "detectors")
FIX_DIR = os.path.join(ROOT, "fixtures", "detectors")

CLASS_RE = re.compile(
    r"class\s+(\w+)\((?:[^)]*Detector[^)]*)\):(.*?)(?=\nclass |\Z)", re.S
)
STR_CHUNK_RE = re.compile(r'"((?:[^"\\]|\\.)*)"|\'((?:[^\'\\]|\\.)*)\'')


def extract_field(body, field):
    """Handle `field="x"` and `field=("x" "y" ...)` concatenated strings."""
    m = re.search(rf"{field}\s*=\s*", body)
    if not m:
        return ""
    tail = body[m.end():]
    if tail.lstrip().startswith("("):
        seg = tail[: tail.find(")") + 1] if ")" in tail else tail[:400]
    else:
        seg = tail.split("\n")[0]
    chunks = ["".join(g for g in t if g) for t in STR_CHUNK_RE.findall(seg)]
    return " ".join(c.strip() for c in chunks).replace("\\n", " ").strip()


def parse_detectors():
    dets = {}
    for f in sorted(glob.glob(os.path.join(DET_DIR, "*.py"))):
        src = open(f, encoding="utf-8").read()
        for m in CLASS_RE.finditer(src):
            name, body = m.group(1), m.group(2)
            rule = re.search(r'RULE\s*=\s*["\']([^"\']+)', body)
            if not rule:
                continue
            title = re.search(r'TITLE\s*=\s*["\']([^"\']+)', body)
            impact = re.search(r"IMPACT\s*=\s*Impact\.(\w+)", body)
            conf = re.search(r"CONFIDENCE\s*=\s*Confidence\.(\w+)", body)

            class _M:
                def __init__(self, v):
                    self._v = v

                def group(self, _):
                    return self._v

            dv = extract_field(body, "description")
            rv = extract_field(body, "recommendation")
            desc = _M(dv) if dv else None
            rec = _M(rv) if rv else None
            dets[rule.group(1)] = {
                "rule": rule.group(1),
                "class": name,
                "title": title.group(1) if title else rule.group(1),
                "impact": impact.group(1) if impact else "UNKNOWN",
                "confidence": conf.group(1) if conf else "UNKNOWN",
                "description": desc.group(1) if desc else "",
                "recommendation": rec.group(1) if rec else "",
                "module": os.path.basename(f),
            }
    return dets


def category_of(rule):
    """Cluster key: first hyphen segment (reentrancy-eth -> reentrancy)."""
    return rule.split("-")[0]


def has_fixture(rule):
    return os.path.isdir(os.path.join(FIX_DIR, rule))


def w(path, text):
    full = os.path.join(HERE, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, "w", encoding="utf-8").write(text)


def main():
    dets = parse_detectors()
    by_impact = defaultdict(list)
    by_cat = defaultdict(list)
    for r, d in dets.items():
        by_impact[d["impact"]].append(r)
        by_cat[category_of(r)].append(r)

    # ---- detector nodes ----
    for r, d in sorted(dets.items()):
        cat = category_of(r)
        siblings = [s for s in sorted(by_cat[cat]) if s != r]
        rel = (
            "\n".join(f"- [[detectors/{s}|{s}]]" for s in siblings)
            or "_(no siblings in this category)_"
        )
        fixture = (
            f"- Tested by fixtures: `fixtures/detectors/{r}/`"
            if has_fixture(r)
            else "- _(no dedicated fixture directory)_"
        )
        body = f"""---
rule: {r}
class: {d['class']}
impact: {d['impact']}
confidence: {d['confidence']}
category: {cat}
module: {d['module']}
tags: [detector, impact/{d['impact'].lower()}, cat/{cat}]
---

# {d['title']}

**Rule:** `{r}` · **Impact:** [[impact/{d['impact']}|{d['impact']}]] · **Confidence:** {d['confidence']} · **Category:** [[categories/{cat}|{cat}]]

{d['description'] or '_No description in detector docs._'}

## Recommendation
{d['recommendation'] or '_See detector docs._'}

## Graph links
- Impact hub → [[impact/{d['impact']}]]
- Category hub → [[categories/{cat}]]
{fixture}
- Source: `src/velvet/detectors/{d['module']}` (class `{d['class']}`)

## Related detectors (same category)
{rel}
"""
        w(f"detectors/{r}.md", body)

    # ---- impact hubs ----
    order = ["HIGH", "MEDIUM", "LOW", "INFORMATIONAL", "OPTIMIZATION", "UNKNOWN"]
    for imp in order:
        if imp not in by_impact:
            continue
        rules = sorted(by_impact[imp])
        lines = "\n".join(f"- [[detectors/{r}|{r}]] — {dets[r]['title']}" for r in rules)
        w(
            f"impact/{imp}.md",
            f"""---
node: impact-hub
impact: {imp}
count: {len(rules)}
tags: [hub, impact/{imp.lower()}]
---

# Impact: {imp} ({len(rules)} detectors)

Back to [[index]].

{lines}
""",
        )

    # ---- category hubs ----
    for cat, rules in sorted(by_cat.items()):
        rules = sorted(rules)
        lines = "\n".join(
            f"- [[detectors/{r}|{r}]] — [[impact/{dets[r]['impact']}|{dets[r]['impact']}]] — {dets[r]['title']}"
            for r in rules
        )
        w(
            f"categories/{cat}.md",
            f"""---
node: category-hub
category: {cat}
count: {len(rules)}
tags: [hub, cat/{cat}]
---

# Category: {cat} ({len(rules)} detectors)

Back to [[index]].

{lines}
""",
        )

    # ---- root index ----
    imp_summary = "\n".join(
        f"- [[impact/{imp}|{imp}]] — {len(by_impact[imp])} detectors"
        for imp in order
        if imp in by_impact
    )
    cat_summary = "\n".join(
        f"- [[categories/{c}|{c}]] ({len(by_cat[c])})" for c in sorted(by_cat)
    )
    w(
        "index.md",
        f"""---
node: root
detectors: {len(dets)}
categories: {len(by_cat)}
tags: [index, knowledge-graph]
---

# Velvet Knowledge Graph

Auto-generated map of Velvet's **{len(dets)} detectors**, linked by impact and
category. Open this folder in any wiki/graph viewer that understands
`[[wikilinks]]` (Obsidian, Foam, Dendron) to see the graph.

Regenerate: `python wiki/generate_wiki.py`.

## By impact
{imp_summary}

## By category ({len(by_cat)})
{cat_summary}
""",
    )
    print(f"Generated wiki: {len(dets)} detectors, {len(by_impact)} impact hubs, {len(by_cat)} category hubs")


if __name__ == "__main__":
    main()
