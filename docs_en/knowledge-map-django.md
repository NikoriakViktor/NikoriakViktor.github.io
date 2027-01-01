---
title: "Django knowledge map"
description: "Build Notes Chat App from HTTP requests and database models to permissions, tests and a live chat."
hide:
  - navigation
  - toc
---

# Django knowledge map

Build Notes Chat App from HTTP requests and database models to permissions, tests and a live chat.

[← All maps](knowledge-map.md) · <a href="/notes_chat_app/en/">Open the book</a>

<div id="knowledge-map" lang="en">
<div class="km-summary" hidden><strong role="status"></strong><progress aria-label="Knowledge map"></progress><a class="km-next"></a><small></small></div>
<h2>Reading path</h2>
<section class="km-stage" id="django-1" data-practice="inline">
<h3><span>01</span> HTTP responses</h3>
<p>The browser shows an error page. Which status code tells you whether a note is missing or the server failed?</p>
<a class="km-read" href="/notes_chat_app/en/01_web_foundations/http_https/">Read · HTTP responses</a>
</section>
<section class="km-stage" id="django-2" data-practice="inline">
<h3><span>02</span> Django URL patterns</h3>
<p>Only the number in the URL changes. How does Django know which note to open?</p>
<a class="km-read" href="/notes_chat_app/en/02_django_core/url_routing_full/">Read · Django URL patterns</a>
</section>
<section class="km-stage" id="django-3" data-practice="inline">
<h3><span>03</span> Modelling notes</h3>
<p>Two notes share a title. How can the database distinguish them and link each one to its author?</p>
<a class="km-read" href="/notes_chat_app/en/03_database_and_orm/django_models/">Read · Modelling notes</a>
</section>
<section class="km-stage" id="django-4" data-practice="inline">
<h3><span>04</span> Migrations</h3>
<p>You added a model field. Why is the column still missing from the table?</p>
<a class="km-read" href="/notes_chat_app/en/03_database_and_orm/migrations/">Read · Migrations</a>
</section>
<section class="km-stage" id="django-5" data-practice="inline">
<h3><span>05</span> Forms and validation</h3>
<p>A title contains only spaces. Where can you stop the save and show the author what went wrong?</p>
<a class="km-read" href="/notes_chat_app/en/04_forms_and_validation/django_forms_full/">Read · Forms and validation</a>
</section>
<section class="km-stage" id="django-6" data-practice="inline">
<h3><span>06</span> Permissions</h3>
<p>Editors can change notes but cannot delete them. How would you apply that rule to the entire group?</p>
<a class="km-read" href="/notes_chat_app/en/07_auth_and_security/permissions_full/">Read · Permissions</a>
</section>
<section class="km-stage" id="django-7" data-practice="inline">
<h3><span>07</span> Django tests</h3>
<p>How can a test prove the note is still in the database after a delete request is denied?</p>
<a class="km-read" href="/notes_chat_app/en/08_testing_and_quality/django_testing_full/">Read · Django tests</a>
</section>
<section class="km-stage" id="django-8" data-practice="inline">
<h3><span>08</span> Chat over WebSocket</h3>
<p>Two people have the chat open. How can both see a new message without refreshing?</p>
<a class="km-read" href="/notes_chat_app/en/09_async_and_realtime/channels_websocket/">Read · Chat over WebSocket</a>
</section>
</div>
