#!/usr/bin/env python3
"""Apply the documented local-link repairs to the bundled Kaleido snapshot."""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit


SCRIPT_PATH = Path(__file__).resolve()
GRAPH_DIR = SCRIPT_PATH.parents[1]
SOURCE_ROOT = GRAPH_DIR / "sources"
PAGE_ROOT = SOURCE_ROOT / "pages"
MANIFEST_PATH = SOURCE_ROOT / "manifest.json"

TARGET_RE = re.compile(r"(?P<lead>\\?\]\()(?P<target>[^)\n]+)(?P<tail>\))")
ESCAPED_IMAGE_RE = re.compile(
    r"\[!\\\[(?P<alt>[^\]\n]+)\\\]\((?P<local>[^)\n]+)\)\]"
    r"\((?P<outer>[^)\n]+)\)"
)

HANDLER_SLUGS = (
    "btc-build-tx-assembly",
    "btc-calculate-fee-rate",
    "btc-monitor",
    "btc-record-tx-payload",
    "btc-submit-tx-payload",
    "btc-validate-tx-spec",
    "canton-execute-tx",
    "canton-get-dar-metadata",
    "canton-handle-txn-confirmed",
    "canton-parse-dar-metadata",
    "canton-prepare-tx",
    "canton-query-active-contracts",
    "canton-record-tx-payload",
    "canton-submit-tx",
    "canton-upload-dar",
    "canton-validate-tx",
    "canton-vet-dar",
    "evm-build-txn-data",
    "evm-call",
    "evm-get-txn-info",
    "http-request",
    "signer-resolve",
)

PATH_REPAIRS = {
    "pages/platform/using-the-platform/indexing/erc20-indexing/index.md":
        "pages/platform/using-the-platform/recipes/indexing/erc20-indexing/index.md",
    "pages/platform/using-the-platform/platform-setup/create-digital-assets/index.md":
        "pages/platform/using-the-platform/platform-setup/create_digital_assets/index.md",
    "pages/platform/using-the-platform/recipes/multi-chain/index.md":
        "pages/platform/using-the-platform/recipes/dvp/multi-chain/index.md",
    "pages/platform/using-the-platform/recipes/off-chain-supervised/index.md":
        "pages/platform/using-the-platform/recipes/dvp/off-chain-supervised/index.md",
    "pages/platform/using-the-platform/recipes/off-chain-trusted/index.md":
        "pages/platform/using-the-platform/recipes/dvp/off-chain-trusted/index.md",
    "pages/platform/using-the-platform/recipes/single-chain/index.md":
        "pages/platform/using-the-platform/recipes/dvp/single-chain/index.md",
}

for slug in HANDLER_SLUGS:
    underscored = slug.replace("-", "_")
    branch = (
        "web3-middleware/key-management"
        if slug.startswith("signer-")
        else f"web3-middleware/firefly-v2-connectors/{slug.split('-', 1)[0]}"
    )
    PATH_REPAIRS[
        f"pages/platform/{branch}/reference/handlers/{slug}/index.md"
    ] = f"pages/platform/{branch}/reference/handlers/{underscored}/index.md"

MALFORMED_RESPONSE_TYPE = (
    "`map[string](../ResponseRule-https/docs.kaleido.io/platform/"
    "web3-middleware/firefly-v2-connectors/http/reference/handlers/"
    "http_request/index.md#responserule)` \\| array) `"
)
REPAIRED_RESPONSE_TYPE = (
    "`map[string]`[`ResponseRule`](./index.md#responserule) "
    "\\| [`ResponseRule[]`](./index.md#responserule)"
)
MALFORMED_FABRIC_LINK = (
    "[learn more about Fabric support here](//)"
)
FABRIC_PAGE = (
    SOURCE_ROOT / "pages" / "baas" / "kaleido-platform" / "protocol"
    / "fabric" / "index.md"
)


def normalize_docs_url(url: str) -> str:
    parsed = urlsplit(url)
    path = parsed.path.rstrip("/") or "/"
    return f"{parsed.scheme.lower()}://{parsed.netloc.lower()}{path}"


