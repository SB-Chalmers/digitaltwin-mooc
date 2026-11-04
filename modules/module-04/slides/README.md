# Module 4 slides

`module-04.pptx` is built from `../script.md` and the animations in `resources/media/animations/m04-*`:

The built `.pptx` is git-ignored: it stays on your machine and the finished deck is shared through PowerPoint.

```bash
python build_module04.py      # needs python-pptx, lxml, pillow and ffprobe
```

It follows `modules/module-02/slides/build_module02.py`: the template's Morph intro and outro, speaker notes from the script with the camera cue on top, PowerPoint's live Cameo camera on every `[CAM: corner]` slide, a full-camera slide for every `[CAM: full]` beat, and one slide per animation clip (it plays by itself and holds; the next clip's poster is the previous clip's last frame).

The m04 scenes use the shared kit (`_kit/alex.js` for Alex, Sam and Robin, `_kit/platform.js` for the mock platform) plus `_kit/district.js`, a flat top-down map of the city around the campus with the heat network and a heat-density grid.
