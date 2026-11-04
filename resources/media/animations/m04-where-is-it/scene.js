// M04 · Where is it? — video 4.2, slide "Sam's first afternoon".
// On the mock platform, Sam loads the city's base map, then the campus buildings straight from BIM.
// They land in the wrong place: BIM measures from its own corner in millimetres, the city uses the
// national grid in metres, Alex's phone uses GPS latitude and longitude. Georeferenced, they snap home.
// Clips: 1 the base map; 2 the buildings land in the wrong place; 3 three ideas of "where"; 4 georeferenced.

const root = $('root');
const P = platform(root, {
  title: 'Campus twin · builder', view: 'map', sideW: 270, srcTitle: 'Sources',
  steps: ['Base map', 'Buildings', 'Georeference'],
  sources: [['City base map', 'national grid · metres'], ['Campus BIM', 'own origin · mm'], ['Alex’s phone', 'GPS · lat / long']],
});
const MSc = Math.min(P.cw / 1000, P.ch / 560) * 0.98;
const mapG = svg('g', { transform: `translate(${(P.cw - 1000 * MSc) / 2} ${(P.ch - 560 * MSc) / 2}) scale(${MSc})` }, P.canvas);
const D = district(mapG);
D.L.zone.setAttribute('opacity', 0); D.L.campus.setAttribute('opacity', 0); D.L.meters.setAttribute('opacity', 0); D.L.sub.setAttribute('opacity', 0);
// the campus buildings, as they come out of BIM: a group we can move
const bimG = svg('g', {}, mapG);
const zoneCopy = D.L.zone.cloneNode(true); bimG.appendChild(zoneCopy); zoneCopy.setAttribute('opacity', 1);
const campCopy = D.L.campus.cloneNode(true); bimG.appendChild(campCopy); campCopy.setAttribute('opacity', 1);
const WRONG = [-520, -176];
const mp = (x, y) => P.at((P.cw - 1000 * MSc) / 2 + x * MSc, (P.ch - 560 * MSc) / 2 + y * MSc);

