# Module 6: Expert Perspectives & Implementation - Video Script

**Target duration:** ~38 minutes (6 videos, two of them interviews)
**Module:** 6 of 7
**Presenter:** Sanjay Somanath (everything recorded on camera)
**Interviews:** Steve Brown (Sweco) and Navid Christensen (White Arkitekter)
**Cast:** Alex (facility manager, runs the campus twin), Sam (digital twin developer, builds it), Robin (energy planner at the city). All they/them.
**Module learning outcomes:** MLO6.1 evaluate real twin projects critically · MLO6.2 turn expert insights into implementation considerations · MLO6.3 develop a phased roadmap

> **Cues**
> `[SLIDE: title]` is when a slide comes up. The text under it is what I say.
> `[CAM: full]` me full screen, no slide. `[CAM: corner]` slide with me in the bottom-right corner. `[CAM: off]` slide only, voice over (diagrams that need the whole screen).
> `[ANIM: scene clip]` plays the next clip of an animation on that slide.
> This is a guide to talk from, not a text to read word for word. Say it your own way.

> **Waiting on the transcripts:** the lead-outs in 6.2 and 6.3 are drafts written from the interview guides. Check them against what Steve and Navid actually said, and swap in their own words where they're better.

---

## Video 6.1: Alex's Proposal [~3 min]

[SLIDE: Module 6 intro] `[CAM: off]`

`[CAM: full]`

Welcome to Module 6. For five weeks we've been building up the pieces: what a twin is, the standards, the technology, the scales and the ontology. This week is about putting them to work in the real world, and that's where most twin projects actually succeed or fail.

[SLIDE: Twenty buildings by 2028] `[CAM: corner]`
`[ANIM: m06-expert-lenses 1]`

Let's go back to the campus. Say a couple of years have passed. The chemistry building has a working twin. The ventilation data is clean, the ontology knows AHU-2 serves the labs, and the holiday schedule runs itself. So Alex wants more. Alex's plan for the director is: let's twin all twenty buildings by 2028.

It sounds reasonable. But before Alex takes it upstairs, it's worth testing it from a few sides.

[SLIDE: Three sides of one plan] `[CAM: corner]`
`[ANIM: m06-expert-lenses 2]`

The first side is technology and money. Who pays, and for how long? And does the second twin cost less than the first? That's Sam's world, the person who builds it, and it's what Steve Brown has spent his career on.

`[ANIM: m06-expert-lenses 3]`

The second side is people. Who uses this every day, and do they trust it? A twin nobody trusts is just an expensive dashboard. That's where Navid Christensen comes in.

`[ANIM: m06-expert-lenses 4]`

And the third side is the city. Robin, the energy planner at the city, wants the campus's heat data for the district heating plan. What can we share, and under whose rules? We'll look at that one together, in video 6.4.

[SLIDE: How to watch this week] `[CAM: corner]`

So as you watch the interviews, keep Alex's plan in mind and listen for one thing in each. With Steve: what makes the second twin cheaper than the first? With Navid: what does the twin miss about the people who use the building?

Then in 6.5 we'll turn all of it into a roadmap, which is exactly what you need for the Plan and Roles parts of Capstone 2.

`[CAM: full]`

Two reminders. Capstone 1, your ontology, is due at the end of this week. And Capstone 2 opens this week, with its own intro and instructions videos. Watch those after this one. And while you listen to Steve, think about the choices you made in yours. Let's start with him.

---

## Video 6.2: Steve Brown, the Commercial Lens [~12 min]

[SLIDE: Steve Brown] `[CAM: corner]`

**Lead-in (~20 s)**

Steve Brown leads digital twins at Sweco, and before that he was a CTO in manufacturing. You've already met his big idea in Module 5: twin the process, not the asset. Remember Lab 3, where every piece of equipment said OK and the room was still too hot when it was full. Most of Steve's work is on new projects at an engineering consultancy, not on buildings that have stood for fifty years like Alex's. So listen for two things: what it costs to plan a twin from day one instead of bolting it on later, and why he cares so much about the second twin.

