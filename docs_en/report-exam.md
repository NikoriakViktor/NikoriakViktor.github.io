---
title: "The missing report — Python files, JSON and exceptions exam"
description: "Read a café report from JSON, tell a recorded zero from missing data and test your Python function in the browser."
hide:
  - navigation
  - toc
---

# The missing report

**Exam 3 · Files, JSON and exceptions** · [Knowledge map](knowledge-map.md) · [Practice](python-practice.md#program) · [Previous exam](delivery-exam.md)

<div id="report-exam" class="nk-lab" lang="en">
<p class="sx-history" role="status"></p>
<p>The new rates survived the restart. Anna opened the morning report, ready to show Maksym, and froze. Yesterday’s revenue was zero.</p>
<p>“I sold you two syrnyky myself yesterday.”</p>
<p>“One. You took the other one off my plate.”</p>
<p>From behind their framed photo Maksym pulled out the receipt. At the bottom, in Anna’s handwriting, were the words “We’re splitting the second one.”</p>
<p>Yesterday Anna had decided the till should always display a number. When a file is missing, her program substitutes zero.</p>
<h2>Can Anna send that zero to Iryna?</h2>
<pre><code>try:
    with open(path, encoding="utf-8") as file:
        total = json.load(file)["total"]
except FileNotFoundError:
    total = 0</code></pre>
<p>All you see is <code>total = 0</code>. What can you infer about the file from that line alone? Your prediction won’t affect your score.</p>
<p class="sx-load">Enable JavaScript to check your work.</p>
<div class="lab-tools sx-vote" hidden></div>
<div class="sx-conflict" hidden>
<p class="sx-response" role="status"></p>
<p>Maksym selected the report for a day the café was closed. The file contained <code>{"total": 0}</code>. The till showed zero. Then he selected yesterday’s report, which was missing from the folder. Zero again.</p>
<p>“Fine,” Anna said. “I’ll mark every zero as missing.”</p>
<p>She looked at the day off and crossed out what she had just written.</p>
<p>“That way I lose a real report. If I leave it alone, I confirm an amount I don’t know. <strong>How can I tell from this zero whether I even opened the file?</strong>”</p>
<p>Anna kept smoothing out a crease in the receipt. Maksym sat down beside her and held the other end.</p>
<details><summary>Ask Maksym</summary><p>“Show me the last line where you still knew for certain that the file was missing. What could you have sent back with the amount?”</p>
<details><summary>What if the file exists?</summary><p>“Try reading <code>{"total":</code>. Where do you get stuck? And if the document contains only <code>{"date": "Friday"}</code>, what did you manage to read?”</p></details></details>
<h2>Tell the till what you know</h2>
<p>Complete <code>load_report(path)</code>. Open the supplied path for reading in UTF-8, read the JSON and return a two-item tuple. Leave the file unchanged and don’t create it if it is missing.</p>
<ul>
<li><code>("ok", amount)</code> for a dictionary with a non-negative integer or float under <code>total</code>. Zero is valid. Ignore extra fields.</li>
<li><code>("missing", None)</code> if the file is absent.</li>
<li><code>("invalid", None)</code> for an empty file, malformed JSON, a non-dictionary document or a missing or invalid amount. Strings, <code>null</code> and booleans are invalid amounts.</li>
</ul>
<p>Handle <code>FileNotFoundError</code> and <code>json.JSONDecodeError</code> separately. Avoid a catch-all <code>except</code> that hides unrelated failures. When checking types, remember that <code>True == 1</code> but <code>type(True)</code> is <code>bool</code>.</p>
<div class="sx-editor lab-editor"></div>
<small>Run tests one report. Check uses different paths in Python’s virtual file system. No files from your device are needed. The first run downloads Python from the internet.</small>
<div class="sx-found" hidden>
<p>“That’s where I lost the answer.” Anna pointed to <code>total = 0</code>. “I knew the file was missing, and I replaced that knowledge with a number I made up.”</p>
<p>This is <strong>specific exception handling</strong>. A missing file and malformed JSON raise different exceptions. Even valid JSON needs a check on its contents. The status now tells you whether you can trust the amount.</p>
<p>Anna asked Iryna to check the backup. Yesterday’s file turned up in the second till’s folder. They checked it against the receipts before closing the shift.</p>
<h2>Another story behind a zero</h2>
<p>Three rain gauges send a daily file with a <code>rain_mm</code> field. Apply the same rule to rainfall. Which status belongs to each station?</p>
<form class="sx-transfer">
<label>A · <code>{"rain_mm": 0}</code><select name="zero" required><option value="">Choose</option><option>ok</option><option>missing</option><option>invalid</option></select></label>
<label>B · <code>{"rain_mm": null}</code><select name="empty" required><option value="">Choose</option><option>ok</option><option>missing</option><option>invalid</option></select></label>
<label>C · No file arrived<select name="absent" required><option value="">Choose</option><option>ok</option><option>missing</option><option>invalid</option></select></label>
<button type="submit" class="lab-run">Check observations</button>
</form>
<p class="sx-ticket" role="status"></p>
<div class="sx-final" hidden>
<p>Maksym slipped the receipt back behind the photo.</p>
<p>“You can throw it away now,” Anna said. “We have a copy.”</p>
<p>“The copy doesn’t have your handwriting.”</p>
<p>She turned it over and wrote “Tomorrow at eight. My treat this time.”</p>
<p>The next morning Iryna brought over two orders. Two syrnyky each, for different guests. How could they keep each order together with its own status and cancellation rules?</p>
<a href="/python-fundamentals/en/05_oop/01_classes/">Next · Classes and objects</a> · <a href="/en/order-exam/">Exam · Two identical orders</a>
</div>
</div>
</div>
</div>
