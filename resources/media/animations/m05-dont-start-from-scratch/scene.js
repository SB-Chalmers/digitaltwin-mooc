// M05 · Don't start from scratch — slides M05_S07–S07b.
// Sam's graph for Lab 3, and four published ontologies that already cover most of it:
// BOT for spaces, Brick for equipment, SOSA for sensors, RealEstateCore for bookings. What is left over is
// the only part Sam has to model (the comfort process). Then: which ontologies sit at which scale.
// Clips: 1 Alex's graph; 2 BOT and Brick; 3 SOSA and RealEstateCore; 4 what's left is yours; 5 by scale.

const root = $('root');

// ---------------------------------------------------------------- Alex's graph
const N = {
  chem: { x: 640, y: 120, name: 'Chemistry', cls: 'bot:Building' },
  lab5: { x: 640, y: 300, name: 'Lab 3', cls: 'bot:Space' },
  hol: { x: 330, y: 160, name: 'Comfort process', cls: 'campus:ComfortProcess', w: 250 },
  book: { x: 330, y: 470, name: 'Booking 4471', cls: 'rec:Booking', w: 240 },
  ef5: { x: 930, y: 300, name: 'AHU-2', cls: 'brick:AHU' },
  pt: { x: 1150, y: 170, name: 'AHU-2 schedule', cls: 'brick:Point', w: 230 },
  sens: { x: 930, y: 490, name: 'Sensor T-3', cls: 'sosa:Sensor', w: 200 },
  obs: { x: 1150, y: 590, name: '27.1 °C, 14:10', cls: 'sosa:Observation', w: 220 },
};
const EDGES = [['chem', 'lab5'], ['lab5', 'hol'], ['lab5', 'book'], ['lab5', 'ef5'], ['ef5', 'pt'], ['lab5', 'sens'], ['sens', 'obs']];
const graph = svg('g', {}, root);
const hullG = svg('g', {}, graph);
const edgeG = svg('g', {}, graph);
EDGES.forEach(([a, b]) => svg('line', { x1: N[a].x, y1: N[a].y, x2: N[b].x, y2: N[b].y, stroke: C.hair, 'stroke-width': 4 }, edgeG));
const NH = 60;
Object.values(N).forEach(n => {
  n.w = n.w || 170;
  n.g = svg('g', {}, graph);
  svg('rect', { x: -n.w / 2, y: -NH / 2, width: n.w, height: NH, rx: 16, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 3 }, n.g);
  text(n.g, 0, 10, n.name, 'mid t30i', { style: 'font-weight:700;font-size:26px' });
  n.tag = text(n.g, 0, NH / 2 + 24, n.cls, 'mid t24', { style: 'font-style:italic' });
});

// ---------------------------------------------------------------- the published parts
const PARTS = [
  { name: 'BOT', desc: 'buildings, storeys, spaces', nodes: ['chem', 'lab5'], col: C.teal, fill: C.tealLt, t: 3.4 },
  { name: 'Brick', desc: 'equipment and its data points', nodes: ['ef5', 'pt'], col: C.purple, fill: C.purpleLt, t: 5.2 },
  { name: 'SOSA / SSN', desc: 'sensors and observations', nodes: ['sens', 'obs'], col: C.ink, fill: '#E8E7EF', t: 7.4 },
  { name: 'RealEstateCore', desc: 'bookings, leases, portfolios', nodes: ['book'], col: C.amber, fill: C.amberLt, t: 9.2 },
];
function hullOf(ids, pad = 22) {
  const xs = ids.flatMap(i => [N[i].x - N[i].w / 2, N[i].x + N[i].w / 2]), ys = ids.flatMap(i => [N[i].y - NH / 2, N[i].y + NH / 2 + 34]);
  return { x: Math.min(...xs) - pad, y: Math.min(...ys) - pad, w: Math.max(...xs) - Math.min(...xs) + 2 * pad, h: Math.max(...ys) - Math.min(...ys) + 2 * pad };
}
PARTS.forEach((p, i) => {
  const h = hullOf(p.nodes);
  p.hull = svg('rect', { x: h.x, y: h.y, width: h.w, height: h.h, rx: 26, fill: p.fill, stroke: p.col, 'stroke-width': 3 }, hullG);
  p.card = svg('g', {}, root);
  card(p.card, 400, 112);
  svg('rect', { x: 0, y: 0, width: 12, height: 112, rx: 6, fill: p.col }, p.card);
  text(p.card, 32, 46, p.name, 't30i', { style: 'font-weight:800' });
  text(p.card, 32, 84, p.desc, 't24');
  p.y = 40 + i * 128;
});
const own = hullOf(['hol']);
const ownHull = svg('rect', { x: own.x, y: own.y, width: own.w, height: own.h, rx: 26, fill: 'none', stroke: C.purple, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, hullG);
const ownLbl = svg('g', {}, graph);
chip(ownLbl, N.hol.x, own.y - 6, 'yours to model', { size: 24, fill: C.purple, color: '#FFFFFF' });

// ---------------------------------------------------------------- 5 · by scale
const scale = svg('g', {}, root);
const BANDS = [
  ['City', ['CityGML', 'SAREF4City']],
  ['Campus and portfolio', ['RealEstateCore']],
  ['Building', ['BOT', 'Brick', 'SOSA / SSN']],
];
const bands = BANDS.map(([name, chips], i) => {
  const g = svg('g', { transform: `translate(40 ${40 + i * 180})` }, scale);
  svg('rect', { width: 1180, height: 160, rx: 22, fill: C.surface }, g);
  text(g, 36, 92, name, 'pu', { style: 'font-size:36px;font-weight:800' });
  let x = 520;
  chips.forEach(s => { const w = s.length * 30 * 0.56 + 48; chip(g, x + w / 2, 80, s, { size: 30, fill: '#FFFFFF', color: C.ink, w }); x += w + 20; });
  return g;
});
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Snap on what exists. Model only what is yours.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Sam’s graph', end: 3.0 },
  { name: 'BOT and Brick', end: 7.0 },
  { name: 'SOSA and RealEstateCore', end: 10.8 },
  { name: 'What is left is yours', end: 13.8 },
  { name: 'Which ontology, at which scale', end: 18.2 },
];

function render(t) {
  const out = E.p(t, 14.2, 0.6);
  graph.setAttribute('opacity', 1 - out);
  edgeG.setAttribute('opacity', E.p(t, 0.2, 0.6));
  Object.values(N).forEach((n, i) => {
    reveal(n.g, E.p(t, 0.3 + i * 0.15, 0.5, E.out), 10, `translate(${n.x} ${n.y})`);
    const p = PARTS.find(p => p.nodes.includes(Object.keys(N).find(k => N[k] === n)));
    n.tag.setAttribute('opacity', p ? E.p(t, p.t + 0.6, 0.4) : E.p(t, 11.6, 0.4));
  });
  PARTS.forEach(p => {
    reveal(p.card, E.p(t, p.t, 0.5, E.out), 12, `translate(1300 ${p.y})`);
    p.hull.setAttribute('opacity', E.p(t, p.t + 0.4, 0.5));
  });
  ownHull.setAttribute('opacity', E.p(t, 11.4, 0.5));
  pop(ownLbl, E.p(t, 11.8, 0.4, E.back), N.hol.x, own.y - 6);

  bands.forEach((b, i) => reveal(b, E.p(t, 14.8 + i * 0.5, 0.5, E.out), 14, `translate(40 ${40 + i * 180})`));
  reveal(rule, E.p(t, 16.6, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
