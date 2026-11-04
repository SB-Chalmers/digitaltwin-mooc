"""Build the Module 6 deck from script.md and the slide animations.

Speaker notes come from ../script.md: the text under each [SLIDE: …] cue goes into
that slide's notes, with the camera cue on top.

Animated slides: every clip in resources/media/animations/<scene>/render/ becomes its
own slide. The clip plays automatically when the slide starts and holds on its last
frame; the next click cuts to the next clip, whose poster frame is that same last
frame, so the cut is invisible. Scenes that aren't rendered yet get a placeholder.

Run:  python build_module06.py      -> module-06.pptx (needs python-pptx, lxml, pillow)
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
M = 'M06 · Expert Perspectives & Implementation'
VIDEOS = ['Alex’s proposal', 'Steve Brown', 'Navid Christensen', 'Sharing with the city',
          'From insights to a roadmap', 'Recap']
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


class M06(Deck):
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
        self.fill(s, 10, f'6.{v}'); s.shapes.title.text = VIDEOS[v - 1]
        self.fill(s, 11, f'Video 6.{v} · about {minutes} min')
        self.finish(s, MOR)
        s.notes_slide.notes_text_frame.text = f'Start of video 6.{v}. Hold for a beat, then start talking.'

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

    def animation(self, v, cue, title, scene, cues, sel=None):
        """One slide per rendered clip (only the clips in sel, if given); a placeholder if not rendered."""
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
        sel = list(sel) if sel is not None else list(range(len(clips)))
        for j, k in enumerate(sel):
            clip = clips[k]
            s = self.titled('18 Title only', v, title)
            poster = clips[k - 1].replace('.mp4', '.png') if k else BLANK
            mv = s.shapes.add_movie(clip, *(Emu(emu(x)) for x in CANVAS), poster_frame_image=poster,
                                    mime_type='video/mp4')
            mv.name = f'Animation {scene} clip {k + 1}'
            mv._element.nvPicPr.cNvPr.set('descr', f'Animation: {title} (part {k + 1} of {len(clips)})')
            for t in s._element.findall('{http://schemas.openxmlformats.org/presentationml/2006/main}timing'):
                s._element.remove(t)
            # the first clip morphs in with the slide; later clips cut, which is invisible
            if j == 0:
                s._element.append(parse_xml(f'<p:wrap {NS}>{MOR}</p:wrap>')[0])
            s._element.append(parse_xml(autoplay_timing(mv.shape_id, clip_ms(clip))))
            say = cues[j] if j < len(cues) else ''
            # a scene that spans several script cues takes each clip's camera from its own cue
            cl = cue if isinstance(cue, list) else [cue]
            notes(s, cue, f'Clip {k + 1} of {len(clips)} plays by itself.' +
                  (f' Click to this slide as you say: “{say}”' if j else ''), cam_cue=cl[min(j, len(cl) - 1)])


# ------------------------------------------------------------------ deck


    def expert(self, v, cue, name, role, listen):
        """The expert's name card before an interview, with the one thing to listen for."""
        s = self.slide('18 Title only'); self.crumb_v(s, v); s.shapes.title.text = ''
        self.box(s, 'Expert name', 80, 300, 1400, 120, None, text=name, anchor='b',
                 text_style=dict(size=60, bold=True, col='tx1'))
        self.box(s, 'Expert role', 80, 430, 1400, 60, None, text=role, text_style=dict(size=28, col='tx2'))
        self.box(s, 'Expert rule', 80, 530, 120, 8, 'accent2')
        b = self.box(s, 'Listen for', 80, 570, 1300, 160, None, text=f'Listen for: {listen}',
                     text_style=dict(size=32, bold=True, col='accent1'))
        self.finish(s, MOR, Timeline().click(dict(spid=b, kind='fade'))); notes(s, cue)
        return s

    def interview(self, v, name, role, minutes):
        """The template's interview layout: drop the edited interview into the video placeholder."""
        s = self.slide('13 Expert interview')
        self.fill(s, 11, name); self.fill(s, 12, role)
        self.finish(s, fade_transition())
        s.notes_slide.notes_text_frame.text = (f'Interview with {name} (edited, about {minutes} min). Insert the video into '
                                               'the placeholder and set it to play automatically. Use the module '
                                               'animations as cutaways where the topic matches.')
        return s


