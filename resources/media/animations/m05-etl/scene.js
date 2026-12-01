// M05 · Mapping what's already there (ETL) — video 5.6, slide "Mapping what's already there".
// ETL is framed as the fallback: every mapping is upkeep. The last clip shows the goal, data handed over
// in the twin's language at the 2035 refit, so there's nothing to map.
// Follow one occupant complaint from the campus app through the pipeline until it is a Complaint about Room C3.012
// in the twin's graph; then the BMS reading ("Lab 3", 80.8 °F) lands on the same room as a 27.1 °C Observation.
// Room ID C3.012 matches Module 4 and the 5.1 hook (m05-one-room-three-names).
// Clips: 1 five sources; 2 extract one raw reading; 3 transform it to the ontology; 4 load: a mapping to maintain;
// 5 at the source: the refit hands over data already in the twin's language.

const root = $('root');

// ---------------------------------------------------------------- sources
const SRC = [
  ['Campus app', 'as it happens'], ['Chemistry BMS', 'every few seconds'], ['Room booking', 'nightly'],
  ['BIM model', 'each renovation'], ['Maintenance', 'when work is done'],
];
const SW = 330, SH = 96;
const srcs = SRC.map(([n, f], i) => {
  const y = 40 + i * 116, g = svg('g', {}, root);
  const box = card(g, SW, SH);
  text(g, 28, 44, n, 't30i', { style: 'font-weight:700' });
  text(g, 28, 76, f, 't24');
  return { g, box, y, cx: 40 + SW, cy: y + SH / 2 };
});

// ---------------------------------------------------------------- stages
const STAGES = [['Extract', 620], ['Transform', 1000], ['Load', 1450]];
const stageG = svg('g', {}, root);
svg('path', { d: 'M440 70 H1640', stroke: C.hair, 'stroke-width': 4, 'stroke-linecap': 'round' }, stageG);
STAGES.forEach(([n, x], i) => {
  const w = n.length * 34 * 0.6 + 56;
  svg('rect', { x: x - w / 2, y: 40, width: w, height: 60, rx: 30, fill: C.purple }, stageG);
  text(stageG, x, 82, n, 'mid wh', { style: 'font-size:34px;font-weight:700' });
});

// ---------------------------------------------------------------- the record
const RW = 520, RH = 216;
const rec = svg('g', {}, root);
const recBox = card(rec, RW, RH);
const FIELDS = [
  ['place', '"lab by stairs, fl 2"', 'Room C3.012'],
  ['text', '"too hot again!!"', 'Complaint · too hot'],
  ['time', 'Tue 14:10 local', 'Tue 13:10 UTC'],
];
const rows = FIELDS.map(([lab, raw, clean], i) => {
  const y = 30 + i * 62;
  const bg = svg('rect', { x: 14, y: y - 6, width: RW - 28, height: 56, rx: 10, fill: C.purpleLt, opacity: 0 }, rec);
  text(rec, 30, y + 32, lab, 't24');
  const a = text(rec, 120, y + 33, raw, '', { style: 'font-size:25px;font-weight:700;font-family:ui-monospace,Menlo,monospace' });
  const b = text(rec, 120, y + 33, clean, 'pu', { style: 'font-size:28px;font-weight:700' });
  return { bg, a, b };
});
const checks = ['complete', 'consistent', 'on time'].map(s => {
  const g = svg('g', {}, root);
  ICON.check(g, C.teal, 16);
  text(g, 26, 9, s, 't24', { style: 'fill:#1C1B33' });
  return g;
});

// ---------------------------------------------------------------- the twin's graph
const GN = {
  room: [1440, 300, 'Room C3.012', 0], sat: [1440, 470, 'Complaint', 1],
  obs: [1660, 300, '27.1 °C', 2], book: [1300, 170, 'Booking', 2], wo: [1220, 470, 'Work order', 2],
};
const GE = [['sat', 'room', 1], ['obs', 'room', 2], ['book', 'room', 2], ['wo', 'sat', 2]];
const gEdges = svg('g', {}, root);
const gnodes = {};
for (const k in GN) {
  const [x, y, label, p] = GN[k];
  const g = svg('g', {}, root);
  const w = label.length * 26 * 0.6 + 36;
  svg('rect', { x: -w / 2, y: -26, width: w, height: 52, rx: 26, fill: p === 1 ? C.purple : '#FFFFFF', stroke: C.purple, 'stroke-width': 3 }, g);
  text(g, 0, 9, label, 'mid' + (p === 1 ? ' wh' : ''), { style: 'font-size:26px;font-weight:700' });
  gnodes[k] = { g, x, y, p };
}
const gedges = GE.map(([a, b, p]) => ({ a: gnodes[a], b: gnodes[b], p, el: svg('line', { stroke: C.purp[0], 'stroke-width': 4, 'stroke-linecap': 'round' }, gEdges) }));
const ifc = chip(root, 0, 0, 'BMS: "Lab 3" · 80.8 °F', { size: 22, fill: C.surface, color: C.muted });
const reading = chip(root, 0, 0, 'Tue 13:10 UTC', { size: 26, fill: C.tealLt, color: C.teal });
const streams = srcs.slice(1).map(s => packets(root, 2, C.purp[0]));
// what stays on screen: the mapping that every reading goes through
const mapCard = svg('g', {}, root);
card(mapCard, 690, 290);
text(mapCard, 32, 54, 'A mapping to maintain', 't30i', { style: 'font-weight:700' });
const debt = svg('g', {}, mapCard);
chip(debt, 186, 256, 'breaks if the app changes', { size: 20, fill: C.amberLt, color: C.ink });
FIELDS.forEach(([lab, raw, clean], i) => {
  text(mapCard, 32, 112 + i * 50, raw, '', { style: 'font-size:22px;font-weight:600;font-family:ui-monospace,Menlo,monospace' });
  text(mapCard, 350, 112 + i * 50, '→', 't30', { style: 'font-weight:700' });
  text(mapCard, 392, 112 + i * 50, clean, 'pu', { style: 'font-size:26px;font-weight:700' });
});

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Five sources', end: 2.8 },
  { name: 'Extract', end: 5.6 },
  { name: 'Transform', end: 10.0 },
  { name: 'Load: a mapping to maintain', end: 15.4 },
  { name: 'Better: at the source', end: 20.6 },
];

