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


    @staticmethod
    def _kicker(card):
        """First paragraph of an overlay card is a small purple kicker."""
        from pptx.enum.dml import MSO_THEME_COLOR
        p = card_tf(card).paragraphs[0]
        for r in p.runs:
            r.font.size = Pt(16)
            r.font.color.theme_color = MSO_THEME_COLOR.ACCENT_1
        p.space_after = Pt(6)

    def interview_cut(self, v, name, role, cut, video=None):
        """An interview as edited clips: a chapter card before each clip, and a clip slide whose edit note
        gives the source in and out points. The edit note is named !!Edit note: delete it before recording."""
        plan, total = cut_plan(cut)
        chapters = [i for i, c in enumerate(cut) if i == 0 or c.get('card', True)]
        for i, (c, a, b, dur) in enumerate(plan):
            ch = sum(1 for j in chapters if j <= i)
            if i in chapters and i:
                s = self.slide('18 Title only'); s.shapes.title.text = ''
                self.box(s, 'Chapter background', 0, 0, 1920, 1080, 'tx1')
                self.box(s, 'Chapter number', 120, 330, 1200, 60, None, text=f'{name.upper()} · {ch} OF {len(chapters)}',
                         text_style=dict(size=20, bold=True, col='accent5'))
                self.box(s, 'Chapter rule', 120, 410, 120, 8, 'accent2')
                # one line of title: 30 characters fit at 44 pt even in a wide fallback font (1 grid px = 0.5 pt); keep titles that short
                assert len(c['title']) <= 30, c['title']
                tsize = 44
                self.box(s, 'Chapter title', 120, 440, 1720, 130, None, text=c['title'], anchor='ctr',
                         text_style=dict(size=tsize, bold=True, col='bg1'))
                if c['quote']:
                    self.box(s, 'Chapter quote', 120, 610, 1680, 200, None, text=f'“{c["quote"]}”',
                             text_style=dict(size=28, col='bg1'))
                self.finish(s, fade_transition())
                s.notes_slide.notes_text_frame.text = (f'Chapter card {ch} of {len(chapters)}, on screen for {CARD_S} s at '
                                                       f'{_mmss(a - CARD_S)} in the edited interview.')
            s = self.slide('13 Expert interview')
            self.fill(s, 11, name); self.fill(s, 12, role)
            note = [f'VIDEO PLACEHOLDER · {name} · clip {i + 1} of {len(cut)} · {_mmss(dur)}',
                    f'Trim IN  {c["tin"]}  “{c["first"]}”', f'Trim OUT {c["tout"]}  “{c["last"]}”',
                    f'Programme {_mmss(a)}–{_mmss(b)} of {_mmss(total)}']
            if c.get('cutaway'):
                note.append('Cutaway: ' + c['cutaway'])
            tl, ov_notes = OverlayTimeline(), []
            linked = link_video(s, video, c, i) if video else None
            if linked:
                tl.auto(dict(spid=linked, kind='play', dur=int(dur * 1000)))
                # the name card fades in after the cut and out again, rather than staying on
                names = [ph.shape_id for ph in s.placeholders if ph.placeholder_format.idx in (11, 12)]
                tl.at(0.8, [linked + 1, linked + 2] + names, LT_HOLD)
            else:
                # stands in for the video until it's available; stops above the lower third
                self.box(s, '!!Video placeholder', 40, 40, 1840, 740, 'bg2', line_c='accent5', line_w=3, dash=True,
                         text=note, anchor='b', inset=40, text_style=dict(size=20, col='tx2'))
            for k, o in enumerate(c.get('overlays', [])):
                at = _sec(o['at']) - _sec(c['tin'])
                if o.get('rec'):
                    # a screen recording of Navid's prototype, full-frame, with an English caption card top left;
                    # a dashed placeholder until shot-N.mp4 exists in modules/module-06/prototype-recording/
                    rec = rec_clip(o['rec'])
                    hold = (clip_ms(rec) if rec else o['secs'] * 1000) + 1500
                    if rec:
                        back = self.box(s, f'Recording {k + 1} backdrop', 0, 0, 1920, 1080, 'bg1')
                        mv = s.shapes.add_movie(rec, 0, 0, Emu(emu(1920)), Emu(emu(1080)),
                                                poster_frame_image=_poster(rec, 0.2, f'rec-shot-{o["rec"]}'),
                                                mime_type='video/quicktime' if rec.endswith('.mov') else 'video/mp4')
                        mv.name = f'Recording {k + 1} prototype shot {o["rec"]}'
                        mv._element.nvPicPr.cNvPr.set('descr', f'Screen recording of the street twin prototype: {o["does"]}')
                        for tm in s._element.findall('{http://schemas.openxmlformats.org/presentationml/2006/main}timing'):
                            s._element.remove(tm)
                        shown, extra = [back, mv.shape_id], [dict(spid=mv.shape_id, kind='play', dur=clip_ms(rec))]
                    else:
                        ph = self.box(s, f'!!Recording {k + 1} placeholder', 0, 0, 1920, 1080, 'bg2', line_c='accent5',
                                      line_w=3, dash=True, anchor='ctr', inset=120,
                                      text=[f'SCREEN RECORDING · PROTOTYPE SHOT {o["rec"]} · {o["secs"]} s', o['does'],
                                            f'Save it as modules/module-06/prototype-recording/shot-{o["rec"]}.mp4 '
                                            'and rebuild (see RUNBOOK.md there).'],
                                      text_style=dict(size=24, col='tx2'))
                        shown, extra = [ph], ()
                    if o.get('kicker'):
                        card = self.box(s, f'Recording {k + 1} caption', REC_CAP[0], REC_CAP[1], REC_CAP[2], REC_CAP[3],
                                        'bg1', geom='roundRect', text=[o['kicker'].upper(), o['text']], inset=36,
                                        anchor='ctr', text_style=dict(size=24, bold=True, col='tx1'))
                        self._kicker(next(x for x in s.shapes if x.shape_id == card))
                        rule = self.box(s, f'Recording {k + 1} caption rule', REC_CAP[0], REC_CAP[1], 14, REC_CAP[3], 'accent2')
                        shown += [card, rule]
                    tl.at(at, shown, hold, extra=extra)
                    ov_notes.append(f'Recording {k + 1} at {o["at"]} (clip {_mmss(at)}), {hold / 1000:.0f} s: prototype '
                                    f'shot {o["rec"]} ({o["does"]})' + (f'; caption: {o["kicker"]}: {o["text"]}' if o.get('kicker') else '')
                                    + ('' if rec else ' [NOT RECORDED YET: placeholder]'))
                    continue
                if o.get('anim'):
                    # a full-frame cutaway: the speaker keeps talking underneath, the animation plays over them
                    clip = cutaway_clip(o['anim'], o.get('clips', [1]))
                    if clip:
                        back = self.box(s, f'Cutaway {k + 1} backdrop', 0, 0, 1920, 1080, 'bg1')
                        mv = s.shapes.add_movie(clip, *(Emu(emu(x)) for x in (80, 180, 1760, 720)),
                                                poster_frame_image=cutaway_poster(o['anim'], o.get('clips', [1])), mime_type='video/mp4')
                        mv.name = f'Cutaway {k + 1} {o["anim"]}'
                        mv._element.nvPicPr.cNvPr.set('descr', f'Animation: {o["kicker"]}. {o["text"]}')
                        for tm in s._element.findall('{http://schemas.openxmlformats.org/presentationml/2006/main}timing'):
                            s._element.remove(tm)
                        ms = clip_ms(clip)
                        tl.at(at, [back, mv.shape_id], ms + 1500, extra=[dict(spid=mv.shape_id, kind='play', dur=ms)])
                        ov_notes.append(f'Cutaway {k + 1} at {o["at"]} (clip {_mmss(at)}), {ms / 1000:.0f} s: animation '
                                        f'{o["anim"]} ({o["kicker"]}) over the interview audio')
                        continue
                card = self.box(s, f'Overlay {k + 1}', OV[0], OV[1], OV[2], OV[3], 'bg1', geom='roundRect',
                                text=[o['kicker'].upper(), o['text']], inset=36, anchor='ctr',
                                text_style=dict(size=24, bold=True, col='tx1'))
                self._kicker(next(x for x in s.shapes if x.shape_id == card))
                rule = self.box(s, f'Overlay {k + 1} rule', OV[0], OV[1], 14, OV[3], 'accent2')
                tl.at(at, [card, rule], OV_HOLD)
                ov_notes.append(f'Overlay {k + 1} at {o["at"]} (clip {_mmss(at)}), {OV_HOLD // 1000} s: '
                                f'{o["kicker"]}: {o["text"]}')
            self.finish(s, fade_transition(), tl)
            how = ([f'Interview clip {i + 1} of {len(cut)}. The video is LINKED, not embedded: {os.path.basename(video)} '
                    f'in the module folder, trimmed in PowerPoint to {c["tin"]}–{c["tout"]} (Playback > Trim Video to '
                    'adjust). It starts with the slide, and the overlays are timed to it. If PowerPoint can’t find the '
                    'file, keep the video at that path or re-link it.', ''] if linked else None)
            s.notes_slide.notes_text_frame.text = '\n'.join(how + note + ([''] + ov_notes if ov_notes else [])) if how else '\n'.join(
                [f'Interview clip {i + 1} of {len(cut)}. Insert the interview video into the video placeholder (behind '
                 f'the dashed box), then Playback > Trim Video: start {c["tin"]}, end {c["tout"]}, Start: Automatically. '
                 'In the Animation Pane, drag the video to the top and set it to With Previous, so the overlays stay '
                 'in time with it. Then delete the dashed !!Video placeholder box.', ''] + note +
                ([''] + ov_notes if ov_notes else []))
        return total


