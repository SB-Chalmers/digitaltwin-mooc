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

> **Transcripts:** 6.2 is written from Steve's transcript (`DTMOOC_SteveTranscript.srt`, not in git). 6.3 is written from Navid's transcript (`DTMOOC_NavidTranscript.vtt`, not in git).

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

So as you watch the interviews, keep Alex's plan in mind and listen for one thing in each. With Steve: where should a twin start, and who pays for it? With Navid: what do people add to a twin, and what does it take to succeed?

Then in 6.5 we'll turn all of it into a roadmap, which is exactly what you need for the Plan and Roles parts of Capstone 2.

`[CAM: full]`

Two reminders. Capstone 1, your ontology, is due at the end of this week. And Capstone 2 opens this week, with its own intro and instructions videos. Watch those after this one. And while you listen to Steve, think about the choices you made in yours. Let's start with him.

---

## Video 6.2: Steve Brown, the Commercial Lens [~16 min]

[SLIDE: Steve Brown] `[CAM: corner]`

**Lead-in (~30 s)**

Steve Brown leads digital twins at Sweco. He started out as a mechanical engineer on Harrier jump jets, moved into computing, and was CTO at Sandvik Group and at Capgemini in the Nordics before he went almost full time on digital twins around 2018. You've already met his big idea in Module 5: twin the process, not the asset. Remember Lab 3, where every piece of equipment said OK and the room was still too hot when it was full. Now listen for three things: where Steve thinks a twin should start, who pays for it, and who should own it.

[INTERVIEW: Steve Brown, edited to ~14 min in 8 clips with chapter cards; see `steve-edit-list.md`]
`[CUTAWAY: m06-lifecycle-twin (30 s) from "it starts with the design processes" to "should start at the beginning" (~02:40–03:10)]`
`[CUTAWAY: m06-cost-per-twin 2–3 when Steve says reuse and saving time are what make the business case stack up (~08:15)]`
`[CUTAWAY: m06-cost-per-twin 4 on "funded at a strategic level, but bought in at a tactical level" (~13:22)]`
`[CUTAWAY: m06-bridge-cameras (33 s) from "we've spotted failures in the positioning of security cameras" to "they just re-sited them" (~19:51–20:24)]`

**Edit (from the transcript, 14:20 in total):** the exact in and out points, chapter cards and on-screen overlays are in `steve-edit-list.md` and on the interview slides of the deck. In short:

| Keep | Timecode | What Steve says |
|---|---|---|
| Who he is | 00:00–00:43 | Harrier jets, computing, CTO at Capgemini, digital twins since about 2018 |
| What is a twin? | 01:40–03:27 | A digital representation of reality, and reality starts long before the building: design, build, operate. "Digital twins often start at the end, which is the wrong place." |
| Why AEC is different | 04:45–05:35 | Every project is still treated as unique, and more actors are involved: urban and transport planning. |
| Twin the process | 07:24–08:39 | The same processes across disciplines, so focus on the differences instead of starting from scratch. Saving time is what makes a twin cost-effective. |
| Who pays, who owns | 12:33–15:05 | Funded at a strategic level, bought in at a tactical level; only tactical makes another silo that dies. Then a strategic owner (for example a chief digital officer), IT to operate it, and in a federated twin each organisation owns its part. |
| Where to start | 15:15–18:07 | Let the business case decide. Start with your existing tools' twin add-on, don't build it yourself, and plan the handover to the next phase. |
| Mistakes and a save | 18:07–20:55 | 3D models on a map that nobody uses, a hand-updated building twin that falls behind, and a bridge project where the twin caught wrongly placed security cameras before go-live. |
| The skill to learn | 20:55–22:02 | Systems thinking, and read up on model-based systems engineering. "It's not about the technology." |

