---
marp: true
theme: digitaltwin
paginate: true
header: 'Digital Twin MOOC | Module 02'
footer: ''
---

<!-- SLIDE: M02_S01 -->
<!-- _class: title-module -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="module-number">Module 02</div>

# Understanding Digital Twin Concepts

## Precise vocabulary, evaluation criteria, and lifecycle thinking

<div class="course-info">Digital Twin MOOC | Sanjay Somanath</div>

<div class="partner-logos">
     <img src="../../../resources/media/logo/chalmers_logo.png" alt="Chalmers logo">
     <img src="../../../resources/media/logo/dtcc_logo.png" alt="DTCC logo">
</div>

<!-- NOTES
In Module 1, we covered a lot of ground together. We talked about why digital twins matter for buildings and infrastructure, we defined what they actually are using that three-component model, and we explored the difference between a digital model, a digital shadow, and a true digital twin.

Now, if you've been working in this industry for a while, you've probably noticed something. Everyone seems to be calling everything a "digital twin" these days. Your software vendor says they have a digital twin solution. The project down the street claims to be using digital twins. A conference presenter shows a 3D model and calls it a digital twin.
-->

---

<!-- SLIDE: M02_S02 -->
<!-- _class: objectives -->

# What We'll Cover

- **Terminology** - Digital shadow, synchronous/asynchronous, temporal resolution, maturity levels
- **Evaluation criteria** - Five DIN-synthesised criteria to test any "digital twin" claim
- **Types** - By scale, scope, and connection pattern
- **Lifecycle** - Creation → Operation → Evolution → Retirement
- **Practical tools** - Vocabulary & checklists you can use immediately

<!-- NOTES
So how do we cut through the noise? How do we know if something really is a digital twin, or if it's just marketing?

That's what this module is about. We're going to get precise.
-->

---

<!-- SLIDE: M02_S03 -->

## Your Learning Journey

<div class="illustration">
<iframe src="../../resources/media/illustrations/course-roadmap/index.html" width="100%" height="300"></iframe>
</div>

Module 1 gave you the *why* and the *what*.
Module 2 makes it **precise**.

<!-- NOTES
By the end of this module, you'll have the vocabulary to speak confidently about digital twins. You'll know the international standards-particularly ISO/IEC 30173 and DIN SPEC 91607-that define what qualifies as a digital twin. You'll understand the different types of digital twins and how they relate to each other. And you'll be able to trace the complete lifecycle of a digital twin, from its creation all the way through to retirement.

This matters because when you're in a meeting, evaluating a vendor, or scoping a project, you need to know what you're really talking about.

Let's start with the terminology.




Alright, let's build your vocabulary. And I don't mean this in an academic way-these are the words you'll actually use when you're writing specifications, talking to vendors, or explaining things to your project team.
-->

---

<!-- _class: section-divider -->

<div class="section-number">01</div>

# Terminology Primer
## Building the words you'll actually use

---

<!-- SLIDE: M02_S04 -->

## Building Your Vocabulary

<div class="cols-2x2">

<div class="callout">

### <span class="icon">visibility</span> Digital Shadow
One-way data flow: watching but not acting.

</div>

<div class="callout">

### <span class="icon">sync</span> Sync vs Async
How often physical and digital exchange data.

</div>

<div class="callout">

### <span class="icon">schedule</span> Temporal Resolution
Data granularity over time - seconds, minutes, days.

</div>

<div class="callout">

### <span class="icon">trending_up</span> Maturity Levels
From static replica to autonomous interoperability.

</div>

</div>

<!-- NOTES
**Digital Shadow - Let's Revisit This**
-->

---

<!-- SLIDE: M02_S05 -->

## Digital Shadow Revisited

<div class="cols-2">
<div>

**One-way automated data flow**

Sensors send temperature, occupancy, energy data to a digital representation - but nothing comes back automatically.

Most BMS dashboards today work this way:
- A human reads the dashboard
- A human decides what to change
- A human adjusts the setpoint

</div>
<div>

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-data-flow/index.html" width="100%" height="260"></iframe>
</div>

</div>
</div>

<div class="callout warning">

**Watching, but not acting.** Useful? Absolutely. A digital twin? Not yet.

</div>

<!-- NOTES
We touched on digital shadows in Module 1, but it's worth spending another moment here because this is where a lot of confusion happens.

A digital shadow is a digital representation that receives data from the physical world automatically-sensors sending temperature readings, occupancy counts, energy consumption-but it doesn't send anything back. It's watching, but it's not acting.

Think about most building management systems today. They have dashboards showing you what's happening in the building. Temperatures, air quality, equipment status. But when something needs to change? A human looks at that dashboard and manually adjusts a setpoint, or sends someone to fix a problem.

That's a digital shadow. And honestly? Digital shadows are really useful! They give you visibility you didn't have before. But they're not digital twins. Not yet.

**So What's the Difference Between Synchronous and Asynchronous?**
-->

---

<!-- SLIDE: M02_S06 -->

## Synchronous vs. Asynchronous

<div class="illustration">
<iframe src="../../resources/media/illustrations/sync-vs-async/index.html" width="100%" height="340"></iframe>
</div>

Neither is inherently better - it depends entirely on the use case.

<!-- NOTES
This is about timing. How often does data flow between your physical asset and its digital representation?

Synchronous means continuous. The digital representation is essentially always current-or as close to current as technology allows. You're talking seconds, maybe milliseconds.

Asynchronous means it happens at intervals. Every minute. Every hour. Every day. Between those updates, the physical and digital might drift apart a bit.

