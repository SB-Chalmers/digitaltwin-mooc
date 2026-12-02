"""Build the Module 5 deck from script.md and the slide animations.

Speaker notes come from ../script.md: the text under each [SLIDE: …] cue goes into
that slide's notes, with the camera cue on top.

Animated slides: every clip in resources/media/animations/<scene>/render/ becomes its
own slide. The clip plays automatically when the slide starts and holds on its last
frame; the next click cuts to the next clip, whose poster frame is that same last
frame, so the cut is invisible. Scenes that aren't rendered yet get a placeholder.

Run:  python build_module05.py      -> module-05.pptx (needs python-pptx, lxml, pillow)
"""
import glob, os, re, sys
from pptx.util import Emu, Pt
from pptx.oxml import parse_xml
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'resources', 'templates', 'pptx'))
from build_deck import Deck, morph_transition, fade_transition  # noqa: E402
from xmlkit import Timeline, emu, NS  # noqa: E402

ANIM = os.path.join(ROOT, 'resources', 'media', 'animations')
SCRIPT = os.path.join(HERE, '..', 'script.md')
M = 'M05 · Data, Ontologies & Integration'
VIDEOS = ['Lab 3 is too hot again', 'What is an ontology?', 'The method', 'Drawing it', 'Beyond the asset',
          'Getting data in', 'AI on top of the twin', 'Recap and the capstones']
CANVAS = (80, 220, 1760, 720)  # where animations sit on the 1920 × 1080 grid
MOR = morph_transition(700)


# ------------------------------------------------------------------ script

FULL = ' · full camera'


def parse_script(path=SCRIPT):
    """{slide cue: (camera cue, presenter text)} in script order."""
    out, cue, buf = {}, None, []

    def flush():
        if cue:
            text = '\n\n'.join(p for p in '\n'.join(buf).split('\n\n') if p.strip()).strip()
            cams = re.findall(r'`\[CAM: (\w+)\]`', cue[1]) or re.findall(r'`\[CAM: (\w+)\]`', text)
            if not re.findall(r'`\[CAM: (\w+)\]`', cue[1]):  # cam given on its own line before the text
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


CAM = {'full': 'FULL CAMERA', 'corner': 'CAMERA IN CORNER', 'off': 'SLIDE ONLY (voice over)'}
SCRIPT_TEXT = parse_script()


def notes(s, cue, extra='', cam_cue=None):
    cues = cue if isinstance(cue, list) else [cue]
    cam = SCRIPT_TEXT.get(cam_cue or cues[0], ('', ''))[0]
    text = '\n\n'.join(SCRIPT_TEXT.get(c, ('', ''))[1] for c in cues)
    head = f'[{CAM.get(cam, cam.upper())}]' if cam else ''
    s.notes_slide.notes_text_frame.text = '\n'.join(x for x in [head, extra, '', text] if x is not None).strip()
    if DECK:
        DECK.annotate(s, [cam_cue] if cam_cue else cues)  # key-term chip and reading footnote; an animation clip uses its own cue
    if DECK and cam == 'corner':
        DECK.cameo(s)
    if DECK and cues[-1] + FULL in SCRIPT_TEXT and cues[-1] + FULL not in DECK.done_full:
        DECK.camera(cues[-1] + FULL)


DECK = None  # set by build(); notes() adds cameo boxes and full-camera slides to it


# ------------------------------------------------------------------ helpers

def autoplay_timing(spid, ms):
    """Main sequence that starts the video with the slide, as PowerPoint writes 'Start: Automatically'."""
    return (f'<p:timing {NS}><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
            '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
            '<p:par><p:cTn id="3" fill="hold"><p:stCondLst><p:cond delay="indefinite"/>'
            '<p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="4" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            '<p:par><p:cTn id="5" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" nodeType="afterEffect">'
            '<p:stCondLst><p:cond delay="0"/></p:stCondLst><p:childTnLst>'
            f'<p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="6" dur="{ms}" fill="hold"/>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cBhvr></p:cmd>'
            '</p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par></p:childTnLst></p:cTn></p:par>'
            '</p:childTnLst></p:cTn>'
            '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
            '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>'
            '</p:seq>'
            f'<p:video><p:cMediaNode vol="80000"><p:cTn id="7" fill="hold"><p:stCondLst><p:cond delay="indefinite"/></p:stCondLst>'
            '<p:endCondLst><p:cond evt="onStopAudio" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:endCondLst></p:cTn>'
            f'<p:tgtEl><p:spTgt spid="{spid}"/></p:tgtEl></p:cMediaNode></p:video>'
            '</p:childTnLst></p:cTn></p:par></p:tnLst></p:timing>')


