---
title: "FastAPI knowledge map"
description: "Follow the News Hub notes tutorial from your first endpoint to SQLAlchemy, migrations, ownership and tests."
hide:
  - navigation
  - toc
---

# FastAPI knowledge map

Follow the News Hub notes tutorial from your first endpoint to SQLAlchemy, migrations, ownership and tests.

[← All maps](knowledge-map.md) · <a href="/news_hub/en/">Open the book</a>

<div id="knowledge-map" data-exercises="true" lang="en">
<div class="km-summary" hidden><strong role="status"></strong><progress aria-label="Knowledge map"></progress><a class="km-next"></a><small></small></div>
<p><a href="/en/fastapi-practice/">All exercises</a> · <a href="/en/fastapi-exam/">Go to exam</a></p>
<h2>Reading and practice</h2>
<section class="km-stage" id="fastapi-1" data-practice="inline">
<h3><span>01</span> First request</h3>
<p>The app starts. How can you check whether the client received the response you expected?</p>
<a class="km-read" href="/news_hub/en/notes_tutorial/01_first_api/">Read · First request</a>
<details><summary>Practice <span></span></summary><ul><li data-id="news_hub/tasks/1"><a href="/en/fastapi-practice/#task-1">Service response</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-2" data-practice="inline">
<h3><span>02</span> Reading with GET</h3>
<p>An empty collection and a missing note are different results. Which deserves a 404?</p>
<a class="km-read" href="/news_hub/en/notes_tutorial/02_reading/">Read · Reading with GET</a>
<details><summary>Practice <span></span></summary><ul><li data-id="news_hub/tasks/2"><a href="/en/fastapi-practice/#task-2">Empty collection</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-3" data-practice="inline">
<h3><span>03</span> Creating with POST</h3>
<p>The client sends a title and body. Who should assign the new note its ID?</p>
<a class="km-read" href="/news_hub/en/notes_tutorial/03_writing/">Read · Creating with POST</a>
<details><summary>Practice <span></span></summary><ul><li data-id="news_hub/tasks/3"><a href="/en/fastapi-practice/#task-3">Who assigns the ID</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-4" data-practice="inline">
<h3><span>04</span> Dependencies and Depends</h3>
<p>Three routes perform the same check. How can you change the rule in one place?</p>
<a class="km-read" href="/news_hub/en/notes_tutorial/06_dependencies/">Read · Dependencies and Depends</a>
<details><summary>Practice <span></span></summary><ul><li data-id="news_hub/tasks/4"><a href="/en/fastapi-practice/#task-4">Inject a dependency</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-5" data-practice="inline">
<h3><span>05</span> SQLAlchemy ORM</h3>
<p>A note exists in memory. When can another database session see it?</p>
<a class="km-read" href="/news_hub/en/notes_tutorial/10_orm/">Read · SQLAlchemy ORM</a>
<details><summary>Practice <span></span></summary><ul><li data-id="news_hub/tasks/5"><a href="/en/fastapi-practice/#task-5">When to save</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-6" data-practice="inline">
<h3><span>06</span> Alembic migrations</h3>
<p>How can you add a field while preserving the notes people wrote yesterday?</p>
<a class="km-read" href="/news_hub/en/notes_tutorial/11_migrations/">Read · Alembic migrations</a>
<details><summary>Practice <span></span></summary><ul><li data-id="news_hub/tasks/6"><a href="/en/fastapi-practice/#task-6">A new column</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-7" data-practice="inline">
<h3><span>07</span> Note ownership</h3>
<p>The user is signed in. How do you check that this particular note belongs to them?</p>
<a class="km-read" href="/news_hub/en/notes_tutorial/16_owner/">Read · Note ownership</a>
<details><summary>Practice <span></span></summary><ul><li data-id="news_hub/tasks/7"><a href="/en/fastapi-practice/#task-7">My notes</a></li></ul></details>
</section>
<section class="km-stage" id="fastapi-8" data-practice="inline">
<h3><span>08</span> API tests</h3>
<p>Which requests prove that the author can edit a note and another user cannot?</p>
<a class="km-read" href="/news_hub/en/notes_tutorial/17_testing/">Read · API tests</a>
<details><summary>Practice <span></span></summary><ul><li data-id="news_hub/tasks/8"><a href="/en/fastapi-practice/#task-8">Contract test</a></li></ul></details>
<a class="km-exam" data-exam="fastapi" href="/en/fastapi-exam/">Exam · Why is a story repeated?</a>
</section>
</div>
