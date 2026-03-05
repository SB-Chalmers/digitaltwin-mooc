# Reveal.js DTCC Overview — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Convert the DTCC overview presentation from Marp to Reveal.js with a Three.js interactive title slide, while keeping Markdown authoring for content.

**Architecture:** Single `index.html` loads Reveal.js from CDN + Markdown plugin pointing to `slides.md`. Theme CSS ported from Marp masters. Interactive effects as self-contained HTML files loaded via `data-background-iframe`.

**Tech Stack:** Reveal.js 5.x (CDN), Three.js (CDN), Markdown plugin, custom CSS theme, Montserrat font.

---

### Task 1: Create the Reveal.js shell (`index.html`)

**Files:**
- Create: `presentations/dtcc-overview/index.html`

**Step 1: Create `index.html`**

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Digital Twin Cities Centre</title>

  <!-- Reveal.js core -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reset.css">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.css">

  <!-- Syntax highlighting -->
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/plugin/highlight/monokai.css">

  <!-- Custom DTCC theme -->
  <link rel="stylesheet" href="theme/dtcc-dark.css">
</head>
<body>
  <!-- Persistent header overlay -->
  <div class="dtcc-header">
    <img src="assets/dtcc-logo.png" alt="DTCC" class="header-logo">
    <span class="header-brand">
      <strong>Digital Twin</strong>
      <strong>Cities Centre</strong>
    </span>
  </div>

  <!-- Persistent footer overlay -->
  <div class="dtcc-footer">© 2026 DTCC</div>

  <div class="reveal">
    <div class="slides">

      <!-- Title slide: interactive Three.js background -->
      <section data-background-iframe="js/interactive/particles.html"
               data-background-interactive
               class="title-module"
               data-state="no-header">
        <div class="module-number">DTCC</div>
        <h1>Digital Twin Cities Centre</h1>
        <h2>Transforming Urban Environments Through Digital Twins</h2>
        <div class="course-info">Chalmers University of Technology</div>
      </section>

      <!-- Content slides from Markdown -->
      <section data-markdown="slides.md"
               data-separator="^---$"
               data-separator-vertical="^--$"
               data-separator-notes="^Notes:">
      </section>

      <!-- End slide: interactive background (reuse particles) -->
      <section data-background-iframe="js/interactive/particles.html"
               class="end"
               data-state="no-header">
        <h1>Thank You</h1>
        <h2>Questions?</h2>
        <div class="next-module">Digital Twin Cities Centre</div>
        <div class="contact">dtcc.chalmers.se</div>
      </section>

    </div>
  </div>

  <!-- Reveal.js + plugins from CDN -->
  <script src="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/reveal.js@5/plugin/markdown/markdown.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/reveal.js@5/plugin/highlight/highlight.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/reveal.js@5/plugin/notes/notes.js"></script>

  <script>
    Reveal.initialize({
      hash: true,
      center: false,
      width: 1280,
      height: 720,
      margin: 0,
      transition: 'fade',
      transitionSpeed: 'default',
      backgroundTransition: 'fade',
      plugins: [RevealMarkdown, RevealHighlight, RevealNotes]
    });

    // Hide header on title/end slides
    Reveal.on('slidechanged', event => {
      const header = document.querySelector('.dtcc-header');
      const footer = document.querySelector('.dtcc-footer');
      const state = event.currentSlide.dataset.state;
      if (state === 'no-header') {
        header.style.display = 'none';
        footer.style.display = 'none';
      } else {
        header.style.display = 'flex';
        footer.style.display = 'block';
      }
    });

    // Initial check for first slide
    Reveal.on('ready', event => {
      const state = event.currentSlide.dataset.state;
      const header = document.querySelector('.dtcc-header');
      const footer = document.querySelector('.dtcc-footer');
      if (state === 'no-header') {
        header.style.display = 'none';
        footer.style.display = 'none';
      }
    });
  </script>