def manifest_page_map() -> dict[str, Path]:
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    result: dict[str, Path] = {}
    for source_url, details in manifest.get("pages", {}).items():
        markdown = details.get("markdown")
        if details.get("status") != "ok" or not markdown:
            continue
        destination = SOURCE_ROOT / markdown
        result[normalize_docs_url(source_url)] = destination
        canonical = details.get("canonical")
        if canonical:
            result[normalize_docs_url(canonical)] = destination
    return result


def repair_target(
    source: Path,
    raw_target: str,
    archived_pages: dict[str, Path],
) -> str:
    """Return a corrected target when it resolves to a known stale destination."""
    target = raw_target.strip()
    title = ""
    title_match = re.search(r'(\s+["\'][^"\']*["\']\s*)$', target)
    if title_match:
        title = title_match.group(1)
        target = target[: title_match.start()].rstrip()

    path_part, marker, anchor = target.partition("#")
    if not path_part:
        return raw_target

    if path_part.startswith(("http://", "https://")):
        new_destination = archived_pages.get(normalize_docs_url(path_part))
        if new_destination is None:
            return raw_target
        new_path = Path(os.path.relpath(new_destination, source.parent)).as_posix()
        repaired = new_path
        if marker:
            repaired += f"#{anchor}"
        return repaired + title

    if path_part.startswith(("mailto:", "data:")):
        return raw_target

    old_destination = (source.parent / unquote(path_part)).resolve()
    try:
        old_relative = old_destination.relative_to(SOURCE_ROOT.resolve()).as_posix()
    except ValueError:
        return raw_target

    repaired_relative = PATH_REPAIRS.get(old_relative)
    if not repaired_relative:
        return raw_target

    new_destination = SOURCE_ROOT / repaired_relative
    new_path = Path(os.path.relpath(new_destination, source.parent)).as_posix()
    repaired = new_path
    if marker:
        repaired += f"#{anchor}"
    return repaired + title


def repaired_text(
    path: Path,
    text: str,
    archived_pages: dict[str, Path],
) -> str:
    def replace(match: re.Match[str]) -> str:
        target = repair_target(path, match.group("target"), archived_pages)
        return f"{match.group('lead')}{target}{match.group('tail')}"

    updated = ESCAPED_IMAGE_RE.sub(
        lambda match: (
            f"[![{match.group('alt')}]({match.group('local')})]"
            f"({match.group('outer')})"
        ),
        text,
    )
    updated = TARGET_RE.sub(replace, updated)
    updated = updated.replace(MALFORMED_RESPONSE_TYPE, REPAIRED_RESPONSE_TYPE)
    fabric_target = Path(os.path.relpath(FABRIC_PAGE, path.parent)).as_posix()
    return updated.replace(
        MALFORMED_FABRIC_LINK,
        f"[learn more about Fabric support here]({fabric_target})",
    )


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--check",
        action="store_true",
        help="Fail if a bundled page still needs one of the documented repairs.",
    )
    args = parser.parse_args()

    if not PAGE_ROOT.is_dir() or not MANIFEST_PATH.is_file():
        print(f"Bundled source pages not found: {PAGE_ROOT}", file=sys.stderr)
        return 2

    archived_pages = manifest_page_map()
    changed: list[Path] = []
    for path in sorted(PAGE_ROOT.rglob("*.md")):
        text = path.read_text(encoding="utf-8")
        updated = repaired_text(path, text, archived_pages)
        if updated == text:
            continue
        changed.append(path)
        if not args.check:
            path.write_text(updated, encoding="utf-8")

    if args.check and changed:
        print(
            f"{len(changed)} bundled source page(s) still need link repairs:",
            file=sys.stderr,
        )
        for path in changed:
            print(f"- {path.relative_to(GRAPH_DIR)}", file=sys.stderr)
        return 1

    if args.check:
        print("Bundled source-link repairs are up to date")
    else:
        print(f"Repaired local links in {len(changed)} bundled source page(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