Now here's the thing-neither is inherently better. It completely depends on what you're trying to do. A digital twin monitoring the structural health of a bridge? It probably doesn't need second-by-second updates. Every few hours might be perfectly fine. But a twin managing real-time energy trading for a campus? You might need data every few seconds.

**Temporal Resolution**
-->

---

<!-- SLIDE: M02_S07 -->

## Temporal Resolution

<div class="illustration">
<iframe src="../../resources/media/illustrations/temporal-resolution/index.html" width="100%" height="340"></iframe>
</div>

Higher resolution costs more - more sensors, more storage, more processing - but enables more sophisticated analysis.

<!-- NOTES
This is related but slightly different. Temporal resolution is about the granularity of your data over time.

Let me give you a building energy example. Say you're creating a digital twin for energy optimization:
- High resolution: You're capturing electrical consumption every second. Great for real-time optimization, but that's a lot of data to store and process.
- Medium resolution: 15-minute intervals. This actually aligns with how many utilities bill for demand, so it's perfect for demand response programs.
- Low resolution: Daily totals. Fine for monthly reporting, but you can't do much optimization with it.

The resolution you choose should match your use case. Higher resolution costs more-more sensors, more storage, more processing-but it enables more sophisticated analysis.

**Maturity Levels**
-->

---

<!-- SLIDE: M02_S08 -->

## Maturity Levels (Klar et al.)

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-maturity-levels/index.html" width="100%" height="420"></iframe>
</div>

<div class="source">Klar, Arvidsson & Angelakis, 2024</div>

<!-- NOTES
This describes how deeply your digital twin is embedded in actual operations. Klar, Arvidsson, and Angelakis proposed a maturity framework with six levels, building on earlier work by Evans and others in the built environment. Think of it as a spectrum:

Level 1 is **replication**. You've created a digital replica of the physical assets-geometry, static data, a faithful digital copy. But it's not connected to reality.

Level 2 is **connection**. Now you've attached models of physical or business processes-energy models, scheduling logic, maintenance records. The twin can estimate effects using historical data.

Level 3 is **synchronization**. Real-time sensor data flows in. The twin knows what's happening *right now*, not just what happened last month. You have situational awareness.

Level 4 is **interaction**. This is where bidirectional exchange begins. The twin doesn't just receive data-it can send commands back. Think remote control of HVAC setpoints based on simulation results.

Level 5 is **automation**. The twin makes autonomous decisions-adjusting operations, scheduling maintenance-based on real-time and historical data, with self-learning capabilities.

Level 6 is **interoperability**. This is the frontier. Multiple digital twins collaborate across system boundaries-a building twin sharing energy demand with a grid twin, a port twin coordinating with a supply chain twin. This enables system-of-systems optimization.

Most digital twins in AEC today operate somewhere between Level 1 and Level 3. Full automation is still rare, and true interoperability across independent twins remains largely aspirational-but it's where the field is heading.
-->

---

<!-- SLIDE: M02_S09 -->

## The Power of Connected Data

<div class="illustration">
<iframe src="../../resources/media/illustrations/connected-data/index.html" width="100%" height="340"></iframe>
</div>

The value isn't in any single data point - it's in knowing **temperature + occupancy + HVAC schedule + energy price + weather** and how they all relate.

<!-- NOTES
**Why Relationships Matter**

Here's something important to understand: the value of a digital twin isn't in any single data point. It's not knowing the temperature. It's knowing the temperature AND the occupancy AND the HVAC schedule AND the energy price AND the weather forecast, and understanding how they all relate to each other.

That's when a digital twin can do things that isolated systems can't. The relationships between data elements create the value-not the data points themselves.




Okay, so we've got the vocabulary. Now let's talk about how we actually evaluate whether something is a digital twin or not. Because remember-lots of things get called digital twins that probably shouldn't be.
-->

---

<!-- _class: section-divider -->

<div class="section-number">02</div>

# Key Characteristics
## Five criteria to cut through the marketing

---

<!-- SLIDE: M02_S10 -->

## Introducing the Standards

<div class="cols-3">

<div class="callout">

### ISO/IEC 30173
Global terminology and concepts for digital twins.

</div>

<div class="callout">

### DIN SPEC 91607
Focused on **urban** digital twins - city-scale requirements.

</div>

<div class="callout">

### DIN SPEC 91357
Reference architecture for open urban platforms.

</div>

</div>

<br>

<div class="callout info">

From these standards we synthesize **five evaluation criteria** - a practical checklist you can use to assess any "digital twin" claim.

</div>

<!-- NOTES
This is where international standards come in. There are several relevant ones: ISO/IEC 30173 provides the global terminology and concepts, DIN SPEC 91607 focuses specifically on urban digital twins, and DIN SPEC 91357 provides a reference architecture for open urban platforms. 

Drawing on these standards, we can synthesize five evaluation criteria that help you assess whether something truly qualifies as a digital twin. These aren't taken verbatim from any single standard-they're a practical synthesis that captures the essential requirements across the standards landscape.
-->

---

<!-- SLIDE: M02_S11 -->

## The Five Evaluation Criteria

<div class="illustration">
<iframe src="../../resources/media/illustrations/din-criteria/index.html" width="100%" height="340"></iframe>
</div>

*"Is it really a digital twin?"* - Walk through these five checkboxes.

<!-- NOTES
**The Five Criteria**

I'm going to walk through each one, and I want you to think about systems you've worked with and whether they'd pass this test.

**First: There has to be a Virtual Representation**
-->

---

<!-- SLIDE: M02_S12 -->

