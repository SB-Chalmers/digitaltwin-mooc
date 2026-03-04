# Module 2: Quiz Questions

## Quiz Overview

- **Number of Questions**: 10 (5 ungraded self-assessment + 5 graded)
- **Question Types**: Multiple choice
- **Passing Score**: 70% (for graded quiz)
- **Attempts**: Unlimited (ungraded), Up to 3 (graded)
- **Time Limit**: None (untimed)
- **Resources**: Closed book (rely on module content)

---

## Ungraded Self-Assessment Questions

### Question U1: Temporal Resolution

**Which statement best describes "temporal resolution" in digital twins?**

A) The image quality of 3D visualizations  
B) The frequency at which data is captured and synchronized  
C) The time it takes to build a digital twin  
D) The expected lifespan of the digital twin  

**Correct Answer**: B

**Explanation**: Temporal resolution refers to the granularity of time in your data-how frequently measurements are taken and synchronized between physical and digital entities. High temporal resolution means more frequent updates (seconds), while low resolution means less frequent updates (hours or days).

---

### Question U2: Digital Shadow vs. Digital Twin

**A building management system collects real-time data from HVAC sensors and displays it on a dashboard, but operators must manually adjust setpoints. This system is:**

A) A digital twin  
B) A digital shadow  
C) A digital model  
D) A federated twin  

**Correct Answer**: B

**Explanation**: This is a digital shadow because there is automated data flow FROM the physical building TO the digital representation (sensors to dashboard), but no automated feedback FROM digital TO physical. Manual operator intervention is required to affect changes.

---

### Question U3: Maturity Levels

**According to Klar et al.'s maturity framework, at which level does a digital twin begin to act autonomously on the physical system without requiring human approval?**

A) Level 3 - Synchronization  
B) Level 4 - Interaction  
C) Level 5 - Automation  
D) Level 6 - Interoperability  

**Correct Answer**: C

**Explanation**: Level 5 (Automation) is where the digital twin makes autonomous decisions and acts on the physical system without human intervention. Level 4 (Interaction) involves bidirectional exchange but still requires human decision-making. Level 6 (Interoperability) extends automation across multiple collaborating digital twins.

---

### Question U4: Federated Digital Twins

**What is the primary advantage of a federated digital twin approach?**

A) It eliminates the need for data standards  
B) It allows multiple organizations to maintain their own twins while sharing relevant data  
C) It is simpler to implement than a single integrated twin  
D) It reduces the total amount of data collected  

**Correct Answer**: B

**Explanation**: Federation preserves data ownership and domain expertise while enabling collaboration. Each organization maintains its own digital twin but agrees on protocols for data exchange, making it suitable for complex multi-stakeholder environments like smart cities.

---

### Question U5: Lifecycle Phases

**During which digital twin lifecycle phase would replacing an aging HVAC system and integrating new sensors occur?**

A) Creation and Initialization  
B) Operation and Synchronization  
C) Evolution and Updating  
D) Retirement and Archival  

**Correct Answer**: C

**Explanation**: Evolution and Updating addresses changes to the physical asset that require corresponding updates to the digital twin. Equipment replacement, renovations, and technology upgrades all fall into this phase.

---

## Graded Module Quiz Questions

### Question G1: DIN Criteria

**According to DIN standards, which of the following is NOT a required characteristic of a digital twin?**

A) Bidirectional data flow  
B) Synchronization mechanism  
C) Artificial intelligence capabilities  
D) Virtual representation  

**Correct Answer**: C

**Explanation**: DIN standards require: virtual representation, bidirectional data flow, synchronization mechanism, lifecycle perspective, and fit for purpose. While AI can enhance a digital twin, it is not a defining requirement. A digital twin can use rule-based logic or human decision-making without AI.

---

### Question G2: Scale Classification

**A digital twin that represents an entire city's transportation, energy, and building systems would be classified as:**

A) Component Twin  
B) Asset Twin  
C) System Twin  
D) Urban Twin  

**Correct Answer**: D

**Explanation**: An Urban Twin operates at city or district scale, integrating multiple systems (transportation, energy, buildings) across the urban environment. It represents the broadest scale in the component → asset → system → urban hierarchy.

---

### Question G3: Synchronous vs. Asynchronous

**A structural health monitoring system updates its digital twin with sensor readings every 6 hours. This data exchange is best described as:**

A) Synchronous  
B) Asynchronous  
C) Real-time  
D) Continuous  

**Correct Answer**: B

**Explanation**: Asynchronous data exchange occurs at intervals rather than continuously. Six-hour intervals is clearly periodic/asynchronous. Synchronous, real-time, and continuous all imply immediate or near-immediate data exchange.

---

### Question G4: Lifecycle Management

**Why is lifecycle management particularly challenging for digital twins in the AEC sector compared to manufacturing?**

