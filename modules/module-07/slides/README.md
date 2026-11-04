# Module 7: Slides

`module-07.pptx` is generated. Don't edit it by hand: change `../script.md` or `build_module07.py` and rebuild.

The built `.pptx` is git-ignored: it stays on your machine and the finished deck is shared through PowerPoint.

```bash
cd modules/module-07/slides
python build_module07.py        # -> module-07.pptx
```

It needs python-pptx, lxml, Pillow and ffprobe, and uses the template code in `resources/templates/pptx/` (the intro and outro come from there).

## What the build does

- **Speaker notes** come from `../script.md`. The text under each `[SLIDE: …]` cue goes into that slide's notes, with the camera cue on top.
- **Camera.** Every `[CAM: corner]` slide gets PowerPoint's live camera (Cameo) in the bottom-right corner, at 1504, 832, 384 × 216 on the 1920 × 1080 grid. A `[CAM: full]` line starts its own slide with the camera full screen. `[CAM: off]` slides have no camera. The camera picture used when no camera is connected is `../../module-01/slides/cameo-feed.svg`.
- **Animations.** Each clip in `resources/media/animations/<scene>/render/` becomes its own slide. It plays when the slide starts and holds on its last frame. The next clip's poster is that same frame, so clicking on is seamless. A scene that spans several script cues takes each clip's camera from its own cue.
- **Boxes animate with their text.** On the card and step slides, each box rises in with its text. When the camera is in the corner, the three cards stop above it.

## Checking a build

1. Open the deck in PowerPoint and play it from the start. The intro and the animation clips should play by themselves.
2. Check that the notes for each slide start with the right camera cue.
3. If you edit the deck in PowerPoint and save it, keep the edits in the build too, or they will be lost on the next rebuild.

## Animations

| Scene | Video | Story |
|---|---|---|
| `m07-alex-week` | 7.2 | Alex's week with an AI assistant, Monday to Friday |
| `m07-decision-ladder` | 7.3 | The AHU-2 night schedule at four levels; Lab 5's fume cupboard at level four |
| `m07-cost-curves` | 7.4 | Sensors, computers, software and coding all getting cheaper |
| `m07-swap-layers` | 7.4 | Sensors, platform and AI model swap out; building, data and ontology stay |
| `m07-policy-map` | 7.5 | EPBD, logbook, passport, Data Act, data spaces and open data all pointing at the twin's data |
| `m07-alex-replay` | 7.6 | Alex's Module 1 call replayed: the fan is fixed before it fails |
