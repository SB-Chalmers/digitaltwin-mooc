// M03 · Platforms by the job they do — Video 3.5 (Sam's platform, Jobs 1–4, Back on the stack).
// Sam assembles the pilot on the shared mock platform (no real product): four jobs, one well-known example each,
// then each job lands on its layer of the stack. Module 4 carries on with the map view on the same platform.
// Clips: 1 the platform, sources live; 2 a twin graph; 3 maps; 4 real-time 3D; 5 moving and translating data;
//        6 back on the stack.
const root = $('root');
const win = svg('g', {}, root);
const P = platform(win, {
  title: 'Campus twin · builder · chemistry pilot', view: 'blank',
  steps: ['Graph', 'Map', '3D view', 'Data flows'],
  sources: [['BMS', 'live, via the gateway'], ['BIM', '2019 refit'], ['Maintenance log', 'nightly export'], ['Room booking', 'API']],
});
const V = P.canvas, W = P.cw, H = P.ch;
const views = [0, 1, 2, 3].map(() => svg('g', {}, V));
function example(g, s) { chip(g, W - s.length * 12 - 40, H - 40, s, { size: 24, fill: C.purpleLt, color: C.purple }); }
// ---------------------------------------------------------------- 1 graph
const G = views[0];
const gn = (x, y, s, col = C.purple, w = 140) => { const g = svg('g', { transform: `translate(${x} ${y})` }, G); const r = svg('rect', { x: -w / 2, y: -26, width: w, height: 52, rx: 26, fill: '#FFFFFF', stroke: col, 'stroke-width': 3 }, g); text(g, 0, 9, s, 'mid', { style: `font-size:22px;font-weight:700;fill:${C.ink}` }); return { g, r, x, y }; };
const edges = svg('g', { stroke: C.hair, 'stroke-width': 3 }, G);
const ahu = gn(140, 210, 'AHU-2', C.teal);
const labs = [0, 1, 2, 3, 4, 5].map(i => gn(430 + (i % 3) * 170, 120 + Math.floor(i / 3) * 190, `Lab ${i + 1}`));
labs.forEach(l => svg('line', { x1: ahu.x + 70, y1: ahu.y, x2: l.x - 70, y2: l.y }, edges));
text(G, 250, 160, 'serves', 't24', { style: 'font-size:20px' });
const val = svg('g', {}, G);
chip(val, labs[2].x, labs[2].y - 54, '27 °C', { size: 22, fill: C.amber, color: C.ink });
const qbar = svg('g', { transform: 'translate(24 20)' }, G);
svg('rect', { width: 720, height: 50, rx: 12, fill: C.surface, stroke: C.hair, 'stroke-width': 2 }, qbar);
text(qbar, 20, 33, 'Rooms served by AHU-2 above 24 °C?', '', { style: `font-size:22px;font-weight:600;fill:${C.ink}` });
example(G, 'e.g. Azure Digital Twins');
// ---------------------------------------------------------------- 2 map
const M = views[1];
svg('rect', { width: W, height: H, rx: 16, fill: '#F3F6F4' }, M);
svg('path', { d: `M0 ${H * 0.78} C ${W * 0.3} ${H * 0.68}, ${W * 0.6} ${H * 0.92}, ${W} ${H * 0.8}`, stroke: '#9FCFCB', 'stroke-width': 26, fill: 'none' }, M);
svg('path', { d: `M60 ${H * 0.3} H${W - 60}`, stroke: '#FFFFFF', 'stroke-width': 18 }, M);
svg('path', { d: `M${W * 0.45} 20 V${H * 0.72}`, stroke: '#FFFFFF', 'stroke-width': 18 }, M);
let ms = 4; const mr = () => (ms = (ms * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < 18; i++) { const x = 60 + (i % 6) * 140 + mr() * 30, y = 40 + Math.floor(i / 6) * 120 + (Math.floor(i / 6) ? 60 : 0) + mr() * 20; svg('rect', { x, y, width: 70 + mr() * 30, height: 44 + mr() * 20, rx: 4, fill: i === 8 ? C.purple : '#D9D7E8' }, M); }
svg('path', { d: `M30 ${H * 0.58} H${W - 30}`, stroke: C.amber, 'stroke-width': 6, 'stroke-dasharray': '14 10', fill: 'none' }, M);
text(M, 40, H * 0.58 - 14, 'district heating main', '', { style: `font-size:20px;font-weight:700;fill:${C.ink}` });
example(M, 'e.g. ArcGIS, QGIS · more in Module 4');
// ---------------------------------------------------------------- 3 real-time 3D
const D = views[2];
const bg3 = svg('g', { transform: `translate(${W * 0.42} ${H * 0.52})` }, D);
const cb = chemBuilding(bg3, { S: 58 });
const hot = svg('polygon', { points: '', fill: C.amber, opacity: 0.75 }, bg3);
const [a, b, c, d] = [cb.front(0.55, 0.36), cb.front(0.8, 0.36), cb.front(0.8, 0.62), cb.front(0.55, 0.62)];
hot.setAttribute('points', [a, b, c, d].map(p => p.join(',')).join(' '));
const pin = svg('g', { transform: `translate(${cb.ahuTop[0]} ${cb.ahuTop[1] - 70})` }, bg3);
svg('path', { d: 'M0 46 L-14 22 A26 26 0 1 1 14 22 Z', fill: C.amber }, pin);
text(pin, 0, 10, '!', 'mid', { style: `font-size:30px;font-weight:800;fill:${C.ink}` });
text(D, 24, 44, 'Lab 3 warm · AHU-2 alert', 't30i', { style: 'font-weight:700' });
example(D, 'e.g. Unreal Engine');
// ---------------------------------------------------------------- 4 data flows
const F = views[3];
const FL = [['IFC', 'BIM'], ['BACnet', 'BMS'], ['.xlsx', 'Maintenance']];
FL.forEach(([fmt, src], i) => {
  const y = 50 + i * 120;
  const g = svg('g', { transform: `translate(30 ${y})` }, F);
  svg('rect', { width: 200, height: 80, rx: 14, fill: C.surface }, g);
  text(g, 20, 34, src, '', { style: `font-size:22px;font-weight:700;fill:${C.ink}` });
  text(g, 20, 62, fmt, '', { style: `font-size:20px;font-family:monospace;fill:${C.muted}` });
  svg('path', { d: `M230 ${y + 40} C 300 ${y + 40}, 300 ${230}, 360 ${230}`, stroke: C.teal, 'stroke-width': 4, fill: 'none', 'stroke-dasharray': '2 10', 'stroke-linecap': 'round', class: 'flow' }, F);
});
const fme = svg('g', { transform: 'translate(360 170)' }, F);
svg('rect', { width: 220, height: 120, rx: 18, fill: C.teal }, fme);
text(fme, 110, 54, 'read · reshape', 'mid wh', { style: 'font-size:22px;font-weight:700' });
text(fme, 110, 86, '· write', 'mid wh', { style: 'font-size:22px;font-weight:700' });
svg('path', { d: 'M580 230 H660', stroke: C.teal, 'stroke-width': 4, fill: 'none', 'stroke-dasharray': '2 10', 'stroke-linecap': 'round', class: 'flow' }, F);
const tw = svg('g', { transform: 'translate(660 190)' }, F);
svg('rect', { width: 140, height: 80, rx: 14, fill: C.purpleLt }, tw);
text(tw, 70, 50, 'graph', 'mid', { style: `font-size:24px;font-weight:800;fill:${C.purple}` });
chip(F, 470, 330, 'every night, no one by hand', { size: 20, fill: C.tealLt, color: C.teal });
example(F, 'e.g. FME');
// ---------------------------------------------------------------- 6 back on the stack
const stackG = svg('g', {}, root);
const L = layers(stackG, { x: 80, y: 40, w: 700, h: 96, gap: 14 });
function place(y0, y1, name, col = C.purple, X0 = 800) {
  const g = svg('g', {}, root);
  svg('path', { d: `M${X0} ${y0} H${X0 + 16} V${y1} H${X0}`, fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  chip(g, X0 + 36 + name.length * 7.5 + 22, (y0 + y1) / 2, name, { size: 26, fill: C.purpleLt, color: C.purple });
  return g;
}
const placed = [
  place(L[4].y + 6, L[4].y + L[4].h - 6, 'Real-time 3D'),
  place(L[3].y + 6, L[2].y + L[2].h - 6, 'Twin graph'),
  place(L[4].y + 6, L[2].y + L[2].h - 6, 'Maps (GIS)', C.teal, 1060),
];
const glue = svg('g', {}, root);
svg('rect', { x: 40, y: 40, width: 26, height: 536, rx: 13, fill: C.tealLt, stroke: C.teal, 'stroke-width': 2 }, glue);
const gl = svg('g', { transform: 'translate(58 308) rotate(-90)' }, glue);
text(gl, 0, 0, 'DATA TRANSLATION (FME)', 'mid', { style: `font-size:17px;font-weight:800;letter-spacing:2px;fill:${C.teal}` });
const plus = svg('g', {}, root);
chip(plus, 1110, 600, '+ some code Sam writes', { size: 26, fill: C.amberLt, color: C.ink });
const none = svg('g', {}, root);
text(none, 0, 0, 'No single product covers it all.', 't36', { style: `fill:${C.ink}` });

const clips = [
  { name: 'Sam’s platform', end: 4.0 }, { name: 'A twin graph', end: 9.0 }, { name: 'Maps', end: 13.0 },
  { name: 'Real-time 3D', end: 17.0 }, { name: 'Moving and translating data', end: 21.6 }, { name: 'Back on the stack', end: 27.0 },
];
const VT = [4.4, 9.4, 13.4, 17.4];
function render(t) {
  const ks = E.p(t, 22.0, 0.8);
  reveal(win, E.p(t, 0.1, 0.6, E.out) * (1 - ks), 20);
  [0, 1, 2, 3].forEach(i => P.setSource(i, t > 1.2 + i * 0.5 ? (t > 1.8 + i * 0.5 ? 'live' : 'connecting') : 'off', E.p(t, 0.6 + i * 0.3, 0.4)));
  let step = -1; VT.forEach((v, i) => { if (t >= v) step = i; });
  P.setStep(step, step >= 0 ? E.p(t, VT[step], 0.4) : 0);
  views.forEach((v, i) => v.setAttribute('opacity', E.p(t, VT[i], 0.5) * (i < 3 ? 1 - E.p(t, VT[i + 1], 0.4) : 1)));
  // graph: query, then Lab 3 highlights
  const kq = E.p(t, 6.4, 0.5);
  labs.forEach((l, i) => { l.r.setAttribute('fill', i === 2 && kq > 0.5 ? C.amberLt : '#FFFFFF'); l.r.setAttribute('stroke', i === 2 && kq > 0.5 ? C.amber : C.purple); });
  val.setAttribute('opacity', kq);
  cb.spin(t * 140);
  hot.setAttribute('opacity', 0.75 * E.p(t, 14.6, 0.6));
  pin.setAttribute('opacity', E.p(t, 15.2, 0.5));
  F.querySelectorAll('.flow').forEach(p => p.setAttribute('stroke-dashoffset', -t * 30));
  // the stack
  reveal(stackG, ks, 20);
  placed.forEach((p, i) => reveal(p, E.p(t, 23.0 + i * 0.6, 0.5, E.out), 10));
  glue.setAttribute('opacity', E.p(t, 24.8, 0.5));
  reveal(plus, E.p(t, 25.4, 0.5, E.out), 10);
  reveal(none, E.p(t, 25.8, 0.5, E.out), 10, 'translate(80 660)');
}
Stage.scene({ clips, render });
