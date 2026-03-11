---
marp: true
theme: digitaltwin
paginate: true
header: 'Digital Twin MOOC | Module 01'
footer: ''
---

<!-- SLIDE: M01_S00 -->
<!-- _class: title-module -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="module-number">Digital Twin MOOC</div>

# Digital Twins and AI Fundamentals

## For AEC professionals 

<div class="course-info">Sanjay Somanath | Postdoc Researcher</div>

<div class="partner-logos">
     <img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/logo/chalmers_logo.png" alt="Chalmers logo">
     <img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/logo/dtcc_logo.png" alt="DTCC logo">
</div>

<!-- NOTES
Hello, and welcome! My name is Sanjay Somanath. I'm a postdoctoral researcher at Chalmers University of Technology in Gothenburg, Sweden, and I'll be your guide through this course on Digital Twins in Architecture, Engineering, and Construction.
-->

---

<!-- SLIDE: M01_S01 -->
<!-- _class: title-module -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="module-number">Module 01</div>

# Introduction to Digital Twins

## Why do they matter - and what are they, really?

<div class="course-info">Digital Twin MOOC | Sanjay Somanath</div>

<div class="partner-logos">
     <img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/logo/chalmers_logo.png" alt="Chalmers logo">
     <img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/logo/dtcc_logo.png" alt="DTCC logo">
</div>

<!-- NOTES
Before we dive in, let me ask you a question. Have you ever walked into a building and wondered: how is this place actually performing? Not how the architect intended it to perform-how is it *actually* doing, right now, with real people using it every day?

That's the kind of question digital twins help us answer. And over the next seven weeks, this course-brought to you by Chalmers and the Digital Twin Cities Centre-will give you the tools to understand, evaluate, and even begin designing digital twin solutions for the built environment.
-->

---

<!-- SLIDE: M01_S02 -->
<!-- _class: objectives -->

# Learning Objectives

- **Explain the "why"** - Identify the AEC challenges that digital twins address
- **Define digital twins** - Describe the three core components
- **Distinguish types** - Digital Model vs Digital Shadow vs Digital Twin
- **See the social layer** - Recognize relationships between assets, people, and decisions
- **Trace the evolution** - From NASA to modern AEC applications

<!-- NOTES
By the end, you'll be able to describe what digital twins are (and aren't), identify when they make sense for a project, design ontologies that structure digital twin data, and scope out a complete digital twin project-from the "why" all the way through to team structure and technology selection. You'll also see why the social layer matters: relationships in a twin include assets, people, roles, and decisions.
-->

---

<!-- SLIDE: M01_S03 -->
## Your Seven-Week Journey

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/course-roadmap/preview.svg" width="100%" height="300" alt="Illustration preview" loading="lazy" />
</div>

<!-- NOTES
Each week follows a consistent rhythm: video lectures like this one, some reading, discussion activities, and a short quiz. Nothing overwhelming-about three to four hours per week.

One quick tip before we start: feel free to use the playback speed controls. Speed me up, slow me down-whatever works for you.

Alright, let's begin with the big question: why should anyone in AEC care about digital twins?
-->

---

<!-- SLIDE: M01_S04 -->
<!-- _class: section-divider sec-1 -->

<div class="section-number">01</div>

# The "Why"
## What problems are we actually solving?

<!-- NOTES
Let me paint a picture.
-->

---

<!-- SLIDE: M01_S05 -->
<!-- _class: discussion -->

# A Familiar Scenario

> You're a facility manager. Twenty buildings, five decades of construction, each with different systems and different documentation. The HVAC goes down in the chemistry building. Where do you even start?

<div class="prompts">

Your morning looks like this:
- Pull up the BMS - half the sensors haven't been calibrated in years
- Hunt for drawings - someone emails a PDF from 2008
- Call the contractor - they use a completely different system

</div>

<!-- NOTES
Imagine you're a facility manager. You're responsible for a university campus-let's say twenty buildings, built across five decades, each with different systems, different documentation, and different levels of... let's call it "data quality."

One morning, you get a call. The chemistry building's HVAC is down. Students are complaining. You need to figure out what happened-fast.

So you pull up the building management system. It shows you some sensor readings, but half the sensors were installed ten years ago and haven't been calibrated since. You try to find the original mechanical drawings. Someone emails you a PDF from 2008. You call the maintenance contractor, who has their own records in a completely different system.

