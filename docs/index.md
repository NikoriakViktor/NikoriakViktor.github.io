---
title: Гідролог, Python-розробник і геоінформатик
description: "Віктор Нікоряк — гідролог і автор безкоштовних книг з Python українською. Історія Анни й Максима, задачі в Google Colab, аналіз даних та GeoHydroAI."
hide:
  - navigation
  - toc
---

<div class="band band-deep band-top contours pt-14 pb-16 mb-16">
<section class="m-0 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] gap-10 lg:gap-14 items-center" aria-labelledby="name">
  <div>
    <h1 id="name" class="font-sans text-[2.15rem] sm:text-6xl font-extrabold tracking-tight text-ink leading-[0.95] m-0 mb-4">Віктор Нікоряк</h1>
    <p class="font-sans text-lg sm:text-2xl font-semibold leading-snug text-ink m-0 mb-1">Python-розробник і геоінформатик</p>
    <p class="font-sans text-sm sm:text-base leading-snug text-ink-soft m-0 mb-5">Інженер-дослідник, гідролог, засновник GeoHydroAI</p>
    <p class="font-sans text-base leading-relaxed text-ink max-w-xl m-0 mb-7">Створюю відтворювані наукові та ШІ-системи, які поєднують польові спостереження, супутникові дані, фізичні моделі й практичні рішення. Понад 20 років у гідрології: від вимірювань витрат води на річках до геопросторової платформи GeoHydroAI. Пишу на Python, викладаю його й пишу книги українською. В них Анна вчиться програмувати на задачах львівського кафе, а ти запускаєш її код у браузері.</p>
    <p class="m-0 flex flex-wrap gap-3 font-sans text-sm font-bold"><a class="cta cta-solid rounded-full px-5 py-2 no-underline" href="projects/">Проєкти</a><a class="cta cta-line rounded-full px-5 py-2 no-underline" href="books/">Книги з Python</a><a class="cta cta-line rounded-full px-5 py-2 no-underline" href="knowledge-map/">Карта знань</a><a class="cta cta-line rounded-full px-5 py-2 no-underline" href="python-practice/">Практика в Colab</a></p>
  </div>
  <figure class="m-0 w-full max-w-none dot-board rounded-2xl border border-grid p-3 sm:p-5">
    <svg viewBox="0 36 560 230" role="img" aria-labelledby="prof-title" class="block w-full h-auto font-sans">
    <title id="prof-title">Схематичний профіль рельєфу: лінія — висоти з цифрової моделі рельєфу, точки — виміри ICESat-2, у долині — річка</title>
    <rect class="prof-water" x="305" y="206" width="98" height="94"/>
    <path class="prof-ground" d="M 16,93.6 L 20,92.8 L 24,92.3 L 28,90.3 L 32,85.5 L 36,79.1 L 40,73.4 L 44,70.4 L 48,69.4 L 52,68.3 L 56,65.9 L 60,63.0 L 64,61.5 L 68,62.5 L 72,64.7 L 76,65.7 L 80,64.8 L 84,63.4 L 88,63.7 L 92,66.7 L 96,70.9 L 100,74.1 L 104,75.8 L 108,77.3 L 112,80.3 L 116,84.6 L 120,88.1 L 124,88.8 L 128,86.5 L 132,83.3 L 136,81.1 L 140,80.0 L 144,78.3 L 148,74.8 L 152,70.3 L 156,67.1 L 160,66.9 L 164,69.1 L 168,71.4 L 172,72.3 L 176,72.8 L 180,75.1 L 184,79.9 L 188,86.1 L 192,91.3 L 196,94.6 L 200,97.0 L 204,100.9 L 208,107.0 L 212,113.9 L 216,119.3 L 220,122.3 L 224,124.2 L 228,126.7 L 232,130.0 L 236,134.0 L 240,136.6 L 244,137.6 L 248,138.7 L 252,141.8 L 256,146.8 L 260,151.8 L 264,155.1 L 268,157.0 L 272,159.3 L 276,163.5 L 280,168.6 L 284,172.4 L 288,174.3 L 292,177.8 L 296,184.5 L 300,194.5 L 304,205.5 L 308,214.2 L 312,218.4 L 316,218.6 L 320,217.2 L 324,218.5 L 328,221.9 L 332,225.1 L 336,226.8 L 340,228.1 L 344,230.5 L 348,234.2 L 352,237.0 L 356,237.0 L 360,233.9 L 364,229.7 L 368,226.8 L 372,225.7 L 376,225.0 L 380,223.1 L 384,220.6 L 388,219.5 L 392,219.2 L 396,217.5 L 400,212.7 L 404,204.1 L 408,193.6 L 412,184.5 L 416,179.3 L 420,178.4 L 424,177.1 L 428,172.0 L 432,164.5 L 436,157.1 L 440,151.6 L 444,147.2 L 448,141.9 L 452,135.2 L 456,128.6 L 460,124.2 L 464,122.9 L 468,123.1 L 472,122.6 L 476,118.8 L 480,113.4 L 484,108.9 L 488,106.1 L 492,103.7 L 496,100.3 L 500,96.2 L 504,93.6 L 508,94.2 L 512,97.5 L 516,101.0 L 520,102.4 L 524,101.9 L 528,101.4 L 532,102.4 L 536,104.1 L 540,104.6 L 544,102.8 L 544,300 L 16,300 Z"/>
    <line class="prof-surface" x1="305" y1="206" x2="403" y2="206"/>
    <path class="prof-dem" pathLength="1" d="M 16,93.6 L 20,92.8 L 24,92.3 L 28,90.3 L 32,85.5 L 36,79.1 L 40,73.4 L 44,70.4 L 48,69.4 L 52,68.3 L 56,65.9 L 60,63.0 L 64,61.5 L 68,62.5 L 72,64.7 L 76,65.7 L 80,64.8 L 84,63.4 L 88,63.7 L 92,66.7 L 96,70.9 L 100,74.1 L 104,75.8 L 108,77.3 L 112,80.3 L 116,84.6 L 120,88.1 L 124,88.8 L 128,86.5 L 132,83.3 L 136,81.1 L 140,80.0 L 144,78.3 L 148,74.8 L 152,70.3 L 156,67.1 L 160,66.9 L 164,69.1 L 168,71.4 L 172,72.3 L 176,72.8 L 180,75.1 L 184,79.9 L 188,86.1 L 192,91.3 L 196,94.6 L 200,97.0 L 204,100.9 L 208,107.0 L 212,113.9 L 216,119.3 L 220,122.3 L 224,124.2 L 228,126.7 L 232,130.0 L 236,134.0 L 240,136.6 L 244,137.6 L 248,138.7 L 252,141.8 L 256,146.8 L 260,151.8 L 264,155.1 L 268,157.0 L 272,159.3 L 276,163.5 L 280,168.6 L 284,172.4 L 288,174.3 L 292,177.8 L 296,184.5 L 300,194.5 L 304,205.5 L 308,214.2 L 312,218.4 L 316,218.6 L 320,217.2 L 324,218.5 L 328,221.9 L 332,225.1 L 336,226.8 L 340,228.1 L 344,230.5 L 348,234.2 L 352,237.0 L 356,237.0 L 360,233.9 L 364,229.7 L 368,226.8 L 372,225.7 L 376,225.0 L 380,223.1 L 384,220.6 L 388,219.5 L 392,219.2 L 396,217.5 L 400,212.7 L 404,204.1 L 408,193.6 L 412,184.5 L 416,179.3 L 420,178.4 L 424,177.1 L 428,172.0 L 432,164.5 L 436,157.1 L 440,151.6 L 444,147.2 L 448,141.9 L 452,135.2 L 456,128.6 L 460,124.2 L 464,122.9 L 468,123.1 L 472,122.6 L 476,118.8 L 480,113.4 L 484,108.9 L 488,106.1 L 492,103.7 L 496,100.3 L 500,96.2 L 504,93.6 L 508,94.2 L 512,97.5 L 516,101.0 L 520,102.4 L 524,101.9 L 528,101.4 L 532,102.4 L 536,104.1 L 540,104.6 L 544,102.8"/>
    <circle class="prof-dot" cx="21" cy="86.8" r="3.2" style="--i:0"/>
    <circle class="prof-dot" cx="33" cy="79.0" r="3.2" style="--i:1"/>
    <circle class="prof-dot" cx="45" cy="67.9" r="3.2" style="--i:2"/>
    <circle class="prof-dot" cx="57" cy="59.4" r="3.2" style="--i:3"/>
    <circle class="prof-dot" cx="69" cy="57.6" r="3.2" style="--i:4"/>
    <circle class="prof-dot" cx="81" cy="59.6" r="3.2" style="--i:5"/>
    <circle class="prof-dot" cx="93" cy="59.7" r="3.2" style="--i:6"/>
    <circle class="prof-dot" cx="105" cy="70.7" r="3.2" style="--i:7"/>
    <circle class="prof-dot" cx="117" cy="81.2" r="3.2" style="--i:8"/>
    <circle class="prof-dot" cx="129" cy="82.6" r="3.2" style="--i:9"/>
    <circle class="prof-dot" cx="141" cy="70.9" r="3.2" style="--i:10"/>
    <circle class="prof-dot" cx="153" cy="62.2" r="3.2" style="--i:11"/>
    <circle class="prof-dot" cx="165" cy="61.0" r="3.2" style="--i:12"/>
    <circle class="prof-dot" cx="177" cy="70.1" r="3.2" style="--i:13"/>
    <circle class="prof-dot" cx="189" cy="83.6" r="3.2" style="--i:14"/>
    <circle class="prof-dot" cx="201" cy="88.6" r="3.2" style="--i:15"/>
    <circle class="prof-dot" cx="213" cy="113.8" r="3.2" style="--i:16"/>
    <circle class="prof-dot" cx="225" cy="123.0" r="3.2" style="--i:17"/>
    <circle class="prof-dot" cx="237" cy="130.5" r="3.2" style="--i:18"/>
    <circle class="prof-dot" cx="249" cy="134.7" r="3.2" style="--i:19"/>
    <circle class="prof-dot" cx="261" cy="144.6" r="3.2" style="--i:20"/>
    <circle class="prof-dot" cx="273" cy="150.8" r="3.2" style="--i:21"/>
    <circle class="prof-dot" cx="285" cy="167.6" r="3.2" style="--i:22"/>
    <circle class="prof-dot" cx="297" cy="177.7" r="3.2" style="--i:23"/>
    <circle class="prof-dot" cx="309" cy="205.5" r="3.2" style="--i:24"/>
    <circle class="prof-dot" cx="321" cy="205.6" r="3.2" style="--i:25"/>
    <circle class="prof-dot" cx="333" cy="205.2" r="3.2" style="--i:26"/>
    <circle class="prof-dot" cx="345" cy="205.9" r="3.2" style="--i:27"/>
    <circle class="prof-dot" cx="357" cy="205.9" r="3.2" style="--i:28"/>
    <circle class="prof-dot" cx="369" cy="206.5" r="3.2" style="--i:29"/>
    <circle class="prof-dot" cx="381" cy="206.0" r="3.2" style="--i:30"/>
    <circle class="prof-dot" cx="393" cy="206.2" r="3.2" style="--i:31"/>
    <circle class="prof-dot" cx="405" cy="196.1" r="3.2" style="--i:32"/>
    <circle class="prof-dot" cx="417" cy="174.6" r="3.2" style="--i:33"/>
    <circle class="prof-dot" cx="429" cy="164.4" r="3.2" style="--i:34"/>
    <circle class="prof-dot" cx="441" cy="143.2" r="3.2" style="--i:35"/>
    <circle class="prof-dot" cx="453" cy="131.9" r="3.2" style="--i:36"/>
    <circle class="prof-dot" cx="465" cy="121.4" r="3.2" style="--i:37"/>
    <circle class="prof-dot" cx="477" cy="114.8" r="3.2" style="--i:38"/>
    <circle class="prof-dot" cx="489" cy="101.7" r="3.2" style="--i:39"/>
    <circle class="prof-dot" cx="501" cy="88.3" r="3.2" style="--i:40"/>
    <circle class="prof-dot" cx="513" cy="90.8" r="3.2" style="--i:41"/>
    <circle class="prof-dot" cx="525" cy="94.5" r="3.2" style="--i:42"/>
    <circle class="prof-dot" cx="537" cy="95.5" r="3.2" style="--i:43"/>
    </svg>
    <figcaption class="m-0 mt-3 max-w-none text-left not-italic font-sans text-xs leading-snug text-ink-soft">
      <span class="mb-2 flex flex-wrap gap-x-5 gap-y-1 font-semibold text-ink"><span><span class="key key-dem"></span>модель рельєфу (DEM)</span><span><span class="key key-dot"></span>ICESat-2</span><span><span class="key key-water"></span>річка</span></span>
      Схема, а не реальні дані: так GeoHydroAI порівнює висоти з цифрової моделі рельєфу (лінія) з вимірами супутника ICESat-2 (точки).
    </figcaption>
  </figure>
