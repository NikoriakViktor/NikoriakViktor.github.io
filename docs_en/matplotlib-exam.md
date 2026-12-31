---
title: "The misleading chart — Python Matplotlib exam"
description: "Plot bread prices in Matplotlib. Help Solomiia show missing observations, label the axes and preserve genuine zeros in an interactive Python exercise."
hide:
  - navigation
  - toc
---

# The misleading chart

**Exam 8 · Matplotlib** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#matplotlib) · [Previous exam](pandas-exam.md)

<div id="matplotlib-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>One evening remained before Thursday’s board meeting. Solomiia printed a draft chart for the previous week and put it in front of Marta Petrivna. This time she left the table in her notebook.</p>
<p>“Tell me what you see. I’ll keep quiet.”</p>
<p>Marta Petrivna traced a fingernail up from Wednesday to the blue line.</p>
<h2>What price will she write down for Wednesday?</h2>
<svg class="sx-chart" role="img" aria-label="Rye bread · UAH. A line from 60 on Tuesday to 64 on Thursday crosses Wednesday without a marker." viewBox="0 0 360 184" xmlns="http://www.w3.org/2000/svg" font-size="13" fill="#102640"><text x="20" y="20" font-weight="bold">Rye bread · UAH</text><path stroke="#dce3ec" d="M34 150h310"/><text x="9" y="154">58</text><path stroke="#dce3ec" d="M34 122h310"/><text x="9" y="126">60</text><path stroke="#dce3ec" d="M34 94h310"/><text x="9" y="98">62</text><path stroke="#dce3ec" d="M34 66h310"/><text x="9" y="70">64</text><path stroke="#dce3ec" d="M34 38h310"/><text x="9" y="42">66</text><text x="50" y="174" text-anchor="middle">Mon</text><text x="120" y="174" text-anchor="middle">Tue</text><text x="190" y="174" text-anchor="middle">Wed</text><text x="260" y="174" text-anchor="middle">Thu</text><text x="330" y="174" text-anchor="middle">Fri</text><polyline points="50,150 120,122 260,66 330,80" stroke="#225bb5" stroke-width="2.5" fill="none"/><circle cx="50" cy="150" r="4" fill="#225bb5"/><circle cx="120" cy="122" r="4" fill="#225bb5"/><circle cx="260" cy="66" r="4" fill="#225bb5"/><circle cx="330" cy="80" r="4" fill="#225bb5"/></svg>
<p>Predict what someone with only this sheet of paper will read. Your prediction won’t affect your score.</p>
<p class="sx-load">Enable JavaScript to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“Sixty-two hryvnias. So we could already have warned people about the increase on Wednesday. Who reported that price?”</p>
<p>Solomiia turned the page. Taras hadn’t made it to the market on Wednesday.</p>
<pre><code>Mon  Tue  Wed   Thu  Fri
58   60   None  64   63</code></pre>
<p>“I removed the empty row before plotting,” she said. “Look, there isn’t even a dot above Wednesday.”</p>
<p>“You know where to look for the dots,” Anna said quietly. “I read sixty-two as well.”</p>
<p>Solomiia covered the line between Tuesday and Thursday with her palm. Then she lifted her hand.</p>
<p>“<strong>I checked every price. All four are right. Where did the fifth one come from?</strong>”</p>
<p>She tried putting zero in Wednesday’s cell. The line plunged.</p>
<p>“Now I’ve got a day of free bread.”</p>
<details><summary>Ask Anna</summary><p>“When you crossed Wednesday out, which two days became neighbours for <code>plot</code>?”</p>
<details><summary>Keep Wednesday’s place</summary><p>“If you pass in all five days, what happens to the line where a number is missing and you leave <code>None</code> or <code>NaN</code>?”</p>
<details><summary>Make a lone price visible</summary><p>“What if Wednesday is the only day with a price? What will Marta Petrivna see without a single line segment? Try <code>marker="o"</code>.”</p></details></details></details>
<h2>Fix the chart for the meeting</h2>
<p>The editor supplies a plotting area <code>ax</code> and two lists of equal length. The <code>days</code> list contains unique text labels in the required order. The <code>prices</code> list contains numbers, <code>None</code> or <code>NaN</code>. Run Solomiia’s flawed draft, then edit <code>draw_prices</code>.</p>
<ul>
<li>Use one <code>ax.plot</code> call with every day in its original position. Show every day on the horizontal axis, even if the price is missing.</li>
<li>Keep genuine zeros and exact amounts. Leave a gap in the line wherever observations are missing. Add markers so isolated observations remain visible.</li>
<li>Add a title, an X-axis label and a Y-axis label including <code>UAH</code> or <code>грн</code>. Use linear scales and keep every observation within the chart limits.</li>
</ul>
<p>Leave both input lists unchanged. No return value or <code>plt.show()</code> is needed. Run shows your chart. Check also tries other data.</p>
<div class="sx-editor lab-editor"></div>
<small>The first run downloads Python and Matplotlib. Your browser renders the chart locally.</small>
<div class="sx-found" hidden>
<p>Solomiia put a second sheet in front of Marta Petrivna. Again her fingernail started at Wednesday. It went up, then back to Tuesday.</p>
<p>“It was sixty on Tuesday. By Thursday it was sixty-four. We don’t know exactly when it changed. Is that right?”</p>
<p>Solomiia nodded. For the first time that evening she let go of the edge of the page.</p>
<p>Reading a value along the straight line between two points is <strong>linear interpolation</strong>. Under that assumption, 62 UAH could be reported as an estimate. For a chart of observations Solomiia left a <strong>gap in the line</strong>. Markers show where measurements exist.</p>
<h2>From the market to a rain gauge</h2>
<p>Five days of rainfall in millimetres. Wednesday has no observation. On Friday the station recorded zero.</p>
<pre><code>[2, 4, None, 8, 0]</code></pre>
<form class="sx-transfer">
<label>Visible markers <input name="points" type="number" min="0" required></label>
<label>Segments between adjacent days <input name="segments" type="number" min="0" required></label>
<label>Wednesday’s record<select name="rain" required><option value="">Choose</option><option value="six">6 mm</option><option value="na">No observation</option><option value="zero">0 mm</option></select></label>
<button type="submit" class="lab-run">Check your conclusion</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Taras was stacking empty crates in the corridor. Solomiia showed him the printout.</p>
<p>“Right here. I finally gave you a day off.”</p>
<p>“I was changing a tyre on Wednesday. But I really am free on Saturday.”</p>
<p>He put down the last crate before she could hide behind the sheet.</p>
<p>“Solomiia, would you like to have coffee with me?”</p>
<p>“Yes. This time I’ll leave the notebook at home.”</p>
<p>Anna lingered by the window. A short message from the front finally came through.</p>
<p><strong>Maksym</strong> · I never got to hear what Nadiia said. Got a minute?</p>
<p>Anna rested the phone against her cheek. Before pressing record, she typed a reply.</p>
<p><strong>Anna</strong> · I do. But I want to hear you first. Even if it’s just your laugh.</p>
<p>Two sheets remained on the desk. Tomorrow Solomiia would check whether the gap survived a smaller black-and-white printout.</p>
<a href="/data-science-visualization/en/02a_visual_checks/">Next · Checking the chart on paper</a> · <a href="/en/seaborn-exam/">Exam · Two charts, two truths</a>
</div>
</div>
</div>
</div>
