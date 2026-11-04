"""Small helpers that emit PresentationML/DrawingML XML strings.

Coordinates are given in a 1920x1080 "design pixel" grid and converted to EMU
for a 13.333in x 7.5in (16:9) slide.
"""
from xml.sax.saxutils import escape

NS = ('xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" '
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" '
      'xmlns:p="http://schemas.openxmlformats.org/presentationml/2006/main"')
SLIDE_W, SLIDE_H = 12192000, 6858000


def emu(v):
    return int(round(v * SLIDE_W / 1920))


def color(c):
    """Scheme colour name (tx1, accent1, ...) or 6-digit hex."""
    if c is None:
        return ''
    if len(c) == 6 and all(ch in '0123456789ABCDEFabcdef' for ch in c):
        return f'<a:srgbClr val="{c.upper()}"/>'
    return f'<a:schemeClr val="{c}"/>'


def fill(c, alpha=None):
    if c is None:
        return '<a:noFill/>'
    inner = color(c)
    if alpha is not None:
        inner = inner.replace('/>', f'><a:alpha val="{int(alpha * 1000)}"/></{inner[1:].split()[0]}>')
    return f'<a:solidFill>{inner}</a:solidFill>'


def xfrm(x, y, w, h, rot=0):
    r = f' rot="{int(rot * 60000)}"' if rot else ''
    return f'<a:xfrm{r}><a:off x="{emu(x)}" y="{emu(y)}"/><a:ext cx="{emu(w)}" cy="{emu(h)}"/></a:xfrm>'


def rpr(size=None, bold=None, col=None, italic=None, caps=False, spc=None, tag='a:defRPr'):
    attrs = ' lang="en-GB"' if tag == 'a:rPr' else ''
    if size:
        attrs += f' sz="{int(size * 100)}"'
    if bold is not None:
        attrs += f' b="{1 if bold else 0}"'
    if italic:
        attrs += ' i="1"'
    if caps:
        attrs += ' cap="all"'
    if spc is not None:
        attrs += f' spc="{int(spc * 100)}"'
    inner = fill(col) if col else ''
    return f'<{tag}{attrs}>{inner}</{tag}>' if inner else f'<{tag}{attrs}/>'


def ppr(level=1, algn='l', after=0, before=0, line=None, bullet=None, bucol='accent1', marL=None,
        size=None, bold=None, col=None, italic=None, caps=False, spc=None):
    """Paragraph-level style (used inside lstStyle)."""
    if bullet:
        m = marL if marL is not None else 457200
        attrs = f' marL="{m}" indent="-{m}"'
    else:
        attrs = ' marL="0" indent="0"'
    x = f'<a:lvl{level}pPr{attrs} algn="{algn}">'
    if line:
        x += f'<a:lnSpc><a:spcPct val="{int(line * 1000)}"/></a:lnSpc>'
    x += f'<a:spcBef><a:spcPts val="{int(before * 100)}"/></a:spcBef>'
    x += f'<a:spcAft><a:spcPts val="{int(after * 100)}"/></a:spcAft>'
    if bullet == 'num':
        x += f'<a:buClr>{color(bucol)}</a:buClr><a:buFont typeface="+mj-lt"/><a:buAutoNum type="arabicPeriod"/>'
    elif bullet:
        x += f'<a:buClr>{color(bucol)}</a:buClr><a:buSzPct val="90000"/><a:buFont typeface="Arial"/><a:buChar char="{bullet}"/>'
    else:
        x += '<a:buNone/>'
    x += rpr(size, bold, col, italic, caps, spc)
    x += f'</a:lvl{level}pPr>'
    return x


def body_pr(anchor='t', autofit=True, inset=0, wrap=True):
    i = emu(inset)
    fit = '<a:normAutofit/>' if autofit else '<a:noAutofit/>'
    return (f'<a:bodyPr wrap="{"square" if wrap else "none"}" lIns="{i}" tIns="{i}" rIns="{i}" bIns="{i}" '
            f'anchor="{anchor}" rtlCol="0">{fit}</a:bodyPr>')


