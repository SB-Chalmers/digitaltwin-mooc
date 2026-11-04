// M03 · Four jobs for AI — Video 3.4 ("Four jobs").
// Four things machine learning does for Sam and Alex, all in the "model and analyse" layer:
// spot AHU-2's fan vibration creeping before a bearing fails; forecast Monday morning's heat demand;
// a surrogate that answers a Lab 3 airflow what-if in seconds; and computer vision on a plant-room scan.
// Clips: 1 four jobs; 2 anomaly; 3 forecast; 4 surrogate; 5 scan.
const root = $('root');
const CW = 660, CHh = 300;
const POS = [[40, 20], [720, 20], [40, 340], [720, 340]];
const JOBS = [['SPOTTING WHAT’S UNUSUAL', 'anomaly detection'], ['FORECASTING', 'Monday’s heat demand'], ['FAST STAND-INS', 'surrogate models'], ['READING THE REAL WORLD', 'computer vision on scans']];
const cards = JOBS.map(([h, s], i) => {
  const g = svg('g', { transform: `translate(${POS[i][0]} ${POS[i][1]})` }, root);
  const bg = card(g, CW, CHh);
  text(g, 28, 48, h, 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.ink}` });
  if (i !== 3) text(g, 28, 80, s, 't24'); else text(g, 28, 80, 'computer vision', 't24');
  const body = svg('g', {}, g);
  return { g, bg, body };
});
// ---------------------------------------------------------------- 1 anomaly: fan vibration leaves its normal band
const A1 = cards[0].body, ax = i => 40 + i * 5.6, ay = v => 300 - v * 120;
svg('rect', { x: 40, y: ay(1.25), width: 560, height: ay(0.55) - ay(1.25), rx: 8, fill: C.tealLt }, A1);
text(A1, 52, ay(0.55) + 28, 'normal, learned', '', { style: `font-size:20px;font-weight:700;fill:${C.teal}` });
let sd = 3; const r1 = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
const vib = Array.from({ length: 101 }, (_, i) => [ax(i), ay(0.9 + (r1() - 0.5) * 0.4 + (i > 70 ? (i - 70) * 0.02 : 0))]);
const vLine = svg('path', { d: '', fill: 'none', stroke: C.purple, 'stroke-width': 4, 'stroke-linejoin': 'round' }, A1);
const flag = svg('g', {}, A1);
svg('rect', { x: 0, y: 0, width: 320, height: 52, rx: 14, fill: C.amber }, flag);
text(flag, 18, 34, 'AHU-2 fan: service soon', '', { style: `font-size:22px;font-weight:800;fill:${C.ink}` });
// ---------------------------------------------------------------- 2 forecast: heat demand Monday, start time
const A2 = cards[1].body, bx = h => 50 + h * 23, by = v => 260 - v * 140;
const dem = h => 0.15 + 0.75 * Math.exp(-((h - 7.5) ** 2) / 6) + 0.25 * Math.exp(-((h - 14) ** 2) / 20);
svg('line', { x1: 50, y1: 260, x2: 50 + 24 * 23, y2: 260, stroke: C.hair, 'stroke-width': 3 }, A2);
[0, 6, 12, 18, 24].forEach(h => text(A2, bx(h), 286, String(h).padStart(2, '0') + ':00', 'mid t24', { style: 'font-size:18px' }));
const fc = Array.from({ length: 49 }, (_, i) => [bx(i / 2), by(dem(i / 2))]);
const fLine = svg('path', { d: '', fill: 'none', stroke: C.purple, 'stroke-width': 5, 'stroke-dasharray': '10 8', 'stroke-linecap': 'round' }, A2);
const start = svg('g', {}, A2);
svg('line', { x1: bx(5.67), y1: 110, x2: bx(5.67), y2: 260, stroke: C.teal, 'stroke-width': 4 }, start);
chip(start, bx(5.67) + 120, 128, 'heating on 05:40', { size: 22, fill: C.tealLt, color: C.teal });
// ---------------------------------------------------------------- 3 surrogate: hours vs seconds
const A3 = cards[2].body;
text(A3, 28, 140, 'Lab 3 what-if', 't30i', { style: 'font-weight:700' });
const simBar = svg('rect', { x: 28, y: 170, width: 0, height: 40, rx: 10, fill: C.hair }, A3);
text(A3, 28, 240, 'airflow simulation', 't24', { style: 'font-size:20px' });
const simT = text(A3, 600, 200, '3 hours', 'end', { style: `font-size:26px;font-weight:800;fill:${C.muted}` });
const surBar = svg('rect', { x: 28, y: 252, width: 0, height: 40, rx: 10, fill: C.purple }, A3);
const surT = text(A3, 28, 282, '', '', { style: `font-size:26px;font-weight:800;fill:${C.purple}` });
text(A3, 420, 140, 'trained on a few', 't24', { style: 'font-size:20px' });
text(A3, 420, 164, 'hundred simulation runs', 't24', { style: 'font-size:20px' });
// ---------------------------------------------------------------- 4 scan: point cloud, recognised parts
const A4 = cards[3].body;
let sd2 = 9; const r2 = () => (sd2 = (sd2 * 16807) % 2147483647) / 2147483647;
const PARTS = [
  { x: 40, y: 110, w: 330, h: 50, lbl: 'duct' }, { x: 60, y: 190, w: 140, h: 90, lbl: 'AHU' }, { x: 240, y: 230, w: 260, h: 24, lbl: 'pipe' },
];
const cloudPts = [];
PARTS.forEach(P => { for (let i = 0; i < 70; i++) cloudPts.push([P.x + r2() * P.w, P.y + r2() * P.h]); });
for (let i = 0; i < 60; i++) cloudPts.push([30 + r2() * 480, 100 + r2() * 190]);
const ptsG = svg('g', { fill: C.muted }, A4);
const dotsEls = cloudPts.map(([x, y]) => svg('circle', { cx: x, cy: y, r: 3 }, ptsG));
const boxes = PARTS.map(P => {
  const g = svg('g', {}, A4);
  svg('rect', { x: P.x - 6, y: P.y - 6, width: P.w + 12, height: P.h + 12, rx: 8, fill: 'none', stroke: C.purple, 'stroke-width': 4 }, g);
  chip(g, P.x + P.w - 30, P.y - 6, P.lbl, { size: 18, fill: C.purple, color: '#FFFFFF' });
  return g;
});
const repl = svg('g', {}, A4);
text(repl, 632, 80, 'instead of drawings_2008.pdf', 'end', { style: `font-size:22px;font-weight:700;fill:${C.purple}` });

const clips = [{ name: 'Four jobs', end: 2.6 }, { name: 'Anomaly', end: 7.4 }, { name: 'Forecast', end: 11.6 }, { name: 'Surrogate', end: 15.8 }, { name: 'Scan', end: 20.0 }];
const T0 = [3.0, 8.0, 12.2, 16.4];
function render(t) {
  cards.forEach((c, i) => {
    reveal(c.g, E.p(t, 0.2 + i * 0.3, 0.5, E.out), 16, `translate(${POS[i][0]} ${POS[i][1]})`);
    const on = t >= T0[i] - 0.2;
    c.bg.setAttribute('stroke', on && t < T0[i] + 4.2 ? C.purple : C.hair);
    c.bg.setAttribute('stroke-width', on && t < T0[i] + 4.2 ? 3 : 2);
    c.body.setAttribute('opacity', E.p(t, T0[i] - 0.2, 0.4));
  });
  attr(vLine, { d: polyPartial(vib, E.p(t, T0[0], 3.0, E.lin)) });
  reveal(flag, E.p(t, T0[0] + 3.0, 0.5, E.out), 8, 'translate(300 248)');
  attr(fLine, { d: polyPartial(fc, E.p(t, T0[1], 2.2, E.lin)) });
  start.setAttribute('opacity', E.p(t, T0[1] + 2.4, 0.5));
  const ks = E.p(t, T0[2], 1.0), kq = E.p(t, T0[2] + 1.4, 0.5);
  simBar.setAttribute('width', 440 * ks); simT.setAttribute('opacity', ks);
  surBar.setAttribute('width', 8 + 14 * kq); surT.setAttribute('x', 64); surT.textContent = kq > 0.1 ? '2 seconds' : '';
  surT.setAttribute('y', 282);
  dotsEls.forEach((d, i) => d.setAttribute('opacity', E.p(t, T0[3] + (i % 40) * 0.02, 0.3)));
  boxes.forEach((b, i) => b.setAttribute('opacity', E.p(t, T0[3] + 1.4 + i * 0.5, 0.4)));
  repl.setAttribute('opacity', E.p(t, T0[3] + 3.0, 0.5));
}
Stage.scene({ clips, render });
