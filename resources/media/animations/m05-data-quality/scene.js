// M05 · Data quality — slide M05_S20.
// Four traps on Alex's dashboard, each looking like a normal number: a dead sensor that reads as an empty
// lab, an impossible temperature, a reading three days old, and a figure nobody can trace. One check
// catches each: completeness, consistency, timeliness, provenance.
// Clips: 1 the dashboard; 2 completeness; 3 consistency; 4 timeliness; 5 provenance.

const root = $('root');

// ---------------------------------------------------------------- Alex's dashboard
const dash = svg('g', {}, root);
svg('rect', { x: 40, y: 40, width: 1010, height: 560, rx: 26, fill: C.surface }, dash);
text(dash, 70, 86, 'ALEX’S DASHBOARD · THURSDAY 10:20', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const TW = 470, TH = 230;
const TILES = [
  { x: 64, y: 110, title: 'LAB 4 · OCCUPANCY', value: '0 people', trap: 'no data since 09:12, not zero', line: 'flat' },
  { x: 556, y: 110, title: 'LAB 3 · TEMPERATURE', value: '500 °C', trap: 'impossible: outside 0–50 °C', line: 'spike' },
  { x: 64, y: 356, title: 'AHU-2 · ENERGY', value: '18.2 kWh', trap: 'this reading is from Monday', line: 'old' },
  { x: 556, y: 356, title: 'CAMPUS · CO₂ SAVED', value: '312 t', trap: 'source: unknown', line: 'none' },
];
const tiles = TILES.map(d => {
  const g = svg('g', { transform: `translate(${d.x} ${d.y})` }, dash);
  const bg = svg('rect', { width: TW, height: TH, rx: 18, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, g);
  text(g, 24, 40, d.title, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  text(g, 24, 112, d.value, '', { style: `font-size:60px;font-weight:800;fill:${C.ink}` });
  // a small trace
  let pts = [];
  for (let i = 0; i <= 20; i++) {
    const x = 24 + i * 21;
    let y = 146 + Math.sin(i * 1.3) * 8;
    if (d.line === 'flat' && i > 9) y = 166;
    if (d.line === 'spike' && i === 18) y = 124;
    pts.push(`${x},${y.toFixed(1)}`);
  }
  if (d.line !== 'none') svg('polyline', { points: d.line === 'old' ? pts.slice(0, 8).join(' ') : pts.join(' '), fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  const flag = svg('g', {}, g);
  svg('rect', { x: 14, y: TH - 50, width: TW - 28, height: 40, rx: 12, fill: C.amber }, flag);
  ICON.cross(svg('g', { transform: `translate(38 ${TH - 30})` }, flag), '#FFFFFF', 13);
  text(flag, 62, TH - 21, d.trap, '', { style: `font-size:24px;font-weight:700;fill:${C.ink}` });
  return { g, bg, flag };
});

// ---------------------------------------------------------------- the four checks
const CHECKS = [
  ['Completeness', 'missing data is not a zero'],
  ['Consistency', 'is the value even possible?'],
  ['Timeliness', 'is it fresh enough to act on?'],
  ['Provenance', 'can you trace where it came from?'],
];
const checks = CHECKS.map(([n, s], i) => {
  const g = svg('g', {}, root);
  const bg = card(g, 600, 120);
  text(g, 90, 50, n, 't30i pu', { style: 'font-weight:800' });
  text(g, 90, 88, s, 't24', { style: `fill:${C.ink}` });
  const ic = svg('g', { transform: 'translate(46 60)' }, g);
  ICON.check(ic, C.teal, 22);
  return { g, bg, ic, y: 40 + i * 140 };
});
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Check before you trust: complete, possible, fresh, traceable.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Alex’s dashboard', end: 2.8 },
  { name: 'Completeness', end: 5.8 },
  { name: 'Consistency', end: 8.8 },
  { name: 'Timeliness', end: 11.8 },
  { name: 'Provenance', end: 15.6 },
];
const CT = [3.0, 6.0, 9.0, 12.0];

function render(t) {
  dash.setAttribute('opacity', E.p(t, 0.1, 0.5));
  tiles.forEach((tl, i) => {
    tl.g.setAttribute('opacity', E.p(t, 0.4 + i * 0.3, 0.4));
    const on = t > CT[i] && t < CT[i] + 3;
    attr(tl.bg, { stroke: on ? C.purple : C.hair, 'stroke-width': on ? 4 : 2 });
    reveal(tl.flag, E.p(t, CT[i] + 1.2, 0.4, E.out), 6);
  });
  checks.forEach((c, i) => {
    reveal(c.g, E.p(t, CT[i] + 0.3, 0.5, E.out), 12, `translate(1100 ${c.y})`);
    pop(c.ic, E.p(t, CT[i] + 1.4, 0.35, E.back), 0, 0, 'translate(46 60)');
  });
  reveal(rule, E.p(t, 14.0, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
