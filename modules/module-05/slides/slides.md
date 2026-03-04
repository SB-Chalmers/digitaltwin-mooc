---
marp: true
theme: digitaltwin
paginate: true
header: 'Digital Twin MOOC | Module 05'
footer: ''
---

<!-- SLIDE: M05_S01 -->
<!-- _class: title-module -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="module-number">Module 05</div>

# Data, Ontologies, & Integration

## Structuring what you know — from vocabulary to value

<div class="course-info">Digital Twin MOOC | Sanjay Somanath</div>

<div class="partner-logos">
     <img src="../../../resources/media/logo/chalmers_logo.png" alt="Chalmers logo">
     <img src="../../../resources/media/logo/dtcc_logo.png" alt="DTCC logo">
</div>

<!-- NOTES
Now we get to the part that separates a genuinely useful digital twin from an expensive data dashboard: **how you structure what you know.**

Because here's the thing — having sensors and platforms and spatial data is necessary, but it's not sufficient. If your data sits in disconnected tables and proprietary formats, you end up with the same silo problem we talked about in Module 1. You've just moved the silos to the cloud.
-->

---

<!-- SLIDE: M05_S02 -->
<!-- _class: objectives -->

# What We'll Cover

- **Ontologies** — What they are, and why digital twins need them
- **Designing an ontology** — Start from processes, not from data tables
- **Key standards** — Brick, RealEstateCore, BOT, SSN/SOSA & DTDL
- **Data integration** — ETL, mappings, quality, batch vs. streaming
- **Creative modelling** — Process-centric and service-oriented approaches

<!-- NOTES
This module is about **ontologies** — formal structures that describe the concepts in your domain and the relationships between them. By the end, you'll understand what ontology-driven digital twins are, how to design one yourself, and how to connect real data sources to it.

This also sets up **Capstone Project 1**, which we'll release at the end of this week. You'll design an ontology for an AEC digital twin — so pay close attention to the worked example.

Let's start with a question: what goes wrong when you don't have an ontology?
-->

---

<!-- _class: section-divider -->

<div class="section-number">01</div>

# Ontology-Driven Digital Twins
## What makes structured knowledge different

---

<!-- SLIDE: M05_S03 -->

## The Naming Problem

<div class="cols-3">

<div class="callout">

### <span class="icon">dns</span> System A
`AHU-3A` / `Intersection_47`
Temperature in **°F** / Volume in **veh/hr**

</div>

<div class="callout">

### <span class="icon">analytics</span> Analytics
`Air Handling Unit 3` / `Junction 47`
Temperature in **°C** / Volume in **AADT**

</div>

<div class="callout">

### <span class="icon">person</span> Stakeholder
*"The big air handler on the 3rd floor"*
*"The crossing by the park"*

</div>

</div>

<div class="callout warning">

**Same asset. Multiple names and formats.** This happens in buildings, on campuses, and across city systems. Without shared vocabulary, every integration is a custom translation.

</div>

<!-- NOTES
Imagine you're integrating a building management system with an energy analytics platform. The BMS calls things "AHU-3A" and stores temperature in Fahrenheit. The analytics platform expects "Air Handling Unit 3" and Celsius. A facility manager asks for "the big air handler on the third floor."

Same thing. Three different names. Three different representations.
-->

---

<!-- SLIDE: M05_S04 -->

## Point-to-Point Integration

<div class="cols-2">
<div>

Every pair of systems needs a **custom adapter**:

- BMS → Analytics
- Analytics → Visualisation
- BMS → Energy model
- IoT platform → BMS
- …and so on

Add one system → add **n** new adapters.

</div>
<div>

<div class="callout warning">

### <span class="icon">warning</span> Spaghetti Integration

Scales **quadratically**. After a few years: a tangle of custom connectors nobody understands and nobody wants to touch.

</div>

</div>
</div>

<!-- NOTES
The traditional approach is point-to-point integration. You write custom code to translate between every pair of systems. BMS to analytics: one adapter. Analytics to visualisation: another adapter. BMS to the energy model: yet another.

This works. Until it doesn't. Add a new system and you need new adapters for every existing system. Change the BMS and every adapter that touches it breaks. After a few years you end up with what developers call "spaghetti integration" — a tangle of custom connectors that nobody fully understands and nobody wants to touch.
-->

---

<!-- SLIDE: M05_S05 -->

## Ontology-Mediated Integration

<div class="illustration">
<iframe src="../../resources/media/illustrations/spaghetti-vs-ontology/index.html" width="100%" height="340"></iframe>
</div>

Point-to-point: $O(n^2)$ adapters. Ontology-mediated: $O(n)$ mappings.

<!-- NOTES
An ontology solves this differently. Instead of translating between every pair of systems, you define a shared vocabulary — a common set of concepts and relationships — and you map each system to that vocabulary once.

The BMS maps "AHU-3A" to the ontology concept "AirHandlingUnit." The analytics platform does the same. Now any system that speaks the ontology can find the air handling unit without knowing how any other system refers to it.

