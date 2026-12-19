# nikoriak.dev

Особистий сайт Віктора Нікоряка: https://nikoriak.dev/ (українською) і https://nikoriak.dev/en/ (англійською).
Розділи: Головна, Проєкти, Книги (+ Як цитувати), Про мене, Контакти. Книги живуть у власних репозиторіях і
публікуються під тим самим доменом:

| Книга | Сайт | Репозиторій |
|---|---|---|
| Основи Python | [/python-fundamentals/](https://nikoriak.dev/python-fundamentals/) | [python-fundamentals](https://github.com/NikoriakViktor/python-fundamentals) |
| Data Science і візуалізація | [/data-science-visualization/](https://nikoriak.dev/data-science-visualization/) | [data-science-visualization](https://github.com/NikoriakViktor/data-science-visualization) |
| Notes Chat App — книга Django | [/notes_chat_app/](https://nikoriak.dev/notes_chat_app/) | [notes_chat_app](https://github.com/NikoriakViktor/notes_chat_app) |
| News Hub — книга про FastAPI | [/news_hub/](https://nikoriak.dev/news_hub/) | [news_hub](https://github.com/NikoriakViktor/news_hub) |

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

## Стилі (Tailwind)

Сторінки зверстані класами Tailwind CSS v4. Джерело — `tools/devbooks.tw.css`, зібраний файл —
`docs/assets/devbooks.css` (він у репозиторії, тож CI не потребує Node чи Tailwind). Після зміни класів у `docs/` чи `docs_en/`:

```bash
TAILWIND=/шлях/до/tailwindcss tools/build_css.sh   # standalone CLI: github.com/tailwindlabs/tailwindcss/releases
```
