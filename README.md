<p align="center">
  <img src="resources/images/readme/course.png" alt="A city block in purple and white, with one building drawn again beside it as a dotted wireframe twin" width="720">
</p>

<h1 align="center">Digital Twins in Architecture, Engineering &amp; Construction</h1>

<p align="center">
  A seven-week online course by <b>Chalmers University of Technology</b> and the <b>Digital Twin Cities Centre (DTCC)</b>
</p>

> **Archive.** Development of this course finished in December 2026. This repository is kept as a public record of how the course was built: scripts, decks, animations, readings, quizzes and the tools behind them. It is not where learners take the course, and it is no longer updated.

## Welcome

**How is this building actually doing?** That's the question a digital twin helps answer.

In this course you learn what a digital twin is and what it isn't, when one is worth building, how it's put together from sensors, platforms, spatial data and ontologies, and how to plan a real project, from why you're doing it to who builds and runs it. We also look at where AI fits in, and where it shouldn't decide.

The whole course follows one university campus and three people who work with its twin:

- **Alex**, the facility manager who uses the twin
- **Sam**, the digital twin developer who builds it
- **Robin**, the city energy planner who plans district heating with it

We follow one building from design and construction through decades of use, and show the same ideas on building sites, bridges and districts.

| | |
|---|---|
| **Length** | 7 weeks, one module a week |
| **Time** | About 3 to 4 hours a week |
| **Level** | Beginner to intermediate. No coding needed. |
| **For** | Facility managers, architects, BIM specialists, digital twin developers, city planners, and AEC students and researchers |
| **Prerequisites** | A basic idea of what BIM is. Knowing the AEC industry helps but isn't required. |
| **Assessment** | 6 quizzes, 2 capstone projects, a reflection and forum participation |
| **Certificate** | From Chalmers and DTCC, at 70% overall |

## Modules

<table>
  <tr>
    <td align="center" width="25%"><a href="modules/module-00/"><img src="resources/images/readme/m0.png" alt="Module 0" width="200"></a><br><b>0 · How this course works</b><br><sub>Before week 1</sub></td>
    <td align="center" width="25%"><a href="modules/module-01/"><img src="resources/images/readme/m1.png" alt="Module 1" width="200"></a><br><b>1 · Introduction and context</b><br><sub>Week 1 · Quiz 1</sub></td>
    <td align="center" width="25%"><a href="modules/module-02/"><img src="resources/images/readme/m2.png" alt="Module 2" width="200"></a><br><b>2 · Understanding digital twin concepts</b><br><sub>Week 2 · Quiz 2</sub></td>
    <td align="center" width="25%"><a href="modules/module-03/"><img src="resources/images/readme/m3.png" alt="Module 3" width="200"></a><br><b>3 · Technologies and platforms</b> 🤖<br><sub>Week 3 · Quiz 3</sub></td>
  </tr>
  <tr>
    <td align="center"><a href="modules/module-04/"><img src="resources/images/readme/m4.png" alt="Module 4" width="200"></a><br><b>4 · Spatial data and multi-scale twins</b><br><sub>Week 4 · Quiz 4</sub></td>
    <td align="center"><a href="modules/module-05/"><img src="resources/images/readme/m5.png" alt="Module 5" width="200"></a><br><b>5 · Data, ontologies and integration</b> 🤖<br><sub>Week 5 · Quiz 5 · Capstone 1 out</sub></td>
    <td align="center"><a href="modules/module-06/"><img src="resources/images/readme/m6.png" alt="Module 6" width="200"></a><br><b>6 · Expert perspectives and implementation</b><br><sub>Week 6 · Reflection · Capstone 1 due · Capstone 2 out</sub></td>
    <td align="center"><a href="modules/module-07/"><img src="resources/images/readme/m7.png" alt="Module 7" width="200"></a><br><b>7 · Future trends and wrap-up</b> 🤖<br><sub>Week 7 · Quiz 7 · Capstone 2 due</sub></td>
  </tr>
</table>

🤖 marks the modules with an AI section. The two capstones are in [`modules/capstones/`](modules/capstones/).

## Learning outcomes

After the course, you will be able to:

1. Describe the fundamental concept of a digital twin within the AEC field.
2. Differentiate between a digital model, a digital shadow and a digital twin by their data flows and level of integration.
3. Explain the key international standards (ISO, DIN, OGC) and EU rules that shape digital twins.
4. Judge when and why a digital twin is worth developing for a specific use case, and when a simpler solution is enough.
5. Select the technical platforms, spatial data and human roles needed to implement a digital twin, and justify the choice.
6. Analyse data requirements across different scales (building, campus, urban).
7. Design digital twin ontologies for AEC applications.
8. Scope and specify complete digital twin projects with appropriate technologies and team structures.
9. Analyse where AI and machine learning add value in a digital twin, and what they require of data, semantics and governance.

Module-level outcomes are in [`LEARNING_OUTCOMES.md`](LEARNING_OUTCOMES.md).

## How a week works

Each module has a few short videos (about 25 to 40 minutes in total), about 45 minutes of guided reading, a forum activity where you apply the idea to a building or system you know, an ungraded practice quiz and a graded quiz. Module 6 is built around interviews with two practitioners: Steve Brown (Sweco) and Navid Christensen (White Arkitekter).

## Assessment

| Part | Weight | Details |
|---|---|---|
| Module quizzes | 40% | Six graded quizzes (Modules 1 to 5 and 7), five questions each, drawn from a pool. Up to 3 attempts. |
| Capstone 1: Ontology design | 25% | Released week 5, due end of week 6 |
| Capstone 2: Project specification | 30% | Released week 6, due end of week 7 |
| Participation | 5% | Module forums and the Module 6 reflection |

**Capstone 1** asks you to pick a physical system and one process it supports, write five competency questions, define the classes and relations, and check your questions against your diagram. **Capstone 2** asks you to specify a complete digital twin project: why, who, what (layer by layer, including any AI), data, roles and a phased plan. Each has a starter kit with a template, a worked example, the rubric and common mistakes.

## Course team

- **Sanjay Somanath**, Department of Architecture and Civil Engineering, Chalmers University of Technology (course responsible)
- **Vasilis Naserentin**, lead platform developer, Digital Twin Cities Centre
- **Nuri Sechkin**, presenter and course developer
- **Evgeny Shirinyan**, course development, GATE Institute, Sofia University
- **Desislava Petrova-Antonova**, course development, GATE Institute, Sofia University
- **Content partners:** Steve Brown (Sweco) and Navid Christensen (White Arkitekter)

## What's in this repository

| Where | What |
|---|---|
| [`SYLLABUS.md`](SYLLABUS.md) | The seven weeks, videos, activities and assessment |
| [`LEARNING_OUTCOMES.md`](LEARNING_OUTCOMES.md) | Course and module learning outcomes |
| [`GLOSSARY.md`](GLOSSARY.md) | The course's key terms |
| `modules/module-00/` … `module-07/` | One folder per module: script, readings, quizzes and the deck's build script |
| [`modules/capstones/`](modules/capstones/) | The two capstones, their videos and starter kits |
| `resources/templates/pptx/` | The Chalmers and DTCC PowerPoint template, style guide and build scripts |
| `resources/media/animations/` | The animated scenes, rendered to MP4 and embedded in the decks |
| `resources/media/logo/` | Logos |

The `.pptx` decks are built locally by each module's build script and are not stored here.

## Licence

Course content is [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) and code is MIT, except the expert interviews, the logos and third-party figures. See [`LICENSE.md`](LICENSE.md).

---

*Archived December 2026*
