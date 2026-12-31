---
title: "Два однакові замовлення — іспит з ООП у Python"
description: "Допоможи Анні й Максиму знайти чуже скасування в історії замовлення. Напиши клас Order і перевір його на різних сценаріях роботи кафе."
hide:
  - navigation
  - toc
---

# Два однакові замовлення

**Іспит 4 · ООП у Python** · [Карта знань](knowledge-map.md) · [Практика](python-practice.md#oop) · [Попередній іспит](report-exam.md)

<div id="order-exam" class="nk-lab" lang="uk">
<p class="sx-history" role="status"></p>
<p>О восьмій Максим уже сидів біля вікна. На столі лежав учорашній чек. Під Анниним «Цього разу я пригощаю» він дописав «А я мию посуд».</p>
<p>Анна встигла налити каву, коли Ірина поклала перед нею дві картки. №41 і №42. По два сирники, по 140 гривень. Гість із замовленням №41 передумав. А кур’єр відмовлявся забирати №42.</p>
<p>— У нього в журналі теж записано «скасовано».</p>
<p>— Не може бути. Я ж створила два окремі об’єкти.</p>
<h2>Що побачить кур’єр у другій картці?</h2>
<pre><code>class Card:
    history = ["new"]

    def __init__(self, number):
        self.number = number
        self.status = "new"

    def cancel(self):
        self.status = "cancelled"
        self.history.append(self.status)

a = Card(41)
b = Card(42)
a.cancel()
print(b.status, b.history)</code></pre>
<p>Спрогнозуй стан №42 і останній запис у його журналі. За прогноз балів не знімають.</p>
<p class="sx-load">Для перевірки потрібен JavaScript.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<pre><code>new ['new', 'cancelled']</code></pre>
<p>Анна перевірила <code>a is b</code>. Отримала <code>False</code>. Тоді змінила номер другої картки на 99. Запис про скасування залишився.</p>
<p>— Якщо я повірю стану, кур’єр повезе замовлення, яке журнал називає скасованим. Повірю журналу — залишу людину без сніданку. <strong>Як я примудрилася змінити минуле другої картки, навіть не торкнувшись її стану?</strong></p>
<p>Максим посунув їй свій блокнот. Анна провела посередині сторінки риску, написала вгорі два номери й зупинилася.</p>
<details><summary>Запитати Максима</summary><p>— Скільки разів Python виконав рядок зі списком? А скільки разів викликав <code>__init__</code>?</p>
<details><summary>Перевірити здогад</summary><p>— Що порівняє <code>a.history is b.history</code>? Де має з’явитися чиста сторінка журналу, щоб кожне нове замовлення отримало свою?</p></details></details>
<h2>Поверни кожному замовленню його історію</h2>
<p>Допиши клас <code>Order(order_id, bill)</code> за правилами з розділу про ООП. Збережи номер у <code>id</code>. Якщо сума не більша за нуль, виклич <code>ValueError</code>.</p>
<ul>
<li>Властивості <code>bill</code>, <code>status</code> і <code>history</code> доступні лише для читання. Спочатку стан — <code>"new"</code>, історія — кортеж <code>("new",)</code>.</li>
<li>Методи без додаткових аргументів змінюють стан за таблицею. Кожна успішна дія додає один запис в історію тільки цього замовлення.</li>
<li>Будь-яка інша дія з таблиці в поточному стані має викликати <code>ValueError</code> і залишити об’єкт без змін. Після <code>delivered</code> або <code>cancelled</code> подальших переходів немає.</li>
</ul>
<table><thead><tr><th>Метод</th><th>Зі стану</th><th>У стан</th></tr></thead><tbody>
<tr><td>cook()</td><td>new</td><td>cooking</td></tr>
<tr><td>send()</td><td>cooking</td><td>on_the_way</td></tr>
<tr><td>deliver()</td><td>on_the_way</td><td>delivered</td></tr>
<tr><td>cancel()</td><td>new або cooking</td><td>cancelled</td></tr>
</tbody></table>
<div class="sx-editor lab-editor"></div>
<small>«Запустити» створить два замовлення та скасує перше. «Перевірити» випробує клас у всіх станах. Перший запуск завантажить Python у браузер.</small>
<div class="sx-found" hidden>
<p>— Я дала кожній картці свій номер, а журнал у них був один на двох, — Анна перегорнула сторінку блокнота. — Правила можна залишити спільними. Записи про те, що сталося, кожна картка має вести сама.</p>
<p>Це різниця між <strong>атрибутом класу й атрибутом екземпляра</strong>. У чернетці <code>append</code> змінював один спільний список. Тепер методи захищають переходи, а властивість <code>history</code> дає кур’єрові кортеж, який він не може переписати. Так працює інкапсуляція.</p>
<h2>Два примірники однієї книжки</h2>
<p>У бібліотеці є два примірники з однаковою назвою. Кожен створює власний журнал. Кому належить запис після цих дій?</p>
<pre><code>class Copy:
    def __init__(self):
        self.log = []

first = Copy()
second = Copy()
desk = second
desk.log.append("Anna")
second.log.append("Maksym")</code></pre>
<form class="sx-transfer">
<label>Записів у first.log <input name="first" type="number" min="0" required></label>
<label>Записів у second.log <input name="second" type="number" min="0" required></label>
<label>Записів у desk.log <input name="desk" type="number" min="0" required></label>
<button type="submit" class="lab-run">Перевірити журнали</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Коли кур’єр забрав №42, кава вже вистигла. Анна розгорнула свій щоденник. На чистій сторінці стояв один запис. «Субота. Восьма. Сніданок удвох. Без ноутбука».</p>
<p>— А в мій календар хто запише? — запитав він.</p>
<p>— Дай сюди, — усміхнулася вона. — Тепер я знаю, що у твій треба окремо.</p>
<p>У диспетчерській тим часом шукали ваучер. Записів уже кілька тисяч, і всі впорядковані за часом. Як знайти потрібний за номером?</p>
<a href="/python-fundamentals/06_algorithms/03_search_dispatcher/">Далі · Пошук у диспетчерській</a> · <a href="/voucher-exam/">Іспит · Загублений ваучер</a>
</div>
</div>
</div>
</div>
