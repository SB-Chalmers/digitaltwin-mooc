# Module 5: Quiz Questions

## Quiz Overview

- **Number of Questions**: 10 (5 ungraded self-assessment + 5 graded)
- **Question Types**: Multiple choice
- **Passing Score**: 70% (for graded quiz)
- **Attempts**: Unlimited (ungraded), Up to 3 (graded)
- **Time Limit**: None (untimed)
- **Resources**: Closed book (rely on module content)

---

## Ungraded Self-Assessment Questions

### Question U1: Why Ontologies?

**What is the primary advantage of ontology-mediated integration over point-to-point integration?**

A) It eliminates the need for any data transformation  
B) Each new system needs only one mapping to the shared vocabulary, scaling linearly  
C) It requires fewer sensors in the building  
D) It only works with one data source at a time  

**Correct Answer**: B

**Explanation**: Point-to-point integration scales quadratically — every new system requires adapters to every existing system. Ontology-mediated integration requires each system to map to the shared vocabulary once, scaling linearly (O(n) instead of O(n²)). Data transformation is still needed (the mapping), but it's done once per system rather than once per pair.

---

### Question U2: Ontology Components

**An ontology defines three core elements. Which of the following is NOT one of them?**

A) Classes — categories of things (e.g., Room, Sensor)  
B) Properties — attributes and relationships (e.g., hasArea, locatedIn)  
C) Constraints — rules about valid relationships  
D) Algorithms — computational methods for analysing data  

**Correct Answer**: D

**Explanation**: An ontology defines Classes (categories), Properties (attributes and relationships), and Constraints (rules about what is valid). Algorithms are part of the application layer that uses the ontology — they are not part of the ontology itself.

---

### Question U3: Ontology Design Starting Point

**When creating an ontology for a digital twin, the recommended starting point is:**

A) The database schema of the existing BMS  
B) The processes and use cases the twin needs to support  
C) An exhaustive list of every piece of equipment in the building  
D) The naming conventions used by the facility management team  

**Correct Answer**: B

**Explanation**: Starting from processes ensures the ontology captures what the twin needs to *do* — the concepts and relationships required by its use cases. Starting from existing data structures (A, C, D) risks mirroring one system's structure rather than modelling the domain.

---

### Question U4: Existing AEC Ontologies

**Which ontology is specifically designed for building topology — defining spatial containment relationships like Building → Storey → Space?**

A) Brick Schema  
B) RealEstateCore  
C) BOT (Building Topology Ontology)  
D) SSN/SOSA  

**Correct Answer**: C

**Explanation**: BOT (Building Topology Ontology), developed by W3C, focuses on spatial structure with concepts like `bot:Building`, `bot:Storey`, and `bot:Space` and their containment relationships. Brick Schema covers building operations (sensors, equipment, zones). RealEstateCore targets commercial real estate. SSN/SOSA covers sensor observations in a domain-independent way.

---

### Question U5: Data Quality

**A temperature sensor in a building stopped reporting data three days ago. The analytics platform shows the zone's occupancy as "zero" for those three days. Which data quality dimension is most directly at issue?**

A) Completeness  
B) Consistency  
C) Timeliness  
D) Provenance  

**Correct Answer**: C

**Explanation**: Timeliness refers to whether data is arriving when expected. A sensor that silently stops reporting creates a gap that can be misinterpreted — "no data" looks like "value is zero." Completeness is also relevant (the data is missing), but the core issue is that the system failed to detect the stale data and distinguish absence from a zero reading.

---

## Graded Module Quiz Questions

### Question G1: ETL Process

**In the ETL process for digital twin data integration, the "Transform" step is responsible for:**

A) Extracting raw data from BMS via BACnet or MQTT  
B) Mapping raw data to ontology concepts, converting units, and normalising timestamps  
C) Storing transformed data in a graph database or time-series database  
D) Visualising data on a dashboard for facility managers  

**Correct Answer**: B

**Explanation**: Transform is the middle step of ETL. It maps raw data to ontology concepts (e.g., "AHU-3A" becomes an instance of `AirHandlingUnit`), converts units (°F to °C), and normalises timestamps to UTC. Extract (A) pulls data from sources. Load (C) stores processed data. Visualisation (D) is a downstream application, not part of ETL.

---

### Question G2: Ontology Benefits

**A building undergoes renovation: the old chiller is removed and a new, more efficient chiller is installed. In an ontology-driven digital twin, what changes are needed?**

A) The entire ontology must be redesigned from scratch  
B) The chiller instance is decommissioned and a new instance is created; the ontology structure stays the same  
C) A new point-to-point adapter must be written for every system connected to the chiller  
D) The ontology cannot handle equipment changes without a new version  

**Correct Answer**: B

**Explanation**: This illustrates the extensibility benefit of ontologies. The class `Chiller` and its relationships (`partOf` HVACSystem, `serves` Zones) remain unchanged. Only the instance data is updated — the old chiller is archived, the new one is registered. The ontology structure is stable; only instances change.

---

### Question G3: IFC-to-Ontology Mapping

**When mapping IFC data from a BIM model to a building ontology, which of the following describes a common challenge?**

A) IFC has no concept of spatial structure  
B) IFC relationship classes (e.g., IfcRelContainedInSpatialStructure) may not map directly to the ontology's simpler relationship properties  
C) IFC files cannot be read by modern software  
D) Ontologies cannot represent spatial concepts  

**Correct Answer**: B

