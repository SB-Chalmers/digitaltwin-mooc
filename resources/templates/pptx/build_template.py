"""Build the Chalmers ACE x DTCC MOOC PowerPoint template.

Outputs (next to this file):
  DT-MOOC-template.potx   - the template: theme, master, named layouts
  DT-MOOC-template.pptx   - same, as an editable presentation (no slides)

Run:  python build_template.py [--palette C1]
"""
import argparse, copy, io, os, re, zipfile
from lxml import etree
from PIL import Image
from pptx import Presentation
from pptx.opc.constants import RELATIONSHIP_TYPE as RT, CONTENT_TYPE as CT
from pptx.opc.package import Part
from pptx.opc.packuri import PackURI
from pptx.oxml import parse_xml
from pptx.parts.slide import SlideLayoutPart
from pptx.util import Emu

from xmlkit import NS, placeholder as ph, shape, picture, sp_tree, background, ppr, SLIDE_W, SLIDE_H

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
LOGOS = os.path.join(HERE, 'logos')  # standalone copy
if not os.path.isfile(os.path.join(LOGOS, 'chalmers_purple.png')):
    LOGOS = os.path.join(ROOT, 'resources', 'media', 'logo')
BUILD = os.path.join(HERE, 'build')

PALETTES = {
    # dk1 ink, dk2 muted text, lt2 card surface, accent1-3 brand, accent4 ink, accent5 hairline, accent6 activity
    'C1': dict(name='Chalmers Blue', dk1='14213D', dk2='5B6475', lt2='F3F6FA',
               a1='1F5BA8', a2='237F7C', a3='E0A12E', a4='14213D', a5='D5DCE6', a6='FFF7E6'),
    'C2': dict(name='Forest & Copper', dk1='1C2620', dk2='58625B', lt2='F4F6F2',
               a1='2F6B4F', a2='B4622C', a3='9BB7A6', a4='1C2620', a5='D9DED9', a6='FBF4EA'),
    'C3': dict(name='Ink & Mint', dk1='1B1F3B', dk2='5C5F76', lt2='F4F4FA',
               a1='5B4FD6', a2='1E9E70', a3='2BBF8A', a4='1B1F3B', a5='DCDCEA', a6='EFFAF5'),
    'C5': dict(name='Chalmers Purple', dk1='1C1B33', dk2='5D5C72', lt2='F5F4FA',
               a1='4E479D', a2='237F7C', a3='E0A12E', a4='1C1B33', a5='DDDBEA', a6='FFF7E6'),
    'C4': dict(name='Terracotta & Slate', dk1='22262E', dk2='5E636C', lt2='F7F4F0',
               a1='B8532F', a2='3E5C76', a3='E3B66B', a4='22262E', a5='E2DCD4', a6='FBF3E6'),
}
FONT = 'Inter'

# ------------------------------------------------------------------ assets

def make_logos():
    """Logo files keyed by (org, variant); 'dark' = for light backgrounds.

    Chalmers: 2026 "One Chalmers" wordmark (purple on light, white on dark).
    DTCC: mark + wordmark, ink text and tinted facets on light, white on dark.
    Originals (EPS/PDF/SVG) are in resources/media/logo/source/. Where a cropped .svg sits next to
    the .png, the decks use the SVG and keep the PNG as the fallback (see add_svg).
    """
    files = {('chalmers', 'dark'): 'chalmers_purple.png', ('chalmers', 'light'): 'chalmers_white.png',
             ('dtcc', 'dark'): 'dtcc_on-light.png', ('dtcc', 'light'): 'dtcc_on-dark.png'}
    out = {}
    for k, fn in files.items():
        p = os.path.join(LOGOS, fn)
        out[k] = (p, Image.open(p).size)
    return out

LOGO_ALT = {'chalmers': 'Chalmers University of Technology logo', 'dtcc': 'Digital Twin Cities Centre logo'}


def logo_alt(path):
    return LOGO_ALT['chalmers' if os.path.basename(path).startswith('chalmers') else 'dtcc']


