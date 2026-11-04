// M05 · What is an ontology? — video 5.2.
// Lab 3 and its neighbour written down three ways: names on their own, then classes, then properties that
// link them, then a rule that runs. "Every bookable room has a working temperature sensor" catches Room
// C3.020, the study space added in the 2019 refit: booked every day, never connected to a sensor.
// Clips: 1 just names; 2 classes; 3 properties; 4 a rule catches the refit.

const root = $('root');

// ---------------------------------------------------------------- classes and instances
const CLS = {
  Building: { col: C.muted, fill: C.surface },
  Room: { col: C.teal, fill: C.tealLt },
  Sensor: { col: C.purple, fill: C.purpleLt },
  Booking: { col: C.ink, fill: '#E8E7EF' },
  Complaint: { col: '#C98A1E', fill: C.amberLt },
};
const N = {
  chem: { x: 150, y: 340, name: 'Chemistry', cls: 'Building' },
  lab3: { x: 430, y: 190, name: 'Lab 3', cls: 'Room' },
  c3020: { x: 430, y: 490, name: 'C3.020', cls: 'Room' },
  t3: { x: 760, y: 80, name: 'T-3', cls: 'Sensor', sub: 'working' },
  b1: { x: 760, y: 220, name: 'Booking 4471', cls: 'Booking' },
  cp: { x: 760, y: 360, name: 'Tue 14:10', cls: 'Complaint' },
  b2: { x: 760, y: 490, name: 'Booking 4502', cls: 'Booking' },
};
const EDGES = [
  ['chem', 'lab3', 'hasSpace'], ['chem', 'c3020', 'hasSpace'],
  ['lab3', 't3', 'hasSensor'], ['b1', 'lab3', 'isFor'], ['cp', 'lab3', 'isAbout'], ['b2', 'c3020', 'isFor'],
];
const edgeG = svg('g', {}, root);
const edges = EDGES.map(([a, b, p]) => {
  const A = N[a], B = N[b];
  const line = svg('line', { x1: A.x, y1: A.y, x2: A.x, y2: A.y, stroke: C.hair, 'stroke-width': 4, 'stroke-linecap': 'round' }, edgeG);
  const lbl = text(edgeG, (A.x + B.x) / 2, (A.y + B.y) / 2 - 16, p, 'mid t24 halo', { style: `font-style:italic;fill:${C.ink}` });
  return { A, B, line, lbl };
});
const NW = 210, NH = 64;
Object.values(N).forEach(n => {
  const k = CLS[n.cls];
  n.g = svg('g', { transform: `translate(${n.x} ${n.y})` }, root);
  n.box = svg('g', {}, n.g);
  svg('rect', { x: -NW / 2, y: -NH / 2, width: NW, height: NH, rx: 16, fill: k.fill, stroke: k.col, 'stroke-width': 3 }, n.box);
  n.tag = text(n.g, 0, -NH / 2 - 10, n.cls.toUpperCase(), 'mid', { style: `font-size:16px;font-weight:800;letter-spacing:1.5px;fill:${k.col}` });
  n.lbl = text(n.g, 0, 10, n.name, 'mid t30i', { style: 'font-weight:700;font-size:27px' });
  if (n.sub) n.subT = text(n.g, 0, NH / 2 + 28, n.sub, 'mid t24', { style: `fill:${C.teal};font-weight:700` });
});

// ---------------------------------------------------------------- the constraint check
const scan = svg('rect', { x: -NW / 2 - 10, y: -NH / 2 - 10, width: NW + 20, height: NH + 20, rx: 22, fill: 'none', stroke: C.purple, 'stroke-width': 4 }, root);
const marks = ['lab3', 'c3020'].map((id, i) => {
  const g = svg('g', {}, root);
  i < 1 ? ICON.check(g, C.teal, 18) : ICON.cross(g, C.amber, 18);
  return { g, n: N[id] };
});
const ghost = svg('g', {}, root);
svg('line', { x1: N.c3020.x + 40, y1: N.c3020.y + NH / 2, x2: 640, y2: 600, stroke: C.amber, 'stroke-width': 4, 'stroke-dasharray': '6 10', 'stroke-linecap': 'round' }, ghost);
text(ghost, 655, 610, 'hasSensor: nothing', 't24', { style: `font-style:italic;font-weight:700;fill:${C.ink}` });
const alert = svg('g', {}, root);
svg('rect', { width: 600, height: 64, rx: 18, fill: C.amber }, alert);
text(alert, 24, 42, 'C3.020 is booked every day, with no sensor', '', { style: `font-size:26px;font-weight:700;fill:${C.ink}` });