Sound familiar?
-->

---

<!-- SLIDE: M01_S06 -->
## Three Persistent Problems

<div class="cols-3">

<div class="callout">

### <span class="icon">sync</span> Repetitive Work
The same information typed into multiple systems. Every re-entry is a chance for errors.

</div>

<div class="callout">

### <span class="icon">inventory_2</span> Siloed Data
Design, construction, and operations teams each have a piece of the puzzle. Nobody sees the whole picture.

</div>

<div class="callout">

### <span class="icon">help</span> No Single Source of Truth
Which version is current? Whose data is right? Decisions get made on incomplete information.

</div>

</div>

<!-- NOTES
**This is the reality of working with built assets today.** And it boils down to three persistent problems.

The first is **repetitive work**. How many times does the same piece of information get typed into different systems? Design data re-entered for construction. Construction data re-entered for facility management. It's not just inefficient-every re-entry is a chance for errors.

The second is **siloed data**. The architect's BIM model doesn't talk to the contractor's scheduling tool. The facility manager inherits a box of PDFs instead of live, connected data. Each team has a piece of the puzzle, but nobody sees the whole picture.

And the third is the **lack of a single source of truth**. Which version of the floor plan is current? Whose energy data is accurate? When information lives in disconnected places, people make decisions with incomplete-or wrong-information.
-->

---

<!-- SLIDE: M01_S07 -->
## What If Things Worked Differently?

<div class="cols-2x2">

<div class="callout">

### <span class="icon">science</span> What-If Analysis
Simulate schedule changes before touching equipment.

</div>

<div class="callout">

### <span class="icon">notifications_active</span> Predictive Maintenance
Know about failures *days* before they happen.

</div>

<div class="callout">

### <span class="icon">speed</span> Faster Decisions
Real-time data, not email chains and old spreadsheets.

</div>

<div class="callout">

### <span class="icon">groups</span> Shared Truth
One living dataset for stakeholders, roles, and decisions.

</div>

</div>

<!-- NOTES
Now, what if things worked differently?

**What if you could simulate a change before making it?** "What happens to energy consumption if we change the HVAC schedule?" You run the scenario digitally before touching any equipment. That's what-if analysis.

**What if your building could tell you it's about to break?** Not after the compressor fails at 2 AM, but days before-based on vibration data, temperature trends, and historical patterns. That's predictive maintenance.

**What if everyone-designers, contractors, owners, facility managers-could work from the same living dataset?** Not a frozen snapshot from the design phase, but a continuously updated representation of reality. That's the promise of improved collaboration and faster decision making.

And that collaboration is social as much as technical: the twin links systems, people, and responsibilities.

These are the benefits that digital twins bring to the table. But-and this is important-
-->

---

<!-- SLIDE: M01_S08 -->
## When Digital Twins Are NOT the Answer

<div class="cols-2">
<div>

<div class="callout warning">

**Consider alternatives when:**
- Low complexity
- Project is temporary
- Needs covered by existing models (ex: BIM)

</div>

</div>
<div>

<div class="callout info">

**The Funding Question**

*Who is going to fund this, and why?* If you can't point to specific operational value, you're not ready yet.

</div>

</div>
</div>

<!-- NOTES
**Digital twins aren't always the answer.**

If you have a simple storage shed with no mechanical systems and no operational complexity? A traditional BIM model is probably fine. If you're managing a temporary construction site that'll be gone in six months? The investment might not pay off. The key question is always: does the operational value over the asset's lifecycle justify the cost?

And cost isn't just money. It's sensors, data infrastructure, ongoing maintenance of the digital twin itself. So before you start a digital twin project, ask yourself a deceptively simple question: *who is going to fund this, and why?* If the answer isn't clear-if you can't point to specific operational value that justifies the investment-you're probably not ready for a digital twin yet. Maybe a digital shadow is enough for now. Maybe you need to build the business case first.

That clarity-knowing when a digital twin makes sense and when it doesn't-is one of the most valuable things you'll take away from this course.
-->

---

<!-- SLIDE: M01_S09 -->
<!-- _class: section-divider sec-2 -->

<div class="section-number">02</div>

# What Is a Digital Twin?
## Building the definition from intuition

<!-- NOTES
Alright, so we know *why* digital twins matter. Now let's get precise about *what* they actually are.
-->

---