</body>
</html>
```

**Step 2: Verify file exists**

Run: `ls -la presentations/dtcc-overview/index.html`
Expected: File exists.

**Step 3: Commit**

```bash
git add presentations/dtcc-overview/index.html
git commit -m "feat: add Reveal.js shell for DTCC overview presentation"
```

---

### Task 2: Create the custom theme CSS

**Files:**
- Create: `presentations/dtcc-overview/theme/dtcc-dark.css`

**Step 1: Create theme directory**

```bash
mkdir -p presentations/dtcc-overview/theme
```

**Step 2: Create `dtcc-dark.css`**

Port CSS from the Marp `theme.css` (at `resources/templates/marp/theme.css`) to Reveal.js conventions. Key differences:
- Marp uses `section` as the slide selector; Reveal.js uses `.reveal .slides section`
- Marp auto-sizes to 1280×720; Reveal.js uses its own sizing
- Header/footer are persistent overlays in `index.html`, not per-slide elements

```css
/**
 * DTCC Dark Theme for Reveal.js
 * Ported from Marp digitaltwin theme (resources/templates/marp/theme.css)
 * Colors from resources/themes/dtcc-web.json
 */

/* ============================================
   Fonts
   ============================================ */
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;500;600;700&display=swap');

/* ============================================
   CSS Variables
   ============================================ */
:root {
  --color-primary: #78C8BE;
  --color-primary-light: #9DD8D0;
  --color-primary-dark: #5BA89F;
  --color-secondary: #FADA36;
  --color-accent: #FADA36;
  --color-physical: #FF644E;
  --color-virtual: #EF5FA7;
  --color-data: #00A2FF;
  --color-text: #FFFFFF;
  --color-text-light: #D5D5D5;
  --color-background: #27252A;
  --color-surface: #35333A;

  --color-takeaway-grad-start: #2A3D3A;
  --color-takeaway-grad-end: #1E302D;
  --color-takeaway-h1: #78C8BE;
  --color-takeaway-border: #78C8BE;
  --color-nextstep-grad-start: #3A3520;
  --color-nextstep-grad-end: #2E2A18;
  --color-nextstep-h1: #FADA36;
  --color-nextstep-border: #FADA36;
}

/* ============================================
   Base Reveal.js overrides
   ============================================ */
.reveal {
  font-family: 'Montserrat', system-ui, -apple-system, sans-serif;
  font-size: 29px;
  color: var(--color-text);
}

.reveal .slides {
  text-align: left;
}

.reveal .slides section {
  background-color: var(--color-background);
  padding: 60px 60px 40px;
  box-sizing: border-box;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
}

.reveal h1 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 2.2em;
  color: var(--color-primary);
  margin: 0 0 0.3em 0;
  text-transform: none;
}

.reveal h2 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 1.5em;
  color: var(--color-text);
  margin: 0 0 0.5em 0;
  text-transform: none;
}

.reveal h3 {
  font-family: 'Montserrat', sans-serif;
  font-weight: 600;
  font-size: 1.1em;
  color: var(--color-primary-light);
  text-transform: none;
}

.reveal p,
.reveal li {
  color: var(--color-text-light);
  line-height: 1.6;
  font-weight: 300;
}

.reveal strong {
  color: var(--color-text);
  font-weight: 600;
}

.reveal a {
  color: var(--color-primary);
}

.reveal hr {
  border: none;
  border-top: 2px solid var(--color-primary);
  margin: 0.5em 0 1em;
}

/* ============================================
   Persistent Header & Footer
   ============================================ */
.dtcc-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 24px;
  background: linear-gradient(180deg, rgba(8,8,12,0.86) 0%, rgba(10,10,14,0.83) 100%);
  backdrop-filter: saturate(140%) blur(6px);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  box-shadow: 0 2px 12px rgba(0,0,0,0.35);
  z-index: 100;
  transition: opacity 0.3s ease;
}

.dtcc-header .header-logo {
  height: 34px;
  width: auto;
}

.dtcc-header .header-brand {
  display: grid;
  font-size: 10px;
  line-height: 1.2;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: rgba(255,255,255,0.85);
}

.dtcc-header .header-brand strong {
  font-weight: 700;
  margin-left: -0.06em;
}

.dtcc-footer {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 8px 24px;
  font-size: 11px;
  color: rgba(255,255,255,0.4);
  z-index: 100;
  transition: opacity 0.3s ease;
}

/* ============================================
   SLIDE MASTER: title-module
   ============================================ */
.reveal .slides section.title-module {
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 40px;
  background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
}

.reveal section.title-module .module-number {
  display: inline-block;
  background: rgba(255,255,255,0.15);
  color: var(--color-text);
  font-weight: 700;
  font-size: 0.7em;
  padding: 0.25em 1.2em;
  border-radius: 2em;
  margin-bottom: 0.8em;
  letter-spacing: 0.1em;
}

.reveal section.title-module h1 {
  color: var(--color-text);
  font-size: 2.8em;
  text-shadow: 0 2px 20px rgba(0,0,0,0.3);
}

