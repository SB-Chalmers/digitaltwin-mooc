"""Fit the text inside the card and step layouts ('07 Three cards', '09 Process (4 steps)').

Both layouts leave room for a two-line heading. fit() runs on every slide when it is finished:
when no heading on the slide wraps, the text moves up under the headings, and when a text
still won't fit its card (for example when the cards are shortened above the corner camera),
the text on that slide steps down in size, all cards together, to no less than MIN_PT.
problems() is the check that check_decks.py runs on the built decks.

Text widths are estimated from the measured Inter average (EM) plus a 10% margin, because
PowerPoint on the Mac wraps a little sooner than the average suggests.
"""
from pptx.util import Pt
from annotate import EM

PX = 6350            # EMU per px on the 1920 grid
MARGIN = 1.1         # wide words wrap sooner than the average width
LINE = dict(heading=1.2 * 0.9, text=1.2)   # line height per pt in px/2: headings are set at 90%
GAP = 24             # px between the last heading line and the text
PAD = 24             # px kept clear at the bottom of the card
MIN_PT = 18


def layout_pt(ph, default=22):
    sz = ph._element.xpath('.//a:lstStyle/a:lvl1pPr/a:defRPr/@sz')
    return int(sz[0]) / 100 if sz else default


def run_pt(ph, default):
    sizes = [r.font.size.pt for p in ph.text_frame.paragraphs for r in p.runs if r.font.size]
    return max(sizes) if sizes else default


def lines(text, pt, w):
    """Greedy word wrap."""
    n = 0
    for para in text.split('\n'):
        n += 1; cur = ''
        for word in para.split():
            trial = (cur + ' ' + word).strip()
            if cur and len(trial) * EM * MARGIN * pt > w:
                n += 1; cur = word
            else:
                cur = trial
    return n


def height(text, pt, w, kind):
    return lines(text, pt, w) * pt * 2 * LINE[kind]


def cards(s):
    """[(heading, text, card bottom px)] for the filled cards on a card or step slide."""
    lay = {ph.placeholder_format.idx: ph for ph in s.slide_layout.placeholders}
    names = {ph.name: ph for ph in lay.values()}
    shapes = {sh.name: sh for sh in s.slide_layout.shapes}
    shapes.update({sh.name: sh for sh in s.shapes})       # own_graphics copies win (they may be shortened)
    out = []
    for ph in s.placeholders:
        lp = lay.get(ph.placeholder_format.idx)
        if lp is None or not lp.name.endswith(' heading') or not ph.text_frame.text.strip():
            continue
        stem = lp.name[:-len(' heading')]                  # 'Card 1' or 'Step 1'
        body_l = names.get(stem + ' text')
        card = shapes.get(stem) or shapes.get(stem + ' card')
        if body_l is None or card is None:
            continue
        body = next((b for b in s.placeholders if b.placeholder_format.idx == body_l.placeholder_format.idx), None)
        if body is None:
            continue
        out.append((ph, body, (card.top + card.height) / PX))
    return out


def _place(ph, top, bottom):
    l, w = ph.left, ph.width
    ph.left, ph.top, ph.width, ph.height = l, int(top * PX), w, int((bottom - top) * PX)


def fit(s):
    cs = cards(s)
    if not cs:
        return
    lay = {ph.placeholder_format.idx: ph for ph in s.slide_layout.placeholders}
    hpt = layout_pt(lay[cs[0][0].placeholder_format.idx], 28)
    tpt = layout_pt(lay[cs[0][1].placeholder_format.idx], 22)
    tall = max(height(h.text_frame.text, hpt, h.width / PX, 'heading') for h, _, _ in cs)
    for h, b, card in cs:
        top = min(b.top / PX, h.top / PX + tall + GAP)
        _place(b, top, min((b.top + b.height) / PX, card - PAD))
    pt = run_pt(cs[0][1], tpt)
    while pt > MIN_PT and any(height(b.text_frame.text, pt, b.width / PX, 'text') > b.height / PX for _, b, _ in cs):
        pt -= 1
    if pt != run_pt(cs[0][1], tpt):
        for _, b, _ in cs:
            for p in b.text_frame.paragraphs:
                for r in p.runs:
                    r.font.size = Pt(pt)


def problems(s):
    """[(kind, message)]: a heading that runs into its text, or text that runs out of its box or card."""
    out = []
    cs = cards(s)
    if not cs:
        return out
    lay = {ph.placeholder_format.idx: ph for ph in s.slide_layout.placeholders}
    for h, b, card in cs:
        hpt = run_pt(h, layout_pt(lay[h.placeholder_format.idx], 28))
        tpt = run_pt(b, layout_pt(lay[b.placeholder_format.idx], 22))
        ht, bt = h.text_frame.text, b.text_frame.text
        if h.top / PX + height(ht, hpt, h.width / PX, 'heading') > b.top / PX + 2:
            out.append(('card', f'heading {ht!r} runs into its text ({lines(ht, hpt, h.width / PX)} lines at {hpt:.0f} pt)'))
        end = b.top / PX + height(bt, tpt, b.width / PX, 'text')
        limit = min((b.top + b.height) / PX, card - PAD / 2)
        if end > limit + 2:
            out.append(('card', f'text {bt[:40]!r} runs {end - limit:.0f} px out of its card ({tpt:.0f} pt)'))
    return out
