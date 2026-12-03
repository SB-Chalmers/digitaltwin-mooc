"""Build the two capstone decks from ../script.md.

  capstone-1.pptx   C1.1 Your ontology (intro) + C1.2 What to hand in (instructions)
  capstone-2.pptx   C2.1 Your project, end to end (intro) + C2.2 What to hand in (instructions)

The capstone videos are kept out of the module decks on purpose, so they can be re-recorded or
re-released on their own. The slide helpers (camera, cameo, animations, bullets) are the Module 5
builder's, pointed at this folder's script.

Run:  python build_capstones.py      (needs python-pptx, lxml, pillow, ffprobe)
"""
import importlib.util, os
from pptx.util import Emu, Pt

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
SCRIPT = os.path.join(HERE, '..', 'script.md')

spec = importlib.util.spec_from_file_location(
    'm05', os.path.join(ROOT, 'modules', 'module-05', 'slides', 'build_module05.py'))
base = importlib.util.module_from_spec(spec); spec.loader.exec_module(base)
base.SCRIPT_TEXT = base.parse_script(SCRIPT)


def script_for(n):
    """Both capstones use the same slide names (What to hand in, ...), so each deck reads only its own videos."""
    import re, tempfile
    text = open(SCRIPT, encoding='utf-8').read()
    head = text.split('## Video C1.1')[0]
    part = re.search(rf'(## Video C{n}\.1.*?)(?=## Video C{3 - n}\.1|## Recording notes)', text, re.S).group(1)
    tmp = tempfile.NamedTemporaryFile('w', suffix='.md', delete=False, encoding='utf-8')
    tmp.write(head + part + '\n## Recording notes\n'); tmp.close()
    out = base.parse_script(tmp.name); os.remove(tmp.name)
    return out
notes, MOR, emu = base.notes, base.MOR, base.emu

VIDEOS = {1: ['Your ontology', 'What to hand in'], 2: ['Your project, end to end', 'What to hand in']}
TITLES = {1: 'Capstone 1: Your Ontology', 2: 'Capstone 2: Your Project Specification'}


class Capstone(base.M05):
    def __init__(self, n):
        super().__init__()
        self.n = n
        self.done_full = set()

    def crumb_v(self, s, v):
        self.crumb(s, f'Capstone {self.n} · Video C{self.n}.{v} of 2', part=v, parts=2)

    def divider(self, v, minutes):
        s = self.slide('04 Section divider')
        self.fill(s, 10, f'C{self.n}.{v}'); s.shapes.title.text = VIDEOS[self.n][v - 1]
        self.fill(s, 11, f'Capstone {self.n} · about {minutes} min')
        self.finish(s, MOR)
        s.notes_slide.notes_text_frame.text = f'Start of video C{self.n}.{v}. Hold for a beat, then start talking.'

    def table(self, v, cue, title, head, rows, widths):
        """A native two-column table: one line per row, readable on a phone (≥ 20 pt)."""
        s = self.titled('18 Title only', v, title)
        x, y = 80, 230
        tbl = s.shapes.add_table(len(rows) + 1, len(head), Emu(emu(x)), Emu(emu(y)),
                                 Emu(emu(sum(widths))), Emu(emu(60 + 100 * len(rows)))).table
        for c, w in enumerate(widths):
            tbl.columns[c].width = Emu(emu(w))
        for r, vals in enumerate([head] + rows):
            tbl.rows[r].height = Emu(emu(56 if r == 0 else 96))
            for c, val in enumerate(vals):
                cell = tbl.cell(r, c); cell.text = val
                for p in cell.text_frame.paragraphs:
                    for run in p.runs:
                        run.font.size = Pt(18 if r == 0 else 20); run.font.bold = (r == 0 or c == 0)
        self.finish(s, MOR); notes(s, cue)
        return s


