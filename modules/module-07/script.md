# Module 7: Future Trends & Course Wrap-Up - Video Script

**Target duration:** ~24 minutes (6 short videos)
**Module:** 7 of 7
**Presenter:** Sanjay Somanath (everything recorded on camera)
**Recurring cast:** Alex, facility manager of a 20-building university campus, who uses the twin; Sam, the developer on the university's digital team, who builds it; Robin, energy planner at the city (from Module 4). All they/them, the same cast in every module. **Case:** the chemistry building and AHU-2, which serves Labs 1 to 6; fume cupboards in Labs 2 and 5)
**Module learning outcomes:** MLO7.1 how open technologies, falling costs and EU policy shape a future-proof twin · MLO7.2 the benefits and risks of LLMs in a twin, including how far AI should decide

> **Cues**
> `[SLIDE: title]` is when a slide comes up. The text under it is what I say.
> `[CAM: full]` me full screen, no slide. `[CAM: corner]` slide with me in the bottom-right corner. `[CAM: off]` slide only, voice over (diagrams and tables that need the whole screen).
> This is a guide to talk from, not a text to read word for word. Say it your own way.

> **Check the week you record:** model names in 7.2 and 7.4, and the EU AI Act dates in 7.3. Both move fast. Everything else should hold for a few years.

---

## Video 7.1: The Question [~2 min]

[SLIDE: Module 7 intro] `[CAM: off]`

`[CAM: full]`

Welcome to the last module. Seven weeks ago we started with Alex getting a call about the ventilation in the chemistry building. Since then we've built up a pretty complete picture of what a twin is, what it's made of and how you'd plan one.

[SLIDE: Can we put an AI assistant on the campus twin?] `[CAM: corner]`

So let's finish with a question Alex actually gets. At the end of Module 6, Alex handed the roadmap to the property owner. Their director read it, but has also been reading about AI, like everyone, and comes back to Alex and Sam with one question: "Can we put an AI assistant on the campus twin?"

It's a fair question. LLMs, the large language models behind today's AI assistants and chatbots, are all anyone talks about right now. And answering it properly turns out to use pretty much everything in this course.

[SLIDE: Five questions] `[CAM: corner]`

So that's how this module works. We'll take the director's question apart, one piece at a time. What can AI actually do for a twin today? Should it be allowed to make decisions? If we use it, who owns and controls it? What will the rules require from our buildings anyway? And with all that changing, what lasts?

`[CAM: full]`

One practical thing before we start: Capstone 2 is due at the end of this week. A lot of what we cover today fits straight into the roadmap part, so keep it open while you watch.

---

## Video 7.2: What AI Can Do Today [~5 min]

[SLIDE: LLMs in 2026] `[CAM: corner]`

Let's start with where things are right now. I'll keep this short, because by the time you watch it some of the details will have changed.

Today's LLMs read and write text and code. They can read images, drawings and scanned PDFs. And the big change of the last year or two: they can use tools. You can give a model access to a database or an API, and it'll look things up, run queries and carry out tasks that take several steps. That's what people mean by AI agents. There are now open standards for connecting models to tools and data, like the Model Context Protocol, so hooking a model up to a twin isn't a custom research project anymore.

[SLIDE: A week with an AI assistant] `[CAM: off]`

So what would that look like? Let's say Sam connects an AI assistant to the campus twin, and for one week, Alex and Sam both use it.

On Monday, Alex hands it the box of PDFs from Module 1: the 2008 mechanical drawings and the contractor's maintenance records. It pulls out every piece of equipment, its location and its service history, and puts it in a table. That's days of work done in an hour. After the 2035 refit, it can do the same with the contractor's handover documents. Data mining.

On Tuesday, Alex asks the twin a question in plain language: "What did AHU-2 do last night, and was that normal?" No query language, no dashboard to build. The model looks up the data and answers. That's insight, with no code.

On Wednesday, the lab managers ask for a dashboard. Sam has the assistant write a working prototype by the afternoon. It's not production quality, but it's enough to find out whether the lab managers actually want it.

On Thursday, a new sensor goes into Lab 3. Sam has the assistant draft the changes to the ontology: the new sensor, what it measures, and which air handler serves the room. Alex, who knows the building, checks them and approves. That's keeping the twin up to date, which, as we said in Module 1, is the part that usually doesn't happen.

And on Friday, Alex, Sam and the team use it to brainstorm the next phase: which use cases matter, who needs to be involved, what could go wrong.

[SLIDE: It only works on good foundations] `[CAM: corner]`

Now, here's the important part. Every one of those worked because of what was already there.

The answer about AHU-2 was right because the sensor data was clean and calibrated. That's Module 3. The assistant knew AHU-2 serves Lab 3 because the twin has an ontology that says so. That's Module 5. And Alex checked the ontology changes before they went in.

