# Module 3: Slides

`module-03.pptx` is generated. Don't edit it by hand: change `../script.md` or `build_module03.py` and rebuild.

The built `.pptx` is git-ignored: it stays on your machine and the finished deck is shared through PowerPoint.

```bash
cd modules/module-03/slides
python build_module03.py        # -> module-03.pptx
```

It needs python-pptx, lxml, Pillow and ffprobe, and uses the template code in `resources/templates/pptx/` (the intro and outro come from there). It follows `build_module07.py` and `build_module01.py`.

## What the build does

- **Speaker notes** come from `../script.md`. The text under each `[SLIDE: …]` cue goes into that slide's notes, with the camera cue on top.
- **Camera.** Every `[CAM: corner]` slide gets PowerPoint's live camera (Cameo) in the bottom-right corner, at 1504, 832, 384 × 216 on the 1920 × 1080 grid. A `[CAM: full]` line starts its own slide with the camera full screen. `[CAM: off]` slides have no camera. The camera picture used when no camera is connected is `../../module-01/slides/cameo-feed.svg`.
- **Animations.** Each clip in `resources/media/animations/<scene>/render/` becomes its own slide, with alt text. It plays when the slide starts and holds on its last frame; the next clip's poster is that frame, so clicking on is seamless. A scene that spans several script cues takes each clip's camera from its own cue.

## Animations

| Scene | Video | Story |
|---|---|---|
| `m03-meet-sam` | 3.1 | Alex hands the pilot to Sam; three vendors each say "we're your digital twin" |
| `m03-stack` | 3.2 | The five layers rise from the sensors up; Module 1's three parts; which layers each vendor covers |
| `m03-three-kinds-of-data` | 3.3 | BMS, BIM, drawings and the log as live, static and event data; together they say "check AHU-2 first" |
| `m03-one-reading` | 3.3 | One AHU-2 reading: sensor → BMS → gateway → cloud → twin; on site and in the cloud |
| `m03-drifting-sensor` | 3.3 | A 2015 sensor drifts 1.5° and looks normal; placement; Sam's checklist for ~20 points |
| `m03-ai-jobs` | 3.4 | Anomaly on the fan, Monday's heat forecast, a Lab 3 surrogate, a plant-room scan |
| `m03-scan-vs-design` | 3.4 | On the 2035 building site: the weekly scan against the design BIM; a supply duct 120 mm low |
| `m03-wrong-normal` | 3.4 | Trained on drifted data, the model misses a fault the calibrated one catches |
| `m03-platform-jobs` | 3.5 | Sam's mock platform: graph, map, 3D view, data flows; then each lands on the stack |
| `m03-edge-or-cloud` | 3.6 | Lab 2's fume cupboard alarm on site in 2 seconds; 20-building comparison in the cloud overnight |
| `m03-format-vs-meaning` | 3.6 | Six languages, one translator, JSON everywhere; three names for Lab 3 still don't match |
| `m03-sams-pilot` | 3.7 | The pilot, layer by layer, with an owner for each |
