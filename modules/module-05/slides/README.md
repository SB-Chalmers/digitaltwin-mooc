# Module 5: Slides Reference

## Overview

This document provides detailed descriptions for each slide in Module 5, enabling consistent slide creation and review.

**Total Slides:** 34 (including section dividers)  
**Duration:** 30 minutes  
**Style:** Consistent with Modules 1–4 branding (Chalmers University / Digital Twin Cities Centre)

---

## Slide Inventory

### Section 1: Module Introduction (Slides M05_S00–S02 + divider)

| Slide | Title | Description | Visual Elements |
|-------|-------|-------------|-----------------|
| M05_S00 | Digital Twin MOOC | Course-level title slide establishing continuity from Modules 1–4 | Full-bleed background; Chalmers/DTCC logos; presenter name and affiliation |
| M05_S01 | Module 05: Data, Ontologies, & Integration | Module title slide; positions this as the "structuring knowledge" module that bridges technology stack (M3/M4) with practical design | Module number badge; subtitle "Structuring what you know – from vocabulary to value"; partner logos |
| M05_S02 | What We'll Cover | Six-item overview: Ontologies, Designing, Standards, Integration, Creative modelling, Capstone 1 | Bullet list with bold headers; objectives slide class |
| – | Section Divider: Ontology-Driven Digital Twins | Section 01 divider | Section number "01"; subtitle "What makes structured knowledge different" |

### Section 2: Ontology-Driven Digital Twins (Slides M05_S03–S08 + divider)

| Slide | Title | Description | Visual Elements |
|-------|-------|-------------|-----------------|
| M05_S03 | The Naming Problem | Three representations of the same AHU – BMS code, analytics name, FM description – demonstrating why shared vocabulary matters | 3-column callout grid with icons (dns, analytics, person); warning callout |
| M05_S04 | Point-to-Point Integration | Quadratic scaling problem: every pair of systems needs a custom adapter; spaghetti integration after a few years | 2-column: list of adapter pairs + warning callout about quadratic scaling |
| M05_S05 | Ontology-Mediated Integration | Hub-and-spoke model: define shared vocabulary once, map each system once; O(n) vs O(n²) | 2-column: description + info callout; inline KaTeX for complexity notation |
| M05_S06 | What Is an Ontology? | Three elements: Classes (categories), Properties (attributes/relationships), Constraints (rules); formalised data dictionary | 3-column callout grid with examples for each element |
| M05_S07 | AEC Ontologies You Should Know | Four key ontologies: Brick Schema (operations), RealEstateCore (commercial RE/Azure), BOT (W3C spatial topology), SSN/SOSA (W3C sensors) | 2×2 callout grid; icons for each ontology; note about composability |
| M05_S08 | Why Ontologies Matter Over the Building Lifecycle | Three benefits: Flexibility (extend without breaking), Extensibility (update instances, keep structure), Reuse (same classes, new instances) | 3-column callout grid; info callout "Ontologies bend" |
| – | Section Divider: Creating an Ontology | Section 02 divider | Section number "02"; subtitle "A worked example: energy optimisation" |

### Section 3: Creating an Ontology (Slides M05_S09–S15 + divider)

| Slide | Title | Description | Visual Elements |
|-------|-------|-------------|-----------------|
| M05_S09 | The Most Common Mistake | Don't start from data tables (mirrors one system); instead start from processes (what must the twin do?) | 2-column: warning callout (data-first) vs info callout (process-first) |
| M05_S10 | Start From Processes | Four energy-optimisation processes: Monitor, Predict, Optimise, Detect – each drives concept discovery | 2×2 callout grid with numbered processes |
| M05_S11 | Deriving Concepts: Process 1 | Monitor energy by zone (Zone, Meter, serves) and by system (System, Equipment, belongsTo, measures) | 2-column with concept lists; info callout summarising derived concepts |
| M05_S12 | Deriving Concepts: Process 2 | Predict demand – needs OccupancySensor, WeatherStation, Schedule, Event and new relationships | 3-column callout grid with icons (groups, cloud, event) |
| M05_S13 | Drawing the ERD | Entity-relationship diagram for the worked example: Building → Storey → Zone → Points; Zone → AHU → System | ASCII-art ERD in code block; description of what it captures |
| M05_S14 | Five Principles for Good Ontologies | Start small, name clearly, document, reuse, validate with stakeholders | 2-column numbered list |
| M05_S15 | Incremental Versioning | V1 (spatial + HVAC), V2 (fault detection), V3 (IAQ); each extends without breaking; links to Capstone 1 | 3-column callout grid showing progressive versions |
| – | Section Divider: Data Integration | Section 03 divider | Section number "03"; subtitle "Connecting real data to your ontology" |

