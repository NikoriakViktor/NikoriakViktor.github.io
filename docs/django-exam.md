---
title: "Куди зникли нотатки? · Django"
description: "Практичний іспит із книги «Django». Виправ функцію inbox у браузері, перевір крайні випадки й обери рішення для проєкту."
hide:
  - navigation
  - toc
---

# Куди зникли нотатки? · Django

**Іспит 16** · [Карта знань](knowledge-map-django.md) · [Практика](django-practice.md)

<div id="django-exam" class="nk-lab book-exam" lang="uk">
<p class="sx-history" role="status"></p>
<p>Анна відкрила список. У ньому двічі стояло «Купити чай». Максим уже потягнувся до клавіші видалення.</p>
<pre><code>id   owner_id   archived   title
 1       7        False     Tea
 2       9        False     Tea
 3       7        False     Tea
 4       7        True      Milk</code></pre>
<h2>Скільки нотаток має побачити користувач 7 після виключення архівних і чужих?</h2>
<p>Прогноз не впливає на оцінку.</p>
<p class="sx-load">Для перевірки потрібен JavaScript.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>— Якщо лишу один заголовок, я втрачу свою другу нотатку. Якщо всі три, прочитаю чужу. Як їх розрізнити? — Анна затулила стовпець title. — А якщо цієї колонки взагалі немає?</p>
<h2>Виправ код</h2>
<p>Реалізуй функцію inbox(notes, user_id) для списку словників із полями id, owner_id та archived. Залиш тільки активні записи цього власника. Поверни список цілих id від більшого до меншого. Якщо user_id дорівнює None, поверни порожній список. Вхідні дані не змінюй.</p>
<p>«Запустити» показує три проби. «Перевірити» запускає всі тести. Тут працює звичайний Python без фреймворків. Перший запуск завантажує Python з CDN.</p>
<details><summary>Підказка</summary><p>Спочатку перевір особу, потім власника й архів. Сортуй лише відібрані id.</p></details>
<div class="sx-editor lab-editor"></div>
<div class="sx-found" hidden>
<h2>Перенеси рішення у проєкт</h2>
<form class="sx-transfer">
<label>Який QuerySet відповідає правилу для авторизованого користувача?<select name="q0" required><option value="">Обери відповідь</option><option value="0">Note.objects.filter(archived=False)</option><option value="1">Note.objects.filter(owner_id=request.user.pk, archived=False).order_by("-id")</option><option value="2">Note.objects.values("title").distinct()</option></select></label>
<label>Що перевірити в Django TestCase, коли два власники мають нотатки з однаковими назвами?<select name="q1" required><option value="">Обери відповідь</option><option value="0">Точний список id для кожного власника</option><option value="1">Лише HTTP 200</option><option value="2">Тільки кількість заголовків</option></select></label>
<button type="submit" class="lab-run">Завершити іспит</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Анна повернула стовпець із назвами. Обидві нотатки про чай лишилися. Одна була для кафе, друга — для Максима.</p>
<p><a href="/knowledge-map-django/">Повернутися до карти</a></p>
</div>
</div>
</div>
</div>
