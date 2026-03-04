# STYLE_GUIDE.md - Precision Digital Twin (PDT) Illustration System

> **Visual Constitution** - This guide is both a manual for human contributors and an
> instruction set for any AI agent used to scale production. By moving from literal
> emojis to schematic abstractions, we shift the student's mindset from "watching a
> video" to "operating a dashboard."

---

## 1. Visual Philosophy: "Schematic Industrial"

The PDT aesthetic mirrors professional **AEC (Architecture, Engineering, Construction)**
and **BIM (Building Information Modeling)** tooling. We value the **Line** over the **Object**.

| Principle | Rationale |
|---|---|
| **No Emojis** | Emojis are culturally loaded and informal. Replace them with inline SVG or CSS-drawn symbols using the schematic metaphors defined in §5. |
| **Vector Transparency** | Prioritise outlines (strokes) over solid fills to reinforce that Digital Twins are "transparent" data structures. |
| **Blueprint Feel** | Backgrounds use `#f8fafc` (Tailwind `slate-50`) to reduce eye strain and evoke engineering drafts. |
| **Self-Contained** | Each illustration is a single `index.html` file - all CSS is inlined in a `<style>` block. No external stylesheets, no build step. |

---

## 2. The Semantic Palette

Colors are **functional metadata**, not decoration. Choose based on the **nature of the
data**, never on aesthetic preference alone.

### 2.1 Core Tokens

| Token | CSS Variable | Hex | Semantic Meaning |
|---|---|---|---|
| **Physical Entity** | `--color-physical` | `#dc2626` | Hardware, assets, safety-critical items. |
| **Virtual Entity** | `--color-virtual` | `#7c3aed` | Digital models, algorithms, logic layers. |
| **High Frequency / Real-time** | `--color-sensor` or `--color-sync` | `#059669` | Real-time sync, high-resolution data, healthy status. |
| **Standard Data / Connectivity** | `--color-data` | `#0891b2` | Metadata, 15-min intervals, connectivity, information mechanism. |
| **Low Frequency / Alert** | `--color-command` or `--color-async` | `#f59e0b` | High latency (async), daily reports, commands, alerts. |
| **Insight / Value** | `--color-insight` or `--color-primary` | `#1d4ed8` | Results, conclusions, optimisation, "the loop." |
| **Structure** | `--color-text` | `#1e293b` | Borders, axis lines, primary labels, stationary nodes. |

### 2.2 Derived Tints (Backgrounds)

Card and node backgrounds use the corresponding core colour at very low opacity via a
`linear-gradient(135deg, ...)` pattern:

| Domain | Light Start | Light End | Example |
|---|---|---|---|
| Physical | `#fef2f2` | `#fee2e2` | Card bg on physical entity cards. |
| Virtual | `#f5f3ff` | `#ede9fe` | Card bg on virtual entity cards. |
| Data | `#ecfeff` | `#cffafe` | Information mechanism panels. |
| High Frequency | `#ecfdf5` | `#d1fae5` | Sensor / real-time indicators. |
| Low Frequency | `#fffbeb` | `#fef3c7` | Async / alert indicators. |
| Insight | `#dbeafe` | `#bfdbfe` | Insight / value nodes. |

### 2.3 Text Colors

All text colors must use CSS variables for theme compatibility. **Never hardcode hex values** for text — use the appropriate semantic variable instead.

| Variable | Default Hex | Use Case |
|---|---|---|
| `--color-text` | `#1e293b` | Primary headings, main labels, axis titles. |
| `--color-text-body` | `#475569` | Body copy, paragraph text. |
| `--color-text-secondary` | `#64748b` | Secondary labels, captions. |
| `--color-text-muted` | `#94a3b8` | Subdued text, descriptions, edge labels. |
| `--color-text-inverse` | `#f8fafc` | Light text on colored backgrounds (e.g., badge titles). |

**Example usage:**

```css
/* ✓ Correct - uses CSS variable */
.card-desc { color: var(--color-text-muted); }
.badge-title { color: var(--color-text-inverse); }

/* ✗ Wrong - hardcoded hex breaks theme switching */
.card-desc { color: #94a3b8; }
```

