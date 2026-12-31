---
title: "A dashboard for Marta Petrivna — Streamlit exam"
description: "Fix the filter, metric and empty state of a Streamlit dashboard. Test your Python code in nine scenarios with Solomiia."
hide:
  - navigation
  - toc
---

# A dashboard for Marta Petrivna

**Exam 12 · Streamlit** · [Knowledge map](knowledge-map.md) · [Book chapter](https://nikoriak.dev/data-science-visualization/en/dashboards/streamlit/) · [Previous exam](duckdb-exam.md)

<div id="streamlit-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>Minutes after Marta Petrivna found the oil on the price chart by herself, the phone rang in the kitchen. This time she had opened the dispatch dashboard she’d requested after the delivery checks.</p>
<p>“Solomiia, should I print the list or copy down the number at the top?”</p>
<p>Each community without confirmation needs one call. The northern dispatcher selected N.</p>
<pre><code>id   zone   confirmed
21    N       False
22    S       False
23    S       False
24    N       True</code></pre>
<h2>How many calls should the counter show for N?</h2>
<p>Make a prediction. It won’t affect your score.</p>
<p class="sx-load">JavaScript is required to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>A large three sat above a single row. While Solomiia looked for the error, community 21 confirmed receipt. Marta Petrivna refreshed the page.</p>
<p>“Now it says two. Who do I call? There’s nobody here.”</p>
<p>“Could it be the number from the previous run?” Anna suggested.</p>
<p>“It just changed from three to two. I watched it happen.”</p>
<p>Solomiia checked both southern numbers. Two. There really was nobody left in the north. She pushed her cup aside.</p>
<p>“<strong>I can prove that two is right. I can prove the list should be empty. How did I turn two correct answers into one misleading instruction?</strong>”</p>
<p>Anna turned over a napkin. Solomiia wrote down two questions. The first ended with “across the foundation”, the second with “in my zone”.</p>
<details><summary>What should change with the zone?</summary><p>“Switch from N to S without changing the data. What else should change with the table?”</p>
<details><summary>What runs again?</summary><p>In this app Streamlit reruns the script from top to bottom when the selection changes. Trace <code>pending</code> and <code>visible</code> during one run.</p>
<details><summary>What if the list is empty?</summary><p>“How can dispatch tell that one zone is done while another is still calling? Try <code>if visible:</code> and <code>st.info(...)</code>.”</p></details></details></details>
<h2>Fix the dashboard</h2>
<p>The function <code>dashboard(st, rows)</code> receives a list of dictionaries with fields <code>id</code>, <code>zone</code> and <code>confirmed</code>. Each community appears once. The list already includes the latest responses at run time.</p>
<ol>
<li>Keep one labelled <code>st.selectbox</code> with options <code>["All", "N", "S"]</code>. All covers both zones.</li>
<li>Show one labelled <code>st.metric</code> with the integer call count for the current selection, including zero.</li>
<li>Pass the list of unconfirmed communities in the selected zone to <code>st.dataframe</code>. Preserve all fields and the original order. For an empty list replace the table with an <code>st.info</code> message explaining that no calls remain in the selection. Leave <code>rows</code> unchanged.</li>
</ol>
<p>Press Run. Change the zone and tick the confirmation for community 21. Fix the code and press Check.</p>
<div class="sx-editor lab-editor"></div>
<small>Python runs in the browser. The simulator supplies <code>st</code> in place of a Streamlit import and previews six runs. It supports only the four calls above with the specified arguments. Check adds three scenarios and checks for a nonempty message without grading its wording.</small>
<div class="sx-found" hidden>
<p>“North, zero. South, two. All, two,” Marta Petrivna read aloud. “I’ll print the southern list.”</p>
<p>“Now I count the exact rows I show,” Solomiia said. “If Marta Petrivna needed the overall count as well, I’d give it its own label.”</p>
<h2>Check another shift without code</h2>
<p>At the start of the shift, 31 in the north and 32 in the south had yet to respond. Community 33 in the south had already confirmed. Now 32 has confirmed as well. Dispatch refreshed the data.</p>
<form class="sx-transfer">
<label>Calls in S<input name="south" type="number" min="0" required></label>
<label>Calls in All<input name="allzones" type="number" min="0" required></label>
<label>What next?<select name="nextStep" required><option value="">Choose</option><option value="done">End the entire shift</option><option value="north">Call 31</option><option value="south">Call 32 again</option></select></label>
<button type="submit" class="lab-run">Check your conclusion</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Taras sent a picture of a table by the window. Long strips of sunlight crossed two empty saucers.</p>
<p>“You wanted daylight. I checked. How long should I wait?”</p>
<p>Solomiia was typing “five more minutes” when she spotted him through the café window across the street. She erased her reply and waved. Taras pulled out her chair before she’d even crossed the road.</p>
<p>Anna stayed in the kitchen. A voice note came through from Maksym at the front. “Got a minute for coffee?” She called him and set the phone beside her cup.</p>
<p>“Now let me see you,” he said. “I know that cup from every angle by now.”</p>
<p>Anna turned on the camera. She smiled first.</p>
<p>After lunch the dispatcher asked for a map. “Could I select the zone once and have the count, table and points all change together?”</p>
<a href="/data-science-visualization/en/dashboards/dash/">Next · Dash and Plotly</a> · <a href="/en/dash-exam/">Exam · One filter changes everything</a>
</div>
</div>
</div>
</div>