Left out: more career history (00:43–01:39), manufacturing vs AEC (03:27–04:45), how his definition evolved (05:35–07:24), and ontologies and knowledge graphs in depth (08:39–12:33), which Module 5 already covers. Steve's view on AI and LLMs (22:00–24:07) fits Module 7.

[SLIDE: Twin 1 buys the platform] `[CAM: corner]`
`[ANIM: m06-cost-per-twin 1]`

**Lead-out (~1.5 min)**

So let's put that on Alex's plan. Steve said something that's easy to miss: saving time is what makes the business case stack up. Look at the chemistry twin. It was expensive, and most of that cost wasn't the chemistry building. It was the ontology, the data pipelines, and Sam and Alex learning how to do it.

`[ANIM: m06-cost-per-twin 2]`

The physics building reuses all of that. Same ontology, same pipelines. That's Steve's point about focusing on the differences instead of starting from scratch every time. So it only pays for what's different.

`[ANIM: m06-cost-per-twin 3]`

And it keeps going. Every building has a few odd cases, rooms or systems that need their own sub-classes. But each one you add is already there for the next building. So by the time you get to building twenty, there's very little new left, and the effort per twin heads towards zero.

`[ANIM: m06-cost-per-twin 4]`

That's also the difference between a tactical twin and a strategic one. A tactical twin fixes one problem in one building. A strategic twin is a platform every building plugs into. Steve's advice is to fund it at the strategic level and win people over at the tactical level. For Alex, that means the property owner's budget and the facilities team's day-to-day buy-in. Only the tactical half, and you get another silo that, in Steve's words, just costs money and eventually dies. And all of this only works if the ontology and pipelines are yours to reuse, which we'll come back to in Module 7. Steve suggests starting with the twin add-on in the tools you already use rather than building your own. That's fine for a first twin, as long as the ontology and the data stay yours.

Steve also said that digital twins often start at the end, which is the wrong place. Alex had to bolt the twin onto a building from 1972. But the 2035 refit and the new wing are a chance to do it Steve's way: plan the sensors, the ontology and the handover into the design, so the new wing has a twin on the day it opens.

One thing about words. Steve uses "digital twin" for the whole lifecycle, including the design models. By the test from Module 1, his bridge project was a digital model before go-live: no live data flowed back yet. That doesn't make it less useful. It caught the camera mistakes before anyone had to fix them on site. It becomes a twin once the live data starts coming back.

---

## Video 6.3: Navid Christensen, the People Lens [~14 min]

[SLIDE: Navid Christensen] `[CAM: corner]`

**Lead-in (~30 s)**

Navid Christensen is an architect, trained at the Royal Academy in Copenhagen, and he's always been the one in the room who likes the software. His project is Södra Förstadsgatan, a street in Malmö that's being rebuilt from a car street into a bicycle street, so it's a construction project with shops, residents, a clinic and thousands of cyclists who all still need to get through while it happens. Steve talked about the business. Navid talks about the people. Listen for two things: what people add to a twin, and what it takes for a twin like that to succeed.

[INTERVIEW: Navid Christensen, edited to ~12.5 min in 14 clips with 10 chapter cards; see `navid-edit-list.md`]
`[CUTAWAY: m06-street-shared (32 s) from "plenty of information in and about the street" to "the same language in the same spatial environment" (~04:43–05:15)]`
`[CUTAWAY: m06-street-rhythms (24 s) over the daily, weekly and monthly updates (~08:54–09:18)]`
`[CUTAWAY: m06-human-layer 3 when Navid lists feedback from residents, surveys and observations (~10:15)]`
`[PROTOTYPE 1: today → 2027 on the street twin (16 s) from "a strong identity" (~03:56). Caption: Södra Förstadsgatan, Malmö — car street today, bicycle street in 2027]`
`[PROTOTYPE 3: Hemköp's card, September → November (14 s) from "needs to be translated" (~09:37). Caption: Translated for one shop]`
`[PROTOTYPE 5: shop by shop (16 s) from "an engineer, a planner, a politician and a shop owner" (~12:33). Caption: One message per shop]`
`[PROTOTYPE 4: citizen view ↔ actor view (14 s) from "a shared interface" (~13:15). Caption: Same street, two audiences]`
`[PROTOTYPE 6: 2027 at cycling height, no interface (20 s) from "better ways of understanding that complexity together" (~18:06)]`
*Prototype shots are screen recordings of Navid's street twin (Malmö stad / betweenlab). How to record them: `prototype-recording/RUNBOOK.md`.*

