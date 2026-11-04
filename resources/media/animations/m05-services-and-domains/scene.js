// M05 · Services across domains — slide M05_S24.
// Alex asks a question no single system can answer: what does comfort cost per m² in chemistry vs the
// library? A ComfortService pulls energy, temperature and floor area together and answers. Then the same
// idea reaches outside the campus: Robin's district heating plan, energy prices, the timetable.
// Clips: 1 the question; 2 one service, three sources; 3 the answer; 4 services reach other domains.

const root = $('root');
const HX = 760, HY = 360;

// ---------------------------------------------------------------- the question
const ask = svg('g', {}, root);
alexSays(ask, ['What does comfort cost per m² in chemistry vs the library?'], { r: 34, w: 920 });

// ---------------------------------------------------------------- three campus sources
const SRC = [
  { name: 'Energy meters', unit: 'kWh per building', y: 220 },
  { name: 'Room sensors', unit: '°C, hours in comfort band', y: 360 },
  { name: 'BIM model', unit: 'floor area, m²', y: 500 },
];
const srcs = SRC.map(s => {
  const g = svg('g', {}, root);
  card(g, 400, 104);
  svg('rect', { width: 12, height: 104, rx: 6, fill: C.teal }, g);
  text(g, 34, 46, s.name, 't30i', { style: 'font-weight:800' });
  text(g, 34, 82, s.unit, 't24');
  const line = svg('path', { d: `M440 ${s.y} C${HX - 200} ${s.y} ${HX - 200} ${HY} ${HX - 100} ${HY}`, fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' }, root);
  const len = line.getTotalLength();
  attr(line, { 'stroke-dasharray': len, 'stroke-dashoffset': len });
  return { g, line, len, y: s.y };
});
const pk = packets(root, 3, C.teal, { w: 18, h: 14 });

// ---------------------------------------------------------------- the service
const hub = svg('g', {}, root);
svg('circle', { r: 100, fill: C.purple }, hub);
text(hub, 0, -6, 'Comfort', 'mid wh', { style: 'font-size:30px;font-weight:800' });
text(hub, 0, 28, 'Service', 'mid wh', { style: 'font-size:30px;font-weight:800' });

// ---------------------------------------------------------------- the answer
const ans = svg('g', {}, root);
card(ans, 560, 330);
text(ans, 32, 52, 'COMFORT COST · 2026', 't24', { style: 'font-weight:800;letter-spacing:1px' });
const BARS = [['Chemistry', 46, C.purple], ['Library', 14, C.teal]];
const bars = BARS.map(([n, v, col], i) => {
  const y = 96 + i * 92;
  text(ans, 32, y + 30, n, 't30i', { style: 'font-weight:700' });
  const r = svg('rect', { x: 210, y: y + 2, height: 40, rx: 10, fill: col }, ans);
  const lbl = text(ans, 0, y + 32, `${v} kr/m²`, 't24', { style: `font-weight:800;fill:${C.ink}` });
  return { r, lbl, w: v * 4.4 };
});
text(ans, 32, 296, 'fume cupboards pull air around the clock', 't24', { style: 'font-style:italic' });
const ansLine = svg('line', { x1: HX + 100, y1: HY, x2: HX + 100, y2: HY, stroke: C.purple, 'stroke-width': 5, 'stroke-linecap': 'round' }, root);

// ---------------------------------------------------------------- other domains
const DOM = [
  { tag: 'DISTRICT HEATING · CITY', q: 'heat demand per building, for Robin', y: 130 },
  { tag: 'ENERGY PRICES · GRID', q: 'pre-cool full rooms before the price peak', y: 300 },
  { tag: 'TIMETABLE · UNIVERSITY', q: 'get rooms ready before a full class', y: 470 },
];
const doms = DOM.map(d => {
  const g = svg('g', {}, root);
  card(g, 620, 120);
  svg('rect', { width: 12, height: 120, rx: 6, fill: C.amber }, g);
  text(g, 34, 46, d.tag, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  text(g, 34, 88, d.q, 't30i', { style: 'font-weight:600;font-size:28px' });
  const line = svg('path', { d: `M${HX + 100} ${HY} C${HX + 180} ${HY} ${HX + 180} ${d.y + 60} ${1040} ${d.y + 60}`, fill: 'none', stroke: C.amber, 'stroke-width': 5, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, root);
  return { g, line, y: d.y };
});
const rule = svg('g', {}, root);
text(rule, 0, 0, 'A service answers one question by joining the domains it needs.', 't30i pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'The question', end: 2.6 },
  { name: 'One service, three sources', end: 6.4 },
  { name: 'The answer', end: 9.6 },
  { name: 'Services reach other domains', end: 14.6 },
];

function render(t) {
  reveal(ask, E.p(t, 0.2, 0.5, E.out) * (1 - E.p(t, 2.8, 0.4)), 10, 'translate(80 70)');
  srcs.forEach((s, i) => {
    reveal(s.g, E.p(t, 3.0 + i * 0.3, 0.5, E.out), 12, `translate(40 ${s.y - 52})`);
    s.line.setAttribute('stroke-dashoffset', s.len * (1 - E.p(t, 3.6 + i * 0.3, 0.7, E.inOut)));
  });
  pop(hub, E.p(t, 3.2, 0.5, E.back), 0, 0, `translate(${HX} ${HY})`);
  pk.forEach((p, i) => {
    const k = t > 4.8 && t < 6.6 ? ((t - 4.8) * 0.8 + i / 3) % 1 : -1;
    if (k < 0) return p.setAttribute('opacity', 0);
    const pt = srcs[i].line.getPointAtLength(srcs[i].len * k);
    attr(p, { transform: `translate(${pt.x} ${pt.y})`, opacity: 1 });
  });

  const ak = E.p(t, 6.6, 0.5, E.inOut), out = 1 - E.p(t, 9.8, 0.4);
  attr(ansLine, { x2: E.lerp(HX + 100, 1000, ak), opacity: ak > 0 ? out : 0 });
  reveal(ans, E.p(t, 7.0, 0.5, E.out) * out, 12, 'translate(1000 195)');
  bars.forEach((b, i) => {
    const k = E.p(t, 7.6 + i * 0.4, 0.7, E.out);
    b.r.setAttribute('width', b.w * k);
    attr(b.lbl, { x: 226 + b.w * k, opacity: E.p(t, 8.1 + i * 0.4, 0.3) });
  });

  doms.forEach((d, i) => {
    reveal(d.g, E.p(t, 10.4 + i * 0.6, 0.5, E.out), 12, `translate(1040 ${d.y})`);
    d.line.setAttribute('opacity', E.p(t, 10.2 + i * 0.6, 0.4));
  });
  reveal(rule, E.p(t, 12.6, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
