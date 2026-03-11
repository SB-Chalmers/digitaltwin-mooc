# Module 5: Data, Ontologies, & Integration – Video Script

**Target Duration:** 30 minutes  
**Module:** 5 of 7  
**Topic:** Data, Ontologies, & Integration  
**Presenter:** Sanjay  
**Content Partner:** Steve Brown

> **Slide Syntax**: `[SLIDE: MXX_SYY]` markers indicate when a slide should appear.
> Text between consecutive markers is the presenter script for that slide.
> Run `python tools/sync_notes.py 05` to inject notes into slides.md.

---

## Section 1: Module Introduction [0:00–2:00]

### Script

[SLIDE: M05_S00]

Welcome back. We've covered a lot of ground so far. In Modules 1 and 2, we defined what digital twins are and how to evaluate them. In Module 3, we looked at the technology stack – sensors, platforms, cloud computing. In Module 4, we explored spatial data and multi-scale considerations.

[SLIDE: M05_S01]

Now we get to the part that separates a genuinely useful digital twin from an expensive data dashboard: **how you structure what you know.**

Because here's the thing – having sensors and platforms and spatial data is necessary, but it's not sufficient. If your data sits in disconnected tables and proprietary formats, you end up with the same silo problem we talked about in Module 1. You've just moved the silos to the cloud.

[SLIDE: M05_S02]

This module is about **ontologies** – formal structures that describe the concepts in your domain and the relationships between them. By the end, you'll understand what ontology-driven digital twins are, how to design one yourself, and how to connect real data sources to it.

We'll also make the social layer explicit: a robust twin models not only assets and sensors, but also actors, roles, competences, and decision rights.

This also sets up **Capstone Project 1**, which we'll release at the end of this week. You'll design an ontology for an AEC digital twin – so pay close attention to the worked example.

Let's start with a question: what goes wrong when you don't have an ontology?

---

## Section 2: What Makes Ontology-Driven Digital Twins Different? [2:00–8:00]

### Script

[SLIDE: M05_S03]

Imagine you're integrating a building management system with an energy analytics platform. The BMS calls things "AHU-3A" and stores temperature in Fahrenheit. The analytics platform expects "Air Handling Unit 3" and Celsius. A facility manager asks for "the big air handler on the third floor."

Same thing. Three different names. Three different representations.

And often, a fourth mismatch: different assumptions about who is allowed to act and what competence is required.

[SLIDE: M05_S04]

The traditional approach is point-to-point integration. You write custom code to translate between every pair of systems. BMS to analytics: one adapter. Analytics to visualisation: another adapter. BMS to the energy model: yet another.

This works. Until it doesn't. Add a new system and you need new adapters for every existing system. Change the BMS and every adapter that touches it breaks. After a few years you end up with what developers call "spaghetti integration" – a tangle of custom connectors that nobody fully understands and nobody wants to touch.

[SLIDE: M05_S05]

An ontology solves this differently. Instead of translating between every pair of systems, you define a shared vocabulary – a common set of concepts and relationships – and you map each system to that vocabulary once.

The BMS maps "AHU-3A" to the ontology concept "AirHandlingUnit." The analytics platform does the same. Now any system that speaks the ontology can find the air handling unit without knowing how any other system refers to it.

This is the fundamental difference. Point-to-point scales quadratically – every new system multiplies the integration burden. Ontology-mediated integration scales linearly – each new system just needs one mapping.

[SLIDE: M05_S06]

So what actually is an ontology? Let's be concrete.

An ontology defines three things:

**Classes** – categories of things. Room, Sensor, HVACZone, Building, Occupant, Role, Competence.

**Properties** – attributes and relationships. A Room *hasArea*, a Sensor *measures* a quantity, an HVACZone *contains* Rooms, a Decision *requiresCompetence*.

**Constraints** – rules about what's valid. Every Sensor must be *locatedIn* exactly one Room. Every HVACZone must *servedBy* at least one AirHandlingUnit.

That's it. Classes, properties, constraints. It's essentially a formalised data dictionary with rules.

[SLIDE: M05_S07]

Now, you don't have to invent this from scratch. Several well-established ontologies exist for AEC and buildings.

**Brick Schema** is an open-source ontology for describing buildings, their subsystems, and the points – sensors, setpoints, commands – that connect them. It was developed specifically for building operations: energy management, fault detection, occupant comfort.