.reveal section.title-module h2 {
  color: rgba(255,255,255,0.85);
  font-weight: 300;
  font-size: 1.3em;
}

.reveal section.title-module .course-info {
  margin-top: 1.5em;
  font-size: 0.65em;
  color: rgba(255,255,255,0.7);
  letter-spacing: 0.05em;
}

/* ============================================
   SLIDE MASTER: objectives
   ============================================ */
.reveal section.objectives h1 {
  font-size: 1.8em;
  border-bottom: 2px solid var(--color-primary);
  padding-bottom: 0.3em;
}

.reveal section.objectives ul {
  list-style: none;
  padding: 0;
  counter-reset: obj-counter;
}

.reveal section.objectives li {
  counter-increment: obj-counter;
  display: flex;
  align-items: center;
  gap: 0.8em;
  padding: 0.6em 0;
  font-size: 0.9em;
}

.reveal section.objectives li::before {
  content: counter(obj-counter);
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 2em;
  height: 2em;
  border-radius: 50%;
  background: var(--color-primary);
  color: var(--color-background);
  font-weight: 700;
  font-size: 0.85em;
}

/* ============================================
   SLIDE MASTER: section-divider
   ============================================ */
.reveal section.section-divider {
  justify-content: center;
  border-left: 6px solid var(--color-primary);
  padding-left: 80px;
  background-color: var(--color-surface);
}

.reveal section.section-divider .section-number {
  font-size: 3em;
  font-weight: 700;
  color: rgba(255,255,255,0.15);
  line-height: 1;
}

.reveal section.section-divider h1 {
  font-size: 2.5em;
  margin: 0.1em 0;
}

.reveal section.section-divider h2 {
  color: var(--color-text-light);
  font-weight: 300;
  font-size: 1.1em;
}

/* ============================================
   SLIDE MASTER: definition
   ============================================ */
.reveal section.definition {
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 60px 100px;
}

.reveal section.definition .term {
  font-size: 2.4em;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 0.5em;
}

.reveal section.definition .meaning {
  font-size: 0.95em;
  line-height: 1.7;
  color: var(--color-text-light);
  max-width: 800px;
}

.reveal section.definition .source {
  margin-top: 1.5em;
  font-size: 0.6em;
  color: rgba(255,255,255,0.4);
}

/* ============================================
   SLIDE MASTER: quote-highlight
   ============================================ */
.reveal section.quote-highlight {
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 60px 80px;
}

.reveal section.quote-highlight blockquote {
  border: none;
  background: none;
  font-size: 1.4em;
  font-weight: 300;
  font-style: italic;
  color: var(--color-text);
  line-height: 1.5;
  padding: 0;
  margin: 0;
  max-width: 900px;
}

.reveal section.quote-highlight blockquote::before {
  content: '\201C';
  font-size: 3em;
  color: var(--color-primary);
  display: block;
  line-height: 0.5;
  margin-bottom: 0.2em;
}

.reveal section.quote-highlight cite {
  display: block;
  margin-top: 1em;
  font-size: 0.5em;
  font-style: normal;
  color: var(--color-primary);
}

/* ============================================
   SLIDE MASTER: image-caption
   ============================================ */
.reveal section.image-caption {
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 40px;
}

.reveal section.image-caption img {
  max-height: 70vh;
  max-width: 90%;
  object-fit: contain;
  border-radius: 8px;
}

.reveal section.image-caption .caption {
  font-size: 0.55em;
  color: rgba(255,255,255,0.5);
  margin-top: 0.8em;
}

/* ============================================
   SLIDE MASTER: comparison
   ============================================ */
.reveal section.comparison h1 {
  text-align: center;
  font-size: 1.5em;
  margin-bottom: 0.8em;
}

.reveal section.comparison .compare-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2em;
  flex: 1;
}

.reveal section.comparison .compare-item {
  background: var(--color-surface);
  border-radius: 12px;
  padding: 1.5em;
  border-top: 3px solid var(--color-physical);
}

.reveal section.comparison .compare-item.alt {
  border-top-color: var(--color-primary);
}

/* ============================================
   SLIDE MASTER: summary
   ============================================ */
.reveal section.summary {
  padding-top: 50px;
}

.reveal section.summary .summary-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.2em;
  flex: 1;
}

.reveal section.summary .summary-item {
  background: var(--color-surface);
  border-radius: 10px;
  padding: 1.2em;
  border-left: 3px solid var(--color-primary);
}

