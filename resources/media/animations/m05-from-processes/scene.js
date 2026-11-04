// M05 · Designing an ontology from processes — video 5.3, reused in the recap.
// Four processes from the occupants' side, one at a time. Each brings only the concepts it needs, and the
// diagram grows. The comfort process is a class itself, with its measure. Shared concepts (Room, Booking)
// are reused rather than copied, which is what ties the processes together.
// Clips: 1 keep full rooms comfortable; 2 report a problem; 3 find a room; 4 keep the labs safe;
// 5 nothing that no process needs.

const root = $('root');

// ---------------------------------------------------------------- the four processes
const JOBS = [
  { name: 'Keep full rooms comfortable', col: C.amber, fill: C.amberLt, t: 0.4 },
  { name: 'Report a problem, get it fixed', col: C.purple, fill: C.purpleLt, t: 3.8 },
  { name: 'Find a room that suits you', col: C.teal, fill: C.tealLt, t: 7.2 },
  { name: 'Keep the labs safe', col: C.ink, fill: '#E8E7EF', t: 10.6 },
];
const jobs = JOBS.map((j, i) => {
  const g = svg('g', {}, root);
  const bg = card(g, 470, 110);
  svg('rect', { width: 14, height: 110, rx: 7, fill: j.col }, g);
  text(g, 38, 48, `Process ${i + 1}`, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  text(g, 38, 86, j.name, 't30i', { style: 'font-weight:700;font-size:28px' });
  return { g, bg, y: 40 + i * 128 };
});

// ---------------------------------------------------------------- the diagram
const E_ = {
  cp: { x: 980, y: 110, name: 'ComfortProcess', job: 0, w: 260, sub: 'h over 24 °C occupied' },
  room: { x: 980, y: 300, name: 'Room', job: 0, w: 140 },
  book: { x: 680, y: 300, name: 'Booking', job: 0 },
  ahu: { x: 1320, y: 110, name: 'AirHandler', job: 0, w: 190 },
  cmp: { x: 680, y: 480, name: 'Complaint', job: 1, w: 180 },
  wo: { x: 980, y: 480, name: 'WorkOrder', job: 1, w: 190 },
  sen: { x: 1320, y: 300, name: 'Sensor', job: 2 },
  obs: { x: 1590, y: 300, name: 'Observation', job: 2, w: 200 },
  fc: { x: 1280, y: 480, name: 'FumeCupboard', job: 3, w: 220 },
  ef: { x: 1620, y: 480, name: 'ExhaustFan', job: 3, w: 180 },
};
const R = [
  ['cp', 'room', 'keeps', 0], ['book', 'room', 'isFor', 0], ['ahu', 'room', 'supplies', 0],
  ['cmp', 'room', 'isAbout', 1], ['wo', 'cmp', 'resolves', 1],
  ['room', 'sen', 'hasSensor', 2], ['sen', 'obs', 'makes', 2],
  ['room', 'fc', 'contains', 3], ['fc', 'ef', 'servedBy', 3],
];
const edgeG = svg('g', {}, root);
const rels = R.map(([a, b, p, job]) => {
  const A = E_[a], B = E_[b];
  const g = svg('g', {}, edgeG);
  const line = svg('line', { x1: A.x, y1: A.y, x2: A.x, y2: A.y, stroke: JOBS[job].col, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  const vert = A.x === B.x;
  const lbl = text(g, (A.x + B.x) / 2 + (vert ? 14 : 0), (A.y + B.y) / 2 + (vert ? 8 : -14), p, (vert ? '' : 'mid ') + 't24 halo', { style: `font-style:italic;fill:${C.ink}` });
  return { A, B, line, lbl, job };
});
Object.values(E_).forEach(n => {
  const j = JOBS[n.job], w = n.w || 170;
  n.g = svg('g', {}, root);
  const h = n.sub ? 84 : 60;
  svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 14, fill: j.fill, stroke: j.col, 'stroke-width': 3 }, n.g);
  text(n.g, 0, n.sub ? -4 : 9, n.name, 'mid t30i', { style: 'font-weight:700;font-size:26px' });
  if (n.sub) text(n.g, 0, 28, n.sub, 'mid t24', { style: 'font-size:21px' });
  n.ring = svg('rect', { x: -w / 2 - 8, y: -38, width: w + 16, height: 76, rx: 20, fill: 'none', stroke: C.purple, 'stroke-width': 4, opacity: 0 }, n.g);
});
const reused = svg('g', {}, root);
chip(reused, 0, 0, 'reused, not copied', { size: 24, fill: C.purple, color: '#FFFFFF' });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Ten classes, four processes. Nothing that no process needs.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Keep full rooms comfortable', end: 3.6 },
  { name: 'Report a problem, get it fixed', end: 7.0 },
  { name: 'Find a room that suits you', end: 10.4 },
  { name: 'Keep the labs safe', end: 13.8 },
  { name: 'Nothing that no process needs', end: 17.0 },
];

function render(t) {
  const cur = t < 3.8 ? 0 : t < 7.2 ? 1 : t < 10.6 ? 2 : t < 14.0 ? 3 : -1;
  jobs.forEach((j, i) => {
    reveal(j.g, E.p(t, JOBS[i].t, 0.5, E.out), 12, `translate(40 ${j.y})`);
    attr(j.bg, { stroke: i === cur ? JOBS[i].col : C.hair, 'stroke-width': i === cur ? 4 : 2 });
  });
  Object.values(E_).forEach((n, i) => {
    const t0 = JOBS[n.job].t + 0.6 + (i % 3) * 0.3;
    reveal(n.g, E.p(t, t0, 0.5, E.out), 10, `translate(${n.x} ${n.y})`);
  });
  rels.forEach((r, i) => {
    const k = E.p(t, JOBS[r.job].t + 1.4 + (i % 3) * 0.3, 0.6, E.inOut);
    attr(r.line, { x2: E.lerp(r.A.x, r.B.x, k), y2: E.lerp(r.A.y, r.B.y, k), opacity: k > 0 ? 1 : 0 });
    r.lbl.setAttribute('opacity', E.p(t, JOBS[r.job].t + 1.8 + (i % 3) * 0.3, 0.4));
  });

  // the shared classes light up when a later job links to them
  const pulse = (n, t0) => n.ring.setAttribute('opacity', E.p(t, t0, 0.3) * (1 - E.p(t, t0 + 1.6, 0.4)));
  if (t < 8) pulse(E_.room, 5.0); else if (t < 11.5) pulse(E_.room, 8.4); else pulse(E_.room, 11.8);
  pulse(E_.book, 8.4);
  const rk = (E.p(t, 5.0, 0.3) * (1 - E.p(t, 6.6, 0.3))) || (E.p(t, 8.4, 0.3) * (1 - E.p(t, 10.0, 0.3)));
  const at = t < 7.2 ? E_.room : E_.book;
  reveal(reused, rk, 6, `translate(${at.x} ${at.y - 56})`);

  reveal(rule, E.p(t, 14.4, 0.5, E.out), 10, 'translate(40 660)');
}

Stage.scene({ clips, render });