# ------------------------------------------------------------------ interview overlays
OV = (1060, 80, 800, 220)  # overlay card on the 1920 x 1080 grid: top right, clear of the lower third
OV_HOLD = 7000             # ms each overlay stays on screen
LT_HOLD = 6000             # ms the name card stays on at the start of each clip


def card_tf(shape_or_id):
    return shape_or_id.text_frame


class OverlayTimeline(Timeline):
    """Timeline with timed overlays: each fades in at a time after the slide starts and fades out after hold ms.
    Adds a fade-out exit, which the shared xmlkit Timeline doesn't have."""

    def __init__(self):
        super().__init__()
        self._t = 0

    def at(self, t_s, spids, hold, extra=()):
        ids = [x.shape_id if hasattr(x, 'shape_id') else x for x in spids]
        d = max(0, int(t_s * 1000) - self._t)
        self.auto(*[dict(spid=x, kind='fade', delay=d, dur=500) for x in ids],
                  *[dict(e, delay=d + 500) for e in extra])
        self.auto(*[dict(spid=x, kind='fade-out', delay=hold, dur=500, bld=False) for x in ids])
        self._exits = getattr(self, '_exits', []) + ids
        self._t += d + 500 + hold + 500

    def xml(self):
        out = super().xml()
        extra = ''.join(f'<p:bldP spid="{x}" grpId="1" animBg="1"/>' for x in getattr(self, '_exits', []))
        return out.replace('</p:bldLst>', extra + '</p:bldLst>') if extra else out

    def _effect(self, e, node_type):
        if e.get('kind') != 'fade-out':
            return super()._effect(e, node_type)
        tgt, delay, dur = self._tgt(e['spid'], e.get('para')), e.get('delay', 0), e.get('dur', 500)
        eid, a, b = self._nid(), self._nid(), self._nid()
        return (f'<p:par><p:cTn id="{eid}" presetID="10" presetClass="exit" presetSubtype="0" fill="hold" grpId="1" '
                f'nodeType="{node_type}"><p:stCondLst><p:cond delay="{delay}"/></p:stCondLst><p:childTnLst>'
                f'<p:animEffect transition="out" filter="fade"><p:cBhvr><p:cTn id="{a}" dur="{dur}"/>'
                f'<p:tgtEl>{tgt}</p:tgtEl></p:cBhvr></p:animEffect>'
                f'<p:set><p:cBhvr><p:cTn id="{b}" dur="1" fill="hold"><p:stCondLst><p:cond delay="{dur - 1}"/>'
                f'</p:stCondLst></p:cTn><p:tgtEl>{tgt}</p:tgtEl><p:attrNameLst><p:attrName>style.visibility'
                f'</p:attrName></p:attrNameLst></p:cBhvr><p:to><p:strVal val="hidden"/></p:to></p:set>'
                f'</p:childTnLst></p:cTn></p:par>')