<!-- SLIDE: M01_S10 -->
## Start With an Analogy

**GPS Navigation** - Think about the last time you used a navigation app:

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/gps-analogy/preview.svg" width="100%" height="300" alt="Illustration preview" loading="lazy" />
</div>

That loop - physical → digital → analysis → action - is a simple digital twin.

<!-- NOTES
And I want to build this up from intuition rather than starting with a formal definition.

Think about the last time you used a GPS navigation app. You're driving through a city, and on your phone screen there's a little dot moving along a map. That dot represents you-your position in the real world, updated continuously via GPS. The map represents the physical infrastructure. And there's a bidirectional connection: the app uses your real position to calculate routes, and it pushes instructions back to you-"turn left in 200 meters."

That's actually a very simple digital twin. A physical thing (you, in your car), a virtual representation (the dot on the map), and an information mechanism that keeps them connected and enables useful actions.
-->

---

<!-- SLIDE: M01_S11 -->
## Three Core Components

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/dt-concept-overview/preview.svg" width="100%" height="340" alt="Illustration preview" loading="lazy" />
</div>

<!-- NOTES
Now let's formalize that a bit. A digital twin has **three fundamental components**.

**The Physical Entity**
-->

---

<!-- SLIDE: M01_S12 -->
## 1. Physical Entity

<div class="cols-2-1">
<div>

The real-world asset we want to understand:
- Buildings, bridges, tunnels
- Construction sites
- Campuses and districts
- Entire cities

Subject to weather, wear, occupancy - all the messy realities of actual use.

</div>
<div>
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/icons/physical-entity.svg" alt="Physical building with sensors" />
</div>
</div>

<!-- NOTES
In AEC, this is the real-world asset-a building, a bridge, a tunnel, a campus, a district. It's the thing we want to understand, monitor, and optimize. It exists in the physical world, subject to weather, wear, occupancy, and all the messy realities of actual use.

**The Virtual Replica**
-->

---

<!-- SLIDE: M01_S13 -->
## 2. Virtual Replica

<div class="cols-2-1">
<div>

More than a 3D model - it includes:
- **Geometric data** (BIM)
- **System relationships** - how things connect
- **Simulations** - predict behavior
- **Analytics** - turn raw data into insight

A static BIM file from the design phase is just the *starting point*.

</div>
<div>
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/icons/virtual-replica.svg" alt="Digital simulation and analytics" />
</div>
</div>

<!-- NOTES
This is the digital representation. And here's where a common misconception comes in: a virtual replica isn't just a 3D model. It includes geometric data, yes, but also data structures describing how systems relate to each other, simulations that can predict behavior, and analytical capabilities that turn raw data into insights.

In AEC, the virtual replica often *starts* from a BIM model. But a static BIM model from the design phase is just the beginning. To be part of a digital twin, the virtual replica needs to include dynamic, operational data-what's happening right now, not just what was designed.

**The Information Mechanism**
-->

---

<!-- SLIDE: M01_S14 -->
## 3. Information Mechanism

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/dt-data-flow/preview.svg" width="100%" height="320" alt="Illustration preview" loading="lazy" />
</div>

**The glue.** Sensors feed data in. Insights and actions flow back out. Without this connection, you have a model and a building. With it, you have a *twin*.

<!-- NOTES
This is the glue. The data connection that keeps the physical and virtual in sync. Sensors and IoT devices collect data from the physical asset-temperatures, occupancy counts, energy consumption, equipment status-and feed it into the virtual replica. And critically, insights from the virtual side can flow back to inform decisions and actions in the physical world.

Without this mechanism, you have a model and a building. With it, you have a twin.
-->

---

<!-- SLIDE: M01_S15 -->
<!-- _class: definition -->

<div class="term">Digital Twin</div>

<div class="meaning">
A digital representation of a target entity with data connections that enable convergence between the physical and digital states at an appropriate rate of synchronization.
</div>

<div class="source">ISO/IEC 30173:2023, 3.1.1</div>

<!-- NOTES
**Where Do These Definitions Come From?**

These ideas are formalized in international standards. ISO/IEC 30173, published in 2023, provides the global reference. It defines a digital twin as:

**"A digital representation of a target entity with data connections that enable convergence between the physical and digital states at an appropriate rate of synchronization."** - ISO/IEC 30173:2023

