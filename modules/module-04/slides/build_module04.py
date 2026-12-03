"""Build the Module 4 deck from script.md and the slide animations.

Speaker notes come from ../script.md: the text under each [SLIDE: …] cue goes into
that slide's notes, with the camera cue on top.

Animated slides: every clip in resources/media/animations/<scene>/render/ becomes its
own slide. The clip plays automatically when the slide starts and holds on its last
frame; the next click cuts to the next clip, whose poster frame is that same last
frame, so the cut is invisible. Scenes that aren't rendered yet get a placeholder.

Run:  python build_module04.py      -> module-04.pptx (needs python-pptx, lxml, pillow)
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
M = 'M04 · Spatial Data & Multi-Scale Digital Twins'
VIDEOS = ['Robin’s email', 'Where is it?', 'How much detail?', 'Speaking the same language',
          'BIM meets GIS', 'Recap']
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


class M04(Deck):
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
        self.fill(s, 10, f'4.{v}'); s.shapes.title.text = VIDEOS[v - 1]
        self.fill(s, 11, f'Video 4.{v} · about {minutes} min')
        self.finish(s, MOR)
        s.notes_slide.notes_text_frame.text = f'Start of video 4.{v}. Hold for a beat, then start talking.'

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
        """A full-camera beat at the end of an animated cue comes after the last clip, not after the first."""
        cl = cue if isinstance(cue, list) else [cue]
        held = [c + FULL for c in cl if c + FULL in SCRIPT_TEXT and c + FULL not in self.done_full]
        self.done_full.update(held)
        self._animation(v, cue, title, scene, cues)
        for h in held:
            self.camera(h)

    def _animation(self, v, cue, title, scene, cues):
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



def table(d, v, cue, title, rows, size=22):
    s = d.titled('08 Comparison table', v, title)
    tbl = s.placeholders[10].insert_table(len(rows), len(rows[0])).table
    for row in tbl.rows:
        row.height = Emu(emu(96))
    for r, row in enumerate(rows):
        for c, val in enumerate(row):
            cell = tbl.cell(r, c); cell.text = val
            for p in cell.text_frame.paragraphs:
                for run in p.runs:
                    run.font.size = Pt(size); run.font.bold = (r == 0 or c == 0)
    d.finish(s, MOR); notes(s, cue)
    return s


# ------------------------------------------------------------------ deck

def build(out=os.path.join(HERE, 'module-04.pptx')):
    global DECK
    d = DECK = M04()
    d.use_annotations(4)
    d.intro('04', 'Spatial Data & Multi-Scale Digital Twins', 'Sanjay Somanath · Chalmers ACE')
    d.prs.slides[-1].notes_slide.notes_text_frame.text = 'Intro plays automatically. Then cut to full camera.'
    d.camera('Module 4 intro' + FULL)

    # 4.1 Robin's email
    d.animation(1, "Robin's email", 'Robin’s email', 'm04-robins-email',
                ['', 'It sounds like a simple request.', 'And that’s where it gets tricky.'])
    d.cards(1, 'Three people, one twin', 'Beyond the campus', 'Someone builds it, someone uses it, someone asks for something from it.',
            [('Sam builds it', 'Digital twin developer on the university’s digital team'),
             ('Alex uses it', 'Facility manager, owns the campus data'),
             ('Robin asks', 'Energy planner at the city, wants data from the twin')])
    d.bullets(1, 'This module', 'This module answers Robin’s email',
              ['Where things are', 'How much detail you need', 'The standards that let a campus and a city share data'])

    # 4.2 Where is it?
    d.divider(2, 5)
    d.animation(2, "Sam's first afternoon", 'Sam’s first afternoon', 'm04-where-is-it',
                ['', 'Then Sam adds the campus buildings, straight from the BIM models.', 'So what went wrong?',
                 'And Alex’s phone uses GPS…'])
    d.bullets(2, 'Coordinate systems', 'Coordinate reference systems',
              [[('WGS 84 ', True), ('GPS: latitude and longitude, in degrees', False)],
               [('National grids ', True), ('like SWEREF 99 TM: metres east and north', False)],
               [('BIM local ', True), ('millimetres from a corner of the building', False)],
               [('Each works on its own. ', True), ('Problems come when you mix them without realising.', False)]])
    d.bullets(2, 'Georeferencing', 'Pin the model to the earth',
              ['One point you know in both systems', 'The direction to north', 'The height system'])
    d.animation(2, 'Vector and raster', 'Vector and raster', 'm04-vector-raster',
                ['', 'Raster data works differently.', 'So vector is good for things…'])
    table(d, 2, "Formats you'll meet", 'Formats you’ll meet',
          [['Holds', 'Formats'], ['Vector', 'GeoJSON · GeoPackage · Shapefile'], ['Raster', 'GeoTIFF'],
           ['Point clouds', 'LAS · LAZ'], ['3D city', 'CityGML · CityJSON'], ['Buildings', 'IFC']])
    d.bullets(2, 'Where the data comes from', 'Where the data comes from',
              [[('National mapping agencies ', True), ('like Lantmäteriet: maps, elevation, footprints', False)],
               [('Much of it is open data', True)],
               [('INSPIRE ', True), ('makes public bodies share spatial data in common ways (Module 7)', False)]])

    # 4.3 How much detail?
    d.divider(3, 5)
    d.animation(3, 'Zoom out', 'Zoom out', 'm04-zoom-out',
                ['', 'Now zoom out to the chemistry building.', 'Zoom out again to the campus.', 'And then the city.',
                 'And at this scale, most of the data isn’t yours any more.'])
    d.bullets(3, 'What changes as you zoom out', 'What changes as you zoom out',
              ['The extent grows', 'The resolution drops', 'The number of objects explodes', 'The update rate slows',
               'The owner changes'])
    d.animation(3, 'One meter, two views', 'One meter, two views', 'm04-three-views',
                ['', 'So Sam doesn’t send Robin everything from the building management system.', 'Robin never sees a fan, and doesn’t need to.',
                 'The detailed data stays on campus.'])
    d.bullets(3, 'Picking the scale', 'Picking the scale: five questions',
              ['What’s the question?', 'Who’s asking it?', 'How far does it reach?', 'How often does the answer change?',
               'Whose data is it?'])

    # 4.4 Speaking the same language
    d.divider(4, 6)
    d.bullets(4, 'Speaking the same language', 'Speaking the same language',
              [[('ISO 19100 series: ', True), ('geographic information', False)],
               [('ISO 19111 ', True), ('coordinate reference systems', False)],
               [('ISO 19107 ', True), ('geometry: points, lines, surfaces, solids', False)]])
    d.animation(4, 'A picture or the data?', 'A picture or the data?', 'm04-web-services',
                ['', 'With a Web Feature Service, or its newer version called OGC API Features…', 'And if Robin’s colleagues want to look around the whole city in 3D…',
                 'So in short: a map service gives you a picture…'])
    d.bullets(4, 'CityGML', 'CityGML: a city model with meaning',
              [[('OGC standard, ', True), ('now at version 3.0; CityJSON is a lighter encoding', False)],
               [('A building is a building, ', True), ('with roof, walls, height, use and year built', False)],
               [('Roads, terrain, water and vegetation too', True)]])
    d.animation(4, 'Level of detail', 'Level of detail', 'm04-lod',
                ['', 'At LoD1, it’s a simple block…', 'LoD2 adds the real shape of the roof.', 'LoD3 adds windows, doors and things on the outside…',
                 'And the latest version of CityGML can also describe the spaces inside…', 'So which one do you need?'])
    d.bullets(4, 'An open urban platform', 'DIN SPEC 91357',
              ['A city data platform in layers, with open interfaces', 'Campus, energy company and city plug into the same platform',
               'For Robin: a live link instead of a spreadsheet in March'])
    table(d, 4, 'IFC and CityGML', 'IFC and CityGML',
          [['', 'IFC', 'CityGML'], ['Describes', 'How a building is made', 'How a city looks and is used'],
           ['Detail', 'Every wall, duct and fume cupboard', 'Buildings, roads, terrain'],
           ['Where they meet', 'The building', 'The building'],
           ['Since IFC 4.3', 'Bridges, roads, rail and ports', 'Meets GIS the same way']])

    # 4.5 BIM meets GIS
    d.divider(5, 5)
    d.question(5, 'Can we just drop it in?', 'Can we just drop the BIM into the city model?',
               'Short answer: not without some work.')
    d.bullets(5, "Where BIM and GIS don't match", 'Where BIM and GIS don’t match',
              [[('Coordinates: ', True), ('local vs georeferenced (IfcMapConversion, if filled in)', False)],
               [('Detail: ', True), ('millimetres vs metres', False)],
               [('Inside vs outside', True)],
               [('Names: ', True), ('IfcSpace vs a CityGML room, different IDs', False)],
               [('Purpose: ', True), ('made to build vs made to plan', False)]])
    d.animation(5, 'Pinning the building', 'Pinning the building', 'm04-bim-meets-gis',
                ['', 'First, Sam places the building on the map.', 'Second, Sam simplifies the building for the city.', 'Finally, Sam keeps the two versions connected.'])
    d.animation(5, "Robin's answer", 'Robin’s answer', 'm04-heat-map',
                ['', 'Every campus building is on the city’s map…', 'And one building stands out.',
                 'So Robin waits.', 'There’s no point upgrading the substation for labs that are about to change.'])
    d.animation(5, 'The twin feeds the refit', 'The twin feeds the refit', 'm04-design-twin',
                ['', 'The design team’s model then goes onto the city’s map…', 'So Robin can see what the refitted building will need…'])
    d.bullets(5, 'Same twin, other questions', 'Same twin, other questions',
              ['Which roofs suit solar panels?', 'What would a new building permit affect?', 'How do I find my way around campus?',
               'Which buildings are at risk in a cloudburst?'])

    # 4.6 Recap
    d.divider(6, 2)
    s = d.titled('16 Key takeaways', 6, 'Three things from this module')
    k = d.fill(s, 1, ['A twin needs to know where: coordinates and georeferencing',
                      'Pick the scale from the question, and the data follows',
                      'Standards let the pieces fit: CityGML and LoD, IFC, OGC'])
    d.fill(s, 10, 'Module 05: Data, Ontologies, & Integration')
    tl = Timeline()
    for i in range(3):
        tl.click(dict(spid=k.shape_id, para=i, kind='fly-up'))
    d.finish(s, MOR, tl); notes(s, 'Key takeaways')
    d.question(6, 'Next: Module 5', 'Lab 3 · Room C3.012 · Building 7',
               'Everything lines up on the map. But the twin doesn’t know these are the same thing. '
               'More on that in Module 5.')
    d.bullets(6, 'Before you move on', 'Before you move on',
              ['Have a look at the readings', 'Try the practice quiz',
               'Forum: run one question from your work through the five scale questions',
               'Then the graded quiz'])

    d.outro('05', 'Data, Ontologies, & Integration')
    d.prs.slides[-3].notes_slide.notes_text_frame.text = (
        'Outro plays automatically.\n\n' + SCRIPT_TEXT.get('Module 4 outro', ('', ''))[1])
    d.check_annotations()
    d.prs.save(out)
    return out, len(d.prs.slides)


if __name__ == '__main__':
    print(build())