Take those away and the AI doesn't stop answering. It just guesses, and it guesses confidently. So the honest answer to "what can AI do for our twin?" is: a lot, if the twin underneath is good. Steve Brown, who you met in Module 6, has watched a lot of AI promises come and go. Here's how he sees it.

[SLIDE: Steve Brown on AI] `[CAM: off]`

[CLIP: Steve Brown, about 45 s. IN 00:22:33.0 "So I think moving forwards, you aren't going to see somebody say, magically produce me a digital twin…" OUT 00:23:18.0 "…without those constraints." Shorter version: OUT 00:23:12.6 "…put into an ontology that helps you then drive it." (about 40 s). Source: modules/module-06/DTMOOC_SteveTranscript.srt]

`[CAM: full]`

So it's useful. Which leads to the director's next question: if it's that good, can we let it run the building?

---

## Video 7.3: Should the AI Decide? [~5 min]

[SLIDE: AI as the decision layer] `[CAM: corner]`

Remember the loop from Module 1? Data comes in from the building, the twin analyses it, and something goes back out to change the building. An AI can sit right in that loop, as a decision layer on top of the twin. The question is how much we let it decide.

[SLIDE: Four levels] `[CAM: off]`

Let's take one decision and play it out four times. The twin shows that AHU-2 uses a lot of energy at night, more than it needs to.

At the first level, the AI informs. It tells Alex: "AHU-2 runs about 30% above its usual night load." Alex decides what to do.

At the second level, it recommends. "Cut the night airflow in the labs without fume cupboards: Labs 1, 3, 4 and 6." Alex still decides.

At the third level, it acts with approval. It prepares the new schedule, and Alex clicks yes or no. That's the gate from the roadmap in Module 6: someone signs off before the loop closes.

At the fourth level, it acts alone. At two in the morning it cuts the night airflow, in all six labs. And in Lab 5, someone has an overnight experiment running in a fume cupboard.

[SLIDE: Who closes the loop?] `[CAM: corner]`

In Module 1 we said a twin closes the loop: data flows back to the building automatically. In Module 2 that was maturity level five, automation, and I said we'd come back to how much a twin should decide on its own. With AI in the loop, the question becomes who closes it.

And there's no single right level. For the lighting schedule in a corridor, level four is fine. If it gets it wrong, someone walks through a dim corridor. For ventilation in a lab with fume cupboards, you want level two or three. A person who knows the building signs off. The level follows the risk, not what the technology can do. And notice who decides what. Sam can build any of these levels. Which one to use is a decision for Alex and the safety officer.

[SLIDE: What to watch out for] `[CAM: corner]`

That example brings out three things to watch for.

Accountability. If the AI changes the schedule and something goes wrong, who's responsible? It can't be "the AI". Someone has to own each decision, and the system should log why it suggested what it did, so you can check it afterwards.

Security. An AI that can change setpoints on the building management system is something an attacker would very much like to control. Models can also be tricked by instructions hidden in the documents or data they read. This is getting better, with sandboxing and finer permissions, but my rule of thumb is: an AI agent never gets more access than you'd give a new employee in their first week.

Ethics. Sensor data in a building is often data about people: who's in which room, and when. Being clear about what's collected, what the AI does with it, and where AI is used at all matters, both legally and for trust.

[SLIDE: The EU AI Act] `[CAM: corner]`

In Europe there's now law on this too: the EU AI Act. It takes a risk-based approach: the higher the risk of the use, the stricter the rules. AI that acts on safety-critical systems, for example as a safety component in critical infrastructure like heating or electricity supply, can count as high-risk. Then you need things like human oversight, logging and documentation. The rules are being phased in over the next couple of years, so check where they stand for your project.

Navid Christensen, the architect you met in Module 6, has a good way of putting where the human fits.

[SLIDE: Navid Christensen on AI] `[CAM: off]`

[CLIP: Navid Christensen, two pieces with a cut, about 31 s. Piece 1: IN 00:16:31.2 "But an AI generated summary should not be confused with an objective representation of what people think." OUT 00:16:45.0 "…not silently decide what that information means." (about 14 s). Piece 2: IN 00:17:26.6 "I don't necessarily see agents as autonomous decision makers." OUT 00:17:44.0 "…help us notice things and ask better questions." (about 17 s). Source: modules/module-06/DTMOOC_NavidTranscript.vtt]

`[CAM: full]`

So yes, use AI in the twin, but decide on purpose how far it goes. And if we're going to rely on it, the next question is: who actually controls it?

---

## Video 7.4: Who Owns Your Twin? [~5 min]

[SLIDE: Who owns your twin?] `[CAM: corner]`