</section>
</div>

<section class="mb-20" aria-labelledby="projects">
  <div class="mb-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
    <h2 id="projects" class="font-sans text-2xl font-extrabold tracking-tight text-ink m-0">Проєкти</h2>
    <a class="font-sans text-sm font-bold" href="projects/">Усі проєкти</a>
  </div>
  <div class="border-b border-grid">
    <article class="grid grid-cols-1 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_minmax(0,11rem)] gap-x-8 gap-y-2 border-t border-grid py-5">
      <div><h3 class="m-0 font-sans text-lg font-extrabold leading-tight text-ink">GeoHydroAI</h3><p class="m-0 mt-1 font-sans text-xs text-ink-soft">Дослідницька платформа</p></div>
      <div><p class="m-0 font-sans text-sm leading-relaxed text-ink">Платформа геопросторової аналітики, що поєднує супутникові спостереження, валідацію цифрових моделей рельєфу, сценарії паводків, гідрологічні моделі та машинне навчання. Проєкт підтримано грантом DBU на екологічні інновації.</p><p class="m-0 mt-2 font-sans text-xs text-ink-soft">React, TypeScript, deck.gl, Django REST, FastAPI, Celery, Redis, PostGIS, Neo4j, R, HEC-RAS, HEC-HMS, GDAL, WhiteboxTools, xDEM, Terracotta, Martin, GeoParquet, DuckDB, Streamlit</p></div>
      <p class="ledger m-0 flex flex-wrap content-start gap-x-4 gap-y-1 font-sans text-sm font-semibold md:flex-col"><a href="https://geohydroai.org/">geohydroai.org</a><a href="https://geohydroai.org/research/cases">Дослідницькі кейси</a><a href="https://geohydroai.org/about/viktor-nikoriak#work">Роботи засновника на GeoHydroAI</a></p>
    </article>
    <article class="grid grid-cols-1 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_minmax(0,11rem)] gap-x-8 gap-y-2 border-t border-grid py-5">
      <div><h3 class="m-0 font-sans text-lg font-extrabold leading-tight text-ink">Каховка, 2023</h3><p class="m-0 mt-1 font-sans text-xs text-ink-soft">Дослідження за супутниковими даними</p></div>
      <div><p class="m-0 font-sans text-sm leading-relaxed text-ink">Що сталося з Каховським водосховищем після руйнування греблі: стаття з інтерактивним застосунком за даними SWOT і щоденна реконструкція затоплення з перевіркою за Sentinel-1 та ICESat-2.</p><p class="m-0 mt-2 font-sans text-xs text-ink-soft">SWOT, Sentinel-1, ICESat-2, Streamlit</p></div>
      <p class="ledger m-0 flex flex-wrap content-start gap-x-4 gap-y-1 font-sans text-sm font-semibold md:flex-col"><a href="https://swot-dnipro.streamlit.app/">SWOT-DNIPRO</a><a href="https://floodstate-eo.streamlit.app/">FloodState-EO</a></p>
    </article>
    <article class="grid grid-cols-1 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_minmax(0,11rem)] gap-x-8 gap-y-2 border-t border-grid py-5">
      <div><h3 class="m-0 font-sans text-lg font-extrabold leading-tight text-ink">Наукові знання та LLM</h3><p class="m-0 mt-1 font-sans text-xs text-ink-soft">ШІ для науки</p></div>
      <div><p class="m-0 font-sans text-sm leading-relaxed text-ink">Статті → GROBID і Nougat → граф знань у Neo4j → векторний пошук у pgvector і RAG; локальні й GPU-моделі на vLLM, експерименти в MLflow.</p><p class="m-0 mt-2 font-sans text-xs text-ink-soft">GROBID, Nougat, Neo4j, pgvector, RAG, vLLM, MLflow, Docker</p></div>
      <p class="ledger m-0 flex flex-wrap content-start gap-x-4 gap-y-1 font-sans text-sm font-semibold md:flex-col"><a href="projects/#scientific-ai">Проєкт</a><a href="https://github.com/NikoriakViktor/model-runtime">GitHub</a></p>
    </article>
    <article class="grid grid-cols-1 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_minmax(0,11rem)] gap-x-8 gap-y-2 border-t border-grid py-5">
      <div><h3 class="m-0 font-sans text-lg font-extrabold leading-tight text-ink">KlinMind</h3><p class="m-0 mt-1 font-sans text-xs text-ink-soft">Платформа для психологів і психіатрів</p></div>
      <div><p class="m-0 font-sans text-sm leading-relaxed text-ink">Django-платформа для онлайн-консультацій і навчання фахівців: запис, оплата, Google Calendar, відеоконсультації, кілька сайтів на одній платформі.</p><p class="m-0 mt-2 font-sans text-xs text-ink-soft">Django, власні сервери на Hetzner</p></div>
      <p class="ledger m-0 flex flex-wrap content-start gap-x-4 gap-y-1 font-sans text-sm font-semibold md:flex-col"><a href="https://klinmind.com/">klinmind.com</a></p>
    </article>
    <article class="grid grid-cols-1 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)_minmax(0,11rem)] gap-x-8 gap-y-2 border-t border-grid py-5">
      <div><h3 class="m-0 font-sans text-lg font-extrabold leading-tight text-ink">Навчання й книги</h3><p class="m-0 mt-1 font-sans text-xs text-ink-soft">Викладач Python у Beetroot Academy</p></div>
      <div><p class="m-0 font-sans text-sm leading-relaxed text-ink">Практичне навчання програмування, менторство й code review. Відкриті книги ведуть від першого рядка коду до робочого проєкту з тестами й Docker.</p><p class="m-0 mt-2 font-sans text-xs text-ink-soft">Python, Django, FastAPI, Data Science</p></div>
      <p class="ledger m-0 flex flex-wrap content-start gap-x-4 gap-y-1 font-sans text-sm font-semibold md:flex-col"><a href="books/">Книги</a><a href="cite/">Як цитувати</a></p>
    </article>
  </div>
