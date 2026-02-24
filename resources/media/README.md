# Media & Illustrations

This folder contains all visual assets for the Digital Twin MOOC.

## Folder Structure

```
media/
├── illustrations/           # Animated/interactive illustrations
│   ├── registry.json        # Central registry of all illustrations
│   ├── dt-concept-overview/ # Example illustration folder
│   │   ├── index.html       # Main animation file
│   │   ├── preview.png      # Static preview for PDF export
│   │   ├── styles.css       # Illustration-specific styles
│   │   └── README.md        # Documentation & parameters
│   └── ...
├── diagrams/                # Static diagrams (SVG/PNG)
├── icons/                   # Icon assets
└── videos/                  # Video embeds (metadata only)
```

## Illustration Naming Convention

Use kebab-case with module prefix when module-specific:

- `dt-concept-overview` — Course-wide digital twin concept
- `m01-data-flow` — Module 1 specific data flow diagram
- `m02-iiot-architecture` — Module 2 IIoT architecture

## Creating a New Illustration

1. Create a folder: `illustrations/[illustration-id]/`
2. Add required files:
   - `index.html` — The animation (self-contained HTML/CSS/JS)
   - `preview.png` — Static fallback (1920x1080 recommended)
   - `README.md` — Documentation
3. Register in `illustrations/registry.json`

## Using Illustrations in Slides

```markdown
<div class="illustration" data-illustration="dt-concept-overview">
  ![Alt text](../../media/illustrations/dt-concept-overview/preview.png)
</div>
```

The build system will:
- **HTML export**: Embed the interactive `index.html`
- **PDF export**: Use the `preview.png` fallback

## Contributing Guidelines

- Keep animations performant (test on low-end devices)
- Ensure accessibility (respect `prefers-reduced-motion`)
- Document all parameters in the README
- Test both HTML and PDF outputs
