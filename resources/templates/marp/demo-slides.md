---
marp: true
theme: digitaltwin
paginate: true
header: 'Marp Slide System Demo'
footer: ''
style: |
  /* Demo-specific styling */
  .code-example { background: #1e1e1e; color: #d4d4d4; padding: 1em; border-radius: 8px; font-family: 'Fira Code', monospace; font-size: 0.75em; overflow-x: auto; }
  .code-example .comment { color: #6a9955; }
  .code-example .directive { color: #c586c0; }
  .code-example .class { color: #4ec9b0; }
---

<!--
DEMO: TITLE SLIDE

Usage:
  _class: title-module
  _paginate: false
  _header: ''
  _footer: ''

Elements animate in sequence:
  0.2s - module badge slides down
  0.4s - h1 title slides up  
  0.6s - h2 subtitle slides up
  0.9s - course info fades in
-->
<!-- _class: title-module -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="module-number">Demo Slides</div>

# Marp Slide System

## Feature Demonstration

<div class="course-info">Digital Twin MOOC | Template Guide</div>

<div class="partner-logos">
  <img src="../../media/logo/chalmers_logo.png" alt="Chalmers logo">
  <img src="../../media/logo/dtcc_logo.png" alt="DTCC logo">
</div>

---

## How to Use This Demo

This presentation demonstrates **all slide masters and components** with usage examples.

**Animated slides** (HTML export only):
- Title slide (intro)
- Section dividers
- End slide (outro)
- List items on objectives/takeaways/next-steps

**Build command:**

```bash
marp --html slides.md -o slides.html
```

---

<!--
DEMO: OBJECTIVES SLIDE

Usage: _class: objectives

Features:
  - Auto-numbered circles
  - Staggered fade-in animation
  - Gradient background
-->
<!-- _class: objectives -->

# Learning Objectives

- **Understand slide masters** - the 8 available layout classes
- **Use callout components** - info, warning, success variants
- **Apply animations** - how they work in HTML vs PDF
- **Embed illustrations** - iframe for animated, img for static

---

<!--
DEMO: SECTION DIVIDER

Usage:
  _class: section-divider
  <div class="section-number">01</div>

Animations:
  0.1s - Left accent bar expands
  0.2s - Section number fades in
  0.3s - h1 slides from left
  0.5s - h2 slides from left
-->
<!-- _class: section-divider sec-1 -->

<div class="section-number">01</div>

# Slide Masters
## Available layout classes

---

<!-- _class: sec-1 -->

## Available Slide Classes

Use `<!-- _class: classname -->` to apply:

| Class | Purpose | Background |
|-------|---------|------------|
| `title-module` | Opening title | Blue gradient |
| `objectives` | Learning goals | Light gradient |
| `section-divider` | Section break | Gray + accent bar |
| `definition` | Term + meaning | White |
| `takeaways` | Key points | Green gradient |
| `next-steps` | Activities | Blue gradient |
| `end` | Closing | Blue gradient |

---

<!--
DEMO: DEFINITION SLIDE

Usage:
  _class: definition
  <div class="term">Word</div>
  <div class="meaning">Definition text</div>
  <div class="source">- Citation</div>
-->
<!-- _class: definition sec-1 -->

<div class="term">Digital Twin</div>

<div class="meaning">
A virtual representation of a physical asset synchronized through bidirectional data flow, enabling real-time monitoring, simulation, and optimization across the asset lifecycle.
</div>

<div class="source">- Adapted from Grieves & Vickers, 2017</div>

---

<!-- _class: section-divider sec-2 -->

<div class="section-number">02</div>

# Components
## Reusable content blocks

---

<!-- _class: sec-2 -->

## Callout Variants

<div class="callout">

**Default:** General notes or supplementary information.

</div>

<div class="callout info">

**Info:** Technical details, specifications, or data points.

</div>

<div class="callout warning">

**Warning:** Important caveats, limitations, or considerations.

</div>

<div class="callout success">

**Success:** Best practices, recommendations, or positive outcomes.

</div>

---

<!-- _class: sec-2 -->

## Two-Column Layout

<div class="cols-2">
<div>

### Physical World

- Buildings
- Infrastructure
- Sensors & actuators
- Real-time data streams

</div>
<div>

### Virtual World

- 3D models (BIM/IFC)
- Simulation engines
- Analytics dashboards
- Prediction algorithms

</div>
</div>

---

<!-- _class: sec-2 -->

## Grid Layout (2x2)

<div class="cols-2x2">

<div class="callout">

### IoT Sensors
Deploy affordable sensors across building systems

</div>

<div class="callout">

### Cloud Processing
Store and analyze massive building datasets

</div>

<div class="callout">

### AI Analytics
Extract actionable insights from data

</div>

<div class="callout">

### Open Standards
Enable interoperability with IFC/ontologies

</div>

</div>

---

<!-- _class: sec-2 -->

## Comparison Table

| Aspect | Digital Model | Digital Shadow | Digital Twin |
|--------|--------------|----------------|--------------|
| **Data Flow** | Manual | One-way | Bidirectional |
| **Automation** | None | Partial | Full |
| **Feedback** | No | No | Yes |
| **Use Case** | Design | Monitoring | Control |

<p class="source">Kritzinger et al., 2018</p>

---

<!-- _class: section-divider sec-3 -->

<div class="section-number">03</div>

# Illustrations
## Embedding animated content

---

<!-- _class: sec-3 -->

## Animated Illustration (HTML only)

For animations to work, embed via **iframe**:

```html
<div class="illustration">
<iframe src="../../resources/media/illustrations/name/index.html" 
        width="100%" height="380" frameborder="0"></iframe>
</div>
```

**Important:** Serve slides via HTTP for iframes to load:
```bash
python3 -m http.server 8080
# Then open http://localhost:8080/dist/slides/slides.html
```

---

<!-- _class: sec-3 -->

## Static Image (PDF compatible)

For PDF export, use standard markdown images:

```markdown
![Alt text](path/to/image.svg)
```

Or HTML for more control:
```html
<div class="illustration">
  <img src="path/to/preview.svg" alt="Description">
</div>
```

---

<!-- _class: section-divider sec-4 -->

<div class="section-number">04</div>

# Advanced Components
## Visualization helpers for<br>data and processes

---

<!-- _class: sec-4 -->

## Highlight Box

For key statistics or important numbers:

<div class="highlight-box">
40% reduction in energy consumption
</div>

```html
<div class="highlight-box">
40% reduction in energy consumption
</div>
```

---

<!-- _class: sec-4 -->

## Quote Block

<div class="quote">
"The Digital Twin is the virtual representation of a physical product that contains information about the product."
<cite>- Dr. Michael Grieves, 2002</cite>
</div>

```html
<div class="quote">
"Quote text here."
<cite>- Author, Year</cite>
</div>
```

---

<!-- _class: sec-4 -->

## Stat Cards

<div class="cols-3">

<div class="stat-card">
<div class="number">85%</div>
<div class="label">Accuracy Rate</div>
</div>

<div class="stat-card">
<div class="number">2.5x</div>
<div class="label">ROI Improvement</div>
</div>

<div class="stat-card">
<div class="number">24/7</div>
<div class="label">Real-time Monitoring</div>
</div>

</div>

---

<!-- _class: sec-4 -->

## Timeline

<div class="timeline">

<div class="timeline-item">
<span class="year">2002</span> - Grieves introduces Digital Twin concept
</div>

<div class="timeline-item">
<span class="year">2010</span> - NASA adopts for spacecraft lifecycle
</div>

<div class="timeline-item">
<span class="year">2017</span> - Gartner names it top strategic trend
</div>

<div class="timeline-item">
<span class="year">2024</span> - AEC industry adoption accelerates
</div>

</div>

---

<!-- _class: sec-4 -->

## Process Flow

<div class="process-flow">

<div class="process-step">
<div class="step-number">1</div>
<div>Capture</div>
</div>

<div class="process-arrow">→</div>

<div class="process-step">
<div class="step-number">2</div>
<div>Model</div>
</div>

<div class="process-arrow">→</div>

<div class="process-step">
<div class="step-number">3</div>
<div>Simulate</div>
</div>

<div class="process-arrow">→</div>

<div class="process-step">
<div class="step-number">4</div>
<div>Optimize</div>
</div>

</div>

---

<!--
DEMO: TAKEAWAYS SLIDE

Usage: _class: takeaways

Features:
  - Green gradient background
  - Checkmark prefix on each item
  - Card-style list items
  - Staggered animation
-->
<!-- _class: takeaways sec-4 -->

# Key Takeaways

- **8 slide masters** - title, objectives, section-divider, definition, takeaways, next-steps, end
- **4 callout types** - default, info, warning, success
- **Animations work in HTML** - PDF captures static first frame
- **Serve locally for iframes** - use `python3 -m http.server`

---

<!--
DEMO: NEXT STEPS SLIDE

Usage: _class: next-steps

Features:
  - Blue gradient background
  - Card-style list items
  - Staggered animation
-->
<!-- _class: next-steps sec-4 -->

# Next Steps

- **Copy template** - Start from `slide-template.md`
- **Update frontmatter** - Change header, module number
- **Add content** - Use slide masters and components
- **Build slides** - `marp --html slides.md -o slides.html`

---

<!--
DEMO: END SLIDE

Usage:
  _class: end
  _paginate: false

Elements animate in sequence:
  0.3s - h1 "Thank You" slides up
  0.5s - h2 "Questions?" slides up
  0.7s - next-module box slides up
  0.9s - contact info fades in
-->
<!-- _class: end -->
<!-- _paginate: false -->

# Thank You

## Questions?

<div class="next-module">
Template: resources/templates/marp/slide-template.md
</div>

<div class="contact">
Digital Twin Cities Centre | Chalmers University
</div>

<div class="partner-logos">
  <img src="../../media/logo/chalmers_logo.png" alt="Chalmers logo">
  <img src="../../media/logo/dtcc_logo.png" alt="DTCC logo">
</div>
