---
title: Coroutine — Python and data analysis glossary
description: "Calling an async def function without yield creates a coroutine object. Awaiting it lets you obtain its result and allows other tasks to run if it suspends."
---

# Coroutine

Calling an async def function without yield creates a coroutine object. Awaiting it lets you obtain its result and allows other tasks to run if it suspends.

Anna prepared a request for the kitchen. When will the kitchen see it? This example uses top-level await in the browser or Jupyter.

```python
async def kitchen():
    print("kitchen")
    return 7

request = kitchen()
print("desk")
print(await request)
```

Move the desk line to the end. When does the body of kitchen start running?

[Python and data analysis glossary](../glossary.md) · [Story and characters](../python-story.md)
