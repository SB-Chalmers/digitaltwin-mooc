"""Build a module deck straight into the shared, co-authored OneDrive copy.

    python3 resources/templates/pptx/publish.py module-00            # dry run: build, compare, report
    python3 resources/templates/pptx/publish.py module-00 --write    # overwrite the shared deck in place
    python3 resources/templates/pptx/publish.py module-03 --write --overwrite-edits   # ... even if co-authors edited it

What it does, in order:
  1. Builds the module into a temporary file (the module's own build_module0N.py).
  2. Refuses to go on if the shared deck looks open or locked: a PowerPoint owner file (~$module-0N.pptx),
     a LibreOffice lock, a process holding the file (lsof, on the Mac), or a change in the last 10 minutes
     (OneDrive autosave from a co-author in the web or desktop app).
  3. Checks for hand edits: if the shared deck is not byte-identical to what this tool last wrote, someone
     has edited it since (or it was never published with this tool). A full rebuild would wipe those edits,
     so --write stops unless you also pass --overwrite-edits.
  4. Writes a report comparing the shared deck with the fresh build, slide by slide (titles, text, notes,
     pictures, and every shape's position and size), to <backups>/reports/.
  5. With --write: copies the shared deck to <backups>/<module>/<module>_<timestamp>.pptx, then overwrites the
     shared file IN PLACE (same file, same inode: opened r+b, rewritten, truncated) so the OneDrive share link
     and version history stay. The file is never deleted or replaced by a new one.

Locations (override with environment variables):
  DTMOOC_SHARED_DECKS   folder with module-00.pptx ... module-07.pptx
                        (default ~/Library/CloudStorage/OneDrive-Chalmers)
  DTMOOC_DECK_BACKUPS   backups, reports and the publish record (default: _deck-backups next to the repo,
                        i.e. ~/GitHub/_deck-backups, outside OneDrive and outside git)

Known limit: a co-author editing in PowerPoint for the web leaves no lock file on this Mac. The 10-minute
"recently changed" check is the only signal for that, so tell co-authors before a publish.
"""
import argparse, datetime, difflib, hashlib, importlib.util, json, os, re, shutil, subprocess, sys, tempfile, time

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
SHARED = os.path.expanduser(os.environ.get('DTMOOC_SHARED_DECKS', '~/Library/CloudStorage/OneDrive-Chalmers'))
BACKUPS = os.path.expanduser(os.environ.get('DTMOOC_DECK_BACKUPS', os.path.join(os.path.dirname(ROOT), '_deck-backups')))
RECORD = os.path.join(BACKUPS, 'published.json')
QUIET_MIN = 10
MODULES = [f'module-0{i}' for i in range(8)]


# ------------------------------------------------------------------ build

def build_fresh(module, out):
    path = os.path.join(ROOT, 'modules', module, 'slides', f'build_{module.replace("-", "")}.py')
    spec = importlib.util.spec_from_file_location(f'build_{module.replace("-", "")}', path)
    mod = importlib.util.module_from_spec(spec)
    sys.path.insert(0, os.path.dirname(path))
    spec.loader.exec_module(mod)
    mod.build(out=out)
    # speaker notes for recording: ▶ CLICK cues, no file names or stage cues
    sys.path.insert(0, HERE)
    import recording_notes
    from pptx import Presentation
    prs = Presentation(out); recording_notes.apply(prs); prs.save(out)
    return out


# ------------------------------------------------------------------ checks

