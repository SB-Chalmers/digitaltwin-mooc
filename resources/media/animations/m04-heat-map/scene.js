// M04 · Robin's answer — video 4.5, slide "Robin's answer".
// The assembled twin answers Robin's email: each campus building's heat demand on the city's map,
// hour by hour, with the January peak. The chemistry building stands out (410 kWh/m², Module 2) and
// needs higher supply temperatures until its 2035 lab refit, so Robin plans the campus substation
// upgrade for after the refit. One twin, three views.
// Clips: 1 heat demand on the map; 2 the January peak; 3 chemistry stands out; 4 plan after the refit;
// 5 one twin, three views.

const root = $('root');
const MS = 1.1, MX = 30, MY = 40;
const mapG = svg('g', { transform: `translate(${MX} ${MY}) scale(${MS})` }, root);
const D = district(mapG);
const M = (x, y) => [MX + x * MS, MY + y * MS];
D.L.meters.setAttribute('opacity', 0);
const heat = v => v < 1.5 ? lerpColor(C.purpleLt, C.purp[0], (v - 0.8) / 0.7) : lerpColor(C.purp[0], C.purple, Math.min(1, (v - 1.5) / 1.5));

// ---------------------------------------------------------------- right panel
const PX = 1170;
const R = (y, build) => { const g = svg('g', {}, root); build(g); return { g, y }; };
const robin = R(70, g => { if (typeof robinSays === 'function') robinSays(g, ['Every building, every hour.'], { r: 32, w: 430 }); });
const legend = R(170, g => {
  text(g, 0, 0, 'HEAT DEMAND, kWh/m² A YEAR', 't24', { style: 'font-weight:800;letter-spacing:1px' });
  for (let i = 0; i < 8; i++) svg('rect', { x: i * 30, y: 18, width: 26, height: 30, rx: 4, fill: heat(0.8 + i * (2.2 / 7)) }, g);
  text(g, 0, 80, '100', 't24'); text(g, 236, 80, '410', 't24 end');
});
// the January week
const CW = 500, CHh = 170;
let seed = 4; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const week = [];
for (let h = 0; h <= 7 * 24; h++) {
  const hr = h % 24, day = Math.floor(h / 24);
  let v = 0.45 + 0.35 * (hr > 6 && hr < 19 ? 1 : 0) * (day < 5 ? 1 : 0.4) + 0.25 * Math.max(0, 1 - Math.abs(day - 1.3) / 2);
  if (hr === 8 && day < 5) v += 0.12;
  v += (rnd() - 0.5) * 0.05;
  week.push(v);
}
const vmax = Math.max(...week), pk = week.indexOf(vmax);
const wpts = week.map((v, i) => [i / (week.length - 1) * CW, CHh - v / vmax * CHh * 0.92]);
const chartR = R(300, g => {
  text(g, 0, 0, 'CAMPUS, A COLD WEEK IN JANUARY', 't24', { style: 'font-weight:800;letter-spacing:1px' });
});
const wline = svg('path', { fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-linejoin': 'round' }, chartR.g);
const peakM = svg('g', {}, chartR.g);
{
  const [x, y] = wpts[pk];
  svg('circle', { cx: x, cy: y + 80, r: 9, fill: C.amber, stroke: '#FFFFFF', 'stroke-width': 3 }, peakM);
  chip(peakM, x + 170, y + 80, 'peak 5.8 MW · 08:00', { size: 24, fill: C.purple, color: '#FFFFFF' });
}
svg('line', { x1: 0, y1: CHh + 80, x2: CW, y2: CHh + 80, stroke: C.hair, 'stroke-width': 2 }, chartR.g);
['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => text(chartR.g, (i + 0.5) * CW / 7, CHh + 112, d, 'mid t24'));

// chemistry callout
const chem = D.chem;
const ring = svg('g', {}, root);
{ const [x, y] = M(chem.cx, chem.cy); svg('circle', { cx: x, cy: y, r: 52, fill: 'none', stroke: C.amber, 'stroke-width': 5 }, ring); }
const chemCard = R(130, g => {
  card(g, 520, 250);
  text(g, 28, 52, 'Building 7 · Chemistry', 't30i', { style: 'font-weight:800' });
  text(g, 28, 100, '410 kWh/m² a year', 't36 pu');
  text(g, 28, 144, 'about 3× the campus median', 't24', { style: `fill:${C.ink}` });
  text(g, 28, 188, 'needs higher supply temperatures', 't24', { style: `fill:${C.ink};font-weight:700` });
  text(g, 28, 220, 'than the 2035 network wants to deliver', 't24');
});
// the plan
const plan = R(150, g => {
  text(g, 0, 0, 'ROBIN’S PLAN', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.purple}` });
  svg('line', { x1: 10, y1: 80, x2: 500, y2: 80, stroke: C.hair, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  [[10, '2026', 'today'], [250, '2035', 'lab refit'], [470, 'then', 'substation upgrade']].forEach(([x, y, s], i) => {
    svg('circle', { cx: x, cy: 80, r: 14, fill: i === 2 ? C.teal : i === 1 ? C.purple : C.hair, stroke: '#FFFFFF', 'stroke-width': 4 }, g);
    text(g, x, 50, y, 'mid', { style: 'font-size:28px;font-weight:800' });
    const lines = s.split(' ');
    lines.forEach((l, j) => text(g, x, 124 + j * 30, l, 'mid t24', { style: `fill:${C.ink}` }));
  });
  text(g, 0, 240, 'Upgrade after the refit,', 't30i', { style: 'font-weight:700' });
  text(g, 0, 280, 'not before.', 't30i', { style: `font-weight:700;fill:${C.purple}` });
});
// three views
const VIEWS = [['robin', 'Robin', 'a district plan'], ['alex', 'Alex', 'renovate chemistry first'], ['sam', 'Sam', 'a twin in the city']];
const views = R(60, g => {
  VIEWS.forEach(([who, n, s], i) => {
    const r = svg('g', { transform: `translate(0 ${i * 150})` }, g);
    svg('rect', { x: 0, y: 0, width: 520, height: 124, rx: 20, fill: C.surface }, r);
    const a = svg('g', { transform: 'translate(62 62)' }, r);
    if (typeof personAvatar === 'function') personAvatar(a, who, { r: 38, bg: '#FFFFFF' }); else ICON.person(a);
    text(r, 124, 52, n, 't30i', { style: 'font-weight:800' });
    text(r, 124, 92, s, 't30');
  });
});

// ---------------------------------------------------------------- render
const T = [0, 4.6, 9.0, 13.2, 17.6];
const clips = [
  { name: 'Heat demand on the map', end: 4.6 },
  { name: 'The January peak', end: 9.0 },
  { name: 'Chemistry stands out', end: 13.2 },
  { name: 'Plan after the refit', end: 17.6 },
  { name: 'One twin, three views', end: 21.5 },
];
const on = (t, i, d = 0.5) => E.p(t, T[i] + 0.3, d, E.out) * (i < 4 ? 1 - E.p(t, T[i + 1] + 0.1, 0.4) : 1);

function render(t) {
  mapG.setAttribute('opacity', E.p(t, 0, 0.5));
  const kc = E.p(t, 0.6, 1.4, E.lin);
  D.campusB.forEach((b, i) => b.el.setAttribute('fill', lerpColor(C.grey[1], heat(b.v), E.clamp((kc * 1.4 - i / 20) * 4))));
  reveal(robin.g, on(t, 0), 10, `translate(${PX} ${robin.y})`);
  reveal(legend.g, on(t, 0), 10, `translate(${PX} ${legend.y + 60})`);

  reveal(chartR.g, on(t, 1), 10, `translate(${PX} 160)`);
  wline.setAttribute('d', polyPartial(wpts.map(([x, y]) => [x, y + 80]), E.p(t, T[1] + 0.6, 2.0, E.lin)));
  peakM.setAttribute('opacity', E.p(t, T[1] + 2.8, 0.4));

  const kr = E.p(t, T[2] + 0.3, 0.5);
  pop(ring, kr * (1 - E.p(t, T[4] + 0.1, 0.4)), ...M(chem.cx, chem.cy));
  reveal(chemCard.g, on(t, 2), 10, `translate(${PX} ${chemCard.y})`);
  reveal(plan.g, on(t, 3), 10, `translate(${PX} ${plan.y})`);
  reveal(views.g, on(t, 4), 10, `translate(${PX} ${views.y})`);
}

Stage.scene({ clips, render });
