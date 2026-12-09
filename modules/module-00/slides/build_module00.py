"""Build the Module 0 deck (the course trailer) from script.md.

Speaker notes come from ../script.md: the text under each [SLIDE: …] cue goes into
that slide's notes, with the camera cue on top. [CAM: corner] slides get PowerPoint's
live camera (Cameo) in the bottom-right corner; a [CAM: full] beat gets its own
full-camera slide. Same conventions as the Module 1 and Module 7 decks.

Run:  python build_module00.py      -> module-00.pptx (needs python-pptx, lxml, pillow)
"""
import copy, os, re, sys
from pptx.util import Emu, Pt

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'resources', 'templates', 'pptx'))
from build_deck import Deck, morph_transition, fade_transition  # noqa: E402
from xmlkit import Timeline, emu  # noqa: E402

SCRIPT = os.path.join(HERE, '..', 'script.md')
M = 'M00 · How this course works'
MOR = morph_transition(700)
CAMEO = (1504, 832, 384, 216)  # picture-in-picture camera, same place as in the other modules
FULL = ' · full camera'
CAM = {'full': 'FULL CAMERA', 'corner': 'CAMERA IN CORNER', 'off': 'SLIDE ONLY (voice over)'}


# ------------------------------------------------------------------ script

def parse_script(path=SCRIPT):
    """{slide cue: (camera cue, presenter text)} in script order."""
    out, cue, buf = {}, None, []

    def flush():
        if cue:
            text = '\n\n'.join(p for p in '\n'.join(buf).split('\n\n') if p.strip()).strip()
            cams = re.findall(r'`\[CAM: (\w+)\]`', cue[1]) or re.findall(r'`\[CAM: (\w+)\]`', text)
            if not re.findall(r'`\[CAM: (\w+)\]`', cue[1]):
                text = re.sub(r'^`\[CAM: \w+\]`\s*', '', text)
            text = re.sub(r'`\[CAM: (\w+)\]`', lambda m: f'[switch to {CAM[m.group(1)]}]', text)
            out[cue[0]] = (cams[0] if cams else '', text.strip())

    for line in open(path, encoding='utf-8').read().split('\n'):
        m = re.match(r'\[SLIDE: (.+?)\](.*)', line)
        if m:
            flush(); cue, buf = (m.group(1).strip(), m.group(2)), []
        elif cue and line.strip() == '`[CAM: full]`' and (''.join(buf).strip() or '[CAM:' in cue[1]):
            # a full-camera beat inside a slide gets its own camera slide
            flush(); cue, buf = (f'{cue[0].split(FULL)[0]}{FULL}', ' `[CAM: full]`'), []
        elif line.startswith('## ') or line.strip() == '---':
            flush(); cue, buf = None, []
        elif cue:
            buf.append(line)
    flush()
    return out


SCRIPT_TEXT = parse_script()
DECK = None  # set by build(); notes() adds cameo boxes and full-camera slides to it


def notes(s, cue, extra=''):
    cam, text = SCRIPT_TEXT.get(cue, ('', ''))
    head = f'[{CAM.get(cam, cam.upper())}]' if cam else ''
    s.notes_slide.notes_text_frame.text = '\n'.join(x for x in [head, extra, '', text]).strip()
    if cam == 'corner':
        DECK.cameo(s)
    if cue + FULL in SCRIPT_TEXT and cue + FULL not in DECK.done_full:
        DECK.camera(cue + FULL)


# ------------------------------------------------------------------ deck