# ------------------------------------------------------------------ deck

def build(out=os.path.join(HERE, 'module-06.pptx')):
    global DECK
    d = DECK = M06()
    d.use_annotations(6)
    d.intro('06', 'Expert Perspectives & Implementation', 'Sanjay Somanath · Chalmers ACE')
    d.prs.slides[-1].notes_slide.notes_text_frame.text = 'Intro plays automatically. Then cut to full camera.'
    d.camera('Module 6 intro' + FULL)

    # 6.1 Alex's proposal
    d.animation(1, ['Twenty buildings by 2028', 'Three sides of one plan'], 'Alex’s plan, from three sides',
                'm06-expert-lenses', ['', 'The first side is technology and money…', 'The second side is people…',
                                      'And the third side is the city…'], sel=range(4))
    d.bullets(1, 'How to watch this week', 'How to watch this week',
              [[('Steve Brown: ', True), ('what makes the second twin cheaper than the first?', False)],
               [('Navid Christensen: ', True), ('what does the twin miss about the people using it?', False)],
               [('Video 6.5: ', True), ('turn it into a roadmap for Capstone 2', False)],
               [('Capstone 1: ', True), ('due at the end of this week', False)],
               [('Capstone 2: ', True), ('opens this week, due end of week 7', False)]])

    # 6.2 Steve Brown
    d.divider(2, 12)
    d.expert(2, 'Steve Brown', 'Steve Brown', 'Head of Digital Twins, Sweco',
             'what makes the second twin cheaper than the first?')
    d.interview(2, 'Steve Brown', 'Head of Digital Twins, Sweco', 10)
    d.animation(2, 'Twin 1 buys the platform', 'Twin 1 buys the platform', 'm06-cost-per-twin',
                ['', 'The physics building reuses all of that…', 'And by building twenty…',
                 'That’s also the difference between a tactical twin and a strategic one…'])

    # 6.3 Navid Christensen
    d.divider(3, 10)
    d.expert(3, 'Navid Christensen', 'Navid Christensen', 'Architect and methodology lead, White Arkitekter',
             'what does the twin miss about people?')
    d.interview(3, 'Navid Christensen', 'Architect and methodology lead, White Arkitekter', 9)
    d.animation(3, 'Silence is data too', 'Silence is data too', 'm06-human-layer',
                ['', 'And both say everything’s fine…', 'But look at what people actually do…',
                 'That’s what Navid calls silent data…', 'So you ask…'])

    # 6.4 Sharing with the city
    d.divider(4, 5)
    d.question(4, 'Robin\'s request', '“What’s the heat demand of every campus building?”',
               'Robin, the city’s energy planner, needs it for the 2035 district heating plan. '
               'How do you share across organisations without losing control?')
    d.animation(4, ['One big database?', 'A data space'], 'Sharing without handing it over', 'm06-data-spaces',
                ['', 'A data space turns that around…', 'So Robin asks for hourly heat demand per building…',
                 'Then Robin asks for occupancy per room…'])
    d.bullets(4, 'Who\'s behind this', 'Data spaces are already being built',
              [[('EU data strategy: ', True), ('common European data spaces, e.g. energy and mobility', False)],
               [('IDSA: ', True), ('the connector and how it enforces usage rules', False)],
               [('Gaia-X: ', True), ('shared rules and trust between participants', False)],
               [('Research: ', True), ('the city twin as a federation of twins (Module 2)', False)]])

    # 6.5 From insights to a roadmap
    d.divider(5, 6)
    d.question(5, 'Twenty buildings, one step at a time', 'Twenty buildings, one step at a time',
               'A roadmap: phases, each with a goal, a gate to pass before the next one starts, and the people who join.')
    d.animation(5, 'Alex\'s roadmap', 'Alex’s roadmap', 'm06-roadmap',
                ['', 'Phase two, shadow…', 'Phase three, close the loop…', 'Phase four, roll out…',
                 'And phase five, federate…'], sel=range(5))
    d.animation(5, 'Who owns it, who runs it', 'Who owns it, who runs it', 'm06-who-owns-who-runs',
                ['', 'Alex runs it day to day…', 'Sam builds and updates it…',
                 'And a few more people are in the loop…', 'Remember the handover rule from Module 2?'])
    d.animation(5, 'Your turn', 'Your turn: a roadmap for Capstone 2', 'm06-roadmap', [''], sel=[5])

    # 6.6 Recap
    d.divider(6, 2)
    d.animation(6, 'Back to Alex\'s plan', 'Back to Alex’s plan', 'm06-expert-lenses', [''], sel=[4])
    s = d.titled('16 Key takeaways', 6, 'Three things from this week')
    k = d.fill(s, 1, ['The first twin buys the platform; the value is in the next one',
                      'The data doesn’t see everything: ask the people',
                      'A roadmap with gates, and people who own, run and update it'])
    d.fill(s, 10, 'Module 07: Future Trends & Course Wrap-Up')
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=k.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'Three things from this week')
    d.bullets(6, 'Before you move on', 'Before you move on',
              [[('Reflection questions: ', True), ('required, and short', False)],
               [('Capstone 1: ', True), ('due at the end of this week', False)],
               [('Capstone 2: ', True), ('start your roadmap while it’s fresh', False)]])

    d.outro('07', 'Future Trends & Course Wrap-Up')
    d.prs.slides[-3].notes_slide.notes_text_frame.text = 'Outro plays automatically.'
    d.check_annotations()
    d.prs.save(out)
    return out, len(d.prs.slides)


