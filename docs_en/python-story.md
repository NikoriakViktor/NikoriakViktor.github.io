---
title: "Python through stories — Anna, Maksym and Solomiia"
description: "Meet the characters in Viktor Nikoriak’s Python books. Try two Jupyter and Colab scenes about a cancelled order and changing bread prices."
---

# Python through stories

“Do you always stare at one line for this long?” Anna asked.

“Only when you tell me it’s perfect.”

She slid the laptop to the middle of the table. Maksym pulled up a chair. A month ago she would have handed him the keyboard. This time she rested her palm on it.

“Wait. Let me try.”

[Start with Anna’s first program](https://nikoriak.dev/python-fundamentals/en/01_start/01_first_program/) · [Meet the characters](#heroes) · [Knowledge map](knowledge-map.md) · [Python basics exam](shift-exam.md) · [Functions exam](delivery-exam.md) · [Files and exceptions exam](report-exam.md) · [OOP exam](order-exam.md) · [Algorithms exam](voucher-exam.md) · [Asyncio exam](async-exam.md) · [Pandas exam](pandas-exam.md) · [Matplotlib exam](matplotlib-exam.md) · [Seaborn and Plotly exam](seaborn-exam.md) · [SQL exam](sql-exam.md) · [DuckDB exam](duckdb-exam.md) · [Streamlit exam](streamlit-exam.md) · [Dash exam](dash-exam.md) · [Data ethics exam](ethics-exam.md) · [Briefing exam](briefing-exam.md)

## Smachno café. The second receipt

At closing time Anna has three receipts for **80, 120 and 50 hryvnias**. She replaces the cancelled second order with zero. The till and the report both show 130. Yet her average is lower than either purchase.

Maksym covers the middle row with his hand.

“What do you see now?”

Make a prediction before you run the code. What if a customer paid with a coupon and really did owe zero? Change one entry in the warm-up and see whether your rule still works.


```python
receipts = [80, None, 50]
paid = [price for price in receipts if price is not None]
average = sum(paid) / len(paid) if paid else None
print(sum(paid), len(paid), average)
```

Here None marks a cancellation. Change it to 0 for a purchase covered by a coupon. Which of the three numbers will stay the same?

[Try the loop warm-up](https://nikoriak.dev/python-fundamentals/en/practice/02_basics/08_loops_for_while/) · [Open in Colab](https://colab.research.google.com/github/NikoriakViktor/python-fundamentals/blob/main/docs/en/practice/02_basics/08_loops_for_while.ipynb)

## A report for two

“Did you save the report?” Maksym was zipping up his jacket. Two cinema tickets peeked out of his pocket.

“Of course. I gave it a name of its own. You can close the till.”

“Then why did your report go blank yesterday the moment I cleared the orders?”

Anna caught his sleeve. How could two different names lose the same three numbers at once?

```python
orders = [80, 120, 50]
report = orders
orders.clear()
print(report)
```

“How many lists did you create with square brackets?” Maksym asked.

Anna replaced `orders.clear()` with `orders = []` and ran the code again.

“So it’s one object with two names! This time I made a new list. I can still reach the old one through report.”

That’s an [object reference](glossary/reference.md). Bring back clear() and change only the report line. How can you preserve the amounts even when the cashier removes an order?

“Will we make it?” she asked, still holding his sleeve.

“As long as you saved both tickets.”

## Bread Basket charity. Two lists

Anna has typed a message to Marta Petrivna. Bread is up ten hryvnias. All she has to do is press Send.

“Wait,” Solomiia says. “Taras missed Central yesterday. I’ll ask where he went.”

In January, North, Central and South reported 50, 40 and 60 hryvnias. In February, South, Station and North reported 60, 70 and 50. These are fictional prices for the same loaf.

**What could you report if you compared only the markets Taras visited twice?**

Anna slides the laptop to the middle of the table. This time it’s Solomiia who keeps her hand on the keyboard.


```python
jan = {"North": 50, "Central": 40, "South": 60}
feb = {"South": 60, "Station": 70, "North": 50}
both = jan.keys() & feb.keys()
changes = [feb[m] - jan[m] for m in both]
print(sum(feb.values()) / len(feb) - sum(jan.values()) / len(jan))
print(sum(changes) / len(changes) if changes else None)
```

Change the February price at South to 66. What does each number tell Marta Petrivna now?

[The first day at the charity](https://nikoriak.dev/data-science-visualization/en/01_pandas_foundation/) · [Match the markets in pandas](https://nikoriak.dev/data-science-visualization/en/practice/01_pandas/07_merge_concat/) · [Open in Colab](https://colab.research.google.com/github/NikoriakViktor/data-science-visualization/blob/main/docs/practice/01_pandas/07_merge_concat.en.ipynb)

## Two bookmarks { #bread-basket }

Once everyone had heard back from the charity, Solomiia cut up some index cards. On one she wrote “9:10”. On the other, “9:15. Driver leaves in ten minutes.”

“Give me the first one,” Anna said.

Solomiia held out both.

**Which would you give to someone who promised to call the person waiting longest? Which would you take if you had to catch the driver?**

In [the first episode of the Bread Basket project](https://nikoriak.dev/python-architecture-patterns/en/project/intake/), Anna builds a request log. The clue is tucked inside the book Solomiia is reading with Taras.

### The blue corner

Solomiia and Marta Petrivna reach for B-02. Both screens say “OK”. At the end of the shift Anna finds just one name beside the request.

**Can she tell how many calls were made?** [Episode 2. I’ve already taken it](https://nikoriak.dev/python-architecture-patterns/en/project/claim/)

Eight kits on the shelf. Anna writes nine and reaches for the eraser.

**“They did ask for nine. Why am I rubbing that out?”** [Episode 3. Nine out of eight](https://nikoriak.dev/python-architecture-patterns/en/project/stock/)

Marta Petrivna settles the box on her lap. “I’ve got a flat tyre. Where are those four in your report?”

**How can Anna tell a second trip from a second photo?** [Episode 4. Who signed for the four kits?](https://nikoriak.dev/python-architecture-patterns/en/project/delivery/)

Five kits on the table. Anna says they can take another request. Marta Petrivna holds out her hand. Anna can’t pick a kit to give her.

**“I don’t know how to write down that I have it when I can’t give it to you.”** [Episode 5. The wet box](https://nikoriak.dev/python-architecture-patterns/en/project/returns/)

Four kits on the shelf at 17:00. Five at 17:23. Anna remembers who was last at the computer. Solomiia remembers what she was doing.

**“I was printing the second report for Marta Petrivna.”** [Episode 6. Who changed it?](https://nikoriak.dev/python-architecture-patterns/en/project/audit/)

## Meet the characters { #heroes }

**Anna** starts out managing a café in Lviv. By the time of [Architecture](https://nikoriak.dev/python-architecture-patterns/en/) she works as an analyst at Bread Basket and mentors Solomiia. The old Smachno notebook still comes in handy when they need a familiar example.

**Maksym** is a developer and Anna’s friend. Sometimes he shows her the first step. Sometimes he brings her tea with lemon and waits.

**Iryna** owns Smachno and is Anna’s first client. Once Anna can report a shift’s revenue, Iryna wants to know how deliveries fit in.

**Solomiia** takes calls from local communities. She wonders whose voice is missing from the charity’s spreadsheet.

**Taras** collects market prices. The line Solomiia reads twice in his messages is often the one without a single number.

**Marta Petrivna** runs Bread Basket. She needs the analysts’ answer to decide where the next delivery goes.

[All books by Viktor Nikoriak](books.md) · [Practice notebooks](python-practice.md)
