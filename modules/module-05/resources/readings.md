# Module 5: Readings

About 45 minutes of reading, plus the capstone starter kits in `modules/capstones/resources/`. The required readings support the four module learning outcomes. The reference section has what the videos only mention.

> **Before publishing:** check every link and DOI below.

> **Numbering:** slides cite readings as "Reading 5.N" (the number below). Keep the numbers and the `ref` keys stable; the deck builds check every slide footnote against them.

## Required

**1. How to build your first ontology (MLO5.2)** <!-- ref: noy2001 | Noy & McGuinness (2001) -->
Noy, N. F., & McGuinness, D. L. (2001). *Ontology Development 101: A guide to creating your first ontology.* Stanford Knowledge Systems Laboratory, KSL-01-05.
Still the friendliest introduction. Read sections 1 to 3: why build an ontology, and the step-by-step method, which starts from competency questions just as the five steps in the videos do. *About 20 minutes.*

**2. The building ontologies you'll reuse (MLO5.1, MLO5.2)** <!-- ref: rasmussen2021 | Rasmussen et al. (2021), BOT -->
Rasmussen, M. H., Lefrançois, M., Schneider, G. F., & Pauwels, P. (2021). BOT: The building topology ontology of the W3C Linked Building Data group. *Semantic Web, 12*(1), 143–161. https://doi.org/10.3233/SW-200385
Read the introduction and the section on the core classes (Site, Building, Storey, Space, Element). Then spend five minutes on brickschema.org and find AHU, Temperature_Sensor and Room. *About 15 minutes.*

**3. Why AI needs a knowledge graph (MLO5.4)** <!-- ref: pan2024 | Pan et al. (2024) -->
Pan, S., Luo, L., Wang, Y., Chen, C., Wang, J., & Wu, X. (2024). Unifying large language models and knowledge graphs: A roadmap. *IEEE Transactions on Knowledge and Data Engineering, 36*(7), 3580–3599. https://doi.org/10.1109/TKDE.2024.3352100
Read the introduction and the section on knowledge graphs enhancing LLMs. Skip the technical detail. Look for the reasons grounding reduces made-up answers. *About 10 minutes.*

## Optional

**4. Semantic web in AEC, an overview (optional)** <!-- ref: pauwels2017 | Pauwels et al. (2017) -->
Pauwels, P., Zhang, S., & Lee, Y.-C. (2017). Semantic web technologies in AEC industry: A literature overview. *Automation in Construction, 73*, 145–165.

