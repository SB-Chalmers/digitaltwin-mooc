# Module 5: Quizzes

Two quizzes, both written against the Module 5 learning outcomes and the v2.0 script. The graded quiz uses AEC scenarios rather than recall (see the assessment table in `SYLLABUS.md`).

| | Practice quiz | Graded quiz 5 |
|---|---|---|
| Questions | 5 multiple choice | 5 multiple choice, drawn from a pool of 11 |
| Counts towards the grade | No | Yes (part of the 40% for module quizzes) |
| Attempts | Unlimited | Up to 3 |
| Feedback | Explanation after each answer | Score after each attempt; explanations after the last attempt |

**How the graded pool works.** Each graded slot (G1 to G5) has two versions, a and b (G2 also has a third, c, set on a construction site), that test the same outcome at the same level with a different scenario. Each attempt draws one version per slot, so a learner sees five questions and the attempts differ. Don't shuffle the answer options: the explanations refer to them by letter, and the correct letters are already balanced across the pool. When a question asks for the negative or the opposite (not, least, on site rather than in the cloud), that word is in bold so it can't be missed.

**Learning outcomes**
- MLO5.1: Explain what makes ontology-driven digital twins different (supports LO7)
- MLO5.2: Design an ontology shaped around processes and existing data (supports LO7)
- MLO5.3: Apply data integration principles to digital twin workflows (supports LO5, LO6)
- 🤖 MLO5.4: Assess how AI tools can help draft, map and query an ontology, and how their output must be validated (supports LO7, LO9)

---

## Practice quiz (ungraded)

### P1. Four names, one room (MLO5.1 · Understand)

**The BMS calls a room "Lab 3", the BIM "C3.012" and the booking system "CHEM-2.12", and a complaint in the campus app calls it "the lab next to the stairs". What does an ontology-driven twin do about it?**

A) Renames the room in every system to the same name
B) Writes an adapter between each pair of systems that use different names
C) Gives the room one identity and maps each name to it once
D) Keeps only the BIM name and ignores the others

**Answer: C.** Each system keeps its own name; the ontology gives the room one identity and each system is mapped to it once. Renaming everything (A) rarely works across vendors, and pairwise adapters (B) grow with the square of the number of systems.

### P2. What's in an ontology (MLO5.1 · Remember)

**Which three things make up an ontology?**

A) Classes, properties and rules
B) Tables, columns and keys
C) Sensors, gateways and dashboards
D) Geometry, materials and costs

**Answer: A.** Classes are the kinds of things, properties link them, and rules say what must hold. Tables and columns (B) are how one database stores data, not a shared vocabulary.

### P3. Where to start (MLO5.2 · Understand)

**You're designing an ontology for a new twin. What is the best first step?**

A) Turn each table in the existing BMS export into a class in the ontology
B) List every asset in the building
C) Choose a graph database
D) Pick one process and write the questions the twin must answer

**Answer: D.** Start from the process and its competency questions; the classes come from the questions. Copying tables (A) mirrors one vendor's database, and an asset list (B) has no purpose.

### P4. Dead or empty? (MLO5.3 · Understand)

**A dashboard shows zero people in Lab 4 all week. It turns out the occupancy sensor stopped sending data on Monday. Which check should have caught it?**

A) Consistency
B) Completeness
C) Provenance
D) Timeliness

**Answer: B.** Completeness asks whether everything that should be reporting actually is. A silent sensor read as zero looks like a normal value, which is why "no data" and "zero" need to be told apart.

### P5. Grounding (MLO5.4 · Understand)

**Why does a campus AI assistant give better answers when it's grounded in the twin's knowledge graph?**

A) It answers from facts it can look up and cite
B) The graph makes the AI model larger
C) The graph replaces the AI model
D) It stops the assistant from answering questions about rooms it doesn't know

**Answer: A.** Grounded, the model follows the links in the graph and can show where each fact came from. On its own, it produces fluent answers it can't check.

---

## Graded quiz 5 (pool of 11, five drawn per attempt)

### G1a. A new analytics tool (MLO5.1 · Apply)

**A campus has six systems connected pair by pair with adapters. A new analytics tool must talk to all of them. How many new connections are needed, compared with an ontology-mediated setup?**

A) 1 adapter versus 6 mappings
B) 15 adapters versus 6 mappings
C) The same number either way
D) 6 adapters versus 1 mapping

**Answer: D.** Pairwise, the new tool needs an adapter to each of the six existing systems. With a shared ontology, it needs one mapping to the ontology.

### G1b. Five systems (MLO5.1 · Apply)

**A campus has five systems that must all exchange data with each other. How many adapters are needed if each pair is connected directly, and how many mappings with a shared ontology?**

A) 10 adapters versus 5 mappings
B) 5 adapters versus 10 mappings
C) 25 adapters versus 1 mapping
D) 5 adapters versus 5 mappings

**Answer: A.** Five systems make ten pairs, so ten adapters. With a shared ontology, each system is mapped once: five mappings. Adapters grow with the square of the number of systems; mappings grow with the number.

### G2a. Twin the process (MLO5.2 · Analyse)

**Every asset serving a lecture room reports OK, yet students complain every week that it's too hot during full lectures. What would a process-first ontology add that an asset list lacks?**

A) More detailed geometry of the room
B) A separate class for each sensor brand
C) A comfort process linking the room, its bookings and air supply, with a measure
D) A complaint class with a free-text field, linked to the building, the floor and the date