When the director says "an AI assistant", they're picturing one of the big cloud services. And that's one way to do it. But it's not the only one, and the choice says a lot about who controls your twin.

[SLIDE: Cloud or local?] `[CAM: off]`

On one side there are the big cloud models. They're the most capable, you don't need any hardware, and you can start today. But your building data leaves campus, you pay for every question, and the provider can change or retire the model whenever they want.

On the other side there are open-weight models you run yourself. Families like Llama, Mistral, Qwen and Gemma, run with tools like Ollama or llama.cpp, on a server on campus or even a decent laptop. They're smaller and less capable than the best cloud models. But the data stays at home, the cost is the hardware you already paid for, and nobody can switch the model off or change it under you.

This is Sam's call more than Alex's, because Sam builds and runs the twin. For the campus, a local model that answers questions through the ontology is probably enough. For the occasional hard task, the cloud is there.

[SLIDE: Every question has a price] `[CAM: corner]`

Two things push that choice. The first is tokens. Cloud models charge by the amount of text going in and out, measured in tokens. One question is cheap. But a twin that asks a model about two hundred sensors every minute adds up quickly, in money and in energy. So use an LLM where you need language or judgement, and plain code and rules everywhere else. You don't need a language model to check whether a temperature is above a threshold.

The second is maintainability. Cloud models get updated and retired, and the same question can suddenly get a different answer. And code that an AI wrote and nobody understands is technical debt. So pin the model version you use, keep tests, and keep at least one person, like Sam, who understands how the system works.

[SLIDE: Everything is getting cheaper] `[CAM: off]`

Step back a bit, and the same pattern shows up across the whole twin. Sensors and small computers cost a fraction of what they did ten years ago. Wireless networks for buildings are cheap to set up. Good open-source software exists for most parts of the stack. And AI-assisted coding means a custom tool that used to take a team a month now takes a person a week.

So building a twin is getting much cheaper.

[SLIDE: Open beats locked in] `[CAM: corner]`

And when building is cheap, the expensive mistake changes. It's no longer "we can't afford it". It's "we're stuck with it".

That's vendor lock-in. If your sensors only talk to one vendor's platform, and your data only lives in that platform's format, you can't switch without starting again, and the vendor knows it.

Open hardware, open-source software and open standards are how you avoid that. Remember IFC and CityGML from Module 4, and the ontologies from Module 5. They're what make the parts of a twin swappable.

