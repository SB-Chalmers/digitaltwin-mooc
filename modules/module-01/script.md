# Module 1: Introduction & Context - Video Script

**Target duration:** ~22 minutes (6 short videos)
**Module:** 1 of 7
**Presenter:** Sanjay Somanath (everything recorded on camera)
**Recurring case:** a 20-building university campus (focus: the chemistry building) and three people: Alex, the facility manager who uses the twin; Sam, on the university's digital team, who builds it; and Robin, an energy planner at the city, who plans with it. All three are they/them.
**Module learning outcomes:** MLO1.1 why twins matter in AEC, and when they don't · MLO1.2 what a twin is and its components · MLO1.3 classify model, shadow or twin by data flow

> **Cues**
> `[SLIDE: title]` is when a slide comes up. The text under it is what I say.
> `[CAM: full]` me full screen, no slide. `[CAM: corner]` slide with me in the bottom-right corner. `[CAM: off]` slide only, voice over (diagrams and tables that need the whole screen).
> This is a guide to talk from, not a text to read word for word. Say it your own way.

---

## Video 1.1: Welcome [~1 min]

[SLIDE: Module 1 intro] `[CAM: off]`

`[CAM: full]`

Welcome to Module 1. You've seen how the course works in the intro video, so let's get straight into it.

[SLIDE: How is this building actually doing?] `[CAM: corner]`

I want to start with a question I ask myself a lot. When you walk into a building, how is it actually doing? Not how the architect thought it would work, but how it's really working right now, with real people in it.

Most of the time, honestly, nobody knows. And that's the kind of question digital twins are meant to help with. This week we'll work out what a twin is, what it isn't, and when it's worth having one. That goes whether you'll end up using twins, building them, or planning a city with one. Across the course we follow one building through its whole life, from design and construction to operation and demolition. We spend most of our time in operation, because that's where a building and its twin spend most of their years.

`[CAM: full]`

Speed me up if you want, I won't mind. Now let me introduce you to someone who'll be with us for the whole course.

---

## Video 1.2: The Problem [~5 min]

[SLIDE: Meet Alex] `[CAM: corner]`

This is Alex. Alex is the facility manager for a university campus with twenty buildings. They were built over fifty years, they all have different systems, different documentation, and let's say different levels of data quality.

One morning Alex gets a call: the ventilation in the chemistry building is down. And in a building full of fume cupboards, that's not a comfort problem, it's a safety problem. So Alex needs to find out what's going on, quickly.

First stop, the building management system. There are sensor readings, but half of those sensors went in ten years ago and nobody's calibrated them since. Then Alex goes looking for the mechanical drawings, and someone emails over a PDF from 2008. Then a call to the maintenance contractor, who keeps their records in a completely different system.

If you've worked in this industry, you've probably lived some version of this.

[SLIDE: Three persistent problems] `[CAM: corner]`

What Alex is running into are three problems that come up again and again.

One, repetitive work. The same information gets typed into one system after another. Design data is re-entered for construction, and construction data is re-entered again for facility management. Every time, there's a chance to get it wrong.

Two, siloed data. The architect's BIM model doesn't talk to the contractor's schedule. Alex got a box of PDFs, not live, connected data. Everyone has a piece of the picture, and nobody has the whole thing.

Three, no single source of truth. Which floor plan is the current one? Whose energy numbers are right? When the information sits in different places, people end up deciding things based on data that's incomplete or just wrong.

[SLIDE: What if?] `[CAM: corner]`

So, what if it worked differently?

What if Alex could try a change before making it? Say, what happens to energy use if we change the ventilation schedule in the chemistry building? You test that digitally first, before touching anything. That's what-if analysis.

What if the building told Alex something was about to break? Not after the fan dies at two in the morning, but days before, from vibration and temperature trends. That's predictive maintenance.

And what if everyone, the designers, the contractors, the owner and Alex's team, worked from the same data, kept up to date, instead of a snapshot from the design phase? Decisions get faster and people stop arguing about whose numbers are right.

That's what digital twins promise.

[SLIDE: Not always the answer] `[CAM: corner]`