# ------------------------------------------------------------------ linked interview videos
# The recordings are big (1080p, 3 GB+) and stay out of git, so the deck LINKS to them and trims each clip in
# PowerPoint (p14:trim) instead of embedding or re-encoding. Set DTMOOC_VIDEO_DIR to the folder PowerPoint will
# open them from; by default it's the module folder in Sanjay's clone on the Mac.
VIDEO_DIR = os.environ.get('DTMOOC_VIDEO_DIR', '/Users/ssanjay/GitHub/digitaltwin-mooc/modules/module-06')
STEVE_VIDEO = '20260526_DigitalTwins_Steve v01.mp4'
NAVID_VIDEO = '20260826 Navid Christensen v01.prproj.mp4'
POSTERS = os.path.join(HERE, '.posters')  # git-ignored frames from the video, used as poster images
RT_VIDEO = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/video'
RT_MEDIA = 'http://schemas.microsoft.com/office/2007/relationships/media'


def _local(video):
    """Where the build can read the video (same folder as this module), or None."""
    path = os.path.join(HERE, '..', video)
    return path if os.path.exists(path) else None


def _duration(path):
    import subprocess
    out = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                         capture_output=True, text=True)
    return float(out.stdout.strip())


def _poster(path, t, key):
    import subprocess
    os.makedirs(POSTERS, exist_ok=True)
    out = os.path.join(POSTERS, f'{key}.jpg')
    if not os.path.exists(out):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{t:.2f}', '-i', path, '-frames:v', '1',
                        '-vf', 'scale=1280:-2', '-q:v', '4', out], check=True)
    return out


