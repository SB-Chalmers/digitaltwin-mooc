// M04 · Vector and raster — video 4.2, slide "Vector and raster".
// The same piece of city, twice. As vector data it is things: buildings are polygons, heat pipes are
// lines, meters are points, each with attributes. As raster data it is a grid of cells, each holding
// one value: how much heat is used there. A twin needs both, lined up.
// Clips: 1 vector: things; 2 raster: a grid; 3 both, lined up.

const root = $('root');
const MS = 1.12, MX = 30, MY = 48;                       // map scale and position
const mapG = svg('g', { transform: `translate(${MX} ${MY}) scale(${MS})` }, root);
const D = district(mapG);
const rasterG = svg("g", {});
D.g.insertBefore(rasterG, D.L.city);
const R = heatGrid(rasterG, D, { cell: 40 });
const M = (x, y) => [MX + x * MS, MY + y * MS];

// ---------------------------------------------------------------- right-hand panel
const PX = 1180;
const vecHead = svg('g', {}, root);
text(vecHead, 0, 0, 'VECTOR · things', 't24', { style: `font-weight:800;letter-spacing:2px;fill:${C.purple}` });
function legendRow(y, draw, name, sub) {
  const g = svg('g', {}, root);
  const ic = svg('g', { transform: 'translate(24 -10)' }, g);
  draw(ic);
  text(g, 70, 0, name, 't30i', { style: 'font-weight:700' });
  text(g, 70, 34, sub, 't24');
  return { g, y };
}
const ROWS = [
  legendRow(120, ic => svg('rect', { x: -22, y: -16, width: 44, height: 32, rx: 4, fill: C.purp[0] }, ic), 'Polygon', 'a building'),
  legendRow(210, ic => svg('path', { d: 'M-24 10 L-4 10 L-4 -12 L24 -12', fill: 'none', stroke: C.teal, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, ic), 'Line', 'a heat pipe'),
  legendRow(300, ic => svg('circle', { r: 10, fill: C.teal, stroke: '#FFFFFF', 'stroke-width': 3 }, ic), 'Point', 'a meter'),
];

const rasHead = svg('g', {}, root);
text(rasHead, 0, 0, 'RASTER · a grid', 't24', { style: `font-weight:800;letter-spacing:2px;fill:${C.purple}` });
const rasBody = svg('g', {}, root);
text(rasBody, 0, 0, 'Each cell holds one value:', 't30i', { style: 'font-weight:700' });
text(rasBody, 0, 40, 'heat used per hectare', 't30');
{
  const ramp = svg('g', { transform: 'translate(0 90)' }, rasBody);
  for (let i = 0; i < 8; i++) {
    const k = i / 7, fill = k < 0.5 ? lerpColor('#FFFFFF', C.purp[0], k * 2) : lerpColor(C.purp[0], C.purple, (k - 0.5) * 2);
    svg('rect', { x: i * 30, y: 0, width: 26, height: 32, rx: 4, fill, stroke: C.hair, 'stroke-width': 1 }, ramp);
  }
  text(ramp, 0, 70, 'low', 't24');
  text(ramp, 236, 70, 'high', 't24 end');
}

// ---------------------------------------------------------------- the attribute card on the chemistry building
const chem = D.chem;
const [cx, cy] = M(chem.x + chem.w, chem.y);
const attrCard = svg('g', {}, root);
{
  const g = svg('g', { transform: 'translate(1180 400)' }, attrCard);
  card(g, 300, 176);
  text(g, 24, 44, 'Building 7', 't30i', { style: 'font-weight:800' });
  text(g, 24, 84, 'Chemistry', 't24', { style: `fill:${C.ink}` });
  text(g, 24, 116, 'built 1972', 't24', { style: `fill:${C.ink}` });
  text(g, 24, 148, '410 kWh/m² a year', 't24', { style: `fill:${C.ink}` });
  svg('path', { d: `M${cx + 2} ${cy + 10} C${cx + 80} ${cy + 10} 1100 470 1180 470`, fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '4 6' }, attrCard);
}

// one raster cell, picked out
const pick = R.cells.reduce((a, c) => (c.k > a.k ? c : a), R.cells[0]);
const cellCard = svg('g', {}, root);
{
  const [px, py] = M(pick.x, pick.y);
  svg('rect', { x: px - 2, y: py - 2, width: R.cell * MS + 4, height: R.cell * MS + 4, rx: 5, fill: 'none', stroke: C.amber, 'stroke-width': 5 }, cellCard);
  const g = svg('g', { transform: `translate(${px - 314} ${py - 112})` }, cellCard);
  card(g, 290, 92);
  text(g, 22, 40, 'one cell, one value', 't24', { style: `fill:${C.ink};font-weight:700` });
  text(g, 22, 72, 'no buildings, no pipes', 't24');
}

const caption = svg('g', {}, root);
text(caption, 0, 0, 'A twin needs both,', 't40');
text(caption, 0, 50, 'lined up.', 't40 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Vector: things', end: 6.4 },
  { name: 'Raster: a grid', end: 11.6 },
  { name: 'Both, lined up', end: 15.0 },
];

