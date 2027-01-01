---
title: "Why is a story repeated? · FastAPI"
description: "A coding exam for FastAPI. Fix page in the browser, test edge cases and choose an implementation for the project."
hide:
  - navigation
  - toc
---

# Why is a story repeated? · FastAPI

**Exam 17** · [Knowledge map](knowledge-map-fastapi.md) · [Practice](fastapi-practice.md)

<div id="fastapi-exam" class="nk-lab book-exam" lang="en">
<p class="sx-history" role="status"></p>
<p>The News Hub editor sees five published stories but a story from page one appears again on page two. Anna notices drafts between the stories.</p>
<pre><code>id         9   8   7   6   5   4   3
published  +   –   –   +   +   +   +
offset=2   limit=2</code></pre>
<h2>Which IDs belong on page two of the published feed?</h2>
<p>Your prediction does not affect the grade.</p>
<p class="sx-load">Enable JavaScript to check your code.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“If I slice first and discard the draft, I get 6 again. It was already on page one. Which list should I count from?”</p>
<h2>Fix the code</h2>
<p>Implement page(rows, offset, limit). Input dictionaries have id and published and are already ordered newest first. Return a dictionary with total for all published stories and ids for the current page. Skip offset published stories and take up to limit more. Both parameters must be integers excluding bool, offset at least 0 and limit from 1 to 20 inclusive. Raise ValueError otherwise. Leave rows unchanged.</p>
<p>Run tries three cases. Check runs the full suite. This exercise uses plain Python without frameworks. The first run downloads Python from a CDN.</p>
<details><summary>Hint</summary><p>Which list must stay the same across both pages? Validate the parameters before filtering published stories.</p></details>
<div class="sx-editor lab-editor"></div>
<div class="sx-found" hidden>
<h2>Apply it to the project</h2>
<form class="sx-transfer">
<label>Which FastAPI declaration checks both limit bounds?<select name="q0" required><option value="">Choose an answer</option><option value="0">limit: int = 20</option><option value="1">limit: int = Query(10, ge=0)</option><option value="2">limit: int = Query(10, ge=1, le=20)</option></select></label>
<label>What should GET return for a valid offset past the last story under this contract?<select name="q1" required><option value="">Choose an answer</option><option value="0">404</option><option value="1">200, ids=[], total=5</option><option value="2">200, ids=[], total=0</option></select></label>
<button type="submit" class="lab-run">Finish exam</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Anna joined the pages. Each of the five IDs appeared once. Repeat the request in TestClient and test limit=21 for a 422 response under standard FastAPI validation.</p>
<p><a href="/en/knowledge-map-fastapi/">Return to the map</a></p>
</div>
</div>
</div>
</div>
