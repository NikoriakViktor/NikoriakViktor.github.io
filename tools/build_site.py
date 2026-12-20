"""Build nikoriak.dev with Zensical: Ukrainian at the site root, English under /en/.

Zensical does not run mkdocs-static-i18n, so the two languages are two plain projects:

1. mkdocs.yml     docs/    -> site/     (Ukrainian; also publishes CNAME, robots.txt and assets/devbooks.css)
2. mkdocs.en.yml  docs_en/ -> site/en/  (English; inherits mkdocs.yml, uses the stylesheet at /assets/)
3. Language switch: on every page the "Українська" / "English" items of the header menu and the
   <link rel="alternate" hreflang> tags in <head> point at the same page in each language (or at that
   language's home page when there is no counterpart), so search engines pair the right translations.

Both passes run with --strict. Usage (from anywhere):  python tools/build_site.py
Fallback without Zensical: mkdocs build --strict -f mkdocs.yml && mkdocs build --strict -f mkdocs.en.yml
(the language switch then always leads to the other language's home page).
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
EN = "en"
PASSES = ("mkdocs.yml", "mkdocs.en.yml")  # order matters: the first pass cleans the whole site/
REQUIRED = ("CNAME", "robots.txt", "sitemap.xml", f"{EN}/sitemap.xml", "assets/devbooks.css")


def zensical() -> str:
    local = Path(sys.executable).with_name("zensical")
    exe = str(local) if local.exists() else shutil.which("zensical")
    if not exe:
        sys.exit("zensical is not installed: pip install -r requirements-docs.txt")
    return exe


def build(config: str) -> None:
    cmd = [zensical(), "build", "--clean", "--strict", "-f", config]
    print("$", " ".join(cmd), flush=True)
    subprocess.run(cmd, cwd=ROOT, check=True)


SELECT_LINK = re.compile(r'<a href="[^"]*" hreflang="(uk|en)" class="md-select__link">')
ALTERNATE = re.compile(r'<link rel="alternate" href="[^"]*" hreflang="(uk|en)">')
SITE_URL = "https://nikoriak.dev/"


def url_of(page: str) -> str:
    """site-relative file path -> URL path with directory URLs: about/index.html -> about/"""
    return page[: -len("index.html")] if page.endswith("index.html") else page


def link_languages() -> None:
    bases = {"uk": "", "en": f"{EN}/"}
    for html in SITE.rglob("*.html"):
        page = html.relative_to(SITE).as_posix()
        lang = "en" if page.startswith(bases["en"]) else "uk"
        inner = page[len(bases[lang]):]
        if inner == "404.html":  # served at any URL: keep the links to the home pages
            continue
        text = html.read_text(encoding="utf-8")

        def target(language: str) -> str:
            counterpart = bases[language] + inner
            return url_of(counterpart) if (SITE / counterpart).exists() else bases[language]

        def menu(match: re.Match) -> str:
            other = match.group(1)
            return f'<a href="/{target(other)}" hreflang="{other}" class="md-select__link">'

        def alternate(match: re.Match) -> str:  # absolute URLs, as Google recommends for hreflang
            language = match.group(1)
            return f'<link rel="alternate" href="{SITE_URL}{target(language)}" hreflang="{language}">'

        new = ALTERNATE.sub(alternate, SELECT_LINK.sub(menu, text))
        if new != text:
            html.write_text(new, encoding="utf-8")


def main() -> None:
    shutil.rmtree(SITE, ignore_errors=True)
    for config in PASSES:
        build(config)
    link_languages()
    missing = [name for name in REQUIRED if not (SITE / name).exists()]
    if missing:
        sys.exit(f"missing in site/: {', '.join(missing)}")
    print(f"Built {SITE} (uk) and {SITE / EN} (en)")


if __name__ == "__main__":
    main()
