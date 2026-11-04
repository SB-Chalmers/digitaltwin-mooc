// M05 · Growing an ontology in versions — slide M05_S15.
// V1 covers energy. V2 adds faults and V3 adds air quality, each built around V1 without changing it,
// so everything that used V1 keeps working.
// Clips: 1 V1 energy; 2 V2 faults; 3 V3 air quality; 4 the core never changed.

const root = $('root');
const CX = 640, CY = 320;

// ---------------------------------------------------------------- the rings
const RINGS = [
  { rx: 190, ry: 120, fill: C.tealLt, col: C.teal },
  { rx: 380, ry: 210, fill: C.amberLt, col: C.amber },
  { rx: 560, ry: 285, fill: C.purpleLt, col: C.purple },
];
const ringG = svg('g', {}, root);
const rings = RINGS.map(r => svg('ellipse', { cx: CX, cy: CY, rx: r.rx, ry: r.ry, fill: r.fill, stroke: r.col, 'stroke-width': 2, opacity: 0 }, ringG));
[2, 1, 0].forEach(i => ringG.appendChild(rings[i]));       // inner ring on top

// ---------------------------------------------------------------- classes
const N = {
  bld: { x: 640, y: 262, name: 'Building', v: 0 },
  spc: { x: 730, y: 360, name: 'Space', v: 0 },
  mtr: { x: 545, y: 360, name: 'Meter', v: 0 },
  eq: { x: 330, y: 230, name: 'Equipment', v: 1 },
  flt: { x: 310, y: 400, name: 'Fault', v: 1 },
  wo: { x: 560, y: 494, name: 'WorkOrder', v: 1 },
  air: { x: 1085, y: 240, name: 'AirSensor', v: 2 },
  co2: { x: 1062, y: 442, name: 'CO₂Reading', v: 2 },
};
const EDGES = [['bld', 'spc', 0], ['bld', 'mtr', 0], ['eq', 'bld', 1], ['flt', 'eq', 1], ['wo', 'flt', 1], ['air', 'spc', 2], ['co2', 'air', 2]];
const edgeG = svg('g', {}, root);
const edges = EDGES.map(([a, b, v]) => ({ v, el: svg('line', { x1: N[a].x, y1: N[a].y, x2: N[b].x, y2: N[b].y, stroke: RINGS[v].col, 'stroke-width': 4 }, edgeG) }));
Object.values(N).forEach(n => {
  const w = n.name.length * 15 + 40;
  n.g = svg('g', {}, root);
  svg('rect', { x: -w / 2, y: -27, width: w, height: 54, rx: 14, fill: '#FFFFFF', stroke: RINGS[n.v].col, 'stroke-width': 3 }, n.g);
  text(n.g, 0, 9, n.name, 'mid t30i', { style: 'font-weight:700;font-size:26px' });
});
const lock = svg('g', {}, root);
chip(lock, 0, 0, 'V1, untouched since 2026', { size: 24, fill: C.teal, color: '#FFFFFF' });

// ---------------------------------------------------------------- the version list
const VERS = [
  { v: 'V1 · 2026', what: 'Energy', adds: 'Building, Space, Meter' },
  { v: 'V2 · 2027', what: 'Faults', adds: 'Equipment, Fault, WorkOrder' },
  { v: 'V3 · 2028', what: 'Air quality', adds: 'AirSensor, CO₂Reading' },
];
const vers = VERS.map((d, i) => {
  const g = svg('g', {}, root);
  card(g, 460, 150);
  svg('rect', { width: 14, height: 150, rx: 7, fill: RINGS[i].col }, g);
  text(g, 36, 44, d.v, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  text(g, 36, 84, d.what, 't30i', { style: 'font-weight:700' });
  text(g, 36, 120, 'adds ' + d.adds, 't24');
  const ok = svg('g', {}, g);
  if (i) { ICON.check(svg('g', { transform: 'translate(404 40)' }, ok), C.teal, 16); }
  return { g, ok, y: 40 + i * 170 };
});
const okNote = text(root, 1240, 576, '✓ = every V1 query still runs', 't24', { style: 'font-weight:600' });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Start small. Add around the core, never through it.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'V1: energy', end: 3.4 },
  { name: 'V2: faults', end: 7.2 },
  { name: 'V3: air quality', end: 11.0 },
  { name: 'The core never changed', end: 14.4 },
];
const VT = [0.2, 3.6, 7.4];

function render(t) {
  rings.forEach((r, i) => r.setAttribute('opacity', E.p(t, VT[i], 0.6)));
  Object.values(N).forEach((n, i) => reveal(n.g, E.p(t, VT[n.v] + 0.5 + (i % 3) * 0.3, 0.5, E.out), 10, `translate(${n.x} ${n.y})`));
  edges.forEach((e, i) => e.el.setAttribute('opacity', E.p(t, VT[e.v] + 1.2 + (i % 3) * 0.3, 0.4)));
  vers.forEach((d, i) => {
    reveal(d.g, E.p(t, VT[i] + 0.3, 0.5, E.out), 12, `translate(1240 ${d.y})`);
    if (i) d.ok.setAttribute('opacity', E.p(t, VT[i] + 2.4, 0.4));
  });
  okNote.setAttribute('opacity', E.p(t, 6.2, 0.4));
  pop(lock, E.p(t, 11.4, 0.4, E.back), 0, 0, `translate(${CX} ${CY - 132})`);
  reveal(rule, E.p(t, 12.2, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