</section>

<section class="mb-20" aria-labelledby="books">
  <div class="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
    <h2 id="books" class="font-sans text-2xl font-extrabold tracking-tight text-ink m-0">Книги з Python українською</h2>
    <a class="font-sans text-sm font-bold" href="books/">Усі книги й порядок читання</a>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
    <article class="flex flex-col items-start">
      <a href="/python-fundamentals/" class="book-cover relative mb-5 flex aspect-[3/4] w-full max-w-[15rem] flex-col justify-between overflow-hidden rounded-r-lg rounded-l-sm p-5 pl-7 text-white no-underline" style="background:linear-gradient(160deg,#2f6df0,#1f4fb8)">
        <span class="font-mono text-[0.6rem] opacity-70">>>> print()</span>
        <span class="font-sans text-xl font-extrabold leading-[1.1] tracking-tight">Python<br>Fundamentals</span>
        <span class="flex flex-col gap-0.5"><span class="font-sans text-[0.65rem] font-semibold">Viktor Nikoriak</span><span class="font-sans text-[0.55rem] opacity-75">Nikoriak DevBooks</span></span>
      </a>
      <p class="m-0 font-sans text-xs font-semibold text-ink-soft">Основи Python</p>
      <p class="m-0 mt-1 mb-3 font-sans text-sm leading-relaxed text-ink">Анна пише першу програму для кафе «Смачно». Максим ставить запитання, а ти перевіряєш свої відповіді в Jupyter. Від змінних до ООП, алгоритмів та asyncio.</p>
      <p class="m-0 mt-auto flex flex-wrap items-center gap-4 font-sans text-xs font-bold"><a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#2f6df0" href="/python-fundamentals/">Читати</a><a class="text-ink-soft no-underline hover:underline" href="/python-fundamentals/en/">English</a><a class="text-ink-soft no-underline hover:underline" href="https://github.com/NikoriakViktor/python-fundamentals">GitHub</a></p>
    </article>
    <article class="flex flex-col items-start">
      <a href="/notes_chat_app/" class="book-cover relative mb-5 flex aspect-[3/4] w-full max-w-[15rem] flex-col justify-between overflow-hidden rounded-r-lg rounded-l-sm p-5 pl-7 text-white no-underline" style="background:linear-gradient(160deg,#1f9457,#0d5c38)">
        <span class="font-mono text-[0.6rem] opacity-70">{% block %}</span>
        <span class="font-sans text-xl font-extrabold leading-[1.1] tracking-tight">Django<br>Engineering</span>
        <span class="flex flex-col gap-0.5"><span class="font-sans text-[0.65rem] font-semibold">Viktor Nikoriak</span><span class="font-sans text-[0.55rem] opacity-75">Nikoriak DevBooks</span></span>
      </a>
      <p class="m-0 font-sans text-xs font-semibold text-ink-soft">Notes Chat App</p>
      <p class="m-0 mt-1 mb-3 font-sans text-sm leading-relaxed text-ink">Нотатки з груповим чатом від HTTP до production: ORM, форми, сервіси, REST API, WebSocket, Celery, Docker.</p>
      <p class="m-0 mt-auto flex flex-wrap items-center gap-4 font-sans text-xs font-bold"><a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#1f9457" href="/notes_chat_app/">Читати</a><a class="text-ink-soft no-underline hover:underline" href="/notes_chat_app/en/">English</a><a class="text-ink-soft no-underline hover:underline" href="https://github.com/NikoriakViktor/notes_chat_app">GitHub</a></p>
    </article>
    <article class="flex flex-col items-start">
      <a href="/news_hub/" class="book-cover relative mb-5 flex aspect-[3/4] w-full max-w-[15rem] flex-col justify-between overflow-hidden rounded-r-lg rounded-l-sm p-5 pl-7 text-white no-underline" style="background:linear-gradient(160deg,#6157d6,#3b2fa8)">
        <span class="font-mono text-[0.6rem] opacity-70">@app.get()</span>
        <span class="font-sans text-xl font-extrabold leading-[1.1] tracking-tight">FastAPI<br>Engineering</span>
        <span class="flex flex-col gap-0.5"><span class="font-sans text-[0.65rem] font-semibold">Viktor Nikoriak</span><span class="font-sans text-[0.55rem] opacity-75">Nikoriak DevBooks</span></span>
      </a>
      <p class="m-0 font-sans text-xs font-semibold text-ink-soft">News Hub</p>
      <p class="m-0 mt-1 mb-3 font-sans text-sm leading-relaxed text-ink">Новинний агрегатор за 12 кроків: Pydantic, SQLAlchemy async, Redis, тести, LLM, безпека, Compose і CI/CD.</p>
      <p class="m-0 mt-auto flex flex-wrap items-center gap-4 font-sans text-xs font-bold"><a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#6157d6" href="/news_hub/">Читати</a><a class="text-ink-soft no-underline hover:underline" href="/news_hub/en/">English</a><a class="text-ink-soft no-underline hover:underline" href="https://github.com/NikoriakViktor/news_hub">GitHub</a></p>
    </article>
    <article class="flex flex-col items-start">
      <a href="/data-science-visualization/" class="book-cover relative mb-5 flex aspect-[3/4] w-full max-w-[15rem] flex-col justify-between overflow-hidden rounded-r-lg rounded-l-sm p-5 pl-7 text-white no-underline" style="background:linear-gradient(160deg,#c98a26,#8a540f)">
        <span class="font-mono text-[0.6rem] opacity-70">df.plot()</span>
        <span class="font-sans text-xl font-extrabold leading-[1.1] tracking-tight">Data Science<br>&amp; Visualization</span>
        <span class="flex flex-col gap-0.5"><span class="font-sans text-[0.65rem] font-semibold">Viktor Nikoriak</span><span class="font-sans text-[0.55rem] opacity-75">Nikoriak DevBooks</span></span>
      </a>
      <p class="m-0 font-sans text-xs font-semibold text-ink-soft">Data Science і візуалізація</p>
      <p class="m-0 mt-1 mb-3 font-sans text-sm leading-relaxed text-ink">Чи подорожчав хліб? Анна й Соломія перевіряють ціни для благодійного фонду. Разом із ними опануй pandas, Matplotlib, Seaborn, Plotly, DuckDB, Streamlit і Dash.</p>
      <p class="m-0 mt-auto flex flex-wrap items-center gap-4 font-sans text-xs font-bold"><a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#c98a26" href="/data-science-visualization/">Читати</a><a class="text-ink-soft no-underline hover:underline" href="/data-science-visualization/en/">English</a><a class="text-ink-soft no-underline hover:underline" href="https://github.com/NikoriakViktor/data-science-visualization">GitHub</a><a class="text-ink-soft no-underline hover:underline" href="/books/#data-science-topics">Теми</a></p>
    </article>
    <article class="flex flex-col items-start">
      <a href="/python-architecture-patterns/" class="book-cover relative mb-5 flex aspect-[3/4] w-full max-w-[15rem] flex-col justify-between overflow-hidden rounded-r-lg rounded-l-sm p-5 pl-7 text-white no-underline" style="background:linear-gradient(160deg,#c2414f,#7a1f35)">
        <span class="font-mono text-[0.6rem] opacity-70">class Port(ABC)</span>
        <span class="font-sans text-xl font-extrabold leading-[1.1] tracking-tight">Architecture<br>&amp; Patterns</span>
        <span class="flex flex-col gap-0.5"><span class="font-sans text-[0.65rem] font-semibold">Viktor Nikoriak</span><span class="font-sans text-[0.55rem] opacity-75">Nikoriak DevBooks</span></span>
      </a>
      <p class="m-0 font-sans text-xs font-semibold text-ink-soft">Архітектура і патерни на Python</p>
      <p class="m-0 mt-1 mb-3 font-sans text-sm leading-relaxed text-ink">Один сервіс доставки від заплутаної функції до ясних шарів: чиста архітектура, SOLID, UML, 23 патерни GoF і рефакторинг.</p>
      <p class="m-0 mt-auto flex flex-wrap items-center gap-4 font-sans text-xs font-bold"><a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#b23a48" href="/python-architecture-patterns/">Читати</a><a class="text-ink-soft no-underline hover:underline" href="/python-architecture-patterns/en/">English</a><a class="text-ink-soft no-underline hover:underline" href="https://github.com/NikoriakViktor/python-architecture-patterns">GitHub</a></p>
    </article>
  </div>