A) AEC digital twins require more sensors  
B) Buildings and infrastructure can last 50-100+ years, outliving multiple technology generations  
C) AEC projects have fewer stakeholders  
D) Manufacturing digital twins don't require updates  

**Correct Answer**: B

**Explanation**: The long lifespan of built assets (50-100+ years) means digital twins must survive multiple generations of technology platforms, software updates, and ownership changes. Manufacturing assets typically have shorter lifecycles. This creates unique challenges for data migration, platform continuity, and governance.

---

### Question G5: Evaluating Digital Twin Claims

**A vendor claims their product is a "digital twin" for building energy management. The system receives sensor data from the building and displays energy consumption patterns, but all optimization decisions are made by human operators who manually adjust building systems. Using DIN criteria, what is the most accurate assessment?**

A) This is a true digital twin because it has a virtual representation  
B) This is a digital shadow because it lacks bidirectional automated data flow  
C) This is a digital model because it has no data connection  
D) This cannot be evaluated without more information  

**Correct Answer**: B

**Explanation**: According to DIN criteria, a digital twin requires bidirectional automated data flow. This system has automated flow from physical to digital (sensors to display) but requires manual intervention for digital to physical (operator adjusts systems). This meets the definition of a digital shadow, not a digital twin.

---

## Additional Question Bank (for Quiz Variety)

### Question A1: Instance vs. Aggregate

**A facility manager oversees 25 office buildings, each with its own digital twin. They want to compare energy performance across all buildings. What type of digital twin would best serve this need?**

A) Instance Twin  
B) Aggregate Twin  
C) Component Twin  
D) Urban Twin  

**Correct Answer**: B

**Explanation**: An aggregate twin combines data from multiple instance twins to provide portfolio-level insights. It enables comparison, benchmarking, and optimization across multiple assets.

---

### Question A2: Creation Phase

**Which of the following activities typically occurs during the Creation and Initialization phase of a digital twin lifecycle?**

A) Predicting equipment failures  
B) Transferring the twin to a new building owner  
C) Establishing baseline operational data  
D) Archiving historical records  

**Correct Answer**: C

**Explanation**: During Creation and Initialization, the digital twin is set up with foundational data, sensors are configured, and baseline operational parameters are established. Prediction (B) happens during Operation, transfer during Evolution, and archiving during Retirement.

---

### Question A3: Data Relationships in Digital Twins

**A key principle of effective digital twins is that "the value comes from relationships between data elements, not isolated measurements." What does this principle imply for digital twin design?**

A) Digital twins should focus on collecting as much data as possible  
B) The value of a digital twin comes from connecting related data elements to support processes  
C) Digital twins should only use artificial intelligence  
D) Physical sensors are more important than data models  

**Correct Answer**: B

**Explanation**: This principle emphasizes that isolated data points have limited value-the real power of digital twins comes from understanding how data elements relate to each other and to operational processes. A digital twin that understands these relationships can provide insights that siloed systems cannot.

---

### Question A4: Retirement Considerations

**A historic building is being demolished. Which of the following is a valid reason to archive its digital twin rather than delete it?**

A) The digital twin might be worth money in the future  
B) Legal requirements may mandate retention of construction records  
C) The building owner wants to remember it  
D) It takes too long to delete large datasets  

**Correct Answer**: B

**Explanation**: Legal and regulatory requirements often mandate retention of construction and operational records for liability, environmental, or historical purposes. This is a practical governance consideration for digital twin retirement, not sentiment or speculation.

---

### Question A5: Interconnected vs. Integrated

**Two digital twins exchange data through APIs but maintain completely separate data models. This relationship is best described as:**

A) Federated  
B) Interconnected  
C) Integrated  
D) Synchronized  

**Correct Answer**: B

**Explanation**: Interconnected twins exchange data but maintain separate data models-they communicate through interfaces like APIs. Integrated twins share a common data model or ontology. Federation is an organizational arrangement that could use either approach.

---

## Quiz Design Notes

### Learning Outcome Alignment

| Question | MLO | Bloom's Level |
|----------|-----|---------------|
| U1 | MLO2.1 | Remember |
| U2 | MLO2.1 | Apply |
| U3 | MLO2.1 | Understand |
| U4 | MLO2.3 | Understand |
| U5 | MLO2.3 | Apply |
| G1 | MLO2.2 | Remember |
| G2 | MLO2.1 | Remember |
| G3 | MLO2.1 | Apply |
| G4 | MLO2.3 | Analyze |
| G5 | MLO2.2 | Apply |

### Distractors Design Principles
- Distractors represent common misconceptions
- All options are plausible at first glance
- Wrong answers reveal specific misunderstandings
- Explanations address why incorrect answers are wrong

### AEC Contextualization
- Questions use building, infrastructure, and construction examples
- Scenarios reflect realistic AEC professional situations
- Terminology matches industry usage

---

*Quiz version: 1.0*  
*Last updated: February 2026*  
*Aligned with: Module 2 script and SYLLABUS.md*