REC_DIR = os.path.join(HERE, '..', 'prototype-recording')  # git-ignored: screen recordings of Navid's prototype
REC_CAP = (80, 80, 820, 220)  # recording caption: top left, clear of the prototype's own buttons (top right, bottom)


def rec_clip(n):
    """shot-N.mp4 (or .mov) from the prototype-recording folder, or None if not recorded yet."""
    for ext in ('mp4', 'mov', 'm4v'):
        f = os.path.join(REC_DIR, f'shot-{n}.{ext}')
        if os.path.exists(f):
            return f
    return None


CUTS = os.path.join(HERE, '.cutaways')  # git-ignored: scene clips joined for one cutaway


def cutaway_clip(scene, nums):
    """The scene's rendered clip, or several clips joined into one file (no re-encode)."""
    import subprocess
    files = [os.path.join(ANIM, scene, 'render', f'{scene}-{n:02d}.mp4') for n in nums]
    if not all(os.path.exists(f) for f in files):
        return None
    if len(files) == 1:
        return files[0]
    os.makedirs(CUTS, exist_ok=True)
    out = os.path.join(CUTS, f'{scene}-{"-".join(map(str, nums))}.mp4')
    if not os.path.exists(out) or os.path.getmtime(out) < max(os.path.getmtime(f) for f in files):
        lst = out + '.txt'
        open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', out], check=True)
    return out


def cutaway_poster(scene, nums):
    """The first frame of the cutaway: the end frame of the clip before it, or the scene's first still."""
    n = nums[0]
    prev = os.path.join(ANIM, scene, 'render', f'{scene}-{n - 1:02d}.png')
    return prev if n > 1 and os.path.exists(prev) else os.path.join(ANIM, scene, 'render', f'{scene}-{n:02d}.png')


def link_video(s, video, c, i):
    """Put the interview video full-frame at the back of the slide as a LINKED file, trimmed to the clip.
    Returns the shape id, or None if the video isn't next to the deck (then a placeholder box is used)."""
    from urllib.parse import quote
    path = _local(video)
    if not path:
        return None
    total = _duration(path)
    st, en = _sec(c['tin']), _sec(c['tout'])
    url = 'file://' + quote(os.path.join(VIDEO_DIR, video))
    r_video = s.part.relate_to(url, RT_VIDEO, is_external=True)
    r_media = s.part.relate_to(url, RT_MEDIA, is_external=True)
    key = re.sub(r'\W+', '-', os.path.splitext(video)[0]).strip('-') + f'-{i + 1:02d}'
    _, r_img = s.part.get_or_add_image_part(_poster(path, st + 0.5, key))
    sp = s.shapes._spTree
    sid = max(int(x.get('id')) for x in sp.iter('{http://schemas.openxmlformats.org/presentationml/2006/main}cNvPr')) + 1
    pic = parse_xml(
        f'<p:pic {NS} xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main">'
        f'<p:nvPicPr><p:cNvPr id="{sid}" name="Interview video clip {i + 1}" descr="Interview video, clip {i + 1}">'
        '<a:hlinkClick r:id="" action="ppaction://media"/></p:cNvPr>'
        '<p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr>'
        f'<p:nvPr><a:videoFile r:link="{r_video}"/><p:extLst><p:ext uri="{{DAA4B4D4-6D71-4841-9C94-3DE7FCFB9230}}">'
        f'<p14:media r:link="{r_media}"><p14:trim st="{int(st * 1000)}" end="{int(max(0, total - en) * 1000)}"/>'
        '</p14:media></p:ext></p:extLst></p:nvPr></p:nvPicPr>'
        f'<p:blipFill><a:blip r:embed="{r_img}"/><a:stretch><a:fillRect/></a:stretch></p:blipFill>'
        f'<p:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="{emu(1920)}" cy="{emu(1080)}"/></a:xfrm>'
        '<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>')
    sp.insert(2, pic)  # right after nvGrpSpPr and grpSpPr: behind everything else on the slide
    for ph in list(s.placeholders):  # the empty video placeholder would sit on top of the linked video
        if ph.placeholder_format.idx == 10:
            ph._element.getparent().remove(ph._element)
    # the layout's lower-third card sits behind the video, so repeat it on the slide, just above the video
    from xmlkit import shape as xshape
    for k, (nm, x, w, col) in enumerate([('Lower third card', 80, 900, 'bg1'), ('Lower third bar', 80, 12, 'accent2')]):
        sp.insert(3 + k, parse_xml(f'<p:wrap {NS}>{xshape(sid + 1 + k, nm, x, 820, w, 150, col, user_drawn=False)}</p:wrap>')[0])
    return sid


