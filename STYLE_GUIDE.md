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
| **Blueprint Feel** | Backgrounds use the `--color-bg` token (see `palette.json`) to reduce eye strain and evoke engineering drafts. |
| **Self-Contained** | Each illustration is a single `index.html` file - all CSS is inlined in a `<style>` block. No external stylesheets, no build step. |

---

## 2. The Semantic Palette

Colors are **functional metadata**, not decoration. Choose based on the **nature of the
data**, never on aesthetic preference alone.

### 2.1 Core Tokens

> **Hex values are theme-dependent.** The table below shows semantic roles only.
> For current hex values, see [`palette.json`](./palette.json).

| Token | CSS Variable | Semantic Meaning |
|---|---|---|
| **Physical Entity** | `--color-physical` | Hardware, assets, safety-critical items. |
| **Virtual Entity** | `--color-virtual` | Digital models, algorithms, logic layers. |
| **High Frequency / Real-time** | `--color-sensor` | Real-time sync, high-resolution data, healthy status. |
| **Standard Data / Connectivity** | `--color-data` | Metadata, 15-min intervals, connectivity, information mechanism. |
| **Low Frequency / Alert** | `--color-command` | High latency (async), daily reports, commands, alerts. |
| **Insight / Value** | `--color-insight` | Results, conclusions, optimisation, "the loop." |
| **Structure** | `--color-text` | Borders, axis lines, primary labels, stationary nodes. |
| **Command Dark** | `--color-command-dark` | Darkened command variant for contrast. |
| **Primary Dark** | `--color-primary-dark` | Darkened primary/data variant for contrast. |

### 2.2 Derived Tints (Backgrounds)

Card and node backgrounds use the corresponding core colour at very low opacity via a
`linear-gradient(135deg, ...)` pattern.

> **Hex values are theme-dependent.** For current values, see the `derived` section
> of [`palette.json`](./palette.json).

| Domain | CSS Variables | Example |
|---|---|---|
| Physical | `--color-physical-light-start` / `--color-physical-light-end` | Card bg on physical entity cards. |
| Virtual | `--color-virtual-light-start` / `--color-virtual-light-end` | Card bg on virtual entity cards. |
| Data | `--color-data-light-start` / `--color-data-light-end` | Information mechanism panels. |
| High Frequency | `--color-sensor-light-start` / `--color-sensor-light-end` | Sensor / real-time indicators. |
| Low Frequency | `--color-command-light-start` / `--color-command-light-end` | Async / alert indicators. |
| Insight | `--color-insight-light-start` / `--color-insight-light-end` | Insight / value nodes. |

### 2.3 Text Colors

All text colors must use CSS variables for theme compatibility. **Never hardcode hex values** for text – use the appropriate semantic variable instead.

| Variable | Use Case |
|---|---|
| `--color-text` | Primary headings, main labels, axis titles. |
| `--color-text-body` | Body copy, paragraph text. |
| `--color-text-secondary` | Secondary labels, captions. |
| `--color-text-muted` | Subdued text, descriptions, edge labels. |
| `--color-text-inverse` | Light text on colored backgrounds (e.g., badge titles). |

> Current default hex values are in [`palette.json`](./palette.json) under `colors`.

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

| Variable | Use |
|---|---|
| `--color-bg` | Page background |
| `--color-card` | Card background |
| `--color-surface` | Track / rail bg, subtle borders |
| `--color-chart-fill` | Subtle chart fill |

> Current default hex values are in [`palette.json`](./palette.json) under `colors`.

---

## 3. Typography

### 3.1 Font Stack

The illustration font stack is defined in [`palette.json`](./palette.json) under the
`font` key and injected as `--font` in each illustration's `:root` block.
The active theme controls which font is used – do **not** hardcode a font stack.

```css
/* Set by palette.json – do not hardcode */
--font: 'JetBrains Mono', 'Fira Code', monospace;   /* current default */
```

> **Exception:** The Material Icons `@font-face` block (§5.1) is allowed because it
> is an icon font, not a text font. It must appear **after** the `:root` block,
> never inside it.

### 3.2 Scale

| Role | Size | Weight | Usage |
|---|---|---|---|
| Card title | `14–15px` | `700` | Section/component headings. |
| Badge / tag | `10–11px` | `700` | Colour-coded labels (`SYNC`, `ASYNC`, `L1`, etc.). Apply `letter-spacing: 0.05em`. |
| Body / list items | `11–12px` | `400` | Descriptive text inside cards. |
| Legend / axis | `10px` | `600` | Chart annotations, axis labels. |
| Micro-labels | `8.5–9px` | `600` | Edge labels on SVG diagrams. Apply `letter-spacing: 0.05em`. |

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

