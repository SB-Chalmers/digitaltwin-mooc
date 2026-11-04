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

Welcome back. Last week we met Alex, Sam and Robin, and we ended on one question: where's the data flow? This week we make that question a lot sharper.

[SLIDE: One word, three pictures] `[CAM: corner]`

So, a few weeks after the ventilation scare, there's a meeting. The director says: let's get a digital twin of the chemistry building. Everyone nods.

But they're not picturing the same thing.

Alex pictures a dashboard that warns them before a fan fails. No more calls at two in the morning.

Sam, who'd have to build it, pictures a live model that runs AHU-2 by itself, adjusting the airflow lab by lab.

And Robin, at the city, pictures the chemistry building as one block on the city's heat map, with its heat demand for the 2035 plan.

Same word, three different things. And you can imagine how that project goes if nobody notices.

[SLIDE: Five questions for any twin] `[CAM: corner]`

So this module is about getting precise. Whether you use a twin, build one, or plan with its data, the same five questions help. Who moves the data, and how often? How far along is it? Does it pass five basic checks? What kind of twin is it? And who keeps it alive?

`[CAM: full]`

By the end you'll have a word for each of those three pictures. Let's start with the data.

---

## Video 2.2: Who Moves the Data, and How Often? [~5 min]

[SLIDE: Where the three words come from] `[CAM: corner]`

In Module 1 I said the split into model, shadow and twin comes from Kritzinger and colleagues. Let's look at where it actually came from.

In 2018 they reviewed 43 papers on digital twins in manufacturing, from 2001 to 2017. And they noticed that people used "digital twin" for very different things. So they sorted them by one thing only: how data moves between the physical object and the digital one. That gave the three words. And when they sorted the papers, only a small share described real twins. Most were models or shadows.

That paper is about factories, not buildings. But the idea works anywhere, and that's why it's used so much in AEC too.

[SLIDE: Who moves the data, each way?] `[CAM: corner]`

Here's how I think about it. It's one question, asked twice: who moves the data, each way? A person, or the system itself?

Both ways by hand, it's a model. In automatically, out by hand, it's a shadow. Both ways automatically, it's a twin.

The edge cases are where it gets useful. Meter readings that Alex's team emails as a CSV and imports every Monday? Real data, but carried by hand, so that's still a model. A BMS alarm on Alex's phone, and Alex walks over and opens a valve? The notification is automatic, but a notification isn't an action. That's a shadow. And a twin that sets the lab airflow, where Alex can always override it? Still a twin. An override is a safeguard, not the loop.

[SLIDE: How often?] `[CAM: corner]`

Next question: how often does the data move?

You'll hear synchronous and asynchronous. Synchronous means more or less continuous. Asynchronous means at intervals: every minute, every hour, every month. Neither one is better. Remember the ISO definition from Module 1: "an appropriate rate of synchronization".

Two examples from the chemistry building. Someone leaves the sash open on a fume cupboard in Lab 2, and the airflow drops within seconds. If the twin syncs once an hour, it just misses it. Every five seconds, and Alex has an alarm straight away. Then there's a crack in the façade on the south wall. It grows a fraction of a millimetre over two years. Syncing that every second gives you millions of readings and the same picture. Once a month is plenty.

So the rule is: sync faster than the change that matters, and no faster.

[SLIDE: Temporal resolution] `[CAM: corner]`

Close to that is temporal resolution: how finely you keep the data over time.

Take one day of the chemistry building's electricity. Every second is 86,400 values a day, about 31 million rows a year. Every fifteen minutes is 96 a day. Once a day is one.

Each answers a different question. Is AHU-2 failing? You need the seconds, because the early sign is a short surge when the fan starts up, and fifteen-minute averages blur it out. When's our peak? Fifteen minutes is fine, and it's also how most utilities bill. Is our monthly use going down? Daily is enough.

So choose the coarsest resolution that still answers your question. Finer data costs more to store, move and clean, so only pay for it where you need it.

---

## Video 2.3: How Far Along Is It? [~4 min]

[SLIDE: Maturity levels] `[CAM: corner]`

Model, shadow and twin are three boxes. But in practice it's more of a ladder. Klar, Arvidsson and Angelakis describe six maturity levels, building on earlier work for the built environment by Evans and colleagues. Let's climb it with the chemistry building.

Level one, replication: a digital copy. A 3D model from the 2019 BIM. Level two, connection: models attached, so you can estimate energy use, for example. Level three, synchronisation: live data comes in. The twin knows Lab 3 is at 27 degrees right now.

Up to here, nothing goes back to the building. So in Module 1 terms, those are models and shadows. Most AEC systems today sit somewhere in those first three levels.

Level four, interaction: the twin sends schedules back to the building management system. That's where the word digital twin really starts.

Level five, automation: it adjusts the airflow on its own. And level six, interoperability: it works together with other twins, for example by sharing its demand with the city's grid twin.

`[CAM: full]`