[INTERVIEW: Steve Brown, edited to ~10 min]
`[CUTAWAY: m06-cost-per-twin 1–3 when Steve talks about tactical vs strategic, or the cost of the next twin]`

[SLIDE: Twin 1 buys the platform] `[CAM: corner]`
`[ANIM: m06-cost-per-twin 1]`

**Lead-out (~1 min, check against transcript)**

So let's put that on Alex's plan. The chemistry twin was expensive, and most of that cost wasn't the chemistry building. It was the ontology, the data pipelines, and Sam and Alex learning how to do it.

`[ANIM: m06-cost-per-twin 2]`

The physics building reuses all of that. Same ontology, same pipelines. So it costs a fraction.

`[ANIM: m06-cost-per-twin 3]`

And by building twenty, a twin costs maybe a fifth of the first one. That's what Steve means by pushing the cost of the next twin towards zero.

`[ANIM: m06-cost-per-twin 4]`

That's also the difference between a tactical twin and a strategic one. A tactical twin fixes one problem in one building, and that can be the right call. A strategic twin is a platform every building plugs into. Alex's plan only makes sense as the second kind. And it only works if the ontology and pipelines are yours to reuse, which is something we'll come back to in Module 7.

Alex had to bolt the twin onto a building from 1972. But the 2035 refit and the new wing are a chance to do it Steve's way: plan the sensors, the ontology and the handover into the design, so the new wing has a twin on the day it opens.

---

## Video 6.3: Navid Christensen, the People Lens [~10 min]

[SLIDE: Navid Christensen] `[CAM: corner]`

**Lead-in (~20 s)**

Navid Christensen is an architect and methodology lead at White Arkitekter, and he works on the Malmö Generate District, a district that's still being designed and built. He'll push back on some of what we said in Modules 1 and 2. He doesn't even like the word "digital twin". That's fine. Listen for what a twin misses about people, and what it should know before anyone moves in.

[INTERVIEW: Navid Christensen, edited to ~9 min]
`[CUTAWAY: m06-human-layer 3–4 when Navid talks about silent data]`

[SLIDE: Silence is data too] `[CAM: off]`
`[ANIM: m06-human-layer 1]`

**Lead-out (~1 min, check against transcript)**

Let's try Navid's idea on our campus. Alex's twin has a physical layer and a digital layer.

`[ANIM: m06-human-layer 2]`

And both say everything's fine. The study area on level 2 is comfortable, and there are no complaints. Nobody books Lab 4 for group work, so demand looks low.

`[ANIM: m06-human-layer 3]`

But look at what people actually do. Students avoid the study area because it's loud and there are no sockets, so they go to the café or the library. And groups give up on Lab 4 because the booking form takes twenty minutes.

`[ANIM: m06-human-layer 4]`

That's what Navid calls silent data. No sensor logs a choice that was never made. The twin can't see it, because there's nothing to measure.

`[ANIM: m06-human-layer 5]`

So you ask. A two-question survey, a walk-through with students. It's not glamorous, but it puts the people back in the twin.

`[CAM: corner]`

This doesn't break the three-part model from Module 1. The physical entity, the replica and the connection are still there. It's a reminder that the people in the building are part of the physical side too, and they don't always show up in the data.

And you don't have to wait until people move in. For the new wing in 2035, the cheapest time to ask is at the design brief, before the layout is fixed. That's the kind of question Navid works on, in a district that's still being built.

---

## Video 6.4: Sharing with the City [~5 min]

