"""The brand graph of nikoriak.dev: schema.org JSON-LD of the built pages, and the check that it says what they say.

tools/brand-graph.json holds what this site and geohydroai.org share (ids, profiles, topics, case titles, DOIs, books).
The frontend of geohydroai.org keeps an identical copy, scripts/brand-graph.json: change both together.

Full nodes: Person, publications -> about; WebSite -> home; books -> books. Elsewhere a node is a stub (@type, @id, name,
url), always a subset of the full one. The organization, the platform, the topics and the cases are described in full on
geohydroai.org.
"""

from __future__ import annotations

import json
import re
from html.parser import HTMLParser
from pathlib import Path

BRAND = json.loads(Path(__file__).with_name("brand-graph.json").read_text(encoding="utf-8"))
SITE_URL = "https://nikoriak.dev/"
GEO = "https://geohydroai.org"
FOUNDER_PAGE = GEO + "/about/viktor-nikoriak"
PERSON_ID = BRAND["person"]["id"]
PAGES = ("index", "about", "books", "cite", "projects", "contact")

# What the about page says about the person beyond the shared part; verify() looks for each of these words on the page.
ABOUT = {
    "uk": {
        "whoIs": "Український гідролог, інженер-дослідник і аспірант Українського гідрометеорологічного інституту",
        "jobTitle": ["Інженер-дослідник", "Гідролог", "Python-розробник і геоінформатик"],
        "knowsAbout": ["Гідрологія", "Python", "Django", "FastAPI", "Data Science", "LLM", "Графи знань"],
        "city": "Чернівці",
        "affiliation": "Український гідрометеорологічний інститут",
        "alumniOf": "Чернівецький національний університет",
    },
    "en": {
        "whoIs": "Ukrainian hydrologist, research engineer and PhD researcher at the Ukrainian Hydrometeorological Institute",
        "jobTitle": ["Research engineer", "Hydrologist", "Python developer and GIS specialist"],
        "knowsAbout": ["Hydrology", "Python", "Django", "FastAPI", "Data Science", "LLM", "Knowledge graphs"],
        "city": "Chernivtsi",
        "affiliation": "Ukrainian Hydrometeorological Institute",
        "alumniOf": "Chernivtsi National University",
    },
}
# The rest of each reference, as the about page prints it. The authors of the second paper are not listed on either site.
PUBLICATIONS = {
    "10.24028/gj.v48i2.346831": {
        "year": "2026", "coauthors": ["Osypov V. V.", "Osadcha N. M."],
        "journal": "Geofizicheskiy Zhurnal", "volume": "48", "issue": "2",
    },
    # the published order (Crossref, 2026-12-24): he is the eighth of sixteen
    "10.1002/gdj3.70027": {
        "year": "2025", "journal": "Geoscience Data Journal", "volume": "12", "issue": "4", "position": 7,
        "coauthors": ["Valeriy Osypov", "Arun Bawa", "Nataliia Osadcha", "Volodymyr Osadchyi",
                      "Oleksii Shevchenko", "Andrii Bonchkovskyi", "Oleksandr Kostetskyi", "Yurii Ahafonov",
                      "Yevhenii Matviienko", "Herman Mossur", "Fearghal O'Donncha", "Michael Jacobs",
                      "Raghavan Srinivasan", "Jeff Arnold", "Michael J. White"],
    },
    "10.15407/Meteorology2026.10.021": {
        "year": "2026", "coauthors": ["Andrii Bonchkovskyi"],
        "journal": "Meteorology. Hydrology. Environmental monitoring", "issue": "2(10)",
        "pageStart": "21", "pageEnd": "31", "landing": "https://journal.uhmi.org.ua/article/2_10_2026_2/", "case": "ffpi-ukraine",
    },
}


def case_url(slug: str, lang: str) -> str:
    return f"{GEO}/research/{slug}" + ("/en" if lang == "en" else "")


def topic_url(key: str, lang: str) -> str:
    return f"{case_url('cases', lang)}#topic-{key}"


def work_url(lang: str) -> str:
    return FOUNDER_PAGE + ("?lang=en" if lang == "en" else "") + "#work"