# ------------------------------------------------------------------ Steve's edit (from DTMOOC_SteveTranscript.srt)
# Each clip: chapter title, source in/out (from the subtitles), the words it starts and ends on, and any cutaway.
# Cut points inside a subtitle are given to the word; times there are approximate (±0.5 s).
STEVE_CUT = [
    dict(title='Meet Steve', quote='', tin='00:00:00.0', tout='00:00:42.8',
         first='Hi, my name is Steve Brown.', last='…where I was the CTO.'),
    dict(title='What is a digital twin?', quote='Digital twins often start at the end, which is the wrong place.',
         overlays=[dict(at='00:02:40.4', anim='m06-lifecycle-twin', kicker='Where does a twin start?',
                        text='Design → build → operate → change; twins often start at the end')],
         tin='00:01:39.6', tout='00:03:26.6',
         first='The question of what a digital twin is…', last='…then you’re in the right ballpark.'),
    dict(title='Why AEC is different', quote='We’re still treating every project as unique.',
         tin='00:04:45.2', tout='00:05:35.3',
         first='In the AEC space, that’s not there yet.', last='…a lot more worthwhile when we eventually get there.'),
    dict(title='Twin the process', quote='Saving time is really essential for having a cost-effective digital twin.',
         tin='00:07:24.5', tout='00:08:38.6',
         first='So if we explore that a little bit…', last='…otherwise the business cases don’t stack up.',
         cutaway='m06-cost-per-twin clips 2–3 over “not having to start from scratch every time” (about 00:08:15)',
         overlays=[dict(at='00:08:14.7', anim='m06-cost-per-twin', clips=[2, 3], kicker='Twin 2 costs less than twin 1',
                        text='reuse what’s common, focus on the differences')]),
    dict(title='Who pays, who owns', quote='Funded at a strategic level, but bought in at a tactical level.',
         tin='00:12:33.4', tout='00:15:05.0',
         first='So now you’ve understood a little bit more…', last='…federated digital twin for multiple ownership.',
         cutaway='m06-cost-per-twin clip 4 over “funded at a strategic level” (about 00:13:22)',
         overlays=[dict(at='00:13:21.8', anim='m06-cost-per-twin', clips=[4], kicker='Tactical or strategic',
                        text='funded strategically, bought in tactically'),
                   dict(at='00:14:23.3', kicker='Who owns it, who runs it', text='Owner: a chief digital officer. Operator: IT.')]),
    dict(title='Where to start', quote='Use the business case to drive where you start.',
         overlays=[dict(at='00:16:45.5', kicker='Module 2’s handover rule', text='Plan the handover to the next phase')],
         tin='00:15:15.5', tout='00:18:07.0',
         first='Let’s think about where do you start?', last='…depending on where you are in the lifecycle.'),
    dict(title='Mistakes, and a save', quote='Too much on the asset, too much on the 3D, and too much on yourself.',
         overlays=[dict(at='00:19:50.8', anim='m06-bridge-cameras', kicker='The bridge save',
                        text='camera views fixed in the model before go-live')],
         tin='00:18:07.0', tout='00:20:55.5',
         first='So the classic one is the department…', last='…and too much on yourself.'),
    dict(title='The skill to learn', quote='It’s not about the technology.',
         overlays=[dict(at='00:21:49.1', kicker='Read next', text='Model-based systems engineering (MBSE)')],
         tin='00:20:55.5', tout='00:22:02.2',
         first='In terms of skills that you as students…', last='…the most crucial skill that I can recommend.'),
]
CARD_S = 4  # seconds each chapter card is on screen


def _sec(tc):
    h, m, x = tc.split(':')
    return int(h) * 3600 + int(m) * 60 + float(x)


def _mmss(x):
    return f'{int(x // 60):02d}:{x % 60:04.1f}'


