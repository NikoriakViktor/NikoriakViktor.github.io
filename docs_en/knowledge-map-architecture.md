---
title: "Python Architecture and Patterns knowledge map"
description: "Trace an order through clean architecture, SOLID, design patterns, repositories and transactions."
hide:
  - navigation
  - toc
---

# Python Architecture and Patterns knowledge map

Trace an order through clean architecture, SOLID, design patterns, repositories and transactions.

[← All maps](knowledge-map.md) · <a href="/python-architecture-patterns/en/">Open the book</a>

<div id="knowledge-map" data-exercises="true" lang="en">
<div class="km-summary" hidden><strong role="status"></strong><progress aria-label="Knowledge map"></progress><a class="km-next"></a><small></small></div>
<p><a href="/en/architecture-practice/">All exercises</a> · <a href="/en/architecture-exam/">Go to exam</a></p>
<h2>Reading and practice</h2>
<section class="km-stage" id="architecture-1" data-practice="inline">
<h3><span>01</span> Clean architecture</h3>
<p>How can you test a discount rule without a web server or database?</p>
<a class="km-read" href="/python-architecture-patterns/en/foundations/clean_architecture/">Read · Clean architecture</a>
<details><summary>Practice <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/1"><a href="/en/architecture-practice/#task-1">Discount policy</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-2" data-practice="inline">
<h3><span>02</span> SOLID principles</h3>
<p>Changing the receipt layout broke the total. Which responsibilities belong apart?</p>
<a class="km-read" href="/python-architecture-patterns/en/foundations/solid/">Read · SOLID principles</a>
<details><summary>Practice <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/2"><a href="/en/architecture-practice/#task-2">Receipt and total</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-3" data-practice="inline">
<h3><span>03</span> Factory Method</h3>
<p>How can you add a document type while keeping the same processing steps?</p>
<a class="km-read" href="/python-architecture-patterns/en/creational/factory_method/">Read · Factory Method</a>
<details><summary>Practice <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/3"><a href="/en/architecture-practice/#task-3">Factory Method</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-4" data-practice="inline">
<h3><span>04</span> Adapter</h3>
<p>The delivery service returns metres. Where should they become kilometres for our application?</p>
<a class="km-read" href="/python-architecture-patterns/en/structural/adapter/">Read · Adapter</a>
<details><summary>Practice <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/4"><a href="/en/architecture-practice/#task-4">Metres and kilometres</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-5" data-practice="inline">
<h3><span>05</span> Strategy</h3>
<p>Delivery costs depend on the tariff. How can you swap the formula without changing the order?</p>
<a class="km-read" href="/python-architecture-patterns/en/behavioral/strategy/">Read · Strategy</a>
<details><summary>Practice <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/5"><a href="/en/architecture-practice/#task-5">Delivery tariff</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-6" data-practice="inline">
<h3><span>06</span> Observer</h3>
<p>The kitchen and courier need to hear about a payment. How can you add another listener?</p>
<a class="km-read" href="/python-architecture-patterns/en/behavioral/observer/">Read · Observer</a>
<details><summary>Practice <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/6"><a href="/en/architecture-practice/#task-6">One event, two listeners</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-7" data-practice="inline">
<h3><span>07</span> Repository</h3>
<p>How can one use case work with in-memory test data and a production database?</p>
<a class="km-read" href="/python-architecture-patterns/en/architecture/repository/">Read · Repository</a>
<details><summary>Practice <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/7"><a href="/en/architecture-practice/#task-7">In-memory repository</a></li></ul></details>
</section>
<section class="km-stage" id="architecture-8" data-practice="inline">
<h3><span>08</span> Unit of Work</h3>
<p>An order was saved but the stock update failed. How can both changes roll back together?</p>
<a class="km-read" href="/python-architecture-patterns/en/architecture/unit_of_work/">Read · Unit of Work</a>
<details><summary>Practice <span></span></summary><ul><li data-id="python-architecture-patterns/tasks/8"><a href="/en/architecture-practice/#task-8">Apply changes together</a></li></ul></details>
<a class="km-exam" data-exam="architecture" href="/en/architecture-exam/">Exam · The order with no stock</a>
</section>
</div>
