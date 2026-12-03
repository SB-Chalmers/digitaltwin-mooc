// M02 · Maturity levels (Klar, Arvidsson & Angelakis) — slide M02_S08.
// The chemistry building's digital side climbs the six levels, gaining one concrete ability at each.
// Levels 1–3 are the runway; the label "digital twin" starts at level 4, where commands flow back.
// Clips: 1 the runway (1–3); 2 take-off (4); 3 automation and interoperability (5–6); 4 where Alex's systems sit.

const root = $('root');

// ---------------------------------------------------------------- the ladder (level 1 at the bottom)
const LV = [
  ['Replication', 'a digital copy'],
  ['Connection', 'models attached'],
  ['Synchronisation', 'live data flows in'],
  ['Interaction', 'commands flow back'],
  ['Automation', 'acts on its own'],
  ['Interoperability', 'twins work together'],
];
const LX = 40, LW = 470, LH = 80, LY = i => 566 - i * 92 - (i >= 3 ? 44 : 0);
const ladder = LV.map(([n, d], i) => {
  const g = svg('g', { transform: `translate(${LX} ${LY(i)})` }, root);
  const bg = svg('rect', { width: LW, height: LH, rx: 16, fill: C.surface }, g);
  const b = svg('circle', { cx: 42, cy: LH / 2, r: 24, fill: C.hair }, g);
  const bn = text(g, 42, LH / 2 + 10, String(i + 1), 'mid', { style: 'font-size:28px;font-weight:800;fill:#5D5C72' });
  text(g, 86, 38, n, 't30i', { style: 'font-weight:700' });
  text(g, 86, 68, d, 't24');
  return { g, bg, b, bn };
});
const gate = svg('g', {}, root);
const GY = (LY(2) + LY(3) + LH) / 2;
svg('line', { x1: LX - 10, y1: GY, x2: LX + LW + 10, y2: GY, stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, gate);
const gateChip = chip(gate, 0, 0, 'a digital twin starts here', { size: 24, fill: C.purple, color: '#FFFFFF' });
gateChip.setAttribute('transform', `translate(${LX + LW / 2} ${GY})`);

// ---------------------------------------------------------------- the building and its digital side
const BX = 690, BY = 380;
const bld = chemBuilding(svg('g', { transform: `translate(${BX} ${BY})` }, root), { S: 44 });
text(root, BX, BY + 160, 'the chemistry building', 'mid t24');
const PX = 990, PW = 720, PY = 20;
const panel = svg('g', { transform: `translate(${PX} ${PY})` }, root);
svg('rect', { width: PW, height: 576, rx: 22, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2, filter: 'url(#shadow)' }, panel);
svg('path', { d: `M0 22 A22 22 0 0 1 22 0 H${PW - 22} A22 22 0 0 1 ${PW} 22 V76 H0 Z`, fill: C.purple }, panel);
text(panel, 30, 52, 'Its digital side can…', 'wh', { style: 'font-size:34px;font-weight:700' });
const CAN = [
  'show a 3D copy from the 2019 BIM',
  'estimate energy use with a model',
  'see live data: Lab 3 is 27°',
  'send schedules back to the BMS',
  'adjust the airflow on its own',
  'share demand with the city grid twin',
];
const abil = CAN.map((s, i) => {
  const g = svg('g', { transform: `translate(30 ${110 + i * 76})` }, panel);
  svg('circle', { cx: 22, cy: 0, r: 22, fill: i >= 3 ? C.purple : C.purp[0] }, g);
  text(g, 22, 9, String(i + 1), 'mid wh', { style: 'font-size:24px;font-weight:800' });
  text(g, 62, 10, s, 't30i', { style: 'font-weight:600' });
  return g;
});
// flows between building and panel
const inPath = [[BX + 110, BY - 90], [BX + 180, BY - 150], [PX - 90, BY - 150], [PX - 10, BY - 120]];
const outPath = [[PX - 10, BY + 40], [PX - 90, BY + 90], [BX + 200, BY + 90], [BX + 125, BY + 40]];
function arrow(P, col) {
  const g = svg('g', {}, root);
  const l = svg('path', { fill: 'none', stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const h = svg('path', { d: 'M-16 -11 L0 0 L-16 11', fill: 'none', stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  return { P, l, h, ps: packets(g, 3, col) };
}
const A_IN = arrow(inPath, C.teal), A_OUT = arrow(outPath, C.purple);
function drawArrow(a, k, t, t0) {
  a.l.setAttribute('d', cubicPartial(a.P, k));
  const [x, y] = cubicAt(a.P, Math.max(0.02, k)), [qx, qy] = cubicAt(a.P, Math.max(0, k - 0.02));
  attr(a.h, { transform: `translate(${x} ${y}) rotate(${Math.atan2(y - qy, x - qx) * 180 / Math.PI})`, opacity: k > 0.05 ? 1 : 0 });
  if (k >= 1) flowPackets(a.ps, ((t - t0) % 2 + 2) % 2, 0, q => cubicAt(a.P, q), { gap: 0.45, dur: 1.1, rotate: false });
  else a.ps.forEach(p => p.setAttribute('opacity', 0));
}
const grid = svg('g', {}, root);
chip(grid, 0, 0, 'city grid twin', { size: 26, fill: C.purpleLt, color: C.purple });
const gridLink = svg('path', { d: `M${BX} ${BY - 150} V${BY - 250}`, stroke: C.purple, 'stroke-width': 4, 'stroke-dasharray': '4 8', fill: 'none' }, root);

// ---------------------------------------------------------------- where Alex's systems sit today
const today = svg('g', {}, root);
const TB = [LY(2), LY(0) + LH];
svg('path', { d: `M${LX + LW + 18} ${TB[0]} h14 V${TB[1]} h-14`, fill: 'none', stroke: C.amber, 'stroke-width': 5, 'stroke-linejoin': 'round' }, today);
const todayChip = chip(today, 0, 0, 'most AEC systems today', { size: 24, fill: C.amberLt, color: C.ink });
todayChip.setAttribute('transform', `translate(${LX + LW + 32 + 150} ${(TB[0] + TB[1]) / 2 + 120})`);

// ---------------------------------------------------------------- render
const clips = [
  { name: 'The runway: levels 1 to 3', end: 7.0 },
  { name: 'Take-off: level 4', end: 10.4 },
  { name: 'Levels 5 and 6', end: 14.0 },
  { name: 'Where AEC is today', end: 16.4 },
];
const AT = [0.8, 2.6, 4.6, 7.2, 10.6, 12.2];   // when each level is reached

function render(t) {
  root.setAttribute('opacity', E.p(t, 0, 0.4));   // fade in from the blank poster, so the first clip doesn't pop
  let lvl = -1;
  AT.forEach((a, i) => { if (t >= a) lvl = i; });
  ladder.forEach((l, i) => {
    reveal(l.g, E.p(t, 0.1 + i * 0.08, 0.4, E.out), 10, `translate(${LX} ${LY(i)})`);
    const on = i <= lvl, cur = i === lvl;
    l.bg.setAttribute('fill', cur ? C.purpleLt : C.surface);
    attr(l.bg, { stroke: cur ? C.purple : 'none', 'stroke-width': 3 });
    l.b.setAttribute('fill', on ? C.purple : C.hair);
    l.bn.style.fill = on ? '#FFFFFF' : '#5D5C72';
  });
  gate.setAttribute('opacity', E.p(t, 0.8, 0.4));
  bld.g.parentNode.setAttribute('opacity', E.p(t, 0.3, 0.5));
  bld.spin(t * 180);
  panel.setAttribute('opacity', E.p(t, 0.5, 0.5));
  abil.forEach((a, i) => reveal(a, E.p(t, AT[i] + 0.2, 0.5, E.out), 10, `translate(30 ${110 + i * 76})`));

  drawArrow(A_IN, E.p(t, AT[2], 0.9, E.inOut), t, AT[2] + 0.9);
  drawArrow(A_OUT, E.p(t, AT[3], 0.9, E.inOut), t, AT[3] + 0.9);
  pop(gateChip, E.p(t, AT[3] + 0.6, 0.45, E.back), 0, 0, `translate(${LX + LW / 2} ${GY})`);
  reveal(grid, E.p(t, AT[5] + 0.4, 0.5, E.out), 10, `translate(${BX} ${BY - 270})`);
  gridLink.setAttribute('opacity', E.p(t, AT[5] + 0.6, 0.4));

  today.setAttribute('opacity', E.p(t, 14.2, 0.5));
}

Stage.scene({ clips, render });
