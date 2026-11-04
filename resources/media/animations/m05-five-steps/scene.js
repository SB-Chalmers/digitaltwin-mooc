// M05 · The five steps — video 5.3, slides "Five steps" and "Step 1 · the process"; reused in the Capstone 1 video.
// The method for designing an ontology as a strip of five cards. Sam fills them in for Lab 3, one step at a time:
// 1 process + measure, 2 competency questions, 3 concepts, 4 ERD, 5 data + check.
// Clips: 1 the five steps, empty; 2–6 one step each.

const root = $('root');
const AMB = '#C98A1E';

const head = svg('g', {}, root);
samAvatar(head, { r: 30 });
text(head, 48, 10, 'Five steps, worked on Lab 3', 't30i', { style: 'font-weight:700' });

const STEPS = ['The process', 'Questions', 'Concepts', 'Draw it', 'Data + check'];
const SUBS = ['and how you measure it', 'it must answer', 'the classes you need', 'an ERD', 'where it comes from'];
const CW = 320, GAP = 22, X0 = 40, Y0 = 108, CH = 480;
const cols = STEPS.map((s, i) => {
  const g = svg('g', {}, root), x = X0 + i * (CW + GAP);
  const box = card(g, CW, CH);
  const badge = svg('circle', { cx: 40, cy: 44, r: 22, fill: C.surface, stroke: C.purple, 'stroke-width': 3 }, g);
  const num = text(g, 40, 53, String(i + 1), 'mid', { style: `font-size:24px;font-weight:800;fill:${C.purple}` });
  text(g, 76, 42, s, 't24', { style: `font-weight:800;fill:${C.ink};font-size:25px` });
  text(g, 76, 68, SUBS[i], 't24', { style: 'font-size:19px' });
  const body = svg('g', {}, g);
  return { g, x, box, badge, num, body };
});
const B = i => cols[i].body;

