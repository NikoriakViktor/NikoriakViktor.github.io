---
title: Statistical significance — Python and data analysis glossary
description: "Statistical significance means the p-value meets the chosen test’s predeclared threshold α (here p ≤ α). Effect size is a separate question."
---

# Statistical significance

Statistical significance means the p-value meets the chosen test’s predeclared threshold α (here p ≤ α). Effect size is a separate question.

Solomiia has illustrative results from two tests. Which meets the threshold? Which price change matters more for the charity budget?

```python
alpha = 0.05
for difference, p in [(0.10, 0.03), (5.00, 0.08)]:
    print(difference, p <= alpha)
```

Calculate the difference for 1,000 loaves. Which uncertainty intervals would you request before deciding? A p-value does not give the probability that the null hypothesis is true.

[Python and data analysis glossary](../glossary.md) · [Story and characters](../python-story.md)