## ① Virtual Representation

<div class="cols-2">
<div>

The digital representation must go **beyond static geometry** to include dynamic operational data.

- Geometric model (BIM) - the starting point
- System relationships - how things connect
- Operational data - live readings & status
- Simulation capacity - predict behavior

</div>
<div>

<div class="highlight-box">

**BIM is necessary, not sufficient.**

</div>

A frozen-in-time model from the design phase doesn't qualify. The representation must be *alive* with operational context.

</div>
</div>

<!-- NOTES
Seems obvious, right? But it's worth being explicit. There needs to be some kind of digital representation of the physical thing. This could be a 3D geometric model, a data model, a simulation model-or often some combination of all of these.

In AEC, this usually starts with BIM. But here's the key: it has to go beyond static geometry. It needs to include dynamic, operational data. A frozen-in-time model from the design phase isn't enough.

**Second: Bidirectional Data Flow**
-->

---

<!-- SLIDE: M02_S13 -->

## ② Bidirectional Data Flow

<div class="cols-2">
<div>

**This is the key differentiator.**

<div class="stagger">

- **Physical → Digital:** sensors, measurements, status
- **Digital → Physical:** commands, setpoints, optimization

</div>

If a human has to manually implement changes, it fails the DIN criteria.

</div>
<div>

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-data-flow/index.html" width="100%" height="260"></iframe>
</div>

</div>
</div>

<!-- NOTES
This is the big one. This is what separates a digital twin from a digital shadow.

Data has to flow in both directions:
- Physical to digital: sensor data, measurements, status updates flowing into the twin
- Digital to physical: commands, setpoints, optimization parameters flowing back out

If there's no automated feedback path-if a human has to manually implement any changes-then by DIN criteria, it's not a digital twin.

**Third: A Synchronization Mechanism**
-->

---

<!-- SLIDE: M02_S14 -->

## ③ Synchronization Mechanism

<div class="cols-2">
<div>

A defined, systematic, **automated** mechanism for data exchange. Must specify:

- **What** data gets exchanged?
- **How often?** (sync ≠ continuous)
- **Conflict resolution** - what if physical and digital disagree?

Asynchronous is fine - but must be deliberate and documented.

</div>
<div>

<div class="callout info">

**Sync ≠ Real-time**

A bridge monitoring twin updating every 4 hours has a valid synchronization mechanism. What matters is that it's *systematic and automated*.

</div>

</div>
</div>

<!-- NOTES
It's not enough to just have data flowing. There needs to be a defined mechanism for how that synchronization happens. What data gets exchanged? How often? What happens if there's a conflict between what the physical world is doing and what the digital world expects?

The synchronization doesn't have to be continuous-remember, asynchronous can be perfectly appropriate-but it has to be systematic and automated.

**Fourth: Lifecycle Perspective**
-->

---

<!-- SLIDE: M02_S15 -->

## ④ Lifecycle Perspective

The twin should span the **relevant lifecycle phases** of the physical asset.

<div class="process-flow">

**Design** → **Construction** → **Operation** → **Renovation** → **End of Life**

</div>

<br>

<div class="callout warning">

**Buildings live 50–100 years.** A twin archived after construction isn't fulfilling the lifecycle promise - it's just a design artifact.

</div>

<!-- NOTES
This one is particularly important for AEC. The digital twin should span the relevant lifecycle phases of the physical asset.

Think about buildings. They're designed, constructed, operated, renovated, maybe repurposed, and eventually demolished-all over a span of 50, 80, maybe 100 years. A digital twin that only covers the design phase, then gets archived when construction is complete? That's not living up to the lifecycle promise.

**Fifth: Fit for Purpose**
-->

---

<!-- SLIDE: M02_S16 -->

## ⑤ Fit for Purpose

<div class="cols-2x2">

<div class="callout">

### <span class="icon">bolt</span> Energy Optimization
Weather + occupancy + price → automatic HVAC adjustment.

</div>

<div class="callout">

### <span class="icon">build</span> Predictive Maintenance
Catch problems before failure - save downtime & costs.

</div>

<div class="callout">

### <span class="icon">meeting_room</span> Space Management
How rooms are *actually* used vs. how they were *designed*.

</div>

<div class="callout">

### <span class="icon">thermostat</span> Comfort Management
Occupant satisfaction balanced with efficiency.

</div>

</div>

<br>

Ask: ***"What problem are we solving?"*** - If there's no clear answer, you're not ready.

<!-- NOTES
Finally, the digital twin has to actually serve a defined purpose. It's not a technical exercise just for the sake of it. It should enable specific use cases and deliver measurable value.

This seems obvious, but you'd be surprised how many digital twin projects start without a clear answer to "what problem are we solving?"
-->

---

<!-- SLIDE: M02_S17 -->

## Applying the Criteria

<div class="cols-2">
<div>

<div class="callout warning">

### Example A: Archived BIM
- ✅ Virtual representation
- ❌ Bidirectional data flow
- ❌ Synchronization mechanism
- ❌ Lifecycle perspective
- ⚠️ Fit for purpose (design only)

**Verdict: Digital Model**

</div>

</div>
<div>

<div class="callout success">

### Example B: Smart HVAC System
- ✅ Virtual representation
- ✅ Bidirectional data flow
- ✅ Synchronization mechanism
- ✅ Lifecycle perspective
- ✅ Fit for purpose

**Verdict: Digital Twin** ✓

</div>

</div>
</div>

<!-- NOTES
**Let's Apply This**

Let me give you two examples and we'll evaluate them together.

