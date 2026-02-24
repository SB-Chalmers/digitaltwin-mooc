# Static Diagrams

This folder contains static diagrams (SVG, PNG) that don't require animation.

## Naming Convention

- `m01-diagram-name.svg` — Module-specific diagrams
- `common-diagram-name.svg` — Shared across modules

## Recommended Formats

- **SVG**: Preferred for diagrams (scalable, editable)
- **PNG**: For complex graphics or photos (use @2x for retina)

## Creating Diagrams

1. Use consistent colors from `templates/marp/theme.css`
2. Export at appropriate resolution (1920px width minimum)
3. Optimize file size (use SVGO for SVG, TinyPNG for PNG)
