---
title: "Python functions exam — Calculating delivery costs"
description: "Help Anna and Maksym set delivery fees at Smachno. Write a Python function with a default parameter and test it in your browser."
hide:
  - navigation
  - toc
---

# Calculating delivery costs

**Exam 2 · Python functions** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#functions) · [Previous exam](shift-exam.md)

<div id="delivery-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>A cinema ticket slipped out of Anna’s notebook. On the back, Maksym had drawn two penguins sharing a scarf. She still kept it on the page where she had first written “one rule for every shift”.</p>
<p>Today Iryna wanted a delivery price she could quote over the phone and add to the bill. A 3.5 km trip came to 42 UAH.</p>
<p>“Look, Maksym. I put the calculation in a function. See that forty-two? Now the till has it too.”</p>
<h2>What will appear on screen?</h2>
<pre><code>def delivery_cost(km):
    print(30 + (km - 2) * 8)

fee = delivery_cost(3.5)
print(300 + fee)</code></pre>
<p>This draft covers one trip. Make a prediction. It won’t affect your score.</p>
<p class="sx-load">Enable JavaScript to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<pre><code>42.0
TypeError: unsupported operand type(s) for +: 'int' and 'NoneType'</code></pre>
<p>“Wait. I can see the price. Why does the error mention None?”</p>
<p>Anna inserted <code>print(fee)</code> before the last line. First came <code>42.0</code>, then <code>None</code>. She deleted the call and typed it again. Same thing.</p>
<p>“If the function calculated nothing, where did forty-two come from? And if it did calculate it, <strong>where did the number go between the closing parenthesis and the equals sign?</strong>”</p>
<p>Maksym reached for the keyboard. Anna rested her hand on his.</p>
<p>“Stay here. Just let me write it myself.”</p>
<details><summary>Ask Maksym for a hint</summary><p>“When you quote a price to a customer over the phone, who enters it on the bill?”</p>
<details><summary>One more question</summary><p>“Which word sends a number back to the place where the call was made? What does the till get if the function reaches the end without it?”</p></details></details>
<h2>One function for every trip</h2>
<p>Complete <code>delivery_cost(km, subtotal, rate=8)</code>. Return just the delivery fee as a number. The till will add it to the food subtotal. Don’t print anything.</p>
<ul>
<li><code>km</code> is the distance in kilometres. Delivery costs 30 UAH for up to and including 2 km.</li>
<li>Beyond 2 km, add <code>rate</code> UAH for each extra kilometre. Include fractional distances without rounding. The usual rate is 8 UAH/km. Iryna can pass a different rate for one call, even 0.</li>
<li><code>subtotal</code> is the food subtotal in UAH. At 600 UAH or more the entire delivery is free at any distance.</li>
</ul>
<p>All inputs are non-negative numbers. Replace <code>pass</code> with your code. Keep the parameter names.</p>
<div class="sx-editor lab-editor"></div>
<small>Run shows what the till receives for one trip. Check tests your function on different orders. The first run downloads Python from the internet.</small>
<div class="sx-found" hidden>
<p>“Now I can tell the customer ‘forty-two’ and add it to three hundred. Yesterday I’d have written the formula twice.”</p>
<p>Anna circled <code>fee</code> in her notebook. This is the <strong>return value</strong>. The call takes on that value thanks to <code>return</code>. The <code>print</code> function simply displays text on screen. The parameter <code>rate</code> has a default value that can be overridden for one call.</p>
<h2>Two photographs</h2>
<p>Maksym finally admitted why he had asked for the photo from that evening. He wanted two prints, one for each of them. The print shop calculates the price like this.</p>
<pre><code>def photo_cost(copies, price=12):
    return copies * price

small = photo_cost(2)
large = photo_cost(1, price=30)
total = small + large</code></pre>
<p>Anna added a large print for the wall at Smachno. Work out both amounts without running the code.</p>
<form class="sx-transfer">
<label>Value of small, UAH <input name="small" type="number" required min="0" step="any"></label>
<label>Value of total, UAH <input name="total" type="number" required min="0" step="any"></label>
<button type="submit" class="lab-run">Check the cost</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Anna drew the same two penguins on the back of her print. This time the scarf was a little longer.</p>
<p>“What’s that for?” Maksym asked.</p>
<p>“You keep pulling it over to your side on the walk home.”</p>
<p>He smiled and moved closer. Iryna appeared in the doorway with tomorrow’s rates.</p>
<p>“Maksym, if I close the program now, where will I find these rates in the morning?”</p>
<a href="/python-fundamentals/en/04_program/05_files_json/">Next · Files and JSON</a> · <a href="/en/report-exam/">Exam · The missing report</a>
</div>
</div>
</div>
</div>
