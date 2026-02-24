# Module 3: Digital Twin Technologies & Platforms -- Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Create all content for Module 3 (Digital Twin Technologies & Platforms) following the established Module 1 pattern and the approved design document.

**Architecture:** Content-first approach -- build the module README (structural scaffold), then the video script (core content), then supporting materials (slides, quizzes, readings) that reference the script. Each file follows the corresponding Module 1 file as a structural template while implementing the Module 3 design.

**Tech Stack:** Markdown content files, git for version control

**Design doc:** `docs/plans/2026-02-24-module-03-design.md`

**Reference files (Module 1 pattern to follow):**
- `modules/module-01/README.md` -- module overview pattern
- `modules/module-01/script.md` -- script format and conventions
- `modules/module-01/slides/README.md` -- slide description pattern
- `modules/module-01/resources/quiz-questions.md` -- quiz format and structure
- `modules/module-01/resources/readings.md` -- readings format
- `resources/templates/module-template.md` -- module template
- `resources/templates/script-template.md` -- script template
- `CONTRIBUTING.md` -- writing style and formatting conventions

---

### Task 1: Create Module 3 directory structure

**Files:**
- Create: `modules/module-03/` (directory)
- Create: `modules/module-03/slides/` (directory)
- Create: `modules/module-03/resources/` (directory)

**Step 1: Create the directory tree**

```bash
mkdir -p modules/module-03/slides modules/module-03/resources
```

**Step 2: Verify structure**

```bash
find modules/module-03 -type d
```

Expected:
```
modules/module-03
modules/module-03/slides
modules/module-03/resources
```

---

### Task 2: Write Module 3 README

**Files:**
- Create: `modules/module-03/README.md`
- Reference: `modules/module-01/README.md` (structural pattern)
- Reference: `docs/plans/2026-02-24-module-03-design.md` (content source)

**Step 1: Write the README**

Follow the exact structure of `modules/module-01/README.md` but with Module 3 content. Include:

- **Overview:** Module 3 shifts from conceptual foundations to the technology landscape. Uses a recurring building scenario (facility manager monitoring a commercial building) to ground technologies in AEC context.
- **Learning Objectives:** Copy the 7 learning outcomes from `LEARNING_OUTCOMES.md` lines 120-128 (Module 3 section).
- **Content Structure:** 6 sections matching the design doc:
  1. Module Introduction (3 min)
  2. Overview of Digital Twin Enabling Technologies (5 min)
  3. Data Management & IoT Integration (5 min)
  4. Platform Spotlight (6 min)
  5. Integration Strategies & Cloud Computing (6 min)
  6. Module Recap & Summary (3 min)
- **Reading Materials:** 20-30 minutes estimated
- **Interactive Activities:** Discussion forum prompt from design doc + reflection exercise on platform selection
- **Assessment:** Ungraded quiz (5 questions) + Graded module quiz (5 questions), 70% passing, up to 3 attempts
- **Estimated Time table:** Video 28 min, Readings 20-30 min, Activities 30-45 min, Quizzes 20 min, Total ~2-2.5 hours
- **Prerequisites:** Modules 1 and 2 (digital twin definitions, components, classifications, types)
- **Key Terms:** Define: IoT, edge computing, cloud computing, Azure Digital Twins, GIS, Unreal Engine, FME, IFC, CityGML, openBIM, buildingSMART, interoperability, API, middleware, data quality, real-time data, static asset data, event-driven data
- **Resources section** with Digital Twin Consortium link, platform documentation links
- **Module Structure in Repository** matching the actual file tree
- **Next Module** preview of Module 4 (Data, Ontologies, & Integration)
- **Instructor Notes** with emphasis points: recurring building scenario, integration as key challenge, platforms as complementary not competing

**Step 2: Verify README**

Check that:
- H1 heading matches pattern: `# Module 3: Digital Twin Technologies & Platforms`
- All sections from Module 1 README are present
- Learning objectives match LEARNING_OUTCOMES.md
- Section timings add up to ~28 minutes
- Footer matches pattern: `*Last updated: February 2026*`