// ---------------------------------------------------------------- the three ideas
const PX = 1160, PY = 40;
const panel = svg('g', { transform: `translate(${PX} ${PY})` }, root);
card(panel, 540, 540);
const IDEAS = [
  ['Class', 'a kind of thing', 'Room, Sensor, Booking, Complaint'],
  ['Property', 'how two things relate', 'hasSensor, isFor, isAbout'],
  ['Rule', 'what must always be true', 'every bookable Room hasSensor', 'a working temperature Sensor'],
];
const ideas = IDEAS.map(([h, a, ...b], i) => {
  const g = svg('g', { transform: `translate(0 ${24 + i * 172})` }, panel);
  const hl = svg('rect', { x: 14, y: 0, width: 512, height: 166, rx: 16, fill: C.purpleLt, opacity: 0 }, g);
  const ht = text(g, 36, 50, h, 'pu', { style: 'font-size:36px;font-weight:800' });
  text(g, 36, 88, a, 't30i', { style: 'font-weight:600' });
  b.forEach((s, j) => text(g, 36, 122 + j * 28, s, 't24', { style: 'font-style:italic' }));
  return { g, hl };
});

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Just names', end: 2.8 },
  { name: 'Classes', end: 6.4 },
  { name: 'Properties', end: 10.4 },
  { name: 'A rule catches the refit', end: 16.0 },
];

function render(t) {
  const cls = E.p(t, 3.2, 0.8);
  Object.values(N).forEach((n, i) => {
    reveal(n.g, E.p(t, 0.2 + i * 0.2, 0.5, E.out), 10, `translate(${n.x} ${n.y})`);
    n.box.setAttribute('opacity', cls);
    n.tag.setAttribute('opacity', E.p(t, 3.6, 0.6));
    if (n.subT) n.subT.setAttribute('opacity', E.p(t, 9.2, 0.5));
  });

  edges.forEach((e, i) => {
    const k = E.p(t, 6.8 + i * 0.3, 0.5, E.inOut);
    attr(e.line, { x2: E.lerp(e.A.x, e.B.x, k), y2: E.lerp(e.A.y, e.B.y, k), stroke: k > 0.99 ? C.muted : C.hair });
    e.lbl.setAttribute('opacity', E.p(t, 7.1 + i * 0.3, 0.4));
  });

  // 4 · the rule runs over every fume cupboard
  const order = [N.lab3, N.c3020];
  const st = [11.4, 12.6];
  let on = -1;
  st.forEach((s, i) => { if (t >= s) on = i; });
  if (on >= 0 && t < 15.6) {
    const n = order[on];
    attr(scan, { transform: `translate(${n.x} ${n.y})`, opacity: 1, stroke: on === 1 ? C.amber : C.purple });
  } else scan.setAttribute('opacity', 0);
  marks.forEach((m, i) => pop(m.g, E.p(t, st[i] + 0.5, 0.35, E.back), 0, 0, `translate(${m.n.x - NW / 2 - 4} ${m.n.y - NH / 2 + 4})`));
  ghost.setAttribute('opacity', E.p(t, 13.2, 0.4));
  reveal(alert, E.p(t, 14.0, 0.5, E.out), 10, 'translate(40 640)');

  panel.setAttribute('opacity', E.p(t, 3.4, 0.5));
  const cur = t < 6.6 ? 0 : t < 10.6 ? 1 : 2;
  ideas.forEach((d, i) => {
    d.g.setAttribute('opacity', E.p(t, [3.6, 7.0, 10.8][i], 0.5));
    d.hl.setAttribute('opacity', i === cur ? 1 : 0);
  });
}

Stage.scene({ clips, render });