Example 1: A BIM model created during design, then archived when construction finishes. It's detailed, it's accurate, it represents the building beautifully.

Let's check: Virtual representation? Yes. Bidirectional data flow? No-there's no data flowing at all after construction. Synchronization mechanism? No. Lifecycle perspective? No-it only covers design. Fit for purpose? Maybe during design, but not operationally.

Verdict? That's a digital model. Valuable, but not a digital twin.

Example 2: A building management system that monitors HVAC equipment with sensors, analyzes occupancy patterns, and automatically adjusts temperature setpoints based on predictions.

Virtual representation? Yes-there's a data model of the HVAC system and spaces. Bidirectional data flow? Yes-sensors in, commands out automatically. Synchronization mechanism? Yes-it's continuous. Lifecycle perspective? Yes-it covers the operational phase. Fit for purpose? Yes-energy optimization.

Verdict? This qualifies as a digital twin for HVAC operations.

Now you have a framework. When someone shows you their "digital twin," you can evaluate it systematically.

And if you want to go further-to understand *how mature* a particular digital twin is-you can map it against the maturity levels we discussed earlier. A system might pass the five criteria at a basic level but only be at Level 2 or 3 in maturity. Passing the test is the starting line, not the finish.




So not all digital twins are the same. That might seem obvious, but it's worth exploring because the type of digital twin you need depends entirely on what you're trying to accomplish.
-->

---

<!-- _class: section-divider -->

<div class="section-number">03</div>

# Types of Digital Twins
## No one-size-fits-all

---

<!-- SLIDE: M02_S18 -->

## Classifying Digital Twins

<div class="cols-3">

<div class="callout">

### <span class="icon">zoom_in</span> By Scale
Component → Asset → System → Urban

</div>

<div class="callout">

### <span class="icon">compare</span> By Scope
Instance twin (one asset) vs. Aggregate twin (portfolio)

</div>

<div class="callout">

### <span class="icon">hub</span> By Connection
Federated · Interconnected · Integrated

</div>

</div>

<br>

<div class="callout info">

The right type depends entirely on the problem you're trying to solve.

</div>

<!-- NOTES
**Let's Talk About Scale**
-->

---

<!-- SLIDE: M02_S19 -->

## Classification by Scale

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-scale-levels/index.html" width="100%" height="380"></iframe>
</div>

<!-- NOTES
One of the most fundamental ways to classify digital twins is by scale. And in AEC, we span a huge range.

At the smallest level, you have a component twin. This is a digital twin of a single piece of equipment-an elevator, a chiller, a pump, an air handling unit. These twins tend to be very detailed. They know everything about that one piece of equipment.

Zoom out a bit and you have an asset twin. This represents an entire building or structure. It integrates all those component twins-the HVAC system, the lighting, the elevators, the fire safety systems-into a coherent whole.

Zoom out more and you get a system twin. This connects multiple assets together. Think about a university campus, a hospital network, a utility distribution system, a transportation corridor. These assets interact, and the system twin captures those interactions.

At the largest scale, you have urban twins. These represent entire cities or districts, integrating buildings, infrastructure, mobility networks, energy grids, water systems. These are complex, multi-stakeholder endeavors.
-->

---

<!-- SLIDE: M02_S20 -->

## The Scale–Detail Trade-off

<div class="cols-2">
<div>

As scale **increases**, detail **decreases**.

- **Urban twin** → aggregates to KPIs
- **System twin** → summarises building-level data
- **Asset twin** → integrates component data
- **Component twin** → full sensor-level detail

Choose scale based on the problem, not the technology.

</div>
<div>

<div class="highlight-box">

**Practical guidance**

Optimizing one chiller? → **Component twin**

Campus-wide energy management? → **System twin** with aggregated building data

City-level planning? → **Urban twin** with KPI feeds from buildings

</div>

</div>
</div>

<!-- NOTES
Here's an important trade-off to understand: as scale increases, detail typically decreases. An urban digital twin can't track every component in every building-the data volume would be overwhelming. Instead, it aggregates and abstracts. A building might be represented by a few key performance indicators rather than thousands of sensor readings.

You need to choose the right scale for your problem. Trying to optimize a single chiller? Component twin. Trying to manage campus-wide energy across 50 buildings? System twin with aggregated building data.

**Instance Twins vs. Aggregate Twins**
-->

---

<!-- SLIDE: M02_S21 -->

## Instance vs. Aggregate Twins

<div class="cols-2">
<div>

<div class="callout">

### Instance Twin
One specific asset - Building A, that particular pump.

Deep detail, full operational picture of *one thing*.

</div>

</div>
<div>

<div class="callout">

### Aggregate Twin
Combined data from many instances for portfolio insights.

- Compare 50 buildings
- Identify outliers
- Benchmark performance
- Prioritise upgrades

</div>

</div>
</div>

<div class="callout info">

**Aggregate twins** unlock strategic decisions individual twins can't support - fleet-level benchmarking, capital planning, standards compliance tracking.

</div>

<!-- NOTES
Here's another important distinction. An instance twin represents one specific physical asset. Building A on your campus. That particular pump in the mechanical room.

An aggregate twin combines data from multiple instances to give you portfolio-level insights. Imagine you manage 50 office buildings across a region. Each building has its own instance twin. But the aggregate twin lets you compare them-which buildings are performing well? Which are outliers? Where should you prioritize upgrades?

Aggregate twins are powerful for organizations that manage many similar assets. You can benchmark, identify best practices, and make strategic decisions that individual instance twins can't support.

