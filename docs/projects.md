---
title: Проєкти
hide:
  - navigation
---

# Проєкти

Дослідницькі та інженерні проєкти: геопросторові дані й паводки, ШІ для науки, вебплатформи на Python, навчання.

## GeoHydroAI

[geohydroai.org](https://geohydroai.org/) — «GeoHydroAI — Flood Risk & Resilience». Платформа геопросторової
аналітики, що поєднує супутникові спостереження, валідацію цифрових моделей рельєфу (ЦМР, DEM), сценарії паводків,
гідрологічні моделі та машинне навчання. Я заснував її, щоб зробити геопросторові дослідження доступнішими,
прозорішими та відтворюваними.

- **Порівняння DEM і аналіз рельєфу** — REST API на FastAPI.
- **Дані ICESat-2** отримує через NASA SlideRule і приводить висоти до геоїда EGG2015. Ця частина побудована за
  принципами DDD і гексагональної архітектури: бізнес-логіка не залежить від бази даних, черги задач і HTTP.
- **Інтерактивні карти** — Plotly Dash і Deck.gl, тайли з Cloud Optimized GeoTIFF віддає Terracotta.
- **Фонові задачі** — Celery і Redis, просторові дані — PostgreSQL з PostGIS.

Стек: FastAPI, Plotly Dash, Deck.gl, PostgreSQL/PostGIS, Celery, Redis, Terracotta, Nginx, Docker Compose.
{ .stack }

Проєкт підтримано **грантом DBU на екологічні інновації**: «GeoHydroAI — паводковий ризик на основі даних і
відновлення ландшафтів для захисту природної та культурної спадщини у повоєнній Україні». За підтримки Німецького
федерального екологічного фонду (DBU); партнер проєкту — Баварське земельне агентство з охорони довкілля (LfU).

Відкриті репозиторії:

- [GeoHydroAI](https://github.com/NikoriakViktor/GeoHydroAI) — дашборд точності DEM відносно ICESat-2: фільтри за
  типом земного покриву (LULC), геоморфонами й ухилом, метрики RMSE, MAE і Bias. Dash, Dask, pandas.
- [dem-analysis](https://github.com/NikoriakViktor/dem-analysis) — дослідження: SRTM, ALOS AW3D30, Copernicus GLO-30
  і FABDEM, приведені до EGG2015 і перевірені за ICESat-2 ATL08 у басейні Білого Черемошу (Українські Карпати).

## Паводки: моделювання й картування { #floods }

### Паводки басейну Пруту

Гідрологічне та двовимірне гідравлічне моделювання, оцінка паводкової небезпеки та валідація даних рельєфу в
гірському водозборі. Результати — на [картах затоплення GeoHydroAI](https://geohydroai.org/flood-map).

### Виявлення паводків за Sentinel-1

Радарне картування паводків: попередня обробка, корекція рельєфу та класифікація води для експериментального
оперативного використання. Код — на [GitHub](https://github.com/NikoriakViktor).


## Каховка, 2023: дослідження за супутниковими даними { #kakhovka-2023 }

Що сталося з колишнім Каховським водосховищем після руйнування греблі у 2023 році. Дослідження побудовані на
даних дистанційного зондування Землі, код відкритий на GitHub.

### SWOT-DNIPRO

Стаття «From impounded pool to river: quantifying the post-breach reorganisation of the former Kakhovka Reservoir
from water-surface geometry» — як водосховище знову стало річкою, за геометрією водної поверхні з супутника SWOT.
Відтворюваний конвеєр обробки й інтерактивний застосунок-супровід до статті.

[Відкрити застосунок](https://swot-dnipro.streamlit.app/) або подивитися [код на GitHub](https://github.com/NikoriakViktor/SWOT-DNIPRO).

### FloodState-EO

Щоденна реконструкція затоплення для Каховки 2023: рівень водної поверхні з SWOT і гідропостів накладено на рельєф
з оцінкою невизначеності. Перевірка за Sentinel-1 та ICESat-2, експерименти з U-Net.

[Відкрити дашборд](https://floodstate-eo.streamlit.app/) або подивитися [код на GitHub](https://github.com/NikoriakViktor/floodstate-eo).

Стек: Python, Streamlit, дані SWOT, Sentinel-1 та ICESat-2, U-Net.
{ .stack }

## Наукові знання та LLM { #scientific-ai }

Одна система, яка перетворює наукові статті на перевірені знання, і інфраструктура, на якій працюють її моделі.

- **Розбір статей.** PDF → структурований текст, таблиці й формули: GROBID, Nougat, PyMuPDF.
- **Граф знань.** Статті, цитування й зв’язки між ними — у Neo4j (Cypher); поверх нього —
  семантичний пошук і RAG (sentence-transformers, ChromaDB). Так, наприклад, зі статей про картування повеней
  автоматично збираються метрики точності.
- **Моделі.** Локальні й GPU-моделі мови через vLLM і Ollama; експерименти й оцінювання — у MLflow; усе в Docker.

Спробувати — [бот знань і пошук публікацій](https://geohydroai.org/research?tab=literature) на GeoHydroAI.
Код: [Model Runtime](https://github.com/NikoriakViktor/model-runtime) ·
[RAG для статей про повені](https://github.com/NikoriakViktor/paper_satelit).

Стек: Python, GROBID, Nougat, Neo4j, RAG, vLLM, Ollama, MLflow, Docker.
{ .stack }

<span id="flood-paper-rag"></span>

## KlinMind

[klinmind.com](https://klinmind.com/) — «KlinMind Academy — навчання, курси БПР і супервізія для фахівців».
Django-платформа, яку я розробляю, для онлайн-консультацій психологів і психіатрів та професійного навчання.

- Запис на консультації, онлайн-оплата і синхронізація з Google Calendar.
- Відеоконсультації.
- Кілька практик на окремих доменах працюють на одній платформі.
- Розгорнута на власних серверах (Hetzner).

Стек: Django, Google Calendar, власні сервери на Hetzner.
{ .stack }

## Навчання й книги { #teaching }

Викладаю Python у Beetroot Academy: практичне навчання програмування, менторство, налагодження коду та code review.
Приклад навчального проєкту — [Notes Chat App](https://github.com/NikoriakViktor/notes_chat_app).

Пишу відкриті книги українською. Кожна книга самостійна й веде від першого рядка коду до робочого
проєкту з тестами й Docker. Текст під CC BY 4.0, код під MIT.

- [Основи Python](/python-fundamentals/)
- [Data Science і візуалізація](/data-science-visualization/)
- [Notes Chat App — книга Django](/notes_chat_app/) (є англійською)
- [News Hub — книга про FastAPI](/news_hub/)

Обкладинки, порядок читання й цитування — на сторінці [Книги](books.md).