Notice a few things about that definition. It says "target entity"-not "building" or "product." That's deliberate. The standard is domain-independent: the target entity could be a building, a bridge, a city district, or even a process. It also says "appropriate rate of synchronization"-not "real-time." How often data needs to flow depends entirely on what you're trying to do.

For AEC, we can unpack this further: a digital twin is a living, connected digital representation of a physical asset or system-synchronized through data exchange at a rate that fits the use case-enabling monitoring, simulation, and optimization throughout the asset's lifecycle.

That last phrase-"throughout the asset's lifecycle"-is especially important. Buildings and infrastructure live for decades. A digital twin isn't a project deliverable you archive when construction finishes. It's meant to live and evolve alongside the physical asset.

We'll explore these standards in more detail in Module 2, including DIN SPEC 91607 for urban digital twins and DIN SPEC 91357 for reference architectures.
-->

---

<!-- SLIDE: M01_S16 -->
## Grounding It: Commercial Office Building

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/building-twin-loop/preview.svg" width="100%" height="350" alt="Illustration preview" loading="lazy" />
</div>

<div class="callout success">

**The full loop:** Sensors → Simulation → Decision → Action back to the building

</div>

<!-- NOTES
Let me ground this with an example. Consider a commercial office building. Sensors throughout the building collect data on temperature, humidity, occupancy, and energy consumption. This data feeds into the building's digital twin-which includes not just the 3D geometry but the building systems, their relationships, and their performance characteristics.

Now the facility manager can ask: "What happens to energy consumption if we adjust the HVAC schedule for the holiday week?" The twin simulates the scenario. The results look good. The new schedule gets pushed to the building automation system automatically. That entire loop-physical to digital to analysis to action-is what makes it a digital twin.
-->

---

<!-- SLIDE: M01_S17 -->
## Structure Creates Intelligence

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/knowledge-graph/preview.svg" width="100%" height="320" alt="Illustration preview" loading="lazy" />
</div>

**Knowledge graphs** and **ontologies** provide that structure. We'll build them in Module 5.

<!-- NOTES
One more important point. A digital twin isn't just data and geometry-it's structured knowledge. It needs to understand *relationships*: that this sensor belongs to that air handling unit, which serves these zones, which are part of that floor. It also needs social relationships: who operates the system, who approves actions, and what competence is required. Concepts like knowledge graphs and ontologies provide that structure. We'll explore them in depth in Module 5, but the key idea for now is this: the real power of a digital twin comes not from any single data point, but from understanding how everything connects.
-->

---

<!-- SLIDE: M01_S18 -->
<!-- _class: section-divider sec-3 -->

<div class="section-number">03</div>

# Model vs Shadow vs Twin
## It all comes down to data flow

<!-- NOTES
Now here's where I see the most confusion in practice. People use the terms "digital model," "digital shadow," and "digital twin" interchangeably. But they mean very different things-and understanding the differences will save you a lot of headache when you're evaluating products, writing specifications, or scoping projects.
-->

---

<!-- SLIDE: M01_S19 -->
## The Kritzinger Framework

The key differentiator is **how information moves** between physical and digital:

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/dt-comparison-table/preview.svg" width="100%" height="400" alt="Illustration preview" loading="lazy" />
</div>

<div class="source">Kritzinger et al., 2018</div>

<!-- NOTES
In 2018, researcher Werner Kritzinger and colleagues at Fraunhofer Austria published a really useful framework for this-in the context of manufacturing. They reviewed the digital twin literature in manufacturing and proposed a classification based on one key differentiator: **data flow.** Specifically: how does information move between the physical asset and its digital representation?

Now, Kritzinger's work comes from a manufacturing perspective-product lifecycle management, factory floors, CNC machines. But the framework translates remarkably well to AEC, and it's been widely adopted across domains since.

Let's walk through each one. And as we do, I want you to think about systems you've actually worked with.

**Digital Model**
-->

---

<!-- SLIDE: M01_S20 -->
## Digital Model

<div class="cols-2">
<div>
<div class="callout">

### What it is
- A static digital representation
- No live data connection
- Updates require manual effort

</div>
</div>
<div>
<div class="callout">

### In Practice
- Traditional BIM model
- CAD drawings
- As-built documentation

</div>
</div>
</div>
<div class="callout warning">

**Valuable - but frozen in time.** If the wall moves during renovation, the model doesn't know.

</div>

