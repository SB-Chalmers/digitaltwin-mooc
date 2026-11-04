# Course Resources

Shared material used by every module.

```
resources/
├── glossary.yaml        key terms: the source for GLOSSARY.md, the readings' "Key terms" and the key-term chips on slides
├── slide-sources.yaml   reading footnotes: which slide cites which reading
├── images/              reference figures from the literature (Kritzinger, Klar et al.)
├── references/          local copies of the cited papers and standards (git-ignored, not published)
├── media/
│   ├── logo/            Chalmers and DTCC logos (SVG and PNG, with sources)
│   └── animations/      animated scenes, rendered to MP4 for the decks (see its README)
├── templates/
│   └── pptx/            slide template, style guide and the shared deck-building code (see its README)
└── tools/
    └── course_terms.py  writes GLOSSARY.md and the readings' key terms, and checks chips and footnotes
```

## Key terms and footnotes

Don't edit `GLOSSARY.md` or the "Key terms" sections of the readings by hand. Change `glossary.yaml` or `slide-sources.yaml`, then run:

```bash
python resources/tools/course_terms.py           # regenerate
python resources/tools/course_terms.py --check   # check only
```

Rebuild the affected module decks afterwards so the chips and footnotes match.

## Copyright

The figures in `images/` belong to their authors and publishers and are not covered by the course licence. The PDFs in `references/` stay on the course team's machines: the folder is git-ignored. See [`LICENSE.md`](../LICENSE.md).
