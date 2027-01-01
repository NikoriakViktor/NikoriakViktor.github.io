---
title: "Practice · Python Architecture"
description: "Eight Python exercises for Python Architecture. Fix the code, check the examples and apply each idea in your project."
hide:
  - navigation
  - toc
---

# Practice · Python Architecture

[Knowledge map](knowledge-map-architecture.md) · [Exam](architecture-exam.md)

Eight Python exercises for Python Architecture. Fix the code, check the examples and apply each idea in your project.

Predict which check will fail. Open the editor below each snippet and fix the code without changing the assertions. When you see `OK`, complete the project task and mark the exercise manually. The browser runs plain Python. Only project tasks may need a server or database.

<div class="book-exercises" lang="en">
<section id="task-1">
<h2>1. Discount policy</h2>
<p>Use the supplied rate instead of the global one. Amounts are in minor units. Round down. <a href="/python-architecture-patterns/en/foundations/clean_architecture/">Book chapter</a></p>
<pre><code class="language-python">RATE = 10
def discount(total, percent):
    return total * RATE // 100
&#10;assert discount(505, 20) == 101
assert discount(505, 0) == 0
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>* RATE</code> with the following fragment</p>
<pre><code>* percent</code></pre>
</details>
<p><strong>In your project</strong> · Move the function to the domain module and call it in a test without a database.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/1" disabled> Completed · Discount policy</label>
</section>
<section id="task-2">
<h2>2. Receipt and total</h2>
<p>Return a number from total. Leave formatting to receipt. <a href="/python-architecture-patterns/en/foundations/solid/">Book chapter</a></p>
<pre><code class="language-python">def total(items):
    return str(sum(items))
&#10;def receipt(items):
    return f"{total(items)} UAH"
&#10;assert total([3, 5]) == 8
assert receipt([3, 5]) == "8 UAH"
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>str(sum(items))</code> with the following fragment</p>
<pre><code>sum(items)</code></pre>
</details>
<p><strong>In your project</strong> · Add another receipt format and keep the total test unchanged.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/2" disabled> Completed · Receipt and total</label>
</section>
<section id="task-3">
<h2>3. Factory Method</h2>
<p>Override document creation in the subclass. Keep the shared render algorithm. <a href="/python-architecture-patterns/en/creational/factory_method/">Book chapter</a></p>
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
<details><summary>One possible fix</summary>
<p>Replace <code>    pass</code> with the following fragment</p>
<pre><code>    def create(self):
        return set()</code></pre>
</details>
<p><strong>In your project</strong> · Add a dictionary export using another subclass. Which method stayed unchanged?</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/3" disabled> Completed · Factory Method</label>
</section>
<section id="task-4">
<h2>4. Metres and kilometres</h2>
<p>The adapter receives a dictionary. Convert metres into kilometres without losing the fraction. <a href="/python-architecture-patterns/en/structural/adapter/">Book chapter</a></p>
<pre><code class="language-python">def km(payload):
    return payload["metres"] // 1000
&#10;assert km({"metres": 1250}) == 1.25
assert km({"metres": 0}) == 0
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>// 1000</code> with the following fragment</p>
<pre><code>/ 1000</code></pre>
</details>
<p><strong>In your project</strong> · Add a second provider returning kilometres directly. Keep one interface for the caller.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/4" disabled> Completed · Metres and kilometres</label>
</section>
<section id="task-5">
<h2>5. Delivery tariff</h2>
<p>Pass the distance to the chosen strategy instead of hard-coding the rate. <a href="/python-architecture-patterns/en/behavioral/strategy/">Book chapter</a></p>
<pre><code class="language-python">def fee(distance, tariff):
    return distance * 10
&#10;assert fee(3, lambda d: 10*d) == 30
assert fee(3, lambda d: 20 + 5*d) == 35
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>distance * 10</code> with the following fragment</p>
<pre><code>tariff(distance)</code></pre>
</details>
<p><strong>In your project</strong> · Add free pickup without editing fee.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/5" disabled> Completed · Delivery tariff</label>
</section>
<section id="task-6">
<h2>6. One event, two listeners</h2>
<p>Every subscriber must receive the event once. Find the early exit. <a href="/python-architecture-patterns/en/behavioral/observer/">Book chapter</a></p>
<pre><code class="language-python">def notify(receivers, event):
    for send in receivers:
        return send(event)
&#10;kitchen, courier = [], []
notify([kitchen.append, courier.append], "paid")
assert kitchen == courier == ["paid"]
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>return send(event)</code> with the following fragment</p>
<pre><code>send(event)</code></pre>
</details>
<p><strong>In your project</strong> · Add an event log as a third subscriber. Test an empty list too.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/6" disabled> Completed · One event, two listeners</label>
</section>
<section id="task-7">
<h2>7. In-memory repository</h2>
<p>Return None for a missing key. Use the get interface for both cases. <a href="/python-architecture-patterns/en/architecture/repository/">Book chapter</a></p>
<pre><code class="language-python">class Repo:
    def __init__(self, rows):
        self.rows = rows
    def find(self, pk):
        return self.rows[pk]
&#10;repo = Repo({3: "A"})
assert repo.find(3) == "A"
assert repo.find(4) is None
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>self.rows[pk]</code> with the following fragment</p>
<pre><code>self.rows.get(pk)</code></pre>
</details>
<p><strong>In your project</strong> · Write one find contract test for both the in-memory and database repositories.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/7" disabled> Completed · In-memory repository</label>
</section>
<section id="task-8">
<h2>8. Apply changes together</h2>
<p>On insufficient stock, return False and leave state intact. Use a copy of the flat dictionary. <a href="/python-architecture-patterns/en/architecture/unit_of_work/">Book chapter</a></p>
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
<details><summary>One possible fix</summary>
<p>Replace <code>draft = state</code> with the following fragment</p>
<pre><code>draft = state.copy()</code></pre>
</details>
<p><strong>In your project</strong> · Repeat with a real transaction in a test database. Verify rollback after an exception between two writes.</p>
<label><input type="checkbox" data-exercise="python-architecture-patterns/tasks/8" disabled> Completed · Apply changes together</label>
</section>
</div>

[Take the exam · The order with no stock](architecture-exam.md) · [Knowledge map](knowledge-map-architecture.md)