.reveal section.summary .summary-item h3 {
  margin: 0 0 0.3em;
  font-size: 0.9em;
}

.reveal section.summary .summary-item p,
.reveal section.summary .summary-item {
  font-size: 0.7em;
}

/* ============================================
   SLIDE MASTER: recap
   ============================================ */
.reveal section.recap {
  background: linear-gradient(135deg, var(--color-takeaway-grad-start), var(--color-takeaway-grad-end));
}

.reveal section.recap .recap-box {
  background: rgba(255,255,255,0.05);
  border: 1px solid var(--color-takeaway-border);
  border-radius: 12px;
  padding: 1.5em 2em;
}

.reveal section.recap .module-ref {
  font-size: 0.6em;
  font-weight: 600;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.8em;
}

/* ============================================
   SLIDE MASTER: takeaways
   ============================================ */
.reveal section.takeaways {
  background: linear-gradient(135deg, var(--color-takeaway-grad-start), var(--color-takeaway-grad-end));
  border-left: 5px solid var(--color-takeaway-border);
}

.reveal section.takeaways h1 {
  color: var(--color-takeaway-h1);
}

.reveal section.takeaways li::before {
  content: '✓';
  color: var(--color-primary);
  font-weight: 700;
  margin-right: 0.5em;
}

.reveal section.takeaways ul {
  list-style: none;
  padding: 0;
}

.reveal section.takeaways li {
  padding: 0.4em 0;
  font-size: 0.85em;
}

/* ============================================
   SLIDE MASTER: next-steps
   ============================================ */
.reveal section.next-steps {
  background: linear-gradient(135deg, var(--color-nextstep-grad-start), var(--color-nextstep-grad-end));
  border-left: 5px solid var(--color-nextstep-border);
}

.reveal section.next-steps h1 {
  color: var(--color-nextstep-h1);
}

.reveal section.next-steps ul {
  list-style: none;
  padding: 0;
}

.reveal section.next-steps li {
  padding: 0.5em 0;
  font-size: 0.9em;
}

/* ============================================
   SLIDE MASTER: quiz
   ============================================ */