**For SVG text elements**, use `style="fill: var(--color-text-muted)"` instead of `fill="#94a3b8"`:

```html
<!-- ✓ Correct -->
<text style="fill: var(--color-text-muted)">Label</text>

<!-- ✗ Wrong -->
<text fill="#94a3b8">Label</text>
```

### 2.4 Neutrals (Background/Surface)

| Variable | Default Hex | Use |
|---|---|---|
| `--color-bg` | `#f8fafc` | Page background |
| `--color-card` | `#ffffff` | Card background |
| `--color-surface` | `#e2e8f0` | Track / rail bg, subtle borders |
| `--color-chart-fill` | `#f1f5f9` | Subtle chart fill |

---

## 3. Typography

### 3.1 Font Stack

```css
--font: system-ui, -apple-system, "Segoe UI", sans-serif;
```

System fonts load instantly and match the "tool" aesthetic. Never import web fonts
inside illustrations (the `course-roadmap` illustration is a legacy exception - Material
Symbols Outlined is used there because it acts as an icon font for navigation glyphs).

### 3.2 Scale

| Role | Size | Weight | Usage |
|---|---|---|---|
| Card title | `14–15px` | `700` | Section/component headings. |
| Badge / tag | `10–11px` | `700` | Colour-coded labels (`SYNC`, `ASYNC`, `L1`, etc.). |
| Body / list items | `11–12px` | `400` | Descriptive text inside cards. |
| Legend / axis | `10px` | `600` | Chart annotations, axis labels. |
| Micro-labels | `8.5–9px` | `600` | Edge labels on SVG diagrams. |

---

## 4. Geometry & Construction Rules

Every illustration must look like it was drawn by the same pen.

### 4.1 Strokes

| Property | Value | Notes |
|---|---|---|
| **Stroke weight** | `2px` | Constant. No variable widths. |
| **Stroke caps** | `stroke-linecap: round` | - |
| **Stroke joins** | `stroke-linejoin: round` | - |
| **Dashed edges** | `stroke-dasharray: 6 4` | Federation / optional links. |

> **Border exception:** Card and node borders currently use `2px solid`. Some older
> illustrations use `3px solid` on endpoint circles - new work must use `2px`.

### 4.2 Corner Radii

| Element | Radius | Rationale |
|---|---|---|
| Outer cards / panels | `14px` | Modern, approachable UI container. |
| Inner chips / badges | `10–12px` | Pill shape for tags and labels. |
| Node circles | `50%` | Full circle for graph nodes and endpoints. |
| Mini charts / insets | `6–8px` | Subtle rounding inside cards. |
| Inline icon shapes | `2px` | "Machined" precision for schematic elements. |

### 4.3 Shadows

All cards and floating nodes share one shadow token:

```css
box-shadow: 0 3px 16px rgba(0, 0, 0, 0.08);
```

Hovered nodes may intensify to `0 4px 18px rgba(0, 0, 0, 0.16)`.

### 4.4 Sizing & Viewbox

| Guideline | Value |
|---|---|
| Max container width | `780–960px` (varies by content density). |
| SVG icon grid | `24×24` or `48×48` centred. |
| Consistent visual weight | All icons/nodes should occupy the same optical area when placed side-by-side. |

---

## 5. Iconography: The Translation Layer

Replace literal objects with **schematic metaphors**. Inline SVG is the preferred
format - it integrates cleanly with the CSS animation system and avoids emoji
rendering inconsistencies.

> **The Rule of Three:** Every icon should be composed of no more than three primary
> geometric paths.

### 5.1 Material Icons (Recommended)

All illustrations now use **Google Material Icons (Rounded)** for consistent iconography. The font is self-hosted at `../fonts/MaterialIconsRound.woff2` for offline use.

#### Setup

Add this CSS block after your `:root` variables:

```css
/* ── Material Icons (self-hosted) ── */
@font-face {
  font-family: 'Material Icons Round';
  font-style: normal;
  font-weight: 400;
  font-display: block;
  src: url('../fonts/MaterialIconsRound.woff2') format('woff2');
}

.material-icon {
  font-family: 'Material Icons Round';
  font-weight: normal;
  font-style: normal;
  font-size: 22px;
  line-height: 1;
  letter-spacing: normal;
  text-transform: none;
  display: inline-block;
  white-space: nowrap;
  direction: ltr;
  -webkit-font-feature-settings: 'liga';
  font-feature-settings: 'liga';
  -webkit-font-smoothing: antialiased;
  color: currentColor;
}
```

