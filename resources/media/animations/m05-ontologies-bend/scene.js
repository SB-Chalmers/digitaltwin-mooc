// M05 · Ontologies bend, they don't break — slide M05_S08.
// Three things happen to Alex's graph. Air quality is added without touching what exists (extensible).
// AHU-2 is replaced: the instance changes, its place in the graph doesn't (flexible). The physics building
// reuses the classes and is far quicker to set up (reusable).
// Clips: 1 extend; 2 change; 3 reuse.

const root = $('root');
const PW = 546, PH = 540, PY = 30;
const PX = i => 40 + i * (PW + 21);

function panel(i, title, sub) {
  const outer = svg('g', {}, root);
  const g = svg('g', {}, outer);
  card(g, PW, PH);
  text(g, 30, 58, title, 'pu', { style: 'font-size:36px;font-weight:800' });
  text(g, 30, 94, sub, 't24');
  const pic = svg('g', {}, g);
  const res = svg('g', { transform: 'translate(30 494)' }, g);
  return { outer, g, pic, res, x: PX(i) };
}
function node(parent, x, y, label, o = {}) {
  const w = o.w || 170, h = o.h || 60;
  const g = svg('g', { transform: `translate(${x} ${y})` }, parent);
  svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 16, fill: o.fill || '#FFFFFF', stroke: o.stroke || C.hair, 'stroke-width': o.sw || 3, 'stroke-dasharray': o.dash || 'none' }, g);
  const tx = text(g, 0, o.sub ? -2 : 10, label, 'mid t30i', { style: 'font-weight:700;font-size:26px' });
  const st = o.sub ? text(g, 0, 26, o.sub, 'mid t24') : null;
  return { g, tx, st };
}
function result(p, str) {
  ICON.check(svg('g', { transform: 'translate(16 -9)' }, p.res), C.teal, 18);
  text(p.res, 46, 0, str, 't30i', { style: 'font-weight:700' });
}
const edge = (parent, a, b, o = {}) => svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: o.col || C.muted, 'stroke-width': 4, 'stroke-linecap': 'round' }, parent);

// ---------------------------------------------------------------- 1 · extend: add air quality
const P1 = panel(0, 'Extend', 'add air quality to Lab 5');
const e1 = svg('g', {}, P1.pic);
edge(e1, [273, 190], [130, 320]); edge(e1, [273, 190], [416, 320]);
const newEdge = edge(P1.pic, [273, 190], [273, 400], { col: C.amber });
node(P1.pic, 273, 190, 'Lab 5', { stroke: C.teal, fill: C.tealLt });
node(P1.pic, 130, 320, 'Sensor T-5');
node(P1.pic, 416, 320, 'EF-5');
const co2 = node(P1.pic, 273, 400, 'CO₂ sensor', { stroke: C.amber, sw: 4, w: 200 });
const co2Tag = text(P1.pic, 386, 406, 'new', 't24', { style: `font-weight:800;fill:${C.ink}` });
result(P1, 'every old query still runs');

// ---------------------------------------------------------------- 2 · change: AHU-2 is replaced
const P2 = panel(1, 'Change', 'AHU-2 is replaced in 2027');
const LX = i => 48 + i * 76;
for (let i = 0; i < 6; i++) edge(P2.pic, [273, 214], [LX(i) + 33, 340], { col: C.teal });
const ahuNode = node(P2.pic, 273, 190, 'AHU-2', { w: 250, h: 76, sub: '2008 unit', fill: '#F1F0F7' });
for (let i = 0; i < 6; i++) {
  const g = svg('g', { transform: `translate(${LX(i)} 340)` }, P2.pic);
  svg('rect', { width: 66, height: 56, rx: 10, fill: C.surface, stroke: C.hair, 'stroke-width': 2 }, g);
  text(g, 33, 36, `L${i + 1}`, 'mid', { style: `font-size:22px;font-weight:700;fill:${C.ink}` });
}
text(P2.pic, 273, 440, 'serves Labs 1–6, same as before', 'mid t24', { style: 'font-style:italic' });
result(P2, 'same links, new asset');

