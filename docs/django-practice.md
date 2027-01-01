---
title: "Практика · Django"
description: "Вісім вправ із Python для книги «Django». Виправ код, перевір його на прикладах і застосуй рішення у своєму проєкті."
hide:
  - navigation
  - toc
---

# Практика · Django

[Карта знань](knowledge-map-django.md) · [Іспит](django-exam.md)

Вісім вправ із Python для книги «Django». Виправ код, перевір його на прикладах і застосуй рішення у своєму проєкті.

Передбач, яка перевірка не пройде. Відкрий редактор під прикладом і виправ код, не змінюючи `assert`. Коли побачиш `OK`, виконай завдання у проєкті й познач вправу вручну. У браузері працює чистий Python. Сервер і база даних потрібні лише для завдань у проєкті.

<div class="book-exercises" lang="uk">
<section id="task-1">
<h2>1. Зникла нотатка</h2>
<p>Виправ статус для відсутнього запису. Чи може порожній текст бути в наявної нотатки? <a href="/notes_chat_app/01_web_foundations/http_https/">Розділ книги</a></p>
<pre><code class="language-python">def status(note):
    return 200 if note else 404
&#10;assert status(None) == 404
assert status("") == 200
assert status("Tea") == 200
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>if note else</code> на такий фрагмент</p>
<pre><code>if note is not None else</code></pre>
</details>
<p><strong>У проєкті</strong> · У Django відкрий сторінку за наявним і відсутнім pk. Перевір 200 і 404 через test client.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/1" disabled> Виконано · Зникла нотатка</label>
</section>
<section id="task-2">
<h2>2. Число в адресі</h2>
<p>Дозволь лише непорожній рядок цифр ASCII. Нуль теж проходить конвертер маршруту. <a href="/notes_chat_app/02_django_core/url_routing_full/">Розділ книги</a></p>
<pre><code class="language-python">def route(value):
    return value.isdigit()
&#10;assert route("07") and route("0")
assert not any(map(route, ["", "-1", "3a", "²"]))
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>value.isdigit()</code> на такий фрагмент</p>
<pre><code>value.isascii() and value.isdigit()</code></pre>
</details>
<p><strong>У проєкті</strong> · Зістав результат із path("notes/&lt;int:pk&gt;/", ...). Чому номер 0 може пройти маршрут, але повернути 404 у view?</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/2" disabled> Виконано · Число в адресі</label>
</section>
<section id="task-3">
<h2>3. Однакові назви</h2>
<p>Дві людини назвали нотатки «План». Збережи обидва об’єкти в словнику за первинним ключем. <a href="/notes_chat_app/03_database_and_orm/django_models/">Розділ книги</a></p>
<pre><code class="language-python">rows = [(7, "Plan", 1), (9, "Plan", 2)]
notes = {title: owner for pk, title, owner in rows}
assert notes == {7: 1, 9: 2}
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>{title: owner</code> на такий фрагмент</p>
<pre><code>{pk: owner</code></pre>
</details>
<p><strong>У проєкті</strong> · Створи в ORM дві нотатки з однаковою назвою для різних авторів. Порівняй їхні pk.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/3" disabled> Виконано · Однакові назви</label>
</section>
<section id="task-4">
<h2>4. Старі записи</h2>
<p>Заповни прапорець архіву лише там, де його немає. Повторний запуск має зберегти результат. <a href="/notes_chat_app/03_database_and_orm/migrations/">Розділ книги</a></p>
<pre><code class="language-python">def migrate(rows):
    for row in rows:
        row["archived"] = False
&#10;rows = [{"id": 3}, {"id": 4, "archived": True}]
migrate(rows)
migrate(rows)
assert [r["archived"] for r in rows] == [False, True]
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>row["archived"] = False</code> на такий фрагмент</p>
<pre><code>row.setdefault("archived", False)</code></pre>
</details>
<p><strong>У проєкті</strong> · На тестовій базі додай BooleanField з default=False. Переглянь файл міграції перед migrate й перевір старі рядки.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/4" disabled> Виконано · Старі записи</label>
</section>
<section id="task-5">
<h2>5. Порожня назва</h2>
<p>Прибери зовнішні пробіли. Якщо нічого не лишилося, поверни None. Збережи пробіли між словами. <a href="/notes_chat_app/04_forms_and_validation/django_forms_full/">Розділ книги</a></p>
<pre><code class="language-python">def clean(title):
    return title or None
&#10;assert clean("  ") is None
assert clean(" A  B ") == "A  B"
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>return title or None</code> на такий фрагмент</p>
<pre><code>return title.strip() or None</code></pre>
</details>
<p><strong>У проєкті</strong> · У ModelForm перевір is_valid() для заголовка із пробілів і виведи errors для обов’язкового поля.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/5" disabled> Виконано · Порожня назва</label>
</section>
<section id="task-6">
<h2>6. Редагувати чи видаляти</h2>
<p>Перевір саме запитаний дозвіл. Право редагувати не дає права видаляти. <a href="/notes_chat_app/07_auth_and_security/permissions_full/">Розділ книги</a></p>
<pre><code class="language-python">def allowed(perms, action):
    return bool(perms)
&#10;editor = {"notes.change_note"}
assert allowed(editor, "change")
assert not allowed(editor, "delete")
assert not allowed(set(), "change")
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>bool(perms)</code> на такий фрагмент</p>
<pre><code>f"notes.{action}_note" in perms</code></pre>
</details>
<p><strong>У проєкті</strong> · У Django створи групу редакторів із правом change. Перевір обидва дозволи через has_perm з назвою свого застосунку.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/6" disabled> Виконано · Редагувати чи видаляти</label>
</section>
<section id="task-7">
<h2>7. Що лишилося в базі</h2>
<p>Тест приймає 403, навіть якщо рядок видалено. Перевір обидві умови. <a href="/notes_chat_app/08_testing_and_quality/django_testing_full/">Розділ книги</a></p>
<pre><code class="language-python">def denied_correctly(status, ids):
    return status == 403
&#10;assert denied_correctly(403, {7})
assert not denied_correctly(403, set())
assert not denied_correctly(200, {7})
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>status == 403</code> на такий фрагмент</p>
<pre><code>status == 403 and 7 in ids</code></pre>
</details>
<p><strong>У проєкті</strong> · У TestCase виконай POST від імені редактора без права видалення. Перевір статус і filter(pk=...).exists().</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/7" disabled> Виконано · Що лишилося в базі</label>
</section>
<section id="task-8">
<h2>8. Дві кімнати чату</h2>
<p>Залиш лише учасників потрібної кімнати. Збережи порядок підключення. <a href="/notes_chat_app/09_async_and_realtime/channels_websocket/">Розділ книги</a></p>
<pre><code class="language-python">def recipients(clients, room):
    return [name for name, group in clients]
&#10;clients = [("A", 2), ("B", 3), ("C", 2)]
assert recipients(clients, 2) == ["A", "C"]
assert recipients(clients, 4) == []
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>in clients]</code> на такий фрагмент</p>
<pre><code>in clients if group == room]</code></pre>
</details>
<p><strong>У проєкті</strong> · Відкрий два клієнти в одній кімнаті й третій в іншій. Перевір доставку повідомлення лише першій парі.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/8" disabled> Виконано · Дві кімнати чату</label>
</section>
</div>

[Скласти іспит · Куди зникли нотатки?](django-exam.md) · [Карта знань](knowledge-map-django.md)
