// M03 · Is the reading true? — Video 3.3 ("Is the reading true?"); clip 1 is reused in spirit in 3.4.
// A sensor from 2015 that nobody calibrated slowly drifts from the truth and still looks normal. A sensor in the wrong
// spot reads its corner, not the room. So before connecting anything, Sam walks the building.
// Clips: 1 drift; 2 placement; 3 Sam's pilot checklist.
const root = $('root');
// ---------------------------------------------------------------- drift chart
const CH = { x: 90, y: 60, w: 700, h: 420 };
const yr = v => CH.x + (v - 2015) / 11 * CH.w, tv = v => CH.y + CH.h - (v - 18) / 6 * CH.h;
const chart = svg('g', {}, root);
card(chart, CH.w + 200, CH.h + 150, { x: CH.x - 70, y: CH.y - 40 });
svg('line', { x1: CH.x, y1: CH.y + CH.h, x2: CH.x + CH.w, y2: CH.y + CH.h, stroke: C.hair, 'stroke-width': 3 }, chart);
[2015, 2018, 2021, 2024, 2026].forEach(y => text(chart, yr(y), CH.y + CH.h + 40, String(y), 'mid t24'));
[19, 21, 23].forEach(v => text(chart, CH.x - 16, tv(v) + 8, v + '°', 'end t24'));
text(chart, CH.x, CH.y - 6, 'LAB 3 · TEMPERATURE, YEARLY AVERAGE', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const N = 120, truth = [], reading = [];
for (let i = 0; i <= N; i++) { const y = 2015 + 11 * i / N; truth.push([yr(y), tv(21 + 0.15 * Math.sin(i * 0.9))]); reading.push([yr(y), tv(21 + 0.15 * Math.sin(i * 0.9) + 0.14 * (y - 2015))]); }
const tLine = svg('path', { d: '', fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-dasharray': '3 10', 'stroke-linecap': 'round' }, root);
const rLine = svg('path', { d: '', fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round' }, root);
const tLbl = svg('g', {}, root); text(tLbl, 0, 0, 'what the room really is', '', { style: `font-size:24px;font-weight:700;fill:${C.teal}` });
const rLbl = svg('g', {}, root); text(rLbl, 0, 0, 'what the sensor says', '', { style: `font-size:24px;font-weight:700;fill:${C.purple}` });
const gapG = svg('g', {}, root);
svg('line', { x1: 0, y1: tv(21), x2: 0, y2: tv(22.54), stroke: C.amber, 'stroke-width': 5 }, gapG);
text(gapG, 16, tv(21.9), '1.5° off', '', { style: `font-size:30px;font-weight:800;fill:${C.ink}` });
const note = svg('g', {}, root);
text(note, 0, 0, '…and it still looks completely normal on the dashboard.', 't30i', { style: 'font-weight:600' });
// ---------------------------------------------------------------- placement
const plan = svg('g', {}, root);
card(plan, 460, 560, { x: 0, y: 0 });
text(plan, 30, 50, 'LAB 3 · WHERE THE SENSOR IS', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
svg('rect', { x: 40, y: 80, width: 380, height: 300, rx: 8, fill: C.surface, stroke: C.muted, 'stroke-width': 4 }, plan);
svg('rect', { x: 80, y: 74, width: 140, height: 12, fill: '#BFE0F5' }, plan);                 // window
text(plan, 150, 108, 'window', 'mid t24', { style: 'font-size:20px' });
svg('rect', { x: 300, y: 300, width: 80, height: 40, rx: 6, fill: '#FFFFFF', stroke: C.teal, 'stroke-width': 3 }, plan);   // diffuser
text(plan, 340, 362, 'supply', 'mid t24', { style: 'font-size:20px' });
const P3 = [{ x: 150, y: 140, v: '24.5°', tag: 'by the window' }, { x: 230, y: 230, v: '22.0°', tag: 'the room' }, { x: 340, y: 280, v: '17.5°', tag: 'by the supply' }];
const pins = P3.map((p, i) => {
  const g = svg('g', {}, plan);
  svg('circle', { cx: p.x, cy: p.y, r: 12, fill: i === 1 ? C.teal : C.amber, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
  text(g, 50 + 0, 430 + i * 40, `${p.v}  ${p.tag}`, '', { style: `font-size:26px;font-weight:700;fill:${i === 1 ? C.teal : C.ink}` });
  return g;
});
// ---------------------------------------------------------------- Sam's checklist
const list = svg('g', {}, root);
card(list, 460, 560, { x: 0, y: 0, stroke: C.teal, 'stroke-width': 3 });
const sa = svg('g', { transform: 'translate(70 70)' }, list); samAvatar(sa, { r: 40 });
text(list, 130, 62, 'Before connecting', '', { style: `font-size:28px;font-weight:800;fill:${C.ink}` });
text(list, 130, 94, 'anything, walk it', 't24');
const ITEMS = ['Check what’s where', 'Calibrate the ones', 'that matter', 'Move the badly placed', 'Add where there’s none'];
const IT = [['Check what’s where'], ['Calibrate what matters'], ['Move the badly placed'], ['Add where there’s none']];
const items = IT.map(([s], i) => {
  const g = svg('g', { transform: `translate(40 ${170 + i * 70})` }, list);
  ICON.check(g, C.teal, 18); text(g, 34, 10, s, 't30i', { style: 'font-size:28px;font-weight:600' });
  return g;
});
svg('rect', { x: 24, y: 450, width: 412, height: 84, rx: 14, fill: C.tealLt }, list);
text(list, 230, 486, '~20 points on AHU-2 and', 'mid', { style: `font-size:24px;font-weight:700;fill:${C.teal}` });
text(list, 230, 518, 'Labs 1–6, not all 400', 'mid', { style: `font-size:24px;font-weight:700;fill:${C.teal}` });

const clips = [{ name: 'Drift', end: 7.0 }, { name: 'Placement', end: 11.6 }, { name: 'Sam’s checklist', end: 16.0 }];
function render(t) {
  reveal(chart, E.p(t, 0.2, 0.5, E.out), 14);
  const k = E.p(t, 0.9, 3.6, E.lin);
  const fix = E.p(t, 14.6, 0.8);
  const rd = reading.map(([x, y], i) => [x, i === reading.length - 1 ? E.lerp(y, truth[i][1], fix) : y]);
  attr(tLine, { d: polyPartial(truth, k) }); attr(rLine, { d: polyPartial(rd, k) });
  reveal(tLbl, E.p(t, 4.2, 0.5, E.out), 8, `translate(${yr(2017)} ${tv(20.3)})`);
  reveal(rLbl, E.p(t, 4.4, 0.5, E.out), 8, `translate(${yr(2019.5)} ${tv(22.4)})`);
  gapG.setAttribute('transform', `translate(${yr(2026)} 0)`);
  gapG.setAttribute('opacity', E.p(t, 4.8, 0.5) * (1 - fix));
  reveal(note, E.p(t, 5.8, 0.6, E.out) * (1 - fix), 8, 'translate(40 660)');
  const kp = E.p(t, 7.4, 0.6, E.out), kl = E.p(t, 12.0, 0.6, E.out);
  reveal(plan, kp * (1 - kl), 20, 'translate(960 20)');
  pins.forEach((p, i) => p.setAttribute('opacity', E.p(t, 8.4 + i * 0.9, 0.4)));
  reveal(list, kl, 20, 'translate(960 20)');
  items.forEach((it, i) => it.setAttribute('opacity', E.p(t, 12.8 + i * 0.4, 0.3)));
}
Stage.scene({ clips, render });
