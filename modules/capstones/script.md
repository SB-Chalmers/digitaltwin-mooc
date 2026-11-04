# Capstones: Intro and Instruction Videos - Video Script

**Target duration:** four short videos, ~8 minutes in all: an intro and an instructions video for each capstone
**Released:** Capstone 1 in week 5 with Module 5, Capstone 2 in week 6 with Module 6
**Presenter:** Sanjay Somanath (everything recorded on camera)
**Recurring case:** the 20-building campus. **Alex** (facility manager) uses the twin, **Sam** (the university's digital twin developer) builds it, **Robin** (city energy planner) plans district heating with it. All three are they/them.
**Learning outcomes:** Capstone 1: LO7, MLO5.2. Capstone 2: LO4, LO5, LO6, LO8 (and LO9 through the AI paragraph), MLO6.3.

These videos live in their own decks (`slides/capstone-1.pptx`, `slides/capstone-2.pptx`), not in the module decks, so they can be re-recorded or re-released without touching a module. The written instructions are the two starter kits in `resources/`.

> **Cues**
> `[SLIDE: title]` is when a slide comes up. The text under it is what I say.
> `[CAM: full]` me full screen, no slide. `[CAM: corner]` slide with me in the bottom-right corner. `[CAM: off]` slide only, voice over (diagrams and animations that need the whole screen).
> This is a guide to talk from, not a text to read word for word. Say it your own way.

---

## Video C1.1: Capstone 1, Your Ontology [~1.5 min]

[SLIDE: Capstone 1] `[CAM: full]`

This is your first capstone. You'll design version one of an ontology for a digital twin of a system you choose. In this video I'll show you that the five steps from Module 5 work outside a building. In the next one, I'll walk through exactly what to hand in.

[SLIDE: Same steps, another system] `[CAM: off]`

Here's Robin's world instead of Alex's: a district heating network.

One, the process: keep homes warm with as little heat lost as possible. It involves the plant, the pipes, the substations and the buildings, and you know it's working from how much of the heat sent out is lost in the pipes.

Two, the questions. Which pipe sections lose the most heat? Which buildings run cold on the coldest day? Which substations have no meter?

Three, the concepts: Plant, PipeSection, Substation, Building, Meter, and the process itself. Relations: feeds, serves, measures.

Four, the diagram. Five, the data: pipes and substations from the utility's map, buildings from the city's register, readings from the heat meters. And a check: every substation has a meter. Three don't, and now Robin knows which.

Same steps, completely different system.

`[CAM: full]`

So pick a system you know, from your work if you can, and one process it supports. It doesn't have to be a building in use: a building site, a bridge, a design project or a district that's still being planned all work too. Then watch the instructions.

---

## Video C1.2: Capstone 1, What to Hand In [~1.5 min]

[SLIDE: What to hand in] `[CAM: corner]`

What to hand in is in the starter kit, and it follows the five steps: your system and its process, with how you'd measure it; five competency questions; your ERD; a table of your classes, each with a one-line definition and where its data comes from; and which published ontologies you reused, and why.

[SLIDE: How it's graded] `[CAM: corner]`

That's also how it's graded: a clear description of the system and its process, an ontology that's complete and hangs together, a readable ERD, and good reasons for your choices. The kit has the Lab 3 example filled in, so you can see what good looks like.

[SLIDE: Common mistakes] `[CAM: corner]`

The most common mistakes: an asset list with no process; tables copied in as classes; vague names; no cardinality; and trying to model everything. Pick one process and do it well. A clear version one with five well-chosen classes beats a huge diagram that tries to model everything.

`[CAM: full]`

It's due at the end of week 6. Post your process and first sketch in the forum this week, and I'm looking forward to reading them.

---

## Video C2.1: Capstone 2, Your Project, End to End [~2 min]

[SLIDE: Capstone 2] `[CAM: full]`

Your second capstone pulls the whole course together. You'll write the specification for a digital twin project: the kind of document someone could fund, build and run. It's due at the end of week 7, so you have two weeks, and Modules 6 and 7 feed straight into it.

[SLIDE: Six questions] `[CAM: corner]`

A specification answers six questions. Why build it? Who is it for? What is it made of? What data does it need? Who does what? And in what order?

You've already seen every one of these. So let me run Alex's campus through them, one line each, to show you how they fit together.

[SLIDE: Alex's specification on one page] `[CAM: off]`

Why: the chemistry building's ventilation fails without warning, Lab 3 overheats when it's full, and the building uses about three times the campus median energy. Value: fewer failures, safe fume cupboards, lower night and holiday energy, and you can measure all three. That's Module 1's question, who pays and why.

Who: Alex uses it, Sam builds it, the estates director owns and funds it, the people in the labs live with it, and Robin at the city asks for its data. That's Module 4's three people, and more.

What: a stack, layer by layer. Calibrated sensors on AHU-2 and Labs 1 to 6, a gateway on site, a twin graph with an ontology, an anomaly model, and a 3D view. Open formats, so any layer can be swapped. That's Modules 3 and 5.

Data: live, static and event data, at the scale each question needs. Per minute for Alex, per building per hour for Robin. Quality checks where data is joined, and no personal data the process doesn't need. Modules 3, 4 and 5.

Roles and plan: who owns, runs, builds and updates it, and five phases, each with a gate. That's Module 6's roadmap.

`[CAM: full]`

Your project will be different, and it should be. Start from a problem you know. A building site, a bridge, a design project or a district that's still being planned all work too. In the next video I'll go through what to hand in and how it's graded.

---

## Video C2.2: Capstone 2, What to Hand In [~2.5 min]

[SLIDE: What to hand in] `[CAM: corner]`

The starter kit has a template with six sections, in the same order as the questions. Four to six pages is plenty.

Why: the problem, the use case and the value, with at least one thing you could measure. And one honest line on why a simpler solution isn't enough.

Who: the people who use it, build it, own it and ask things of it.

What: the technology, layer by layer, and why you chose it. If there's an AI component, add one paragraph: what it does, how far it may decide on its own, using the four levels from Module 7, and who is accountable.

Data: the sources, the scale and update rate each question needs, and how you'll check the data.

Roles and Plan: your roadmap from video 6.5, three to five phases, each with a goal, a gate and the people who join.

[SLIDE: How it's graded] `[CAM: corner]`

Five criteria, a fifth of the grade each: the problem and its value; why you chose the technology; the data requirements; the team and the resources; and whether the whole thing is feasible and hangs together. The kit describes what strong and weak look like for each.

[SLIDE: Common mistakes] `[CAM: corner]`

The mistakes I see most: starting from a product instead of a problem; value with nothing you could measure; one scale of data for every question; an AI that acts with nobody accountable; and a roadmap that tries to twin everything in phase one, with no gates and no named owner.

`[CAM: full]`

Before you hand it in, run it through the future-proofing checklist from Module 7. It's at the end of the starter kit. Good luck. I'm looking forward to reading what you build.

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| C1.1 | Capstone 1: Your Ontology | 1.5 min | Full camera, district heating animation slide only |
| C1.2 | Capstone 1: What to Hand In | 1.5 min | Corner, full camera for the sign-off |
| C2.1 | Capstone 2: Your Project, End to End | 2 min | Full camera to open and close, corner and slide only for the example |
| C2.2 | Capstone 2: What to Hand In | 2.5 min | Corner, full camera for the sign-off |
| | **Total** | **~7.5 min** | |

- **Animations:** m05-same-steps-elsewhere (C1.1). C2.1 uses a native one-page table, no animation.
- **Case facts** (keep consistent with the modules): AHU-2 serves Labs 1–6; fume cupboards in Labs 2 and 5; the chemistry building at 410 kWh/m² a year, about three times the campus median (Module 2); roadmap phases define, shadow, close the loop, roll out, federate (Module 6).
- **Moved here** from the Module 5 script (the Capstone 1 video) on 31 October 2026, and split into intro and instructions. The Capstone 2 videos are new.

---

*Script version: 1.0 · Last updated: 31 October 2026*