**RealEstateCore** is a smart-building ontology used with Azure Digital Twins. It covers spaces, assets, sensors, and business capabilities. It's designed for the commercial real estate sector and is authored in DTDL – the Digital Twins Definition Language from Microsoft.

**BOT** – the Building Topology Ontology from W3C – focuses on spatial structure. It defines Building, Storey, Space and the containment relationships between them. It's intentionally minimal so other ontologies can extend it.

**SSN/SOSA** – also W3C – cover sensors, observations, sampling, and actuation in a domain-independent way. They work at building, campus, or city scale.

You don't have to pick one. In practice, you combine elements from several – Brick for HVAC concepts, BOT for spatial structure, SOSA for sensor descriptions. Ontologies are designed to be composable.

One more thing worth knowing: **DTDL** – the Digital Twins Definition Language – is Microsoft's JSON-LD based modelling language for defining digital twin ontologies. It's how you express interfaces, properties, telemetry, and relationships in Azure Digital Twins. RealEstateCore, the open building ontology, and the open energy-grid ontology are all authored in DTDL. Think of DTDL as the **format** for expressing ontologies, while Brick, REC, and BOT are the **vocabularies**. Microsoft has published several open DTDL ontologies on GitHub – for buildings, energy grids, and smart cities – that you can adopt or extend. If you're working in the Azure ecosystem, DTDL is your starting point.

[SLIDE: M05_S07b]

Let's zoom out and see how these ontologies map to different scales and lifecycle stages.

At the **building** scale, IFC from buildingSMART covers design and construction data, while Brick and RealEstateCore handle operations.

At the **campus** scale, you often compose IFC models with BOT for cross-building topology, and add NGSI-LD for smart campus context data.

At the **city and district** scale, CityGML – which you explored in Module 4 for spatial Level of Detail – also works as an ontology. It defines semantic classes for buildings, terrain, transportation, and vegetation. For operational city data, NGSI-LD and Saref4City provide context management.

At the **infrastructure** scale – bridges, roads, tunnels – IFC Infrastructure and InfraGML cover design, while SSN/SOSA handles structural health sensors.

Notice that SSN/SOSA and BOT sit across all rows. They're scale-independent glue ontologies, designed to compose with domain-specific ones. That's the power of the W3C approach: modular, composable, reusable.

[SLIDE: M05_S08]

Why does this matter beyond tidiness?

Three reasons.

**Flexibility.** When you add a new use case – say, indoor air quality monitoring on top of energy management – you extend the ontology with IAQ concepts. The existing energy model doesn't break. You're adding to a structure, not rewriting it.

**Extensibility.** The building gets renovated. New equipment replaces old equipment. You update the instances – "this AHU was decommissioned, that one was installed" – but the ontology structure stays the same.

**Reuse.** You designed an ontology for Building A. Building B has similar systems. You reuse the ontology classes and just create new instances. The second building is cheaper and faster to set up.

These are the properties that make ontology-driven digital twins viable over the decades-long lifecycle of a building. Hardcoded integrations are brittle. Ontologies bend.

---

## Section 3: Creating an Ontology [8:00–16:00]

### Script

[SLIDE: M05_S09]

Alright, so how do you actually create an ontology? Where do you start?

Here's the most common mistake: people start from the data. They look at their database tables and try to turn each table into an ontology class. Don't do this. You'll end up with an ontology that mirrors the structure of one particular system rather than the structure of your domain.

[SLIDE: M05_S10]

Start from **processes**. Ask: what does this digital twin need to *do*? What questions does it need to answer?

Let me walk through an example. Say you're building a digital twin for energy optimisation in a commercial office building. The key processes might be:

1. **Monitor energy consumption** by zone and system
2. **Predict demand** based on occupancy, weather, and schedule
3. **Optimise HVAC setpoints** to reduce energy while maintaining comfort
4. **Detect faults** – equipment performing outside expected parameters

Each of these processes tells you what concepts you need.

[SLIDE: M05_S11]

Let's unpack Process 1: Monitor energy consumption by zone and system.

To monitor energy "by zone," you need: **zones** (spatial regions of the building), **meters** (devices that measure energy), and a relationship that says which meter serves which zone.

To monitor "by system," you need: **systems** (HVAC, lighting, plug loads), **equipment** belonging to those systems, and meters associated with equipment.

