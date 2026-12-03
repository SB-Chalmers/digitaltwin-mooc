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

This is your first capstone. You'll design the first version of an ontology for a digital twin, for a system you choose. In this video, I'll show you that the five steps from Module 5 work outside a building too. In the next one, I'll go through what to hand in.

[SLIDE: Same steps, another system] `[CAM: off]`

Let's take Robin's world instead of Alex's: a district heating network. That's the pipes that carry hot water from a heating plant out to the buildings in a city.

Step one is the process. Here, it's keeping homes warm while losing as little heat as possible along the way. That involves the plant, the pipes, the substations and the buildings. And you can tell how well it's working from how much heat is lost in the pipes.

Step two is the questions the twin should answer. Which pipes lose the most heat? Which buildings get cold on the coldest days? And which substations don't have a meter?

Step three is the concepts: the things in the system, and how they relate to each other. The plant feeds the pipes, the pipes serve the buildings, and the meters measure them.

Step four, you draw it as a diagram.

And step five is the data: where each piece comes from. The pipes come from the energy company's map, the buildings from the city's register, and the readings from the heat meters. Then you add checks, like "every substation should have a meter". Robin runs that check and finds the ones that don't.

So it's the same steps, for a completely different system.

`[CAM: full]`

So pick a system you know, from your work if you can, and one process it supports. A process is something the system does that you can measure. In Module 5, it was keeping the labs safe and comfortable. It doesn't have to be a building in use, though. It could be getting materials to a building site when they're needed. Or spotting damage on a bridge before it becomes dangerous. Or keeping a new design within its energy target as the design changes.

Then watch the next video for what to hand in.

---

## Video C1.2: Capstone 1, What to Hand In [~1.5 min]

[SLIDE: What to hand in] `[CAM: corner]`

Everything you need is in the starter kit, on the Capstone 1 page in Canvas. It has a template to fill in, and two to four pages is plenty. You hand it in as a PDF.

The template follows the same five steps. You describe your system, its process, and how you'd measure it. You write five questions the twin should answer. You draw your diagram. You list your concepts, each with a short definition and where its data comes from. And you say which existing ontologies you reused, and why.

You can draw the diagram in any tool you like. PowerPoint works fine, and so do free online tools like draw.io or Miro. A clear photo of a drawing on paper is fine too. What matters is that it's easy to read, not how polished it looks.