// ---------------------------------------------------------------- 5 · the goal: handed over in the twin's language
const src5 = svg('g', {}, root);
card(src5, 690, 250);
text(src5, 32, 54, 'The 2035 refit: in the twin’s language', 't30i', { style: 'font-weight:700' });
['sensor points arrive tagged with the ontology', 'the IFC model uses bSDD’s shared definitions', 'nothing to map, nothing to maintain'].forEach((l, i) => {
  const g = svg('g', { transform: `translate(40 ${110 + i * 48})` }, src5);
  ICON.check(svg('g', { transform: 'translate(8 -8)' }, g), C.teal, 14);
  text(g, 36, 0, l, 't24', { style: `font-weight:${i === 2 ? 800 : 600};fill:${i === 2 ? C.teal : C.ink};font-size:25px` });
});

function render(t) {
  srcs.forEach((s, i) => reveal(s.g, E.p(t, 0.2 + i * 0.25, 0.5, E.out), 14, `translate(40 ${s.y})`));
  srcs[0].box.setAttribute('stroke', t > 3.0 && t < 10.6 ? C.purple : C.hair);
  srcs[0].box.setAttribute('stroke-width', t > 3.0 && t < 10.6 ? 4 : 2);

  // 2 · extract: the raw reading comes out of the BMS
  const ex = E.p(t, 3.2, 1.2, E.inOut);
  const tr = E.p(t, 6.0, 1.0, E.inOut);
  const ld = E.p(t, 10.4, 1.0, E.inOut);
  let x = E.lerp(40 + SW - RW * 0.5, 660 - RW / 2, ex), y = E.lerp(srcs[0].y, 200, ex);
  x = E.lerp(x, 1000 - RW / 2, tr);
  const s = 1 - 0.75 * ld;
  x = E.lerp(x, gnodes.sat.x - RW * s / 2, ld); y = E.lerp(y, gnodes.sat.y - RH * s / 2, ld);
  rec.setAttribute('transform', `translate(${x} ${y}) scale(${s})`);
  rec.setAttribute('opacity', E.clamp(ex * 3) * (1 - E.p(t, 11.0, 0.4)));

  // 3 · transform: each field is mapped to the ontology
  rows.forEach((r, i) => {
    const k = E.p(t, 7.2 + i * 0.7, 0.5);
    r.a.setAttribute('opacity', 1 - k);
    r.b.setAttribute('opacity', k);
    r.bg.setAttribute('opacity', E.p(t, 7.0 + i * 0.7, 0.3) * (1 - E.p(t, 7.8 + i * 0.7, 0.4)));
  });
  checks.forEach((c, i) => reveal(c, E.p(t, 9.3 + i * 0.2, 0.4, E.out) * (1 - E.p(t, 10.4, 0.3)), 8, `translate(${830 + i * 190} 460)`));

  // 4 · load: it becomes a node in the twin's graph; the other sources follow
  for (const k in gnodes) {
    const n = gnodes[k];
    const t0 = n.p === 0 ? 10.3 : n.p === 1 ? 11.0 : 13.0 + ['obs', 'book', 'wo'].indexOf(k) * 0.4;
    pop(n.g, E.p(t, t0, 0.45, E.back), 0, 0, `translate(${n.x} ${n.y})`);
    n.k = E.p(t, t0, 0.45);
  }
  gedges.forEach(e => {
    const k = Math.min(e.a.k, e.b.k) >= 1 ? E.p(t, e.p === 2 ? 13.6 : e.p === 1 ? 11.3 : 10.6, 0.4) : 0;
    attr(e.el, { x1: e.a.x, y1: e.a.y, x2: E.lerp(e.a.x, e.b.x, k), y2: E.lerp(e.a.y, e.b.y, k), opacity: k > 0 ? 1 : 0 });
  });
  reveal(reading, E.p(t, 11.6, 0.4, E.out), 8, `translate(${gnodes.sat.x} ${gnodes.sat.y + 62})`);
  reveal(ifc, E.p(t, 13.4, 0.4, E.out), 8, `translate(${gnodes.obs.x - 110} ${gnodes.obs.y - 62})`);
  reveal(mapCard, E.p(t, 11.8, 0.5, E.out) * (1 - E.p(t, 15.6, 0.5)), 16, 'translate(440 190)');
  pop(debt, E.p(t, 13.6, 0.4, E.back), 0, 0);
  reveal(src5, E.p(t, 16.2, 0.6, E.out), 16, 'translate(440 190)');
  stageG.setAttribute('opacity', E.p(t, 1.0, 0.5) * (1 - 0.6 * E.p(t, 15.8, 0.5)));
  streams.forEach((ps, i) => {
    const sy = srcs[i + 1].cy;
    const path = [[40 + SW + 10, sy], [560, sy], [1000, 560], [1200, 470]];
    flowPackets(ps, t, 12.0 + i * 0.25, k => cubicAt(path, k), { gap: 0.3, dur: 1.2 });
  });
}

Stage.scene({ clips, render });
