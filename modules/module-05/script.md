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

Welcome to Module 5. Last week, the twin got the chemistry building onto the city's map. But there was still one problem. The same room had different names in different systems. This week we fix that. And we'll look at the building from the side of the people who actually use it.

[SLIDE: Lab 3 is too hot again] `[CAM: corner]`

It's a Tuesday afternoon. Someone working in one of the chemistry labs opens the campus app and writes: "The lab next to the stairs is too hot again." It's the third time this month.

Alex forwards it to Sam and asks: why can't the twin see this coming?

Sam goes looking. The complaint says "the lab next to the stairs". But the booking system, the building management system and the BIM model each have their own name for the same room. So that's four names for one room. And because of that, the complaints, the temperatures and the bookings never meet.

Sam gives the room one identity and links all four names to it. Then everything goes on one timeline. And now Sam can see a pattern. The lab only gets too hot on afternoons when it's booked for a full class.

[SLIDE: Nothing is broken] `[CAM: corner]`

Then Sam checks every asset. The ventilation unit is running. The sensors are fine. The booking system works. Everything reports OK.

So nothing is broken. The problem is a process: keeping the room comfortable while people are in it. And no system looks after that process. The ventilation schedule simply assumes the lab is half empty.

[SLIDE: Twin the process] `[CAM: corner]`

So that's the idea for this week. Twin the process, not just the asset. We'll come back to it in every video.

`[CAM: full]`

In Module 2 we said that integrated twins share one vocabulary, called an ontology. This week you'll see what an ontology is, how Sam builds one, and how you can build your own. That's your first capstone, and it starts this week.

---

## Video 5.2: What Is an Ontology? [~5 min]

[SLIDE: One adapter per pair] `[CAM: off]`

Before we get back to the lab, let's look at why you'd want an ontology at all.

The campus has six systems that hold data about its buildings. The obvious way to connect them is pair by pair. You write a small piece of code that translates between two systems, and then another one, and another. With six systems, that's already a lot of these adapters.

Then a new analytics tool comes along, and it needs to talk to all six. That's six more adapters. And every time one system changes, every adapter that touches it breaks.

The other way is to agree on one shared vocabulary, and connect each system to it once. Then the new tool needs one connection, not six.

So the more systems you have, the bigger the difference gets.

[SLIDE: What is an ontology?] `[CAM: off]`

That shared vocabulary is an ontology. So what's actually in one? Let's build one up for our lab.

First, just names. The room, its temperature sensor, a booking and Tuesday's complaint. On their own, that's just a list.

Then we add classes, which are the kinds of things: room, sensor, booking and complaint. Each name belongs to one of them.

Then properties, the links between them. The room has a sensor. The booking is for the room. The complaint is about the room. Now it's no longer a list. It's a graph you can follow from one thing to the next.

And then rules. Here's one: every room that can be booked should have a working temperature sensor. Sam runs that rule, and it flags a study space that was added in an earlier refit. It's booked every day, but it was never connected to a sensor. Nobody noticed, because no single system knew both of those facts.

So that's an ontology: classes, properties and rules.

[SLIDE: Ontologies bend] `[CAM: off]`

And because it's built this way, it can grow without breaking.

When Alex wants to track air quality in the labs, Sam adds carbon dioxide sensors without touching anything that's already there.

When the ventilation unit is replaced, only that one item changes. Everything connected to it stays the same.

And when the physics building wants a twin, Sam reuses the same classes, so it starts from parts that already exist. Each building after that needs less new work than the one before. In Module 6 you'll hear why that matters so much for the cost.

---

## Video 5.3: The Method [~5 min]

[SLIDE: Tables or processes?] `[CAM: off]`

So how does Sam actually design one? Let's start with the shortcut that everyone's tempted by.

Sam has an export from the booking system. It's a set of tables, for rooms, bookings, users and invoices. So why not turn each table into a class and be done?

Because then the ontology is just a copy of one vendor's database. And when the university switches to a new booking system, nothing fits anymore. The tables tell you how one system stores its data. They don't tell you what the twin is for.

So Sam starts from the other end, with what the twin has to support: keeping full rooms comfortable.

Then Sam maps the tables onto that.

