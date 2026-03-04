# Module 5: Data, Ontologies, & Integration

## Overview

This module addresses the semantic layer that gives a digital twin its intelligence. While Modules 3 and 4 covered the technology stack and spatial data, this module focuses on how to **structure knowledge** so that data from different sources can be combined, queried, and reasoned about. You'll learn what ontology-driven digital twins are, how to design an ontology shaped around processes and existing data, and how to connect heterogeneous data sources into a coherent digital twin workflow. The module also introduces the first capstone project, where you'll design your own ontology for an AEC digital twin.

**Content Partner:** Steve Brown

## Learning Objectives

By the end of this module, you will be able to:
- Explain what makes ontology-driven digital twins different from hardcoded integrations (MLO5.1)
- Design an ontology shaped around processes and existing data sources (MLO5.2)
- Apply data integration principles to digital twin workflows (MLO5.3)
- Identify when to reuse existing ontologies vs. create new ones
- Describe how ontologies enable flexibility and extensibility over the lifecycle of a twin
- Recognise the role of creativity and domain knowledge in ontology design

## Content Structure

### Video Lectures (~30 minutes total)

1. **Module Introduction (2 min)**
   - Connection to Modules 3 and 4
   - Why data structure matters for digital twins
   - Module learning objectives

2. **What Makes Ontology-Driven Digital Twins Different? (6 min)**
   - The hardcoded integration problem
   - What an ontology actually is (classes, properties, relationships)
   - Comparison: point-to-point integration vs. ontology-mediated approach
   - Flexibility, extensibility, and reuse
   - Brief survey of existing ontologies in AEC (Brick Schema, RealEstateCore, BOT, SSN/SOSA)

3. **Creating an Ontology (8 min)**
   - Start from processes, not from data
   - Identifying entities and relationships from use cases
   - Describing and documenting your ontology
   - Building incrementally — start small, extend later
   - Worked example: energy optimisation ontology for an office building

4. **Data Integration Principles (6 min)**
   - Connecting heterogeneous data sources to your ontology
   - Mapping raw data to ontology concepts
   - Data flow and transformation basics (ETL / streaming)
   - Quality, validation, and provenance
   - Dealing with missing or inconsistent data

5. **Creativity in Digital Twin Design (5 min)**
   - Thinking beyond the asset — processes, services, occupants
   - Process-oriented vs. asset-oriented modelling
   - Innovation opportunities: combining domains that haven't been connected before
   - Examples of creative ontology design in practice

6. **Module Recap & Summary (3 min)**
   - Key takeaways
   - Connection to Capstone Project 1
   - Preparation for Module 6 expert interviews

### Reading Materials (25–35 minutes)
- Overview of Brick Schema and RealEstateCore
- W3C introduction to ontologies and linked data
- Data integration patterns for building digital twins
- Capstone Project 1 brief and rubric

### Interactive Activities (30–45 minutes)
- **Ontology Sketching Exercise**: Draft an entity-relationship diagram for a building use case
- **Data Source Mapping Activity**: Map available data sources to ontology concepts
- **Discussion Forum**: Share your ontology sketch and get peer feedback

### Assessment
- **Ungraded Quiz**: 5 multiple-choice questions for self-assessment (unlimited attempts)
- **Graded Module Quiz**: 5 multiple-choice questions (up to 3 attempts)
- **Passing Score**: 70%
- **Capstone Project 1 Released** (due Week 6)

## Estimated Time

| Activity | Duration |
|----------|----------|
| Video Lectures | 30 minutes |
| Reading Materials | 25–35 minutes |
| Interactive Activities | 30–45 minutes |
| Quizzes | 20 minutes |
| **Total** | **~2–2.5 hours** |

## Prerequisites

- Completion of Modules 1–4
- Understanding of digital twin components and data flow (Module 1–2)
- Familiarity with technology platforms and spatial data (Modules 3–4)
- No prior ontology or semantic web experience required

## Key Terms

- **Ontology**: A formal, shared specification of concepts, properties, and relationships in a domain
- **Class**: A category of things in the ontology (e.g., Room, Sensor, HVACZone)
- **Property**: An attribute of a class or a relationship between classes
- **Instance**: A specific entity belonging to a class (e.g., Room-401, TemperatureSensor-12)
- **Brick Schema**: An open-source ontology for buildings and their subsystems
- **RealEstateCore**: An ontology for smart buildings based on DTDL
- **BOT (Building Topology Ontology)**: A W3C ontology describing spatial building structure
- **SSN/SOSA**: W3C ontologies for sensors, observations, and actuators
- **Entity-Relationship Diagram (ERD)**: A visual representation of entities and their relationships
- **ETL**: Extract, Transform, Load — a data integration pattern
- **Linked Data**: A method of publishing structured data so it can be interlinked across systems
- **SPARQL**: A query language for querying data stored in RDF/ontology format
- **Data Provenance**: Tracking where data came from, how it was transformed, and when

## Resources

### Required Resources
All materials are provided within this module through the course platform.

### Additional Resources
- [Brick Schema](https://brickschema.org/) — open-source smart building ontology
- [RealEstateCore](https://doc.realestatecore.io/) — smart building ontology for Azure Digital Twins
- [W3C Building Topology Ontology (BOT)](https://w3c-lbd-cg.github.io/bot/) — spatial building structure
- [W3C SSN/SOSA](https://www.w3.org/TR/vocab-ssn/) — sensor and observation ontology
- [Protégé](https://protege.stanford.edu/) — open-source ontology editor (optional)

### Tools and Software
- Any diagramming tool for ERDs (draw.io, Lucidchart, Miro, or pen and paper)
- Protégé ontology editor (optional, for hands-on exploration)

## Module Structure in Repository

```
module-05/
├── README.md              # This file — module overview
├── script.md              # Video narration script
├── slides/                # Presentation slides
│   ├── README.md          # Slide reference and descriptions
│   └── slides.md          # Marp slide deck
└── resources/             # Additional materials
    ├── readings.md        # Recommended readings
    └── quiz-questions.md  # Quiz question bank
```

## Connection to Other Modules

### Building on Modules 1–4
- Module 1 introduced the three-component model → Module 5 shows how ontologies structure the virtual replica
- Module 2 emphasised that relationships create value → Module 5 formalises those relationships
- Module 3 covered platforms (Azure DT, GIS) → Module 5 shows the semantic layer those platforms rely on
- Module 4 covered spatial data and standards → Module 5 connects spatial ontologies (CityGML, BOT) to building ontologies (Brick, REC)

### Preparing for Modules 6–7
- Module 6 expert interviews will reference ontology design decisions in real projects
- Module 7 roadmap exercise builds on the ontology and integration skills from this module
- Capstone Project 1 (released this week) directly applies MLO5.2 and MLO5.3

## Next Module

**Module 6: Expert Perspectives**
- Industry expert interview: Steve Brown
- Industry expert interview: Naved Christensen
- Research expert interview
- Connecting expert insights to your capstone project

## Getting Help

- Use the discussion forum for questions
- Review the FAQ section
- Contact course support for technical issues

## Instructor Notes

*For course developers and instructors:*
- Ground every concept in AEC examples — avoid abstract semantic web theory
- Emphasise the pragmatic: "start from processes, not from data models"
- Use the worked example (energy optimisation) as a through-line for Sections 2–4
- Connect to Steve Brown's perspective: "It's always about relationships of concepts and logical processes"
- Prepare students for Capstone 1 by walking through the ERD requirements during Section 3
- Ontology design is inherently creative — encourage experimentation over perfection

---

*Last updated: March 2026*