**Step 3: Commit**

```bash
git add modules/module-03/README.md
git commit -m "Add Module 3 README with overview, objectives, and structure"
```

---

### Task 3: Write the video script -- Introduction and Technology Overview (Sections 1-2)

**Files:**
- Create: `modules/module-03/script.md`
- Reference: `modules/module-01/script.md` (format and conventions)
- Reference: `resources/templates/script-template.md` (template)
- Reference: `docs/plans/2026-02-24-module-03-design.md` (content)

**Step 1: Write the script header and Sections 1-2**

Use the exact format from Module 1's script: header block with target duration, module number, topic, presenter, then sections with timestamps, `### Script` sub-headers, `[Visual: ...]` cues inline.

**Header:**
```markdown
# Module 3: Digital Twin Technologies & Platforms - Video Script

**Target Duration:** 28 minutes
**Module:** 3 of 6
**Topic:** Digital Twin Technologies & Platforms
**Presenter:** [TBD]
```

**Section 1: Module Introduction [0:00-3:00]**

Content per design doc:
- Open with building scenario: facility manager, large commercial building, structural health + energy + occupancy monitoring
- Pose the question: "What technologies would you need to make this building's digital twin actually work?"
- Preview 4 topics: sensing/data, data management, platforms, integration
- State learning outcomes
- Visual cues: building exterior shot, interior systems montage, module outline slide

**Section 2: Overview of Digital Twin Enabling Technologies [3:00-8:00]**

Content per design doc:
- Introduce 4-layer technology stack tied to the building:
  1. Sensing & data capture
  2. Data management & storage
  3. Visualization & simulation platforms
  4. Integration & cloud infrastructure
- Each layer gets a brief building-scenario example
- Introduce the layered diagram visual that recurs throughout the module
- Visual cues: layered architecture diagram, icons for each layer, building cutaway showing sensor locations

**Step 2: Verify Sections 1-2**

Check that:
- Timestamps are sequential and within budget (8 minutes for 2 sections)
- Every paragraph has at least one `[Visual: ...]` cue
- Tone is conversational but professional (match Module 1)
- AEC examples are specific (building systems, not generic)
- No specific hardware or protocol names (per design decision)

**Step 3: Commit**

```bash
git add modules/module-03/script.md
git commit -m "Add Module 3 script: introduction and technology overview (Sections 1-2)"
```

---

### Task 4: Write the video script -- Data Management & IoT Integration (Section 3)

**Files:**
- Modify: `modules/module-03/script.md`
- Reference: `docs/plans/2026-02-24-module-03-design.md` (Section 3 design)

**Step 1: Write Section 3 [8:00-13:00]**

Content per design doc -- three sub-topics:

1. **Data types in AEC digital twins:**
   - Real-time sensor streams (temperature, occupancy, energy)
   - Static asset data (BIM geometry, material specs)
   - Event-driven data (maintenance logs, inspections)
   - All three must work together
   - Visual: three-column comparison diagram

2. **Data quality considerations:**
   - Accuracy, frequency, completeness, timeliness
   - Use case determines quality needs: HVAC (10-min intervals) vs structural monitoring (millisecond)
   - Visual: spectrum diagram showing different use cases and their data frequency needs

3. **Data flow patterns:**
   - Edge devices collect and pre-process
   - Centralized storage receives processed data
   - Digital twin platform consumes for modeling/analysis
   - Visual: flow diagram from sensors through edge to cloud to twin platform

- End with key takeaway: hardest part is getting the right data, not picking the platform
- Visual cue: building cutaway with data flow arrows

**Step 2: Verify Section 3**

