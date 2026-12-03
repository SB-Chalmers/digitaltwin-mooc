"""Build the Module 2 deck from script.md and the slide animations.

Speaker notes come from ../script.md: the text under each [SLIDE: …] cue goes into
that slide's notes, with the camera cue on top.

Animated slides: every clip in resources/media/animations/<scene>/render/ becomes its
own slide. The clip plays automatically when the slide starts and holds on its last
frame; the next click cuts to the next clip, whose poster frame is that same last
frame, so the cut is invisible. Scenes that aren't rendered yet get a placeholder.

Run:  python build_module02.py      -> module-02.pptx (needs python-pptx, lxml, pillow)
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
M = 'M02 · Understanding Digital Twin Concepts'
VIDEOS = ['Is that a twin?', 'Who moves the data, and how often?', 'How far along is it?', 'Five checks',
          'Kinds of twins', 'A twin’s life', 'Wrap-up']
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


class M02(Deck):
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
        self.crumb(s, f'{M} · Video {v} of {len(VIDEOS)}', part=v, parts=len(VIDEOS))

    def titled(self, layout, v, title):
        s = self.slide(layout); self.crumb_v(s, v); s.shapes.title.text = title
        return s

    def divider(self, v, minutes):
        s = self.slide('04 Section divider')
        self.fill(s, 10, f'2.{v}'); s.shapes.title.text = VIDEOS[v - 1]
        self.fill(s, 11, f'Video 2.{v} · about {minutes} min')
        self.finish(s, MOR)
        s.notes_slide.notes_text_frame.text = f'Start of video 2.{v}. Hold for a beat, then start talking.'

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


# ------------------------------------------------------------------ deck

def build(out=os.path.join(HERE, 'module-02.pptx')):
    global DECK
    d = DECK = M02()
    d.use_annotations(2)
    d.intro('02', 'Understanding Digital Twin Concepts', 'Sanjay Somanath · Chalmers ACE')
    d.prs.slides[-1].notes_slide.notes_text_frame.text = 'Intro plays automatically. Then cut to full camera.'
    d.camera('Module 2 intro' + FULL)

    # 2.1 Is that a twin?
    d.animation(1, 'One word, three pictures', 'One word, three pictures', 'm02-three-pictures',
                ['', 'Alex pictures a dashboard that warns them…', 'Sam, who’d have to build it, pictures a model…',
                 'And Robin, at the city, pictures the chemistry building as one block…'], only=range(4))
    d.bullets(1, 'Five questions for any twin', 'Five questions for any twin',
              ['Who moves the data, and how often?', 'How far along is it?', 'Does it pass five checks?',
               'What kind of twin is it?', 'Who keeps it alive?'])

    # 2.2 Who moves the data, and how often?
    d.divider(2, 5)
    d.question(2, 'Where the three words come from', 'Model, shadow, twin: where from?',
               '43 papers, 2001–2017, sorted by one thing: how data moves between the real thing and the digital one.',
               'Kritzinger, Karner, Traar, Henjes & Sihn (2018), IFAC-PapersOnLine 51(11)')
    d.animation(2, 'Who moves the data, each way?', 'Who moves the data, each way?', 'm02-integration-levels',
                ['', 'If it comes in automatically but goes back by hand, it’s a shadow.', 'If it moves automatically both ways, it’s a twin.',
                 'Let’s try that on a few situations in Alex’s building.'])
    d.animation(2, 'How often?', 'How often?', 'm02-sync-async',
                ['', 'If it updates every few seconds, Alex gets an alarm straight away.', 'On the other hand, let’s say there’s a crack in the wall…',
                 'So the data should update faster than the thing you care about changes…'])
    d.animation(2, 'Temporal resolution', 'Temporal resolution', 'm02-temporal-resolution',
                ['', 'Every fifteen minutes, it’s 96.', 'Once a day, it’s just one.', 'Is the ventilation fan about to fail?',
                 'So pick the coarsest resolution that still answers your question.'])

    # 2.3 How far along is it?
    d.divider(3, 4)
    d.animation(3, 'Maturity levels', 'How far along is it?', 'm02-maturity',
                ['', 'Level four is interaction…', 'Level five is automation…', 'And level six is interoperability…'])
    d.animation(3, 'The value is in the links', 'The value is in the links', 'm02-connected-data',
                ['', 'But the digital twin is also connected to other bits of information…', 'And it knows that the technician who looks after that fan is free at eleven.',
                 'Put those together, and the answer is clear…'])

    # 2.4 Five checks
    d.divider(4, 4)
    s = d.titled('06 Concept + visual', 4, 'What the standards say')
    b = d.fill(s, 1, [[('ISO/IEC 30173:2023 ', True), ('the definition and shared vocabulary, for every field', False)],
                      [('DIN SPEC 91607:2024 ', True), ('what an urban digital twin is and what it needs', False)],
                      [('Neither ', True), ('gives a pass or fail test, so this course uses five checks', False)]])
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=b.shape_id, para=i, kind='fade'))
    d.finish(s, MOR, tl); notes(s, 'What the standards say')
    d.animation(4, ['Five checks', 'Two checks sort most claims'],
                'Five checks', 'm02-five-criteria',
                ['', 'First, the drawings from 2008.', 'Next, the building management dashboard.', 'Then there’s the 3D model of the campus…', 'And finally, the ventilation twin…',
                 'In practice, two of these checks are enough…'])

    # 2.5 Kinds of twins
    d.divider(5, 5)
    d.animation(5, 'Start from the question', 'Start from the question', 'm02-scale',
                ['', 'An asset twin is a twin of one building…', 'A system twin covers a group of buildings…',
                 'And an urban twin covers the city…', 'As you zoom out, you see more things, but each in less detail.'])
    d.animation(5, 'Instance and aggregate', 'Instance and aggregate', 'm02-instance-aggregate',
                ['', 'Now give each of the twenty buildings its own instance twin…', 'Now you can compare them.',
                 'So you use the aggregate to spot which building needs attention…'])
    d.animation(5, 'Federation', 'Federation', 'm02-federation',
                ['', 'Each of them could have its own twin…', 'In a federated twin, each twin stays with its owner…',
                 'Together, they can actually act.'])
    d.animation(5, 'Interconnected or integrated', 'Interconnected or integrated', 'm02-interconnected-integrated',
                ['', 'You can add a translation in between…', '…until someone renames the room, and then the link breaks.',
                 'The other way is for both systems to use one shared vocabulary…', 'Interconnecting is usually quicker to set up…'])

    # 2.6 A twin's life
    d.divider(6, 5.5)
    d.animation(6, "A twin's life", 'A twin’s life', 'm02-lifecycle',
                ['', 'Next comes operation…', 'Then there’s evolution…', 'And eventually the building is taken down.'])
    d.animation(6, ['The twin can start before the building', 'Design twin', 'Planned against actual',
                    'One twin, three phases'],
                'The twin can start before the building', 'm02-asset-life',
                ['', 'By the time the design team starts on the new wing…', 'Then comes construction…',
                 'To be fair, by our five checks…'])
    d.animation(6, 'Who keeps it alive?', 'Who keeps it alive?', 'm02-who-keeps-it-alive',
                ['', 'The contractor hands back the as-built model…', 'And then, years later, the university sells the building.',
                 'At every handover, there are three questions…'])

    # 2.7 Wrap-up
    d.divider(7, 2)
    d.animation(7, 'Three pictures, three words', 'One word, three pictures', 'm02-three-pictures', ['Let’s go back to that meeting…'] * 5,
                only=[4])
    s = d.titled('16 Key takeaways', 7, 'Three things from this module')
    k = d.fill(s, 1, ['Ask who moves the data each way, and how often',
                      'Maturity is a ladder: “twin” starts at level 4, the value is in the links',
                      'Pick the scale from the question; at every handover, name who owns it'])
    d.fill(s, 10, 'Module 03: Digital Twin Technologies & Platforms')
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=k.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'Key takeaways')
    d.question(7, 'Next: Module 3', 'What would you need to build one?',
               'Alex gets the go-ahead for a pilot twin of the chemistry building. Sensors, data, platforms, '
               'and where AI fits: Module 3.')
    d.bullets(7, 'Before you move on', 'Before you move on',
              ['Have a look at the readings', 'Try the practice quiz',
               'Forum: put one “digital twin” from your work through the five checks',
               [('Then the graded quiz: ', True), ('three attempts, as before', False)]])

    d.outro('03', 'Digital Twin Technologies & Platforms')
    d.prs.slides[-3].notes_slide.notes_text_frame.text = (
        'Outro plays automatically.\n\n' + SCRIPT_TEXT.get('Module 2 outro', ('', ''))[1])
    d.check_annotations()
    d.prs.save(out)
    return out, len(d.prs.slides)


if __name__ == '__main__':
    print(build())