def cut_plan(cut=STEVE_CUT, card=CARD_S):
    """Programme time for each clip and chapter card: [(clip, prog_in, prog_out, dur)], total seconds."""
    t, out = 0.0, []
    for i, c in enumerate(cut):
        if i and c.get('card', True):
            t += card
        dur = _sec(c['tout']) - _sec(c['tin'])
        out.append((c, t, t + dur, dur)); t += dur
    return out, t


def write_edit_list(path=os.path.join(HERE, '..', 'steve-edit-list.md'), cut=None, name='Steve Brown',
                    source='`DTMOOC_SteveTranscript.srt` (24:07)', left_out=None):
    cut = cut or STEVE_CUT
    left_out = left_out if left_out is not None else STEVE_LEFT_OUT
    plan, total = cut_plan(cut)
    cards = sum(1 for i, c in enumerate(cut) if i and c.get('card', True))
    rows = [f'# {name} interview: edit list', '',
            f'Source: {source}. Cut: {len(cut)} clips and {cards} chapter cards '
            f'of {CARD_S} s, **{_mmss(total)} in total**. Generated by `slides/build_module06.py`; the deck has the '
            'same cuts as slides with video placeholders.', '',
            'Cut points inside a subtitle are given to the word, so the times there are approximate (±0.5 s). '
            'Cut on the word. "(cut)" means a straight cut with no chapter card.', '',
            '| # | Chapter card | Source in | Source out | Length | Programme time | Starts on | Ends on | Cutaway |',
            '|---|---|---|---|---|---|---|---|---|']
    for i, (c, a, b, dur) in enumerate(plan):
        head = c['title'] if i and c.get('card', True) else ('(none, lower third only)' if not i else '(cut)')
        rows.append(f"| {i + 1} | {head} | {c['tin']} | {c['tout']} | "
                    f"{_mmss(dur)} | {_mmss(a)}–{_mmss(b)} | {c['first']} | {c['last']} | {c.get('cutaway', '')} |")
    rows += ['', 'Left out: ' + left_out, '']
    rows += ['## On-screen overlays', '',
             f'Used sparingly: at most one per clip, none where the chapter card already says it. Each stays '
             f'{OV_HOLD // 1000} s, top right, and is timed on the clip slide in the deck.', '',
             '| Clip | Source time | Programme time | Overlay |', '|---|---|---|---|']
    for i, (c, a, b, dur) in enumerate(plan):
        for o in c.get('overlays', []):
            rows.append(f"| {i + 1} | {o['at']} | {_mmss(a + _sec(o['at']) - _sec(c['tin']))} | "
                        + (f"Prototype recording, shot {o['rec']} ({o['secs']} s): {o['does']}"
                           + (f" Caption: {o['kicker']}: **{o['text']}**" if o.get('kicker') else '')
                           if o.get('rec') else
                           (f"Animation {o['anim']}: " if o.get('anim') else '') + f"{o['kicker']}: **{o['text']}**") + ' |')
    rows.append('')
    open(path, 'w', encoding='utf-8').write('\n'.join(rows))
    return path, total


STEVE_LEFT_OUT = ('00:42–01:39 (more career history), 03:27–04:45 (manufacturing vs AEC in general), '
                  '05:35–07:24 (how his definition evolved), 08:38–12:33 (ontologies and knowledge graphs in depth, '
                  'covered in Module 5), 22:02–24:07 (AI and LLMs, offered to Module 7).')

