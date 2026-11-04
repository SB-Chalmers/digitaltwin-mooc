# Slide animations

Animated illustrations for the module decks. Each one is designed as an SVG scene in HTML, rendered frame by frame to MP4, and embedded in the `.pptx`.

```
animations/
  _shared/      timeline.js (easing, preview player), stage.css (palette C5, Inter), render.js, stills.js
  _kit/         the shared cast and props: alex.js (Alex, Sam, Robin), platform.js (the mock twin platform),
                district.js (the city map, Module 4), kit.js, kit.css; mkscene.sh starts a new scene
  course-brand/ the course intro and outro, and the building-and-twin clip on each module's title slide
  m01-meet-alex/
    index.html  the scene's SVG
    scene.js    render(t) and the clip list
    render/     the MP4 clips and end-frame PNGs (generated)
```

## How a scene works

- The canvas is **1760 × 720**, the content area of a slide below the title (placed at x 80, y 240 on the 1920 × 1080 grid).
- Keep the **bottom-right 420 × 160** of the canvas (the presenter camera corner) and the bottom 120 px of the slide free of anything essential.
- `render(t)` draws the whole frame from the time `t` alone, so any frame can be rendered by itself.
- A scene is split into **clips**, one per click in the deck. Each clip starts on the previous clip's last frame, so they join without a jump, and the last frame holds while you talk.
- Colours come from the slide palette (C5). Amber is for shapes and alerts only, never for text.
- Text that learners must read is at least 30 px; 24 px only for secondary labels (axes, units, captions). Headlines stay at 36–56 px. (Sanjay, 31 Oct 2026: the rule follows practice in Modules 2–7.)
- Motion only reveals or connects: fade and rise, grow, zoom, and dotted links. No spins or bounces.

## Preview and render

Open `index.html` in a browser: each clip plays and holds, and a click or space plays the next one.

```bash
cd resources/media/animations
node _shared/render.js m01-meet-alex --stills      # writes m01-meet-alex/render/*.mp4 (+ .png)
```

This needs Node with Playwright (`npm i -D playwright && npx playwright install chromium`), ffmpeg and the Inter font. The output is 30 fps at 2× scale (3520 × 1440), so it stays sharp in a 4K screen recording.

## In the deck

Each clip is inserted as a video that fills the content area, set to **Play: on click** (or automatically for the first clip). A clip's poster frame is the previous clip's end frame (`.png`), so nothing jumps before it plays.
