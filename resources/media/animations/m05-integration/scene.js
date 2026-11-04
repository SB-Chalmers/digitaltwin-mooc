// M05 · Point-to-point vs ontology-mediated integration — slides M05_S04–S05, reused for M05_S27.
// The campus's six systems (the ones Sam has to join up) wired pair by pair: 15 adapters. A new analytics vendor arrives: 6 more.
// With one shared ontology each system maps once, and the vendor costs one mapping. Then the curve.
// Clips: 1 Alex's six systems; 2 point to point; 3 a new vendor; 4 one shared ontology; 5 n² against n.

const root = $('root');
const CX = 590, CY = 360, RX = 380, RY = 250;

// ---------------------------------------------------------------- systems around a ring
const NAMES = ['BMS', 'Room booking', 'Campus app', 'Maintenance', 'BIM', 'Energy meters', 'New analytics'];
const pos = i => { const a = (-90 + i * 360 / 7) * Math.PI / 180; return [CX + RX * Math.cos(a), CY + RY * Math.sin(a)]; };
const NW = 236, NH = 66, VENDOR = 6;
const linesG = svg('g', { 'stroke-linecap': 'round' }, root);
const mapG = svg('g', { 'stroke-linecap': 'round' }, root);
const nodes = NAMES.map((n, i) => {
  const [x, y] = pos(i);
  const g = svg('g', {}, root);
  card(g, NW, NH, { x: -NW / 2, y: -NH / 2, ...(i === VENDOR ? { stroke: C.amber, 'stroke-width': 4 } : {}) });
  text(g, 0, 11, n, 'mid t30i', { style: 'font-weight:700' });
  return { g, x, y };
});
const title = svg('g', {}, root);
text(title, 0, 0, 'Six campus systems', 't30i pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- point to point
const pairs = [];
for (let a = 0; a < 7; a++) for (let b = 0; b < a; b++) pairs.push([b, a]);   // the vendor's six come last
pairs.forEach(p => { p.el = svg('line', { 'stroke-width': 4 }, linesG); });

// ---------------------------------------------------------------- the ontology hub
const hub = svg('g', {}, root);
svg('circle', { r: 100, fill: C.purple }, hub);
text(hub, 0, -4, 'shared', 'mid wh', { style: 'font-size:32px;font-weight:700' });
text(hub, 0, 34, 'ontology', 'mid wh', { style: 'font-size:32px;font-weight:700' });
const maps = nodes.map(() => svg('line', { stroke: C.purple, 'stroke-width': 5 }, mapG));

// ---------------------------------------------------------------- counter
const PX = 1200, PY = 40;
const panel = svg('g', {}, root);
card(panel, 500, 250);
const numP = text(panel, 36, 120, '0', '', { style: 'font-size:104px;font-weight:800' });
const lblP = text(panel, 36, 176, 'custom adapters', 't30i', { style: 'font-weight:700' });
const subP = text(panel, 36, 216, 'every pair needs its own', 't30');
const addP = chip(root, 0, 0, '+6', { size: 34, fill: C.amber, color: C.ink, w: 96 });
const addO = chip(root, 0, 0, '+1', { size: 34, fill: C.purple, color: '#FFFFFF', w: 96 });

// ---------------------------------------------------------------- 5 · the curve
const chart = svg('g', { transform: 'translate(1200 316)' }, root);
const CW = 500, CHh = 290, gx0 = 70, gy0 = 236, gw = 400, gh = 200;
card(chart, CW, CHh);
const XS = n => gx0 + (n - 2) / 18 * gw, YS = v => gy0 - v / 190 * 168;
svg('line', { x1: gx0, y1: gy0, x2: gx0 + gw, y2: gy0, stroke: C.hair, 'stroke-width': 3 }, chart);
[2, 7].forEach(n => text(chart, XS(n), gy0 + 34, String(n), 't24 mid'));
text(chart, XS(20) + 12, gy0 + 34, '20 systems', 't24 end');
const curveA = svg('path', { fill: 'none', stroke: C.amber, 'stroke-width': 6, 'stroke-linecap': 'round' }, chart);
const curveM = svg('path', { fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round' }, chart);
const ptsA = [], ptsM = [];
for (let n = 2; n <= 20; n += 0.5) { ptsA.push([XS(n), YS(n * (n - 1) / 2)]); ptsM.push([XS(n), YS(n)]); }
const lA = text(chart, XS(13), 96, '190 adapters', 't24 end', { style: 'font-weight:800' });
const lM = text(chart, XS(20) - 8, YS(20) - 14, '20 mappings', 't24 end pu', { style: 'font-weight:800' });
const cap = text(chart, gx0, 40, 'if the campus grew to 20 systems', 't24', { style: `fill:${C.ink};font-weight:600` });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Six campus systems', end: 3.0 },
  { name: 'Point to point', end: 8.0 },
  { name: 'A new analytics vendor', end: 11.2 },
  { name: 'One shared ontology', end: 15.4 },
  { name: 'Adapters grow as n², mappings as n', end: 19.2 },
];

function render(t) {
  reveal(title, E.p(t, 0.1, 0.5, E.out), 10, 'translate(40 56)');
  nodes.forEach((n, i) => reveal(n.g, E.p(t, i < VENDOR ? 0.3 + i * 0.3 : 8.4, 0.5, E.out), 14, `translate(${n.x} ${n.y})`));

  // 2/3 · adapters between every pair
  const toOnt = E.p(t, 11.4, 0.8);
  let count = 0;
  pairs.forEach((p, j) => {
    const vend = p[1] === VENDOR;
    const t0 = vend ? 9.0 + (j - 15) * 0.25 : 3.4 + j * 0.28;
    const k = E.p(t, t0, 0.4);
    if (k >= 1) count++;
    const a = nodes[p[0]], b = nodes[p[1]];
    attr(p.el, { x1: a.x, y1: a.y, x2: E.lerp(a.x, b.x, k), y2: E.lerp(a.y, b.y, k), opacity: (k > 0 ? 1 : 0) * (1 - toOnt) });
    p.el.setAttribute('stroke', vend ? C.amber : C.grey[2]);
  });
  pop(addP, E.p(t, 9.0, 0.4, E.back) * (1 - E.p(t, 11.0, 0.3)), 0, 0, `translate(${PX + 420} ${PY + 86})`);

  // 4 · one mapping per system
  pop(hub, E.p(t, 11.8, 0.6, E.back), 0, 0, `translate(${CX} ${CY})`);
  let mcount = 0;
  maps.forEach((m, i) => {
    const t0 = i < VENDOR ? 12.2 + i * 0.2 : 14.0;
    const k = E.p(t, t0, 0.4);
    if (k >= 1) mcount++;
    const n = nodes[i];
    attr(m, { x1: CX, y1: CY, x2: E.lerp(CX, n.x, k), y2: E.lerp(CY, n.y, k), opacity: k > 0 ? 1 : 0, stroke: i === VENDOR ? C.amber : C.purple });
  });
  pop(addO, E.p(t, 14.1, 0.4, E.back) * (1 - E.p(t, 15.6, 0.3)), 0, 0, `translate(${PX + 420} ${PY + 86})`);

  reveal(panel, E.p(t, 3.2, 0.5, E.out), 16, `translate(${PX} ${PY})`);
  const ont = t > 12.0;
  numP.textContent = String(ont ? mcount : count);
  numP.style.fill = ont ? C.purple : C.ink;
  lblP.textContent = ont ? 'mappings' : 'custom adapters';
  subP.textContent = ont ? 'each system maps once' : 'every pair needs its own';

  // 5 · the curve
  chart.setAttribute('opacity', E.p(t, 15.6, 0.5));
  const ck = E.p(t, 16.0, 1.6, E.inOut);
  curveA.setAttribute('d', ck > 0 ? polyPartial(ptsA, ck) : '');
  curveM.setAttribute('d', ck > 0 ? polyPartial(ptsM, ck) : '');
  [lA, lM].forEach(l => l.setAttribute('opacity', E.p(t, 17.6, 0.4)));
}

Stage.scene({ clips, render });