All cards and floating nodes share one multi-layered ambient shadow token to create realistic "blueprint" depth:

```css
box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04), 0 8px 24px rgba(0, 0, 0, 0.06);
```

Hovered nodes may intensify to `0 4px 12px rgba(0, 0, 0, 0.08), 0 12px 32px rgba(0, 0, 0, 0.12)`.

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

Every illustration starts from this skeleton. The **`:root` block must include all
29 canonical tokens** from `palette.json` in the exact order shown below – this is
required for `switch_theme.py` to parse and rewrite the block correctly (see §10.3).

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
      /* ── Canonical palette (from palette.json) ── */
      --color-physical: #ea580c;
      --color-virtual:  #7c3aed;
      --color-data:     #0f9a76;
      --color-sensor:   #0284c7;
      --color-command:  #d97706;
      --color-insight:  #c026d3;
      --color-text:     #0d1117;
      --color-text-secondary: #475569;
      --color-text-muted: #94a3b8;
      --color-text-body: #334155;
      --color-text-inverse: #f8fafc;
      --color-bg:       #f4f7f6;
      --color-card:     #ffffff;
      --color-surface:  #e2ede9;
      --color-chart-fill: #f0faf6;
      --color-command-dark: #92400e;
      --color-primary-dark: #076b52;
      /* ── Derived palette (from palette.json) ── */
      --color-physical-light-start: #fff7ed;
      --color-physical-light-end:   #ffedd5;
      --color-virtual-light-start:  #f5f3ff;
      --color-virtual-light-end:    #ede9fe;
      --color-data-light-start:     #ecfdf5;
      --color-data-light-end:       #d1fae5;
      --color-sensor-light-start:   #e0f2fe;
      --color-sensor-light-end:     #bae6fd;
      --color-command-light-start:  #fffbeb;
      --color-command-light-end:    #fef3c7;
      --color-insight-light-start:  #fdf4ff;
      --color-insight-light-end:    #fae8ff;
      --font: 'JetBrains Mono', 'Fira Code', monospace;
      /* ── Local semantic aliases (optional) ── */
      /* --c-temp: var(--color-physical);          */
      /* ── Motion & Easing Variables ── */
      --ease-mech: cubic-bezier(0.87, 0, 0.13, 1);
      --ease-data: cubic-bezier(0.2, 0.8, 0.2, 1);
    }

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
      word-wrap: normal;
      direction: ltr;
      -webkit-font-feature-settings: 'liga';
      font-feature-settings: 'liga';
      -webkit-font-smoothing: antialiased;
      color: currentColor;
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
electricity, and data. We use distinct pacing and easing to create an "engineered" feel rather than a bouncy UI.

### 7.1 Entrance Animations

Every element should "assemble" itself when the page loads. Four entrance types:

| Animation | Keyframes | Duration | Semantic Easing Curve |
|---|---|---|---|
| `fadeInUp` | `opacity 0→1`, `translateY(14px→0)` | `0.5s` | `var(--ease-mech)` |
| `fadeInLeft` | `opacity 0→1`, `translateX(-20px→0)` | `0.6s` | `var(--ease-mech)` |
| `fadeInRight` | `opacity 0→1`, `translateX(20px→0)` | `0.6s` | `var(--ease-mech)` |
| `popIn` | `opacity 0→1`, `scale(0.5→1)` | `0.4s` | `var(--ease-mech)` or `ease-out` |

**Easing Curves Context:**
*   `--ease-mech` (`cubic-bezier(0.87, 0, 0.13, 1)`): Sharp, snappy robotic tension. Use for physical structure.
*   `--ease-data` (`cubic-bezier(0.2, 0.8, 0.2, 1)`): Smooth, frictionless gliding. Use for data stream movement.

**Stagger rule:** Apply `0.1–0.15s` incremental `animation-delay` per sibling element
to create a sequenced "drawing" build-up. Progressive disclosure (e.g. Edge to Cloud) is preferred over simple left-to-right.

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
  animation: drawEdge 0.6s var(--ease-mech) forwards;
}

