# Contributing to the Digital Twin MOOC

Thanks for helping improve the course. Corrections, better examples, broken links and accessibility fixes are all welcome. Please open an issue first for anything larger than a small fix, so we can agree on it before you put in the work.

## How to contribute

1. Fork the repository and create a branch for your change.
2. Make the change, keeping to the conventions below.
3. Open a pull request that says what you changed and why.

## Where things live

- `SYLLABUS.md`, `LEARNING_OUTCOMES.md`: the course plan, outcomes and assessment.
- `GLOSSARY.md`: the course's key terms. Use these words, and add new terms here.
- `modules/module-0N/`: one folder per module.
  - `README.md`: overview, videos, activities and how the module connects to the others.
  - `script.md`: the video script, with `[SLIDE]` and `[CAM]` cues.
  - `resources/`: readings and quizzes.
  - `slides/`: the Python script that builds the deck (`module-0N.pptx`). Built `.pptx` files are git-ignored; the decks are shared through PowerPoint.
- `modules/capstones/`: the capstone videos and starter kits.
- `resources/templates/pptx/`: the slide template, `STYLE_GUIDE.md` and the shared build scripts.
- `resources/media/animations/`: the animated scenes embedded in the decks.

## Conventions

- **The case.** Every module follows the same campus and cast: Alex (facility manager), Sam (digital twin developer) and Robin (city energy planner), all they/them. Keep names, rooms, dates and figures consistent with the existing scripts.
- **Scripts.** Short sentences, first person, plain language. Explain a technical term the first time it appears. No hype.
- **Slides.** Don't edit a `.pptx` by hand: change the module's build script and rebuild, so the deck stays in step with the script. See `resources/templates/pptx/STYLE_GUIDE.md`.
- **Sources.** Readings and claims must cite real, traceable sources.

## Licence

By contributing, you agree that your content is licensed under CC BY 4.0 and your code under MIT, as described in [`LICENSE.md`](LICENSE.md).
