---
title: Iterator — Python and data analysis glossary
description: "An iterator supplies one item per next() call. Once exhausted, it raises StopIteration on another next() call without a default."
---

# Iterator

An iterator supplies one item per next() call. Once exhausted, it raises StopIteration on another next() call without a default.

Anna totalled the same receipt roll twice. Where was the cursor after the first pass?

```python
tickets = (x for x in [80, 50])
print(sum(tickets), sum(tickets))
```

Replace the generator with a list. Why can the second sum see both receipts again?

[Python and data analysis glossary](../glossary.md) · [Story and characters](../python-story.md)
