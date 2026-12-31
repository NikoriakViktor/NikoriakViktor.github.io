---
title: "Two identical orders — Python OOP exam"
description: "Help Anna and Maksym find a cancellation in the wrong order history. Write an Order class and test it on café deliveries in your browser."
hide:
  - navigation
  - toc
---

# Two identical orders

**Exam 4 · Object-oriented Python** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#oop) · [Previous exam](report-exam.md)

<div id="order-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>By eight Maksym was sitting by the window. Yesterday’s receipt lay on the table. Under Anna’s “My treat this time” he had added “I’ll do the dishes.”</p>
<p>Anna had just poured the coffee when Iryna put two order slips in front of her. Numbers 41 and 42. Two syrnyky each, 140 UAH each. Customer 41 had changed their mind. Now the courier wouldn’t take order 42.</p>
<p>“Its log says cancelled too.”</p>
<p>“It can’t. I created two separate objects.”</p>
<h2>What will the courier see on the second card?</h2>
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
<p>Predict the status of order 42 and the last entry in its log. Your prediction won’t affect your score.</p>
<p class="sx-load">Enable JavaScript to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<pre><code>new ['new', 'cancelled']</code></pre>
<p>Anna checked <code>a is b</code>. It returned <code>False</code>. She changed the number on the second card to 99. The cancellation was still there.</p>
<p>“If I trust the status, the courier delivers an order the log says was cancelled. If I trust the log, someone misses breakfast. <strong>How did I change the second card’s past without touching its status?</strong>”</p>
<p>Maksym slid his notebook across the table. Anna drew a line down the middle of the page, wrote the two numbers at the top and paused.</p>
<details><summary>Ask Maksym</summary><p>“How many times did Python execute the line that creates the list? How many times did it call <code>__init__</code>?”</p>
<details><summary>Test your hunch</summary><p>“What would <code>a.history is b.history</code> compare? Where should you start a fresh page so each new order gets its own?”</p></details></details>
<h2>Give each order its own history</h2>
<p>Complete <code>Order(order_id, bill)</code> using the rules from the OOP chapter. Store the order number in <code>id</code>. Raise <code>ValueError</code> if the bill is zero or negative.</p>
<ul>
<li>Expose <code>bill</code>, <code>status</code> and <code>history</code> as read-only properties. Start with the status <code>"new"</code> and the history tuple <code>("new",)</code>.</li>
<li>Each method takes no additional arguments. Follow the table below. Each successful action adds exactly one entry to this order’s history alone.</li>
<li>Calling any of these methods in a state where it is unavailable must raise <code>ValueError</code> and leave the object unchanged. No transitions are allowed after <code>delivered</code> or <code>cancelled</code>.</li>
</ul>
<table><thead><tr><th>Method</th><th>From</th><th>To</th></tr></thead><tbody>
<tr><td>cook()</td><td>new</td><td>cooking</td></tr>
<tr><td>send()</td><td>cooking</td><td>on_the_way</td></tr>
<tr><td>deliver()</td><td>on_the_way</td><td>delivered</td></tr>
<tr><td>cancel()</td><td>new or cooking</td><td>cancelled</td></tr>
</tbody></table>
<div class="sx-editor lab-editor"></div>
<small>Run creates two orders and cancels the first. Check tests the class in every state. The first run downloads Python into your browser.</small>
<div class="sx-found" hidden>
<p>“I gave each card its own number, but the two were sharing a log.” Anna turned the page of the notebook. “They can share the rules. Each card needs to keep its own record of what happened.”</p>
<p>That’s the difference between a <strong>class attribute and an instance attribute</strong>. In the draft, <code>append</code> changed one shared list. Now the methods guard transitions and <code>history</code> gives the courier a tuple they cannot rewrite. That’s encapsulation.</p>
<h2>Two copies of the same book</h2>
<p>The library has two copies of the same title. Each creates its own log. Where do the entries end up?</p>
<pre><code>class Copy:
    def __init__(self):
        self.log = []

first = Copy()
second = Copy()
desk = second
desk.log.append("Anna")
second.log.append("Maksym")</code></pre>
<form class="sx-transfer">
<label>Entries in first.log <input name="first" type="number" min="0" required></label>
<label>Entries in second.log <input name="second" type="number" min="0" required></label>
<label>Entries in desk.log <input name="desk" type="number" min="0" required></label>
<button type="submit" class="lab-run">Check the logs</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>By the time the courier took order 42, the coffee was cold. Anna opened her diary. A fresh page held a single entry. “Saturday. Eight. Breakfast for two. No laptops.”</p>
<p>“What about my calendar?” he asked.</p>
<p>“Hand it over.” She smiled. “I know now I have to write in yours separately.”</p>
<p>Meanwhile, the dispatch team was looking for a voucher. Thousands of entries, all sorted by time. How could they find one by number?</p>
<a href="/python-fundamentals/en/06_algorithms/03_search_dispatcher/">Next · Searching the dispatch log</a> · <a href="/en/voucher-exam/">Exam · The lost voucher</a>
</div>
</div>
</div>
</div>
