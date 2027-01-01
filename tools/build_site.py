"""Build nikoriak.dev with Zensical: Ukrainian at the site root, English under /en/.

Zensical does not run mkdocs-static-i18n, so the two languages are two plain projects:

1. mkdocs.yml     docs/    -> site/     (Ukrainian; also publishes CNAME, robots.txt and assets/devbooks.css)
2. mkdocs.en.yml  docs_en/ -> site/en/  (English; inherits mkdocs.yml, uses the stylesheet at /assets/)
3. Language switch: on every page the "Українська" / "English" items of the header menu and the
   <link rel="alternate" hreflang> tags in <head> point at the same page in each language (or at that
   language's home page when there is no counterpart), so search engines pair the right translations.
4. JSON-LD of the brand graph goes into <head> and is checked against the visible page (tools/brand_graph.py).
5. Sitemaps get <lastmod>: the date of the last commit of each page's source.

Both passes run with --strict. Usage (from anywhere):  python tools/build_site.py
Fallback without Zensical: mkdocs build --strict -f mkdocs.yml && mkdocs build --strict -f mkdocs.en.yml
(then without steps 3-5: the language switch leads to the other language's home page, no JSON-LD, no <lastmod>).
"""

from __future__ import annotations

import os
import re
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

from brand_graph import SITE_URL, verify, write_graph

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
EN = "en"
PASSES = ("mkdocs.yml", "mkdocs.en.yml")  # order matters: the first pass cleans the whole site/
REQUIRED = ("CNAME", "robots.txt", "sitemap.xml", "sitemap_index.xml", f"{EN}/sitemap.xml", "assets/devbooks.css")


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


def git_date(file: Path) -> str | None:
    """When the page's source last changed: the time of its last commit. None if git cannot tell (a new or untracked file,
    a shallow clone, where every file seems to come from the newest commit): then no date is given, never the build day."""
    def git(*args: str) -> str:
        done = subprocess.run(["git", *args], cwd=ROOT, capture_output=True, text=True)
        return done.stdout.strip() if done.returncode == 0 else ""

    if git("rev-parse", "--is-shallow-repository") != "false":
        return None
    return git("log", "-1", "--format=%cI", "--", str(file.relative_to(ROOT))) or None


LOC = re.compile(r"<loc>([^<]+)</loc>")


def date_sitemaps() -> None:
    """<lastmod> for every page of both sitemaps, and for these two sitemaps in sitemap_index.xml (the newest page in each).
    The books' sitemaps are built in their own repositories: no date for them here."""
    newest: dict[str, str] = {}
    for lang, base, docs in (("uk", SITE_URL, "docs"), ("en", f"{SITE_URL}{EN}/", "docs_en")):
        file = SITE / ("" if lang == "uk" else EN) / "sitemap.xml"
        dates: list[str] = []

        def dated(match: re.Match) -> str:
            name = match.group(1).removeprefix(base).strip("/") or "index"
            source = ROOT / docs / f"{name}.md"
            if not source.exists():
                sys.exit(f"{file}: no source page for {match.group(1)}")
            date = git_date(source)
            if name in ("python-practice", "knowledge-map-python", "knowledge-map-data") and (ROOT / ".books").is_dir():
                # Each sparse checkout provides its HEAD date even without history.
                for book in ("python-fundamentals", "data-science-visualization"):
                    revision = subprocess.check_output(
                        ["git", "log", "-1", "--format=%cI"], cwd=ROOT / ".books" / book, text=True
                    ).strip()
                    if date and datetime.fromisoformat(revision) > datetime.fromisoformat(date):
                        date = revision
            if not date:
                if os.environ.get("CI"):
                    sys.exit(f"{source}: no commit date (the checkout needs fetch-depth: 0)")
                print(f"no commit date, no <lastmod>: {source.relative_to(ROOT)}")
                return match.group(0)
            if datetime.fromisoformat(date) > datetime.now(timezone.utc):
                sys.exit(f"{source}: its commit date {date} is in the future")
            dates.append(date)
            return f"{match.group(0)}<lastmod>{date}</lastmod>"

        file.write_text(LOC.sub(dated, file.read_text(encoding="utf-8")), encoding="utf-8")
        if dates:
            newest[f"{base}sitemap.xml"] = max(dates, key=datetime.fromisoformat)

    index = SITE / "sitemap_index.xml"
    text = index.read_text(encoding="utf-8")
    listed = LOC.findall(text)
    robots = re.findall(r"^Sitemap: (\S+)$", (SITE / "robots.txt").read_text(encoding="utf-8"), re.M)
    if sorted(robots) != sorted([f"{SITE_URL}sitemap_index.xml", *listed]) or not set(newest) <= set(listed):
        sys.exit("robots.txt and sitemap_index.xml name different sitemaps")

    def dated_map(match: re.Match) -> str:
        date = newest.get(match.group(1))
        return match.group(0) + (f"<lastmod>{date}</lastmod>" if date else "")

    index.write_text(LOC.sub(dated_map, text), encoding="utf-8")


