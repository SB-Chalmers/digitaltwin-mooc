# Module 3: Quizzes

Two quizzes, both written against the Module 3 learning outcomes and the v2.0 script. The graded quiz uses AEC scenarios rather than recall (see the assessment table in `SYLLABUS.md`).

| | Practice quiz | Graded quiz 3 |
|---|---|---|
| Questions | 5 multiple choice | 5 multiple choice, drawn from a pool of 10 |
| Counts towards the grade | No | Yes (part of the 40% for module quizzes) |
| Attempts | Unlimited | Up to 3 |
| Feedback | Explanation after each answer | Score after each attempt; explanations after the last attempt |

**How the graded pool works.** Each graded slot (G1 to G5) has two versions, a and b, that test the same outcome at the same level with a different scenario. Each attempt draws one version per slot, so a learner sees five questions and the attempts differ. Don't shuffle the answer options: the explanations refer to them by letter, and the correct letters are already balanced across the pool. When a question asks for the negative or the opposite (not, least, on site rather than in the cloud), that word is in bold so it can't be missed.

**Learning outcomes**
- MLO3.1: Identify core enabling technologies for digital twins (supports LO5)
- MLO3.2: Explain data management and IoT integration requirements (supports LO5, LO6)
- MLO3.3: Compare digital twin platform capabilities (supports LO5)
- 🤖 MLO3.4: Explain where AI and machine learning fit in a digital twin architecture and what data they depend on (supports LO9)

---

## Practice quiz (ungraded)

### P1. The stack (MLO3.1 · Understand)

**A vendor says their 3D viewer "is your digital twin". Which layer of the stack does a viewer cover?**

*Keep the options in this order.*

A) Sense
B) Connect
C) Store
D) See and act

**Answer: D.** A viewer shows the data to people, the top layer. It doesn't measure the building, move the data or store it. That's why the first question for any vendor is "which layers do you cover?"

### P2. Three kinds of data (MLO3.2 · Understand)

**Which of these is event data about the chemistry building?**

A) AHU-2's fan was serviced eighteen months ago
B) Lab 3 is at 27 °C right now
C) Lab 3 is on the second floor and served by AHU-2
D) The BIM model from the 2019 refit

**Answer: A.** Event data records what has happened to the building, like maintenance and incidents. B is live data (what it's doing now); C and D are static data (what it is).

### P3. The gateway (MLO3.2 · Understand)

**Why does Sam put an edge gateway in the chemistry building?**

A) To replace the building management system with a modern cloud-based one
B) To store all the building's data permanently
C) To read the BMS on site and pass the data on in a cloud-friendly format
D) To render the 3D view for Alex

**Answer: C.** The BMS speaks a building protocol (usually BACnet) and was never meant to talk to the cloud. The gateway bridges the two, and it's also where urgent logic can run on site.

### P4. AI's place (MLO3.4 · Understand)

**On the five-layer stack, where do anomaly detection and forecasting mostly sit?**

*Keep the options in this order.*

A) Sense
B) Connect
C) Model and analyse
D) See and act

**Answer: C.** AI is another way of turning data into understanding, next to simulation and rules. It sits on top of the data, not instead of it.

### P5. Platforms by job (MLO3.3 · Understand)

**Sam needs to ask "which rooms served by AHU-2 are above 24 °C right now?". Which kind of platform is built for that?**

A) A game engine that renders the building and its rooms in real time
B) A twin graph of things, their relationships and live readings
C) A data translation tool
D) A spreadsheet export from the BMS

**Answer: B.** The question follows relationships (AHU-2 serves which rooms) and then checks live values. That's what a twin graph, such as Azure Digital Twins, is for.

---

## Graded quiz 3 (pool of 10, five drawn per attempt)

### G1a. Two hundred schedules (MLO3.4 · Apply)

**Alex wants to compare 200 night-ventilation schedules for Lab 3 before Monday. One airflow simulation takes about four hours. Which AI component fits, and what does it depend on?**

A) A language model that reads all the schedules and picks the best one
B) A surrogate model, trained on a few hundred airflow simulation runs
C) An anomaly detector trained on last year's temperatures
D) Computer vision on a scan of the plant room

**Answer: B.** A surrogate model learns from a few hundred runs of the slow simulation and then gives a good-enough answer in seconds. It depends on those runs: it's only reliable inside the range of conditions it was trained on.

### G1b. The plant room drawings (MLO3.4 · Apply)

**`drawings_2008.pdf` no longer matches the chemistry building's plant room after years of changes. Sam needs an up-to-date model of the ducts, pipes and equipment quickly. Which AI use fits?**

A) A forecasting model trained on ten years of the plant room's BMS history
B) A surrogate model of the room's airflow
C) An anomaly detector on the fan's vibration
D) Computer vision that finds ducts and pipes in a laser or phone scan

**Answer: D.** Computer vision on a point cloud is a quick way to an up-to-date model where the drawings are wrong. It depends on a good scan; the other three need a model of the room to exist already.

### G2a. The quiet failure (MLO3.2, MLO3.4 · Analyse)

