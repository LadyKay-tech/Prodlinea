#!/usr/bin/env python3
"""Copy the static site into _site and prefix root-relative URLs.

GitHub Pages project sites are served from a subpath such as /Prodlinea/.
Local preview is served from the repository root, so the source files keep
root-relative URLs. This script runs in the Pages workflow.

Environment:
  PAGES_BASE_PATH  "" or "/Prodlinea" (from actions/configure-pages)
  PAGES_BASE_URL   "" or "https://owner.github.io/Prodlinea"
"""

from __future__ import annotations

import os
import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "_site"

COPY_FILES = [
    "index.html",
    "404.html",
    "robots.txt",
    "manifest.json",
    "favicon.ico",
    ".nojekyll",
]
COPY_DIRS = ["css", "js", "assets"]

ATTR_URL = re.compile(r"(\s(?:href|src|content)=[\"'])(/(?!/)[^\"']*)")
JSON_URL = re.compile(r'("(?:logo|src|start_url)":\s*")(/[^"]*)"')


def normalise_base_path(value: str) -> str:
    path = (value or "").strip()
    if path in ("", "/"):
        return ""
    if not path.startswith("/"):
        path = "/" + path
    return path.rstrip("/")


def apply_base(url: str, base_path: str) -> str:
    if not base_path or not url.startswith("/") or url.startswith("//"):
        return url
    if url == "/":
        return base_path + "/"
    return base_path + url


def rewrite_text(text: str, base_path: str, base_url: str) -> str:
    def attr_repl(match: re.Match[str]) -> str:
        return match.group(1) + apply_base(match.group(2), base_path)

    def json_repl(match: re.Match[str]) -> str:
        return match.group(1) + apply_base(match.group(2), base_path) + '"'

    text = ATTR_URL.sub(attr_repl, text)
    text = JSON_URL.sub(json_repl, text)

    if base_url:
        origin = base_url.rstrip("/")
        replacements = {
            'rel="canonical" href="' + apply_base("/", base_path) + '"': f'rel="canonical" href="{origin}/"',
            'property="og:url" content="' + apply_base("/", base_path) + '"': f'property="og:url" content="{origin}/"',
            'property="og:image" content="'
            + apply_base("/assets/og.png", base_path)
            + '"': f'property="og:image" content="{origin}/assets/og.png"',
            'name="twitter:image" content="'
            + apply_base("/assets/og.png", base_path)
            + '"': f'name="twitter:image" content="{origin}/assets/og.png"',
            '"logo": "' + apply_base("/assets/logo/prodlinea-mark-full-colour.svg", base_path) + '"': (
                f'"logo": "{origin}/assets/logo/prodlinea-mark-full-colour.svg"'
            ),
        }
        for old, new in replacements.items():
            text = text.replace(old, new)
    return text


def main() -> None:
    base_path = normalise_base_path(os.environ.get("PAGES_BASE_PATH", ""))
    base_url = os.environ.get("PAGES_BASE_URL", "").strip().rstrip("/")

    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    for name in COPY_FILES:
        source = ROOT / name
        if source.exists():
            shutil.copy2(source, OUT / name)

    for name in COPY_DIRS:
        shutil.copytree(ROOT / name, OUT / name)

    for path in list(OUT.rglob("*.html")) + [OUT / "manifest.json"]:
        if path.exists():
            path.write_text(rewrite_text(path.read_text(encoding="utf-8"), base_path, base_url), encoding="utf-8")

    if base_url:
        sitemap = (
            '<?xml version="1.0" encoding="UTF-8"?>\n'
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
            f"  <url><loc>{base_url}/</loc></url>\n"
            "</urlset>\n"
        )
        (OUT / "sitemap.xml").write_text(sitemap, encoding="utf-8")
        robots = (OUT / "robots.txt").read_text(encoding="utf-8").rstrip() + "\n"
        robots += f"\nSitemap: {base_url}/sitemap.xml\n"
        (OUT / "robots.txt").write_text(robots, encoding="utf-8")

    print(f"Prepared {OUT} (base_path={base_path or '/'}, base_url={base_url or 'unset'})")


if __name__ == "__main__":
    main()