def paragraphs(lines, run_style=None, algn=None):
    out = ''
    for ln in lines:
        p_attr = f'<a:pPr algn="{algn}"/>' if algn else ''
        segs = ln if isinstance(ln, list) else [(ln, None)]
        runs = ''
        for txt, b in segs:
            st = dict(run_style or {})
            if b is not None:
                st['bold'] = b
            runs += f'<a:r>{rpr(tag="a:rPr", **st)}<a:t>{escape(txt)}</a:t></a:r>'
        out += f'<a:p>{p_attr}{runs}</a:p>'
    return out


def placeholder(sid, name, ph_type, idx, x, y, w, h, styles='', prompt='', anchor='t', autofit=True,
                hide_on_slide=False):
    t = f' type="{ph_type}"' if ph_type else ''
    i = f' idx="{idx}"' if idx is not None else ''
    sz = ' sz="quarter"' if ph_type in (None, 'body', 'pic', 'media', 'tbl') and idx else ''
    txt = ''
    if ph_type not in ('pic', 'media', 'tbl'):
        txt = (f'<p:txBody>{body_pr(anchor, autofit)}<a:lstStyle>{styles}</a:lstStyle>'
               f'<a:p><a:r><a:rPr lang="en-GB"/><a:t>{escape(prompt)}</a:t></a:r></a:p></p:txBody>')
    else:
        txt = (f'<p:txBody>{body_pr("ctr", False)}<a:lstStyle>{styles}</a:lstStyle>'
               f'<a:p><a:r><a:rPr lang="en-GB"/><a:t>{escape(prompt)}</a:t></a:r></a:p></p:txBody>')
    lock = '<a:spLocks noGrp="1"/>'
    return (f'<p:sp><p:nvSpPr><p:cNvPr id="{sid}" name="{escape(name)}"/><p:cNvSpPr>{lock}</p:cNvSpPr>'
            f'<p:nvPr><p:ph{t}{sz}{i}/></p:nvPr></p:nvSpPr>'
            f'<p:spPr>{xfrm(x, y, w, h)}</p:spPr>{txt}</p:sp>')


def shape(sid, name, x, y, w, h, fill_c=None, geom='rect', line_c=None, line_w=1.5, dash=False,
          text=None, text_style=None, anchor='t', algn=None, user_drawn=True, alpha=None, rot=0, inset=0):
    ln = '<a:ln><a:noFill/></a:ln>'
    if line_c:
        d = '<a:prstDash val="dash"/>' if dash else ''
        ln = f'<a:ln w="{int(line_w * 12700)}">{fill(line_c)}{d}</a:ln>'
    ud = ' userDrawn="1"' if user_drawn else ''
    tx = ''
    if text is not None:
        tx = (f'<p:txBody>{body_pr(anchor, False, inset)}<a:lstStyle/>'
              f'{paragraphs(text if isinstance(text, list) else [text], text_style, algn)}</p:txBody>')
    else:
        tx = f'<p:txBody>{body_pr("ctr", False)}<a:lstStyle/><a:p><a:endParaRPr lang="en-GB"/></a:p></p:txBody>'
    return (f'<p:sp><p:nvSpPr><p:cNvPr id="{sid}" name="{escape(name)}"/><p:cNvSpPr/><p:nvPr{ud}/></p:nvSpPr>'
            f'<p:spPr>{xfrm(x, y, w, h, rot)}<a:prstGeom prst="{geom}"><a:avLst/></a:prstGeom>'
            f'{fill(fill_c, alpha)}{ln}</p:spPr>{tx}</p:sp>')