def build_roadmap_template(out=os.path.join(HERE, 'roadmap-template.pptx')):
    """Learner download for Capstone 2: Alex's roadmap as a worked example, then an empty one."""
    d = Deck()
    head = ['', 'Phase 1', 'Phase 2', 'Phase 3', 'Phase 4', 'Phase 5']
    labels = ['Name', 'Goal', 'Gate (a yes/no question)', 'Who joins', 'Owns · updates · may act']
    alex = [['Define', 'Shadow', 'Close the loop', 'Roll out', 'Federate'],
            ['Fume cupboard safety and holiday energy, chemistry', 'Live BMS data into a graph, read-only, chemistry only',
             'Holiday schedule sent back to AHU-2', '19 buildings, same ontology, same pipelines', 'Share through the city data space'],
            ['Owner named, budget agreed?', 'Data passes the quality checks?', 'Safety officer signs off?',
             'Cost per twin falling?', 'Usage rules agreed?'],
            ['Alex, estates director', '+ Sam (twin developer)', '+ BMS contractor, safety officer', '+ ontology steward',
             '+ Robin (the city), legal'],
            ['Director · Alex · –', 'Director · Sam · nobody (read-only)', 'Director · Sam · Alex, with sign-off',
             'Director · Sam + steward · Alex', 'Director · Sam + steward · Alex; the city reads only']]
    for title, body in [('Example: Alex’s campus twin', alex), ('Your roadmap', [[''] * 5 for _ in labels])]:
        s = d.slide('08 Comparison table'); s.shapes.title.text = title
        d.crumb(s, 'M06 · Roadmap template for Capstone 2')
        tbl = s.placeholders[10].insert_table(len(labels) + 1, 6).table
        tbl.columns[0].width = Emu(emu(300))
        for c in range(1, 6):
            tbl.columns[c].width = Emu(emu(292))
        for r in range(len(labels) + 1):
            tbl.rows[r].height = Emu(emu(60 if r == 0 else 120))
            for c in range(6):
                val = head[c] if r == 0 else (labels[r - 1] if c == 0 else body[r - 1][c - 1])
                cell = tbl.cell(r, c); cell.text = val
                for para in cell.text_frame.paragraphs:
                    for run in para.runs:
                        run.font.size = Pt(16 if r and c else 18); run.font.bold = (r == 0 or c == 0)
        s.notes_slide.notes_text_frame.text = ('Three to five phases. Start small. One goal and one gate per phase. '
                                               'For every phase, name who owns the twin, who updates it and who may act on it.')
    d.prs.save(out)
    return out


if __name__ == '__main__':
    print(build())
    print(build_roadmap_template())
