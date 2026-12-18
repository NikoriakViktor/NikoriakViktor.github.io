# Nikoriak DevBooks

Головна сторінка відкритих книг: https://nikoriakviktor.github.io/

| Книга | Сайт | Репозиторій |
|---|---|---|
| Основи Python | [/python-fundamentals/](https://nikoriakviktor.github.io/python-fundamentals/) | [python-fundamentals](https://github.com/NikoriakViktor/python-fundamentals) |
| Data Science і візуалізація | [/data-science-visualization/](https://nikoriakviktor.github.io/data-science-visualization/) | [data-science-visualization](https://github.com/NikoriakViktor/data-science-visualization) |
| Notes Chat App — книга Django | [/notes_chat_app/](https://nikoriakviktor.github.io/notes_chat_app/) | [notes_chat_app](https://github.com/NikoriakViktor/notes_chat_app) |
| News Hub — книга про FastAPI | [/news_hub/](https://nikoriakviktor.github.io/news_hub/) | [news_hub](https://github.com/NikoriakViktor/news_hub) |

Збірка локально:

```bash
pip install -r requirements-docs.txt
zensical serve        # http://localhost:8000
zensical build --clean --strict
```

Текст — CC BY 4.0, код — MIT.

## Стилі (Tailwind)

Головна сторінка зверстана класами Tailwind CSS v4. Джерело — `tools/devbooks.tw.css`, зібраний файл —
`docs/assets/devbooks.css` (він у репозиторії, тож CI не потребує Node чи Tailwind). Після зміни класів у `docs/`:

```bash
TAILWIND=/шлях/до/tailwindcss tools/build_css.sh   # standalone CLI: github.com/tailwindlabs/tailwindcss/releases
```