But I want to be clear about this early on: a digital twin isn't always the answer.

A storage shed with no mechanical systems? A BIM model is plenty. A site office that's gone in six months? It'll never pay off. The real question is whether the value over the life of the asset is worth the cost.

And the cost isn't only money. It's sensors, data infrastructure, and the ongoing work of keeping the twin itself up to date. So one question I'd always ask first is: who's going to pay for this, and why? If you can't point to a clear benefit, you probably don't need a twin yet. Something simpler might do.

Knowing when a twin makes sense, and when it doesn't, is one of the most useful things you'll get out of this course. And we'll work through it with Alex.

[SLIDE: Who's involved?] `[CAM: corner]`

Alex isn't on their own, though. There's more than one person behind a twin.

Alex uses it, to run the buildings day to day.

Sam, on the university's digital team, builds it. Sam connects the building management system, the BIM models and the sensors, and keeps it all running.

And Robin, an energy planner at the city, plans with it. The campus is on the city's district heating, and Robin is writing the plan for 2035, so they want to know how the campus will use heat in the future.

Three people, three different reasons to care about a twin. You'll meet all of them again.

---

## Video 1.3: What Is a Digital Twin? [~5 min]

[SLIDE: Start with something familiar] `[CAM: corner]`

So what actually is a digital twin? Instead of starting with a definition, let's start with something you might have at home.

Think about a smart thermostat. It has sensors measuring the temperature, and over time it learns how your home behaves: how fast it warms up, how quickly it cools down when it's cold outside, when you're usually home. Then, on its own, it switches the heating on early enough that the house is warm when you get back.

So you've got a real thing, your home. A digital model of how that home behaves. And a connection that runs both ways, automatically: measurements come in, and decisions go back out to the heating. That's a digital twin, a small one. Keep that picture in mind, because everything else in this module is a bigger version of it.

[SLIDE: Three components] `[CAM: off]`

Every digital twin has these three parts. Let's look at them in Alex's chemistry building.

[SLIDE: 1 · Physical entity] `[CAM: corner]`

The physical entity is the real thing: the chemistry building, with its ventilation, its labs and the people in it. In AEC it could just as well be a bridge, a tunnel or a whole district. It's out there in the real world, with weather, wear and tear, and all the messy reality of people using it.

[SLIDE: 2 · Virtual replica] `[CAM: corner]`

The virtual replica is the digital side. And a common mistake is to think that means a 3D model. Geometry is part of it, sure, but so is how the systems are connected, simulations that predict how things will behave, and analysis that turns raw data into something useful.

For Alex, the replica might start from the building's BIM model. But the design model is only a starting point. To be part of a twin, it needs operational data: what's happening now, not just what was designed.

[SLIDE: 3 · Information mechanism] `[CAM: corner]`

The information mechanism is what connects the two. Sensors pick up temperature, airflow, occupancy and equipment status and feed it into the replica. And, importantly, what comes out of the digital side can flow back and change things in the building.

Without that connection, Alex has a model and a building. With it, Alex has a twin.

[SLIDE: The ISO definition] `[CAM: off]`

There's also an international standard for this, ISO/IEC 30173 from 2023. It defines a digital twin as:

"A digital representation of a target entity with data connections that enable convergence between the physical and digital states at an appropriate rate of synchronization."

Two things I like about that. It says "target entity", not "building", because it's meant to work across fields. And it says "appropriate rate of synchronization", not "real time". How often you need data depends on what you're doing. For Alex's ventilation, minutes matter. For checking the condition of a façade, once a month might be fine.

We'll go into the standards properly in Module 2.

[SLIDE: The loop in action] `[CAM: off]`

So here's the whole loop in Alex's building. Sensors send temperature, airflow and occupancy to the twin, and the twin knows how the building's systems are connected. Alex asks: what if we cut ventilation in the empty labs over the holidays, but keep the fume cupboards safe? The twin runs the scenario, the numbers look good, and the new schedule goes straight to the building automation system.

Physical to digital, some analysis, and back from digital to physical. That full loop is what makes it a twin.

---

## Video 1.4: Model, Shadow or Twin? [~4 min]

[SLIDE: Not everything called a twin is one] `[CAM: corner]`

This is where I see the most confusion. People say digital model, digital shadow and digital twin as if they're the same thing. They're not, and the difference comes down to one question: how does data move between the real asset and the digital one? This way of splitting them up comes from Kritzinger and colleagues, and we'll look at their work properly in Module 2.

Let's use it on what Alex already has.

[SLIDE: Digital model] `[CAM: corner]`

Say a lab in the chemistry building starts to overheat. Let's play that out three times: with a model, with a shadow and with a twin.

A digital model has no automatic data flow in either direction. Everything is done by hand. So the model has no idea the lab is hot.

Alex has BIM models for the newer buildings. They're accurate on the day they're handed over. But when a lab gets refitted, someone has to update the model by hand, and, let's be honest, usually nobody does. So the model slowly drifts away from reality. Most BIM models out there are digital models. That's fine, they're useful. They're just not twins.

[SLIDE: Digital shadow] `[CAM: corner]`

A digital shadow adds automatic flow in one direction, from the physical to the digital.

Alex's building management dashboard is a shadow. Temperature and airflow come in automatically, and Alex can see what's happening right now. But if something needs to change, a person has to look at the screen and adjust a setpoint or send someone out. Data comes in on its own; action only goes back through a person. Alex sees the lab heating up straight away, but someone still has to go and turn the ventilation up.

[SLIDE: Digital twin] `[CAM: corner]`

A digital twin closes the loop. Data flows automatically both ways: from the sensors into the twin, and from the twin back to the building as setpoints and schedules, with the right safeguards in place, of course. The twin sees the lab heating up and turns the ventilation up itself. Just like the thermostat.

[SLIDE: Where's the data flow?] `[CAM: off]`

Here it is as a table:

| | Digital Model | Digital Shadow | Digital Twin |
|---|---|---|---|
| **Physical → Digital** | Manual | Automated | Automated |
| **Digital → Physical** | Manual | Manual | Automated |

This is useful for planning. Going from a model to a shadow means sensors and data pipelines. Going from a shadow to a twin means analytics, simulation and a link into the control systems, and that's a much bigger step.

`[CAM: full]`

So my advice to Alex, and for most projects, is: start with a shadow and work towards a twin. Get the data flowing, learn from it, and add the feedback loop when you're ready.

And next time someone shows you a 3D model and calls it a digital twin, you know what to ask: where's the data flow?

---

## Video 1.5: Why Now? [~4 min]

[SLIDE: From Apollo to buildings] `[CAM: corner]`

If this is such a good idea, why is everyone only talking about it now?

The idea is actually pretty old. In the Apollo programme, NASA had simulators on the ground that mirrored the spacecraft. When Apollo 13 got into trouble, engineers used them to work out how to get the crew home safely. Michael Grieves described the concept for manufacturing in 2002, and the name "digital twin" caught on around 2010 through NASA. For years it mostly stayed in aerospace and manufacturing.

[SLIDE: Four threads converging] `[CAM: off]`

AEC got there on its own path. In the 80s and 90s, CAD made drawings digital, but it was basically digital paper. Then BIM added information: a wall knew what it was made of and its fire rating. But once the building was finished, the model usually just sat there. Meanwhile, smart buildings and sensors started producing live data, but in their own silo. Only now are these coming together.

[SLIDE: What made it possible] `[CAM: corner]`

Four things made that possible.

Sensors got cheap. Putting hundreds of them in a building went from unthinkable to normal.

Cloud computing made it affordable to store and process all that data.

AI and analytics gave us tools to find patterns in messy data from lots of sources. We'll come back to AI in Modules 3, 5 and 7.

And open standards like IFC and CityGML let systems understand each other's data. Without that, you just get fancier silos.

[SLIDE: Twins in AEC today] `[CAM: corner]`

Today you'll find twins at every stage of a building's life.

In design: a twin of an existing building gives the design team years of measured loads, so the next project is sized on real data, not rules of thumb.

On site: the contractor scans the building every week and compares it with the BIM, planned against actual, so a duct in the wrong place gets caught before the ceiling closes.

In infrastructure: strain sensors on bridges and tunnels show how the structure is really behaving.

And in operation, where this course spends most of its time, they save energy in buildings like Alex's. Cities use them too, to plan for things like flood risk. That last one is a big part of what we do at the Digital Twin Cities Centre here at Chalmers. In Module 6 you'll hear from people who build and run these systems, including Steve Brown and Navid Christensen, who both work on new build.

---

## Video 1.6: Your Learning Journey [~3 min]

[SLIDE: Key takeaways] `[CAM: corner]`

Let's wrap up. Three things from today.

One, digital twins solve real problems in AEC, like repetitive work, siloed data and not having a single source of truth. And they're not always worth it.

Two, a digital twin has three parts: the physical entity, the virtual replica and the information mechanism that connects them. No connection, no twin.

Three, there's a spectrum from model to shadow to twin, and it's all about data flow. Knowing where you are, and where you need to get to, is where every twin project starts.

[SLIDE: The road ahead] `[CAM: off]`

Every module builds on the last one, and Alex, Sam and Robin come along.

Module 2 gets precise about terms, standards and types of twins, so you can judge whether something really is one.

Module 3 is the technology Sam works with: sensors, platforms, the cloud, and where AI fits.

Module 4 zooms out from one building to the whole campus and the city, where Robin is planning the district heating.

Module 5 is about ontologies, how you structure what the twin knows. That's also when the first capstone starts.

Module 6 brings in people with real-world experience, and how to turn all of this into a roadmap.

And Module 7 looks ahead at where things are going.

[SLIDE: Before you move on] `[CAM: corner]`

Before you go on: have a look at the readings, try the practice quiz, and say hi in the discussion forum. Tell us your background and what you want out of this course. Then do the graded quiz. You get three attempts, so no stress.

`[CAM: full]`

Honestly, you'll learn as much from each other as from me.

[SLIDE: Module 1 outro] `[CAM: off]`

Thanks for being here. See you in Module 2.

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| 1.1 | Welcome | 1 min | Full camera to open and close, corner over the opening question |
| 1.2 | The Problem | 5 min | Corner throughout, so Alex and the campus stay on screen |
| 1.3 | What Is a Digital Twin? | 5 min | Mostly corner; diagrams, the ISO quote and the loop are slide only |
| 1.4 | Model, Shadow or Twin? | 4 min | Corner, table slide only, full camera for the closing advice |
| 1.5 | Why Now? | 4 min | Corner; the timeline is slide only |
| 1.6 | Your Learning Journey | 3 min | Corner, roadmap slide only, full camera for the last lines |
| | **Total** | **~22 min** | |

- **Camera rule of thumb:** a slide that introduces something visual (Alex, a diagram, a list) is never full camera. Full camera only for beats with no slide: openings, sign-offs and direct advice; corner for list and concept slides; slide only when a diagram, quote or table needs the whole screen (the corner box would cover it).
- **Cast slide:** "Who's involved?" uses `m01-meet-the-cast` (one clip per person) with the shared avatars from `resources/media/animations/_kit/alex.js`, the same faces as in Modules 2 to 7.
- **Recurring cast:** Alex (uses the twin), Sam (builds it) and Robin (city energy planner, plans with it), all they/them, and the chemistry building come back later (data and AI in Module 3, campus and city scale in Module 4, ontology in Module 5, roadmap in Module 6). Keep the details consistent. Robin is at the city's planning office; the city's energy company runs the district heating network.
- **Moved to Module 2:** the Kritzinger paper in depth, the literature-review evidence, and maturity models.
- **Cut in v5:** "Structure creates intelligence" (ontology teaser). It isn't in the Module 1 learning outcomes, and Module 5 covers it.
- **Dropped:** the "social layer" thread.
- **Moved to Module 0 in v5.3:** the course outcomes and how the course works. Video 1.1 now opens straight on the subject.
- **AEC breadth in v5.4:** 1.1 says honestly that we follow one building from design to demolition but spend most time in operation; 1.5 has one beat each for design, construction and infrastructure. About +1 minute.

---

*Script version: 5.4 · Last updated: 1 November 2026*
