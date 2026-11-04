// M07 · Alex's call, one last time — video 7.6 (course recap).
// The Module 1 call ("the ventilation in the chemistry building is down") replayed with the whole course in
// place: calibrated live sensors on AHU-2 (M3), an ontology that knows what AHU-2 serves (M5), an assistant
// that flags the vibration trend and recommends a service, and Alex who approves it (M7). The fan is fixed
// before it fails, and nobody calls Alex at two in the morning.
// Clips: 1 the same building; 2 the twin knows; 3 the trend is flagged and Alex approves; 4 no call.

const root = $('root');
const BX = 360, BY = 330;

const bld = svg('g', { transform: `translate(${BX} ${BY})` }, root);
const cb = chemBuilding(bld, { S: 62 });
const ahu = [BX + cb.ahuTop[0], BY + cb.ahuTop[1]];

// ---------------------------------------------------------------- the memory: Module 1's call
function phone(parent, col = C.ink) {
  const g = svg('g', {}, parent);
  svg('rect', { x: -22, y: -38, width: 44, height: 76, rx: 9, fill: '#FFFFFF', stroke: col, 'stroke-width': 5 }, g);
  svg('line', { x1: -8, y1: 28, x2: 8, y2: 28, stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  return g;
}
const memory = svg('g', {}, root);
card(memory, 900, 210, { fill: C.surface, stroke: 'none' });
phone(svg('g', { transform: 'translate(70 105)' }, memory), C.muted);
text(memory, 130, 64, 'MODULE 1 · 02:00', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
text(memory, 130, 112, '“The ventilation in the chemistry', 't30', { style: 'font-weight:700' });
text(memory, 130, 152, 'building is down.”', 't30', { style: 'font-weight:700' });

// ---------------------------------------------------------------- the twin knows
const links = svg('g', {}, root);
const dots = [[-34, -6], [0, 14], [34, -6]].map(([dx, dy]) => {
  const g = sensorDot(root, ahu[0] + dx, ahu[1] + dy - 26);
  return g;
});
const twin = svg('g', {}, root);
card(twin, 900, 230);
text(twin, 32, 52, 'THE TWIN KNOWS', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const FACTS = [['AHU-2 sensors: calibrated and live', 'M3'], ['AHU-2 serves Labs 1–6', 'M5'], ['Labs 2 and 5 have fume cupboards', 'M5']];
const facts = FACTS.map(([s, m], i) => {
  const g = svg('g', { transform: `translate(32 ${96 + i * 46})` }, twin);
  ICON.check(svg('g', { transform: 'translate(14 -10)' }, g), C.teal, 14);
  text(g, 44, 0, s, 't30i', { style: 'font-weight:700' });
  chip(g, 800, -10, m, { size: 20, w: 64, fill: C.purpleLt, color: C.purple });
  return g;
});
const lnk = svg('path', { d: `M${ahu[0] + 40} ${ahu[1] - 40} C${ahu[0] + 200} ${ahu[1] - 120} 700 150 820 150`, fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, links);

// ---------------------------------------------------------------- Tuesday: the trend, the advice, the approval
const trend = svg('g', {}, root);
card(trend, 900, 250);
text(trend, 32, 52, 'TUESDAY · FAN VIBRATION, LAST 30 DAYS', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const CH = { x: 32, y: 80, w: 440, h: 140 };
svg('line', { x1: CH.x, y1: CH.y + CH.h, x2: CH.x + CH.w, y2: CH.y + CH.h, stroke: C.hair, 'stroke-width': 3 }, trend);
const thr = svg('line', { x1: CH.x, y1: CH.y + 30, x2: CH.x + CH.w, y2: CH.y + 30, stroke: C.amber, 'stroke-width': 3, 'stroke-dasharray': '8 8' }, trend);
const TP = [...Array(23)].map((_, i) => [CH.x + i * 20, CH.y + CH.h - 18 - (i > 12 ? Math.pow(i - 12, 1.6) * 3.2 : 0) - (i % 3) * 4]);
const curve = svg('path', { d: '', fill: 'none', stroke: C.purple, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, trend);
const advice = svg('g', { transform: 'translate(510 92)' }, trend);
svg('rect', { width: 360, height: 76, rx: 16, fill: C.surface }, advice);
svg('circle', { cx: 38, cy: 38, r: 22, fill: C.purple }, advice);
text(advice, 38, 46, 'AI', 'mid wh', { style: 'font-size:18px;font-weight:800' });
text(advice, 72, 34, 'Service the AHU-2 fan', '', { style: 'font-size:22px;font-weight:700' });
text(advice, 72, 60, 'this week', '', { style: 'font-size:22px;font-weight:700' });
const ok = svg('g', { transform: 'translate(500 188)' }, trend);
alexAvatar(svg('g', { transform: 'translate(24 0)' }, ok), { r: 22 });
text(ok, 58, 9, 'Approved · fixed Thursday', '', { style: `font-size:22px;font-weight:800;fill:${C.teal}` });

// ---------------------------------------------------------------- 02:00, no call
const night = svg('g', {}, root);
phone(svg('g', { transform: 'translate(30 0)' }, night), C.teal);
text(night, 80, 14, '02:00 · no call. Alex knew before the phone could ring.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [{ name: 'The same building', end: 2.8 }, { name: 'The twin knows', end: 7.0 },
  { name: 'Flagged, approved, fixed', end: 12.6 }, { name: 'No call', end: 16.0 }];

function render(t) {
  pop(bld, E.p(t, 0.1, 0.6, E.out), 0, 0, `translate(${BX} ${BY})`);
  // the fan: slow and uneven at first, steady once fixed
  const fixed = E.p(t, 11.4, 0.8);
  cb.spin(t * E.lerp(70, 160, fixed));
  reveal(memory, E.p(t, 0.7, 0.6, E.out) * (1 - E.p(t, 3.0, 0.5)), 12, 'translate(820 40)');

  dots.forEach((d, i) => pop(d, E.p(t, 3.4 + i * 0.2, 0.4, E.back), 0, 0, d.getAttribute('transform').split(' scale')[0]));
  links.setAttribute('opacity', E.p(t, 4.0, 0.4));
  lnk.setAttribute('stroke-dashoffset', -t * 24);
  reveal(twin, E.p(t, 3.6, 0.5, E.out), 12, 'translate(820 30)');
  facts.forEach((f, i) => reveal(f, E.p(t, 4.4 + i * 0.6, 0.4, E.out), 6, `translate(32 ${96 + i * 46})`));

  reveal(trend, E.p(t, 7.3, 0.5, E.out), 12, 'translate(820 290)');
  curve.setAttribute('d', polyPartial(TP, E.p(t, 7.8, 1.8, E.lin)));
  thr.setAttribute('opacity', E.p(t, 7.6, 0.4));
  reveal(advice, E.p(t, 9.8, 0.5, E.out), 8, 'translate(510 92)');
  reveal(ok, E.p(t, 10.8, 0.5, E.out), 8, 'translate(500 188)');
  curve.style.stroke = fixed > 0.5 ? C.teal : C.purple;

  reveal(night, E.p(t, 13.0, 0.6, E.out), 10, 'translate(40 652)');
}

Stage.scene({ clips, render });
