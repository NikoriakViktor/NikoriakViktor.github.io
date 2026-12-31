---
title: DataFrame у pandas — Словник Python та аналізу даних
description: "DataFrame — двовимірна таблиця pandas із підписаними рядками та стовпцями. Стовпці можуть мати різні типи даних."
---

# DataFrame у pandas

DataFrame — двовимірна таблиця pandas із підписаними рядками та стовпцями. Стовпці можуть мати різні типи даних.

Соломія отримала три записи від Тараса. Скільки разів він був на ринку і скільки цін дізнався?

```python
import pandas as pd
visits = pd.DataFrame({"town":["A"]*3, "price":[50, None, 60]})
g = visits.groupby("town")["price"]
print(int(g.size().iloc[0]), int(g.count().iloc[0]))
```

Заміни None на 0. Яке число змінилося? Чим безкоштовна видача відрізняється від відсутньої ціни?

[Словник Python та аналізу даних](../glossary.md) · [Історія та герої](../python-story.md)