**Federated Digital Twins**
-->

---

<!-- SLIDE: M02_S22 -->

## Federated Digital Twins

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-federation/index.html" width="100%" height="380"></iframe>
</div>

Each domain expert manages their twin. Data is shared via agreed protocols - **collaborative without being centralised**.

<!-- NOTES
Now this is where it gets really interesting, especially for complex AEC projects.

A federated digital twin is a system of connected digital twins that maintain their independence but can share data and coordinate with each other.

Think about a smart city. You have buildings with their own digital twins, probably managed by building owners. You have a transportation system with a digital twin, managed by the transit authority. You have an energy grid with a digital twin, managed by the utility company. You have water and waste systems, each with their own twins.
-->

---

<!-- SLIDE: M02_S23 -->

## Federation in Practice

<div class="cols-2">
<div>

Federated twins exchange **specific** data:

<div class="stagger">

- Building twins → predicted energy demand → **Grid twin**
- Grid twin → pricing signals → **Building twins**
- Transport twin → occupancy predictions → **Building twins**

</div>

</div>
<div>

<div class="callout info">

**No monolithic city twin.**

Real urban-scale digital twins are built by **federating** existing, domain-specific twins - not by creating one all-encompassing system.

</div>

</div>
</div>

<!-- NOTES
No single organization owns all of that. And honestly, you wouldn't want them to-each domain expert should manage their piece.

But what if those twins could talk to each other? What if the building twins could share predicted energy demand with the grid twin, and the grid twin could share pricing signals back? What if the transportation twin could inform building occupancy predictions?

That's federation. Each organization keeps ownership and control of their twin, but they agree on protocols for exchanging relevant data. It's collaborative without being centralized.

This is how urban-scale digital twins actually work in practice. No one builds a monolithic city twin from scratch. They federate existing twins.

**Interconnected vs. Integrated**
-->

---

<!-- SLIDE: M02_S24 -->

## Interconnected vs. Integrated

<div class="cols-2">
<div>

<div class="callout">

### Interconnected
- Exchange data via APIs & feeds
- Keep separate data models
- Easier to implement
- Works with existing systems

</div>

</div>
<div>

<div class="callout">

### Integrated
- Share common data model / ontology
- Same concepts, deeper analysis
- Requires upfront harmonisation
- Enables richer cross-domain insight

</div>

</div>
</div>

<div class="callout info">

**In practice,** most deployments mix both - tight integration where it matters most, interconnection elsewhere.

</div>

<!-- NOTES
One more distinction that comes up a lot. When twins connect to each other, they can do it in different ways.

Interconnected twins exchange data but keep their own separate data models. They communicate through APIs, file transfers, data feeds. Each twin stays independent; they just share information at defined interfaces.

Integrated twins go deeper-they share a common data model or ontology. The same concepts mean the same things. The same relationships are modeled the same way. This enables richer analysis because you're not dealing with translation between different models.

Both approaches have their place. Interconnection is easier to implement, especially when you're connecting existing systems that were never designed to work together. Integration enables more powerful capabilities but requires significant upfront work to harmonize data models.

In the real world, you often end up with a mix-some tight integration where it matters most, interconnection elsewhere.




Here's something that doesn't get talked about enough: digital twins have a lifecycle, just like the physical assets they represent. And understanding this lifecycle is absolutely crucial in AEC, because our assets last a very, very long time.
-->

---

<!-- _class: section-divider -->

<div class="section-number">04</div>

# Digital Twin Lifecycle
## Creation · Operation · Evolution · Retirement

---

<!-- SLIDE: M02_S25 -->

## The Four Phases

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-lifecycle/index.html" width="100%" height="380"></iframe>
</div>

Buildings last 50–100 years. The twin needs to remain valuable **throughout**.

<!-- NOTES
I'm going to walk you through four phases: creation, operation, evolution, and retirement. And I want you to think about how each of these plays out over the 50, 80, maybe 100-year life of a building.

**Phase 1: Creation and Initialization**
-->

---

<!-- SLIDE: M02_S26 -->

## Phase 1: Creation & Initialisation

<div class="process-flow">

**Design** → **Construction** → **Commissioning**

</div>

<br>

<div class="cols-3">

<div class="callout">

### <span class="icon">architecture</span> Design
BIM foundation - geometry, spatial relationships, equipment specs.

</div>

<div class="callout">

### <span class="icon">construction</span> Construction
As-built capture, sensor installation, BAS connections.

</div>

<div class="callout">

### <span class="icon">play_circle</span> Commissioning
Operational data, baselines, FM integration - **the twin comes alive**.

</div>

</div>

<!-- NOTES
This is where the digital twin is born. In AEC, this usually happens during design and construction.

During the design phase, the twin often starts from BIM models. You've got geometric data, spatial relationships, equipment specifications-all of that forms the foundation.

During construction, you're capturing as-built data. Things never get built exactly as designed, right? Sensors get installed and configured. Connections to building automation systems are established.

Then there's commissioning-this is when the twin comes alive. You initialize it with operational data. You establish baselines. You complete the integration with facility management systems.
-->

---

<!-- SLIDE: M02_S27 -->

## Critical Creation Decisions

<div class="cols-2">
<div>

Decisions made during creation affect **long-term value**:

<div class="stagger">

- **Data scope** - What do we capture?
- **Resolution** - How granular?
- **Maturity target** - What level do we aim for?
- **Platform choice** - Which standards and tools?

</div>

</div>
<div>

<div class="callout warning">

**Retrofitting is expensive**

