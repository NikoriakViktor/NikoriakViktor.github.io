---
title: pandas DataFrame — Python and data analysis glossary
description: "A DataFrame is a two-dimensional pandas table with labelled rows and columns. Columns can have different data types."
---

# pandas DataFrame

A DataFrame is a two-dimensional pandas table with labelled rows and columns. Columns can have different data types.

Solomiia received three records from Taras. How many visits did he make and how many prices did he collect?

```python
import pandas as pd
visits = pd.DataFrame({"town":["A"]*3, "price":[50, None, 60]})
g = visits.groupby("town")["price"]
print(int(g.size().iloc[0]), int(g.count().iloc[0]))
```

Replace None with 0. Which count changed? How does a free item differ from an unknown price?

[Python and data analysis glossary](../glossary.md) · [Story and characters](../python-story.md)