MAP_BOOKS = {
    "python": "python-fundamentals",
    "data": "data-science-visualization",
    "django": "notes_chat_app",
    "fastapi": "news_hub",
    "architecture": "python-architecture-patterns"
}


def fill_maps() -> None:
    """Reuse the generated catalogue, including notebook order and stable progress IDs."""
    editions = []
    for lang, docs in (("", "docs"), (EN, "docs_en")):
        catalogue = (ROOT / docs / "python-practice.md").read_text(encoding="utf8")
        groups = {}
        ids = []
        for key, url, title in re.findall(
            r'<li data-id="([^"]+)"[^>]*><div><a class="pc-name" href="([^"]+)">([^<]+)</a>', catalogue
        ):
            book, _, topic, _ = key.split("/", 3)
            ids.append(key)
            groups.setdefault((book, topic), []).append(f'<li data-id="{key}"><a href="{url}">{title}</a></li>')
        if not ids or len(set(ids)) != len(ids) or len(ids) != catalogue.count('<li data-id="'):
            raise ValueError(f"Missing or duplicate map entries in {docs}")
        readings = []
        hub = (SITE / lang / "knowledge-map/index.html").read_text(encoding="utf8")
        for slug, book in MAP_BOOKS.items():
            path = f"knowledge-map-{slug}/"
            if f'/{path}"' not in hub:
                raise ValueError(f"Missing map link for {book} in {docs}")
            page = SITE / lang / path / "index.html"
            html = page.read_text(encoding="utf8")
            slots = re.findall(r'<ul data-tasks="([^"]+)"></ul>', html)
            for topic in slots:
                items = groups.pop((book, topic), None)
                if not items:
                    raise ValueError(f"Unknown or duplicate practice group {book}/{topic}")
                html = html.replace(f'<ul data-tasks="{topic}"></ul>', '<ul>' + '\n'.join(items) + '</ul>')
            links = re.findall(r'class="km-read" href="([^"]+)"', html)
            prefix = f"/{book}/" + ("en/" if lang else "")
            if (not links or len(links) != len(slots) + html.count('data-practice="inline"')
                    or any(not url.startswith(prefix) for url in links) or 'data-tasks=' in html):
                raise ValueError(f"Invalid chapters or tasks on {page}")
            readings.extend(url.replace("/en/", "/") for url in links)
            page.write_text(html, encoding="utf8")
        if groups:
            raise ValueError(f"Practice groups without a map in {docs}: {list(groups)}")
        editions.append((ids, readings))
    if editions[0] != editions[1]:
        raise ValueError("Knowledge map paths differ between languages")


def main() -> None:
    shutil.rmtree(SITE, ignore_errors=True)
    for config in PASSES:
        build(config)
    measurement_id = os.environ.get("GA4_MEASUREMENT_ID", "").strip()
    if measurement_id:
        if not re.fullmatch(r"G-[A-Z0-9]{6,20}", measurement_id):
            raise ValueError("Invalid GA4_MEASUREMENT_ID")
        script = SITE / "javascripts/analytics.js"
        source = script.read_text(encoding="utf8")
        if source.count("__GA4_ID__") != 1:
            raise ValueError("Missing GA4 placeholder")
        script.write_text(source.replace("__GA4_ID__", measurement_id), encoding="utf8")
    fill_maps()
    link_languages()
    write_graph(SITE)
    verify(SITE)
    date_sitemaps()
    missing = [name for name in REQUIRED if not (SITE / name).exists()]
    if missing:
        sys.exit(f"missing in site/: {', '.join(missing)}")
    print(f"Built {SITE} (uk) and {SITE / EN} (en)")


if __name__ == "__main__":
    main()
