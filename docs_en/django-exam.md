---
title: "Where did the notes go? · Django"
description: "A coding exam for Django. Fix inbox in the browser, test edge cases and choose an implementation for the project."
hide:
  - navigation
  - toc
---

# Where did the notes go? · Django

**Exam 16** · [Knowledge map](knowledge-map-django.md) · [Practice](django-practice.md)

<div id="django-exam" class="nk-lab book-exam" lang="en">
<p class="sx-history" role="status"></p>
<p>Anna opened the list. “Buy tea” appeared twice. Maksym reached for the delete key.</p>
<pre><code>id   owner_id   archived   title
 1       7        False     Tea
 2       9        False     Tea
 3       7        False     Tea
 4       7        True      Milk</code></pre>
<h2>How many notes should user 7 see after excluding archived notes and notes owned by others?</h2>
<p>Your prediction does not affect the grade.</p>
<p class="sx-load">Enable JavaScript to check your code.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>“If I keep one title, I lose my second note. If I keep all three, I read someone else’s. How can I tell them apart?” Anna covered the title column. “What if this column doesn’t exist?”</p>
<h2>Fix the code</h2>
<p>Implement inbox(notes, user_id) for a list of dictionaries with id, owner_id and archived. Return the integer IDs of this owner’s active notes in descending order. Return an empty list for user_id=None. Leave the input unchanged.</p>
<p>Run tries three cases. Check runs the full suite. This exercise uses plain Python without frameworks. The first run downloads Python from a CDN.</p>
<details><summary>Hint</summary><p>Check identity first, then ownership and archive status. Sort only the selected IDs.</p></details>
<div class="sx-editor lab-editor"></div>
<div class="sx-found" hidden>
<h2>Apply it to the project</h2>
<form class="sx-transfer">
<label>Which queryset implements the rule for an authenticated user?<select name="q0" required><option value="">Choose an answer</option><option value="0">Note.objects.filter(archived=False)</option><option value="1">Note.objects.filter(owner_id=request.user.pk, archived=False).order_by("-id")</option><option value="2">Note.objects.values("title").distinct()</option></select></label>
<label>What should a Django TestCase verify when two owners have notes with the same title?<select name="q1" required><option value="">Choose an answer</option><option value="0">Exact IDs for each owner</option><option value="1">Only HTTP 200</option><option value="2">Only the number of titles</option></select></label>
<button type="submit" class="lab-run">Finish exam</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Anna uncovered the titles. Both tea notes remained. One was for the café. The other was for Maksym.</p>
<p><a href="/en/knowledge-map-django/">Return to the map</a></p>
</div>
</div>
</div>
</div>
