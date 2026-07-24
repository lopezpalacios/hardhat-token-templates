#!/usr/bin/env python3
"""Validate the standalone graph, bundled evidence, media, and portability."""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path
from urllib.parse import unquote


SCRIPT_PATH = Path(__file__).resolve()
GRAPH_DIR = SCRIPT_PATH.parents[1]
SOURCE_ROOT = GRAPH_DIR / "sources"
ARCHIVE_ROOT = SOURCE_ROOT / "pages"
ASSET_ROOT = SOURCE_ROOT / "assets"
RAW_ROOT = SOURCE_ROOT / "raw"
MANIFEST_PATH = SOURCE_ROOT / "manifest.json"
CATALOG = GRAPH_DIR / "source-catalog.md"

TARGET_RE = re.compile(r"\]\(([^)\n]+)\)")
IMAGE_RE = re.compile(r"!\[[^\]\n]*\]\(([^)\n]+)\)")
HEADING_RE = re.compile(r"^(#{1,6})\s+(.+?)\s*#*\s*$")
HTML_TAG_RE = re.compile(r"<[^>]+>")
INLINE_LINK_RE = re.compile(r"!?\[([^\]]*)\]\([^)]*\)")
CODE_RE = re.compile(r"`([^`]*)`")
EXTERNAL_PREFIXES = (
    "http://",
    "https://",
    "mailto:",
    "data:",
    "tel:",
)
MIN_OFFICIAL_DIAGRAMS = 12

REQUIRED_TOPICS = {
    "self-hosting": (r"self[- ]host",),
    "applications": (r"\bapplications?\b",),
    "manage own Besu": (r"manage my own besu|manage own besu|besu ownership",),
    "key management": (r"\bkey manager\b|\bkey management\b",),
    "smart-contract management": (r"smart contract manager|smart-contract manager",),
    "services": (r"\bservices?\b",),
    "custom event handlers": (r"custom event handler",),
    "configurability": (r"\bconfigur(?:e|able|ability|ation)",),
    "cross-chain": (r"cross[- ]chain",),
    "Kafka": (r"\bkafka\b",),
    "events": (r"\bevents?\b",),
    "products to Console": (r"\bconsole\b", r"\bproduct"),
    "Order Manager": (r"\border manager\b",),
    "directory/client/wallet": (r"\bdirectory\b", r"\bclient\b", r"\bwallet\b"),
    "Event Hub": (r"\bevent hub\b",),
    "smart-contract layer": (r"smart[- ]contract layer",),
    "FireFly distinction": (r"firefly v2", r"firefly v1"),
    "FireFly v2 deep dive": (
        r"firefly v2 deep[- ]dive",
        r"connector api",
        r"sequence map|sequencemap",
    ),
    "self-hosted control plane": (
        r"self[- ]hosted control plane|control plane operator",
        r"\bcrds?\b|custom resource definitions?",
    ),
    "BaaS managed plane": (r"\bbaas\b", r"managed (?:service|platform|plane)"),
}


def strip_fenced_code(text: str) -> str:
    return re.sub(r"^```.*?^```\s*$", "", text, flags=re.MULTILINE | re.DOTALL)


def slugify_heading(heading: str) -> str:
    value = INLINE_LINK_RE.sub(r"\1", heading)
    value = CODE_RE.sub(r"\1", value)
    value = HTML_TAG_RE.sub("", value)
    value = re.sub(r"[*_~]", "", value).strip().lower()
    value = re.sub(r"[^\w\s-]", "", value, flags=re.UNICODE)
    value = re.sub(r"\s+", "-", value)
    return value


def heading_anchors(path: Path) -> set[str]:
    text = path.read_text(encoding="utf-8")
    anchors: set[str] = set()
    occurrences: dict[str, int] = {}
    in_fence = False
    for line in text.splitlines():
        if line.lstrip().startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue
        match = HEADING_RE.match(line)
        if not match:
            continue
        base = slugify_heading(match.group(2))
        count = occurrences.get(base, 0)
        occurrences[base] = count + 1
        anchors.add(base if count == 0 else f"{base}-{count}")
    return anchors


def parse_target(raw_target: str) -> tuple[str, str]:
    target = raw_target.strip()
    if target.startswith("<") and target.endswith(">"):
        target = target[1:-1]
    target = re.sub(r'\s+["\'][^"\']*["\']\s*$', "", target)
    path_part, marker, anchor = target.partition("#")
    return unquote(path_part), unquote(anchor) if marker else ""


def is_within(path: Path, root: Path) -> bool:
    resolved = path.resolve()
    resolved_root = root.resolve()
    return resolved == resolved_root or resolved_root in resolved.parents