def deck1(out=os.path.join(HERE, 'capstone-1.pptx')):
    base.SCRIPT_TEXT = script_for(1)
    d = base.DECK = Capstone(1)
    d.intro('C1', TITLES[1], 'Sanjay Somanath · Chalmers ACE')
    d.prs.slides[-1].notes_slide.notes_text_frame.text = 'Intro plays automatically. Then cut to full camera.'

    # C1.1 intro
    d.divider(1, 2)
    d.camera('Capstone 1')
    d.animation(1, 'Same steps, another system', 'Same steps, another system', 'm05-same-steps-elsewhere',
                ['', 'Step one is the process.', 'Step two is the questions the twin should answer.', 'Step three is the concepts…',
                 'Step four, you draw it as a diagram.', 'And step five is the data…'])

    # C1.2 instructions
    d.divider(2, 2)
    s = d.slide('09 Process (4 steps)'); d.crumb_v(s, 2); s.shapes.title.text = 'What to hand in'
    for i, (h, t) in enumerate([('System and process', 'what it achieves, and how you’d measure it'),
                                ('Five questions', 'the competency questions it must answer'),
                                ('ERD + classes', 'each class defined, with its data source'),
                                ('Reuse', 'which published ontologies, and why')]):
        d.fill(s, 21 + i, h); d.fill(s, 31 + i, t)
    d.finish(s, MOR); notes(s, 'What to hand in')
    d.bullets(2, 'How it\'s graded', 'How it’s graded',
              [[('System and process ', True), ('20%', False)], [('Ontology, complete and coherent ', True), ('40%', False)],
               [('ERD quality and notation ', True), ('25%', False)], [('Justification ', True), ('15%', False)]])
    d.bullets(2, 'Common mistakes', 'Common mistakes',
              ['An asset list with no process', 'Tables copied in as classes', 'Vague names, no cardinality',
               'Trying to model everything'])
    d.outro('C2', 'Your Project Specification')
    d.prs.save(out)
    return out, len(d.prs.slides)


def deck2(out=os.path.join(HERE, 'capstone-2.pptx')):
    base.SCRIPT_TEXT = script_for(2)
    d = base.DECK = Capstone(2)
    d.intro('C2', TITLES[2], 'Sanjay Somanath · Chalmers ACE')
    d.prs.slides[-1].notes_slide.notes_text_frame.text = 'Intro plays automatically. Then cut to full camera.'

    # C2.1 intro
    d.divider(1, 2)
    d.camera('Capstone 2')
    d.question(1, 'Six questions', 'Six questions',
               'Why build it? Who is it for? What is it made of? What data? Who does what? In what order?')
    d.table(1, 'Alex\'s specification on one page', 'Alex’s specification on one page', ['', 'The campus twin'],
            [['Why', 'Ventilation failures, Lab 3 too hot, 3× median energy. Fewer failures, safe labs, less energy'],
             ['Who', 'Alex uses, Sam builds, the university owns, labs live with it, Robin asks'],
             ['What', 'A stack: calibrated sensors, gateway, twin graph + ontology, anomaly model, 3D view'],
             ['Data', 'Live, static, event. Per minute for Alex, per building per hour for Robin'],
             ['Roles · Plan', 'Owner, runner, builder. Five phases, each with a gate']],
            [300, 1460])

    # C2.2 instructions
    d.divider(2, 3)
    d.table(2, 'What to hand in', 'What to hand in', ['Section', 'What it needs'],
            [['Why', 'Problem, use case, value, and one thing you could measure'],
             ['Who', 'Who uses it, builds it, owns it and asks things of it'],
             ['What', 'The stack, layer by layer, and why. Any AI: its level of autonomy and who is accountable'],
             ['Data', 'Sources, the scale and update rate each question needs, quality checks'],
             ['Roles · Plan', 'Your roadmap from Module 6: phases, checks and who joins']],
            [300, 1460])
    d.bullets(2, 'How it\'s graded', 'How it’s graded · 20% each',
              ['Problem and value', 'Technology choices, justified', 'Data requirements', 'Team and resources',
               'Feasible, and it hangs together'])
    d.bullets(2, 'Common mistakes', 'Common mistakes',
              ['Starting from a product, not a problem', 'Value with nothing you could measure',
               'One scale of data for every question', 'An AI that acts with nobody accountable',
               'Everything in phase one, no gates, no owner'])
    d.outro('06', 'Expert Perspectives & Implementation')
    d.prs.save(out)
    return out, len(d.prs.slides)


if __name__ == '__main__':
    print(deck1())
    print(deck2())