This is the fundamental difference. Point-to-point scales quadratically — every new system multiplies the integration burden. Ontology-mediated integration scales linearly — each new system just needs one mapping.
-->

---

<!-- SLIDE: M05_S06 -->

## What Is an Ontology?

An ontology defines three things:

<div class="cols-3">

<div class="callout">

### <span class="icon">category</span> Classes
Categories of things.

`Room`, `Sensor`, `HVACZone`, `Building`, `Occupant`

</div>

<div class="callout">

### <span class="icon">link</span> Properties
Attributes and relationships.

`hasArea`, `measures`, `contains`, `locatedIn`

</div>

<div class="callout">

### <span class="icon">rule</span> Constraints
Rules about what's valid.

Every `Sensor` must be `locatedIn` exactly one `Room`.

</div>

</div>

A formalised data dictionary with rules.

<!-- NOTES
So what actually is an ontology? Let's be concrete.

An ontology defines three things:

**Classes** — categories of things. Room, Sensor, HVACZone, Building, Occupant.

**Properties** — attributes and relationships. A Room *hasArea*, a Sensor *measures* a quantity, an HVACZone *contains* Rooms.

**Constraints** — rules about what's valid. Every Sensor must be *locatedIn* exactly one Room. Every HVACZone must *servedBy* at least one AirHandlingUnit.

That's it. Classes, properties, constraints. It's essentially a formalised data dictionary with rules.
-->

---

<!-- SLIDE: M05_S07 -->

## AEC Ontologies You Should Know

<div class="cols-2x2">

<div class="callout">

### <span class="icon">apartment</span> Brick Schema
Buildings, subsystems, points (sensors, setpoints, commands). Built for **operations** — energy, faults, comfort.

</div>

<div class="callout">

### <span class="icon">domain</span> RealEstateCore (REC)
Spaces, assets, sensors. Azure DT / DTDL aligned. **Commercial real estate** focus.

</div>

<div class="callout">

### <span class="icon">layers</span> BOT (W3C)
Building Topology: `Building → Storey → Space`. Minimal & extensible — designed to **compose** with others.

</div>

<div class="callout">

### <span class="icon">sensors</span> SSN / SOSA (W3C)
Sensors, observations, actuation. **Domain-independent** — works at any scale.

</div>

</div>

<div class="callout info">

**DTDL** (Digital Twins Definition Language) — Microsoft's JSON-LD modelling language for Azure Digital Twins. REC, open energy-grid, and open building ontologies are all authored in DTDL. Think of it as the **format**, not the vocabulary.

</div>

<!-- NOTES
Now, you don't have to invent this from scratch. Several well-established ontologies exist for AEC and buildings.

**Brick Schema** is an open-source ontology for describing buildings, their subsystems, and the points — sensors, setpoints, commands — that connect them. It was developed specifically for building operations: energy management, fault detection, occupant comfort.

**RealEstateCore** is a smart-building ontology used with Azure Digital Twins. It covers spaces, assets, sensors, and business capabilities. It's designed for the commercial real estate sector and is authored in DTDL — the Digital Twins Definition Language from Microsoft.

**BOT** — the Building Topology Ontology from W3C — focuses on spatial structure. It defines Building, Storey, Space and the containment relationships between them. It's intentionally minimal so other ontologies can extend it.

**SSN/SOSA** — also W3C — cover sensors, observations, sampling, and actuation in a domain-independent way. They work at building, campus, or city scale.

You don't have to pick one. In practice, you combine elements from several — Brick for HVAC concepts, BOT for spatial structure, SOSA for sensor descriptions. Ontologies are designed to be composable.

One more thing worth knowing: **DTDL** — the Digital Twins Definition Language — is Microsoft's JSON-LD based modelling language for defining digital twin ontologies. It's how you express interfaces, properties, telemetry, and relationships in Azure Digital Twins. RealEstateCore, the open building ontology, and the open energy-grid ontology are all authored in DTDL. Think of DTDL as the **format** for expressing ontologies, while Brick, REC, and BOT are the **vocabularies**. Microsoft has published several open DTDL ontologies on GitHub — for buildings, energy grids, and smart cities — that you can adopt or extend. If you're working in the Azure ecosystem, DTDL is your starting point.

[SLIDE: M05_S07b]

Let's zoom out and see how these ontologies map to different scales and lifecycle stages.

At the **building** scale, IFC from buildingSMART covers design and construction data, while Brick and RealEstateCore handle operations.

At the **campus** scale, you often compose IFC models with BOT for cross-building topology, and add NGSI-LD for smart campus context data.

At the **city and district** scale, CityGML — which you explored in Module 4 for spatial Level of Detail — also works as an ontology. It defines semantic classes for buildings, terrain, transportation, and vegetation. For operational city data, NGSI-LD and Saref4City provide context management.

At the **infrastructure** scale — bridges, roads, tunnels — IFC Infrastructure and InfraGML cover design, while SSN/SOSA handles structural health sensors.

Notice that SSN/SOSA and BOT sit across all rows. They're scale-independent glue ontologies, designed to compose with domain-specific ones. That's the power of the W3C approach: modular, composable, reusable.
-->

