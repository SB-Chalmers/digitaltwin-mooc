# Glossary

Every key term in the course, with the video where it is first explained. On screen, a **KEY TERM** label marks that moment. Generated from `resources/glossary.yaml` by `resources/tools/course_terms.py`: edit the YAML, not this file.


## A

**AI agent** · *Module 7, video 7.2*  
An AI system that carries out multi-step tasks by using tools, not just answering.

**Anomaly detection** · *Module 3, video 3.4*  
A model that learns normal behaviour and flags departures from it.

**API** · *Module 3, video 3.6*  
Application programming interface. A documented way for one program to read from or write to another.


## B

**BACnet, MQTT and JSON** · *Module 3, video 3.3*  
A building automation protocol (BACnet), and a lightweight messaging protocol and text format (MQTT, JSON) used to send sensor data to the cloud.

**Batch / streaming** · *Module 5, video 5.6*  
Data loaded at intervals, or as it happens. Pick the speed from the decision it supports.

**BMS** · *Module 3, video 3.3*  
Building management system. The building's own control and monitoring system.

**BOT, Brick, SOSA, RealEstateCore** · *Module 5, video 5.4*  
Published ontologies to reuse for building topology, equipment and points, sensors and observations, and real estate such as bookings.


## C

**Calibration and drift** · *Module 3, video 3.3*  
Checking a sensor against a known reference; drift is the slow loss of accuracy over time.

**Cardinality** · *Module 5, video 5.4*  
How many of one thing can relate to another (one room, many bookings).

**CityGML / CityJSON** · *Module 4, video 4.4*  
The OGC standard for 3D city models with meaning attached; CityJSON is a lighter encoding of the same model.

**Class, property and rule** · *Module 5, video 5.2*  
A kind of thing (Room); a link between things or a value on a thing (a booking is for a room); something that must hold and can be checked.

**Closing the loop** · *Module 1, video 1.4*  
Data flowing automatically both ways, so what the twin decides goes back to the building by itself, with safeguards.

**Cloud computing** · *Module 3, video 3.6*  
Storage and computing on demand over the internet, for anything big, slow or shared.

**Competency question** · *Module 5, video 5.3*  
A question the ontology must be able to answer; the starting point for design and the test at the end.

**Component, asset, system and urban twin** · *Module 2, video 2.5*  
Twins classified by scale, from one fan to a building, a campus and a city.

**Construction twin** · *Module 2, video 2.6*  
The twin during construction. It compares planned with actual on site, for example through scan-vs-BIM, and hands an as-built model to operations.

**Coordinate reference system (CRS)** · *Module 4, video 4.2*  
What your coordinates mean: where zero is, which way the axes point, and the units. For example WGS 84, SWEREF 99 TM, or a BIM model's local system.


## D

**Data Act** · *Module 7, video 7.5*  
The EU regulation that gives users the right to the data their connected devices produce, and makes it easier to switch cloud providers.

**Data quality checks** · *Module 5, video 5.6*  
Four checks where data is joined: completeness, consistency, timeliness and provenance.

**Data space** · *Module 6, video 6.4*  
A way to share data across organisations where each owner keeps its data and a connector checks every request against the owner's usage rules.

**Decision layer** · *Module 7, video 7.3*  
AI on top of a twin that turns its data into recommendations or actions.

**Design twin** · *Module 2, video 2.6*  
The twin during design. The design model plus simulation, checked against data measured in the existing building or a similar one.

**Digital model** · *Module 1, video 1.4*  
A digital representation with no automatic data flow in either direction; everything is updated by hand.

**Digital shadow** · *Module 1, video 1.4*  
Automatic data flow from the physical to the digital side only; action goes back through a person.

**Digital twin** · *Module 1, video 1.3*  
A digital representation of a target entity with data connections that enable convergence between the physical and digital states at an appropriate rate of synchronization.


## E

**Edge computing** · *Module 3, video 3.6*  
Processing on or near site, for anything urgent or that must work without the network.

**Edge gateway** · *Module 3, video 3.3*  
A small computer on site that reads local systems such as the BMS, checks the data and sends it on.

**EPBD** · *Module 7, video 7.5*  
The EU Energy Performance of Buildings Directive, recast in 2024.

**ERD (entity relationship diagram)** · *Module 5, video 5.4*  
Boxes for entities, named lines for relations, marks for cardinality.

**ETL** · *Module 5, video 5.6*  
Extract, transform, load: moving data from a source system into the twin through a mapping. Needed when the source doesn't share the twin's vocabulary, so each mapping is upkeep.

**EU AI Act** · *Module 7, video 7.3*  
The EU regulation that sets risk-based rules for AI; high-risk uses need human oversight, logging and documentation.


## F

**Federated twin** · *Module 2, video 2.5*  
Separately owned twins that keep their owners but agree on what to share, so a loop can close across them.

**Five checks** · *Module 2, video 2.4*  
This course's synthesis of the standards: virtual representation, two-way flow, kept in sync, whole lifecycle, clear purpose.

**Format vs meaning** · *Module 3, video 3.6*  
Converting data into the same format (syntax) doesn't make systems agree on what it refers to (semantics).


## G

**Garbage in, garbage out** · *Module 3, video 3.4*  
A model trained on wrong data learns the wrong normal, and its output still looks confident.

**Georeferencing** · *Module 4, video 4.2*  
Pinning a model to the earth with a known point, the direction to north and the height system.

**GIS** · *Module 3, video 3.5*  
Geographic information systems. Software that stores and analyses where things are.

**Grounding** · *Module 5, video 5.7*  
Making an AI model answer from a trusted source, such as the twin's graph, and show where each fact came from.


