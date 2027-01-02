---
title: "The order with no stock · Python Architecture"
description: "A coding exam for Python Architecture. Fix place_order in the browser, test edge cases and choose an implementation for the project."
hide:
  - navigation
  - toc
---

# The order with no stock · Python Architecture

**Exam 18** · [Knowledge map](knowledge-map-architecture.md) · [Practice](architecture-practice.md)

<div id="architecture-exam" class="nk-lab book-exam" lang="en">
<p class="sx-history" role="status"></p>
<p>At Bread Basket, Anna is preparing an exercise for Solomiia. Maksym opens a sample log from Anna’s old Smachno notebook. The till confirmed an order, but the kitchen was out of milk.</p>
<pre><code>add(order) → commit() → reserve(order) → ValueError</code></pre>
<h2>How many committed orders should remain after this failed attempt if there were none to start with?</h2>
<p>Your prediction does not affect the grade.</p>
<p class="sx-load">Enable JavaScript to check your code.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“I’ll call rollback. But how do I undo something I already committed?” Anna moved the commit card past the last operation. “What if this step itself fails?”</p>
<h2>Fix the code</h2>
<p>Write place_order(uow, order). Call uow.add(order), uow.reserve(order), then uow.commit(). Return True on success. If any call raises an Exception, call uow.rollback() exactly once and re-raise the same exception. In this simulation commit fails before persistence and rollback always succeeds. Leave order unchanged.</p>
<p>Run tries three cases. Check runs the full suite. This exercise uses plain Python without frameworks. The first run downloads Python from a CDN.</p>
<details><summary>Hint</summary><p>Which operations belong inside a single try? A bare raise inside except re-raises the current exception.</p></details>
<div class="sx-editor lab-editor"></div>
<div class="sx-found" hidden>
<h2>Apply it to the project</h2>
<form class="sx-transfer">
<label>Who controls the transaction boundary for this use case?<select name="q0" required><option value="">Choose an answer</option><option value="0">The order service via a Unit of Work</option><option value="1">Each repository independently</option><option value="2">The HTML template</option></select></label>
<label>An email went out before commit. What happens to it on database rollback?<select name="q1" required><option value="">Choose an answer</option><option value="0">The mail service retracts it</option><option value="1">The database sends it again</option><option value="2">The recipient keeps the email</option></select></label>
<button type="submit" class="lab-run">Finish exam</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Anna kept the order and stock reservation together and saved an outgoing event within the same transaction. What key could a consumer use to recognise a duplicate delivery?</p>
<p><a href="/en/knowledge-map-architecture/">Return to the map</a></p>
</div>
</div>
</div>
</div>
