---
title: "Карта знань · Архітектура та патерни Python"
description: "Простеж шлях замовлення через шари застосунку. Розбери принципи SOLID, патерни проєктування, репозиторії й транзакції."
hide:
  - navigation
  - toc
---

# Карта знань · Архітектура та патерни Python

Простеж шлях замовлення через шари застосунку. Розбери принципи SOLID, патерни проєктування, репозиторії й транзакції.

[← Усі карти](knowledge-map.md) · <a href="/python-architecture-patterns/">Відкрити книгу</a>

<div id="knowledge-map" data-exercises="true" lang="uk">
<div class="km-summary" hidden><strong role="status"></strong><progress aria-label="Карта знань"></progress><a class="km-next"></a><small></small></div>
<p><a href="/architecture-practice/">Усі вправи</a> · <a href="/architecture-exam/">До іспиту</a></p>
<h2>Читання та практика</h2>
<section class="km-stage" id="architecture-1" data-practice="inline">
<h3><span>01</span> Чиста архітектура</h3>
<p>Як перевірити правило знижки без вебсервера й бази даних?</p>
<a class="km-read" href="/python-architecture-patterns/foundations/clean_architecture/">Читати · Чиста архітектура</a>
<details><summary>Практика <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/1"><a href="/architecture-practice/#task-1">Правило знижки</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-2" data-practice="inline">
<h3><span>02</span> Принципи SOLID</h3>
<p>Змінили формат чека, а зламали розрахунок суми. Де розділити відповідальність?</p>
<a class="km-read" href="/python-architecture-patterns/foundations/solid/">Читати · Принципи SOLID</a>
<details><summary>Практика <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/2"><a href="/architecture-practice/#task-2">Чек і сума</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-3" data-practice="inline">
<h3><span>03</span> Фабричний метод</h3>
<p>Як додати ще один тип документа, коли послідовність його обробки лишається тією самою?</p>
<a class="km-read" href="/python-architecture-patterns/creational/factory_method/">Читати · Фабричний метод</a>
<details><summary>Практика <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/3"><a href="/architecture-practice/#task-3">Фабричний метод</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-4" data-practice="inline">
<h3><span>04</span> Адаптер</h3>
<p>Служба доставки повертає відстань у метрах. Де перевести її в кілометри для нашого коду?</p>
<a class="km-read" href="/python-architecture-patterns/structural/adapter/">Читати · Адаптер</a>
<details><summary>Практика <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/4"><a href="/architecture-practice/#task-4">Метри й кілометри</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-5" data-practice="inline">
<h3><span>05</span> Стратегія</h3>
<p>Вартість доставки залежить від тарифу. Як замінювати формулу без змін у замовленні?</p>
<a class="km-read" href="/python-architecture-patterns/behavioral/strategy/">Читати · Стратегія</a>
<details><summary>Практика <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/5"><a href="/architecture-practice/#task-5">Тариф доставки</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-6" data-practice="inline">
<h3><span>06</span> Спостерігач</h3>
<p>Про оплату мають дізнатися кухня й кур’єр. Як додати ще одного отримувача повідомлень?</p>
<a class="km-read" href="/python-architecture-patterns/behavioral/observer/">Читати · Спостерігач</a>
<details><summary>Практика <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/6"><a href="/architecture-practice/#task-6">Одна подія, двоє слухачів</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-7" data-practice="inline">
<h3><span>07</span> Репозиторій</h3>
<p>Як виконати той самий сценарій з даними в пам’яті під час тесту й у базі на сервері?</p>
<a class="km-read" href="/python-architecture-patterns/architecture/repository/">Читати · Репозиторій</a>
<details><summary>Практика <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/7"><a href="/architecture-practice/#task-7">Пам’ять замість бази</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-8" data-practice="inline">
<h3><span>08</span> Одиниця роботи</h3>
<p>Замовлення записано, але списання товару не вдалося. Як скасувати обидві зміни разом?</p>
<a class="km-read" href="/python-architecture-patterns/architecture/unit_of_work/">Читати · Одиниця роботи</a>
<details><summary>Практика <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/8"><a href="/architecture-practice/#task-8">Зміни одним кроком</a></li></ul></details>
<a class="km-exam" data-exam="architecture" href="/architecture-exam/">Іспит · Замовлення без товару</a>
</section>
</div>
