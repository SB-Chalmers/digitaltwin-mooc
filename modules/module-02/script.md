# Module 2: Understanding Digital Twin Concepts - Video Script

**Target duration:** ~27 minutes (7 short videos)
**Module:** 2 of 7
**Presenter:** Sanjay Somanath (everything recorded on camera)
**Recurring case:** a 20-building university campus (focus: the chemistry building, AHU-2, Lab 3) and the three people from Module 1: Alex (facility manager, uses the twin), Sam (digital twin developer, builds it) and Robin (city energy planner, plans with it). All three are they/them.
**Module learning outcomes:** MLO2.1 use key digital twin terms to characterise a system · MLO2.2 apply standards-based criteria (ISO/IEC 30173, DIN SPEC 91607) to judge a system · MLO2.3 describe the lifecycle phases of a twin and who keeps it alive

> **Cues**
> `[SLIDE: title]` is when a slide comes up. The text under it is what I say.
> `[CAM: full]` me full screen, no slide. `[CAM: corner]` slide with me in the bottom-right corner. `[CAM: off]` slide only, voice over (diagrams and tables that need the whole screen).
> This is a guide to talk from, not a text to read word for word. Say it your own way.

---

## Video 2.1: One Word, Three Pictures [~2 min]

[SLIDE: Module 2 intro] `[CAM: off]`

`[CAM: full]`

Welcome back to Module 2! Last week we met Alex, Sam and Robin, and we looked at how data moves between a building and its twin. This week we get more precise about what a digital twin is, and what kind of twin you're dealing with.

[SLIDE: One word, three pictures] `[CAM: corner]`

A few weeks after the ventilation problem, there's a meeting. The director says: let's get a digital twin of the chemistry building. Everyone agrees.

But they're not all picturing the same thing.

Alex pictures a dashboard that warns them before a fan fails.

Sam, who'd have to build it, pictures a model that controls the ventilation by itself, adjusting the airflow lab by lab.

And Robin, at the city, pictures the chemistry building as one block on the city's heat map, with its heat demand for the 2035 plan.

So it's the same word, but three quite different things. If nobody notices that early on, the project can easily go in the wrong direction.

[SLIDE: Five questions for any twin] `[CAM: corner]`

So in this module we'll go through a few questions that help you pin down what kind of twin you're talking about. They work whether you use a twin, build one, or plan with its data. You can see them on the slide, and we'll take them one at a time.

`[CAM: full]`

By the end, you'll have a name for each of those three pictures. Let's start with the data.

---

## Video 2.2: Who Moves the Data, and How Often? [~5 min]

[SLIDE: Where the three words come from] `[CAM: corner]`

In Module 1 I mentioned that the split into model, shadow and twin comes from Kritzinger and colleagues. Let's take a closer look.

Back in 2018, they noticed that "digital twin" was being used for very different things. So they suggested sorting them by one thing only: how data moves between the physical object and the digital one. That's where the three words come from. And when they applied it to published work, most of what was being called a twin turned out to be a model or a shadow.

The paper is about factories, not buildings. But the idea works just as well in AEC, which is why it's used so much in our field too.

[SLIDE: Who moves the data, each way?] `[CAM: corner]`

The way I think about it is one question, asked twice. Who moves the data in each direction? A person, or the system itself?

If people move it both ways, it's a model. If it comes in automatically but goes back by hand, it's a shadow. If it moves automatically both ways, it's a twin.

Let's try that on a few situations in Alex's building. Alex's team reads the energy meters and imports the readings into a spreadsheet every Monday. A person moves the data, so that's a model. An alarm pops up on Alex's phone, and Alex goes over and opens a valve. The data comes in by itself, but a person does the action, so that's a shadow. The twin sets the airflow in a lab, and Alex can override it if needed. The data moves both ways by itself, so that's a twin. The override is just there as a safety measure.

[SLIDE: How often?] `[CAM: corner]`

The next question is how often the data moves.

