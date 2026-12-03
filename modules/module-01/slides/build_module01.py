"""Build the Module 1 deck from script.md and the slide animations.

Speaker notes come from ../script.md: the text under each [SLIDE: …] cue goes into
that slide's notes, with the camera cue on top.

Animated slides: every clip in resources/media/animations/<scene>/render/ becomes its
own slide. The clip plays automatically when the slide starts and holds on its last
frame; the next click cuts to the next clip, whose poster frame is that same last
frame, so the cut is invisible. Scenes that aren't rendered yet get a placeholder.

Run:  python build_module01.py      -> module-01.pptx (needs python-pptx, lxml, pillow)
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
M = 'M01 · Introduction & Context'
VIDEOS = ['Welcome', 'The problem', 'What is a digital twin?', 'Model, shadow or twin?', 'Why now?',
          'Your learning journey']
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


def notes(s, cue, extra='', cam_cue=None, last=True):
    cues = cue if isinstance(cue, list) else [cue]
    cam = SCRIPT_TEXT.get(cam_cue or cues[0], ('', ''))[0]
    text = '\n\n'.join(SCRIPT_TEXT.get(c, ('', ''))[1] for c in cues)
    head = f'[{CAM.get(cam, cam.upper())}]' if cam else ''
    s.notes_slide.notes_text_frame.text = '\n'.join(x for x in [head, extra, '', text] if x is not None).strip()
    if DECK:
        DECK.annotate(s, [cam_cue] if cam_cue else cues)  # key-term chip and reading footnote; an animation clip uses its own cue
    if DECK and cam == 'corner':
        DECK.cameo(s)
    # a full-camera beat follows the slide; for an animation, only after its last clip
    if DECK and last and cues[-1] + FULL in SCRIPT_TEXT and cues[-1] + FULL not in DECK.done_full:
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


class M01(Deck):
    done_full = set()

    def cameo(self, s, box=CAMEO, geom='roundRect'):
        """PowerPoint's live camera (Cameo) where the presenter's picture-in-picture goes.
        Its stand-in image (cameo-feed.svg) is transparent, so nothing shows before the camera does."""
        if not hasattr(self, '_feed'):
            from pptx.opc.package import Part
            from pptx.opc.packuri import PackURI
            blob = open(os.path.join(HERE, 'cameo-feed.svg'), 'rb').read()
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
        self.crumb(s, f'{M} · Video {v} of {len(VIDEOS)}', part=v, parts=len(VIDEOS))

    def titled(self, layout, v, title):
        s = self.slide(layout); self.crumb_v(s, v); s.shapes.title.text = title
        return s

    def divider(self, v, minutes):
        s = self.slide('04 Section divider')
        self.fill(s, 10, f'1.{v}'); s.shapes.title.text = VIDEOS[v - 1]
        self.fill(s, 11, f'Video 1.{v} · about {minutes} min')
        self.finish(s, MOR)
        s.notes_slide.notes_text_frame.text = f'Start of video 1.{v}. Hold for a beat, then start talking.'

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

    def animation(self, v, cue, title, scene, cues):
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
                  (f' Click to this slide as you say: “{say}”' if k else ''), cam_cue=cl[min(k, len(cl) - 1)], last=k == len(clips) - 1)


# ------------------------------------------------------------------ deck

def build(out=os.path.join(HERE, 'module-01.pptx')):
    global DECK
    d = DECK = M01()
    d.use_annotations(1)
    d.intro('01', 'Introduction & Context', 'Sanjay Somanath · Chalmers ACE')
    notes_ = d.prs.slides[-1].notes_slide.notes_text_frame
    notes_.text = 'Intro plays automatically. Then cut to full camera.'
    d.camera('Module 1 intro' + FULL)

    # 1.1 Welcome
    d.question(1, 'How is this building actually doing?', 'How is this building actually doing?',
               'Not how it was designed to work, but how it’s really working right now, with real people in it.')

    # 1.2 The problem
    d.divider(2, 5)
    d.animation(2, 'Meet Alex', 'Meet Alex', 'm01-meet-alex',
                ['', 'One morning Alex gets a call…', 'The building management system, that’s the software that monitors the building…',
                 'Alex needs the drawings to see which labs that fan serves.', 'And to know if this has happened before, Alex has to call the maintenance contractor.'])
    d.cards(2, 'Three persistent problems', 'Three problems that keep coming back', 'What Alex is running into',
            [('Repetition', 'The same data typed into system after system'),
             ('Silos', 'Everyone has a piece, nobody has the whole picture'),
             ('No single truth', 'Which floor plan is current? Whose numbers are right?')])
    d.cards(2, 'What if?', 'What if it worked differently?', 'What digital twins promise',
            [('Try it first', 'Test a ventilation schedule digitally before touching anything'),
             ('Warn early', 'Spot the failing fan days before it breaks'),
             ('One picture', 'Everyone works from the same, up-to-date data')])
    d.bullets(2, 'Not always the answer', 'A digital twin isn’t always the answer',
              ['A storage shed? A BIM model is plenty',
               'A site office for six months? It’ll never pay off',
               [('Ask first: ', True), ('who pays for this, and why?', False)]])
    # the cast, with the shared _kit avatars used in every later module
    d.animation(2, 'Who\'s involved?', 'Who’s involved? Three people, three reasons to care', 'm01-meet-the-cast',
                ['', 'We also have Sam…', 'And finally, we have Robin…'])

    # 1.3 What is a digital twin?
    d.divider(3, 5)
    d.animation(3, 'Start with something familiar', 'Start with something familiar', 'm01-thermostat',
                ['', 'Then it switches the heating on by itself…', 'So there’s a real thing, your home…'])
    d.animation(3, ['Three components', '1 · Physical entity', '2 · Virtual replica', '3 · Information mechanism'], 'Every digital twin has three parts', 'm01-three-components',
                ['', 'The physical entity is the real thing…', 'The virtual replica is the digital side…',
                 'The information mechanism connects the two…'])
    s = d.slide('05 Key term'); d.crumb_v(s, 3)
    s.shapes.title.text = 'Digital twin'
    d.fill(s, 1, 'A digital representation of a target entity with data connections that enable convergence '
                 'between the physical and digital states at an appropriate rate of synchronization.')
    d.fill(s, 12, 'Source: ISO/IEC 30173:2023, Digital twin — Concepts and terminology')
    d.finish(s, MOR); notes(s, 'The ISO definition')
    d.animation(3, 'The loop in action', 'The loop in Alex’s building', 'm01-twin-loop',
                ['', 'Alex asks a question: what if we turn the ventilation down in the empty labs…', 'The twin runs the numbers…',
                 'So the new schedule goes straight to the building’s controls.'])

    # 1.4 Model, shadow or twin?
    d.divider(4, 4)
    d.question(4, 'Not everything called a twin is one', 'Where’s the data flow?',
               'Model, shadow and twin aren’t the same thing. The difference is how data moves between '
               'the real asset and the digital one.', 'After Kritzinger et al. (2018). More in Module 2.')
    d.animation(4, ['Digital model', 'Digital shadow', 'Digital twin'], 'Model, shadow or twin?', 'm01-model-shadow-twin',
                ['', 'A digital model has no automatic data flow at all…', 'A digital shadow adds automatic data flow in one direction…',
                 'A digital twin closes the loop…'])
    s = d.titled('08 Comparison table', 4, 'Model, shadow or twin?')
    rows = [['', 'Digital model', 'Digital shadow', 'Digital twin'],
            ['Physical → digital', 'Manual', 'Automatic', 'Automatic'],
            ['Digital → physical', 'Manual', 'Manual', 'Automatic'],
            ['On Alex’s campus', 'BIM models', 'BMS dashboard', 'Self-adjusting ventilation']]
    tbl = s.placeholders[10].insert_table(len(rows), len(rows[0])).table
    for row in tbl.rows:
        row.height = Emu(emu(120))
    for r, row in enumerate(rows):
        for c, val in enumerate(row):
            cell = tbl.cell(r, c); cell.text = val
            for p in cell.text_frame.paragraphs:
                for run in p.runs:
                    run.font.size = Pt(22); run.font.bold = (r == 0 or c == 0)
    d.finish(s, MOR); notes(s, 'Where\'s the data flow?')

    # 1.5 Why now?
    d.divider(5, 3)
    d.animation(5, ['From Apollo to buildings', 'Four threads converging'], 'Why now?', 'm01-timeline',
                ['', 'In AEC it came along a different path…', 'And it’s only recently that these have started to come together.'])
    s = d.titled('09 Process (4 steps)', 5, 'What made it possible')
    g = d.own_graphics(s)
    tl = Timeline()
    for i, (h, t) in enumerate([('Sensors', 'Cheap enough to put hundreds in a building'),
                                ('Cloud', 'Storing and processing it all is affordable'),
                                ('AI', 'Finds patterns in messy data'),
                                ('Standards', 'IFC and CityGML let systems talk')]):
        a = d.fill(s, 21 + i, h); bb = d.fill(s, 31 + i, t)
        a.text_frame.paragraphs[0].runs[0].font.size = Pt(26)  # 'Standards' wraps at the layout's 30 pt
        box = [dict(spid=g[f'Step {i + 1}{k}'], kind='fly-up') for k in (' card', ' rule', ' number')]
        arrow = [dict(spid=g[f'Step {i} arrow'], kind='fade')] if i and f'Step {i} arrow' in g else []
        tl.click(*arrow, *box, dict(spid=a.shape_id, kind='fly-up'), dict(spid=bb.shape_id, kind='fly-up', delay=120))
    d.finish(s, MOR, tl); notes(s, 'What made it possible')
    # one beat per phase (AEC breadth): design, site, bridge, one clip each
    d.animation(5, 'Twins in AEC today', 'Twins in AEC today', 'm01-twins-today',
                ['', 'On a construction site, a contractor can scan the building every week…',
                 'In infrastructure projects, sensors on bridges and tunnels…'])

    # 1.6 Your learning journey
    d.divider(6, 3)
    s = d.titled('16 Key takeaways', 6, 'Three things from today')
    k = d.fill(s, 1, ['Twins solve real AEC problems, but aren’t always worth it',
                      'Three parts: physical, digital, and the connection between them',
                      'Model → shadow → twin is all about data flow'])
    d.fill(s, 10, 'Module 02: Understanding Digital Twin Concepts')
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=k.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'Key takeaways')

    s = d.titled('18 Title only', 6, 'The road ahead')
    road = [('1', 'Intro'), ('2', 'Concepts'), ('3', 'Technology'), ('4', 'Scale'),
            ('5', 'Ontologies'), ('6', 'Experts'), ('7', 'Future')]
    colw = (1760 - 24 * 6) / 7
    tl = Timeline()
    for i, (n, t) in enumerate(road):
        x = 80 + i * (colw + 24)
        d.box(s, f'!!road-bar-{i + 1}', x, 360, colw, 12, 'accent1' if i == 0 else 'accent5')
        a = d.box(s, f'Road num {i + 1}', x, 400, colw, 90, None, text=n,
                  text_style=dict(size=48, bold=True, col='accent1' if i == 0 else 'tx2'))
        b = d.box(s, f'Road title {i + 1}', x, 500, colw, 140, None, text=t,
                  text_style=dict(size=20, bold=True, col='tx1'))
        if i:
            tl.click(dict(spid=a, kind='fly-up'), dict(spid=b, kind='fly-up', delay=100))
    d.box(s, 'Capstones', 80 + 4 * (colw + 24), 680, 3 * colw + 48, 60, 'bg2',
          text='Capstones: weeks 5–7', anchor='ctr', algn='ctr', text_style=dict(size=20, bold=True, col='accent1'))
    d.finish(s, MOR, tl); notes(s, 'The road ahead')

    d.bullets(6, 'Before you move on', 'Before you move on',
              ['Have a look at the readings', 'Try the practice quiz',
               'Say hi in the forum: your background, what you want from this course',
               [('Then the graded quiz: ', True), ('three attempts, no stress', False)]])

    d.outro('02', 'Understanding Digital Twin Concepts')
    notes_ = d.prs.slides[-3].notes_slide.notes_text_frame
    notes_.text = 'Outro plays automatically.\n\n' + SCRIPT_TEXT.get('Module 1 outro', ('', ''))[1]
    d.check_annotations()
    d.prs.save(out)
    return out, len(d.prs.slides)


if __name__ == '__main__':
    print(build())