<!-- NOTES
A digital model is a digital representation with no automated data exchange in either direction. Everything is manual.

Think about a traditional BIM model. An architect creates a detailed 3D model during design. It accurately represents the building-dimensions, materials, systems. It's valuable for coordination, for visualization, for documentation. But once the building is constructed, that model sits on a server somewhere. If a wall gets moved during renovation, someone has to manually update the model. If they don't-and let's be honest, they usually don't-the model drifts from reality.

That's a digital model. Static. Manually maintained. No live connection.

Most BIM models in practice today are digital models. And that's fine! They serve important purposes. But they're not digital twins.

**Digital Shadow**
-->

---

<!-- SLIDE: M01_S21 -->
## Digital Shadow

<div class="cols-2">
<div>
<div class="callout">

### What it is
- One-way data flow
- Physical → Digital
- Live data streams in

</div>
</div>
<div>
<div class="callout">

### In Practice
- BMS dashboards
- Energy monitoring systems
- Sensor-fed status displays

</div>
</div>
</div>
<div class="callout warning">

**It watches, but it doesn't act.** A human must look at the dashboard and decide what to do.

</div>

<!-- NOTES
A digital shadow adds something important: **one-way automated data flow, from physical to digital.**

The digital representation automatically updates based on sensor data. Temperature readings stream in. Occupancy counts update every few minutes. Energy consumption is logged continuously. You have a live view of what's happening in the building.

Many building management systems create exactly this. You've got dashboards showing real-time conditions-temperatures, air quality, equipment status. Really useful stuff.

But here's the thing: when something needs to change, a human has to look at that dashboard and manually adjust a setpoint, or dispatch someone to fix a problem. The information flows *in* automatically, but any action flowing *back* to the physical asset requires human intervention.

That's a digital shadow. It watches, but it doesn't act.

**Digital Twin**
-->

---

<!-- SLIDE: M01_S22 -->
## Digital Twin: Closing the Loop

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/dt-data-flow/preview.svg" width="100%" height="280" alt="Illustration preview" loading="lazy" />
</div>

<div class="callout success">

**Bidirectional.** Data flows in from sensors. Analysis, simulations, and instructions flow back out - automatically affecting the physical asset.

</div>

<!-- NOTES
A true digital twin closes the loop. Data flows automatically in *both* directions. Physical to digital: sensors and monitoring. Digital to physical: commands, setpoints, optimization parameters.

The twin doesn't just show you what's happening-it can analyze, simulate, and trigger actions that affect the physical asset. With appropriate safeguards, of course.
-->

---

<!-- SLIDE: M01_S23 -->
## From Model to Twin: A Practical Path

1. **Model → Shadow** - Add sensors + data pipelines
2. **Shadow → Twin** - Add analytics + control integration
3. **Start pragmatically** - Shadow today, twin tomorrow

<div class="callout info">

Next time someone calls a BIM model a "digital twin," ask: *"Where's the data flow?"*

</div>

<!-- NOTES
Let me put it in a table:

| | Digital Model | Digital Shadow | Digital Twin |
|---|---|---|---|
| **Physical → Digital** | Manual | Automated | Automated |
| **Digital → Physical** | Manual | Manual | Automated |

Simple, right? But incredibly clarifying once you have it.

**Why Does This Matter in Practice?**

Because knowing where you are on this spectrum helps you set realistic expectations and plan your next steps.

Moving from a **digital model to a digital shadow** requires sensor infrastructure and data pipelines. That's an IoT project.

Moving from a **digital shadow to a digital twin** requires analytics, simulation capabilities, and integration with control systems. That's a much larger undertaking.
-->

---

<!-- SLIDE: M01_S24 -->
## Maturity Levels

Beyond classification, how *mature* is the digital twin?

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/dt-maturity-levels/preview.svg" width="100%" height="420" alt="Illustration preview" loading="lazy" />
</div>

<div class="source">Klar et al., 2024</div>

<!-- NOTES
And here's the pragmatic advice: for many AEC applications, **starting with a digital shadow and gradually building toward full twin capability is the smart play.** You don't have to do everything at once. Get the data flowing first. Build understanding. Then add the feedback loop when you're ready.

This is backed by the evidence too. Kritzinger and colleagues found that in their literature review of manufacturing digital twins, **publications describing true digital twins with bidirectional automated data flow were scarce**-the vast majority described digital models or digital shadows. The same pattern holds in AEC today: most systems in practice are digital models or shadows, not full twins.

