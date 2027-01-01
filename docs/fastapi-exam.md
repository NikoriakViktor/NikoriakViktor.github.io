---
title: "Чому новина повторюється? · FastAPI"
description: "Практичний іспит із книги «FastAPI». Виправ функцію page у браузері, перевір крайні випадки й обери рішення для проєкту."
hide:
  - navigation
  - toc
---

# Чому новина повторюється? · FastAPI

**Іспит 17** · [Карта знань](knowledge-map-fastapi.md) · [Практика](fastapi-practice.md)

<div id="fastapi-exam" class="nk-lab book-exam" lang="uk">
<p class="sx-history" role="status"></p>
<p>У News Hub редактор бачить п’ять публікацій, але на другій сторінці знову бачить новину з першої. Анна помічає, що між ними є чернетки.</p>
<pre><code>id         9   8   7   6   5   4   3
published  +   –   –   +   +   +   +
offset=2   limit=2</code></pre>
<h2>Які id має повернути друга сторінка опублікованих новин?</h2>
<p>Прогноз не впливає на оцінку.</p>
<p class="sx-load">Для перевірки потрібен JavaScript.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>— Якщо спершу відріжу два рядки і викину чернетку, знову отримаю 6. Він же був на першій сторінці. Від якого списку я рахую відступ?</p>
<h2>Виправ код</h2>
<p>Реалізуй page(rows, offset, limit). Вхідні словники мають id і published та вже впорядковані від нових до старих. Поверни словник із total для всіх опублікованих та ids для поточної сторінки. Пропусти offset опублікованих і візьми до limit наступних. Обидва параметри мають бути цілими числами без bool, offset від 0, limit від 1 до 20 включно. Для порушень виклич ValueError. Не змінюй rows.</p>
<p>«Запустити» показує три проби. «Перевірити» запускає всі тести. Тут працює звичайний Python без фреймворків. Перший запуск завантажує Python з CDN.</p>
<details><summary>Підказка</summary><p>Який список має лишитися однаковим для обох сторінок? Спершу перевір параметри, потім відбери публікації.</p></details>
<div class="sx-editor lab-editor"></div>
<div class="sx-found" hidden>
<h2>Перенеси рішення у проєкт</h2>
<form class="sx-transfer">
<label>Яке оголошення параметра FastAPI перевіряє обидві межі limit?<select name="q0" required><option value="">Обери відповідь</option><option value="0">limit: int = 20</option><option value="1">limit: int = Query(10, ge=0)</option><option value="2">limit: int = Query(10, ge=1, le=20)</option></select></label>
<label>Що поверне GET для коректного відступу за останньою новиною за цим контрактом?<select name="q1" required><option value="">Обери відповідь</option><option value="0">404</option><option value="1">200, ids=[], total=5</option><option value="2">200, ids=[], total=0</option></select></label>
<button type="submit" class="lab-run">Завершити іспит</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Анна з’єднала сторінки. Усі п’ять id з’явилися рівно по одному разу. Повтори запит у TestClient і перевір також limit=21 та відповідь 422 за стандартної валідації FastAPI.</p>
<p><a href="/knowledge-map-fastapi/">Повернутися до карти</a></p>
</div>
</div>
</div>
</div>
