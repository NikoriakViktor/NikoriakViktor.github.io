---
title: "Practice · FastAPI"
description: "Eight Python exercises for FastAPI. Fix the code, check the examples and apply each idea in your project."
hide:
  - navigation
  - toc
---

# Practice · FastAPI

[Knowledge map](knowledge-map-fastapi.md) · [Exam](fastapi-exam.md)

Eight Python exercises for FastAPI. Fix the code, check the examples and apply each idea in your project.

Predict which check will fail. Open the editor below each snippet and fix the code without changing the assertions. When you see `OK`, complete the project task and mark the exercise manually. The browser runs plain Python. Only project tasks may need a server or database.

<div class="book-exercises" lang="en">
<section id="task-1">
<h2>1. Service response</h2>
<p>The client expects a dictionary with a status field. Fix the response type. <a href="/news_hub/en/notes_tutorial/01_first_api/">Book chapter</a></p>
<pre><code class="language-python">def health():
    return "ok"
&#10;assert health() == {"status": "ok"}
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>return "ok"</code> with the following fragment</p>
<pre><code>return {"status": "ok"}</code></pre>
</details>
<p><strong>In your project</strong> · Expose GET /health and compare the JSON using TestClient.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/1" disabled> Completed · Service response</label>
</section>
<section id="task-2">
<h2>2. Empty collection</h2>
<p>Distinguish a collection request without an ID from a lookup of ID 0. <a href="/news_hub/en/notes_tutorial/02_reading/">Book chapter</a></p>
<pre><code class="language-python">def lookup(notes, pk=None):
    if not pk:
        return 200, list(notes.values())
    return (200, notes[pk]) if pk in notes else (404, None)
&#10;assert lookup({}) == (200, [])
assert lookup({}, 0) == (404, None)
assert lookup({0: "A"}, 0) == (200, "A")
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>if not pk:</code> with the following fragment</p>
<pre><code>if pk is None:</code></pre>
</details>
<p><strong>In your project</strong> · Test GET /notes and GET /notes/99 on an empty database. Use HTTPException for the second route.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/2" disabled> Completed · Empty collection</label>
</section>
<section id="task-3">
<h2>3. Who assigns the ID</h2>
<p>Return a new dictionary. The client must not override the server-assigned ID. <a href="/news_hub/en/notes_tutorial/03_writing/">Book chapter</a></p>
<pre><code class="language-python">def create(body, pk):
    return {"id": pk, **body}
&#10;data = {"id": 8, "title": "Tea"}
assert create(data, 12) == {"id": 12, "title": "Tea"}
assert data["id"] == 8
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>{"id": pk, **body}</code> with the following fragment</p>
<pre><code>{**body, "id": pk}</code></pre>
</details>
<p><strong>In your project</strong> · Separate request and response models. Test POST with an extra id field.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/3" disabled> Completed · Who assigns the ID</label>
</section>
<section id="task-4">
<h2>4. Inject a dependency</h2>
<p>The test supplies a function that returns the newsroom ID. Call it exactly once. <a href="/news_hub/en/notes_tutorial/06_dependencies/">Book chapter</a></p>
<pre><code class="language-python">def feed(get_team):
    return {"team": 1}
&#10;calls = []
def fake():
    calls.append(7)
    return 7
&#10;assert feed(fake) == {"team": 7}
assert calls == [7]
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>{"team": 1}</code> with the following fragment</p>
<pre><code>{"team": get_team()}</code></pre>
</details>
<p><strong>In your project</strong> · Use Depends and dependency_overrides in a test. Remove the override afterwards.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/4" disabled> Completed · Inject a dependency</label>
</section>
<section id="task-5">
<h2>5. When to save</h2>
<p>Call add before commit. Inspect the fake session log. <a href="/news_hub/en/notes_tutorial/10_orm/">Book chapter</a></p>
<pre><code class="language-python">def save(session, note):
    session.add(note)
&#10;class Session:
    def __init__(self):
        self.log = []
    def add(self, note):
        self.log.append(note)
    def commit(self):
        self.log.append("commit")
&#10;s = Session()
save(s, "Draft")
assert s.log == ["Draft", "commit"]
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>session.add(note)</code> with the following fragment</p>
<pre><code>session.add(note)
    session.commit()</code></pre>
</details>
<p><strong>In your project</strong> · Save a row through SQLAlchemy in a test database and read it from a new session.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/5" disabled> Completed · When to save</label>
</section>
<section id="task-6">
<h2>6. A new column</h2>
<p>Add published=False for older rows. Preserve the original list and existing flags. <a href="/news_hub/en/notes_tutorial/11_migrations/">Book chapter</a></p>
<pre><code class="language-python">def upgrade(rows):
    return [dict(row, published=False) for row in rows]
&#10;rows = [{"id": 1}, {"id": 2, "published": True}]
out = upgrade(rows)
assert [r["published"] for r in out] == [False, True]
assert "published" not in rows[0]
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>dict(row, published=False)</code> with the following fragment</p>
<pre><code>{"published": False, **row}</code></pre>
</details>
<p><strong>In your project</strong> · Inspect the Alembic migration SQL. How does a server default differ from a Python default?</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/6" disabled> Completed · A new column</label>
</section>
<section id="task-7">
<h2>7. My notes</h2>
<p>Return only IDs of notes owned by the current user. <a href="/news_hub/en/notes_tutorial/16_owner/">Book chapter</a></p>
<pre><code class="language-python">def mine(rows, user):
    return [pk for pk, owner in rows]
&#10;rows = [(9, 4), (4, 9), (3, 4)]
assert mine(rows, 4) == [9, 3]
assert mine(rows, 1) == []
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>in rows]</code> with the following fragment</p>
<pre><code>in rows if owner == user]</code></pre>
</details>
<p><strong>In your project</strong> · Request the list as two users via TestClient. Compare the ID sets.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/7" disabled> Completed · My notes</label>
</section>
<section id="task-8">
<h2>8. Contract test</h2>
<p>Require 201 and an integer ID in the response dictionary. Reject True. <a href="/news_hub/en/notes_tutorial/17_testing/">Book chapter</a></p>
<pre><code class="language-python">def correct(code, body):
    return code == 201
&#10;assert correct(201, {"id": 7})
assert not correct(201, {})
assert not correct(201, {"id": True})
assert not correct(200, {"id": 7})
print("OK")</code></pre>
<details><summary>One possible fix</summary>
<p>Replace <code>code == 201</code> with the following fragment</p>
<pre><code>code == 201 and type(body.get("id")) is int</code></pre>
</details>
<p><strong>In your project</strong> · Inspect the POST response with response.json(), then GET the returned ID.</p>
<label><input type="checkbox" data-exercise="news_hub/tasks/8" disabled> Completed · Contract test</label>
</section>
</div>

[Take the exam · Why is the second page empty?](fastapi-exam.md) · [Knowledge map](knowledge-map-fastapi.md)
