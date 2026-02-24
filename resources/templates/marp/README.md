# Marp Slide System

This folder contains the centralized theming and templating for all course slides.

## Quick Start

1. Copy `slide-template.md` to your module's `slides/` folder
2. Rename to `slides.md`
3. Update frontmatter with module number
4. Use slide masters from `partials.md`

## Important Notes

### CSS Must Be Inlined

Marp does **not** support `@import url()` in the frontmatter style block. All CSS must be inlined directly in the style block. The `slide-template.md` includes all necessary CSS - just copy it.

If you need to customize colors for a module, override the CSS variables:

```yaml
style: |
  :root {
    --color-primary: #059669;  /* Custom green */
  }
  /* ... rest of CSS ... */
```

### Image Paths

Images use paths relative to the **output** location (`dist/slides/`):

```markdown
![Image](../../resources/media/illustrations/name/preview.svg)
```

From `dist/slides/`:
- `../../` → workspace root
- `../../resources/` → resources folder

**To view slides with images**, serve from project root:
```bash
cd /path/to/digitaltwin-mooc
python -m http.server 8000
# Open: http://localhost:8000/dist/slides/
```

## File Overview

| File | Purpose |
|------|---------|
| `theme.css` | Reference theme (not directly importable) |
| `masters.css` | Reference masters (not directly importable) |
| `animations.css` | Reference animations (not directly importable) |
| `slide-template.md` | **Starter template** with all CSS inlined |
| `partials.md` | Copy-paste templates for each slide type |

## Slide Masters

Standard slide types that ensure consistency across modules:

| Class | Use | Example |
|-------|-----|---------|
| `title-module` | Opening slide | Module title, number, course info |
| `objectives` | Learning objectives | Numbered list with icons |
| `section-divider` | Section start | Large number + title |
| `recap` | Previous module | Yellow theme, recap box |
| `takeaways` | Key points | Green theme, checkmarks |
| `summary` | Module summary | 2x2 grid layout |
| `next-steps` | Activities | Icon + description list |
| `quiz` | Quiz question | Purple theme, options |
| `discussion` | Discussion prompt | Pink theme, blockquote |
| `quote-highlight` | Quotation | Large quote with cite |
| `definition` | Term definition | Term + meaning + source |
| `image-caption` | Image slide | Centered image + caption |
| `comparison` | Compare items | Side-by-side boxes |
| `end` | Closing slide | Thank you, next module |

### Using Masters

```markdown
<!-- _class: takeaways -->

# Key Takeaways

- Point one
- Point two
```

See `partials.md` for complete copy-paste templates.

## Building Slides

### Prerequisites

```bash
npm install -g @marp-team/marp-cli
```

### Commands

```bash
# HTML export (with animations)
marp modules/module-01/slides/slides.md -o slides.html --html

# PDF export (static)
marp modules/module-01/slides/slides.md -o slides.pdf --pdf

# Watch mode (development)
marp modules/module-01/slides/slides.md -w --html

# With custom theme
marp slides.md --theme resources/templates/marp/theme.css --html
```

## Using Illustrations

### Finding Illustrations

1. Browse `resources/media/illustrations/`
2. Check the registry: `resources/media/illustrations/registry.json`
3. Preview the `index.html` in a browser

### Embedding in Slides

```markdown
<div class="illustration" data-illustration="dt-concept-overview">
  ![Fallback alt text](../../media/illustrations/dt-concept-overview/preview.png)
</div>
```

**Important:** Always provide a fallback image for PDF export.

## Slide Classes

Add to the slide directive: `<!-- _class: classname -->`

| Class | Use Case |
|-------|----------|
| `title` | Opening/closing title slides |
| `section` | Section dividers |
| `columns` | Two-column layouts |
| `quote` | Quote-focused slides |
| `image-focus` | Large centered image |

## Animation Classes

These work in HTML export only:

### Entrance Animations
- `fade-in`, `fade-in-up`, `fade-in-down`, `fade-in-left`, `fade-in-right`
- `scale-in`

### Looping Animations
- `pulse`, `glow`, `float`, `spin`, `spin-slow`

### Delays
- `delay-1` through `delay-5`
- `stagger` (auto-delays children)

### Example

```markdown
<div class="fade-in-up delay-2">
This content animates in after a short delay.
</div>
```

## Theme Customization

### Per-Module Override

Add to slide frontmatter:

```yaml
style: |
  :root {
    --color-primary: #059669;  /* Override primary color */
  }
```

### Component Classes

```html
<div class="callout info">Info callout</div>
<div class="callout warning">Warning callout</div>
<div class="callout success">Success callout</div>

<span class="tag physical">Physical</span>
<span class="tag virtual">Virtual</span>
<span class="tag data">Data</span>
```

## Multi-Author Workflow

### Conventions

1. **One slide deck per module**: `modules/module-XX/slides/slides.md`
2. **Use registry illustrations**: Don't create ad-hoc images
3. **Follow naming conventions**: See media README
4. **Test both exports**: HTML and PDF

### Creating New Illustrations

1. Create folder in `resources/media/illustrations/[id]/`
2. Add `index.html` (animation), `preview.png` (static), `README.md`
3. Register in `registry.json`
4. Submit PR with screenshots

### Before Committing

- [ ] Slides render without errors
- [ ] PDF fallbacks work (test with `--pdf`)
- [ ] All illustrations are registered
- [ ] No hardcoded absolute paths
