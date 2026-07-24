# Bundled archive normalization

The files under `sources/` are a vendored copy of the Kaleido documentation
snapshot begun on 2026-07-23 and finalized on 2026-07-24. It contains the
Platform, BaaS, and Software roots. The scraper's original page text and front
matter are preserved; this note records only deterministic navigation/media
repairs made to the bundled Markdown copy.

## Repairs

- Broken generated handler slugs now point to the archived underscore-named
  handler directories, moved/renamed recipe paths point to their captured
  locations, and malformed generated `ResponseRule` and Fabric links are
  normalized.
- Absolute `docs.kaleido.io` links that match any successfully captured
  Platform, BaaS, or Software page in `manifest.json` are converted to
  relative links inside `sources/pages/`. Original `source:` front matter,
  manifest URLs, and optional external provenance links remain unchanged.
- Escaped nested-image constructs are normalized from
  `[!\[alt\](local)](original)` to `[![alt](local)](original)`, allowing
  archived official assets to render in GitLab. The outer original image URL
  remains as a click-through provenance link.
- Content-linked upstream 404s resolve to local provenance stubs. The
  sitemap-only versioned Software 404 records remain in the manifest without
  creating hundreds of unhelpful local files.

No explanatory prose or source claims were changed by these repairs. Re-run
the deterministic repair check from the standalone repository root:

```bash
python3 scripts/repair_source_links.py --check
```

The [standalone validator](../scripts/validate_links.py) checks the resulting
local path containment and asset existence without requiring the original
scraper workspace.