def ref(node_id: str) -> dict:
    return {"@id": node_id}


def person_stub(lang: str) -> dict:
    name = BRAND["person"]["name"]
    return {
        "@type": "Person", "@id": PERSON_ID, "name": name[lang], "alternateName": [name["uk" if lang == "en" else "en"], *BRAND["person"]["spellings"]],
        "url": BRAND["person"]["url"],
    }


def person_full(lang: str, description: str) -> dict:
    about = ABOUT[lang]
    topics = [
        {"@type": "DefinedTerm", "@id": topic["id"], "name": topic["name"][lang], "url": topic_url(topic["key"], lang)}
        for topic in BRAND["topics"]
    ]
    return person_stub(lang) | {
        "image": SITE_URL + "assets/img/viktor-portrait-960.jpg",
        "jobTitle": about["jobTitle"],
        "description": description,
        "disambiguatingDescription": about["whoIs"],
        "address": {"@type": "PostalAddress", "addressLocality": about["city"], "addressCountry": "UA"},
        "affiliation": {"@type": "Organization", "name": about["affiliation"]},
        "alumniOf": {"@type": "CollegeOrUniversity", "name": about["alumniOf"]},
        "knowsAbout": topics + about["knowsAbout"],
        "sameAs": BRAND["person"]["sameAs"],
        "subjectOf": {"@type": "ProfilePage", "@id": FOUNDER_PAGE + "#profile", "url": FOUNDER_PAGE},
    }


def organization() -> dict:
    org = BRAND["organization"]
    return {"@type": "Organization", "@id": org["id"], "name": org["name"], "url": org["url"], "founder": ref(PERSON_ID)}


def platform() -> dict:
    app = BRAND["platform"]
    return {
        "@type": "WebApplication", "@id": app["id"], "name": app["name"], "url": app["url"],
        "creator": ref(PERSON_ID), "publisher": ref(BRAND["organization"]["id"]),
    }


def website() -> dict:
    return {
        "@type": "WebSite", "@id": SITE_URL + "#website", "url": SITE_URL, "name": "Viktor Nikoriak",
        "inLanguage": ["uk", "en"], "publisher": ref(PERSON_ID),
    }


def publication(item: dict) -> dict:
    extra = PUBLICATIONS[item["doi"]]
    journal = {"@type": "Periodical", "name": extra["journal"]}
    if "volume" in extra:
        volume = {"@type": "PublicationVolume", "volumeNumber": extra["volume"], "isPartOf": journal}
        journal = {"@type": "PublicationIssue", "issueNumber": extra["issue"], "isPartOf": volume}
    elif "issue" in extra:
        journal = {"@type": "PublicationIssue", "issueNumber": extra["issue"], "isPartOf": journal}
    url = "https://doi.org/" + item["doi"]
    authors = [{"@type": "Person", "name": name} for name in extra["coauthors"]]
    authors.insert(extra.get("position", 0), ref(PERSON_ID))
    return {
        "@type": "ScholarlyArticle", "@id": url, "name": item["title"], "url": url,
        "identifier": {"@type": "PropertyValue", "propertyID": "DOI", "value": item["doi"]},
        "author": authors,
        "datePublished": extra["year"], "isPartOf": journal,
        **({"sameAs": extra["landing"]} if "landing" in extra else {}),
        **{key: extra[key] for key in ("pageStart", "pageEnd") if key in extra},
    }


def book_stub(book: dict) -> dict:
    return {
        "@type": "Book", "@id": book["id"], "name": book["title"], "url": book["url"], "author": ref(PERSON_ID),
    }


def book_full(book: dict) -> dict:
    english = book["url"].endswith("/en/")
    node = book_stub(book) | {
        "inLanguage": "en" if english else "uk",
        "isAccessibleForFree": True,
        "license": "https://creativecommons.org/licenses/by/4.0/",
    }
    if english:
        node["translationOfWork"] = ref(book["id"].replace("/en/#", "/#"))
    return node


