// M04 · The twin feeds the refit — video 4.5, slide "The twin feeds the refit".
// The design twin, seen from the city: by 2033 the campus twin holds seven winters of measured loads for
// the chemistry building. The design team sizes the new wing's heating and exhaust from the measured
// peaks, not from a rule of thumb. The designed wing goes on Robin's map before it's built, dashed,
// with a forecast instead of a meter reading, so Robin sizes the campus substation once.
// Clips: 1 seven winters of measured loads; 2 the wing on the map before it's built; 3 sized once.

const root = $('root');

// ---------------------------------------------------------------- the campus, zoomed in
const WIN = { x: 524, y: 196, w: 462, h: 362 }, ZS = 1.5, OX = 40, OY = 60;
const clip = svg('clipPath', { id: 'campusWin' }, root);
svg('rect', { x: OX, y: OY, width: WIN.w * ZS, height: WIN.h * ZS, rx: 22 }, clip);
const mapWrap = svg('g', { 'clip-path': 'url(#campusWin)' }, root);
const mapG = svg('g', { transform: `translate(${OX - WIN.x * ZS} ${OY - WIN.y * ZS}) scale(${ZS})` }, mapWrap);
const D = district(mapG);
D.L.meters.setAttribute('opacity', 0);
const M = (x, y) => [OX + (x - WIN.x) * ZS, OY + (y - WIN.y) * ZS];
const chem = D.chem;
const heat = v => v < 1.5 ? lerpColor(C.purpleLt, C.purp[0], (v - 0.8) / 0.7) : lerpColor(C.purp[0], C.purple, Math.min(1, (v - 1.5) / 1.5));
D.campusB.forEach(b => b.el.setAttribute('fill', heat(b.v)));   // the heat map from the last slide

// the new wing: designed, not built. Dashed, hatched, on the chemistry building's east side
const WING = { x: chem.x + chem.w + 3, y: chem.y + 4, w: 26, h: chem.h - 8 };
const wingG = svg('g', {}, mapG);
{
  const pat = svg('pattern', { id: 'hatch', width: 6, height: 6, patternUnits: 'userSpaceOnUse', patternTransform: 'rotate(45)' }, wingG);
  svg('rect', { width: 6, height: 6, fill: '#FFFFFF' }, pat);
  svg('line', { x1: 0, y1: 0, x2: 0, y2: 6, stroke: C.purple, 'stroke-width': 3 }, pat);
  svg('rect', { x: WING.x, y: WING.y, width: WING.w, height: WING.h, rx: 3, fill: 'url(#hatch)', stroke: C.purple, 'stroke-width': 2.4, 'stroke-dasharray': '5 3' }, wingG);
}
const chemRing = svg('g', {}, root);
{ const [x, y] = M(chem.cx, chem.cy); svg('circle', { cx: x, cy: y, r: 70, fill: 'none', stroke: C.purple, 'stroke-width': 5 }, chemRing); }
const wingTag = svg('g', {}, root);
chip(wingTag, 0, 0, 'new wing · designed, not built', { size: 26, fill: C.purple, color: '#FFFFFF' });
const subRing = svg('g', {}, root);
{ const [x, y] = M(D.subst[0], D.subst[1]); svg('circle', { cx: x, cy: y, r: 40, fill: 'none', stroke: C.teal, 'stroke-width': 6 }, subRing); }

