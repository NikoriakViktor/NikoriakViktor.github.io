---
title: "Python basics exam — Closing the shift at Smachno"
description: "Work out revenue, fulfilled orders and the average receipt with Anna and Maksym. Check your Python loop on different shifts in the browser."
hide:
  - navigation
  - toc
---

# Closing the shift at Smachno

**Python basics exam** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#basics)

<div id="shift-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>Iryna switched off the light over the counter. Maksym had put on his coat but left his scarf on the chair next to Anna.</p>
<p>“Weren’t you in a hurry to get to the cinema?” she asked.</p>
<p>“I’m waiting for the girl who promised she’d close the till in five minutes.”</p>
<p>“Hold my tea, then. This is easy. Five entries, so I divide by five.”</p>
<h2>How many receipts would you count?</h2>
<pre><code>orders = [120, 80, None, 150, 0]</code></pre>
<p>None means cancelled. The tea cost the customer 0 because a voucher covered it. Make a prediction. It won’t affect your score.</p>
<p class="sx-load">Enable JavaScript to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“Wait. One order was cancelled. I’ll just count amounts greater than zero.”</p>
<p>Maksym handed her the tea.</p>
<p>“I got this one with a voucher. By that rule, who did I just give the cup to?”</p>
<p>Anna put the cup on the receipt. It left a damp ring.</p>
<p>“If I count every entry, I get a customer who never received anything. If I count only money, you disappear. And either way the till still holds 350 hryvnias.”</p>
<p>She looked again at the last two columns. <strong>“How can the till agree with both rules when both let me down?”</strong></p>
<p>Maksym waited. Anna reached for the keyboard but stopped short of touching it.</p>
<details><summary>Ask Maksym</summary><p>“If you could see only what left the kitchen, which entry would you skip?”</p>
<details><summary>One more question</summary><p>“Picture two shifts. One has just [None], the other just [0]. Same revenue. How many cups need washing?”</p></details></details>
<h2>Your shift</h2>
<p>The list <code>orders</code> is already provided. Leave it unchanged. Complete the loop and conditions without defining functions. The checker reads three variables. You don’t need to print them.</p>
<ul><li><code>total</code> is the shift revenue.</li><li><code>count</code> counts fulfilled orders, including those covered by vouchers.</li><li><code>average</code> is the unrounded amount per fulfilled order. If none were fulfilled, leave all three values at 0.</li></ul>
<div class="sx-editor lab-editor"></div>
<small>Run shows one shift. Check tries different lists. The first run downloads Python from the internet.</small>
<div class="sx-found" hidden>
<p>“I see where I got stuck. I wanted one number to tell me both how much they paid and whether they got their tea. Zero answers the first question. A cancellation answers the second.”</p>
<p>Anna wrote “Served” above the column. She had found a <strong>selection condition</strong>. The total and the count now refer to the same orders.</p>
<h2>Now try it on your own</h2>
<p>At the cinema Anna spotted a sign saying “Exchange invitations for tickets too.” Imagine a booking log. <code>None</code> means a cancelled seat and <code>0</code> means a guest with an invitation. What is the average payment per viewer?</p>
<pre><code>[None, 0, 90, 60, None]</code></pre>
<form class="sx-transfer">
<label>Viewers <input name="people" type="number" required min="0" step="1"></label>
<label>Average payment, UAH <input name="mean" type="number" required min="0" step="any"></label>
<button type="submit" class="lab-run">Check tickets</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Maksym held out two tickets. Anna took one and, for the first time that evening, reached for his hand.</p>
<p>“Were you really waiting for me all that time?”</p>
<p>“I picked our seats yesterday.”</p>
<p>The next morning Iryna asked for separate reports for two shifts. Anna copied yesterday’s code. Then a clarification about vouchers came in. She fixed one report and was about to send both when she spotted the old rule in the other.</p>
<p>“What if there were ten cafés?” Maksym asked.</p>
<p>“I want to write the rule once and just change the list. How do I do that?”</p>
<a href="/python-fundamentals/en/03_functions/01_functions/">Next chapter · Functions</a> · <a href="/en/delivery-exam/">Exam · Calculating delivery costs</a>
</div>
</div>
</div>
</div>