**Answer: C.** The problem is in the process, not any single asset. Modelling the process, with its measure and what it involves, makes the failure visible and queryable. Complaints linked only to the building (D) can't be connected to the room or its bookings.

### G2b. The cost of comfort (MLO5.2 · Analyse)

Alex asks: what does comfort cost per square metre in the chemistry building, compared with the library? A list of assets and their energy meters **can't** answer this. Why not?

A) The meters measure energy, not cost, so they need a price feed before they can answer
B) Comfort is a service: it must be modelled, linking rooms, use, energy and conditions
C) The library and the chemistry building use different BMS vendors
D) It needs a 3D model of both buildings

**Answer: B.** No single system knows what "comfort" is. Modelling it as a service that links spaces, use, energy and conditions lets the twin answer the question. A price feed (A) still leaves nothing that says which energy delivered comfort to which rooms.

### G2c. Before the ceiling closes (MLO5.2 · Analyse)

**During the 2035 refit, the contractor must check every new duct and fume cupboard exhaust before the ceilings close, and the twin should show what's still open. Which is the best starting point for its ontology?**

A) One class per drawing sheet, so every inspection, photo and comment can point to a sheet
B) An inspection process with a measure (open defects when a ceiling closes), linked to ducts, spaces and defects
C) The contractor's spreadsheet columns, each turned into a class with the same name
D) A list of every duct and exhaust in the new wing, with its size, supplier, location, installation date and inspector

**Answer: B.** The thing that can fail is a process, closing ceilings with defects still open, so the process and its measure come first, with only the classes it needs. A duct list (D) and spreadsheet columns (C) describe things or one tool's storage, not what the twin is for. Modelled this way, the checked ducts hand over to the operations twin as a verified as-built.

### G3a. Reading an ERD (MLO5.2 · Apply)

**In an ERD, a line from Booking to Room is marked "many to one". What does it say?**

A) A room can have only one booking
B) Many bookings per room; each booking is for exactly one room
C) A booking can be for many rooms, and each room can have only one
D) Bookings and rooms are the same class

**Answer: B.** Cardinality reads at both ends: many bookings per room, exactly one room per booking.

### G3b. Serving rooms (MLO5.2 · Apply)

**In Sam's ERD, a line from Air handling unit to Room labelled "serves" is marked "one to many". What does it say?**

A) Each room is served by many air handling units at the same time
B) An air handling unit serves exactly one room
C) Rooms and air handling units are the same class
D) One unit can serve many rooms; each room is served by one

**Answer: D.** Read both ends: one unit, many rooms. That's AHU-2 serving Labs 1–6.

### G4a. A complaint on its way in (MLO5.3 · Apply)

**A complaint arrives from the campus app: "the lab next to the stairs on floor two is too hot", with the sender's name and a local time. Which transformation fits the module's approach?**

A) Map it to Room C3.012, convert the time to UTC, drop the name
B) Store the message as it is, including the name, so that nothing is lost
C) Discard it, because free text can't be mapped
D) Store it only in the campus app

**Answer: A.** The mapping turns source data into ontology terms (a Complaint about Room C3.012 at a UTC time) and keeps only what the process needs. Storing the name (B) adds personal data the twin doesn't need.

### G4b. A reading on its way in (MLO5.3 · Apply)

**The BMS sends "Lab 3, 80.8 °F". The twin's ontology records temperatures in degrees Celsius on rooms. What should the mapping do?**

A) Store 80.8 as it is, since the number is correct
B) Discard readings that aren't in °C
C) Convert it to 27.1 °C and record it as an observation of Room C3.012
D) Ask the BMS vendor to switch the units to Celsius in every building on campus

**Answer: C.** The mapping turns each source's names and units into the ontology's terms, once, on the way in. Stored as it is (A), 80.8 would look like an impossible temperature next to the Celsius readings.

### G5a. AI-drafted ontology (MLO5.4 · Evaluate)

**An AI assistant drafts an ontology from complaint tickets. It includes "Draught" as a type of Room and the relation Room isAbout Complaint. What should the team do?**

A) Accept it, because the AI read all the tickets
B) Have someone who knows the building fix it, then run the rules
C) Reject the whole draft and start again by hand, since AI makes things up
D) Ask a second AI to approve it

**Answer: B.** AI drafts are a useful starting point, but a person who knows the domain has to check them. Here, one class is invented (Draught isn't a room) and one relation is backwards (a complaint is about a room).

### G5b. AI-drafted mappings (MLO5.4 · Evaluate)

**Sam asks an AI assistant to map 412 BMS point names to the ontology. It finishes in a minute. A spot check finds "SAT" (supply air temperature) mapped to "Saturday" on three points. What's the best next step?**

A) Accept the mapping, since three errors in 412 points is under one per cent
B) Discard it and map all 412 points by hand
C) Have a BMS expert check a sample, fix the pattern, then re-run
D) Ask a larger model to do the mapping again

**Answer: C.** The assistant saved most of the work, but its errors follow patterns, and a pattern found three times is probably elsewhere too. A person who knows the BMS checks it and the rules catch what's left. Accepting it (A) lets wrong data into the twin; a larger model (D) still needs checking.

---

*Quiz bank version 3 · 31 October 2026 · graded pool of eleven (G2 has a third version); answer letters balanced (see the quiz review)*
