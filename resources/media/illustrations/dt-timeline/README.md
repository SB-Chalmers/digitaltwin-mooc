# Digital Twin Evolution Timeline

Animated timeline showing how four technology threads converged to create the digital twin moment for AEC.

## Usage

Embed in Marp slides via iframe:
```html
<iframe src="../../resources/media/illustrations/dt-timeline/index.html" width="100%" height="300"></iframe>
```

## Milestones

1. **1960s - NASA Apollo** - Physical replicas for remote troubleshooting
2. **1980s–90s - CAD** - Designs go digital (geometry only)
3. **2000s–10s - BIM** - Information-rich models (design-focused)
4. **2010s - IoT & Smart Buildings** - Real-time data (siloed)
5. **2020s - Digital Twins** - Convergence of BIM + IoT + Cloud + AI

## Parameters (via URL query string)

| Parameter | Default | Description |
|-----------|---------|-------------|
| `autoPlay` | `true` | Set to `false` to pause animation until click |

## Accessibility

- `prefers-reduced-motion` disables all animation
- Full `aria-label` describes the entire timeline
- Responsive: wraps milestones on narrow viewports
