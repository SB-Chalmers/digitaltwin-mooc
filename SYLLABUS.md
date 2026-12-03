# Course Syllabus: Digital Twins in AEC

## Course Information

**Course Title:** Digital Twins in Architecture, Engineering, and Construction (AEC)  
**Institution:** Chalmers University of Technology & Digital Twin Cities Centre  
**Format:** Massive Open Online Course (MOOC)  
**Level:** Beginner to Intermediate  
**Language:** English  
**Duration:** 7 weeks (estimated 3-4 hours per week)

## Course Description

This MOOC introduces digital twin technology for the Architecture, Engineering, and Construction (AEC) sector. The course moves from *why* and *what* (Modules 1-2), through *how* (technologies, spatial data and ontologies in Modules 3-5), to *doing it in practice* (expert perspectives, roadmaps and the future in Modules 6-7). A light thread on artificial intelligence runs through Modules 3, 5 and 7 and shows where AI adds value to a digital twin and what it demands of data, semantics and governance. Learning is consolidated in two capstone projects: an ontology design and a full project specification. We follow one building through its whole life, from design and construction to operation and demolition, with most of our time in operation, because that's where a building and its twin spend most of their years. Along the way the same ideas are shown on building sites, bridges and districts, and the capstones can be set in any of them.

## Target Audience

This course is designed for:
- **Facility Managers** seeking to optimize building operations
- **Architects** exploring digital representation of designs
- **BIM Specialists** advancing Building Information Modeling practices
- **Digital twin developers** who build and run twins for buildings and campuses
- **City and municipal planners** who need data from buildings, for example for energy planning
- **AEC Students** learning emerging technologies
- **AEC Researchers** investigating digital twin applications

The course case follows all three sides: Alex uses the twin, Sam builds it, and Robin at the city plans with it.

## Prerequisites

- Familiarity with AEC industry practices (helpful but not required)
- Basic understanding of Building Information Modeling (BIM) concepts
- Interest in digital transformation in the built environment

## Course Learning Outcomes

The course follows **constructive alignment** (Biggs & Tang): every learning outcome is taught in specific modules and measured by specific assessments. By the end of this course, participants will be able to:

**Knowledge & Understanding**
- LO1: Describe the fundamental concept of a digital twin within the AEC field
- LO2: Differentiate between a digital model, a digital shadow and a digital twin by their data flows and level of integration
- LO3: Explain the key international standards (ISO, DIN, OGC) and EU rules that shape digital twins

**Application & Analysis**
- LO4: Judge when and why a digital twin is worth developing for a specific use case, and when a simpler solution is enough
- LO5: Select the technical platforms, spatial data and human roles needed to implement a digital twin, and justify the choice
- LO6: Analyze data requirements across different scales (building, campus, urban)

**Synthesis & Evaluation**
- LO7: Design digital twin ontologies for AEC applications
- LO8: Scope and specify complete digital twin projects with appropriate technologies and team structures

**AI thread** 🤖
- LO9: Analyze where AI and machine learning add value in a digital twin, and what they require of data, semantics and governance

### Alignment overview

| Learning Outcome | Taught in | Assessed by |
|-----------------|-----------|-------------|
| LO1: Describe fundamental DT concepts | 1, 2 | Quiz 1, 2 |
| LO2: Differentiate models, shadows and twins | 1, 2 | Quiz 1, 2 |
| LO3: Explain standards and EU rules | 2, 4, 6, 7 | Quiz 2, 4, 7, Reflection 6 |
| LO4: Judge when/why a DT is worth it | 1, 6 | Quiz 1, Reflection 6, Capstone 2 |
| LO5: Select platforms, data and roles | 3, 4, 6, 7 | Quiz 3, 4, 7, Capstone 2 |
| LO6: Analyze data requirements across scales | 2, 3, 4, 5 | Quiz 2, 3, 4, 5, Capstone 2 |
| LO7: Design DT ontologies | 5 | Quiz 5, Capstone 1 |
| LO8: Scope and specify DT projects | 6, 7, Capstone videos | Reflection 6, Capstone 2 |
| LO9: Analyze the role of AI in digital twins | 3, 5, 7 | Quiz 3, 5, 7, Capstone 2 (AI paragraph) |

## Course Modules