.reveal section.quiz {
  background: linear-gradient(135deg, #2D2340, #1E1830);
  border-left: 5px solid var(--color-virtual);
}

.reveal section.quiz h1 {
  color: var(--color-virtual);
}

.reveal section.quiz .question {
  font-size: 1.1em;
  color: var(--color-text);
  margin: 0.8em 0;
}

.reveal section.quiz .options {
  list-style: none;
  padding: 0;
}

.reveal section.quiz .options li {
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 8px;
  padding: 0.6em 1em;
  margin: 0.4em 0;
  font-size: 0.8em;
  cursor: pointer;
  transition: background 0.2s, border-color 0.2s;
}

.reveal section.quiz .options li:hover {
  background: rgba(124,58,237,0.15);
  border-color: var(--color-virtual);
}

/* ============================================
   SLIDE MASTER: discussion
   ============================================ */
.reveal section.discussion {
  background: linear-gradient(135deg, #35222E, #2A1A24);
  border-left: 5px solid var(--color-virtual);
}

.reveal section.discussion h1 {
  color: var(--color-virtual);
}

.reveal section.discussion blockquote {
  border-left: 3px solid var(--color-virtual);
  padding: 0.5em 1em;
  background: rgba(255,255,255,0.03);
  border-radius: 0 8px 8px 0;
  font-style: italic;
}

.reveal section.discussion .prompts {
  font-size: 0.75em;
  color: var(--color-text-light);
}

/* ============================================
   SLIDE MASTER: end
   ============================================ */
.reveal section.end {
  justify-content: center;
  align-items: center;
  text-align: center;
  background: linear-gradient(135deg, var(--color-primary-dark), var(--color-primary));
}

.reveal section.end h1 {
  color: var(--color-text);
  font-size: 3em;
}

.reveal section.end h2 {
  color: rgba(255,255,255,0.85);
  font-weight: 300;
}

.reveal section.end .next-module {
  margin-top: 2em;
  font-size: 0.6em;
  color: rgba(255,255,255,0.6);
  text-transform: uppercase;
  letter-spacing: 0.1em;
}

.reveal section.end .contact {
  margin-top: 0.5em;
  font-size: 0.55em;
  color: rgba(255,255,255,0.5);
}

/* ============================================
   COMPONENT: callout
   ============================================ */
.reveal .callout {
  background: var(--color-surface);
  border-left: 4px solid var(--color-primary);
  border-radius: 0 8px 8px 0;
  padding: 0.8em 1.2em;
  margin: 0.6em 0;
  font-size: 0.75em;
}

.reveal .callout.info {
  border-left-color: var(--color-data);
}

.reveal .callout.warning {
  border-left-color: var(--color-accent);
}

.reveal .callout.success {
  border-left-color: var(--color-primary);
}

/* ============================================
   COMPONENT: column layouts
   ============================================ */
.reveal .cols-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2em;
  flex: 1;
}

.reveal .cols-3 {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 1.5em;
  flex: 1;
}

/* ============================================
   Reveal.js control overrides
   ============================================ */
.reveal .controls {
  color: var(--color-primary);
}

.reveal .progress {
  color: var(--color-primary);
  height: 3px;
}

.reveal .slide-number {
  color: rgba(255,255,255,0.4);
  font-size: 11px;
  right: 24px;
  bottom: 8px;
}

/* ============================================
   Print / PDF overrides
   ============================================ */
@media print {
  .dtcc-header,
  .dtcc-footer {
    display: none !important;
  }
}
```

**Step 3: Verify file exists**

Run: `ls -la presentations/dtcc-overview/theme/dtcc-dark.css`
Expected: File exists.

**Step 4: Commit**

```bash
git add presentations/dtcc-overview/theme/dtcc-dark.css
git commit -m "feat: add DTCC dark theme for Reveal.js"
```

---

### Task 3: Convert `slides.md` from Marp to Reveal.js Markdown syntax

**Files:**
- Modify: `presentations/dtcc-overview/slides.md`

**Step 1: Convert the slide content**

Remove the Marp frontmatter (lines 1-44) and convert Marp directives to Reveal.js syntax. The title slide and end slide are in `index.html`, so `slides.md` contains slides 2-15 only.

Key conversions:
- `<!-- _class: X -->` → `<!-- .slide: class="X" -->`
- `<!-- _paginate: false -->` → remove (Reveal.js handles this differently)
- `<!-- _header: '' -->` → remove (header managed by JS in index.html)
- `<!-- _footer: '' -->` → remove
- `![alt](path)` → `<img src="assets/path" alt="...">`  (for local images)
- Keep all `<div class="...">` HTML blocks as-is

Replace the entire file with the following content:

```markdown
<!-- .slide: class="objectives" -->

# Talk Outline

- **The Centre** - mission, partners, and vision
- **Research Focus** - key areas of investigation
- **Digital Twin Technology** - core concepts and approach
- **Projects & Impact** - real-world applications in the AEC sector

---

<!-- .slide: class="section-divider" -->

<div class="section-number">01</div>

# The Centre
## Mission and vision for digital twin cities

---

## About DTCC

The Digital Twin Cities Centre (DTCC) is a **national research centre** based at Chalmers University of Technology. Since 2020, we work with municipalities, industry leaders, and international universities to explore how digital twins can make city planning and construction smarter, more sustainable, and more people-focused.

Our projects bring together PhD students, researchers, and practitioners who co-create practical tools for urban planning, construction, and sustainability.

<div class="callout info">

**Funded by** Sweden's Innovation Agency **Vinnova** (Grant No. 2024-03904). **35 partners** from academia, industry, and the public sector.

</div>

---

## Vision & Mission

<div class="cols-2">
<div>

### Vision

Establish **Sweden as a world leader** in digital twin cities by **2030**. Make digital twins the main tool for developing sustainable, intelligent, and liveable cities and regions.

</div>
<div>

### Mission

Unite researchers, municipalities, and industry in developing **open, interoperable, and federated** digital twins — an ecosystem of connected systems rather than monolithic solutions.

</div>
</div>

---

<!-- .slide: class="definition" -->

<div class="term">Digital Twin</div>

<div class="meaning">
A virtual model of a physical object, system, or entire city. It combines data, simulation, and visualization to mirror reality in real time — allowing us to understand the present and explore possible futures with unprecedented detail and accuracy.
</div>

<div class="source">— Digital Twin Cities Centre</div>

---

<!-- .slide: class="quote-highlight" -->

> By turning complex data into clear insights, digital twins enable smarter decisions, more efficient resource use, and healthier, more resilient cities.

<cite>— DTCC</cite>

---

<!-- .slide: class="image-caption" -->

<img src="assets/partners-helix.png" alt="35 Partners from Academia, Industry & Public Sector" style="max-height: 65vh;">

<div class="caption">35 partners from private sector, academia, and public sector — united around the Digital Twin Platform</div>

---

<!-- .slide: class="section-divider" -->

<div class="section-number">02</div>

# Research & Projects
## 10 active projects across the AEC sector

---

## Milestone Projects

<div class="callout info">

**Digital Twin Platform** — An open-source platform (MIT license) for interactive planning, design, exploration, and optimization of urban spaces. Multi-modal data, modelling, simulation, and visualization.

</div>

<div class="callout warning">

**AI 3D City Modeling** — AI-driven methods to automatically create accurate, simulation-ready 3D city models from LiDAR, aerial photos, street-level imagery, and cadastral maps.

</div>

<div class="callout success">

**AI-First Digital Twins** — Redesigning urban digital twins to be AI-ready with semantic data models, autonomous agents, and AI-enhanced simulations combining physics with machine learning.

</div>

---

## More Active Projects

<div class="cols-2">
<div>

### Built Environment

- **Digital Live Building Twin** — Real-time sensors + VR/AR for indoor quality
- **Total BIM** — Model-based production replacing 2D drawings
- **Oversite** — Virtual construction site twins with BIM and AI

</div>
<div>

### Urban & Sustainability

- **Mixed Realities** — AR/VR for urban simulation
- **Urban Trees** — AI for tree planting under climate change
- **Reclaimed & Re-Twinned** — Circular reuse of building materials

</div>
</div>

---

<!-- .slide: class="section-divider" -->

<div class="section-number">03</div>

# Impact & Future
## Where we are headed

---

<!-- .slide: class="summary" -->

# Summary

<div class="summary-grid">
<div class="summary-item">

### Open & Federated
Open-source platform (MIT), interoperable standards, connected ecosystem rather than monolithic solutions.

</div>
<div class="summary-item">

### Multi-Scale
From individual buildings and construction sites to entire city districts and regions.

</div>
<div class="summary-item">

### AI-Enhanced
Agentic AI, graph-based data structures, and physics-ML hybrid simulations for smarter urban models.

</div>
<div class="summary-item">

### 35 Partners
Academia, industry, municipalities, and international universities co-creating since 2020.

</div>
</div>

---

<!-- .slide: class="recap" -->

# Quick Recap

<div class="recap-box">

<div class="module-ref">Core Message</div>

- Digital twins bridge physical and virtual urban environments
- Open-source approach enables broad adoption
- Multi-disciplinary collaboration is essential

</div>

---

<!-- .slide: class="takeaways" -->

# Key Takeaways

- **Vision 2030** — Sweden as a world leader in digital twin cities
- **Open & federated** — interoperable ecosystems, not monolithic platforms
- **10 active projects** spanning AI city modelling, construction, sustainability, and mixed reality
- **35 partners** from private sector, public sector, and international academia co-creating since 2020

---

<!-- .slide: class="next-steps" -->

# Next Steps

- **Explore** - Visit the DTCC open-source platform
- **Connect** - Reach out for research collaboration
- **Learn** - Enroll in the Digital Twin MOOC
- **Contribute** - Join our open-source community
```

**Step 2: Verify slide count**

Count `---` separators: should be 14 (= 15 Markdown slides). Plus title + end in `index.html` = 17 total.

Run: `grep -c "^---$" presentations/dtcc-overview/slides.md`
Expected: `14`

**Step 3: Commit**

```bash
git add presentations/dtcc-overview/slides.md
git commit -m "feat: convert slides.md from Marp to Reveal.js markdown syntax"
```

---

### Task 4: Move assets to `assets/` directory

**Files:**
- Move: `presentations/dtcc-overview/dtcc-logo.png` → `presentations/dtcc-overview/assets/dtcc-logo.png`
- Move: `presentations/dtcc-overview/partners-helix.png` → `presentations/dtcc-overview/assets/partners-helix.png`

**Step 1: Create assets directory and move files**

```bash
mkdir -p presentations/dtcc-overview/assets
mv presentations/dtcc-overview/dtcc-logo.png presentations/dtcc-overview/assets/
mv presentations/dtcc-overview/partners-helix.png presentations/dtcc-overview/assets/
```

**Step 2: Verify**

Run: `ls presentations/dtcc-overview/assets/`
Expected: `dtcc-logo.png  partners-helix.png`

**Step 3: Commit**

```bash
git add presentations/dtcc-overview/assets/
git commit -m "chore: move presentation assets to assets/ directory"
```

---

### Task 5: Create the Three.js particle background effect

**Files:**
- Create: `presentations/dtcc-overview/js/interactive/particles.html`

**Step 1: Create directory**

```bash
mkdir -p presentations/dtcc-overview/js/interactive
```

**Step 2: Create `particles.html`**

Self-contained HTML page with Three.js particle wave animation. This runs as an iframe background behind the title and end slides.

```html
<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
  * { margin: 0; padding: 0; }
  body { overflow: hidden; background: #27252A; }
  canvas { display: block; }
</style>
</head>
<body>
<script src="https://cdn.jsdelivr.net/npm/three@0.160/build/three.min.js"></script>
<script>
(() => {
  // --- Config ---
  const PARTICLE_COUNT = 8000;
  const SPREAD_X = 28;
  const SPREAD_Z = 28;
  const WAVE_SPEED = 0.4;
  const WAVE_HEIGHT = 1.2;
  const WAVE_FREQ = 0.3;
  const BASE_Y = -2;
  const COLORS = {
    primary:   new THREE.Color('#78C8BE'),
    secondary: new THREE.Color('#FADA36'),
    accent:    new THREE.Color('#EF5FA7'),
    data:      new THREE.Color('#00A2FF'),
  };
  const colorKeys = Object.values(COLORS);

  // --- Setup ---
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x27252A, 0.04);

  const camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 6, 14);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setClearColor(0x27252A);
  document.body.appendChild(renderer.domElement);

  // --- Particles ---
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(PARTICLE_COUNT * 3);
  const colors = new Float32Array(PARTICLE_COUNT * 3);
  const sizes = new Float32Array(PARTICLE_COUNT);

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const x = (Math.random() - 0.5) * SPREAD_X;
    const z = (Math.random() - 0.5) * SPREAD_Z;
    positions[i * 3]     = x;
    positions[i * 3 + 1] = BASE_Y;
    positions[i * 3 + 2] = z;

    const c = colorKeys[Math.floor(Math.random() * colorKeys.length)];
    colors[i * 3]     = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;

    sizes[i] = 1.5 + Math.random() * 2.5;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color',    new THREE.BufferAttribute(colors, 3));
  geometry.setAttribute('size',     new THREE.BufferAttribute(sizes, 1));

  // Custom shader for soft round particles
  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
    },
    vertexShader: `
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (200.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      void main() {
        float d = length(gl_PointCoord - vec2(0.5));
        if (d > 0.5) discard;
        float alpha = smoothstep(0.5, 0.1, d) * 0.7;
        gl_FragColor = vec4(vColor, alpha);
      }
    `,
    vertexColors: true,
    transparent: true,
    depthWrite: false,
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  // --- Subtle connecting lines (nearest neighbors) ---
  const lineGeo = new THREE.BufferGeometry();
  const MAX_LINES = 2000;
  const linePositions = new Float32Array(MAX_LINES * 6);
  const lineColors = new Float32Array(MAX_LINES * 6);
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
  const lineMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

  // --- Mouse interaction ---
  const mouse = { x: 0, y: 0, active: false };
  window.addEventListener('mousemove', e => {
    mouse.x = (e.clientX / innerWidth) * 2 - 1;
    mouse.y = -(e.clientY / innerHeight) * 2 + 1;
    mouse.active = true;
  });

  // --- Animation loop ---
  let time = 0;
  function animate() {
    requestAnimationFrame(animate);
    time += 0.016;

    const pos = geometry.attributes.position.array;

    // Wave animation
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const x = pos[i * 3];
      const z = pos[i * 3 + 2];
      const dist = Math.sqrt(x * x + z * z);
      pos[i * 3 + 1] = BASE_Y +
        Math.sin(dist * WAVE_FREQ - time * WAVE_SPEED) * WAVE_HEIGHT *
        (1 - dist / (SPREAD_X * 0.7));
    }
    geometry.attributes.position.needsUpdate = true;

    // Update connecting lines
    let lineIdx = 0;
    const threshold = 1.8;
    const lp = lineGeo.attributes.position.array;
    const lc = lineGeo.attributes.color.array;

    for (let i = 0; i < PARTICLE_COUNT && lineIdx < MAX_LINES; i += 4) {
      for (let j = i + 4; j < PARTICLE_COUNT && lineIdx < MAX_LINES; j += 4) {
        const dx = pos[i*3] - pos[j*3];
        const dy = pos[i*3+1] - pos[j*3+1];
        const dz = pos[i*3+2] - pos[j*3+2];
        const d = dx*dx + dy*dy + dz*dz;
        if (d < threshold * threshold) {
          const k = lineIdx * 6;
          lp[k]   = pos[i*3]; lp[k+1] = pos[i*3+1]; lp[k+2] = pos[i*3+2];
          lp[k+3] = pos[j*3]; lp[k+4] = pos[j*3+1]; lp[k+5] = pos[j*3+2];
          lc[k] = colors[i*3]; lc[k+1] = colors[i*3+1]; lc[k+2] = colors[i*3+2];
          lc[k+3] = colors[j*3]; lc[k+4] = colors[j*3+1]; lc[k+5] = colors[j*3+2];
          lineIdx++;
        }
      }
    }
    lineGeo.setDrawRange(0, lineIdx * 2);
    lineGeo.attributes.position.needsUpdate = true;
    lineGeo.attributes.color.needsUpdate = true;

    // Gentle camera sway
    if (mouse.active) {
      camera.position.x += (mouse.x * 2 - camera.position.x) * 0.02;
      camera.position.y += (6 + mouse.y * 1.5 - camera.position.y) * 0.02;
    }
    camera.lookAt(0, 0, 0);

    material.uniforms.uTime.value = time;
    renderer.render(scene, camera);
  }

  animate();

  // --- Resize ---
  window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
  });
})();
</script>
</body>
</html>
```

**Step 3: Verify file exists**

Run: `ls -la presentations/dtcc-overview/js/interactive/particles.html`
Expected: File exists.

**Step 4: Commit**

```bash
git add presentations/dtcc-overview/js/interactive/particles.html
git commit -m "feat: add Three.js particle wave background for title slide"
```

---

### Task 6: Test the full presentation

**Step 1: Start a local server**

```bash
python3 -m http.server 8080 -d presentations/dtcc-overview
```

**Step 2: Open in browser**

Open `http://localhost:8080/` in a browser.