**Edit (from the transcript, 12:22 in total):** the exact in and out points, chapter cards and overlays are in `navid-edit-list.md` and on the interview slides of the deck. The recording includes the interviewer's questions and some production talk, which are all cut. In short:

| Keep | Timecode | What Navid says |
|---|---|---|
| Who he is | 00:00–00:44 | Architect, Royal Academy in Copenhagen; twins connect the physical environment, information and people. |
| People are part of the system | 01:47–02:48 | A city is also a system of people, relationships and experiences. "The human perspective is not really an additional layer on top of the digital twin." |
| Scales | 03:00–03:38 | City, campus, neighbourhood, street: each needs its own interface. At street scale it's pedestrians, cyclists and shop owners "on a normal Wednesday". |
| Södra Förstadsgatan, Malmö | 03:50–05:15 | Car street to bicycle street, many stakeholders. The problem isn't missing information; it's fragmented between organisations. |
| What it's worth | 06:16–07:09 | Shared understanding, earlier signals instead of waiting for conflict. Trust, belonging and safety are hard to measure, but still important. |
| Designing it for people | 08:13–10:58 | Less detail, more relationships and change. Updates daily (where the fences go tomorrow), weekly (deliveries), monthly (patients to the clinic). Sources include GIS and sensors, but also residents' feedback, surveys and observations, simplified so citizens can use them on their phones. |
| Thinking like an architect | 11:11–12:16 | Break the problem into parts without losing the relationships between them. |
| Translation | 12:21–13:31 | An engineer, a planner, a politician and a shop owner don't speak the same language. Communication is translation. |
| What it takes, what gets in the way | 13:38–14:59 | A clear purpose, a low threshold, and participation that leads somewhere. Human information is messy, a platform can look representative when it isn't, and it needs organisational ownership. |
| The skill to learn | 15:14–15:46 | Translating between disciplines. |
| Better conversations | 17:51–18:36 | Not a perfect copy of the city, but "a better shared understanding of the real one". |

Left out: how digital tools changed for architects (00:44–01:47), and his view on LLMs and agents (16:08–17:44, "help us notice things and ask better questions"), which fits Module 7.

[SLIDE: Silence is data too] `[CAM: off]`
`[ANIM: m06-human-layer 1]`

**Lead-out (~1.5 min)**

Let's try Navid's idea on our campus. He said the human perspective isn't a layer on top of the twin. It's part of the system the twin is trying to represent. Alex's twin has a physical side and a digital side.

`[ANIM: m06-human-layer 2]`

And both say everything's fine. The study area on level 2 is comfortable, and there are no complaints. Nobody books Lab 4 for group work, so demand looks low.

`[ANIM: m06-human-layer 3]`

But look at what people actually do. Students avoid the study area because it's loud and there are no sockets, so they go to the café or the library. And groups give up on Lab 4 because the booking form takes twenty minutes.

`[ANIM: m06-human-layer 4]`

I'd call that silent data. No sensor logs a choice that was never made. Navid's version is a warning: a platform can look as if everyone is represented, when only some groups are taking part. The students who walked away aren't in the complaints log.

`[ANIM: m06-human-layer 5]`

So you ask. A two-question survey, a walk-through with students. And then Navid's third condition: participation has to lead somewhere. If students fill in the survey and nothing changes, they stop answering.

`[CAM: corner]`

