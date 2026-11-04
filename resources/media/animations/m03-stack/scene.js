// M03 · A twin is a stack — Video 3.2 ("Five layers", "Same idea, more detail", "Back to the pitches").
// The chemistry building, and the five layers Sam would actually build, rising one by one from the sensors up,
// with the arrow back down to the building. Then Module 1's three parts laid over them, then the three vendors.
// Clips: 1 the building; 2 sense; 3 connect; 4 store; 5 model and analyse; 6 see and act, and back down;
//        7 Module 1's three parts; 8 which layers each vendor covers.
const root = $('root');
// ---------------------------------------------------------------- the building
const bG = svg('g', { transform: 'translate(250 360)' }, root);
const cb = chemBuilding(bG, { S: 52 });
const dots = [cb.front(0.2, 0.3), cb.front(0.55, 0.62), cb.front(0.85, 0.3), cb.side(0.4, 0.55), cb.side(0.75, 0.25), cb.ahuTop]
  .map(([x, y]) => sensorDot(bG, x, y));
const BX = 250, BY = 360;
// ---------------------------------------------------------------- the layers
const L = layers(root, { x: 600, y: 40, w: 600, h: 96, gap: 14 });
const link = svg('path', { d: `M${BX + 175} ${BY + 40} C 500 ${BY + 40}, 520 ${L[1].cy}, 600 ${L[1].cy}`, fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, root);
const senseLink = svg('path', { d: `M${BX + 175} ${BY + 120} C 480 ${BY + 140}, 520 ${L[0].cy}, 600 ${L[0].cy}`, fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, root);
// the way back: from the top layer down to the roof
const backP = [[600, L[4].cy], [470, L[4].cy], [BX + 40, 120], [BX + cb.ahuTop[0], BY + cb.ahuTop[1] - 30]];
const back = svg('path', { d: '', fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round' }, root);
const backHead = svg('path', { d: 'M-14 -12 L0 6 L14 -12', fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, root);
const backLbl = svg('g', {}, root);
text(backLbl, 0, 0, 'setpoints back', 't24', { style: `font-weight:700;fill:${C.purple}` });
// ---------------------------------------------------------------- Module 1's three parts
function bracket(y0, y1, label, col) {
  const g = svg('g', {}, root);
  svg('path', { d: `M1220 ${y0} H1236 V${y1} H1220`, fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  label.forEach((s, i) => text(g, 1256, (y0 + y1) / 2 + 10 - (label.length - 1) * 17 + i * 34, s, '', { style: `font-size:28px;font-weight:700;fill:${col}` }));
  return g;
}
const parts = [
  bracket(L[0].y + 6, L[0].y + L[0].h - 6, ['Physical', 'entity'], C.teal),
  bracket(L[1].y + 6, L[1].y + L[1].h - 6, ['Information', 'mechanism'], C.teal),
  bracket(L[3].y + 6, L[2].y + L[2].h - 6, ['Virtual', 'replica'], C.purple),
  bracket(L[4].y + 6, L[4].y + L[4].h - 6, ['…and the', 'way back'], C.teal),
];
const glue = svg('g', {}, root);
svg('rect', { x: 548, y: 40, width: 26, height: 536, rx: 13, fill: C.amberLt, stroke: C.amber, 'stroke-width': 2, 'stroke-dasharray': '6 8' }, glue);
const gl = svg('g', { transform: 'translate(566 308) rotate(-90)' }, glue);
text(gl, 0, 0, 'MAKING IT ALL WORK TOGETHER', 'mid', { style: `font-size:17px;font-weight:800;letter-spacing:2px;fill:${C.ink}` });
// ---------------------------------------------------------------- the three vendors
function vendor(y0, y1, name) {
  const g = svg('g', {}, root);
  svg('path', { d: `M1220 ${y0} H1236 V${y1} H1220`, fill: 'none', stroke: C.amber, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  chip(g, 1256 + name.length * 8.4 + 22, (y0 + y1) / 2, name, { size: 26, fill: C.amberLt, color: C.ink });
  return g;
}
const vendors = [
  vendor(L[0].y + 6, L[0].y + L[0].h - 6, 'Sensors'),
  vendor(L[2].y + 6, L[1].y + L[1].h - 6, 'Cloud'),
  vendor(L[4].y + 6, L[4].y + L[4].h - 6, '3D viewer'),
];
const gap = svg('g', {}, root);
ICON.question(svg('g', { transform: `translate(1256 ${L[3].cy})` }, gap), 24);
text(gap, 1292, L[3].cy + 10, 'nobody', '', { style: `font-size:28px;font-weight:700;fill:${C.ink}` });
const q = svg('g', {}, root);
text(q, 0, 0, '“Which layers do you cover?”', 't40', { style: `fill:${C.ink}` });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'The building', end: 2.4 }, { name: 'Sense', end: 5.0 }, { name: 'Connect', end: 7.6 },
  { name: 'Store', end: 10.2 }, { name: 'Model and analyse', end: 12.8 }, { name: 'See and act, and back', end: 16.6 },
  { name: 'Module 1’s three parts', end: 20.8 }, { name: 'Which layers each vendor covers', end: 25.0 },
];
const T = [2.6, 5.2, 7.8, 10.4, 13.0];
function render(t) {
  reveal(bG, E.p(t, 0.2, 0.8, E.out), 20, 'translate(250 360)');
  cb.spin(t * 140);
  dots.forEach((d, i) => d.setAttribute('opacity', E.p(t, T[0] + 0.5 + i * 0.12, 0.3)));
  L.forEach((Ly, i) => reveal(Ly.g, E.p(t, T[i], 0.7, E.out), 30));
  senseLink.setAttribute('opacity', E.p(t, T[0] + 0.6, 0.5));
  attr(link, { opacity: E.p(t, T[1] + 0.5, 0.5), 'stroke-dashoffset': -t * 30 });
  attr(senseLink, { 'stroke-dashoffset': -t * 30 });
  // the arrow back down
  const kb = E.p(t, 14.0, 1.4);
  attr(back, { d: cubicPartial(backP, kb) });
  const [hx, hy] = cubicAt(backP, Math.max(0.01, kb)), [px, py] = cubicAt(backP, Math.max(0, kb - 0.02));
  attr(backHead, { transform: `translate(${hx} ${hy}) rotate(${Math.atan2(hy - py, hx - px) * 180 / Math.PI - 90})`, opacity: kb > 0.05 ? 1 : 0 });
  reveal(backLbl, E.p(t, 15.3, 0.5, E.out), 10, 'translate(300 40)');
  // three parts, then vendors
  const kv = E.p(t, 21.0, 0.6);
  parts.forEach((p, i) => p.setAttribute('opacity', E.p(t, 17.0 + i * 0.6, 0.5) * (1 - kv)));
  glue.setAttribute('opacity', E.p(t, 19.6, 0.6) * (1 - kv));
  vendors.forEach((v, i) => reveal(v, E.p(t, 21.4 + i * 0.6, 0.5, E.out), 12));
  gap.setAttribute('opacity', E.p(t, 23.2, 0.5));
  reveal(q, E.p(t, 23.8, 0.6, E.out), 10, 'translate(40 672)');
}
Stage.scene({ clips, render });
