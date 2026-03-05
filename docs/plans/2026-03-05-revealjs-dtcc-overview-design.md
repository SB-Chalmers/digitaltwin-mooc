# Reveal.js DTCC Overview Presentation — Design Document

**Date:** 2026-03-05
**Status:** Approved

## Goal

Convert the standalone DTCC overview presentation from Marp to Reveal.js to enable rich interactivity (Three.js, WebGL effects) while keeping Markdown authoring for content slides. MOOC modules remain on Marp — this is scoped to `presentations/dtcc-overview/` only.

## Architecture

### Directory Structure

```
presentations/dtcc-overview/
├── index.html              ← Reveal.js loader
├── slides.md               ← Content in Markdown (authoring file)
├── theme/
│   └── dtcc-dark.css       ← Custom Reveal.js theme (ported from Marp)
├── js/
│   └── interactive/
│       └── particles.html  ← Three.js particle effect for title slide
├── assets/
│   ├── dtcc-logo.png
│   └── partners-helix.png
└── versions/
    └── v1-web-theme/       ← Existing Marp backup
```

### How It Works

- `index.html` loads Reveal.js from CDN, registers Markdown + Highlight + Notes plugins, and references `slides.md`
- `slides.md` uses Reveal.js Markdown syntax: `---` for horizontal slides, `--` for vertical slides
- Slide-specific attributes set via `<!-- .slide: class="section-divider" data-background="..." -->`
- Interactive slides use `data-background-iframe` declared inline in Markdown — one file, no splitting

### No Impact on MOOC

`modules/`, `build-slides.sh`, `switch_theme.py`, `.marprc.yml`, and all Marp tooling remain untouched.

## Theme & Slide Masters

### Theme CSS

Port existing Marp CSS variables to Reveal.js format on `.reveal` root:

```css
.reveal {
  --color-primary: #78C8BE;
  --color-secondary: #FADA36;
  --color-accent: #FADA36;
  --color-background: #27252A;
  --color-surface: #35333A;
  --color-text: #FFFFFF;
  --color-text-light: #D5D5D5;
  /* ... all tokens from dtcc-web.json */
}
```

### Slide Masters (14 classes)

Ported 1:1 from Marp CSS. In Markdown, applied via:
```markdown
<!-- .slide: class="section-divider" -->
```

Masters: `title-module`, `objectives`, `section-divider`, `recap`, `takeaways`, `summary`, `next-steps`, `quiz`, `discussion`, `definition`, `image-caption`, `comparison`, `quote-highlight`, `end`

### Components

`.callout`, `.cols-2`, `.compare-grid`, `.summary-grid`, `.recap-box` — all port directly as CSS classes on `<div>` elements within Markdown.

### Header/Footer

Persistent HTML overlay in `index.html` outside `.slides` container. Logo + brand text top-left, footer bottom-left. Cleaner than Marp's `position: absolute` header hack.

### Animations

- Existing CSS animations (fade-in-up, stagger, etc.) carry over
- Reveal.js adds native fragment animations (`class="fragment"`)
- Slide transitions via `data-transition="zoom|fade|slide|convex"`

## Interactivity

### Approach

Interactive backgrounds declared inline in Markdown using `data-background-iframe`:

```markdown
<!-- .slide: data-background-iframe="js/interactive/particles.html" data-background-interactive -->
# Digital Twin Cities Centre
```

The JS effect runs as a full-slide background; Markdown content overlays it.

### Initial Interactive Effects

1. **Title slide** — 3D particle/wave effect (Three.js, inspired by CodePen soju22/pen/qEbdVjK)
2. Other slides remain static — can add more interactivity later

### Interactive Effect Architecture

Each effect is a self-contained HTML file in `js/interactive/` with its own `<canvas>`, `<script>`, and styles. Loaded via iframe so they're isolated and don't interfere with Reveal.js.

## Content Migration

Convert `slides.md` from Marp syntax to Reveal.js Markdown syntax:

- Remove Marp frontmatter (`marp: true`, `theme: digitaltwin`, inline `style:` block)
- Replace `<!-- _class: X -->` with `<!-- .slide: class="X" -->`
- Replace `<!-- _paginate: false -->` with Reveal.js equivalents
- Keep all HTML components (`<div class="callout">`, etc.) as-is
- Add `Notes:` sections for speaker notes (replacing Marp `<!-- notes -->`)

## Build & Preview

No build step needed — Reveal.js runs directly in the browser:

```bash
# Option 1: Simple HTTP server
python3 -m http.server 8080 -d presentations/dtcc-overview

# Option 2: Reveal.js has a built-in Node server (optional)
```

Open `http://localhost:8080/` and the presentation loads.

## Decisions

- **CDN for Reveal.js** — no npm install needed, keeps it lightweight
- **Single slides.md** — no splitting into parts, interactive backgrounds declared inline
- **Self-contained interactive effects** — each in its own HTML file, loaded via iframe
- **No switch_theme.py integration** — this is a standalone presentation with its own CSS