def add_svg(part, png_path):
    """Relate the logo's SVG (same name, .svg) to part; returns its rId, or None if there is no SVG.
    One SVG part per file per package, shared by every slide and layout that uses it."""
    svg = png_path[:-4] + '.svg'
    if not os.path.isfile(svg):
        return None
    pkg = part.package
    cache = pkg.__dict__.setdefault('_svg_parts', {})
    if svg not in cache:
        with open(svg, 'rb') as f:
            cache[svg] = Part(pkg.next_partname('/ppt/media/image%d.svg'), 'image/svg+xml', pkg, f.read())
    return part.relate_to(cache[svg], RT.IMAGE)

# ------------------------------------------------------------------- theme

def patch_theme(theme_part, P):
    A = 'http://schemas.openxmlformats.org/drawingml/2006/main'
    root = etree.fromstring(theme_part.blob)
    root.set('name', 'DT MOOC')
    cs = root.find(f'.//{{{A}}}clrScheme')
    cs.set('name', f'DT MOOC {P["name"]}')
    vals = dict(dk1=P['dk1'], lt1='FFFFFF', dk2=P['dk2'], lt2=P['lt2'], accent1=P['a1'], accent2=P['a2'],
                accent3=P['a3'], accent4=P['a4'], accent5=P['a5'], accent6=P['a6'], hlink=P['a1'], folHlink=P['dk2'])
    for el in list(cs):
        tag = etree.QName(el).localname
        for c in list(el):
            el.remove(c)
        etree.SubElement(el, f'{{{A}}}srgbClr', val=vals[tag])
    fs = root.find(f'.//{{{A}}}fontScheme')
    fs.set('name', 'DT MOOC Inter')
    for which in ('majorFont', 'minorFont'):
        f = fs.find(f'{{{A}}}{which}')
        f.find(f'{{{A}}}latin').set('typeface', FONT)
    theme_part._blob = etree.tostring(root, xml_declaration=True, encoding='UTF-8', standalone=True)

# ------------------------------------------------------------------ master

def bar(i0=100):
    """The tri-colour brand bar along the bottom edge."""
    return [shape(i0, 'Brand bar 1', 0, 1064, 1280, 16, 'accent1'),
            shape(i0 + 1, 'Brand bar 2', 1280, 1064, 320, 16, 'accent2'),
            shape(i0 + 2, 'Brand bar 3', 1600, 1064, 320, 16, 'accent3')]


def txstyles():
    title = ppr(1, size=36, bold=True, col='tx1', line=95)
    body = ''.join([
        ppr(1, after=14, size=24, col='tx1', bullet='●', bucol='accent1', line=110),
        ppr(2, after=8, size=20, col='tx2', bullet='–', bucol='tx2', marL=914400, line=110),
    ] + [ppr(l, after=6, size=18, col='tx2', bullet='–', bucol='tx2', marL=914400 + 342900 * (l - 2)) for l in range(3, 10)])
    other = ppr(1, size=18, col='tx1')
    return (f'<p:txStyles><p:titleStyle>{title}</p:titleStyle><p:bodyStyle>{body}</p:bodyStyle>'
            f'<p:otherStyle>{other}</p:otherStyle></p:txStyles>')


def patch_master(master):
    el = master._element
    cSld = parse_xml(f'<p:cSld {NS} name="DT MOOC">{background("bg1")}' + sp_tree([
        ph(2, 'Title', 'title', None, 80, 100, 1760, 90, prompt='Slide title', anchor='t'),
        ph(3, 'Text', 'body', 1, 80, 320, 1760, 600, prompt='Text'),
    ] + bar()) + '</p:cSld>')
    el.replace(el.find('{http://schemas.openxmlformats.org/presentationml/2006/main}cSld'), cSld)
    el.replace(el.find('{http://schemas.openxmlformats.org/presentationml/2006/main}txStyles'),
               parse_xml(f'<p:txStyles {NS}>' + txstyles()[len('<p:txStyles>'):]))

# ----------------------------------------------------------------- layouts
# Each layout: (name, bg, show_master_shapes, builder(ids, logos) -> list of xml)