Check that:
- Timestamps fit within 5-minute budget (8:00-13:00)
- No specific protocols or hardware mentioned (conceptual only)
- Building scenario is referenced (return to the facility manager's building)
- Key takeaway is stated explicitly

**Step 3: Commit**

```bash
git add modules/module-03/script.md
git commit -m "Add Module 3 script: data management and IoT integration (Section 3)"
```

---

### Task 5: Write the video script -- Platform Spotlight (Section 4)

**Files:**
- Modify: `modules/module-03/script.md`
- Reference: `docs/plans/2026-02-24-module-03-design.md` (Section 4 design)

**Step 1: Write Section 4 [13:00-19:00]**

Four platform spotlights, ~90 seconds each, all tied to the building scenario:

1. **Azure Digital Twins [13:00-14:30]:**
   - Cloud service purpose-built for digital twins
   - Twin graph modeling relationships (rooms, floors, HVAC)
   - Live data ingestion and queries
   - AEC angle: building as graph of interconnected spaces/systems
   - Visual: twin graph diagram with building entities

2. **GIS Platforms [14:30-16:00]:**
   - Geospatial context for buildings
   - Spatial dimension BIM doesn't cover
   - AEC angle: building-level twins integrated with city infrastructure
   - Visual: map view with building footprint, utilities, transport overlay

3. **Unreal Engine [16:00-17:30]:**
   - Real-time 3D visualization (not just games)
   - Immersive walkthroughs with live data overlay
   - AEC angle: virtual walkthrough with temperature, occupancy, maintenance data
   - Visual: 3D building interior with data overlay heatmap

4. **FME [17:30-19:00]:**
   - Data integration and transformation glue
   - Format conversion: IFC, shapefiles, JSON
   - AEC angle: makes BIM + sensors + GIS interoperable
   - Visual: data format conversion diagram with FME in the center

- Closing: these are complementary, not competing -- a real AEC digital twin may use all of them
- Visual: the layered diagram from Section 2 with each platform placed in its layer

**Step 2: Verify Section 4**

Check that:
- Each platform gets roughly equal time (~90s each)
- Every platform has a clear AEC angle stated
- The closing ties platforms back to the layered architecture from Section 2
- Timestamps fit within 6-minute budget (13:00-19:00)

**Step 3: Commit**

```bash
git add modules/module-03/script.md
git commit -m "Add Module 3 script: platform spotlight (Section 4)"
```

---

### Task 6: Write the video script -- Integration, Recap, and Technical Notes (Sections 5-6)

**Files:**
- Modify: `modules/module-03/script.md`
- Reference: `docs/plans/2026-02-24-module-03-design.md` (Sections 5-6 design)
- Reference: `modules/module-01/script.md` (technical notes format)

**Step 1: Write Section 5 [19:00-25:00]**

Split 50/50 per design:

**Cloud architecture [19:00-22:00]:**
- Why cloud matters: continuous data, scalable compute, multi-stakeholder access
- Edge vs cloud: real-time HVAC at the building vs portfolio analytics in cloud
- Scalability: single building vs portfolio of buildings
- Visual: edge-cloud architecture diagram, building portfolio dashboard mockup

**Interoperability & standards [22:00-25:00]:**
- Core challenge: BIM/IFC, GIS/CityGML, IoT formats, Azure schemas all different
- API-based integration with middleware orchestration (FME callback)
- Open standards: openBIM, buildingSMART, industry direction
- Visual: data format mismatch diagram, standards logos, integration middleware diagram

- Key takeaway: technology exists but integration is the biggest practical challenge
- Transition: this sets up Module 4 on ontologies

**Step 2: Write Section 6 [25:00-28:00]**

Per design:
- Return to building scenario, recap three layers the facility manager needs
- Key message: digital twins are an assembly of technologies, not a product
- Preview Module 4: structuring data with ontologies and semantic models
- Call to action: quizzes, readings, discussion forum
- Visual: building scenario recap diagram, Module 4 preview slide, call to action slide

**Step 3: Write Technical Notes for Recording**

Follow Module 1's format exactly. Include:
- Visual Requirements (title slides, animations, examples, graphics, text overlays)
- Presenter Notes (pacing, emphasis, pauses, energy, examples)
- Recording Considerations (background, lighting, audio, camera, takes)
- Post-Production (captions, chapters, graphics, branding, length target 28 min)

**Step 4: Verify Sections 5-6 and Technical Notes**

Check that:
- Section 5 splits roughly evenly between cloud and interoperability
- Section 6 brings back the building scenario
- Module 4 preview is included
- Technical notes match Module 1 format
- Total script timestamps add to ~28 minutes
- Script footer matches Module 1 pattern

**Step 5: Commit**

```bash
git add modules/module-03/script.md
git commit -m "Add Module 3 script: integration strategies, recap, and technical notes (Sections 5-6)"
```

---

### Task 7: Write the slides README

**Files:**
- Create: `modules/module-03/slides/README.md`
- Reference: `modules/module-01/slides/README.md` (exact structural pattern)

**Step 1: Write the slides README**

Follow Module 1 slides README structure exactly. Map slides to script sections:

1. **Title and Introduction (Slides 1-3):** Title, module overview, agenda
2. **Enabling Technologies Overview (Slides 4-7):** 4-layer stack diagram, each layer with building example
3. **Data Management & IoT (Slides 8-13):** Three data types, quality spectrum, data flow diagram
4. **Platform Spotlight (Slides 14-21):** 2 slides per platform (concept + AEC application)
5. **Integration & Cloud (Slides 22-27):** Edge vs cloud, interoperability challenge, standards, middleware
6. **Recap & Conclusion (Slides 28-31):** Building scenario recap, key takeaways, Module 4 preview, call to action
7. **End Slide (Slide 32):** Course branding

Include all the same subsections as Module 1 slides README:
- Design Guidelines (visual style, color scheme, typography, images, animations)
- Content Notes with key visuals needed (list specific diagrams)
- File Formats
- Accessibility checklist
- Alignment with Script note
- Review Checklist
- To Do list

**Step 2: Verify slides README**

Check that:
- Slide count is reasonable (~30-32 slides for 28 minutes)
- Every script section has corresponding slides
- Key visuals listed match the `[Visual: ...]` cues in the script
- All sections from Module 1 slides README are present

**Step 3: Commit**

```bash
git add modules/module-03/slides/README.md
git commit -m "Add Module 3 slides README with structure and design guidelines"
```

---

### Task 8: Write the quiz question bank

**Files:**
- Create: `modules/module-03/resources/quiz-questions.md`
- Reference: `modules/module-01/resources/quiz-questions.md` (format pattern)
- Reference: `docs/plans/2026-02-24-module-03-design.md` (quiz design specs)

**Step 1: Write quiz header and first 10 questions (main bank)**

Follow Module 1 quiz format exactly:
- Quiz Overview block (number, types, passing score, attempts, time limit, resources)
- Question Bank header
- Each question: numbered heading, bold question text, A/B/C/D options, correct answer, explanation

**Question distribution for main bank (10 questions):**
- Q1-Q2: Section 2 (enabling technologies -- identify the four layers, categorize a technology)
- Q3-Q4: Section 3 (data types -- classify data type, data quality tradeoffs)
- Q5-Q7: Section 4 (platforms -- identify Azure DT capability, GIS role, FME function, Unreal Engine use)
- Q8-Q9: Section 5 (integration -- edge vs cloud, interoperability challenge, open standards)
- Q10: Section 6 (synthesis -- given scenario, pick the right combination)

All questions must use AEC-contextualized scenarios per design doc.

**Step 2: Write 12+ additional practice questions**

Following Module 1 pattern (additional questions section):
- More application-oriented questions
- Scenario-based: "A construction firm wants to..." / "A facility manager needs to..."
- Cover all four platforms and all data type categories
- Include at least 2 challenging questions requiring synthesis across sections

**Step 3: Write quiz implementation notes**

Follow Module 1 format:
- Question pool strategy
- Scoring (each question worth 10 points, 100 total, 70% passing)
- Feedback settings
- Time recommendations
- Question distribution by topic
- Difficulty balance (~50% easy, ~35% medium, ~15% challenging)

**Step 4: Write study tips and common mistakes**

Follow Module 1 format. Common mistakes specific to Module 3:
- Confusing platform roles (e.g., thinking GIS and BIM do the same thing)
- Underestimating the integration challenge
- Thinking one platform can do everything
- Confusing edge computing with cloud computing
- Mixing up data types (real-time vs static vs event-driven)

**Step 5: Verify quiz**

Check that:
- Total questions >= 22 (10 main + 12 additional)
- All four platforms appear in at least one question each
- All three data types appear in at least one question each
- Difficulty distribution matches design: ~50% easy, ~35% medium, ~15% challenging
- Every question has a correct answer and explanation
- No questions reference EDL or GATE

**Step 6: Commit**

```bash
git add modules/module-03/resources/quiz-questions.md
git commit -m "Add Module 3 quiz question bank with 22+ AEC-contextualized questions"
```

---

### Task 9: Write the readings and resources

**Files:**
- Create: `modules/module-03/resources/readings.md`
- Reference: `modules/module-01/resources/readings.md` (format pattern)
- Reference: `docs/plans/2026-02-24-module-03-design.md` (readings specs)

**Step 1: Write required readings section**

Follow Module 1 readings format. Each reading has: bold title, description, focus area, reading time, key takeaways.

Required readings (~45 minutes total):
1. Azure Digital Twins overview for AEC -- what it does, twin graph concept, AEC applications
2. GIS in digital twins -- geospatial context for built environment
3. Data management for digital twins -- data types, quality, flow patterns
4. Integration challenges in AEC digital twins -- interoperability, standards landscape

**Step 2: Write supplementary readings**

Categories matching Module 1 pattern:
- Academic Papers (IoT in AEC, cloud architecture for digital twins)
- Industry Reports (platform vendor overviews, market analysis)
- Case Studies (real AEC digital twin deployments using the platforms discussed)

**Step 3: Write video resources, interactive resources, key definitions**

Follow Module 1 format:
- Video resources: platform demo videos, AEC digital twin showcase videos
- Interactive resources: Azure Digital Twins documentation, FME community hub, buildingSMART resources
- Key definitions: all terms from the Module 3 Key Terms list

**Step 4: Write study guide, reading strategy, discussion prompts**

Follow Module 1 format:
- Study guide: key questions to consider while reading
- Reading strategy: minimum (45 min), recommended (1.5 hrs), deep dive (3+ hrs)
- Discussion prompts: building-specific, platform-comparison, integration-challenge oriented

**Step 5: Verify readings**

Check that:
- All four platforms have at least one reading resource
- Required readings total ~45 minutes
- Format matches Module 1 readings exactly
- Discussion prompts include the one from the design doc
- No references to EDL or GATE

**Step 6: Commit**

```bash
git add modules/module-03/resources/readings.md
git commit -m "Add Module 3 readings with platform-specific and integration resources"
```

---

### Task 10: Final review and cross-reference check

**Files:**
- Review: all files in `modules/module-03/`
- Reference: `docs/plans/2026-02-24-module-03-design.md`
- Reference: `LEARNING_OUTCOMES.md` lines 118-129
- Reference: `SYLLABUS.md` lines 106-132

**Step 1: Cross-reference design doc**

Verify every section in the design doc is implemented in the script. Check:
- All 6 sections present with correct content
- Recurring building scenario appears in Sections 1, 3, 4, 5, 6
- Key takeaways stated in Sections 3 and 5
- Module 4 preview in Section 6

**Step 2: Cross-reference learning outcomes**

Verify all 7 learning outcomes from LEARNING_OUTCOMES.md (Module 3) are:
- Listed in README.md learning objectives
- Covered in the script content
- Assessed in at least one quiz question

**Step 3: Cross-reference syllabus**

Verify Module 3 content matches SYLLABUS.md:
- Duration ~28 minutes
- All listed sections present
- Deliverables match (ungraded quiz + graded quiz)

**Step 4: Consistency check**

- All files use "February 2026" as last updated date
- No references to EDL or GATE in any file
- AEC focus maintained throughout
- Building scenario is consistent across files
- Key terms are consistent between README and readings

**Step 5: Commit any fixes**

If any inconsistencies found, fix them and commit:

```bash
git add modules/module-03/
git commit -m "Fix cross-reference inconsistencies in Module 3 content"
```