One thing to flag about level five. How much a twin should decide on its own, especially once AI is involved, is a real question. We'll come back to it in Module 7.

[SLIDE: The value is in the links] `[CAM: corner]`

Now, something the ladder doesn't show. Where does the value actually come from?

Steve Brown, who you'll hear from in Module 6, puts it like this: it's always about relationships of concepts and logical processes. Here's what that means for Alex.

"Lab 3 is 27 degrees." On its own, that tells Alex very little. Now link it. Lab 3 has a practical at two o'clock with twelve students booked. It's served by AHU-2, and AHU-2's vibration has been up forty percent since Monday. Kim is the technician certified for AHU-2, and Kim is free at eleven. And Alex is the one who can approve a call-out.

Put those links together and the answer is obvious: send Kim to AHU-2 at eleven, so it's fixed before the practical. No single data point told you that. The links did: what's where, who does what, and who's allowed to act.

That's also why ontologies matter so much, and that's Module 5.

---

## Video 2.4: Five Checks [~4 min]

[SLIDE: What the standards say] `[CAM: corner]`

You'll often hear that something is or isn't a twin "according to the standards". So which standards?

The main one is ISO/IEC 30173 from 2023. That's where our definition from Module 1 comes from, and it gives the shared vocabulary: target entity, synchronisation and so on. It works across every field, not just buildings.

For cities there's DIN SPEC 91607, a German specification from 2024, written with cities and municipalities in mind. It describes what an urban digital twin is and what it needs to work. In Module 4 we'll look at the standards for spatial and urban twins in more detail.

Neither of them gives you a simple pass or fail test. So for this course I've pulled what they agree on into five checks. To be clear, that's our synthesis, not a list you'll find word for word in any standard.

[SLIDE: Five checks] `[CAM: corner]`

Here they are. One: is there a virtual representation? Two: does data flow both ways, automatically? Three: is there a defined way of keeping it in sync, at the right rate? Four: has someone thought about the whole lifecycle, which phases it serves and how it's handed on? Five: does it serve a clear purpose, a decision someone actually makes?

Let's run four things from Alex's campus through them.

The 2008 drawings. There's a representation, and it had a purpose once. But nothing flows, nothing syncs, and it's frozen. That's a record.

The BMS dashboard. Live readings since 2015, so it's in sync, and it has a purpose. But it can only show Lab 3 at 27 degrees. It can't act. That's a digital shadow.

The 3D model of the campus on the screen in the lobby. Lovely representation, all twenty buildings. But no flow, no sync, no plan for the lifecycle. And when you ask what decision it's for, there isn't one. That's a nice picture.

And the ventilation twin, which senses Labs 1 to 6 and sets AHU-2. It passes all five. It keeps Lab 3 at 21 degrees, every day. That's a twin.

[SLIDE: Two checks sort most claims] `[CAM: corner]`

In practice, two checks sort most claims. Does it act back? And which decision is it for?

`[CAM: full]`

And that's also the link back to the ladder. Passing the five checks puts you at level four. That's the starting line, not the finish.

---

## Video 2.5: Kinds of Twins [~5 min]

[SLIDE: Start from the question] `[CAM: corner]`

Not all twins are the same kind. The first way to sort them is by scale. Let's zoom out from one fan.

A component twin: AHU-2's fan. The question is, is the bearing wearing out? For that you want vibration, a thousand readings a second.

An asset twin: the chemistry building. Why is Lab 3 at 27 degrees? Temperatures every minute.

A system twin: the whole campus. Which building wastes the most? Energy meters every fifteen minutes.

An urban twin: the city. Can the heat plant cope in January? District heat demand, every hour.

As you zoom out, you see more things, each in less detail. So start from the question, then pick the scale. What changes in the data as you zoom out, and how to handle it, is Module 4.

[SLIDE: Instance and aggregate] `[CAM: corner]`

The second way to sort them comes from Michael Grieves. An instance twin represents one specific thing: the chemistry building's twin, which knows its own energy use.

Give each of the twenty buildings its own instance twin. Then put them side by side, and you've got an aggregate. Now you can rank them. And the chemistry building sticks out: 410 kilowatt hours per square metre a year, about three times the campus median.

An instance answers questions about one building. The aggregate shows you where to look. In this case it points straight back at one instance: go and check AHU-2's night schedule.

[SLIDE: Federation] `[CAM: corner]`

Third, federation. Most of the systems around Alex aren't Alex's. The university's timetable has its own owner. The heat grid belongs to the city's energy company. The buses belong to the bus operator. Each could have its own twin, and none of them is going to hand it over to Alex.

A federated twin leaves each one with its owner, but they agree on what to share. Here's a morning. The timetable has an exam at eight with four hundred students in the chemistry building. The campus twin pre-heats the building from six. The heat grid sees an extra 1.2 megawatts coming at seven and starts a plant at half past six. And the bus twin adds three buses for 7:40.

