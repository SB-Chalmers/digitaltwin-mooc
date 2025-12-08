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

2. **Main Content (8-12 minutes)**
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

## 🔄 Contribution Workflow

### 1. Create an Issue (Optional but Recommended)

Before starting major work:
- Check existing issues
- Create a new issue describing your contribution
- Wait for feedback from maintainers

### 2. Make Your Changes

- Work on a separate branch
- Make focused, incremental changes
- Test your content for clarity and accuracy
- Ensure markdown renders correctly

### 3. Commit Your Changes

Use clear, descriptive commit messages:

```bash
# Good commit messages
git commit -m "Add case study on smart city applications"
git commit -m "Update Module 3 script for clarity"
git commit -m "Fix typos in LEARNING_OUTCOMES.md"

# Less helpful commit messages (avoid these)
git commit -m "Update file"
git commit -m "Changes"
```

### 4. Submit a Pull Request

1. Push your branch to your fork
2. Create a pull request with:
   - **Clear title**: Describe what you changed
   - **Description**: Explain why and what impact
   - **References**: Link related issues

3. Wait for review and address feedback

## 👥 Review Process

### What Reviewers Look For

- **Accuracy**: Is the information correct and up-to-date?
- **Clarity**: Is the content easy to understand?
- **Alignment**: Does it fit course objectives?
- **Consistency**: Does it match existing style?
- **Completeness**: Are all necessary elements included?

### Responding to Feedback

- Be open to suggestions
- Ask questions if feedback is unclear
- Make requested changes promptly
- Thank reviewers for their time

## 🎓 Types of Contributions

### Content Development

- Writing module content
- Creating video scripts
- Developing activities and exercises
- Adding case studies and examples

### Improvement

- Clarifying existing explanations
- Updating outdated information
- Adding missing details
- Improving organization

### Quality Assurance

- Fixing typos and grammar
- Checking links
- Testing activities
- Verifying technical accuracy

### Resources

- Adding reference materials
- Creating diagrams and visuals
- Compiling additional readings
- Developing templates

## 📝 Templates

### Module README Template

```markdown
# Module X: [Module Title]

## Overview
Brief description of the module...

## Learning Objectives
By the end of this module, you will be able to:
- Objective 1
- Objective 2
- Objective 3

## Content Structure
1. Section 1: [Topic]
2. Section 2: [Topic]
3. Section 3: [Topic]

## Estimated Time
- Video: X minutes
- Reading: X minutes
- Activities: X minutes
- Total: X hours

## Prerequisites
- Previous Module(s)
- Required knowledge

## Resources
- Reading materials
- External links
- Tools or software needed
```

### Script Template

```markdown
# Module X: [Title] - Video Script

**Target Duration:** 10-12 minutes
**Presenter:** [TBD]

## Introduction [0:00-1:00]

[Script text with timing marks...]

[Visual cues and slide descriptions...]

## Main Content

### Section 1: [Topic] [1:00-4:00]
...

### Section 2: [Topic] [4:00-8:00]
...

## Conclusion [10:00-11:00]
...

## Notes for Recording
- Technical requirements
- Visual emphasis points
- Timing considerations
```

## ⚖️ Content Guidelines

### Academic Integrity

- Cite all sources appropriately
- Use original content or properly licensed materials
- Give credit for ideas and examples
- Respect copyright and intellectual property

### Accessibility

- Use descriptive alt text for images
- Provide transcripts for video content
- Use clear, readable fonts in presentations
- Include captions and subtitles

### Diversity and Inclusion

- Use diverse examples and case studies
- Represent multiple perspectives
- Use inclusive language
- Consider global audience

## 🐛 Reporting Issues

Found a problem? Help us improve:

1. **Check** if the issue already exists
2. **Create** a new issue with:
   - Clear title
   - Detailed description
   - Location (file/module)
   - Suggested fix (if applicable)

## 💬 Communication

- **Issues**: For bugs and specific problems
- **Pull Requests**: For submitting changes
- **Discussions**: For questions and ideas (if enabled)

## 📜 Code of Conduct

- Be respectful and professional
- Welcome newcomers
- Focus on constructive feedback
- Collaborate openly
- Respect different perspectives

## ❓ Questions?

If you need help:
1. Check existing documentation
2. Review closed issues and PRs
3. Open a new issue with your question
4. Tag it appropriately

## 🙏 Recognition

Contributors will be acknowledged in:
- Course credits
- Repository contributors list
- Release notes (for significant contributions)

Thank you for helping make this course better!

---

*Last updated: December 2025*
