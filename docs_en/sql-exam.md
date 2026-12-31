---
title: "Where did the food go? SQL and data cleaning exam"
description: "Run SQL in your browser. Help Solomiia distinguish duplicate imports from separate food distributions using DISTINCT, GROUP BY, COUNT and SUM."
hide:
  - navigation
  - toc
---

# Where did the food go?

**Exam 10 · SQL** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#real-datasets) · [Previous exam](seaborn-exam.md)

<div id="sql-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>On Friday morning Anna drew her hand back from the keyboard. Solomiia was still covering the Delete key.</p>
<p>“All right. You think it might have been two families. How do we check?”</p>
<p>The warehouse extract showed only the product and quantity.</p>
<pre><code>product  qty
rice       2
rice       2</code></pre>
<h2>How many packs of rice do these two rows account for?</h2>
<p>Go with your first instinct. Your prediction won’t affect your score.</p>
<p class="sx-load">JavaScript is required to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>The first two rows had different ticket numbers. Further down was a third row, again for two packs of rice.</p>
<pre><code>ticket  product  qty
01      rice       2
02      rice       2
01      rice       2
01      oil        1
NULL    rice       3
03      oil        2</code></pre>
<p>“I uploaded the first ticket twice,” Taras remembered. “The connection dropped. I thought the rice hadn’t gone through. I added the oil back at the warehouse.”</p>
<p>Solomiia set aside the row without an ID. The rest added up to six packs of rice. She kept only distinct pairs of product and quantity. That left two packs.</p>
<p>“Then keep one row per ticket,” Anna suggested.</p>
<p>Solomiia crossed out both later rows marked 01. She stopped. A bottle of oil was disappearing under her eraser.</p>
<p>“<strong>Keep everything and we’ve handed out extra rice. Remove identical rows and an entire distribution disappears. Trust the ticket number and we lose the oil. What exactly happened twice?</strong>”</p>
<p>Anna put the eraser aside. She and Taras waited in silence as Solomiia rearranged the tickets.</p>
<details><summary>What fits on one ticket?</summary><p>“Trace a line from 01 to the rice. Now to the oil. How many different products can share one number?”</p>
<details><summary>Which rows can DISTINCT see?</summary><p>“Cover the <code>ticket</code> column. Can you still tell the first rice distribution from the second? Uncover it again.”</p>
<details><summary>How do I read the SQL draft?</summary><p><code>WHERE</code> filters rows. <code>SELECT DISTINCT</code> keeps unique combinations of the selected fields. <code>WITH clean AS (...)</code> names that intermediate result. Then <code>GROUP BY product</code> groups the rows by product, <code>COUNT(*)</code> counts them and <code>SUM(qty)</code> adds up the quantities.</p></details></details></details>
<h2>Reconcile the log in SQLite</h2>
<p>In the practice table <code>log</code>, each distribution ticket has its own text ID, <code>ticket</code>. Each product appears once on a ticket. A repeated import copies the quantity <code>qty</code> exactly. IDs <code>0</code> and <code>00</code> are different.</p>
<ol>
<li>Run the draft. Fix the single read-only query so each confirmed item on a ticket counts once. Leave rows with a <code>NULL</code> ticket out of the totals for separate review.</li>
<li>For each product with confirmed distributions, return three columns in this order. <code>product</code> is its name, <code>tickets</code> counts distinct tickets containing it and <code>units</code> is the total quantity distributed.</li>
<li>Any row order is fine. Run shows the result for Taras’s log. Check tries six more logs.</li>
</ol>
<div class="sx-editor lab-editor"></div>
<small>SQLite runs in your browser’s memory. Each test gets a fresh practice database.</small>
<div class="sx-found" hidden>
<p>Solomiia circled 01 and rice together. Below them she drew a second loop around 01 and oil.</p>
<p>“Now I know what I’m comparing. The number finds the ticket. The product finds the line on it. The rice on 01 was imported twice. The rice on 02 stays. So does the oil.”</p>
<p>Here <code>(ticket, product)</code> is the <strong>composite key</strong> for a line item. We can confirm four packs of rice and three bottles of oil. If the same key had two different quantities, we’d need to check the original. <code>DISTINCT</code> can’t tell which version is correct.</p>
<h2>Check another warehouse without code</h2>
<pre><code>ticket  product  qty
K7      tea        3
K7      tea        3
K7      oil        1
K8      tea        3
NULL    tea        3</code></pre>
<form class="sx-transfer">
<label>Tickets with tea<input name="tickets" type="number" min="0" required></label>
<label>Confirmed packs of tea<input name="units" type="number" min="0" required></label>
<label>What will you do with the last row?<select name="pending" required><option value="">Choose</option><option value="drop">Delete as a duplicate</option><option value="add">Add it to the total</option><option value="review">Check the original</option></select></label>
<button type="submit" class="lab-run">Check your conclusion</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Taras took a receipt folded in quarters out of his pocket. Solomiia recognised the eight squares and her address.</p>
<p>“This one needs checking too. I’ve got the street and the house number. I’m missing the time to pick you up tomorrow.”</p>
<p>“Ten. And Taras… I’ve already checked twice this morning to see if you’d texted.”</p>
<p>He smiled. Her phone buzzed in her pocket. “How about now?”</p>
<p>That evening, after Maksym’s brief call from the front, Anna washed the chipped blue plate. She took a picture of it next to hers on the drying rack. “Yours is right here.” A few minutes later Maksym replied. “Get yourself in the picture next time. Even just a little.”</p>
<p>Before the weekend Marta Petrivna left them a question for Monday. “Which communities still haven’t received anything from us?” Solomiia opened the distribution log. Where would she find the names of places they’d never reached?</p>
<a href="/data-science-visualization/en/05_duckdb_data_lake/">Next · SQL and DuckDB</a> · <a href="/en/duckdb-exam/">Exam · A million rows overnight</a>
</div>
</div>
</div>
</div>
