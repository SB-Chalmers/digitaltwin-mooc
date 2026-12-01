# Module 1: Quizzes

Two quizzes, both written against the Module 1 learning outcomes and the v5.1 script. The graded quiz uses AEC scenarios rather than recall (see the assessment table in `SYLLABUS.md`).

| | Practice quiz | Graded quiz 1 |
|---|---|---|
| Questions | 5 multiple choice | 5 multiple choice, drawn from a pool of 11 |
| Counts towards the grade | No | Yes (part of the 40% for module quizzes) |
| Attempts | Unlimited | Up to 3 |
| Feedback | Explanation after each answer | Score after each attempt; explanations after the last attempt |

**How the graded pool works.** Each graded slot (G1 to G5) has two versions, a and b (G1 has a third, c, set on a construction site), that test the same outcome at the same level with a different scenario. Each attempt draws one version per slot, so a learner sees five questions and the attempts differ. Don't shuffle the answer options: the explanations refer to them by letter, and the correct letters are already balanced across the pool. When a question asks for the negative or the opposite (not, least, on site rather than in the cloud), that word is in bold so it can't be missed.

**Learning outcomes**
- MLO1.1: Explain why digital twins are relevant in AEC, and when they are not (supports LO1, LO4)
- MLO1.2: Define what constitutes a digital twin and its core components (supports LO1, LO2)
- MLO1.3: Classify a given AEC system as a digital model, shadow or twin by its data flows (supports LO2)

---

## Practice quiz (ungraded)

### P1. The three parts (MLO1.2 · Remember)

**Which three parts does every digital twin have?**

A) A 3D model, a sensor network and a live dashboard
B) Sensors, a cloud platform and a machine learning model
C) A physical entity, a virtual replica and an information mechanism
D) A BIM model, a maintenance schedule and a cost plan for the building's life

**Answer: C.** The physical entity is the real thing (for Alex, the chemistry building), the virtual replica is the digital side, and the information mechanism connects the two in both directions. 3D models, sensors and platforms can be part of a twin, but none of them is a part on its own.

### P2. Alex's dashboard (MLO1.3 · Apply)

**Temperature and airflow from the chemistry building show up on Alex's building management dashboard automatically. When a lab overheats, someone has to see it and turn the ventilation up. What is the dashboard?**

*Keep the options in this order.*

A) A digital model
B) A digital shadow
C) A digital twin
D) None of these

**Answer: B.** Data flows in automatically (physical to digital), but action only goes back through a person. That one-way automatic flow is a digital shadow.

### P3. "An appropriate rate of synchronization" (MLO1.2 · Understand)

**The ISO/IEC 30173 definition talks about "an appropriate rate of synchronization" rather than "real time". What does that mean in practice?**

A) Data must be updated at least once a second, which is what real time means
B) The twin only needs updating when the building is renovated
C) Synchronization is optional, as long as the model is accurate
D) How often data must flow depends on what the twin is used for

**Answer: D.** For Alex's ventilation, minutes matter. For checking the condition of a façade, once a month might be fine. The rate follows the use.

### P4. When a twin isn't worth it (MLO1.1 · Understand)

Which of these is **least** likely to need a digital twin?

A) A storage shed with no mechanical systems
B) A hospital's ventilation system
C) A university lab building with fume cupboards and high energy use
D) A road tunnel with ventilation and fire safety systems

**Answer: A.** With nothing to monitor or control, a BIM model (or a drawing) is plenty. The cost of sensors, data infrastructure and keeping a twin up to date would never pay off.

### P5. The handed-over BIM model (MLO1.3 · Apply)

**Alex has an accurate BIM model of a new building. When a lab is refitted, someone has to update the model by hand. What is it?**

A) A digital model
B) A digital shadow
C) A digital twin
D) A digital twin, because it's accurate

**Answer: A.** Nothing flows automatically in either direction, so it's a digital model. That doesn't make it less useful, it's just not a twin.

---

## Graded quiz 1 (pool of 11, five drawn per attempt)

### G1a. Bridge monitoring (MLO1.3 · Apply)

**Strain gauges on a road bridge send readings every ten minutes to a dashboard. When the readings look unusual, the engineers decide whether to send out an inspection team. What is this system?**

A) A digital twin, because the engineers act on what the readings show them
B) A digital model, because nothing is sent back to the bridge
C) It can't be classified without a 3D model of the bridge
D) A digital shadow: data flows in automatically, people decide and act

**Answer: D.** Data flows automatically from the bridge to the digital side, but nothing flows back automatically: people decide and act. It isn't a model (B), because the inflow is automatic, and the classification depends on data flow, not geometry (C).

### G1b. The stormwater tunnel (MLO1.3 · Apply)

**Water levels in a stormwater tunnel are sent every five minutes to the city's control room. When levels rise, an operator decides whether to open the overflow gates. What is this system?**

A) A digital shadow: data flows in automatically, people decide and act
B) A digital twin, because the operator can open the gates remotely from the control room
C) A digital model, because a person makes the decision
D) It can't be classified until we know the update rate

**Answer: A.** The levels flow in automatically; the gates only move when a person decides. Being able to act remotely (B) doesn't close the loop if a person still makes every decision, and the update rate (D) doesn't change the direction of the flows.

### G1c. The site progress dashboard (MLO1.3 · Apply)

**A robot scans a building site every week and uploads the scan automatically. Software compares each scan with the design BIM and flags problems, such as a duct hung 120 mm too low. The site manager decides what gets fixed before the ceiling is closed. What is this system?**

