# Contributing to Digital Twin MOOC

Thank you for your interest in contributing to the Digital Twin MOOC! This document provides guidelines for collaborating on course content development.

## 🎯 Contribution Goals

We welcome contributions that:
- Improve course content quality and clarity
- Add relevant examples and case studies
- Update technical information and best practices
- Enhance learning materials and activities
- Fix errors or inconsistencies
- Improve documentation and accessibility

## 📋 Getting Started

### 1. Set Up Your Environment

```bash
# Fork and clone the repository
git clone https://github.com/SB-Chalmers/digitaltwin-mooc.git
cd digitaltwin-mooc

# Create a new branch for your contribution
git checkout -b feature/your-contribution-name
```

### 2. Understand the Structure

- **SYLLABUS.md**: Course overview and schedule
- **LEARNING_OUTCOMES.md**: Learning objectives
- **modules/**: Individual module content
- **resources/**: Supporting materials

### 3. Review Existing Content

Before contributing, familiarize yourself with:
- The overall course objectives
- The module you're working on
- Existing style and formatting conventions

## ✍️ Content Guidelines

### Writing Style

- **Clear and Concise**: Use simple, direct language
- **Accessible**: Explain technical terms when first introduced
- **Engaging**: Use examples and real-world applications
- **Inclusive**: Use inclusive language and diverse examples
- **Professional**: Maintain academic standards while being approachable

### Markdown Formatting

All content is written in Markdown. Follow these conventions:

#### Headings
```markdown
# Module Title (H1 - use once per file)
## Main Section (H2)
### Subsection (H3)
#### Minor Section (H4)
```

#### Lists
```markdown
- Unordered list item
- Another item
  - Nested item

1. Ordered list item
2. Second item
```

#### Code Blocks
```markdown
\`\`\`python
# Python code example
def hello_world():
    print("Hello, Digital Twin!")
\`\`\`
```

#### Links and References
```markdown
[Link text](URL)
![Image alt text](path/to/image.png)
```

#### Emphasis
```markdown
**Bold text**
*Italic text*
`inline code`
```

### Module Structure

Each module should follow this structure:

```
modules/module-XX/
├── README.md           # Module overview and objectives
├── script.md          # Video narration script
├── slides/            # Presentation materials
│   └── slides.pptx
├── activities/        # Hands-on exercises
│   └── activity.md
└── resources/         # Additional materials
    └── references.md
```

### Script Writing Guidelines

When writing video scripts (`script.md`):

1. **Introduction (30-60 seconds)**
   - Welcome viewers
   - State the topic and objectives
   - Preview what will be covered

2. **Main Content (25-28 minutes)**
   - Break into logical segments
   - Use clear transitions
   - Include examples and visuals
   - Maintain conversational tone

3. **Conclusion (30-60 seconds)**
   - Summarize key points
   - Preview next module
   - Call to action (quiz, assignment, etc.)

**Script Format:**
```markdown
# Module X: [Title]

## Script for Video Recording

**Duration:** 10-12 minutes

### Introduction [0:00-0:45]

Hello and welcome to Module X of the Digital Twin MOOC...

[Visual: Title slide]

### Section 1: [Topic] [0:45-3:00]

In this section, we'll explore...

[Visual: Diagram showing...]

### Conclusion [10:00-10:45]

To summarize, we've covered...
```

---

*Last updated: December 2025*