Now I want to introduce two terms, synchronous and asynchronous. They're often used to describe how often data moves in a digital twin. Synchronous means more or less continuous. Asynchronous means at intervals, like every minute, every hour or every month. Neither is better than the other. Remember the ISO definition from Module 1, which talks about an appropriate rate.

Here are two examples from the chemistry building. Say someone in Lab 2 leaves a ventilated cabinet open, and the airflow drops within seconds. If the twin only updates once an hour, it will miss that. If it updates every few seconds, Alex gets an alarm straight away. On the other hand, let's say there's a crack in the wall on the south side, and it grows a fraction of a millimetre over two years. Measuring that every second gives you millions of readings that all say the same thing. Once a month is enough.

So the data should update faster than the thing you care about changes, but there's no point going much faster than that.

[SLIDE: Temporal resolution] `[CAM: corner]`

Related to that is temporal resolution, which is how much detail over time you keep.

Take one day of electricity use in the chemistry building. If you store a value every second, that's 86,400 values in one day. Every fifteen minutes, it's 96. Once a day, it's just one.

Each of those answers a different question. Is the ventilation fan about to fail? For that you need the seconds, because the early warning sign is a short spike when the fan starts, and fifteen-minute averages smooth it out. When is our peak use? Fifteen minutes is fine, and that's also how most energy companies bill. Is our monthly use going down? Daily values are enough.

So pick the coarsest resolution that still answers your question. Finer data costs more to store, move and clean, so only collect it where you really need it.

---

## Video 2.3: How Far Along Is It? [~4 min]

[SLIDE: Maturity levels] `[CAM: corner]`

Now I want to introduce another way of looking at digital twins. In Module 1 we said that model, shadow and twin sit on a spectrum. Maturity levels split that spectrum into smaller steps, more like a ladder. There are a few versions of this, and the one on the slide has six levels. Let's go up the ladder with the chemistry building.

Level one is replication. That's a digital copy, like a 3D model from the building's BIM. Level two is connection. Now you attach models to it, so you can, for example, estimate energy use. Level three is synchronisation. Live data comes in, so the twin knows that Lab 3 is at 27 degrees right now.

Up to this point, nothing goes back to the building. So in Module 1 terms, these are models and shadows. Most systems in AEC today are somewhere in these first three levels.

Level four is interaction. The twin sends things like schedules back to the building's control system. This is where it starts to be a digital twin.

Level five is automation. The twin adjusts the airflow on its own.

And level six is interoperability. The twin works together with other twins. For example, it could share its energy demand with a twin of the city's grid.

`[CAM: full]`

Something to think about at level five is how much a twin should be allowed to decide on its own, especially once AI is involved. That's still an open question, and we'll come back to it in Module 7.

[SLIDE: The value is in the links] `[CAM: corner]`

But there's something the ladder doesn't capture yet, and that's where the value actually comes from.

One of the labs is a bit too warm. On its own, that doesn't tell Alex much. But the digital twin is also connected to other bits of information. It knows that there's a class in that lab at two o'clock. It knows that the fan serving the lab has been getting worse since Monday. And it knows that the technician who looks after that fan is free at eleven.

Put those together, and the answer is clear: send the technician at eleven, so the fan is fixed before the class. None of those facts told you that on their own. The value came from linking them.

That's also why ontologies matter so much, and we'll get to those in Module 5.

---

## Video 2.4: Five Checks [~4 min]

[SLIDE: What the standards say] `[CAM: corner]`

You'll often hear people say that something is or isn't a twin according to the standards. So which standards are they talking about?

The main one is the ISO standard from 2023. That's where the definition from Module 1 comes from, and it gives us a shared vocabulary. It's written to work across every field, not just buildings.

For cities, there's a German specification from 2024, called DIN SPEC 91607. It's written with cities and municipalities in mind, and it describes what an urban digital twin is and what it needs to work. We'll look at standards for cities in more detail in Module 4.

