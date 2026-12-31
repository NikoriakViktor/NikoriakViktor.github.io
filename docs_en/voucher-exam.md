---
title: "The lost voucher — Python algorithms and data structures exam"
description: "Find two rides worth 500 UAH with Anna and Maksym. Test sorting, binary search and a dictionary lookup in your browser."
hide:
  - navigation
  - toc
---

# The lost voucher

**Exam 5 · Algorithms and data structures** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#algorithms) · [Previous exam](order-exam.md)

<div id="voucher-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>The kitchen printer at Smachno started rattling again. Anna turned over the envelope that said “Coffee at seven?” in Maksym’s handwriting and wrote “Yes”. Before she could hand it back, Iryna called from dispatch.</p>
<p>“I lost the slip with the two rides covered by a 500 UAH voucher. I set it aside as soon as the first pair came in. Can you find the numbers?”</p>
<p>“Ride 845 is in that log,” Maksym said. “Remember the driver who found Sofiia’s blue scarf under the seat?”</p>
<p>“I’ll sort everything by number. Then I can find your ride and reconstruct the slip.”</p>
<h2>Which pair reaches 500 first?</h2>
<p>Here is the log in call order. Each entry is a <code>(ride ID, fare)</code> pair. Read left to right, one line at a time. Stop as soon as a new fare and an earlier one add up to 500.</p>
<pre><code>trips = [
    (1120, 230), (425, 150),
    (930, 270),  (612, 180),
    (845, 320),  (1035, 120),
    (700, 410),  (510, 150)
]</code></pre>
<p>Pick the IDs for Iryna. Your prediction won’t affect your score.</p>
<p class="sx-load">Enable JavaScript to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>Anna sorted the entries by ID and ran her finger down the new list.</p>
<pre><code>425   510   612   700   845   930   1035   1120
150   150   180   410   320   270    120    230</code></pre>
<p>“612 and 845. A hundred and eighty plus three hundred and twenty.”</p>
<p>“But I’d already set the slip aside before the driver with the scarf even called,” Iryna said.</p>
<p>Maksym circled the third call on the rough sheet. Anna looked back at the first. Two hundred and thirty plus two hundred and seventy. Another five hundred.</p>
<p>“I didn’t lose a single row. Every fare is still next to the right number. <strong>How could I lose the answer when I kept all the records?</strong>”</p>
<p>She started to reconstruct the call order from the IDs and stopped. Number 425 had come in after 1120.</p>
<details><summary>Ask Maksym</summary><p>“Which page tells you where to find an ID? Which tells you who called first? Do they have to be the same page?”</p>
<details><summary>How could you avoid rereading the log?</summary><p>“A fare of 270 just came in. Which earlier fare are you looking for? What should you remember about the first ride at that price?”</p>
<details><summary>What if there is only one call?</summary><p>“There’s just one ride for 250. What if you put it in the dictionary before checking for a partner?”</p></details></details></details>
<h2>Preserve the call order</h2>
<p>Complete three functions. Each input list contains pairs of integers. IDs are unique and fares are non-negative. Leave the input list unchanged in every function.</p>
<ol>
<li><code>by_id(trips)</code> returns a new list of complete records in ascending ID order. You may use <code>sorted</code>.</li>
<li><code>find_fare(ordered, trip_id)</code> receives a list already sorted by ID. Use binary search with indices to return the fare, or <code>None</code> if the ID is absent. A fare can be zero. Avoid copying or scanning the entire list.</li>
<li><code>voucher_pair(trips, target)</code> takes the original log. In one pass with a dictionary, return a tuple of two distinct ride IDs. Choose the pair whose second call came earliest. If several earlier calls qualify, choose the earliest of those. Keep the IDs in call order. Return <code>None</code> if there is no pair.</li>
</ol>
<p>Each function gets its own test data. Run shows results for Iryna’s log, ride 845 and a 500 UAH voucher.</p>
<div class="sx-editor lab-editor"></div>
<small>Check also tests empty logs, repeated fares and a large lookup. The first run downloads Python into your browser.</small>
<div class="sx-found" hidden>
<p>“Iryna, write this down. First 1120, then 930. The ride with the scarf cost 320. Ask me about any ride now. I kept the original log intact.”</p>
<p>Anna labelled the two pages. <strong>Binary search</strong> uses a copy sorted by the lookup key. For the voucher, time matters, so Anna reads the original. Her <strong>hash table</strong>, a Python dictionary, stores the first ID seen for each fare. A complement lookup takes O(1) time on average, so the whole pass takes O(n) time on average.</p>
<h2>Two boxes for one van</h2>
<p>A warehouse records boxes in arrival order. A van leaves as soon as two boxes weigh exactly 20 kg together. If two boxes weigh the same, the one that arrived first has priority. Each record is a <code>(box ID, kg)</code> pair.</p>
<pre><code>[(91, 8), (12, 8), (73, 10),
 (34, 12), (25, 10)]</code></pre>
<form class="sx-transfer">
<label>First ID <input name="first" type="number" min="1" required></label>
<label>Second ID <input name="second" type="number" min="1" required></label>
<button type="submit" class="lab-run">Check the load</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Anna found the envelope under the log. It was twenty past seven. Through the dispatch window she saw Maksym holding two paper cups.</p>
<p>“You never even saw my answer.”</p>
<p>“I saw you turn the envelope over. I decided to take a chance.”</p>
<p>She handed him the envelope and took his hand. At the first bus stop Maksym smiled.</p>
<p>“Going to miss our stop again?”</p>
<p>“Tonight I want to walk with you all the way to the end of the line.”</p>
<p>On the next shift Anna noticed that while the dispatcher waited for one kitchen to reply, all the other couriers stood idle too. What work could continue during that wait?</p>
<a href="/python-fundamentals/en/07_concurrency/06_asyncio/">Next · Coroutines and asyncio</a> · <a href="/en/async-exam/">Exam · The city that can’t wait</a>
</div>
</div>
</div>
</div>