def clip_ms(path):
    import subprocess
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         capture_output=True, text=True).stdout.strip()
    return int(float(out or 3) * 1000)


BLANK = os.path.join(HERE, '.blank.png')


CAMEO = (1504, 832, 384, 216)  # picture-in-picture camera, 16:9, matches the animations' camera keep-out


class M05(Deck):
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

    def own_graphics(self, s, height=None):
        """Copy the layout's boxes onto the slide (fresh ids), so they can animate, or be shortened.
        height maps a shape name to its new height. Returns {name: shape id}."""
        import copy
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

    def crumb_v(self, s, v):
        if v < 9:
            self.crumb(s, f'{M} · Video 5.{v} of 8', part=v, parts=8)
        else:
            self.crumb(s, f'{M} · Capstone 1 video')

    def titled(self, layout, v, title):
        s = self.slide(layout); self.crumb_v(s, v); s.shapes.title.text = title
        return s

    def divider(self, v, minutes):
        label = f'5.{v}' if v < 9 else 'C1'
        s = self.slide('04 Section divider')
        self.fill(s, 10, label); s.shapes.title.text = VIDEOS[v - 1]
        self.fill(s, 11, f'{"Video " + label if v < 9 else "Capstone 1 video"} · about {minutes} min')
        self.finish(s, MOR)
        s.notes_slide.notes_text_frame.text = f'Start of {"video " + label if v < 9 else "the Capstone 1 video"}. Hold for a beat, then start talking.'

    def question(self, v, cue, title, body, source=None):
        """A big question with one line of context: the opening of a video or idea."""
        s = self.slide('18 Title only'); self.crumb_v(s, v); s.shapes.title.text = ''
        self.box(s, 'Question', 80, 300, 1500, 260, None, text=title, anchor='b',
                 text_style=dict(size=60, bold=True, col='tx1'))
        self.box(s, 'Question rule', 80, 600, 120, 8, 'accent2')
        b = self.box(s, 'Context', 80, 640, 1300, 180, None, text=body, text_style=dict(size=28, col='tx2'))
        if source:
            self.box(s, 'Source', 80, 880, 1300, 40, None, text=source, text_style=dict(size=14, col='tx2'))
        self.finish(s, MOR, Timeline().click(dict(spid=b, kind='fade'))); notes(s, cue)
        return s

    def bullets(self, v, cue, title, lines):
        s = self.titled('06 Concept + visual', v, title)
        b = self.fill(s, 1, lines)
        tl = Timeline()
        for i in range(len(lines)):
            tl.click(dict(spid=b.shape_id, para=i, kind='fade'))
        self.finish(s, MOR, tl); notes(s, cue)
        return s

    def cards(self, v, cue, title, sub, items):
        s = self.titled('07 Three cards', v, title)
        self.fill(s, 20, sub)
        # each card rises with its text; with the camera in the corner the cards stop above it
        corner = SCRIPT_TEXT.get(cue, ('', ''))[0] == 'corner'
        g = self.own_graphics(s, {f'Card {i}': 460 for i in (1, 2, 3)} if corner else None)
        tl = Timeline()
        for i, (h, t) in enumerate(items):
            a = self.fill(s, 21 + i * 2, h); bb = self.fill(s, 22 + i * 2, t)
            if corner:
                bb.left, bb.top, bb.width, bb.height = bb.left, bb.top, bb.width, Emu(emu(770)) - bb.top
            box = [dict(spid=g[f'Card {i + 1}{k}'], kind='fly-up') for k in ('', ' rule', ' icon')]
            tl.click(*box, dict(spid=a.shape_id, kind='fly-up'), dict(spid=bb.shape_id, kind='fly-up', delay=120))
        self.finish(s, MOR, tl); notes(s, cue)
        return s

    def animation(self, v, cue, title, scene, cues, only=None):
        """A full-camera beat at the end of an animated cue comes after the last clip, not after the first."""
        cl = cue if isinstance(cue, list) else [cue]
        held = [c + FULL for c in cl if c + FULL in SCRIPT_TEXT and c + FULL not in self.done_full]
        self.done_full.update(held)
        self._animation(v, cue, title, scene, cues, only)
        for h in held:
            self.camera(h)

    def _animation(self, v, cue, title, scene, cues, only=None):
        """One slide per rendered clip; a placeholder slide if the scene isn't rendered yet."""
        clips = sorted(glob.glob(os.path.join(ANIM, scene, 'render', f'{scene}-[0-9][0-9].mp4')))
        if not clips:
            s = self.titled('18 Title only', v, title)
            self.box(s, 'Animation placeholder', *CANVAS, 'bg2', line_c='accent5', dash=True,
                     text=f'Animation in progress: {scene}', algn='ctr', anchor='ctr',
                     text_style=dict(size=24, col='tx2'))
            self.finish(s, MOR); notes(s, cue, f'Animation {scene} not rendered yet.')
            return
        if not os.path.exists(BLANK):
            Image.new('RGB', (64, 26), 'white').save(BLANK)
        for k, clip in enumerate(clips):
            if only and k not in only:
                continue
            s = self.titled('18 Title only', v, title)
            poster = clips[k - 1].replace('.mp4', '.png') if k else BLANK
            mv = s.shapes.add_movie(clip, *(Emu(emu(x)) for x in CANVAS), poster_frame_image=poster,
                                    mime_type='video/mp4')
            mv.name = f'Animation {scene} clip {k + 1}'
            mv._element.nvPicPr.cNvPr.set('descr', f'Animation: {title} (part {k + 1} of {len(clips)})')
            for t in s._element.findall('{http://schemas.openxmlformats.org/presentationml/2006/main}timing'):
                s._element.remove(t)
            # the first clip morphs in with the slide; later clips cut, which is invisible
            if k == 0:
                s._element.append(parse_xml(f'<p:wrap {NS}>{MOR}</p:wrap>')[0])
            s._element.append(parse_xml(autoplay_timing(mv.shape_id, clip_ms(clip))))
            say = cues[k] if k < len(cues) else ''
            # a scene that spans several script cues takes each clip's camera from its own cue
            cl = cue if isinstance(cue, list) else [cue]
            notes(s, cue, f'Clip {k + 1} of {len(clips)} plays by itself.' +
                  (f' Click to this slide as you say: “{say}”' if k else ''), cam_cue=cl[min(k, len(cl) - 1)])