**5. Brick (optional)** <!-- ref: balaji2016 | Balaji et al. (2016), Brick -->
Balaji, B., et al. (2016). Brick: Towards a unified metadata schema for buildings. In *Proceedings of the 3rd ACM International Conference on Systems for Energy-Efficient Built Environments (BuildSys '16)*, 41–50. https://doi.org/10.1145/2993422.2993577

**6. Sensors and observations (optional)** <!-- ref: janowicz2019 | Janowicz et al. (2019), SOSA -->
Janowicz, K., Haller, A., Cox, S. J. D., Le Phuoc, D., & Lefrançois, M. (2019). SOSA: A lightweight ontology for sensors, observations, samples, and actuators. *Journal of Web Semantics, 56*, 1–10.

**7. RealEstateCore (optional)** <!-- ref: hammar2019 | Hammar et al. (2019), RealEstateCore -->
Hammar, K., Wallin, E. O., Karlberg, P., & Hälleberg, D. (2019). The RealEstateCore ontology. In *The Semantic Web – ISWC 2019*, LNCS 11779, 130–145. Springer. https://doi.org/10.1007/978-3-030-30796-7_9

**8. Where competency questions come from (optional)** <!-- ref: gruninger1995 | Grüninger & Fox (1995) -->
Grüninger, M., & Fox, M. S. (1995). Methodology for the design and evaluation of ontologies. *IJCAI-95 Workshop on Basic Ontological Issues in Knowledge Sharing.*

**9. Where ERDs come from (optional)** <!-- ref: chen1976 | Chen (1976) -->
Chen, P. P.-S. (1976). The entity-relationship model: Toward a unified view of data. *ACM Transactions on Database Systems, 1*(1), 9–36.

## Reference: what the videos only mention

**Standards you'll meet**
- **RDF and OWL** (W3C): the languages most ontologies are written in. RDF states facts as subject, predicate, object; OWL adds classes and rules on top.
- **bSDD** (buildingSMART Data Dictionary): shared definitions of building terms and properties, linked to IFC.
- **ISO 21597-1:2020** (Information container for linked document delivery, ICDD): a way to package documents and models, for example a BIM model and its specifications, with the links between them.
- **DTDL** (Digital Twins Definition Language, Microsoft): a *format* for writing twin models, used by Azure Digital Twins (Module 3). RealEstateCore is published in DTDL. Brick, BOT and REC are *vocabularies*; DTDL, like OWL, is a way to write them down.

**Which ontology at which scale**

| Scale | Design and construction | Operation | Glue across scales |
|---|---|---|---|
| Building | IFC | Brick, RealEstateCore | BOT, SOSA |
| Campus | IFC + BOT | Brick, RealEstateCore, NGSI-LD | BOT, SOSA |
| City and district | CityGML (Module 4) | NGSI-LD, SAREF4CITY | SOSA |
| Infrastructure | IFC 4.3 (bridges, roads, rail) | SOSA for structural sensors | SOSA |

IFC also covers construction as a process: work schedules and tasks (IfcWorkSchedule, IfcTask) can be linked to the parts of the model they build, which is how a construction twin compares planned with actual.

## Activities

Both activities are optional. The guided sketch is the best warm-up for Capstone 1.

**Guided exercise: the Lab 3 sketch (optional, about 20 minutes)**
Take the process "find a room that suits you". Using the five steps, write three competency questions, list the classes and relations they need, and draw a small ERD (pen and paper is fine). Then compare with the model answer in the [Capstone 1 starter kit](../../capstones/resources/capstone-1-starter-kit.md).

**Critique an AI-drafted ontology (optional, about 15 minutes)**
Here is the draft an assistant made from three years of complaint tickets, as in video 5.7:

- Classes: Room, Complaint, Draught, Temperature, Lab, Ticket, User, Building
- Relations: Room *isAbout* Complaint; Complaint *hasTemperature* Temperature; Lab *isA* Room; Draught *isA* Room; User *submits* Complaint; Ticket *sameAs* Complaint

Find at least four problems. (Hints: is everything a real kind of thing? Is every relation the right way round? Is anything duplicated? Does anything conflict with what the twin should store about people?) Post your list in the forum.

**Forum: week 5 checkpoint (encouraged)**
Post your Capstone 1 system, its process and how you'd measure it, five competency questions, and a first sketch. Comment on two other posts: is the process clear, and could the ontology answer the questions?

## Key terms

*New this module, in the order they come up. All terms: [course glossary](../../../GLOSSARY.md).*

- **Twin the process:** Model the process a building supports (with its purpose and measure), not only the assets in it.
- **Ontology:** A shared, written-down vocabulary of the kinds of things in a domain (classes), how they relate (properties) and the rules they follow.
- **Class, property and rule:** A kind of thing (Room); a link between things or a value on a thing (a booking is for a room); something that must hold and can be checked.
- **Competency question:** A question the ontology must be able to answer; the starting point for design and the test at the end.
- **ERD (entity relationship diagram):** Boxes for entities, named lines for relations, marks for cardinality.
- **Cardinality:** How many of one thing can relate to another (one room, many bookings).
- **BOT, Brick, SOSA, RealEstateCore:** Published ontologies to reuse for building topology, equipment and points, sensors and observations, and real estate such as bookings.
- **Knowledge graph:** An ontology filled with real instances and data.
- **ETL:** Extract, transform, load: moving data from a source system into the twin through a mapping. Needed when the source doesn't share the twin's vocabulary, so each mapping is upkeep.
- **Mapping:** The rule that turns a field in a source system into a class or property in the ontology.
- **Privacy by design:** Leaving out personal data the twin doesn't need, at the point where it comes in, rather than removing it later.
- **Data quality checks:** Four checks where data is joined: completeness, consistency, timeliness and provenance.
- **Batch / streaming:** Data loaded at intervals, or as it happens. Pick the speed from the decision it supports.
- **Grounding:** Making an AI model answer from a trusted source, such as the twin's graph, and show where each fact came from.

---

*Version 2 · 31 October 2026 · replaces the March list*