CRUMB = lambda sid: ph(sid, 'Breadcrumb', 'body', 50, 80, 48, 1500, 30,
                       styles=ppr(1, size=12, bold=True, col='tx2', caps=True, spc=1),
                       prompt='M01 · Module name · Part 1 of 4', autofit=False)
TITLE = lambda sid, **k: ph(sid, 'Title', 'title', None, k.get('x', 80), k.get('y', 100), k.get('w', 1760), k.get('h', 90),
                            styles=ppr(1, size=k.get('size', 36), bold=True, col=k.get('col', 'tx1'), line=95),
                            prompt=k.get('prompt', 'Slide title'), anchor=k.get('anchor', 't'))


def text_ph(sid, name, idx, x, y, w, h, size, prompt, col='tx1', bold=False, algn='l', anchor='t', caps=False,
            bullet=None, after=6, line=None, autofit=True, spc=None):
    return ph(sid, name, 'body', idx, x, y, w, h,
              styles=ppr(1, algn=algn, size=size, bold=bold, col=col, caps=caps, bullet=bullet, after=after,
                         line=line, spc=spc),
              prompt=prompt, anchor=anchor, autofit=autofit)


def label(sid, name, x, y, w, txt, col='accent2', size=16):
    return shape(sid, name, x, y, w, 40, None, text=txt,
                 text_style=dict(size=size, bold=True, col=col, caps=True, spc=1))


def L_title(logos):
    lc, ld = logos[('chalmers', 'dark')], logos[('dtcc', 'dark')]
    return [
        text_ph(2, 'Module number', 10, 80, 120, 900, 220, 120, '01', col='accent1', bold=True, anchor='b', autofit=False),
        ph(3, 'Module title', 'ctrTitle', None, 80, 380, 1700, 170, styles=ppr(1, size=48, bold=True, col='tx1', line=95),
           prompt='Module title', anchor='t'),
        ph(4, 'Course name', 'subTitle', 1, 80, 580, 1400, 50, styles=ppr(1, size=20, col='tx2', bullet=None),
           prompt='Digital Twins in Architecture, Engineering & Construction'),
        text_ph(5, 'Presenter', 11, 80, 860, 1200, 40, 16, 'Presenter name · Chalmers ACE', bold=True),
        ('PIC', 'Logo Chalmers', lc, 1330, 94, 30),
        ('PIC', 'Logo DTCC', ld, 1600, 76, 62),
    ]


def L_objectives(_):
    return [CRUMB(2), TITLE(3, prompt='By the end of this module you can…'),
            text_ph(4, 'Objectives', 1, 80, 300, 1500, 640, 26, 'Describe …', bullet='num', after=24, line=110)]


def L_roadmap(_):
    out = [CRUMB(2), TITLE(3, prompt='Module roadmap')]
    for i in range(4):
        x = 80 + i * 440
        out += [shape(10 + i, f'Roadmap bar {i + 1}', x, 340, 400, 12, 'accent5'),
                text_ph(20 + i, f'Part {i + 1}', 10 + i, x, 380, 390, 260, 24,
                        f'Part {i + 1} title', bold=True, after=4)]
    out += [text_ph(30, 'You are here', 14, 80, 760, 1200, 40, 18, 'You are here: Part 1', col='accent1', bold=True)]
    return out


def L_section(_):
    return [shape(2, 'Section block', 0, 0, 640, 1080, 'accent1'),
            text_ph(3, 'Section number', 10, 80, 380, 540, 300, 120, '02', col='bg1', bold=True, anchor='ctr', autofit=False),
            TITLE(4, x=720, y=380, w=1100, h=170, size=44, prompt='Section title', anchor='b'),
            shape(5, 'Section rule', 720, 570, 160, 10, 'accent2'),
            text_ph(6, 'Section subtitle', 11, 720, 610, 1100, 120, 20, 'One line on what this part covers', col='tx2')]