Adding sensors, changing platforms, or raising maturity levels *after* deployment costs 3–5× more than getting it right up front.

</div>

</div>
</div>

<!-- NOTES
This is also when you make some really important decisions:
- What data are you going to capture?
- What temporal resolution do you need?
- What maturity level are you aiming for?
- What platforms and standards will you use?

Getting these decisions right is crucial. Retrofitting later is expensive and disruptive.

**Phase 2: Operation and Synchronization**
-->

---

<!-- SLIDE: M02_S28 -->

## Phase 2: Operation & Synchronisation

<div class="cols-2">
<div>

Where the twin **delivers value**:

- Continuous data flow in both directions
- Historical trends and baselines
- Analysis and simulation
- Optimised actions flowing back

In AEC, this phase can last **50–100 years**.

</div>
<div>

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-data-flow/index.html" width="100%" height="260"></iframe>
</div>

</div>
</div>

<!-- NOTES
This is where the digital twin delivers its value-the operational phase.

Data is flowing continuously from the physical building to its digital twin. The twin knows the current state and can show you historical trends. Analysis and simulations help inform decisions. Optimizations flow back to the physical systems.

In AEC, this operational phase can last decades. That building might operate for 50 to 100 years. The digital twin needs to remain valuable throughout that entire time.
-->

---

<!-- SLIDE: M02_S29 -->

## Operational Use Cases

<div class="cols-2x2">

<div class="callout">

### <span class="icon">bolt</span> Energy Optimisation
Weather, occupancy, pricing → automatic HVAC adjustment. Typical 15–30 % savings.

</div>

<div class="callout">

### <span class="icon">build</span> Predictive Maintenance
Catch problems days before failure. Reduce unplanned downtime by up to 50 %.

</div>

<div class="callout">

### <span class="icon">meeting_room</span> Space Management
Actual vs. designed usage. Inform reconfiguration and lease decisions.

</div>

<div class="callout">

### <span class="icon">thermostat</span> Comfort Management
Balance occupant satisfaction with energy efficiency. Real-time zone control.

</div>

</div>

<!-- NOTES
The use cases during operation are where you see the return on investment:
- Energy optimization-adjusting systems based on weather, occupancy, and energy prices
- Predictive maintenance-catching equipment problems before they cause failures
- Space management-understanding how rooms are actually used, not just how they were designed to be used
- Comfort management-keeping occupants happy while staying efficient

**Phase 3: Evolution and Updating**
-->

---

<!-- SLIDE: M02_S30 -->

## Phase 3: Evolution & Updating

<div class="cols-2">
<div>

**Where many digital twins fail.**

Physical assets change:
- Floor reconfigurations
- Equipment replacement
- Use-case shifts (office → residential)
- New technologies added

If the twin doesn't update, it **drifts from reality** - and people stop trusting it.

</div>
<div>

<div class="callout warning">

*"I've seen this happen many times."*

A team builds a beautiful twin during construction. Two years later the building has been renovated, systems replaced - and the twin hasn't been updated. It's basically **fiction**.

</div>

</div>
</div>

<!-- NOTES
Here's where many digital twin projects fail, and I want to be direct about this.

Physical assets change over time. Floors get reconfigured. Equipment gets replaced. A building that was an office becomes residential. New technologies emerge.

And when the physical asset changes, the digital twin needs to change too. If it doesn't, it drifts from reality. It stops being useful. And eventually, people stop trusting it and stop using it.
-->

---

<!-- SLIDE: M02_S31 -->

## Planning for Evolution

These aren't afterthoughts - they need to be part of the plan **from day one**.

<div class="cols-2x2">

<div class="callout">

### <span class="icon">person</span> Responsibility
Who is accountable for updates?

</div>

<div class="callout">

### <span class="icon">flag</span> Triggers
Renovation? Equipment swap? Time interval?

</div>

<div class="callout">

### <span class="icon">verified</span> Validation
How do you confirm updates are correct?

</div>

<div class="callout">

### <span class="icon">history</span> Version History
Track what changed and when.

</div>

</div>

<!-- NOTES
I've seen this happen many times. A team creates a beautiful digital twin during construction. Two years later, the building has been renovated, integrated systems have been replaced, and the twin hasn't been updated. It's basically fiction at that point.

So you need to think about this upfront:
- Who is responsible for updates?
- What triggers an update? A renovation? Equipment replacement? A certain time interval?
- How do you validate that updates are correct?
- How do you maintain version history so you can see how things evolved?

These aren't afterthoughts. They need to be part of the plan from day one.

**Phase 4: Retirement and Archival**
-->

---

<!-- SLIDE: M02_S32 -->

## Phase 4: Retirement & Archival

When the physical asset reaches end of life, three paths emerge:

<div class="cols-3">

<div class="callout">

### <span class="icon">archive</span> Archive
Preserve for historical reference, liability records, and learning from past projects.

</div>

<div class="callout">

### <span class="icon">autorenew</span> Transform
Repurpose data for whatever replaces the asset - carry forward valuable knowledge.

</div>

<div class="callout">

### <span class="icon">delete</span> Dispose
Securely delete the twin and all associated data when no longer needed.

</div>

</div>

<!-- NOTES
Eventually, the physical asset reaches end of life. It gets demolished, or decommissioned, or transformed into something fundamentally different. What happens to the digital twin then?

You have a few options. You could archive it-preserve the twin for historical reference, for liability records, for learning from past projects. You could transform it-repurpose the data for whatever replaces the asset. Or you could dispose of it-securely delete the twin and all associated data.
-->

---

<!-- SLIDE: M02_S33 -->