# ------------------------------------------------------------------ Steve Brown's notes (Dec 2026)

def root_ontology(d):
    """5.4: from published ontologies to one hierarchy, with Sam's campus ontology on top (native, no animation)."""
    s = d.titled('18 Title only', 4, 'One campus ontology on top')
    root = d.box(s, 'Root card', 510, 240, 900, 200, 'accent1', geom='roundRect')
    rt = d.box(s, 'Root name', 540, 258, 840, 60, None, text='Campus ontology', anchor='ctr', algn='ctr',
               text_style=dict(size=32, bold=True, col='bg1'))
    rs = d.box(s, 'Root text', 540, 330, 840, 90, None, text='Sam’s own: the comfort process, complaints',
               anchor='t', algn='ctr', text_style=dict(size=22, col='bg1'))
    # an elbow tree: trunk, bar, one drop per part
    lines = [d.box(s, 'Tree trunk', 956, 440, 8, 60, 'tx2'), d.box(s, 'Tree bar', 266, 496, 1388, 8, 'tx2')]
    parts = [('BOT', 'Buildings, storeys and spaces'), ('Brick', 'Equipment, sensors and points'),
             ('SOSA', 'Sensors and observations'), ('REC', 'RealEstateCore: bookings and occupancy')]
    cols = ['accent1', 'accent2', 'accent3', 'tx1']
    kids = []
    for i, (name, what) in enumerate(parts):
        x = 80 + i * 460
        lines.append(d.box(s, f'Tree drop {i + 1}', x + 186, 500, 8, 70, 'tx2'))
        kids.append([d.box(s, f'Part {i + 1} card', x, 570, 380, 250, 'bg2'),
                     d.box(s, f'Part {i + 1} rule', x, 570, 380, 10, cols[i]),
                     d.box(s, f'Part {i + 1} name', x + 16, 596, 356, 56, None, text=name,
                           text_style=dict(size=26, bold=True, col='tx1')),
                     d.box(s, f'Part {i + 1} text', x + 16, 660, 356, 150, None, text=what,
                           text_style=dict(size=22, col='tx2'))])
    note = d.box(s, 'Caption', 80, 860, 1300, 50, None, text='Each part covers one area and can change on its own',
                 text_style=dict(size=24, col='tx2'))
    tl = Timeline()
    tl.click(*[dict(spid=k, kind='fly-up') for kid in kids for k in kid])
    tl.click(*[dict(spid=k, kind='fade') for k in lines], dict(spid=root, kind='fade'),
             dict(spid=rt, kind='fade'), dict(spid=rs, kind='fade'))
    tl.click(dict(spid=note, kind='fade'))
    d.finish(s, MOR, tl)
    notes(s, 'One campus ontology on top',
          'Click 1: the published parts. Click 2 (“Then Sam ties them together”): the campus ontology on top. '
          'Click 3 (“Each part underneath…”): the caption.')
    return s


