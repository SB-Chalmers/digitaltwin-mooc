"""Build a module deck from the DT MOOC template.

Every deck gets the same animated intro (3 auto-advancing Morph frames, with a
rendered building-and-twin clip on the title frame) and
outro (3 frames), with content slides in between. Content slides use the named
layouts from DT-MOOC-template.pptx and Morph transitions; list-style slides
build on click.

Run:  python build_deck.py            -> sample deck showing every layout
"""
import copy, os
from PIL import Image
from pptx import Presentation
from pptx.oxml import parse_xml
from pptx.util import Pt, Emu

import build_template as bt
import cardfit
from xmlkit import emu, NS, shape, picture, morph_transition, fade_transition, Timeline

HERE = bt.HERE
COURSE = 'Digital Twins in Architecture, Engineering & Construction'
P_NS = 'http://schemas.openxmlformats.org/presentationml/2006/main'

# Building-and-twin clips for the intro, rendered by resources/media/animations/course-brand/render.js:
# 'build' plays once, then 'loop' (the data flowing both ways) repeats until the slide ends
HERO = os.path.join(HERE, '..', '..', 'media', 'animations', 'course-brand', 'render', 'twin-hero-{}.mp4')
HERO_BOX = (1190, 285, 680, 440)  # = HERO_BOX in course-brand/hero.js
HERO_MS = dict(build=3600, loop=4000)