#### Usage

```html
<span class="material-icon">sensors</span>
<span class="material-icon">analytics</span>
```

### 5.2 Icon Reference Table

| Concept | Material Icon | Notes |
|---|---|---|
| **Building / Physical** | `domain` or `apartment` | Physical asset representation |
| **Virtual / Digital** | `computer` or `dashboard` | Digital twin representation |
| **Temperature** | `thermostat` | Temperature sensing |
| **Occupancy** | `person` or `groups` | Occupancy detection |
| **Energy / Power** | `bolt` | Power / electricity |
| **HVAC / Flow** | `air` or `ac_unit` | Heating/cooling systems |
| **Sensor** | `sensors` | Data collection / monitoring |
| **Analytics / Insight** | `analytics` | Insights and analysis |
| **Clock / Time** | `schedule` | Temporal data |
| **Network / Graph** | `hub` | Connections / relationships |
| **Data Flow** | `sync_alt` | Bidirectional data flow |
| **Create / Build** | `edit` or `construction` | Creation phase |
| **Operation** | `trending_up` or `bar_chart` | Operational phase |
| **Update / Refresh** | `autorenew` or `sync` | Evolution / updates |
| **Archive** | `archive` or `inventory_2` | Retirement / storage |
| **Safety / Verified** | `verified_user` | Safety / security |
| **Savings** | `savings` | Cost savings |
| **Weather** | `wb_sunny` | Weather data |
| **Water** | `water_drop` | Water systems |
| **Transport** | `directions_bus` | Transit/transport |

Full icon reference: https://fonts.google.com/icons?selected=Material+Icons+Round

### 5.3 Migration Note (Deprecated)

~~Several existing illustrations still use Unicode emoji (🏢, 🌡️, ⚡, 💡, 🔹, 🔸).~~

All illustrations have been migrated to Material Icons. **Do not use emoji or custom inline SVGs for icons.** New illustrations **must** use Material Icons.

---

## 6. Layout Patterns

The illustration library uses a small vocabulary of reusable layout patterns.

### 6.1 Catalogue

| Pattern | Structure | Used In |
|---|---|---|
| **Dual-Panel + Bridge** | Two cards (Physical / Virtual) flanking a central arrow or connection bar, with an optional bottom mechanism strip. | `dt-concept-overview`, `gps-analogy` |
| **Flow Channel** | Two endpoints connected by one or two horizontal tracks with animated packets. | `dt-data-flow` |
| **Stacked Tracks** | Vertically stacked timeline rows inside cards, each with its own animation. | `sync-vs-async` |
| **Card Grid** | `n`-column CSS grid of equally weighted cards. | `temporal-resolution`, `dt-scale-levels` |
| **Node Graph** | Absolutely-positioned nodes with an SVG `<svg>` overlay for edges. | `knowledge-graph`, `connected-data`, `dt-federation` |
| **Band Chart** | CSS grid columns representing levels/bands on a chart with axes. | `dt-maturity-levels` |
| **Bar Chart** | Vertical bars growing upward from a shared baseline. | `course-roadmap` |

### 6.2 Container Boilerplate

Every illustration starts from this skeleton:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Illustration Title</title>
  <style>
    /* ============================================
       Illustration: Illustration Title
       
       Brief description of what this shows.
       ============================================ */

    :root {
      /* ── Import only the tokens you need ── */
      --color-physical: #dc2626;
      --color-virtual:  #7c3aed;
      --color-data:     #0891b2;
      --color-sensor:   #059669;
      --color-command:  #f59e0b;
      --color-insight:  #1d4ed8;
      --color-text:     #1e293b;
      --color-bg:       #f8fafc;
      --font: system-ui, -apple-system, "Segoe UI", sans-serif;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: var(--font);
      background: var(--color-bg);
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 16px;
    }

    .container {
      width: 100%;
      max-width: 780px;        /* Adjust per illustration */
      /* Layout-specific rules below */
    }

    /* ── Elements ──────────────────────────── */
    /* ... */

    /* ── Animations ────────────────────────── */
    /* ... */
  </style>