This doesn't break the three-part model from Module 1. The physical entity, the replica and the connection are still there. The people in the building are part of the physical side, and they don't always show up in the data.

And notice when Navid's twin is busiest: during the works. Where the fences go tomorrow, how deliveries get through this week. The 2035 refit will be the same. For months, students and staff will need to know which entrance is closed and which route is open. That's a twin for the construction phase, built for the people who live with it, and it's worth asking for at the design brief, along with what the new wing's users actually need.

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

Phase one, define. The goal is narrow: fume cupboard safety and holiday energy in the chemistry building. The gate is boring and essential: is there a named owner, and is there a budget? Alex and the property owner.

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

Look at who's on that roadmap, because owning a twin and running it aren't the same job. The property owner owns it: sets priorities, signs the budget and answers for it. Steve suggested a chief digital officer as the owner and IT to run it. On a campus, the property side is closer to the buildings, so here it's the property owner and Alex's team, with Sam from the digital team building it. Different names, same split.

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

Let's go back to Alex's plan one more time. "Twenty buildings by 2028" became: start with chemistry, with the facilities team. Build it once and reuse it for nineteen. Design it with the people who use it. And share heat data with the city, on our terms. It's the only version that passes all three tests.

[SLIDE: Three things from this week] `[CAM: corner]`

So three things from this week.

One, the first twin buys the platform. The value comes from making the next one cheaper.

Two, the data doesn't see everything. Ask the people the sensors can't hear.

Three, a twin needs a roadmap with gates, and named people who own it, run it and update it.

[SLIDE: Before you move on] `[CAM: corner]`

Before you go: the reflection questions for this module are required, so please do them. They're short. Capstone 1 is due at the end of this week. And start the roadmap for Capstone 2 while this is fresh.

`[CAM: full]`

Next week is the last module. Alex's director reads the roadmap, likes it, and asks one more question: can we put an AI assistant on it? See you there.

[SLIDE: Module 6 outro] `[CAM: off]`

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| 6.1 | Alex's Proposal | 3 min | Full camera to open and close, corner over the lenses |
| 6.2 | Steve Brown | 16 min | Corner lead-in; interview; corner lead-out over the cost curve |
| 6.3 | Navid Christensen | 14 min | Corner lead-in; interview; human layer slide only, corner to close |
| 6.4 | Sharing with the City | 5 min | Corner; the data space slide only; full camera to close |
| 6.5 | From Insights to a Roadmap | 6 min | Roadmap and team slide only; corner for "your turn" |
| 6.6 | Recap | 2 min | Lenses slide only, corner, full camera for the hand-off to Module 7 |
| | **Total** | **~38 min** | |

- **Interviews:** edit Steve to about 14 minutes (`steve-edit-list.md`) and Navid to about 12.5 (`navid-edit-list.md`). Use the animations as cutaways where the topic matches. The lead-ins and lead-outs are recorded separately.
- **Dessislava Petrova-Antonova** dropped out. Video 6.4 replaces her interview with a presenter-led video on data spaces. Her 2024 paper with Jorge Gil and Graham Kemp stays in the readings (required reading 2, for video 6.4).
- **Callbacks:** M1 shadow before twin (roadmap 2 to 3) and "who pays" (Steve); M2 federated twins and the handover rule (6.4, 6.5); M3 data quality (gate 2); M4 Robin's district heating request (6.4); M5 "twin the process" and ontology reuse (Steve). Forward: M7.3 approval before AI acts (gate 3), M7.4 lock-in (Steve's lead-out), M7.5 data spaces and the Data Act (6.4), M7.6 "have a roadmap, and people who own it" (6.5).
- **Recurring case:** Alex, Sam and Robin (they/them); the chemistry building, AHU-2, Labs 1 to 6, the study area on level 2.

---

*Script version: 2.4 (6.2 and 6.3 from the transcripts, with edit lists) · Last updated: 5 November 2026*
