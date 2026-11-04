// M04 · BIM meets GIS — video 4.5, slide "Pinning the building".
// Two worlds: the chemistry building's BIM, in millimetres around its own origin, and the city's model,
// in metres on the national grid, with an empty plot where the building belongs. Sam pins the BIM with
// one surveyed point, north and the height system (get the height wrong and it floats a metre up),
// then publishes a simple LoD2 version to the city and keeps the full BIM on campus, linked.
// Clips: 1 two worlds; 2 pin it; 3 simplify for the audience; 4 linked.

const root = $('root');
const S = 18, I = Iso(S);
const CX = 980, CY = 170;                                     // city origin on the stage
const city = svg('g', { transform: `translate(${CX} ${CY})` }, root);
const at = (x, y, z = 0) => { const p = I.iso(x, y, z); return [CX + p[0], CY + p[1]]; };
const PLOT = { x: 13, y: 7 };                                  // where the chemistry building goes

// ---------------------------------------------------------------- the city model
I.plate(city, -1, -1, 33, 22, 0.4);
const blocks = [];
{
  let seed = 9; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const cells = [];
  for (let c = 0; c < 5; c++) for (let r = 0; r < 3; r++) cells.push([c, r]);
  cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
  cells.forEach(([c, r]) => {
    const x = c * 6.2, y = r * 6.8;
    if (Math.abs(x - PLOT.x) < 3 && Math.abs(y - PLOT.y) < 3) {
      svg('polygon', { points: I.pts([[PLOT.x, PLOT.y], [PLOT.x + 4, PLOT.y], [PLOT.x + 4, PLOT.y + 3], [PLOT.x, PLOT.y + 3]]), fill: C.purpleLt, stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, city);
      return;
    }
    const w = 3 + rnd() * 1.6, d = 3 + rnd() * 2, h = 0.8 + rnd() * 2.6;
    blocks.push(I.box(city, x, y, w, d, h, C.grey));
  });
}
const cityLabel = svg('g', {}, root);
text(cityLabel, 0, 0, 'City model', 't36');
text(cityLabel, 0, 40, 'CityGML · metres · national grid', 't30');

// ---------------------------------------------------------------- the BIM, floating at its own origin
const bimOuter = svg('g', {}, root);
const bimScale = svg('g', {}, bimOuter);
const bim = chemBuilding(bimScale, { S });
const axes = svg('g', {}, bimScale);
{
  const o = bim.at(0, 0, 0);
  const ax = (dx, dy, dz, lab) => {
    const q = bim.at(dx, dy, dz);
    svg('line', { x1: o[0], y1: o[1], x2: q[0], y2: q[1], stroke: C.amber, 'stroke-width': 3 }, axes);
  };
  ax(1.6, 0, 0); ax(0, 1.6, 0); ax(0, 0, 1.6);
  svg('circle', { cx: o[0], cy: o[1], r: 5, fill: C.amber }, axes);
}
const originTag = svg('g', {}, root);
chip(originTag, 0, 0, '0, 0, 0 · millimetres', { size: 24, fill: C.amberLt, color: C.ink });
const bimLabel = svg('g', {}, root);
text(bimLabel, 0, 0, 'The chemistry BIM', 't36');
text(bimLabel, 0, 40, 'IFC · millimetres · its own origin', 't30');

// where the BIM's centre should end up: the middle of the plot, half its height up
const HOME = at(PLOT.x + 2, PLOT.y + 1.5, 1.5);
const START = [260, 300], BIG = 2.4;

// ---------------------------------------------------------------- the three pins
const pins = svg('g', {}, root);
const PIN = [];
{
  const p0 = at(PLOT.x + 4, PLOT.y + 3);
  const g1 = svg('g', { transform: `translate(${p0[0]} ${p0[1]})` }, pins);
  svg('path', { d: 'M0 0 C-14 -20 -18 -30 -18 -40 A18 18 0 1 1 18 -40 C18 -30 14 -20 0 0 Z', fill: C.purple }, g1);
  svg('circle', { cy: -40, r: 7, fill: '#FFFFFF' }, g1);
  PIN.push(g1);
  const g2 = svg('g', { transform: 'translate(1370 210)' }, pins);
  svg('circle', { r: 30, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, g2);
  svg('path', { d: 'M0 -22 L9 8 L0 2 L-9 8 Z', fill: C.purple }, g2);
  text(g2, 0, -38, 'N', 'mid', { style: `font-size:24px;font-weight:800;fill:${C.purple}` });
  PIN.push(g2);
  const g3 = svg('g', {}, pins);
  const a = at(PLOT.x, PLOT.y + 3, 0), b = at(PLOT.x, PLOT.y + 3, 3);
  svg('line', { x1: a[0] - 30, y1: a[1], x2: a[0] - 30, y2: b[1], stroke: C.purple, 'stroke-width': 4 }, g3);
  svg('line', { x1: a[0] - 42, y1: a[1], x2: a[0] - 18, y2: a[1], stroke: C.purple, 'stroke-width': 4 }, g3);
  text(g3, a[0] - 50, a[1] + 8, '±0', 'end', { style: `font-size:24px;font-weight:700;fill:${C.purple}` });
  PIN.push(g3);
}
const pinList = svg('g', {}, root);
['one surveyed point', 'the direction to north', 'the height system'].forEach((s, i) => {
  const g = svg('g', { transform: `translate(0 ${i * 52})` }, pinList);
  svg('circle', { cx: 14, cy: -10, r: 14, fill: C.purple }, g);
  text(g, 14, -2, String(i + 1), 'mid wh', { style: 'font-size:20px;font-weight:800' });
  text(g, 44, 0, s, 't30i', { style: 'font-weight:600' });
});
const warn = svg('g', {}, root);
chip(warn, 0, 0, 'height system wrong: 1 m in the air', { size: 24, fill: C.amber, color: C.ink });

// ---------------------------------------------------------------- simplify and link
const lod2 = svg('g', { transform: `translate(${CX} ${CY})` }, root);
I.box(lod2, PLOT.x, PLOT.y, 4, 3, 3, C.purp);
I.box(lod2, PLOT.x + 1.1, PLOT.y + 0.7, 1.8, 1.3, 0.6, ['#B3AEE0', '#7F78C4', '#6A63B8'], { z0: 3 });
const attrTag = svg('g', {}, root);
chip(attrTag, 0, 0, 'Building 7 · LoD2 · heat demand', { size: 24, fill: C.purple, color: '#FFFFFF' });

const campusCopy = svg('g', {}, root);
const cc = chemBuilding(svg('g', { transform: 'translate(250 330)' }, campusCopy), { S: 48 });
{
  const roomsG = svg('g', { transform: 'translate(250 330)' }, campusCopy);
  // a hint of the inside: Lab 3 on the facade
  const p = cc.front(0.62, 0.5);
  svg('circle', { cx: p[0], cy: p[1], r: 10, fill: C.purple, stroke: '#FFFFFF', 'stroke-width': 3 }, roomsG);
}
const campusLabel = svg('g', {}, root);
text(campusLabel, 0, 0, 'Full BIM stays on campus', 't36');
text(campusLabel, 0, 40, 'every room, for Alex', 't30');
const link = svg('path', { fill: 'none', stroke: C.purple, 'stroke-width': 4, 'stroke-dasharray': '4 10', 'stroke-linecap': 'round' }, root);
const LINK = [[400, 300], [620, 160], [820, 140], [HOME[0] - 50, HOME[1] - 20]];
const linkTag = svg('g', {}, root);
chip(linkTag, 0, 0, 'chemistry.ifc  ↔  Building 7', { size: 26, fill: C.surface, color: C.purple });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Two worlds', end: 5.0 },
  { name: 'Pin it', end: 12.6 },
  { name: 'Simplify for the audience', end: 17.0 },
  { name: 'Linked', end: 20.5 },
];

function render(t) {
  city.setAttribute('opacity', E.p(t, 0.1, 0.6));
  blocks.forEach((b, i) => setGrow(b, E.p(t, 0.3 + i * 0.06, 0.6)));
  reveal(cityLabel, E.p(t, 1.0, 0.5, E.out) * (1 - E.p(t, 5.2, 0.4)), 10, 'translate(980 60)');

  // BIM: float (clip 1) → fly to the plot but 1 m up (clip 2) → drop when the height is fixed
  const appear = E.p(t, 1.8, 0.6), fly = E.p(t, 7.4, 1.4), drop = E.p(t, 11.2, 0.8, E.out);
  const s = E.lerp(BIG, 1, fly);
  const lift = S * 2.6 * (1 - drop);
  const x = E.lerp(START[0], HOME[0], fly), y = E.lerp(START[1], HOME[1] - lift, fly);
  bimOuter.setAttribute('transform', `translate(${x} ${y})`);
  bimScale.setAttribute('transform', `scale(${s})`);
  const simplify = E.p(t, 13.0, 0.8);
  bimOuter.setAttribute('opacity', appear * (1 - simplify));
  axes.setAttribute('opacity', 1 - E.p(t, 7.2, 0.4));
  const o = bim.at(0, 0, 0);
  reveal(originTag, appear * (1 - E.p(t, 7.2, 0.4)), 8, `translate(${START[0]} ${START[1] + 190})`);
  reveal(bimLabel, E.p(t, 2.4, 0.5, E.out) * (1 - E.p(t, 5.2, 0.4)), 10, 'translate(60 600)');

  reveal(pinList, E.p(t, 5.4, 0.5, E.out) * (1 - E.p(t, 12.8, 0.4)), 10, 'translate(60 520)');
  PIN.forEach((p, i) => p.setAttribute('opacity', E.p(t, [5.8, 6.5, 10.8][i], 0.4) * (1 - E.p(t, 12.8, 0.4))));
  reveal(warn, E.p(t, 9.0, 0.4, E.out) * (1 - drop), 8, `translate(${HOME[0]} ${HOME[1] - 150})`);

  lod2.setAttribute('opacity', simplify);
  reveal(attrTag, E.p(t, 14.0, 0.5, E.out), 8, `translate(${HOME[0]} ${HOME[1] - 150})`);
  reveal(campusCopy, E.p(t, 14.6, 0.6, E.out), 14);
  reveal(campusLabel, E.p(t, 15.2, 0.5, E.out), 10, 'translate(60 600)');

  link.setAttribute('d', cubicPartial(LINK, E.p(t, 17.4, 1.0)));
  reveal(linkTag, E.p(t, 18.4, 0.5, E.out), 8, 'translate(700 92)');
}

Stage.scene({ clips, render });
