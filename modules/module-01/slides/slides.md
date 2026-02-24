---
marp: true
theme: digitaltwin
paginate: true
header: 'Digital Twin MOOC | Module 01'
footer: ''
---

<!-- ============================================
     TITLE SLIDE
     ============================================ -->
<!-- _class: title-module -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="module-number">Module 01</div>

# Introduction to Digital Twins

## Foundations, Definitions & Context

<div class="course-info">Digital Twins in AEC | Chalmers University</div>

---

<!-- ============================================
     LEARNING OBJECTIVES
     ============================================ -->
<!-- _class: objectives -->

# Learning Objectives

- **Define digital twins** — Understand the three core components
- **Distinguish types** — Digital Model vs Shadow vs Twin
- **Trace the history** — From NASA to modern AEC applications
- **Recognize value** — When digital twins make sense (and when they don't)

---

<!-- ============================================
     SECTION 1: WHY DIGITAL TWINS?
     ============================================ -->
<!-- _class: section-divider -->

<div class="section-number">01</div>

# The "Why"
## Challenges in AEC that digital twins address

---

## AEC Industry Challenges

<div class="cols-3">

<div class="callout">

### 🔄 Repetitive Tasks
Manual data entry across systems, updating schedules, checking clashes

</div>

<div class="callout">

### 📦 Siloed Data
Design, construction, and operations teams work in disconnected systems

</div>

<div class="callout">

### ❓ No Single Source of Truth
Multiple versions, conflicting information, outdated documents

</div>

</div>

---

## How Digital Twins Help

<div class="stagger">

- **What-If Analysis** — Simulate scenarios before implementation
- **Predictive Maintenance** — Anticipate failures, reduce downtime
- **Faster Decision Making** — Real-time, integrated data at your fingertips
- **Improved Collaboration** — Shared reference point for all stakeholders

</div>

---

## When Digital Twins May NOT Be Right

<div class="callout warning">

**Consider alternatives when:**

- Asset is simple with no need for real-time monitoring
- Short-term project with limited operational phase
- Cost of implementation exceeds lifecycle value
- Traditional BIM model provides sufficient insight

</div>

<br>

> The key question: Does operational value over the asset's lifecycle justify the investment?

---

<!-- ============================================
     SECTION 2: WHAT ARE DIGITAL TWINS?
     ============================================ -->
<!-- _class: section-divider -->

<div class="section-number">02</div>

# What is a Digital Twin?
## Definition and core components

---

<!-- _class: definition -->

<div class="term">Digital Twin</div>

<div class="meaning">
A dynamic virtual representation of a physical asset or system that is synchronized through continuous data exchange, enabling monitoring, simulation, and optimization throughout the asset's lifecycle.
</div>

<div class="source">DIN 91390 / ISO Standards</div>

---

## Three Core Components

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-concept-overview/index.html" width="100%" height="380"></iframe>
</div>

---

## 1. Physical Entity

<div class="cols-2-1">
<div>

The real-world built asset:
- Buildings
- Bridges & tunnels
- Construction sites
- Districts & cities

**The thing we want to understand, monitor, and optimize.**

</div>
<div class="icon-lg">

🏗️

</div>
</div>

---

## 2. Virtual Replica

<div class="cols-2-1">
<div>

The digital representation:
- Geometric models (BIM)
- Data structures
- Simulations
- Analytical dashboards

**Goes beyond static geometry to include dynamic, operational data.**

</div>
<div class="icon-lg">

💻

</div>
</div>

---

## 3. Information Mechanism

<div class="illustration">
<iframe src="../../resources/media/illustrations/dt-data-flow/index.html" width="100%" height="320"></iframe>
</div>

**The data connection that keeps physical and virtual synchronized.**

---

## Example: Commercial Office Building

<div class="cols-2">
<div>

### Physical Building
- Temperature sensors
- Occupancy counters
- Energy meters
- HVAC equipment status

</div>
<div>

### Digital Twin
- Real-time 3D model
- Energy simulations
- Predictive analytics
- Scenario testing

</div>
</div>

<br>

<div class="callout info">

**Example scenario:** "What happens to energy consumption if we adjust the HVAC schedule?"

</div>

---

<!-- ============================================
     SECTION 3: MODELS VS TWINS
     ============================================ -->
<!-- _class: section-divider -->

<div class="section-number">03</div>

# Digital Model vs Twin
## Understanding the spectrum

---

## The Kritzinger Framework

Based on **data flow characteristics** between physical and digital:

| Type | Physical → Digital | Digital → Physical |
|------|:------------------:|:------------------:|
| **Digital Model** | Manual | Manual |
| **Digital Shadow** | Automated | Manual |
| **Digital Twin** | Automated | Automated |

<div class="source">Kritzinger et al., 2018</div>

---

<!-- _class: comparison -->

# Digital Model vs Digital Shadow

<div class="compare-grid">
<div class="compare-item">

### Digital Model

- Static representation
- No automated data exchange
- Manual updates required
- **Example:** Traditional BIM model

</div>
<div class="compare-item alt">

### Digital Shadow

- One-way automated data
- Physical → Digital
- Real-time monitoring
- **Example:** BMS dashboard

</div>
</div>

---

## Digital Twin: Bidirectional Flow

```
┌─────────────────┐         ┌─────────────────┐
│                 │ ──────▶ │                 │
│    Physical     │  Data   │     Virtual     │
│     Asset       │ ◀────── │      Twin       │
│                 │ Control │                 │
└─────────────────┘         └─────────────────┘
```

<br>

<div class="callout success">

**Key differentiator:** The digital twin can analyze, simulate, and trigger actions affecting the physical asset.

</div>

---

## Practical Implications for AEC

<div class="stagger">

1. **Identify your current state** — Where are you on the spectrum?
2. **Model → Shadow** — Requires sensors + data pipelines
3. **Shadow → Twin** — Requires analytics + control integration
4. **Start pragmatically** — Build toward full capability incrementally

</div>

---

<!-- ============================================
     SECTION 4: HISTORY
     ============================================ -->
<!-- _class: section-divider -->

<div class="section-number">04</div>

# History & Evolution
## From NASA to modern AEC

---

## Origins: Outside Construction

<div class="cols-1-2">
<div class="icon-lg">

🚀

</div>
<div>

**1960s — NASA Apollo Program**
- Physical + digital spacecraft replicas
- Troubleshooting from millions of miles away

**2002 — Dr. Michael Grieves**
- Coined "Digital Twin" term
- Product Lifecycle Management context

</div>
</div>

---

## The AEC Journey

| Era | Technology | Limitation |
|-----|------------|------------|
| **1980s-90s** | CAD | Static, disconnected |
| **2000s-10s** | BIM | Rich but design-focused |
| **2010s** | Smart Buildings | Real-time but siloed |
| **2020s** | Digital Twins | Integrated & dynamic |

---

## What Made This Possible?

<div class="cols-2x2">

<div class="callout">

### Affordable IoT
Building-scale sensor deployment now economically feasible

</div>

<div class="callout">

### Cloud Computing
Storage & processing for massive building data

</div>

<div class="callout">

### AI & Analytics
Extract insights from complex, multi-source data

</div>

<div class="callout">

### Open Standards
IFC, ontologies enabling interoperability

</div>

</div>

---

## Contemporary AEC Applications

- **Building Operations** — Energy optimization, predictive maintenance
- **Infrastructure** — Structural health monitoring for bridges & tunnels
- **Construction** — Site progress tracking, logistics optimization
- **Urban Scale** — City planning, traffic, emergency response

---

<!-- ============================================
     KEY TAKEAWAYS
     ============================================ -->
<!-- _class: takeaways -->

# Key Takeaways

- **Definition** — Digital twin = Physical + Virtual + Bidirectional Data
- **Spectrum** — Model → Shadow → Twin (increasing automation)
- **Value** — Simulation, prediction, optimization, collaboration
- **Context** — Not always the answer—assess cost vs. lifecycle value

---

<!-- ============================================
     NEXT STEPS
     ============================================ -->
<!-- _class: next-steps -->

# Next Steps

- **Readings** — Kritzinger framework paper, DIN 91390 overview
- **Discussion** — Share an example from your work
- **Quiz** — Test your understanding of core concepts
- **Next Module** — Module 02: Enabling Technologies

---

<!-- ============================================
     END SLIDE
     ============================================ -->
<!-- _class: end -->
<!-- _paginate: false -->

# Thank You

## Questions?

<div class="next-module">
Next: Module 02 — Enabling Technologies (IoT, Data, Standards)
</div>

<div class="contact">
Digital Twin Cities Centre | Chalmers University
</div>
