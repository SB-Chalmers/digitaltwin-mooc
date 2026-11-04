"""Key-term chips and reading footnotes, shared by every module deck.

Sources of truth
  resources/glossary.yaml                     key terms: which slide (script cue) shows which chip
  resources/slide-sources.yaml                reading footnotes: which slide cites which reading
  modules/module-NN/resources/readings.md     readings, numbered, each with  <!-- ref: key | Short cite -->

A module builder calls  deck.annotate(slide, cues)  once per slide (the shared notes() helper does it).
Nothing is placed by hand, so the decks, GLOSSARY.md and the reading lists can't drift apart.

Design (STYLE_GUIDE.md §5a)
  chip      top right, ends at x 1840, y 90-196, as wide as the term (one line, 28/24/20 pt);
            the title beside it steps down from 36 pt (to 28 pt at most) if it would run into it: Surface card, purple bar, teal KEY TERM eyebrow, term in bold.
            No click: it comes in with the slide's Morph. Named !!key-term so Morph holds it still
            across the clip slides of one animation.
  footnote  under the title, y 192-218, 14 pt muted (below the subtitle, y 258-284, when the slide has one): "READING 2.1 · Kritzinger et al. (2018)".
            On the Key term layout it goes into the layout's own Source placeholder.
"""
import os, re
import yaml

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
GLOSSARY = os.path.join(ROOT, 'resources', 'glossary.yaml')
SOURCES = os.path.join(ROOT, 'resources', 'slide-sources.yaml')

CHIP = (1380, 90, 460, 106)
FOOT = (80, 192, 1280, 26)
MAX_CHIP_CHARS = 28


def readings(module):
    """{key: (number, short cite)} from modules/module-NN/resources/readings.md."""
    p = os.path.join(ROOT, 'modules', f'module-{int(module):02d}', 'resources', 'readings.md')
    out = {}
    if os.path.exists(p):
        for m in re.finditer(r'^\*\*(\d+)\. .*?<!-- ref: (\w+) \| (.+?) -->', open(p, encoding='utf-8').read(), re.M):
            out[m.group(2)] = (int(m.group(1)), m.group(3).strip())
    return out


def glossary():
    return yaml.safe_load(open(GLOSSARY, encoding='utf-8'))['terms']


def slide_sources():
    return yaml.safe_load(open(SOURCES, encoding='utf-8')) or {}


EM = 0.98  # average Inter Bold character width, in px per pt, on the 1920 grid (measured)


def chip_size(label):
    """(font pt, chip width px) so the term fits on one line."""
    n = len(label)
    if n > MAX_CHIP_CHARS:
        raise ValueError(f'Key term "{label}" is too long for a chip ({n} > {MAX_CHIP_CHARS}); give it a shorter label')
    size = 28 if n <= 16 else 24 if n <= 22 else 20
    return size, max(340, int(n * 1.2 * size) + 80)  # a little wider than EM: never wrap the term


def title_size(text, avail):
    """36 pt if the title fits on one line next to the chip, else the largest size down to 28 pt."""
    n = max(len(text), 1)
    return max(28, min(36, int(avail / (n * EM * 1.05))))  # 5% headroom


class Annotations:
    def __init__(self, module):
        self.module = int(module)
        self.refs = readings(module)
        self.chips = {}
        for t in glossary():
            if t['module'] == self.module and t.get('chip', True):
                if t['slide'] in self.chips:
                    raise ValueError(f'Two chips on one slide ({t["slide"]}): {self.chips[t["slide"]]} and {t["term"]}. '
                                     'Set chip: false on one of them.')
                self.chips[t['slide']] = t.get('label', t['term'])
        self.cites = {}
        for cue, key in (slide_sources().get(f'module-{self.module:02d}') or {}).items():
            if key not in self.refs:
                raise KeyError(f'Module {self.module}: slide "{cue}" cites "{key}", which is not in readings.md')
            self.cites[cue] = key
        self.used_chips, self.used_cites = set(), set()
        self.warnings = []

    def footnote_text(self, key):
        n, cite = self.refs[key]
        return f'Reading {self.module}.{n} · {cite}'

    def for_cues(self, cues):
        """(cue, chip text) and (cue, reading key) for the first cue that has one."""
        chip = next(((c, self.chips[c]) for c in cues if c in self.chips), (None, None))
        cite = next(((c, self.cites[c]) for c in cues if c in self.cites), (None, None))
        return chip, cite

    def report(self):
        """Chips and footnotes that never found their slide: a typo in a cue, or a slide the deck doesn't build."""
        missing = [f'chip "{t}" (slide "{c}")' for c, t in self.chips.items() if c not in self.used_chips]
        missing += [f'footnote "{k}" (slide "{c}")' for c, k in self.cites.items() if c not in self.used_cites]
        return missing