// ---------------------------------------------------------------- clip 1: seven winters, measured
const PX = 820;
const loads = svg('g', {}, root);
const CW = 560, CH = 210, Y0 = 120;
text(loads, 0, 0, 'CHEMISTRY · HEAT LOAD, 2026–2033', 't24', { style: 'font-weight:800;letter-spacing:1px' });
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pts = [];
const N = 7 * 52;
for (let w = 0; w <= N; w++) {
  const yr = w / 52, winter = 0.5 + 0.5 * Math.cos(2 * Math.PI * (yr - 0.05));
  pts.push([w / N * CW, Y0 + CH - (0.22 + 0.62 * winter + (rnd() - 0.5) * 0.1) * CH]);
}
const peakY = Math.min(...pts.map(p => p[1])), ruleY = Y0 + 2;
const curve = svg('path', { fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-linejoin': 'round' }, loads);
svg('line', { x1: 0, y1: Y0 + CH, x2: CW, y2: Y0 + CH, stroke: C.hair, 'stroke-width': 2 }, loads);
['2026', '2028', '2030', '2032'].forEach((s, i) => text(loads, i * 2 / 7 * CW, Y0 + CH + 34, s, 't24'));
const peakL = svg('g', {}, loads);
svg('line', { x1: 0, y1: peakY, x2: CW, y2: peakY, stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '10 6' }, peakL);
text(peakL, CW, peakY + 34, 'measured peak', 'end t24 halo', { style: `fill:${C.purple};font-weight:800` });
const ruleL = svg('g', {}, loads);
svg('line', { x1: 0, y1: ruleY - 40, x2: CW, y2: ruleY - 40, stroke: C.muted, 'stroke-width': 3, 'stroke-dasharray': '4 8' }, ruleL);
text(ruleL, CW, ruleY - 54, 'rule of thumb', 'end t24', { style: 'font-weight:700' });
const gap = svg('g', {}, loads);
{
  const x = CW - 230;
  svg('line', { x1: x, y1: ruleY - 34, x2: x, y2: peakY - 6, stroke: C.ink, 'stroke-width': 3 }, gap);
  svg('path', { d: `M${x - 8} ${ruleY - 26} L${x} ${ruleY - 38} L${x + 8} ${ruleY - 26} M${x - 8} ${peakY - 14} L${x} ${peakY - 2} L${x + 8} ${peakY - 14}`, fill: 'none', stroke: C.ink, 'stroke-width': 3 }, gap);
  text(gap, x - 14, (ruleY - 34 + peakY) / 2 + 8, 'oversized', 'end t24', { style: `fill:${C.ink};font-weight:700` });
}
const team = svg('g', {}, root);
{
  card(team, 560, 150);
  text(team, 28, 50, 'THE DESIGN TEAM · 2033', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.purple}` });
  text(team, 28, 96, 'sizes heating and exhaust for the', 't30i', { style: 'font-weight:600' });
  text(team, 28, 132, 'new wing from measured winters', 't30i', { style: 'font-weight:600' });
}

// ---------------------------------------------------------------- clip 2: on the map before it's built
const fc = svg('g', {}, root);
{
  card(fc, 560, 250);
  text(fc, 28, 52, 'New wing · 2034 design', 't30i', { style: 'font-weight:800' });
  [['Status', 'planned'], ['Source', 'design BIM'], ['Heat demand', 'forecast']].forEach(([a, b], i) => {
    text(fc, 28, 108 + i * 48, a, 't30');
    text(fc, 532, 108 + i * 48, b, 'end t30i', { style: `font-weight:700;fill:${i === 2 ? C.purple : C.ink}` });
  });
}
const pinned = svg('g', {}, root);
chip(pinned, 0, 0, 'pinned and simplified, like Building 7', { size: 26, fill: C.surface, color: C.purple });

// ---------------------------------------------------------------- clip 3: sized once
const robin = svg('g', {}, root);
if (typeof robinSays === 'function') robinSays(robin, ['I can size the substation once,', 'for the campus that’s coming.'], { r: 34, w: 560 });
const tl = svg('g', {}, root);
{
  svg('line', { x1: 14, y1: 60, x2: 540, y2: 60, stroke: C.hair, 'stroke-width': 6, 'stroke-linecap': 'round' }, tl);
  [[14, '2026', 'twin live'], [190, '2033', 'design'], [366, '2035', 'build'], [540, 'then', 'substation']].forEach(([x, y, s], i) => {
    svg('circle', { cx: x, cy: 60, r: 13, fill: i === 3 ? C.teal : i === 0 ? C.hair : C.purple, stroke: '#FFFFFF', 'stroke-width': 4 }, tl);
    text(tl, x, 30, y, 'mid', { style: 'font-size:26px;font-weight:800' });
    text(tl, x, 104, s, 'mid t24', { style: `fill:${C.ink}` });
  });
}
const one = svg('g', {}, root);
text(one, 0, 0, 'Design and planning,', 't30i', { style: 'font-weight:700' });
text(one, 0, 40, 'one twin, before anything is built.', 't30i', { style: `font-weight:700;fill:${C.purple}` });

// ---------------------------------------------------------------- render
const T = [0, 6.0, 11.0];
const clips = [
  { name: 'Seven winters, measured', end: 6.0 },
  { name: 'On the map before it is built', end: 11.0 },
  { name: 'Sized once', end: 16.0 },
];

function render(t) {
  mapWrap.setAttribute('opacity', E.p(t, 0, 0.5));
  pop(chemRing, E.p(t, 0.4, 0.4, E.back) * (1 - E.p(t, T[1] + 0.2, 0.3)), ...M(chem.cx, chem.cy));

  const o1 = 1 - E.p(t, T[1] + 0.1, 0.4);
  reveal(loads, E.p(t, 0.3, 0.5, E.out) * o1, 10, `translate(${PX} 50)`);
  curve.setAttribute('d', polyPartial(pts, E.p(t, 0.8, 2.0, E.lin)));
  peakL.setAttribute('opacity', E.p(t, 3.0, 0.4));
  ruleL.setAttribute('opacity', E.p(t, 3.6, 0.4));
  gap.setAttribute('opacity', E.p(t, 4.1, 0.4));
  reveal(team, E.p(t, 4.4, 0.5, E.out) * o1, 10, `translate(${PX} 430)`);

  const kw = E.p(t, T[1] + 0.4, 0.6, E.back);
  wingG.setAttribute('opacity', E.clamp(kw));
  const wc = M(WING.x + WING.w / 2, WING.y);
  reveal(wingTag, E.p(t, T[1] + 1.0, 0.4, E.out) * (1 - E.p(t, T[2] + 0.1, 0.3)), 8, `translate(${wc[0]} ${wc[1] - 60})`);
  const o2 = 1 - E.p(t, T[2] + 0.1, 0.4);
  reveal(fc, E.p(t, T[1] + 1.4, 0.5, E.out) * o2, 10, `translate(${PX} 70)`);
  reveal(pinned, E.p(t, T[1] + 2.6, 0.5, E.out) * o2, 8, `translate(${PX + 280} 400)`);

  pop(subRing, E.p(t, T[2] + 0.5, 0.4, E.back), ...M(D.subst[0], D.subst[1]));
  reveal(robin, E.p(t, T[2] + 0.4, 0.5, E.out), 10, `translate(${PX} 80)`);
  reveal(tl, E.p(t, T[2] + 1.4, 0.5, E.out), 10, `translate(${PX + 10} 230)`);
  reveal(one, E.p(t, T[2] + 2.8, 0.5, E.out), 10, `translate(${PX} 450)`);
}

Stage.scene({ clips, render });