## Why Data Retention Matters

<div class="cols-3">

<div class="callout">

### <span class="icon">gavel</span> Legal
Construction liability records may be required for **years post-demolition**.

</div>

<div class="callout">

### <span class="icon">recycling</span> Environmental
Demolition data supports material recovery and waste management reporting.

</div>

<div class="callout">

### <span class="icon">lightbulb</span> Learning
Historical data from one project **improves future designs** - a portfolio-wide feedback loop.

</div>

</div>

<!-- NOTES
In AEC, these decisions have real implications:
- Legal: You might be required to retain construction records for liability purposes for years after a building is demolished
- Environmental: Demolition data helps with material recovery and waste management
- Learning: Historical data from one project improves future designs

**The AEC Challenge**
-->

---

<!-- SLIDE: M02_S34 -->

## The AEC Lifecycle Challenge

<div class="cols-3">

<div class="callout warning">

### Long Asset Life
Buildings last 100 years. The original platform **will** be obsolete. How do you migrate across technology generations?

</div>

<div class="callout warning">

### Ownership Changes
Buildings are bought and sold. Does the twin transfer? Is the new owner required to maintain it?

</div>

<div class="callout warning">

### Phase Stakeholders
Designers → Facility managers → Owners. Who controls the twin at each stage?

</div>

</div>

<!-- NOTES
Now, I want to highlight why lifecycle management is particularly challenging in AEC compared to other industries.

First, our assets live a long time. A building might last 100 years. The original digital twin platform will certainly be obsolete by then. How do you migrate data across technology generations?

Second, buildings change hands. They get bought and sold. When a building is sold, does the digital twin transfer? Is the new owner required to maintain it? What if they don't want it?

Third, different stakeholders control different phases. Designers lead during creation. Facility managers take over during operation. Owners make strategic decisions throughout. Who actually controls the digital twin at each stage?
-->

---

<!-- SLIDE: M02_S35 -->

## Lifecycle Governance

<div class="cols-2">
<div>

Questions needing **clear answers** early:

<div class="stagger">

- Who **owns** the data throughout the lifecycle?
- Who is **responsible** for maintenance?
- How are **ownership transfers** handled?
- What are the **archival requirements**?

</div>

</div>
<div>

<div class="callout warning">

**Without answers, twins become orphaned.**

Nobody maintains them. Nobody trusts them. They quietly become expensive shelf-ware.

</div>

</div>
</div>

<!-- NOTES
These aren't just technical questions-they're governance questions. And successful digital twin implementations need clear answers about:
- Who owns the data throughout the lifecycle?
- Who is responsible for maintenance?
- How are transfers handled?
- What are the archival requirements?

If you don't address these questions early, you'll end up with orphaned digital twins that nobody maintains.




Alright, let's bring it all together. We've covered a lot of ground in this module, so let me summarize the key takeaways.
-->

---

<!-- _class: section-divider -->

<div class="section-number">05</div>

# Module Recap
## Bringing it all together

---

<!-- SLIDE: M02_S36 -->

## Terminology Takeaways

<div class="cols-2x2">

<div class="callout">

### Digital Shadow
One-way data flow - watching, not acting. Most BMS dashboards today.

</div>

<div class="callout">

### Sync vs. Async
Continuous or periodic - neither inherently better. Match to the use case.

</div>

<div class="callout">

### Temporal Resolution
Data granularity over time. Higher = more insight, more cost.

</div>

<div class="callout">

### Maturity Levels
Replication → Connection → Synchronisation → Interaction → Automation → Interoperability.

</div>

</div>

These are the words for specifications, vendor evaluation, and stakeholder communication.

<!-- NOTES
**On terminology:** You now have the vocabulary to speak precisely about digital twins. You understand the difference between synchronous and asynchronous data exchange. You know what temporal resolution means and why it matters. You can explain maturity levels from basic replication all the way up to interoperability across connected twins.

This isn't just academic knowledge. These are the words you'll use when you're writing specifications, when you're evaluating vendor proposals, when you're explaining to a project stakeholder why something does or doesn't qualify as a digital twin.
-->

---

<!-- SLIDE: M02_S37 -->

## Your Evaluation Framework

<div class="illustration">
<iframe src="../../resources/media/illustrations/din-criteria/index.html" width="100%" height="300"></iframe>
</div>

Next time someone shows you a "digital twin," **systematically walk through these five criteria**.

<div class="source">Synthesised from ISO/IEC 30173, DIN SPEC 91607 & DIN SPEC 91357</div>

<!-- NOTES
**On evaluation criteria:** You now have a rigorous framework for evaluation. Five criteria, synthesized from ISO/IEC 30173, DIN SPEC 91607, and DIN SPEC 91357: virtual representation, bidirectional data flow, synchronization mechanism, lifecycle perspective, and fit for purpose.

Next time someone shows you a fancy 3D model and calls it a digital twin, you can systematically work through those criteria. Does it have bidirectional data flow? Is there a synchronization mechanism? Is it built for the lifecycle, or just for one phase?

These criteria help you cut through the marketing.
-->

---

<!-- SLIDE: M02_S38 -->

## Types of Digital Twins - Summary

<div class="cols-3">

<div class="callout">

### By Scale
Component → Asset → System → Urban

Detail decreases as scope grows.

</div>

<div class="callout">

### By Scope
**Instance** - one asset, deep detail.
**Aggregate** - portfolio insights.

</div>

<div class="callout">

### By Connection
Federated · Interconnected · Integrated

Mix and match in practice.

</div>

</div>