A) A digital twin, because the scan is compared with the design automatically
B) A digital shadow: scans flow in automatically, people decide on fixes
C) A digital model, because the BIM is the design and not the building
D) It can't be classified, because the building isn't finished yet

**Answer: B.** The site's state flows in automatically every week, but nothing flows back: the site manager decides and people do the work. The automatic comparison (A) happens on the digital side, so it isn't a flow back. The scan is real data from the site, so it isn't just a model (C). And a building under construction can be twinned like any other physical asset (D). This is a *construction twin* in the making (Module 2).

### G2a. The office building (MLO1.3 · Apply)

**In an office building, occupancy sensors feed a platform that predicts how many people will be in each zone. Within limits set by the facility team, the platform sends new ventilation setpoints straight to the building automation system. What is this system?**

A) A digital shadow, because people set the limits
B) A digital model, because it uses predictions rather than measurements
C) A digital twin: data flows both ways automatically, within set limits
D) A digital shadow, because occupancy is estimated, not measured

**Answer: C.** Data flows automatically both ways: from the sensors into the platform, and from the platform back to the building as setpoints. People setting the safeguards (A) doesn't change that, and predictions built on live measurements (B, D) are still part of the loop.

### G2b. The green roof (MLO1.3 · Apply)

**Soil moisture sensors on a campus green roof send readings every 15 minutes. When the readings and the weather forecast show the roof drying out, the system opens the irrigation valves itself. The grounds team gets a weekly report. What is this system?**

A) A digital model, because the grounds team only reads a weekly report
B) A digital twin: readings flow in and valve commands flow back
C) A digital shadow, because people still read the reports
D) Not a digital twin, because a green roof isn't a building

**Answer: B.** The loop closes without a person: sensors in, valve commands out. The weekly report (A, C) is extra, not the loop, and a twin can be of any physical asset (D).

### G3a. Testing a claim (MLO1.2 · Apply)

**A contractor shows you a very detailed 3D model of a new hospital and calls it a digital twin. Which question best tests that claim?**

A) How detailed is the geometry, and to what level of detail was it modelled?
B) Does data flow automatically between hospital and model, and which way?
C) Which software was it made in, and is the format open?
D) How many people can view it at the same time?

**Answer: B.** "Where's the data flow?" is what separates a model, a shadow and a twin. Detail, software and access say nothing about the connection.

### G3b. The vendor demo (MLO1.2 · Apply)

**A vendor demo shows a campus "digital twin" with live temperatures on a 3D model. Which follow-up question best tells you whether it's a shadow or a twin?**

A) Are the temperatures shown in real time?
B) How many sensors are connected?
C) Can anything it works out go back to the buildings automatically?
D) Was the 3D model built from the as-built BIM, or from a new laser scan?

**Answer: C.** Live temperatures already show the inflow. What separates a shadow from a twin is the flow back to the building. More sensors (B) or faster updates (A) only make a better shadow.

### G4a. Where a twin pays off (MLO1.1 · Evaluate)

**Your organisation can fund one digital twin. Which project makes the strongest case?**

A) A new office block whose BMS already alarms when a zone overheats, and nobody is asking for more
B) A well-documented 1990s school with stable energy use and a yearly maintenance contract
C) A lab building where the facility team will use live data to cut ventilation energy safely
D) A landmark city hall whose detailed 3D model would impress visitors

**Answer: C.** It has systems worth monitoring and controlling, a clear benefit and someone who will use it. In A, a simpler solution (the BMS alarm) already does the job. In B, there's no decision a twin would improve. In D, the value is in the geometry, and a twin isn't needed for that.

### G4b. When simpler is enough (MLO1.1 · Evaluate)

Alex is thinking about a twin for each of these. Which one does **not** need a twin?

A) The chemistry building's ventilation, which uses about three times the campus median energy
B) The campus heating plant, whose schedule affects all twenty buildings
C) The lecture halls, which overheat whenever they're fully booked
D) The library lighting, which runs on timers and motion sensors and gets no complaints

**Answer: D.** The library lighting already works with simple controls and there's no problem to solve, so a twin would cost more than it could return. The other three have a real problem, high costs or decisions that a twin could improve.

### G5a. From shadow to twin (MLO1.2, MLO1.3 · Understand)

**Alex's building management dashboard is a digital shadow. What does it mainly take to turn it into a digital twin?**

A) A safe link into the controls, plus analytics to decide what to send
B) More detailed 3D geometry of the building, down to every duct and damper
C) Sensors in more rooms, read more often, with a faster network
D) A new, up-to-date BIM model

**Answer: A.** Going from a model to a shadow means sensors and data pipelines. Going from a shadow to a twin means closing the loop: analytics, simulation and a safe link into the control systems. That's the bigger step.

### G5b. The air-quality dashboard (MLO1.2, MLO1.3 · Understand)

**A city's air-quality dashboard shows live readings from 40 street sensors, so it's a digital shadow. The city wants a twin. Which addition would make it one?**

A) Sensors on every street corner, reporting every minute instead of every hour
B) A detailed 3D model of the whole city
C) Publishing the readings as open data so anyone can build an app on them
D) Traffic signals that retime themselves when pollution is forecast to peak

**Answer: D.** Only D closes the loop: the digital side acts back on the physical city without waiting for a person. More sensors (A), geometry (B) or open data (C) improve the shadow but don't add a way back.

---

*Quiz bank version 4 · 1 November 2026 · graded pool of eleven (G1c added for AEC breadth); correct letters A2 B3 C3 D3, never the longest option*