**An anomaly model is trained on two years of temperature data from sensors that were last calibrated in 2015 and have drifted by about 1.5 °C. A real fault then develops. What's the most likely result?**

A) The model may miss it: it learned "normal" from readings that were already wrong
B) The model flags it early, because AI learns to correct for sensor drift automatically
C) The model raises many false alarms, but still catches the fault
D) Nothing changes, as long as the model was trained on enough data

**Answer: A.** The model can't tell drifted data from true data. It learns the wrong normal, so a real departure can still look normal, and more of the same data (D) doesn't help. Calibrating the sensors that matter comes before training anything.

### G2b. After the refit (MLO3.2, MLO3.4 · Analyse)

**A forecasting model for the chemistry building's heat demand was trained on data from before the 2035 lab refit. The refit adds new fume cupboards and heat recovery. What should Sam expect?**

A) The forecasts stay good, because the model has years of data to draw on
B) The model adapts to the new building by itself within a day
C) The forecasts drift: the building no longer matches the training data
D) Nothing, because forecasts aren't used to control anything

**Answer: C.** A model only knows the building it learned from. After a refit, Sam needs new data and retraining, which is the same "keep the twin in step" rule as Module 2's evolution phase.

### G3a. Edge or cloud? (MLO3.1, MLO3.2 · Apply)

Which task should run **on site** (at the edge), not in the cloud?

A) Comparing energy use per square metre across twenty buildings
B) Training a forecasting model on last year's data
C) Giving the estates director a portfolio dashboard for all twenty buildings
D) Boosting extract within seconds when a fume cupboard loses airflow

**Answer: D.** It's urgent and must keep working if the network fails, so it runs on site. The others are big, slow or shared, which is what the cloud is good at.

### G3b. The weekly site scan (MLO3.1, MLO3.2 · Apply)

During the 2035 refit, the contractor scans the building site every week, and each scan is tens of gigabytes. Which of these tasks should run **in the cloud**, not on site?

A) Keeping Lab 5's extract running if the network goes down
B) Comparing each week's scan with the design BIM
C) Closing a fire damper within a second when smoke is detected in the corridor
D) Reading the BACnet points from the BMS

**Answer: B.** It's big, nobody needs the answer in a second, and the design team, the contractor and Sam all need to see it, which is what the cloud is good at. That's the construction twin from Module 2. A and C are urgent and must survive a network failure; D is the gateway's job on site.

### G4a. Choosing a platform (MLO3.3 · Evaluate)

**Sam is comparing two platforms for the pilot. Both look good in the demo. Which question best protects the university over the life of the building?**

A) Can we get all our data back out in open formats if we switch?
B) Which one has the most realistic 3D view for the estates director?
C) Which one offers the most built-in AI features?
D) Which one is cheapest for the first year?

**Answer: A.** The building will outlast the platform. Choosing by job and layer, fitting what's already there, and keeping the data yours matter more than looks, features or the first year's price.

### G4b. Two jobs (MLO3.3 · Evaluate)

**Sam needs to ask which rooms served by AHU-2 are above 24 °C right now, and to show the campus among the city's buildings on a map. Which choice fits, by job?**

A) One game engine for both jobs
B) A spreadsheet export from the BMS plus a 3D viewer for the campus map
C) A twin graph for relationships and live values, a GIS for the map
D) A data translation tool for both jobs

**Answer: C.** Choose platforms by the job they do. A twin graph follows relationships and live readings; a GIS handles maps and coordinates. A translation tool (D) moves data between formats, and a game engine (A) is for real-time 3D views.

### G5a. Format and meaning (MLO3.2, MLO3.3 · Analyse)

**Sam uses a data translation tool to bring the BIM, the BMS and the room booking system into JSON. The BMS calls a room "Lab 3", the BIM "C3.012" and room booking "CHEM-2.12". What has the tool solved?**

*Keep the options in this order.*

A) Both format and meaning: the systems now fully understand each other
B) Neither: the files must first be converted to IFC
C) The meaning, but not the format
D) The format, but not the meaning: nothing yet says the three names are one room

**Answer: D.** Translation tools fix the format. Agreeing what things are, so that "Lab 3", "C3.012" and "CHEM-2.12" are known to be one room, needs a shared description of the building. That's an ontology, in Module 5.

### G5b. The supply air temperature (MLO3.2, MLO3.3 · Analyse)

**After translation, the BMS sends `Lab 3 SAT 18.2` and the BIM has a space `C3.012` with a supply air terminal, both in the same JSON format. Sam's dashboard still can't show the supply air temperature on the BIM room. What's missing?**

A) A faster network link to the BMS
B) Something saying "Lab 3" is C3.012 and "SAT" is supply air temperature
C) A newer version of the BIM model
D) Converting the JSON files to CSV so the dashboard can read both sources

**Answer: B.** The format is already shared; the meaning isn't. Until something says which room and which quantity each name refers to, the two systems can't be joined. That's the job of the ontology in Module 5.

---

*Quiz bank version 3 · 31 October 2026 · graded pool of ten; answer letters balanced (see the quiz review)*
