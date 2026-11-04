// M05 · Same steps, another system — Capstone 1 video, slide "Same steps, another system".
// The same five-step strip as m05-five-steps, filled in for a city district heating network (Robin's world, from
// Module 4), to show learners the method isn't about buildings. Same layout, so the transfer is visible.
// Clips: 1 the five steps, empty; 2–6 one step each.

const root = $('root');
const AMB = '#C98A1E';

const head = svg('g', {}, root);
robinAvatar(head, { r: 30 });
text(head, 48, 10, 'Same five steps: the city’s district heating', 't30i', { style: 'font-weight:700' });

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
  text(g, 36, 144, 'Keep homes warm,', 't24', { style: `font-weight:800;fill:${C.ink}` });
  text(g, 36, 174, 'lose little heat', 't24', { style: `font-weight:800;fill:${C.ink}` });
  text(g, 36, 206, 'HeatSupplyProcess', 't24', { style: `font-size:19px;font-weight:700;fill:${AMB}` });
  text(g, 20, 268, 'measured as', 't24', { style: 'font-size:19px' });
  text(g, 20, 304, 'heat lost in pipes', 't24', { style: `font-weight:800;fill:${C.ink}` });
  text(g, 20, 334, 'as % of heat sent', 't24', { style: `font-weight:800;fill:${C.ink}` });
  text(g, 20, 400, 'not “model the', 't24', { style: 'font-size:20px;font-style:italic' });
  text(g, 20, 428, 'whole network”', 't24', { style: 'font-size:20px;font-style:italic' });
}
// 2 · competency questions
const QS = [['Which pipe sections', 'lose the most heat?'], ['Which buildings run', 'cold on the coldest day?'], ['Which substations', 'have no meter?']];
const qG = QS.map((q, i) => {
  const g = svg('g', {}, B(1)), y = 104 + i * 118;
  svg('rect', { x: 20, y, width: CW - 40, height: 100, rx: 14, fill: C.surface }, g);
  text(g, 36, y + 40, q[0], 't24', { style: `font-weight:700;fill:${C.ink};font-size:22px` });
  text(g, 36, y + 72, q[1], 't24', { style: `font-weight:700;fill:${C.ink};font-size:22px` });
  return g;
});
// 3 · concepts
const CONC = [['HeatSupplyProcess', AMB, C.amberLt], ['Plant', C.ink, '#E8E7EF'], ['PipeSection', C.ink, '#E8E7EF'], ['Substation', C.teal, C.tealLt], ['Building', C.teal, C.tealLt], ['Meter', C.purple, C.purpleLt]];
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
ent(110, 'PipeSection', C.ink, '#E8E7EF'); ent(250, 'Substation', C.teal, C.tealLt); ent(390, 'Building', C.teal, C.tealLt);
[[164, 250, 'feeds', '1', '0..*'], [304, 390, 'serves', '1', '1..*']].forEach(([a, b, p, ca, cb]) => {
  svg('line', { x1: 160, y1: a, x2: 160, y2: b, stroke: C.muted, 'stroke-width': 3 }, E4);
  text(E4, 176, (a + b) / 2 + 8, p, 't24', { style: `font-style:italic;fill:${C.ink};font-size:20px` });
  text(E4, 142, a + 24, ca, 't24', { style: `font-size:18px;font-weight:700;text-anchor:end;fill:${C.purple}` });
  text(E4, 142, b - 10, cb, 't24', { style: `font-size:18px;font-weight:700;text-anchor:end;fill:${C.purple}` });
});
// 5 · data and the check
const D5 = svg('g', {}, B(4));
[['PipeSection', 'utility GIS'], ['Substation', 'utility GIS'], ['Building', 'city register'], ['Meter', 'heat meters']].forEach(([c, s], i) => {
  const y = 112 + i * 52;
  text(D5, 20, y + 20, c, 't24', { style: `font-weight:700;fill:${C.ink};font-size:21px` });
  text(D5, 166, y + 20, '← ' + s, 't24', { style: 'font-size:19px' });
});
const chk = svg('g', {}, B(4));
svg('rect', { x: 20, y: 330, width: CW - 40, height: 130, rx: 14, fill: C.purpleLt }, chk);
text(chk, 36, 362, 'every Substation', 't24', { style: `font-size:20px;font-weight:700;fill:${C.ink}` });
text(chk, 36, 388, 'hasMeter a Meter', 't24', { style: `font-size:20px;font-weight:700;fill:${C.ink}` });
const ok = svg('g', {}, chk); ICON.check(svg('g', { transform: 'translate(48 424)' }, ok), C.teal, 13); text(ok, 68, 431, '409 pass', 't24', { style: `font-size:20px;font-weight:700;fill:${C.teal}` });
const bad = svg('g', {}, chk); ICON.cross(svg('g', { transform: 'translate(184 424)' }, bad), C.amber, 13); text(bad, 204, 431, '3 missing', 't24', { style: `font-size:20px;font-weight:700;fill:${AMB}` });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Same five steps', end: 3.0 },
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
