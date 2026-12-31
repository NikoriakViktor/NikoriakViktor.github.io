---
title: "One filter changes everything — Dash and Plotly exam"
description: "Fix a Dash callback. Keep a counter, table and Plotly map in sync and test Input and State in a dispatch dashboard."
hide:
  - navigation
  - toc
---

# One filter changes everything

**Exam 13 · Dash and Plotly** · [Knowledge map](knowledge-map.md) · [Book chapter](https://nikoriak.dev/data-science-visualization/en/dashboards/dash/) · [Previous exam](streamlit-exam.md)

<div id="dash-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>Taras’s question “What if they’re different cities?” was still on the board. Solomiia slid the laptop towards him. She’d added a map to the call list.</p>
<p>“Select the south. Marta Petrivna wants to see how it works before she hands the dashboard over to dispatch.”</p>
<pre><code>Zone S        Calls 2
Table         51, 52
Map           ●  ●</code></pre>
<h2>Is that enough to hand the dashboard over to dispatch?</h2>
<p>Make a prediction. It won’t affect your score.</p>
<p class="sx-load">JavaScript is required to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“Forty-one. Solomiia, I just got back from there yesterday. That’s up north.”</p>
<p>The second pin read 42. Solomiia selected N. The table changed. The pins stayed put. She switched back to S.</p>
<p>Just then dispatch recorded confirmation from 51. The store already said <code>True</code>. The screen still read “2”. Only after switching to N and back did the number drop to one. The remaining pin was 41.</p>
<p>“<strong>I checked that we had a pin for every row. Two and two. Now one and one. How can it be that none of those pins belongs to a community we need to call?</strong>”</p>
<p>Anna handed her two sheets of paper. On the first, Solomiia wrote down which IDs she sent to each component. On the second she noted what dispatch had done and which action had finally changed the screen.</p>
<details><summary>First sheet. Which communities?</summary><p>“Write down the first two IDs in <code>pending</code>. Now list the IDs in <code>visible</code> for S. What does slicing by length preserve?”</p>
<details><summary>Second sheet. When does the function run?</summary><p>“The zone stays S. Only <code>records.data</code> changes. Which dependency will trigger the function? <code>Input</code> reacts to a change. <code>State</code> supplies its current value when the function runs.”</p>
<details><summary>How can you check all three outputs together?</summary><p>“Put the final list in front of you. Which three values can you derive from it without going back to the original table?”</p></details></details></details>
<h2>Fix one callback</h2>
<p>Each community has one record with fields <code>id</code>, <code>zone</code>, <code>confirmed</code>, <code>lat</code> and <code>lon</code>. IDs and coordinates are fictional. Initially 41 and 42 in N and 51 and 52 in S still need calls. Community 53 in S has confirmed.</p>
<ol>
<li>Keep the three <code>Output</code> declarations in the given order. A change to either the zone or the records must trigger <code>update(zone, rows)</code> on its own.</li>
<li>For <code>All</code>, <code>N</code> or <code>S</code>, keep only unconfirmed communities in the selection. Preserve the fields, order and source data.</li>
<li>Return the count, list of dictionaries and Plotly figure. The supplied <code>make_map(rows)</code> builds a figure from IDs and coordinates. For an empty result return <code>0</code>, <code>[]</code> and <code>make_map([])</code>.</li>
</ol>
<p>Run the draft. In S, compare IDs and tick the confirmation for 51. Repeat after fixing the code.</p>
<div class="sx-editor lab-editor"></div>
<small>Your browser runs Python and displays the Plotly map. A Dash simulator replays six states of one callback. Use the supplied <code>callback</code>, <code>Output</code>, <code>Input</code> and <code>State</code> without imports, following the draft’s syntax. Check tests ten input combinations and the dependencies.</small>
<div class="sx-found" hidden>
<p>Solomiia selected S again. Taras tapped both pins in turn. 51, 52. After the call only 52 remained. He hadn’t touched the filter.</p>
<p>“I was comparing list lengths,” Solomiia said. “Now I derive all three outputs from one list. To keep it current, changes to the records have to trigger the function too.”</p>
<h2>Next shift, without code</h2>
<p>N is selected. Communities 71 and 72 in the north and 81 in the south were awaiting calls. A confirmation for 71 has just appeared in <code>records.data</code>. The zone hasn’t changed.</p>
<form class="sx-transfer">
<label>Calls<input name="count" type="number" min="0" required></label>
<label>Map IDs<select name="pin" required><option value="">Choose</option><option>71</option><option>72</option><option>72, 81</option></select></label>
<label>What updates the dashboard?<select name="event" required><option value="">Choose</option><option value="state">State records.data</option><option value="input">Input records.data</option><option value="zone">Input zone.value</option></select></label>
<button type="submit" class="lab-run">Check your conclusion</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>“Where are you going tomorrow?” Solomiia had already closed her laptop.</p>
<p>“Are you asking as a dispatcher?”</p>
<p>“As a girl who’d like to kiss you before you leave.”</p>
<p>Taras slowly put his keys on the table.</p>
<p>“Then I’m not going anywhere just yet.”</p>
<p>In the kitchen Anna replayed four seconds of audio from the front. Maksym’s spoon clinked against his metal mug. She sent back the sound of the kettle boiling. A minute later another voice note arrived.</p>
<p><strong>Maksym</strong> · Could you do that again? Say what you always used to say at the end.</p>
<p>Anna brought the phone to her lips.</p>
<p>“Maksym, come to the kitchen. It’s getting cold.”</p>
<p>In the morning Marta Petrivna asked for a slide for the board. Anna removed the names. Taras glanced at a dot by the road and named the family.</p>
<a href="/data-science-visualization/en/06_ethics/">Next · Data ethics</a> · <a href="/en/ethics-exam/">Exam · But I removed the names</a>
</div>
</div>
</div>
</div>