def picture(sid, name, rid, x, y, w, h, user_drawn=True, svg_rid=None, descr=None):
    """A picture; with svg_rid, PowerPoint draws the SVG and keeps rid (PNG) as the fallback."""
    ud = ' userDrawn="1"' if user_drawn else ''
    alt = f' descr="{escape(descr)}"' if descr else ''
    svg = ('<a:extLst><a:ext uri="{96DAC541-7B7A-43D3-8B79-37D633B846F1}">'
           '<asvg:svgBlip xmlns:asvg="http://schemas.microsoft.com/office/drawing/2016/SVG/main" '
           f'r:embed="{svg_rid}"/></a:ext></a:extLst>') if svg_rid else ''
    return (f'<p:pic><p:nvPicPr><p:cNvPr id="{sid}" name="{escape(name)}"{alt}/>'
            f'<p:cNvPicPr><a:picLocks noChangeAspect="1"/></p:cNvPicPr><p:nvPr{ud}/></p:nvPicPr>'
            f'<p:blipFill><a:blip r:embed="{rid}">{svg}</a:blip><a:stretch><a:fillRect/></a:stretch></p:blipFill>'
            f'<p:spPr>{xfrm(x, y, w, h)}<a:prstGeom prst="rect"><a:avLst/></a:prstGeom></p:spPr></p:pic>')


def sp_tree(children):
    return ('<p:spTree><p:nvGrpSpPr><p:cNvPr id="1" name=""/><p:cNvGrpSpPr/><p:nvPr/></p:nvGrpSpPr>'
            '<p:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="0" cy="0"/>'
            '<a:chOff x="0" y="0"/><a:chExt cx="0" cy="0"/></a:xfrm></p:grpSpPr>'
            + ''.join(children) + '</p:spTree>')


def background(c):
    if c is None:
        return ''
    return f'<p:bg><p:bgPr>{fill(c)}<a:effectLst/></p:bgPr></p:bg>'


# ---------------------------------------------------------------- transitions

def morph_transition(dur_ms=700, adv_ms=None):
    adv = f' advTm="{adv_ms}"' if adv_ms is not None else ''
    return ('<mc:AlternateContent xmlns:mc="http://schemas.openxmlformats.org/markup-compatibility/2006">'
            '<mc:Choice xmlns:p159="http://schemas.microsoft.com/office/powerpoint/2015/09/main" Requires="p159">'
            f'<p:transition xmlns:p14="http://schemas.microsoft.com/office/powerpoint/2010/main" '
            f'spd="slow" p14:dur="{dur_ms}"{adv}><p159:morph option="byObject"/></p:transition>'
            '</mc:Choice><mc:Fallback>'
            f'<p:transition spd="med"{adv}><p:fade/></p:transition>'
            '</mc:Fallback></mc:AlternateContent>')


def fade_transition(adv_ms=None):
    adv = f' advTm="{adv_ms}"' if adv_ms is not None else ''
    return f'<p:transition spd="med"{adv}><p:fade/></p:transition>'


# ----------------------------------------------------------------- animations

