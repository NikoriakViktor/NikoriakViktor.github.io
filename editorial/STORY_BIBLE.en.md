# Story bible for the five books

[Українська](STORY_BIBLE.md) · [Audit and bilingual sources](AUDIT.md)

Editorial handoff with spoilers. **On the page** means that the audit links to a scene. **Author direction** guides the continuation. **Proposals** remain options until written and merged.

## On the page · two timelines

**Anna.** The manager of Lviv’s Smachno café knows what happened to a receipt even when the program gets it wrong. Iryna, the owner, keeps changing the requirements. Maksym, an experienced developer and friend, helps Anna test her own ideas. Her experience already includes payments, discounts, delivery, failures and rate limits.

1. Maksym shows her a vacancy at Bread Basket. During the interview Anna sees how changing the set of shops distorts the average. She starts work on Monday. Weeks later Maksym tells her he is joining the army. She sees him off for training on Thursday. He goes to the front after training.
2. On Friday Solomiia calls from the next room. Her note says there was bread at 07:10 and none at 10:00. Anna stops writing halfway through “Keep the last…”. That evening Maksym asks for a long voice message. The pandas opening continues the same sentence. On Monday Solomiia brings her notebook. She was already taking calls before that meeting.
3. Anna becomes a mentor who can still make mistakes. Solomiia goes from asking where her words went to deliberately leaving Dnipro’s August price blank. Today’s quote of UAH 30.50 per 600 g goes in the call log. Five hundred loaves would cost UAH 15,250, leaving UAH 3. The bulk price needs confirmation. Marta Petrivna hands her the phone. Anna closes her notebook.
4. Taras asks Solomiia out. Saturday coffee at 11, he promised to arrive at 10:30, she aims for 10:25. The sugar packet and the address on the receipt carry history. That evening table seven is taken. Anna sits by the window. Maksym calls, interrupts and apologises. “Do it again, please” closes their conversation. They have yet to meet in person again.
5. In Architecture, Anna is a data analyst at Bread Basket and Solomiia works alongside her. Marta Petrivna sets the charity’s requirements and approves expenses. Ihor represents the delivery partner. Iryna owns the café. Earlier Smachno examples are teaching material. Maksym works with Dmytro on News Hub.

**Dmytro.** Django in 2021. Scattered notes → shopping with his mother Olena → chat, reminders and permissions → his friend Taras asks for JSON for a mobile app. In late 2021 Dmytro learns FastAPI through the familiar notes. By February 2022 he has a plan for an aggregator. After 24 February the need changes. Dmytro wants fewer repeats at a time he chooses. Olena is the first user of the filter. At the end of the cloud tutorial her regular feed stays on the server. Taras gets a separate temporary copy.

**Open.** How these timelines align before they meet. The Lviv observation dated 2026-08-15 does not date Maksym’s service. Knowledge maps give a learning sequence. They do not establish story chronology.

## What each person knows and wants

| Character | Preserve | Question for the writer |
|---|---|---|
| Anna | Owns decisions, teaches others, notices gaps and changes her mind | Which agent mistake could she catch because of her work at the charity? |
| Maksym | Close to Anna. Waits, offers clues and sometimes needs help | What did he choose today? When did Anna let him finish? |
| Solomiia | From hearing communities to making her own call and questioning Taras | Can she make a decision without Anna in the room? |
| Taras at the charity | Drives, collects prices, has a date with Solomiia | Do they talk outside work? |
| Iryna, Marta Petrivna, Ihor | Café owner, charity director, technical director at delivery partner Smachno | Who can approve a tariff, budget or service change? |
| Dmytro, Olena, Taras in Django | Service creator, his mother with her own schedule, his mobile developer friend | Will Olena’s morning edition survive a new preference? |

A courier named Taras also appears in Unit of Work. Keep the three roles distinct until a scene establishes a connection. Apply the same care to the customer Olena and names in test data.

## Author direction · after the call

Anna remains the protagonist. Maksym has come home from the front because he was wounded. The stream of news weighs on him. He wants to decide when to read. FastAPI becomes part of his life. Anna learns architecture through Socratic questioning. Agents already write code. The people in the story answer for what the system does to people, data and money.

Leave diagnosis, injury details, discharge date and relationship status open. Give Maksym room to close the laptop, decline a conversation, joke and ask for help. The filter reduces notifications. Recovery continues outside the software story.

## Homecoming · published opening and proposed continuation