---

<!-- SLIDE: M05_S07b -->

## Ontologies Across Scales & Lifecycle

| Scale | Design & Construction | Operations & Analytics |
|-------|----------------------|------------------------|
| **Building** | IFC / buildingSMART | Brick, REC (DTDL) |
| **Campus** | IFC + BOT composition | Brick + NGSI-LD |
| **City / District** | CityGML (Module 4) | NGSI-LD, Saref4City |
| **Infrastructure** | IFC Infra, InfraGML | SSN/SOSA, CityGML |
| **Energy Grid** | CIM / IEC 61970 | Open Energy Grid (DTDL) |

<div class="callout info">

**SSN/SOSA** and **BOT** are scale-independent glue — they compose with any row above.
**DTDL** ontologies (buildings, energy grid) are open-source on GitHub and ready to adopt.

</div>
---

<!-- SLIDE: M05_S08 -->

## Why Ontologies Matter Over the Asset Lifecycle

<div class="cols-3">

<div class="callout">

### <span class="icon">extension</span> Flexibility
Add IAQ monitoring or traffic analytics. Extend the ontology — existing models don't break.

</div>

<div class="callout">

### <span class="icon">autorenew</span> Extensibility
Equipment or infrastructure replaced? Update instances, keep the structure. No rewrite.

</div>

<div class="callout">

### <span class="icon">content_copy</span> Reuse
Same ontology classes, new instances. Building B, Campus 2, District 3 — cheaper and faster.

</div>

</div>

<div class="callout info">

Hardcoded integrations are brittle. Ontologies **bend**.

</div>

<!-- NOTES
Why does this matter beyond tidiness?

Three reasons.

**Flexibility.** When you add a new use case — say, indoor air quality monitoring on top of energy management — you extend the ontology with IAQ concepts. The existing energy model doesn't break. You're adding to a structure, not rewriting it.

**Extensibility.** The building gets renovated. New equipment replaces old equipment. You update the instances — "this AHU was decommissioned, that one was installed" — but the ontology structure stays the same.

**Reuse.** You designed an ontology for Building A. Building B has similar systems. You reuse the ontology classes and just create new instances. The second building is cheaper and faster to set up.

These are the properties that make ontology-driven digital twins viable over the decades-long lifecycle of a building. Hardcoded integrations are brittle. Ontologies bend.
-->

---

<!-- _class: section-divider -->

<div class="section-number">02</div>

# Creating an Ontology
## A worked example: energy optimisation

---

<!-- SLIDE: M05_S09 -->

## The Most Common Mistake

<div class="cols-2">
<div>

<div class="callout warning">

### <span class="icon">storage</span> Don't Start From Data

Looking at database tables and turning each into a class mirrors **one system's structure**, not your domain.

</div>

</div>
<div>

<div class="callout info">

### <span class="icon">route</span> Start From Processes

Ask: what does this twin need to **do**? What questions must it answer?

</div>

</div>
</div>

The use cases drive the concepts.

<!-- NOTES
Alright, so how do you actually create an ontology? Where do you start?

Here's the most common mistake: people start from the data. They look at their database tables and try to turn each table into an ontology class. Don't do this. You'll end up with an ontology that mirrors the structure of one particular system rather than the structure of your domain.
-->

---

<!-- SLIDE: M05_S10 -->

## Start From Processes

**Example:** Digital twin for energy optimisation in a commercial office building.

<div class="cols-2x2">

<div class="callout">

### 1. Monitor
Energy consumption by zone and system

</div>

<div class="callout">

### 2. Predict
Demand based on occupancy, weather, schedule

</div>

<div class="callout">

### 3. Optimise
HVAC setpoints for energy + comfort

</div>

<div class="callout">

### 4. Detect
Faults — equipment outside expected parameters

</div>

</div>

Each process tells you what concepts you need.

<!-- NOTES
Start from **processes**. Ask: what does this digital twin need to *do*? What questions does it need to answer?

Let me walk through an example. Say you're building a digital twin for energy optimisation in a commercial office building. The key processes might be:

1. **Monitor energy consumption** by zone and system
2. **Predict demand** based on occupancy, weather, and schedule
3. **Optimise HVAC setpoints** to reduce energy while maintaining comfort
4. **Detect faults** — equipment performing outside expected parameters

Each of these processes tells you what concepts you need.
-->

---

<!-- SLIDE: M05_S11 -->

## Deriving Concepts: Process 1

**Monitor energy consumption by zone and system**

<div class="cols-2">
<div>

**"By zone"** requires:
- **Zone** — spatial regions
- **Meter** — measurement device
- Relationship: Meter *serves* Zone

</div>
<div>

**"By system"** requires:
- **System** — HVAC, lighting, plug loads
- **Equipment** — belongs to a system
- Meters *associated with* equipment

</div>
</div>

<div class="callout info">

**From one process:** `Zone`, `Meter`, `System`, `Equipment` + relationships `serves`, `belongsTo`, `measures`

</div>

