# Interview Guide: Navid Christensen — The Social Perspective of Digital Twins

**Module:** 6 — Expert Perspectives (Section 3: Social/Industry Expert, ~10 min)  
**Interviewee:** Navid Christensen, Architect & Methodology Lead, White Arkitekter  
**Interviewer:** Sanjay  
**Connection:** Challenges and complements the technical perspectives from Steve Brown (ontologies, commercial) and Dessislava Petrova-Antonova (research, policy); introduces the human-centric dimension absent from Modules 1–5

---

## 1. Interviewee Profile

| Field | Detail |
|-------|--------|
| **Name** | Navid Christensen |
| **Affiliation** | White Arkitekter |
| **Role** | Architect & Methodology Lead |
| **Key Philosophy** | "I actively avoid the term 'digital twin' … It's not just about displaying data, it's about actively lowering thresholds for participation and creating an invitation." |
| **Core Expertise** | Visualising behavioural patterns (from sports/gaming to urban environments), the Malmö Generate District project, mapping "Silent Data" and unstructured cultural data, building 3D environments that prioritise human connection over physical infrastructure modelling |

---

## 2. Interview Objectives

The goal of this interview is to **flip the script** on what a digital twin can be. While Steve Brown focuses on ontologies, graph databases, and commercial scalability, and Dessislava Petrova-Antonova covers research, standards, and federated data spaces, Navid brings the **social perspective** — how digital layers can map human interactions, capture the culture of a district, and foster collaboration between siloed organisations. His interview challenges students to question whether the standard engineering definition of a digital twin is sufficient, and to consider the human factors (trust, participation, ethics) that determine whether a twin is actually used.

### Complementary Role Across the Three Interviews

| Expert | Lens | Primary Question |
|--------|------|-----------------|
| **Steve Brown** | Commercial / Technical | "How do we make digital twins scalable and profitable?" |
| **Dessislava Petrova-Antonova** | Research / Policy | "How do standards and policy enable city-scale twins?" |
| **Navid Christensen** | Social / Human-Centric | "Who is the twin actually for, and will they trust it?" |

Together, the three interviews give students a 360° view: technology, governance, and people.

---

## 3. Aligned Learning Outcomes

| Outcome | Description |
|---------|-------------|
| **MLO6.1** | Evaluate real-world digital twin implementations critically (→ LO4, LO8) |
| **MLO6.2** | Synthesize expert insights into implementation considerations (→ LO5, LO8) |
| **LO1** | Describe the fundamental concept of a digital twin within the AEC field |
| **LO2** | Differentiate between a digital model, digital shadow, ontology, and digital twin |
| **LO4** | Identify when and why to develop a digital twin for specific use cases |
| **LO6** | Analyze data requirements across different scales (building, campus, urban) |

---

## 4. Interview Questions

### Part A: Introduction & The Human Pattern (~3 min)

*Establish Navid's unique background — pattern recognition in sports/gaming applied to urban environments — and introduce the Malmö Generate District as the practical anchor.*

**Q1. From Counter-Strike to city planning**
> Navid, you're an architect with a passion for tracking patterns in sports and gaming — like using AI to analyse thousands of Counter-Strike matches or golf rounds. How does this background in analysing human behavioural patterns translate into urban planning?

- *Goal: Origin story that immediately distinguishes Navid from the other two interviewees. Shows students that "data" in digital twins can mean human behaviour, not just sensor telemetry.*
- *Supports: MLO6.2*
- *Contrast with Steve: Steve starts from commercial ROI; Navid starts from human patterns.*

**Q2. The Malmö Generate District — human, physical, digital**
> You're currently working on the Malmö Generate District. Instead of a traditional digital twin, you split the project into three layers: Human, Physical, and Digital. Can you explain why the "Human" and "Digital" layers are treated as equal partners to the physical buildings?

- *Goal: Introduce the practical anchor (Malmö) and the three-layer framework. Directly challenges the Module 1 definition (physical entity + virtual replica + information mechanism) by inserting "human" as a first-class layer.*
- *Supports: MLO6.1, LO1*
- *Contrast with Dessislava: Dessislava's Sofia twin is city-infrastructure-centric; Navid's Malmö twin is people-centric.*

---

