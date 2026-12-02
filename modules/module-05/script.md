# Module 5: Data, Ontologies & Integration - Video Script

**Target duration:** ~33 minutes (8 short videos). The capstone intro and instruction videos are in `modules/capstones/`.
**Module:** 5 of 7
**Presenter:** Sanjay Somanath (everything recorded on camera)
**Content partner:** Steve Brown
**Recurring case:** the 20-building campus and its chemistry building. **Sam** (the university's digital twin developer) builds the twin and leads this module. **Alex** (facility manager) is the domain expert. **Robin** (city energy planner) comes in once. The occupants of Lab 3 stay unnamed. All three are they/them.
**Module learning outcomes:** MLO5.1 explain what makes ontology-driven twins different · MLO5.2 design an ontology shaped around processes and existing data · MLO5.3 apply data integration principles · MLO5.4 assess how AI can help draft, map and query an ontology, and how to check it

> **Cues**
> `[SLIDE: title]` is when a slide comes up. The text under it is what I say.
> `[CAM: full]` me full screen, no slide. `[CAM: corner]` slide with me in the bottom-right corner. `[CAM: off]` slide only, voice over (diagrams and animations that need the whole screen).
> This is a guide to talk from, not a text to read word for word. Say it your own way.

---

## Video 5.1: Lab 3 Is Too Hot Again [~3 min]

[SLIDE: Module 5 intro] `[CAM: off]`

`[CAM: full]`

Welcome back. Module 4 ended on a strange problem. Everything lined up on the map, but the twin didn't know that "Lab 3" in the BMS, "Room C3.012" in the BIM and "Building 7" on the city's map were the same place. This week is about fixing that. And this week we're going to look at the building from the side of the people who actually use it.

[SLIDE: Lab 3 is too hot again] `[CAM: corner]`

So, it's a Tuesday afternoon, and someone working in Lab 3 opens the campus app and writes: "The lab next to the stairs on floor two is too hot again." Third time this month.

Alex forwards it to Sam with one question: why can't the twin see this coming?

Sam goes looking. The complaint says "the lab next to the stairs". The booking system calls the room CHEM-2.12. The BMS calls it Lab 3. The BIM calls it C3.012. Four systems, four names for one room. So the complaints, the temperatures and the bookings never meet.

Sam gives the room one identity, links the four names to it, and puts everything on one timeline. And the pattern is right there. Lab 3 gets too hot on the afternoons it's booked for a full class.

[SLIDE: Nothing is broken] `[CAM: corner]`

Now here's the interesting part. Sam checks every asset. AHU-2 is running. The sensors are fine. The booking system works. Every single thing reports OK.

Nothing is broken. What's failing is a process: keeping the room comfortable while people are in it. And no system models that process. AHU-2's schedule just assumes the lab is half empty.

[SLIDE: Twin the process] `[CAM: corner]`

So here's the idea for this week: don't just twin the asset, twin the process. Keep that in your head, because it's going to come back in every video.

`[CAM: full]`

In Module 2 we said an integrated twin shares one vocabulary, an ontology. This week you'll see what that is, how Sam builds one, and how you'd build one yourself. Because that's your first capstone, and it starts this week.

---

## Video 5.2: What Is an Ontology? [~5 min]

[SLIDE: One adapter per pair] `[CAM: off]`

Before we get to Lab 3, let's look at why you'd want an ontology at all.

The campus has six systems: the BMS, room booking, the campus app, maintenance, the BIM and the energy meters. The obvious way to connect them is pair by pair. A bit of code that translates the BMS into the booking system's language, another one from booking to maintenance, and so on. For six systems that's fifteen of these adapters.

Then a new analytics tool comes along, and it needs to talk to all six. That's six more. And every time one system changes, every adapter that touches it breaks.

The other way is to agree on one shared vocabulary, and map each system to it once. The new tool costs one mapping, not six. Adapters grow with the square of the number of systems. Mappings just grow with the number.

[SLIDE: What is an ontology?] `[CAM: off]`

That shared vocabulary is an ontology. So what's actually in one? Let's build it up for Lab 3.

First, just names. Lab 3, sensor T-3, booking 4471, the complaint from Tuesday. That's a list. You can't do much with it.

Then classes, the kinds of things. Lab 3 is a Room. T-3 is a Sensor. 4471 is a Booking. Tuesday's message is a Complaint.

Then properties, the links between them. The room has a sensor. The booking is for the room. The complaint is about the room. Now it's not a list, it's a graph you can follow.

And then rules. Here's one: every room that can be booked has a working temperature sensor. Sam runs it, and it flags room C3.020. That's the study space added in the 2019 refit. Booked every day, never connected to a sensor. Nobody noticed, because no system knew both facts.

That's the moment an ontology stops being a glossary. Classes, properties and rules. That's it, really.

[SLIDE: Ontologies bend] `[CAM: off]`

And because of how it's built, it lasts.

When Alex wants to track air quality for the people in the labs, Sam adds CO₂ sensors to the ontology without touching anything that's already there. When AHU-2 is replaced, only that one item changes; its place in the graph stays the same. And when the physics building wants a twin, Sam reuses the same classes, so it starts from parts that already exist. And each building after that needs less new work than the one before. Hold on to that. In Module 6 you'll hear why that's where the money is.

---

## Video 5.3: The Method [~5 min]

[SLIDE: Tables or processes?] `[CAM: off]`

So how does Sam actually design one? Let's start with the shortcut everyone's tempted by.

Sam has an export from the booking system. It has tables: rooms, bookings, users, invoices. Why not make each table a class and be done?

Because then the ontology is a copy of one vendor's database. And when the university switches to a new booking system next year, nothing fits. The tables tell you how one system stores things. They don't tell you what the twin is for.

[SLIDE: Five steps] `[CAM: corner]`

So Sam starts from the other end, with five steps. I'll keep them in the corner of the screen as we go, because this is exactly what you'll do in your capstone.

One, the process. Pick one process the twin has to support. What does it achieve, who and what is involved, and how do you know it's working?

Two, the questions. Write down the questions the twin has to answer for that process. In ontology design these are called competency questions, and they're the best place to start.

Three, the concepts. The nouns in your questions become classes, and the verbs become relations.

Four, the diagram. Draw it.

Five, data and a check. For each class, say where the data comes from. Then go back to your questions and check that the ontology can answer every one.

[SLIDE: Step 1 · the process] `[CAM: off]`

Here's Sam doing it for Lab 3. Step one: the process is "keep full rooms comfortable". It involves the room, the people booked into it and AHU-2. And it's working if the room stays under 24 degrees while people are in it. So the measure is hours over 24 degrees while occupied.

Step two, the questions. Which rooms ran hot while they were full this week? Which complaints match a hot, full hour? Which bookable rooms have no sensor at all?

Step three. The nouns: room, booking, complaint, sensor, observation, and the process itself. The verbs: keeps, is for, is about, has sensor.

And notice that the process is a class too, with its purpose and its measure. Not just the things it uses.

[SLIDE: Four processes] `[CAM: off]`

Then Sam asks Alex which other processes matter for the people in the building, and gets four: keep full rooms comfortable, the one we just did; report a problem and get it fixed; find a room that suits you; and keep the labs safe, because Labs 2 and 5 have fume cupboards.

Those conversations matter more than they look. Sam also talks to the people who run each process, like the lab manager and the safety officer. A lot of what they know isn't written down in any system, and talking to them is how it gets into the ontology.

Sam runs each one through the same steps. Each process brings only the concepts it needs. And the ones they share, like Room and Booking, are used again, not copied. That's what holds the ontology together.

---

## Video 5.4: Drawing It [~5 min]

[SLIDE: Reading an ERD] `[CAM: off]`

Step four is the diagram. The usual way to draw one is an entity relationship diagram, an ERD, and it's what you'll hand in for Capstone 1, so let's read one properly.

Here's a small piece of Sam's, starting from the process. Boxes are entities, the classes: ComfortProcess, Room and Booking.

Lines are relations, and every line gets a name you can read as a sentence: the comfort process keeps rooms comfortable. A booking is for a room.

The little marks at the ends are cardinality: how many. A room can have many bookings, but each booking is for exactly one room. Get those right and you've written down rules without noticing.

Inside the boxes go the attributes. A booking has a start, an end and a number of people. The comfort process has its measure: hours over 24 degrees while occupied.

And names matter. Here's the same diagram with names like "Table1", "rel" and "data". It's the same structure, and nobody can read it.

[SLIDE: Don't start from scratch] `[CAM: off]`

Now, Sam doesn't invent all of this. A lot of it is already written down in published ontologies.

BOT, the Building Topology Ontology from W3C, covers buildings, storeys and spaces. Brick covers equipment, sensors and points, like AHU-2 and T-3. SOSA, also from W3C, covers sensors and observations. And RealEstateCore covers things like bookings and occupancy.

Put those together and most of Sam's diagram is covered. What's left, the comfort process itself, is the part Sam actually has to model. That's normal. You reuse the common parts and spend your effort on what's specific to your problem.

[SLIDE: One campus ontology on top] `[CAM: off]`

So how do you get from nothing to this? Sam picks the published ontologies that fit, and checks that they agree with each other. One calls it a space, another calls it a room, so Sam decides once what counts as a room. Then Sam ties them together with a small campus ontology on top. That's where the comfort process and the complaints live.

Each part underneath covers one area and can change on its own. When Brick brings out a new version, Sam updates that part, and the rest stays as it is.

[SLIDE: Standards you'll meet] `[CAM: corner]`

You'll also run into a few standards around this. W3C's RDF and OWL are the languages most ontologies are written in. buildingSMART's data dictionary, bSDD, gives shared definitions for building terms. And ISO 21597 is for linking documents and models together, for example a BIM model to its specs. You don't need the details now; they're in the readings, along with which ontologies fit at which scale.

And one last tip: start with version one, for one process, and add to it later without changing what's there. Your capstone is a version one.

And that raises a question worth settling early: who owns each part, and who decides when it needs to change? We'll come back to that in Module 6.

---

## Video 5.5: Beyond the Asset [~3 min]

[SLIDE: The same idea, further] `[CAM: off]`

Let's come back to "twin the process". In Lab 3, every asset was fine and the process wasn't. Here's the same thing at city scale.

Every traffic light works. Every road sensor reports. The buses are all running. And the bus to campus is still late every morning. Look at the assets and nothing is wrong. Model the process, getting people to campus on time, and you can see where it fails.

And there's a bonus. If you model the process, design, build and operate, the twin of the asset mostly comes for free. If you only model the asset, it's out of date the moment something changes.

The 2035 refit is a good example. Building it is a process too: say, the inspection of the new ducts before the ceiling closes. Model that, and when the contractor hands over, the operations twin gets an as-built that's already been checked.

And it doesn't stop at one inspection. The design reviews and the site work on the new lab wing are processes too. IFC describes what gets built. An ontology can describe how it gets designed and built, right alongside it.

[SLIDE: Services] `[CAM: off]`

You can go one step further and model services, the things people actually get from a building. Alex asks: what does comfort cost per square metre, in chemistry compared to the library? No single system can answer that. A comfort service that pulls together energy, temperatures and floor area can.

And services can reach past the campus. Remember Robin, at the city? Robin's district heating plan needs the heat demand of each building. Because Sam's ontology knows what's a building, what's a meter and what each meter measures, Sam can share exactly that with the city, and nothing else.

That's really the aim of building it this way. The knowledge sits in parts that others can reuse, like the physics building, the city or another campus, instead of being locked inside one twin.

[SLIDE: Relationships and processes] `[CAM: corner]`

So it always comes back to how concepts relate, and to the processes they're part of. The equipment matters, of course. But what makes a twin useful is the relationships you choose to model.

---

## Video 5.6: Getting Data In [~6 min]

[SLIDE: Sam's platform] `[CAM: off]`

So Sam has an ontology. Without data, it's just a vocabulary. Let's connect the campus.

Here's Sam's platform. The ontology's already there. On the left, the sources: the BIM, the BMS, the booking system and the campus app. Sam connects them one at a time, and each one fills in part of the graph. And watch the comfort measure for Lab 3, hours over 24 degrees while occupied, fill in as the sources arrive. That's the process from video one, now with real numbers.

[SLIDE: From ontology to live twin] `[CAM: corner]`

So what happens once the data's in? Four things.

First, instances. Lab 3, sensor T-3 and booking 4471 become real nodes in the graph.

Second, queries and algorithms. The comfort measure is just a query over that graph, and it runs by itself every hour.

Third, rules. They keep getting checked, like the one that caught C3.020.

And fourth, change. When a booking moves or AHU-2 is replaced, the twin picks it up from the source systems. Nobody has to re-code anything. That's what makes it a live twin and not a one-off model.

[SLIDE: Mapping what's already there] `[CAM: off]`

None of these systems was built to speak Sam's ontology. So each one needs a mapping on the way in. Let's follow Tuesday's complaint. First it comes out of the campus app as a bit of text, a time and a building. Then Sam's mapping turns "the lab next to the stairs, floor two" into Room C3.012, turns the local time into UTC, and makes it a Complaint about that room. Finally it lands in the twin as a node on the same room as the temperature readings.

And the temperature reading takes the same trip. It comes out of the BMS as "Lab 3, 80.8 °F" and arrives as an observation of 27.1 °C on room C3.012.

In industry you'll hear this called ETL: extract, transform, load. But be honest about what it is. Every mapping exists because a source system doesn't share the twin's vocabulary. Each one is a bit of debt. When the source changes, someone has to fix it, and in the next module you'll see what that does to the cost of a twin.

So on an existing campus, mapping is the fallback, not the goal. The better path is to stop the debt at the source. For the 2035 refit, Sam asks the design team and the contractor to hand over sensor points already tagged with the ontology, and an IFC model that uses the shared definitions in bSDD. Then most of these mappings never have to be written. It's Module 2's handover rule again, with one more line: hand it over in the twin's language.

[SLIDE: Personal data] `[CAM: corner]`

One thing about complaints. They come from people. The twin needs the room, the time and what the problem was. It doesn't need who sent it. So Sam's mapping drops the name on the way in. That's data protection done in the design, not added later, and we'll come back to the ethics of data about people in Module 7.

[SLIDE: Four traps] `[CAM: off]`

In Module 3 Sam checked that each sensor tells the truth. This is the other half: checking the data where it's joined. Four traps, and each one looks like a perfectly normal number on a dashboard.

A dead sensor that reads zero people looks like an empty room. That's completeness: is everything that should be reporting actually reporting?

A lab at 500 degrees. That's consistency: is the value even possible?

A reading that's three days old, still showing as current. That's timeliness.

And a number on the dashboard nobody can trace back to a source. That's provenance: where did it come from, and what happened to it on the way?

[SLIDE: Batch or streaming] `[CAM: off]`

And not everything has to arrive at the same speed. Complaints and occupancy come in as they happen, because comfort is about right now. Bookings sync once a night. The BIM changes a few times a year. Pick the speed from the decision it supports, not from the technology.

---

## Video 5.7: AI on Top of the Twin [~4 min]

[SLIDE: Ask the twin] `[CAM: off]`

Here's where this pays off. A student opens the campus assistant and asks: "Where can I work this afternoon that's quiet and under 24 degrees?"

Ask a general AI model on its own and you get a fluent, confident answer. It suggests a room that doesn't exist, and a quiet floor in the library that's fully booked. It sounds right. It's wrong, and there's no way to check.

Now ground the same model in the twin's graph. It looks up which rooms are free this afternoon, which are under 24 degrees right now, and which are quiet study spaces. It names two real rooms and shows where each fact came from. It even says it left out one study room, C3.020, because no sensor covers it, so it can't vouch for the temperature. It can do that because the twin models the process, comfort while people are in the room, not only the rooms and sensors.

That's the main thing to take from this video: the ontology is what lets an AI answer about your building instead of guessing.

[SLIDE: AI drafts, you check] `[CAM: off]`

AI can also help build the ontology. Sam gives an assistant three years of complaint tickets, and in a minute it drafts a set of classes and relations.

A lot of it is good. But Sam and Alex go through it together, because Alex knows the building. They keep the classes that are real. They reject "Draught", which it turned into a kind of room. And they fix a relation it got backwards: it said the room is about the complaint. Then the rules run on the corrected version. Every complaint has to be about exactly one room, and 14 old tickets turn out not to say which. Those go back to a person too.

So AI drafts, and a person checks. Every time.

`[CAM: full]`

And one more thing. AI models change every few months. A good ontology can last for decades. Build the ontology well and you can swap the AI underneath it. We'll pick that up properly in Module 7.

---

## Video 5.8: Recap and the Capstones [~2 min]

[SLIDE: Key takeaways] `[CAM: corner]`

Let's wrap up. One idea runs through all of this: twin the process, not the asset.

One, an ontology is a shared vocabulary: classes, properties and rules. Map each system to it once, instead of wiring systems together pair by pair.

Two, design it from a process, with the five steps: process, questions, concepts, diagram, data and a check. And reuse what's already published.

Three, data comes in through mappings, and you check it where it's joined: completeness, consistency, timeliness and provenance.

Four, AI is much more useful grounded in an ontology. And it can draft one, as long as a person checks it.

[SLIDE: Your capstones] `[CAM: corner]`

Capstone 1 starts now. It's your own ontology, due at the end of week 6. It has a short intro video and an instructions video of its own, and a starter kit with a template, a worked example and the rubric. Watch those next. Capstone 2, the full project specification, opens next week with Module 6 and is due at the end of week 7.

[SLIDE: Before you move on] `[CAM: corner]`

Before you move on: if you have time, try the guided Lab 3 sketch and compare it with the model answer. It's optional, but it's the best warm-up for Capstone 1. Then post your capstone process, your questions and a first sketch in the forum, and comment on two others. Then the practice quiz and the graded quiz, three attempts as usual.

`[CAM: full]`

Next week Alex wants to take this to all twenty buildings. We'll test the plan with two people who've done it, and with Robin at the city. See you in Module 6.

[SLIDE: Module 5 outro] `[CAM: off]`

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| 5.1 | Lab 3 Is Too Hot Again | 3 min | Full camera to open and close, corner over the story |
| 5.2 | What Is an Ontology? | 5 min | Slide only: three animations |
| 5.3 | The Method | 5 min | Slide only, corner for the five steps |
| 5.4 | Drawing It | 5 min | Slide only, corner for the standards |
| 5.5 | Beyond the Asset | 3 min | Slide only, corner for the closing line |
| 5.6 | Getting Data In | 6 min | Slide only, corner for personal data |
| 5.7 | AI on Top of the Twin | 4 min | Slide only, full camera for the last lines |
| 5.8 | Recap and the Capstones | 2 min | Corner, full camera for the sign-off |
| | **Total** | **~33 min** | |

- **Animations** (resources/media/animations/): m05-one-room-three-names (5.1, its last clip "nothing is broken"); m05-integration, m05-what-is-ontology, m05-ontologies-bend (5.2); m05-tables-or-tasks, m05-five-steps, m05-from-processes (5.3); m05-reading-an-erd, m05-dont-start-from-scratch (5.4); m05-process-centric (its last clip is the 2035 refit: design, build, operate), m05-services-and-domains (5.5); m05-mock-platform, m05-etl ("Mapping what's already there"), m05-data-quality, m05-batch-streaming (5.6); m05-ai-grounded, m05-ai-drafts-you-check (5.7); m05-same-steps-elsewhere is used by the Capstone 1 video (modules/capstones). m05-versions is optional and not in the deck.
- **Case facts** (keep consistent): Lab 3 = BMS "Lab 3", BIM "Room C3.012", booking "CHEM-2.12", the campus app's free text; city model "Building 7". Lab 3 is on floor two and is supplied by AHU-2 (AHU-2 serves Labs 1–6). Lab 3 overheats when booked full (27 °C in Module 3). Fume cupboards are in Labs 2 and 5. Room C3.020 is the 2019-refit study space with no sensor. Comfort measure: hours over 24 °C while occupied.
- **Callbacks:** Module 2 (integrated twins share one vocabulary); Module 3 (sensor quality, Sam's platform, "the AI also needs to know what things are"); Module 4 (the three names, Robin and district heating); Module 6 (reuse and cost per twin, the person who maintains mappings); Module 7 (swap the AI, data about people).
- **Dropped:** the generic office building, the "social layer", the city-scale ERD slides, and DTDL and the scale table (now in the readings).

---

*Script version: 2.4 (Steve Brown's notes woven in: SME interviews, root ontology, governance, design and build processes, knowledge sharing, ontology to live twin) · Last updated: 2 December 2026*