def case_list(url: str, lang: str) -> dict:
    return {
        "@type": "ItemList", "@id": url + "#geohydroai-cases", "numberOfItems": len(BRAND["cases"]),
        "itemListElement": [
            {
                "@type": "ListItem", "position": number,
                "item": {
                    "@type": "Article", "@id": case_url(case["slug"], lang) + "#article",
                    "name": case["title"][lang], "url": case_url(case["slug"], lang),
                },
            }
            for number, case in enumerate(BRAND["cases"], 1)
        ],
    }


def graph(name: str, lang: str, url: str, description: str) -> list[dict]:
    if name == "index":
        return [website(), person_stub(lang), organization()]
    if name == "about":
        profile = {
            "@type": "ProfilePage", "@id": url + "#profile", "url": url, "inLanguage": lang,
            "isPartOf": ref(SITE_URL + "#website"), "mainEntity": ref(PERSON_ID),
        }
        return [
            profile, person_full(lang, description), organization(), platform(),
            *map(publication, BRAND["publications"]), *map(book_stub, BRAND["books"]),
        ]
    if name == "books":
        return [person_stub(lang), *map(book_full, BRAND["books"])]
    if name == "projects":
        return [person_stub(lang), organization(), platform(), case_list(url, lang)]
    return []


class PublicPage(HTMLParser):
    """Links with their text, the visible text, the description and the JSON-LD nodes of a built page."""

    def __init__(self, html: str) -> None:
        super().__init__()
        self.links: dict[str, set[str]] = {}
        self.graph: list[dict] = []
        self.description = ""
        self.text = ""
        self._parts: list[str] = []
        self._hidden: str | None = None  # inside <head>, <script> or <style>
        self._json = False
        self._link: tuple[str, int] | None = None
        self.feed(html)
        self.text = " ".join("".join(self._parts).split())

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "meta" and attrs.get("name") == "description":
            self.description = attrs.get("content") or ""
        if tag == "a" and attrs.get("href"):
            self._link = (attrs["href"], len(self._parts))
        if tag in ("script", "style"):
            self._hidden = tag
            self._json = attrs.get("type") == "application/ld+json"

    def handle_data(self, data):
        if self._json:
            value = json.loads(data)
            self.graph.extend(value["@graph"])
        elif not self._hidden:
            self._parts.append(data)

    def handle_endtag(self, tag):
        if tag == self._hidden:
            self._hidden, self._json = None, False
        if tag == "head":
            self._parts.clear()
        if tag == "a" and self._link:
            href, start = self._link
            self.links.setdefault(href, set()).add(" ".join("".join(self._parts[start:]).split()))
            self._link = None


def built_pages(site: Path):
    for lang, folder in (("uk", site), ("en", site / "en")):
        for name in PAGES:
            path = "" if name == "index" else name + "/"
            url = SITE_URL + ("en/" if lang == "en" else "") + path
            yield lang, name, url, folder / path / "index.html"


def write_graph(site: Path) -> None:
    """Put the JSON-LD into <head> of the built pages."""
    for lang, name, url, file in built_pages(site):
        html = file.read_text(encoding="utf-8")
        nodes = graph(name, lang, url, PublicPage(html).description)
        if not nodes:
            continue
        data = json.dumps({"@context": "https://schema.org", "@graph": nodes}, ensure_ascii=False).replace("<", "\\u003c")
        if html.count("</head>") != 1:
            raise RuntimeError(f"{file}: expected one </head>")
        script = f'<script type="application/ld+json">{data}</script>\n'
        file.write_text(html.replace("</head>", script + "</head>"), encoding="utf-8")


