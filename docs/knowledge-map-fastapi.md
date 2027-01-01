---
title: "Карта знань · FastAPI"
description: "Пройди навчальний проєкт із нотатками в News Hub від першого запиту до SQLAlchemy, міграцій, перевірки власника й тестів."
hide:
  - navigation
  - toc
---

# Карта знань · FastAPI

Пройди навчальний проєкт із нотатками в News Hub від першого запиту до SQLAlchemy, міграцій, перевірки власника й тестів.

[← Усі карти](knowledge-map.md) · <a href="/news_hub/">Відкрити книгу</a>

<div id="knowledge-map" data-exercises="true" lang="uk">
<div class="km-summary" hidden><strong role="status"></strong><progress aria-label="Карта знань"></progress><a class="km-next"></a><small></small></div>
<p><a href="/fastapi-practice/">Усі вправи</a> · <a href="/fastapi-exam/">До іспиту</a></p>
<h2>Читання та практика</h2>
<section class="km-stage" id="fastapi-1" data-practice="inline">
<h3><span>01</span> Перший запит</h3>
<p>Застосунок запустився. Як перевірити, що клієнт отримав саме ту відповідь, яку ти очікуєш?</p>
<a class="km-read" href="/news_hub/notes_tutorial/01_first_api/">Читати · Перший запит</a>
<details><summary>Практика <span></span></summary><ul><li data-id="news_hub/tasks/1"><a href="/fastapi-practice/#task-1">Відповідь сервісу</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-2" data-practice="inline">
<h3><span>02</span> Читання через GET</h3>
<p>Список порожній або нотатки з таким номером немає. Коли повертати порожній список, а коли 404?</p>
<a class="km-read" href="/news_hub/notes_tutorial/02_reading/">Читати · Читання через GET</a>
<details><summary>Практика <span></span></summary><ul><li data-id="news_hub/tasks/2"><a href="/fastapi-practice/#task-2">Порожня колекція</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-3" data-practice="inline">
<h3><span>03</span> Створення через POST</h3>
<p>Клієнт надсилає назву і текст. Хто має призначити номер нової нотатки?</p>
<a class="km-read" href="/news_hub/notes_tutorial/03_writing/">Читати · Створення через POST</a>
<details><summary>Практика <span></span></summary><ul><li data-id="news_hub/tasks/3"><a href="/fastapi-practice/#task-3">Хто видає id</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-4" data-practice="inline">
<h3><span>04</span> Залежності й Depends</h3>
<p>Три маршрути однаково перевіряють запит. Як змінити правило в одному місці?</p>
<a class="km-read" href="/news_hub/notes_tutorial/06_dependencies/">Читати · Залежності й Depends</a>
<details><summary>Практика <span></span></summary><ul><li data-id="news_hub/tasks/4"><a href="/fastapi-practice/#task-4">Підмінна залежність</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-5" data-practice="inline">
<h3><span>05</span> SQLAlchemy ORM</h3>
<p>Нотатка є в пам’яті. Коли її побачить інший запит до бази?</p>
<a class="km-read" href="/news_hub/notes_tutorial/10_orm/">Читати · SQLAlchemy ORM</a>
<details><summary>Практика <span></span></summary><ul><li data-id="news_hub/tasks/5"><a href="/fastapi-practice/#task-5">Коли зберігати</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-6" data-practice="inline">
<h3><span>06</span> Міграції Alembic</h3>
<p>Як додати поле й зберегти нотатки, які люди створили вчора?</p>
<a class="km-read" href="/news_hub/notes_tutorial/11_migrations/">Читати · Міграції Alembic</a>
<details><summary>Практика <span></span></summary><ul><li data-id="news_hub/tasks/6"><a href="/fastapi-practice/#task-6">Новий стовпець</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-7" data-practice="inline">
<h3><span>07</span> Власник нотатки</h3>
<p>Користувач увійшов. Як перевірити, що саме він має право редагувати цю нотатку?</p>
<a class="km-read" href="/news_hub/notes_tutorial/16_owner/">Читати · Власник нотатки</a>
<details><summary>Практика <span></span></summary><ul><li data-id="news_hub/tasks/7"><a href="/fastapi-practice/#task-7">Мої нотатки</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-8" data-practice="inline">
<h3><span>08</span> Тести API</h3>
<p>Які запити доведуть, що автор може змінити запис, а інший користувач не може?</p>
<a class="km-read" href="/news_hub/notes_tutorial/17_testing/">Читати · Тести API</a>
<details><summary>Практика <span></span></summary><ul><li data-id="news_hub/tasks/8"><a href="/fastapi-practice/#task-8">Тест контракту</a></li></ul></details>
<a class="km-exam" data-exam="fastapi" href="/fastapi-exam/">Іспит · Чому новина повторюється?</a>
</section>
</div>
