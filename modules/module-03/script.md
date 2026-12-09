# Module 3: Digital Twin Technologies & Platforms - Video Script

**Target duration:** ~27 minutes (7 short videos)
**Module:** 3 of 7
**Presenter:** Nuri Sechkin (everything recorded on camera)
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

Hello, I am Nuri Sechkin, from the Digital Twin Cities Centre. Welcome to Module 3. So far, we have looked at what a twin is, and how to tell a real one from a nice picture. This week is about the parts that a twin is built from.

[SLIDE: Meet Sam] `[CAM: corner]`

At the end of the last module, Alex got approval for a pilot twin of the chemistry building. But Alex runs twenty buildings, and has no time to build it. The person who builds it is Sam.

Sam is a digital twin developer on the university's digital team. Last week, you heard Sam's idea of a twin: a live model that runs the ventilation by itself. Alex knows what the twin has to do. Sam has to figure out which parts it needs, and put them together. Many of you will be in the same position as Sam. So this week, we follow Sam.

[SLIDE: Three pitches] `[CAM: corner]`

In the first week of the pilot, three vendors contact Sam. Each sells something different: sensors, a cloud platform, and a beautiful 3D viewer. And all three say the same thing: "We are your digital twin."

But none of them is a whole twin. Each one sells only one piece. So in this module, we try to answer Sam's question: what are the pieces of a twin, and which ones do we really need?

`[CAM: full]`

Let's look at the whole twin first, and then go through it piece by piece.

---

## Video 3.2: A Twin Is a Stack [~4 min]

[SLIDE: Remember the three parts] `[CAM: corner]`

In Module 1, we said that every twin has three parts: the physical entity, the virtual replica, and the information mechanism that connects them. That is still true. But for Sam, it is not enough to build from. You cannot buy "an information mechanism."

So we split them into smaller layers, ones that Sam can build or buy.

[SLIDE: Five layers] `[CAM: off]`

I find it useful to think of five layers.

At the bottom is **sense**: sensors and meters for temperature, airflow, power, occupancy, and vibration on the main fan. This is how we measure what happens in the building.

Above it is **connect**: how the readings get from the sensors to somewhere useful, through the building's own networks, a gateway on site and the internet. And the same route back, for commands to the building.

Next comes **store**: keeping the data, and organising it. Not only the live readings, but also the BIM model, the drawings and the maintenance history.

Then **model and analyse**. This layer turns data into understanding, through simulations, rules or machine learning. It is the virtual replica from Module 1 at work.

And at the top is **see and act**: dashboards and 3D views for people. Here the loop also closes: new setpoints and schedules go back down to the building's control system.

[SLIDE: Same idea, more detail] `[CAM: corner]`

Now compare the five layers with the three parts from Module 1. Sense is the physical side. Store and model are the virtual replica. And connect, with the way back down from the top, is the information mechanism. It is the same idea, with enough detail to build from.

There is one more thing that runs through all five layers: making the pieces work together. We come back to it later in this module, because that is where most of the effort goes.

[SLIDE: Back to the pitches] `[CAM: corner]`

Now, back to the three vendors. The sensor company covers the bottom layer. The cloud platform covers connect and store, and maybe some analysis. The 3D viewer covers only the top layer. Nobody is selling the whole stack.

`[CAM: full]`

So when a vendor calls, start with two questions. Which layers do you cover? And what else is needed to make it work, from us or from others?

---

## Video 3.3: From Sensor to Twin [~5 min]

