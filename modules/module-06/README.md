# Module 6: Expert Perspectives

## Overview

This module shifts from instructor-led lectures to **expert interviews**, giving students a 360° view of digital twin implementation through three complementary lenses: commercial/technical, research/policy, and social/human-centric. Each expert brings real-world experience that grounds the concepts from Modules 1–5 in practice, and challenges students to think critically about what it actually takes to build, govern, and sustain a digital twin.

Module 6 also serves as a bridge between the technical content of the first five modules and the forward-looking Module 7 (Future Trends). Students submit **Capstone Project 1** (ontology design, released in Module 5) this week, and **Capstone Project 2** (project specification) is released alongside the expert interviews — so the insights from all three experts feed directly into students' final project work.

## Learning Objectives

By the end of this module, you will be able to:
- Evaluate real-world digital twin implementations critically, drawing on expert perspectives (MLO6.1 → LO4, LO8)
- Synthesize expert insights into implementation considerations covering technology, governance, and people (MLO6.2 → LO5, LO8)
- Identify the commercial, policy, and social factors that determine whether a digital twin project succeeds or fails
- Connect expert perspectives back to the technical concepts from Modules 1–5
- Apply expert insights to your own capstone project specification

## Content Structure

### Video Content (~35 minutes total)

1. **Module Introduction (2 min)**
   - Welcome and context-setting
   - The three expert lenses: technology, governance, people
   - Listening guide and reflection prompts for each interview
   - Connection to Capstone Projects 1 and 2

2. **Interview: Industry Expert — Steve Brown (12 min)**
   - **Affiliation:** Head of Digital Twins, Sweco Group
   - **Lens:** Commercial / Technical
   - **Key themes:** Tactical vs. strategic ROI, "twin the process not the asset," ontologies and graph databases, federated supply chains, Web3 and smart contracts
   - **Primary callback:** Module 5 (content partner — ontology design, process-centric modelling)
   - **Forward link:** Module 7 (Web3, federated supply chains)

3. **Interview: Social/Industry Expert — Navid Christensen (10 min)**
   - **Affiliation:** Architect & Methodology Lead, White Arkitekter
   - **Lens:** Social / Human-Centric
   - **Key themes:** "Digital Layers" vs. "Digital Twins," the Malmö Generate District, four types of social data (structured, unstructured, silent, generative), trust and participation, lowering thresholds for inclusion
   - **Primary challenge:** Module 1–2 definitions (three-component model, DIN criteria) — where do people fit?
   - **Forward link:** Module 7 (AI/ML for human behaviour, inclusive design)

4. **Interview: Research Expert — Dessislava Petrova-Antonova (8 min)**
   - **Affiliation:** Assoc. Prof., Sofia University / GATE Institute
   - **Lens:** Research / Policy
   - **Key themes:** The Sofia City Digital Twin pilot, EU data strategy and Data Spaces, federated data space ecosystems, GAIA-X and data sovereignty, semantic enrichment and standardisation
   - **Primary callback:** Module 4 (content partner — spatial data, standards, multi-scale twins)
   - **Forward link:** Module 7 (federated ecosystems, policy-driven innovation)

5. **Module Recap & Reflection (3 min)**
   - Key themes across all three interviews
   - The 360° framework: technology × governance × people
   - Connecting expert insights to Capstone Project 2
   - Reflection prompts

### The Three Expert Lenses

| Expert | Lens | Primary Question |
|--------|------|------------------|
| **Steve Brown** | Commercial / Technical | "How do we make digital twins scalable and profitable?" |
| **Dessislava Petrova-Antonova** | Research / Policy | "How do standards and policy enable city-scale twins?" |
| **Navid Christensen** | Social / Human-Centric | "Who is the twin actually for, and will they trust it?" |

### Reading Materials (20–30 minutes)
- Expert interview listening guide (provided with module introduction)
- Selected excerpts from Petrova-Antonova, Gil, & Kemp (2024) on federated data spaces (optional)
- Overview of EU Data Strategy and its relevance to digital twins (optional)

