"""Build the Module 3 deck from script.md and the slide animations.

Speaker notes come from ../script.md: the text under each [SLIDE: …] cue goes into
that slide's notes, with the camera cue on top.

Animated slides: every clip in resources/media/animations/<scene>/render/ becomes its
own slide. The clip plays automatically when the slide starts and holds on its last
frame; the next click cuts to the next clip, whose poster frame is that same last
frame, so the cut is invisible. Scenes that aren't rendered yet get a placeholder.

Run:  python build_module03.py      -> module-03.pptx (needs python-pptx, lxml, pillow)

v2.1 (presenter edit): each animation clip's notes hold only the lines said while that clip is
on screen (split at each clip's opening words), so no clip slide is empty or repeats the scene.
Markdown bold is stripped from the notes. MOOC_ROOT and M03_SCRIPT can point the build at a repo
checkout and a script outside it.
"""
import glob, os, re, sys
from pptx.util import Emu, Pt
from pptx.oxml import parse_xml
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.environ.get('MOOC_ROOT') or os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'resources', 'templates', 'pptx'))
from build_deck import Deck, morph_transition, fade_transition  # noqa: E402
from xmlkit import Timeline, emu, NS  # noqa: E402

ANIM = os.path.join(ROOT, 'resources', 'media', 'animations')
SCRIPT = os.environ.get('M03_SCRIPT') or os.path.join(HERE, '..', 'script.md')
PRESENTER = 'Nuri Sechkin \u00b7 Digital Twin Cities Centre'
M = 'M03 · Technologies & Platforms'
VIDEOS = ['Who builds it?', 'A twin is a stack', 'From sensor to twin', 'Where AI fits',
          'Platforms by the job they do', 'Edge, cloud, and getting systems to talk', 'Sam\u2019s pilot']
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
            text = re.sub(r'`\[CAM: (\w+)\]`', lambda m: f'[switch to {CAM[m.group(1)]}]', text).replace('**', '')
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


def notes(s, cue, extra='', cam_cue=None, allow_full=True, text=None):
    cues = list(dict.fromkeys(cue if isinstance(cue, list) else [cue]))
    cam = SCRIPT_TEXT.get(cam_cue or cues[0], ('', ''))[0]
    if text is None:
        text = '\n\n'.join(SCRIPT_TEXT.get(c, ('', ''))[1] for c in cues)
    head = f'[{CAM.get(cam, cam.upper())}]' if cam else ''
    s.notes_slide.notes_text_frame.text = '\n'.join(x for x in [head, extra, '', text] if x is not None).strip()
    if DECK:
        DECK.annotate(s, [cam_cue] if cam_cue else cues)  # key-term chip and reading footnote; an animation clip uses its own cue
    if DECK and cam == 'corner':
        DECK.cameo(s)
    last = cam_cue or cues[-1]
    if allow_full and DECK and last + FULL in SCRIPT_TEXT and last + FULL not in DECK.done_full:
        DECK.camera(last + FULL)


DECK = None  # set by build(); notes() adds cameo boxes and full-camera slides to it


def clip_texts(per_clip, says):
    """Each clip's own lines. Clips that share a cue split its text at the next clip's opening words;
    if those words aren't found, every clip in that run keeps the whole text (and a warning is printed)."""
    plain = lambda t: t.replace('\u2019', "'").replace('\u201c', '"').replace('\u201d', '"')
    out, k = [], 0
    while k < len(per_clip):
        j = k
        while j + 1 < len(per_clip) and per_clip[j + 1] == per_clip[k]:
            j += 1
        text = SCRIPT_TEXT.get(per_clip[k], ('', ''))[1]
        flat, cuts = plain(text), [0]
        for i in range(k + 1, j + 1):
            say = plain(says[i] if i < len(says) else '').rstrip('\u2026').strip()
            pos = flat.find(say, cuts[-1] + 1) if say else -1
            if pos < 0:
                print(f'warning: clip {i + 1} of "{per_clip[k]}" starts at "{say}", which is not in the script')
                cuts = None
                break
            cuts.append(pos)
        if cuts is None:
            out += [text] * (j - k + 1)
        else:
            cuts.append(len(text))
            out += [text[a:b].strip() for a, b in zip(cuts, cuts[1:])]
        k = j + 1
    return out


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