Neither of them gives you a simple pass or fail test. So for this course, I've pulled together what they agree on into five checks. Just to be clear, this is our summary. You won't find this exact list in any standard.

[SLIDE: Five checks] `[CAM: corner]`

Here they are on the slide. Is there a digital representation? Does data flow both ways automatically? Is it kept in sync at the right rate? Has someone planned for its whole life, and who takes it over? And is it there to support a real decision?

Let's try them on four things from Alex's campus.

First, the drawings from 2008. They're a representation, and they had a purpose once. But no data flows, nothing is kept in sync, and they haven't changed since. So that's a record.

Next, the building management dashboard. It's had live readings since 2015, so it's in sync, and it has a purpose. But it can only show that Lab 3 is at 27 degrees. It can't do anything about it. So that's a digital shadow.

Then there's the 3D model of the campus on the screen in the lobby. It looks great, with all twenty buildings. But no data flows, nothing is kept in sync, and nobody has planned for its future. And if you ask what decision it's meant to support, there isn't one. So that's a nice picture.

And finally, the ventilation twin, which measures Labs 1 to 6 and controls the ventilation for them. It passes all five checks, and it keeps Lab 3 at 21 degrees every day. So that's a twin.

[SLIDE: Two checks sort most claims] `[CAM: corner]`

In practice, two of these checks are enough to sort out most claims. Does it act back on the building? And which decision is it for?

`[CAM: full]`

This also links back to the ladder from earlier. Passing all five checks gets you to level four. That's where a twin starts, and there's still a long way up from there.

---

## Video 2.5: Kinds of Twins [~5 min]

[SLIDE: Start from the question] `[CAM: corner]`

Not all twins are the same kind, and there are a few ways to sort them. The first is by scale. Let's start with one fan and zoom out.

A component twin is a twin of one part, like the fan in the ventilation system. The question might be: is the bearing wearing out? For that you need vibration data, around a thousand readings a second.

An asset twin is a twin of one building, here the chemistry building. The question might be: why is Lab 3 at 27 degrees? For that, temperature readings every minute are enough.

A system twin covers a group of buildings, like the whole campus. The question might be: which building uses the most energy? Here, an energy meter reading every fifteen minutes could be enough.

And an urban twin covers the city. The question might be: can the city's heating plants keep up in January? For that, heat demand every hour is enough.

As you zoom out, you see more things, but each in less detail. So start from your question, and then pick the scale.

[SLIDE: Instance and aggregate] `[CAM: corner]`

A second way to sort twins comes from Michael Grieves. An instance twin represents one specific thing, for example the chemistry building's own twin, which knows its own energy use.

Now give each of the twenty buildings its own instance twin, and put them side by side. That's an aggregate twin. Now you can compare them. And the chemistry building stands out. It uses about three times as much energy per square metre as the typical building on campus.

So you use the aggregate to spot which building needs attention, and then that building's own twin to work out why.

[SLIDE: Federation] `[CAM: corner]`

The third idea is federation. Most of the systems around Alex don't belong to Alex. The university's timetable has its own owner. The heating network belongs to the city's energy company. The buses belong to the bus company. Each of them could have its own twin, and none of them is going to hand it over to Alex.

In a federated twin, each twin stays with its owner, but they agree on what to share. Here's an example. The timetable shows an exam at eight in the morning, with four hundred students in the chemistry building. So the campus twin starts heating the building from six. The heating network sees that extra demand coming and starts up more capacity in time. And the bus company adds a few extra buses before eight.

On its own, the campus twin could only warn people. Together, they can actually act. So when you look at a federated twin, look at what the whole system can do together, not just one part of it.

[SLIDE: Interconnected or integrated] `[CAM: corner]`

And the last one. When twins are connected, there are two ways to do it.

Say the timetable has its own code for the room, and the campus twin calls it Lab 3. You can add a translation in between, a mapping that says these two names are the same room. That's called interconnected. It works, until someone renames the room, and then the link breaks.

