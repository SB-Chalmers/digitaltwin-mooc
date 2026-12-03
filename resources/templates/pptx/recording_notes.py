"""Rewrite a built deck's speaker notes for recording: what to say, and a ▶ CLICK cue at every click.

    python3 recording_notes.py deck.pptx [out.pptx]     (in place if no out)

publish.py runs this on every deck it builds. What it does to each slide's notes:
- drops stage cues (`[ANIM: …]`, `[CUTAWAY: …]`) and markdown marks;
- animation clips: keeps only the words for that clip, ending on ▶ CLICK where the next clip starts;
- build slides: puts ▶ CLICK before the sentence that matches each item the click reveals;
- interview clips: plays by itself, first and last words, ▶ CLICK when it ends (no file names or trims);
- every slide ends with ▶ CLICK → next slide, unless it advances by itself.
"""
import re, sys
from pptx import Presentation

P = '{http://schemas.openxmlformats.org/presentationml/2006/main}'
CLICK = '▶ CLICK'
CLIP = re.compile(r'Clip (\d+) of (\d+) plays by itself\.(?: Click to this slide as you say: “(.+?)”)?\s*')
CAMS = {'[FULL CAMERA]': 'FULL CAMERA', '[CAMERA IN CORNER]': 'CAMERA IN CORNER', '[SLIDE ONLY (voice over)]': 'SLIDE ONLY (voice over)'}
STOP = set('that this with from have they them their there what when where which while will would your into about '
           'just like more than then also been were here each only very much some does dont doesnt cant thats '
           'its youre were well lets'.split())


def clean(t):
    out, skip = [], False
    for ln in t.split('\n'):
        s = ln.strip()
        # production notes in the script (edit tables) are not for reading aloud
        if s.startswith('**Edit') or s.startswith('Edit (from the transcript'):
            skip = True
        elif skip and s and not s.startswith('|') and not s.startswith('In short'):
            skip = False
        if skip or s.startswith('|') or s.startswith('Left out:') or re.fullmatch(r'\*[^*].*\*', s):
            continue
        if re.fullmatch(r'`?\[(ANIM|CUTAWAY|PROTOTYPE|CAMERA|SLIDE|INTERVIEW|VIDEO)[^\]]*\]`?', s):
            continue
        ln = re.sub(r'\*\*(.+?)\*\*', r'\1', ln)
        ln = re.sub(r'`([^`]*)`', r'\1', ln)
        out.append(ln)
    return re.sub(r'\n{3,}', '\n\n', '\n'.join(out)).strip()


def words(s):
    return {w for w in re.findall(r"[a-zåäöé0-9]+", s.lower().replace('’', '').replace("'", '')) if len(w) > 3 and w not in STOP}


def sentences(text):
    return [(m.start(), m.group(0)) for m in re.finditer(r'(?:[^.!?\n]|\.(?=\d))+(?:[.!?…]+["”’)]*)?', text) if m.group(0).strip()]


def click_targets(slide):
    """The text each click reveals, in order (None when it can't be read)."""
    tim = slide._element.find(P + 'timing')
    if tim is None:
        return []
    main = next((c for c in tim.iter(P + 'cTn') if c.get('nodeType') == 'mainSeq'), None)
    if main is None:
        return []
    shapes = {sh.shape_id: sh for sh in slide.shapes}
    out = []
    for grp in main.find(P + 'childTnLst'):
        if not any(c.get('nodeType') == 'clickEffect' for c in grp.iter(P + 'cTn')):
            continue
        texts = []
        for tg in grp.iter(P + 'spTgt'):
            sh = shapes.get(int(tg.get('spid')))
            if sh is None or not sh.has_text_frame:
                continue
            rg = tg.find('.//' + P + 'pRg')
            paras = sh.text_frame.paragraphs
            t = paras[int(rg.get('st'))].text if rg is not None and int(rg.get('st')) < len(paras) else sh.text_frame.text
            if t.strip():
                texts.append(t)
        out.append(' '.join(texts) or None)
    return out


def mark_builds(body, targets):
    """Insert ▶ CLICK before the sentence that best matches each click's text, in order."""
    sents = sentences(body)
    marks, after, unmatched = [], -1, 0
    for t in targets:
        tw = words(t or '')
        best, score = None, 0
        for i, (pos, s) in enumerate(sents):
            if i <= after:
                continue
            sc = len(tw & words(s))
            if sc > score:
                best, score = i, sc
        if best is None:
            # nothing matches: click on the next sentence
            best = after + 1 if after + 1 < len(sents) else None
            unmatched += 1
        if best is None:
            marks.append(len(body))
        else:
            marks.append(sents[best][0]); after = best
    for pos in sorted(marks, reverse=True):
        lead = body[:pos].rstrip(' ')
        body = lead + ('' if lead.endswith('\n') or not lead else ' ') + f'{CLICK} ' + body[pos:].lstrip(' ')
    # several clicks in a row with nothing to say between them
    body = re.sub(rf'(?:{CLICK}\s+){{2,}}', lambda m: f'{CLICK} ×{m.group(0).count(CLICK)} ', body)
    body = re.sub(rf'(?:{CLICK}\s*){{2,}}$', lambda m: f'{CLICK} ×{m.group(0).count(CLICK)}', body)
    return re.sub(r'\n{3,}', '\n\n', body).strip()


