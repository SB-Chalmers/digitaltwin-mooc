"""Build the Module 7 deck from script.md and the slide animations.

Speaker notes come from ../script.md: the text under each [SLIDE: …] cue goes into
that slide's notes, with the camera cue on top.

Animated slides: every clip in resources/media/animations/<scene>/render/ becomes its
own slide. The clip plays automatically when the slide starts and holds on its last
frame; the next click cuts to the next clip, whose poster frame is that same last
frame, so the cut is invisible. Scenes that aren't rendered yet get a placeholder.

Run:  python build_module07.py      -> module-07.pptx (needs python-pptx, lxml, pillow)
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
import importlib.util  # noqa: E402
_spec = importlib.util.spec_from_file_location(
    'build_module06', os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'module-06', 'slides', 'build_module06.py'))
M6 = importlib.util.module_from_spec(_spec); _spec.loader.exec_module(M6)  # its link_video() and the interview file names

ANIM = os.path.join(ROOT, 'resources', 'media', 'animations')
SCRIPT = os.path.join(HERE, '..', 'script.md')
M = 'M07 · Future Trends & Wrap-Up'
VIDEOS = ['The question', 'What AI can do today', 'Should the AI decide?', 'Who owns your twin?',
          'What the rules will ask for', 'What lasts']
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


class M07(Deck):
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
        self.fill(s, 10, f'7.{v}'); s.shapes.title.text = VIDEOS[v - 1]
        self.fill(s, 11, f'Video 7.{v} · about {minutes} min')
        self.finish(s, MOR)
        s.notes_slide.notes_text_frame.text = f'Start of video 7.{v}. Hold for a beat, then start talking.'

    def question(self, v, cue, title, body, source=None):
        """A big question with one line of context: the opening of a video or idea."""
        s = self.slide('18 Title only'); self.crumb_v(s, v); s.shapes.title.text = ''
        # grows upwards from the rule; three lines at most, so it stays below the key-term chip (ends at y 196)
        self.box(s, 'Question', 80, 220, 1500, 340, None, text=title, anchor='b',
                 text_style=dict(size=52, bold=True, col='tx1'))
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
                  (f' Click to this slide as you say: “{say}”' if k else ''), cam_cue=cl[min(k, len(cl) - 1)])


    def interview_clip(self, v, cue, name, role, video, pieces):
        """Interview pieces from the Module 6 recordings. Like Module 6, the video is LINKED (not embedded) and
        trimmed in PowerPoint, using Module 6's link_video(). If the video isn't on this machine, a dashed
        !!Video placeholder with the trims stands in."""
        for i, (tin, tout, first, last, dur) in enumerate(pieces):
            s = self.slide('13 Expert interview')
            self.fill(s, 11, name); self.fill(s, 12, role)
            note = [f'{name} · piece {i + 1} of {len(pieces)} · about {dur} s',
                    f'Trim IN  {tin}  “{first}”', f'Trim OUT {tout}  “{last}”']
            # 70+: poster frames of their own, apart from Module 6's clip posters
            linked = M6.link_video(s, video, dict(tin=tin, tout=tout), 70 + i)
            tl = Timeline()
            if linked:
                tl.auto(dict(spid=linked, kind='play', dur=int(dur * 1000)))
                how = (f'Interview piece {i + 1} of {len(pieces)}. The video is LINKED, not embedded: {video} in '
                       f'modules/module-06, trimmed in PowerPoint to {tin}–{tout} (Playback > Trim Video to adjust). '
                       'It starts with the slide. If PowerPoint can’t find the file, keep the video at that path or re-link it.')
            else:
                self.box(s, '!!Video placeholder', 40, 40, 1840, 740, 'bg2', line_c='accent5', line_w=3, dash=True,
                         text=note, anchor='b', inset=40, text_style=dict(size=20, col='tx2'))
                how = (f'Interview piece {i + 1} of {len(pieces)}. Insert the {name} interview video into the video '
                       f'placeholder (behind the dashed box), then Playback > Trim Video: start {tin}, end {tout}, '
                       'Start: Automatically. Then delete the dashed !!Video placeholder box.')
            self.finish(s, fade_transition(), tl)
            how += '\n' + '\n'.join(note)
            if i < len(pieces) - 1:
                s.notes_slide.notes_text_frame.text = how
            else:
                notes(s, cue, how)  # the last piece carries the cue, so the full-camera beat follows it


# ------------------------------------------------------------------ deck

def build(out=os.path.join(HERE, 'module-07.pptx')):
    global DECK
    d = DECK = M07()
    d.use_annotations(7)
    d.intro('07', 'Future Trends & Course Wrap-Up', 'Sanjay Somanath · Chalmers ACE')
    notes_ = d.prs.slides[-1].notes_slide.notes_text_frame
    notes_.text = 'Intro plays automatically. Then cut to full camera.'
    d.camera('Module 7 intro' + FULL)

    # 7.1 The question
    d.question(1, 'Can we put an AI assistant on the campus twin?', '“Can we put an AI assistant on the campus twin?”',
               'Alex’s director has been reading about AI. Answering properly takes everything in this course.')
    s = d.titled('02 Learning objectives', 1, 'Five questions')
    ob = d.fill(s, 1, [[('What ', True), ('can AI actually do for a twin today?', False)],
                       [('Should ', True), ('it be allowed to make decisions?', False)],
                       [('Who ', True), ('owns and controls it?', False)],
                       [('What ', True), ('will the rules ask of our buildings?', False)],
                       [('What ', True), ('lasts, when all of this changes?', False)]])
    tl = Timeline()
    for i in range(5):
        tl.click(dict(spid=ob.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'Five questions')

    # 7.2 What AI can do today
    d.divider(2, 5)
    d.bullets(2, 'LLMs in 2026', 'LLMs in 2026',
              ['Read and write text and code', 'Read images, drawings and scanned PDFs',
               [('Use tools: ', True), ('query databases and APIs, carry out multi-step tasks', False)],
               [('Open standards ', True), ('connect models to data (e.g. Model Context Protocol)', False)]])
    d.animation(2, 'A week with an AI assistant', 'A week with an AI assistant', 'm07-alex-week',
                ['', 'On Monday, Alex hands it the box…', 'On Tuesday, Alex asks the twin a question…',
                 'On Wednesday, the lab managers ask for a dashboard.', 'On Thursday, a new sensor goes into one of the labs.',
                 'And on Friday, Alex, Sam and the team…'])
    d.cards(2, 'It only works on good foundations', 'It only works on good foundations',
            'Take these away and the AI still answers. It just guesses.',
            [('Clean data', 'Calibrated sensors, validated data (Module 3)'),
             ('An ontology', 'The twin knows AHU-2 serves Lab 3 (Module 5)'),
             ('Review', 'A person checks before changes go in')])
    d.interview_clip(2, 'Steve Brown on AI', 'Steve Brown', 'Head of Digital Twins, Sweco', M6.STEVE_VIDEO,
                     [('00:22:33.0', '00:23:18.0', 'So I think moving forwards, you aren’t going to see somebody say, '
                       'magically produce me a digital twin…', '…without those constraints.', 45)])

    # 7.3 Should the AI decide?
    d.divider(3, 5)
    d.question(3, 'AI as the decision layer', 'How much should the AI decide?',
               'An AI can sit in the twin’s loop as a decision layer: data in, analysis, action back out.')
    d.animation(3, 'Four levels', 'One decision, four levels', 'm07-decision-ladder',
                ['', 'At the first level, the AI informs.', 'At the second level, it recommends.',
                 'At the third level, it acts with approval.', 'At the fourth level, it acts alone.'])
    d.bullets(3, 'Who closes the loop?', 'Who closes the loop?',
              [[('Corridor lighting: ', True), ('let it act alone', False)],
               [('Lab ventilation with fume cupboards: ', True), ('it recommends, a person signs off', False)],
               [('The level follows the risk, ', True), ('not what the technology can do', False)]])
    d.cards(3, 'What to watch out for', 'What to watch out for', 'Three things the AHU-2 example brings out',
            [('Accountability', 'A named person owns each decision; the AI logs why'),
             ('Security', 'No more access than a new employee in week one'),
             ('Ethics', 'Building data is often data about people')])
    d.bullets(3, 'The EU AI Act', 'The EU AI Act',
              ['The higher the risk, the stricter the rules',
               'Safety components in critical infrastructure can be high-risk',
               [('High-risk: ', True), ('human oversight, logs, documentation', False)],
               'Phased in: check the dates for your project'])
    d.interview_clip(3, 'Navid Christensen on AI', 'Navid Christensen', 'Architect and methodology lead, White Arkitekter',
                     M6.NAVID_VIDEO,
                     [('00:16:31.2', '00:16:45.0', 'But an AI generated summary should not be confused with an objective '
                       'representation of what people think.', '…not silently decide what that information means.', 14),
                      ('00:17:26.6', '00:17:44.0', 'I don’t necessarily see agents as autonomous decision makers.',
                       '…help us notice things and ask better questions.', 17)])

    # 7.4 Who owns your twin?
    d.divider(4, 5)
    d.question(4, 'Who owns your twin?', 'Who owns your twin?',
               'The director is picturing a cloud service. That’s one way, not the only one, and the choice decides who is in control.')
    s = d.titled('08 Comparison table', 4, 'Cloud or local?')
    rows = [['', 'Cloud model', 'Local, open-weight model'],
            ['Capability', 'The most capable', 'Smaller, often enough'],
            ['Your data', 'Leaves campus', 'Stays at home'],
            ['Cost', 'Per question (tokens)', 'Hardware you own'],
            ['Who changes it', 'The provider', 'You']]
    tbl = s.placeholders[10].insert_table(len(rows), len(rows[0])).table
    for row in tbl.rows:
        row.height = Emu(emu(100))
    for r, row in enumerate(rows):
        for c, val in enumerate(row):
            cell = tbl.cell(r, c); cell.text = val
            for p in cell.text_frame.paragraphs:
                for run in p.runs:
                    run.font.size = Pt(22); run.font.bold = (r == 0 or c == 0)
    d.finish(s, MOR); notes(s, 'Cloud or local?')
    d.cards(4, 'Every question has a price', 'Every question has a price', 'Two things that push the choice',
            [('Tokens', 'LLMs for language, plain rules for the rest'),
             ('Upkeep', 'Models change and retire: pin versions, keep tests'),
             ('People', 'Keep someone who understands the system')])
    d.animation(4, 'Everything is getting cheaper', 'Everything is getting cheaper', 'm07-cost-curves',
                ['', 'Sensors and small computers…', 'Good open-source software…', 'And with AI helping to write code…'])
    d.cards(4, 'Open beats locked in', 'Open beats locked in',
            'When building is cheap, lock-in is the expensive mistake',
            [('Hardware', 'Open sensors that talk to more than one platform'),
             ('Software', 'Open source, so no single vendor holds your twin'),
             ('Standards', 'IFC, CityGML and your ontology (Modules 4 and 5)')])
    d.animation(4, 'Swap, don\'t rebuild', 'Swap, don’t rebuild', 'm07-swap-layers',
                ['', 'The sensors, the platform, the AI model…', 'What stays is the building, the data and the ontology.'])

    # 7.5 What the rules will ask for
    d.divider(5, 4)
    d.question(5, 'What the rules will ask for', 'What will the rules ask of your building?',
               'More and more of what a twin holds is becoming something buildings are required to have.')
    d.bullets(5, 'The EPBD', 'The EPBD (recast 2024)',
              [[('Zero-emission ', True), ('new buildings: public from 2028, all from 2030', False)],
               'Renovating the worst-performing buildings',
               'Building automation and control in larger non-residential buildings',
               'A smart readiness indicator'])
    d.cards(5, 'Passport and logbook', 'A twin on paper', 'What the EPBD and product rules bring in',
            [('Passport', 'A step-by-step renovation plan for one building'),
             ('Logbook', 'A building’s data, filled in from design and construction on'),
             ('Products', 'Construction products get their own data')])
    d.cards(5, 'Data you can get and share', 'Data you can get and share', 'The rules about data itself',
            [('Data Act', 'Your right to your devices’ data, and to switch cloud'),
             ('Data spaces', 'Share energy and mobility data on agreed terms'),
             ('Open data', 'INSPIRE and high-value datasets, free to use')])
    d.animation(5, 'The rules point at the twin', 'The rules all point at the same data', 'm07-policy-map',
                ['', 'Data about buildings that is accurate…'])

    # 7.6 What lasts
    d.divider(6, 3)
    d.question(6, 'What lasts', 'What lasts?',
               'Models, platforms and rules will change. The principles from this course won’t.')
    s = d.titled('16 Key takeaways', 6, 'Seven things that last')
    k = d.fill(s, 1, ['Know your data flows (M1)', 'Name things precisely, use the standards (M2)',
                      'Get the data right first (M3)', 'Pick the right scale (M4)',
                      'Give the twin an ontology (M5)', 'Have a roadmap and owners (M6)',
                      'Keep AI swappable, a person in charge (M7)'])
    for para in k.text_frame.paragraphs:
        for run in para.runs:
            run.font.size = Pt(20)  # seven lines don't fit at the layout's size
    d.fill(s, 10, 'Capstone 2, with this as your future-proofing checklist')
    tl = Timeline()
    for i in range(7):
        tl.click(dict(spid=k.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'Seven things that last')
    d.animation(6, 'Alex\'s call, one last time', 'Alex’s call, one last time', 'm07-alex-replay',
                ['', 'But this time, the sensors on the ventilation unit…', 'The assistant flagged the vibration trend…',
                 'Nobody calls Alex at two in the morning.'])
    d.bullets(6, 'Before you go', 'Before you go',
              [[('Capstone 2: ', True), ('due at the end of this week', False)], 'Do the last quiz',
               'Reply to your own week-one forum post: did you get what you wanted?',
               'Keep going: the readings, and the Digital Twin Cities Centre'])

    d.outro('', 'Thanks for taking the course')
    s = d.prs.slides[-3]
    for sh in s.shapes:
        if sh.name == 'Next label':
            sh.text_frame.paragraphs[0].runs[0].text = 'Course complete'
    notes_ = s.notes_slide.notes_text_frame
    notes_.text = 'Outro plays automatically. Last slide of the course.'
    d.check_annotations()
    d.prs.save(out)
    return out, len(d.prs.slides)


if __name__ == '__main__':
    print(build())
