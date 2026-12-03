// M05 · Tables or processes? — video 5.3, slide "Tables or processes?".
// The tempting shortcut: turn the room-booking export's tables into classes. The result mirrors one vendor's
// database, and next year's booking system doesn't fit. The fix: start from the process the twin must support
// (keep full rooms comfortable), then map the tables onto that.
// Clips: 1 tables become classes; 2 the next vendor doesn't fit; 3 start from the task; 4 then map the data.

const root = $('root');

// ---------------------------------------------------------------- the BMS export
const db = svg('g', {}, root);
svg('rect', { x: 40, y: 40, width: 480, height: 520, rx: 24, fill: C.ink }, db);
text(db, 70, 88, 'ROOM BOOKING EXPORT', 'wh', { style: 'font-size:22px;font-weight:700;letter-spacing:2px;opacity:0.7' });
const TABLES = [['tbl_RM', 'RM_CODE · BLDG · CAP · FLR'], ['tbl_RES', 'RES_ID · RM_CODE · START · PAX'], ['tbl_USR', 'USR_ID · DEPT · EMAIL'], ['tbl_INVOICE', 'INV_ID · RES_REF · SEK']];
const TY = i => 120 + i * 108;
const tables = TABLES.map(([n, cols], i) => {
  const g = svg('g', { transform: `translate(64 ${TY(i)})` }, db);
  svg('rect', { width: 432, height: 90, rx: 14, fill: '#2E2C4A' }, g);
  text(g, 22, 40, n, 'wh', { style: 'font-size:28px;font-weight:700;font-family:ui-monospace,Menlo,monospace' });
  text(g, 22, 72, cols, 'wh', { style: 'font-size:20px;opacity:0.65;font-family:ui-monospace,Menlo,monospace' });
  return g;
});

// ---------------------------------------------------------------- 1 · the shortcut: one class per table
const mirror = svg('g', {}, root);
text(mirror, 700, 88, 'Ontology, copied from the tables', 't24', { style: 'font-weight:700' });
const MC = ['Rm', 'Res', 'Usr', 'Invoice'].map((n, i) => {
  const y = TY(i) + 45;
  const ar = svg('line', { x1: 520, y1: y, x2: 520, y2: y, stroke: C.muted, 'stroke-width': 4, 'stroke-linecap': 'round' }, mirror);
  const g = svg('g', { transform: `translate(780 ${y})` }, mirror);
  svg('rect', { x: -90, y: -32, width: 180, height: 64, rx: 16, fill: '#F1F0F7', stroke: C.hair, 'stroke-width': 3 }, g);
  text(g, 0, 10, n, 'mid t30i', { style: 'font-weight:700' });
  return { ar, g, y };
});

