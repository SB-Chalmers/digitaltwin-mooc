# Course Syllabus: Digital Twin MOOC

## Course Information

**Course Title:** Digital Twins in Architecture, Engineering, and Construction (AEC)  
**Institution:** Chalmers University of Technology & Digital Twin Cities Centre  
**Format:** Massive Open Online Course (MOOC)  
**Level:** Beginner to Intermediate  
**Language:** English  
**Duration:** 7 weeks (estimated 3-4 hours per week)

## Course Description

This MOOC provides a comprehensive introduction to digital twin technology with a specific focus on the Architecture, Engineering, and Construction (AEC) sector. Participants will learn about fundamental concepts, ontologies, spatial data integration, and practical implementation strategies for digital twins in the built environment. The course combines video lectures, expert interviews, hands-on activities, and capstone projects to create an engaging learning experience aligned with industry needs.

## Target Audience

This course is designed for:
- **Facility Managers** seeking to optimize building operations
- **Architects** exploring digital representation of designs
- **BIM Specialists** advancing Building Information Modeling practices
- **AEC Students** learning emerging technologies
- **AEC Researchers** investigating digital twin applications

## Prerequisites

- Familiarity with AEC industry practices (helpful but not required)
- Basic understanding of Building Information Modeling (BIM) concepts
- Interest in digital transformation in the built environment

## Constructive Alignment Framework

This course follows **constructive alignment** principles (Biggs & Tang), ensuring that:
1. **Intended Learning Outcomes (ILOs)** are clearly defined at course and module level
2. **Teaching & Learning Activities (TLAs)** are designed to help learners achieve those outcomes
3. **Assessment Tasks (ATs)** measure whether learners have achieved the outcomes

The table below shows how course objectives map to modules and assessments:

| Course Objective | Primary Modules | Assessment |
|-----------------|-----------------|------------|
| Describe fundamental digital twin concepts | 1, 2 | Quiz 1, 2 |
| Identify need for digital twins in use cases | 1, 6, 7 | Quiz 1, Reflection 6, Capstone 2 |
| Differentiate digital model, ontology, digital twin | 2, 5 | Quiz 2, 5, Capstone 1 |
| Recognize technical & human resources needed | 3, 4, 5 | Quiz 3, 4, 5, Capstone 2 |
| Design digital twin ontologies | 5 | Capstone 1 |
| Scope and specify digital twin projects | 7 | Quiz 7, Capstone 2 |

## Course Learning Outcomes

By the end of this course, participants will be able to:

**Knowledge & Understanding**
- LO1: Describe the fundamental concept of a digital twin within the AEC field
- LO2: Differentiate between a digital model, digital shadow, ontology, and digital twin
- LO3: Explain key international standards (DIN, ISO, OGC) relevant to digital twins

**Application & Analysis**
- LO4: Identify when and why to develop a digital twin for specific use cases
- LO5: Recognize the technical platforms, spatial data, and human resources necessary to implement a digital twin
- LO6: Analyze data requirements across different scales (building, campus, urban)

**Synthesis & Evaluation**
- LO7: Design digital twin ontologies for AEC applications
- LO8: Scope and specify complete digital twin projects with appropriate technologies and team structures

## Course Modules

### Module 1: Introduction & Context
**Duration:** ~29 minutes | **Week:** 1

**Module Learning Outcomes:**
- MLO1.1: Explain why digital twins are relevant in AEC (supports LO1, LO4)
- MLO1.2: Define what constitutes a digital twin and its core components (supports LO1, LO2)
- MLO1.3: Distinguish between digital models and digital twins (supports LO2)

**Sections:**
1. **Course Overview (2 min)**
   - Welcome and motivation
   - Intended learning outcomes
   - Course format and evaluation

2. **History & Evolution in AEC (6 min)**
   - Origins: NASA Apollo program and Dr. Michael Grieves
   - AEC parallel evolution: CAD → BIM → IoT → convergence
   - Contemporary examples and industry expert perspectives
   - *📝 Links to Module 6 expert interviews*

3. **The "Why" of Digital Twins in AEC (5 min)**
   - Common problems in AEC: repetitive tasks, siloed data, single source of truth
   - Benefits: what-if analysis, predictive maintenance, faster decision making, improved collaboration
   - When digital twins may not be the right solution
   - Cost vs. value considerations
   - *📝 Steve Brown input: "Why will people fund a digital twin?"*

