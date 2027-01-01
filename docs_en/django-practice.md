---
title: "Practice · Django"
description: "Eight Python exercises for Django. Fix the code, check the examples and apply each idea in your project."
hide:
  - navigation
  - toc
---

# Practice · Django

[Knowledge map](knowledge-map-django.md) · [Exam](django-exam.md)

Eight Python exercises for Django. Fix the code, check the examples and apply each idea in your project.

Predict which check will fail. Open the editor below each snippet and fix the code without changing the assertions. When you see `OK`, complete the project task and mark the exercise manually. The browser runs plain Python. Only project tasks may need a server or database.

<div class="book-exercises" lang="en">
<section id="task-1">
<h2>1. The missing note</h2>
<p>Fix the status for a missing record. Can an existing note contain empty text? <a href="/notes_chat_app/en/01_web_foundations/http_https/">Book chapter</a></p>
<pre><code class="language-python">def status(note):
    return 200 if note else 404
&#10;assert status(None) == 404
assert status("") == 200
assert status("Tea") == 200
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>if note else</code> with the following fragment</p>
<pre><code>if note is not None else</code></pre>
</details>
<p><strong>In your project</strong> · Use the Django test client to request an existing and a missing pk. Check for 200 and 404.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/1" disabled> Completed · The missing note</label>
</section>
<section id="task-2">
<h2>2. A number in the URL</h2>
<p>Accept a nonempty string of ASCII digits only. Zero also passes the route converter. <a href="/notes_chat_app/en/02_django_core/url_routing_full/">Book chapter</a></p>
<pre><code class="language-python">def route(value):
    return value.isdigit()
&#10;assert route("07") and route("0")
assert not any(map(route, ["", "-1", "3a", "²"]))
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>value.isdigit()</code> with the following fragment</p>
<pre><code>value.isascii() and value.isdigit()</code></pre>
</details>
<p><strong>In your project</strong> · Compare with path("notes/&lt;int:pk&gt;/", ...). Why can 0 match the route yet produce a 404 in the view?</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/2" disabled> Completed · A number in the URL</label>
</section>
<section id="task-3">
<h2>3. Matching titles</h2>
<p>Two people called their notes Plan. Keep both objects in a dictionary indexed by primary key. <a href="/notes_chat_app/en/03_database_and_orm/django_models/">Book chapter</a></p>
<pre><code class="language-python">rows = [(7, "Plan", 1), (9, "Plan", 2)]
notes = {title: owner for pk, title, owner in rows}
assert notes == {7: 1, 9: 2}
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>{title: owner</code> with the following fragment</p>
<pre><code>{pk: owner</code></pre>
</details>
<p><strong>In your project</strong> · Create two notes with the same title for different authors in the ORM. Compare their primary keys.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/3" disabled> Completed · Matching titles</label>
</section>
<section id="task-4">
<h2>4. Existing rows</h2>
<p>Supply an archive flag only where missing. Running twice must preserve the result. <a href="/notes_chat_app/en/03_database_and_orm/migrations/">Book chapter</a></p>
<pre><code class="language-python">def migrate(rows):
    for row in rows:
        row["archived"] = False
&#10;rows = [{"id": 3}, {"id": 4, "archived": True}]
migrate(rows)
migrate(rows)
assert [r["archived"] for r in rows] == [False, True]
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>row["archived"] = False</code> with the following fragment</p>
<pre><code>row.setdefault("archived", False)</code></pre>
</details>
<p><strong>In your project</strong> · On a test database add a BooleanField with default=False. Inspect the migration before migrate and check existing rows.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/4" disabled> Completed · Existing rows</label>
</section>
<section id="task-5">
<h2>5. An empty title</h2>
<p>Trim outer whitespace. Return None if nothing remains. Keep spaces inside the title. <a href="/notes_chat_app/en/04_forms_and_validation/django_forms_full/">Book chapter</a></p>
<pre><code class="language-python">def clean(title):
    return title or None
&#10;assert clean("  ") is None
assert clean(" A  B ") == "A  B"
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>return title or None</code> with the following fragment</p>
<pre><code>return title.strip() or None</code></pre>
</details>
<p><strong>In your project</strong> · Check is_valid() on a ModelForm with a blank title and inspect errors for the required field.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/5" disabled> Completed · An empty title</label>
</section>
<section id="task-6">
<h2>6. Edit or delete</h2>
<p>Check the requested permission. Editing rights do not imply deletion rights. <a href="/notes_chat_app/en/07_auth_and_security/permissions_full/">Book chapter</a></p>
<pre><code class="language-python">def allowed(perms, action):
    return bool(perms)
&#10;editor = {"notes.change_note"}
assert allowed(editor, "change")
assert not allowed(editor, "delete")
assert not allowed(set(), "change")
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>bool(perms)</code> with the following fragment</p>
<pre><code>f"notes.{action}_note" in perms</code></pre>
</details>
<p><strong>In your project</strong> · Give an editors group change permission. Check both permissions with has_perm using your app label.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/6" disabled> Completed · Edit or delete</label>
</section>
<section id="task-7">
<h2>7. What stayed in the database</h2>
<p>The test accepts a 403 even when the row is gone. Check both conditions. <a href="/notes_chat_app/en/08_testing_and_quality/django_testing_full/">Book chapter</a></p>
<pre><code class="language-python">def denied_correctly(status, ids):
    return status == 403
&#10;assert denied_correctly(403, {7})
assert not denied_correctly(403, set())
assert not denied_correctly(200, {7})
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>status == 403</code> with the following fragment</p>
<pre><code>status == 403 and 7 in ids</code></pre>
</details>
<p><strong>In your project</strong> · In TestCase post as an editor without delete permission. Check the status and filter(pk=...).exists().</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/7" disabled> Completed · What stayed in the database</label>
</section>
<section id="task-8">
<h2>8. Two chat rooms</h2>
<p>Keep only members of the target room in connection order. <a href="/notes_chat_app/en/09_async_and_realtime/channels_websocket/">Book chapter</a></p>
<pre><code class="language-python">def recipients(clients, room):
    return [name for name, group in clients]
&#10;clients = [("A", 2), ("B", 3), ("C", 2)]
assert recipients(clients, 2) == ["A", "C"]
assert recipients(clients, 4) == []
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>in clients]</code> with the following fragment</p>
<pre><code>in clients if group == room]</code></pre>
</details>
<p><strong>In your project</strong> · Open two clients in one room and a third in another. Check that only the first pair sees the message.</p>
<label><input type="checkbox" data-exercise="notes_chat_app/tasks/8" disabled> Completed · Two chat rooms</label>
</section>
</div>

[Take the exam · Where did the notes go?](django-exam.md) · [Knowledge map](knowledge-map-django.md)
