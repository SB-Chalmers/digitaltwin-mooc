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

Welcome to the last module. Seven weeks ago, we started with Alex getting a call about the ventilation in the chemistry building. Since then, we've built up a pretty complete picture of a twin. What it is, what it's made of, and how you'd plan one.

[SLIDE: Can we put an AI assistant on the campus twin?] `[CAM: corner]`

So let's finish with a question Alex actually gets. At the end of Module 6, Alex handed the roadmap to the university, as the owner. Their director read it. But the director has also been reading about AI, like everyone. So they come back to Alex and Sam with one question: "Can we put an AI assistant on the campus twin?"

It's a fair question. Large language models, or LLMs, are the technology behind today's AI assistants and chatbots. And right now, everyone is talking about them. It turns out that answering the director properly uses pretty much everything in this course.

[SLIDE: Five questions] `[CAM: corner]`

So that's how this module works. We'll take the director's question apart, one piece at a time. What can AI actually do for a twin today? Should it be allowed to make decisions? If we use it, who owns and controls it? What will the rules require from our buildings anyway? And with all that changing, what lasts?

`[CAM: full]`

One practical thing before we start. Capstone 2 is due at the end of this week. A lot of what we cover today fits straight into your roadmap, so keep it open while you watch.

---

## Video 7.2: What AI Can Do Today [~5 min]

[SLIDE: LLMs in 2026] `[CAM: corner]`

Let's start with where things are right now. I'll keep this short, because some of the details will have changed by the time you watch it.

Today's LLMs read and write text and code. They can read images, drawings and scanned documents. And the big change of the last year or two is that they can use tools. You can give a model access to a database, and it will look things up, run queries and carry out tasks with several steps. That's what people mean by AI agents. There are now open standards for connecting models to tools and data. So hooking a model up to a twin is no longer a research project.

[SLIDE: A week with an AI assistant] `[CAM: off]`

So what would that look like? Let's say Sam connects an AI assistant to the campus twin. And for one week, Alex and Sam both use it.

On Monday, Alex hands it the box of old documents from Module 1. The mechanical drawings, and the contractor's maintenance records. It pulls out every piece of equipment, where it is, and when it was serviced, and puts it all in a table. That's days of work, done in an hour. And after the refit, it can do the same with the contractor's handover documents.

On Tuesday, Alex asks the twin a question in plain language: "What did the ventilation unit do last night, and was that normal?" There's no query to write and no dashboard to build. The model looks up the data and answers.

On Wednesday, the lab managers ask for a dashboard. Sam has the assistant build a working prototype by the afternoon. It's rough, but it's enough to find out whether the lab managers actually want it.

On Thursday, a new sensor goes into one of the labs. Sam has the assistant draft the changes to the ontology. The new sensor, what it measures, and which ventilation unit serves the room. Alex knows the building, so Alex checks the changes and approves them. That's keeping the twin up to date. And as we said in Module 1, that's the part that usually doesn't happen.

And on Friday, Alex, Sam and the team use it to brainstorm the next phase. Which uses matter most, who needs to be involved, and what could go wrong.

[SLIDE: It only works on good foundations] `[CAM: corner]`

But every one of those days worked because of what was already there.

The answer about the ventilation was right because the sensor data was clean and calibrated. That's Module 3. The assistant knew which ventilation unit serves the lab, because the twin has an ontology that says so. That's Module 5. And Alex checked the ontology changes before they went in.

Take those away, and the AI doesn't stop answering. It just guesses, and it sounds just as sure of itself. So what can AI do for our twin? A lot, if the twin underneath is good. Steve Brown, who you met in Module 6, has seen a lot of AI promises come and go. Here's how he sees it.

[SLIDE: Steve Brown on AI] `[CAM: off]`

[CLIP: Steve Brown, about 45 s. IN 00:22:33.0 "So I think moving forwards, you aren't going to see somebody say, magically produce me a digital twin…" OUT 00:23:18.0 "…without those constraints." Shorter version: OUT 00:23:12.6 "…put into an ontology that helps you then drive it." (about 40 s). Source: modules/module-06/DTMOOC_SteveTranscript.srt]

`[CAM: full]`

So AI is useful. Which leads to the director's next question. If it's that good, can we let it run the building?

---

## Video 7.3: Should the AI Decide? [~5 min]

[SLIDE: AI as the decision layer] `[CAM: corner]`

Remember the loop from Module 1? Data comes in from the building, the twin analyses it, and something goes back out to change the building. An AI can sit right in that loop, on top of the twin, and help make the decisions. The question is how much we let it decide.

[SLIDE: Four levels] `[CAM: off]`

Let's take one decision and play it out four times. The twin shows that the ventilation unit uses more energy at night than it needs to.

At the first level, the AI informs. It tells Alex that the night load is much higher than usual. Alex decides what to do.

At the second level, it recommends. It suggests cutting the night airflow, but only in the labs where nobody works with dangerous chemicals. Alex still decides.

At the third level, it acts with approval. It prepares the new schedule, and Alex clicks yes or no. That's the gate from the roadmap in Module 6. Someone signs off before the loop closes.