4. **What Are Digital Twins? (6 min)**
   - Fundamental definition and components
   - Physical entity, virtual replica, information mechanism
   - Reference standards: DIN, ISO
   - *📝 Steve Brown input: Brief distinction between knowledge graph, ontology, and digital twin*

5. **Digital Models vs. Digital Twins (6 min)**
   - Data flow differences based on Kritzinger et al.
   - Classification and integration levels

6. **Course Objectives & Roadmap (4 min)**
   - Module overview and progression
   - How modules build on each other

**Teaching & Learning Activities:**
- Video lectures with embedded reflection prompts
- Interactive timeline of digital twin evolution
- Self-assessment: "Is this a digital twin?" scenarios

**Deliverables:** 
- Ungraded quiz (5 multiple choice questions)
- Module quiz (graded, 5 multiple choice questions) - assesses MLO1.1, MLO1.2, MLO1.3

---

### Module 2: Understanding Digital Twin Concepts
**Duration:** ~30 minutes | **Week:** 2

**Module Learning Outcomes:**
- MLO2.1: Define key digital twin terminology accurately (supports LO2)
- MLO2.2: Apply DIN standards criteria to evaluate digital twin implementations (supports LO3)
- MLO2.3: Describe the digital twin lifecycle phases (supports LO1, LO5)

**Sections:**
1. **Module Introduction (2 min)**
   - Technical terminology overview
   - Connection to Module 1 concepts

2. **Digital Twin Terminology Primer (5 min)**
   - Digital shadow, asynchronous, temporal resolution
   - Integration levels and classifications
   - *📝 Steve Brown input: "It's always about relationships of concepts and logical processes"*

3. **Key Characteristics of Digital Twins (5 min)**
   - DIN standards qualification criteria
   - What makes a "true" digital twin

4. **Types of Digital Twins (5 min)**
   - Federated digital twins
   - Interconnected systems
   - Scale considerations (component → building → urban)

5. **Digital Twin Lifecycle (8 min)**
   - Creation and initialization
   - Operation and synchronization
   - Evolution and updating
   - Retirement and archival
   - Lifecycle management considerations

6. **Module Recap & Q&A (5 min)**
   - Key terminology review
   - Preparation for technology deep-dive

**Teaching & Learning Activities:**
- Terminology matching exercise
- DIN criteria checklist application
- Lifecycle mapping activity

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Module quiz (graded, 5 multiple choice questions) - assesses MLO2.1, MLO2.2, MLO2.3

---

### Module 3: Digital Twin Technologies & Platforms
**Duration:** ~28 minutes | **Week:** 3

**Module Learning Outcomes:**
- MLO3.1: Identify core enabling technologies for digital twins (supports LO5)
- MLO3.2: Explain data management and IoT integration requirements (supports LO5, LO6)
- MLO3.3: Compare digital twin platform capabilities (supports LO5)

**Sections:**
1. **Module Introduction (3 min)**
   - Technology landscape overview

2. **Overview of Digital Twin Enabling Technologies (5 min)**
   - Core technology components
   - Technology stack architecture

3. **Data Management & IoT Integration (5 min)**
   - Data requirements, types, quality
   - IoT architecture and data flow patterns
   - Real-time vs. batch processing

4. **Platform Spotlight (6 min)**
   - Azure Digital Twins
   - GIS platforms, Unreal Engine, FME
   - Relating back to DT component architecture

5. **Integration Strategies & Cloud Computing (6 min)**
   - Cloud-based integration approaches
   - API and interoperability considerations

6. **Module Recap & Summary (3 min)**
   - Technology selection criteria
   - Preparation for spatial data module

**Teaching & Learning Activities:**
- Platform comparison worksheet
- Technology stack matching exercise
- Case study analysis: platform selection

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Module quiz (graded, 5 multiple choice questions) - assesses MLO3.1, MLO3.2, MLO3.3

---

### Module 4: Spatial Data & Multi-Scale Digital Twins
**Duration:** ~25 minutes | **Week:** 4  
**Content Partner:** GATE Institute, Bulgaria

**Module Learning Outcomes:**
- MLO4.1: Explain geospatial data fundamentals and common formats (supports LO5, LO6)
- MLO4.2: Analyze how digital twin requirements vary across scales (supports LO6)
- MLO4.3: Apply international standards for spatial digital twins (supports LO3)