[SLIDE: Swap, don't rebuild] `[CAM: off]`

So think of the twin as layers you can swap. The sensors, the platform, the AI model: each one can be replaced. What stays is the building, the data and the ontology that describes it. If you can change your AI model next year without touching the rest, your twin is in good shape.

`[CAM: full]`

So we can use AI and stay in control. But it's not only technology that's changing. The rules for buildings are too.

---

## Video 7.5: What the Rules Will Ask For [~4 min]

[SLIDE: What the rules will ask for] `[CAM: corner]`

Up to now, a twin has been something you choose to build. In Europe, more and more of what a twin holds is becoming something buildings are required to have. So future-proofing also means: what data will the rules ask for? Let's go through the main ones, and for each one, ask what it wants from a building.

[SLIDE: The EPBD] `[CAM: corner]`

The big one is the Energy Performance of Buildings Directive, the EPBD, revised in 2024. Member states had to bring it into national law by May 2026.

It says new buildings have to be zero-emission from 2030, and public buildings from 2028. It pushes the renovation of the worst-performing buildings. Larger non-residential buildings need building automation and control systems that monitor and manage energy use. And there's a smart readiness indicator that rates how well a building can use data and react to it.

All of that needs data about the building, kept up to date. That's what a twin does.

[SLIDE: Passport and logbook] `[CAM: corner]`

The EPBD also brings in two things that look a lot like a twin on paper. A building renovation passport: a step-by-step plan for renovating a building over time. And a digital building logbook: one place for all the relevant data about a building, through its life, that stays with the building when it changes hands. That's the handover rule from Module 2, written into policy. On top of that, digital product passports are coming for construction products, so the materials going into a renovation will come with their own data.

And the lab refit that's coming in 2035, from Module 2? That's exactly what the logbook will want to know about. And the logbook is filled during design and construction, by the design team and the contractor, not afterwards.

[SLIDE: Data you can get and share] `[CAM: corner]`

Then there are the rules about data itself.

In Module 6 I said we'd come back to the laws behind sharing data. The EU Data Act gives you the right to the data your connected devices produce, and to share it with someone else. It also makes it easier to switch cloud providers. That's a law against vendor lock-in, which takes us straight back to the last video.

The common European data spaces, for energy, mobility and the Green Deal, are about sharing data between organisations on agreed terms. Remember Robin's request in Module 6. Robin's 2035 district heating plan needed the hourly heat demand of each building, and the campus shared it through a data space, on agreed terms. When Robin asked for room occupancy as well, the answer was no, because that's personal data.

And open data: INSPIRE and the EU's high-value datasets make a lot of public geospatial and building data free to use. That's data you don't have to collect yourself.

[SLIDE: The rules point at the twin] `[CAM: off]`

Put them on one picture and they all point at the same thing: data about buildings that is accurate, kept up to date, in standard formats and shareable. If your twin is built on open standards and a clear ontology, most of these become a matter of exporting data you already have. If it isn't, each one is a new project.

`[CAM: full]`

So technology changes every few months, and the rules change every few years. What stays the same?

---

## Video 7.6: What Lasts [~3 min]

[SLIDE: What lasts] `[CAM: corner]`

Here's the thing. In five years, today's AI models will look old. Some of the platforms will be gone. There'll be rules we haven't heard of yet. But the principles you've learned in this course will still hold. And they're also the best way I know to future-proof a twin.

[SLIDE: Seven things that last] `[CAM: off]`

Know your data flows. Model, shadow or twin, and what it takes to move up. That's Module 1.

Name things precisely, and use the standards. Module 2.

Get the data right first. Every AI and every dashboard sits on it. Module 3.

Pick the right scale for the question. Module 4.

Give your twin an ontology, so what it knows outlives any app or AI model. Module 5.

Have a roadmap, and people who own it. Module 6.

And keep the AI swappable, and a person accountable. That's today.

[SLIDE: Alex's call, one last time] `[CAM: off]`

Let's go back to Alex one last time. Same campus, same chemistry building.

The ventilation is going to fail again one day, because buildings do. But this time the sensors on AHU-2 are calibrated and live. The twin knows AHU-2 serves Labs 1 to 6, and that Labs 2 and 5 have fume cupboards. The assistant flagged the vibration trend on Tuesday and recommended a service. Alex approved it, and the fan was fixed before it failed.

Nobody calls Alex at two in the morning.

`[CAM: full]`

And that's really what this course has been about. Not the technology for its own sake, but knowing how your buildings are actually doing, and doing something about it in time. Whether you use a twin like Alex, build one like Sam, or plan a city with one like Robin.

[SLIDE: Before you go] `[CAM: corner]`

Before you go: hand in Capstone 2 by the end of the week. Do the last quiz. And go back to the post you wrote in the forum in week one, about what you wanted from this course, and reply to it. Did you get it?

If you want to keep going, the readings for this module have places to start, and you can follow what we do at the Digital Twin Cities Centre.

`[CAM: full]`

Thanks for spending these seven weeks with me. I hope you go and build something useful.

[SLIDE: Course outro] `[CAM: off]`

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| 7.1 | The Question | 2 min | Full camera to open and close, corner over the question |
| 7.2 | What AI Can Do Today | 5 min | Corner; Alex's week is slide only |
| 7.3 | Should the AI Decide? | 5 min | Corner; the four levels are slide only |
| 7.4 | Who Owns Your Twin? | 5 min | Corner; cloud vs local, the cost picture and the swap are slide only |
| 7.5 | What the Rules Will Ask For | 4 min | Corner; the policy picture is slide only |
| 7.6 | What Lasts | 3 min | Corner, the seven principles and Alex's replay slide only, full camera for the sign-off |
| | **Total** | **~24 min** | |

- **Storyline:** the director's question "Can we put an AI assistant on the campus twin?" runs through the module. Each video ends on the question the next one answers. Keep those last lines when you say it your own way.
- **Camera rule of thumb:** as in Module 1. A slide that shows something is never full camera; full camera only for beats with no slide.
- **Recurring cast:** Alex uses the twin, Sam builds it, Robin plans the city's heat with it (all they/them, shared across the course; Sam from Module 3, Robin from Module 4). Alex, the chemistry building, and AHU-2 serving Labs 1 to 6, with fume cupboards in Labs 2 and 5 (as in the shared animation kit and Modules 1 to 6). Lab 3 is the room that gets a new sensor in 7.2; the lab refit stays in 2035, as in Modules 2 and 4.
- **Facts to check before recording:** the model names in 7.2 and 7.4; the AI Act application dates in 7.3; the EPBD dates in 7.5 (2028 public, 2030 all new buildings, transposition May 2026).
- **Interview clips:** Steve Brown in 7.2 and Navid Christensen at the end of 7.3, both from the Module 6 recordings and both left out of the Module 6 edit, so nothing repeats. The exact trims are in the `[CLIP]` lines; the deck has a clip slide for each piece with the trims in its notes. Together they add about 1 min 25 s with the lead-ins.

---

*Script version: 1 · Last updated: 31 October 2026*
