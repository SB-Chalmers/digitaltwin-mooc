# Marp Slide System Guide

Quick reference for creating slides in the Digital Twin MOOC.

## Quick Start

All shared settings (`--html`, `--theme-set`, `--allow-local-files`) live in `.marprc.yml` at the repo root, so every `marp` invocation picks them up automatically.

```bash
# Create new module slides
./resources/templates/marp/new-module.sh 04 "Advanced Analytics"

# Build one module
./build-slides.sh html 04

# Build all modules
./build-slides.sh            # HTML (default)
./build-slides.sh pdf        # PDF
./build-slides.sh both       # HTML + PDF

# Preview with live reload (no extra flags needed)
marp -w modules/module-04/slides/slides.md -o dist/slides/module-04-slides.html

# Direct build (also no flags needed)
marp modules/module-04/slides/slides.md -o dist/slides/module-04-slides.html
```

---

## Slide Masters

### Title Slide (Intro)
```markdown
<!-- _class: title-module -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="module-number">Module 04</div>

# Module Title

## Subtitle or Guiding Question

<div class="course-info">Digital Twin MOOC | Instructor</div>
```

### Objectives
```markdown
<!-- _class: objectives -->

# Learning Objectives

- **Verb + outcome** - explanation
- **Verb + outcome** - explanation
```

### Section Divider
```markdown
<!-- _class: section-divider sec-1 -->

<div class="section-number">01</div>

# Section Title
## Brief description
```

---

### Definition
```markdown
<!-- _class: definition -->

<div class="term">Term</div>
<div class="meaning">Definition text here.</div>
<div class="source">- Citation</div>
```

### Takeaways
```markdown
<!-- _class: takeaways -->

# Key Takeaways

- **Point** - explanation
- **Point** - explanation
```

### Next Steps
```markdown
<!-- _class: next-steps -->

# Next Steps

- **Readings** - description
- **Quiz** - description
- **Next Module** - Module XX: Title
```

### End Slide (Outro)
```markdown
<!-- _class: end -->
<!-- _paginate: false -->

# Thank You

## Questions?

<div class="next-module">Next: Module XX - Title</div>
<div class="contact">Digital Twin Cities Centre | Chalmers</div>
```

---

## Components

### Callouts
```markdown
<div class="callout">Default callout</div>
<div class="callout info">Technical detail</div>
<div class="callout warning">Important caveat</div>
<div class="callout success">Best practice</div>
```

### Layout Utilities

Use these classes instead of inline `style=` attributes:

| Class | Layout | Use case |
|-------|--------|----------|
| `cols-2` | 1fr 1fr | Two equal columns |
| `cols-3` | 1fr 1fr 1fr | Three equal columns |
| `cols-2-1` | 2fr 1fr | Content + icon/sidebar |
| `cols-1-2` | 1fr 2fr | Icon/sidebar + content |
| `cols-2x2` | 2×2 grid, 0.9em | Card grids |
| `icon-lg` | 5em centered | Large emoji / icon |

```markdown
<div class="cols-2">
<div>

### Left
Content here

</div>
<div>

### Right
Content here

</div>
</div>
```

```markdown
<div class="cols-2x2">
<div class="callout">Box 1</div>
<div class="callout">Box 2</div>
<div class="callout">Box 3</div>
<div class="callout">Box 4</div>
</div>
```

```markdown
<div class="cols-2-1">
<div>

Bullet content here

</div>
<div class="icon-lg">

🏗️

</div>
</div>
```

### Image with Caption
```markdown
<div class="illustration">

![Description](path/to/image.svg)

</div>

<p class="caption">Figure 1: Caption text</p>
```

### Animated Illustration (HTML only)
```markdown
<div class="illustration">
<iframe src="../../resources/media/illustrations/name/index.html" 
        width="100%" height="380"></iframe>
</div>
```

### Source Citation
```markdown
<p class="source">Author et al., Year</p>
```

### Highlight Box
```markdown
<div class="highlight-box">
Key statistic or important number
</div>
```

### Quote
```markdown
<div class="quote">
"Quote text here."
<cite>- Author Name</cite>
</div>
```

---

## Icons & Illustrations

### Inline Icons (Material Symbols)

Use `<span class="icon">name</span>` with any [Material Symbols](https://fonts.google.com/icons?icon.set=Material+Symbols) name:

```markdown
### <span class="icon">sync</span> Repetitive Tasks
### <span class="icon">inventory_2</span> Siloed Data
```

Common icon names: `sync`, `inventory_2`, `help`, `construction`, `computer`,
`rocket_launch`, `menu_book`, `forum`, `quiz`, `arrow_forward`, `sensors`,
`analytics`, `cloud`, `hub`, `architecture`.

### Large Illustrations (SVG)

For hero visuals, use SVG files from `resources/media/icons/`:

```markdown
<div class="cols-2-1">
<div>

Bullet content ...

</div>
<div>
<img src="../../resources/media/icons/physical-entity.svg" alt="..." />
</div>
</div>
```

Available: `physical-entity.svg`, `virtual-replica.svg`, `origins-rocket.svg`.
Create new SVGs using the brand colour palette.

---

## Visual Design Tips

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Primary | `#1d4ed8` | Headers, accents |
| Primary Dark | `#1e40af` | Gradients |
| Secondary | `#059669` | Success, checkmarks |
| Accent | `#f59e0b` | Warnings |
| Physical | `#dc2626` | Physical entity |
| Virtual | `#7c3aed` | Virtual/digital |
| Data | `#0891b2` | Data flow, info |

### Typography
- **Headlines:** Bold, sentence case
- **Body:** Regular weight, high contrast
- **Code:** Fira Code or monospace

### Layout Guidelines
- **Max 6 bullets** per slide
- **One concept** per slide
- **Large visuals** - 60%+ of slide area when possible
- **Consistent margins** - use grid layouts

### Image Best Practices
- Use **SVG** for diagrams (scales perfectly)
- Place images in `resources/media/illustrations/`
- Create `preview.svg` for PDF fallback
- Create `index.html` for animated version

---

## File Structure

```
.marprc.yml                        ← Shared CLI config (theme, html, etc.)
build-slides.sh                    ← Build all/one module(s)

modules/module-XX/
└── slides/
    └── slides.md                  ← Your slides (just content - no CSS)

resources/
├── templates/marp/
│   ├── theme.css              ← Single-source CSS theme (@theme digitaltwin)
│   ├── slide-template.md      ← Scaffold for new modules
│   ├── demo-slides.md         ← Feature showcase
│   ├── new-module.sh          ← Scaffolding script
│   ├── partials.md            ← Copy-paste snippets
│   └── GUIDE.md               ← This file
└── media/illustrations/
    └── illustration-name/
        ├── index.html         ← Animated version
        └── preview.svg        ← Static fallback
```

---

## Troubleshooting

### Animations not working
- `.marprc.yml` enables `html: true` automatically
- Serve via HTTP for iframes (`python3 -m http.server`)
- Check browser console for errors

### Images not loading
- Use relative paths from output location: `../../resources/...`
- `.marprc.yml` enables `allowLocalFiles` for PDF builds

### CSS not applying
- Ensure frontmatter has `theme: digitaltwin`
- The theme is loaded via `.marprc.yml` → `themeSet` (no inline CSS needed)
- For standalone builds outside the repo, pass `--theme-set resources/templates/marp/theme.css`

### Iframes blank
- Must serve via HTTP, not `file://`
- Check iframe `src` path is correct