def L_term(_):
    return [CRUMB(2), label(3, 'Eyebrow', 80, 140, 800, 'Key term'),
            TITLE(4, y=200, h=120, size=54, prompt='Term'),
            shape(5, 'Definition rule', 80, 360, 10, 300, 'accent2'),
            text_ph(6, 'Definition', 1, 130, 360, 1300, 320, 30, 'Definition in one or two sentences.', line=115),
            text_ph(7, 'Source', 12, 130, 720, 1300, 40, 14, 'Source: Author (year)', col='tx2')]


def L_concept(_):
    return [CRUMB(2), TITLE(3),
            ph(4, 'Text', 'body', 1, 80, 300, 720, 560, prompt='Up to three short points'),
            ph(5, 'Visual', 'pic', 10, 880, 300, 960, 440, prompt='Illustration or diagram')]


def L_cards(_):
    out = [CRUMB(2), TITLE(3), text_ph(4, 'Subtitle', 20, 80, 200, 1700, 50, 20, 'One-line subtitle', col='tx2')]
    cols = ['accent1', 'accent2', 'tx1']
    for i in range(3):
        x = 80 + i * 600
        out += [shape(10 + i * 3, f'Card {i + 1}', x, 340, 540, 560, 'bg2'),
                shape(11 + i * 3, f'Card {i + 1} rule', x, 340, 540, 10, cols[i]),
                shape(12 + i * 3, f'Card {i + 1} icon', x + 40, 376, 64, 64, cols[i], geom='ellipse'),
                # room for a two-line heading, so a long one never runs into the text below
                text_ph(30 + i, f'Card {i + 1} heading', 21 + i * 2, x + 40, 466, 460, 130, 28, 'Heading', col=cols[i],
                        bold=True, line=90, after=0),
                text_ph(40 + i, f'Card {i + 1} text', 22 + i * 2, x + 40, 600, 460, 270, 22, 'Short explanation')]
    return out


def L_table(_):
    return [CRUMB(2), TITLE(3), ph(4, 'Table', 'tbl', 10, 80, 300, 1760, 600, prompt='Insert a comparison table')]


def L_process(_):
    out = [CRUMB(2), TITLE(3)]
    cols = ['accent1', 'accent2', 'accent3', 'tx1']
    for i in range(4):
        x = 80 + i * 460
        out += [shape(10 + i * 4, f'Step {i + 1} card', x, 340, 380, 460, 'bg2'),
                shape(11 + i * 4, f'Step {i + 1} rule', x, 340, 380, 10, cols[i]),
                shape(12 + i * 4, f'Step {i + 1} number', x + 30, 380, 320, 40, None, text=f'0{i + 1}',
                      text_style=dict(size=22, bold=True, col=cols[i] if i != 2 else 'tx1')),
                # room for a two-line heading, so a long one never runs into the text below
                text_ph(40 + i, f'Step {i + 1} heading', 21 + i, x + 30, 430, 320, 130, 26, 'Step', bold=True,
                        line=90, after=0),
                text_ph(50 + i, f'Step {i + 1} text', 31 + i, x + 30, 570, 320, 206, 20, 'What happens', col='tx2')]
        if i < 3:
            out.append(shape(13 + i * 4, f'Step {i + 1} arrow', x + 387, 530, 66, 40, cols[i], geom='rightArrow'))
    return out


def L_number(_):
    return [CRUMB(2),
            text_ph(3, 'Big number', 10, 80, 200, 1200, 320, 160, '40%', col='accent1', bold=True, anchor='b', autofit=False),
            TITLE(4, y=560, w=1100, h=200, prompt='What the number means'),
            text_ph(5, 'Source', 12, 80, 800, 1100, 40, 14, 'Source: Organisation (year)', col='tx2'),
            ph(6, 'Visual', 'pic', 11, 1300, 220, 540, 540, prompt='Icon or chart')]


def L_photo(_):
    return [ph(2, 'Photo', 'pic', 10, 0, 0, 1920, 1080, prompt='Full-bleed photo'),
            shape(3, 'Caption band', 0, 780, 1920, 300, 'tx1', alpha=92),
            TITLE(4, y=815, w=1500, h=70, col='bg1', prompt='Place or subject'),
            text_ph(5, 'Caption', 11, 80, 900, 1500, 50, 20, 'What we are looking at', col='bg2'),
            text_ph(6, 'Credit', 12, 1300, 1010, 580, 30, 12, 'Photo: credit / licence', col='accent5', algn='r')]