# ------------------------------------------------------------------ Navid's edit (from DTMOOC_NavidTranscript.vtt)
# The recording has the interviewer's questions and some production talk (05:17–06:16, 07:09–08:13): all cut.
NAVID_CUT = [
    dict(title='Meet Navid', quote='', tin='00:00:00.0', tout='00:00:44.6',
         first='…my name is Navid Christensen.', last='…physical environment information and people and experiences.'),
    dict(title='People are part of the system',
         quote='The human perspective is not really an additional layer on top of the digital twin.',
         tin='00:01:47.6', tout='00:02:47.8',
         first='Bringing a human or social perspective into a digital twin…', last='…built into the digital twins for the inhabitants.'),
    dict(title='One interface per scale', quote='Everyday people that cross paths during a normal Wednesday.',
         tin='00:03:00.4', tout='00:03:37.9',
         first='I think it’s important to remember that digital twins can exist in different scales…',
         last='…during a normal Wednesday.'),
    dict(title='A street in Malmö', quote='The street means different things to different people.',
         tin='00:03:50.0', tout='00:04:24.2',
         first='So Södra Förstadsgatan is one of Malmö’s most important…', last='…from car street to bicycle street.',
         overlays=[dict(at='00:03:56.0', rec=1, secs=16, kicker='Södra Förstadsgatan, Malmö',
                        text='car street today, bicycle street in 2027',
                        does='High aerial pushes in along the street on IDAG, then swaps to 2027 in place.')]),
    dict(title='', quote='', card=False, tin='00:04:37.6', tout='00:05:15.0',
         first='The problem that this digital twin is trying to address…', last='…in the same spatial environment.',
         overlays=[dict(at='00:04:42.9', anim='m06-street-shared', kicker='One street, many pictures of it',
                        text='fragmented information brought into one shared street')]),
    dict(title='What it’s worth', quote='Just because something is difficult to measure doesn’t mean it’s not important.',
         tin='00:06:16.7', tout='00:07:08.8',
         first='The value of a social digital twin for city…', last='…doesn’t mean it’s not important.'),
    dict(title='Designing it for people',
         quote='Focus on information, relationships and changes rather than details.',
         tin='00:08:13.0', tout='00:10:57.6',
         first='When designing a social digital twin…', last='…in their different types of devices.',
         cutaway='m06-human-layer clip 3 over “feedback from residents… surveys, observations” (about 00:10:15)',
         overlays=[dict(at='00:08:54.3', anim='m06-street-rhythms', kicker='How often does the twin update?',
                        text='fences daily, deliveries weekly, clinic visits monthly'),
                   dict(at='00:09:36.8', rec=3, secs=14, kicker='Translated for one shop',
                        text='Hemköp’s deliveries, month by month',
                        does='Actor view: descends to Hemköp in SEP, its card shows September, then flips to NOV.')]),
    dict(title='Thinking like an architect', quote='It’s equally important not to lose the relationships between those parts.',
         tin='00:11:11.0', tout='00:12:16.0',
         first='My background as an architect…', last='…they are part of the same system.'),
    dict(title='Communication as translation',
         quote='An engineer, a planner, a politician and a shop owner… don’t necessarily speak the same language.',
         tin='00:12:21.6', tout='00:12:53.0',
         first='Understanding stakeholders is an important part…', last='…and others through text.',
         overlays=[dict(at='00:12:33.0', rec=5, secs=16, kicker='One message per shop',
                        text='the city’s plan, in each shop’s own terms',
                        does='Actor view in NOV: Pressbyrån, then Ambrosia across the street, then Hemköp, arcing over the street.')]),
    dict(title='', quote='', card=False, tin='00:13:02.4', tout='00:13:31.0',
         first='I often think about communication as a form of translation.',
         last='…the ability to translate between different forms of knowledge.',
         overlays=[dict(at='00:13:15.4', rec=4, secs=14, kicker='Same street, two audiences',
                        text='citizens and shops, one shared model',
                        does='Citizen view of the works in NOV, switches to the actor view at Hemköp, and back.')]),
    dict(title='What it takes to succeed', quote='A social digital twin needs more than good technology to succeed.',
         tin='00:13:38.8', tout='00:14:11.0',
         first='A social digital twin needs more than good technology…', last='…will eventually lose credibility.',
         overlays=[dict(at='00:13:43.0', kicker='Three conditions',
                        text='Clear purpose · low threshold · it leads somewhere')]),
    dict(title='', quote='', card=False, tin='00:14:21.0', tout='00:14:59.0',
         first='One of the biggest challenges is working with human information.', last='…to actual decisions.',
         overlays=[dict(at='00:14:48.6', kicker='Module 6.5', text='A digital twin needs organisational ownership')]),
    dict(title='The skill to learn', quote='The ability to translate between disciplines.',
         tin='00:15:14.5', tout='00:15:45.8',
         first='Developing a social digital twin requires a broad mix of competences.',
         last='…create a shared understanding of the problem.'),
    dict(title='Better conversations', quote='The goal is to create a better shared understanding of the real one.',
         tin='00:17:51.9', tout='00:18:36.5',
         first='For me, the most interesting opportunity…', last='…a better shared understanding of the real one.',
         overlays=[dict(at='00:18:06.2', rec=6, secs=20,
                        does='2027 at cycling height: a slow ride down the new bicycle street, no interface.')]),
]
NAVID_LEFT_OUT = ('00:44–01:47 (how digital tools changed for architects; LLMs let them build their own), the '
                  'interviewer’s questions and production talk (05:17–06:16, 07:09–08:13), and 16:08–17:44 (LLMs, '
                  'natural-language interfaces and agents: “help us notice things and ask better questions”, offered '
                  'to Module 7).')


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
              [[('Steve Brown: ', True), ('where should a twin start, and who pays for it?', False)],
               [('Navid Christensen: ', True), ('what do people add to a twin, and what makes it succeed?', False)],
               [('Video 6.5: ', True), ('turn it into a roadmap for Capstone 2', False)],
               [('Capstone 1: ', True), ('due at the end of this week', False)],
               [('Capstone 2: ', True), ('opens this week, due end of week 7', False)]])

    # 6.2 Steve Brown
    d.divider(2, 12)
    d.expert(2, 'Steve Brown', 'Steve Brown', 'Head of Digital Twins, Sweco',
             'where should a twin start, and who pays for it?')
    d.interview_cut(2, 'Steve Brown', 'Head of Digital Twins, Sweco', STEVE_CUT, STEVE_VIDEO)
    write_edit_list()
    d.animation(2, 'Twin 1 buys the platform', 'Twin 1 buys the platform', 'm06-cost-per-twin',
                ['', 'The physics building reuses all of that…', 'And it keeps going.',
                 'That’s also the difference between a tactical twin and a strategic one…'])

    # 6.3 Navid Christensen
    d.divider(3, 10)
    d.expert(3, 'Navid Christensen', 'Navid Christensen', 'Architect and methodology lead, White Arkitekter',
             'what people add to a twin, and what it takes to succeed.')
    d.interview_cut(3, 'Navid Christensen', 'Architect and methodology lead, White Arkitekter', NAVID_CUT, NAVID_VIDEO)
    write_edit_list(os.path.join(HERE, '..', 'navid-edit-list.md'), NAVID_CUT, 'Navid Christensen',
                    '`DTMOOC_NavidTranscript.vtt` (18:36)', NAVID_LEFT_OUT)
    d.animation(3, 'Silence is data too', 'Silence is data too', 'm06-human-layer',
                ['', 'And both say everything’s fine…', 'But look at what people actually do…',
                 'I’d call that silent data…', 'So you ask…'])

    # 6.4 Sharing with the city
    d.divider(4, 5)
    d.question(4, 'Robin\'s request', '“What’s the heat demand of every campus building?”',
               'Robin, the city’s energy planner, needs it for the 2035 district heating plan. '
               'How do you share across organisations without losing control?')
    d.animation(4, ['One big database?', 'A data space'], 'Sharing without handing it over', 'm06-data-spaces',
                ['', 'A data space turns that around…', 'So Robin asks for the hourly heat demand per building.',
                 'Then Robin asks for how many people are in each room.'])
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
            ['Alex, property owner', '+ Sam (twin developer)', '+ BMS contractor, safety officer', '+ ontology steward',
             '+ Robin (the city), legal'],
            ['Property owner · Alex · –', 'Property owner · Sam · nobody (read-only)', 'Property owner · Sam · Alex, with sign-off',
             'Property owner · Sam + steward · Alex', 'Property owner · Sam + steward · Alex; the city reads only']]
    for title, body in [('Example: Alex’s campus twin', alex), ('Your roadmap', [[''] * 5 for _ in labels])]:
        s = d.slide('08 Comparison table'); s.shapes.title.text = title
        d.crumb(s, 'M06 · Roadmap template for Capstone 2')
        gf = s.placeholders[10].insert_table(len(labels) + 1, 6)
        gf.top = Emu(1600200)  # sits higher, so the taller rows fit (Canvas thread fix, 2026-12-01)
        tbl = gf.table
        tbl.columns[0].width = Emu(emu(300))
        for c in range(1, 6):
            tbl.columns[c].width = Emu(emu(292))
        for r in range(len(labels) + 1):
            tbl.rows[r].height = Emu(emu(60)) if r == 0 else Emu(820000)
            for c in range(6):
                val = head[c] if r == 0 else (labels[r - 1] if c == 0 else body[r - 1][c - 1])
                cell = tbl.cell(r, c); cell.text = val
                for para in cell.text_frame.paragraphs:
                    for run in para.runs:
                        # name the font: without it LibreOffice/PDF export falls back to Arial or DejaVu
                        run.font.name = 'Inter'
                        run.font.size = Pt(14 if r and c else 15); run.font.bold = (r == 0 or c == 0)
        s.notes_slide.notes_text_frame.text = ('Three to five phases. Start small. One goal and one gate per phase. '
                                               'For every phase, name who owns the twin, who updates it and who may act on it.')
    d.prs.save(out)
    return out


if __name__ == '__main__':
    print(build())
    print(build_roadmap_template())