The other way is for both systems to use one shared vocabulary. There's a room, it has a fixed ID, and a booking is for a room. If someone renames it, nothing breaks, because the ID stays the same. That's called integrated. Both systems share one meaning, through a common data model or an ontology.

Interconnecting is usually quicker to set up, but integrating holds up better as things change. We'll look more into that when we discuss ontologies in Module 5.

---

## Video 2.6: A Twin's Life [~5.5 min]

[SLIDE: A twin's life] `[CAM: corner]`

Buildings last a long time, and so can their twins. Let's follow the chemistry building over its life.

The building went up in the seventies, but its twin only arrives decades later. That first phase is creation. The building gets scanned, the BIM model from an earlier refit is checked against what's actually there, and every sensor is linked to the right room. This is also when you decide what data to collect and how often, because changing that later is expensive.

Next comes operation. This is where the value comes from, year after year.

Then there's evolution. Some years later the labs are refitted and a new wing is added. If nobody updates the twin, it slowly stops matching the building, and people stop trusting it. So updating the twin should be part of every refit.

And eventually the building is taken down. That's retirement. By then, the twin is a record of what the building is made of, like the steel frame and the façade panels. A lot of that could be reused in other buildings, but only if someone keeps that record after the building is gone.

[SLIDE: The twin can start before the building] `[CAM: corner]`

The chemistry building got its twin decades after it was built. But for the refit, the twin is already there, so it can help with the design and construction too.

[SLIDE: Design twin] `[CAM: corner]`

By the time the design team starts on the new wing, the twin has several years of measured data. So the architects and engineers don't have to guess how much ventilation and heating the new wing needs. They can size it from what was actually measured, and check their design and simulations against real data. This is sometimes called a design twin.

[SLIDE: Planned against actual] `[CAM: corner]`

Then comes construction. Every week, the contractor scans the site and compares it with the design model. If a duct is in the wrong place, they see it before the ceiling goes in, not after. This is often called scan versus BIM, and it's what a construction twin does.

[SLIDE: One twin, three phases] `[CAM: corner]`

To be fair, by our five checks those two phases are mostly one-way. Data comes in, and people make the decisions. That's fine. Once the new wing is up and running, the loop closes again, and the operations twin that Alex uses now includes the new wing. Sam keeps it updated through the whole refit.

So the design twin, the construction twin and the operations twin are really one twin at different stages. And it's in the handovers between those stages that things tend to go wrong.

[SLIDE: Who keeps it alive?] `[CAM: corner]`

Over those decades, the twin changes hands several times.

Take the refit. The design team hands its design model and the measured data to the contractor. The contractor hands back the as-built model, the list of sensors and an updated twin. Alex's team runs it for years. And then, years later, the university sells the building.

At every handover, there are three questions. Who owns the twin? Who keeps it updated? And who's allowed to act on it? In the first two handovers, everyone knew the answers. But in the sale, only the building was sold. Nobody mentioned the twin, so from then on, nobody looks after it.

`[CAM: full]`

So at every handover, answer those three questions and put the answers in the contract. And if you're the one building twins, plan for the handover from the start, because that's when it's cheapest. In Module 6 this becomes part of your roadmap. And in Module 7 you'll see that EU rules are heading in the same direction, with digital logbooks that stay with the building.

---

## Video 2.7: Wrap-Up [~2 min]

[SLIDE: Three pictures, three words] `[CAM: corner]`

Let's go back to that meeting, and the three different pictures.

Alex pictured a dashboard that warns them. The data comes in automatically, but a person still has to act on it. So that's a digital shadow.

Sam pictured a model that controls the ventilation. The data flows both ways, and it acts on its own. So that's a digital twin, somewhere around level four or five on the ladder.

And Robin pictured the building as one block on the city's heat map. That's an aggregate at city scale. And it only works if the campus twin shares its data with the city's, which is federation.

All three are useful, but they're different projects. So before anyone builds anything, it's worth agreeing on which one you mean.

[SLIDE: Key takeaways] `[CAM: corner]`

So, there are three things I'd like you to take away from this module.

First, ask who moves the data in each direction, and how often it needs to move.

Second, maturity is more like a ladder. It starts being a twin at level four, and a lot of the value comes from linking information together.

And third, there are different kinds of twins, and a twin can last as long as the building, so it needs someone looking after it the whole way. Pick the kind of twin based on your question, and at every handover, be clear about who owns it.

[SLIDE: Next: Module 3] `[CAM: corner]`

Next week Alex gets the go-ahead for a pilot twin of the chemistry building. So what would you actually need to build one? Sensors, data, platforms, and where AI fits in. That's Module 3.

[SLIDE: Before you move on] `[CAM: corner]`

Before that: have a look at the readings, try the practice quiz, and then the discussion. Find something called a digital twin, in your work or in the news, and put it through the five checks. Then do the graded quiz. Three attempts, as before.

[SLIDE: Module 2 outro] `[CAM: off]`

See you in Module 3.

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| 2.1 | One Word, Three Pictures | 2 min | Full camera to open and close, corner over the three pictures |
| 2.2 | Who Moves the Data, and How Often? | 5 min | Corner throughout; the animations keep the corner free |
| 2.3 | How Far Along Is It? | 4 min | Corner; full camera for the one line on AI (Module 7) |
| 2.4 | Five Checks | 4 min | Corner; full camera for "the starting line, not the finish" |
| 2.5 | Kinds of Twins | 5 min | Corner throughout |
| 2.6 | A Twin's Life | 5.5 min | Corner; full camera for the handover rule |
| 2.7 | Wrap-Up | 2 min | Corner |
| | **Total** | **~27 min** | |

- **Animations** (resources/media/animations/): m02-three-pictures (2.1, last clip in 2.7); m02-integration-levels, m02-sync-async, m02-temporal-resolution (2.2); m02-maturity, m02-connected-data (2.3); m02-five-criteria (2.4); m02-scale, m02-instance-aggregate, m02-federation, m02-interconnected-integrated (2.5); m02-lifecycle, m02-asset-life, m02-who-keeps-it-alive (2.6).
- **Case facts used** (keep consistent across modules): chemistry building built 1972 · drawings 2008 · BMS sensors 2015 · refit with BIM 2019 (Lab 3 "21° as designed") · twin goes live 2026 · refit design 2033–34 by the design team, built through 2035 by the contractor (Labs 1–6 plus a new wing), handed over end of 2035 · sold 2060 · retired 2068. AHU-2 serves Labs 1–6; fume cupboards in Labs 2 and 5; Kim is the AHU-2 technician; chemistry uses 410 kWh/m² a year against a campus median of 139.
- **Callbacks:** Module 1 (where's the data flow?, ISO's "appropriate rate"); Module 3 (Alex's pilot); Module 4 (data across scales, urban standards incl. DIN SPEC 91357); Module 5 (shared vocabulary, ontology); Module 6 (Steve Brown, roadmap, people); Module 7 (how far a twin should decide, digital logbooks).
- **Sources:** Kritzinger et al. (2018), 43 papers, 2001–2017. Klar, Arvidsson & Angelakis (2024), six levels, after Evans et al. (2019). Grieves & Vickers (2017) for instance and aggregate. The five checks are this course's synthesis, and the script says so.
- **Cast:** Alex (uses the twin), Sam (builds it) and Robin (city energy planner), as introduced in Module 1. The hook gives each their own picture of a twin. Module 3 owns the vendor pitches, so Module 2 has no vendor. The federation's district heat stays with the city's energy company.
- **Moved out:** DIN SPEC 91357 to Module 4. **Dropped:** the "social layer" framing; ownership stays in as the handover rule.

---

*Script version: 2.2 (AEC: design and construction twins in 2.6) · Last updated: 1 November 2026*
