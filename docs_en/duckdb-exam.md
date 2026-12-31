---
title: "A million rows overnight — DuckDB SQL exam"
description: "Find communities without confirmed deliveries. Test a DuckDB query on a million rows and explore ANTI JOIN, NOT EXISTS and the NULL trap."
hide:
  - navigation
  - toc
---

# A million rows overnight

**Exam 11 · DuckDB** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#duckdb) · [Previous exam](sql-exam.md)

<div id="duckdb-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>On Monday evening Solomiia opened Marta Petrivna’s second email. “We assign vehicles at eight tomorrow. Who should we call first? Check week twelve.”</p>
<p>The network’s annual log contained a million rows. Taras had pulled out a small example for her. One sheet listed four registered community IDs. The delivery log showed three entries.</p>
<pre><code>communities.id
1   2   3   4

community_id  week_no  status
1             12       delivered
2             12       planned
3             11       delivered</code></pre>
<h2>How many registered communities have no confirmed delivery in week 12?</h2>
<p>Make a prediction. It won’t affect your score.</p>
<p class="sx-load">JavaScript is required to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>Solomiia selected week twelve and removed every row marked <code>delivered</code>. Only ID 2 remained.</p>
<p>“What about the third one?” Taras asked.</p>
<p>“You went there a week earlier. I should add it.”</p>
<p>“I was going to ask about the fourth one, actually. They lost reception again yesterday.”</p>
<p>Solomiia erased the week condition. Then the status condition. The fourth community still didn’t appear. She reopened the entire file. The counter read exactly one million.</p>
<p>“<strong>I’ve removed every filter. I can see every row. How am I supposed to select the one that isn’t there?</strong>”</p>
<p>Anna reached for the laptop. Solomiia gently held the lid still.</p>
<p>“Wait. Pass me the other sheet.”</p>
<details><summary>Which sheet should you start with?</summary><p>“Imagine we lost the entire log overnight. Which numbers could you still call in the morning?”</p>
<details><summary>When can you cross a community off?</summary><p>“One ID has both a plan and a confirmation. Does the plan undo the delivery? Describe the one row that would be enough to cross that ID off.”</p>
<details><summary>How can DuckDB express this?</summary><p><code>ANTI JOIN</code> keeps rows on the left that have no match on the right. Test the ID, week and status together in <code>ON</code>. Another option is <code>NOT EXISTS</code> with a subquery for the current community. What happens to <code>NOT IN</code> if the list includes <code>NULL</code>?</p></details></details></details>
<h2>Build the call list</h2>
<p>Each community in <code>communities(id)</code> has a unique integer ID. There can be several records per community in <code>deliveries(community_id, week_no, status)</code>. An unknown ID is <code>NULL</code>. Some IDs are outside the register.</p>
<ol>
<li>Run the draft and compare the result with both sheets. Fix it using a single <code>SELECT</code> query, optionally with <code>WITH</code>.</li>
<li>Return one column named <code>id</code>. Include each registered community exactly once if it has no record with both <code>week_no = 12</code> and <code>status = 'delivered'</code>. Any row order is fine.</li>
<li>Run uses Taras’s example. Check adds six more logs. For the last one DuckDB generates a million practice rows for a thousand communities in your browser.</li>
</ol>
<div class="sx-editor lab-editor"></div>
<small>The first run downloads Python and DuckDB. The data are synthetic. Speed doesn’t affect your score within the 15-second execution limit.</small>
<div class="sx-found" hidden>
<p>Solomiia wrote down 2, 3 and 4. Beside 2 she noted the plan. Beside 3 she wrote last week’s date. Beside 4 she left room for an answer over the phone.</p>
<p>“I started with everyone we promised to help. I only crossed people off if we had confirmation for this week. Now look at what I called the file.”</p>
<p>Anna read it aloud. “Who to call.” Half an hour earlier it had said “Didn’t receive aid.”</p>
<p>This operation is an <strong>anti join</strong>. It finds missing matches. Establishing whether a vehicle actually failed to arrive takes independent confirmation.</p>
<h2>Another shift, another log</h2>
<p>The warehouse register lists IDs 21, 22 and 23. Check week 12 again.</p>
<pre><code>community_id  week_no  status
21            12       cancelled
22            12       planned
22            12       delivered
NULL          12       delivered
23            13       delivered</code></pre>
<form class="sx-transfer">
<label>How many need follow-up?<input name="count" type="number" min="0" required></label>
<label>Which IDs?<select name="ids" required><option value="">Choose</option><option value="a">21</option><option value="ac">21, 23</option><option value="all">21, 22, 23</option><option value="none">None</option></select></label>
<label>What should dispatch do?<select name="claim" required><option value="">Choose</option><option value="send">Resend immediately</option><option value="verify">Verify receipt</option><option value="done">Mark everyone covered</option></select></label>
<button type="submit" class="lab-run">Check your conclusion</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>At 10:14 pm Solomiia closed her laptop. Taras already had his jacket on.</p>
<p>“You left your scarf in my car on Saturday.”</p>
<p>“I know. You could have dropped it off on Sunday.”</p>
<p>“I could have,” he laughed. “And you could have reminded me.”</p>
<p>They walked down to the car. The scarf lay on the passenger seat. Solomiia picked it up, shut the door and held out her hand.</p>
<p>“Walk me home?”</p>
<p>Anna reread Maksym’s message from the front. “Remember the first time I didn’t open yours?” She’d spent that whole day thinking he’d forgotten about her report.</p>
<p><strong>Anna</strong> · How many times did you want to open it?</p>
<p><strong>Maksym</strong> · Three. I wanted to call you about twenty times.</p>
<p><strong>Anna</strong> · You could have called without a report. You still can.</p>
<p>The phone rang while her finger was still hovering over the screen.</p>
<p>In the morning the fourth community confirmed receipt. Solomiia entered the time of the call. Marta Petrivna glanced at yesterday’s printout. “How could we give dispatch a list that updates after every call?”</p>
<a href="/data-science-visualization/en/intro_duckdb/">Chapter review · DuckDB and the data lake</a> · <a href="/en/streamlit-exam/">Exam · A dashboard for Marta Petrivna</a>
</div>
</div>
</div>
</div>
