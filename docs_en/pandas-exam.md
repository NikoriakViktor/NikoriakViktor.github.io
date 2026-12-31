---
title: "Solomiia’s first report — Python pandas exam"
description: "Build a report for the Bread Basket charity. Test groupby, missing values and merging tables in pandas in your browser."
hide:
  - navigation
  - toc
---

# Solomiia’s first report

**Exam 7 · Data analysis with pandas** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#pandas) · [Previous exam](async-exam.md)

<div id="pandas-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>The next morning Solomiia laid her notebook on the desk. Beside Friday’s two calls was a new page. At the top she had written “My first report”, then carefully crossed out “My”.</p>
<p>“Why cross it out?” Anna asked.</p>
<p>“You’ll be checking it, won’t you?”</p>
<p>Anna put the pen between them.</p>
<p>By noon Marta Petrivna needed to know where volunteers had checked the price of rye bread and where they still needed to call. This exercise covers three markets. All prices are in hryvnias for the same size loaf.</p>
<h2>How many markets did Taras visit?</h2>
<pre><code>markets                  visits
market                   market     price
North                    North      59
South                    North      61
Station                  South      NaN</code></pre>
<p>Each row of <code>visits</code> records one visit. Taras couldn’t get a price at South. How many markets did he visit at least once? Your prediction won’t affect your score.</p>
<p class="sx-load">Enable JavaScript to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“I’d start by dropping missing prices,” Anna said, typing <code>visits.dropna(subset=["price"])</code>.</p>
<p>Only North remained on screen. Just then Taras sent Solomiia a photo of a shuttered stall at South. One more line appeared underneath. “If you’re still at the office, I’ll stop by on my way back. Thyme tea?”</p>
<p>Solomiia typed “Yes”, set her phone face down and looked up.</p>
<p>“How do I explain to Taras why he went all the way to South? According to our report, he was never there.”</p>
<p>She restored the row and replaced the missing value with zero. Now the report showed free bread.</p>
<p>“<strong>If I drop the missing value, I lose the visit. If I put in zero, I invent a price. How do I keep what I know without making up the rest?</strong>”</p>
<p>Anna opened her mouth to answer. Then she slid the keyboard over to Solomiia.</p>
<details><summary>Ask Anna</summary><p>“Which question is about the whole row? Which is about the price cell alone? Compare <code>size</code> and <code>count</code> for South.”</p>
<details><summary>Where is Station?</summary><p>“If you start from the visit log, where will the name Station come from? Which table belongs on the left of <code>merge</code>?”</p>
<details><summary>Where does zero belong?</summary><p>“We know exactly how many visits Station had. Do we know its average price too? Which columns can you fill with <code>fillna(0)</code>?”</p></details></details></details>
<h2>Build Marta Petrivna’s table</h2>
<p>Write <code>market_report(markets, visits)</code>. Both inputs are pandas tables. Market names are unique in <code>markets</code> and can repeat in <code>visits</code>. Prices are numeric or missing. Return a new DataFrame with these columns in order.</p>
<ul>
<li><code>market</code> — every market in <code>markets</code> exactly once, in the original order. Exclude unplanned markets from the log.</li>
<li><code>n_visits</code> — all visits, including those without a price.</li>
<li><code>n_prices</code> — the number of known prices. A genuine zero counts.</li>
<li><code>mean_price</code> — the unrounded mean of known prices. Leave it missing if none are known.</li>
</ul>
<p>Both counts are zero for unvisited markets. Keep the input tables unchanged. Try <code>groupby</code>, <code>agg</code> and <code>merge</code>. The result index is ignored.</p>
<div class="sx-editor lab-editor"></div>
<small>Run shows the three-market report. Check tries other data. The first run downloads Python and pandas into your browser.</small>
<div class="sx-found" hidden>
<p>Solomiia turned the sheet towards Anna.</p>
<p>“North averaged 60 hryvnias. Taras went to South, so we should call the stallholder back. Nobody has been to Station. Now I know who needs a phone call and who needs a ride.”</p>
<p>She labelled the three columns herself. <strong>Grouping</strong> summarises each market. <code>size</code> counts rows and <code>count</code> counts recorded prices. A <strong>left join</strong> keeps even the planned markets that have yet to appear in the log.</p>
<h2>The community that didn’t answer</h2>
<p>Three communities are on the charity’s list. Each row below represents one attempted call. The number is how many extra parcels the community requested. Zero means they confirmed they needed none.</p>
<pre><code>plan = ["A", "B", "C"]
calls = [("A", 0), ("A", 6), ("B", None)]</code></pre>
<form class="sx-transfer">
<label>Mean of A’s known answers <input name="mean" type="number" required min="0" step="any"></label>
<label>Attempts to reach B <input name="attempts" type="number" required min="0"></label>
<label>Mean for C<select name="unknown" required><option value="">Choose</option><option value="zero">0</option><option value="na">No data</option><option value="drop">Remove C from the report</option></select></label>
<button type="submit" class="lab-run">Check the conclusion</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Anna handed back the pen. Solomiia wrote her name at the top of the report. Taras stood in the doorway with two mugs.</p>
<p>“I thought you were just stopping by.”</p>
<p>“Are you in a hurry?”</p>
<p>For the first time that morning, Solomiia closed her notebook.</p>
<p>Anna’s phone lit up. A message from the front.</p>
<p><strong>Maksym</strong> · Who taught whom today?</p>
<p><strong>Anna</strong> · She taught me. You should have seen her stop me.</p>
<p>Anna added “I miss you” and sent it without reading it over this time.</p>
<p>One question remained before the meeting. If they visited one market ten times and another only once, whose price does the overall mean represent?</p>
<a href="/data-science-visualization/en/01a_statistics/">Next · Who does the mean represent?</a> · <a href="/en/matplotlib-exam/">Exam · The misleading chart</a>
</div>
</div>
</div>
</div>
