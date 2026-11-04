# DT MOOC slide style guide

Template: `DT-MOOC-template.potx`, a co-brand of Chalmers ACE and the Digital Twin Cities Centre.
Sample deck: `DT-MOOC-sample.pptx`, which shows every layout, the intro and outro, and the builds.

The slides are made to be **screen-recorded** and then watched on a laptop *or a phone*.
Every rule below follows from that.

## 1. Canvas

- 16:9, 13.33 × 7.5 in. Design grid of 1920 × 1080 px with an **80 px margin** on the left and right.
- **Subtitle zone:** keep the bottom 120 px (above the brand bar) free of essential content. Platform captions sit there.
- **Presenter camera zone:** if you record with a webcam overlay, keep a 400 × 260 px box in the bottom-right corner clear. The *Concept + visual* layout leaves room for it.
- Never put text closer than 48 px to any edge. Phone players crop and scale the video.

## 2. Colour (palette C5, Chalmers Purple)

The palette is built around the 2026 Chalmers purple, so the wordmark and the slides read as one identity.

| Role | Theme slot | Hex | Use |
|---|---|---|---|
| Ink | Text 1 | `#1C1B33` | Headings and body text |
| Muted | Text 2 | `#5D5C72` | Subtitles, sources, breadcrumbs |
| Surface | Background 2 | `#F5F4FA` | Cards, knowledge-check background |
| Primary | Accent 1 | `#4E479D` | Chalmers purple: numbers, emphasis, progress, links |
| Secondary | Accent 2 | `#237F7C` | Eyebrow labels, rules, takeaway bullets |
| Highlight | Accent 3 | `#E0A12E` | **Shapes only, never text** (it fails contrast on white) |
| Hairline | Accent 5 | `#DDDBEA` | Dividers, inactive progress |
| Activity | Accent 6 | `#FFF7E6` | Background of the *Pause and reflect* slide |

- Always pick colours from the **theme swatches**, never a custom RGB. That way, switching palettes (`python build_template.py --palette C1`) restyles every deck.
- Use at most one accent colour per idea. Blue means "this matters", and teal labels or structures.
- The physical-versus-digital colour coding in diagrams follows the animation palette in `resources/media/animations/`.

## 3. Type

- **Inter** is used throughout. It's free from Google Fonts, so install it before editing, otherwise PowerPoint substitutes another font.
- Minimum sizes, so the slides stay readable on a phone:

| Element | Size | Weight |
|---|---|---|
| Slide title | 36 pt (key term 54, section 44, module 48) | Bold |
| Body / bullets | 24–30 pt | Regular |
| Card / step text | ≥ 20 pt | Regular |
| Eyebrow label | 16 pt, all caps | Bold |
| Source / credit / breadcrumb | 12–14 pt | Regular or bold |

- **Nothing the learner must read is smaller than 20 pt.** Sources and credits are the only exception.
- Use sentence case for titles. Eyebrow labels and breadcrumbs are in all caps.
- Bold one or two key words in a line, never a whole paragraph.

## 4. Writing on slides

- **One idea per slide.** If you need a second idea, add a slide. Morph makes the cut feel smooth.
- At most **3 bullets** (4 for learning objectives), and each bullet is at most about 12 words.
- The slide is a cue, and the narration carries the detail. Put the full script in the speaker notes.
- Every number, quote and image carries a **source or credit line** on the same slide.
- Learning objectives start with a Bloom verb in bold (**Describe, Distinguish, Identify, Apply…**).

## 5. Layouts and when to use them

| # | Layout | Use for |
|---|---|---|
| — | **Intro** (3 auto frames + clip) | The start of every module video. Edit the number and title only. The building-and-twin clip on the title frame plays by itself |
| 02 | Learning objectives | Right after the intro |
| 03 | Roadmap | After the objectives, and again at the start of each part (move the blue bar) |
| 04 | Section divider | The start of each part |
| 05 | Key term | Defining one term, with a source |
| 06 | Concept + visual | The default teaching slide |
| 07 | Three cards | Three parallel ideas |
| 08 | Comparison table | Model vs shadow vs twin, standards and so on. At most 4 × 4 |
| 09 | Process (4 steps) | Loops, pipelines, workflows |
| 10 | Big number | One striking statistic |
| 11 | Full-bleed photo | Places, projects and atmosphere. Credit is required |
| 12 | Case study | A real project with where, who, question and outcome |
| 13 | Expert interview | Interview clips, with the name in a lower third |
| 14 | Knowledge check | 1–2 per part. The answer is revealed on click after a pause |
| 15 | Pause and reflect | An activity prompt that tells learners to pause the video |
| 16 | Key takeaways | The end of the module, with a "Next up" card |
| — | **Outro** (3 auto frames) | The end of every module video |
| 17–20 | Title and content, Title only, Intro / outro canvas, Blank | Fallbacks |