def display_path(path: Path) -> str:
    try:
        return path.resolve().relative_to(GRAPH_DIR.resolve()).as_posix()
    except ValueError:
        return str(path)


def local_targets(path: Path) -> list[tuple[re.Match[str], str, str]]:
    text = strip_fenced_code(path.read_text(encoding="utf-8"))
    results: list[tuple[re.Match[str], str, str]] = []
    for match in TARGET_RE.finditer(text):
        target = match.group(1).strip()
        if target.startswith(EXTERNAL_PREFIXES):
            continue
        path_part, anchor = parse_target(target)
        results.append((match, path_part, anchor))
    return results


def validate_graph_links() -> list[str]:
    errors: list[str] = []
    anchor_cache: dict[Path, set[str]] = {}
    for source in sorted(GRAPH_DIR.glob("*.md")):
        text = strip_fenced_code(source.read_text(encoding="utf-8"))
        for match, path_part, anchor in local_targets(source):
            target = match.group(1).strip()
            if path_part.startswith("/"):
                errors.append(
                    f"{display_path(source)}:{text.count(chr(10), 0, match.start()) + 1}: "
                    f"absolute local target is not portable: {target}"
                )
                continue
            destination = source if not path_part else (source.parent / path_part).resolve()
            line = text.count("\n", 0, match.start()) + 1
            if not is_within(destination, GRAPH_DIR):
                errors.append(
                    f"{display_path(source)}:{line}: target escapes package: {target}"
                )
                continue
            if not destination.exists():
                errors.append(
                    f"{display_path(source)}:{line}: missing target {target}"
                )
                continue
            if anchor and destination.suffix.lower() == ".md":
                if destination not in anchor_cache:
                    anchor_cache[destination] = heading_anchors(destination)
                if anchor not in anchor_cache[destination]:
                    errors.append(
                        f"{display_path(source)}:{line}: missing anchor #{anchor} "
                        f"in {display_path(destination)}"
                    )
    return errors


def validate_bundled_source_links() -> list[str]:
    errors: list[str] = []
    source_markdown = sorted(ARCHIVE_ROOT.rglob("*.md"))
    if (SOURCE_ROOT / "README.md").exists():
        source_markdown.append(SOURCE_ROOT / "README.md")

    for source in source_markdown:
        text = strip_fenced_code(source.read_text(encoding="utf-8"))
        for match, path_part, _ in local_targets(source):
            target = match.group(1).strip()
            if not path_part:
                continue
            line = text.count("\n", 0, match.start()) + 1
            if path_part.startswith("/"):
                errors.append(
                    f"{display_path(source)}:{line}: absolute bundled target: {target}"
                )
                continue
            destination = (source.parent / path_part).resolve()
            if not is_within(destination, SOURCE_ROOT):
                errors.append(
                    f"{display_path(source)}:{line}: bundled target escapes sources/: "
                    f"{target}"
                )
            elif not destination.exists():
                errors.append(
                    f"{display_path(source)}:{line}: missing bundled target {target}"
                )
    return errors


def validate_catalog() -> list[str]:
    errors: list[str] = []
    if not CATALOG.exists():
        return [f"missing generated catalog: {display_path(CATALOG)}"]
    catalog_text = CATALOG.read_text(encoding="utf-8")
    pages = sorted(ARCHIVE_ROOT.rglob("*.md"))
    for page in pages:
        relative = page.relative_to(ARCHIVE_ROOT).as_posix()
        if f"`{relative}`" not in catalog_text:
            errors.append(f"source catalog omits {relative}")
    listed = len(re.findall(r"\| `[^`]+\.md` \|", catalog_text))
    if listed != len(pages):
        errors.append(
            f"source catalog row count is {listed}, expected {len(pages)}"
        )
    return errors


def validate_requested_topics() -> list[str]:
    errors: list[str] = []
    text = "\n".join(
        path.read_text(encoding="utf-8")
        for path in sorted(GRAPH_DIR.glob("*.md"))
        if path.name != "source-catalog.md"
    ).lower()
    for label, patterns in REQUIRED_TOPICS.items():
        for pattern in patterns:
            if not re.search(pattern, text, flags=re.IGNORECASE):
                errors.append(
                    f"requested-topic coverage missing for {label!r}: /{pattern}/"
                )
    return errors


def official_diagram_targets() -> set[Path]:
    targets: set[Path] = set()
    for source in sorted(GRAPH_DIR.glob("*.md")):
        text = strip_fenced_code(source.read_text(encoding="utf-8"))
        for match in IMAGE_RE.finditer(text):
            raw_target = match.group(1).strip()
            if raw_target.startswith(EXTERNAL_PREFIXES):
                continue
            path_part, _ = parse_target(raw_target)
            if not path_part:
                continue
            destination = (source.parent / path_part).resolve()
            if is_within(destination, ASSET_ROOT):
                targets.add(destination)
    return targets