[SLIDE: How it's graded] `[CAM: corner]`

It's graded on four things: a clear description of your system and its process, an ontology that's complete and consistent, a diagram that's easy to read, and good reasons for your choices. The starter kit has the Lab 3 example filled in, so you can see what a good answer looks like.

[SLIDE: Common mistakes] `[CAM: corner]`

A few mistakes come up a lot. Listing equipment without a process. Copying database tables straight in as concepts. Using vague names. Not saying how many of one thing can link to another. And the biggest one: trying to model everything. Pick one process and do it well. A clear first version with a handful of well-chosen concepts is much more useful than a huge diagram.

`[CAM: full]`

A good way to start is to write your process down in one sentence, and then your five questions. The concepts usually come out of the questions. Post your process and a first sketch in the forum this week, so you can get feedback early. It's due at the end of week 6. I'm looking forward to reading them.

---

## Video C2.1: Capstone 2, Your Project, End to End [~2 min]

[SLIDE: Capstone 2] `[CAM: full]`

Your second capstone brings the whole course together. You'll write a specification for a digital twin project. That's a document that explains what the twin is for, what it's made of, and how it gets built, so that someone could decide to fund it, build it and run it. It's due at the end of week 7, so you have two weeks, and Modules 6 and 7 feed straight into it.

[SLIDE: Six questions] `[CAM: corner]`

A specification answers six questions. Why build it? Who is it for? What is it made of? What data does it need? Who does what? And in what order?

You've already seen all of these in the course. So let me run Alex's campus through them quickly, to show how they fit together.

[SLIDE: Alex's specification on one page] `[CAM: off]`

Why? The ventilation in the chemistry building fails without warning, one of the labs gets too hot when it's full, and the building uses far more energy than the rest of the campus. So the value is fewer breakdowns, safer labs and lower energy use. And you can measure all three.

Who? Alex uses the twin, Sam builds it, and the university, as the owner, pays for it. The people working in the labs live with it. And Robin at the city asks for its data.

What? Sensors in the building, a model that links all the data together, and a few tools on top, like a 3D view. All in open formats, so any part can be replaced later.

Data? Live readings, fixed information like drawings, and events like repairs. Each at the level of detail its question needs: every minute for Alex, and every hour per building for Robin. With checks wherever data gets joined, and no personal data that isn't needed.

And finally, who does what, and in what order. Who owns the twin, runs it, builds it and keeps it up to date. And a plan in a few phases, where you check that it's working before you move on. That's the roadmap from Module 6.

`[CAM: full]`

Your project will be different, and it should be. Start from a problem you know. It can be in design, on a building site, in a building in use, or across a city. For example, a contractor who wants to compare the progress on site with the plan, every week. And you can build on the system you chose for Capstone 1. You already have its process, its questions and its data, so you're off to a good start.

In the next video, I'll go through what to hand in and how it's graded.

---

## Video C2.2: Capstone 2, What to Hand In [~1.5 min]

[SLIDE: What to hand in] `[CAM: corner]`

The starter kit is on the Capstone 2 page in Canvas. It has a template that follows the six questions, and the kit explains what goes in each section. Four to six pages is plenty, plus your roadmap, and you hand it in as a PDF. As with Capstone 1, you can make your diagrams in any tool you like.

Two parts are worth a bit of extra care. First, say honestly why a simpler solution isn't enough. Sometimes a spreadsheet or a few sensors would do the job, and it's fine to say where that's true. Second, if your twin uses AI, add one paragraph: what it does, how much it's allowed to decide on its own, and who is responsible for it. Module 7 gives you a simple scale for that.

[SLIDE: How it's graded] `[CAM: corner]`

It's graded on five things, and they follow the same questions. The last one checks that the whole plan hangs together and could actually be done. The starter kit describes what strong and weak answers look like for each.

[SLIDE: Common mistakes] `[CAM: corner]`

Some mistakes come up a lot. Starting from a product instead of a problem. Claiming value without anything you could measure. Using the same level of data detail for every question. An AI that makes decisions with nobody responsible for them. And a plan that tries to twin everything at once, with no checks along the way and nobody in charge.

`[CAM: full]`

Capstone 2 comes out the same week Capstone 1 is due, so finish Capstone 1 first. Then start with the why. Write down the problem in a few sentences, and who has it. The rest follows from there. Before you hand it in, go through the future-proofing checklist from Module 7. It's at the end of the starter kit. Good luck, and I'm looking forward to reading what you come up with.

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| C1.1 | Capstone 1: Your Ontology | 1.5 min | Full camera, district heating animation slide only |
| C1.2 | Capstone 1: What to Hand In | 1.5 min | Corner, full camera for the sign-off |
| C2.1 | Capstone 2: Your Project, End to End | 2 min | Full camera to open and close, corner and slide only for the example |
| C2.2 | Capstone 2: What to Hand In | 1.5 min | Corner, full camera for the sign-off |
| | **Total** | **~6.5 min** | |

- **Animations:** m05-same-steps-elsewhere (C1.1). C2.1 uses a native one-page table, no animation.
- **Case facts** (keep consistent with the modules): AHU-2 serves Labs 1–6; fume cupboards in Labs 2 and 5; the chemistry building at 410 kWh/m² a year, about three times the campus median (Module 2); roadmap phases define, shadow, close the loop, roll out, federate (Module 6).
- **Moved here** from the Module 5 script (the Capstone 1 video) on 31 October 2026, and split into intro and instructions. The Capstone 2 videos are new.

---

*Script version: 1.2 · Last updated: 3 December 2026 (rehearsed in Sanjay's spoken voice before recording)*