class Deck:
    def __init__(self, template=os.path.join(HERE, 'DT-MOOC-template.pptx')):
        self.prs = Presentation(template)
        self.layouts = {l.name: l for l in self.prs.slide_layouts}
        self.logos = bt.make_logos()

    # ------------------------------------------------- key terms, footnotes
    ann = None  # an annotate.Annotations(module); set by the module builder

    def use_annotations(self, module):
        import annotate
        self.ann = annotate.Annotations(module)
        return self.ann

    def annotate(self, s, cues):
        """Key-term chip and reading footnote for the slide built from these script cues (see annotate.py)."""
        if self.ann is None:
            return None, None
        import annotate
        return annotate.apply(self, s, cues, self.ann)

    def check_annotations(self):
        """Fail the build if a glossary chip or a footnote never found its slide."""
        if self.ann is not None:
            for w in dict.fromkeys(self.ann.warnings):
                print('warning:', w)
            missing = self.ann.report()
            if missing:
                raise SystemExit('Not placed (check the cue names): ' + '; '.join(missing))

    # -------------------------------------------------------------- basics
    def slide(self, layout):
        return self.prs.slides.add_slide(self.layouts[layout])

    @staticmethod
    def _next_id(s):
        return max([sh.shape_id for sh in s.shapes] + [1]) + 1

    def add(self, s, xml):
        el = parse_xml(f'<p:wrap {NS}>{xml}</p:wrap>')[0]
        sid = self._next_id(s)
        el.find('.//{http://schemas.openxmlformats.org/presentationml/2006/main}cNvPr').set('id', str(sid))
        s.shapes._spTree.append(el)
        return sid

    def box(self, s, name, *a, **k):
        return self.add(s, shape(0, name, *a, user_drawn=False, **k))

    def logo(self, s, key, variant, x, y, h, name=None):
        path, size = self.logos[(key, variant)]
        _, rid = s.part.get_or_add_image_part(path)
        return self.add(s, picture(0, name or f'!!logo-{key}', rid, x, y, h * size[0] / size[1], h, user_drawn=False,
                                   svg_rid=bt.add_svg(s.part, path), descr=bt.LOGO_ALT[key]))

    @staticmethod
    def fill(s, idx, lines):
        ph = s.placeholders[idx]
        tf = ph.text_frame
        lines = lines if isinstance(lines, list) else [lines]
        tf.text = ''
        for i, ln in enumerate(lines):
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            segs = ln if isinstance(ln, list) else [(ln, None)]
            for txt, b in segs:
                r = p.add_run(); r.text = txt
                if b is not None:
                    r.font.bold = b
        return ph

    @staticmethod
    def finish(s, transition, timeline=None):
        cardfit.fit(s)  # card and step slides: keep every heading and text inside its card
        el = s._element
        el.append(parse_xml(f'<p:wrap {NS}>{transition}</p:wrap>')[0])
        if timeline and timeline.groups:
            el.append(parse_xml(f'<p:wrap {NS}>{timeline.xml()}</p:wrap>')[0])

    def crumb(self, s, text, part=None, parts=4):
        self.fill(s, 50, text)
        if part:  # progress segments; fixed names so Morph keeps them still
            w = (212 - 12 * (parts - 1)) / parts
            for i in range(parts):
                self.box(s, f'!!progress-{i + 1}', 1628 + i * (w + 12), 56, w, 8, 'accent1' if i < part else 'accent5')

    def brand_bar(self, s, mode='bar'):
        """Slide-level copy of the brand bar, named so Morph can animate it."""
        geo = {
            'seed': [(860, 515, 50, 50), (935, 515, 50, 50), (1010, 515, 50, 50)],
            'panels': [(0, 0, 1280, 1080), (1280, 0, 320, 1080), (1600, 0, 320, 1080)],
            'bar': [(0, 1064, 1280, 16), (1280, 1064, 320, 16), (1600, 1064, 320, 16)],
        }[mode]
        return [self.box(s, f'!!brand-{i + 1}', *g, c) for i, (g, c) in enumerate(zip(geo, ['accent1', 'accent2', 'accent3']))]

    # --------------------------------------------------------------- intro
    def intro(self, num, title, presenter):
        L = '19 Intro / outro canvas'
        # frame 1: the three brand squares drop in one by one and bounce, then Morph enlarges them
        s = self.slide(L); ids = self.brand_bar(s, 'seed')
        tl = Timeline().auto(dict(spid=ids[0], kind='bounce', dur=900, delay=200),
                             dict(spid=ids[1], kind='bounce', dur=900, delay=350),
                             dict(spid=ids[2], kind='bounce', dur=900, delay=500))
        self.finish(s, fade_transition(adv_ms=250), tl)
        # frame 2: Morph opens them into the panels, and the co-brand appears in white on purple
        s = self.slide(L); self.brand_bar(s, 'panels')
        c = self.logo(s, 'chalmers', 'light', 170, 512, 56, name='Co-brand Chalmers')
        k = self.logo(s, 'dtcc', 'light', 690, 482, 116, name='Co-brand DTCC')
        tl = Timeline().auto(dict(spid=c, kind='fly-up', dur=500), dict(spid=k, kind='fly-up', dur=500, delay=150))
        self.finish(s, morph_transition(900, adv_ms=1000), tl)
        # final frame == the module title slide; the panels drop into the brand bar and the
        # building-and-twin clip plays beside the title
        s = self.slide(L); self.brand_bar(s, 'bar')
        self.logo(s, 'chalmers', 'dark', 1330, 94, 30); self.logo(s, 'dtcc', 'dark', 1600, 76, 62)
        self.box(s, '!!num', 80, 120, 900, 220, None, text=num, anchor='b',
                 text_style=dict(size=120, bold=True, col='accent1'))
        # anchored at the bottom so one to three lines all sit just above the course name
        t = self.box(s, 'Module title', 80, 350, 1060, 350, None, text=title, anchor='b',
                     text_style=dict(size=48, bold=True, col='tx1'))
        c = self.box(s, 'Course name', 80, 720, 1400, 50, None, text=COURSE, text_style=dict(size=20, col='tx2'))
        p = self.box(s, 'Presenter', 80, 860, 1200, 40, None, text=presenter,
                     text_style=dict(size=16, bold=True, col='tx1'))
        build, loop = self.hero(s, 'build'), self.hero(s, 'loop')
        start = 100
        tl = Timeline().auto(dict(spid=t, kind='fly-up', dur=700, delay=150),
                             dict(spid=build, kind='play', dur=HERO_MS['build'], delay=start),
                             # the loop clip sits on top, hidden until the build clip ends on its first frame
                             dict(spid=loop, kind='appear', dur=1, delay=start + HERO_MS['build'], bld=False),
                             dict(spid=loop, kind='play', dur=HERO_MS['loop'], delay=start + HERO_MS['build'], loop=True)) \
                       .auto(dict(spid=c, kind='fade', dur=500), dict(spid=p, kind='fade', dur=500, delay=250))
        self.finish(s, morph_transition(1000), tl)

    def hero(self, s, clip):
        """A building-and-twin clip (resources/media/animations/course-brand/twin-hero).
        The build clip's poster is blank white; the loop clip's is the build clip's end frame."""
        poster = os.path.join(HERE, '.hero-poster.png')
        if not os.path.exists(poster):
            Image.new('RGB', (HERO_BOX[2], HERO_BOX[3]), 'white').save(poster)
        if clip == 'loop':
            poster = HERO.format('build').replace('.mp4', '.png')
        mv = s.shapes.add_movie(HERO.format(clip), *(Emu(emu(v)) for v in HERO_BOX), poster_frame_image=poster,
                                mime_type='video/mp4')
        mv.name = f'Twin animation {clip}'
        mv._element.nvPicPr.cNvPr.set('descr', 'Animation: a building and its digital twin, with data flowing both ways')
        for t in s._element.findall(f'{{{P_NS}}}timing'):  # add_movie writes its own; ours replaces it
            s._element.remove(t)
        return mv.shape_id

    # --------------------------------------------------------------- outro
    def outro(self, next_num, next_title):
        L = '19 Intro / outro canvas'
        s = self.slide(L); self.brand_bar(s, 'bar')
        self.box(s, '!!next-num', 1180, 220, 700, 500, None, text=next_num, algn='r', anchor='b',
                 text_style=dict(size=200, bold=True, col='accent5'))
        self.box(s, 'Next label', 80, 360, 1000, 40, None, text='Next up',
                 text_style=dict(size=18, bold=True, col='accent1', caps=True, spc=1))
        self.box(s, '!!next-title', 80, 420, 1100, 260, None, text=next_title,
                 text_style=dict(size=48, bold=True, col='tx1'))
        self.finish(s, morph_transition(700, adv_ms=2500))
        s = self.slide(L); self.brand_bar(s, 'panels')
        self.box(s, 'Thanks', 80, 380, 1120, 200, None, text='Thank you for watching',
                 text_style=dict(size=54, bold=True, col='bg1'), anchor='b')
        self.box(s, 'Thanks sub', 80, 600, 1120, 100, None, text='Chalmers ACE × Digital Twin Cities Centre',
                 text_style=dict(size=24, col='bg1'))
        self.finish(s, morph_transition(900, adv_ms=2000))
        s = self.slide(L); self.brand_bar(s, 'seed')
        self.logo(s, 'chalmers', 'dark', 560, 660, 40); self.logo(s, 'dtcc', 'dark', 1000, 637, 86)
        self.finish(s, morph_transition(900))