// ---------------------------------------------------------------- 3 · reuse: the physics building
const P3 = panel(2, 'Reuse', 'the physics building is next');
const chem = chemBuilding(svg('g', { transform: 'translate(140 200)' }, P3.pic), { S: 22, purple: true });
const phys = chemBuilding(svg('g', { transform: 'translate(410 200)' }, P3.pic), { S: 22 });
text(P3.pic, 140, 296, 'chemistry', 'mid t24', { style: 'font-weight:700' });
text(P3.pic, 410, 296, 'physics', 'mid t24', { style: 'font-weight:700' });
const reuseArrow = svg('g', {}, P3.pic);
svg('path', { d: 'M222 190 C250 160 300 160 328 190', fill: 'none', stroke: C.purple, 'stroke-width': 5, 'stroke-linecap': 'round' }, reuseArrow);
svg('path', { d: 'M314 180 L330 192 L312 198', fill: 'none', stroke: C.purple, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, reuseArrow);
text(reuseArrow, 275, 150, 'same classes', 'mid t24 pu', { style: 'font-weight:700' });
text(P3.pic, 30, 350, 'time to set up its twin', 't24', { style: `font-weight:700;fill:${C.ink}` });
const bars = [['chemistry', 12, C.purple, 392], ['physics', 3, C.teal, 440]].map(([n, wk, col, y]) => {
  const g = svg('g', {}, P3.pic);
  text(g, 30, y + 8, n, 't24');
  const r = svg('rect', { x: 150, y: y - 14, height: 28, rx: 8, fill: col }, g);
  const v = text(g, 0, y + 9, `${wk} weeks`, 't24', { style: `font-weight:700;fill:${C.ink}` });
  return { g, r, v, wk };
});
result(P3, 'the next building is cheaper');

const rule = svg('g', {}, root);
text(rule, 0, 0, 'A good ontology bends with the campus. It doesn’t have to be rebuilt.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Extend: add air quality', end: 4.2 },
  { name: 'Change: AHU-2 is replaced', end: 8.6 },
  { name: 'Reuse: the physics building', end: 14.0 },
];

function render(t) {
  [P1, P2, P3].forEach((p, i) => {
    const T = [0.2, 4.4, 8.8][i];
    reveal(p.outer, E.p(t, T, 0.5, E.out), 16, `translate(${p.x} ${PY})`);
    p.pic.setAttribute('opacity', E.p(t, T + 0.3, 0.5));
    reveal(p.res, E.p(t, T + (i === 2 ? 3.2 : 2.6), 0.5, E.out), 8, 'translate(30 494)');
  });

  // 1 · the new sensor plugs in
  const nk = E.p(t, 1.2, 0.8, E.out);
  co2.g.setAttribute('transform', `translate(273 ${E.lerp(470, 400, nk)})`);
  co2.g.setAttribute('opacity', nk);
  co2Tag.setAttribute('opacity', nk);
  attr(newEdge, { y2: E.lerp(190, 400, E.p(t, 1.8, 0.6)), opacity: E.p(t, 1.8, 0.2) });

  // 2 · the unit is swapped, the links stay
  const sw = E.p(t, 5.6, 0.8, E.inOut);
  ahuNode.st.textContent = sw > 0.5 ? '2027 unit' : '2008 unit';
  ahuNode.g.setAttribute('opacity', 1 - Math.sin(sw * Math.PI) * 0.85);

  // 3 · same classes, a quicker set-up
  reuseArrow.setAttribute('opacity', E.p(t, 9.6, 0.5));
  chem.spin(t * 200); phys.spin(t * 200);
  bars.forEach((b, i) => {
    const k = E.p(t, 10.4 + i * 0.8, 0.8, E.out), w = b.wk * 19 * k;
    attr(b.r, { width: Math.max(0.01, w) });
    attr(b.v, { x: 150 + w + 12, opacity: E.p(t, 10.8 + i * 0.8, 0.4) });
  });
  reveal(rule, E.p(t, 12.6, 0.5, E.out), 10, 'translate(40 652)');
}

Stage.scene({ clips, render });