def verify(site: Path) -> None:
    """Check the actual built HTML in both languages, not just Markdown sources."""
    problems: list[str] = []
    seen: dict[tuple[str, str], dict] = {}  # (language, @id) -> the fields met so far

    def nodes_in(value):
        if isinstance(value, dict):
            yield value
            for inner in value.values():
                yield from nodes_in(inner)
        elif isinstance(value, list):
            for inner in value:
                yield from nodes_in(inner)

    for lang, name, url, file in built_pages(site):
        html = file.read_text(encoding="utf-8")
        page = PublicPage(html)
        text = page.text.casefold()

        def need(condition, message, where=f"{lang}/{name}"):
            if not condition:
                problems.append(f"{where}: {message}")

        def linked(href: str, label: str | None = None) -> bool:
            # a book of this site is linked by its path
            labels = page.links.get(href, set()) | page.links.get(href.replace(SITE_URL, "/"), set())
            return bool(labels) if label is None else label in labels

        need("www.geohydroai.org" not in html, "links to www.geohydroai.org, the canonical host has no www")
        if name in ("index", "about", "projects"):
            for href in (work_url(lang), case_url("cases", lang)):
                need(linked(href), f"no link to {href}")
        if name in ("about", "projects"):
            for topic in BRAND["topics"]:
                need(linked(topic_url(topic["key"], lang), topic["name"][lang]), f"no link to topic {topic['key']}")
        if name == "projects":
            for case in BRAND["cases"]:
                need(linked(case_url(case["slug"], lang), case["title"][lang]), f"no link to case {case['slug']}")
            known = {case_url(case["slug"], lang) for case in BRAND["cases"]} | {case_url("cases", lang)}
            for href in page.links:
                stray = href.startswith(GEO + "/research/") and href.split("#")[0] not in known
                need(not stray, f"{href} is not in brand-graph.json")

        # the nodes the graph stands on must be there, not only agree when they are
        nodes = {node["@id"]: node for node in page.graph if "@id" in node}
        if name in ("index", "about", "projects"):
            need(nodes.get(PERSON_ID, {}).get("@type") == "Person", "no Person")
            need(nodes.get(BRAND["organization"]["id"], {}).get("founder") == ref(PERSON_ID), "GeoHydroAI has no founder")
        if name == "about":
            need(FOUNDER_PAGE in nodes.get(PERSON_ID, {}).get("sameAs", []), "the founder page is not in sameAs")
            need(any(n.get("@type") == "ProfilePage" and n.get("mainEntity") == ref(PERSON_ID) for n in page.graph), "no ProfilePage")
        if name == "projects":
            need(any(n.get("@type") == "ItemList" for n in page.graph), "no list of cases")
        if name == "books":
            need(all(nodes.get(b["id"], {}).get("@type") == "Book" for b in BRAND["books"]), "a book is missing")

        for node in nodes_in(page.graph):
            for banned in ("worksFor", "email", "telephone"):
                need(banned not in node, f"{banned} in JSON-LD")
            if "@id" in node:
                fields = seen.setdefault((lang, node["@id"]), {})
                for key, value in node.items():
                    need(fields.setdefault(key, value) == value, f"{node['@id']}: another {key} on another page")
            if node.get("@type") in ("Book", "ScholarlyArticle"):
                need(linked(node["url"]), f"{node['url']} is in JSON-LD but not linked")
                need(node["name"].casefold() in text, f"«{node['name']}» is not on the page")
        if name == "about":
            for word in (w for value in ABOUT[lang].values() for w in ([value] if isinstance(value, str) else value)):
                need(word.casefold() in text, f"«{word}» is in JSON-LD but not on the page")
            for item in PUBLICATIONS.values():
                for word in (item["year"], item["journal"], *item["coauthors"]):
                    need(word.casefold() in text, f"«{word}» is in JSON-LD but not on the page")
                if "landing" in item:
                    need(linked(item["landing"]), f"no link to publication landing page {item['landing']}")
                if "case" in item:
                    need(linked(case_url(item["case"], lang)), f"no link to case {item['case']} from publication")
            for profile in BRAND["person"]["sameAs"]:
                need(any(href.split("?lang=")[0] == profile for href in page.links) or linked(profile),
                     f"no link to {profile}")

    # every reference by @id leads to a described node of the same language, or to one geohydroai.org describes
    for (lang, node_id), fields in seen.items():
        if "@type" not in fields:
            problems.append(f"{lang}: {node_id} is referred to but described nowhere")
    if problems:
        raise RuntimeError("brand graph:\n  " + "\n  ".join(problems))
