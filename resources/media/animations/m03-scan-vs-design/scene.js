// M03 · On the building site — Video 3.4 ("On the building site"), the construction twin from Module 2.
// 2035, the new wing. Each week the contractor scans the ceiling void and the scan is laid over the design BIM.
// What matches turns teal; one supply duct sits 120 mm lower than designed and is caught before the ceiling closes.
// The same comparison says how far along the work really is: planned vs actual.
// Clips: 1 the design and this week's scan; 2 compared: one duct out, and progress against the plan.
const root = $('root');
const sec = svg('g', {}, root);
card(sec, 960, 560, { x: 30, y: 30 });
text(sec, 60, 80, 'NEW WING · LEVEL 2 · CEILING VOID · WEEK 14 OF 2035', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.ink}` });
// the structure (slab above, ceiling line below)
svg('rect', { x: 60, y: 110, width: 900, height: 34, fill: C.grey[1] }, sec);
text(sec, 76, 134, 'slab', '', { style: `font-size:20px;font-weight:700;fill:${C.muted}` });
const ceil = svg('line', { x1: 60, y1: 470, x2: 960, y2: 470, stroke: C.muted, 'stroke-width': 4, 'stroke-dasharray': '16 10' }, sec);
text(sec, 76, 504, 'ceiling, closes next week', '', { style: `font-size:22px;font-weight:700;fill:${C.muted}` });
// design BIM elements, and where they were actually built
const EL = [
  { name: 'Exhaust duct', x: 110, y: 190, w: 300, h: 110, dy: 0 },
  { name: 'Supply duct', x: 500, y: 180, w: 260, h: 90, dy: 50 },     // 120 mm low (drawn 50 px at this scale)
  { name: 'Heating pipe', x: 110, y: 404, w: 600, h: 26, dy: 0 },
  { name: 'Cable tray', x: 790, y: 340, w: 150, h: 20, dy: 0 },
];
const design = EL.map(E => {
  const g = svg('g', {}, sec);
  const r = svg('rect', { x: E.x, y: E.y, width: E.w, height: E.h, rx: 6, fill: 'none', stroke: C.purple, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, g);
  return { g, r };
});
const legend = svg('g', { transform: 'translate(560 516)' }, sec);
svg('rect', { x: 0, y: -14, width: 40, height: 22, rx: 4, fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, legend);
text(legend, 52, 4, 'design BIM', '', { style: `font-size:22px;font-weight:700;fill:${C.purple}` });
svg('circle', { cx: 230, cy: -3, r: 6, fill: C.muted }, legend);
text(legend, 246, 4, 'this week’s scan', '', { style: `font-size:22px;font-weight:700;fill:${C.muted}` });
// scan points on the as-built positions
let sd = 21; const rr = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const ptsG = svg('g', {}, sec);
const pts = [];
EL.forEach((E, k) => {
  const n = Math.round((E.w + E.h) / 4);
  for (let i = 0; i < n; i++) {
    // points on the element's outline, where it was built
    const side = rr(), u = rr();
    let x, y;
    if (side < 0.5) { x = E.x + u * E.w; y = E.y + E.dy + (side < 0.25 ? 0 : E.h); }
    else { x = E.x + (side < 0.75 ? 0 : E.w); y = E.y + E.dy + u * E.h; }
    pts.push({ el: svg('circle', { cx: x + (rr() - 0.5) * 6, cy: y + (rr() - 0.5) * 6, r: 3.2, fill: C.muted }, ptsG), k, x });
  }
});
for (let i = 0; i < 60; i++) { const x = 60 + rr() * 900; pts.push({ el: svg('circle', { cx: x, cy: 144 + rr() * 6, r: 3, fill: C.muted }, ptsG), k: -1, x }); }
const sweep = svg('rect', { x: 0, y: 150, width: 6, height: 316, fill: C.teal, opacity: 0.5 }, sec);
// result marks
const marks = EL.map((E, k) => {
  const g = svg('g', { transform: `translate(${E.x + E.w - 4} ${E.y + E.dy + 4})` }, sec);
  if (k === 1) ICON.cross(g, C.amber, 18); else ICON.check(g, C.teal, 16);
  return g;
});
const off = svg('g', {}, sec);
svg('line', { x1: 780, y1: 180, x2: 780, y2: 230, stroke: C.amber, 'stroke-width': 5 }, off);
svg('path', { d: 'M770 218 L780 232 L790 218', fill: 'none', stroke: C.amber, 'stroke-width': 5, 'stroke-linejoin': 'round' }, off);
text(off, 800, 214, '120 mm', '', { style: `font-size:28px;font-weight:800;fill:${C.ink}` });
text(off, 800, 244, 'lower than', '', { style: `font-size:22px;font-weight:600;fill:${C.ink}` });
text(off, 800, 270, 'designed', '', { style: `font-size:22px;font-weight:600;fill:${C.ink}` });
// side panel: what to do, and planned vs actual
const side = svg('g', { transform: 'translate(1030 30)' }, root);
card(side, 360, 560);
text(side, 28, 50, 'THIS WEEK', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.ink}` });
svg('rect', { x: 24, y: 76, width: 312, height: 128, rx: 16, fill: C.amber }, side);
['Supply duct is low.', 'Fix it before the', 'ceiling closes.'].forEach((s, i) => text(side, 46, 116 + i * 34, s, '', { style: `font-size:26px;font-weight:800;fill:${C.ink}` }));
text(side, 28, 268, 'PLANNED VS ACTUAL', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.ink}` });
const bars = [['Planned', 0.72, C.hair], ['Installed', 0.64, C.teal]].map(([lbl, v, col], i) => {
  const y = 300 + i * 92;
  text(side, 28, y + 8, lbl, '', { style: `font-size:24px;font-weight:700;fill:${C.ink}` });
  svg('rect', { x: 28, y: y + 22, width: 300, height: 30, rx: 8, fill: C.surface }, side);
  const b = svg('rect', { x: 28, y: y + 22, width: 0, height: 30, rx: 8, fill: col }, side);
  const t = text(side, 328, y + 8, Math.round(v * 100) + '%', 'end', { style: `font-size:24px;font-weight:800;fill:${C.ink}` });
  return { b, t, v };
});
text(side, 28, 520, 'one week behind', '', { style: `font-size:24px;font-weight:700;fill:${C.muted}` });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'The construction twin: planned vs actual, every week.', 't36', { style: `fill:${C.ink}` });

const clips = [{ name: 'The design and this week’s scan', end: 6.4 }, { name: 'Compared', end: 12.4 }];
function render(t) {
  reveal(sec, E.p(t, 0.1, 0.5, E.out), 14);
  design.forEach((d, i) => d.g.setAttribute('opacity', E.p(t, 0.6 + i * 0.25, 0.4)));
  legend.setAttribute('opacity', E.p(t, 1.0, 0.4));
  const ks = E.p(t, 2.2, 3.4, E.lin), sx = 60 + ks * 900;
  attr(sweep, { x: sx, opacity: ks > 0 && ks < 1 ? 0.5 : 0 });
  const kc = E.p(t, 6.8, 0.6);
  pts.forEach(p => {
    p.el.setAttribute('opacity', p.x < sx ? 1 : 0);
    p.el.setAttribute('fill', p.k < 0 ? C.muted : kc > 0.5 ? (p.k === 1 ? C.amber : C.teal) : C.muted);
  });
  marks.forEach((m, i) => m.setAttribute('opacity', E.p(t, 7.2 + i * 0.3, 0.3)));
  off.setAttribute('opacity', E.p(t, 8.4, 0.4));
  design[1].r.setAttribute('stroke', kc > 0.5 ? C.amber : C.purple);
  reveal(side, E.p(t, 8.8, 0.5, E.out), 16, 'translate(1030 30)');
  bars.forEach((b, i) => { const k = E.p(t, 9.6 + i * 0.4, 0.8); b.b.setAttribute('width', 300 * b.v * k); b.t.setAttribute('opacity', k); });
  reveal(rule, E.p(t, 11.2, 0.5, E.out), 10, 'translate(40 660)');
}
Stage.scene({ clips, render });