<!-- NOTES
Let's unpack Process 1: Monitor energy consumption by zone and system.

To monitor energy "by zone," you need: **zones** (spatial regions of the building), **meters** (devices that measure energy), and a relationship that says which meter serves which zone.

To monitor "by system," you need: **systems** (HVAC, lighting, plug loads), **equipment** belonging to those systems, and meters associated with equipment.

So from this one process, you already need the concepts: Zone, Meter, System, Equipment, and the relationships *serves*, *belongsTo*, *measures*.
-->

---

<!-- SLIDE: M05_S12 -->

## Deriving Concepts: Process 2

**Predict demand based on occupancy, weather, and schedule**

<div class="cols-3">

<div class="callout">

### <span class="icon">groups</span> Occupancy
`OccupancySensor`
Zone *hasOccupancySensor*

</div>

<div class="callout">

### <span class="icon">cloud</span> Weather
`WeatherStation`
Building *hasWeatherStation*

</div>

<div class="callout">

### <span class="icon">event</span> Schedule
`OccupancySchedule`, `Event`
Zone *followsSchedule*

</div>

</div>

See the pattern? Each process adds concepts and connections. The ontology grows organically from the use cases.

<!-- NOTES
Now Process 2: Predict demand based on occupancy, weather, and schedule.

You need: **occupancy data** — either from sensors (occupancy counters) or from a schedule. **Weather data** — temperature, solar radiation. **Schedule** — when is the building occupied? Are there events?

New concepts: OccupancySensor, WeatherStation, Schedule, Event. New relationships: Zone *hasOccupancySensor*, Building *hasWeatherStation*, Zone *followsSchedule*.

See the pattern? Each process adds concepts and connections. The ontology grows organically from the use cases.
-->

---

<!-- SLIDE: M05_S13 -->

## Drawing the ERD

**Entity-Relationship Diagram** for the energy optimisation example:

<div class="illustration">
<iframe src="../../resources/media/illustrations/ontology-building-erd/index.html" width="100%" height="420"></iframe>
</div>

This captures spatial structure, HVAC topology, and sensor landscape.

<!-- NOTES
Here's where you draw it out. An entity-relationship diagram — an ERD — is the standard way to visualise ontology structure. You draw boxes for classes, lines for relationships, and annotate them with properties and cardinalities.

For our example, the ERD might look like this:

- **Building** *contains* **Storey** *contains* **Zone**
- **Zone** *servedBy* **AirHandlingUnit** *partOf* **HVACSystem**
- **Zone** *hasPoint* **TemperatureSensor**, **OccupancySensor**, **EnergyMeter**
- **Building** *hasPoint* **WeatherStation**
- **Zone** *followsSchedule* **OccupancySchedule**

That's already a useful ontology. It captures spatial structure, HVAC topology, and the sensor/meter landscape. It answers the questions your processes need answered.
-->

---

<!-- SLIDE: M05_S14 -->

## Five Principles for Good Ontologies

<div class="cols-2">
<div>

1. **Start small** — Model what your use cases need. Extend later.

2. **Name clearly** — `AirHandlingUnit`, not `AHU` or `Entity47`. Readable by people.

3. **Document as you go** — Every class gets a human description.

</div>
<div>

4. **Reuse where possible** — If `Brick:Temperature_Sensor` fits, use it. Don't reinvent.

5. **Validate with stakeholders** — Show the ERD to the facility manager and the BMS engineer. Iterate.

</div>
</div>

<!-- NOTES
A few practical principles for building good ontologies:

**Start small.** Don't try to model everything. Model what your use cases need. You can always extend later.

**Name things clearly.** Use names that a domain expert would recognise. "AirHandlingUnit" — not "AHU" or "Entity47." The ontology should be readable by people, not just machines.

**Document as you go.** Every class and property should have a human-readable description. "TemperatureSensor: A sensor that measures dry-bulb air temperature in a zone. Unit: °C."

**Reuse where possible.** If Brick Schema already defines `Brick:Temperature_Sensor` and it fits your needs, use it. Don't reinvent the wheel.

**Validate with stakeholders.** Show your ERD to the facility manager, the BMS engineer, the energy analyst. Do the concepts match how they think about the building? If not, iterate.
-->

---

<!-- SLIDE: M05_S14b -->

## Same Pattern, Any Scale

<div class="cols-3">

<div class="callout" style="padding:0.6em 0.8em;font-size:0.82em;">

### <span class="icon">apartment</span> Building
**Monitor** energy · **Predict** demand · **Optimise** setpoints

`Zone` · `Meter` · `AHU` · `Schedule`

</div>

<div class="callout" style="padding:0.6em 0.8em;font-size:0.82em;">

### <span class="icon">school</span> Campus
**Monitor** across buildings · **Route** flow · **Coordinate** utilities

`Building` · `District` · `SharedPlant` · `Path`

</div>

<div class="callout" style="padding:0.6em 0.8em;font-size:0.82em;">

### <span class="icon">location_city</span> City
**Monitor** air quality · **Simulate** traffic · **Optimise** collection

