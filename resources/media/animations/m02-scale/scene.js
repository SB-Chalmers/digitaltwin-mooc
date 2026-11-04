// M02 · Classification by scale — slides M02_S19 and M02_S20.
// Four windows onto the same place, each one zoomed out from the last: AHU-2's fan, the chemistry building,
// the campus, the city. Each scale exists to answer a different question, at a different level of detail.
// Clips: 1 component; 2 asset; 3 system; 4 urban; 5 the trade-off.

const root = $('root');
const PW = 400, PH = 520, PY = 16, PIC = 170;          // panel size, top, picture centre (panel-local)
const PX = i => 40 + i * (PW + 20);

const LEVELS = [
  { lvl: '1 · COMPONENT', name: 'AHU-2’s fan', q: ['“Is the fan bearing', 'wearing out?”'], data: 'vibration, 1 000× a second' },
  { lvl: '2 · ASSET', name: 'The chemistry building', q: ['“Why is Lab 3', 'at 27°?”'], data: 'temperatures, every minute' },
  { lvl: '3 · SYSTEM', name: 'The campus', q: ['“Which building', 'wastes the most?”'], data: 'energy meters, every 15 min' },
  { lvl: '4 · URBAN', name: 'The city', q: ['“Can the heat plant', 'cope in January?”'], data: 'district heat demand, hourly' },
];

const panels = LEVELS.map((L, i) => {
  const outer = svg('g', {}, root);
  const g = svg('g', {}, outer);
  card(g, PW, PH);
  const pic = svg('g', {}, g);
  const txt = svg('g', {}, g);
  text(txt, 30, 344, L.lvl, '', { style: `font-size:24px;font-weight:800;letter-spacing:2px;fill:${C.purple}` });
  text(txt, 30, 384, L.name, 't30i', { style: 'font-weight:700' });
  L.q.forEach((s, j) => text(txt, 30, 430 + j * 36, s, 't30 pu', { style: 'font-weight:600' }));
  text(txt, 30, 508, L.data, 't24');
  return { outer, g, pic, txt, x: PX(i) };
});

// fit a drawn group into a panel's picture area; returns a mapper from group coords to panel coords
function fit(g, maxW, maxH, cx = PW / 2, cy = PIC) {
  const b = g.getBBox(), s = Math.min(maxW / b.width, maxH / b.height);
  const ox = cx - (b.x + b.width / 2) * s, oy = cy - (b.y + b.height / 2) * s;
  g.setAttribute('transform', `translate(${ox} ${oy}) scale(${s})`);
  return ([x, y]) => [ox + x * s, oy + y * s];
}