<div class="callout info">

**Right type = right problem.** Don't over-engineer. Start with what your use case demands.

</div>

<!-- NOTES
**On types:** You understand that digital twins come in different forms. They vary by scale-from a single piece of equipment up to an entire city. They can represent single instances or aggregate across portfolios. They can be federated across organizations, interconnected through APIs, or deeply integrated through shared ontologies.

There's no one-size-fits-all. The right type depends on what problem you're trying to solve.
-->

---

<!-- SLIDE: M02_S39 -->

## Lifecycle Lessons

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-lifecycle/index.html" width="100%" height="300"></iframe>
</div>

Many twins fail **not** because they were built badly - but because **evolution wasn't planned**.

<!-- NOTES
**On lifecycle:** This might be the most important takeaway for AEC professionals. Digital twins have a lifecycle: creation, operation, evolution, retirement. And in our industry, where buildings last decades and change hands multiple times, lifecycle management is critical.

Many digital twins fail not because they were built badly, but because nobody planned for evolution. They become outdated and get abandoned. Don't let that happen to yours.
-->

---

<!-- SLIDE: M02_S40 -->

## Looking Ahead: Module 3

<div class="cols-2x2">

<div class="callout">

### <span class="icon">sensors</span> IoT & Data Collection
Sensors, protocols, edge computing.

</div>

<div class="callout">

### <span class="icon">cloud</span> Platforms
Azure Digital Twins, GIS, open-source stacks.

</div>

<div class="callout">

### <span class="icon">view_in_ar</span> Visualisation
3D engines, dashboards, mixed reality.

</div>

<div class="callout">

### <span class="icon">integration_instructions</span> Integration
APIs, ontologies, data pipelines.

</div>

</div>

<br>

Module 2's vocabulary will help you **ask the right questions** about these technologies.

<!-- NOTES
**Looking ahead to Module 3**

In the next module, we're going to explore the technologies that actually make digital twins possible. We'll look at IoT sensors and data collection. We'll explore platforms like Azure Digital Twins, GIS systems, and visualization engines. We'll discuss integration strategies and cloud computing.

The terminology and frameworks from this module will help you evaluate those technologies critically. You'll be able to ask the right questions: Does this platform support bidirectional data flow? Can it handle the temporal resolution I need? What maturity level does it enable? Will it scale across my portfolio?
-->

---

<!-- SLIDE: M02_S41 -->
<!-- _class: next-steps -->

# Next Steps

- 📖 **Read** - Klar et al. maturity paper & ISO/IEC 30173 overview
- ✅ **Quiz (ungraded)** - Test your understanding of key concepts
- 🔍 **Activity** - Evaluate a system against the five DIN criteria
- 💬 **Discuss** - What have *you* seen called a "digital twin" that shouldn't be?
- 📝 **Graded Quiz** - Complete when you're confident

<!-- NOTES
**Before you move on**, I'd encourage you to:

First, complete the readings for this module-especially the Klar et al. maturity paper and the ISO/IEC 30173 standard overview. They'll reinforce what we covered.

Second, take the ungraded quiz to test your understanding. See where you're confident and where you might want to review.

Third, try the evaluation criteria checklist activity. Think about a system you've worked with-or one you're considering implementing-and evaluate it against those five criteria.

Fourth, participate in the discussion forum. Share your experience. What have you seen called a "digital twin" that maybe shouldn't be? What terminology confusion have you encountered?

And finally, when you're ready, complete the graded module quiz.
-->

---

<!-- SLIDE: M02_S42 -->
<!-- _class: end -->
<!-- _paginate: false -->

# Thank You

## See you in Module 03

<div class="next-module">
Next: Module 03 - Enabling Technologies: the sensors, platforms, and tools that make digital twins possible
</div>

<div class="contact">
Digital Twin MOOC | Sanjay Somanath
</div>

<div class="partner-logos">
     <img src="../../../resources/media/logo/chalmers_logo.png" alt="Chalmers logo">
     <img src="../../../resources/media/logo/dtcc_logo.png" alt="DTCC logo">
</div>

<!-- NOTES
Thank you for completing Module 2. The vocabulary and frameworks you've learned here will serve you throughout this course-and in your professional practice. I'll see you in Module 3!



### Visual Requirements
- **Terminology diagrams**: Clear, consistent visual language for each term
- **DIN criteria**: Checklist format that can be used as a reference tool
- **Scale diagrams**: Clear nesting from component to urban scale
- **Lifecycle diagram**: Circular or linear flow showing all four phases
- **Comparison tables**: Side-by-side comparisons for key distinctions

### Presenter Notes
- **Pacing**: Conversational and engaging-this is a dialogue, not a lecture
- **Emphasis**: Use questions to engage viewers ("How do we know if something is really a digital twin?")
- **Practical application**: Ground every concept in real AEC scenarios
- **Personal touch**: Share observations from experience ("I've seen this happen many times...")
- **Transitions**: Smooth connections between sections ("Now that we have the vocabulary...")

### Section Timing Guide
| Section | Duration | Cumulative |
|---------|----------|------------|
| 1. Module Introduction | 2 min | 0:00-2:00 |
| 2. Digital Twin Terminology Primer | 5 min | 2:00-7:00 |
| 3. Key Characteristics of Digital Twins | 5 min | 7:00-12:00 |
| 4. Types of Digital Twins | 5 min | 12:00-17:00 |
| 5. Digital Twin Lifecycle | 8 min | 17:00-25:00 |
| 6. Module Recap & Q&A | 5 min | 25:00-30:00 |
-->