At the fourth level, it acts alone. At two in the morning, it cuts the night airflow in all six labs. And in one of them, someone has an experiment with dangerous chemicals running overnight.

[SLIDE: Who closes the loop?] `[CAM: corner]`

In Module 1, we said a twin closes the loop. Data flows back to the building automatically. In Module 2, that was one of the higher levels of maturity, and I said we'd come back to how much a twin should decide on its own. With AI in the loop, the question becomes: who closes it?

There's no single right level. For the lights in a corridor, the AI can act alone. If it gets it wrong, someone walks through a dim corridor. For the ventilation in a lab with dangerous chemicals, you want it to recommend, and a person who knows the building signs off. So the level follows the risk. It doesn't follow what the technology can do. And notice who decides what. Sam can build any of these levels. But which one to use is a decision for Alex and the safety officer.

[SLIDE: What to watch out for] `[CAM: corner]`

That example brings out three things to watch for.

The first is accountability. If the AI changes the schedule and something goes wrong, who's responsible? It can't be the AI. Someone has to own each decision. And the system should log why it suggested what it did, so you can check it afterwards.

The second is security. An AI that can change settings on the building management system is something an attacker would love to control. Models can also be tricked by instructions hidden in the documents or data they read. This is getting better. But my rule of thumb is that an AI agent never gets more access than you'd give a new employee in their first week.

The third is ethics. Sensor data in a building is often data about people: who's in which room, and when. So be clear about what's collected, what the AI does with it, and where AI is used at all. That matters for the law, and for trust.

[SLIDE: The EU AI Act] `[CAM: corner]`

In Europe, there's now a law on this too: the EU AI Act. The higher the risk of a use, the stricter the rules. Some AI that acts on critical systems, like heating or electricity supply, can count as high-risk. Then you need things like human oversight, logging and documentation. The rules are being phased in over the next couple of years, so check where they stand for your project.

Navid Christensen, the architect you met in Module 6, has a good way of putting where the human fits.

[SLIDE: Navid Christensen on AI] `[CAM: off]`

[CLIP: Navid Christensen, two pieces with a cut, about 31 s. Piece 1: IN 00:16:31.2 "But an AI generated summary should not be confused with an objective representation of what people think." OUT 00:16:45.0 "…not silently decide what that information means." (about 14 s). Piece 2: IN 00:17:26.6 "I don't necessarily see agents as autonomous decision makers." OUT 00:17:44.0 "…help us notice things and ask better questions." (about 17 s). Source: modules/module-06/DTMOOC_NavidTranscript.vtt]

`[CAM: full]`

So yes, use AI in the twin. But decide on purpose how far it goes. And if we're going to rely on it, the next question is: who actually controls it?

---

## Video 7.4: Who Owns Your Twin? [~5 min]

[SLIDE: Who owns your twin?] `[CAM: corner]`

When the director says "an AI assistant", they're probably picturing one of the big cloud services. That's one way to do it. But there are others, and the choice decides who controls your twin.

[SLIDE: Cloud or local?] `[CAM: off]`

On one side, there are the big cloud models. They're the most capable, you don't need any hardware, and you can start today. But your building data leaves campus. You pay for every question. And the provider can change or retire the model whenever they want.

On the other side, there are open models that you run yourself. You can run them on a server on campus, or even on a good laptop. They're smaller and less capable than the best cloud models. But the data stays at home, and the cost is hardware you already own. And nobody can switch the model off or change it without asking you.

This is Sam's call more than Alex's, because Sam builds and runs the twin. For the campus, a local model that answers questions through the ontology is probably enough. And for the occasional hard task, the cloud is there.

[SLIDE: Every question has a price] `[CAM: corner]`

Two things push that choice. The first is cost. Cloud models charge for the amount of text going in and out, counted in what are called tokens. One question is cheap. But a twin that asks a model about hundreds of sensors every minute adds up quickly, in money and in energy. So use an LLM where you need language or judgement, and plain rules everywhere else. You don't need a language model to check whether a temperature is too high.

The second is upkeep. Cloud models get updated and retired, and the same question can suddenly get a different answer. And code that an AI wrote and nobody understands becomes a problem later. So stick to one version of the model, keep tests, and keep at least one person, like Sam, who understands how the system works.

[SLIDE: Everything is getting cheaper] `[CAM: off]`

Step back a bit, and you see the same pattern across the whole twin. Sensors and small computers cost a fraction of what they did ten years ago. Wireless networks for buildings are cheap to set up. Good open-source software exists for most parts of the stack. And with AI helping to write code, a custom tool that used to take a team a month now takes one person a week.

So building a twin is getting much cheaper.

[SLIDE: Open beats locked in] `[CAM: corner]`

And when building is cheap, the costly mistake is a different one. It's getting stuck with what you bought.

That's called vendor lock-in. If your sensors only talk to one vendor's platform, and your data only lives in that platform's format, you can't switch without starting again. And the vendor knows it.

Open hardware, open-source software and open standards are how you avoid that. Remember the standards from Module 4, and the ontologies from Module 5. They're what make the parts of a twin swappable.

