---
title: "Карта знань · Django"
description: "Створи Notes Chat App від першого HTTP-запиту й моделі нотатки до прав доступу, тестів і чату в реальному часі."
hide:
  - navigation
  - toc
---

# Карта знань · Django

Створи Notes Chat App від першого HTTP-запиту й моделі нотатки до прав доступу, тестів і чату в реальному часі.

[← Усі карти](knowledge-map.md) · <a href="/notes_chat_app/">Відкрити книгу</a>

<div id="knowledge-map" data-exercises="true" lang="uk">
<div class="km-summary" hidden><strong role="status"></strong><progress aria-label="Карта знань"></progress><a class="km-next"></a><small></small></div>
<p><a href="/django-practice/">Усі вправи</a> · <a href="/django-exam/">До іспиту</a></p>
<h2>Читання та практика</h2>
<section class="km-stage" id="django-1" data-practice="inline">
<h3><span>01</span> HTTP і відповіді</h3>
<p>Браузер показав сторінку з помилкою. За яким кодом відрізниш відсутню нотатку від збою сервера?</p>
<a class="km-read" href="/notes_chat_app/01_web_foundations/http_https/">Читати · HTTP і відповіді</a>
<details><summary>Практика <span></span></summary><ul><li data-id="notes_chat_app/tasks/1"><a href="/django-practice/#task-1">Зникла нотатка</a></li></ul></details>
</section>
<section class="km-stage" id="django-2" data-practice="inline">
<h3><span>02</span> Маршрути Django</h3>
<p>Як Django розуміє, яку нотатку відкрити, коли в адресі змінюється лише номер?</p>
<a class="km-read" href="/notes_chat_app/02_django_core/url_routing_full/">Читати · Маршрути Django</a>
<details><summary>Практика <span></span></summary><ul><li data-id="notes_chat_app/tasks/2"><a href="/django-practice/#task-2">Число в адресі</a></li></ul></details>
</section>
<section class="km-stage" id="django-3" data-practice="inline">
<h3><span>03</span> Моделі нотаток</h3>
<p>Дві нотатки мають однакову назву. Як відрізнити їх у базі й пов’язати кожну з автором?</p>
<a class="km-read" href="/notes_chat_app/03_database_and_orm/django_models/">Читати · Моделі нотаток</a>
<details><summary>Практика <span></span></summary><ul><li data-id="notes_chat_app/tasks/3"><a href="/django-practice/#task-3">Однакові назви</a></li></ul></details>
</section>
<section class="km-stage" id="django-4" data-practice="inline">
<h3><span>04</span> Міграції</h3>
<p>Ти додав поле до моделі. Чому його ще немає в таблиці?</p>
<a class="km-read" href="/notes_chat_app/03_database_and_orm/migrations/">Читати · Міграції</a>
<details><summary>Практика <span></span></summary><ul><li data-id="notes_chat_app/tasks/4"><a href="/django-practice/#task-4">Старі записи</a></li></ul></details>
</section>
<section class="km-stage" id="django-5" data-practice="inline">
<h3><span>05</span> Форми й перевірка даних</h3>
<p>Назва складається з пробілів. Де зупинити збереження й показати автору помилку?</p>
<a class="km-read" href="/notes_chat_app/04_forms_and_validation/django_forms_full/">Читати · Форми й перевірка даних</a>
<details><summary>Практика <span></span></summary><ul><li data-id="notes_chat_app/tasks/5"><a href="/django-practice/#task-5">Порожня назва</a></li></ul></details>
</section>
<section class="km-stage" id="django-6" data-practice="inline">
<h3><span>06</span> Права доступу</h3>
<p>Редактор може змінювати нотатки, але не видаляти їх. Як описати це правило для всієї групи?</p>
<a class="km-read" href="/notes_chat_app/07_auth_and_security/permissions_full/">Читати · Права доступу</a>
<details><summary>Практика <span></span></summary><ul><li data-id="notes_chat_app/tasks/6"><a href="/django-practice/#task-6">Редагувати чи видаляти</a></li></ul></details>
</section>
<section class="km-stage" id="django-7" data-practice="inline">
<h3><span>07</span> Тести Django</h3>
<p>Як перевірити, що після відмови у видаленні нотатка справді лишилася в базі?</p>
<a class="km-read" href="/notes_chat_app/08_testing_and_quality/django_testing_full/">Читати · Тести Django</a>
<details><summary>Практика <span></span></summary><ul><li data-id="notes_chat_app/tasks/7"><a href="/django-practice/#task-7">Що лишилося в базі</a></li></ul></details>
</section>
<section class="km-stage" id="django-8" data-practice="inline">
<h3><span>08</span> Чат і WebSocket</h3>
<p>Двоє людей відкрили чат. Як показати нове повідомлення обом без оновлення сторінки?</p>
<a class="km-read" href="/notes_chat_app/09_async_and_realtime/channels_websocket/">Читати · Чат і WebSocket</a>
<details><summary>Практика <span></span></summary><ul><li data-id="notes_chat_app/tasks/8"><a href="/django-practice/#task-8">Дві кімнати чату</a></li></ul></details>
<a class="km-exam" data-exam="django" href="/django-exam/">Іспит · Куди зникли нотатки?</a>
</section>
</div>
