---
title: Decorator — Python and data analysis glossary
description: "A function decorator receives a function and returns the value Python binds to its name. Often this is a wrapper with extra behaviour."
---

# Decorator

A function decorator receives a function and returns the value Python binds to its name. Often this is a wrapper with extra behaviour.

Maksym wants currency labels on totals. Where can the label go while keeping the calculation separate?

```python
def currency(fn):
    def show():
        return f"{fn()} UAH"
    return show

@currency
def total():
    return 80 + 50

print(total())
```

Remove @currency. How did the return type change? Check with `print(type(total()))`.

[Python and data analysis glossary](../glossary.md) · [Story and characters](../python-story.md)