`District` · `RoadSegment` · `SensorStation` · `ServiceRoute`

</div>

</div>

Process → Concepts → Relationships → ERD. The method is the same.

---

<!-- SLIDE: M05_S15 -->

## Incremental Versioning

Ontologies evolve. Build incrementally:

<div class="cols-3">

<div class="callout">

### Version 1
Core spatial structure + key assets.
Enough for **monitoring**.

</div>

<div class="callout">

### Version 2
Add fault detection or anomaly concepts.
Alarm types, thresholds, severity.

</div>

<div class="callout">

### Version 3
Add cross-domain extensions.
Environmental quality, occupancy, mobility.

</div>

</div>

Each version **extends** the previous one without breaking it.

<!-- NOTES
One more thing. Ontologies aren't static. They evolve with the building and with your understanding. The first version won't be perfect — and it shouldn't be. Build it incrementally:

- **Version 1**: Core spatial structure and HVAC topology — enough for energy monitoring
- **Version 2**: Add fault detection concepts — alarm types, thresholds, severity levels
- **Version 3**: Add indoor air quality — CO₂ sensors, ventilation rates, air quality indices

Each version extends the previous one without breaking it. That's the power of a well-designed ontology.

This incremental approach is also exactly what you'll do in Capstone Project 1. You'll design Version 1 of an ontology for a digital twin of your choosing. We'll give you the brief at the end of this module.
-->

---

<!-- _class: section-divider -->

<div class="section-number">03</div>

# Data Integration
## Connecting real data to your ontology

---

<!-- SLIDE: M05_S16 -->

## From Vocabulary to Value

<div class="callout warning">

An ontology without data is just a vocabulary.

</div>

The real work: connecting **actual data sources** to ontology concepts.

<!-- NOTES
So you've designed your ontology. Now what? An ontology without data is just a vocabulary. The real work is connecting actual data sources to those ontology concepts.
-->

---

<!-- SLIDE: M05_S17 -->

## Typical Data Sources

| Source | Examples | Frequency |
|--------|----------|-----------|
| **BMS** | Readings, setpoints, status | Sec–min |
| **BIM** | Geometry, spatial relations | Per renovation |
| **IoT** | Air quality, occupancy | Sec–min |
| **External** | Weather, energy prices | Min–hourly |
| **Maintenance** | Work orders, inspections | Event-driven |

The ontology is the **common schema** that unifies them.

<!-- NOTES
In a typical building digital twin, you're dealing with multiple data sources:

- **BMS** — the building management system, providing sensor readings, setpoints, equipment status
- **BIM** — the design model, providing geometry, spatial relationships, equipment specifications
- **IoT sensors** — additional sensors beyond the BMS (air quality, occupancy counters, energy submeters)
- **External feeds** — weather services, energy price APIs, occupancy calendars
- **Maintenance records** — work orders, inspection logs, equipment history

Each of these has its own format, its own naming conventions, its own update frequency. The ontology serves as the common schema that unifies them.
-->

---

<!-- SLIDE: M05_S18 -->

## ETL: Extract → Transform → Load

<div class="illustration">
<iframe src="../../resources/media/illustrations/etl-pipeline/index.html" width="100%" height="380"></iframe>
</div>

<!-- NOTES
The integration process has three steps. You might have heard this called **ETL** — Extract, Transform, Load.

**Extract** — pull data out of each source system. This could be a real-time stream from the BMS via BACnet or MQTT, a periodic API call to the weather service, or a one-time import from the BIM model.

**Transform** — map the raw data to ontology concepts. "AHU-3A" becomes an instance of `AirHandlingUnit`. Temperature reading "72.4°F" becomes a value for `TemperatureSensor.measurement` converted to 22.4°C. Timestamps get normalised to UTC.

**Load** — store the transformed data in a form that the digital twin can query. This might be a graph database (like Neo4j or Amazon Neptune), a time-series database (like InfluxDB or TimescaleDB), or a platform-specific store (like Azure Digital Twins).
-->

---

<!-- SLIDE: M05_S19 -->

## Mappings

The transform step is where the ontology does its work.

<div class="cols-2">
<div>

**Straightforward:**
BMS point `AHU3A_SAT` →
`SupplyAirTemperatureSensor` *locatedIn* `AirHandlingUnit_3A`

</div>
<div>

**Harder:**
IFC `IfcSpace` → ontology `Zone`
IFC `IfcRelContainedInSpatialStructure` → `containedIn`

</div>
</div>

<div class="callout info">

**Document mappings explicitly.** They're configuration, not code — and they need maintenance when sources change.

</div>

<!-- NOTES
The transform step is where the ontology does its work. You're creating **mappings** — rules that say "this field in this source corresponds to this property of this class in the ontology."

Some mappings are straightforward: BMS point "AHU3A_SAT" → `SupplyAirTemperatureSensor` *locatedIn* `AirHandlingUnit_3A`. The sensor name tells you what it is and where it belongs.