Each content slide carries a **breadcrumb** (`M01 · Module · Part 2 of 4`) and a 4-segment **progress bar**, so a learner who jumps into the middle of a video knows where they are.

## 6. Motion

The rule is that motion only **reveals** or **connects**. It never decorates.

- **Transition:** Morph at 0.7 s on every slide. On *Expert interview* slides, use Fade.
  Shapes whose names start with `!!` (for example `!!progress-1`) are matched by Morph across slides. Keep these names when you copy shapes.
- **Builds:** list slides reveal one item per click with *Fade* or *Fade + rise*, 0.5 s.
  Cards and process steps reveal the heading and text together.
- **Knowledge check:** the options are shown, you pause for 3–5 s in the narration, then the click reveals the highlight and the "Correct" tag.
- **Intro (about 5 s, plays by itself):** colour seed → full-screen colour panels → panels collapse to the brand bar while the logos appear → the logos move to the corner, the module number lands and the title rises in.
- **Outro (about 6 s, plays by itself):** next-module teaser → panels expand with "Thank you for watching" → logos.
- Avoid spins, bounces, flies from off-screen, and sounds.
- Morph needs PowerPoint 2019 or Microsoft 365. Older versions fall back to Fade.

## 7. Logos

- Use the official 2026 Chalmers wordmark: purple on light backgrounds, white on dark. Never recolour it.
- The DTCC logo has two versions: `dtcc_on-light` (navy text, tinted facets) and `dtcc_on-dark` (white text).
- The logos appear on the module title slide (top right), in the intro and in the outro. Content slides carry no logos.
- Source files (EPS, PDF and SVG) are in `resources/media/logo/source/`.

## 8. Images and illustrations

- Flat vector illustrations in the theme colours, on white or the Surface colour, with no drop shadows.
- Photos go full-bleed, or in a picture placeholder, with a credit line every time.
- Use icons from a single family with a consistent stroke weight.
- Export at 2× (3840 px wide for full-bleed images) so they stay sharp in a 1080p recording.

## 9. Recording checklist

1. Slide Show → From Beginning, full screen at 1920 × 1080.
2. Let the intro play through without clicking. It advances on its own.
3. Advance content with clicks. Wait about 1 s after each Morph before talking.
4. Hide the cursor (Ctrl+H in Slide Show).
5. Let the outro play through, then stop the recording.
6. Optional: File → Export → Create a Video, using the intro and outro slides only, to get reusable bumpers.

## 10. Rebuilding

```bash
cd resources/templates/pptx
python build_template.py            # writes DT-MOOC-template.potx/.pptx
python build_deck.py                # writes DT-MOOC-sample.pptx
python build_template.py --palette C1   # try another palette (C1–C5, default C5)
```

## 11. Key terms and reading footnotes

Both are placed by the build, never by hand. See `annotate.py`.

- **Key-term chip** (top right, x 1380–1840, y 90–196): Surface card, purple bar, teal **KEY TERM** eyebrow, the term in bold (28 pt, down to 20 pt for long terms). It marks the slide where the narration first **explains** a term, not where it is first name-dropped as a forward reference. It comes in with the slide's Morph (no click), so it costs no recording time. One chip per slide. Titles on a chip slide wrap before x 1350.
- **Reading footnote** (under the title, y 192–218, 14 pt muted): `READING 2.1 · Kritzinger et al. (2018)`, with a small purple tick. The number is the reading's number in that module's `resources/readings.md`. Only where the slide really draws on the source; interview quotes and the campus's made-up figures get no footnote. On the *Key term* layout it goes in the layout's own source line.
- **Sources of truth:** `resources/glossary.yaml` (terms, their slide and definition) and `resources/slide-sources.yaml` (slide → reading). `python resources/tools/course_terms.py` regenerates `GLOSSARY.md` and every module's *Key terms*, and checks that each chip's words are said on its slide and each footnote resolves to a numbered reading. A deck build stops if a chip or footnote can't find its slide.
- A slide on the *Key term* layout gets no chip (it already is one); its reading goes in the layout's source line.
