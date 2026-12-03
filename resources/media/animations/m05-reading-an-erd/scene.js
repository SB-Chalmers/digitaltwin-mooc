// M05 · Reading an ERD — video 5.4 (Capstone 1).
// One small piece of Sam's diagram, ComfortProcess – Room – Booking, built up one part at a time: entities,
// named relations, cardinality, attributes. Then the same diagram with bad names.
// Clips: 1 entities; 2 relations; 3 cardinality; 4 attributes; 5 names matter.

const root = $('root');

// ---------------------------------------------------------------- entities
const W = 320, HH = 64, AR = 42;
const ENT = [
  { x: 80, name: 'ComfortProcess', bad: 'Table1', col: '#C98A1E', fill: C.amberLt, attrs: [['limit', '24 °C'], ['hoursOver', 'h / month'], ['status', 'ok / failing']] },
  { x: 720, name: 'Room', bad: 'Obj_09', col: C.teal, fill: C.tealLt, attrs: [['roomId', 'text'], ['name', 'text'], ['area', 'm²']] },
  { x: 1360, name: 'Booking', bad: 'data', col: C.ink, fill: '#E8E7EF', attrs: [['start', 'time'], ['end', 'time'], ['people', 'number']] },
];
const EY = 170;
ENT.forEach(e => {
  e.g = svg('g', {}, root);
  e.body = svg('rect', { x: 0, y: 0, width: W, height: HH, rx: 16, fill: '#FFFFFF', stroke: e.col, 'stroke-width': 3 }, e.g);
  svg('rect', { x: 0, y: 0, width: W, height: HH, rx: 16, fill: e.fill, stroke: e.col, 'stroke-width': 3 }, e.g);
  e.title = text(e.g, W / 2, 42, e.name, 'mid t30i', { style: 'font-weight:800' });
  e.attrG = svg('g', {}, e.g);
  e.attrs.forEach(([a, ty], i) => {
    text(e.attrG, 24, HH + 34 + i * AR, a, 't30i', { style: 'font-size:26px' });
    text(e.attrG, W - 24, HH + 34 + i * AR, ty, 't24 end');
  });
});

// ---------------------------------------------------------------- relations and cardinality
const RY = EY + HH / 2;
const RELS = [
  { x1: 80 + W, x2: 720, name: 'keeps', bad: 'rel', c1: '1', c2: '1..*' },
  { x1: 720 + W, x2: 1360, name: 'isFor', bad: 'link', c1: '1', c2: '0..*', rev: true },
];
RELS.forEach(r => {
  r.g = svg('g', {}, root);
  r.line = svg('line', { x1: r.x1, y1: RY, x2: r.x1, y2: RY, stroke: C.muted, 'stroke-width': 4, 'stroke-linecap': 'round' }, r.g);
  r.head = svg('path', { d: r.rev ? `M${r.x1 + 16} ${RY - 11} L${r.x1} ${RY} L${r.x1 + 16} ${RY + 11}` : `M${r.x2 - 16} ${RY - 11} L${r.x2} ${RY} L${r.x2 - 16} ${RY + 11}`, fill: 'none', stroke: C.muted, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, r.g);
  r.lbl = text(r.g, (r.x1 + r.x2) / 2, RY - 18, r.name, 'mid t30i', { style: 'font-style:italic;font-weight:600' });
  r.card = svg('g', {}, root);
  chip(r.card, r.x1 + 44, RY + 40, r.c1, { size: 26, fill: C.amberLt, color: C.ink, w: r.c1.length * 16 + 36 });
  chip(r.card, r.x2 - 50, RY + 40, r.c2, { size: 26, fill: C.amberLt, color: C.ink, w: r.c2.length * 16 + 36 });
});

// ---------------------------------------------------------------- what each part means
const CAP = [
  ['Entity', 'a kind of thing the twin knows about'],
  ['Relation', 'read it as a sentence: a booking is for a room'],
  ['Cardinality', 'how many: a room has many bookings, each booking is for one room'],
  ['Attribute', 'what you record about each one, with its unit'],
  ['Names', '“Table1 rel Obj_09 link data” tells Alex nothing'],
];
const caps = CAP.map(([h, s]) => {
  const g = svg('g', {}, root);
  text(g, 0, 0, h, 'pu', { style: 'font-size:40px;font-weight:800' });
  text(g, 0, 48, s, 't30i', { style: 'font-weight:600' });
  return g;
});
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Clear names, so the diagram reads as sentences anyone can check.', 't30i pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Entities', end: 3.0 },
  { name: 'Relations', end: 6.2 },
  { name: 'Cardinality', end: 9.4 },
  { name: 'Attributes', end: 12.6 },
  { name: 'Names matter', end: 17.4 },
];
const CT = [0.2, 3.2, 6.4, 9.6, 12.8];

function render(t) {
  const cur = t < CT[1] ? 0 : t < CT[2] ? 1 : t < CT[3] ? 2 : t < CT[4] ? 3 : 4;
  const bad = t > 13.4 && t < 15.8;
  const ak = E.p(t, 9.8, 0.8, E.inOut);
  ENT.forEach((e, i) => {
    reveal(e.g, E.p(t, 0.3 + i * 0.4, 0.5, E.out), 14, `translate(${e.x} ${EY})`);
    e.body.setAttribute('height', HH + ak * (e.attrs.length * AR + 16));
    e.attrG.setAttribute('opacity', E.p(t, 10.2, 0.5));
    e.title.textContent = bad ? e.bad : e.name;
    e.title.style.fill = bad ? C.muted : C.ink;
  });
  RELS.forEach((r, i) => {
    const k = E.p(t, 3.4 + i * 0.6, 0.6, E.inOut);
    attr(r.line, { x2: E.lerp(r.x1, r.x2 - 4, k), opacity: k > 0 ? 1 : 0 });
    r.head.setAttribute('opacity', k > 0.95 ? 1 : 0);
    r.lbl.setAttribute('opacity', E.p(t, 3.8 + i * 0.6, 0.4));
    r.lbl.textContent = bad ? r.bad : r.name;
    r.card.setAttribute('opacity', E.p(t, 6.6 + i * 0.6, 0.4));
  });

  caps.forEach((g, i) => {
    const k = E.p(t, CT[i] + 0.6, 0.4) * (i < 4 ? 1 - E.p(t, CT[i + 1], 0.3) : 1);   // fade the old caption out, no snap
    reveal(g, i === 4 ? k * (1 - E.p(t, 15.8, 0.3)) : k, 10, 'translate(40 510)');
  });
  reveal(rule, E.p(t, 16.0, 0.5, E.out), 10, 'translate(40 540)');
}

Stage.scene({ clips, render });