Others are harder. The BIM model might use IFC classes like `IfcSpace` and `IfcBuildingStorey`, which need to be mapped to your ontology's `Zone` and `Storey` concepts. The relationship structure might differ — IFC uses spatial containment (`IfcRelContainedInSpatialStructure`), while your ontology might use a simpler `containedIn` property.

The key is to document these mappings explicitly. They're part of your digital twin's configuration, and they need to be maintained when source systems change.
-->

---

<!-- SLIDE: M05_S20 -->

## Data Quality Checklist

<div class="cols-2x2">

<div class="callout">

### <span class="icon">check_circle</span> Completeness
Are all expected sources active? Missing sensors? Disconnected feeds?

</div>

<div class="callout">

### <span class="icon">verified</span> Consistency
Do values make sense? 500°C from an office sensor = wrong. Set validation ranges.

</div>

<div class="callout">

### <span class="icon">schedule</span> Timeliness
Is data arriving on time? A sensor silent for 3 days ≠ zero occupancy.

</div>

<div class="callout">

### <span class="icon">history</span> Provenance
Where did each value come from, and when? Essential for debugging, auditing, and trust.

</div>

</div>

<!-- NOTES
Data quality is a constant concern. Some practical considerations:

**Completeness** — are you getting all the data you need? Missing sensors, disconnected feeds, silent equipment? Build checks that verify expected data sources are active.

**Consistency** — do values make sense? A temperature reading of 500°C from an office sensor is obviously wrong. Set validation ranges. Flag anomalies.

**Timeliness** — is data arriving when you expect it? A sensor that stopped reporting three days ago looks like zero occupancy. Distinguish "no data" from "value is zero."

**Provenance** — where did each piece of data come from, and when? If you're making decisions based on data, you need to be able to trace it back to its source. This matters for debugging, for auditing, and for building trust with stakeholders.
-->

---

<!-- SLIDE: M05_S21 -->

## Batch vs. Streaming Integration

<div class="cols-2">
<div>

<div class="callout">

### <span class="icon">event_repeat</span> Batch
Collect, then process all at once.
Energy imports, BIM updates, fault reports.
**Simpler** — fine when timeliness isn't critical.

</div>

</div>
<div>

<div class="callout">

### <span class="icon">stream</span> Streaming
Process each reading as it arrives.
Sensor → Transform → Store → Analyse in **seconds**.
**Essential** for real-time control and fault detection.

</div>

</div>
</div>

Most twins use **both**: streaming for live ops, batch for bulk imports & analytics.

<!-- NOTES
One more pattern worth knowing: the difference between batch and streaming integration.

**Batch** processing collects data over a period, then processes it all at once. Import last month's energy data. Update the BIM model quarterly. Generate a weekly fault report. This is simpler to implement and appropriate for use cases where timeliness isn't critical.

**Streaming** processing handles data as it arrives, in real time. Sensor reading comes in, gets transformed, gets stored, gets analysed, within seconds. This is essential for use cases like real-time optimisation or fault detection.

Most digital twins use a combination. Streaming for live operational data. Batch for bulk historical imports, model updates, and analytics.
-->

---

<!-- _class: section-divider -->

<div class="section-number">04</div>

# Creativity in Digital Twin Design
## Beyond the asset list

---

<!-- SLIDE: M05_S22 -->

## Beyond Asset-Centric Modelling

Most ontologies model **physical things**: buildings, rooms, equipment, sensors.

That's the obvious starting point — but not the only way to think.

<!-- NOTES
Now, I want to step back from the technical details for a moment and talk about something that doesn't get enough attention: **creativity in digital twin design.**

Most ontologies you see in the wild are asset-centric. They model physical things — buildings, rooms, equipment, sensors. That's the obvious starting point, and it's important. But it's not the only way to think.
-->

---

<!-- SLIDE: M05_S23 -->

## Process-Centric Modelling — Building Scale

<div class="callout warning" style="margin:0 0 0.15em;padding:0.25em 0.7em;font-size:0.78em;"><strong>Asset-centric:</strong> <code>AirHandlingUnit</code> → <code>TempSensor</code> → 22 °C</div>
<div class="callout success" style="margin:0 0 0.3em;padding:0.25em 0.7em;font-size:0.78em;"><strong>Process-centric:</strong> <code>CoolingProcess</code> → AHU + loop + zones · Comfort · 35 kW</div>

<div class="illustration">
<iframe src="../../resources/media/illustrations/ontology-building-erd/index.html" width="100%" height="360" style="border:none;"></iframe>
</div>

<!-- NOTES
Consider modelling **processes** rather than just assets.

An asset-centric view says: "There is an AirHandlingUnit. It has a SupplyAirTemperatureSensor. The sensor's current reading is 22°C."

A process-centric view says: "There is a CoolingProcess. It involves an AirHandlingUnit, a ChilledWaterLoop, and a set of Zones. Its purpose is Comfort. Its current performance is 35 kW."

The process view captures *why* things exist and how they relate functionally. The building-scale ERD on the right shows how a typical ontology connects spatial entities, equipment, and sensors — exactly the kind of graph a process-centric model makes queryable.

[SLIDE: M05_S23b]

