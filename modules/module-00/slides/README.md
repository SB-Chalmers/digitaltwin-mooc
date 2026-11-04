# Module 0: Slides

`module-00.pptx` is generated. Don't edit it by hand: change `../script.md` or `build_module00.py` and rebuild.

The built `.pptx` is git-ignored: it stays on your machine and the finished deck is shared through PowerPoint.

```bash
cd modules/module-00/slides
python build_module00.py        # -> module-00.pptx
```

It needs python-pptx, lxml and Pillow, and uses the template code in `resources/templates/pptx/` (the intro and outro come from there; the outro points on to Module 1).

## What the build does

- **Speaker notes** come from `../script.md`. The text under each `[SLIDE: …]` cue goes into that slide's notes, with the camera cue on top.
- **Camera.** Every `[CAM: corner]` slide gets PowerPoint's live camera (Cameo) in the bottom-right corner, at 1504, 832, 384 × 216 on the 1920 × 1080 grid, like the other modules. A `[CAM: full]` line starts its own full-camera slide. `[CAM: off]` slides have no camera.
- **Builds.** The cards, outcomes, weekly steps and certificate list come in on click. The seven weeks come in four groups, matching the narration (weeks 1–2, 3–5, 6, 7), with the capstone tags on weeks 5 to 7.
