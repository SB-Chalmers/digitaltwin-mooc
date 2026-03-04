# Digital Twin Concept Overview

Animated illustration showing the three core components of a digital twin.

## Preview

![Preview](preview.png)

## Usage

### In Marp Slides

```markdown
<div class="illustration" data-illustration="dt-concept-overview">
  ![Digital Twin Concept](../../media/illustrations/dt-concept-overview/preview.png)
</div>
```

### Direct Embedding

```html
<iframe src="path/to/dt-concept-overview/index.html" width="800" height="500"></iframe>
```

### With Parameters

```html
<iframe src="index.html?showLabels=false&speed=slow"></iframe>
```

## Parameters

| Parameter | Values | Default | Description |
|-----------|--------|---------|-------------|
| `showLabels` | `true`, `false` | `true` | Show/hide descriptive labels |
| `speed` | `slow`, `normal`, `fast` | `normal` | Animation speed |

## Files

- `index.html` - Interactive animation (self-contained)
- `preview.png` - Static fallback for PDF export
- `README.md` - This documentation

## Customization

To modify colors, edit the CSS variables in `index.html`:

```css
:root {
  --color-physical: #dc2626;  /* Red for physical entity */
  --color-virtual: #7c3aed;   /* Purple for virtual entity */
  --color-data: #0891b2;      /* Cyan for data connection */
}
```

## Accessibility

- Respects `prefers-reduced-motion` system setting
- Includes ARIA labels for screen readers
- Keyboard focusable elements

## Author

- Created: 2026-02-24
- Author: TBD
- License: Course materials license