The same process-centric idea scales to a city. Instead of an AHU and zones, you have intersections, traffic signals, loop detectors, and cameras. A TrafficFlowProcess ties them together: its purpose is throughput, and its performance is measured in vehicles per hour.

The city-scale ERD mirrors the building ERD — spatial hierarchy at the top (City, District, Intersection), equipment in the middle (TrafficSignal, SignalController), and sensor points at the bottom (LoopDetector, Camera, EmissionsMonitor). Same pattern, different domain. Once you learn the pattern, it transfers.
-->

---

<!-- SLIDE: M05_S23b -->

## Process-Centric Modelling — City Scale

<div class="callout warning" style="margin:0 0 0.15em;padding:0.25em 0.7em;font-size:0.78em;"><strong>Asset-centric:</strong> <code>TrafficLight</code> at <code>Intersection_47</code> → Status: green</div>
<div class="callout success" style="margin:0 0 0.3em;padding:0.25em 0.7em;font-size:0.78em;"><strong>Process-centric:</strong> <code>TrafficFlowProcess</code> → 12 signals + 4 sensors · Throughput · 1,200 veh/hr</div>

<div class="illustration">
<iframe src="../../resources/media/illustrations/ontology-city-erd/index.html" width="100%" height="360" style="border:none;"></iframe>
</div>
---

<!-- SLIDE: M05_S24 -->

## Service-Oriented Modelling

People don't care about equipment IDs. They care about **outcomes**.

<div class="cols-3">

<div class="callout">

### ComfortService
Delivered by HVAC assets. Measured by satisfaction surveys + sensors.

</div>

<div class="callout">

### MobilityService
Delivered by transit + infrastructure. Measured by journey times + reliability.

</div>

<div class="callout">

### SafetyService
Delivered by lighting, signals, sensors. Measured by incident rates + response times.

</div>

</div>

*"How much does reliable campus mobility cost per student?"* — a fundamentally different insight.

<!-- NOTES
Or consider modelling **services** and **experiences**.

The people in the building don't care about air handling units. They care about comfort, air quality, lighting, and acoustics. What if your ontology included concepts like `ComfortService`, `AirQualityService`, `WayfindingService`? Each service is delivered by a set of assets, consumes energy, and affects occupant satisfaction.

This allows you to ask: "How much does occupant comfort cost per square metre?" "If we reduce the lighting service level by 20%, how does that affect energy consumption and occupant complaints?"

That's a fundamentally different kind of insight from "what temperature is sensor AHU-3A reading."
-->

---

<!-- SLIDE: M05_S25 -->

## Cross-Domain Connections

Most digital twins stay within one domain boundary. What if you connected across?

<div class="cols-3">

<div class="callout">

### <span class="icon">directions_bus</span> Mobility + Energy
How people arrive affects peak demand. Campus shuttle patterns drive building loads.

</div>

<div class="callout">

### <span class="icon">bolt</span> Grid + Buildings
Real-time pricing enables demand response. A campus can shift loads across buildings.

</div>

<div class="callout">

### <span class="icon">health_and_safety</span> Environment + Health
Air quality ↔ health outcomes. Urban heat islands ↔ hospital admissions.

</div>

</div>

Cross-domain connections are where the most valuable insights hide — and they're only possible with **composable ontologies**.

<!-- NOTES
Here's where creativity really pays off: **combining domains that haven't been connected before.**

Most building digital twins stay within the building boundary. But what if you connected the building twin to:

- A **transportation ontology** — understanding how employees arrive affects peak energy demand and ventilation needs
- An **energy market ontology** — the building can participate in demand response if it knows energy prices in real time
- A **health and wellbeing ontology** — connecting air quality data with occupant health outcomes

These cross-domain connections are where the most valuable insights hide. And they're only possible if your ontology is designed to be extended and composed with others.
-->

---

<!-- _class: section-divider -->

<div class="section-number">05</div>

# Module Recap
## Bringing it all together

---

<!-- SLIDE: M05_S27 -->

## Takeaway 1: Ontology-Driven Integration

<div class="illustration">
<iframe src="../../../resources/media/illustrations/takeaway-integration/index.html" width="100%" height="250"></iframe>
</div>

Define a **shared vocabulary**. Map each system **once**. Scale **linearly**, not quadratically. Flexible, extensible, reusable.

<!-- NOTES
Let's bring it together.

**Ontology-driven digital twins** solve the integration problem at its root. Instead of writing custom adapters between every pair of systems, you define a shared vocabulary and map each system to it once. This makes the twin flexible, extensible, and reusable over the building's lifecycle.
-->

---

<!-- SLIDE: M05_S28 -->

## Takeaway 2: Design From Processes

<div class="illustration">
<iframe src="../../../resources/media/illustrations/takeaway-process-design/index.html" width="100%" height="220"></iframe>
</div>

Start from **what the twin needs to do**. Derive concepts from use cases. Build incrementally. **Reuse** existing ontologies.

