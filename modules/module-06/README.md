# Module 6: Expert Perspectives & Implementation

**Week 6 · about 46 minutes of video · 2 to 2.5 hours in total**

The chemistry building's twin works, and Alex wants to take it to all twenty buildings on campus by 2028. This module tests that plan from three sides: technology and money (an interview with Steve Brown), people (an interview with Navid Christensen) and the city (a video on data spaces, with Robin's district heating request). Then it turns the plan into a phased roadmap with gates and named roles, which is the core of Capstone 2.

## Learning outcomes

By the end of this module, you will be able to:
- **MLO6.1** Evaluate real-world digital twin implementations critically (supports LO4, LO8)
- **MLO6.2** Synthesize expert insights into implementation considerations (supports LO5, LO8)
- **MLO6.3** Develop a phased digital twin implementation roadmap (supports LO8)

## Videos

| Video | Title | Length | What happens |
|---|---|---|---|
| 6.1 | Alex's proposal | 3 min | "Twenty buildings by 2028", tested from three sides. What to listen for. |
| 6.2 | Steve Brown | 16 min | Interview (Head of Digital Twins, Sweco), with a short lead-in and lead-out: twin 1 buys the platform, and after that the effort per twin falls towards zero. |
| 6.3 | Navid Christensen | 14 min | Interview (architect, White Arkitekter): people as part of the system, Södra Förstadsgatan in Malmö rebuilt for bikes, and what a social twin needs to succeed. |
| 6.4 | Sharing with the city | 5 min | Robin asks for the campus's heat demand. One big database or a data space? |
| 6.5 | From insights to a roadmap | 6 min | Alex's campus in five phases (define, shadow, close the loop, roll out, federate), who owns and who runs the twin, and the template for your own. |
| 6.6 | Recap | 2 min | The plan that passes all three tests, and the hand-off to Module 7. |

## The cast

- **Alex**, facility manager. Runs the campus twin and acts on it.
- **Sam**, digital twin developer on the university's digital team. Builds and updates it.
- **Robin**, energy planner at the city. Wants campus heat data for the 2035 district heating plan.

## Animations

| Scene | Video | Shows |
|---|---|---|
| `m06-expert-lenses` | 6.1, 6.6 | Alex's plan through three lenses; only the overlap works |
| `m06-lifecycle-twin` | 6.2 | Cutaway in Steve's interview: design, build, operate, change on the new wing; twins often start at the end |
| `m06-bridge-cameras` | 6.2 | Cutaway in Steve's interview: the bridge cameras whose blind spot was caught in the model before go-live |
| `m06-cost-per-twin` | 6.2 | Cost per building falls as the ontology and pipelines are reused; tactical vs strategic |
| `m06-street-shared` | 6.3 | Cutaway in Navid's interview: fragmented information about one street brought into a shared map |
| `m06-street-rhythms` | 6.3 | Cutaway in Navid's interview: the twin updates daily (fences), weekly (deliveries), monthly (clinic) |
| `m06-human-layer` | 6.3 | The twin says all is well; people say otherwise; silent data |
| `m06-data-spaces` | 6.4 | One central database vs a data space with connectors and usage rules |
| `m06-roadmap` | 6.5 | Five phases with goals, gates and roles, then the empty template |
| `m06-who-owns-who-runs` | 6.5 | Owner, operator, builder and who else is in the loop; Module 2's handover rule |

## Activities and assessment

- **Reflection questions** (required to pass; counts towards participation): `resources/reflection-questions.md`
- **Roadmap sketch** for your capstone case, using the template from video 6.5 (goes into Capstone 2)
- **Discussion forum:** which interview is closest to your own work?
- **Capstone 1 is due** at the end of this week. **Capstone 2 is released** this week (intro and instructions videos, starter kit) and is due at the end of week 7.
- No graded quiz in this module.

## Connections

- **Back:** Module 1's "who pays?" and "shadow before twin" (Steve, roadmap phases 2 and 3); Module 2's federated twins and handover rule (6.4, 6.5); Module 3's data quality (roadmap gate 2); Module 4's district heating request (6.4); Module 5's "twin the process" and ontology reuse (Steve).
- **Forward:** Module 7 picks up who closes the loop when AI acts (roadmap gate 3), vendor lock-in (Steve's reuse), the Data Act and data spaces (6.4), and "have a roadmap, and people who own it" (6.5).

## Files

```
module-06/
├── README.md                 this file
├── script.md                 presenter script for all six videos
├── resources/
│   ├── readings.md
│   └── reflection-questions.md
└── slides/
    ├── build_module06.py     builds the deck from script.md and the animations
    ├── roadmap-template.pptx the empty roadmap for learners (local only)
    └── module-06.pptx        (local only)
```

The `.pptx` files are git-ignored and shared through PowerPoint.

*Last updated: 31 October 2026*