Beyond the data-flow classification, researchers have also proposed maturity models that describe how deeply a digital twin embeds into actual operations. Klar, Arvidsson, and Angelakis proposed six maturity levels-from basic replication of assets, through synchronization with real-time data, all the way up to automation and interoperability across connected digital twins. We'll explore these maturity levels in detail in Module 2.

For now, the next time someone shows you a 3D model and calls it a "digital twin," you'll know exactly what to ask: *"Where's the data flow?"*
-->

---

<!-- SLIDE: M01_S25 -->
<!-- _class: section-divider sec-4 -->

<div class="section-number">04</div>

# History & Evolution
## How four threads converged

<!-- NOTES
So digital twins are clearly powerful. But where did the idea come from? And how did it find its way into the world of buildings and infrastructure?
-->

---

<!-- SLIDE: M01_S26 -->
## The Origin Story

<div class="cols-1-2">
<div>
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/icons/origins-rocket.svg" alt="From NASA origins to modern era" />
</div>
<div>

**1960s - NASA Apollo Program**
Engineers built replicas on the ground to troubleshoot spacecraft hundreds of thousands of miles away.

*Think Apollo 13: prototyping solutions on a physical replica before radioing instructions to the crew.*

**2002 - Dr. Michael Grieves**
Coined "Digital Twin" in a Product Lifecycle Management context. For decades, the concept stayed in aerospace and high-value manufacturing.

</div>
</div>

<!-- NOTES
The origin story is actually pretty dramatic. It starts with NASA, during the Apollo program in the 1960s.

When you're sending astronauts to the moon, you need a way to troubleshoot problems when the actual spacecraft is hundreds of thousands of miles away. NASA's solution? Build detailed physical and digital replicas on the ground. When something went wrong in space, engineers could test solutions on the replica before radioing instructions to the crew.

If you've seen the movie Apollo 13-where engineers on the ground frantically work out how to fit a square carbon dioxide filter into a round hole using only what the astronauts have on board-that's essentially digital twinning in action. A physical replica used to prototype solutions for a remote physical asset.

The term "digital twin" was formally coined much later, in 2002, by Dr. Michael Grieves at the University of Michigan-in the context of Product Lifecycle Management for manufacturing. For decades, the concept lived primarily in aerospace and high-value manufacturing-industries where asset values are enormous and the consequences of failure are catastrophic.

**So how did this translate to buildings?**
-->

---

<!-- SLIDE: M01_S27 -->
## Four Threads Converging

<div class="illustration">
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/illustrations/dt-timeline/preview.svg" width="100%" height="280" alt="Illustration preview" loading="lazy" />
</div>

<div class="callout info">

Digital twins in AEC emerged from the **convergence** of BIM, IoT sensor networks, and cloud computing – not from any single breakthrough.

</div>

<!-- NOTES
The AEC industry had its own parallel evolution, and it's worth understanding how these threads converged.

In the **1980s and 90s**, we got CAD. For the first time, designs existed digitally. But CAD files were essentially digital paper-geometry with no intelligence behind it.

In the **2000s and 2010s**, BIM emerged. Now we had information-rich models. A wall wasn't just a rectangle; it knew its material, its fire rating, its manufacturer. But BIM was still primarily a design tool. Once construction finished, the model often gathered dust.

In the **2010s**, smart buildings started appearing. Building automation systems, IoT sensors, energy management platforms. For the first time, buildings were generating real-time operational data. But that data lived in its own silo, disconnected from the design models.

In the **2020s**, these threads are finally converging. We're connecting BIM's geometric and semantic richness with IoT's real-time data streams and cloud computing's analytical power. That convergence is the digital twin moment for AEC.
-->

---

<!-- SLIDE: M01_S29 -->
## Where Digital Twins Live Today

<div class="stagger">

- **Building Operations** - Energy optimization, predictive maintenance
- **Infrastructure** - Structural health monitoring for bridges, tunnels, utilities
- **Construction** - Planned vs. actual progress, material logistics, deviation detection
- **Urban Scale** - City planning, traffic management, flood risk, emergency response

</div>

<!-- NOTES
**What does this look like in practice today?**

Building operations: office buildings with digital twins that optimize energy use and predict equipment failures before they happen.

