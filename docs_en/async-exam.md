---
title: "The city that can’t wait — Python asyncio exam"
description: "Write a coroutine for the Smachno dispatch desk. Test concurrent requests, limits and timeout handling in your browser."
hide:
  - navigation
  - toc
---

# The city that can’t wait

**Exam 6 · Concurrency and asyncio** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#concurrency) · [Previous exam](voucher-exam.md)

<div id="async-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>Everyone else had left the charity office. Anna sat back down and pressed record. Maksym had asked for a long voice message. His own, sent from the front, lasted eight seconds. She knew even the pause where he took a breath by heart.</p>
<p>“Do you know what I remembered today while I was waiting for a call back from one of the communities? That evening at Smachno when we argued over a single word.”</p>
<h2>Three kitchens and one word</h2>
<p>Couriers were waiting at the counter. Iryna wanted to know what was still available from three kitchens. Anna showed Maksym her code.</p>
<pre><code>async def check_all(names, fetch):
    menus = []
    for name in names:
        menus.append(await fetch(name))
    return menus</code></pre>
<p>“Look, there’s an <code>await</code>. While the first kitchen is thinking, the others can already reply.”</p>
<p>From the moment each request starts, kitchen A takes 6 seconds, B takes 2 and C takes 1. There are no other tasks. Ignoring overhead, how many seconds will this call take?</p>
<pre><code>await check_all(["A", "B", "C"], fetch)</code></pre>
<p>Your prediction won’t affect your score.</p>
<p class="sx-load">Enable JavaScript to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>Maksym opened the request log. Anna wrote the times on the back of the envelope.</p>
<pre><code>A   0 → 6
B   6 → 8
C   8 → 9</code></pre>
<p>“Nine. But you told me the event loop could do other work while it waited!”</p>
<p>She removed <code>await</code>. The list filled up instantly. Iryna asked her to read out the first menu. Instead of dishes, Anna saw <code>&lt;coroutine object …&gt;</code>.</p>
<p>“With <code>await</code> I get the menus, but everyone waits in line. Without it I get three entries and nothing to order. <strong>How can I wait for the first kitchen to answer without making the second wait for my question?</strong>”</p>
<p>Anna put down her pen. Maksym turned the envelope over to a blank spot.</p>
<details><summary>Start with the log</summary><p>“At what second did you first ask B? While A is thinking, which task is ready to contact B?”</p>
<details><summary>How can you keep the order?</summary><p>“If B replies before A, where will you put its menu? Think about the order in which <code>asyncio.gather</code> returns results.”</p>
<details><summary>How can you let only two through?</summary><p>“Imagine two tokens shared by all the kitchens. Where would you create one shared <code>asyncio.Semaphore</code>? Which action belongs inside <code>async with</code> so a timeout releases the token too?”</p></details></details></details>
<h2>Your turn at the dispatch desk</h2>
<p>Complete <code>async def check_all(names, fetch, limit=2)</code>. The checker supplies a list of names and an asynchronous function <code>fetch(name)</code>. The requests are simulated locally.</p>
<ul>
<li>Call <code>fetch</code> exactly once per entry, even when a name repeats. Leave the input list unchanged.</li>
<li>Run requests concurrently. Fill all available slots while work remains, but never run more than <code>limit</code> requests at once. The limit is a positive integer.</li>
<li>Return a list of menus in input order. For an empty list return <code>[]</code>.</li>
<li>If <code>fetch</code> has already timed out and raises <code>TimeoutError</code>, put <code>None</code> in that position only. Preserve an empty menu as <code>[]</code>. Let other exceptions propagate.</li>
</ul>
<p>The editor awaits your coroutine for you. Leave out <code>asyncio.run()</code>. In the trial run A returns <code>["soup"]</code>, B returns an empty menu and C times out.</p>
<div class="sx-editor lab-editor"></div>
<small>The checker tracks overlapping requests and reply order. The first run downloads Python into your browser.</small>
<div class="sx-found" hidden>
<p>“I freed up the event loop but gave it nothing else to do,” Anna said that evening. “Now B has already handed back its token and C can start while A is still deciding what to do about the soup.”</p>
<p>This is <strong>concurrency</strong>. Calling an async function creates a coroutine. When several coroutines are scheduled as tasks, another task can make progress while one waits. A shared semaphore limits active requests. The order of completion can differ from the order of results.</p>
<h2>Three calls from the charity office</h2>
<p>“I was explaining this to Solomiia today,” Anna continued. “Suddenly I recognised your question. Only this time I was the one asking it.”</p>
<p>The charity has two phone lines. A and B start at 09:00. C starts as soon as a line is free. A takes 6 minutes, B takes 2 and C takes 1. Community B confirmed it had no additional needs. Nobody answered C before the minute ran out.</p>
<form class="sx-transfer">
<label>Minutes until C starts <input name="start" type="number" min="0" required></label>
<label>Minutes until all calls finish <input name="finish" type="number" min="0" required></label>
<label>Results for B and C in list order<select name="states" required><option value="">Choose</option><option>None, []</option><option>[], []</option><option>[], None</option></select></label>
<button type="submit" class="lab-run">Check the log</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>“I still carry that envelope in my notebook. ‘Coffee at seven?’ on one side, three kitchens on the other. Only today did I notice what you wrote at the bottom while I was counting seconds. ‘I’ll wait.’”</p>
<p>Anna checked the recording. Four minutes. She almost trimmed it, then remembered how he had asked for a long one.</p>
<p>“I will too, Maksym.”</p>
<p>She sent the message. Solomiia’s spreadsheet was still on screen. One cell held a zero. The next was blank. In the morning they would have to tell Marta Petrivna who still needed a call.</p>
<a href="/data-science-visualization/en/01_pandas_foundation/">Book two · First day at the charity</a>
</div>
</div>
</div>
</div>
