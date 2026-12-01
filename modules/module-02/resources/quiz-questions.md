# Module 2: Quizzes

Two quizzes, both written against the Module 2 learning outcomes and the v2.2 script. The graded quiz uses AEC scenarios rather than recall (see the assessment table in `SYLLABUS.md`).

| | Practice quiz | Graded quiz 2 |
|---|---|---|
| Questions | 5 multiple choice | 5 multiple choice, drawn from a pool of 11 |
| Counts towards the grade | No | Yes (part of the 40% for module quizzes) |
| Attempts | Unlimited | Up to 3 |
| Feedback | Explanation after each answer | Score after each attempt; explanations after the last attempt |

**How the graded pool works.** Each graded slot (G1 to G5) has two versions, a and b (G5 has a third, c), that test the same outcome at the same level with a different scenario. Each attempt draws one version per slot, so a learner sees five questions and the attempts differ. Don't shuffle the answer options: the explanations refer to them by letter, and the correct letters are already balanced across the pool. When a question asks for the negative or the opposite (not, least, on site rather than in the cloud), that word is in bold so it can't be missed.

**Learning outcomes**
- MLO2.1: Use key digital twin terminology to characterise a system: sync, resolution, maturity, scale, federation (supports LO2)
- MLO2.2: Apply standards-based criteria (ISO/IEC 30173, DIN SPEC 91607) to evaluate digital twin implementations (supports LO3)
- MLO2.3: Describe the digital twin lifecycle phases and who keeps the twin alive at each handover (supports LO1, LO8)

---

## Practice quiz (ungraded)

### P1. The CSV import (MLO2.1 · Apply)

**Every Monday, Alex's team gets the chemistry building's meter readings as a CSV file by email and imports it into their energy model. What is the energy model?**

A) A digital shadow, because measured data only flows from the building to the model
B) A digital twin, because it uses real measured data
C) An aggregate twin of the building's meters
D) A digital model, because a person moves the data in and nothing goes back

**Answer: D.** What matters is who moves the data, not whether it's real. Here a person moves it in, and nothing goes back automatically, so it's a digital model.

### P2. How often? (MLO2.1 · Apply)

**A fume cupboard sash left open drops the airflow in Lab 2 within seconds. A crack in the south façade grows a fraction of a millimetre over two years. Which sync rates make sense?**

A) Every few seconds for the airflow, about monthly for the crack
B) Every second for both, to be safe, since storage and sensors are cheap
C) Hourly for both
D) Monthly for the airflow, every second for the crack

**Answer: A.** Sync faster than the change that matters, and no faster. An hourly sync would miss the airflow drop; syncing the crack every second costs a lot and shows the same picture.

### P3. The maturity ladder (MLO2.1 · Remember)

**On the six-level maturity ladder (Klar et al.), at which level does a system first count as a digital twin in the sense of this course?**

*Keep the options in this order.*

A) Level 1, replication
B) Level 3, synchronisation
C) Level 4, interaction
D) Level 6, interoperability

**Answer: C.** Levels 1 to 3 have no automatic flow back to the physical asset, so they're models and shadows. At level 4 the digital side starts sending commands or schedules back. That's the starting line, not the finish.

### P4. The standards (MLO2.2 · Remember)

**Which statement about ISO/IEC 30173 and DIN SPEC 91607 is correct?**

A) Both contain the same five-point pass/fail checklist for digital twins
B) Both apply only to manufacturing
C) DIN SPEC 91607 replaces ISO/IEC 30173 in Europe
D) ISO/IEC 30173 defines terms; DIN SPEC 91607 covers urban twins

**Answer: D.** ISO/IEC 30173 gives the general definition and vocabulary; DIN SPEC 91607 describes urban digital twins for cities and municipalities. Neither gives a simple pass or fail test. The five checks used in this course are a synthesis of what they agree on.

### P5. Lifecycle phases (MLO2.3 · Understand)

**In 2035 the chemistry building's labs are refitted, but nobody updates the twin. Which lifecycle phase has gone wrong?**

*Keep the options in this order.*

A) Creation
B) Operation
C) Evolution
D) Retirement

**Answer: C.** Evolution is keeping the twin in step as the building changes. Without an update rule ("a refit isn't finished until the twin is updated"), the twin drifts away from the building and people stop trusting it. (For the 2035 refit itself, the twin also has design and construction phases; see video 2.6.)

---

## Graded quiz 2 (pool of 11, five drawn per attempt)

### G1a. The model in the lobby (MLO2.2 · Apply)

**A campus shows a photoreal 3D model of all its buildings on a screen in the lobby, with no live data and no connection to the building systems, and calls it the "campus digital twin". Which two of the five checks does it most clearly fail?**

A) Two-way flow and clear purpose
B) Virtual representation and clear purpose
C) Virtual representation and whole lifecycle
D) It passes all five

**Answer: A.** It has a fine virtual representation, but nothing flows either way, and it isn't built for any decision someone actually makes. Asking "does it act back, and which decision is it for?" sorts most claims.

### G1b. The school handover (MLO2.2 · Apply)

**A contractor hands over a "twin" of a new school. It has live CO₂ readings from every classroom, ventilation that adjusts itself, a sync every minute and a clear purpose: healthy air at the lowest energy. Nobody is named to look after it when the two-year warranty ends. Which check does it fail?**

*Keep the options in this order.*

A) Virtual representation
B) Two-way flow
C) Sync at the right rate
D) Whole lifecycle

**Answer: D.** It passes the first four checks and is a real twin today. Nobody has thought past the warranty, so after year two it will drift, and the whole-lifecycle check exists to catch exactly that.

### G2a. The ventilation twin (MLO2.1, MLO2.2 · Analyse)