class M00(Deck):
    done_full = set()

    def cameo(self, s, box=CAMEO, geom='roundRect'):
        """PowerPoint's live camera (Cameo) where the presenter's picture-in-picture goes.
        Its stand-in image (cameo-feed.svg) is transparent, so nothing shows before the camera does."""
        if not hasattr(self, '_feed'):
            from pptx.opc.package import Part
            from pptx.opc.packuri import PackURI
            blob = open(os.path.join(ROOT, 'modules', 'module-01', 'slides', 'cameo-feed.svg'), 'rb').read()
            self._feed = Part(PackURI('/ppt/media/cameo-feed.svg'), 'image/svg+xml', self.prs.part.package, blob)
        rid = s.part.relate_to(self._feed, 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/image')
        x, y, w, h = (emu(v) for v in box)
        adj = '<a:gd name="adj" fmla="val 6000"/>' if geom == 'roundRect' else ''
        return self.add(s, (
            '<p:pic><p:nvPicPr><p:cNvPr id="0" name="!!camera"/><p:cNvPicPr><a:picLocks noChangeAspect="1"/>'
            '<a:extLst><a:ext uri="{51228E76-BA90-4043-B771-695A4F85340A}">'
            '<alf:liveFeedProps xmlns:alf="http://schemas.microsoft.com/office/drawing/2021/livefeed"/></a:ext></a:extLst>'
            '</p:cNvPicPr><p:nvPr/></p:nvPicPr>'
            '<p:blipFill><a:blip><a:extLst><a:ext uri="{96DAC541-7B7A-43D3-8B79-37D633B846F1}">'
            f'<asvg:svgBlip xmlns:asvg="http://schemas.microsoft.com/office/drawing/2016/SVG/main" r:embed="{rid}"/>'
            '</a:ext></a:extLst></a:blip><a:stretch><a:fillRect/></a:stretch></p:blipFill>'
            f'<p:spPr><a:xfrm><a:off x="{x}" y="{y}"/><a:ext cx="{w}" cy="{h}"/></a:xfrm>'
            f'<a:prstGeom prst="{geom}"><a:avLst>{adj}</a:avLst></a:prstGeom><a:ln><a:noFill/></a:ln></p:spPr></p:pic>'))

    def camera(self, cue):
        """A full-camera beat: the recording cuts to the presenter, so the slide is only a marker."""
        self.done_full.add(cue)
        s = self.slide('20 Blank')
        self.box(s, 'Full camera background', 0, 0, 1920, 1080, 'bg2')
        # nothing under the cameo: anything drawn here shows while the slide transitions in
        self.cameo(s, (0, 0, 1920, 1080), 'rect')
        self.finish(s, fade_transition())
        notes(s, cue)
        return s

    def own_graphics(self, s, height=None):
        """Copy the layout's boxes onto the slide (fresh ids), so they can animate, or be shortened."""
        s._element.set('showMasterSp', '0')
        tree, ids, at = s.shapes._spTree, {}, 2
        nid = self._next_id(s)
        for src in list(s.slide_layout.slide_master.shapes) + list(s.slide_layout.shapes):
            if src.is_placeholder:
                continue
            el = copy.deepcopy(src._element)
            el.xpath('.//p:cNvPr')[0].set('id', str(nid)); ids[src.name] = nid; nid += 1
            if height and src.name in height:
                el.xpath('./p:spPr/a:xfrm/a:ext')[0].set('cy', str(Emu(emu(height[src.name]))))
            tree.insert(at, el); at += 1
        return ids

    def titled(self, layout, title):
        s = self.slide(layout); self.crumb(s, M); s.shapes.title.text = title
        return s

    @staticmethod
    def drop(s, idx):
        """Remove an unused layout placeholder so no empty frame is left on the slide."""
        ph = s.placeholders[idx]; ph._element.getparent().remove(ph._element)


def build(out=os.path.join(HERE, 'module-00.pptx')):
    global DECK
    d = DECK = M00()
    d.intro('00', 'How This Course Works', 'Sanjay Somanath · Chalmers ACE')
    d.prs.slides[-1].notes_slide.notes_text_frame.text = 'Intro plays automatically. Then cut to full camera.'
    d.camera('Module 0 intro' + FULL)

    # Who it's for: each card rises with its text and stops above the corner camera
    s = d.titled('07 Three cards', 'Who it’s for')
    d.fill(s, 20, 'No coding needed. If you know roughly what BIM is, you’re fine.')
    g = d.own_graphics(s, {f'Card {i}': 460 for i in (1, 2, 3)})
    tl = Timeline()
    for i, (h, t) in enumerate([('You run buildings', 'Facility managers'),
                                ('You design or build them', 'Architects, BIM specialists and twin developers'),
                                ('You plan or study cities', 'City planners, students and researchers')]):
        a = d.fill(s, 21 + i * 2, h); bb = d.fill(s, 22 + i * 2, t)
        l, t, w = bb.left, bb.top, bb.width  # set the whole frame, or PowerPoint puts the box at 0,0 with no width
        bb.left, bb.top, bb.width, bb.height = l, t, w, Emu(emu(770)) - t
        box = [dict(spid=g[f'Card {i + 1}{k}'], kind='fly-up') for k in ('', ' rule', ' icon') if f'Card {i + 1}{k}' in g]
        tl.click(*box, dict(spid=a.shape_id, kind='fly-up'), dict(spid=bb.shape_id, kind='fly-up', delay=120))
    d.finish(s, MOR, tl); notes(s, 'Who it\'s for')

    # Who you'll meet: the course cast (m01-meet-the-cast), one clip per person, each autoplays
    import glob, importlib.util
    spec = importlib.util.spec_from_file_location('b01', os.path.join(ROOT, 'modules', 'module-01', 'slides', 'build_module01.py'))
    b01 = importlib.util.module_from_spec(spec); spec.loader.exec_module(b01)
    from pptx.oxml import parse_xml
    clips = sorted(glob.glob(os.path.join(b01.ANIM, 'm01-meet-the-cast', 'render', 'm01-meet-the-cast-0[0-9].mp4')))
    says = ['', 'Sam builds its digital twin.', 'And Robin plans district heating for the city.']
    if not os.path.exists(b01.BLANK):
        from PIL import Image
        Image.new('RGB', (64, 26), 'white').save(b01.BLANK)
    for k, clip in enumerate(clips):
        s = d.titled('18 Title only', 'Who you’ll meet along the way')
        poster = clips[k - 1].replace('.mp4', '.png') if k else b01.BLANK
        mv = s.shapes.add_movie(clip, *(Emu(emu(x)) for x in b01.CANVAS), poster_frame_image=poster, mime_type='video/mp4')
        mv.name = f'Animation m01-meet-the-cast clip {k + 1}'
        mv._element.nvPicPr.cNvPr.set('descr', f'Animation: Who you’ll meet along the way (part {k + 1} of {len(clips)})')
        for t in s._element.findall('{http://schemas.openxmlformats.org/presentationml/2006/main}timing'):
            s._element.remove(t)
        if k == 0:
            s._element.append(parse_xml(f'<p:wrap {b01.NS}>{MOR}</p:wrap>')[0])
        s._element.append(parse_xml(b01.autoplay_timing(mv.shape_id, b01.clip_ms(clip))))
        notes(s, 'Who you\'ll meet', f'Clip {k + 1} of {len(clips)} plays by itself.' +
              (f' Click to this slide as you say: “{says[k]}”' if k else ''))

    # What you'll be able to do: the course outcomes in plain words (LO1-LO9)
    s = d.titled('02 Learning objectives', 'By the end of the course you can…')
    ob = d.fill(s, 1, [[('Explain ', True), ('what a digital twin is, and what it isn’t', False)],
                       [('Judge ', True), ('when a twin is worth building', False)],
                       [('Design ', True), ('an ontology for one', False)],
                       [('Scope ', True), ('a real project, from why to who builds it', False)],
                       [('Analyse ', True), ('where AI fits in a twin', False)]])
    tl = Timeline()
    for i in range(5):
        tl.click(dict(spid=ob.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'What you\'ll be able to do')

    # Seven weeks: one tile per module, built in the four groups the narration names
    s = d.titled('18 Title only', 'Seven weeks, one module a week')
    weeks = ['Introduction & context', 'Understanding digital twin concepts', 'Technologies & platforms',
             'Spatial data & multi-scale twins', 'Data, ontologies & integration',
             'Expert perspectives & implementation', 'Future trends & wrap-up']
    tags = {5: 'Capstone 1 out', 6: 'C1 due · C2 out', 7: 'Capstone 2 due'}
    tiles = []
    for i, name in enumerate(weeks):  # one row per week; the capstone weeks get a tag on the right
        y = 240 + i * 100
        t = d.box(s, f'Week {i + 1}', 80, y, 1300, 84, 'bg2', inset=36, anchor='ctr',
                  text=[[(f'Week {i + 1}    ', True), (name, False)]], text_style=dict(size=26, col='tx1'))
        r = d.box(s, f'Week {i + 1} rule', 80, y, 12, 84, 'accent1' if i < 4 else 'accent2')
        parts = [dict(spid=t, kind='fly-up'), dict(spid=r, kind='fly-up')]
        if i + 1 in tags:
            parts.append(dict(spid=d.box(s, f'Week {i + 1} tag', 1410, y + 14, 360, 56, 'accent1', geom='roundRect',
                                         text=tags[i + 1], anchor='ctr', algn='ctr', inset=8,
                                         text_style=dict(size=20, bold=True, col='bg1')), kind='fade', delay=200))
        tiles.append(parts)
    tl = Timeline()
    for group in ([0, 1], [2, 3, 4], [5], [6]):  # what a twin is / tech, spatial, ontologies / experts / the future
        tl.click(*[p for i in group for p in tiles[i]])
    d.finish(s, MOR, tl); notes(s, 'Seven weeks')

    # How a week works
    s = d.titled('09 Process (4 steps)', 'How a week works')
    tl = Timeline()
    for i, (h, t) in enumerate([('Watch', 'A few short videos, about 30 minutes'), ('Read', 'About an hour'),
                                ('Discuss', 'One question in the forum'), ('Quiz', 'Five questions')]):
        a = d.fill(s, 21 + i, h); bb = d.fill(s, 31 + i, t)
        tl.click(dict(spid=a.shape_id, kind='fly-up'), dict(spid=bb.shape_id, kind='fly-up', delay=120))
    d.finish(s, MOR, tl); notes(s, 'How a week works')

    # 3 to 4 hours a week
    s = d.slide('10 Big number'); d.crumb(s, M)
    n = d.fill(s, 10, '3–4 h'); s.shapes.title.text = 'a week, for seven weeks'
    d.fill(s, 12, 'Plus 4–6 hours in total for the two capstones, in weeks 5 to 7')
    d.drop(s, 11)
    tl = Timeline().auto(dict(spid=n.shape_id, kind='zoom', dur=600, delay=200)) \
                   .auto(dict(spid=s.shapes.title.shape_id, kind='fade', dur=500))
    d.finish(s, MOR, tl); notes(s, '3 to 4 hours a week')

    # How you're assessed
    s = d.titled('08 Comparison table', 'How you’re assessed')
    rows = [['', 'Weight', 'When'],
            ['Quizzes (5 questions, 3 tries)', '40%', 'Weeks 1–5 and 7'],
            ['Capstone 1: ontology design', '25%', 'Out week 5, due end of week 6'],
            ['Capstone 2: project specification', '30%', 'Out week 6, due end of week 7'],
            ['Forum and week-6 reflection', '5%', 'Through the course']]
    tbl = s.placeholders[10].insert_table(len(rows), len(rows[0])).table
    for c, wd in enumerate((760, 260, 740)):
        tbl.columns[c].width = Emu(emu(wd))
    for row in tbl.rows:
        row.height = Emu(emu(100))
    for r, row in enumerate(rows):
        for c, val in enumerate(row):
            cell = tbl.cell(r, c); cell.text = val
            for p in cell.text_frame.paragraphs:
                for run in p.runs:
                    run.font.size = Pt(22); run.font.bold = (r == 0 or c == 0)
    d.finish(s, MOR); notes(s, 'How you\'re assessed')

    # To get the certificate
    s = d.titled('06 Concept + visual', 'To get the certificate')
    d.drop(s, 10)
    b = d.fill(s, 1, ['Do all six graded quizzes', 'Hand in both capstones', 'Submit the week-6 reflection',
                      [('Score 70% ', True), ('or more overall', False)]])
    tl = Timeline()
    for i in range(4):
        tl.click(dict(spid=b.shape_id, para=i, kind='fade'))
    d.finish(s, MOR, tl); notes(s, 'To get the certificate')

    d.outro('01', 'Introduction & Context')
    d.prs.slides[-3].notes_slide.notes_text_frame.text = 'Outro plays automatically. Next up: Module 1.'
    d.prs.save(out)
    return out, len(d.prs.slides)


if __name__ == '__main__':
    print(build())