### Section 4: Data Integration (Slides M05_S16–S21 + divider)

| Slide | Title | Description | Visual Elements |
|-------|-------|-------------|-----------------|
| M05_S16 | From Vocabulary to Value | Transition: ontology without data = just vocabulary; the real work is connecting data sources | Warning callout; motivational framing |
| M05_S17 | Typical Data Sources | Five source categories: BMS, BIM, IoT sensors, External feeds, Maintenance records; each with format/frequency differences | 2-column tables listing sources and examples |
| M05_S18 | ETL: Extract → Transform → Load | Three-step pipeline: Extract (BACnet, MQTT, API, import), Transform (mapping + conversion), Load (graph DB, time-series DB, platform) | 3-column callout grid with icons (download, transform, upload) |
| M05_S19 | Mappings | Straightforward mappings (BMS point names) vs harder mappings (IFC classes); importance of explicit documentation | 2-column with examples; info callout about maintenance |
| M05_S20 | Data Quality Checklist | Four quality dimensions: Completeness, Consistency, Timeliness, Provenance | 2×2 callout grid with icons |
| M05_S21 | Batch vs. Streaming Integration | Batch (collect, then process; simpler; for non-critical timeliness) vs Streaming (process on arrival; for real-time); most twins use both | 2-column callout comparison |
| – | Section Divider: Creativity in Digital Twin Design | Section 04 divider | Section number "04"; subtitle "Beyond the asset list" |

### Section 5: Creativity in Digital Twin Design (Slides M05_S22–S26 + divider)

| Slide | Title | Description | Visual Elements |
|-------|-------|-------------|-----------------|
| M05_S22 | Beyond Asset-Centric Modelling | Most ontologies model physical things – the starting point but not the only way. Prompts alternative thinking | Minimal slide; sets up the creative section |
| M05_S23 | Process-Centric Modelling | Asset view ("there is an AHU") vs process view ("there is a CoolingProcess"); process view captures functional purpose and enables different queries | 2-column comparison with quotes; info callout |
| M05_S24 | Service-Oriented Modelling | People care about comfort, air quality, wayfinding – not equipment models; service concepts enable cost-per-m² and satisfaction analysis | 3-column callout grid (ComfortService, AirQualityService, WayfindingService) |
| M05_S25 | Cross-Domain Connections | Connect building twin to transport, energy markets, health domains; cross-domain is where most valuable insights hide; requires composable ontologies | 3-column callout grid with domain icons |
| M05_S26 | Relationships, Not Just Assets | Steve Brown quote; design ontologies around reasoning, questions, and decisions; Capstone 1 design prompts | Discussion slide class; quote block; prompt list |
| – | Section Divider: Module Recap | Section 05 divider | Section number "05"; subtitle "Bringing it all together" |

### Section 6: Module Recap (Slides M05_S27–S33)

| Slide | Title | Description | Visual Elements |
|-------|-------|-------------|-----------------|
| M05_S27 | Takeaway 1: Ontology-Driven Integration | Shared vocabulary, map once, scale linearly; flexible, extensible, reusable | Info callout |
| M05_S28 | Takeaway 2: Design From Processes | Start from use cases, derive concepts, build incrementally, reuse existing ontologies | Info callout |
| M05_S29 | Takeaway 3: Data Integration | ETL, mappings, quality dimensions; batch + streaming combination | Info callout |
| M05_S30 | Takeaway 4: Think Creatively | Process and service modelling; cross-domain connections; design for people | Info callout |
| M05_S31 | Capstone Project 1 | Brief: pick system, describe use cases, design ontology, draw ERD, identify data sources; due end of Week 6; rubric emphasis on clarity and coherence | 2-column: numbered brief + info callout rubric |
| M05_S32 | Looking Ahead | Module 6 preview (expert interviews); action checklist (readings, exercise, quiz, Capstone topic) | 2-column: M6 description + checklist |
| M05_S33 | End Screen | End-of-module slate; "See You in Module 6" | Title-module class; partner logos |

---

## Notes

- **Illustrations needed**: Several slides could benefit from custom illustrations (integration diagrams for S04/S05, ERD visualisation for S13, ETL pipeline for S18). These can be created as self-contained HTML files in `resources/media/illustrations/` following the PDT Style Guide.
- **Slide count**: 34 total (including 5 section dividers). Numbered slides: M05_S00–S33.
- **Sync notes**: Run `python tools/sync_notes.py 05` after editing script.md to inject presenter notes into slides.md.