// 1 · the process and its measure
{
  const g = B(0);
  svg('rect', { x: 20, y: 104, width: CW - 40, height: 120, rx: 14, fill: C.amberLt, stroke: AMB, 'stroke-width': 2 }, g);
  text(g, 36, 144, 'Keep full rooms', 't24', { style: `font-weight:800;fill:${C.ink}` });
  text(g, 36, 174, 'comfortable', 't24', { style: `font-weight:800;fill:${C.ink}` });
  text(g, 36, 206, 'ComfortProcess', 't24', { style: `font-size:19px;font-weight:700;fill:${AMB}` });
  text(g, 20, 268, 'measured as', 't24', { style: 'font-size:19px' });
  text(g, 20, 304, 'hours over 24 °C', 't24', { style: `font-weight:800;fill:${C.ink}` });
  text(g, 20, 334, 'while occupied', 't24', { style: `font-weight:800;fill:${C.ink}` });
  text(g, 20, 400, 'not “model the', 't24', { style: 'font-size:20px;font-style:italic' });
  text(g, 20, 428, 'chemistry building”', 't24', { style: 'font-size:20px;font-style:italic' });
}
// 2 · competency questions
const QS = [['Which rooms ran hot', 'while full this week?'], ['Which complaints', 'match a hot, full hour?'], ['Which bookable rooms', 'have no sensor?']];
const qG = QS.map((q, i) => {
  const g = svg('g', {}, B(1)), y = 104 + i * 118;
  svg('rect', { x: 20, y, width: CW - 40, height: 100, rx: 14, fill: C.surface }, g);
  text(g, 36, y + 40, q[0], 't24', { style: `font-weight:700;fill:${C.ink};font-size:22px` });
  text(g, 36, y + 72, q[1], 't24', { style: `font-weight:700;fill:${C.ink};font-size:22px` });
  return g;
});
// 3 · concepts
const CONC = [['ComfortProcess', AMB, C.amberLt], ['Room', C.teal, C.tealLt], ['Booking', C.ink, '#E8E7EF'], ['Complaint', AMB, C.amberLt], ['Sensor', C.purple, C.purpleLt], ['Observation', C.purple, C.purpleLt]];
const cG = CONC.map(([n, col, fill], i) => {
  const g = svg('g', {}, B(2)), y = 104 + i * 58;
  svg('rect', { x: 20, y, width: CW - 40, height: 46, rx: 12, fill, stroke: col, 'stroke-width': 2 }, g);
  text(g, 36, y + 31, n, 't24', { style: `font-weight:700;fill:${C.ink}` });
  return g;
});
text(B(2), 20, 470, 'each with a one-line definition', 't24', { style: 'font-size:18px;font-style:italic' });
// 4 · the ERD (the three central boxes)
const E4 = svg('g', {}, B(3));
const ent = (y, n, col, fill) => { svg('rect', { x: 70, y, width: 180, height: 54, rx: 10, fill, stroke: col, 'stroke-width': 3 }, E4); text(E4, 160, y + 35, n, 'mid t24', { style: `font-weight:800;fill:${C.ink};font-size:21px` }); };
ent(110, 'ComfortProcess', AMB, C.amberLt); ent(250, 'Room', C.teal, C.tealLt); ent(390, 'Booking', C.ink, '#E8E7EF');
[[164, 250, 'keeps', '1', '1..*'], [304, 390, 'isFor', '1', '0..*']].forEach(([a, b, p, ca, cb]) => {
  svg('line', { x1: 160, y1: a, x2: 160, y2: b, stroke: C.muted, 'stroke-width': 3 }, E4);
  text(E4, 176, (a + b) / 2 + 8, p, 't24', { style: `font-style:italic;fill:${C.ink};font-size:20px` });
  text(E4, 142, a + 24, ca, 't24', { style: `font-size:18px;font-weight:700;text-anchor:end;fill:${C.purple}` });
  text(E4, 142, b - 10, cb, 't24', { style: `font-size:18px;font-weight:700;text-anchor:end;fill:${C.purple}` });
});
// 5 · data and the check
const D5 = svg('g', {}, B(4));
[['Room', 'BIM'], ['Booking', 'bookings'], ['Complaint', 'campus app'], ['Observation', 'BMS']].forEach(([c, s], i) => {
  const y = 112 + i * 52;
  text(D5, 20, y + 20, c, 't24', { style: `font-weight:700;fill:${C.ink};font-size:21px` });
  text(D5, 156, y + 20, '← ' + s, 't24', { style: 'font-size:19px' });
});
const chk = svg('g', {}, B(4));
svg('rect', { x: 20, y: 330, width: CW - 40, height: 130, rx: 14, fill: C.purpleLt }, chk);
text(chk, 36, 362, 'every bookable Room', 't24', { style: `font-size:20px;font-weight:700;fill:${C.ink}` });
text(chk, 36, 388, 'hasSensor a Sensor', 't24', { style: `font-size:20px;font-weight:700;fill:${C.ink}` });
const ok = svg('g', {}, chk); ICON.check(svg('g', { transform: 'translate(48 424)' }, ok), C.teal, 13); text(ok, 68, 431, 'Lab 3', 't24', { style: `font-size:20px;font-weight:700;fill:${C.teal}` });
const bad = svg('g', {}, chk); ICON.cross(svg('g', { transform: 'translate(150 424)' }, bad), C.amber, 13); text(bad, 170, 431, 'C3.020', 't24', { style: `font-size:20px;font-weight:700;fill:${AMB}` });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Five steps', end: 3.0 },
  { name: 'Step 1 · the process', end: 6.6 },
  { name: 'Step 2 · questions', end: 10.0 },
  { name: 'Step 3 · concepts', end: 13.4 },
  { name: 'Step 4 · draw it', end: 16.8 },
  { name: 'Step 5 · data + check', end: 21.0 },
];
const T = [3.2, 6.8, 10.2, 13.6, 17.0];

function render(t) {
  reveal(head, E.p(t, 0.1, 0.5, E.out), 8, 'translate(70 52)');
  cols.forEach((c, i) => {
    reveal(c.g, E.p(t, 0.4 + i * 0.25, 0.5, E.out), 14, `translate(${c.x} ${Y0})`);
    const on = t >= T[i], done = i < 4 ? t >= T[i + 1] : t >= 20.2;
    attr(c.badge, { fill: on ? C.purple : C.surface });
    c.num.style.fill = on ? '#FFFFFF' : C.purple;
    c.box.setAttribute('stroke', on && !done ? C.purple : C.hair);
    c.box.setAttribute('stroke-width', on && !done ? 4 : 2);
    c.body.setAttribute('opacity', E.p(t, T[i], 0.5));
  });
  qG.forEach((g, i) => reveal(g, E.p(t, T[1] + 0.3 + i * 0.6, 0.4, E.out), 6));
  cG.forEach((g, i) => reveal(g, E.p(t, T[2] + 0.3 + i * 0.3, 0.35, E.out), 6));
  reveal(chk, E.p(t, T[4] + 1.6, 0.4, E.out), 6);
  pop(ok, E.p(t, T[4] + 2.2, 0.35, E.back), 0, 0);
  pop(bad, E.p(t, T[4] + 2.7, 0.35, E.back), 0, 0);
}

Stage.scene({ clips, render });