def sha(path):
    h = hashlib.sha256()
    with open(path, 'rb') as f:
        for chunk in iter(lambda: f.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()


def lock_problems(path, ours=False):
    folder, name = os.path.split(path)
    out = []
    for lock in (f'~${name}', f'.~lock.{name}#'):
        if os.path.exists(os.path.join(folder, lock)):
            out.append(f'lock file {lock} exists (the deck is open in PowerPoint or LibreOffice)')
    if shutil.which('lsof'):
        r = subprocess.run(['lsof', '-t', path], capture_output=True, text=True)
        if r.stdout.strip():
            out.append(f'a process has the file open (lsof pids {r.stdout.split()})')
    age = (time.time() - os.path.getmtime(path)) / 60
    if age < QUIET_MIN and not ours:  # a fresh change we made ourselves is fine
        out.append(f'changed {age:.0f} min ago (someone may be editing it; wait until it has been quiet {QUIET_MIN} min)')
    return out


def load_record():
    try:
        return json.load(open(RECORD, encoding='utf-8'))
    except (FileNotFoundError, ValueError):
        return {}


# ------------------------------------------------------------------ compare

def picture_id(slide, sh):
    """Short hash of a picture's image: the SVG if it has one (older builds have no PNG fallback), else the bitmap."""
    R = '{http://schemas.openxmlformats.org/officeDocument/2006/relationships}embed'
    ids = [e.get(R) for e in sh.element.iter() if e.get(R)]
    svg = [e.get(R) for e in sh.element.iter() if e.tag.endswith('}svgBlip') and e.get(R)]
    rid = (svg or ids or [None])[0]
    try:
        return hashlib.sha1(slide.part.related_part(rid).blob).hexdigest()[:8]
    except Exception:
        return 'none'


def slide_dump(path):
    """One entry per slide: (heading, lines) with every text, the notes and the media count."""
    from pptx import Presentation
    prs = Presentation(path)
    out = []
    for n, s in enumerate(prs.slides, 1):
        texts, layout, pics = [], [], 0
        def walk(shapes):
            nonlocal pics
            for sh in shapes:
                if sh.shape_type == 6:  # group
                    walk(sh.shapes); continue
                if sh.shape_type == 13 or sh.element.tag.endswith('}pic'):
                    pics += 1
                    layout.append(f'[picture {sh.name}: {picture_id(s, sh)}]')
                if sh.width is not None:  # moved, resized or added shapes show up even when the text is the same
                    layout.append(f'[shape {sh.name} at {sh.left // 6350},{sh.top // 6350} size {sh.width // 6350}x{sh.height // 6350} px]')
                if sh.has_text_frame:
                    t = ' / '.join(p.text.strip() for p in sh.text_frame.paragraphs if p.text.strip())
                    if t:
                        texts.append(t)
                if getattr(sh, 'has_table', False) and sh.has_table:
                    for row in sh.table.rows:
                        texts.append(' | '.join(c.text for c in row.cells))
        walk(s.shapes)
        title = s.shapes.title.text.strip() if s.shapes.title is not None and s.shapes.title.has_text_frame else ''
        notes = s.notes_slide.notes_text_frame.text.strip() if s.has_notes_slide else ''
        lines = texts + [f'[pictures/videos: {pics}]'] + layout + [f'NOTES: {l}' for l in notes.split('\n') if l.strip()]
        out.append((title or (texts[0][:60] if texts else '(no text)'), lines))
    return out


def compare(shared, fresh):
    a, b = slide_dump(shared), slide_dump(fresh)
    key = lambda s: '\n'.join(s[1])
    sm = difflib.SequenceMatcher(a=[key(s) for s in a], b=[key(s) for s in b], autojunk=False)
    rep, same = [], 0
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == 'equal':
            same += i2 - i1; continue
        if op == 'replace' and i2 - i1 == j2 - j1:
            for k in range(i2 - i1):
                (ta, la), (tb, lb) = a[i1 + k], b[j1 + k]
                rep.append(f'### Changed: shared slide {i1 + k + 1} "{ta}" -> built slide {j1 + k + 1} "{tb}"\n')
                rep.append('```diff\n' + '\n'.join(l for l in difflib.unified_diff(la, lb, 'shared', 'build', n=0, lineterm='')
                                                   if not l.startswith(('---', '+++', '@@'))) + '\n```\n')
            continue
        for k in range(i1, i2):
            rep.append(f'### Only in the shared deck: slide {k + 1} "{a[k][0]}"\n')
            rep.append('```\n' + '\n'.join(a[k][1]) + '\n```\n')
        for k in range(j1, j2):
            rep.append(f'### Only in the new build: slide {k + 1} "{b[k][0]}"\n')
            rep.append('```\n' + '\n'.join(b[k][1]) + '\n```\n')
    summary = f'{len(a)} slides in the shared deck, {len(b)} in the new build, {same} identical (text, notes, pictures, shape positions and sizes).'
    return summary, rep


# ------------------------------------------------------------------ main

def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__.split('\n')[0])
    ap.add_argument('module', choices=MODULES)
    ap.add_argument('--write', action='store_true', help='overwrite the shared deck in place (default: dry run)')
    ap.add_argument('--overwrite-edits', action='store_true', help='write even though the shared deck has hand edits')
    ap.add_argument('--built', help='use this already-built deck instead of building now')
    args = ap.parse_args(argv)

    shared = os.path.join(SHARED, f'{args.module}.pptx')
    if not os.path.isfile(shared):
        sys.exit(f'No shared deck at {shared}. This tool only overwrites existing decks; it never creates them.')
    os.makedirs(os.path.join(BACKUPS, 'reports'), exist_ok=True)
    stamp = datetime.datetime.now().strftime('%Y%m%d-%H%M%S')

    tmp = tempfile.mkdtemp(prefix=f'{args.module}-')
    fresh = args.built or build_fresh(args.module, os.path.join(tmp, f'{args.module}.pptx'))

    record = load_record().get(args.module)
    cur = sha(shared)
    if record and record.get('sha256') == cur:
        edits = None
    elif record:
        edits = f'The shared deck has changed since this tool last wrote it ({record["at"]}). Co-authors have edited it.'
    else:
        edits = 'No record of a previous publish, so any difference below may be a hand edit by a co-author.'
    locks = lock_problems(shared, ours=edits is None)
    summary, rep = compare(shared, fresh)

    report = os.path.join(BACKUPS, 'reports', f'{args.module}_{stamp}.md')
    with open(report, 'w', encoding='utf-8') as f:
        f.write(f'# {args.module}: shared deck vs new build ({stamp})\n\n')
        f.write(f'- Shared deck: `{shared}` (last changed {datetime.datetime.fromtimestamp(os.path.getmtime(shared)):%Y-%m-%d %H:%M})\n')
        f.write(f'- Hand edits: {edits or "none, it is exactly what this tool last wrote"}\n')
        f.write(f'- Open or locked: {"; ".join(locks) or "no sign of it"}\n')
        f.write(f'- {summary}\n\n')
        f.write(''.join(rep) if rep else 'No differences.\n')
    print(f'Report: {report}\n{summary}')
    if edits:
        print('Hand edits:', edits)
    for l in locks:
        print('LOCKED:', l)

    if not args.write:
        print('Dry run: nothing written. Add --write to overwrite the shared deck.')
        return 0
    if locks:
        sys.exit('Refusing to write: the shared deck looks open or in use.')
    if edits and not args.overwrite_edits:
        sys.exit('Refusing to write: the shared deck has edits this build would wipe. Read the report, carry the '
                 'edits into the script or build, or pass --overwrite-edits if they can go.')

    backup = os.path.join(BACKUPS, args.module, f'{args.module}_{stamp}.pptx')
    n = 1
    while os.path.exists(backup):  # never overwrite an earlier backup
        backup = os.path.join(BACKUPS, args.module, f'{args.module}_{stamp}-{n}.pptx'); n += 1
    os.makedirs(os.path.dirname(backup), exist_ok=True)
    shutil.copy2(shared, backup)
    if sha(backup) != cur:
        sys.exit('Backup does not match the shared deck; nothing written.')
    if lock_problems(shared, ours=edits is None) or sha(shared) != cur:  # last check right before writing
        sys.exit('The shared deck changed or got locked while preparing; nothing written.')
    data = open(fresh, 'rb').read()
    with open(shared, 'r+b') as f:  # same file, rewritten in place: keeps the OneDrive item and its share link
        f.seek(0); f.write(data); f.truncate(); f.flush(); os.fsync(f.fileno())
    new = sha(shared)
    rec = load_record()
    rec[args.module] = dict(sha256=new, at=stamp, backup=backup, report=report)
    with open(RECORD, 'w', encoding='utf-8') as f:
        json.dump(rec, f, indent=2)
    print(f'Wrote {shared} in place ({len(data):,} bytes). Backup: {backup}')
    return 0


if __name__ == '__main__':
    sys.exit(main())
