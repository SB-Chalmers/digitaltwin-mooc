// M06 · Cost per twin — slide M06_S04 (MLO6.2, Steve Brown's lens).
// The chemistry twin is mostly research and development: the ontology, the pipelines, the training. The
// physics building reuses all of it and only adds what is different. Each building after that brings fewer odd
// cases that need their own sub-classes, so the effort per twin falls towards zero (Steve Brown, Dec 2026).
// No invented percentages. That is the strategic case; fixing one building is only the tactical one.
// Clips: 1 twin 1 is R&D; 2 twin 2 reuses it; 3 twins 3 to 20; 4 tactical vs strategic.

const root = $('root');
const X0 = 90, BW = 38, GAP = 11, BASE = 580, SC = 4.2;     // 100 % = 420 px

// effort per building, relative to the first one (a shape, not data: no numbers are shown)
const SEG = [
  { key: 'odd', name: 'its odd cases', col: C.teal },
  { key: 'map', name: 'connecting its data', col: C.grey[2] },
  { key: 'trn', name: 'training the team', col: C.amber },
  { key: 'pip', name: 'data pipelines', col: C.purp[1] },
  { key: 'ont', name: 'the ontology', col: C.purple },
];
const COST = Array.from({ length: 20 }, (_, i) => i === 0
  ? { odd: 0, map: 15, trn: 15, pip: 30, ont: 40 }
  : { odd: 24 * Math.pow(0.72, i - 1), map: 10 * Math.pow(0.8, i - 1), trn: i === 1 ? 3 : 0, pip: 0, ont: 0 });

// ---------------------------------------------------------------- axes
const axes = svg('g', {}, root);
svg('line', { x1: X0 - 20, y1: BASE, x2: X0 + 20 * (BW + GAP), y2: BASE, stroke: C.hair, 'stroke-width': 3 }, axes);
text(axes, X0 - 20, 60, 'EFFORT PER NEW BUILDING', 't24', { style: 'font-weight:800;letter-spacing:1px' });
[1, 2, 5, 10, 20].forEach(n => text(axes, X0 + (n - 1) * (BW + GAP) + BW / 2, BASE + 32, String(n), 'mid t24', { style: 'font-weight:700' }));
const bars = COST.map((c, i) => {
  const g = svg('g', {}, root);
  let y = BASE;
  const segs = SEG.map(s => {
    const h = c[s.key] * SC;
    const r = svg('rect', { x: X0 + i * (BW + GAP), y: y - h, width: BW, height: h, fill: s.col, stroke: '#FFFFFF', 'stroke-width': h ? 2 : 0 }, g);
    y -= h;
    return { r, h, y0: y + h };
  });
  const tot = SEG.reduce((a, s) => a + c[s.key], 0);
  return { g, segs, tot, top: BASE - tot * SC, x: X0 + i * (BW + GAP) + BW / 2 };
});
const lbl1 = svg('g', {}, root); chip(lbl1, bars[0].x + 150, bars[0].top - 34, 'chemistry: all of it new', { size: 24, fill: C.purple, color: '#FFFFFF' });
const lbl2 = svg('g', {}, root); chip(lbl2, bars[1].x + 250, bars[1].top - 34, 'physics: only what’s different', { size: 24, fill: C.surface, color: C.ink });
const lbl3 = svg('g', {}, root); chip(lbl3, bars[19].x - 150, bars[19].top - 70, 'towards zero: few new odd cases', { size: 24, fill: C.surface, color: C.ink });

// ---------------------------------------------------------------- legend, then tactical vs strategic
const leg = svg('g', {}, root);
card(leg, 560, 330);
text(leg, 32, 50, 'WHERE THE EFFORT GOES', 't24', { style: 'font-weight:800;letter-spacing:1px' });
const legRows = SEG.slice().reverse().map((s, i) => {
  const g = svg('g', { transform: `translate(32 ${96 + i * 48})` }, leg);
  svg('rect', { y: -20, width: 26, height: 26, rx: 6, fill: s.col }, g);
  text(g, 44, 2, s.name, 't30i', { style: 'font-size:26px;font-weight:600' });
  const reuse = text(g, 330, 2, ({ ont: 'reused', pip: 'reused', odd: 'fewer each time', map: 'gets quicker' })[s.key] || '', 't24', { style: `font-weight:800;fill:${C.teal}` });
  return reuse;
});
const TS = [
  { h: 'Tactical', s: ['one building, one problem:', 'chemistry ventilation fixed'], col: C.grey[2] },
  { h: 'Strategic', s: ['a platform every building', 'plugs into, at falling cost'], col: C.purple },
];
const ts = TS.map((d, i) => {
  const g = svg('g', {}, root);
  card(g, 520, 150);
  svg('rect', { width: 12, height: 150, rx: 6, fill: d.col }, g);
  text(g, 34, 48, d.h, 't30i', { style: `font-weight:800;fill:${i ? C.purple : C.ink}` });
  d.s.forEach((s, j) => text(g, 34, 90 + j * 36, s, 't24', { style: `fill:${C.ink}` }));
  return { g, y: 100 + i * 180 };
});
const who = svg('g', {}, root);
chip(who, 0, 0, 'Steve Brown · technology & business', { size: 22, fill: C.purpleLt, color: C.purple });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Twin 1 buys the platform. After that, each twin needs less.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Twin 1 is R&D', end: 3.6 },
  { name: 'Twin 2 reuses it', end: 6.8 },
  { name: 'Twins 3 to 20', end: 10.2 },
  { name: 'Tactical vs strategic', end: 14.2 },
];

function grow(b, k) {
  b.segs.forEach(s => attr(s.r, { y: BASE - (BASE - s.y0 + s.h) * k, height: s.h * k }));
}
function render(t) {
  axes.setAttribute('opacity', E.p(t, 0.1, 0.4));
  reveal(who, E.p(t, 0.3, 0.4, E.out), 6, 'translate(1440 52)');
  bars.forEach((b, i) => {
    const t0 = i === 0 ? 0.6 : i === 1 ? 4.0 : 7.2 + (i - 2) * 0.1;
    grow(b, E.p(t, t0, 0.8, E.out));
  });
  pop(lbl1, E.p(t, 1.6, 0.4, E.back), 0, 0);
  pop(lbl2, E.p(t, 5.0, 0.4, E.back), 0, 0);
  pop(lbl3, E.p(t, 9.4, 0.4, E.back), 0, 0);
  reveal(leg, E.p(t, 1.2, 0.5, E.out) * (1 - E.p(t, 10.4, 0.4)), 12, 'translate(1180 100)');
  legRows.forEach(r => r.setAttribute('opacity', E.p(t, 4.6, 0.4)));
  ts.forEach((d, i) => reveal(d.g, E.p(t, 10.8 + i * 0.6, 0.5, E.out), 12, `translate(1180 ${d.y})`));
  reveal(rule, E.p(t, 12.4, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