def validate_official_diagrams() -> list[str]:
    targets = official_diagram_targets()
    errors: list[str] = []
    if len(targets) < MIN_OFFICIAL_DIAGRAMS:
        errors.append(
            f"only {len(targets)} unique bundled official diagrams are embedded; "
            f"expected at least {MIN_OFFICIAL_DIAGRAMS}"
        )
    for target in sorted(targets):
        if not target.is_file():
            errors.append(f"missing official diagram: {display_path(target)}")
    if not (GRAPH_DIR / "diagram-index.md").is_file():
        errors.append("missing curated official diagram index: diagram-index.md")
    return errors


def validate_inventory() -> list[str]:
    errors: list[str] = []
    required = (
        SOURCE_ROOT / "README.md",
        MANIFEST_PATH,
        ARCHIVE_ROOT,
        ASSET_ROOT,
        RAW_ROOT,
    )
    for path in required:
        if not path.exists():
            errors.append(f"missing bundled snapshot component: {display_path(path)}")

    if MANIFEST_PATH.is_file():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        stats = manifest.get("stats", {})
        expected_captured = stats.get("pagesSucceeded", 0)
        expected_stubs = stats.get("pagesMissingLinked", 0)
        expected_markdown = expected_captured + expected_stubs
        expected_assets = stats.get("assetsSucceeded", 0)
        page_count = len(list(ARCHIVE_ROOT.rglob("*.md")))
        raw_count = len(list(RAW_ROOT.rglob("*.html")))
        asset_count = len([path for path in ASSET_ROOT.rglob("*") if path.is_file()])
        if page_count != expected_markdown:
            errors.append(
                f"bundled Markdown count is {page_count}, expected "
                f"{expected_markdown} ({expected_captured} captured + "
                f"{expected_stubs} stubs)"
            )
        if raw_count != expected_captured:
            errors.append(
                f"bundled raw HTML count is {raw_count}, expected {expected_captured}"
            )
        if asset_count != expected_assets:
            errors.append(
                f"bundled asset count is {asset_count}, expected {expected_assets}"
            )

        expected_roots = {"platform", "baas", "software"}
        actual_roots = {
            path.name for path in ARCHIVE_ROOT.iterdir() if path.is_dir()
        }
        if actual_roots != expected_roots:
            errors.append(
                f"bundled documentation roots are {sorted(actual_roots)}, "
                f"expected {sorted(expected_roots)}"
            )

    for path in GRAPH_DIR.rglob("*"):
        if path.is_symlink():
            errors.append(f"portable package contains symlink: {display_path(path)}")
    return errors


def validate_markdown_hygiene() -> list[str]:
    errors: list[str] = []
    for path in sorted(GRAPH_DIR.glob("*.md")):
        text = path.read_text(encoding="utf-8")
        for number, line in enumerate(text.splitlines(), start=1):
            if line.endswith((" ", "\t")):
                errors.append(
                    f"{display_path(path)}:{number}: trailing whitespace"
                )
        fence_count = sum(1 for line in text.splitlines() if line.startswith("```"))
        if fence_count % 2:
            errors.append(
                f"{display_path(path)}: unbalanced triple-backtick fences "
                f"({fence_count} markers)"
            )
    return errors


def main() -> int:
    if not GRAPH_DIR.is_dir() or not ARCHIVE_ROOT.is_dir():
        print("Graph or bundled archive directory is missing", file=sys.stderr)
        return 2

    errors = (
        validate_graph_links()
        + validate_bundled_source_links()
        + validate_catalog()
        + validate_requested_topics()
        + validate_official_diagrams()
        + validate_inventory()
        + validate_markdown_hygiene()
    )
    if errors:
        print(f"Validation failed with {len(errors)} issue(s):", file=sys.stderr)
        for error in errors:
            print(f"- {error}", file=sys.stderr)
        return 1

    graph_files = len(list(GRAPH_DIR.glob("*.md")))
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    captured_pages = manifest.get("stats", {}).get("pagesSucceeded", 0)
    stubs = manifest.get("stats", {}).get("pagesMissingLinked", 0)
    assets = len([path for path in ASSET_ROOT.rglob("*") if path.is_file()])
    diagrams = len(official_diagram_targets())
    print(
        f"Validated standalone package: {graph_files} graph Markdown files, "
        f"{captured_pages} captured source pages, {stubs} HTTP-404 stubs, "
        f"{assets} assets, {diagrams} embedded "
        f"official diagrams, local links/anchors, and "
        f"{len(REQUIRED_TOPICS)} requested topic groups"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