[SLIDE: Robin's request] `[CAM: corner]`

In Module 4 we met Robin, the energy planner at the city. Robin's working on the 2035 district heating plan, and wants to know the heat demand of every campus building. It's a fair request: it helps the city size the network. But the campus has its own data, the energy company has its own, and so does the bus operator. So how do you share across organisations without losing control?

[SLIDE: One big database?] `[CAM: off]`
`[ANIM: m06-data-spaces 1]`

The obvious answer is to copy everything into one central city database. And it's been tried. But once the data's there, who owns it? Who's responsible if it leaks? One breach exposes everyone. And in practice, owners notice they've lost control, and they stop sharing.

[SLIDE: A data space] `[CAM: off]`
`[ANIM: m06-data-spaces 2]`

A data space turns that around. Each owner keeps their own data. There's a shared catalogue, so you can find out what exists, and there are shared rules for how it's used. Each owner connects through a connector, a piece of software that answers requests and checks them against the owner's rules. There's no shared copy.

`[ANIM: m06-data-spaces 3]`

So Robin asks for hourly heat demand per building. The campus connector checks the rule: aggregated per building, twelve months, for planning. That's allowed. The data goes to Robin, and it stays the campus's data.

`[ANIM: m06-data-spaces 4]`

Then Robin asks for occupancy per room. That's personal data, and the rule says it stays home. The connector refuses, and nobody had to have an awkward meeting about it.

[SLIDE: Who's behind this] `[CAM: corner]`

This isn't just an idea. The EU's data strategy is building common European data spaces for things like energy and mobility. The connector idea comes from the International Data Spaces Association, and Gaia-X works on the shared rules and trust. And a lot of research on urban twins, including work here at Chalmers, argues that the city twin of the future isn't one big model at all. It's a federation of twins that share through data spaces. That's Module 2's federated twin, with rules attached.

`[CAM: full]`

For Alex, the lesson is simple. Decide what you're willing to share, and on what terms, before Robin asks. We'll come back to the laws behind this, like the Data Act, in Module 7.

---

## Video 6.5: From Insights to a Roadmap [~6 min]

[SLIDE: Twenty buildings, one step at a time] `[CAM: corner]`

So Alex has heard from Steve and Navid, and from Robin. Time to turn "twenty buildings by 2028" into something you could actually run. That's a roadmap: phases, each with a goal, a gate you have to pass before the next one starts, and the people who join.

[SLIDE: Alex's roadmap] `[CAM: off]`
`[ANIM: m06-roadmap 1]`

Phase one, define. The goal is narrow: fume cupboard safety and holiday energy in the chemistry building. The gate is boring and essential: is there a named owner, and is there a budget? Alex and the estates director.

`[ANIM: m06-roadmap 2]`

Phase two, shadow. Live data from the building management system into a graph, read-only, one building. This is where Sam joins to build it. The gate: does the data pass the quality checks from Modules 3 and 5?

`[ANIM: m06-roadmap 3]`

Phase three, close the loop. The holiday schedule goes back to AHU-2 automatically. That's the step from shadow to twin in Module 1. The BMS contractor and the safety officer join, and the gate is the safety officer's signature.

`[ANIM: m06-roadmap 4]`

Phase four, roll out. Nineteen more buildings, same ontology, same pipelines. An ontology steward joins to keep the ontology consistent. The gate is Steve's question: is the cost per twin actually falling?

`[ANIM: m06-roadmap 5]`

And phase five, federate. Share through the city's data space. Robin and someone from legal join, and the gate is: are the usage rules agreed?

[SLIDE: Who owns it, who runs it] `[CAM: off]`
`[ANIM: m06-who-owns-who-runs 1]`

Look at who's on that roadmap, because owning a twin and running it aren't the same job. The estates director owns it: sets priorities, signs the budget and answers for it.

`[ANIM: m06-who-owns-who-runs 2]`

Alex runs it day to day. Alex knows the buildings and acts on what the twin says.

`[ANIM: m06-who-owns-who-runs 3]`

Sam builds and updates it: the pipelines, the ontology, the platform. At roll-out, an ontology steward joins Sam.

`[ANIM: m06-who-owns-who-runs 4]`

And a few more people are in the loop: the BMS contractor who connects it to the controls, the safety officer who signs off what it changes, and Robin at the city.

`[ANIM: m06-who-owns-who-runs 5]`

Remember the handover rule from Module 2? At every handover, name who owns the twin, who updates it and who may act on it. Here it is as a team. If you can fill in those three for every phase, your twin won't get orphaned.

[SLIDE: Your turn] `[CAM: corner]`
`[ANIM: m06-roadmap 6]`

Now it's your turn. Here's the same grid, empty. For Capstone 2, fill it in for your own twin: three to five phases, a goal and a gate for each, and who joins when. Start small, gate by gate, and bring each role in when its phase needs it. You can download the template from the course page.

If you're starting with a new building, phase one starts at the design brief. The roadmap is the same, just earlier. On Alex's campus that's the 2035 refit: the design team and the contractor join, and Module 2's handover rule covers the joins.

---

## Video 6.6: Recap [~2 min]

[SLIDE: Back to Alex's plan] `[CAM: off]`
`[ANIM: m06-expert-lenses 5]`

Let's go back to Alex's plan one more time. "Twenty buildings by 2028" became: start with chemistry, with the estates team. Build it once and reuse it for nineteen. Design it with the people who use it. And share heat data with the city, on our terms. It's the only version that passes all three tests.

[SLIDE: Three things from this week] `[CAM: corner]`

So three things from this week.

One, the first twin buys the platform. The value comes from making the next one cheaper.

Two, the data doesn't see everything. Ask the people the sensors can't hear.

Three, a twin needs a roadmap with gates, and named people who own it, run it and update it.

[SLIDE: Before you move on] `[CAM: corner]`

Before you go: the reflection questions for this module are required, so please do them. They're short. Capstone 1 is due at the end of this week. And start the roadmap for Capstone 2 while this is fresh.

`[CAM: full]`

Next week is the last module. Alex's director reads the roadmap, likes it, and asks one more question: can we put ChatGPT on it? See you there.

[SLIDE: Module 6 outro] `[CAM: off]`

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| 6.1 | Alex's Proposal | 3 min | Full camera to open and close, corner over the lenses |
| 6.2 | Steve Brown | 12 min | Corner lead-in; interview; corner lead-out over the cost curve |
| 6.3 | Navid Christensen | 10 min | Corner lead-in; interview; human layer slide only, corner to close |
| 6.4 | Sharing with the City | 5 min | Corner; the data space slide only; full camera to close |
| 6.5 | From Insights to a Roadmap | 6 min | Roadmap and team slide only; corner for "your turn" |
| 6.6 | Recap | 2 min | Lenses slide only, corner, full camera for the hand-off to Module 7 |
| | **Total** | **~38 min** | |

- **Interviews:** edit Steve to about 10 minutes and Navid to about 9. Use the animations as cutaways where the topic matches. The lead-ins and lead-outs are recorded separately.
- **Dessislava Petrova-Antonova** dropped out. Video 6.4 replaces her interview with a presenter-led video on data spaces. Her 2024 paper with Jorge Gil and Graham Kemp stays in the readings (required reading 2, for video 6.4).
- **Callbacks:** M1 shadow before twin (roadmap 2 to 3) and "who pays" (Steve); M2 federated twins and the handover rule (6.4, 6.5); M3 data quality (gate 2); M4 Robin's district heating request (6.4); M5 "twin the process" and ontology reuse (Steve). Forward: M7.3 approval before AI acts (gate 3), M7.4 lock-in (Steve's lead-out), M7.5 data spaces and the Data Act (6.4), M7.6 "have a roadmap, and people who own it" (6.5).
- **Recurring case:** Alex, Sam and Robin (they/them); the chemistry building, AHU-2, Labs 1 to 6, the study area on level 2.

---

*Script version: 2.1 (AEC: new-build framing; interview lead-outs still to check) · Last updated: 1 November 2026*