**Sections:**
1. **Module Introduction (2 min)**
   - Why spatial context matters for digital twins

2. **Geospatial Data Fundamentals (5 min)**
   - Coordinate systems and georeferencing
   - Vector vs. raster data; common formats

3. **Scales of Digital Twins (5 min)**
   - Component → building → campus → urban
   - Choosing the right scale for your use case
   - How requirements change with scale

4. **Standards & Data Models for Spatial Twins (6 min)**
   - ISO/OGC Standards overview (WFS, WMS, 3D Tiles)
   - CityGML basics and Level of Detail (LoD)
   - Relationship to IFC/BIM

5. **BIM-GIS Integration (5 min)**
   - BIM-GIS convergence challenges
   - Coordinate alignment and practical use cases

6. **Module Recap (2 min)**
   - Key takeaways on spatial digital twins

**Supplementary Content (Optional Reading):**
- EU Data Spaces (Green Deal, Built Environment, Mobility)
- GAIA-X and data sovereignty principles
- INSPIRE Directive and cross-border interoperability

**Teaching & Learning Activities:**
- Scale selection decision tree exercise
- Standards mapping activity

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Module quiz (graded, 5 multiple choice questions) - assesses MLO4.1, MLO4.2, MLO4.3

---

### Module 5: Data, Ontologies, & Integration
**Duration:** ~30 minutes | **Week:** 5  
**Content Partner:** Steve Brown, [Company Name]

**Module Learning Outcomes:**
- MLO5.1: Explain what makes ontology-driven digital twins different (supports LO2, LO7)
- MLO5.2: Design an ontology shaped around processes and existing data (supports LO7)
- MLO5.3: Apply data integration principles to digital twin workflows (supports LO5, LO6)

**Sections:**

1. **Module Introduction (2 min)**
   - Connection to Module 4 concepts
   - Overview of ontology-driven approaches

2. **What Makes Ontology-Driven Digital Twins Different? (6 min)**
   - Comparison to other digital twin approaches
   - Avoiding hardcoded data problems
   - Flexibility and extensibility

3. **Creating an Ontology (8 min)**
   - Shaping ontology around processes and existing data
   - Describing and documenting your ontology
   - Building incrementally

4. **Data Integration Principles (6 min)**
   - Connecting data sources to your ontology
   - Data flow and transformation basics
   - Quality and validation considerations

5. **Creativity in Digital Twin Design (5 min)**
   - Thinking beyond the asset
   - Process-oriented approaches
   - Innovation opportunities

6. **Module Recap & Summary (3 min)**
   - Key takeaways
   - Preparation for Capstone Project 1

**Teaching & Learning Activities:**
- Ontology sketching exercise (preparation for Capstone 1)
- Data source mapping activity

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Module quiz (graded, 5 multiple choice questions) - assesses MLO5.1, MLO5.2, MLO5.3
- **Capstone Project 1 released** (due Week 6)

---

### Module 6: Expert Perspectives
**Duration:** ~35 minutes | **Week:** 6

**Module Learning Outcomes:**
- MLO6.1: Evaluate real-world digital twin implementations critically (supports LO4, LO8)
- MLO6.2: Synthesize expert insights into implementation considerations (supports LO5, LO8)

**Sections:**
1. **Module Introduction (2 min)**
   - Expert panel overview
   - Listening guide and reflection prompts

2. **Interview: Industry Expert – Steve Brown (12 min)**
   - Digital twin products: what works and what doesn't
   - Challenges in real-world implementation
   - The funding and motivation question
   - Future directions

3. **Interview: Industry Expert – Navid Christensen (10 min)**
   - Social perspective of digital twins
   - Human factors in implementation
   - Organizational change management

4. **Interview: Research Expert – Dessislava Petrova-Antonova (8 min)**
   - Sofia City Digital Twin pilot and the GATE Institute
   - EU policy as enabler: Data Act, GAIA-X, Data Spaces
   - Federated data space ecosystems and standardisation

5. **Module Recap & Reflection (3 min)**
   - Key themes from experts
   - Connecting insights to your capstone

**Teaching & Learning Activities:**
- Expert insight synthesis worksheet
- Reflection journaling
- Discussion forum: "What surprised you?"