### Part B: Redefining the "Twin" (~4 min)

*Challenge the standard definitions from Modules 1–2. This is the most provocative section — students should leave questioning whether the course's own definitions are complete.*

**Q3. Avoiding the "T" word**
> In your talks, you explicitly state that you actively avoid using the term "Digital Twin," preferring "Digital Layers." Why is the term "Digital Twin" problematic when you're trying to build an environment focused on people and innovation?

- *Goal: Force students to re-examine the definitions from Modules 1–2 (Kritzinger et al., DIN criteria). If the definition centres on physical-entity-to-virtual-replica data flow, where do people fit? Supports critical thinking.*
- *Supports: LO1, LO2, MLO6.1*
- *Module 1 callback: Students were taught the three-component model (physical entity, virtual replica, information mechanism). Navid's critique exposes its blind spot.*

**Q4. Visibility vs. infrastructure**
> Most digital twins map HVAC systems or energy grids. Your digital layer aims to show "what is behind closed doors" — like the maturity of ideas, company skills, or ongoing projects. Why is this social visibility so critical for a city district?

- *Goal: Expand what counts as "data" in a twin. Connects to Module 5's argument that the best ontologies model services and experiences, not just assets (Section 5: Creativity in Digital Twin Design).*
- *Supports: LO4, MLO6.2*
- *Bridge to Steve: Steve's "twin the process, not the asset" philosophy aligns — Navid takes it further into social processes.*

---

### Part C: The Four Types of Social Data (~5 min)

*Explore Navid's framework for urban data. This section expands Module 5's data integration concepts (ETL, data quality) into territory the lecture doesn't cover: unstructured, silent, and generative data.*

**Q5. Structured vs. unstructured data**
> When mapping the Malmö district, you don't just look at structured data like company names. You look at unstructured data — leftover post-it notes from a seminar, open comments, informal conversations. How does this "messy" data help a digital layer capture the actual culture of a place?

- *Goal: Challenge the clean ETL model from Module 5. Real human data is messy, contextual, and hard to ontologise. Students need to see this.*
- *Supports: LO6, MLO6.2*
- *Module 5 callback: Section 4 covers data quality (completeness, consistency, timeliness, provenance). Navid shows a domain where those dimensions don't map neatly.*

**Q6. The power of "Silent Data"**
> You've spoken about the concept of "Silent Data" — the absence of things. The meetings that never happened, the opportunities we missed, the door you didn't know was open. How do you map silence in a digital layer, and what does it teach urban planners?

- *Goal: The most striking concept. "Silent Data" is the inverse of everything taught in Modules 3–5 (sensor data, BMS feeds, IoT streams). Forces students to think about what their twin is not capturing.*
- *Supports: LO6, MLO6.1*
- *Contrast with Dessislava: Dessislava works with OGC standards and CityGML — highly structured, well-defined data. Navid works with the data that has no standard at all.*

**Q7. Potential and generative data**
> You've mentioned the idea of tracking the "smell of coffee" to understand how a city breathes. How do we move beyond static data to capture the dynamic, generative rhythm of where people naturally cluster?

- *Goal: Push students toward Module 7 thinking — emerging technologies (AI, ML) that can detect patterns in unstructured human behaviour. Also connects to Dessislava's federated data spaces: could social data participate in a data space?*
- *Supports: LO6, MLO6.2*

---

### Part D: Trust, Ethics, and Participation (~4 min)

*Address the social risks and responsibilities of mapping people. This is the governance counterpart to Dessislava's policy discussion — but focused on individual trust rather than institutional frameworks.*

**Q8. Surveillance vs. invitation**
> When you start tracking where people gather and what companies are doing, it can quickly feel like surveillance. How do you design an urban digital layer so that it builds trust and feels like an invitation to participate, rather than a top-down monitoring tool?

- *Goal: Surface the ethical dimension that technical modules don't address. Essential for students considering capstone projects that involve occupant or citizen data.*
- *Supports: LO4, MLO6.1*
- *Contrast with Dessislava: Dessislava covers data sovereignty (GAIA-X) at the institutional level. Navid covers trust at the individual/community level. Together they complete the governance picture.*