def fit_title(s, ann, chip_left=None, term=None):
    """Keep a top-of-slide title on one line: narrow it beside a chip, then step it down from 36 pt (28 pt at most).
    Every slide goes through here, chip or not, so a long title never wraps into the content under it."""
    from pptx.util import Emu, Pt
    from xmlkit import emu
    title = s.shapes.title
    if title is None or not title.has_text_frame or not title.text_frame.text.strip():
        return
    if abs(title.top / 6350 - 100) > 2:  # only the standard title bar at y 100 (not cover or section titles)
        return
    # always write the whole frame: a width alone writes an xfrm with no offset or height, which
    # PowerPoint reads as a box at the top-left corner (LibreOffice hides this)
    l, t, w, h = title.left, title.top, title.width, title.height
    avail = (chip_left - 40 - l / 6350) if chip_left is not None else w / 6350  # EMU -> px on the 1920 grid
    title.left, title.top, title.width, title.height = l, t, Emu(emu(avail)), h
    text = title.text_frame.text
    tsize = title_size(text, avail)
    if len(text) * EM * 1.05 * tsize > avail:
        ann.warnings.append(f'title "{text}" wraps' + (f' next to the chip "{term}"' if term else '') + ': shorten it')
    if tsize < 36:
        for p in title.text_frame.paragraphs:
            for r in p.runs:
                r.font.size = Pt(tsize)


def apply(deck, s, cues, ann):
    """Add the chip and/or footnote that belong to these script cues. Returns (term, reading key)."""
    from pptx.util import Emu, Pt
    from xmlkit import emu
    cues = cues if isinstance(cues, list) else [cues]
    (chip_cue, term), (cite_cue, key) = ann.for_cues(cues)
    x = None
    if term:
        ann.used_chips.add(chip_cue)
    if term and s.slide_layout.name != '05 Key term':  # that layout is a key-term slide already
        size, w = chip_size(term)
        x, y, h = CHIP[0] + CHIP[2] - w, CHIP[1], CHIP[3]
        deck.box(s, '!!key-term', x, y, w, h, 'bg2', geom='roundRect')
        deck.box(s, '!!key-term-bar', x, y, 10, h, 'accent1')
        deck.box(s, '!!key-term-label', x + 34, y + 14, w - 44, 26, None, text='Key term',
                 text_style=dict(size=14, bold=True, col='accent2', caps=True, spc=1))
        deck.box(s, '!!key-term-text', x + 34, y + 44, w - 44, h - 50, None, text=term, anchor='t',
                 text_style=dict(size=size, bold=True, col='tx1'))
    fit_title(s, ann, chip_left=x if (term and s.slide_layout.name != '05 Key term') else None, term=term)
    if key:
        ann.used_cites.add(cite_cue)
        text = ann.footnote_text(key)
        # one source line per slide: drop any hand-made one
        for sh in list(s.shapes):
            if sh.name == 'Source' and not sh.is_placeholder:
                sh._element.getparent().remove(sh._element)
        src_ph = next((p for p in s.placeholders if p.placeholder_format.idx == 12), None) \
            if s.slide_layout.name == '05 Key term' else None
        if src_ph is not None:  # Key term layout has its own source line
            src_ph.text_frame.text = text
        else:
            x, y, w, h = FOOT
            # a subtitle (or any other text) in the footnote band pushes the footnote below it
            for sh in s.shapes:
                if sh.is_placeholder and sh.placeholder_format.idx in (0, 50):  # title, eyebrow
                    continue
                if sh.name.startswith('!!') or not sh.has_text_frame or not sh.text_frame.text.strip():
                    continue
                top, bot = sh.top / 6350, (sh.top + sh.height) / 6350
                if top < y + h and bot > y and sh.left / 6350 < x + w:
                    y = max(y, int(bot) + 8)
            deck.box(s, '!!reading', x, y, 6, h, 'accent1')
            deck.box(s, 'Reading footnote', x + 16, y, w, h, None, text=text.upper().split(' · ')[0] + ' · ' +
                     text.split(' · ', 1)[1], anchor='ctr',
                     text_style=dict(size=14, col='tx2'))
    return term, key