Infrastructure: bridges and tunnels with structural health monitoring twins that track strain, vibration, and environmental conditions continuously.

Construction sites: digital twins that overlay planned versus actual progress, track material logistics, and flag deviations early.

Urban scale: entire cities with digital twins used for planning, traffic management, flood risk analysis, and emergency response. This is where the Digital Twin Cities Centre-our research group at Chalmers-focuses much of its work.
-->

---

<!-- SLIDE: M01_S30 -->
## Hearing From Practitioners

<div class="cols-2-1">
<div>

Throughout this course, people building real AEC digital twins will share:
- What works in practice
- Where the hard problems are
- Where the field is heading

Honest takes, not sales pitches.

</div>
<div>
<img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/icons/undraw_data_25jw.svg" alt="Industry expert perspectives" />
</div>
</div>

<!-- NOTES
Throughout this course, you'll hear directly from industry experts who are building and operating digital twins in real AEC projects. They'll share what works, what's hard, and where the field is heading.
-->

---

<!-- SLIDE: M01_S28 -->
## What Made This Possible?

<div class="cols-2x2">

<div class="callout">

### <span class="icon">sensors</span> Affordable IoT
Hundreds of sensors per building - now routine.

</div>

<div class="callout">

### <span class="icon">cloud</span> Cloud Computing
Massive data storage and processing, at low cost.

</div>

<div class="callout">

### <span class="icon">analytics</span> AI & Machine Learning
Pattern extraction from multi-source data.

</div>

<div class="callout">

### <span class="icon">hub</span> Open Standards
IFC, CityGML, ontologies - interoperability at last.

</div>

</div>

<!-- NOTES
**What made this convergence possible?**

Four things came together:

**Affordable IoT.** Sensors dropped in price dramatically. Deploying hundreds of sensors across a building went from prohibitive to routine.

**Cloud computing.** Storing and processing the massive volumes of data that buildings generate became feasible and affordable.

**AI and analytics.** Machine learning tools can now extract meaningful patterns from complex, multi-source data-something that was simply impossible a decade ago.

**Open standards.** Initiatives like IFC, CityGML, and emerging ontology standards are making it possible for different systems to actually understand each other's data. Interoperability is the key-without it, you just have fancier silos.




We've covered a lot of ground in this first module. Let me bring it together and give you a sense of where we're heading.
-->

---

<!-- SLIDE: M01_S31 -->
<!-- _class: takeaways -->

# Key Takeaways

- **The "Why"** - Repetitive work, siloed data, incomplete information
- **Three Components** - Physical entity + Virtual replica + Information mechanism
- **The Spectrum** - Model → Shadow → Twin, defined by data flow
- **Structure Matters** - Model asset, process, and social relationships
- **Convergence** - BIM + IoT + Cloud + Standards = the AEC tipping point
- **Be pragmatic** - Start where you are, build toward where you need to be

<!-- NOTES
Today, we established three foundational ideas.

First: **digital twins solve real problems in AEC**-repetitive work, siloed data, lack of a single source of truth. They do this by creating living, connected representations of physical assets.

Second: **a digital twin has three components**-a physical entity, a virtual replica, and an information mechanism connecting them. Without that connection, it's a model, not a twin.

Third: **there's a spectrum** from digital model to digital shadow to digital twin, defined by data flow. Knowing where you are on that spectrum-and where you need to be-is the starting point for any digital twin project.

And throughout that spectrum, remember the social layer: twins model not only infrastructure, but also people, roles, and decisions.
-->

---

<!-- SLIDE: M01_S32 -->
<!-- _class: next-steps -->

# Next Steps

- 📖 **Read** - Kritzinger paper & ISO/IEC 30173 overview
- 💬 **Discuss** - Introduce yourself & your goals
- ✅ **Quiz** - Check your understanding
- ➡️ **Up next** - Module 02: Digital Twin Concepts

<!-- NOTES
**What's ahead?**

This course takes you on a deliberate journey. Each module builds on what came before.

In **Module 2**, we'll get precise about terminology and standards. You'll learn the DIN criteria for evaluating whether something truly qualifies as a digital twin-a framework you'll use throughout the rest of the course and in your professional practice.

**Module 3** explores the technology landscape-IoT, platforms, cloud computing-the engineering that makes digital twins work.

