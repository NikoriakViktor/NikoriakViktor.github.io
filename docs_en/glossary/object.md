---
title: Object — Python and data analysis glossary
description: "A Python object has a type, a value and an identity. Two lists can hold equal values and still be distinct objects."
---

# Object

A Python object has a type, a value and an identity. Two lists can hold equal values and still be distinct objects.

Maksym and Anna ordered the same tea. Are they sharing a cup?

```python
a = ["tea"]
b = ["tea"]
print(a == b, a is b)
```

Replace the second line with `b = a`. Which comparison changed? Append lemon to a and inspect b.

[Python and data analysis glossary](../glossary.md) · [Story and characters](../python-story.md)
