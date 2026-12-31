---
title: "Two charts, two truths — Seaborn and Plotly exam"
description: "Explore Simpson’s paradox with Solomiia. Build two charts in Python, compare market prices and check a budget decision for the foundation."
hide:
  - navigation
  - toc
---

# Two charts, two truths

**Exam 9 · Seaborn and Plotly** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#seaborn-plotly) · [Previous exam](matplotlib-exam.md)

<div id="seaborn-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>After Thursday’s meeting, Taras asked Solomiia to stay behind. She had already rehearsed what she would say about Saturday when he put two receipts in front of her.</p>
<p>“Same rye bread again. Half a kilo a loaf. Are you sure about the numbers?”</p>
<p>Her draft email to Marta Petrivna was one sentence long. “The average price across our visits fell from 55 to 47 UAH in a week.”</p>
<h2>Can the foundation budget less for bread if it keeps buying equal quantities at the two markets?</h2>
<p>Make a prediction. You can change your mind without losing points.</p>
<p class="sx-load">JavaScript is required to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>Each number is the price of one loaf on a separate visit. These are practice data.</p>
<pre><code>Market   Week 1      Week 2
A        40          42  42  42
B        60  60  60  62</code></pre>
<p>“Up two at A,” Solomiia said. “Up two at B as well.”</p>
<p>“Could we have lost a receipt?” Anna pulled up a chair.</p>
<p>Solomiia laid the eight receipts out in two columns. Four in each. She got 55 and 47 again. Then she slid the receipts from each market together. Both arrows pointed up.</p>
<p>“<strong>I can show you every price increase. I can show you the average falling by eight hryvnias. Where am I supposed to buy a single cheaper loaf tomorrow?</strong>”</p>
<p>Anna picked up a pen, then set it down between them. Solomiia sat in silence for a while. On the back of a receipt she drew four empty squares for each week.</p>
<details><summary>What belongs in the squares?</summary><p>“Try just the market letters,” Anna suggested. “Whose price goes into the first sum three times? How about the second?”</p>
<details><summary>What should Marta Petrivna be able to see?</summary><p>“If she could hover over a point and see how many visits it represents, would she have to take my word for it?”</p>
<details><summary>Where could a coding error hide?</summary><p>For prices of 3, 4 and 23, the mean is 10, the median is 4 and the maximum is 23. Which one does the email promise? Check <code>estimator</code> and <code>agg</code>.</p></details></details></details>
<h2>Prepare two charts for the foundation</h2>
<p>The editor supplies <code>df</code> with columns <code>week</code> (week number), <code>market</code> and <code>price</code> (UAH), plus a plotting area <code>ax</code>. Rows are shuffled. Every visit has a price. You can use <code>pd</code>, <code>sns</code> and <code>px</code>.</p>
<ol>
<li>Use <code>sns.lineplot</code> on <code>ax</code> for a single line of weekly arithmetic means. Give every visit equal weight. Keep <code>errorbar=None</code>.</li>
<li>For each market and week, calculate the mean price and visit count <code>n</code>. Return a <code>px.line</code> figure with one line per market and weeks in ascending order. Display the count using <code>hover_data=["n"]</code>.</li>
<li>Leave <code>df</code> unchanged. Run the draft, then fix it. Check tries three more tables.</li>
</ol>
<div class="sx-editor lab-editor"></div>
<small>The first run downloads about 50 MB into your browser. Tap or hover over a point on the second chart. Click a market in the legend to hide its line.</small>
<div class="sx-found" hidden>
<p>Solomiia tapped the two points on line A. One visit, then three.</p>
<p>“I thought those four receipts represented the same basket each week. We just went to the cheaper market more often. The foundation’s order still has the same split!”</p>
<p>She crossed out the recommendation to cut the budget. Anna quietly admitted she had nearly signed off on it too.</p>
<p>When the trend in every group runs counter to the overall trend, we call it <strong>Simpson’s paradox</strong>. Here the cheaper market’s share of visits grew from ¼ to ¾. For the budget, hold the purchase shares fixed.</p>
<h2>Check the decision without code</h2>
<p>The foundation buys one loaf at each market. Find the mean price per loaf in week two. Separately, suppose a fifth receipt for 112 UAH turns up. While Taras checks it, what is the median of <code>[42, 42, 42, 62, 112]</code>?</p>
<form class="sx-transfer">
<label>Equal-weight price, UAH<input name="fixed" type="number" step="any" required></label>
<label>Median, UAH<input name="median" type="number" step="any" required></label>
<label>Why did the email say 47 UAH?<select name="reason" required><option value="">Choose</option><option value="fall">Both markets cut prices</option><option value="mix">The mix of visits changed</option><option value="odd">The 112 UAH receipt</option></select></label>
<button type="submit" class="lab-run">Check your conclusion</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>“What if I bought bread at one market and always came back with two receipts?” Taras was still standing by the door.</p>
<p>“I’d ask who the second loaf was for.”</p>
<p>“Right. And I’ve spent half an hour trying to ask if I can pick you up on Saturday.”</p>
<p>Solomiia turned the receipt over and wrote her address under the eight squares. This time she reached for his hand first. He read the address, still holding her fingers.</p>
<p>That evening a voice note arrived from the front. Anna heard a coin land twice. “Once for me, once for you, just like we agreed. And now,” Maksym laughed, “now I just wanted you to hear my voice.” Anna pressed record. “I miss you.” This time she sent the first take.</p>
<p>The next morning Anna spotted two identical rows in the distribution log. Solomiia covered the Delete key with her hand.</p>
<p>“Wait. What if it’s two families?”</p>
<a href="/data-science-visualization/en/04_real_datasets/">Next · Checking real data</a> · <a href="/en/sql-exam/">Exam · Where did the food go?</a>
</div>
</div>
</div>
</div>