// ---------------------------------------------------------------- 2 · the physics BMS, another vendor
const vend = svg('g', { transform: 'translate(1080 120)' }, root);
card(vend, 340, 330);
text(vend, 26, 46, 'NEW BOOKING SYSTEM', 't24', { style: 'font-weight:800;letter-spacing:1px' });
text(vend, 26, 76, 'from next year', 't24');
const VT = ['events', 'spaces', 'attendees'].map((n, i) => {
  const y = 130 + i * 70;
  svg('rect', { x: 26, y: y - 28, width: 200, height: 54, rx: 12, fill: C.surface }, vend);
  text(vend, 46, y + 8, n, 't30i', { style: 'font-weight:700;font-family:ui-monospace,Menlo,monospace' });
  const x = svg('g', { transform: `translate(270 ${y})` }, vend);
  ICON.cross(x, C.amber, 20);
  return x;
});
const noFit = text(root, 1080, 500, 'It fits one vendor’s database,', 't30i', { style: 'font-weight:700' });
const noFit2 = text(root, 1080, 540, 'not the campus.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- 3 · start from the task
const task = svg('g', {}, root);
svg('rect', { width: 1000, height: 84, rx: 20, fill: C.purple }, task);
text(task, 34, 54, 'What must the twin support? Keep full rooms comfortable.', 'wh', { style: 'font-size:30px;font-weight:700' });
const G = svg('g', {}, root);
const GN = {
  lab: { x: 770, y: 260, name: 'ComfortProcess', col: '#C98A1E', fill: C.amberLt, w: 260 },
  fc: { x: 1080, y: 260, name: 'Room', col: C.teal, fill: C.tealLt, w: 170 },
  ef: { x: 1370, y: 260, name: 'Booking', col: C.ink, fill: '#E8E7EF', w: 190 },
};
const gEdges = [['lab', 'fc', 'keeps'], ['ef', 'fc', 'isFor']].map(([a, b, p]) => {
  const g = svg('g', {}, G);
  svg('line', { x1: GN[a].x, y1: GN[a].y, x2: GN[b].x, y2: GN[b].y, stroke: C.muted, 'stroke-width': 4 }, g);
  text(g, (GN[a].x + GN[b].x) / 2, GN[a].y - 44, p, 'mid t24', { style: `font-style:italic;fill:${C.ink}` });
  return g;
});
Object.values(GN).forEach(n => {
  const w = n.w || 160;
  n.g = svg('g', { transform: `translate(${n.x} ${n.y})` }, G);
  svg('rect', { x: -w / 2, y: -32, width: w, height: 64, rx: 16, fill: n.fill, stroke: n.col, 'stroke-width': 3 }, n.g);
  text(n.g, 0, 10, n.name, 'mid t30i', { style: 'font-weight:700' });
});
const attrG = svg('g', { transform: 'translate(1080 352)' }, G);
svg('rect', { x: -170, y: -30, width: 340, height: 60, rx: 14, fill: '#FFFFFF', stroke: C.purple, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, attrG);
text(attrG, 0, 9, 'capacity: 48 people', 'mid t30i pu', { style: 'font-weight:700;font-size:26px' });

// ---------------------------------------------------------------- 4 · then map the data onto it
const maps = svg('g', {}, root);
const MP = [
  { d: `M496 ${TY(0) + 45} C720 ${TY(0) + 45} 760 352 906 352` },
  { d: `M496 ${TY(1) + 45} C700 ${TY(1) + 45} 900 440 1150 440 C1300 440 1370 400 1370 296` },
];
MP.forEach(m => {
  m.p = svg('path', { d: m.d, fill: 'none', stroke: C.purple, 'stroke-width': 4, 'stroke-dasharray': '8 8', 'stroke-linecap': 'round' }, maps);
});
const fit = svg('g', {}, root);
ICON.check(svg('g', { transform: 'translate(0 -10)' }, fit), C.teal, 20);
text(fit, 34, 0, 'Any booking system can now be mapped in', 't30i', { style: 'font-weight:700' });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Model the process first. Then map the tables onto it.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Tables become classes', end: 4.0 },
  { name: 'The next vendor doesn’t fit', end: 7.6 },
  { name: 'Start from the process', end: 11.4 },
  { name: 'Then map the data', end: 15.6 },
];

function render(t) {
  root.setAttribute('opacity', E.p(t, 0, 0.4));   // fade in from the blank poster, so the first clip doesn't pop
  db.setAttribute('opacity', E.p(t, 0.1, 0.5));
  tables.forEach((g, i) => g.setAttribute('opacity', E.p(t, 0.4 + i * 0.2, 0.4)));

  const gone = E.p(t, 7.9, 0.6);
  mirror.setAttribute('opacity', 1 - gone);
  MC.forEach((m, i) => {
    const k = E.p(t, 1.6 + i * 0.4, 0.6, E.inOut);
    attr(m.ar, { x2: E.lerp(520, 690, k) });
    m.g.setAttribute('opacity', E.p(t, 1.9 + i * 0.4, 0.4));
  });

  reveal(vend, E.p(t, 4.3, 0.5, E.out) * (1 - gone), 14, 'translate(1080 120)');
  VT.forEach((x, i) => pop(x, E.p(t, 5.2 + i * 0.3, 0.35, E.back), 0, 0, `translate(270 ${130 + i * 70})`));
  [noFit, noFit2].forEach(n => n.setAttribute('opacity', E.p(t, 6.4, 0.5) * (1 - gone)));

  reveal(task, E.p(t, 8.2, 0.5, E.out), 12, 'translate(640 60)');
  Object.values(GN).forEach((n, i) => n.g.setAttribute('opacity', E.p(t, 9.0 + i * 0.4, 0.4)));
  gEdges.forEach((g, i) => g.setAttribute('opacity', E.p(t, 9.4 + i * 0.4, 0.4)));
  attrG.setAttribute('opacity', E.p(t, 10.4, 0.5));

  MP.forEach((m, i) => { m.p.setAttribute('stroke-dashoffset', -t * 20); m.p.setAttribute('opacity', E.p(t, 11.8 + i * 0.6, 0.5)); });
  reveal(fit, E.p(t, 13.0, 0.5, E.out), 10, 'translate(660 500)');
  reveal(rule, E.p(t, 14.0, 0.5, E.out), 10, 'translate(40 660)');
}

Stage.scene({ clips, render });