def live_twin(d):
    """5.6: what happens once the data is in: instances, queries, rules, change."""
    s = d.titled('09 Process (4 steps)', 6, 'From ontology to live twin')
    g = d.own_graphics(s)
    tl = Timeline()
    for i, (h, t) in enumerate([('Instances', 'Lab 3, sensor T‑3 and booking 4471 become nodes in the graph'),
                                ('Queries', 'The comfort measure is a query that runs by itself'),
                                ('Rules', 'Checked again and again, like the one that caught C3.020'),
                                ('Change', 'A booking moves, AHU-2 is replaced: the twin picks it up')]):
        a = d.fill(s, 21 + i, h); bb = d.fill(s, 31 + i, t)
        box = [dict(spid=g[f'Step {i + 1}{k}'], kind='fly-up') for k in (' card', ' rule', ' number')]
        arrow = [dict(spid=g[f'Step {i} arrow'], kind='fade')] if i and f'Step {i} arrow' in g else []
        tl.click(*arrow, *box, dict(spid=a.shape_id, kind='fly-up'), dict(spid=bb.shape_id, kind='fly-up', delay=120))
    d.finish(s, MOR, tl)
    notes(s, 'From ontology to live twin', 'One click per step, as you say “First”, “Second”, “Third”, “And fourth”.')
    return s


# ------------------------------------------------------------------ deck