Each section is recorded as its own short video. The 🤖 marker shows the AI thread.

### Module 0: How This Course Works
**Duration:** ~2 minutes (1 video) | **Before week 1** | also the trailer on the enrolment page

Who the course is for, what you'll be able to do, the seven weeks, how a week works, the time it takes, and how you're assessed. No subject content.

---

### Module 1: Introduction & Context
**Duration:** ~22 minutes (6 videos) | **Week:** 1

**Module Learning Outcomes:**
- MLO1.1: Explain why digital twins are relevant in AEC, and when they are not (supports LO1, LO4)
- MLO1.2: Define what constitutes a digital twin and its core components (supports LO1, LO2)
- MLO1.3: Classify a given AEC system as a digital model, shadow or twin by its data flows (supports LO2)

**Recurring case:** a 20-building university campus and three people, all introduced here: Alex, the facility manager who uses the twin; Sam, on the university's digital team, who builds it (Module 3); and Robin, the city energy planner who plans district heating with it (Module 4).

**Sections:**
1. **Welcome (1 min)**
   - Motivation: "How is this building actually doing?" (course format and outcomes are in Module 0)

2. **The Problem (5 min)**
   - Meet Alex: the chemistry building ventilation failure
   - Three persistent problems: repetitive work, siloed data, no single source of truth
   - What if? What-if analysis, predictive maintenance, shared live data
   - When digital twins are not the answer; who funds it and why
   - *📝 Steve Brown input: "Why will people fund a digital twin?"*

3. **What Is a Digital Twin? (5 min)**
   - Intuition first: a smart thermostat (it learns how the home behaves and switches the heating on by itself)
   - Three components: physical entity, virtual replica, information mechanism
   - The ISO/IEC 30173 definition
   - The full loop in Alex's building: measure, test it on the twin, act

4. **Model, Shadow or Twin? (4 min)**
   - One question: where's the data flow?
   - Model, shadow and twin through Alex's systems
   - Start with a shadow, build towards a twin

5. **Why Now? (4 min)**
   - From Apollo and Grieves to AEC: CAD → BIM → IoT → convergence
   - Four enablers: sensors, cloud, AI, open standards
   - Twins in AEC today, phase by phase: design (measured loads for the next project), construction (weekly scans against the BIM), infrastructure (strain on bridges and tunnels) and operation, where the course spends most of its time; *📝 links to Module 6 expert interviews*

6. **Your Learning Journey (3 min)**
   - Key takeaways
   - Course roadmap and next steps

**Teaching & Learning Activities:**
- Video lectures with embedded reflection prompts
- Animated timeline: Apollo 13 and Grieves, then CAD → BIM → sensors → convergence
- Self-assessment: "Model, shadow or twin?" scenarios

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Graded quiz 1 (5 multiple choice questions): MLO1.1-1.3

---

### Module 2: Understanding Digital Twin Concepts
**Duration:** ~27 minutes (7 short videos) | **Week:** 2

**Module Learning Outcomes:**
- MLO2.1: Use key digital twin terminology to characterise a system: sync, resolution, maturity, scale, federation (supports LO2)
- MLO2.2: Apply standards-based criteria (ISO/IEC 30173, DIN SPEC 91607) to evaluate digital twin implementations (supports LO3)
- MLO2.3: Describe the digital twin lifecycle phases and who keeps the twin alive at each handover (supports LO1, LO8)

**Sections** (hook: "let's get a digital twin", and Alex, Sam and Robin each picture something different):
1. **One word, three pictures (2 min)**: a dashboard, a model that runs AHU-2, a block on the city's heat map; five questions for any twin
2. **Who moves the data, and how often? (5 min)**
   - Kritzinger et al. in depth: the review, the two flows, edge cases
   - Synchronous and asynchronous; temporal resolution
3. **How far along is it? (4 min)**
   - Maturity levels (Klar et al.): replication to interoperability; "twin" starts at level 4
   - *📝 Steve Brown input: "It's always about relationships of concepts and logical processes"*