[SLIDE: Five steps] `[CAM: corner]`

Sam does it in five steps. I'll keep them in the corner of the screen as we go, because it's exactly what you'll do in your capstone.

Step one is the process. Pick one process the twin has to support. What does it achieve, who and what is involved, and how do you know it's working?

Step two is the questions. Write down the questions the twin has to answer for that process. These are called competency questions, and they're the best place to start.

Step three is the concepts. The nouns in your questions become classes, and the verbs become relations.

Step four is the diagram. You draw it.

And step five is data and a check. For each class, say where its data comes from. Then go back to your questions and check that the ontology can answer every one.

[SLIDE: Step 1 · the process] `[CAM: off]`

Here's Sam doing it for the lab. Step one: the process is keeping full rooms comfortable. It involves the room, the people booked into it and the ventilation. And it's working if the room stays below 24 degrees while people are in it.

Step two, the questions. Which rooms got too hot while they were full this week? Which complaints match a hot, full hour? And which rooms can be booked but have no sensor?

Step three. The nouns are room, booking, complaint, sensor, reading, and the process itself. The verbs are things like "keeps", "is for" and "is about".

Notice that the process is a class too, with its purpose and its target.

[SLIDE: Four processes] `[CAM: off]`

Then Sam asks Alex which other processes matter for the people in the building. Alex comes up with four. The first is the one we just did.

Then there's reporting a problem and getting it fixed.

Finding a room that suits you.

And keeping the labs safe, because some of them work with dangerous chemicals.

Sam also talks to the people who run each process, like the lab manager and the safety officer. A lot of what they know isn't written down anywhere, and talking to them is how it gets into the ontology.

Sam goes through the same five steps for each process. Each process only adds what it needs. Some things, like rooms and bookings, come up in more than one process. Sam defines those once and uses them everywhere. That's what keeps it one ontology, and not four separate ones.

---

## Video 5.4: Drawing It [~5 min]

[SLIDE: Reading an ERD] `[CAM: off]`

Step four is the diagram. The usual way to draw it is an entity relationship diagram, or ERD. It's what you'll hand in for Capstone 1, so let's read one properly.

Here's a small piece of Sam's, starting from the process. The boxes are entities, which are the classes: the comfort process, the room and the booking.

The lines are relations, and each one gets a name you can read as a sentence. The comfort process keeps the room comfortable. A booking is for a room.

The marks at the ends of a line show how many. This is called cardinality. A room can have many bookings, but each booking is for exactly one room. So the diagram already tells you that a booking can't be for two rooms at once.

Each box also lists the details you want to keep about that thing. A booking has a start time, an end time and the number of people. And the comfort process has its target: the room should stay below 24 degrees while people are in it.

Here's the same diagram with names like "Table1" and "data". The structure is the same, but now nobody can read it. So pick names that people will understand.

