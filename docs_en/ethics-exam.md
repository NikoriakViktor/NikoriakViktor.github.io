---
title: "But I removed the names — Python data ethics exam"
description: "Help Solomiia check two slides for re-identification risk and write a Python summary for a closed board meeting."
hide:
  - navigation
  - toc
---

# But I removed the names

**Exam 14 · Data ethics** · [Knowledge map](knowledge-map.md) · [Book chapter](https://nikoriak.dev/data-science-visualization/en/06_ethics/) · [Previous exam](dash-exam.md)

<div id="ethics-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>At 08:45, while Marta Petrivna checked the van’s capacity, Solomiia asked Anna for another minute. She’d found an old draft in the partners’ folder. The names, phone numbers and map were gone.</p>
<p>There are twelve requests today, one per household. There are two stops, the mill and the school, and two delivery slots, 11:00 and 15:00. Taras knows the only household due to meet the van at the mill at 15:00.</p>
<p><strong>Slide 1.</strong> Across all stops and time slots, 8 of 12 households confirmed a time.</p>
<p><strong>Slide 2.</strong> The school all day plus the mill at 11:00. Together, 8 of 11 households confirmed a time. Both slides use the same 08:45 snapshot.</p>
<h2>Can both slides go to partners without revealing that household’s status?</h2>
<p>Make a prediction. It won’t affect your score. All records are fictional.</p>
<p class="sx-load">JavaScript is required to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“I checked each slide separately,” Solomiia said. “Twelve households on the first, eleven on the second. No group of one anywhere.”</p>
<p>Taras covered the second slide.</p>
<p>“From this one I can’t tell whether she confirmed.”</p>
<p>He covered the first.</p>
<p>“I can’t tell from this one either.”</p>
<p>Then he lifted his hand. Solomiia reached for Undo Send. The email was still in Drafts.</p>
<p>“<strong>How can I cover either half of the screen and lose the answer? Where did I write anything about her if her row isn’t even there?</strong>”</p>
<p>Anna silently slid twelve slips across the desk. Solomiia put one aside and counted the confirmations again.</p>
<details><summary>Who is missing from the second slide?</summary><p>List the four stop and time combinations. Which one is missing from the second slide? How many slips does it represent?</p>
<details><summary>What do the two differences tell us?</summary><p>Subtract 11 from 12. Now subtract 8 from 8. What does each answer mean? Does either justify saying “declined”?</p>
<details><summary>Where should the export start?</summary><p>“Start with a blank page,” Anna said. “Which two counts does the board need to discuss a second van? Why would partners need today’s requests to understand transport costs?”</p></details></details></details>
<h2>Prepare a summary for the closed meeting</h2>
<p>This exercise permits one export. The function <code>export_summary(rows, audience)</code> receives a list of dictionaries. Here are two example records.</p>
<pre><code>{"id": "R01", "place": "Mill", "hour": 11, "status": "yes"}
{"id": "R05", "place": "Mill", "hour": 15, "status": "open"}</code></pre>
<ol>
<li>If <code>audience</code> differs from <code>"board"</code>, return <code>None</code> immediately, even for invalid records. Partners will receive a separate explanation of costs.</li>
<li>For the board, validate each request. The <code>id</code> must be a unique nonempty string. The only accepted values of <code>status</code> are <code>"yes"</code> and <code>"open"</code>. For missing or invalid fields, stop with <code>raise ValueError()</code>. Use no exception arguments in this exercise.</li>
<li>Return a new dictionary with just two integers. <code>confirmed</code> counts <code>yes</code> and <code>pending</code> counts <code>open</code>. Both are zero for an empty list. Leave the records unchanged and do not print anything in this function.</li>
</ol>
<p>Run checks both recipients on the twelve requests. Check adds other datasets, including one with a new driver notes column.</p>
<div class="sx-editor lab-editor"></div>
<small>Use fictional examples only. The browser checks the exercise requirements. Before a real release, review previous reports, downloads and hidden fields too.</small>
<div class="sx-found" hidden>
<p>Solomiia put the slip back with the others.</p>
<p>“The second slide leaves out one household but has just as many confirmations. So the three o’clock slot at the mill is still open. Taras knew who it was. I supplied the rest.”</p>
<p>This is <strong>disclosure by differencing</strong>. Two reports together can reveal more than either alone. Solomiia kept two counts for the board’s decision about the van. For the partners she started a fresh document about trip costs.</p>
<h2>Check another case without code</h2>
<p>At the school, four households confirmed a time over the whole day, including two in the morning. There are four afternoon requests. You know nothing else.</p>
<form class="sx-transfer">
<label>Afternoon confirmations<input name="confirmed" type="number" min="0" required></label>
<label>Can we tell which households?<select name="who" required><option value="">Choose</option><option value="known">Yes</option><option value="unknown">Not from these counts</option></select></label>
<label>How do we describe the rest?<select name="action" required><option value="">Choose</option><option value="drop">Declined</option><option value="review">Time still pending</option><option value="cancel">Delivery cancelled</option></select></label>
<button type="submit" class="lab-run">Check your conclusion</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Taras waited until Anna went over to the printer.</p>
<p>“I never got round to asking yesterday. Can I meet you after work?”</p>
<p>“Yes. Why are you whispering?”</p>
<p>“I don’t know who you’ve told about us.”</p>
<p>For a moment Solomiia forgot about the slips in her hands. She wanted to hear those last two words again. “About us.”</p>
<p>“I’ll tell Anna myself. Come at six.”</p>
<p>A message from the front lit up Anna’s phone.</p>
<p><strong>Maksym</strong> · I played your “come to the kitchen” and stood up. I really did. The guys asked where I was going.</p>
<p>Anna leaned against the warm printer. “Home,” she typed. This time she didn’t delete it.</p>
<p>Marta Petrivna came back with the keys. Solomiia put the sheet with the two counts in front of her.</p>
<p>“So how many packs will fit in the first van?”</p>
<a href="/data-science-visualization/en/07_briefing/">Next · Presenting findings. You have one minute</a> · <a href="/en/briefing-exam/">Exam · You have one minute</a>
</div>
</div>
</div>
</div>
