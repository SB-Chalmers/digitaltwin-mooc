// M02 · The four lifecycle phases — slides M02_S25–S33.
// The chemistry building was built in 1972; its twin only arrives in 2026. It runs, falls behind after the
// 2035 lab refit until an update rule catches it, and at retirement its data tells the next building what
// can be reused. A panel lists what each phase needs.
// Clips: 1 creation; 2 operation; 3 evolution; 4 retirement.

const root = $('root');

// ---------------------------------------------------------------- timeline 2022–2072
const TY = 556, X = y => 80 + (y - 2022) * 32.4;
const tl = svg('g', {}, root);
svg('path', { d: `M${X(2022)} ${TY} H${X(2072)}`, stroke: C.hair, 'stroke-width': 6, 'stroke-linecap': 'round' }, tl);
svg('path', { d: `M40 ${TY} H${X(2022)}`, stroke: C.hair, 'stroke-width': 6, 'stroke-dasharray': '2 10', 'stroke-linecap': 'round' }, tl);
text(tl, 40, TY + 42, 'built 1972', 't24', { style: 'font-weight:700' });
[2030, 2040, 2050, 2060, 2070].forEach(y => text(tl, X(y), TY + 42, String(y), 't24 mid'));
const past = svg('path', { stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round' }, root);
const head = svg('circle', { r: 12, fill: C.purple, stroke: '#FFFFFF', 'stroke-width': 4 }, root);
const PH = [
  { name: 'Creation', y: 2026, lx: 2026 },
  { name: 'Operation', y: 2027, lx: 2031 },
  { name: 'Evolution', y: 2035, lx: 2040 },
  { name: 'Retirement', y: 2068, lx: 2068 },
];
PH.forEach(p => {
  p.g = svg('g', {}, root);
  svg('circle', { cx: X(p.y), cy: TY, r: 9, fill: '#FFFFFF', stroke: C.purple, 'stroke-width': 4 }, p.g);
  p.lbl = text(p.g, X(p.lx), TY - 24, p.name, 't30i mid', { style: 'font-weight:700' });
});
const yearT = text(root, 40, 76, '1972', 'pu', { style: 'font-size:56px;font-weight:800' });

// ---------------------------------------------------------------- the building and its twin
const S = 40;
const phys = chemBuilding(svg('g', { transform: 'translate(300 300)' }, root), { S });
const twinWrap = svg('g', {}, root);
const twin = chemBuilding(svg('g', { transform: 'translate(820 300)' }, twinWrap), { S, purple: true });
const physLbl = text(root, 300, 488, 'the chemistry building', 'mid t30');
const twinLbl = text(root, 820, 488, 'its twin', 'mid t30');
// the 2035 refit: a new lab wing with its own exhaust
const I = Iso(S);
const extP = I.box(phys.inner, 4.3, 0.3, 1.6, 2.4, 2.0, C.grey, { windows: 0.6 });
const extT = I.box(twin.inner, 4.3, 0.3, 1.6, 2.4, 2.0, C.purp);
const missing = svg('g', {}, root);
{
  const [x, y] = twin.at(5.1, 1.5, 1.0);
  ICON.question(svg('g', { transform: `translate(${820 + x + 30} ${300 + y})` }, missing), 24);
  text(missing, 820, 132, 'still shows the old labs', 'mid t24', { style: `font-weight:700;fill:${C.ink}` });
}
// the scan
const scan = svg('line', { stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' }, root);

// the match gauge between them
const gauge = svg('g', { transform: 'translate(560 140)' }, root);
text(gauge, 0, -40, 'twin matches', 'mid t24', { style: 'font-weight:700' });
svg('rect', { x: -100, y: -18, width: 200, height: 16, rx: 8, fill: C.surface }, gauge);
const gBar = svg('rect', { x: -100, y: -18, height: 16, rx: 8 }, gauge);
const gVal = text(gauge, 0, 34, '', 'mid t30i', { style: 'font-weight:800' });
const flow = packets(root, 3, C.teal);
const FP = [[420, 300], [520, 260], [600, 260], [700, 300]];

// retirement: what the twin knows can be reused
const mats = ['steel frame · 140 t', 'façade panels · 820 m²', '12 fume cupboards'].map((s, i) => {
  const g = svg('g', {}, root);
  chip(g, 0, 0, s, { size: 26, fill: C.tealLt, color: C.teal });
  return g;
});
const reuse = text(root, 300, 116, 'reused in the next building', 'mid t24', { style: 'font-weight:700' });

// ---------------------------------------------------------------- what each phase needs
const PX = 1080, PY = 40, PW = 620, PHt = 420;
const panel = svg('g', { transform: `translate(${PX} ${PY})` }, root);
card(panel, PW, PHt);
text(panel, 36, 60, 'This phase needs', 't24', { style: 'font-weight:700;letter-spacing:1px' });
const NEEDS = [
  ['a scan of the 1972 building', 'the 2019 BIM, checked on site', 'BMS points mapped to rooms'],
  ['live data, every minute', 'sensors kept calibrated', 'someone who acts on it'],
  ['an update rule for every refit', 'a named owner for changes', 'a version history'],
  ['a record of every material', 'data kept after demolition', 'a market for reused parts'],
];
const needs = NEEDS.map((items, p) => {
  const g = svg('g', {}, panel);
  text(g, 36, 118, PH[p].name, 'pu', { style: 'font-size:40px;font-weight:800' });
  items.forEach((s, i) => {
    ICON.check(svg('g', { transform: `translate(54 ${190 + i * 76})` }, g), C.teal, 18);
    text(g, 88, 200 + i * 76, s, 't30i', { style: 'font-weight:600' });
  });
  return g;
});
const ruleCard = svg('g', {}, root);
svg('rect', { x: 0, y: 0, width: 540, height: 70, rx: 18, fill: C.purple }, ruleCard);
text(ruleCard, 26, 45, 'No refit closes until the twin is updated', 'wh', { style: 'font-size:26px;font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Creation', end: 4.6 },
  { name: 'Operation', end: 8.4 },
  { name: 'Evolution', end: 14.0 },
  { name: 'Retirement', end: 18.6 },
];
const PT = [0.2, 4.8, 8.6, 14.2];

function render(t) {
  root.setAttribute('opacity', E.p(t, 0, 0.4));   // fade in from the blank poster, so the first clip doesn't pop
  tl.setAttribute('opacity', E.p(t, 0.1, 0.5));
  const phase = t < PT[1] ? 0 : t < PT[2] ? 1 : t < PT[3] ? 2 : 3;

  // the year and the playhead
  let yr;
  if (t < 1.4) yr = 1972;
  else if (t < PT[1]) yr = 2026;
  else if (t < PT[2]) yr = Math.round(E.lerp(2026, 2034, E.p(t, PT[1] + 0.3, 3.0)));
  else if (t < PT[3]) yr = 2035;
  else yr = Math.round(E.lerp(2035, 2068, E.p(t, PT[3] + 0.2, 1.6)));
  yearT.textContent = String(yr);
  const hx = X(Math.max(2022, yr === 1972 ? 2022 : yr));
  past.setAttribute('d', yr >= 2026 ? `M${X(2026)} ${TY} H${hx}` : '');
  attr(head, { cx: hx, cy: TY, opacity: E.p(t, 0.4, 0.4) });
  PH.forEach((p, i) => {
    p.g.setAttribute('opacity', E.p(t, PT[i] + (i ? 0.2 : 1.4), 0.4));
    p.lbl.setAttribute('class', 't30i mid' + (i === phase ? ' pu' : ''));
  });

  // 1 · the building exists; the twin is made from a scan
  const physA = E.p(t, 0.2, 0.5) * (1 - 0.82 * E.p(t, 15.0, 1.0));
  phys.g.setAttribute('opacity', physA);
  physLbl.setAttribute('opacity', physA);
  phys.spin(t * 200 * (t < 15 ? 1 : 0)); twin.spin(t * 200);
  const sk = E.p(t, 1.8, 1.4, E.inOut);
  attr(scan, { x1: 160, x2: 440, y1: E.lerp(160, 430, sk), y2: E.lerp(160, 430, sk), opacity: sk > 0 && sk < 1 ? 1 : 0 });
  const tk = E.p(t, 2.2, 1.6, E.out);
  twinWrap.setAttribute('opacity', tk);
  twinLbl.setAttribute('opacity', tk);
  twinLbl.textContent = phase === 3 ? 'its twin: the materials record' : 'its twin';

  // match: rises at creation, drops after the refit, recovers with the rule
  let m = 97 * E.p(t, 2.4, 1.6);
  if (t > 10.0) m = E.lerp(97, 71, E.p(t, 10.0, 0.8));
  if (t > 12.4) m = E.lerp(71, 99, E.p(t, 12.4, 0.8));
  const low = m < 90 && t > 10;
  attr(gBar, { width: Math.max(0, 2 * m), fill: low ? C.amber : C.teal });
  gVal.textContent = Math.round(m) + '%';
  gauge.setAttribute('opacity', E.p(t, 2.4, 0.4) * (1 - E.p(t, 14.4, 0.4)));

  // 2 · live data runs while it operates
  if (t > PT[1] && t < 14.4) flowPackets(flow, (t - PT[1]) % 1.8, 0, k => cubicAt(FP, k), { gap: 0.5, dur: 1.0, rotate: false });
  else flow.forEach(p => p.setAttribute('opacity', 0));

  // 3 · the refit: the building changes, the twin does not, until the rule
  setGrow(extP, E.p(t, 9.0, 1.0, E.out));
  setGrow(extT, E.p(t, 12.6, 0.8, E.out));
  missing.setAttribute('opacity', E.p(t, 10.2, 0.4) * (1 - E.p(t, 12.4, 0.3)));
  reveal(ruleCard, E.p(t, 11.6, 0.5, E.out) * (1 - E.p(t, 14.2, 0.3)), 10, `translate(${PX + 40} ${PY + PHt + 16})`);

  // 4 · retirement: the building goes, the twin says what can be reused
  mats.forEach((g, i) => reveal(g, E.p(t, 16.0 + i * 0.4, 0.4, E.out), 10, `translate(300 ${180 + i * 74})`));
  reuse.setAttribute('opacity', E.p(t, 17.4, 0.4));

  // the panel follows the phase
  panel.setAttribute('opacity', E.p(t, 0.8, 0.5));
  needs.forEach((g, i) => {
    const a = E.p(t, PT[i] + (i ? 0.3 : 1.0), 0.4) * (i < 3 ? 1 - E.p(t, PT[i + 1], 0.25) : 1);
    reveal(g, a, 8);
  });
}

Stage.scene({ clips, render });
