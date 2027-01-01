---
title: "Карта знань · Аналіз даних і візуалізація"
description: "Разом з Анною й Соломією досліди дані фонду в pandas і SQL, побудуй графіки й дашборди та підготуй виступ перед правлінням."
hide:
  - navigation
  - toc
---

# Карта знань · Аналіз даних і візуалізація

Разом з Анною й Соломією досліди дані фонду в pandas і SQL, побудуй графіки й дашборди та підготуй виступ перед правлінням.

[← Усі карти](knowledge-map.md) · <a href="/data-science-visualization/">Відкрити книгу</a> · [Каталог практики](python-practice.md)

<div id="knowledge-map" lang="uk">
<div class="km-summary" hidden><strong role="status"></strong><progress aria-label="Карта знань"></progress><a class="km-next"></a><small></small></div>
<h2 id="charity">Аналіз даних · Анна й Соломія</h2>
<section class="km-stage" id="01_pandas" data-topic="01_pandas">
<h3><span>01</span> Аналіз даних у pandas</h3>
<p>Від Максима з фронту приходить коротке повідомлення. Анна перечитує його й підсуває Соломії ноутбук. У Тараса три відвідини ринку й лише дві ціни. Скільки спостережень у таблиці?</p>
<a class="km-read" href="/data-science-visualization/01_pandas_foundation/">Перший день у фонді</a>
<details><summary>Практика <span></span></summary><ul data-tasks="01_pandas"></ul></details>
<a class="km-exam" data-exam="pandas" href="/pandas-exam/">Іспит · Перший звіт Соломії</a>
</section>
<section class="km-stage" id="02_matplotlib" data-topic="02_matplotlib">
<h3><span>02</span> Графіки в Matplotlib</h3>
<p>Соломія з’єднала дві ціни лінією. Марта Петрівна питає, скільки коштував хліб у середу. Що показати, якщо в середу Тарас на ринок не потрапив?</p>
<a class="km-read" href="/data-science-visualization/02_matplotlib/">Перший графік</a>
<details><summary>Практика <span></span></summary><ul data-tasks="02_matplotlib"></ul></details>
<a class="km-exam" data-exam="matplotlib" href="/matplotlib-exam/">Іспит · Графік, який вводить в оману</a>
</section>
<section class="km-stage" id="03_seaborn_plotly" data-topic="03_seaborn_plotly">
<h3><span>03</span> Seaborn і Plotly</h3>
<p>Тарас просить Соломію залишитися після зустрічі. Вона ще хоче перевірити одну річ. Чому після вибору одного ринку на графіку зникає здешевлення?</p>
<a class="km-read" href="/data-science-visualization/03_seaborn_plotly/">Seaborn і Plotly</a>
<details><summary>Практика <span></span></summary><ul data-tasks="03_seaborn_plotly"></ul></details>
<a class="km-exam" data-exam="seaborn" href="/seaborn-exam/">Іспит · Два графіки — дві правди</a>
</section>
<section class="km-stage" id="04_real_datasets" data-topic="04_real_datasets">
<h3><span>04</span> Реальні дані</h3>
<p>Анна вже готова прибрати два однакові рядки. Соломія зупиняє її. Як довести, що це повтор запису, якщо двом родинам видали однакові набори?</p>
<a class="km-read" href="/data-science-visualization/04_real_datasets/">Перевірка даних</a>
<details><summary>Практика <span></span></summary><ul data-tasks="04_real_datasets"></ul></details>
<a class="km-exam" data-exam="sql" href="/sql-exam/">Іспит · Куди зникли продукти?</a>
</section>
<section class="km-stage" id="05_duckdb" data-topic="05_duckdb">
<h3><span>05</span> SQL у DuckDB</h3>
<p>Марта Петрівна просить список громад, куди ще не доїхала допомога. Соломія бачить лише доставлені набори. З якої таблиці треба почати запит, щоб побачити й тих, кого тут немає?</p>
<a class="km-read" href="/data-science-visualization/05_duckdb_data_lake/">SQL і DuckDB</a>
<details><summary>Практика <span></span></summary><ul data-tasks="05_duckdb"></ul></details>
<a class="km-exam" data-exam="duckdb" href="/duckdb-exam/">Іспит · Мільйон рядків за одну ніч</a>
</section>
<section class="km-stage" id="streamlit" data-practice="inline">
<h3><span>06</span> Streamlit</h3>
<p>Диспетчер обирає зону. Чому над списком залишається кількість дзвінків для всієї мережі?</p>
<a class="km-read" href="/data-science-visualization/dashboards/streamlit/">Streamlit за 13 кроків</a>
<a class="km-exam" data-exam="streamlit" href="/streamlit-exam/">Іспит · Панель для Марти Петрівни</a>
</section>
<section class="km-stage" id="dash" data-practice="inline">
<h3><span>07</span> Dash · Plotly</h3>
<p>Два рядки й дві точки. Чому водій їде до інших громад?</p>
<a class="km-read" href="/data-science-visualization/dashboards/dash/">Dash за 12 кроків</a>
<a class="km-exam" data-exam="dash" href="/dash-exam/">Іспит · Один фільтр змінює все</a>
</section>
<section class="km-stage" id="ethics" data-practice="inline">
<h3><span>08</span> Етика даних</h3>
<p>Соломія приховала рядок. Що читач усе ще може з’ясувати, порівнявши два слайди?</p>
<a class="km-read" href="/data-science-visualization/06_ethics/">Хто може впізнати родину?</a>
<a class="km-exam" data-exam="ethics" href="/ethics-exam/">Іспит · Я ж прибрала імена</a>
</section>
<section class="km-stage" id="briefing" data-practice="inline">
<h3><span>09</span> Презентація результатів</h3>
<p>Вісім підтверджень, чотири відкриті заявки й десять місць. Що саме має погодити правління?</p>
<a class="km-read" href="/data-science-visualization/07_briefing/">Рішення в умовах невизначеності</a>
<a class="km-exam" data-exam="briefing" href="/briefing-exam/">Іспит · У вас одна хвилина</a>
</section>
</div>