// ---------------------------------------------------------------- layer list (side panel)
text(P.side, 22, 44, 'LAYERS', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const LAY = ['Base map', 'Campus BIM'].map((s, i) => {
  const g = svg('g', { transform: `translate(16 ${74 + i * 84})` }, P.side);
  svg('rect', { width: 238, height: 68, rx: 14, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, g);
  text(g, 18, 42, s, '', { style: `font-size:24px;font-weight:700;fill:${C.ink}` });
  const ok = svg('g', { transform: 'translate(208 34)' }, g); ICON.check(ok, C.teal, 14);
  const bad = svg('g', { transform: 'translate(208 34)' }, g); ICON.cross(bad, C.amber, 14);
  return { g, ok, bad };
});

// ---------------------------------------------------------------- annotations
const warn = svg('g', {}, root);
chip(warn, 0, 0, 'in the river?', { size: 26, fill: C.amber, color: C.ink });
const CRS = [
  ['BIM', 'x 0 · y 0 · z 0', 'millimetres from a corner'],
  ['National grid', 'E 319 000 · N 6 397 000', 'SWEREF 99 TM, metres'],
  ['GPS', '57.69° N · 11.97° E', 'WGS 84, degrees'],
];
const crsG = CRS.map(([a, b, c], i) => {
  const g = svg('g', {}, root);
  card(g, 420, 128);
  text(g, 22, 40, a.toUpperCase(), 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.purple}` });
  text(g, 22, 82, b, '', { style: `font-size:28px;font-weight:700;fill:${C.ink};font-family:ui-monospace,Menlo,monospace` });
  text(g, 22, 114, c, 't24');
  return g;
});
const CRSPOS = [[400, 190], [860, 420], [400, 470]];
const pin = svg('g', {}, root);
{
  svg('path', { d: 'M0 0 C-14 -20 -18 -30 -18 -40 A18 18 0 1 1 18 -40 C18 -30 14 -20 0 0 Z', fill: C.purple }, pin);
  svg('circle', { cy: -40, r: 7, fill: '#FFFFFF' }, pin);
}
const north = svg('g', {}, root);
{
  svg('circle', { r: 30, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, north);
  svg('path', { d: 'M0 -22 L9 8 L0 2 L-9 8 Z', fill: C.purple }, north);
  text(north, 0, -38, 'N', 'mid', { style: `font-size:24px;font-weight:800;fill:${C.purple}` });
}
const done = svg('g', {}, root);
chip(done, 0, 0, 'georeferenced: one point, north, height', { size: 24, fill: C.purple, color: '#FFFFFF' });

// ---------------------------------------------------------------- render
const T = [0, 4.4, 8.6, 14.0];
const clips = [
  { name: 'The base map', end: 4.4 },
  { name: 'The buildings land in the wrong place', end: 8.6 },
  { name: 'Three ideas of where', end: 14.0 },
  { name: 'Georeferenced', end: 19.0 },
];

function render(t) {
  P.g.setAttribute('opacity', E.p(t, 0, 0.5));
  const step = t < T[1] ? 0 : t < T[3] ? 1 : 2;
  P.setStep(step, E.p(t, T[step] + 0.2, 0.4));
  P.setSource(0, t < 1.2 ? 'connecting' : 'live', 1);
  P.setSource(1, t < T[1] + 0.3 ? 'off' : t < T[1] + 1.0 ? 'connecting' : 'live', 1);
  P.setSource(2, t < T[2] + 0.4 ? 'off' : t < T[2] + 1.0 ? 'connecting' : 'live', 1);

  // base map
  const km = E.p(t, 1.2, 1.4, E.lin);
  D.L.bg.setAttribute('opacity', E.clamp(km * 3));
  D.L.river.setAttribute('opacity', E.clamp(km * 3 - 0.4));
  D.L.streets.setAttribute('opacity', E.clamp(km * 3 - 0.8));
  D.L.city.setAttribute('opacity', E.clamp(km * 3 - 1.2));
  D.L.pipes.setAttribute('opacity', E.clamp(km * 3 - 1.6)); D.L.plant.setAttribute('opacity', E.clamp(km * 3 - 1.6));
  reveal(LAY[0].g, E.p(t, 2.4, 0.4, E.out), 8, 'translate(16 74)');
  LAY[0].bad.setAttribute('opacity', 0);

  // the BIM buildings drop in at the wrong place, then fly home
  const kb = E.p(t, T[1] + 1.0, 0.6, E.out), home = E.p(t, T[3] + 1.2, 1.6);
  bimG.setAttribute('transform', `translate(${WRONG[0] * (1 - home)} ${WRONG[1] * (1 - home)})`);
  bimG.setAttribute('opacity', kb);
  reveal(LAY[1].g, E.p(t, T[1] + 1.4, 0.4, E.out), 8, 'translate(16 158)');
  LAY[1].bad.setAttribute('opacity', 1 - E.p(t, T[3] + 2.6, 0.3));
  LAY[1].ok.setAttribute('opacity', E.p(t, T[3] + 2.6, 0.3));
  reveal(warn, E.p(t, T[1] + 2.0, 0.4, E.out) * (1 - E.p(t, T[2] + 0.2, 0.3)), 8, `translate(${mp(260, 90)[0]} ${mp(260, 90)[1]})`);

  crsG.forEach((g, i) => reveal(g, E.p(t, T[2] + 0.5 + i * 1.3, 0.5, E.out) * (1 - E.p(t, T[3] + 0.2, 0.4)), 12, `translate(${CRSPOS[i][0]} ${CRSPOS[i][1]})`));

  const corner = mp(D.zone.x + D.zone.w, D.zone.y + D.zone.h);
  pop(pin, E.p(t, T[3] + 0.4, 0.4, E.back) * (1 - E.p(t, T[3] + 4.0, 0.4)), 0, 0, `translate(${corner[0]} ${corner[1]})`);
  const nPos = P.at(P.cw - 50, 60);
  pop(north, E.p(t, T[3] + 0.8, 0.4, E.back), 0, 0, `translate(${nPos[0]} ${nPos[1]})`);
  reveal(done, E.p(t, T[3] + 3.0, 0.5, E.out), 8, `translate(${P.at(P.cw / 2, P.ch - 40).join(' ')})`);
}

Stage.scene({ clips, render });
