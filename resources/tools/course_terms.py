"""Generate the course glossary and check key terms and reading footnotes.

  python resources/tools/course_terms.py            # write GLOSSARY.md and each readings.md "Key terms"
  python resources/tools/course_terms.py --check    # check only (exit 1 on errors)

Sources: resources/glossary.yaml, resources/slide-sources.yaml, modules/module-NN/{script.md,resources/readings.md}.

Errors   a chip or footnote whose [SLIDE: …] cue isn't in the script; a chip whose words the narration
         never says on that slide; a footnote key that isn't a numbered reading; two chips on one slide.
Notes    terms spoken (as a forward reference) before their chip; readings no slide cites.
"""
import os, re, sys
from collections import defaultdict
import yaml

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'resources', 'templates', 'pptx'))
from annotate import glossary, slide_sources, readings  # noqa: E402

MODS = range(1, 8)
NAMES = {1: 'Introduction & Context', 2: 'Understanding Digital Twin Concepts', 3: 'Digital Twin Technologies & Platforms',
         4: 'Spatial Data & Multi-Scale Digital Twins', 5: 'Data, Ontologies & Integration',
         6: 'Expert Perspectives & Implementation', 7: 'Future Trends & Course Wrap-Up'}


def script_cues(m):
    """[(video, cue, text)] in script order."""
    out, video, cue, buf = [], '', None, []
    for line in open(os.path.join(ROOT, 'modules', f'module-{m:02d}', 'script.md'), encoding='utf-8'):
        v = re.match(r'## (Video [\d.]+|Capstone \d video)', line)
        s = re.match(r'\[SLIDE: (.+?)\]', line)
        if v or s or line.startswith('## '):
            if cue:
                out.append((video, cue, ' '.join(buf).lower()))
            cue, buf = (s.group(1).strip() if s else None), []
            if v:
                video = v.group(1).replace('Video ', '')
        elif cue:
            buf.append(line.strip())
    if cue:
        out.append((video, cue, ' '.join(buf).lower()))
    return out


def norm(t):
    return re.sub(r'[’‘]', "'", t.lower())


def check():
    errs, notes = [], []
    cues = {m: script_cues(m) for m in MODS}
    order = [(m, i) for m in MODS for i in range(len(cues[m]))]
    terms = glossary()
    seen = defaultdict(list)
    for t in terms:
        m, cue = t['module'], t['slide']
        hit = [i for i, (_, c, _) in enumerate(cues[m]) if c == cue]
        if not hit:
            errs.append(f'M{m} "{t["term"]}": no [SLIDE: {cue}] in script'); continue
        i = hit[0]; text = norm(cues[m][i][2])
        says = [norm(w) for w in t['says']]
        if not any(w in text for w in says):
            errs.append(f'M{m} "{t["term"]}": none of {t["says"]} is said on "{cue}"')
        if t.get('chip', True):
            seen[(m, cue)].append(t['term'])
        # forward references: the first word spoken anywhere earlier in the course
        pos = order.index((m, i))
        for (mm, ii) in order[:pos]:
            if re.search(r'\b' + re.escape(says[0]) + r'\b', norm(cues[mm][ii][2])):
                notes.append(f'M{m} "{t["term"]}" first said in M{mm} {cues[mm][ii][0]} "{cues[mm][ii][1]}" (chip in {cues[m][i][0]})')
                break
        if t.get('source') and t['source'] not in readings(m):
            errs.append(f'M{m} "{t["term"]}": source "{t["source"]}" is not a reading in module {m}')
    for (m, cue), ts in seen.items():
        if len(ts) > 1:
            errs.append(f'M{m} "{cue}": {len(ts)} chips ({", ".join(ts)}); one per slide')
    src = slide_sources()
    for m in MODS:
        refs = readings(m)
        cited = set()
        for cue, key in (src.get(f'module-{m:02d}') or {}).items():
            if cue not in [c for _, c, _ in cues[m]]:
                errs.append(f'M{m} footnote: no [SLIDE: {cue}] in script')
            if key not in refs:
                errs.append(f'M{m} footnote on "{cue}": "{key}" is not a numbered reading')
            cited.add(key)
        for k, (n, cite) in refs.items():
            if k not in cited:
                notes.append(f'M{m} reading {m}.{n} ({cite}) is not cited on any slide')
    return errs, notes, terms


def write(terms):
    by_mod = defaultdict(list)
    vid = {}
    for m in MODS:
        for v, c, _ in script_cues(m):
            vid.setdefault((m, c), v)
    for t in terms:
        by_mod[t['module']].append(t)
    # course glossary, A-Z
    lines = ['# Glossary', '',
             'Every key term in the course, with the video where it is first explained. On screen, a **KEY TERM** '
             'label marks that moment. Generated from `resources/glossary.yaml` by `resources/tools/course_terms.py`: '
             'edit the YAML, not this file.', '']
    letter = ''
    for t in sorted(terms, key=lambda t: t['term'].lower()):
        L = t['term'][0].upper()
        if L != letter:
            letter = L; lines += ['', f'## {L}', '']
        where = vid.get((t['module'], t['slide']), str(t['module']))
        lines.append(f'**{t["term"]}** · *Module {t["module"]}, video {where}*  ')
        lines.append(f'{t["definition"]}')
        lines.append('')
    open(os.path.join(ROOT, 'GLOSSARY.md'), 'w', encoding='utf-8').write('\n'.join(lines).rstrip() + '\n')
    # each module's readings.md "Key terms"
    for m in MODS:
        p = os.path.join(ROOT, 'modules', f'module-{m:02d}', 'resources', 'readings.md')
        txt = open(p, encoding='utf-8').read()
        block = ['## Key terms', '',
                 '*New this module, in the order they come up. All terms: [course glossary](../../../GLOSSARY.md).*', '']
        order = [c for _, c, _ in script_cues(m)]
        for t in sorted(by_mod[m], key=lambda t: order.index(t['slide']) if t['slide'] in order else 999):
            block.append(f'- **{t["term"]}:** {t["definition"]}')
        block = '\n'.join(block) + '\n'
        if '## Key terms' in txt:
            head, rest = txt.split('## Key terms', 1)
            tail = re.search(r'\n(---\n|## )', rest)
            txt = head + block + (rest[tail.start():] if tail else '')
        else:
            parts = txt.rsplit('\n---\n', 1)
            txt = (parts[0].rstrip() + '\n\n' + block + '\n---\n' + parts[1]) if len(parts) == 2 else txt.rstrip() + '\n\n' + block
        open(p, 'w', encoding='utf-8').write(txt)


if __name__ == '__main__':
    errs, notes, terms = check()
    for n in notes:
        print('note ', n)
    for e in errs:
        print('ERROR', e)
    counts = defaultdict(int)
    for t in terms:
        counts[t['module']] += t.get('chip', True)
    print('chips per module:', dict(sorted(counts.items())), '· glossary terms:', len(terms))
    if '--check' not in sys.argv:
        write(terms)
        print('wrote GLOSSARY.md and the Key terms in each readings.md')
    sys.exit(1 if errs else 0)