So from this one process, you already need the concepts: Zone, Meter, System, Equipment, and the relationships *serves*, *belongsTo*, *measures*.

[SLIDE: M05_S12]

Now Process 2: Predict demand based on occupancy, weather, and schedule.

You need: **occupancy data** – either from sensors (occupancy counters) or from a schedule. **Weather data** – temperature, solar radiation. **Schedule** – when is the building occupied? Are there events?

New concepts: OccupancySensor, WeatherStation, Schedule, Event, OperatorRole. New relationships: Zone *hasOccupancySensor*, Building *hasWeatherStation*, Zone *followsSchedule*, ControlAction *performedByRole* OperatorRole.

See the pattern? Each process adds concepts and connections. The ontology grows organically from the use cases.

[SLIDE: M05_S13]

Here's where you draw it out. An entity-relationship diagram – an ERD – is the standard way to visualise ontology structure. You draw boxes for classes, lines for relationships, and annotate them with properties and cardinalities.

For our example, the ERD might look like this:

- **Building** *contains* **Storey** *contains* **Zone**
- **Zone** *servedBy* **AirHandlingUnit** *partOf* **HVACSystem**
- **Zone** *hasPoint* **TemperatureSensor**, **OccupancySensor**, **EnergyMeter**
- **Building** *hasPoint* **WeatherStation**
- **Zone** *followsSchedule* **OccupancySchedule**

That's already a useful ontology. It captures spatial structure, HVAC topology, and the sensor/meter landscape. It answers the questions your processes need answered.

[SLIDE: M05_S14]

A few practical principles for building good ontologies:

**Start small.** Don't try to model everything. Model what your use cases need. You can always extend later.

**Name things clearly.** Use names that a domain expert would recognise. "AirHandlingUnit" – not "AHU" or "Entity47." The ontology should be readable by people, not just machines.

**Document as you go.** Every class and property should have a human-readable description. "TemperatureSensor: A sensor that measures dry-bulb air temperature in a zone. Unit: °C."

**Reuse where possible.** If Brick Schema already defines `Brick:Temperature_Sensor` and it fits your needs, use it. Don't reinvent the wheel.

**Validate with stakeholders.** Show your ERD to the facility manager, the BMS engineer, the energy analyst. Do the concepts match how they think about the building? If not, iterate.

[SLIDE: M05_S15]

One more thing. Ontologies aren't static. They evolve with the building and with your understanding. The first version won't be perfect – and it shouldn't be. Build it incrementally:

- **Version 1**: Core spatial structure and HVAC topology – enough for energy monitoring
- **Version 2**: Add fault detection concepts – alarm types, thresholds, severity levels
- **Version 3**: Add indoor air quality – CO₂ sensors, ventilation rates, air quality indices

Each version extends the previous one without breaking it. That's the power of a well-designed ontology.

This incremental approach is also exactly what you'll do in Capstone Project 1. You'll design Version 1 of an ontology for a digital twin of your choosing. We'll give you the brief at the end of this module.

---

## Section 4: Data Integration Principles [16:00–22:00]

### Script

[SLIDE: M05_S16]

So you've designed your ontology. Now what? An ontology without data is just a vocabulary. The real work is connecting actual data sources to those ontology concepts.

[SLIDE: M05_S17]

In a typical building digital twin, you're dealing with multiple data sources:

- **BMS** – the building management system, providing sensor readings, setpoints, equipment status
- **BIM** – the design model, providing geometry, spatial relationships, equipment specifications
- **IoT sensors** – additional sensors beyond the BMS (air quality, occupancy counters, energy submeters)
- **External feeds** – weather services, energy price APIs, occupancy calendars
- **Maintenance records** – work orders, inspection logs, equipment history

Each of these has its own format, its own naming conventions, its own update frequency. The ontology serves as the common schema that unifies them.

[SLIDE: M05_S18]

The integration process has three steps. You might have heard this called **ETL** – Extract, Transform, Load.

**Extract** – pull data out of each source system. This could be a real-time stream from the BMS via BACnet or MQTT, a periodic API call to the weather service, or a one-time import from the BIM model.

**Transform** – map the raw data to ontology concepts. "AHU-3A" becomes an instance of `AirHandlingUnit`. Temperature reading "72.4°F" becomes a value for `TemperatureSensor.measurement` converted to 22.4°C. Timestamps get normalised to UTC.