**Q9. Lowering thresholds**
> You've said that digital layers aren't automatically inclusive just because they're online. What are the hidden thresholds — like language or design assumptions — that prevent citizens from using these tools, and how do we design around them?

- *Goal: Accessibility and inclusivity — a design challenge most AEC digital twin projects ignore entirely. Relevant for Module 7 (future of AEC and digital twins).*
- *Supports: MLO6.2, LO4*

---

### Part E: Wrap-Up / Rapid Fire (~3 min)

*Quick, memorable closes that tie back to the other interviews and give students actionable takeaways.*

**Q10. Collaboration over competition**
> How exactly does a digital layer turn competing businesses on the same street into collaborators?

- *Goal: Concrete example of social value creation. Mirrors Steve's "network value" question (Q8 in his interview) but from a people perspective rather than supply chains.*
- *Supports: MLO6.1*

**Q11. The ultimate goal**
> If the Malmö Generate District digital layer is wildly successful in five years, what is the one thing citizens will be able to do that they can't do today?

- *Goal: Forward-looking vision that feeds into Module 7. Parallels Dessislava's "next five years" question and Steve's Web3 vision — three different futures for digital twins.*
- *Supports: MLO6.2*

**Q12. Advice to AEC**
> What is your one piece of advice for traditional engineers and architects who are obsessed with modelling physical pipes, but forget the people?

- *Goal: Quotable close. Challenges the audience directly — most students are the engineers Navid is addressing.*
- *Supports: MLO6.2*

---

## 5. Key Concepts to Extract for Students

Ensure these themes are highlighted or summarised during the interview wrap-up:

- **Language Matters** — Shifting terminology from "Digital Twin" to "Digital Layer" helps prioritise human interaction over technical exactness. The words we choose shape what we build.
- **The 4 Types of Data** — Expanding the definition of data beyond Module 5's ETL model to include Structured, Unstructured, Potential, and Silent data.
- **Digital as a Social Enabler** — The true value of a digital layer isn't just in analysing the past, but in acting as a catalyst for "chance encounters," "third spaces," and bridging organisational silos.
- **Trust is the Foundation** — A social digital layer relies entirely on voluntary participation. If users don't trust the platform's intent, the data will dry up. This applies to any twin that involves human data.

---

## 6. Module Callback Topics

### Module 1 — Definitions Challenged

- Three-component model (physical entity, virtual replica, information mechanism): Navid's "Digital Layers" framework questions whether this is sufficient
- Kritzinger et al. data flow classification: where does human behavioural data fit?
- "When digital twins may not be the right solution": Navid would argue a "twin" is the wrong frame entirely for social use cases

### Module 2 — Concepts Expanded

- DIN standards qualification criteria: does a social digital layer qualify as a "digital twin" under DIN?
- Types of digital twins (federated, interconnected): Navid's layers are conceptually federated but not in the technical sense Dessislava describes
- Digital twin lifecycle: social data has no clear "retirement" — it evolves continuously

### Module 5 — Data Integration Reframed

- Section 2: Ontology-mediated integration assumes structured, mappable data. Navid's unstructured and silent data challenge this assumption
- Section 4: ETL model (extract, transform, load) — how do you ETL a "post-it note from a seminar"?
- Section 5: Process-centric and service-oriented modelling — Navid's "human layer" is the ultimate process-centric view
- Steve Brown's quote: "It's always about relationships of concepts and logical processes" — Navid adds: "and the relationships between people"

### Module 7 — Future Directions

- AI/ML for pattern recognition in unstructured human data
- Sustainability and climate: social twins for community engagement in climate adaptation
- Implementation roadmaps: the human layer as a prerequisite, not an afterthought

---

## 7. Connections to Other Modules

| Module | Connection Through Navid |
|--------|------------------------|
| **Module 1** | Challenges three-component model (physical, virtual, information) – where does the "human layer" fit? |
| **Module 2** | Questions whether a social digital layer qualifies as a "digital twin" under DIN criteria |
| **Module 4** | Urban-scale considerations – Malmö Generate District as a people-centric complement to infrastructure-centric city twins |
| **Module 5** | Extends "twin the process" philosophy into social processes; challenges ETL model with unstructured/silent data |
| **Module 7** | AI/ML for pattern recognition in human behaviour; social layer as prerequisite for future AEC digital twins |
| **Capstone 1** | Encourages students to consider human and social entities in ontology design |
| **Capstone 2** | Stakeholder engagement and trust as key factors in project specification and value proposition |

