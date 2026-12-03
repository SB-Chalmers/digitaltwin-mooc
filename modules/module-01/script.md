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

Here's a simple question. How is a building actually doing? Not how it was designed to work, but how it's working right now, with people in it. Most of the time, nobody really knows. And that's the kind of question digital twins are meant to help with.

This week we'll work out what a twin is, what it isn't, and when it's worth having one. That goes whether you'll end up using twins, building them, or planning a city with one. Across the course we follow one building through its whole life, from design and construction to operation and demolition. We'll spend most of our time in operation, because that's where a building and its twin spend most of their years.

`[CAM: full]`

To keep things tangible, we'll follow a few personas through the course. One of them might be you, or someone you'll work with once you start using digital twins. Let's meet the first one.

---

## Video 1.2: The Problem [~5 min]

[SLIDE: Meet Alex] `[CAM: corner]`

This is Alex. Alex is the facility manager for a university campus with twenty buildings. The buildings were put up over about fifty years, so they all have different systems, different documentation, and data of very different quality.

One morning Alex gets a call: the ventilation in the chemistry building is down. People work with dangerous chemicals in there, so this is a safety issue, and Alex needs to find out what's going on quickly.

A technician goes over and finds that the main fan has stopped. They'll fix it. But Alex has to decide which labs to close, and for how long. So Alex starts looking for information. The building management system, that's the software that monitors the building, should show what happened. But its sensors haven't been checked in years, so Alex doesn't trust the numbers. Alex needs the drawings to see which labs that fan serves. The only copy is a PDF from 2008. And to know if this has happened before, Alex has to call the maintenance contractor. They keep the repair history in their own system.

So the information Alex needs does exist, but it's spread across three places, and it takes a morning of phone calls and emails to piece it together.

[SLIDE: Three persistent problems] `[CAM: corner]`

And this isn't just Alex. Three problems come up in almost every building.

The first is repetitive work. The same information gets typed in again and again. Once for design, again for construction, and again for running the building. Every time, there's a chance to get it wrong.

The second is siloed data. The architect's model, the contractor's schedule and Alex's maintenance records all sit in different places. They don't talk to each other.

And because of that, there's no single source of truth. Which floor plan is the current one? Whose energy numbers are right? So people end up making decisions on data that's incomplete or out of date.

[SLIDE: What if?] `[CAM: corner]`

Now imagine it worked differently.

Alex wants to change the ventilation schedule in the chemistry building. What if Alex could test it first, and see what it does to energy use, before changing anything in the real building? That's what-if analysis.

What if the building could warn Alex a few days before the fan fails, instead of after? That's predictive maintenance.

And what if the designers, the contractors, the owner and Alex's team all worked from the same up-to-date data?

That's roughly what digital twins promise.

[SLIDE: Not always the answer] `[CAM: corner]`

But a digital twin isn't always the right choice.

For a storage shed, a simple 3D model is enough. For a site office that's gone in six months, a twin will never pay for itself.

And a twin costs more than money. You need sensors, you need somewhere to store and process the data, and someone has to keep it up to date. So a good first question is: who's paying for this, and what do they get out of it? If there's no clear answer, something simpler is probably enough.

Working out when a twin makes sense is a big part of this course, and we'll do that with Alex.