**Load** – store the transformed data in a form that the digital twin can query. This might be a graph database (like Neo4j or Amazon Neptune), a time-series database (like InfluxDB or TimescaleDB), or a platform-specific store (like Azure Digital Twins).

[SLIDE: M05_S19]

The transform step is where the ontology does its work. You're creating **mappings** – rules that say "this field in this source corresponds to this property of this class in the ontology."

Some mappings are straightforward: BMS point "AHU3A_SAT" → `SupplyAirTemperatureSensor` *locatedIn* `AirHandlingUnit_3A`. The sensor name tells you what it is and where it belongs.

Others are harder. The BIM model might use IFC classes like `IfcSpace` and `IfcBuildingStorey`, which need to be mapped to your ontology's `Zone` and `Storey` concepts. The relationship structure might differ – IFC uses spatial containment (`IfcRelContainedInSpatialStructure`), while your ontology might use a simpler `containedIn` property.

The key is to document these mappings explicitly. They're part of your digital twin's configuration, and they need to be maintained when source systems change.

[SLIDE: M05_S20]

Data quality is a constant concern. Some practical considerations:

**Completeness** – are you getting all the data you need? Missing sensors, disconnected feeds, silent equipment? Build checks that verify expected data sources are active.

**Consistency** – do values make sense? A temperature reading of 500°C from an office sensor is obviously wrong. Set validation ranges. Flag anomalies.

**Timeliness** – is data arriving when you expect it? A sensor that stopped reporting three days ago looks like zero occupancy. Distinguish "no data" from "value is zero."

**Provenance** – where did each piece of data come from, and when? If you're making decisions based on data, you need to be able to trace it back to its source. This matters for debugging, for auditing, and for building trust with stakeholders.

[SLIDE: M05_S21]

One more pattern worth knowing: the difference between batch and streaming integration.

**Batch** processing collects data over a period, then processes it all at once. Import last month's energy data. Update the BIM model quarterly. Generate a weekly fault report. This is simpler to implement and appropriate for use cases where timeliness isn't critical.

**Streaming** processing handles data as it arrives, in real time. Sensor reading comes in, gets transformed, gets stored, gets analysed, within seconds. This is essential for use cases like real-time optimisation or fault detection.

Most digital twins use a combination. Streaming for live operational data. Batch for bulk historical imports, model updates, and analytics.

---

## Section 5: Creativity in Digital Twin Design [22:00–27:00]

### Script

[SLIDE: M05_S22]

Now, I want to step back from the technical details for a moment and talk about something that doesn't get enough attention: **creativity in digital twin design.**

Most ontologies you see in the wild are asset-centric. They model physical things – buildings, rooms, equipment, sensors. That's the obvious starting point, and it's important. But it's not the only way to think.

[SLIDE: M05_S23]

Consider modelling **processes** rather than just assets.

An asset-centric view says: "There is an AirHandlingUnit. It has a SupplyAirTemperatureSensor. The sensor's current reading is 22°C."

A process-centric view says: "There is a CoolingProcess. It involves an AirHandlingUnit, a ChilledWaterLoop, and a set of Zones. Its purpose is Comfort. Its current performance is 35 kW."

The process view captures *why* things exist and how they relate functionally. The building-scale ERD on the right shows how a typical ontology connects spatial entities, equipment, and sensors – exactly the kind of graph a process-centric model makes queryable.

[SLIDE: M05_S23b]

The same process-centric idea scales to a city. Instead of an AHU and zones, you have intersections, traffic signals, loop detectors, and cameras. A TrafficFlowProcess ties them together: its purpose is throughput, and its performance is measured in vehicles per hour.

The city-scale ERD mirrors the building ERD – spatial hierarchy at the top (City, District, Intersection), equipment in the middle (TrafficSignal, SignalController), and sensor points at the bottom (LoopDetector, Camera, EmissionsMonitor). Same pattern, different domain. Once you learn the pattern, it transfers.

[SLIDE: M05_S24]

Or consider modelling **services** and **experiences**.

The people in the building don't care about air handling units. They care about comfort, air quality, lighting, and acoustics. What if your ontology included concepts like `ComfortService`, `AirQualityService`, `WayfindingService`? Each service is delivered by a set of assets, consumes energy, and affects occupant satisfaction.

This allows you to ask: "How much does occupant comfort cost per square metre?" "If we reduce the lighting service level by 20%, how does that affect energy consumption and occupant complaints?"

