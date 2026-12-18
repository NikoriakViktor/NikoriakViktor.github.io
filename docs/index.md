---
title: Nikoriak DevBooks
hide:
  - navigation
  - toc
---

<section class="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center mt-4 mb-16">
  <div class="max-w-xl">
    <h1 class="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-ink leading-[1.02] mb-5">Nikoriak DevBooks</h1>
    <p class="font-sans text-base leading-relaxed text-ink-soft mb-4">Відкриті технічні книги українською від Viktor Nikoriak. Кожна веде від першого рядка до робочого проєкту з тестами й Docker, а клікабельні схеми потоку даних показують, що відбувається з запитом на кожному кроці.</p>
    <p class="font-sans text-xs text-ink-soft">Безкоштовно. Текст під <a href="https://creativecommons.org/licenses/by/4.0/deed.uk">CC BY 4.0</a>, код під MIT. <a href="cite/">Як цитувати</a></p>
  </div>

  <figure class="w-full max-w-none dot-board rounded-2xl border border-grid p-4 sm:p-6 m-0">
    <div class="relative">
    <svg viewBox="0 0 520 360" role="img" aria-labelledby="map-title" class="w-full h-auto font-sans">
      <title id="map-title">Порядок читання: Python Fundamentals, далі Django Engineering або Data Science, після Django — FastAPI Engineering</title>
      <defs>
        <marker id="arw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#8a5cf0"/></marker>
      </defs>
      <path class="flow-edge" d="M 225 92 C 225 130 130 120 130 156" fill="none" stroke="#8a5cf0" stroke-width="3" marker-end="url(#arw)"/>
      <path class="flow-edge" d="M 295 92 C 295 130 390 120 390 156" fill="none" stroke="#8a5cf0" stroke-width="3" marker-end="url(#arw)"/>
      <path class="flow-edge" d="M 130 222 L 130 284" fill="none" stroke="#8a5cf0" stroke-width="3" marker-end="url(#arw)"/>

      <g class="map-node">
        <rect x="155" y="28" width="210" height="64" rx="14" fill="#e9f1ff" stroke="#2f6df0" stroke-width="2.5"/>
        <text x="260" y="56" text-anchor="middle" font-size="17" font-weight="800" fill="#1f2430">Python Fundamentals</text>
        <text x="260" y="77" text-anchor="middle" font-size="12" fill="#54607a">мова і фундамент</text>
      </a>
      <g class="map-node">
        <rect x="25" y="158" width="210" height="64" rx="14" fill="#e6f8ee" stroke="#1f9457" stroke-width="2.5"/>
        <text x="130" y="186" text-anchor="middle" font-size="17" font-weight="800" fill="#1f2430">Django Engineering</text>
        <text x="130" y="207" text-anchor="middle" font-size="12" fill="#54607a">вебзастосунок і чат</text>
      </a>
      <g class="map-node">
        <rect x="285" y="158" width="210" height="64" rx="14" fill="#fdf2d2" stroke="#b7791f" stroke-width="2.5"/>
        <text x="390" y="186" text-anchor="middle" font-size="17" font-weight="800" fill="#1f2430">Data Science</text>
        <text x="390" y="207" text-anchor="middle" font-size="12" fill="#54607a">від pandas до Dash</text>
      </a>
      <g class="map-node">
        <rect x="25" y="288" width="210" height="64" rx="14" fill="#ecebfe" stroke="#6157d6" stroke-width="2.5"/>
        <text x="130" y="316" text-anchor="middle" font-size="17" font-weight="800" fill="#1f2430">FastAPI Engineering</text>
        <text x="130" y="337" text-anchor="middle" font-size="12" fill="#54607a">API до production</text>
      </g>
      <text x="290" y="318" font-size="12.5" fill="#54607a">Стрілки показують, з чого</text>
      <text x="290" y="336" font-size="12.5" fill="#54607a">почати і що читати далі</text>
    </svg>
    <a class="map-link" href="/python-fundamentals/" style="left:29.81%;top:7.78%" aria-label="Python Fundamentals"></a>
    <a class="map-link" href="/notes_chat_app/" style="left:4.81%;top:43.89%" aria-label="Django Engineering"></a>
    <a class="map-link" href="/data-science-visualization/" style="left:54.81%;top:43.89%" aria-label="Data Science & Visualization"></a>
    <a class="map-link" href="/news_hub/" style="left:4.81%;top:80%" aria-label="FastAPI Engineering"></a>
    </div>
  </figure>
</section>

