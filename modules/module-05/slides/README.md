# Module 5 slides

`module-05.pptx` is built by `build_module05.py` from `../script.md` and the animations in
`resources/media/animations/m05-*/render/`. Run `python build_module05.py` (needs python-pptx, lxml, pillow and ffprobe).

The built `.pptx` is git-ignored: it stays on your machine and the finished deck is shared through PowerPoint.

- Speaker notes come from the `[SLIDE: …]` cues in the script, with the camera cue on top.
- Every animation clip is its own slide; it plays by itself and holds on its last frame. Click to the next clip as you say the line in the notes.
- `[CAM: corner]` slides get a live Cameo box in the bottom-right corner; each `[CAM: full]` beat gets its own full-camera slide.
- Videos 5.1–5.8, then the outro. The Capstone 1 videos are in their own deck in `modules/capstones/slides/`.
- Animations used: one-room-three-names, integration, what-is-ontology, ontologies-bend, tables-or-tasks, five-steps, from-processes, reading-an-erd, dont-start-from-scratch, process-centric, services-and-domains, mock-platform, etl, data-quality, batch-streaming, ai-grounded, ai-drafts-you-check. Not used: one-fan-three-names (old AHU-2 hook), versions. same-steps-elsewhere is used in the capstone deck.
