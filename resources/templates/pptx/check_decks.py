"""Layout check for built decks: python3 check_decks.py [deck.pptx ...] (default: every module and capstone deck).

Flags what LibreOffice previews hide but PowerPoint shows:
  frame    a shape whose xfrm has no offset or size (PowerPoint draws it at the top-left corner)
  wrap     a top title (y 100) that won't fit on one line in its box, so its second line runs into the content
  edge     a shape that runs off the 1920 x 1080 slide
  overlap  a top title that runs into the key-term chip
  media    a picture, video or poster frame whose file is missing or empty in the package
  card     a card or step heading that runs into its text, or text that runs out of its card (see cardfit.py)
"""
import glob, os, sys
from pptx import Presentation
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, HERE)
from annotate import EM
import cardfit
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'
PX = 6350


def title_pt(t):
    sizes = [r.font.size.pt for p in t.text_frame.paragraphs for r in p.runs if r.font.size]
    return max(sizes) if sizes else 36


def media_problems(path):
    """Every image, video and media relationship on a slide must point at a non-empty file in the package."""
    import posixpath, re, zipfile
    out = []
    with zipfile.ZipFile(path) as z:
        sizes = {i.filename: i.file_size for i in z.infolist()}
        for name in sorted(n for n in sizes if re.match(r'ppt/slides/_rels/slide\d+\.xml\.rels$', n)):
            num = int(re.search(r'slide(\d+)', name).group(1))
            xml = z.read(name).decode('utf8')
            for typ, target, mode in re.findall(r'Type="[^"]*/(image|video|media)"[^>]*?Target="([^"]+)"(?: TargetMode="(\w+)")?', xml):
                if mode == 'External':
                    out.append((num, 'media', f'{typ} links outside the deck: {target}'))
                    continue
                part = posixpath.normpath(posixpath.join('ppt/slides', target))
                if sizes.get(part, 0) == 0:
                    out.append((num, 'media', f'{typ} {part} is missing or empty'))
    return out


def check(path):
    out = []
    prs = Presentation(path)
    for i, s in enumerate(prs.slides, 1):
        chip = next((sh for sh in s.shapes if sh.name == '!!key-term'), None)
        for sh in s.shapes:
            x = sh._element.find(f'.//{A}xfrm')
            if x is not None and (x.find(f'{A}off') is None or x.find(f'{A}ext') is None):
                out.append((i, 'frame', sh.name))
                continue
            if sh.width and (sh.left + sh.width) / PX > 1921 or sh.height and (sh.top + sh.height) / PX > 1081:
                if not sh.name.startswith(('!!camera', 'Cameo')):
                    out.append((i, 'edge', sh.name))
        out += [(i, k, m) for k, m in cardfit.problems(s)]
        t = s.shapes.title
        if t is not None and t.has_text_frame and t.text_frame.text.strip() and abs(t.top / PX - 100) <= 2:
            text, pt, w = t.text_frame.text, title_pt(t), t.width / PX
            if len(text) * EM * 1.05 * pt > w + 1:
                out.append((i, 'wrap', f'{text} ({pt:.0f} pt in {w:.0f} px)'))
            if chip is not None and (t.left + t.width) / PX > chip.left / PX - 20:
                out.append((i, 'overlap', text))
    return len(prs.slides), sorted(out + media_problems(path))


if __name__ == '__main__':
    decks = sys.argv[1:] or sorted(p for p in glob.glob(os.path.join(ROOT, 'modules', '*', 'slides', '*.pptx'))
                                   if not os.path.basename(p).startswith('~$'))
    bad = 0
    for d in decks:
        n, out = check(d)
        bad += len(out)
        print(f'{os.path.relpath(d, ROOT)}: {n} slides, {len(out)} problems')
        for o in out:
            print('   slide %d  %-7s %s' % o)
    sys.exit(1 if bad else 0)
