# PowerPoint template (Chalmers ACE × DTCC)

| File | What it is |
|---|---|
| `DT-MOOC-template.potx` | The template. Double-click it to start a new deck, or apply it via Design → Browse Themes |
| `DT-MOOC-template.pptx` | The same template as an editable presentation (built locally, not in git) |
| `DT-MOOC-sample.pptx` | A sample deck: the animated intro, one slide per layout, and the animated outro (built locally, not in git) |
| `STYLE_GUIDE.md` | Rules for colour, type, layout, motion and recording |
| `build_template.py` | Builds the template and the sample deck |
| `build_deck.py`, `xmlkit.py` | Shared deck-building code that every `modules/*/slides/build_module0N.py` uses (`pip install python-pptx pillow lxml`) |
| `annotate.py` | Key-term chips and reading footnotes on slides, from `resources/glossary.yaml` and `resources/slide-sources.yaml` |
| `cardfit.py` | Fits text inside the card and step layouts |
| `check_decks.py` | Layout check for the built decks: `python3 check_decks.py` checks every module and capstone deck |

The logos come from `resources/media/logo/` and are placed as SVG, with PNG fallbacks.

All `.pptx` files in the repository are git-ignored; only the `.potx` template is tracked. Finished decks are shared through PowerPoint.