<section class="mb-16" aria-labelledby="books">
  <h2 id="books" class="font-sans text-xl font-extrabold text-ink mb-6">Книги</h2>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
    <article class="flex flex-col overflow-hidden rounded-xl border border-grid bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div class="h-1.5" style="background:#2f6df0"></div>
      <div class="flex flex-col gap-2 p-6 flex-1">
        <span class="self-start rounded-full px-2.5 py-0.5 font-sans text-[0.6rem] font-bold" style="background:#e9f1ff;color:#2f6df0">Основи Python</span>
        <h3 class="m-0 font-sans text-lg font-extrabold leading-tight"><a class="text-ink no-underline hover:underline" href="/python-fundamentals/">Python Fundamentals</a></h3>
        <p class="m-0 font-sans text-sm leading-relaxed text-ink-soft">Від першої програми до класів, алгоритмів і конкурентності. Кожен розділ є ноутбуком Jupyter: читайте на сайті або запускайте в Google Colab.</p>
        <p class="m-0 mt-1 flex flex-wrap gap-1.5"><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">Python 3.12</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">Jupyter</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">ООП</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">asyncio</span></p>
      </div>
      <p class="m-0 flex flex-wrap items-center gap-2 border-t border-grid px-6 py-4 font-sans text-xs font-bold">
        <a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#2f6df0" href="/python-fundamentals/">Читати книгу</a><a class="rounded-full border border-grid px-4 py-1.5 text-ink no-underline hover:bg-paper" href="https://github.com/NikoriakViktor/python-fundamentals">GitHub</a>
      </p>
    </article>
    <article class="flex flex-col overflow-hidden rounded-xl border border-grid bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div class="h-1.5" style="background:#1f9457"></div>
      <div class="flex flex-col gap-2 p-6 flex-1">
        <span class="self-start rounded-full px-2.5 py-0.5 font-sans text-[0.6rem] font-bold" style="background:#e6f8ee;color:#1f9457">Notes Chat App</span>
        <h3 class="m-0 font-sans text-lg font-extrabold leading-tight"><a class="text-ink no-underline hover:underline" href="/notes_chat_app/">Django Engineering</a></h3>
        <p class="m-0 font-sans text-sm leading-relaxed text-ink-soft">Застосунок нотаток із груповим чатом, від HTTP до production: ORM, форми, сервіси й селектори, REST API, WebSocket, Celery, Docker.</p>
        <p class="m-0 mt-1 flex flex-wrap gap-1.5"><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">Django 5.2</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">Channels</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">DRF</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">UK + EN</span></p>
      </div>
      <p class="m-0 flex flex-wrap items-center gap-2 border-t border-grid px-6 py-4 font-sans text-xs font-bold">
        <a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#1f9457" href="/notes_chat_app/">Читати книгу</a><a class="rounded-full border border-grid px-4 py-1.5 text-ink no-underline hover:bg-paper" href="/notes_chat_app/en/">English</a><a class="rounded-full border border-grid px-4 py-1.5 text-ink no-underline hover:bg-paper" href="https://github.com/NikoriakViktor/notes_chat_app">GitHub</a>
      </p>
    </article>
    <article class="flex flex-col overflow-hidden rounded-xl border border-grid bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div class="h-1.5" style="background:#6157d6"></div>
      <div class="flex flex-col gap-2 p-6 flex-1">
        <span class="self-start rounded-full px-2.5 py-0.5 font-sans text-[0.6rem] font-bold" style="background:#ecebfe;color:#6157d6">News Hub</span>
        <h3 class="m-0 font-sans text-lg font-extrabold leading-tight"><a class="text-ink no-underline hover:underline" href="/news_hub/">FastAPI Engineering</a></h3>
        <p class="m-0 font-sans text-sm leading-relaxed text-ink-soft">Новинний агрегатор за 12 кроків: Pydantic, SQLAlchemy async, кеш і rate limit у Redis, тести, LLM, безпека, Docker Compose і CI/CD.</p>
        <p class="m-0 mt-1 flex flex-wrap gap-1.5"><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">FastAPI</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">Pydantic 2</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">PostgreSQL</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">Redis</span></p>
      </div>
      <p class="m-0 flex flex-wrap items-center gap-2 border-t border-grid px-6 py-4 font-sans text-xs font-bold">
        <a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#6157d6" href="/news_hub/">Читати книгу</a><a class="rounded-full border border-grid px-4 py-1.5 text-ink no-underline hover:bg-paper" href="https://github.com/NikoriakViktor/news_hub">GitHub</a>
      </p>
    </article>
    <article class="flex flex-col overflow-hidden rounded-xl border border-grid bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg">
      <div class="h-1.5" style="background:#b7791f"></div>
      <div class="flex flex-col gap-2 p-6 flex-1">
        <span class="self-start rounded-full px-2.5 py-0.5 font-sans text-[0.6rem] font-bold" style="background:#fdf2d2;color:#b7791f">Data Science і візуалізація</span>
        <h3 class="m-0 font-sans text-lg font-extrabold leading-tight"><a class="text-ink no-underline hover:underline" href="/data-science-visualization/">Data Science &amp; Visualization</a></h3>
        <p class="m-0 font-sans text-sm leading-relaxed text-ink-soft">Аналіз і візуалізація відкритих даних про Україну: від таблиці в pandas через Plotly і SQL у DuckDB до власного дашборда на Dash.</p>
        <p class="m-0 mt-1 flex flex-wrap gap-1.5"><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">pandas</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">DuckDB</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">Plotly</span><span class="rounded-md bg-paper px-2 py-0.5 font-sans text-[0.6rem] font-semibold text-ink-soft">Dash</span></p>
      </div>
      <p class="m-0 flex flex-wrap items-center gap-2 border-t border-grid px-6 py-4 font-sans text-xs font-bold">
        <a class="rounded-full px-4 py-1.5 text-white no-underline hover:opacity-90" style="background:#b7791f" href="/data-science-visualization/">Читати книгу</a><a class="rounded-full border border-grid px-4 py-1.5 text-ink no-underline hover:bg-paper" href="https://github.com/NikoriakViktor/data-science-visualization">GitHub</a>
      </p>
    </article>
  </div>
</section>
