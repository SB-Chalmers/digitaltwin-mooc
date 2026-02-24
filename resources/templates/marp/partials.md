---
marp: true
---

# Slide Partials

Copy these sections into your module's `slides.md` file. They use the slide masters defined in `masters.css`.

---

## Title Slide

```markdown
<!-- _class: title-module -->
<!-- _paginate: false -->
<!-- _header: '' -->
<!-- _footer: '' -->

<div class="module-number">Module XX</div>

# Module Title Here

## Subtitle or Key Question

<div class="course-info">Digital Twin MOOC | Instructor Name</div>
```

---

## Learning Objectives Slide

```markdown
<!-- _class: objectives -->

# Learning Objectives

- **Objective 1** — what students will be able to do
- **Objective 2** — measurable outcome
- **Objective 3** — key skill or knowledge
- **Objective 4** — application ability
```

---

## Section Divider Slide

```markdown
<!-- _class: section-divider -->

<div class="section-number">01</div>

# Section Title
## Brief description or key question
```

---

## Recap Slide (Previous Module)

```markdown
<!-- _class: recap -->

# Quick Recap

<div class="recap-box">

<div class="module-ref">From Module X: Topic Name</div>

- Key concept 1 we covered
- Key concept 2 that's relevant
- Foundation for today's content

</div>
```

---

## Key Takeaways Slide

```markdown
<!-- _class: takeaways -->

# Key Takeaways

- **Takeaway 1** — the most important point
- **Takeaway 2** — second key insight
- **Takeaway 3** — practical application
- **Takeaway 4** — connection to broader context
```

---

## Summary Slide

```markdown
<!-- _class: summary -->

# Summary

<div class="summary-grid">
<div class="summary-item">

### Concept 1
Brief explanation of first key concept covered.

</div>
<div class="summary-item">

### Concept 2
Brief explanation of second key concept.

</div>
<div class="summary-item">

### Concept 3
Brief explanation of third concept.

</div>
<div class="summary-item">

### Concept 4
Brief explanation of fourth concept.

</div>
</div>
```

---

## Next Steps Slide

```markdown
<!-- _class: next-steps -->

# Next Steps

<ul>
<li>
  <div class="activity-icon">📖</div>
  <div><strong>Readings</strong> — Complete the assigned articles (30 min)</div>
</li>
<li>
  <div class="activity-icon">💬</div>
  <div><strong>Discussion</strong> — Post in the forum (15 min)</div>
</li>
<li>
  <div class="activity-icon">✅</div>
  <div><strong>Quiz</strong> — Test your understanding (10 min)</div>
</li>
<li>
  <div class="activity-icon">➡️</div>
  <div><strong>Next Module</strong> — Topic of next module</div>
</li>
</ul>
```

---

## Quiz Question Slide

```markdown
<!-- _class: quiz -->

# Check Your Understanding

<div class="question">
What distinguishes a Digital Twin from a Digital Shadow?
</div>

<ol class="options">
<li>A) Digital Twins are more expensive</li>
<li>B) Digital Twins have bidirectional data flow</li>
<li>C) Digital Shadows update more frequently</li>
<li>D) There is no difference</li>
</ol>
```

---

## Discussion Prompt Slide

```markdown
<!-- _class: discussion -->

# Discussion

> Think about a system or process in your organization. How might a digital twin approach improve its operation?

<div class="prompts">

Consider:
- What data would you need to collect?
- What decisions could be improved?
- What are the barriers to implementation?

</div>
```

---

## Quote Slide

```markdown
<!-- _class: quote-highlight -->

> The Digital Twin is a virtual representation of what has been produced... its uses extend to every phase of the lifecycle.

<cite>— Dr. Michael Grieves, 2002</cite>
```

---

## Definition Slide

```markdown
<!-- _class: definition -->

<div class="term">Digital Twin</div>

<div class="meaning">
A virtual representation that serves as the real-time digital counterpart of a physical object or process, connected through bidirectional data flow.
</div>

<div class="source">Source: Digital Twin Consortium, 2020</div>
```

---

## Image with Caption Slide

```markdown
<!-- _class: image-caption -->

![Description of image](path/to/image.png)

<div class="caption">Figure X: Caption describing the image and its significance</div>
```

---

## Comparison Slide

```markdown
<!-- _class: comparison -->

# Traditional vs Digital Twin Approach

<div class="compare-grid">
<div class="compare-item">

### Traditional

- Reactive maintenance
- Periodic inspections
- Limited visibility
- Historical data only

</div>
<div class="compare-item alt">

### Digital Twin

- Predictive maintenance  
- Continuous monitoring
- Real-time visibility
- Live + historical data

</div>
</div>
```

---

## End Slide

```markdown
<!-- _class: end -->
<!-- _paginate: false -->

# Thank You

## Questions?

<div class="next-module">
Next: Module XX+1 — Topic Title
</div>

<div class="contact">
email@example.com | @handle
</div>
```