[SLIDE: Who's involved?] `[CAM: corner]`

Alex isn't the only one involved, though. Alex uses the twin to run the buildings day to day.

We also have Sam. Sam works on the university's digital team. Sam builds the twin, connects it to the building's systems, and keeps it running.

And finally, we have Robin. Robin is an energy planner at the city. The campus gets its heat from the city's district heating network, and Robin is planning that network for 2035. So Robin needs to know how much heat the campus will use in the future.

We'll come back to all three of them throughout the course.

---

## Video 1.3: What Is a Digital Twin? [~5 min]

[SLIDE: Start with something familiar] `[CAM: corner]`

So what is a digital twin? Instead of starting with a definition, let's start with something small.

Imagine a smart thermostat in your home. It has a sensor that measures the temperature. Over time it learns how your home behaves. How fast it warms up, how fast it cools down when it's cold outside, and when you're usually home. Then it switches the heating on by itself, early enough that the house is warm when you get back.

So there's a real thing, your home. There's a digital model of how your home behaves. And there's a connection between them that runs both ways. Measurements come in, and decisions go back out to the heating. That's a digital twin, just a very small one. Everything else in this module is a bigger version of the same idea.

[SLIDE: Three components] `[CAM: off]`

Every digital twin has these three parts. Let's look at them in Alex's chemistry building.

[SLIDE: 1 · Physical entity] `[CAM: corner]`

The physical entity is the real thing. Here it's the chemistry building, with its ventilation, its labs and the people working in it. It could just as well be a bridge, a tunnel or a whole neighbourhood.

[SLIDE: 2 · Virtual replica] `[CAM: corner]`

The virtual replica is the digital side. It's often more than a 3D model. It also covers how the building's systems are connected, and simulations and analysis that help make sense of the data. We'll come back to the 3D model question in the next video.

For Alex, the replica might start from the building's BIM model, the 3D model from when it was designed. But that's only a starting point. To be part of a twin, it also needs to know what's happening in the building now.

[SLIDE: 3 · Information mechanism] `[CAM: corner]`

The information mechanism connects the two. Sensors measure things like temperature, airflow and how many people are in a room, and send that to the replica. And it works the other way too. What comes out of the digital side can go back and change things in the building.

Without that connection, Alex has a model and a building. With it, Alex has a twin.

[SLIDE: The ISO definition] `[CAM: off]`

There's also an international ISO standard for digital twins, from 2023. It defines a digital twin as:

"A digital representation of a target entity with data connections that enable convergence between the physical and digital states at an appropriate rate of synchronization."

In plain words, it's a digital version of something real, with data connections that keep the two in step, as often as you need them to be.

I like two things about it. First, it doesn't say anything about buildings. It says "target entity", because the same idea works for a factory, a bridge, a city or even a person's heart. Second, it says "an appropriate rate", not "real time". How often you need new data depends on what you're doing. For Alex's ventilation, every few minutes matters. For checking the condition of a façade, once a month might be fine.

We'll look at the standards properly in Module 2.

[SLIDE: The loop in action] `[CAM: off]`

So here's the whole loop in Alex's building. Sensors send temperature, airflow and occupancy to the twin. Alex asks a question: what if we turn the ventilation down in the empty labs over the holidays? The twin runs the numbers, the savings look good, and nothing unsafe happens. So the new schedule goes straight to the building's controls.

Data goes from the building to the twin, the twin works something out, and the result goes back to the building. That full loop is what makes it a twin.

---

## Video 1.4: Model, Shadow or Twin? [~4 min]

[SLIDE: Not everything called a twin is one] `[CAM: corner]`

This is where I see the most confusion. People use digital model, digital shadow and digital twin as if they mean the same thing. They don't. The difference is about how data moves between the real building and the digital one. This way of splitting them up comes from Kritzinger and colleagues, and we'll look at their work properly in Module 2.

Let's try it on Alex's building. Say one of the labs starts to overheat. We'll play that out three times: with a model, with a shadow and with a twin.

[SLIDE: Digital model] `[CAM: corner]`

A digital model has no automatic data flow at all. Everything is updated by hand. So the model has no idea the lab is hot.

Alex has BIM models for the newer buildings. They're accurate on the day the building is handed over. But when a lab is refitted, someone has to update the model by hand, and usually nobody does. So over time the model drifts away from the real building. Most BIM models are digital models. And this is the most common mix-up I see. A 3D model, however detailed and however nice it looks, is a digital model. It's useful, but on its own it's not a twin.

[SLIDE: Digital shadow] `[CAM: corner]`

A digital shadow adds automatic data flow in one direction, from the building to the digital side.

Alex's building management dashboard is a shadow. Temperature and airflow come in automatically, so Alex can see straight away that the lab is getting hot. But to do something about it, a person still has to change a setting or send someone over.

[SLIDE: Digital twin] `[CAM: corner]`

A digital twin closes the loop. Data flows automatically both ways. From the sensors into the twin, and from the twin back to the building, with safeguards in place. So the twin sees the lab getting hot and turns up the ventilation itself. Just like the thermostat.

[SLIDE: Where's the data flow?] `[CAM: off]`

Here it is as a table:

| | Digital Model | Digital Shadow | Digital Twin |
|---|---|---|---|
| **Physical → Digital** | Manual | Automated | Automated |
| **Digital → Physical** | Manual | Manual | Automated |

This also helps with planning. Going from a model to a shadow means adding sensors and getting the data in. Going from a shadow to a twin means adding analysis and connecting to the building's controls, and that's a much bigger step.

`[CAM: full]`

So for Alex, and for most projects, I'd start with a shadow. Get the data flowing, learn from it, and add the loop back to the building when you're ready.

And when you come across a project that's called a digital twin, a good first thing to check is how the data moves, and whether it goes both ways.

---

## Video 1.5: Why Now? [~4 min]

[SLIDE: From Apollo to buildings] `[CAM: corner]`

If this is such a good idea, why is everyone only talking about it now?

The idea itself is quite old. In the Apollo programme, NASA had simulators on the ground that mirrored the spacecraft. When Apollo 13 got into trouble, engineers used them to work out how to get the crew home. Michael Grieves described the idea for manufacturing in 2002, and the name "digital twin" caught on around 2010. For a long time it mostly stayed in aerospace and manufacturing.

[SLIDE: Four threads converging] `[CAM: off]`

In AEC it came along a different path. In the 80s and 90s, CAD made drawings digital, but it was basically digital paper. Then BIM added information, so a wall knew what it was made of and what its fire rating was. But once the building was finished, the model usually just sat on a computer somewhere. At the same time, buildings started getting fitted out with sensors and producing live data, but that data too sat in its own system. And it's only recently that these have started to come together.

[SLIDE: What made it possible] `[CAM: corner]`

A few things made that possible.

Sensors got cheap, so putting hundreds of them in a building is more common.

Cloud computing made it affordable to store and process all that data.

AI and analytics made it easier to find patterns in messy data from lots of different sources. We'll come back to AI in the upcoming modules.

Then you have open standards. IFC is a shared format for building information, so a model made in one tool can be opened in another, and a wall is still a wall, with its materials and properties. CityGML does the same for 3D city models. Without shared formats like these, every system stores its data in its own way, and connecting them takes a lot of custom work.

[SLIDE: Twins in AEC today] `[CAM: corner]`

Today you'll find twins at every stage of a building's life.

In design, a twin of an existing building can give the design team years of measured data, so the next project is designed from how buildings actually perform, rather than from standard estimates.

On a construction site, a contractor can scan the building every week and compare it with the BIM model. So if a duct is in the wrong place, they catch it before the ceiling goes in.

In infrastructure projects, sensors on bridges and tunnels show how the structure is really behaving.

And in operation, which is where this course spends most of its time, twins help save energy in buildings like Alex's. Cities use them too, for example to plan for flood risk. That's a big part of our research here at Chalmers.

In Module 6 you'll hear from two people who build and run these systems, Steve Brown and Navid Christensen.

---

## Video 1.6: Your Learning Journey [~3 min]

[SLIDE: Key takeaways] `[CAM: corner]`

So, to wrap up, there are three things I'd like you to take away from this module.

First, digital twins can help with real problems in AEC, like the same data being typed in again and again, data sitting in separate systems, and nobody knowing which version is right. But not every problem needs a digital twin to solve it.

Second, a digital twin has three parts: the physical building, the virtual replica, and the connection between them. Without that connection, it isn't a twin.

And third, there's a spectrum from model to shadow to twin, and what separates them is in which directions the data flows. Working out where you are on that spectrum, and where you need to be, is a good place to start any twin project.

[SLIDE: The road ahead] `[CAM: off]`

Each module builds on the one before, and Alex, Sam and Robin come along the whole way.

In Module 2 we get more precise about the terms, the standards and the different types of twins, so you can judge whether something really is one.

Module 3 is about the technology Sam works with: sensors, platforms, the cloud, and where AI fits in.

In Module 4 we zoom out from one building to the whole campus and the city, where Robin is planning the district heating.

Module 5 is about ontologies, which is how you structure what the twin knows. That's also where the first capstone starts.

In Module 6 you'll hear from experts who've done this in practice, and we look at how to turn it all into a plan.

And Module 7 looks at where things are heading.

[SLIDE: Before you move on] `[CAM: corner]`

Before you move on, have a look at the readings and try the practice quiz. Then go to the discussion forum and tell us a bit about your background and what you'd like to get out of the course. After that, do the graded quiz.

`[CAM: full]`

Engagement counts for about 5% of the grade in this course, so I really encourage you to visit the forum. A lot of you work in very different parts of the industry, and you'll learn a lot from each other.

[SLIDE: Module 1 outro] `[CAM: off]`

Thanks, and see you in Module 2.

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