def find_say(body, say):
    key = say.rstrip('…').strip()
    for n in (len(key), 40, 25, 15):
        i = body.find(key[:n])
        if i >= 0:
            return i
    return -1


def advances_itself(slide):
    tr = slide._element.find(P + 'transition')
    return tr is not None and tr.get('advTm') is not None


def apply(prs):
    slides = list(prs.slides)
    notes = [s.notes_slide.notes_text_frame.text if s.has_notes_slide else '' for s in slides]
    new = list(notes)
    # animation clip runs
    i = 0
    while i < len(slides):
        m = CLIP.search(notes[i])
        if not m:
            i += 1
            continue
        run = [i]
        while run[-1] + 1 < len(slides):
            m2 = CLIP.search(notes[run[-1] + 1])
            if not m2 or int(m2.group(1)) != int(CLIP.search(notes[run[-1]]).group(1)) + 1:
                break
            run.append(run[-1] + 1)
        for j, k in enumerate(run):
            head, _, rest = notes[k].partition('\n')
            if head not in CAMS:
                head, rest = '', notes[k]
            mk = CLIP.search(rest)
            body = clean(rest[:mk.start()] + rest[mk.end():])
            start = 0 if j == 0 else max(find_say(body, mk.group(3) or ''), 0)
            nxt = CLIP.search(notes[run[j + 1]]).group(3) if j + 1 < len(run) else None
            end = find_say(body, nxt) if nxt else -1
            seg = body[start:end if end > start else len(body)].strip()
            n, tot = mk.group(1), mk.group(2)
            tail = f'{CLICK} as you say “{nxt}” (next clip)' if nxt else None
            new[k] = '\n'.join(x for x in [CAMS.get(head, ''), f'Animation clip {n} of {tot} plays by itself.', '', seg,
                                           '', tail or ''] if x is not None).strip()
            new[k] = re.sub(r'\n{3,}', '\n\n', new[k])
        i = run[-1] + 1
    for k, s in enumerate(slides):
        t = new[k]
        if t is notes[k]:  # not an animation clip
            if t.startswith('Interview clip'):
                g = lambda rx: (re.search(rx, t) or [None, ''])[1]
                first, last, prog = g(r'Trim IN\s+\S+\s+“(.+?)”'), g(r'Trim OUT\s+\S+\s+“(.+?)”'), g(r'Programme (\S+)')
                a, _, b = prog.partition('–')
                dur = ''
                try:
                    sec = lambda x: int(x.split(':')[0]) * 60 + float(x.split(':')[1])
                    d = sec(b) - sec(a); dur = f' ({int(d // 60)}:{int(d % 60):02d})'
                except Exception:
                    pass
                extra = len(re.findall(r'^(Overlay|Cutaway|Recording) \d+ at', t, re.M))
                which = g(r'Interview clip (\d+ of \d+)')
                t = '\n'.join([f'INTERVIEW · clip {which}{dur}. Plays by itself; stay silent.',
                               f'Starts: “{first}”', f'Ends: “{last}”'] +
                              ([f'{extra} overlay(s) or cutaway(s) appear on their own.'] if extra else []))
            elif t.startswith('Chapter card'):
                t = re.sub(r', on screen for (\d+) s at .*$', r'. Hold about \1 s.', t.split('\n')[0])
            else:
                head, _, rest = t.partition('\n')
                cam = CAMS.get(head)
                body = clean(rest if cam else t)
                targets = click_targets(s)
                if targets:
                    body = mark_builds(body, targets)
                n = len(targets)
                top = ' · '.join(x for x in [cam, f'{n} click{"s" if n > 1 else ""} on this slide' if n else ''] if x)
                t = (top + '\n\n' + body).strip() if top else body
        if k < len(slides) - 1 and not t.rstrip().endswith('(next clip)'):
            t = t.rstrip() + ('\n\nAdvances by itself.' if advances_itself(s) else f'\n\n{CLICK} → next slide')
        if s.has_notes_slide or t:
            s.notes_slide.notes_text_frame.text = t.strip()
    return prs


if __name__ == '__main__':
    src = sys.argv[1]
    prs = Presentation(src)
    apply(prs)
    prs.save(sys.argv[2] if len(sys.argv) > 2 else src)