---

## 8. Logistics & Recording Notes

| Item | Detail |
|------|--------|
| **Tone** | Conversational, visionary, and gently provocative. Encourage Navid to challenge the standard engineering mindset – his strength is making technical audiences rethink what "data" and "twin" mean when people are involved. |
| **Duration** | Aim for 20–30 min conversation, edited down to ~10 min of core insights (per syllabus allocation). Focus on the Malmö Generate District as the practical anchor throughout. |
| **Visuals** | Request permission to show diagrams or screenshots from the Malmö Generate District project during the edit. |
| **Tip** | Let Navid's storytelling shine – his examples (Counter-Strike, "smell of coffee," silent data) are vivid and memorable. Don't over-structure the conversation. |
| **Sequencing** | This interview is positioned after Steve Brown's interview (Section 2) to provide the social counterpoint to his commercial/technical perspective. |

---

*Last updated: March 2026*

## 7. Complementarity with Other Module 6 Interviews

| Theme | Steve Brown | Dessislava Petrova-Antonova | Navid Christensen |
|-------|-----------|---------------------------|-------------------|
| **What to twin** | The process (design, construct, operate) | The city (infrastructure, spatial data) | The people (behaviour, culture, trust) |
| **Core data type** | Structured: BMS, IoT, BIM, graph databases | Structured: CityGML, OGC, sensor feeds | Unstructured + Silent: post-its, absence, culture |
| **Scalability model** | Zero marginal cost; repeatable ontology deployment | Federated data spaces; standards-driven interoperability | Voluntary participation; trust-driven adoption |
| **Governance lens** | Commercial ROI; who pays? | EU policy; GAIA-X; data sovereignty | Personal trust; surveillance vs. invitation |
| **Future direction** | Web3; smart contracts; automated B2B | Federated ecosystem; EU standardisation | Social enablement; inclusive design; AI for behaviour |
| **Key provocation** | "Rigid data models are the root cause of all evil" | "Current standards have gaps — they need to evolve" | "I actively avoid the term 'digital twin'" |

---

## 8. Connections to Other Modules

| Module | Connection Through Navid |
|--------|------------------------|
| **Module 1** | Challenges the three-component DT definition; expands "why digital twins" to include social value |
| **Module 2** | Questions whether DIN criteria capture social twins; extends "types of digital twins" |
| **Module 3** | Contrasts platform-centric thinking (Azure DT, GIS) with human-centric design |
| **Module 4** | Urban scale — Malmö district as a social counterpoint to Dessislava's Sofia infrastructure twin |
| **Module 5** | Expands data types beyond ETL-friendly formats; extends Steve's "twin the process" to "twin the people" |
| **Module 7** | AI for behavioural pattern recognition; inclusive design as a future direction; social sustainability |
| **Capstone 1** | Challenges students to consider whether their ontology includes human actors, roles, and social processes |
| **Capstone 2** | Forces the question: who are the users, and will they trust and use the twin you're specifying? |

---

## 9. Logistics & Recording Notes

| Item | Detail |
|------|--------|
| **Tone** | Philosophical, human-centric, and design-oriented. Encourage Navid to talk about the "messiness" of human behaviour. This should feel like the most *different* interview — a deliberate gear-shift from Steve's commercial pragmatism and Dessislava's academic rigour. |
| **Duration** | Aim for 20–30 min conversation, edited down to ~10 min. Focus heavily on "Silent Data" and "Unstructured Data" concepts — these provide a brilliant contrast to the rigid engineering data discussed in Modules 3–5. |
| **Visuals** | If Navid can share screenshots or mockups from the Malmö Generate District digital layer, request permission. Visualisations of the Human/Physical/Digital layer split would be especially useful. |
| **Tip** | Let Navid challenge the course. His value is in disrupting the narrative students have been absorbing for five weeks. Don't over-steer him back to "standard" DT terminology — the friction is the point. |
| **Sequencing** | Best placed as the final interview in the module (after Steve and Dessislava), so students have the technical and policy foundations before hearing the social critique. |

---

*Last updated: March 2026*