# ------------------------------------------------------------------ sample

def sample(out=os.path.join(HERE, 'DT-MOOC-sample.pptx'), template=None):
    d = Deck(template) if template else Deck()
    M = 'M01 · Digital Twins & AI Fundamentals'
    MOR = morph_transition(700)
    d.intro('01', 'Digital Twins & AI Fundamentals', 'Presenter Name · Chalmers ACE')

    s = d.slide('02 Learning objectives'); d.crumb(s, f'{M} · Learning objectives')
    s.shapes.title.text = 'By the end of this module you can…'
    ob = d.fill(s, 1, [[('Describe ', True), ('what makes a digital twin different from a model', False)],
                       [('Distinguish ', True), ('a digital model, shadow and twin', False)],
                       [('Identify ', True), ('where AI adds value in a twin', False)],
                       [('Recognise ', True), ('a good digital twin use case', False)]])
    tl = Timeline()
    for i in range(4):
        tl.click(dict(spid=ob.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl)

    s = d.slide('03 Roadmap'); d.crumb(s, f'{M} · Roadmap', part=2)
    s.shapes.title.text = 'Module roadmap'
    for i, (t, m) in enumerate([('What is a digital twin?', '6 min'), ('From model to twin', '8 min'),
                                ('Where AI fits', '7 min'), ('Use cases in AEC', '6 min')]):
        d.fill(s, 10 + i, [[(f'PART {i + 1}', True)], [(t, True)], [(m, False)]])
    d.fill(s, 14, 'You are here: Part 2')
    d.box(s, '!!roadmap-current', 520, 340, 400, 12, 'accent1')
    d.finish(s, MOR)

    s = d.slide('04 Section divider')
    d.fill(s, 10, '02'); s.shapes.title.text = 'From model to twin'
    d.fill(s, 11, 'Digital models, digital shadows and digital twins')
    d.finish(s, MOR)

    s = d.slide('05 Key term'); d.crumb(s, f'{M} · Part 2 of 4', part=2)
    s.shapes.title.text = 'Digital shadow'
    d.fill(s, 1, 'A digital representation that is updated automatically from its physical counterpart, '
                 'but does not send anything back.')
    d.fill(s, 12, 'Source: Kritzinger et al. (2018)')
    d.finish(s, MOR)

    s = d.slide('06 Concept + visual'); d.crumb(s, f'{M} · Part 2 of 4', part=2)
    s.shapes.title.text = 'Data flows in both directions'
    b = d.fill(s, 1, ['Sensors stream the building’s state to the twin', 'The twin analyses and predicts',
                      'Decisions flow back to the building'])
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=b.shape_id, para=i, kind='fade'))
    d.finish(s, MOR, tl)

    s = d.slide('07 Three cards'); d.crumb(s, f'{M} · Part 2 of 4', part=2)
    s.shapes.title.text = 'More than a 3D model'
    d.fill(s, 20, 'A digital twin stays connected to the real thing.')
    tl = Timeline()
    for i, (h, t) in enumerate([('Living', 'Changes as the asset changes'), ('Connected', 'Exchanges data with reality'),
                                ('Purposeful', 'Built to answer a question')]):
        a = d.fill(s, 21 + i * 2, h); bb = d.fill(s, 22 + i * 2, t)
        tl.click(dict(spid=a.shape_id, kind='fly-up'), dict(spid=bb.shape_id, kind='fly-up', delay=120))
    d.finish(s, MOR, tl)

    s = d.slide('08 Comparison table'); d.crumb(s, f'{M} · Part 2 of 4', part=2)
    s.shapes.title.text = 'Model, shadow or twin?'
    rows = [['', 'Digital model', 'Digital shadow', 'Digital twin'],
            ['Physical → digital', 'Manual', 'Automatic', 'Automatic'],
            ['Digital → physical', 'Manual', 'Manual', 'Automatic'],
            ['Example', 'BIM model', 'Energy dashboard', 'Self-tuning HVAC']]
    tbl = s.placeholders[10].insert_table(len(rows), len(rows[0])).table
    for row in tbl.rows:
        row.height = Emu(emu(120))
    for r, row in enumerate(rows):
        for c, v in enumerate(row):
            cell = tbl.cell(r, c); cell.text = v
            for p in cell.text_frame.paragraphs:
                for run in p.runs:
                    run.font.size = Pt(20); run.font.bold = (r == 0 or c == 0)
    d.finish(s, MOR)

    s = d.slide('09 Process (4 steps)'); d.crumb(s, f'{M} · Part 2 of 4', part=2)
    s.shapes.title.text = 'The twin loop'
    tl = Timeline()
    for i, (h, t) in enumerate([('Sense', 'IoT, scans, BMS'), ('Integrate', 'Ontology + data'),
                                ('Analyse', 'Simulation, AI'), ('Act', 'Control, decide')]):
        a = d.fill(s, 21 + i, h); bb = d.fill(s, 31 + i, t)
        tl.click(dict(spid=a.shape_id, kind='fly-up'), dict(spid=bb.shape_id, kind='fly-up', delay=120))
    d.finish(s, MOR, tl)

    s = d.slide('10 Big number'); d.crumb(s, f'{M} · Part 4 of 4', part=4)
    n = d.fill(s, 10, '~40%'); s.shapes.title.text = 'of energy use in the EU comes from buildings'
    d.fill(s, 12, 'Source: European Commission (2020) – verify before publishing')
    tl = Timeline().auto(dict(spid=n.shape_id, kind='zoom', dur=600, delay=200)) \
                   .auto(dict(spid=s.shapes.title.shape_id, kind='fade', dur=500))
    d.finish(s, MOR, tl)

    s = d.slide('11 Full-bleed photo')
    s.shapes.title.text = 'Lindholmen, Gothenburg'
    d.fill(s, 11, 'Example caption: a living lab for city-scale digital twins')
    d.fill(s, 12, 'Photo: credit / licence')
    d.finish(s, MOR)

    s = d.slide('12 Case study'); d.crumb(s, f'{M} · Part 4 of 4', part=4)
    s.shapes.title.text = 'Example: campus energy twin'
    for i, v in enumerate(['Campus building', 'Facilities team + researchers', 'Where can we cut peak heat?',
                           'Placeholder outcome']):
        d.fill(s, 21 + i, v)
    d.finish(s, MOR)

    s = d.slide('13 Expert interview')
    d.fill(s, 11, 'Expert Name'); d.fill(s, 12, 'Role, Organisation')
    d.finish(s, fade_transition())

    s = d.slide('14 Knowledge check'); d.crumb(s, f'{M} · Knowledge check')
    s.shapes.title.text = 'A dashboard updates live from sensors but cannot control anything. What is it?'
    for i, o in enumerate(['A   Digital model', 'B   Digital shadow', 'C   Digital twin']):
        d.fill(s, 21 + i, o)
    hi = d.box(s, 'Answer highlight', 80, 530, 1100, 100, None, line_c='accent1', line_w=3.5)
    tag = d.box(s, 'Answer tag', 1220, 545, 560, 70, 'accent1', text='Correct: a digital shadow', anchor='ctr',
                text_style=dict(size=20, bold=True, col='bg1'), inset=20)
    tl = Timeline().click(dict(spid=hi, kind='fade'), dict(spid=tag, kind='fly-up', delay=150))
    d.finish(s, MOR, tl)

    s = d.slide('15 Pause and reflect'); d.crumb(s, f'{M} · Activity')
    s.shapes.title.text = 'Pause the video'
    d.fill(s, 10, 'About 3 minutes')
    d.fill(s, 1, 'Think of a building you know well. What is one question a digital twin of it could answer '
                 'that its drawings cannot?')
    d.fill(s, 11, 'Share your answer in the discussion forum')
    d.finish(s, MOR)

    s = d.slide('16 Key takeaways'); d.crumb(s, f'{M} · Summary')
    s.shapes.title.text = 'Key takeaways'
    k = d.fill(s, 1, ['A twin is connected, living and purposeful',
                      'Model → shadow → twin is about the direction of data',
                      'AI turns twin data into decisions'])
    d.fill(s, 10, 'Module 02: Understanding Digital Twin Concepts')
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=k.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl)

    d.outro('02', 'Understanding Digital Twin Concepts')
    d.prs.save(out)
    return out


if __name__ == '__main__':
    print(sample())