def L_case(_):
    out = [CRUMB(2), label(3, 'Eyebrow', 80, 100, 800, 'Case study', col='accent1'),
           TITLE(4, y=150, w=1700), ph(5, 'Photo', 'pic', 10, 80, 300, 880, 560, prompt='Photo or screenshot')]
    for i, k in enumerate(['Where', 'Who', 'Question', 'Outcome']):
        y = 300 + i * 140
        out += [label(10 + i, f'{k} label', 1020, y, 800, k),
                text_ph(20 + i, k, 21 + i, 1020, y + 40, 820, 90, 24, k, bold=True)]
    return out


def L_interview(_):
    return [ph(2, 'Video', 'media', 10, 0, 0, 1920, 1080, prompt='Insert interview video'),
            shape(3, 'Lower third', 80, 820, 900, 150, 'bg1'),
            shape(4, 'Lower third rule', 80, 820, 12, 150, 'accent2'),
            text_ph(5, 'Name', 11, 120, 840, 840, 50, 26, 'Name Surname', bold=True),
            text_ph(6, 'Role', 12, 120, 900, 840, 50, 18, 'Role, Organisation', col='tx2')]


def L_check(_):
    out = [CRUMB(2), label(3, 'Eyebrow', 80, 140, 800, 'Quick check', col='accent1'),
           TITLE(4, y=200, h=150, size=30, prompt='Question?')]
    for i, l in enumerate('ABC'):
        y = 400 + i * 130
        out += [shape(10 + i, f'Option {l} box', 80, y, 1100, 100, 'bg1', line_c='accent5'),
                text_ph(20 + i, f'Option {l}', 21 + i, 120, y + 25, 1020, 50, 24, f'{l}   Option', anchor='ctr')]
    return out


def L_reflect(_):
    return [CRUMB(2), shape(3, 'Pause icon', 80, 180, 120, 120, 'accent3', geom='ellipse'),
            shape(4, 'Pause bar 1', 120, 215, 14, 50, 'bg1'), shape(5, 'Pause bar 2', 146, 215, 14, 50, 'bg1'),
            TITLE(6, x=260, y=190, w=1500, h=70, prompt='Pause the video'),
            text_ph(7, 'Duration', 10, 260, 265, 1500, 40, 18, 'About 3 minutes', col='tx2'),
            text_ph(8, 'Prompt', 1, 80, 400, 1500, 320, 30, 'A question or small task for the learner.', line=115),
            text_ph(9, 'Call to action', 11, 80, 760, 1500, 40, 18, 'Share your answer in the discussion forum', col='accent1', bold=True)]


def L_takeaways(_):
    return [CRUMB(2), TITLE(3, prompt='Key takeaways'),
            text_ph(4, 'Takeaways', 1, 80, 300, 1100, 560, 26, 'Takeaway', bullet='●', after=28, line=110),
            shape(5, 'Next card', 1300, 300, 540, 520, 'bg2'), shape(6, 'Next card rule', 1300, 300, 540, 10, 'accent1'),
            label(7, 'Next label', 1340, 350, 460, 'Next up', col='accent1', size=14),
            text_ph(8, 'Next module', 10, 1340, 400, 460, 380, 26, 'Module 02: Title', bold=True)]


def L_content(_):
    return [CRUMB(2), TITLE(3), ph(4, 'Text', 'body', 1, 80, 300, 1760, 640, prompt='Text')]


def L_title_only(_):
    return [CRUMB(2), TITLE(3)]


def L_blank(_):
    return []


