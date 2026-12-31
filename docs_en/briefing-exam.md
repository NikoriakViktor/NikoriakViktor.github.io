---
title: "You have one minute — presenting findings exam"
description: "Help Solomiia explain a spending decision. Test scenarios in Python and rehearse a one-minute briefing for the board."
hide:
  - navigation
  - toc
---

# You have one minute

**Exam 15 · Presenting findings** · [Knowledge map](knowledge-map.md) · [Book chapter](https://nikoriak.dev/data-science-visualization/en/07_briefing/) · [Previous exam](ethics-exam.md)

<div id="briefing-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>“Ten packs,” Marta Petrivna replied. “We have the smaller van today.”</p>
<p>At 08:45 eight households had confirmed a time and four were still deciding. One request, one pack. Solomiia laid ten paper clips on the table. Anna took the chair’s seat opposite her.</p>
<pre><code>New confirmations      0  1  2  3  4
Total packs            8  9 10 11 12
Beyond capacity        0  0  0  1  2</code></pre>
<h2>Two of five scenarios need a second van. Does that mean a 40% chance?</h2>
<p>Make a prediction. It won’t affect your score. The contract and records are fictional.</p>
<p class="sx-load">JavaScript is required to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“This is where I run out of space. But I don’t know how often we’ll end up in this column,” Solomiia said.</p>
<p>Taras read the carrier’s offer. They could hold a second van for four packs free of charge before 09:00. They had until 10:15 to book or release it. Booking would cost 900 UAH. Without confirmation the hold would expire.</p>
<p>“Please approve the second van,” Solomiia began.</p>
<p>“Approved. Taras, book it for nine hundred.”</p>
<p>“Wait! I only meant to hold it. At nine I’ll explain…”</p>
<p>Solomiia looked at the clock and reread the first line of the offer.</p>
<p>“<strong>If I wait for the board, we lose the hold. If they agree to what I just said, we spend nine hundred. I’ve accounted for every last pack. What am I actually asking for?</strong>”</p>
<p>Anna put down her pen. Solomiia drew a vertical line down the page. On the left she wrote “before nine”, on the right “by 10:15”.</p>
<details><summary>Are the five scenarios equally likely?</summary><p>Imagine all four households are waiting for the same bus. Now imagine they decide independently. Does the capacity table change? Where would probabilities come from?</p>
<details><summary>Which action needs a signature?</summary><p>“Who can request a free hold? Who can authorise spending? Which decision can wait?”</p>
<details><summary>Whose places are we keeping?</summary><p>“Nine confirmed, two are deciding and one postponed. How many spaces are definitely needed? How many might be needed? Who bears the risk?”</p></details></details></details>
<p>At 08:54 Marta Petrivna secured a free hold. At 09:00 the board authorised up to 900 UAH if the first van could not cover everyone who might still need delivery today. Dispatch updates the list at 10:10. Marta Petrivna must notify the carrier by 10:15.</p>
<h2>Test the decision in Python</h2>
<p>Fix <code>decision(yes, unresolved, deferred, capacity)</code>. The first three arguments count confirmed, unresolved and definitely deferred requests. They must total 12. In this exercise the first van’s capacity can range from 8 to 12 inclusive. All arguments must be nonnegative integers of type <code>int</code>. Raise <code>ValueError</code> for invalid data, including booleans.</p>
<p>Return a two-item tuple. The first item is the action under the board’s policy.</p>
<ul>
<li><code>"book: confirmed"</code> when confirmed requests alone exceed capacity.</li>
<li><code>"book: reserve places"</code> when confirmed requests fit but adding unresolved ones would exceed capacity.</li>
<li><code>"release"</code> when everything fits even if all open requests are confirmed.</li>
</ul>
<p>The second item is the maximum number of packs that might not fit in the first van. For <code>(9, 2, 1, 10)</code> return <code>("book: reserve places", 1)</code>. Run the draft on three examples first.</p>
<div class="sx-editor lab-editor"></div>
<div class="sx-found" hidden>
<p>“So the program decided to spend the money?” Taras asked.</p>
<p>“I could change one condition and it would say to release the van. Who would explain to the eleventh family why there’s no room? The board made that decision. The code just applies it to the list.”</p>
<h2>Build the briefing and check the actual decision</h2>
<p>Reconstruct Solomiia’s request at 09:00. Then check the separate 10:10 update. Nine households confirmed, one is deciding and two postponed until tomorrow. The van holds ten packs.</p>
<form class="sx-transfer">
<label>What should the board approve?<select name="ask" required><option value="">Choose</option><option value="pay">Pay 900 UAH immediately</option><option value="limit">Authorise up to 900 UAH conditionally</option><option value="wait">Delay the hold until 10:10</option></select></label>
<label>Which additional confirmation after the first eight will first exceed capacity?<input name="trigger" type="number" min="1" required></label>
<label>Who contacts the carrier by 10:15?<select name="owner" required><option value="">Choose</option><option value="anna">Anna</option><option value="marta">Marta Petrivna</option><option value="taras">Taras</option></select></label>
<label>What risk does the fund take by keeping places?<select name="risk" required><option value="">Choose</option><option value="unused">The trip may prove unnecessary</option><option value="none">No risk</option><option value="odds">A 40% chance of loss</option></select></label>
<label>Decision at 10:10<select name="now" required><option value="">Choose</option><option value="book">Book the trip</option><option value="release">Release the hold</option></select></label>
<button type="submit" class="lab-run">Check briefing</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<h2>One minute before the board</h2>
<p class="sx-speech">Please authorise Marta Petrivna to spend up to 900 UAH on a second trip. At 08:45 eight households had confirmed and four were still deciding. The first van holds ten packs. At 08:54 we secured a free hold on a second van. Dispatch will check at 10:10. If we could need more than ten places including open requests, Marta Petrivna will book by 10:15. Otherwise she’ll release the hold. We risk paying for an unnecessary trip to protect places for households we haven’t reached.</p>
<p>Try it in your own words. The timer doesn’t record audio or affect your score.</p>
<div class="lab-tools"><button type="button" class="sx-rehearse">Rehearse</button><span class="sx-clock" role="timer">1:00</span></div>
<p>In the kitchen Solomiia took the mug from Taras. He’d already reheated her coffee twice.</p>
<p>“What if I’d talked for another hour?”</p>
<p>“Then I’d have had to tell you the truth. I’m not here for the coffee.”</p>
<p>She put the mug down and kissed him. The coffee stayed cold.</p>
<p>After lunch Anna reread Maksym’s message from the front about sitting opposite her so she could see him. She took a photo of the chair beside hers.</p>
<p><strong>Anna</strong> · When you come home, sit next to me this time.</p>
<p><a href="/data-science-visualization/en/reference/board_brief/">Meeting checklist</a> · <a href="/data-science-visualization/en/08_capstone/">Next · Capstone project</a></p>
</div>
</div>
</div>
</div>
