# Module 2 slides

`module-02.pptx` is built from `../script.md` and the animations in `resources/media/animations/m02-*`:

The built `.pptx` is git-ignored: it stays on your machine and the finished deck is shared through PowerPoint.

```bash
python build_module02.py      # needs python-pptx, lxml, pillow and ffprobe
```

It follows `modules/module-01/slides/build_module01.py`: the template's Morph intro and outro, speaker notes from the script with the camera cue on top, PowerPoint's live Cameo camera on every `[CAM: corner]` slide, a full-camera slide for every `[CAM: full]` beat, and one slide per animation clip (it plays by itself and holds; the next clip's poster is the previous clip's last frame).

One difference: a full-camera beat at the end of an animated cue is placed after the scene's last clip, not after its first.