</section>

<section class="mb-20" aria-labelledby="community">
  <h2 id="community" class="font-sans text-2xl font-extrabold tracking-tight text-ink m-0 mb-3">Спільнота в Telegram</h2>
  <p class="font-sans text-base leading-relaxed text-ink m-0 mb-5 max-w-2xl">Канал із новинами книг і сайту, група для питань та обговорення розділів. Автору можна написати й приватно.</p>
  <p class="m-0 flex flex-wrap gap-3 font-sans text-sm font-bold"><a class="cta cta-solid rounded-full px-5 py-2 no-underline" href="https://t.me/nikoriak_dev" target="_blank" rel="noopener">Підписатися на канал</a><a class="cta cta-line rounded-full px-5 py-2 no-underline" href="https://t.me/nikoriak_dev_chat" target="_blank" rel="noopener">Спільнота читачів</a><a class="cta cta-line rounded-full px-5 py-2 no-underline" href="https://t.me/nikoriak_dev?direct" target="_blank" rel="noopener">Написати автору</a></p>
</section>

<section class="mb-12 grid grid-cols-1 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-6 lg:gap-8">
  <div class="grid grid-cols-1 sm:grid-cols-[9rem_minmax(0,1fr)] gap-6 rounded-3xl border border-grid p-6 sm:p-8 card" aria-labelledby="about">
    <picture><source type="image/webp" srcset="/assets/img/viktor-portrait-480.webp 480w, /assets/img/viktor-portrait-960.webp 960w, /assets/img/viktor-portrait-1440.webp 1440w" sizes="(min-width: 640px) 144px, 128px"><img src="/assets/img/viktor-portrait-960.jpg" width="1401" height="2000" alt="Віктор Нікоряк" loading="lazy" decoding="async" class="block h-auto w-32 sm:w-36 rounded-xl"></picture>
    <div>
      <h2 id="about" class="font-sans text-2xl font-extrabold tracking-tight text-ink m-0 mb-3">Про мене</h2>
      <p class="font-sans text-sm leading-relaxed text-ink-soft m-0 mb-5">Гідролог, інженер-дослідник і аспірант Українського гідрометеорологічного інституту. Мій шлях почався з вимірювань на річках: витрати води, рівні, поперечні профілі. Сьогодні поєдную цей польовий досвід із супутниковими даними, гідрологічними та гідравлічними моделями й машинним навчанням.</p>
      <dl class="m-0 mb-5 grid grid-cols-1 gap-y-1.5"><div class="flex flex-wrap items-baseline gap-x-2"><dt class="font-sans text-xs text-ink-soft">Досвід</dt><dd class="m-0 font-sans text-sm font-semibold text-ink">20+ років у гідрології</dd></div><div class="flex flex-wrap items-baseline gap-x-2"><dt class="font-sans text-xs text-ink-soft">Дослідження</dt><dd class="m-0 font-sans text-sm font-semibold text-ink">паводковий ризик, ЦМР, GeoAI</dd></div><div class="flex flex-wrap items-baseline gap-x-2"><dt class="font-sans text-xs text-ink-soft">Установа</dt><dd class="m-0 font-sans text-sm font-semibold text-ink">Український гідрометеорологічний інститут</dd></div><div class="flex flex-wrap items-baseline gap-x-2"><dt class="font-sans text-xs text-ink-soft">Де</dt><dd class="m-0 font-sans text-sm font-semibold text-ink">Україна</dd></div></dl>
      <a class="font-sans text-sm font-bold" href="about/">Більше про мене</a>
    </div>
  </div>
  <div class="band-deep contours rounded-3xl p-6 sm:p-8" aria-labelledby="contact">
    <h2 id="contact" class="font-sans text-2xl font-extrabold tracking-tight text-ink m-0 mb-3">Зв’язатися</h2>
    <p class="font-sans text-sm leading-relaxed text-ink-soft m-0 mb-5">Охоче обговорю гідрологію, GeoAI, відтворювані дослідження, наукове програмне забезпечення, освіту та спільні проєкти.</p>
    <p class="m-0 flex flex-wrap gap-3 font-sans text-sm font-bold"><a class="cta cta-solid rounded-full px-5 py-2 no-underline" href="mailto:nikoriakviktor@gmail.com">Написати мені</a><a class="cta cta-line rounded-full px-5 py-2 no-underline" href="https://www.linkedin.com/in/viktor-nikoriak-328404203/">LinkedIn</a><a class="cta cta-line rounded-full px-5 py-2 no-underline" href="https://github.com/NikoriakViktor">GitHub</a></p>
    <p class="m-0 mt-5"><a class="font-sans text-sm font-bold" href="contact/">Усі контакти</a></p>
  </div>
</section>