**Explanation**: IFC uses explicit relationship classes (e.g., `IfcRelContainedInSpatialStructure`) that express containment through intermediate objects, while ontologies typically use direct properties (e.g., `containedIn`). This structural difference makes mapping non-trivial and requires explicit documentation. IFC does model spatial structure (A is false), can be read by modern tools (C is false), and ontologies handle spatial concepts well (D is false).

---

### Question G4: Process-Centric vs. Asset-Centric

**A process-centric ontology includes a concept called `CoolingProcess` that links an air handling unit, a chilled water loop, and a set of zones. What type of question does this enable that a purely asset-centric ontology cannot easily answer?**

A) "What is the current temperature reading of sensor AHU-3A?"  
B) "What happens to occupant comfort if the chiller is taken offline for maintenance?"  
C) "How many air handling units are installed in the building?"  
D) "When was sensor AHU-3A last calibrated?"  

**Correct Answer**: B

**Explanation**: A process-centric ontology captures the functional purpose of equipment and how components work together to deliver outcomes. This enables reasoning about the impact of changes — "if the chiller goes offline, which CoolingProcesses are affected, and which zones lose comfort?" An asset-centric model can answer questions about individual assets (A, C, D) but lacks the functional relationships to reason about process-level impacts.

---

### Question G5: Integration Patterns

**A building digital twin uses streaming integration for live BMS sensor data and batch integration for quarterly BIM model updates. Which statement best explains this design choice?**

A) Streaming is always superior to batch, so it should be used for everything  
B) Sensor data requires real-time processing for operational decisions, while BIM geometry changes infrequently and can be imported periodically  
C) Batch integration is only used when streaming technology is unavailable  
D) BIM models are too small for streaming and must be processed in bulk  

**Correct Answer**: B

**Explanation**: The choice between streaming and batch depends on the use case. Sensor data drives real-time decisions (fault detection, optimisation), so it must be processed as it arrives. BIM geometry changes rarely (renovations, not every second), so periodic batch imports are appropriate and simpler to implement. Most digital twins use a combination of both patterns matched to data characteristics.

---

## Additional Question Bank (for Quiz Variety)

### Question A1: Brick Schema

**Brick Schema was developed primarily for which purpose?**

A) Architectural visualisation and rendering  
B) Describing buildings, their subsystems, and operational points (sensors, setpoints, commands)  
C) Structural engineering analysis  
D) Urban planning and zoning compliance  

**Correct Answer**: B

**Explanation**: Brick Schema is an open-source ontology for describing buildings, their subsystems, and the points (sensors, setpoints, commands) that connect them. It was developed for building operations — energy management, fault detection, and occupant comfort — not for visualisation, structural analysis, or urban planning.

---

### Question A2: Cross-Domain Ontologies

**Connecting a building digital twin to a transportation ontology could enable which of the following insights?**

A) Understanding how employee commuting patterns affect peak energy demand and ventilation needs  
B) Determining the structural load capacity of the building  
C) Calculating the architectural aesthetics score of the facade  
D) Measuring the acoustic performance of interior walls  

**Correct Answer**: A

**Explanation**: Cross-domain connections reveal insights that neither domain can provide alone. Commuting patterns affect when people arrive, which drives peak occupancy, which determines ventilation requirements and energy demand. This is only possible when ontologies are composable and extensible across domain boundaries.

---

### Question A3: Incremental Ontology Design

**An ontology for a building digital twin starts with Version 1 covering spatial structure and HVAC topology. Version 2 adds fault detection concepts. Why is this incremental approach recommended?**

A) It is cheaper to buy separate software licences for each version  
B) Each version extends the previous one without breaking existing functionality, managing complexity progressively  
C) Regulatory requirements demand versioned ontologies  
D) Version 1 must be deleted before Version 2 can be created  

**Correct Answer**: B

**Explanation**: Incremental versioning manages complexity by building the ontology progressively. Each version adds concepts for new use cases (fault detection, IAQ) while keeping existing classes and relationships intact. No existing functionality breaks — the ontology is extended, not rewritten. This mirrors how real buildings add capabilities over time.

---

### Question A4: Data Provenance

**Why is data provenance particularly important in a digital twin used for operational decision-making?**

A) It makes the data look more professional in reports  
B) It allows tracing each piece of data back to its source for debugging, auditing, and stakeholder trust  
C) It reduces the total amount of storage needed  
D) It eliminates the need for data quality checks  

**Correct Answer**: B

**Explanation**: Provenance records where each value came from and when. When a digital twin drives operational decisions (adjusting setpoints, scheduling maintenance), stakeholders need confidence in the data. If something goes wrong, provenance allows tracing the chain of evidence. This is essential for debugging, compliance auditing, and building trust with operators who rely on the twin's outputs.

---

### Question A5: Service-Oriented Modelling

**A service-oriented ontology includes a `ComfortService` concept that maps comfort delivery to assets, energy consumption, and occupant satisfaction. Which stakeholder perspective does this primarily serve?**

A) The HVAC engineer who needs to calibrate individual sensors  
B) The building owner or facility manager who needs to understand cost, performance, and occupant experience  
C) The architect who designed the original HVAC layout  
D) The construction contractor who installed the ductwork  

**Correct Answer**: B

**Explanation**: Service-oriented modelling aligns with the building owner or facility manager's perspective — they care about outcomes (comfort, cost per m², satisfaction) rather than individual equipment details. It enables questions like "How much does comfort cost?" which are strategic decisions. Engineers (A) benefit from asset-centric views; architects (C) and contractors (D) typically need design-time rather than operations-time models.