**A system senses Labs 1–6, sets AHU-2's airflow automatically to keep them at 21 °C, syncs every few seconds, has a named owner and update rule, and exists to keep the labs safe and efficient. Alex can override it at any time. What is it?**

A) A digital shadow, because a person can override it at any time
B) A digital model, because it covers only one system
C) A digital twin: the override is a safeguard, not the loop
D) Not a twin, because it isn't a whole-building model

**Answer: C.** Data flows both ways automatically. A manual override is a safeguard, not the loop, so it doesn't turn a twin into a shadow, and a twin can legitimately cover one system.

### G2b. Just the fume cupboards (MLO2.1, MLO2.2 · Analyse)

**Sam's twin covers only the fume cupboard extract in the chemistry building. It senses the sash positions, adjusts the extract fans every few seconds, has a named owner and keeps airflow safe at the lowest energy. Alex says it isn't a real twin, because it doesn't cover the whole building. Who is right?**

A) Alex: a twin must cover the whole building
B) Sam: one system can be a twin if it passes the five checks
C) Alex: without a 3D model of the whole building it is only a shadow
D) Neither: it's an aggregate twin

**Answer: B.** Scale is a choice, not a test. A component or system twin is still a twin if data flows both ways at the right rate for a clear purpose. An aggregate (D) combines several instance twins, which this isn't.

### G3a. Choosing the scale (MLO2.1 · Apply)

**Alex wants to know which of the twenty campus buildings wastes the most energy. Which twin answers that best?**

A) An aggregate of the building twins, with energy meters every 15 minutes
B) An asset twin of the chemistry building, with temperatures every minute
C) A component twin of AHU-2's fan, with vibration a thousand times a second
D) An urban twin of the city's district heating network

**Answer: A.** Start from the question, then pick the scale. Comparing buildings needs all twenty side by side, at a resolution like 15-minute meter data, not fine detail on one building or one fan.

### G3b. The fan bearing (MLO2.1 · Apply)

**Alex's team suspects AHU-2's fan bearing is wearing out. Which twin answers that best?**

A) An aggregate of the twenty building twins, with energy meters every 15 minutes
B) An asset twin of the chemistry building, with temperatures every minute from every room
C) A component twin of the fan, with vibration measured a thousand times a second
D) An urban twin of the district, updated daily

**Answer: C.** A wearing bearing shows up in fast vibration data on one component. Building or campus scales are too coarse, and their resolution too low, to see it.

### G4a. The federated morning (MLO2.1 · Analyse)

**The university timetable, Alex's campus twin, the city's district heating grid and the bus operator each run their own twin. They agree to share an exam's start time and student numbers. The campus pre-heats, the grid starts a plant early and extra buses run. What is this, and how should you judge it?**

A) An integrated twin, judged by whether all four share one database and one owner
B) An aggregate twin, because it combines several twins
C) Not a twin, because nobody owns all four systems
D) A federation: each keeps its owner; judge the loop across all four

**Answer: D.** Federation leaves each twin with its owner but agrees on what to share. On its own the campus twin could only warn; together the loop closes. An aggregate (B) compares twins of the same kind; it doesn't share decisions between owners.

### G4b. The renamed room (MLO2.1 · Analyse)

**The timetable calls a room "CH-LAB3" and the campus twin calls it "Lab 3". A translator maps the two names. When the room is renamed, the link breaks. What would stop that happening?**

A) One shared vocabulary in which the room has a stable id
B) A faster translator that re-checks the names every minute
C) Merging the two systems into one database owned by the campus
D) Asking the timetable team never to rename rooms

**Answer: A.** A translator between two names is an interconnected set-up: quick, but fragile. An integrated set-up shares one meaning, a common data model or ontology, so a rename doesn't break anything. Merging systems (C) takes away the timetable's owner, which federation avoids.

### G5a. The sale (MLO2.3 · Apply)

**In 2060 the university sells the chemistry building. The contract transfers the building but says nothing about its twin, and the twin is never updated after 2059. What should have been done at that handover?**

A) Delete the twin, since the building has a new owner
B) Name who owns, updates and may act on the twin, in the contract
C) Nothing: twins should be retired when a building changes hands
D) Export the 3D geometry and hand it over to the new owner with the keys

**Answer: B.** At every handover, name who owns the twin, who updates it and who may act on it. Otherwise the twin is orphaned while the building carries on.

### G5b. The new lecture hall (MLO2.3 · Apply)

**A new lecture hall is handed over with a working twin. Six months later the sensor list no longer matches what's installed, and nobody knows whose job it is to fix it. What was missing at the handover?**

A) A more detailed as-built BIM model with every sensor drawn in
B) A longer warranty on the sensors
C) Who owns the twin, who updates it and who may act on it
D) A faster sync rate

**Answer: C.** The twin was created but nobody was named to keep it in step. The handover rule (owner, updater, who may act) is what carries a twin from creation into operation and evolution.

### G5c. The refit wing (MLO2.3 · Apply)

**In 2033 the design team wants to size the chemistry building's new wing from the building's measured peak loads. In 2035 the contractor wants to catch ducts installed in the wrong place before the ceilings close. Which phases of the twin serve these two needs?**

A) Both are the operations twin, because the data comes from the existing building
B) The design twin, then the construction twin
C) The construction twin, then the operations twin; designers only need drawings
D) Neither: a twin only starts once the building has been handed over

**Answer: B.** The design twin checks the design against measured data, and the construction twin compares the site with the design BIM each week (scan-vs-BIM). It's one twin at different phases. It can start before the building, or the wing, exists (D), and designers gain from measured loads rather than rules of thumb (C).

---

*Quiz bank version 3.1 · 31 October 2026 · graded pool of eleven (G5 has a third version, added for the AEC design and construction beat on 1 November 2026); answer letters balanced (see the quiz review)*
