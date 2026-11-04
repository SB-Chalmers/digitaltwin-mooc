# Module 3: Digital Twin Technologies & Platforms - Video Script

**Target duration:** ~27 minutes (7 short videos)
**Module:** 3 of 7
**Presenter:** Sanjay Somanath (everything recorded on camera)
**Recurring case:** Alex, facility manager of a 20-building university campus, and Sam, the digital twin developer who builds Alex's pilot twin of the chemistry building (AHU-2, Labs 1–6)
**Module learning outcomes:** MLO3.1 the core enabling technologies · MLO3.2 data management and IoT integration requirements · MLO3.3 compare platform capabilities · 🤖 MLO3.4 where AI fits in the architecture and what data it depends on

> **Cues**
> `[SLIDE: title]` is when a slide comes up. The text under it is what I say.
> `[CAM: full]` me full screen, no slide. `[CAM: corner]` slide with me in the bottom-right corner. `[CAM: off]` slide only, voice over (diagrams and tables that need the whole screen).
> This is a guide to talk from, not a text to read word for word. Say it your own way.

> **Check the week you record:** the product names in 3.5 (Azure Digital Twins, Unreal Engine, FME and the GIS tools). Products get renamed and retired. The jobs they do won't change.

---

## Video 3.1: Who Builds It? [~2 min]

[SLIDE: Module 3 intro] `[CAM: off]`

`[CAM: full]`

Welcome to Module 3. So far we've talked about what a twin is and how to tell a real one from a nice picture. This week we open the box and look at what's inside one.

[SLIDE: Meet Sam] `[CAM: corner]`

At the end of last module, Alex got the go-ahead for a pilot twin of the chemistry building. But Alex isn't going to build it. Alex runs twenty buildings. The person who builds it is Sam.

Sam is a digital twin developer on the university's digital team. You met Sam's picture of a twin last week: a model that actually runs AHU-2. Alex knows what the twin has to do. Sam has to work out what it's made of and put it together. And a lot of you will be in Sam's shoes, not Alex's, so this week we're going to follow Sam.

[SLIDE: Three pitches] `[CAM: corner]`

Sam's first week on the pilot, three vendors get in touch. One sells sensors. One sells a cloud platform. One sells a beautiful 3D viewer. And all three say the same thing: "we're your digital twin."

They can't all be right. And actually, none of them is. Each one sells a piece. So the question for this module is Sam's question: what are the pieces, and which ones do we actually need?

`[CAM: full]`

Let's start with the whole picture, and then go through it piece by piece.

---

## Video 3.2: A Twin Is a Stack [~4 min]

[SLIDE: Remember the three parts] `[CAM: corner]`

In Module 1 we said every twin has three parts: the physical entity, the virtual replica, and the information mechanism that connects them. That's still true. But if you're Sam, it's not enough to build from. You can't buy "an information mechanism."

So let's split it into the layers you'd actually build.

[SLIDE: Five layers] `[CAM: off]`

I find it useful to think of five.

At the bottom, **sense**. Sensors and meters in and on the building: temperatures, airflow, power, vibration on AHU-2's fan, occupancy. This is how the building gets measured.

Then **connect**. How those readings get off the sensors and somewhere useful: the building's own networks, a gateway on site, the internet, and the way back again.

Then **store**. Where the data lives, and how it's organised. Live readings, but also the BIM model, the drawings and the maintenance history.

Then **model and analyse**. This is where data turns into understanding: simulations, rules, and, more and more, machine learning. This is the "virtual replica" doing its work.

And at the top, **see and act**. Dashboards and 3D views for people. And the arrow back down: new setpoints and schedules going back to the building's control system.

[SLIDE: Same idea, more detail] `[CAM: corner]`

If you lay that next to Module 1's three parts, sense is the physical side, store and model are the virtual replica, and connect, plus that arrow back down from the top, is the information mechanism. Same idea, just in enough detail to build.

And one more thing runs through all five layers: getting the pieces to work together. We'll come back to that at the end, because it's where most of the effort goes.

[SLIDE: Back to the pitches] `[CAM: corner]`