</head>
<body>
  <div class="container">
    <!-- Content -->
  </div>
</body>
</html>
```

### 6.3 CSS Comment Blocks

Use section separators to keep long `<style>` blocks scannable:

```css
/* ============================================
   Section Name
   ============================================ */
```

---

## 7. Animation Syntax

Motion represents the "Digital" part of the Digital Twin - the flow of time,
electricity, and data.

### 7.1 Entrance Animations

Every element should "assemble" itself when the page loads. Four entrance types:

| Animation | Keyframes | Duration | Easing |
|---|---|---|---|
| `fadeInUp` | `opacity 0→1`, `translateY(14px→0)` | `0.5s` | `ease-out` |
| `fadeInLeft` | `opacity 0→1`, `translateX(-20px→0)` | `0.6s` | `ease-out` |
| `fadeInRight` | `opacity 0→1`, `translateX(20px→0)` | `0.6s` | `ease-out` |
| `popIn` | `opacity 0→1`, `scale(0.5→1)` | `0.4s` | `cubic-bezier(0.34, 1.56, 0.64, 1)` |

**Stagger rule:** Apply `0.1–0.15s` incremental `animation-delay` per sibling element
to create a "drawing" sequence.

```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes popIn {
  from { opacity: 0; transform: scale(0.5); }
  to   { opacity: 1; transform: scale(1); }
}
```

### 7.2 Edge Drawing (SVG)

SVG edges "draw" themselves using the `stroke-dasharray` / `stroke-dashoffset`
technique:

```css
.edge {
  fill: none;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-dasharray: 200;
  stroke-dashoffset: 200;
  animation: drawEdge 0.6s ease-out forwards;
}

@keyframes drawEdge {
  to { stroke-dashoffset: 0; }
}
```

### 7.3 Data Packet / Pulse Motion

Data "packets" (small circles) move along paths to show bidirectional communication.

| Flow Type | Duration | Colour Token |
|---|---|---|
| Real-time (sync) | `2.0–3.0s` | `--color-sensor` (`#059669`) |
| Latency (async) | `5.0s` | `--color-command` (`#f59e0b`) |

For SVG-based flows, use `<animateMotion>` on an invisible guide `<path>` (`stroke: none`).
For CSS-based flows, use `@keyframes` with `left` or `transform: translateX()` on
absolutely-positioned dot elements.

### 7.4 Ambient Loops

Persistent subtle animations convey "live" status:

```css
/* Pulsing glow on insight nodes */
@keyframes insightPulse {
  0%, 100% { box-shadow: 0 6px 24px rgba(29, 78, 216, 0.3); }
  50%      { box-shadow: 0 6px 36px rgba(29, 78, 216, 0.5); }
}
/* Duration: 2s, ease-in-out, infinite */
```

---

## 8. Interactivity

### 8.1 Hover States

Nodes and cards support hover feedback:

```css
.node {
  cursor: default;
  transition: transform 0.2s, box-shadow 0.2s;
}
.node:hover {
  transform: scale(1.08);
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.16);
  z-index: 10;
}
```

### 8.2 No JavaScript Unless Required

Prefer pure CSS animation. Reserve JavaScript for:
- Complex `<animateMotion>` sequencing
- Randomised bar heights (e.g., `temporal-resolution`)
- Scroll-triggered entrances (not currently used)

---

## 9. Registry Integration

Every illustration must be registered in [`registry.json`](./registry.json) before
being referenced from slides or scripts. Required fields:

```jsonc
{
  "id": "kebab-case-id",        // Matches the folder name
  "title": "Human-Readable Title",
  "description": "One-line purpose statement.",
  "path": "kebab-case-id/",
  "modules": ["01"],             // Which modules reference this
  "tags": ["concept", "core"],   // From the shared tag vocabulary
  "author": "TBD",
  "animated": true,
  "parameters": { },             // Illustration-specific config
  "dimensions": {
    "width": 780,
    "height": 400,
    "aspectRatio": "78:40"
  },
  "created": "YYYY-MM-DD",
  "updated": "YYYY-MM-DD"
}
```