Alone, the campus twin could only warn. Together, the loop closes. So when you judge a federation, judge the loop across the whole thing, not just one piece of it.

[SLIDE: Interconnected or integrated] `[CAM: corner]`

Last one. When twins connect, they can do it in two ways.

The timetable calls the room CH-LAB3. The campus twin calls it Lab 3. You can put a translator in between, a mapping that says these two mean the same room. That's interconnected. It works, until someone renames the room, and then the link breaks.

Or both systems point at one shared vocabulary: there's a Room, it has an id, and a Booking occupies a Room. Rename it again, and nothing breaks, because the id is the same. That's integrated: one shared meaning, a common data model or ontology.

Interconnected is quicker to set up. Integrated lasts longer. How you actually build that shared vocabulary is what Module 5 is about.

---

## Video 2.6: A Twin's Life [~5.5 min]

[SLIDE: A twin's life] `[CAM: corner]`

A twin has a life of its own, and in AEC that life is long. Let's follow the chemistry building.

It was built in 1972. Its twin only arrives in 2026. That's creation: a scan of the building, the 2019 BIM checked on site, and every BMS point mapped to a room. This is also when you decide what to capture, how often and at what resolution, because changing that later is expensive.

Then operation, which is where the value comes from, year after year.

Then evolution. In 2035 the labs get refitted and there's a new wing with its own exhaust. If nobody updates the twin, it slowly stops matching the building, and people stop trusting it. So you need a rule: a refit isn't finished until the twin is updated.

And in 2068 the building comes down. That's retirement. And the twin is now a record of the materials: 140 tonnes of steel frame, 820 square metres of façade panels, twelve fume cupboards. All of that can go into the next building. So at retirement you need a record of every material, data that's kept after demolition, and ideally someone who wants the parts.

[SLIDE: The twin can start before the building] `[CAM: corner]`

Let's zoom out for a moment. The building has a life too: a brief, design, construction, handover, decades of use, a refit or two, and one day demolition. In 2026 the twin arrived more than fifty years late. For the 2035 refit, it doesn't have to.

[SLIDE: Design twin] `[CAM: corner]`

By 2033, when the design team starts on the new wing, the twin has about seven years of measured loads. So the architect and the engineers don't size the new exhaust and heating from rules of thumb. They size them from measured peaks, and they check their design model and simulations against real data. That's a design twin: the design model, plus simulation, checked against what was measured.

[SLIDE: Planned against actual] `[CAM: corner]`

Then construction, through 2035. Every week the contractor scans the site and compares the scan with the design BIM. A duct in the wrong place shows up before the ceiling closes, not after. That's scan-vs-BIM, planned against actual, and it's what a construction twin does.

[SLIDE: One twin, three phases] `[CAM: corner]`

To be honest about it, by our five checks those two phases are mostly one-way: data comes in, and people decide. That's fine. The loop closes again once the new wing is running, and the operations twin, the one Alex uses, carries on with the wing in it. Sam keeps it updated through the whole refit.

Design twin, construction twin, operations twin: it's one twin at different phases. And the joins between the phases are where things go wrong.

[SLIDE: Who keeps it alive?] `[CAM: corner]`

Now the part that most often goes wrong. Over those decades, the twin changes hands like a baton in a relay.

Take the 2035 refit. The design team hands its design model and the measured loads to the contractor. The contractor hands back the as-built model, the sensor list and an updated twin. Alex's team runs it for years. And then, let's say in 2060, the university sells the building.

At every handover, three questions: who owns the twin, who updates it, and who may act on it? In the first two, everyone knew. In the sale, only the building was sold. Nobody named the twin. So it's orphaned, last updated in 2059, while the building carries on without it.

`[CAM: full]`

So: at every handover, name who owns the twin, who updates it and who may act on it. Put it in the contract. And if you're the one building twins, plan the handover from day one, because that's when it's cheap. In Module 6 this becomes part of your roadmap. And in Module 7 you'll see that EU rules are heading the same way, with digital logbooks that stay with the building.

---

## Video 2.7: Wrap-Up [~2 min]

[SLIDE: Three pictures, three words] `[CAM: corner]`

Let's go back to that meeting, and the three pictures.

Alex's dashboard that warns: data comes in automatically, but action goes back through a person. That's a digital shadow.

Sam's model that runs AHU-2: data flows both ways, and it acts on its own. That's a digital twin, at maturity level four or five.

And Robin's block on the heat map: that's an aggregate, at city scale. It only works if the campus twin shares its data with the city's, which is federation.

All three are useful. They're just not the same project. So the first job, before anyone builds anything, is to agree which one you mean.

[SLIDE: Key takeaways] `[CAM: corner]`

So, three things from this module.

One, ask who moves the data each way, and how often. Sync faster than the change that matters, and no faster.

Two, maturity is a ladder. The word twin starts at level four, and the value comes from the links between things.

Three, twins come in kinds, they live for decades, and they can start before the building does. Pick the scale from the question, and at every handover, name who owns it.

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
