---
title: "Практика · FastAPI"
description: "Вісім вправ із Python для книги «FastAPI». Виправ код, перевір його на прикладах і застосуй рішення у своєму проєкті."
hide:
  - navigation
  - toc
---

# Практика · FastAPI

[Карта знань](knowledge-map-fastapi.md) · [Іспит](fastapi-exam.md)

Вісім вправ із Python для книги «FastAPI». Виправ код, перевір його на прикладах і застосуй рішення у своєму проєкті.

Передбач, яка перевірка не пройде. Відкрий редактор під прикладом і виправ код, не змінюючи `assert`. Коли побачиш `OK`, виконай завдання у проєкті й познач вправу вручну. У браузері працює чистий Python. Сервер і база даних потрібні лише для завдань у проєкті.

<div class="book-exercises" lang="uk">
<section id="task-1">
<h2>1. Відповідь сервісу</h2>
<p>Клієнт очікує словник з полем status. Виправ тип відповіді. <a href="/news_hub/notes_tutorial/01_first_api/">Розділ книги</a></p>
<pre><code class="language-python">def health():
    return "ok"
&#10;assert health() == {"status": "ok"}
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>return "ok"</code> на такий фрагмент</p>
<pre><code>return {"status": "ok"}</code></pre>
</details>
<p><strong>У проєкті</strong> · Підключи функцію до GET /health і порівняй JSON через TestClient.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/1" disabled> Виконано · Відповідь сервісу</label>
</section>
<section id="task-2">
<h2>2. Порожня колекція</h2>
<p>Відрізни запит списку без id від пошуку запису 0. <a href="/news_hub/notes_tutorial/02_reading/">Розділ книги</a></p>
<pre><code class="language-python">def lookup(notes, pk=None):
    if not pk:
        return 200, list(notes.values())
    return (200, notes[pk]) if pk in notes else (404, None)
&#10;assert lookup({}) == (200, [])
assert lookup({}, 0) == (404, None)
assert lookup({0: "A"}, 0) == (200, "A")
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>if not pk:</code> на такий фрагмент</p>
<pre><code>if pk is None:</code></pre>
</details>
<p><strong>У проєкті</strong> · Перевір GET /notes і GET /notes/99 на порожній базі. Для другого маршруту використай HTTPException.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/2" disabled> Виконано · Порожня колекція</label>
</section>
<section id="task-3">
<h2>3. Хто видає id</h2>
<p>Поверни новий словник. Переданий клієнтом id не повинен замінити серверний. <a href="/news_hub/notes_tutorial/03_writing/">Розділ книги</a></p>
<pre><code class="language-python">def create(body, pk):
    return {"id": pk, **body}
&#10;data = {"id": 8, "title": "Tea"}
assert create(data, 12) == {"id": 12, "title": "Tea"}
assert data["id"] == 8
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>{"id": pk, **body}</code> на такий фрагмент</p>
<pre><code>{**body, "id": pk}</code></pre>
</details>
<p><strong>У проєкті</strong> · Розділи моделі запиту й відповіді. Перевір POST із зайвим полем id.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/3" disabled> Виконано · Хто видає id</label>
</section>
<section id="task-4">
<h2>4. Підмінна залежність</h2>
<p>Тест передає функцію, яка повертає номер редакції. Виклич її рівно один раз. <a href="/news_hub/notes_tutorial/06_dependencies/">Розділ книги</a></p>
<pre><code class="language-python">def feed(get_team):
    return {"team": 1}
&#10;calls = []
def fake():
    calls.append(7)
    return 7
&#10;assert feed(fake) == {"team": 7}
assert calls == [7]
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>{"team": 1}</code> на такий фрагмент</p>
<pre><code>{"team": get_team()}</code></pre>
</details>
<p><strong>У проєкті</strong> · Застосуй Depends і dependency_overrides у тесті. Після тесту прибери підміну.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/4" disabled> Виконано · Підмінна залежність</label>
</section>
<section id="task-5">
<h2>5. Коли зберігати</h2>
<p>Виклич add перед commit. Перевір порядок у журналі тестової сесії. <a href="/news_hub/notes_tutorial/10_orm/">Розділ книги</a></p>
<pre><code class="language-python">def save(session, note):
    session.add(note)
&#10;class Session:
    def __init__(self):
        self.log = []
    def add(self, note):
        self.log.append(note)
    def commit(self):
        self.log.append("commit")
&#10;s = Session()
save(s, "Draft")
assert s.log == ["Draft", "commit"]
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>session.add(note)</code> на такий фрагмент</p>
<pre><code>session.add(note)
    session.commit()</code></pre>
</details>
<p><strong>У проєкті</strong> · У тестовій базі збережи запис через SQLAlchemy та перечитай його з нової сесії.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/5" disabled> Виконано · Коли зберігати</label>
</section>
<section id="task-6">
<h2>6. Новий стовпець</h2>
<p>Для старих записів додай поле published=False. Не змінюй вхідний список і вже встановлені прапорці. <a href="/news_hub/notes_tutorial/11_migrations/">Розділ книги</a></p>
<pre><code class="language-python">def upgrade(rows):
    return [dict(row, published=False) for row in rows]
&#10;rows = [{"id": 1}, {"id": 2, "published": True}]
out = upgrade(rows)
assert [r["published"] for r in out] == [False, True]
assert "published" not in rows[0]
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>dict(row, published=False)</code> на такий фрагмент</p>
<pre><code>{"published": False, **row}</code></pre>
</details>
<p><strong>У проєкті</strong> · Переглянь SQL міграції Alembic. Чим значення за замовчуванням на сервері відрізняється від Python default?</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/6" disabled> Виконано · Новий стовпець</label>
</section>
<section id="task-7">
<h2>7. Мої нотатки</h2>
<p>Поверни id лише тих нотаток, які належать поточному користувачу. <a href="/news_hub/notes_tutorial/16_owner/">Розділ книги</a></p>
<pre><code class="language-python">def mine(rows, user):
    return [pk for pk, owner in rows]
&#10;rows = [(9, 4), (4, 9), (3, 4)]
assert mine(rows, 4) == [9, 3]
assert mine(rows, 1) == []
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>in rows]</code> на такий фрагмент</p>
<pre><code>in rows if owner == user]</code></pre>
</details>
<p><strong>У проєкті</strong> · Зроби запит списку від двох користувачів у TestClient. Порівняй множини id.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/7" disabled> Виконано · Мої нотатки</label>
</section>
<section id="task-8">
<h2>8. Тест контракту</h2>
<p>Код 201 потрібний, але тіло відповіді теж має містити цілий id. Відхили True. <a href="/news_hub/notes_tutorial/17_testing/">Розділ книги</a></p>
<pre><code class="language-python">def correct(code, body):
    return code == 201
&#10;assert correct(201, {"id": 7})
assert not correct(201, {})
assert not correct(201, {"id": True})
assert not correct(200, {"id": 7})
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>code == 201</code> на такий фрагмент</p>
<pre><code>code == 201 and type(body.get("id")) is int</code></pre>
</details>
<p><strong>У проєкті</strong> · Перевір відповідь POST через response.json(), а потім виконай GET за отриманим id.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/8" disabled> Виконано · Тест контракту</label>
</section>
</div>

[Скласти іспит · Чому друга сторінка порожня?](fastapi-exam.md) · [Карта знань](knowledge-map-fastapi.md)
