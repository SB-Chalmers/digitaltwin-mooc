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
| `publish.py` | Builds a module straight into the shared OneDrive deck (`~/Library/CloudStorage/OneDrive-Chalmers/module-0N.pptx`). Dry run by default: `python3 publish.py module-00` builds, checks for locks and co-author edits, and writes a slide-by-slide comparison to `~/GitHub/_deck-backups/reports/`. `--write` backs up the shared deck to `~/GitHub/_deck-backups/` and overwrites it in place, so the share link stays. It refuses if the deck is open or was edited by hand since the last publish (`--overwrite-edits` to go ahead anyway) |
| `recording_notes.py` | Rewrites a built deck's speaker notes for recording: only the words to say, a ▶ CLICK cue at every click (before the matching sentence on build slides, where the next clip starts on animation slides), and no stage cues, file names or trims. `publish.py` runs it on every deck it builds; `python3 recording_notes.py deck.pptx` runs it on any deck |
| `check_decks.py` | Layout check for the built decks: `python3 check_decks.py` checks every module and capstone deck |

The logos come from `resources/media/logo/` and are placed as SVG, with PNG fallbacks.

All `.pptx` files in the repository are git-ignored; only the `.potx` template is tracked. Finished decks are shared through PowerPoint.