Now look at Sam's three vendors again. The sensor company is the bottom layer. The cloud platform is connect and store, maybe a bit of analysis. The 3D viewer is the top. Nobody's selling the whole stack.

`[CAM: full]`

So a useful first question for any vendor is simply: which layers do you cover? And what do I need for the rest?

---

## Video 3.3: From Sensor to Twin [~5 min]

[SLIDE: What's already there] `[CAM: corner]`

Sam doesn't start from zero. Nobody does. The chemistry building already has a building management system, the BMS, with a few hundred sensor points. There's the BIM model from the 2019 refit. There's `drawings_2008.pdf`. And there's the maintenance contractor's log.

[SLIDE: Three kinds of data] `[CAM: off]`

That's actually three different kinds of data, and a twin needs all three.

**Live data**: the readings. Lab 3 is at 27 degrees right now. That tells you what the building is doing.

**Static data**: the BIM and the drawings. Lab 3 is on the second floor, and AHU-2 on the roof supplies it. That tells you what the building is.

**Event data**: the log. AHU-2's fan was serviced eighteen months ago, and there's a complaint about Lab 3 from last summer. That tells you what's happened to it.

Any one of these on its own isn't much use. "27 degrees" means a lot more when you know which unit serves the room, and that it's overdue a service.

[SLIDE: One reading's journey] `[CAM: off]`

Now let's follow one reading, the supply air temperature from AHU-2, and see how it actually gets to the twin.

It starts at the sensor. The sensor is wired to a controller, and the controller talks to the BMS in a building protocol, usually BACnet. That's fine inside the building, but the BMS was never designed to talk to the cloud.

So Sam puts a small computer on site, an edge gateway. It reads the BMS points, checks them, drops obvious nonsense, and sends them on in a lighter format, often JSON over a protocol called MQTT, that cloud services understand.

In the cloud, the reading is stored with a timestamp next to all the others. And the twin platform picks it up from there and updates the model.

[SLIDE: The pipeline] `[CAM: corner]`

Sensor, gateway, cloud, twin. You'll see this shape in almost every project. What changes is what each step does and where it sits. Module 5 looks at the pipeline in more detail, how you check and transform the data on its way in.

[SLIDE: Is the reading true?] `[CAM: corner]`

But there's a question that comes before all of that. Is the reading actually true?

Remember from Module 1: the sensors in the chemistry building went in in 2015, and nobody's calibrated them since. A temperature sensor doesn't usually break in an obvious way. It drifts. A tenth of a degree a year, maybe more. After ten years, it can be a degree or two off, and it looks completely normal on the dashboard.

Sensors also sit in the wrong place. A sensor next to a window, or right by the supply diffuser, tells you about that spot, not the room.

So before Sam connects anything, the job is to walk the building: check which sensors are where, calibrate the ones that matter, and add a few where there's nothing. For the pilot that's maybe twenty points on AHU-2 and the six labs it serves, not all four hundred. Boring work. And it decides how good everything above it can be.

`[CAM: full]`

A twin can only be as good as the data at the bottom of the stack.

---

## Video 3.4: 🤖 Where AI Fits [~4 min]

[SLIDE: AI in the stack] `[CAM: corner]`

You've probably wondered where AI fits into all this. On the stack, it mostly lives in the "model and analyse" layer. It's another way of turning data into understanding, next to simulation and plain rules.

Let's look at four jobs it can do for Sam and Alex.

[SLIDE: Four jobs] `[CAM: off]`

**Spotting what's unusual.** AHU-2's fan has a vibration sensor. A model learns what normal vibration looks like, day and night, summer and winter. When the pattern starts to creep, a few days or weeks before a bearing fails, it flags it. That's the predictive maintenance we promised Alex in Module 1. It's called anomaly detection.

**Forecasting.** How much heat will the chemistry building need on Monday morning, given the weather and the timetable? A model trained on last year's data can predict that, so the heating starts at the right time, not just early to be safe.

**Fast stand-ins for slow simulations.** A proper airflow simulation of Lab 3 can take hours. You can train a model on a few hundred of those runs, and then it gives a good-enough answer in seconds. That's called a surrogate model. It's what lets the twin test "what if" while Alex is still on the phone.

**Reading the real world.** Remember `drawings_2008.pdf`? Sam can scan the plant room with a laser scanner or just a phone, and computer vision picks out the ducts, pipes and equipment in the point cloud. That's a quick way to an up-to-date model where the drawings are wrong.

[SLIDE: On the building site] `[CAM: off]`

And the same trick works before a building is finished. In 2035, when the labs are refitted and the new wing goes up, the contractor scans the site every week. The scan is compared with the design BIM, so a duct in the wrong place gets caught before the ceiling goes on, and everyone can see how far along the work really is. Same sensors, same software, just earlier: that's the construction twin from Module 2.

[SLIDE: What AI needs] `[CAM: corner]`

All four have one thing in common: they learn from data. So they depend on it more than anything else in the stack.

They need enough history. A year at least, if seasons matter, and for buildings they do. They need the data to be true. And for some jobs they need labels: someone has to say "this was a fault" and "this was fine."

[SLIDE: The wrong normal] `[CAM: off]`

Here's what that looks like when it goes wrong. Say Sam trains the anomaly detector on two years of data from the old, drifted sensors. The model doesn't know they're wrong. It learns that this is normal. So when something really does start to go wrong, the readings still look normal to it, because it learned normal from bad data.

Garbage in, garbage out. It's an old phrase, and with AI it matters even more, because the output looks so confident.

[SLIDE: Two more things it needs] `[CAM: corner]`

Two more things, which we'll come back to. The AI also needs to know what things are and how they're connected: that AHU-2 serves Labs 1 to 6, and that Labs 2 and 5 have fume cupboards. That's Module 5. And someone has to decide what it's allowed to do on its own. That's Module 7.

`[CAM: full]`

For now: AI sits on top of your data, not instead of it. That's why Sam calibrated the sensors first.

---

## Video 3.5: Platforms by the Job They Do [~5 min]

[SLIDE: Sam's platform] `[CAM: corner]`

So Sam has the data coming in. Now they need software to build the twin on. There are a lot of products out there, and they change every year, so rather than a product tour, let's look at the jobs that need doing, with one well-known example for each.

I'll show you all this on a made-up platform, so we can focus on what each part does, not on whose menu is where.

[SLIDE: Job 1 · A model of how things connect] `[CAM: corner]`

The first job is keeping a model of what's in the building and how it's connected. Not geometry, relationships: AHU-2 serves Lab 3, Lab 3 is on floor two, this sensor measures that room. That's usually stored as a graph, things and the links between them, with the live readings attached.

Microsoft's **Azure Digital Twins** is a well-known example. With a graph, Sam can ask "which rooms served by AHU-2 are above 24 degrees right now?" and the platform follows the links to answer. In a normal table of sensor readings, that's surprisingly hard. What goes into that graph, and how you design it, is Module 5.

[SLIDE: Job 2 · Where things are] `[CAM: corner]`

The second job is location. The chemistry building is one of twenty, on a campus, in a city, next to roads, district heating pipes and a river. That's what GIS does, geographic information systems, like **ArcGIS** or the open-source **QGIS**. BIM tells you what's inside the building; GIS tells you where it sits. Module 4 is all about this, so I'll leave it there for now.

[SLIDE: Job 3 · Seeing it] `[CAM: corner]`

The third job is showing it to people. Game engines like **Unreal Engine** are now used to render buildings in real time, with live data painted on: Lab 3 in orange because it's warm, an alert pinned on AHU-2. For people who don't read dashboards for a living, the director or a lab manager, that can make a big difference.

But remember the campus model on the lobby screen from Module 2. A good-looking view is the top layer. On its own, it's still just a nice picture.

[SLIDE: Job 4 · Moving and translating data] `[CAM: corner]`

The fourth job is the least glamorous and maybe the most important: moving data between systems and converting it along the way. The BIM is in IFC. The BMS speaks BACnet. The maintenance log comes out as a spreadsheet. Tools like **FME** read one format, reshape it and write it in another, on a schedule, without someone doing it by hand every week.

[SLIDE: Back on the stack] `[CAM: off]`

Now put them on the stack. The graph sits in store and model. GIS spans store and see. The game engine is see. FME works across the layers, connecting them.

No single product covers all of it. A real project almost always combines a few, plus some code that Sam writes to glue them together.

[SLIDE: Choosing] `[CAM: corner]`

So how does Sam choose? A few questions I'd ask.

Which layer, and which job? Start from what Alex needs the twin to do, not from the features list.

Does it fit what's already there? The BMS, the BIM, the university's IT.

Can we get our data back out, in an open format? Because the platform will probably change before the building does. We'll come back to that in Module 7.

`[CAM: full]`

Buy or build per layer, and keep the data yours.

---

## Video 3.6: Edge, Cloud, and Getting Systems to Talk [~5 min]

[SLIDE: Where does the computing happen?] `[CAM: corner]`

Sam's got data, a pipeline and some platforms. One more decision: where does the computing actually happen? On site, or in the cloud?

[SLIDE: On site, in seconds] `[CAM: off]`

Take the fume cupboards in Labs 2 and 5. If one loses airflow, the alarm has to go off and the extract has to respond in seconds. You do not want that waiting on an internet connection to a data centre and back. So that logic runs on site, in the controller or on the edge gateway. If the internet goes down, it still works. That's edge computing.

[SLIDE: In the cloud, overnight] `[CAM: off]`

Now take a different question: which of Alex's twenty buildings uses the most energy per square metre, and why? That needs data from all twenty buildings, a lot of history and a lot of computing, but nobody needs the answer in a second. Overnight is fine. That's what the cloud is good at. It also means Alex, Sam, the contractor and the director can all reach the same twin from wherever they are.

[SLIDE: Edge and cloud] `[CAM: corner]`

So it's not edge or cloud, it's both. Anything urgent, or that has to keep working when the network doesn't, stays on site. Anything big, slow or shared goes to the cloud. And the gateway Sam put in back in 3.3 is where the two meet.

[SLIDE: Every system speaks its own language] `[CAM: corner]`

And now the part that takes most of the time in real projects: getting the systems to talk to each other.

Every system Sam's connected was built by a different community, for a different purpose. The BIM speaks IFC. The BMS speaks BACnet. The gateway sends JSON over MQTT. Azure Digital Twins has its own modelling language, DTDL. The maintenance system has an export button and a lot of hope.

[SLIDE: APIs] `[CAM: corner]`

The usual way to connect them is through APIs, application programming interfaces. A documented way for one program to ask another for data, or send it some. Most modern platforms have one. Sam's job is largely writing, or configuring, the bits in between: read from this API, convert, write to that one. That's where tools like FME come in.

[SLIDE: Format is not meaning] `[CAM: off]`

But converting formats only solves half of it. Say the BMS calls our room "Lab 3". The BIM calls it "C3.012". And the room booking system calls it "CHEM-2.12". Once everything is in JSON, the format matches. But nothing tells the computer that those three are the same room.

That's the difference between format and meaning. Tools like FME fix the format. Fixing the meaning needs a shared description of what things are, and that's what Module 5 is about. Open standards help a lot here too, IFC from buildingSMART is the big one for buildings, and we'll keep coming back to them.

`[CAM: full]`

Honestly, if you remember one thing from this video: the technology to build a twin exists today. Making it work together is where the effort goes. Plan for it.

---

## Video 3.7: Sam's Pilot [~2 min]

[SLIDE: Sam's pilot, assembled] `[CAM: off]`

Let's look at what Sam's put together. Calibrated sensors on AHU-2 and the six labs. A gateway on site, which also handles the fume cupboard alarms. Data in the cloud, with the BIM and the maintenance log next to the live readings. A graph that knows what serves what. An anomaly model watching the fan. And a 3D view for Alex, with Lab 3 glowing orange when it's too warm.

None of it came from one vendor. And every layer has a name next to it: who looks after it, and where the data goes if the product changes.

[SLIDE: Three takeaways] `[CAM: corner]`

Three things from this week.

One, a twin isn't a product, it's a stack: sense, connect, store, model and analyse, see and act. Ask any vendor which layers they cover.

Two, it all rests on the data at the bottom. Live, static and events, and readings you can trust. AI makes that more true, not less.

Three, the hard part is getting it to work together. Formats can be translated; meaning takes more. That's coming in Module 5.

[SLIDE: Next: Module 4] `[CAM: corner]`

Next week, someone new knocks on the door. Robin, an energy planner at the city, is working on the 2035 district heating plan. They want each campus building's heat demand, on the city's map. So the twin has to step outside the chemistry building. That's Module 4.

[SLIDE: Before you move on] `[CAM: corner]`

Before that: the readings, the practice quiz, and the discussion. Pick a building, a bridge or a building site you know, and sketch its stack: what you'd sense, where the data goes, and which layer you'd find hardest. Then the graded quiz. Three attempts, as before.

[SLIDE: Module 3 outro] `[CAM: off]`

See you in Module 4.

---

## Recording notes

| Video | Section | Duration | Camera |
|-------|---------|----------|--------|
| 3.1 | Who Builds It? | 2 min | Full camera to open and close, corner over Sam and the pitches |
| 3.2 | A Twin Is a Stack | 4 min | Corner; the five layers slide only; full camera for the vendor question |
| 3.3 | From Sensor to Twin | 5 min | Corner; three kinds of data and the reading's journey slide only; full camera for the last line |
| 3.4 | 🤖 Where AI Fits | 4.5 min | Corner; four jobs and the wrong normal slide only; full camera to close |
| 3.5 | Platforms by the Job They Do | 5 min | Corner over the mock platform; the stack slide only; full camera to close |
| 3.6 | Edge, Cloud, and Getting Systems to Talk | 5 min | Corner; edge, cloud and format vs meaning slide only; full camera to close |
| 3.7 | Sam's Pilot | 2 min | Assembled pilot slide only, then corner |
| | **Total** | **~27.5 min** | |

- **Cast:** Alex (they/them) uses and owns the twin. Sam (they/them), digital twin developer on the university's digital team, is introduced here and builds the twin on a mock platform; Module 4 carries on with Sam on the same platform. Robin (they/them), energy planner at the city, is teased here and introduced in Module 4.
- **Case details:** Lab 3 is "Lab 3" in the BMS, "C3.012" in the BIM and "CHEM-2.12" in room booking (the same names Modules 4 and 5 use). AHU-2 on the chemistry roof serves Labs 1–6; fume cupboards only in Labs 2 and 5; Lab 3 at 27° (21° as designed); BMS sensors from 2015, never calibrated; `drawings_2008.pdf`; BIM from the 2019 refit.
- **Callbacks kept for later modules:** "sensors on AHU-2 calibrated and live" and the fan's vibration trend (Module 7's replay); "the AI also needs to know what the fan serves" (Module 5); "who decides what it may do" and "keep the data yours" (Module 7).
- **Left to other modules:** sync rate and temporal resolution (Module 2); coordinate systems, CityGML and BIM–GIS (Module 4); pipeline quality checks, batch vs streaming and semantics (Module 5).
- **Cut from v1:** the ten-storey office building, the earthquake example, the four data-quality dimensions (now split between 3.3 and Module 5), the Module 4 ontology preview.
- **Animations** (resources/media/animations/): m03-meet-sam (3.1); m03-stack (3.2); m03-three-kinds-of-data, m03-one-reading, m03-drifting-sensor (3.3); m03-ai-jobs, m03-scan-vs-design, m03-wrong-normal (3.4); m03-platform-jobs (3.5, on the shared mock platform in _kit/platform.js, which Module 4 extends); m03-edge-or-cloud, m03-format-vs-meaning (3.6); m03-sams-pilot (3.7). The stack drawing is shared in m03-stack/layers.js.

---

*Script version: 2.0 · Last updated: 31 October 2026*