## H

**Handover rule** · *Module 2, video 2.6*  
At every handover, name who owns the twin, who updates it and who may act on it.


## I

**IFC** · *Module 4, video 4.4*  
Industry Foundation Classes, the open buildingSMART standard for building information (ISO 16739).

**IfcMapConversion** · *Module 4, video 4.5*  
The part of IFC4 that stores where a BIM model sits on earth.

**Information mechanism** · *Module 1, video 1.3*  
The connection between the physical and the digital side. Data coming in from sensors, and decisions going back.

**Instance / aggregate twin** · *Module 2, video 2.5*  
A twin of one specific asset, and a view across many instance twins that lets you compare them.

**Interconnected / integrated** · *Module 2, video 2.5*  
Twins linked through translators between their own models, or through one shared vocabulary such as a common data model or ontology.


## K

**Knowledge graph** · *Module 5, video 5.6*  
An ontology filled with real instances and data.


## L

**Level of Detail (LoD)** · *Module 4, video 4.4*  
LoD0 footprint, LoD1 block, LoD2 roof shape, LoD3 outer details; CityGML 3.0 can add indoor spaces at any LoD.

**Levels of autonomy** · *Module 7, video 7.3*  
How far an AI decides: it informs, recommends, acts with approval, or acts alone. The level follows the risk.

**Lifecycle phases** · *Module 2, video 2.6*  
The life of a twin: creation, operation, evolution (kept in step with the building) and retirement.

**Live, static and event data** · *Module 3, video 3.3*  
What the building is doing now (readings), what it is (BIM, drawings) and what has happened to it (maintenance, incidents).

**LLM (large language model)** · *Module 7, video 7.1*  
An AI model trained on large amounts of text that can read and write language and code, and increasingly use tools.


## M

**Mapping** · *Module 5, video 5.6*  
The rule that turns a field in a source system into a class or property in the ontology.

**Maturity level** · *Module 2, video 2.3*  
How far a twin is embedded in operations, from replication through connection, synchronisation, interaction and automation to interoperability. "Twin" starts at level 4.


## O

**Ontology** · *Module 5, video 5.2*  
A shared, written-down vocabulary of the kinds of things in a domain (classes), how they relate (properties) and the rules they follow.

**Open Urban Platform** · *Module 4, video 4.4*  
DIN SPEC 91357, a reference architecture for a city data platform that many organisations can plug into through open interfaces.

**Open-weight model** · *Module 7, video 7.4*  
A model whose trained weights are published, so anyone can run it on their own hardware, locally or self-hosted.

**Owner, runner, builder** · *Module 6, video 6.5*  
Owning a twin (priorities, budget, accountability), running it day to day, and building and updating it are different jobs.


## P

**Physical entity** · *Module 1, video 1.3*  
The real thing a twin represents, such as a building, bridge, tunnel or district.

**Predictive maintenance** · *Module 1, video 1.2*  
Fixing equipment before it fails, using trends in its data such as vibration and temperature.

**Privacy by design** · *Module 5, video 5.6*  
Leaving out personal data the twin doesn't need, at the point where it comes in, rather than removing it later.


## R

**Renovation passport / digital building logbook** · *Module 7, video 7.5*  
A step-by-step renovation plan for a specific building, and one place for the relevant data about a building throughout its life.

**Roadmap, phase and gate** · *Module 6, video 6.5*  
A plan in phases, each with a goal, a gate that must be passed before the next phase starts, and the people who join.


## S

**Scale** · *Module 4, video 4.3*  
How much of the world a twin covers. As it grows, the resolution drops, the objects multiply, updates slow down and the owners change.

**Scan-vs-BIM** · *Module 2, video 2.6*  
Comparing regular scans of a building site with the design BIM, so that what was built is checked against what was planned while it can still be fixed.

**Silent data** · *Module 6, video 6.3*  
What people do, or choose not to do, that no sensor records.

**Stack** · *Module 3, video 3.2*  
The five layers of a working twin: sense, connect, store, model and analyse, see and act.

**Surrogate model** · *Module 3, video 3.4*  
A fast, trained stand-in for a slow simulation.

**Synchronous / asynchronous** · *Module 2, video 2.2*  
Data exchanged more or less continuously, or at intervals. Neither is better; the rate should suit the use.


## T

**Tactical / strategic twin** · *Module 6, video 6.2*  
A twin that fixes one problem in one building, or a platform every building plugs into, where each new twin costs less.

**Temporal resolution** · *Module 2, video 2.2*  
How finely data is kept over time (every second, every 15 minutes, daily). Choose the coarsest that still answers your question.

**Token** · *Module 7, video 7.4*  
The unit of text a model reads and writes; cloud models are billed per token.

**Twin graph** · *Module 3, video 3.5*  
A model of things and the relationships between them, with live data attached.

**Twin the process** · *Module 5, video 5.1*  
Model the process a building supports (with its purpose and measure), not only the assets in it.


## V

**Vector / raster data** · *Module 4, video 4.2*  
Things as points, lines and polygons with attributes (vector), or a grid of cells each holding a value (raster).

**Vendor lock-in** · *Module 7, video 7.4*  
Being unable to change supplier without rebuilding, because hardware, software or data only work with that supplier.

**Virtual replica** · *Module 1, video 1.3*  
The digital side of a twin. Geometry, how the systems are connected, simulations and analysis, kept up to date with operational data.


## W

**What-if analysis** · *Module 1, video 1.2*  
Testing a change on the digital side before making it in the real building.

**WMS / OGC API – Features / 3D Tiles** · *Module 4, video 4.4*  
Web standards that return a map picture, the features themselves as data, and a streamed 3D city.
