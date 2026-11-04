// M04 · One meter, two views — video 4.3, slide "One meter, two views".
// The same heat meters, at two scales. Alex looks at the chemistry building every minute, down to
// AHU-2, because that's how you find a fault. Sam sums the meters per building per hour. Robin gets
// one number per building per hour on the city's map, and the January peak that sizes the network.
// Room-level detail stays on campus.
// Clips: 1 Alex's view; 2 Sam sums it; 3 Robin's view; 4 room detail stays home.

const root = $('root');

// ---------------------------------------------------------------- Alex's view (left card)
const AX = 30, AY = 30, AW = 640, AH = 560;
const alexCard = svg('g', { transform: `translate(${AX} ${AY})` }, root);
card(alexCard, AW, AH);
{ const a = svg('g', { transform: 'translate(56 60)' }, alexCard); alexAvatar(a, { r: 32 }); }
text(alexCard, 104, 54, 'Alex', 't30i', { style: 'font-weight:800' });
text(alexCard, 104, 86, 'chemistry building, every minute', 't24');
const CH = { x: 40, y: 150, w: 560, h: 300 };
const chart = svg('g', { transform: `translate(${CH.x} ${CH.y})` }, alexCard);
svg('line', { x1: 0, y1: CH.h, x2: CH.w, y2: CH.h, stroke: C.hair, 'stroke-width': 2 }, chart);
['00', '06', '12', '18', '24'].forEach((s, i) => text(chart, i * CH.w / 4, CH.h + 34, s, 'mid t24'));
text(chart, 0, -16, 'heat, kW', 't24', { style: 'font-weight:700' });
// a day of minute readings: night setback, morning ramp, labs during the day, a short AHU-2 spike
let seed = 3; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const N = 24 * 30, pts = [];
for (let i = 0; i <= N; i++) {
  const hr = i / N * 24;
  let v = 0.32 + 0.38 * E.clamp((hr - 5.5) / 2) - 0.3 * E.clamp((hr - 19) / 2);
  v += 0.06 * Math.sin(hr * 2.1) + (rnd() - 0.5) * 0.09;
  if (hr > 14.1 && hr < 14.6) v += 0.18;                         // the fault Alex looks for
  pts.push([i / N * CH.w, CH.h - v * CH.h * 0.95]);
}
const curve = svg('path', { fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-linejoin': 'round' }, chart);
const spike = svg('g', {}, chart);
{
  const x = 14.35 / 24 * CH.w;
  svg('circle', { cx: x, cy: 70, r: 26, fill: 'none', stroke: C.amber, 'stroke-width': 4 }, spike);
  chip(spike, x + 90, 36, 'AHU-2', { size: 24, fill: C.amberLt, color: C.ink });
}
// hourly bars
const bars = [...Array(24)].map((_, h) => {
  const seg = pts.filter(p => p[0] >= h / 24 * CH.w && p[0] < (h + 1) / 24 * CH.w);
  const avg = seg.reduce((a, p) => a + p[1], 0) / seg.length;
  const b = svg('rect', { x: h / 24 * CH.w + 3, width: CH.w / 24 - 6, rx: 3, fill: C.purp[0] }, chart);
  return { b, top: avg };
});
const lock = svg('g', {}, alexCard);
{
  svg('rect', { x: 40, y: 486, width: 560, height: 56, rx: 14, fill: C.surface }, lock);
  ICON.lock(svg('g', { transform: 'translate(72 516)' }, lock));
  text(lock, 100, 524, 'room-level detail stays on campus', 't24', { style: `fill:${C.ink};font-weight:700` });
}

// ---------------------------------------------------------------- Sam in the middle
const sam = svg('g', {}, root);
{
  const a = svg('g', { transform: 'translate(780 230)' }, sam);
  if (typeof samAvatar === 'function') samAvatar(a, { r: 44 }); else ICON.person(a, C.teal, 1.4);
  text(sam, 780, 310, 'Sam', 'mid t30i', { style: 'font-weight:800' });
  text(sam, 780, 350, 'sums the meters', 'mid t24');
  text(sam, 780, 380, 'per building,', 'mid t24');
  text(sam, 780, 410, 'per hour', 'mid t24');
}
const arrow = svg('path', { fill: 'none', stroke: C.teal, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-dasharray': '2 12' }, root);
const ARR = [[690, 470], [760, 470], [820, 470], [880, 470]];

// ---------------------------------------------------------------- Robin's view (right card)
const RX = 900, RY = 30, RW = 500, RH = 560;
const robinCard = svg('g', { transform: `translate(${RX} ${RY})` }, root);
card(robinCard, RW, RH);
{ const a = svg('g', { transform: 'translate(56 60)' }, robinCard); if (typeof robinAvatar === 'function') robinAvatar(a, { r: 32 }); else ICON.person(a, C.amber); }
text(robinCard, 104, 54, 'Robin', 't30i', { style: 'font-weight:800' });
text(robinCard, 104, 86, 'per building, per hour', 't24');
const mapWrap = svg('g', {}, robinCard);
const clipR = svg('clipPath', { id: 'robinMap' }, root); svg('rect', { x: 0, y: 0, width: 440, height: 300, rx: 12 }, clipR);
const mapG = svg('g', { transform: 'translate(30 130)' }, mapWrap);
const mapIn = svg('g', { 'clip-path': 'url(#robinMap)' }, mapG);
svg('rect', { width: 440, height: 300, fill: '#F3F6F4' }, mapIn);
const D = district(svg('g', { transform: 'translate(-476 -190) scale(0.9)' }, mapIn));
D.L.bg.setAttribute('opacity', 0); D.L.meters.setAttribute('opacity', 0);
// hourly value per campus building, chemistry the highest
D.campusB.forEach(b => b.el.setAttribute('fill', lerpColor(C.purpleLt, C.purple, Math.min(1, b.v / 3))));
const peak = svg('g', { transform: 'translate(30 460)' }, robinCard);
{
  svg('rect', { width: 440, height: 74, rx: 14, fill: C.purple }, peak);
  text(peak, 22, 48, 'January peak: 5.8 MW, 08:00', 'wh', { style: 'font-size:28px;font-weight:700' });
}
const caption = svg('g', {}, root);
text(caption, 0, 0, 'Same meters. Two views, at two scales.', 't36');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Alex’s view', end: 5.0 },
  { name: 'Sam sums it', end: 9.6 },
  { name: 'Robin’s view', end: 14.0 },
  { name: 'Room detail stays home', end: 17.5 },
];

function render(t) {
  reveal(alexCard, E.p(t, 0, 0.5, E.out), 14, `translate(${AX} ${AY})`);
  const kc = E.p(t, 0.6, 2.6, E.lin), sum = E.p(t, 6.4, 1.6);
  curve.setAttribute('d', polyPartial(pts, kc));
  curve.setAttribute('opacity', 1 - 0.75 * sum);
  spike.setAttribute('opacity', E.p(t, 3.4, 0.4) * (1 - sum));
  bars.forEach((r, h) => {
    const k = E.p(t, 6.4 + h * 0.05, 0.5);
    attr(r.b, { y: E.lerp(CH.h, r.top, k), height: Math.max(0, (CH.h - r.top) * k), opacity: k });
  });
  reveal(sam, E.p(t, 5.3, 0.5, E.out), 10);
  arrow.setAttribute('d', polyPartial(ARR, E.p(t, 7.6, 0.8)));
  arrow.setAttribute('opacity', 1);
  reveal(robinCard, E.p(t, 9.9, 0.6, E.out), 14, `translate(${RX} ${RY})`);
  D.campusB.forEach((b, i) => b.el.setAttribute('opacity', E.p(t, 10.6 + i * 0.05, 0.4)));
  reveal(peak, E.p(t, 12.2, 0.5, E.out), 10, 'translate(30 460)');
  reveal(lock, E.p(t, 14.4, 0.5, E.out), 8);
  reveal(caption, E.p(t, 15.6, 0.6, E.out), 10, 'translate(30 660)');
}

Stage.scene({ clips, render });