function render(t) {
  const ras = E.p(t, 6.8, 2.4, E.lin), back = E.p(t, 12.0, 0.8);
  const vecFade = 1 - 0.85 * E.p(t, 6.6, 0.6) + 0.85 * back;

  D.L.bg.setAttribute('opacity', E.p(t, 0.1, 0.6));
  D.L.river.setAttribute('opacity', E.p(t, 0.3, 0.6));
  D.L.streets.setAttribute('opacity', E.p(t, 0.4, 0.6));
  // polygons
  const kp = E.p(t, 0.9, 1.4, E.lin);
  D.city.forEach((b, i) => b.el.setAttribute('opacity', E.clamp((kp * 1.3 - i / D.city.length) * 5) * vecFade));
  D.L.zone.setAttribute('opacity', E.p(t, 1.6, 0.6) * vecFade);
  D.campusB.forEach((b, i) => b.el.setAttribute('opacity', E.clamp((E.p(t, 1.8, 0.9, E.lin) * 1.3 - i / 20) * 5) * vecFade));
  // lines
  const kl = E.p(t, 2.6, 1.4);
  D.pipeEls.forEach((el, i) => el.setAttribute('d', polyPartial(D.pipes[i], E.clamp(kl * 1.2 - i * 0.05))));
  D.L.pipes.setAttribute('opacity', vecFade);
  D.L.plant.setAttribute('opacity', E.p(t, 2.6, 0.4) * vecFade);
  D.L.sub.setAttribute('opacity', E.p(t, 3.6, 0.4) * vecFade);
  // points
  D.campusB.forEach((b, i) => pop(b.meter, E.p(t, 4.0 + i * 0.04, 0.3, E.back), b.x + b.w - 6, b.y + 6));
  D.L.meters.setAttribute('opacity', vecFade);

  ROWS.forEach((r, i) => reveal(r.g, E.p(t, [1.0, 2.6, 4.0][i], 0.5, E.out) * (1 - 0.7 * E.p(t, 6.6, 0.6)), 12, `translate(${PX} ${r.y})`));
  reveal(vecHead, E.p(t, 0.6, 0.5, E.out) * (1 - 0.7 * E.p(t, 6.6, 0.6)), 10, `translate(${PX} 60)`);
  reveal(attrCard, E.p(t, 5.0, 0.5, E.out) * (1 - E.p(t, 6.4, 0.4)), 10);

  R.set(ras);
  rasterG.setAttribute('opacity', 1 - 0.2 * back);
  // in clip 3 the city's vectors come back as outlines on top of the raster
  D.city.forEach(b => attr(b.el, back > 0 ? { fill: 'none', stroke: C.ink, 'stroke-width': 1.5, 'stroke-opacity': 0.6 } : { fill: C.grey[1], stroke: 'none' }));
  reveal(rasHead, E.p(t, 6.8, 0.5, E.out), 10, `translate(${PX} 410)`);
  reveal(rasBody, E.p(t, 7.4, 0.5, E.out) * (1 - back), 10, `translate(${PX} 460)`);
  reveal(cellCard, E.p(t, 9.6, 0.5, E.out) * (1 - back), 10);

  reveal(caption, E.p(t, 12.8, 0.6, E.out), 12, `translate(${PX} 500)`);
}

Stage.scene({ clips, render });