**Module 4** brings in spatial data: geospatial fundamentals, CityGML, BIM-GIS integration, and how digital twin requirements change as you move from a single building to an entire city.

**Module 5** tackles ontologies and data integration-how to structure the knowledge that gives a digital twin its intelligence. This is where you'll start designing your own ontology for Capstone Project 1.

**Module 6** features interviews with industry experts who'll give you unfiltered perspectives on what it's really like to build and operate digital twins.

And **Module 7** wraps up with future trends and your second capstone project: a complete digital twin project specification.

**Before you move on**, here's what I'd suggest:

Take a look at the readings for this module-especially the Kritzinger framework paper and the ISO/IEC 30173 standard overview. They'll reinforce what we covered today and prepare you for Module 2.

Then try the ungraded quiz. It's five quick questions-no stakes, just a way to check your own understanding.

And jump into the discussion forum. I'd love for you to share a bit about your background and what you're hoping to get out of this course. This is a diverse group-architects, engineers, facility managers, researchers-and you'll learn as much from each other as from any lecture.

When you're ready, take the graded module quiz. You get three attempts, so don't stress about it.
-->

---

<!-- SLIDE: M01_S33 -->
<!-- _class: end -->
<!-- _paginate: false -->

# Thank You

## See you in Module 02

<div class="next-module">
Next: Module 02 - Sharpening the vocabulary: how to tell a real digital twin from a marketing buzzword
</div>

<div class="contact">
Digital Twin MOOC | Sanjay Somanath
</div>

<div class="partner-logos">
     <img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/logo/chalmers_logo.png" alt="Chalmers logo">
     <img src="/Users/ssanjay/GitHub/digitaltwin-mooc/resources/media/logo/dtcc_logo.png" alt="DTCC logo">
</div>

<!-- NOTES
Thank you for being here. I'm genuinely excited about what we'll explore together over the next seven weeks. Digital twins are transforming how we think about the built environment, and you're now part of that conversation.

I'll see you in Module 2, where we'll sharpen our vocabulary and learn how to tell a real digital twin from a marketing buzzword.



### Visual Requirements
- **Title slides**: Use Chalmers University and Digital Twin Cities Centre branding
- **Animations**: Smooth transitions between concepts, especially for data flow diagrams
- **AEC Examples**: High-quality images of buildings, infrastructure, and construction sites
- **Graphics**: Clean, professional diagrams that clearly illustrate concepts
- **Text overlays**: Key terms, definitions, and standards references for emphasis
- **Standards references**: Include DIN/ISO logos and citations where appropriate
- **Scenario illustrations**: Visual storytelling for the facility manager scenario (Section 2)

### Presenter Notes
- **Pacing**: Conversational and engaging-this is a dialogue, not a lecture
- **Emphasis**: Use questions to engage viewers ("Sound familiar?", "What if things worked differently?")
- **Personal touch**: Ground concepts in relatable scenarios before formalizing
- **AEC Focus**: Keep examples grounded in architecture, engineering, and construction
- **Pauses**: Leave brief pauses after key concepts and questions for comprehension
- **Energy**: Build excitement through storytelling, especially in Section 2 and Section 5
- **Transitions**: Smooth narrative connections between sections ("Now that we know why, let's get precise about what...")

### Section Timing Guide
| Section | Duration | Cumulative |
|---------|----------|------------|
| 1. Course Overview | 2 min | 0:00-2:00 |
| 2. The "Why" of Digital Twins in AEC | 5 min | 2:00-7:00 |
| 3. What Are Digital Twins? | 6 min | 7:00-13:00 |
| 4. Digital Models vs. Digital Twins | 6 min | 13:00-19:00 |
| 5. History & Evolution in AEC | 6 min | 19:00-25:00 |
| 6. Your Learning Journey | 4 min | 25:00-29:00 |

### Recording Considerations
- **Background**: Professional, uncluttered setting
- **Lighting**: Even, well-lit face
- **Audio**: Clear, professional microphone
- **Camera**: Eye level, centered framing
- **Takes**: Plan for multiple takes of each section

### Post-Production
- **Captions**: Add closed captions for accessibility
- **Chapters**: Mark chapters at each major section
- **Graphics**: Ensure all graphics are clearly visible at standard resolution
- **Branding**: Consistent Chalmers/DTCC branding throughout
- **Length**: Edit to target 29 minutes (acceptable range: 27-31 minutes)
-->