[SLIDE: What's already there] `[CAM: corner]`

Sam does not start from zero. Nobody does. The chemistry building already has a building management system, the BMS, with a few hundred sensor points. It has a BIM model from the 2019 refit, PDF drawings from 2008, and a log from the maintenance contractor.

[SLIDE: Three kinds of data] `[CAM: off]`

That is three kinds of data, and a twin needs all three.

**Live data**: the readings. Lab 3 is at 27 degrees. That tells you the state of the building right now.

**Static data**: the BIM model and the drawings. Lab 3 is on the second floor, and it gets its air from AHU-2, the air handling unit on the roof. That tells you what the building is.

**Event data**: the log. The fan in that unit was serviced eighteen months ago, and there was a complaint about Lab 3 last summer. That tells you what has happened to the building, and what may be due next.

On its own, each kind tells you little. "27 degrees" means much more when you know which unit serves the room, and that it is overdue for a service.

[SLIDE: One reading's journey] `[CAM: off]`

Now let's follow one reading, the supply air temperature from the air handling unit, and see how it gets to the twin.

It starts at the sensor, which is wired to a controller. The controller passes the reading to the BMS in a building automation protocol, usually BACnet. That works well inside the building. But the BMS was never designed to talk to the cloud.

So Sam installs a small computer on site, an **edge gateway**. It reads the BMS points, removes values that cannot be right, and adds a time stamp to each reading. Then it sends the readings to the cloud, usually as JSON, a simple text format, over a lightweight protocol called MQTT.

In the cloud, each reading is stored with its time stamp, together with the others.

Then the twin platform picks it up and updates the model.

[SLIDE: The pipeline] `[CAM: corner]`

Sensor, gateway, cloud, twin. You will see this chain in almost every project. What changes is what each step does, and where it runs. Module 5 looks at this pipeline in more detail: how you check and transform the data on its way in.

[SLIDE: Is the reading true?] `[CAM: corner]`

But one question comes before all of that: is the reading true?

Remember from Module 1: nobody has checked the sensors in the chemistry building for years. They were installed back in 2015, and they have never been calibrated. A temperature sensor rarely breaks in an obvious way. It drifts, maybe a tenth of a degree a year. After ten years, it can be a degree or two off, and still look normal on the dashboard.

Some sensors are also in the wrong spot. A sensor next to a window or an air outlet measures that spot, not the room. And after a renovation, a sensor that was in the right spot may suddenly end up next to a new duct.

So before connecting anything, Sam walks through the building, checks where each sensor is, and calibrates the ones that matter. Badly placed sensors are moved, and missing ones are added. For the pilot, that is about twenty points on the air handling unit and its six labs, not all four hundred. It is slow, careful work. But it sets the limit for everything above it.

`[CAM: full]`

A twin can only be as good as the data at the bottom of the stack.

---

## Video 3.4: 🤖 Where AI Fits [~4 min]

[SLIDE: AI in the stack] `[CAM: corner]`

You may be wondering where AI fits into all of this. In the stack, it mostly lives in the "model and analyse" layer. It is another way to turn data into understanding, next to simulation and plain rules.

[SLIDE: Four jobs] `[CAM: off]`

Here are four jobs AI can do for Sam and Alex.

**Spotting what is unusual.** The fan in the air handling unit has a vibration sensor. A model learns what normal vibration looks like, day and night, summer and winter. When the pattern starts to change, days or weeks before a bearing fails, the model flags it. That is the predictive maintenance we promised Alex in Module 1, and it is called anomaly detection.

**Forecasting.** How much heat will the chemistry building need on Monday morning, given the weather and the timetable? A model trained on last year's data can predict that. So the heating starts at the right time, not early just to be safe.

**Fast stand-ins for slow simulations.** A detailed airflow simulation of Lab 3 can take hours. Sam can run it a few hundred times, and train a model on the results. That model gives a good-enough answer in seconds. This surrogate model lets the twin test "what if" while Alex is still on the phone.

**Reading the real world.** Remember the 2008 drawings? Sam can scan the plant room, the room with the ventilation equipment, using a laser scanner or even a phone. Computer vision then finds the ducts, pipes and equipment in the scan. That is a quick way to update a model when the drawings are out of date.

[SLIDE: On the building site] `[CAM: off]`

The same method works before a building is finished. In 2035, the labs get a refit and a new wing goes up. The contractor scans the site every week.

Each scan is compared with the designers' BIM model. So a duct in the wrong place is caught before the ceiling goes on. And everyone can see how far the work has really come. Same sensors, same software, just earlier. That is the construction twin from Module 2.

[SLIDE: What AI needs] `[CAM: corner]`

All four jobs have one thing in common: they learn from data. So they depend on data more than anything else in the stack.

They need enough history: at least a year, because in buildings the seasons matter. They need data that is true. And for some jobs, they need labels: someone has to say "this was a fault" and "this was fine."

[SLIDE: The wrong normal] `[CAM: off]`

Here is what that looks like when it goes wrong. Let's say Sam trains the anomaly detector on two years of data from the old, drifted sensors. The model does not know that the readings are off. It learns that these readings are normal.

So when something really does start to go wrong, the readings still look normal to the model. It learned "normal" from bad data.

Garbage in, garbage out. It is an old phrase, and with AI it matters even more, because the output looks so confident. With calibrated sensors, the same fault stands out right away.

[SLIDE: Two more things it needs] `[CAM: corner]`

AI needs two more things, which we come back to later. It needs to know what things are and how they are connected: that the air handling unit serves Labs 1 to 6, and that Labs 2 and 5 have fume cupboards. That is Module 5. And someone has to decide what it may do on its own. That is Module 7.

`[CAM: full]`

So for now, remember: AI sits on top of your data. It does not replace it.

---

## Video 3.5: Platforms by the Job They Do [~5 min]

[SLIDE: Sam's platform] `[CAM: corner]`

Now Sam has data coming in, and needs software to build the twin on. Products change every year, so instead of a product tour, let's look at the jobs a platform has to do. For each job, I will name one well-known product, as a reference.

But I will show them on a made-up platform, so we can focus on what each part does, not on the details of one product.

[SLIDE: Job 1 · A model of how things connect] `[CAM: corner]`

The first job is keeping a model of what is in the building and how it is connected. Not the geometry, but the relationships: the air handling unit serves Lab 3, Lab 3 is on floor two, and this sensor measures that room. This is usually stored as a graph: things, the links between them, and the live readings attached.

Microsoft's **Azure Digital Twins** is a well-known example. With a graph, Sam can ask: "Which rooms served by the air handling unit are above 24 degrees right now?" The platform follows the links to answer. In a normal table of readings, that is surprisingly hard. What goes into the graph, and how to design it, is Module 5.

[SLIDE: Job 2 · Where things are] `[CAM: corner]`

The second job is location. The chemistry building is one of twenty on a campus, in a city, next to roads, district heating pipes and a river. That is the job of geographic information systems, or GIS, like **ArcGIS** or the open-source **QGIS**. BIM describes what is inside the building. GIS describes where it is and what is around it, often with live data of its own. Module 4 is all about this, so let's leave it there for now.

[SLIDE: Job 3 · Seeing it] `[CAM: corner]`

The third job is showing the twin to people. Game engines like **Unreal Engine** now render buildings in real time, with live data on top: Lab 3 in orange because it is warm, and an alert pinned on the air handling unit. For people who do not read dashboards for a living, like the director or a lab manager, a view like this can make a big difference.

But remember the campus model on the lobby screen from Module 2. A good-looking view is only the top layer. On its own, it is still just a nice picture.

[SLIDE: Job 4 · Moving and translating data] `[CAM: corner]`

The fourth job is the least glamorous, and maybe the most important: moving data between systems, and converting it along the way. The BIM model is in IFC. The BMS speaks BACnet. The maintenance log comes out as a spreadsheet. Tools like **FME** read one format, reshape the data and write it in another. They do it on a schedule, so nobody has to do it by hand every week.

[SLIDE: Back on the stack] `[CAM: off]`

Now place these jobs on the stack. The graph covers store, plus model and analyse. GIS reaches from store up to see and act. The game engine belongs to see and act. FME works across all the layers.

No single product covers all of it. A real project almost always combines a few, plus some code that Sam writes to connect them.

[SLIDE: Choosing] `[CAM: corner]`

So how does Sam choose a product for each layer? I would ask three questions.

Which layer, and which job? Start from what Alex needs the twin to do, not from a list of features.

Does it fit what is already there? The BMS, the BIM model and the university's IT systems.

Can we get our data back out, in an open format? The platform will probably change before the building does. We come back to that in Module 7.

`[CAM: full]`

Buy or build, layer by layer, and keep the data yours.

---

## Video 3.6: Edge, Cloud, and Getting Systems to Talk [~5 min]

[SLIDE: Where does the computing happen?] `[CAM: corner]`

Sam now has data, a pipeline and some platforms. One more decision is left: where does the computing happen? On site, or in the cloud?

[SLIDE: On site, in seconds] `[CAM: off]`

Take the fume cupboards in Labs 2 and 5. If one loses airflow, the alarm has to go off, and the extraction has to respond within seconds. You do not want that to wait for a connection to a data centre and back. So that logic runs on site, in the controller or on the edge gateway. If the internet goes down, it still works. That is edge computing.

[SLIDE: In the cloud, overnight] `[CAM: off]`

Now take a different question: which of the twenty campus buildings uses the most energy per square metre, and why? That needs data from all twenty buildings, a lot of history and a lot of computing. But nobody needs the answer within a second. Overnight is fine. That is what the cloud is good at. It also means that Alex, Sam, the contractor and the director can all reach the same twin, wherever they are.

[SLIDE: Edge and cloud] `[CAM: corner]`

So it is not edge or cloud. It is both. Anything urgent, or anything that must keep working when the network does not, stays on site. Anything big, slow or shared goes to the cloud. And the gateway that Sam installed in video 3.3 is where the two meet.

[SLIDE: Every system speaks its own language] `[CAM: corner]`

Now for the part that takes most of the time in real projects: getting the systems to talk to each other.

Every system Sam has connected was built by a different community, for a different purpose. The BIM model speaks IFC. The BMS speaks BACnet. The gateway sends JSON over MQTT. Azure Digital Twins has its own modelling language, called DTDL. And the maintenance system can only export a spreadsheet.

[SLIDE: APIs] `[CAM: corner]`

The usual way to connect them is through APIs, application programming interfaces: a documented way for one program to ask another for data, or send it some. Most modern platforms have one. Much of Sam's work is setting up the steps in between: read from one API, convert the data, and write it to another. That is the translation job from video 3.5, where tools like FME come in.

[SLIDE: Format is not meaning] `[CAM: off]`

But converting formats solves only half of the problem. Say the BMS calls our room "Lab 3". The BIM model calls it "C3.012". And the room booking system calls it "CHEM-2.12". Once everything is in JSON, the format matches.

But nothing tells the computer that those three names are the same room.

That is the difference between format and meaning. Tools like FME fix the format. Fixing the meaning needs a shared description of what things are, and that is what Module 5 is about. Open standards like IFC from buildingSMART help here too, and we will keep coming back to them.

`[CAM: full]`

If you remember one thing from this video: the technology to build a twin exists today. Making it work together is where the effort goes. So plan for it from the start.

---

## Video 3.7: Sam's Pilot [~2 min]

[SLIDE: Sam's pilot, assembled] `[CAM: off]`

Let's look at what Sam has put together. Calibrated sensors on the air handling unit and the six labs. A gateway on site, which also handles the fume cupboard alarms. Data in the cloud, with the BIM model and the maintenance log next to the live readings. A graph that knows what serves what. An anomaly model watching the fan. And a 3D view for Alex, with Lab 3 in orange when it is too warm.

None of it came from one vendor.

Every layer also has a name next to it: who looks after it, and where the data goes if the product changes.

[SLIDE: Three takeaways] `[CAM: corner]`

Three things from this week.

One: a twin is not a product, it is a stack. Sense, connect, store, model and analyse, see and act. Ask any vendor which layers they cover.

Two: everything rests on the data at the bottom. Live, static and event data, and readings you can trust. AI makes that more true, not less.

Three: the hard part is making it all work together. Formats can be translated, but meaning takes more. That comes in Module 5.

[SLIDE: Next: Module 4] `[CAM: corner]`

Next week, Robin, the energy planner at the city, emails the university with a request. Robin is working on the 2035 district heating plan, and wants the heat demand of each campus building, on the city's map. So the twin has to step outside the chemistry building. That is Module 4.

[SLIDE: Before you move on] `[CAM: corner]`

Before that: the readings, the practice quiz and the discussion. For the discussion, pick a building you know. What would you measure, who would use that data, and which layer would be hardest to get right? Then the graded quiz, with three attempts, as before.

[SLIDE: Module 3 outro] `[CAM: off]`

See you in Module 4.

---

## Recording notes

| Video | Section | Duration | Actual (read-aloud, 8 Dec) | Camera |
|-------|---------|----------|---------|--------|
| 3.1 | Who Builds It? | 2 min | 1:40 | Full camera to open and close, corner over Sam and the pitches |
| 3.2 | A Twin Is a Stack | 4 min | 2:55 | Corner; the five layers slide only; full camera for the vendor question |
| 3.3 | From Sensor to Twin | 5 min | 4:46 | Corner; three kinds of data and the reading's journey slide only; full camera for the last line |
| 3.4 | 🤖 Where AI Fits | 4.5 min | 4:42 | Corner; four jobs and the wrong normal slide only; full camera to close |
| 3.5 | Platforms by the Job They Do | 5 min | 4:23 | Corner over the mock platform; the stack slide only; full camera to close |
| 3.6 | Edge, Cloud, and Getting Systems to Talk | 5 min | 4:30 | Corner; edge, cloud and format vs meaning slide only; full camera to close |
| 3.7 | Sam's Pilot | 2 min | 2:17 | Assembled pilot slide only, then corner |
| | **Total** | **~27.5 min** | **25:13** | |

- **Pronunciation:** AHU-2 "A-H-U two" · BACnet "BACK-net" · MQTT "M-Q-T-T" · JSON "JAY-son" · DTDL "D-T-D-L" · IFC "I-F-C" · GIS "G-I-S" · QGIS "Q-G-I-S" · FME "F-M-E" · Azure "AZH-er" · buildingSMART "building smart" · C3.012 "C three, zero one two" · CHEM-2.12 "chem two, twelve".
- **Cast:** Alex (they/them) uses and owns the twin. Sam (they/them), digital twin developer on the university's digital team, is introduced here and builds the twin on a mock platform; Module 4 carries on with Sam on the same platform. Robin (they/them), energy planner at the city, is introduced in Module 1; their email opens Module 4, and 3.7 points to it.
- **Case details:** Lab 3 is "Lab 3" in the BMS, "C3.012" in the BIM and "CHEM-2.12" in room booking (the same names Modules 4 and 5 use). AHU-2, the air handling unit on the chemistry roof, serves Labs 1–6; it is spoken as "AHU-2" only once, in 3.3 (static data), and as "the air handling unit" everywhere else (the label stays on screen); fume cupboards only in Labs 2 and 5; Lab 3 at 27° (21° as designed); BMS sensors from 2015, never calibrated; the 2008 drawings (`drawings_2008.pdf`); BIM from the 2019 refit.
- **Callbacks kept for later modules:** "sensors on AHU-2 calibrated and live" and the fan's vibration trend (Module 7's replay); "the AI also needs to know what the fan serves" (Module 5); "who decides what it may do" and "keep the data yours" (Module 7).
- **Left to other modules:** sync rate and temporal resolution (Module 2); coordinate systems, CityGML and BIM–GIS (Module 4); pipeline quality checks, batch vs streaming and semantics (Module 5).
- **Cut from v1:** the ten-storey office building, the earthquake example, the four data-quality dimensions (now split between 3.3 and Module 5), the Module 4 ontology preview.
- **Animations** (resources/media/animations/): m03-meet-sam (3.1); m03-stack (3.2); m03-three-kinds-of-data, m03-one-reading, m03-drifting-sensor (3.3); m03-ai-jobs, m03-scan-vs-design, m03-wrong-normal (3.4); m03-platform-jobs (3.5, on the shared mock platform in _kit/platform.js, which Module 4 extends); m03-edge-or-cloud, m03-format-vs-meaning (3.6); m03-sams-pilot (3.7). The stack drawing is shared in m03-stack/layers.js.

---

*Script version: 2.2 · Last updated: 9 December 2026 (v2.1 + Nuri's read-aloud pass of 8 Dec)*
