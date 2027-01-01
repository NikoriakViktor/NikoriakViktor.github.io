---
title: "Практика · Архітектура Python"
description: "Вісім вправ із Python для книги «Архітектура Python». Виправ код, перевір його на прикладах і застосуй рішення у своєму проєкті."
hide:
  - navigation
  - toc
---

# Практика · Архітектура Python

[Карта знань](knowledge-map-architecture.md) · [Іспит](architecture-exam.md)

Вісім вправ із Python для книги «Архітектура Python». Виправ код, перевір його на прикладах і застосуй рішення у своєму проєкті.

Передбач, яка перевірка не пройде. Відкрий редактор під прикладом і виправ код, не змінюючи `assert`. Коли побачиш `OK`, виконай завдання у проєкті й познач вправу вручну. У браузері працює чистий Python. Сервер і база даних потрібні лише для завдань у проєкті.

<div class="book-exercises" lang="uk">
<section id="task-1">
<h2>1. Правило знижки</h2>
<p>Заміни звернення до глобальної ставки параметром. Суми задано в копійках, результат округлюй униз. <a href="/python-architecture-patterns/foundations/clean_architecture/">Розділ книги</a></p>
<pre><code class="language-python">RATE = 10
def discount(total, percent):
    return total * RATE // 100
&#10;assert discount(505, 20) == 101
assert discount(505, 0) == 0
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>* RATE</code> на такий фрагмент</p>
<pre><code>* percent</code></pre>
</details>
<p><strong>У проєкті</strong> · Перенеси функцію до доменного модуля й виклич її з тесту без бази даних.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/1" disabled> Виконано · Правило знижки</label>
</section>
<section id="task-2">
<h2>2. Чек і сума</h2>
<p>Функція total має повертати число. Форматування залиш функції receipt. <a href="/python-architecture-patterns/foundations/solid/">Розділ книги</a></p>
<pre><code class="language-python">def total(items):
    return str(sum(items))
&#10;def receipt(items):
    return f"{total(items)} UAH"
&#10;assert total([3, 5]) == 8
assert receipt([3, 5]) == "8 UAH"
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>str(sum(items))</code> на такий фрагмент</p>
<pre><code>sum(items)</code></pre>
</details>
<p><strong>У проєкті</strong> · Додай інший формат чека. Переконайся, що тест суми лишився без змін.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/2" disabled> Виконано · Чек і сума</label>
</section>
<section id="task-3">
<h2>3. Фабричний метод</h2>
<p>Перевизнач створення документа в дочірньому класі, збережи спільний алгоритм render. <a href="/python-architecture-patterns/creational/factory_method/">Розділ книги</a></p>
<pre><code class="language-python">class Export:
    def create(self):
        return list()
    def render(self):
        return self.create()
&#10;class Unique(Export):
    pass
&#10;assert Export().render() == []
assert Unique().render() == set()
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>    pass</code> на такий фрагмент</p>
<pre><code>    def create(self):
        return set()</code></pre>
</details>
<p><strong>У проєкті</strong> · Додай експорт словника через ще один підклас. Який метод не довелося змінювати?</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/3" disabled> Виконано · Фабричний метод</label>
</section>
<section id="task-4">
<h2>4. Метри й кілометри</h2>
<p>Адаптер отримує словник. Перетвори метри на кілометри без втрати дробової частини. <a href="/python-architecture-patterns/structural/adapter/">Розділ книги</a></p>
<pre><code class="language-python">def km(payload):
    return payload["metres"] // 1000
&#10;assert km({"metres": 1250}) == 1.25
assert km({"metres": 0}) == 0
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>// 1000</code> на такий фрагмент</p>
<pre><code>/ 1000</code></pre>
</details>
<p><strong>У проєкті</strong> · Додай другого постачальника, який уже повертає кілометри. Збережи один інтерфейс для клієнта.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/4" disabled> Виконано · Метри й кілометри</label>
</section>
<section id="task-5">
<h2>5. Тариф доставки</h2>
<p>Передай відстань у вибрану стратегію замість фіксованої формули. <a href="/python-architecture-patterns/behavioral/strategy/">Розділ книги</a></p>
<pre><code class="language-python">def fee(distance, tariff):
    return distance * 10
&#10;assert fee(3, lambda d: 10*d) == 30
assert fee(3, lambda d: 20 + 5*d) == 35
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>distance * 10</code> на такий фрагмент</p>
<pre><code>tariff(distance)</code></pre>
</details>
<p><strong>У проєкті</strong> · Додай самовивіз із нульовою платою без редагування fee.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/5" disabled> Виконано · Тариф доставки</label>
</section>
<section id="task-6">
<h2>6. Одна подія, двоє слухачів</h2>
<p>Кожен підписник має отримати подію один раз. Знайди передчасний вихід. <a href="/python-architecture-patterns/behavioral/observer/">Розділ книги</a></p>
<pre><code class="language-python">def notify(receivers, event):
    for send in receivers:
        return send(event)
&#10;kitchen, courier = [], []
notify([kitchen.append, courier.append], "paid")
assert kitchen == courier == ["paid"]
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>return send(event)</code> на такий фрагмент</p>
<pre><code>send(event)</code></pre>
</details>
<p><strong>У проєкті</strong> · Додай журнал подій як третього підписника. Перевір, що порожній список також працює.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/6" disabled> Виконано · Одна подія, двоє слухачів</label>
</section>
<section id="task-7">
<h2>7. Пам’ять замість бази</h2>
<p>Поверни None, якщо ключа немає. Використай інтерфейс get для обох випадків. <a href="/python-architecture-patterns/architecture/repository/">Розділ книги</a></p>
<pre><code class="language-python">class Repo:
    def __init__(self, rows):
        self.rows = rows
    def find(self, pk):
        return self.rows[pk]
&#10;repo = Repo({3: "A"})
assert repo.find(3) == "A"
assert repo.find(4) is None
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>self.rows[pk]</code> на такий фрагмент</p>
<pre><code>self.rows.get(pk)</code></pre>
</details>
<p><strong>У проєкті</strong> · Напиши один контрактний тест find для репозиторію в пам’яті та реалізації з базою.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/7" disabled> Виконано · Пам’ять замість бази</label>
</section>
<section id="task-8">
<h2>8. Зміни одним кроком</h2>
<p>Коли товару бракує, поверни False і залиш стан без змін. Використай копію плоского словника. <a href="/python-architecture-patterns/architecture/unit_of_work/">Розділ книги</a></p>
<pre><code class="language-python">def reserve(state, qty):
    draft = state
    draft["stock"] -= qty
    if draft["stock"] &lt; 0:
        return False
    state.update(draft)
    return True
&#10;s = {"stock": 2}
assert not reserve(s, 3) and s["stock"] == 2
assert reserve(s, 2) and s["stock"] == 0
print("OK")</code></pre>
<details><summary>Один зі способів виправити код</summary>
<p>Заміни <code>draft = state</code> на такий фрагмент</p>
<pre><code>draft = state.copy()</code></pre>
</details>
<p><strong>У проєкті</strong> · Повтори з реальною транзакцією в тестовій базі. Перевір rollback після винятку між двома записами.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/8" disabled> Виконано · Зміни одним кроком</label>
</section>
</div>

[Скласти іспит · Замовлення без товару](architecture-exam.md) · [Карта знань](knowledge-map-architecture.md)