4. **Five checks (4 min)**
   - What ISO/IEC 30173 and DIN SPEC 91607 contribute
   - Five checks (the course's synthesis) on four systems from Alex's campus
5. **Kinds of twins (5 min)**
   - Scale (component → asset → system → urban); instance and aggregate
   - Federated twins; interconnected or integrated
6. **A twin's life (5.5 min)**
   - Creation, operation, evolution, retirement
   - The asset's life above the twin's: brief, design, build, hand over, operate, renovate, end
   - The 2035 refit: design twin (measured loads size the new wing), construction twin (weekly scan-vs-BIM), operations twin; one twin across phases
   - Handovers: who owns, updates and may act on the twin
7. **Wrap-up (2 min)**: a word for each picture (shadow, twin, aggregate); preparation for Module 3

**Teaching & Learning Activities:**
- Practice quiz: scenarios on data flow, sync rate, maturity and lifecycle
- Forum: put something called a digital twin through the five checks

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Graded quiz 2 (5 multiple choice questions): MLO2.1-2.3

---

### Module 3: Digital Twin Technologies & Platforms
**Duration:** ~27.5 minutes (7 videos) | **Week:** 3

**Module Learning Outcomes:**
- MLO3.1: Identify core enabling technologies for digital twins (supports LO5)
- MLO3.2: Explain data management and IoT integration requirements (supports LO5, LO6)
- MLO3.3: Compare digital twin platform capabilities (supports LO5)
- 🤖 MLO3.4: Explain where AI and machine learning fit in a digital twin architecture and what data they depend on (supports LO9)

**Recurring case:** Alex's pilot twin of the chemistry building, built by Sam, a digital twin developer on the university's digital team (introduced here), on a mock platform.

**Sections:**
1. **Who Builds It? (2 min)**
   - Meet Sam; three vendor pitches, each claiming to be "the digital twin"

2. **A Twin Is a Stack (4 min)**
   - Five layers: sense, connect, store, model and analyse, see and act
   - Mapped onto Module 1's three components; "which layers do you cover?"

3. **From Sensor to Twin (5 min)**
   - Live, static and event data
   - One reading's journey: sensor → BMS (BACnet) → edge gateway → MQTT/JSON → cloud → twin platform
   - Is the reading true? Calibration, drift and placement (pipeline checks and batch vs streaming: Module 5)
   - On the building site: the same scanning, weekly against the design BIM during the 2035 refit

4. **🤖 Where AI Fits (4 min)**
   - Anomaly detection, forecasting, surrogate models, computer vision on scans
   - What AI needs: history, true data, labels; "garbage in, garbage out" and the wrong normal

5. **Platforms by the Job They Do (5 min)**
   - Twin graph (Azure Digital Twins), location (GIS, in depth in Module 4), real-time 3D (Unreal Engine), moving and translating data (FME)
   - Placing each on the stack; choosing by job, fit and open data

6. **Edge, Cloud, and Getting Systems to Talk (5 min)**
   - Edge for urgent and offline-safe logic, cloud for big, slow and shared work
   - APIs and formats (IFC, BACnet, MQTT/JSON, DTDL); format is not meaning (Module 5)

7. **Sam's Pilot (2 min)**
   - The pilot assembled; three takeaways; Robin and the district heating plan (Module 4)

**Teaching & Learning Activities:**
- Stack sketch for an asset you know (discussion forum)
- Practice quiz: the stack, data kinds, where AI sits and choosing platforms

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Graded quiz 3 (5 multiple choice questions): MLO3.1-3.4

---

### Module 4: Spatial Data & Multi-Scale Digital Twins
**Duration:** ~26 minutes (6 videos) | **Week:** 4

**Storyline:** Robin, an energy planner at the city, is writing the 2035 district heating plan and emails the university: "Can you send us each building's heat demand, on our map, by March?" Alex owns the data; Sam builds the answer on the twin platform, one layer per video. The thread through the module: a building twin knows *what*; a spatial twin also knows *where*, and the same twin looks different at each scale.

**Module Learning Outcomes:**
- MLO4.1: Explain geospatial data fundamentals and common formats (supports LO5, LO6)
- MLO4.2: Analyze how digital twin requirements vary across scales (supports LO6)
- MLO4.3: Apply international standards for spatial digital twins (supports LO3)

**Sections:**
1. **Robin's Email (2 min)**
   - Why spatial context matters for digital twins
   - Three people, one twin: who builds it, who uses it, who asks for something from it

2. **Where Is It? (5 min)**
   - Coordinate reference systems (WGS 84, national grids, BIM local coordinates) and georeferencing
   - Vector vs. raster data; common formats
   - Where spatial data comes from: national mapping agencies and open data

3. **How Much Detail? (5 min)**
   - What changes in the data as you zoom out: extent, resolution, number of objects, update rate, owner
   - The same data at two scales: per fan per minute, per building per hour
   - Choosing the scale: five questions (builds on Module 2's scale classification)

4. **Speaking the Same Language (6 min)**
   - ISO 19100 series (ISO 19111, 19107)
   - OGC services: WMS, WFS / OGC API – Features, 3D Tiles
   - CityGML 3.0 / CityJSON and Level of Detail (LoD)
   - DIN SPEC 91357: the Open Urban Platform
   - Relationship to IFC/BIM; IFC 4.3 for bridges, roads, rail and ports

5. **BIM Meets GIS (6 min)**
   - Five mismatches: coordinates, detail, inside vs. outside, names, purpose
   - Coordinate alignment (IfcMapConversion) and simplifying for the audience
   - Robin's answer, and other use cases
   - The twin feeds the 2035 refit design: measured peaks size the new wing, and Robin sees its demand before it's built

6. **Recap (2 min)**
   - Key takeaways; hand-over to Module 5 (one room, three names)

**Supplementary Content (Optional Reading):**
- INSPIRE Directive and open spatial data (policy in Module 7)
- EU Data Spaces and GAIA-X (taught in Module 6)

**Teaching & Learning Activities:**
- Scale selection: run a question from your own work through the five scale questions (forum)
- "Whose map?": the spatial data you'd need from someone else (forum)

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Graded quiz 4 (5 multiple choice questions): MLO4.1-4.3

---

### Module 5: Data, Ontologies, & Integration
**Duration:** ~31 minutes (8 videos) + 3-minute Capstone 1 video | **Week:** 5  
**Content Partner:** Steve Brown

The course's ontology module. Told from the occupants' side of the chemistry building: Lab 3 keeps getting too hot, every asset reports OK, and what's failing is a process. "Twin the process, not the asset" runs through every section. Sam (digital twin developer) leads; Alex is the domain expert; Robin appears once.

**Module Learning Outcomes:**
- MLO5.1: Explain what makes ontology-driven digital twins different (supports LO7)
- MLO5.2: Design an ontology shaped around processes and existing data (supports LO7)
- MLO5.3: Apply data integration principles to digital twin workflows (supports LO5, LO6)
- 🤖 MLO5.4: Assess how AI tools can help draft, map and query an ontology, and how their output must be validated (supports LO7, LO9)

**Sections:**
1. **Lab 3 Is Too Hot Again (3 min)**
   - Hand-over from Module 4: one room, several names
   - Every asset OK, the comfort process failing: "twin the process, not the asset"

2. **What Is an Ontology? (5 min)**
   - Point-to-point adapters versus one shared vocabulary
   - Classes, properties and rules
   - Flexibility, extensibility and reuse

3. **The Method (5 min)**
   - Why not start from the tables
   - Five steps: process, competency questions, concepts, diagram, data and check
   - Four occupant processes, shared concepts

4. **Drawing It (4 min)**
   - Reading and drawing an ERD with the process at the centre
   - Reusing BOT, Brick, SOSA, RealEstateCore; standards (W3C RDF/OWL, bSDD, ISO 21597)
   - Building incrementally

5. **Beyond the Asset (3 min)**
   - Process thinking at city scale
   - Services, and sharing data with the city
   - Design, build and operate as processes: the 2035 refit

6. **Getting Data In (5 min)**
   - Connecting sources on a platform; mappings and ETL
   - Personal data in the design
   - Quality where data is joined; batch or streaming

7. **🤖 AI on Top of the Twin (4 min)**
   - Grounding AI answers in the knowledge graph; plain-language questions
   - AI-drafted ontologies, and why a person checks every one

8. **Recap and the Capstones (2 min)**
   - Key takeaways
   - Capstone 1 starts now (with its own intro and instructions videos, below); Capstone 2 opens in week 6

**Teaching & Learning Activities:**
- Guided ontology sketch on the Lab 3 case, with a model answer (optional; preparation for Capstone 1)
- Capstone 1 starter kit: template, worked example, rubric, common mistakes (`modules/capstones/`)
- Week 5 forum checkpoint (encouraged): capstone process, competency questions and first sketch, with peer comments
- Critique an AI-drafted ontology: find what is missing or wrong (optional)

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Graded quiz 5 (5 multiple choice questions): MLO5.1-5.4
- **Capstone 1 released**

---

### Module 6: Expert Perspectives & Implementation
**Duration:** ~38 minutes | **Week:** 6

**Storyline:** The chemistry building's twin works, and Alex wants to take it to all twenty buildings by 2028. The plan is tested from three sides (technology and money, people, the city) and then turned into a phased roadmap with gates and named roles.

**Module Learning Outcomes:**
- MLO6.1: Evaluate real-world digital twin implementations critically (supports LO4, LO8)
- MLO6.2: Synthesize expert insights into implementation considerations (supports LO5, LO8)
- MLO6.3: Develop a phased digital twin implementation roadmap (supports LO8)

**Sections:**
1. **Alex's Proposal (3 min)**
   - "Twenty buildings by 2028", tested from three sides
   - What to listen for in each interview

2. **Interview: Steve Brown, the commercial lens (12 min)**
   - Who pays, and what makes the second twin cheaper than the first
   - Tactical vs strategic twins; reuse of ontologies and pipelines
   - Challenges in real-world implementation
   - New build: plan the twin into the 2035 refit's design

3. **Interview: Navid Christensen, the people lens (10 min)**
   - Social perspective of digital twins: the human layer
   - Silent data: what sensors never record
   - Trust and participation
   - Asking people at the design brief, before the layout is fixed

4. **Sharing with the City (5 min)**
   - Robin's district heating request: one central database or a data space?
   - Connectors, catalogues and usage rules (IDSA, Gaia-X, common European data spaces)
   - Federated twins at city scale

5. **From Insights to a Roadmap (6 min)**
   - Phased implementation: define, shadow, close the loop, roll out, federate, each with a gate
   - Roles: who owns, who runs, who builds and updates, who is in the loop
   - For a new building, phase one starts at the design brief
   - The roadmap template for Capstone 2

6. **Recap (2 min)**
   - The plan that passes all three tests
   - Reflection and hand-off to Module 7

**Teaching & Learning Activities:**
- Expert insight synthesis worksheet
- Roadmap sketching for your own capstone case, with the template from video 6.5
- Discussion forum: which interview is closest to your own work?

**Deliverables:**
- Reflection questions (submitted)
- Discussion forum participation
- **Capstone 1 due** (end of week 6)
- **Capstone 2 released** (with its starter kit and its intro and instructions videos)

---

### Module 7: Future Trends & Course Wrap-Up
**Duration:** ~24 minutes | **Week:** 7

**Storyline:** Alex's director asks, "Can we put an AI assistant on the campus twin?" Each section answers one question and raises the next. The thread through the module: AI changes every few months, a twin has to last for decades, so build it so the AI can be swapped out.

**Module Learning Outcomes:**
- MLO7.1: Explain how open technologies, falling costs and EU policy affect how a digital twin should be future-proofed (supports LO3, LO5)
- 🤖 MLO7.2: Evaluate the benefits and risks of using LLMs in a digital twin, including how far AI should decide, cloud versus local models, accountability and cost (supports LO9)

**Sections:**
1. **The Question (2 min)**
   - LLMs are the hype: "Can we put an AI assistant on the campus twin?"
   - Capstone 2 reminder

2. **🤖 What AI Can Do Today (5 min)**
   - The state of the art in LLMs in 2026
   - Benefits, shown as a week in Alex's work: data mining, insights in plain language, no code, prototyping, updating, brainstorming
   - Why it only works on clean data (Module 3) and an ontology (Module 5)

3. **🤖 Should the AI Decide? (5 min)**
   - AI as the decision layer: inform, recommend, act with approval, act alone
   - Accountability, security and ethics
   - "Who closes the loop?" and the EU AI Act

4. **Who Owns Your Twin? (5 min)**
   - Cloud versus local, self-hosted LLMs: capability, token cost, data privacy, maintainability
   - Falling costs of hardware and software
   - Open hardware and software, and avoiding vendor lock-in

5. **What the Rules Will Ask For (4 min)**
   - EPBD (recast 2024): zero-emission buildings, building automation, smart readiness
   - Building renovation passport and digital building logbook, filled during design and construction
   - EU data spaces, open data (INSPIRE, high-value datasets) and the Data Act

6. **What Lasts: Future-Proofing and Course Recap (3 min)**
   - The course's principles as a future-proofing checklist
   - Alex's call from Module 1, one last time
   - Next steps, certificate and community

**Teaching & Learning Activities:**
- Forum post: one task in your capstone case where an LLM would help, and one where it should not decide
- Future-proofing checklist applied to your Capstone 2
- Course reflection

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Graded quiz 7 (5 multiple choice questions): MLO7.1-7.2
- **Capstone 2 due** (end of week 7)

---

## Capstone Projects

Capstone 1 is released in week 5 and Capstone 2 in week 6, so learners have two weeks for each and never start two at once. All content Capstone 2 depends on (technologies, spatial data, ontologies and the roadmap) is taught by the end of week 6.

**Graders:** Sanjay Somanath and Vasilis Naserentin assess both capstones using the rubrics below.

### Capstone Project 1: Digital Twin Ontology Design
**Released:** Week 5 | **Due:** End of week 6 | **Weight:** 25%  
**Aligned Learning Outcomes:** LO7, MLO5.2

**Videos** (own deck, not part of Module 5)
- C1.1 Your ontology (~1.5 min): the five steps on a district heating network
- C1.2 What to hand in (~1.5 min): the template, how it's graded, common mistakes

**Assignment** (template in the Capstone 1 starter kit):
- Describe the physical system to twin and one process it supports, with a performance measure
- Write five competency questions the twin must answer
- Define the classes and relations, with a definition and a data source for each class
- Draft an ERD (Entity-Relationship Diagram) representing the ontology
- Check the questions against the ontology, and justify what you reused and what you modelled

**Grading Criteria:**
- Clarity of system description (20%)
- Ontology completeness and coherence (40%)
- ERD quality and notation (25%)
- Justification of design decisions (15%)

---

### Capstone Project 2: Digital Twin Project Specification
**Released:** Week 6 | **Due:** End of week 7 | **Weight:** 30%  
**Aligned Learning Outcomes:** LO4, LO5, LO6, LO8, MLO6.3 (and LO9 through the AI paragraph)

**Videos** (own deck, not part of any module)
- C2.1 Your project, end to end (~2 min): the six questions, run through Alex's campus
- C2.2 What to hand in (~2.5 min): the template, how it's graded, common mistakes

**Assignment** (template, worked example and rubric in the Capstone 2 starter kit):
- **Why:** Describe problem and use-case with clear value proposition and at least one measure
- **Who:** Target users and stakeholders
- **What:** Technologies to be used, layer by layer (Modules 3, 4 and 5). For any AI component, one paragraph on its level of autonomy and who is accountable (Module 7)
- **Data:** Required data sources (Modules 4 and 5)
- **Roles:** Team composition and responsibilities (Module 6)
- **Plan:** Phased development roadmap with milestones (Module 6)

**Grading Criteria:**
- Problem definition and value proposition (20%)
- Technology selection justification (20%)
- Data requirements analysis (20%)
- Team and resource planning (20%)
- Overall feasibility and coherence (20%)

## Assessment and Grading

| Component | Weight | Details |
|-----------|--------|---------|
| Module quizzes | 40% | 6 graded quizzes (Modules 1-5 and 7), 5 multiple choice questions each, one drawn from two or three versions of each question so each attempt differs, up to 3 attempts. Questions use AEC scenarios rather than recall. |
| Capstone 1: Ontology design | 25% | Released week 5, due end of week 6 |
| Capstone 2: Project specification | 30% | Released week 6, due end of week 7 |
| Participation | 5% | Discussion forum, Module 6 reflection (mandatory), peer interaction |

### Passing Criteria
- Minimum 70% overall score for course certificate
- Completion of all graded quizzes
- Submission of both capstone projects
- Submission of the Module 6 reflection

## Course Schedule

| Week | Module | Key Activities | Deliverables |
|------|--------|----------------|--------------|
| 1 | Module 1: Introduction & Context | Meet the case, "Model, shadow or twin?" self-assessment | Quiz 1 |
| 2 | Module 2: Understanding DT Concepts | Terminology exercises, lifecycle mapping | Quiz 2 |
| 3 | Module 3: DT Technologies & Platforms 🤖 | Platform comparison, case study | Quiz 3 |
| 4 | Module 4: Spatial Data & Multi-Scale DTs | Scale selection, standards mapping | Quiz 4 |
| 5 | Module 5: Data, Ontologies, & Integration 🤖 | Ontology sketching, AI ontology critique (optional) | Quiz 5, **Capstone 1 released** |
| 6 | Module 6: Expert Perspectives & Implementation | Expert synthesis, roadmap sketching | Reflection, **Capstone 1 due**, **Capstone 2 released** |
| 7 | Module 7: Future Trends & Wrap-Up 🤖 | LLM forum post, future-proofing checklist, course reflection | Quiz 7, **Capstone 2 due** |

## Course Materials

### Required Materials
- Video lectures (about 25-40 minutes per module, split into short section videos)
- Readings and reference materials embedded in each module
- Access to discussion forums
- Industry expert interview recordings

### Key References
- ISO/IEC 30173:2023 Digital twin concepts and terminology
- DIN SPEC 91607 and DIN SPEC 91357 for urban digital twins and platforms
- ISO 19111/19107 for geographic information
- OGC CityGML 3.0 specification
- ISO 21597 (ICDD)
- Kritzinger et al. on digital twin integration levels
- Biggs & Tang on constructive alignment
- Research papers on ontologies and semantic models

### Tools and Platforms
- Entity-Relationship Diagram (ERD) tools
- Azure Digital Twins (overview)
- GIS platforms (ArcGIS, QGIS)
- Unreal Engine and FME (introduced by the job they do, on a mock platform)

## Time Commitment

- **Video Lectures:** ~25-40 minutes per week
- **Readings and Resources:** 1-1.5 hours per week
- **Quizzes:** 15-20 minutes per week
- **Capstone Projects:** 4-6 hours total (weeks 5-7)
- **Total:** Approximately 3-4 hours per week

## Content Partners

| Module | Partner | Contribution |
|--------|---------|--------------|
| Module 5 | Steve Brown, Sweco | Ontology-driven digital twins |
| Module 6 | Steve Brown (Sweco), Navid Christensen (White Arkitekter) | Expert interviews |

## Support and Communication

- **Discussion Forums:** Available for each module
- **Technical Support:** Help desk for platform issues
- **Course Updates:** Announcements section
- **Office Hours:** Virtual Q&A sessions (schedule TBD)

## Accessibility

This course is designed to be accessible to all learners. Materials include:
- Closed captions for all videos
- Transcripts available for download
- Screen-reader compatible content
- Alternative formats available upon request

## Certificate

Participants who successfully complete all requirements will receive a certificate of completion from Chalmers University of Technology and the Digital Twin Cities Centre.

---

## Appendix: Standards Reference

| Standard | Domain | Covered In |
|----------|--------|------------|
| ISO/IEC 30173:2023 | Digital twin concepts and terminology | Module 1, 2 |
| DIN SPEC 91607 | Digital twins for cities | Module 2 |
| DIN SPEC 91357 | Open urban platform reference architecture | Module 4 |
| ISO 19111/19107 | Geographic Information | Module 4 |
| OGC CityGML 3.0 | Urban Information Models | Module 4 |
| OGC 3D Tiles | 3D Geospatial | Module 4 |
| OGC API – Features | Web access to geographic features | Module 4 |
| INSPIRE Directive | EU Spatial Data | Module 4 |
| EU Data Act | Data Governance | Module 6, 7 |
| GAIA-X | Data Sovereignty | Module 6 |
| ISO 16739 (IFC) | Building Information | Module 3, 4 |
| ISO 21597 (ICDD) | Information Containers | Module 5 |
| W3C RDF/OWL/SPARQL | Semantic Web | Module 5 |
| buildingSMART bSDD | Data Dictionary | Module 5 |
| EU AI Act | AI governance | Module 7 |
| EPBD (Directive (EU) 2024/1275) | Energy performance of buildings, renovation passport, building automation | Module 7 |

---

*This syllabus is subject to change. Any modifications will be announced to enrolled participants.*

*Last updated: October 2026*