// ---------------------------------------------------------------- 1 · AHU-2's fan
const P1 = panels[0].pic;
const vib = svg('path', { fill: 'none', stroke: C.amber, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, P1);
{
  const h = svg('g', { transform: `translate(${PW / 2} ${PIC + 24})` }, P1);
  svg('rect', { x: -140, y: -100, width: 280, height: 200, rx: 22, fill: '#5D5C72' }, h);
  svg('circle', { r: 76, cy: -6, fill: '#4A495C' }, h);
  svg('circle', { r: 18, cx: 96, cy: 62, fill: C.teal, stroke: '#FFFFFF', 'stroke-width': 4 }, h);
}
const bigFan = fanIcon(svg('g', { transform: `translate(${PW / 2} ${PIC + 18})` }, P1), { r: 80, col: '#DDDBEA', ring: false });

// ---------------------------------------------------------------- 2 · the chemistry building
const P2 = panels[1].pic;
const bldWrap = svg('g', {}, P2);
const bld = chemBuilding(svg('g', {}, bldWrap), { S: 40 });
const m2 = fit(bldWrap, 300, 250, PW / 2, PIC + 6);
const lab3 = svg('g', {}, P2);
{
  const [x, y] = m2(bld.front(0.62, 0.5));
  svg('circle', { cx: x, cy: y, r: 11, fill: C.amber, stroke: '#FFFFFF', 'stroke-width': 4 }, lab3);
  chip(lab3, x - 64, y - 4, '27°', { size: 26, fill: C.amber, color: C.ink, w: 82 });
}
const zoom2 = (() => { const [x, y] = m2(bld.ahuTop); return { x: x - 44, y: y - 26, w: 88, h: 64 }; })();

// ---------------------------------------------------------------- 3 · the campus
const P3 = panels[2].pic;
const cmpWrap = svg('g', {}, P3);
const cmp = campus(svg('g', {}, cmpWrap), { S: 14 });
const m3 = fit(cmpWrap, 360, 250, PW / 2, PIC + 6);
const zoom3 = (() => { const [x, y] = m3(cmp.top(cmp.chem)); return { x: x - 38, y: y - 14, w: 76, h: 74 }; })();

// ---------------------------------------------------------------- 4 · the city
const P4 = panels[3].pic;
const cityWrap = svg('g', {}, P4);
const city = svg('g', {}, cityWrap);
const I = Iso(6);
const CAMPUS = (c, r) => c >= 5 && c <= 6 && r >= 1 && r <= 2;
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
I.plate(city, -1, -1, 42, 32, 0.6);
I.plate(city, 25.4, 5.4, 9.2, 9.2, 0.05, ['#E4E1F3', '#D6D2EC', '#CCC7E6']);
const pipe = svg('path', { fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'stroke-dasharray': '10 8' }, city);
pipe.setAttribute('d', 'M' + [[7.5, 27.5], [7.5, 25], [25, 25], [25, 15], [27, 12]].map(p => I.iso(...p).map(v => v.toFixed(1)).join(' ')).join(' L'));
const cells = [];
for (let r = 0; r < 6; r++) for (let c = 0; c < 8; c++) cells.push([c, r]);
cells.sort((a, b) => (a[0] + a[1]) - (b[0] + b[1]));
let plantAt;
cells.forEach(([c, r]) => {
  const x = c * 5 + 0.8, y = r * 5 + 0.8;
  if (c === 1 && r === 5) {                                   // the district heat plant
    I.box(city, x, y, 3.4, 3.2, 1.4, C.amberF);
    I.cylinder(city, x + 2.8, y + 0.8, 0.5, 4.2, C.grey);
    plantAt = I.iso(x + 1.7, y + 1.6, 1.4);
    return;
  }
  if (CAMPUS(c, r)) {
    const chem = c === 5 && r === 2;
    I.box(city, x + 0.4, y + 0.4, 1.6, 1.4, chem ? 1.4 : 0.8, chem ? C.purp : C.grey);
    I.box(city, x + 2.4, y + 2.2, 1.4, 1.4, 0.7, C.grey);
    return;
  }
  const h = 0.8 + rnd() * (c < 3 && r < 3 ? 4 : 2.2);
  I.box(city, x, y, 3.4, 3.4, h, C.grey, { windows: 0.8 });
});
const m4 = fit(cityWrap, 360, 260, PW / 2, PIC + 4);
const zoom4 = (() => { const a = m4(I.iso(25.4, 5.4, 0)), b = m4(I.iso(34.6, 14.6, 0)), l = m4(I.iso(25.4, 14.6)), r = m4(I.iso(34.6, 5.4));
  return { x: l[0] - 8, y: a[1] - 30, w: r[0] - l[0] + 16, h: b[1] - a[1] + 38 }; })();

// ---------------------------------------------------------------- zoom boxes: where the last window sits in this one
const ZOOMS = [null, zoom2, zoom3, zoom4];
const zooms = ZOOMS.map((z, i) => {
  if (!z) return null;
  const g = svg('g', {}, root);
  const X = PX(i);
  const prev = PX(i - 1) + PW;
  const lines = svg('path', { d: `M${prev} ${PY + 30} L${X + z.x} ${PY + z.y} M${prev} ${PY + 310} L${X + z.x} ${PY + z.y + z.h}`, stroke: C.purple, 'stroke-width': 2, 'stroke-dasharray': '4 6', fill: 'none', opacity: 0.6 }, g);
  const box = svg('rect', { x: X + z.x, y: PY + z.y, width: z.w, height: z.h, rx: 10, fill: 'none', stroke: C.purple, 'stroke-width': 4 }, g);
  return { g, lines, box };
});

// ---------------------------------------------------------------- 5 · the trade-off
const trade = svg('g', {}, root);
{
  const grad = svg('linearGradient', { id: 'tradeGrad', x1: 0, x2: 1, y1: 0, y2: 0 }, trade);
  svg('stop', { offset: 0, 'stop-color': C.purple }, grad); svg('stop', { offset: 1, 'stop-color': C.teal }, grad);
  svg('rect', { x: 52, y: 595, width: 1636, height: 7, rx: 3.5, fill: 'url(#tradeGrad)' }, trade);
  svg('path', { d: 'M62 584 L40 598.5 L62 613', fill: 'none', stroke: C.purple, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, trade);
  svg('path', { d: 'M1678 584 L1700 598.5 L1678 613', fill: 'none', stroke: C.teal, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, trade);
  text(trade, 40, 574, 'one thing, in fine detail', 't24 pu', { style: 'font-weight:700' });
  text(trade, 1700, 574, 'many things, in less detail each', 't24 te end', { style: 'font-weight:700' });
}
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Start from the question, then pick the scale.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Component', end: 3.2 },
  { name: 'Asset', end: 6.6 },
  { name: 'System', end: 10.0 },
  { name: 'Urban', end: 13.4 },
  { name: 'The trade-off', end: 16.6 },
];

function render(t) {
  panels.forEach((p, i) => {
    const T = 0.2 + i * 3.4;
    reveal(p.outer, E.p(t, T, 0.6, E.out), 18, `translate(${p.x} ${PY})`);
    p.pic.setAttribute('opacity', E.p(t, T + 0.3, 0.6));
    reveal(p.txt, E.p(t, T + 1.0, 0.5, E.out), 10);
    const z = zooms[i];
    if (z) {
      z.box.setAttribute('opacity', E.p(t, T + 0.6, 0.4));
      z.lines.setAttribute('opacity', 0.6 * E.p(t, T + 0.5, 0.5));
    }
  });

  // the fan, and its vibration getting worse
  bigFan.blades.setAttribute('transform', `rotate(${t * 300})`);
  const amp = 6 + 10 * E.p(t, 1.4, 1.6);
  let d = '';
  for (let x = 70; x <= 330; x += 5) d += (x === 70 ? 'M' : 'L') + x + ' ' + (52 + amp * Math.sin(x * 0.25 + t * 18) * Math.sin((x - 70) / 260 * Math.PI)).toFixed(1) + ' ';
  vib.setAttribute('d', d);
  bld.spin(t * 200);
  lab3.setAttribute('opacity', E.p(t, 5.0, 0.4));

  // the campus: the chemistry building stands out on energy
  const w = E.p(t, 8.4, 0.8);
  cmp.draw(cmp.chem, 1, w, C.amberF);
  pipe.setAttribute('stroke-dashoffset', -t * 30);

  reveal(trade, E.p(t, 13.8, 0.6, E.out), 10);
  reveal(rule, E.p(t, 14.8, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