It also allows social questions: "Which role owns comfort decisions?" "Do we have the competencies needed to run this strategy safely?"

That's a fundamentally different kind of insight from "what temperature is sensor AHU-3A reading."

[SLIDE: M05_S25]

Here's where creativity really pays off: **combining domains that haven't been connected before.**

Most building digital twins stay within the building boundary. But what if you connected the building twin to:

- A **transportation ontology** – understanding how employees arrive affects peak energy demand and ventilation needs
- An **energy market ontology** – the building can participate in demand response if it knows energy prices in real time
- A **health and wellbeing ontology** – connecting air quality data with occupant health outcomes

These cross-domain connections are where the most valuable insights hide. And they're only possible if your ontology is designed to be extended and composed with others.

This is the bridge to the social digital twin perspective you'll hear in Module 6: relationships are not only among infrastructure, but also among people, institutions, and competencies.

[SLIDE: M05_S26]

Steve Brown – our industry partner for this module – puts it well: "It's always about relationships of concepts and logical processes." The physical equipment is just the substrate. The intelligence of a digital twin lives in the relationships you choose to model.

So when you sit down to design your ontology for Capstone Project 1, don't just list assets. Think about what your twin needs to reason about. Think about the questions you want to answer. Think about who will use the twin and what decisions they need to make.

The best ontologies are designed for people, not for databases. That includes making roles, competencies, and decision boundaries explicit.

---

## Section 6: Module Recap & Summary [27:00–30:00]

### Script

[SLIDE: M05_S27]

Let's bring it together.

**Ontology-driven digital twins** solve the integration problem at its root. Instead of writing custom adapters between every pair of systems, you define a shared vocabulary and map each system to it once. This makes the twin flexible, extensible, and reusable over the building's lifecycle.

[SLIDE: M05_S28]

**Designing an ontology** starts from processes, not from data. Identify what the twin needs to do, derive the concepts and relationships from those use cases, draw an ERD, and build incrementally. Include social concepts where relevant: actor, role, competence, decision authority. Reuse existing ontologies (Brick, RealEstateCore, BOT, SSN/SOSA) wherever they fit. Name things clearly. Validate with stakeholders.

[SLIDE: M05_S29]

**Data integration** connects real data to your ontology through mappings. Extract from source systems, transform to ontology concepts, load into the twin's data store. Pay attention to quality – completeness, consistency, timeliness, provenance. Use batch for bulk operations and streaming for live data.

[SLIDE: M05_S30]

And don't forget **creativity**. The most interesting digital twins model processes and services, not just assets. They cross domain boundaries. They're designed around the questions people need to answer, not around the structure of existing databases.

[SLIDE: M05_S31]

**Capstone Project 1** is now available. Here's the brief:

Pick a physical system you want to twin – a building, a campus energy network, a construction site, a bridge, whatever interests you. Describe the system and its key use cases. Design an ontology: define your classes, properties, and relationships. Draw an ERD. Identify the data sources you'd connect to each ontology concept. Submit by the end of Week 6.

The rubric is in the course materials. We're looking for clarity, coherence, and thoughtful design – not perfection. A well-justified Version 1 ontology with five classes is better than a sprawling diagram that tries to model everything.

[SLIDE: M05_S32]

**Looking ahead.** In Module 6, you'll hear from industry experts – including Steve Brown – who will share their experience designing and operating ontology-driven digital twins. Their insights will be directly relevant to your capstone work.

[SLIDE: M05_S32b]

Before you move on: complete the readings, try the ontology sketching exercise, and take the quiz. And start thinking about your Capstone 1 topic.

[SLIDE: M05_S33]

I'll see you in Module 6.

---

## Technical Notes for Recording

### Visual Requirements
- **Integration diagrams**: Point-to-point spaghetti vs. ontology hub-and-spoke
- **Ontology concepts**: Clear class/property/relationship visualisation
- **Worked example**: Progressive build-up of the energy optimisation ERD
- **Existing ontologies**: Logos and key classes for Brick, REC, BOT, SSN/SOSA
- **Data integration flow**: ETL pipeline diagram with source systems
- **Creative examples**: Process-centric and service-centric model diagrams