LAYOUTS = [
    ('01 Module title', 'bg1', True, L_title),
    ('02 Learning objectives', 'bg1', True, L_objectives),
    ('03 Roadmap', 'bg1', True, L_roadmap),
    ('04 Section divider', 'bg1', False, L_section),
    ('05 Key term', 'bg1', True, L_term),
    ('06 Concept + visual', 'bg1', True, L_concept),
    ('07 Three cards', 'bg1', True, L_cards),
    ('08 Comparison table', 'bg1', True, L_table),
    ('09 Process (4 steps)', 'bg1', True, L_process),
    ('10 Big number', 'bg1', True, L_number),
    ('11 Full-bleed photo', 'tx1', False, L_photo),
    ('12 Case study', 'bg1', True, L_case),
    ('13 Expert interview', 'tx1', False, L_interview),
    ('14 Knowledge check', 'bg2', True, L_check),
    ('15 Pause and reflect', 'accent6', True, L_reflect),
    ('16 Key takeaways', 'bg1', True, L_takeaways),
    ('17 Title and content', 'bg1', True, L_content),
    ('18 Title only', 'bg1', True, L_title_only),
    ('19 Intro / outro canvas', 'bg1', False, L_blank),
    ('20 Blank', 'bg1', True, L_blank),
]


def layout_xml(part, name, bg, show_master, items):
    children = []
    for it in items:
        if isinstance(it, tuple) and it[0] == 'PIC':
            _, nm, (path, size), x, y, h = it
            _, rid = part.get_or_add_image_part(path)
            w = h * size[0] / size[1]
            children.append(picture(900 + len(children), nm, rid, x, y, w, h,
                                    svg_rid=add_svg(part, path), descr=logo_alt(path)))
        else:
            children.append(it)
    sm = '' if show_master else ' showMasterSp="0"'
    return parse_xml(f'<p:sldLayout {NS} preserve="1" userDrawn="1"{sm}>'
                     f'<p:cSld name="{name}">{background(bg)}{sp_tree(children)}</p:cSld>'
                     '<p:clrMapOvr><a:masterClrMapping/></p:clrMapOvr></p:sldLayout>')


def build(palette='C5'):
    P = PALETTES[palette]
    logos = make_logos()
    prs = Presentation()
    prs.slide_width, prs.slide_height = Emu(SLIDE_W), Emu(SLIDE_H)
    master = prs.slide_master
    patch_theme(master.part.part_related_by(RT.THEME), P)
    patch_master(master)

    existing = list(master.slide_layouts)
    id_lst = master._element.sldLayoutIdLst
    next_id = max(int(e.get('id')) for e in id_lst) + 1
    for i, (name, bg, show, fn) in enumerate(LAYOUTS):
        if i < len(existing):
            part = existing[i].part
        else:
            part = SlideLayoutPart(PackURI(f'/ppt/slideLayouts/slideLayout{i + 1}.xml'), CT.PML_SLIDE_LAYOUT,
                                   prs.part.package, parse_xml(f'<p:sldLayout {NS}><p:cSld/></p:sldLayout>'))
            part.relate_to(master.part, RT.SLIDE_MASTER)
            rid = master.part.relate_to(part, RT.SLIDE_LAYOUT)
            e = id_lst._add_sldLayoutId()
            e.set('id', str(next_id)); next_id += 1
            e.set('{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id', rid)
        part._element = layout_xml(part, name, bg, show, fn(logos))
    os.makedirs(BUILD, exist_ok=True)
    pptx_path = os.path.join(HERE, 'DT-MOOC-template.pptx')
    prs.core_properties.title = 'Digital Twins in AEC – MOOC template'
    prs.core_properties.author = 'Chalmers ACE × Digital Twin Cities Centre'
    prs.save(pptx_path)
    to_potx(pptx_path, os.path.join(HERE, 'DT-MOOC-template.potx'))
    return pptx_path


def to_potx(src, dst):
    with zipfile.ZipFile(src) as zin, zipfile.ZipFile(dst, 'w', zipfile.ZIP_DEFLATED) as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if item.filename == '[Content_Types].xml':
                data = data.replace(b'presentationml.presentation.main+xml', b'presentationml.template.main+xml')
            zout.writestr(item, data)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--palette', default='C5', choices=PALETTES)
    print(build(ap.parse_args().palette))