**Step 3: Verify checklist**

- [ ] Title slide loads with Three.js particle wave background
- [ ] Particles animate (wave motion, colored dots, connecting lines)
- [ ] Mouse interaction moves camera slightly
- [ ] DTCC header (logo + text) appears on slides 2-15 (not on title/end)
- [ ] Footer "© 2026 DTCC" appears on slides 2-15
- [ ] Arrow key navigation works
- [ ] All 14 slide master styles render correctly:
  - [ ] Objectives: numbered list with circular badges
  - [ ] Section dividers: left accent bar, large number
  - [ ] Default slides: callouts, two-column layouts
  - [ ] Definition: centered term + meaning
  - [ ] Quote highlight: large italic quote
  - [ ] Image caption: partners helix image loads
  - [ ] Summary: 2×2 grid
  - [ ] Recap: green gradient background
  - [ ] Takeaways: checkmark list
  - [ ] Next steps: gold gradient
- [ ] End slide shows particle background
- [ ] Montserrat font loads
- [ ] Dark theme colors correct (#27252A background, #78C8BE primary, #FADA36 accent)
- [ ] `s` key opens speaker notes view
- [ ] `o` key opens overview/grid mode
- [ ] `f` key toggles fullscreen

**Step 4: Fix any CSS issues found during testing**

Adjust `theme/dtcc-dark.css` as needed. Common issues:
- Padding/margins differ from Marp's auto-sizing
- Font sizes may need tweaking for 1280×720 viewport
- Slide overflow (content exceeding slide bounds)

**Step 5: Commit fixes**

```bash
git add -A presentations/dtcc-overview/
git commit -m "fix: adjust Reveal.js theme CSS after visual testing"
```

---

### Task 7: Clean up old Marp build artifacts

**Step 1: Remove old Marp dist output**

```bash
rm -f dist/presentations/dtcc-overview.html
rm -f dist/presentations/dtcc-logo.png
rm -f dist/presentations/partners-helix.png
```

**Step 2: Remove unused logos directory**

```bash
rm -rf presentations/dtcc-overview/logos/
```

**Step 3: Verify the old Marp version is backed up**

Run: `ls presentations/dtcc-overview/versions/v1-web-theme/`
Expected: Contains the original Marp `slides.md` and theme JSON.

**Step 4: Commit**

```bash
git add -A
git commit -m "chore: clean up old Marp artifacts, keep v1 backup"
```