### Presenter Notes
- **Pacing**: Conversational and grounded – avoid abstract semantic web jargon
- **Emphasis**: Use the worked example as a through-line across Sections 2–4
- **Practical focus**: Every concept should connect to a building scenario
- **Steve Brown**: Reference his perspective on relationships and processes
- **Capstone prep**: Signal early that the capstone builds directly on this content
- **Transitions**: "Now that we have the vocabulary, let's populate it with data…"

### Section Timing Guide

| Section | Duration | Cumulative |
|---------|----------|------------|
| 1. Module Introduction | 2 min | 0:00–2:00 |
| 2. Ontology-Driven Digital Twins | 6 min | 2:00–8:00 |
| 3. Creating an Ontology | 8 min | 8:00–16:00 |
| 4. Data Integration Principles | 6 min | 16:00–22:00 |
| 5. Creativity in Digital Twin Design | 5 min | 22:00–27:00 |
| 6. Module Recap & Summary | 3 min | 27:00–30:00 |

### Slide Reference Table

| Slide Code | Section | Description |
|------------|---------|-------------|
| M05_S00 | 1. Introduction | Title slide – "Module 5: Data, Ontologies, & Integration" |
| M05_S01 | 1. Introduction | The problem – data without structure = fancy silos |
| M05_S02 | 1. Introduction | Module overview: Ontologies, Design, Integration, Creativity |
| M05_S03 | 2. Ontology-Driven DTs | The naming problem – same thing, three names |
| M05_S04 | 2. Ontology-Driven DTs | Point-to-point integration spaghetti diagram |
| M05_S05 | 2. Ontology-Driven DTs | Ontology as shared vocabulary – hub-and-spoke |
| M05_S06 | 2. Ontology-Driven DTs | What is an ontology: classes, properties, constraints |
| M05_S07 | 2. Ontology-Driven DTs | Existing AEC ontologies: Brick, REC, BOT, SSN/SOSA |
| M05_S08 | 2. Ontology-Driven DTs | Benefits: flexibility, extensibility, reuse |
| M05_S09 | 3. Creating an Ontology | The mistake: starting from data, not from processes |
| M05_S10 | 3. Creating an Ontology | Start from processes – four energy optimisation use cases |
| M05_S11 | 3. Creating an Ontology | Deriving concepts from Process 1 (energy monitoring) |
| M05_S12 | 3. Creating an Ontology | Deriving concepts from Process 2 (demand prediction) |
| M05_S13 | 3. Creating an Ontology | Drawing the ERD – worked example |
| M05_S14 | 3. Creating an Ontology | Practical principles: start small, name clearly, document, reuse, validate |
| M05_S15 | 3. Creating an Ontology | Incremental versioning – V1, V2, V3 |
| M05_S16 | 4. Data Integration | Ontology without data = just a vocabulary |
| M05_S17 | 4. Data Integration | Typical data sources: BMS, BIM, IoT, external, maintenance |
| M05_S18 | 4. Data Integration | ETL – Extract, Transform, Load |
| M05_S19 | 4. Data Integration | Mappings – connecting raw data to ontology concepts |
| M05_S20 | 4. Data Integration | Data quality: completeness, consistency, timeliness, provenance |
| M05_S21 | 4. Data Integration | Batch vs. streaming integration |
| M05_S22 | 5. Creativity | Beyond asset-centric modelling |
| M05_S23 | 5. Creativity | Process-centric modelling – building scale (CoolingProcess + ERD) |
| M05_S23b | 5. Creativity | Process-centric modelling – city scale (TrafficFlowProcess + ERD) |
| M05_S24 | 5. Creativity | Service-oriented modelling – ComfortService, AirQualityService |
| M05_S25 | 5. Creativity | Cross-domain connections – transport, energy markets, health |
| M05_S26 | 5. Creativity | Steve Brown: "relationships of concepts and logical processes" |
| M05_S27 | 6. Recap | Takeaway 1: Ontology-driven integration |
| M05_S28 | 6. Recap | Takeaway 2: Designing ontologies from processes |
| M05_S29 | 6. Recap | Takeaway 3: Data integration (ETL, mappings, quality) |
| M05_S30 | 6. Recap | Takeaway 4: Creative ontology design |
| M05_S31 | 6. Recap | Capstone Project 1 brief |
| M05_S32 | 6. Recap | Looking ahead – Module 6 expert interviews |
| M05_S32b | 6. Recap | Next steps checklist |
| M05_S33 | 6. Recap | End screen |

---

*Script version: 1.0*  
*Last updated: March 2026*  
*Status: Initial draft*
