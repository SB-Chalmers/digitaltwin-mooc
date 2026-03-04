# Digital Model vs Shadow vs Twin - Comparison Illustration

Self-contained animated illustration showing the Kritzinger framework for classifying digital representations by data flow direction.

## Usage

Embed in Marp slides via iframe:
```html
<iframe src="../../resources/media/illustrations/dt-comparison-table/index.html" width="100%" height="400"></iframe>
```

## Design

Three side-by-side cards, each showing:
- **Data flow diagram** - physical ↔ virtual nodes with animated packets on active links
- **Flow labels** - Manual/Auto tags for each direction
- **AEC example** - grounding each type in a real scenario

Color coding follows the course design system:
- Model: `#64748b` (slate)
- Shadow: `#0891b2` (cyan)
- Twin: `#7c3aed` (violet)

## Parameters (via URL query string)

| Parameter | Default | Description |
|-----------|---------|-------------|
| `highlightOnHover` | `true` | Enable hover highlight on cards |

## Accessibility

- `prefers-reduced-motion` disables all animation
- Full `aria-label` describes the comparison
- Responsive: stacks vertically on narrow viewports