[SLIDE: Don't start from scratch] `[CAM: off]`

Sam doesn't have to invent all of this. A lot of it already exists in published ontologies, and you can see four of them on the slide.

One covers the building itself, with its floors and spaces. Another covers equipment and sensors, like the ventilation unit.

The others cover sensor readings, and things like bookings and occupancy.

Together they cover most of Sam's diagram. What's left is the comfort process itself, and that's the part Sam actually has to model. That's normal. You reuse the common parts and spend your effort on what's specific to your problem.

[SLIDE: One campus ontology on top] `[CAM: off]`

So how do you put them together? Sam picks the ones that fit and checks that they agree. One calls it a space and another calls it a room, so Sam decides once what counts as a room. Then Sam ties them together with a small campus ontology on top. That's where the comfort process and the complaints live.

Each part underneath covers one area and can change on its own. When one of them brings out a new version, Sam updates that part, and the rest stays as it is.

[SLIDE: Standards you'll meet] `[CAM: corner]`

You'll also run into a few standards around this. You don't need the details now. Some are the languages that ontologies are written in. One gives shared definitions for building terms. And one links documents and models, like a BIM model and its specifications. They're all in the readings.

And one tip. Start with version one, for one process. You can add to it later without changing what's there. Your capstone is a version one.

It's also worth deciding early who owns each part, and who decides when it changes. We'll come back to that in Module 6.

---

## Video 5.5: Beyond the Asset [~3 min]

[SLIDE: The same idea, further] `[CAM: off]`

Let's come back to twinning the process.

In the lab, every asset was fine, but the process wasn't.

Here's the same thing at city scale. Every traffic light works. Every road sensor reports. The buses are all running. But the bus to campus is still late every morning. If you look at the assets, nothing is wrong. If you model the process, getting people to campus on time, you can see where it fails.

It works the same way for building projects. Take the refit. Building it is a process too. Say the new ducts get inspected before the ceiling is closed. Model that, and when the contractor hands over, the twin gets an as-built model that's already been checked. The same goes for the design reviews and the site work on the new wing. They're processes too, and an ontology can describe them.

[SLIDE: Services] `[CAM: off]`

You can go one step further and model services, the things people actually get from a building. Alex asks: what does comfort cost per square metre in the chemistry building, compared with the library? No single system can answer that.

But a comfort service can.

It pulls together energy use, temperatures and floor area, and gives Alex the answer.

And services can reach past the campus. Robin's district heating plan needs the heat demand of each building. Sam's ontology knows what a building is, what a meter is and what each meter measures. So Sam can share exactly that with the city, and nothing else.

That's the aim of building it this way. The knowledge sits in parts that others can reuse, like the physics building or the city, instead of being locked inside one twin.

[SLIDE: Relationships and processes] `[CAM: corner]`

So it keeps coming back to how things relate, and to the processes they're part of. The equipment matters, of course. But what makes a twin useful is the relationships you choose to model.

---

## Video 5.6: Getting Data In [~6 min]

[SLIDE: Sam's platform] `[CAM: off]`

So Sam has an ontology. But without data, it's just a vocabulary. Let's connect the campus.

This is Sam's platform. The ontology's already there, and the sources are on the left.

Sam connects them one at a time, starting with the BIM model.

Then the building management system.

Then the booking system and the campus app. Each one fills in part of the graph.

And watch the numbers for the lab fill in as the data arrives. That's the process from the first video, now with real data behind it.

[SLIDE: From ontology to live twin] `[CAM: corner]`

So what happens once the data's in? Four things.

First, the ontology gets filled with real things. The lab, its sensor and its bookings become actual points in the graph.

Second, the twin runs queries on its own. Checking the comfort target is just a question asked of the graph, and it runs every hour.

Third, the rules keep getting checked, like the one that caught the study space with no sensor.

And fourth, changes come in by themselves. When a booking moves or a fan gets replaced, the twin picks it up from the source systems. Nobody has to rewrite anything. That's what makes it a live twin, and not a one-off model.

[SLIDE: Mapping what's already there] `[CAM: off]`

None of these systems was built to speak Sam's ontology. So each one needs a mapping on the way in.

Let's follow Tuesday's complaint. It comes out of the campus app as a bit of text, a time and a building.

Sam's mapping turns "the lab next to the stairs" into the right room, puts the time in a standard format, and makes it a complaint about that room.

It lands in the twin on the same room as the temperature readings. The temperature readings take the same trip, and get converted on the way. In industry you'll hear this called ETL, which stands for extract, transform and load.

But every mapping is extra work to keep up. It only exists because the source system doesn't share the twin's vocabulary. And when the source changes, someone has to fix the mapping. In the next module you'll see what that does to the cost of a twin.

So on an existing campus, mapping is the fallback. The better way is to avoid that work at the source. For the refit, Sam asks the design team and the contractor to hand over the sensors already labelled in the ontology's terms, and a BIM model that uses the shared building definitions. Then most of these mappings never need to be written. It's the handover rule from Module 2, with one more line: hand it over in the twin's language.

[SLIDE: Personal data] `[CAM: corner]`

One more thing about complaints. They come from people. The twin needs the room, the time and what the problem was. It doesn't need to know who sent it. So Sam's mapping drops the name on the way in. That's data protection built into the design, and we'll come back to data about people in Module 7.

[SLIDE: Four traps] `[CAM: off]`

In Module 3, Sam checked that each sensor tells the truth. Now we check the data where it's joined together. There are four traps, and each one looks like a perfectly normal number on a dashboard.

A dead sensor that reads zero people looks like an empty room. That's completeness. Is everything that should be reporting actually reporting?

Then a lab at 500 degrees. That's consistency. Is the value even possible?

A reading that's three days old, still shown as current. That's timeliness.

And a number on the dashboard that nobody can trace back to its source. That's provenance. Where did it come from, and what happened to it on the way?

[SLIDE: Batch or streaming] `[CAM: off]`

And not everything has to arrive at the same speed.

Complaints and occupancy come in as they happen, because comfort is about right now.

Bookings sync once a night.

The BIM model changes a few times a year.

So pick the speed based on the decision it supports, not on the technology.

---

## Video 5.7: AI on Top of the Twin [~4 min]

[SLIDE: Ask the twin] `[CAM: off]`

This is where it all comes together. A student opens the campus assistant and asks: "Where can I work this afternoon that's quiet and under 24 degrees?"

If you ask a general AI chatbot on its own, it only knows what it learned from the internet. It knows nothing about this campus. So it fills the gaps. It suggests a room that doesn't exist, and a quiet floor in the library that's fully booked. It sounds confident, but it's wrong, and there's no way to check.

Now connect the same model to the twin, with its ontology and its live data. It looks up which rooms are free this afternoon, which are under 24 degrees right now, and which are quiet study spaces.

It names two real rooms, and shows where each fact came from. It even leaves out the study space with no sensor, because it can't confirm the temperature there. It can do that because the twin knows about comfort while people are in a room, not just about rooms and sensors.

So the ontology is what lets AI answer questions about your building, instead of guessing.

[SLIDE: AI drafts, you check] `[CAM: off]`

AI can also help build the ontology. Sam gives an AI assistant three years of complaint tickets.

In a minute it drafts a set of classes and relations.

A lot of it is good. But Sam and Alex go through it together, because Alex knows the building. They keep the classes that are real. They throw out "draught", which it had turned into a kind of room. And they fix a relation it got the wrong way round. It said the room is about the complaint. But of course, it's the complaint that's about the room.

Then the rules run on the corrected version. Every complaint has to be about exactly one room, and a handful of old tickets don't say which. Those go back to a person too.

So AI drafts, and a person checks. And notice where the real value came from. It came from what Alex knows about the building. The AI can help write things down, but that knowledge comes from talking to the people who run the building every day. Getting it into the ontology, so others can use it too, is a big part of what makes a twin worth having.

`[CAM: full]`

One last thing. AI models change every few months, but a good ontology can last for decades. If you build the ontology well, you can swap the AI underneath it. We'll pick that up in Module 7.

---

## Video 5.8: Recap and the Capstones [~2 min]

[SLIDE: Key takeaways] `[CAM: corner]`

Let's wrap up. One idea runs through all of this: twin the process, not just the asset.

First, an ontology is a shared vocabulary of classes, properties and rules. You connect each system to it once, instead of wiring systems together pair by pair.

Second, you design it from a process, using the five steps. You talk to the people who know that process, and you reuse what's already been published.

Third, data comes in through mappings, and you check it where it's joined.

And fourth, AI is much more useful when it's connected to an ontology. It can also draft one, as long as a person checks it.

[SLIDE: Your capstones] `[CAM: corner]`

Capstone 1 starts now. You design your own ontology, and it's due at the end of week 6. It has its own short videos and a starter kit, so watch those next. Capstone 2 opens next week, with Module 6.

[SLIDE: Before you move on] `[CAM: corner]`

Before you move on, if you have time, try the guided lab sketch and compare it with the model answer. It's optional, but it's a good warm-up for Capstone 1. Then post your process, your questions and a first sketch in the forum, and comment on two others. After that, do the practice quiz, and then the graded quiz.

`[CAM: full]`

Next week, we'll hear from two people who build and run digital twins in practice. And we'll use what they tell us to plan a twin for the whole campus. See you in Module 6.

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

*Script version: 2.5 (rehearsed in spoken voice, 9 Dec 2026; earlier: Steve Brown's notes woven in: SME interviews, root ontology, governance, design and build processes, knowledge sharing, ontology to live twin) · Last updated: 9 December 2026*
