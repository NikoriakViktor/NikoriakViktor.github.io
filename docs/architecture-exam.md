---
title: "Замовлення без товару · Архітектура Python"
description: "Практичний іспит із книги «Архітектура Python». Виправ функцію place_order у браузері, перевір крайні випадки й обери рішення для проєкту."
hide:
  - navigation
  - toc
---

# Замовлення без товару · Архітектура Python

**Іспит 18** · [Карта знань](knowledge-map-architecture.md) · [Практика](architecture-practice.md)

<div id="architecture-exam" class="nk-lab book-exam" lang="uk">
<p class="sx-history" role="status"></p>
<p>У «Хлібному кошику» Анна готує вправу для Соломії. Максим розгортає старий зошит Анни зі «Смачно». У навчальному журналі операцій каса підтвердила замовлення, а на кухні закінчилося молоко.</p>
<pre><code>add(order) → commit() → reserve(order) → ValueError</code></pre>
<h2>Скільки підтверджених замовлень має лишитися після цієї невдалої спроби, якщо спочатку не було жодного?</h2>
<p>Прогноз не впливає на оцінку.</p>
<p class="sx-load">Для перевірки потрібен JavaScript.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>— Я викличу rollback. Але кого я прошу повернути те, що вже підтвердила? — Анна посунула картку commit за останню операцію. — А якщо помилка виникне саме тут?</p>
<h2>Виправ код</h2>
<p>Напиши place_order(uow, order). Послідовно виклич uow.add(order), uow.reserve(order), uow.commit(). У разі успіху поверни True. Якщо будь-який із цих викликів підніме Exception, один раз виклич uow.rollback() і повторно підніми той самий виняток. У цій навчальній моделі збій commit відбувається до запису, rollback завжди успішний. Не змінюй order.</p>
<p>«Запустити» показує три проби. «Перевірити» запускає всі тести. Тут працює звичайний Python без фреймворків. Перший запуск завантажує Python з CDN.</p>
<details><summary>Підказка</summary><p>Які операції мають опинитися в одному try? Усередині except порожній raise повторно піднімає поточний виняток.</p></details>
<div class="sx-editor lab-editor"></div>
<div class="sx-found" hidden>
<h2>Перенеси рішення у проєкт</h2>
<form class="sx-transfer">
<label>Хто визначає межу транзакції цього сценарію?<select name="q0" required><option value="">Обери відповідь</option><option value="0">Сервіс замовлення через Unit of Work</option><option value="1">Кожен репозиторій окремо</option><option value="2">HTML-шаблон</option></select></label>
<label>Лист відправлено до commit. Що станеться з листом після rollback бази?<select name="q1" required><option value="">Обери відповідь</option><option value="0">Пошта автоматично відкличе лист</option><option value="1">База повторить відправку</option><option value="2">Лист залишиться в отримувача</option></select></label>
<button type="submit" class="lab-run">Завершити іспит</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Анна залишила в транзакції запис замовлення й резерв товару. Для повідомлення вона записала окрему подію в тій самій транзакції. Яким ключем обробник розпізнає повторну доставку події?</p>
<p><a href="/knowledge-map-architecture/">Повернутися до карти</a></p>
</div>
</div>
</div>
</div>
