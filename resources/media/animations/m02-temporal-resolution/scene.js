// M02 · Temporal resolution — slide M02_S07.
// One day of the chemistry building's electricity, recorded three ways. Each resolution answers one of
// Alex's questions; AHU-2's three-minute start-up surge (an early sign of a failing bearing) shows what
// each can and cannot see, and what each costs to keep.
// Clips: 1 every second; 2 every 15 minutes; 3 once a day; 4 AHU-2's surge; 5 the rule.

const root = $('root');

// ---------------------------------------------------------------- the day
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const N = 1440;                                   // one sample per minute is plenty to draw "per second"
const noise = Array.from({ length: N + 1 }, () => rnd() - 0.5);
const base = h => 0.16 + 0.38 / (1 + Math.exp(-(h - 7.2) * 2.2)) - 0.36 / (1 + Math.exp(-(h - 18.5) * 1.8)) + 0.05 * Math.sin(h * 1.3);
const SPIKE = 14.05;
const power = i => {
  const h = i / 60;
  return base(h) + 0.07 * noise[i] + (h > SPIKE && h < SPIKE + 0.05 ? 0.42 : 0);
};

// ---------------------------------------------------------------- rows
const RX = 470, RW = 1210, RH = 150;
const ROWS = [
  { y: 14, count: '86 400', unit: 'a day · 31.5 M rows a year', use: 'Is AHU-2 failing?', verdict: 'visible' },
  { y: 204, count: '96', unit: 'a day · 35 040 rows a year', use: 'When is our peak?', verdict: 'blurred' },
  { y: 394, count: '1', unit: 'a day · 365 rows a year', use: 'Is monthly use down?', verdict: 'gone' },
];
const X = h => RX + h / 24 * RW;
ROWS.forEach((r, i) => {
  r.Y = v => r.y + RH - v * RH;
  r.label = svg('g', {}, root);
  text(r.label, 40, r.y + 52, r.count, 'h1 pu', { style: 'font-size:52px' });
  text(r.label, 40, r.y + 88, r.unit, 't24');
  text(r.label, 40, r.y + 136, r.use, 't30i', { style: 'font-weight:700' });
  r.frame = svg('g', {}, root);
  svg('path', { d: `M${RX} ${r.y + RH} H${RX + RW}`, stroke: C.hair, 'stroke-width': 2 }, r.frame);
  r.plot = svg('g', {}, root);
});
const axis = svg('g', {}, root);
[0, 6, 12, 18, 24].forEach(h => text(axis, X(h), ROWS[2].y + RH + 32, String(h).padStart(2, '0') + ':00', 't24 mid'));

// row 1: every second
const line1 = svg('path', { fill: 'none', stroke: C.purple, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, ROWS[0].plot);
const P1 = Array.from({ length: N + 1 }, (_, i) => [X(i / 60), ROWS[0].Y(power(i))]);

// row 2: 15-minute averages
const bars2 = [];
for (let q = 0; q < 96; q++) {
  let s = 0; for (let i = q * 15; i < q * 15 + 15; i++) s += power(i);
  const v = s / 15, x = X(q / 4);
  bars2.push({ v, el: svg('rect', { x: x + 1.5, width: RW / 96 - 3, fill: C.purp[0], rx: 2 }, ROWS[1].plot) });
}
// row 3: the daily total
let mean = 0; for (let i = 0; i < N; i++) mean += power(i); mean /= N;
const bar3 = svg('rect', { x: RX + 2, width: RW - 4, rx: 6, fill: C.purp[0] }, ROWS[2].plot);

// ---------------------------------------------------------------- the chiller start-up
const band = svg('rect', { x: X(SPIKE) - 14, y: ROWS[0].y - 6, width: 28 + (X(SPIKE + 0.05) - X(SPIKE)), height: ROWS[2].y + RH - ROWS[0].y + 12, rx: 14, fill: C.amber, opacity: 0 }, root);
const spikeLbl = svg('g', {}, root);
text(spikeLbl, X(SPIKE) - 30, ROWS[0].y + 36, 'AHU-2 start-up surge', 't30i end halo', { style: 'font-weight:700' });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Choose the coarsest resolution that still answers the question.', 't36 pu');
const verdicts = ROWS.map((r, i) => {
  const g = svg('g', {}, root);
  const icon = i === 0 ? ICON.check(g, C.teal, 20) : i === 1 ? ICON.question(g, 20) : ICON.cross(g, C.amber, 20);
  icon.setAttribute('transform', 'translate(0 -10)');
  text(g, 30, 0, r.verdict, 't30i halo', { style: 'font-weight:700' });
  return { g, x: X(SPIKE + 0.05) + 34, y: r.y + 50 };
});

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Every second', end: 3.4 },
  { name: 'Every 15 minutes', end: 6.4 },
  { name: 'Once a day', end: 9.0 },
  { name: 'AHU-2’s start-up surge', end: 11.8 },
  { name: 'The rule', end: 14.0 },
];

function render(t) {
  const starts = [0.1, 3.5, 6.5];
  ROWS.forEach((r, i) => {
    reveal(r.label, E.p(t, starts[i], 0.5, E.out), 14);
    r.frame.setAttribute('opacity', E.p(t, starts[i], 0.4));
  });
  axis.setAttribute('opacity', E.p(t, 0.2, 0.4));
  line1.setAttribute('d', polyPartial(P1, E.p(t, 0.5, 2.6, E.inOut)));

  bars2.forEach((b, q) => {
    const k = E.p(t, 3.9 + q * 0.018, 0.5, E.out), h = b.v * RH * k;
    attr(b.el, { y: ROWS[1].y + RH - h, height: Math.max(0, h) });
  });
  const k3 = E.p(t, 6.9, 0.9, E.out), h3 = mean * RH * k3;
  attr(bar3, { y: ROWS[2].y + RH - h3, height: Math.max(0, h3) });

  band.setAttribute('opacity', 0.22 * E.p(t, 9.1, 0.5));
  reveal(spikeLbl, E.p(t, 9.3, 0.5, E.out), 10);
  reveal(rule, E.p(t, 12.0, 0.5, E.out), 10, 'translate(40 660)');
  verdicts.forEach((v, i) => reveal(v.g, E.p(t, 9.8 + i * 0.5, 0.45, E.out), 10, `translate(${v.x} ${v.y})`));
}

Stage.scene({ clips, render });