class Timeline:
    """Builds a <p:timing> main sequence.

    steps: list of click groups; each group is a list of effects
    (spid, kind, para, delay_ms, dur_ms, trigger) where trigger is
    'click' for the first effect of a group, 'with' or 'after'.
    kind: 'fade' | 'fly-up' | 'zoom' | 'wipe-right' | 'bounce' | 'appear' | 'play'
    'play' starts a video shape (spid) from the beginning; dur is the clip length,
    and loop=True repeats it until the slide ends.
    """

    def __init__(self):
        self.groups = []
        self._id = 2

    def click(self, *effects):
        self.groups.append(('click', list(effects)))
        return self

    def auto(self, *effects):  # starts after previous without a click
        self.groups.append(('after', list(effects)))
        return self

    def _nid(self):
        self._id += 1
        return self._id

    @staticmethod
    def _tgt(spid, para):
        if para is None:
            return f'<p:spTgt spid="{spid}"/>'
        return f'<p:spTgt spid="{spid}"><p:txEl><p:pRg st="{para}" end="{para}"/></p:txEl></p:spTgt>'

    def _effect(self, e, node_type):
        spid, kind, para, delay, dur = e['spid'], e.get('kind', 'fade'), e.get('para'), e.get('delay', 0), e.get('dur', 500)
        tgt = self._tgt(spid, para)
        if kind == 'play':
            eid = self._nid()
            return (f'<p:par><p:cTn id="{eid}" presetID="1" presetClass="mediacall" presetSubtype="0" fill="hold" '
                    f'nodeType="{node_type}"><p:stCondLst><p:cond delay="{delay}"/></p:stCondLst><p:childTnLst>'
                    f'<p:cmd type="call" cmd="playFrom(0.0)"><p:cBhvr><p:cTn id="{self._nid()}" dur="{dur}" fill="hold"/>'
                    f'<p:tgtEl>{tgt}</p:tgtEl></p:cBhvr></p:cmd></p:childTnLst></p:cTn></p:par>')
        preset = {'fade': (10, 0), 'fly-up': (47, 0), 'zoom': (53, 16), 'wipe-right': (22, 8), 'bounce': (26, 0),
                  'appear': (1, 0)}[kind]
        eid = self._nid()
        vis = (f'<p:set><p:cBhvr><p:cTn id="{self._nid()}" dur="1" fill="hold"><p:stCondLst><p:cond delay="0"/></p:stCondLst></p:cTn>'
               f'<p:tgtEl>{tgt}</p:tgtEl><p:attrNameLst><p:attrName>style.visibility</p:attrName></p:attrNameLst></p:cBhvr>'
               '<p:to><p:strVal val="visible"/></p:to></p:set>')
        fade = (f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{self._nid()}" dur="{dur}"/>'
                f'<p:tgtEl>{tgt}</p:tgtEl></p:cBhvr></p:animEffect>')
        extra = ''
        if kind == 'appear':
            fade = ''
        elif kind == 'fly-up':  # "Fade + rise" (ascend)
            extra = (f'<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="{self._nid()}" dur="{dur}" decel="100000" fill="hold"/>'
                     f'<p:tgtEl>{tgt}</p:tgtEl><p:attrNameLst><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr>'
                     '<p:tavLst><p:tav tm="0"><p:val><p:strVal val="#ppt_y+.05"/></p:val></p:tav>'
                     '<p:tav tm="100000"><p:val><p:strVal val="#ppt_y"/></p:val></p:tav></p:tavLst></p:anim>')
        elif kind == 'zoom':
            for attr, v in (('ppt_w', '#ppt_w'), ('ppt_h', '#ppt_h')):
                extra += (f'<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="{self._nid()}" dur="{dur}" decel="100000" fill="hold"/>'
                          f'<p:tgtEl>{tgt}</p:tgtEl><p:attrNameLst><p:attrName>{attr}</p:attrName></p:attrNameLst></p:cBhvr>'
                          f'<p:tavLst><p:tav tm="0"><p:val><p:fltVal val="0"/></p:val></p:tav>'
                          f'<p:tav tm="100000"><p:val><p:strVal val="{v}"/></p:val></p:tav></p:tavLst></p:anim>')
        elif kind == 'bounce':  # drop in from above and settle with two small bounces
            keys = [(0, '#ppt_y-0.35'), (45000, '#ppt_y'), (62000, '#ppt_y-0.06'), (78000, '#ppt_y'),
                    (89000, '#ppt_y-0.015'), (100000, '#ppt_y')]
            tavs = ''.join(f'<p:tav tm="{t}"><p:val><p:strVal val="{v}"/></p:val></p:tav>' for t, v in keys)
            fade = (f'<p:animEffect transition="in" filter="fade"><p:cBhvr><p:cTn id="{self._nid()}" dur="150"/>'
                    f'<p:tgtEl>{tgt}</p:tgtEl></p:cBhvr></p:animEffect>')
            extra = (f'<p:anim calcmode="lin" valueType="num"><p:cBhvr><p:cTn id="{self._nid()}" dur="{dur}" fill="hold"/>'
                     f'<p:tgtEl>{tgt}</p:tgtEl><p:attrNameLst><p:attrName>ppt_y</p:attrName></p:attrNameLst></p:cBhvr>'
                     f'<p:tavLst>{tavs}</p:tavLst></p:anim>')
        elif kind == 'wipe-right':
            fade = (f'<p:animEffect transition="in" filter="wipe(left)"><p:cBhvr><p:cTn id="{self._nid()}" dur="{dur}"/>'
                    f'<p:tgtEl>{tgt}</p:tgtEl></p:cBhvr></p:animEffect>')
        grp = ' grpId="0"'
        return (f'<p:par><p:cTn id="{eid}" presetID="{preset[0]}" presetClass="entr" presetSubtype="{preset[1]}" '
                f'fill="hold"{grp} nodeType="{node_type}"><p:stCondLst><p:cond delay="{delay}"/></p:stCondLst>'
                f'<p:childTnLst>{vis}{fade}{extra}</p:childTnLst></p:cTn></p:par>')

    def xml(self):
        """Emit the main sequence in the shape PowerPoint itself writes.

        Each click opens an outer <p:par>; auto ("after previous") groups
        are appended to the current outer par with a start offset equal to
        the end of the previous group. A leading auto group starts with the
        slide (onBegin).
        """
        if not self.groups:
            return ''
        outers = []
        for trig, effects in self.groups:
            if trig == 'click' or not outers:
                outers.append(dict(click=trig == 'click', inners=[], t=0))
            o = outers[-1]
            start = o['t']
            o['inners'].append((start, effects))
            # a video plays alongside, so it doesn't hold back the next group
            o['t'] = start + max([e.get('delay', 0) + e.get('dur', 500) for e in effects if e.get('kind') != 'play'] or [0])
        body = ''
        for o in outers:
            outer, conds = self._nid(), '<p:cond delay="indefinite"/>'
            if not o['click']:
                conds += '<p:cond evt="onBegin" delay="0"><p:tn val="2"/></p:cond>'
            inner = ''
            for n, (start, effects) in enumerate(o['inners']):
                first = 'clickEffect' if (n == 0 and o['click']) else 'afterEffect'
                mid = self._nid()
                fx = ''.join(self._effect(e, first if i == 0 else 'withEffect') for i, e in enumerate(effects))
                inner += (f'<p:par><p:cTn id="{mid}" fill="hold"><p:stCondLst><p:cond delay="{start}"/></p:stCondLst>'
                          f'<p:childTnLst>{fx}</p:childTnLst></p:cTn></p:par>')
            body += (f'<p:par><p:cTn id="{outer}" fill="hold"><p:stCondLst>{conds}</p:stCondLst>'
                     f'<p:childTnLst>{inner}</p:childTnLst></p:cTn></p:par>')
        # each played video also needs its media node, after the main sequence
        media = ''
        for _, effects in self.groups:
            for e in effects:
                if e.get('kind') == 'play':
                    rep = ' repeatCount="indefinite"' if e.get('loop') else ''
                    media += (f'<p:video><p:cMediaNode vol="80000" mute="1"><p:cTn id="{self._nid()}"{rep} fill="hold">'
                              '<p:stCondLst><p:cond delay="indefinite"/></p:stCondLst>'
                              '<p:endCondLst><p:cond evt="onStopAudio" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:endCondLst>'
                              f'</p:cTn><p:tgtEl><p:spTgt spid="{e["spid"]}"/></p:tgtEl></p:cMediaNode></p:video>')
        blds = {}
        for _, effects in self.groups:
            for e in effects:
                if e.get('bld', True) and e.get('kind') != 'play':
                    blds[e['spid']] = blds.get(e['spid'], False) or e.get('para') is not None
        bld = ''.join(f'<p:bldP spid="{s}" grpId="0"' + (' build="p"' if p else ' animBg="1"') + '/>'
                      for s, p in blds.items())
        bld = f'<p:bldLst>{bld}</p:bldLst>' if bld else ''  # an empty bldLst is invalid
        return ('<p:timing><p:tnLst><p:par><p:cTn id="1" dur="indefinite" restart="never" nodeType="tmRoot"><p:childTnLst>'
                '<p:seq concurrent="1" nextAc="seek"><p:cTn id="2" dur="indefinite" nodeType="mainSeq"><p:childTnLst>'
                f'{body}</p:childTnLst></p:cTn>'
                '<p:prevCondLst><p:cond evt="onPrev" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:prevCondLst>'
                '<p:nextCondLst><p:cond evt="onNext" delay="0"><p:tgtEl><p:sldTgt/></p:tgtEl></p:cond></p:nextCondLst>'
                f'</p:seq>{media}</p:childTnLst></p:cTn></p:par></p:tnLst>'
                f'{bld}</p:timing>')
