# nikoriak.dev

Особистий сайт Віктора Нікоряка: https://nikoriak.dev/ (українською) і https://nikoriak.dev/en/ (англійською).
Розділи: Головна, Проєкти, Книги (+ Як цитувати), Про мене, Контакти. Книги живуть у власних репозиторіях і
публікуються під тим самим доменом:

| Книга | Сайт | Репозиторій |
|---|---|---|
| Основи Python | [/python-fundamentals/](https://nikoriak.dev/python-fundamentals/) | [python-fundamentals](https://github.com/NikoriakViktor/python-fundamentals) |
| Data Science і візуалізація | [/data-science-visualization/](https://nikoriak.dev/data-science-visualization/) | [data-science-visualization](https://github.com/NikoriakViktor/data-science-visualization) |
| Notes Chat App — книга Django | [/notes_chat_app/](https://nikoriak.dev/notes_chat_app/) | [notes_chat_app](https://github.com/NikoriakViktor/notes_chat_app) |
| Архітектура і патерни на Python | [/python-architecture-patterns/](https://nikoriak.dev/python-architecture-patterns/) | [python-architecture-patterns](https://github.com/NikoriakViktor/python-architecture-patterns) |
| News Hub — книга про FastAPI | [/news_hub/](https://nikoriak.dev/news_hub/) | [news_hub](https://github.com/NikoriakViktor/news_hub) |

Для роботи над серією · [Сюжетна біблія](editorial/STORY_BIBLE.md) · [Story bible](editorial/STORY_BIBLE.en.md) · [Аудит і джерела / Continuity audit](editorial/AUDIT.md)

Структура: `docs/` + `mkdocs.yml` — українська версія (корінь сайту, тут же `CNAME` і `robots.txt`);
`docs_en/` + `mkdocs.en.yml` — англійська (`/en/`, успадковує `mkdocs.yml`). Сторінки в обох папках мають однакові
імена: перемикач мови веде на ту саму сторінку іншою мовою. Фото — `docs/assets/img/` (webp 480/960/1440 + jpg).

Збірка локально:

```bash
pip install -r requirements-docs.txt
python tools/build_site.py      # обидва проходи з --strict → site/ і site/en/
python -m http.server -d site 8000
```

Запасний варіант без Zensical: `mkdocs build --strict -f mkdocs.yml && mkdocs build --strict -f mkdocs.en.yml`.

Текст — CC BY 4.0, код — MIT.

## Граф бренду і карти сайту

`tools/brand-graph.json` — спільна частина графа nikoriak.dev і geohydroai.org: адреси `@id`, профілі, теми, назви кейсів, DOI,
книги. Така сама копія лежить у репозиторії фронтенду GeoHydroAI (`scripts/brand-graph.json`). Змінюєте одну — скопіюйте в
другу: кожна збірка звіряє сторінки лише зі своєю копією. Новий кейс GeoHydroAI — це рядок у `cases` і посилання на
сторінках «Проєкти» обома мовами.

`tools/brand_graph.py` після збірки вписує JSON-LD у сторінки й перевіряє, що кожна назва, посада, DOI і книга з нього є в
тексті сторінки. Повний опис автора — лише на `/about/`, на інших сторінках коротке посилання на той самий `@id`.

`<lastmod>` у `sitemap.xml` — час останнього коміту сторінки, а не день збірки (потрібна повна історія git). У Google Search
Console подається `https://nikoriak.dev/sitemap_index.xml`: у ньому обидві мови сайту і всі книги.

## Стилі (Tailwind)

Сторінки зверстані класами Tailwind CSS v4. Джерело — `tools/devbooks.tw.css`, зібраний файл —
`docs/assets/devbooks.css` (він у репозиторії, тож CI не потребує Node чи Tailwind). Після зміни класів у `docs/` чи `docs_en/`:

```bash
TAILWIND=/шлях/до/tailwindcss tools/build_css.sh   # standalone CLI: github.com/tailwindlabs/tailwindcss/releases
```

## Каталог практики

Обидві сторінки `python-practice.md` містять статичний каталог для офлайн-збірки.
GitHub Actions оновлює його під час збірки та щодня о 04:23 UTC перед публікацією.
Для ручного оновлення вкажіть каталог із двома локальними репозиторіями
`python-fundamentals` і `data-science-visualization`.

```bash
python tools/practice.py ../
python tools/build_site.py
```

Редагуйте вступ над маркером генератора. Список іде з навігації книг, назви та кількість
нумерованих вправ — із Markdown-клітинок відповідного перекладу. Код ноутбуків не виконується.
Новий розділ потребує запису в TOPICS у tools/practice.py. Неповна пара перекладів або
порушена нумерація зупиняє збірку до публікації. Для обох мов ключ прогресу складається
з репозиторію та шляху українського зошита без розширення. Перейменування шляху змінює ключ.
