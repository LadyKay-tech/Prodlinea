#!/usr/bin/env python3
"""Copy the static site into _site and apply the publishing base path.

Root-relative URLs in the source (href="/css/styles.css") suit local preview
at the domain root. This script prefixes them when the site is published
under a path, and writes absolute canonical and social URLs when it knows
the public address.

The site is published at the domain root (prodlinea.com). Resolution order:

1. A CNAME file, if present. The path is the domain root, the public URL is
   https://<hostname>, and the file is copied into _site.
2. basePath in js/config.js. "/" means the domain root and does not fall
   through to a GitHub project path.
3. PAGES_BASE_PATH and PAGES_BASE_URL from actions/configure-pages, only when
   basePath is left empty.

Environment (set by the Pages workflow; optional for a local run):
  PAGES_BASE_PATH  path GitHub reports; ignored when CNAME or basePath "/" is set
  PAGES_BASE_URL   absolute URL GitHub reports
  PAGES_ORIGIN     origin GitHub reports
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
    "CNAME",
]
COPY_DIRS = ["css", "js", "assets"]

ATTR_URL = re.compile(r"(\s(?:href|src|content)=[\"'])(/(?!/)[^\"']*)")
SRCSET_URL = re.compile(r"(\ssrcset=[\"'])([^\"']*)")
JSON_URL = re.compile(r'("(?:logo|src|start_url)":\s*")(/[^"]*)"')
CONFIG_BASE = re.compile(r'(basePath\s*:\s*")[^"]*(")')


def normalise_base_path(value: str) -> str:
    path = (value or "").strip()
    if path in ("", "/"):
        return ""
    if not path.startswith("/"):
        path = "/" + path
    return path.rstrip("/")


def read_configured_base_path() -> str | None:
    """None when unset. An empty string means the domain root ("/")."""
    match = re.search(r'basePath\s*:\s*"([^"]*)"', (ROOT / "js" / "config.js").read_text(encoding="utf-8"))
    if not match:
        return None
    raw = match.group(1).strip()
    if raw == "":
        return None
    if raw == "/":
        return ""
    return normalise_base_path(raw)


def read_cname() -> str:
    path = ROOT / "CNAME"
    if not path.is_file():
        return ""
    for line in path.read_text(encoding="utf-8").splitlines():
        host = line.strip()
        if host and not host.startswith("#"):
            return host
    return ""


def resolve_publishing(cname: str, configured: str | None, env_path: str, env_url: str, origin: str) -> tuple[str, str]:
    """Return (base_path, base_url). An empty base_path is the domain root."""
    if cname:
        return "", "https://" + cname.rstrip("/")
    if configured is not None:
        if configured == "":
            public = origin
            if not public and env_url and env_path and env_url.endswith(env_path):
                public = env_url[: -len(env_path)]
            return "", public
        public = ""
        if origin:
            public = origin.rstrip("/") + configured
        elif env_url:
            public = env_url.rstrip("/")
            if env_path and public.endswith(env_path):
                public = public[: -len(env_path)] + configured
        return configured, public
    return env_path, env_url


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

    def srcset_repl(match: re.Match[str]) -> str:
        parts = []
        for part in match.group(2).split(","):
            item = part.strip()
            bits = item.split()
            if bits and bits[0].startswith("/") and not bits[0].startswith("//"):
                bits[0] = apply_base(bits[0], base_path)
            parts.append(" ".join(bits))
        return match.group(1) + ", ".join(parts)

    text = ATTR_URL.sub(attr_repl, text)
    text = SRCSET_URL.sub(srcset_repl, text)
    text = JSON_URL.sub(json_repl, text)
    published_base = base_path if base_path else "/"
    text = CONFIG_BASE.sub(lambda match: match.group(1) + published_base + match.group(2), text, count=1)

    if base_url:
        origin = base_url.rstrip("/")
        logo = apply_base("/assets/logo/logo-mark-offwhite.svg", base_path)
        image = apply_base("/assets/og-image.png", base_path)
        home = apply_base("/", base_path)
        replacements = {
            f'rel="canonical" href="{home}"': f'rel="canonical" href="{origin}/"',
            f'property="og:url" content="{home}"': f'property="og:url" content="{origin}/"',
            f'property="og:image" content="{image}"': f'property="og:image" content="{origin}/assets/og-image.png"',
            f'name="twitter:image" content="{image}"': f'name="twitter:image" content="{origin}/assets/og-image.png"',
            f'"logo": "{logo}"': f'"logo": "{origin}/assets/logo/logo-mark-offwhite.svg"',
        }
        for old, new in replacements.items():
            text = text.replace(old, new)
    return text


def main() -> None:
    cname = read_cname()
    configured = read_configured_base_path()
    env_path = normalise_base_path(os.environ.get("PAGES_BASE_PATH", ""))
    env_url = os.environ.get("PAGES_BASE_URL", "").strip().rstrip("/")
    origin = os.environ.get("PAGES_ORIGIN", "").strip().rstrip("/")
    base_path, base_url = resolve_publishing(cname, configured, env_path, env_url, origin)

    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)

    for name in COPY_FILES:
        source = ROOT / name
        if source.exists():
            shutil.copy2(source, OUT / name)

    for name in COPY_DIRS:
        shutil.copytree(ROOT / name, OUT / name)

    if cname:
        (OUT / "CNAME").write_text(cname + "\n", encoding="utf-8")

    targets = list(OUT.rglob("*.html")) + [OUT / "manifest.json", OUT / "js" / "config.js"]
    for path in targets:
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

    if cname and not (OUT / "CNAME").is_file():
        raise SystemExit("CNAME was not copied into _site")
    where = "CNAME" if cname else ("config basePath" if configured is not None else "GitHub Pages path")
    print(f"Prepared {OUT} via {where} (base_path={base_path or '/'}, base_url={base_url or 'unset'})")


if __name__ == "__main__":
    main()