See [`registry.schema.json`](./registry.schema.json) for the full JSON Schema
validation rules.

---

## 10. Central Palette Management

All illustration colours are governed by a single canonical file:

```
resources/media/illustrations/palette.json
```

### 10.1 Rebranding Workflow

1. **Edit** `palette.json` — change any hex value under `colors` or `derived`.
2. **Preview** the impact:
   ```bash
   python tools/sync_illustration_palette.py --dry-run
   ```
3. **Apply** changes to all 24 illustration files:
   ```bash
   python tools/sync_illustration_palette.py --sync
   ```
4. **Audit** palette consistency at any time:
   ```bash
   python tools/sync_illustration_palette.py          # default = audit
   python tools/sync_illustration_palette.py --check   # CI: exit 1 on drift
   ```

The script tracks state via `.palette-applied.json` (gitignored). It performs
hex-level find-and-replace across entire files, so it handles `:root` variables,
custom aliases, and inline SVG attributes alike.

### 10.2 Adding a New Illustration

When creating a new illustration, copy the `:root` block from the boilerplate
in §6.2 — all values **must** come from `palette.json`. Run `--check` before
committing to verify no ad-hoc colours have crept in.

---

## 11. Enrichment Prompt (For LLM Agents)

Copy this block verbatim when asking an AI to generate or audit illustration code:

> **Role:** Expert Technical Illustrator for the Precision Digital Twin (PDT)
> course illustration system.
>
> **Objective:** Generate a self-contained `index.html` file for
> `[DESCRIBE ILLUSTRATION]`.
>
> **Strict Constraints:**
>
> 1. **Style:** Monolinear schematic. Constant `2px` stroke weight.
>    `stroke-linecap="round"`, `stroke-linejoin="round"`.
> 2. **Palette:** Physical = `#dc2626`, Virtual = `#7c3aed`,
>    Real-time = `#059669`, Data = `#0891b2`, Async = `#f59e0b`,
>    Insight = `#1d4ed8`, Structure = `#1e293b`.
> 3. **Background:** `#f8fafc`. Card bg: `#ffffff` with
>    `box-shadow: 0 3px 16px rgba(0,0,0,0.08)`.
> 4. **Anti-Emoji:** No literal emoji characters anywhere. Replace objects with
>    inline SVG geometric representations per the Rule of Three.
> 5. **Typography:** `system-ui, -apple-system, "Segoe UI", sans-serif`.
>    Titles 14–15 px bold, body 11–12 px, badges 10–11 px bold uppercase.
> 6. **Corners:** 14 px on cards, 2 px on internal schematic shapes.
> 7. **Animation:** Elements enter via `fadeInUp` / `popIn` with 0.1 s stagger.
>    Data flows via CSS keyframes or SVG `<animateMotion>`.
> 8. **Structure:** Single `index.html` with inlined `<style>`. CSS custom
>    properties in `:root`. Logical `<g id="...">` groups in SVG sections.
>    Section separators using `/* ===== */` comment blocks.
> 9. **Atmosphere:** Minimise fills. Use light tinted gradients
>    (`linear-gradient(135deg, ...)`) for subtle card backgrounds.

---

## 12. Checklist - Pre-Merge Audit

Before committing a new or modified illustration, verify:

- [ ] No emoji characters in HTML or CSS (`content`, class names, text nodes).
- [ ] All colours come from the Semantic Palette (§2). No ad-hoc hex values.
- [ ] Stroke weight is `2px` on all paths/borders.
- [ ] Card corner radius is `14px`; inner elements use `2px` or `50%` (circles).
- [ ] Single `box-shadow` token: `0 3px 16px rgba(0,0,0,0.08)`.
- [ ] Background is `#f8fafc`. No pure-white page backgrounds.
- [ ] Font stack is `system-ui, -apple-system, "Segoe UI", sans-serif`.
- [ ] Entrance animations use `ease-out` or the `popIn` cubic-bezier.
- [ ] Stagger delay is `0.1–0.15s` per element.
- [ ] File is a self-contained `index.html` - no external CSS/JS imports.
- [ ] Entry added to `registry.json` with valid `id`, `modules`, and `tags`.
- [ ] No JavaScript unless CSS-only is insufficient (document the reason).
