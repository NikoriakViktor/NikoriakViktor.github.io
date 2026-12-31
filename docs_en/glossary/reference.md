---
title: Object reference — Python and data analysis glossary
description: "An object reference gives access to an object. When two names refer to the same list, changes to its contents are visible through both."
---

# Object reference

An object reference gives access to an object. When two names refer to the same list, changes to its contents are visible through both.

Anna saved a report before closing the till. What will Maksym see after the orders are cleared?

```python
orders = [80, 120, 50]
report = orders
orders.clear()
print(report)
```

Compare `orders = []` with `orders.clear()`. Then test whether `report = orders.copy()` helps.

[Python and data analysis glossary](../glossary.md) · [Story and characters](../python-story.md)