<!-- NOTES
**Designing an ontology** starts from processes, not from data. Identify what the twin needs to do, derive the concepts and relationships from those use cases, draw an ERD, and build incrementally. Reuse existing ontologies (Brick, RealEstateCore, BOT, SSN/SOSA) wherever they fit. Name things clearly. Validate with stakeholders.
-->

---

<!-- SLIDE: M05_S29 -->

## Takeaway 3: Data Integration

<div class="illustration">
<iframe src="../../../resources/media/illustrations/takeaway-data-integration/index.html" width="100%" height="240"></iframe>
</div>

**ETL** connects real data to your ontology. Pay attention to **quality**. Batch + streaming — most twins use **both**.

<!-- NOTES
**Data integration** connects real data to your ontology through mappings. Extract from source systems, transform to ontology concepts, load into the twin's data store. Pay attention to quality — completeness, consistency, timeliness, provenance. Use batch for bulk operations and streaming for live data.
-->

---

<!-- SLIDE: M05_S30 -->

## Takeaway 4: Think Creatively

<div class="illustration">
<iframe src="../../../resources/media/illustrations/takeaway-creative/index.html" width="100%" height="250"></iframe>
</div>

Model **processes** and **services**, not just assets. Cross domain boundaries. Design around **questions**, not databases.

<!-- NOTES
And don't forget **creativity**. The most interesting digital twins model processes and services, not just assets. They cross domain boundaries. They're designed around the questions people need to answer, not around the structure of existing databases.
-->

---

<!-- SLIDE: M05_S31 -->

## Capstone Project 1

<div class="cols-2">
<div>

**The Brief:**
1. Pick a physical system to twin
2. Describe the system and key **use cases**
3. Design an ontology: classes, properties, relationships
4. Draw an **ERD**
5. Identify **data sources** for each concept

**Due:** End of Week 6

</div>
<div>

<div class="callout info">

### What We're Looking For

**Clarity, coherence, and thoughtful design** — not perfection.

A well-justified V1 ontology with 5 classes is better than a sprawling diagram that tries to model everything.

</div>

</div>
</div>

<!-- NOTES
**Capstone Project 1** is now available. Here's the brief:

Pick a physical system you want to twin — a building, a campus energy network, a construction site, a bridge, whatever interests you. Describe the system and its key use cases. Design an ontology: define your classes, properties, and relationships. Draw an ERD. Identify the data sources you'd connect to each ontology concept. Submit by the end of Week 6.

The rubric is in the course materials. We're looking for clarity, coherence, and thoughtful design — not perfection. A well-justified Version 1 ontology with five classes is better than a sprawling diagram that tries to model everything.
-->

---

<!-- SLIDE: M05_S32 -->

## Looking Ahead: Module 6

<div class="callout">

### <span class="icon">record_voice_over</span> Expert Interviews
Industry practitioners — including Steve Brown — share their experience designing and operating ontology-driven digital twins.

</div>

<div class="callout">

### <span class="icon">assignment</span> Capstone Project 1
Your ontology design is due at the end of Week 6. The expert insights will be directly relevant.

</div>

Module 5's concepts are the foundation — Module 6 shows how they play out **in practice**.

<!-- NOTES
**Looking ahead.** In Module 6, you'll hear from industry experts — including Steve Brown — who will share their experience designing and operating ontology-driven digital twins. Their insights will be directly relevant to your capstone work.

[SLIDE: M05_S32b]

Before you move on: complete the readings, try the ontology sketching exercise, and take the quiz. And start thinking about your Capstone 1 topic.
-->

---

<!-- SLIDE: M05_S32b -->
<!-- _class: next-steps -->

# Next Steps

- 📖 **Read** - Module readings on ontologies & data integration
- ✏️ **Practice** - Try the ontology sketching exercise
- ✅ **Quiz** - Check your understanding
- 💡 **Capstone 1** - Start thinking about your system & use cases
- ➡️ **Up next** - Module 06: Expert Interviews
---

<!-- SLIDE: M05_S33 -->
<!-- _class: end -->
<!-- _paginate: false -->

# Thank You

## See you in Module 06

<div class="next-module">
Next: Module 06 - Expert Interviews: practitioners share their experience building and operating digital twins
</div>

<div class="contact">
Digital Twin MOOC | Sanjay Somanath
</div>

<div class="partner-logos">
     <img src="../../../resources/media/logo/chalmers_logo.png" alt="Chalmers logo">
     <img src="../../../resources/media/logo/dtcc_logo.png" alt="DTCC logo">
</div>

<!-- NOTES
I'll see you in Module 6.



### Visual Requirements
- **Integration diagrams**: Point-to-point spaghetti vs. ontology hub-and-spoke
- **Ontology concepts**: Clear class/property/relationship visualisation
- **Worked example**: Progressive build-up of the energy optimisation ERD
- **Existing ontologies**: Logos and key classes for Brick, REC, BOT, SSN/SOSA
- **Data integration flow**: ETL pipeline diagram with source systems
- **Creative examples**: Process-centric and service-centric model diagrams

### Presenter Notes
- **Pacing**: Conversational and grounded — avoid abstract semantic web jargon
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
-->