**Deliverables:**
- Reflection questions (submitted)
- Discussion forum participation
- **Capstone Project 1 due**

---

### Module 7: Future Trends & Course Wrap-Up
**Duration:** ~28 minutes | **Week:** 7

**Module Learning Outcomes:**
- MLO7.1: Identify emerging technologies shaping digital twin evolution (supports LO5)
- MLO7.2: Develop a digital twin implementation roadmap (supports LO8)

**Sections:**
1. **Module Introduction (3 min)**
   - Future outlook overview

2. **Emerging Technologies in Digital Twins (5 min)**
   - Latest technological developments
   - Edge computing and 5G implications

3. **Role of AI, ML & Advanced Analytics (5 min)**
   - Artificial intelligence integration
   - Predictive capabilities
   - Autonomous systems

4. **Implementing a Digital Twin Roadmap (5 min)**
   - Practical implementation strategies
   - Phased approach recommendations
   - Resource planning

5. **Vision for the Future of AEC & Digital Twins (5 min)**
   - Industry transformation outlook
   - Sustainability and climate applications

6. **Final Recap & Course Conclusion (3 min)**
   - Course learning journey summary
   - Key takeaways

7. **Closing Remarks & Next Steps (2 min)**
   - Further learning resources
   - Community and continued engagement

**Teaching & Learning Activities:**
- Technology trend analysis
- Personal roadmap sketching
- Course reflection exercise

**Deliverables:**
- Ungraded quiz (5 multiple choice questions)
- Module quiz (graded, 5 multiple choice questions) - assesses MLO7.1, MLO7.2
- **Capstone Project 2 due**

---

## Capstone Projects

### Capstone Project 1: Digital Twin Ontology Design
**Released:** Week 5 | **Due:** Week 6  
**Weight:** 25%

**Aligned Learning Outcomes:** LO2, LO7, MLO5.3

**Overview (3 min video)**
- Project objectives and guidelines
- ERD requirements and examples

**Assignment:**
- Describe the physical system to twin
- Define the purpose and key use cases
- Draft an ERD (Entity-Relationship Diagram) representing the ontology
- Explain relationships between entities
- Identify data sources for each entity

**Grading Criteria:**
- Clarity of system description (20%)
- Ontology completeness and coherence (40%)
- ERD quality and notation (25%)
- Justification of design decisions (15%)

---

### Capstone Project 2: Digital Twin Project Specification
**Released:** Week 6 | **Due:** Week 7  
**Weight:** 30%

**Aligned Learning Outcomes:** LO4, LO5, LO8, MLO7.2

**Overview (5 min video)**
- Project scoping methodology
- Deliverable expectations

**Assignment:**
- **Why:** Describe problem and use-case with clear value proposition
- **Who:** Target users and stakeholders
- **What:** Technologies to be used (referencing Module 3 & 4 content)
- **Data:** Required data sources (referencing Module 4 & 5 content)
- **Roles:** Team composition and responsibilities
- **Plan:** Brief technical development plan with milestones

**Grading Criteria:**
- Problem definition and value proposition (20%)
- Technology selection justification (20%)
- Data requirements analysis (20%)
- Team and resource planning (20%)
- Overall feasibility and coherence (20%)

## Assessment and Grading

### Assessment Strategy

This course follows **constructive alignment** principles (Biggs & Tang), ensuring that learning activities and assessments directly support the intended learning outcomes. Each assessment is explicitly linked to specific module and course learning outcomes.

### Learning Outcome to Assessment Mapping

| Learning Outcome | Assessment Method |
|-----------------|-------------------|
| LO1: Describe fundamental DT concepts | Quiz 1, Quiz 2 |
| LO2: Differentiate models, shadows, ontologies, DTs | Quiz 2, Quiz 5, Capstone 1 |
| LO3: Explain international standards | Quiz 2, Quiz 4 |
| LO4: Identify when/why to develop a DT | Quiz 1, Reflection 6, Capstone 2 |
| LO5: Recognize technical/human resources | Quiz 3, Quiz 4, Quiz 5, Capstone 2 |
| LO6: Analyze data requirements across scales | Quiz 4, Quiz 5, Capstone 2 |
| LO7: Design DT ontologies | Capstone 1 |
| LO8: Scope and specify DT projects | Quiz 7, Capstone 2 |

### Grading Components