[News Hub #75 · merged](https://github.com/NikoriakViktor/news_hub/pull/75) · [Architecture #29](https://github.com/NikoriakViktor/python-architecture-patterns/pull/29)

**Author decision.** Dmytro and Maksym are university friends. The scenes put their first meeting in first year. Dmytro created News Hub. Maksym already knows programming and is learning FastAPI.

1. **Table seven.** Several days after his return Maksym arrives at opening for a ten o’clock breakfast. Anna resists offering him a desk at the charity. He makes room on the bench, remembers the five hundred loaves and interrupts her again. They plan breakfast at eight. Leave his recovery open.
2. **Six and two.** Olena’s cabbage buns give Maksym a way to reply. In the evening he calls Dmytro, agrees to help with a shelf on Saturday and gets tutorial code. A single time fails for two readers. Olena keeps 08:00, Maksym chooses 18:00. Moving to 19:00 is an exercise. Anna asked to see the service and never subscribed. Dmytro has the drill, Maksym has the old disc.
3. **One minute to eight.** [News Hub #76](https://github.com/NikoriakViktor/news_hub/pull/76). Anna has been inside since 07:30. Maksym arrived ten minutes early and waited outside. Two plates of syrnyky. As they leave he photographs the back of her receipt, Anna keeps the original. The bus is fictional.
4. **Saturday.** See the scene at Olena’s and the Sunday invitation below.
5. **Sunday.** Maksym brings the buns to Anna’s. See the two cinema plans below.
6. **Monday.** Maksym goes to a matinée alone. See the film and photograph notes below.
7. **Tuesday at Bread Basket.** Solomiia helps Anna see two rules behind one price.
8. **Wednesday.** Marta Petrivna asks Anna to reconcile order 73. Solomiia checks the agreement. The carrier corrects 60 to 90 UAH before payment. The charity approves the expense. No actual payment or deployment is confirmed.
9. **Thursday.** The two dry trips cost UAH 132 together. Marta Petrivna asks for a preview of the charity’s SMS to community coordinators. A zero can mean the charity paid or a voucher was used. Solomiia reviews Anna’s reasoning.
10. **One month later.** Marta Petrivna checks the agreement and confirms 102 for the combined night and rain case. Anna had 108. The later 40 and 50% are teaching figures.

**Wednesday’s dialogue.** Passing tests → conflicting views → Anna cannot prove there is no fourth calculation → Maksym recalls order 42 → Anna separates rate selection from the agreed amount → Strategy at confirmation and separate reasons to change (SRP, OCP) → change the rate and reprint the old receipt. Maksym would have missed the call. He plans to buy a frame for the kitchen and save the nail for Friday. Whether he bought it remains open.

## Maieutics · the correction

1. Conviction. Same headline and one surviving message look sufficient.
2. Contradiction. Anna would arrive at 08:45 for a bus now leaving at 08:00.
3. Aporia. The archived original arrives again. Both first and last are wrong. Pause before the hint.
4. Hint. Maksym recalls the note under the map.
5. Discovery. Anna asks whose clock the log uses. Revisions 1, 2, 1 identify the replay.
6. Name. Event identity, source revision and delivery policy. Olena has seen 09:00. Maksym needs only 08:00. An early alert needs consent.
7. Transfer. Another publisher gives no service ID. Compare sources before merging. On the tram Anna tests the empty-message case, then asks what the driver will see.

## Saturday at Olena’s · while you’re still here

1. Conviction. Anna promises a queued correction will survive a connection outage.
2. Contradiction. Olena returns her imaginary ticket and switches off the trip alert. The paused sender resumes and delivers it anyway.
3. Aporia. Anna fought to keep the correction and now wants delivery stopped. The job alone cannot tell her what Olena wants now.
4. Hint. Olena moves Anna’s two buns beside Maksym’s six. Anna can change her mind while he’s still here.
5. Discovery. Anna asks what the worker checks when collecting the job. The timetable keeps the correction even when the worker skips the alert.
6. Name. Recheck the subscription before handoff. A separate decision function takes the job, current subscriptions and timetable. No promise of recalling an accepted message.
7. Transfer. Olena signs up again for the same trip. The old job carries subscription ID 41, 42 is the new subscription ID. Then the timetable changes again. Test each case independently.

**Continuity.** The shelf is level. Olena chooses for herself. This is a simulation for the following Saturday, the eight o’clock edition remains separate. No production bot changes. Dmytro sketches boxes on the shelf instructions. Maksym carries both bags and walks Anna home. She has invited him over on Sunday. He accepts.

## Sunday at Anna’s · until the credits roll

- Sunday morning in News Hub. Maksym asks Dmytro about warming the buns. The visit itself is in Architecture, between the two bags and the fourth tariff.
- Both buns arrive. Anna shares one. Maksym chooses to close the drawer. The cupboard hinge stays as it was. Anna brings up the kiss she wanted yesterday. He asks about today. She nods and initiates the second kiss. Leave their relationship label open.
- They pause a mystery 23 minutes in. The spoon belonged to a different old voice message, separate from the eight-second film club question. He asks her to lie beside him. The missing sock is under the sofa. His difficulty with unstructured time continues. Keep this interlude free of lessons.
- **[Monday](https://nikoriak.dev/python-architecture-patterns/en/monday/).** Stay with Maksym for the whole day. He leaves the auditorium and decides to return. The boy runs behind the camera to appear twice. A cart blocks the sign. Maksym still cannot answer what stood there before Smachno. The film and its people are fictional. Do not attribute the scenes to a real archive.
- **The photo.** He asks a courier’s permission to photograph him for his own wall. The courier points out Maksym’s smiling reflection. The caption ends “In the window, me.” This is a new character with no established name. No public sharing was agreed. Pain returns at home. No diagnosis, no claim of recovery.
- **[Tuesday at Bread Basket](https://nikoriak.dev/python-architecture-patterns/en/tuesday/).** Anna tells Solomiia about Sunday’s kiss and Friday’s date. Solomiia read subtitles to Taras on Sunday. Maksym picked up his print and wants a larger one. He invites Anna over before Friday’s film. She offers the spirit level. The photograph is still private. The bakery opposite the cinema is the one mentioned on Sunday.
- **The question changes hands.** Two receipts, UAH 60 each for 5 km. Solomiia’s 7 km partner receipt breaks Anna’s assumption. Pause before the hint. Dividing by distance gives an average. Dispatch confirms order 41 by distance and 42 at the partner rate, unchanged for Thursday. The dry daytime estimate is UAH 72 + 60 = 132. Ihor confirms the export loses the selected rate. Keep the historical charge distinct from the next quote. The hypothetical 65 is an exercise.
- **Friday.** Two seats in row seven for Sunday’s unfinished mystery. See the date below.

## Thursday · Anna’s review

Shared wording seems worth the whole design → no order exists for the preview → Anna fears copying text if she drops the service → Maksym asks about the napkin → Anna tries two amounts and asks Marta Petrivna who pays → she rejects the fake channel and separates rendering from sending → test ten previews, one confirmation and a chat button. Use all five SOLID principles as questions. The example sends no real messages.

Maksym bought the frame, still empty on Thursday evening. Friday dinner at his place at 17:30 before the film. He bought a whole lemon.

## Friday · row seven

- At 17:30 Anna brings the spirit level. Maksym cooks hake and mash. Roman belongs to the neighbour. They hang the photograph at seated eye level on the kitchen wall. The smiling reflection stays in the print.
- They see the man step over Sunday’s puddle and into another. Maksym sits on the aisle, leaves early, waits in the foyer, then goes to the bakery. Anna stays to see the ending. Both wanted to walk out together. Neither has to pretend it was easy.
- They catch the tram. A station plan goes on the paper bag. They acknowledge being together. Maksym counts from Sunday’s kiss, Anna from Saturday’s invitation. Neither calls this a first date retroactively.
- **Promise kept.** The following Friday Anna chooses the film. No medical conclusion or new living arrangement follows from the date.

## After the date · a paid review

- Saturday. Dmytro offers Maksym his first paid assignment since coming home. They agree on one review on Monday, 09:00–12:00. No standing commitment or admin page. His fee stays private. He may show Anna the fictional example.
- Monday. Anna asks for a counterexample to the agent’s passing test. Previewing a current job triggers delivery in the simulation. Anna proposes copying the rule. Maksym recalls order 73. She cannot safely run the worker or keep two rules in sync. The station plan on the bakery bag helps her separate facts from storage. She states a port, he supplies an adapter. Transfer the exercise to a changed revision.
- 11:52. Maksym sends his review, declines Tuesday and offers Wednesday at nine to examine how jobs are claimed. Dmytro agrees that afternoon. No real messages, deployment or payment confirmed. Anna still chooses Friday’s film.

### Wednesday at nine · News Hub #two-workers → Unit of Work #olena

- Maksym takes Tuesday off. On Wednesday Dmytro brings buns to Maksym’s kitchen. Olena sees a screenshot of a test inbox and wonders which bus to take. The practice queue is separate from the morning digest. No live delivery.
- Dmytro trusts a check → two workers see “ready” → even ten checks leave a gap → the poppy seed bun → claim in one step → atomic conditional update → test rollback and retry with SQLite.
- A transaction can cover the claim and the outbox entry. A lost acknowledgement still requires an idempotent receiver. Question for Anna at the charity: what if a newer correction arrives before dispatch?
- Maksym stops work at noon and asks his university friend to stay for borshch.

### Thursday at Bread Basket · domain_events.md#correction

- The carrier moves the bread pickup from 10:00 to 11:00 at 09:04 and to noon at 09:37. Solomiia tells Taras eleven at 09:15. Anna reaches him by phone after the connection returns at ten. Only the replay uses a test inbox. Marta Petrivna needs the history for a review with the carrier.
- Anna trusts the agent’s latest-only filter → Solomiia cannot justify her answer → restoring the entry sends both times, deleting it loses the evidence → folder and noticeboard → Anna separates what happened from what to do → domain event, command and handlers → replay 3, 2, 3 and check both history and inbox.
- Friday morning Anna wants to learn Solomiia’s way of recording calls. Anna still owes Maksym a film choice. Iryna belongs to the old café exercise.

### The following Friday · domain_events.md#friday

- At Bread Basket Solomiia asks Anna what she would say to Petro. The bakery promised to ask him, and he made no promise. Anna calls back, reads her note aloud and agrees on a call by one. At 12:48 the bakery arranges Monday collection. Anna keeps the first note and adds a line. Monday pickup remains to be confirmed after the fact.
- At 17:30 Anna invites Maksym to a seven o’clock musical she has seen about eight times. Green dress, white shirt with a double crease. He asks her to leave the auditorium with him. She asks him to dance in the foyer. He asks for another dance to her singing. End there. No assumption about the rest of the night, their living arrangements or his recovery.

### Saturday after the musical · saturday.md

- Anna saves Maksym’s reply to her hoarse voice message. He sings two bars and whistles the rest. That afternoon he shows her where he took the courier’s photograph. The original stays private.
- Maksym recognises Anna by the way she hitches her bag up. She wants to catch the smile she once saw through a tram window. When the pain returns he asks to sit down at Smachno.
- Anna tells him about following a stranger to the market while Maksym was at the front. The familiar gesture was a thumb under a watch strap. The stranger needed a key cut. Keep the blue kiosk and yellow key in the memory.
- By the pharmacy she sees the smile and walks towards him, leaving her phone in her bag. She keeps the posed photo. No new arrangements for Sunday. Monday’s crate pickup is still pending.

### Sunday after the walk · sunday.md

- Maksym brings bread and eggs to Anna’s. He fears she is still waiting for his former self and quietly giving up her own plans. Anna admits she misses spontaneous trips. They imagine a train to Stryi. No tickets bought. The snow is a shared memory. Anna goes to the exhibition with Solomiia as planned. No diagnosis or promise of recovery.

### Monday at Bread Basket · Observer → CQRS

- The bakery collects the crates at ten. The driver is unnamed. Quantities in the exercise are fictional. Anna starts with Thursday’s fixed handlers → a temporary listener → moving the list leaves the same problem → lunch sheet → change membership independently → Observer → unsubscribe a display, keep the count check and transfer to a river gauge.
- Editable totals → different requests yield 90 → adding a count still loses identity → where does Marta Petrivna sign? → separate overview and specific decision → CQRS → approve C only and try a repeat, then consider a daily mean. A–D are exercises, not charity payments. Iryna appears in old café material only.

### Tuesday after CQRS · foundations/four_questions.md

Anna already knows the vocabulary. She has to find the boundaries herself. Each line tracks conviction → contradiction → impasse → hint → discovery → name → transfer.

- Both bodies measure 72 → one trolley hits the frame → both measurements check out → paint on the tyre → choose a dimension for the decision → abstraction → clearance and turns.
- Call the attendant → his phone rings in the drawer → a test has to wait for lunch → Solomiia answers a banana → ask for centimetres or unknown → dependency injection → date of a fare discount.
- Each lunch inherits the previous extras → tea and map are wanted separately → reversing the order fails too → separate trays → combine independent parts → composition → caption and crop.
- Check the form → phone bypasses it → the answer survives erasing all four boxes → six beans → separate rule, procedure and channels → layers → last violin at a music school.

The six kits are a paper exercise. No actual issue, reserve policy or warehouse measurement is confirmed. The seven-step structure applies to this chapter only.

### Wednesday after the four decisions · creational/index.md#labels → factory_method.md#partner

- Taras spills tea on B7’s label. Preview says VAN, reprint says SHELF. Anna wants to copy three lines → Solomiia mentions the log → Anna cannot prove she found every caller → one address stamp → centralise object creation → simple factory → train label and exact historical reprints. For a prefix alone, a dictionary suffices. B7 leaves before lunch ends.
- In a partner’s exercise Anna tries to pass a function → no parameter → rewriting the job drops validation → three slips and the middle line → the inherited procedure asks the actual instance → Factory Method → reject blank IDs, then compare lab and museum. No partner deployment. Iryna’s five minutes belong to the café notebook. At 6 km the corrected times are 29 and 14 minutes.


### Thursday · creational/abstract_factory.md#b7

- B7 left on Wednesday. Solomiia writes on the back of a spare copy. Marta Petrivna asks about exchanging labels. North and South are exercise layouts, no deployment or missing goods.
- Anna blames the reader → both components match their samples → changing either breaks its own warehouse’s check → keys and locks → choose the source convention once → Abstract Factory → test both directions, a symmetric address and an unknown source. Print and frame sizes, gauge units and Tuesday’s tea and map test the limits of the analogy.
- Separate checks for the agreed printed sample and for the recovered address. Two mutually consistent errors can fool a round trip.

### Friday after the label exercise · creational/builder.md#route

- Marta Petrivna runs a paper exercise before Taras leaves. Six kits, stops A and B. No real load or delivery is confirmed. Solomiia brings out her project defence notes.
- Validate all six immediately → four cannot be saved → disabling validation lets Taras leave with an incomplete sheet → notes versus the slide → keep a draft and issue an independent sheet → Builder → revise 4+2 to 3+3, then try a map, photo book and cinema ticket.
- A new route does not replace the sheet already in the driver’s pocket. Maksym suggests a programme of five short films. Anna accepts. Whether they attend or stay is open. The old café order belongs to the teaching example.

### Friday before the cinema · creational/prototype.md#week

- The morning’s immutable Route remains intact. Anna and Solomiia work on a test version of the weekly plan with nested lists. No actual route, approval or delivery record changes.
- Different week numbers prove independence to Anna → C appears in both Fridays → two plans but how many Fridays? → two keys open one storeroom → trace references to the point of mutation → shallow and deep copying, then Prototype → isolate the stop lists, reset approval and test maps, shared captions and ticket reuse.
- Marta Petrivna never approved next week. The copied tick is the error. Check the signed record before reconstructing the old plan. Maksym has arrived and offers tea. Anna asks for no lemon. Monday’s opening looks back at the screening.

### Monday · creational/singleton.md#reserve

- On Friday Anna and Maksym watched two of the five shorts. Anna suggested leaving to talk about the second. On Monday Maksym sends two views of a bench to continue their argument. The second photo is taken sitting down. No conclusion about his recovery.
- At Bread Basket Anna wants one rule for the screen and printout → the regular test sees five instead of six → two identical calls need a history to explain them → Solomiia tares the kitchen scales → the reserve survives the test → Singleton, hidden dependency and shared mutable state → pass a policy explicitly, reverse the tests and transfer to printer, rainfall maps and ticket sales.
- Both reserve settings are exercises. No kits were issued. The café rates are from an old example.

### Tuesday after Singleton · creational/comparison.md#repeat

- Marta Petrivna needs a call sheet for Wednesday. In the exercise B precedes A because of the gate. Tuesday’s two and four kits and signature are illustrative. Solomiia only pretends to dial. Whether B or just its gate is closed remains unresolved.
- Anna would keep all five proposals → three green checks conceal prefilled answers → a full copy invents consent, a blank sheet loses order → Taras covers the quantities with a ruler, Solomiia points at the signature → copy the ordered stops only → selective Prototype in one function → reverse the order, test zero versus unknown, reconsider Builder for a final route.
- No global current sheet, inherited print process or family of labels is required. No delivery or approval for Wednesday.

### Wednesday at 08:40 · structural/adapter.md#gate

- Solomiia calls B. Hinges on the vehicle gate are being replaced. The point is open and requests two kits. Someone will meet them at the side gate by the pharmacy. No final approval or delivery is shown. Solomiia marks coffee for two on Taras’s sketch.
- Anna trusts the zero → the call yields two → yesterday’s two would pass by luck and the same gate status admits three answers → Taras asks only about driving through → separate access from demand → Adapter translates known fields, the use case chooses the next step → try a second source, a renamed key, ticket availability, gauge zeros and map distances.
- B in the example is the partner record before the call. X, Y and Z are synthetic. The side gate note remains on paper. The old map price is a café exercise.

### Thursday · structural/bridge.md#gate-notices

- Solomiia keeps two cardboard sleeves from coffee with Taras. He drew the side gate on one. She asks him to show her the café again on Friday even though she knows the way. The Friday meeting remains open.
- Anna trusts a class per pair → chat and paper disagree → organising by rows scatters column changes and vice versa → read the same directions aloud and text them → slide the two strips independently → Bridge via composition → add the board and quantity, check nine combinations and try a photo studio, a basin map and a one-off note.
- The demo uses three internal preview channels only. The time is fictional, nothing is sent. The corridor board is a separate permissions question. No new approval or delivery is implied.

### Friday · structural/composite.md#bookmarks · proposed in [#48](https://github.com/NikoriakViktor/python-architecture-patterns/pull/48)

- Solomiia chooses the longer walk to the café with Taras. Back from coffee, they help Anna count bookmarks for a library reading. This is separate from the kits for B. No delivery or approval is implied.
- Anna trusts one envelope per book → repacking leaves four on paper and five in her hand → flattening loses the librarian’s box, handling each level requires opening it → Taras only needs a number → a book answers one and a group adds the same answers → Anna recognises Composite in Maksym’s old notes → tasting menu, file sizes, concert transitions and a guest who belongs to two groups.
- On the reverse of the menu page Anna finds a night fare and a note to ask her about dogs. Maksym asks if he can ask now. Her answer is open.

### Friday evening · structural/decorator.md#night-fare · [#49](https://github.com/NikoriakViktor/python-architecture-patterns/pull/49)

- Anna loves dogs. Maksym promised to walk his neighbour’s dog on Saturday. Anna accepts his invitation and asks him to bring the blue pencil. The walk is still ahead. The fares belong to Iryna’s old exercise.
- Anna trusts two tested subclasses → 255 instead of 230 → reversing the bases leaves a growing list of combinations, erasing the fare loses the daytime quote → Maksym remembers the tracing paper → each layer reads and returns a price and description → Decorator → seat, reversed order, photo prints, coffee without extra classes and a fare floor.
- Taras ordered on the website. Solomiia repeated the order in the bot. She asks why she has an order number but no milk reservation. The cause is still open. The borscht in Facade is a separate exercise.

### Saturday · structural/facade.md#two-coffees · [#50](https://github.com/NikoriakViktor/python-architecture-patterns/pull/50)

- Both coffees in the photo are real. Taras gave Solomiia his and took a black coffee. The three unopened sugar packets return in his note. The bot skipped the reservation. No live service was changed in the scene.
- Anna trusts the order number → only Taras has a stock record → appending the missing step comes too late and three checklists drift apart → Maksym collects prints on the promised walk with his neighbour’s dog → Anna writes one customer request on the ticket → Facade → two clients, five subsystems, unavailable stock and declined payment, library, flood map and a lamp that needs no extra class.
- The 155 UAH borscht and uzvar exercise is separate. Anna kept the blue pencil. Maksym left the third angle on the bench up to her. Their next meeting remains open.

### Sunday and Monday · structural/flyweight.md#one-taxi · [#51](https://github.com/NikoriakViktor/python-architecture-patterns/pull/51)

- On Sunday Anna takes the third view from the bench. Two sleeves and the blue pencil are in the frame. On Monday Solomiia shows the owl Taras stamped on her library card. On their bookmarks he suggests seven and she writes 6:45 because she wants to arrive first. Their meeting is still ahead.
- Anna shares the entire marker → one click circles three cars → copies and ride IDs lose the savings, coordinates coincide at the pharmacy → the owl on the card → Anna circles the impression and leaves the stamp alone → Flyweight → two styles, full point sets, tickets, glyphs, river gauges and selection per window.
- The 100,000 points form a synthetic grid. The measurement covers Python. Iryna relays the partner’s complaint about repeated menu requests. The cause remains open.

### Monday evening · structural/proxy.md#menu-calls · [#52](https://github.com/NikoriakViktor/python-architecture-patterns/pull/52)

- At 6:45 Solomiia sees an empty chair. Taras arrived at 6:30 and went out for flowers. He had already asked the barista about the pie. Maksym sends thumbnails of the three bench photos. Anna asks to print the third with the empty path intact. No print yet.
- Anna trusts the page cache → one page request plus fifty bot requests → a shared rendering loses a format, two copies can drift → the barista remembers the kitchen’s answer → Anna keeps dishes before formatting, checks the contract before disclosure and defers service creation like fetching the original photo → Proxy → two callers, revoked permission, cake after invalidation, archive, reading room and rainfall tiles.
- The counters and contract revocation are simulated. In review Anna writes “Decorator” and Maksym asks “Proxy?”

### Tuesday · structural/comparison.md#intent · [#53](https://github.com/NikoriakViktor/python-architecture-patterns/pull/53)

- Anna calls retry a Decorator → Maksym points out access control → the same line supports both answers and a counter cannot explain intent → Maksym waits for her to ask for the missing document → Anna requests the original brief and asks what the caller loses without the wrapper → she names patterns by intent → breakfast, two refusal signals, photo lab and four flood map changes.
- Iryna wants retries removable independently of logging. Maksym invented the single representative requirement. These are two readings of the menu exercise.
- Taras left Solomiia a cookie in a bag marked “Until eleven”. Maksym brought the third print with the empty path intact. Anna wrote “Tuesday” and “Finally in the same frame” in blue pencil. Solomiia asks who tells the barista about cancellation while the oven warms up. No actual cancellation.

### Tuesday after the review · behavioral/index.md#breakfast · [#54](https://github.com/NikoriakViktor/python-architecture-patterns/pull/54)

- Anna raises her hand and the barista stops the grinder. Solomiia was only asking. Her breakfast is still on. Tickets 17–21 are fictional. Iryna’s exercise allows automatic cancellation only while an order is queued.
- Anna trusts the oven temperature → one oven but coffee is already ground for No. 18 → announcing too early can mislead, changing state silently leaves a second click unable to recover the message → Maksym asks about “print” and “printed” → Anna separates checking, acting and notifying → behavioral patterns, motives for State and Command, a simple Observer → log, listener failure, theatre, library and river gauge.
- Half the cookie is saved for Taras. A crumb remains on the signed print. Move from cancellation to the checks before accepting an order.

### Tuesday after breakfast · behavioral/chain_of_responsibility.md#first-refusal · [#55](https://github.com/NikoriakViktor/python-architecture-patterns/pull/55)

- Taras comes for his half of the cookie and puts Solomiia’s “For you” in his phone case. Three strips of the bag remain. Maksym holds one down in the draught. Anna keeps the crumb from the photograph in the corner of the envelope.
- Anna trusts nested checks → no answer at night and different priorities at the counter and payment review by day → one order cannot serve both, copies duplicate rules → Maksym notices that only the ticket moves → Anna moves the strips and leaves the last face down → Chain of Responsibility → traces, pickup, a stop test, full report, cinema, library and river gauge.
- At 13:00 the address is 18 km away and payment is unconfirmed. Review only reads a flag. The 12 km limit is hypothetical. In the next exercise a dispatcher adds uzvar to the wrong order. Reversing checks does not undo the action.

### Tuesday after the checks · behavioral/command.md#two-drinks · [#56](https://github.com/NikoriakViktor/python-architecture-patterns/pull/56)

- Anna trusts the text log → she removes the first drink though the total looks right → two previous addresses yield the same log entry for Obolonska → Maksym recalls photographing the hooks before removing the wire → Anna folds a slip with a request and space for the previous value → Command → queue, history, Undo, messages, editor, photo printing and a polygon vertex.
- The order is fictional. Solomiia imagines the first drink already served. History is in memory. Redo remains an exercise. Taras takes “For you” out of his phone case. Maksym writes “Return to Anna” on the envelope. Breakfast is planned for Wednesday at ten. Maksym has the envelope. The meeting is still ahead.
- Iryna wants to write her own night offers for orders over 500 and for VIPs.

### Wednesday at 10:00 · behavioral/interpreter.md#daytime-vip · [#57](https://github.com/NikoriakViktor/python-architecture-patterns/pull/57)

- Maksym returns the envelope with a tick at breakfast. They finish their syrnyky before Iryna arrives. VIP status and 200 UAH are hypothetical. Anna agrees to meet tomorrow without an errand. Time and place remain open. Solomiia arrives first at the café and sends a photo of two cups and two notes.
- Anna expects word substitution to suffice → two answers for a daytime VIP → all night examples agree but a spoken pause changes the meaning → Maksym suggests an envelope marked “Open only at night” → Anna moves VIP outside and draws two trees → grammar, parser and Interpreter → threshold, invalid input, cinema, library and river gauge.
- Iryna chooses “night and (total > 500 or vip)”. Night is required. The report shows district names instead of available drivers.

### Wednesday after breakfast · behavioral/iterator.md#bookmarks · [#58](https://github.com/NikoriakViktor/python-architecture-patterns/pull/58)

- Anna trusts values() → groups and an empty list instead of names → a shared position costs the bot its first name, restarting costs it the second → two owl bookmarks → one book with a position per reader → Iterator → explicit class, yield, empty districts, river gauge, audio guide and scratched prints.
- The driver names are illustrative. Solomiia and Taras take turns reading one book. He returned her bookmark on Tuesday. She sends a photo of her warning about page 84. Maksym and Anna arrange to meet on the bench with a book at ten on Thursday. The meeting is still ahead.
- Iryna sees the drivers again, but the restaurant, driver and customer call each other. Who coordinates a change in departure time remains open.

### Wednesday and Thursday · behavioral/mediator.en.md#departure · [#59](https://github.com/NikoriakViktor/python-architecture-patterns/pull/59)

- Anna trusts direct calls → the former driver gets the update → the chat contains every message, yet how can anyone promise Olena a time when “confirmed” could mean either 12:20 or 12:35? → Maksym loses his driver card and asks who he can play → Anna gives him a desk, numbers proposals and checks the sender → Mediator → driver replacement, two deliveries, theatre cues, an online class and a flood map.
- They rehearse a change in departure time. At ten on Thursday Anna and Maksym share the book on the bench, open at page 83. Taras calls Solomiia himself and waits to hear her read the last line aloud.
- After the meeting Iryna forwards Olena’s request to restore an earlier version of her basket.

### Thursday after the bench · behavioral/memento.en.md#opening · [#60](https://github.com/NikoriakViktor/python-architecture-patterns/pull/60)

- Anna gives the basket another name → a shallow copy shares the quantity and copying dishes alone brings back LUNCH instead of HOME → how can history restore every detail without becoming a second basket? → Maksym asks about the keys in her coat at the cloakroom → Anna spots the limit of the analogy, the basket stays in use so it packs and reads its own independent copy → Memento → opening checkpoint, three steps back, voice recorder, photo editor and flood map.
- Anna reconstructs Olena’s account in a test basket. It opens with one bowl of borshch and HOME. The two spoons are a separate note. Solomiia sends Taras the first take with her laughter on page 84. He asks to hear the rest in person. Maksym wants to finish reading with Anna tomorrow. Friday at ten is free, but Anna has yet to answer.
- After restoration the badge still shows three instead of one. The Observer link revisits the existing Monday scene with the crates.

### Thursday after restoring the basket · behavioral/observer.en.md#badge · [#61](https://github.com/NikoriakViktor/python-architecture-patterns/pull/61)

- Anna redraws the badge from a button → three Undo steps and a temporary preview bypass the fix, polling means 600 requests in ten minutes → the screen knows what to show, the basket knows when the count changes, how can they connect to windows that do not exist yet? → Maksym recalls the lunch sheet → windows register and remove their own callbacks, the snapshot restores dishes and code while listeners stay current → Observer → badge, one-shot voice callback, preview and station display.
- Two bowls and a drink make three portions. Restore leaves one. Changing the code leaves the count alone. The Monday crate scene at #crates remains a flashback with a separate entry point from the Bread Basket storyline.
- Solomiia’s photo shows two cups and an owl. Taras laughed first at the very same spot. Anna confirms Friday at ten on the same bench. Maksym will read. The meeting is still ahead. Iryna brings two receipts for the same amount, with cooking already under way for the second. Next, State and the terms of cancellation.

### Thursday evening · behavioral/state.en.md#receipts · [#62](https://github.com/NikoriakViktor/python-architecture-patterns/pull/62)

- Anna trusts one condition → the courier has the bag yet the button refunds everything → how can the order respond differently while Olena keeps the very same object? → Maksym asks about the headphone button → swap rule cards while holding the receipt → State → two receipts, repeated cancellation, lift and library.
- Both practice receipts are for 300 UAH. Refund 300 before cooking, 150 during cooking, reject cancellation in transit. Solomiia finished page 84 and Taras asked her to start again. Anna keeps the reminder card in her book. Maksym will read at ten on Friday. The meeting is still ahead.
- Iryna offers two rates for the same new order. Next, Strategy.

### Thursday after the two receipts · behavioral/strategy.en.md#rates · [#63](https://github.com/NikoriakViktor/python-architecture-patterns/pull/63)

- Anna covers New with Partner → cancellation terms disappear and a hardcoded night price of 60 ignores the rise from 40 to 46 → how can the calculator use a formula it has never seen? → Maksym asks her to sort receipts by amount and time → Anna passes the function itself like a key in sorted → Strategy → weekends, different partners, drivers and open routes.
- Iryna’s exercise adds 50% at night. The charity’s napkin recalls a separate contract. Add 20% to the drive, then 30 UAH for rain, giving 102 instead of 108. State governs allowed actions, Strategy supplies a formula and Decorator adds a surcharge.
- Taras meant rereading the whole book. Solomiia’s photo shows two owls on page one. On Friday at ten Maksym will read from where Anna stopped. The meeting is still ahead. Iryna brings two different outcomes for empty reports. Next, Template Method.

### Thursday and Friday at ten · behavioral/template_method.en.md#empty-reports · [#64](https://github.com/NikoriakViktor/python-architecture-patterns/pull/64)

- Copy the check → the drivers’ report crashes and crates would need a third copy → a helper knows how to check, but who keeps the calculation from running too soon? → Maksym offers a crate return form → Iryna’s finger bypasses the calculation and Anna gives one run() control of the sequence → Template Method → two reports, crates, a photo lab and a river gauge.
- Empty rows, zero rides and a read failure have distinct outcomes. On the bench at ten on Friday Maksym starts one sentence early. Anna holds the page down and asks him to keep reading. Solomiia drew the owl in the margin and Taras added a second cup.
- Back at Bread Basket, Anna and Solomiia use two old labels sent by Iryna as a teaching example. Marta Petrivna needs two views of donated lunches. Anna is the foundation’s analyst throughout.

### Friday after the bench · behavioral/visitor.en.md#packing · [#65](https://github.com/NikoriakViktor/python-architecture-patterns/pull/65)

- Anna plans two methods on each item → an old exercise missed calories for drinks → how can external reports avoid repeatedly identifying each item? → Solomiia recalls directing visitors to the accountant’s office → each item routes the call and the visitor supplies the operation → Visitor → packing, reporting, timing, museum, map and a new kit type.
- At Bread Basket, Marta Petrivna gives Anna, the foundation’s analyst, and Solomiia a task. Two portions and one bottle. Future kits count as one package for packing and by contents for reporting. Iryna owns Smachno. Her labels and Anna’s old notebook are teaching material only. Anna no longer works at the café.
- Taras picks the next book. Anna tells Maksym that Solomiia gave the hint this time. Next, Marta Petrivna asks about changing a calculation, changing a request and announcing a collection.

### Architecture continuity · [PR #66](https://github.com/NikoriakViktor/python-architecture-patterns/pull/66)

- Anna works as an analyst at Bread Basket. Marta Petrivna sets the task. Iryna owns Smachno, a partner. Breakfast visits, memories and sample transactions do not put Anna back on staff. In the Unit of Work exercise the courier named Taras is a test record, not a new occupation for Solomiia’s Taras.
- The first meeting after Maksym’s return opens the book. Follow the weekday links through Dmytro’s offer and the correction, the crates, Monday’s subscriptions and Tuesday’s carts. The table of contents follows topics. The Monday scene in Observer is also a diary entry inside a later Thursday.
- Tuesday and Wednesday breakfasts take place as guests. After Thursday’s reading Anna returns to the foundation. Iryna visits for a workshop, calls the kitchen about the spoons and uses sample receipts. Maksym joins after working with Dmytro. Friday at ten he reads on the bench. Solomiia and Taras share the book, owl bookmarks and the drawing of a second cup. Keep both couples’ scenes distinct.
- Preserve the learner’s conviction, contradiction, impasse, hint, discovery, name and application. A change of setting must never answer the question for Anna.

### Bread Basket · 1 · [Request log, UK/EN #69](https://github.com/NikoriakViktor/python-architecture-patterns/pull/69)

The next working day after the Friday packing sheets. Solomiia finds the caller. In the evening the team replays the shift with cards. No one waits while they write code. Anna works as the charity’s analyst. Marta Petrivna sets the task. This is a callback queue, never a decision on eligibility.

1. Anna trusts one chronological list.
2. The driver is leaving. Changing the shared sort puts a different number under Solomiia’s cursor.
3. Two copies leave Anna with two threes to correct. She cannot say which sheet owns the quantity.
4. Solomiia keeps two places in the book she reads with Taras.
5. Anna moves both bookmarks to one sheet. “First” answers a question.
6. Only now does she name Strategy. Two functions supply keys. Registration stays a single operation.
7. A tie, reversed input, a duplicate, a warehouse view and two identical choices after A-01 leaves the waiting list.

Taras likes hearing Solomiia read aloud. The owl is hers to draw. Red mittens recall Sunday’s painting. Maksym works with Dmytro on News Hub. Next, Marta Petrivna and Solomiia both see B-02. Neither has a recorded claim. Keep the distinction between a request, a reservation and a handover.

### Bread Basket · 2 · [I’ve already taken it, UK/EN #71](https://github.com/NikoriakViktor/python-architecture-patterns/pull/71)

Same evening at the charity. The team is still using cards. B-02 is a callback, with no evidence of contact or delivery.

1. Anna trusts a grey button and a last check.
2. Both operators see OK. Only M remains.
3. How can two true answers produce two permissions? Even the last check can go stale.
4. Solomiia asks for the blue corner itself.
5. Anna moves the condition into the write and counts the changed rows.
6. Race condition, atomic update, then a transaction for the owner and log entry.
7. Replay B-02. Break the log for C-03 and retry after rollback.

Solomiia’s hand on Taras’s sleeve explains the owl’s third foot. Maksym buys both red mittens. Anna takes his free hand. The next morning B-02 needs two kits and C-03 seven. Stock is eight. Preserve the requested quantities. Nobody has approved a partial allocation yet.

## Session queue

- [ ] **01 · news_hub.** Frame the present day after Dmytro’s story. Resolve Maksym’s role, access and schedule. Keep his return out of the 2022 origin scene.
- [ ] **02 · python-architecture-patterns.** Connect the return to dispatch. Revise the introduction and Strategy. Keep the month between requests, explain the tariff changes and let Anna pose the hard question.
- [ ] **03 · foundations and 23 GoF patterns.** Start with SOLID and the choice between a function and a class. Cover 5 creational, 7 structural and 11 behavioural patterns. Record first attempt, changed requirement, aporia, alternative and cost for each.
- [ ] **04 · architecture.** Follow one order through the domain, Repository, Unit of Work, events, worker and redelivery. Distinguish rolling back data from recalling a sent message.
- [ ] **05 · agents.** Keep the UAH 155 and Telegram cases. Anna defines evidence of completion, permission boundaries, a dependency test and a stopping condition. Let Maksym change his mind too.
- [ ] **06 · site.** Clarify perspective in exams 16–18. Reconcile cast page, maps, practice, exams and descriptions after merging the scenes. Test execution and progress in both languages.
- [ ] **07 · review.** Read dialogue alone in sequence. Check both romances, timing, voice, prior knowledge and all seven steps. Review code, tests and links separately.

Start by checking current main and open PRs, then read the scenes on either side. Work in both languages across Markdown, notebooks and related exercises where applicable. Preserve URLs and anchors. Record the PR, what the character learned, an outstanding promise and the next scene below. Move proposals into established continuity after merge.

### Log

- 2027-01-01 · audit and first two sessions. The opening scenes have merged. Check the breakfast PRs before closing the continuation.

- 2027-01-01 · [Composite #48](https://github.com/NikoriakViktor/python-architecture-patterns/pull/48). Anna can ask one question of an item or a group. Next, pick up Maksym’s question and the night ride with a pet in Decorator.
- 2027-01-02 · [Decorator #49](https://github.com/NikoriakViktor/python-architecture-patterns/pull/49). Anna keeps the original quote while adding options. Next, compare checkout paths in Facade. The Saturday walk is pending.
- 2027-01-02 · [Facade #50](https://github.com/NikoriakViktor/python-architecture-patterns/pull/50). Anna separates the request from the steps behind it. The third angle is open. Next, Flyweight and 100,000 ride markers.
- 2027-01-02 · [Flyweight #51](https://github.com/NikoriakViktor/python-architecture-patterns/pull/51). Anna separates the shared style from selection. The café meeting remains open. Next, trace menu requests in Proxy.
- 2027-01-02 · [Proxy #52](https://github.com/NikoriakViktor/python-architecture-patterns/pull/52). Anna controls access without changing either caller. The print is pending. Next, resolve the review by comparing four wrappers.
- 2027-01-02 · [Adapter, Decorator, Proxy, Facade #53](https://github.com/NikoriakViktor/python-architecture-patterns/pull/53). Anna asks for the brief before naming the pattern. Next, who can cancel breakfast and who needs to know?
- 2027-01-02 · [Behavioral patterns #54](https://github.com/NikoriakViktor/python-architecture-patterns/pull/54). Anna separates cancellation from message delivery. Taras’s half is still in the bag. Next, Chain of Responsibility.
- 2027-01-02 · [Chain of Responsibility #55](https://github.com/NikoriakViktor/python-architecture-patterns/pull/55). Anna separates rules from order and stops at the first refusal. Next, undo the misplaced uzvar in Command.
- 2027-01-02 · [Command #56](https://github.com/NikoriakViktor/python-architecture-patterns/pull/56). Anna separates pending requests from completed actions. Breakfast at ten remains open. Next, Interpreter and night offers.
- 2027-01-02 · [Interpreter #57](https://github.com/NikoriakViktor/python-architecture-patterns/pull/57). Anna separates grouping from evaluation. Tomorrow’s meeting is open. Next, Iterator and drivers by district.
- 2027-01-02 · [Iterator #58](https://github.com/NikoriakViktor/python-architecture-patterns/pull/58). Anna separates the collection from traversal state. Thursday on the bench is pending. Next, Mediator and dispatch.
- 2027-01-02 · [Mediator #59](https://github.com/NikoriakViktor/python-architecture-patterns/pull/59). Anna separates coordination from participants. Next, restore Olena’s basket in Memento.
- 2027-01-02 · [Memento #60](https://github.com/NikoriakViktor/python-architecture-patterns/pull/60). The basket owns its snapshot. Revisit Observer through the stale badge. Friday is still open.
- 2027-01-02 · [Observer #61](https://github.com/NikoriakViktor/python-architecture-patterns/pull/61). Current listeners see the restored count. Friday is confirmed. Next, State and two receipts.
- 2027-01-02 · [State #62](https://github.com/NikoriakViktor/python-architecture-patterns/pull/62). Same order, different rules. Next, Strategy and two rates.
- 2027-01-02 · [Strategy #63](https://github.com/NikoriakViktor/python-architecture-patterns/pull/63). Two rates for one trip. Next, Template Method and empty reports.
- 2027-01-02 · [Template Method #64](https://github.com/NikoriakViktor/python-architecture-patterns/pull/64). Friday reading on the bench. Next, Visitor and two labels.
- 2027-01-02 · [Visitor #65](https://github.com/NikoriakViktor/python-architecture-patterns/pull/65). Anna works at Bread Basket. Next, compare the behavioural patterns.

### Bread Basket · 3 · [Nine out of eight, UK/EN #72](https://github.com/NikoriakViktor/python-architecture-patterns/pull/72)

The next morning. A rehearsal with cards. Anna is the charity’s analyst. The community must agree to a partial allocation.

1. Anna trusts a separate check on each row.
2. Both requests pass. The shelf holds minus one.
3. Erasing nine loses demand. Keeping it in the promised column is impossible too.
4. Follow a single shelf shared by both requests.
5. Keep demand at 2 + 7 and reserve 2 + 6 after approval.
6. Stock aggregate and invariant. Total reservations cannot exceed stock on hand.
7. Reverse the order of the communities. Test concurrent attempts.

Two pens for the tree under the owl. The receipt in the right red mitten suggests Thursday after six. Anna replies “Me too”.

### Bread Basket · 4 · [Who signed for the four kits? UK/EN #74](https://github.com/NikoriakViktor/python-architecture-patterns/pull/74)

After lunch, same rehearsal. Tomorrow’s trip is acted out on the table. Thursday is still ahead.

1. Anna adds the quantity from every confirmation.
2. A repeated photo doubles the count. Removing matches hides a genuine second trip.
3. Two envelopes yield identical rows. Anna cannot choose between totals that each fit a different history.
4. Go back to the originals. Unfolding the corner reveals a number.
5. Anna numbers each load before departure. The driver relays the community representative’s signature.
6. Idempotency. The ticket number survives a retry.
7. T1, T1, T2 give 4, 4, 6. A separate card with three accepted out of four exposes a limitation.

Taras draws the branch. Solomiia reads a familiar chapter between two mugs. Anna and Maksym settle on a walk instead of the cinema. She asks him to hold her hand again. Next, a wet box comes back to the warehouse. Can it go out again?

### Bread Basket · 5 · [The wet box, UK/EN #75](https://github.com/NikoriakViktor/python-architecture-patterns/pull/75)

End of the same rehearsal, before Thursday. Replay T1 using the separate “Accepted three” card. No full receipt in this version. T2 has yet to leave. Anna is still the charity’s analyst.

1. Anna adds the returned kit to the four on the shelf.
2. All four are reserved. The fifth is wet. Marta Petrivna asks for one.
3. Five promises a wet kit. Four loses the driver’s return. Anna cannot sign both reports.
4. The clerk asks her to hold the inspection sign. A signature yesterday, a move to the shelf today.
5. Anna separates the counts, tests direct Enum assignment, draws arrows and labels events.
6. Finite state machine. A table covers three transitions. Reconsider State classes if behaviour diverges across states.
7. Rejection followed by a late shelving event. Test rollback separately.

Taras has carried the next book for two days. The owl on the bookmark starts as a ring left by a mug. Maksym answers Anna’s request to hold hands. A red mitten, Thursday’s walk still ahead. Next, two evening reports and the question of who changed the count.

### Bread Basket · 6 · [Who changed it? UK/EN #76](https://github.com/NikoriakViktor/python-architecture-patterns/pull/76)

The morning after the wet box. Thursday’s walk is still ahead. Yesterday’s reports show four kits at 17:00 and five at 17:23. Neither the actor nor a link to T1 can be established. The staff IDs belong to a new rehearsal.

1. Anna trusts her memory of who was last at the computer.
2. Solomiia only printed the report. Two inspection histories produce identical cards even with a last editor field.
3. Anna cannot fill in yesterday’s fields without guessing. She retracts the suggestion in front of Marta Petrivna and apologises to Solomiia.
4. The key register retains both entries.
5. Anna records successful changes separately. Solomiia notices that a refused command left no record among the facts.
6. Audit log, domain event, Event Sourcing. Replaying a single ticket can reconstruct the return state but cannot establish total stock.
7. A failed insert, competing updates and a retry. Keep the actor whose operation succeeded.

Under the owl in the new book Taras wrote “For Solomiia”. She added “and Taras”. Two mugs. The receipt is still in the right red mitten. Maksym wants to sit with Anna on the bench opposite the cinema. That evening Solomiia is unsure whether she sent the coordinator a message. Sending remains unconfirmed.