### Interactive Activities (30–45 minutes)
- **Expert Insight Synthesis Worksheet**: For each interview, students identify the key insight, the strongest connection to Modules 1–5, and one question they would ask the expert
- **Reflection Journal**: Written reflection on "What surprised you?" and "How does this change your thinking about your capstone project?"
- **Discussion Forum**: "Which expert's perspective is most relevant to your own professional context, and why?"

### Assessment
- **Reflection questions** (submitted) — mandatory, contributes to participation grade
- **Discussion forum participation** — mandatory
- **Capstone Project 1 due** (released in Module 5)
- **Capstone Project 2 released** (due Week 7)
- No graded quiz for this module

## Estimated Time

| Activity | Duration |
|----------|----------|
| Video Content | 35 minutes |
| Reading Materials | 20–30 minutes |
| Interactive Activities | 30–45 minutes |
| Reflection & Discussion | 30 minutes |
| **Total** | **~2–2.5 hours** |

## Prerequisites

- Completion of Modules 1–5
- Module 5 is essential before watching Steve Brown's interview (he is Module 5's content partner)
- Module 4 grounds Dessislava's interview (she is Module 4's content partner)
- Modules 1–2 definitions are challenged by Navid's interview — students should be confident in the three-component model and DIN criteria before watching

## Key Terms

- **Tactical Twin**: A quick-win, narrowly scoped digital twin built to solve a specific problem; lower investment, faster ROI
- **Strategic Twin**: A platform-level digital twin built for long-term, organisation-wide value; higher investment, requires ontology design
- **Federated Data Space**: A network of connected, interoperable data repositories governed by shared rules, enabling data sharing without centralisation
- **GAIA-X**: A European initiative for a federated, secure, and sovereign data infrastructure
- **IDSA**: International Data Spaces Association — defines the reference architecture for data sovereignty
- **Silent Data**: Data that represents the absence of things — meetings that never happened, opportunities missed, doors not opened (Navid Christensen)
- **Digital Layer**: Navid Christensen's preferred term for a people-centric digital representation, emphasising social visibility over physical infrastructure modelling
- **Zero Marginal Cost**: The goal of making subsequent digital twin deployments cost nearly nothing by standardising processes and ontologies (Steve Brown)

## Module Structure in Repository

```
module-06/
├── README.md                    # This file — module overview
├── script.md                    # Video script for introduction and recap segments
├── interview_steve.md           # Interview guide: Steve Brown (industry/commercial)
├── interview_navid.md           # Interview guide: Navid Christensen (social/human-centric)
├── interview_dessislava.md      # Interview guide: Dessislava Petrova-Antonova (research/policy)
├── slides/                      # Presentation slides
│   ├── README.md                # Slide reference and descriptions
│   └── slides.md                # Marp slide deck (intro + recap only)
└── resources/                   # Additional materials
    ├── readings.md              # Recommended readings
    └── quiz-questions.md        # Reflection questions (no graded quiz)
```

## Connection to Other Modules

### Building on Modules 1–5
- **Module 1** introduced the three-component model → Navid challenges whether this is sufficient for human-centric twins
- **Module 2** defined DIN criteria and types → all three experts provide real cases to evaluate against these criteria
- **Module 3** covered platforms and technology stacks → Steve grounds platform selection in commercial reality
- **Module 4** covered spatial data and standards → Dessislava provides the city-scale implementation (Sofia) that makes those concepts concrete
- **Module 5** covered ontologies and integration → Steve deepens the "twin the process" philosophy; Navid extends it into social processes

### Preparing for Module 7
- Steve introduces Web3, smart contracts, and federated supply chains
- Dessislava introduces federated data spaces and policy-driven innovation
- Navid introduces AI/ML for human behaviour and inclusive design as future requirements
- All three experts answer "where is this heading in five years?"

### Capstone Connections
- **Capstone 1** (due this week): Expert interviews help students refine and defend their ontology design choices
- **Capstone 2** (released this week): The three expert lenses directly inform the "Why," "Who," "What," and stakeholder sections of the project specification

## Next Module

**Module 7: Future Trends & Course Wrap-Up**
- Emerging technologies (edge computing, 5G, AI/ML)
- Implementation roadmaps
- Vision for the future of AEC and digital twins
- Course conclusion and next steps

---

*Last updated: March 2026*