@keyframes drawEdge {
  to { stroke-dashoffset: 0; }
}
```

### 7.3 Data Packet / Pulse Motion

Data "packets" or streams move along paths to show bidirectional communication.
Pedagogically, **avoid continuous endless loops**. Use paced sequencing containing "holds" so the student's eye has time to rest and read labels.

| Flow Type | Active Duration | Hold Duration | Colour Token | Filter / Glow |
|---|---|---|---|---|
| Real-time (sync) | `1.5s` | `2.5s` hold | `--color-sensor` | `drop-shadow(0 0 4px var(--color-sensor))` |
| Latency (async) | `3.0s` | `4.0s` hold | `--color-command` | `drop-shadow(0 0 4px var(--color-command))` |

**Modern Dash-Array Stream (Recommended):**
Instead of moving a single dot, animate the `stroke-dashoffset` on a dotted path for a continuous multi-packet "stream".

```css
.data-stream {
  stroke: var(--color-sensor);
  stroke-dasharray: 4 8;
  filter: drop-shadow(0 0 4px var(--color-sensor)); /* Glowing Flow */
  animation: streamFlow 4s linear infinite; /* includes hold time */
}

/* Example with a pause/hold built into the keyframes */
@keyframes streamFlow {
  0%, 60% { stroke-dashoffset: 0; }
  100%    { stroke-dashoffset: -48; } /* Move, then hold */
}
```

### 7.4 Ambient Loops

Persistent subtle animations convey "live" status:

```css
/* Pulsing glow on insight nodes */
@keyframes insightPulse {
  0%, 100% { box-shadow: 0 4px 16px rgba(29, 78, 216, 0.2); }
  50%      { box-shadow: 0 4px 24px rgba(29, 78, 216, 0.4); }
}
/* Duration: 2s, ease-in-out, infinite */
```

### 7.5 Reaction Physics (Cause & Effect)

When data streams reach a destination node, the node *must* react. This links cause and effect structurally in the student's mind. Synchronise a brief pulse on the receiving node with the end of the packet's travel time.

```css
.node-receive {
  animation: pulseNode 4s infinite; /* same duration as data stream */
}

@keyframes pulseNode {
  0%, 55%, 65%, 100% { transform: scale(1); border-color: var(--color-text); }
  60% { transform: scale(1.05); border-color: var(--color-sensor); } /* Packet arrives */
}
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

Two tools consume this file:

| Tool | Purpose |
|---|---|
| `sync_illustration_palette.py` | Incremental hex find-and-replace when `palette.json` changes. |
| `switch_theme.py` | Full theme switch – rewrites `palette.json`, slide `theme.css`, and all illustration `:root` blocks in one command. |

### 10.1 Rebranding Workflow (palette only)

1. **Edit** `palette.json` – change any hex value under `colors` or `derived`.
2. **Preview** the impact:
   ```bash
   python tools/sync_illustration_palette.py --dry-run
   ```
3. **Apply** changes to all illustration files:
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

### 10.2 Theme Switching Workflow

To switch slides **and** illustrations in one step, use `switch_theme.py`:

```bash
python tools/switch_theme.py                   # list available themes
python tools/switch_theme.py blueprint          # apply the Blueprint theme
python tools/switch_theme.py midnight --dry-run  # preview changes
python tools/switch_theme.py --current           # show active theme
```

Theme presets live in `resources/themes/<name>.json` and contain colours for
slides, illustrations, and font stacks. The tool:

1. Updates `resources/templates/marp/theme.css` (slide `:root` + fonts).
2. Rewrites every illustration's `:root` block with the new canonical palette.
3. Performs hex find-and-replace across the rest of each file (inline SVG, etc.).
4. Updates `palette.json` and `.palette-applied.json` to stay in sync.

After switching, rebuild slides with `./build-slides.sh html`.

### 10.3 `:root` Block Contract (CRITICAL)

Both `sync_illustration_palette.py` and `switch_theme.py` rely on a **strict
structural contract** for the `:root` block in every `index.html`:

1. **All 29 canonical tokens must be present** – the 17 `colors` tokens and
   12 `derived` tokens from `palette.json`, in the order shown in §6.2.
2. **`--font` must be the LAST canonical variable.** The regex used by
   `switch_theme.py` treats everything after `--font: ...;` as local aliases
   to preserve.
3. **Local semantic aliases go AFTER `--font`.** If your illustration defines
   custom variables like `--c-temp: var(--color-physical)`, place them after
   `--font` with a `/* ── Local semantic aliases ── */` comment.
4. **No nested braces** inside `:root` – the parser uses `[^}]*` to match
   the block content.
5. **The Material Icons `@font-face` block must be OUTSIDE `:root`** – place
   it immediately after the closing `}` of `:root`.

```css
:root {
  /* ── Canonical palette (from palette.json) ── */
  --color-physical: ...;
  /* ... all canonical tokens ... */
  --font: '...';
  /* ── Local semantic aliases (optional) ── */
  --c-temp: var(--color-physical);     /* ✓ OK here */
}

/* ── Material Icons ── */                      /* ✓ OUTSIDE :root */
@font-face { ... }
```