[SLIDE: Swap, don't rebuild] `[CAM: off]`

So think of the twin as layers you can swap. The sensors, the platform, the AI model: each one can be replaced. What stays is the building, the data and the ontology that describes it. If you can change your AI model next year without touching the rest, your twin is in good shape.

`[CAM: full]`

So we can use AI and stay in control. But technology isn't the only thing that's changing. The rules for buildings are changing too.

---

## Video 7.5: What the Rules Will Ask For [~4 min]

[SLIDE: What the rules will ask for] `[CAM: corner]`

Up to now, a twin has been something you choose to build. But in Europe, more and more of what a twin holds is becoming something buildings are required to have. So future-proofing also means asking what data the rules will need. Let's go through the main ones, and for each one, ask what it wants from a building.

[SLIDE: The EPBD] `[CAM: corner]`

The big one is the EU directive on the energy performance of buildings. It was updated recently, and countries now have to bring it into their own laws.

It says new buildings have to be zero-emission within the next few years, starting with public buildings. It pushes the renovation of the buildings that perform worst. Larger buildings, like offices and universities, need automation systems that monitor and manage their energy use. And there's a new rating for how well a building can use data and react to it.

All of that needs data about the building, kept up to date. And that's what a twin does.

[SLIDE: Passport and logbook] `[CAM: corner]`

The directive also brings in two things that look a lot like a twin on paper. The first is a renovation passport. It's a step-by-step plan for renovating one building over time. The second is a digital building logbook. It's one place for all the important data about a building, through its whole life. And it stays with the building when it changes hands. That's the handover rule from Module 2, written into law. On top of that, construction products are getting their own digital passports. So the materials that go into a renovation will come with their own data.

And remember the lab refit from Module 2? That's exactly what the logbook will want to know about. And the logbook is filled in during design and construction, by the design team and the contractor. Not afterwards.

[SLIDE: Data you can get and share] `[CAM: corner]`

Then there are the rules about data itself.

In Module 6, I said we'd come back to the laws behind sharing data. The EU Data Act gives you the right to the data your connected devices produce, and to share it with someone else. It also makes it easier to switch cloud providers. So it's a law against vendor lock-in, which takes us straight back to the last video.

Then there are the European data spaces. They're about sharing data between organisations, on agreed terms. Remember Robin's request in Module 6. Robin's district heating plan needed the hourly heat demand of each building. And the campus shared it through a data space, on agreed terms. When Robin also asked for how many people were in each room, the answer was no, because that's personal data.

And finally, open data. The EU makes a lot of public map and building data free to use. That's data you don't have to collect yourself.

[SLIDE: The rules point at the twin] `[CAM: off]`

Put them all in one picture, and they point at the same thing. Data about buildings that is accurate, kept up to date, in standard formats, and easy to share. If your twin is built on open standards and a clear ontology, most of these rules just mean exporting data you already have. If it isn't, each one is a new project.

`[CAM: full]`

So technology changes every few months, and the rules change every few years. What stays the same?

---

## Video 7.6: What Lasts [~3 min]

[SLIDE: What lasts] `[CAM: corner]`

In five years, today's AI models will look old. Some of the platforms will be gone. And there'll be rules we haven't heard of yet. But the principles you've learned in this course will still hold. And they're also the best way I know to future-proof a twin.

[SLIDE: Seven things that last] `[CAM: off]`

Know your data flows. Is it a model, a shadow or a twin, and what does it take to move up? That's Module 1.

Name things precisely, and use the standards. Module 2.

Get the data right first. Every AI and every dashboard sits on it. Module 3.

Pick the right scale for the question. Module 4.

Give your twin an ontology, so what it knows outlives any app or AI model. Module 5.

Have a roadmap, and people who own it. Module 6.

And keep the AI swappable, and a person accountable. That's today.

[SLIDE: Alex's call, one last time] `[CAM: off]`

Let's go back to Alex one last time. Same campus, same chemistry building.

The ventilation is going to fail again one day, because buildings do. But this time, the sensors on the ventilation unit are calibrated and live. The twin knows which labs it serves, and which of them work with dangerous chemicals. The assistant flagged the vibration trend on Tuesday, and recommended a service. Alex approved it, and the fan was fixed before it failed.

Nobody calls Alex at two in the morning.

`[CAM: full]`

And that's really what this course has been about. It's about knowing how your buildings are actually doing, and doing something about it in time. Whether you use a twin like Alex, build one like Sam, or plan a city with one like Robin.

[SLIDE: Before you go] `[CAM: corner]`

Before you go, hand in Capstone 2 by the end of the week. Do the last quiz. And go back to the post you wrote in the forum in week one, about what you wanted from this course. Reply to it. Did you get it?

If you want to keep going, the readings for this module have good places to start. And you can follow what we do at the Digital Twin Cities Centre.

`[CAM: full]`

Thanks for spending these seven weeks with us. I hope you go and build something useful.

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

*Script version: 1.1 (rehearsal pass in spoken voice) · Last updated: 9 December 2026*