def build(out=os.path.join(HERE, 'module-05.pptx')):
    global DECK
    d = DECK = M05()
    d.use_annotations(5)
    d.intro('05', 'Data, Ontologies & Integration', 'Sanjay Somanath · Chalmers ACE')
    d.prs.slides[-1].notes_slide.notes_text_frame.text = 'Intro plays automatically. Then cut to full camera.'
    d.camera('Module 5 intro' + FULL)

    # 5.1 Lab 3 is too hot again
    d.animation(1, ['Lab 3 is too hot again', 'Nothing is broken'],
                'Lab 3 is too hot again', 'm05-one-room-three-names',
                ['', 'Sam goes looking. The complaint says “the lab next to the stairs”…',
                 'Sam gives the room one identity… and the pattern is right there.',
                 'Now here’s the interesting part. Sam checks every asset.'])
    d.question(1, 'Twin the process', 'Don’t just twin the asset. Twin the process.',
               'Every asset reports OK. What’s failing is keeping a full room comfortable, and no system models it.')

    # 5.2 What is an ontology?
    d.divider(2, 5)
    d.animation(2, 'One adapter per pair', 'One adapter per pair', 'm05-integration',
                ['', 'The obvious way to connect them is pair by pair…', 'Then a new analytics tool comes along…',
                 'The other way is to agree on one shared vocabulary…', 'Adapters grow with the square…'])
    d.animation(2, 'What is an ontology?', 'What is an ontology?', 'm05-what-is-ontology',
                ['', 'Then classes, the kinds of things.', 'Then properties, the links between them.',
                 'And then rules. Every room that can be booked has a working temperature sensor.'])
    d.animation(2, 'Ontologies bend', 'Ontologies bend, they don’t break', 'm05-ontologies-bend',
                ['', 'When AHU-2 is replaced, only that one item changes…', 'And when the physics building wants a twin…'])

    # 5.3 The method
    d.divider(3, 5)
    d.animation(3, 'Tables or processes?', 'Tables or processes?', 'm05-tables-or-tasks',
                ['', 'And when the university switches to a new booking system…', 'So Sam starts from the other end…',
                 'Then map the tables onto it.'])
    d.animation(3, ['Five steps', 'Step 1 · the process'],
                'Five steps', 'm05-five-steps',
                ['', 'Here’s Sam doing it for Lab 3. Step one: the process…', 'Step two, the questions.',
                 'Step three. The nouns…'], only=range(4))
    d.animation(3, 'Four processes', 'Four processes, one ontology', 'm05-from-processes',
                ['', 'Report a problem and get it fixed…', 'Find a room that suits you…', 'Keep the labs safe…',
                 'The ones they share, like Room and Booking, are used again, not copied.'])

    # 5.4 Drawing it
    d.divider(4, 5)
    d.animation(4, 'Reading an ERD', 'Reading an ERD', 'm05-reading-an-erd',
                ['', 'Lines are relations…', 'The little marks at the ends are cardinality…', 'Inside the boxes go the attributes.',
                 'And names matter.'])
    d.animation(4, 'Don\'t start from scratch', 'Don’t start from scratch', 'm05-dont-start-from-scratch',
                ['', 'BOT… Brick…', 'SOSA… And RealEstateCore…', 'What’s left, the comfort process itself…', ''],
                only=range(4))
    root_ontology(d)
    d.animation(4, 'Standards you\'ll meet', 'Which ontology, at which scale', 'm05-dont-start-from-scratch',
                ['You’ll also run into a few standards around this.'] * 5, only=[4])
    s = d.titled('17 Title and content', 4, 'Standards you’ll meet')  # full width: four long bullets overflow the half-width layout
    b = d.fill(s, 1, [[('RDF and OWL (W3C) ', True), ('the languages most ontologies are written in', False)],
                      [('bSDD (buildingSMART) ', True), ('shared definitions for building terms', False)],
                      [('ISO 21597 ', True), ('linking documents and models, like a BIM model to its specs', False)],
                      [('Start with version one ', True), ('for one process; add later without changing what’s there', False)]])
    tl = Timeline()
    for i in range(4):
        tl.click(dict(spid=b.shape_id, para=i, kind='fade'))
    d.finish(s, MOR, tl)
    s.notes_slide.notes_text_frame.text = '[CAMERA IN CORNER]\nSame cue as the previous slide: click through as you name each one.'
    d.cameo(s)

    # 5.5 Beyond the asset
    d.divider(5, 3)
    d.animation(5, 'The same idea, further', 'The same idea, further', 'm05-process-centric',
                ['', 'In Lab 3, every asset was fine and the process wasn’t.', 'Here’s the same thing at city scale.',
                 'The 2035 refit is a good example.'])
    d.animation(5, 'Services', 'Services across domains', 'm05-services-and-domains',
                ['', 'A comfort service that pulls together energy, temperatures and floor area…', 'It can.',
                 'And services can reach past the campus. Remember Robin…'])
    d.question(5, 'Relationships and processes', 'It’s the relationships you model.',
               'The equipment matters. What makes a twin useful is how concepts relate, and the processes they’re part of.')

    # 5.6 Getting data in
    d.divider(6, 6)
    d.animation(6, "Sam's platform", 'Assembling the campus twin', 'm05-mock-platform',
                ['', 'Sam connects them one at a time… the BIM.', 'The BMS.', 'The booking system and the campus app.',
                 'And watch the comfort measure for Lab 3…'])
    live_twin(d)
    d.animation(6, "Mapping what's already there", 'Mapping what’s already there', 'm05-etl',
                ['', 'Let’s follow Tuesday’s complaint… it comes out of the campus app', 'Sam’s mapping turns “the lab next to the stairs”…',
                 'It lands in the twin… In industry you’ll hear this called ETL.',
                 'So on an existing campus, mapping is the fallback… For the 2035 refit…'])
    s = d.titled('06 Concept + visual', 6, 'Complaints come from people')
    b = d.fill(s, 1, [[('Keep: ', True), ('the room, the time, what the problem was', False)],
                      [('Drop on the way in: ', True), ('who sent it', False)],
                      [('Data protection by design, ', True), ('not added later (more in Module 7)', False)]])
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=b.shape_id, para=i, kind='fade'))
    d.finish(s, MOR, tl); notes(s, 'Personal data')
    d.animation(6, 'Four traps', 'Four traps, four checks', 'm05-data-quality',
                ['', 'A dead sensor that reads zero people… completeness.', 'A lab at 85 degrees… consistency.',
                 'A reading that’s three days old… timeliness.', 'And a number nobody can trace… provenance.'])
    d.animation(6, 'Batch or streaming', 'Batch or streaming', 'm05-batch-streaming',
                ['', 'Complaints and occupancy come in as they happen…', 'Bookings sync once a night.',
                 'The BIM changes a few times a year.', 'Pick the speed from the decision it supports…'])

    # 5.7 AI on top of the twin
    d.divider(7, 4)
    d.animation(7, 'Ask the twin', 'Ask the twin', 'm05-ai-grounded',
                ['', 'Ask a general AI model on its own…', 'Now ground the same model in the twin’s graph.',
                 'It names two real rooms and shows where each fact came from.'])
    d.animation(7, 'AI drafts, you check', 'AI drafts, you check', 'm05-ai-drafts-you-check',
                ['', 'In a minute it drafts a set of classes and relations.', 'Sam and Alex go through it together…',
                 'Then the rules run on the corrected version.'])

    # 5.8 Recap and the capstones
    d.divider(8, 2)
    s = d.titled('16 Key takeaways', 8, 'Twin the process, not the asset')
    k = d.fill(s, 1, ['An ontology: classes, properties, rules. Map each system once',
                      'Design from a process, in five steps; reuse what’s published',
                      'Data comes in through mappings; check it where it’s joined',
                      'Ground AI in the ontology; AI drafts, a person checks'])
    d.fill(s, 10, 'Module 06: Expert Perspectives & Implementation')
    tl = Timeline()
    for i in range(4):
        tl.click(dict(spid=k.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'Key takeaways')
    d.cards(8, 'Your capstones', 'Capstone 1 starts now', 'Pick one process and do it well',
            [('Capstone 1', 'Your own ontology, version one, with an ERD. Due end of week 6.'),
             ('Capstone 2', 'The full project specification. Opens next week, due end of week 7.'),
             ('Next', 'The Capstone 1 intro and instructions videos, and its starter kit.')])
    d.bullets(8, 'Before you move on', 'Before you move on',
              ['Optional: the guided Lab 3 sketch, then the model answer',
               'Forum: your capstone process, questions and first sketch; comment on two',
               'Practice quiz',
               [('Then the graded quiz: ', True), ('three attempts, as usual', False)]])
    d.outro('06', 'Expert Perspectives & Implementation')
    d.prs.slides[-3].notes_slide.notes_text_frame.text = (
        'Outro plays automatically.\n\n' + SCRIPT_TEXT.get('Module 5 outro', ('', ''))[1])

    d.check_annotations()
    d.prs.save(out)
    return out, len(d.prs.slides)


if __name__ == '__main__':
    print(build())