> **Why this matters:** `switch_theme.py` replaces everything from `:root {`
> through `--font: ...;` with the new canonical block, then appends any
> remaining content (local aliases) before the closing `}`. If `--font` is not
> the last canonical token, local aliases will be destroyed or canonical tokens
> will be duplicated.

### 10.4 Adding a New Illustration

When creating a new illustration, copy the **full** `:root` block from the
boilerplate in §6.2 – all 29 values **must** come from `palette.json`.
Run `--check` before committing to verify no ad-hoc colours have crept in:

```bash
python tools/sync_illustration_palette.py --check
```

---

## 11. Enrichment Prompt (For LLM Agents)

Copy this block verbatim when asking an AI to generate or audit illustration code.
Colour values below are **examples** from the current theme – the `:root` block
must always be copied from `palette.json` (see §6.2 and §10.3).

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
> 2. **Palette:** All colours must come from `palette.json` via CSS variables.
>    Include the full 29-token `:root` block from §6.2. Never hardcode hex
>    values outside `:root`.
> 3. **Background:** Use `var(--color-bg)`. Card bg: `var(--color-card)` with
>    `box-shadow: 0 2px 8px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)`.
> 4. **Anti-Emoji:** No literal emoji characters anywhere. Use Material Icons
>    (Rounded) per §5.1.
> 5. **Typography:** Use `var(--font)` – the font stack is set by
>    `palette.json`. Titles 14–15 px bold, body 11–12 px, badges 10–11 px
>    bold uppercase with `letter-spacing: 0.05em`.
> 6. **Corners:** 14 px on cards, 2 px on internal schematic shapes.
> 7. **Animation:** Elements enter via `fadeInUp` / `popIn` with 0.1 s stagger (use `--ease-mech`).
>    Data flows via `stroke-dashoffset` streams with holds (`--ease-data`) and glowing drop-shadows. Emphasize progressive disclosure and cause-effect node reactions.
> 8. **Structure:** Single `index.html` with inlined `<style>`. The `:root`
>    block must follow the ordering contract in §10.3 (`--font` is the last
>    canonical token; local aliases go after). Material Icons `@font-face`
>    goes **outside** `:root`. Section separators using `/* ===== */`
>    comment blocks.
> 9. **Atmosphere:** Minimise fills. Use derived tint variables
>    (`var(--color-physical-light-start)`, etc.) in
>    `linear-gradient(135deg, ...)` for subtle card backgrounds.
> 10. **Tool Compatibility:** The resulting file must pass
>     `python tools/sync_illustration_palette.py --check` and be updatable
>     by `python tools/switch_theme.py <theme>`.

---

## 12. Checklist - Pre-Merge Audit

Before committing a new or modified illustration, verify:

**Visual & structural rules:**

- [ ] No emoji characters in HTML or CSS (`content`, class names, text nodes).
- [ ] All colours come from the Semantic Palette (§2). No ad-hoc hex values.
- [ ] Stroke weight is `2px` on all paths/borders.
- [ ] Card corner radius is `14px`; inner elements use `2px` or `50%` (circles).
- [ ] Uses dual-layer `box-shadow`: `0 2px 8px rgba(0,0,0,0.04), 0 8px 24px rgba(0,0,0,0.06)`.
- [ ] Background uses `var(--color-bg)`. No hardcoded page background hex.
- [ ] Font uses `var(--font)`. No hardcoded font stacks. Badges use `letter-spacing: 0.05em`.
- [ ] Entrance animations use `--ease-mech` or the `popIn` cubic-bezier.
- [ ] Stagger delay is `0.1–0.15s` per element.
- [ ] Data flows are paced (holds between packets) and use cause-and-effect reaction animations on destination nodes.
- [ ] File is a self-contained `index.html` - no external CSS/JS imports.
- [ ] Entry added to `registry.json` with valid `id`, `modules`, and `tags`.
- [ ] No JavaScript unless CSS-only is insufficient (document the reason).

**Tool compatibility (§10.3):**

- [ ] `:root` contains all 29 canonical tokens from `palette.json`.
- [ ] `--font` is the last canonical variable in `:root`.
- [ ] Local semantic aliases (if any) appear **after** `--font`.
- [ ] Material Icons `@font-face` is **outside** `:root`.
- [ ] No nested braces inside `:root`.
- [ ] `python tools/sync_illustration_palette.py --check` passes (no non-palette hex drift).