1. **Module Quizzes (40%)**
   - 6 graded quizzes (Modules 1-5 and 7; Module 6 has reflection instead)
   - 5 multiple choice questions each
   - Up to 3 attempts per quiz
   - Focus on core concepts, terminology, and application
   - Note: Quizzes emphasize AEC-specific application to encourage authentic engagement

2. **Capstone Project 1: Digital Twin Ontology (25%)**
   - Released Week 5, Due Week 6
   - Aligned with LO2, LO7, MLO5.3
   - Demonstrates understanding of semantic modeling

3. **Capstone Project 2: Digital Twin Project Specification (30%)**
   - Released Week 6, Due Week 7
   - Aligned with LO4, LO5, LO8, MLO7.2
   - Demonstrates ability to scope and plan DT projects

4. **Participation and Engagement (5%)**
   - Discussion forum contributions
   - Module 6 reflection exercise (mandatory)
   - Peer interaction

### Passing Criteria
- Minimum 70% overall score for course certificate
- Completion of all graded quizzes
- Submission of both capstone projects
- Active participation in course activities

## Course Materials

### Required Materials
- Video lectures (approximately 30-45 minutes per module)
- Readings and reference materials embedded in each module
- Access to discussion forums
- Industry expert interview recordings

### Key References
- DIN and ISO standards for digital twins
- ISO 19101/19107 for geographic information
- OGC CityGML 3.0 specification
- ISO 21597 (ICDD)
- Kritzinger et al. on digital twin integration levels
- Biggs & Tang on constructive alignment
- Research papers on ontologies and semantic models

### Tools and Platforms
- Entity-Relationship Diagram (ERD) tools
- Azure Digital Twins (overview)
- GIS platforms (ArcGIS, QGIS)
- Unreal Engine and FME (demonstration)

## Time Commitment

- **Video Lectures:** ~30-45 minutes per week
- **Readings and Resources:** 1-1.5 hours per week
- **Quizzes:** 15-20 minutes per week
- **Capstone Projects:** 4-6 hours total (distributed across weeks 5-7)
- **Total:** Approximately 3-4 hours per week

## Course Schedule

| Week | Module | Key Activities | Deliverables |
|------|--------|----------------|--------------|
| 1 | Module 1: Introduction & Context | Video lectures, self-assessment | Quiz 1 |
| 2 | Module 2: Understanding DT Concepts | Terminology exercises, lifecycle mapping | Quiz 2 |
| 3 | Module 3: DT Technologies & Platforms | Platform comparison, case study | Quiz 3 |
| 4 | Module 4: Spatial Data & Multi-Scale DTs | Scale selection, standards mapping | Quiz 4 |
| 5 | Module 5: Data, Ontologies, & Integration | Ontology sketching, data integration | Quiz 5, **Capstone 1 released** |
| 6 | Module 6: Expert Perspectives | Expert synthesis, reflection | Reflection, **Capstone 1 due** |
| 7 | Module 7: Future Trends & Wrap-Up | Roadmap planning, course reflection | Quiz 7, **Capstone 2 due** |

## Content Partners

| Module | Partner | Contribution |
|--------|---------|--------------|
| Module 4 | GATE Institute, Bulgaria | Spatial data fundamentals, scales, CityGML |
| Module 5 | Steve Brown, [Company] | Ontology-driven digital twins |
| Module 6 | Multiple Experts | Interview contributions |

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
| ISO 23247 | Digital Twin Manufacturing | Module 1, 2 |
| DIN 91357 | Reference Architecture | Module 2 |
| ISO 19101/19107 | Geographic Information | Module 4 |
| OGC CityGML 3.0 | Urban Information Models | Module 4 |
| OGC 3D Tiles | 3D Geospatial | Module 4 |
| INSPIRE Directive | EU Spatial Data | Module 4 |
| EU Data Act | Data Governance | Module 4 |
| GAIA-X | Data Sovereignty | Module 4 |
| ISO 21597 (ICDD) | Information Containers | Module 5 |
| W3C RDF/OWL/SPARQL | Semantic Web | Module 5 |
| ISO 16739 (IFC) | Building Information | Module 3, 4 |
| buildingSMART bSDD | Data Dictionary | Module 5 |

---

*This syllabus is subject to change. Any modifications will be announced to enrolled participants.*

*Last updated: February 2026*