class M03(Deck):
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
        self.fill(s, 10, f'3.{v}'); s.shapes.title.text = VIDEOS[v - 1]
        self.fill(s, 11, f'Video 3.{v} · about {minutes} min')
        self.finish(s, MOR)
        s.notes_slide.notes_text_frame.text = f'Start of video 3.{v}. Hold for a beat, then start talking.'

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
        cl = cue if isinstance(cue, list) else [cue]
        texts = clip_texts([cl[min(k, len(cl) - 1)] for k in range(len(clips))], cues)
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
            # a scene that spans several script cues takes each clip's camera from its own cue
            mine = cl[min(k, len(cl) - 1)]
            later = [cl[min(j, len(cl) - 1)] for j in range(k + 1, len(clips))]
            say = cues[k] if k < len(cues) else ''
            notes(s, cue, f'Clip {k + 1} of {len(clips)} plays by itself.' +
                  (f' Click to this slide as you say: “{say}”' if k else ''), cam_cue=mine,
                  allow_full=mine not in later, text=texts[k])


# ------------------------------------------------------------------ deck

def build(out=os.path.join(HERE, 'module-03.pptx')):
    global DECK
    d = DECK = M03()
    d.use_annotations(3)
    d.intro('03', 'Digital Twin Technologies & Platforms', PRESENTER)
    d.prs.slides[-1].notes_slide.notes_text_frame.text = 'Intro plays automatically. Then cut to full camera.'
    d.camera('Module 3 intro' + FULL)

    # 3.1 Who builds it?
    d.animation(1, ['Meet Sam', 'Three pitches'], 'Meet Sam', 'm03-meet-sam', ['', 'In the first week of the pilot, three vendors contact Sam…'])

    # 3.2 A twin is a stack
    d.divider(2, 4)
    d.cards(2, 'Remember the three parts', 'Remember the three parts', 'True, but not enough to build from',
            [('Physical entity', 'The chemistry building and its labs'),
             ('Virtual replica', 'The digital side, kept up to date'),
             ('Information mechanism', 'The connection, both ways')])
    d.animation(2, ['Five layers'] * 6 + ['Same idea, more detail', 'Back to the pitches'], 'A twin is a stack', 'm03-stack',
                ['', 'At the bottom is sense…', 'Above it is connect…', 'Next comes store…', 'Then model and analyse…',
                 'And at the top is see and act…', 'Now compare the five layers with the three parts…',
                 'Now, back to the three vendors…'])

    # 3.3 From sensor to twin
    d.divider(3, 5)
    d.animation(3, ['What\'s already there'] + ['Three kinds of data'] * 4, 'What’s already there', 'm03-three-kinds-of-data',
                ['', 'Live data: the readings…', 'Static data: the BIM model and the drawings…', 'Event data: the log…',
                 'On its own, each kind tells you little…'])
    d.animation(3, ['One reading\'s journey'] * 4 + ['The pipeline'], 'One reading’s journey', 'm03-one-reading',
                ['', 'So Sam installs a small computer on site…', 'In the cloud, each reading is stored…',
                 'Then the twin platform picks it up…', 'Sensor, gateway, cloud, twin.'])
    d.animation(3, 'Is the reading true?', 'Is the reading true?', 'm03-drifting-sensor',
                ['', 'Some sensors are also in the wrong spot…', 'So before connecting anything…'])

    # 3.4 Where AI fits
    d.divider(4, 4)
    d.bullets(4, 'AI in the stack', 'AI in the stack',
              [[('Lives in ', False), ('model and analyse', True)],
               'Another way to turn data into understanding',
               'Next to simulation and plain rules'])
    d.animation(4, 'Four jobs', 'Four jobs for AI on campus', 'm03-ai-jobs', ['', 'Spotting what is unusual…', 'Forecasting…', 'Fast stand-ins for slow simulations…', 'Reading the real world…'])
    d.animation(4, 'On the building site', 'On the building site', 'm03-scan-vs-design',
                ['', 'Each scan is compared with the designers’ BIM model…'])
    d.cards(4, 'What AI needs', 'What AI needs', 'It learns from data, so it depends on it most',
            [('History', 'A year at least, if seasons matter'),
             ('True data', 'Calibrated sensors in the right place'),
             ('Labels', 'Someone says “fault” or “fine”')])
    d.animation(4, 'The wrong normal', 'The wrong normal', 'm03-wrong-normal', ['', 'So when something really does start to go wrong…', 'Garbage in, garbage out.'])
    d.bullets(4, 'Two more things it needs', 'Two more things it needs',
              [[('What things are and how they connect: ', True), ('AHU-2 serves Labs 1–6 (Module 5)', False)],
               [('Who decides what it may do on its own ', True), ('(Module 7)', False)]])

    # 3.5 Platforms by the job they do
    d.divider(5, 5)
    d.animation(5, ['Sam\'s platform', 'Job 1 · A model of how things connect', 'Job 2 · Where things are',
                    'Job 3 · Seeing it', 'Job 4 · Moving and translating data', 'Back on the stack'],
                'Platforms by the job they do', 'm03-platform-jobs',
                ['', 'The first job is keeping a model of what is in the building…', 'The second job is location…',
                 'The third job is showing the twin to people…', 'The fourth job…', 'Now place these jobs on the stack.'])
    d.cards(5, 'Choosing', 'How Sam chooses', 'Buy or build per layer, and keep the data yours',
            [('Job and layer', 'Start from what Alex needs, not the feature list'),
             ('Fit', 'The BMS, the BIM and the university’s IT'),
             ('Open data', 'Can we get it all back out, in open formats?')])

    # 3.6 Edge, cloud, and getting systems to talk
    d.divider(6, 5)
    d.question(6, 'Where does the computing happen?', 'Where does the computing happen?',
               'On site, next to the building, or in the cloud?')
    d.animation(6, ['On site, in seconds', 'In the cloud, overnight', 'Edge and cloud'], 'Edge and cloud', 'm03-edge-or-cloud',
                ['', 'Now take a different question…', 'So it is not edge or cloud.'])
    d.animation(6, ['Every system speaks its own language', 'APIs', 'Format is not meaning', 'Format is not meaning'],
                'Every system speaks its own language', 'm03-format-vs-meaning',
                ['', 'The usual way to connect them is through APIs…', 'But converting formats solves only half of the problem.',
                 'But nothing tells the computer that those three names are the same room.'])

    # 3.7 Sam's pilot
    d.divider(7, 2)
    d.animation(7, 'Sam\'s pilot, assembled', 'Sam’s pilot, assembled', 'm03-sams-pilot',
                ['', 'Every layer also has a name next to it…'])
    s = d.titled('16 Key takeaways', 7, 'Three takeaways')
    k = d.fill(s, 1, ['A twin is a stack, not a product: ask which layers a vendor covers',
                      'It all rests on the data at the bottom, and AI makes that more true',
                      'The hard part is making it work together: format is not meaning'])
    d.fill(s, 10, 'One thing to measure, who uses it, and the hardest layer')
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=k.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'Three takeaways')
    d.question(7, 'Next: Module 4', 'Robin, from the city, sends a request',
               'The 2035 district heating plan needs each campus building’s heat demand, on the city’s map.')
    d.bullets(7, 'Before you move on', 'Before you move on',
              ['Read the readings', 'Try the practice quiz',
               [('Discussion: ', True), ('one thing to measure, who uses it, and the hardest layer', False)],
               [('Graded quiz 3: ', True), ('three attempts', False)]])

    d.outro('04', 'Spatial Data & Multi-Scale Digital Twins')
    d.prs.slides[-3].notes_slide.notes_text_frame.text = 'Outro plays automatically. "See you in Module 4."'
    d.check_annotations()
    d.prs.save(out)
    return out, len(d.prs.slides)


if __name__ == '__main__':
    print(build())
