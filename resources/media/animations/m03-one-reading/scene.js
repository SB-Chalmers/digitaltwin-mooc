// M03 · One reading's journey — Video 3.3 ("One reading's journey", "The pipeline").
// Follow AHU-2's supply air temperature from the sensor to the twin: wired to a controller, BACnet to the BMS,
// read by Sam's edge gateway (which drops nonsense), JSON over MQTT to the cloud, and into the twin.
// Clips: 1 sensor to BMS; 2 the gateway; 3 the cloud; 4 the twin; 5 the pipeline, on site and in the cloud.
const root = $('root');
const NODES = [
  { x: 150, t: 'Sensor', s: 'AHU-2 supply air' },
  { x: 430, t: 'BMS', s: 'controller + server' },
  { x: 710, t: 'Edge gateway', s: 'Sam’s, on site' },
  { x: 990, t: 'Cloud', s: 'stored with a time' },
  { x: 1270, t: 'Twin', s: 'the model updates' },
];
const NY = 250, NW = 236, NH = 150;
const HOPS = ['wired', 'BACnet', 'JSON over MQTT', 'API'];
const hopG = HOPS.map((h, i) => {
  const g = svg('g', {}, root), x0 = NODES[i].x + NW / 2, x1 = NODES[i + 1].x - NW / 2;
  svg('line', { x1: x0 + 8, y1: NY, x2: x1 - 8, y2: NY, stroke: C.hair, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  chip(g, (x0 + x1) / 2, NY + 116, h, { size: 22, fill: C.surface, color: C.muted });
  return { g, x0, x1 };
});
const nodes = NODES.map((N, i) => {
  const g = svg('g', {}, root);
  const inner = svg('g', { transform: `translate(${N.x} ${NY})` }, g);
  const box = card(inner, NW, NH, { x: -NW / 2, y: -NH / 2 });
  const ic = svg('g', { transform: 'translate(0 -30)' }, inner);
  if (i === 0) { svg('circle', { r: 22, fill: C.tealLt }, ic); svg('circle', { r: 10, fill: C.teal }, ic); }
  if (i === 1) { svg('rect', { x: -26, y: -24, width: 52, height: 48, rx: 6, fill: '#5D5C72' }, ic); [-12, 0, 12].forEach(y => svg('line', { x1: -16, y1: y, x2: 16, y2: y, stroke: '#DDDBEA', 'stroke-width': 4 }, ic)); }
  if (i === 2) { svg('rect', { x: -32, y: -18, width: 64, height: 36, rx: 8, fill: C.teal }, ic); svg('circle', { cx: -16, cy: 0, r: 5, fill: '#FFFFFF' }, ic); svg('line', { x1: 20, y1: -18, x2: 26, y2: -34, stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' }, ic); }
  if (i === 3) svg('path', { d: 'M-40 18 H40 A19 19 0 0 0 35 -20 A26 26 0 0 0 -10 -29 A21 21 0 0 0 -38 -8 A14 14 0 0 0 -40 18 Z', fill: C.purpleLt, stroke: C.purple, 'stroke-width': 4 }, ic);
  if (i === 4) { [[-24, 14], [0, -18], [24, 14]].forEach(([x, y]) => svg('circle', { cx: x, cy: y, r: 10, fill: C.purple }, ic)); svg('path', { d: 'M-24 14 L0 -18 L24 14 Z', fill: 'none', stroke: C.purple, 'stroke-width': 4 }, ic); }
  text(inner, 0, 32, N.t, 'mid', { style: `font-size:30px;font-weight:800;fill:${C.ink}` });
  text(inner, 0, 62, N.s, 'mid t24', { style: 'font-size:22px' });
  return { g, box };
});
// the reading
const pkt = svg('g', {}, root);
const pktBg = svg('rect', { x: -90, y: -30, width: 180, height: 60, rx: 14, fill: C.teal }, pkt);
const pktT = text(pkt, 0, 11, '18.4 °C', 'mid wh', { style: 'font-size:28px;font-weight:800' });
const json = svg('g', {}, root);
svg('rect', { x: 0, y: 0, width: 420, height: 104, rx: 14, fill: C.ink }, json);
text(json, 22, 42, '{ "point": "AHU2_SAT",', '', { style: 'font-size:24px;font-family:monospace;fill:#FFFFFF' });
text(json, 22, 80, '  "value": 18.4, "t": "09:12" }', '', { style: 'font-size:24px;font-family:monospace;fill:#FFFFFF' });
const drop = svg('g', {}, root);
svg('rect', { x: 0, y: 0, width: 230, height: 56, rx: 14, fill: C.surface, stroke: C.amber, 'stroke-width': 3 }, drop);
text(drop, 22, 37, '−40 °C', '', { style: `font-size:26px;font-weight:700;fill:${C.muted};text-decoration:line-through` });
ICON.cross(svg('g', { transform: 'translate(196 28)' }, drop), C.amber, 18);
text(drop, 0, 92, 'dropped: impossible', 't24');
const lab = svg('g', {}, root);
svg('rect', { x: 0, y: 0, width: 236, height: 70, rx: 14, fill: C.purpleLt }, lab);
text(lab, 118, 46, 'Lab 3 · 27 °C', 'mid', { style: `font-size:28px;font-weight:800;fill:${C.purple}` });
// on site / cloud brackets
function brace(x0, x1, label, col) {
  const g = svg('g', {}, root);
  svg('path', { d: `M${x0} 520 V540 H${x1} V520`, fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  text(g, (x0 + x1) / 2, 584, label, 'mid', { style: `font-size:30px;font-weight:800;fill:${col}` });
  return g;
}
const onsite = brace(NODES[0].x - NW / 2, NODES[2].x + NW / 2, 'ON SITE', C.teal);
const cloud = brace(NODES[3].x - NW / 2, NODES[4].x + NW / 2, 'IN THE CLOUD', C.purple);
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Sensor → gateway → cloud → twin: the shape of almost every project.', 't36', { style: `fill:${C.ink}` });

const clips = [{ name: 'Sensor to BMS', end: 4.0 }, { name: 'The gateway', end: 8.6 }, { name: 'The cloud', end: 11.6 }, { name: 'The twin', end: 14.4 }, { name: 'The pipeline', end: 18.0 }];
const HOP_T = [1.8, 4.4, 9.0, 12.0];
function render(t) {
  nodes.forEach((n, i) => reveal(n.g, E.p(t, i === 0 ? 0.2 : HOP_T[i - 1] - 0.4, 0.5, E.out), 16));
  hopG.forEach((h, i) => h.g.setAttribute('opacity', E.p(t, HOP_T[i] - 0.4, 0.4)));
  // packet position
  let x = NODES[0].x, vis = E.p(t, 1.0, 0.4);
  HOP_T.forEach((t0, i) => { const k = E.p(t, t0, 1.4); if (k > 0) x = E.lerp(NODES[i].x, NODES[i + 1].x, k); });
  const kj = E.p(t, 7.0, 0.5);
  attr(pkt, { transform: `translate(${x} ${NY - 120})`, opacity: vis });
  pktBg.setAttribute('fill', kj > 0.5 ? C.purple : C.teal);
  pktT.textContent = kj > 0.5 ? '{ … 18.4 … }' : '18.4 °C';
  reveal(drop, E.p(t, 5.8, 0.5, E.out), 10, `translate(${NODES[2].x - 115} ${NY + 170})`);
  drop.setAttribute('opacity', E.p(t, 5.8, 0.5) * (1 - E.p(t, 14.8, 0.4)));
  reveal(json, E.p(t, 7.2, 0.5, E.out) * (1 - E.p(t, 11.2, 0.4)), 10, `translate(${NODES[2].x - 40} 28)`);
  nodes[2].box.setAttribute('stroke', t > 5.4 && t < 8.6 ? C.teal : C.hair);
  reveal(lab, E.p(t, 13.4, 0.5, E.out), 10, `translate(${NODES[4].x - 118} ${NY + 170})`);
  lab.setAttribute('opacity', E.p(t, 13.4, 0.5) * (1 - E.p(t, 14.8, 0.4)));
  onsite.setAttribute('opacity', E.p(t, 15.0, 0.5)); cloud.setAttribute('opacity', E.p(t, 15.5, 0.5));
  reveal(rule, E.p(t, 16.4, 0.6, E.out), 10, 'translate(40 660)');
}
Stage.scene({ clips, render });
