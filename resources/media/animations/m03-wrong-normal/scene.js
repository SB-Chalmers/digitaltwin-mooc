// M03 · The wrong normal — Video 3.4 ("The wrong normal").
// Trained on two years of readings from a sensor slowly drifting low, the model's "normal" is wide: it learned the drift
// as normal. A real fault that adds a degree only brings the reading back inside that band and isn't flagged. Trained on calibrated data, the band is tight
// and the same fault stands out.
// Clips: 1 learning from drifted data; 2 a real fault, missed; 3 the same fault, on calibrated data.
const root = $('root');
function panel(y, title) {
  const g = svg('g', { transform: `translate(40 ${y})` }, root);
  card(g, 1360, 300);
  text(g, 30, 46, title, 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.ink}` });
  return g;
}
const X = i => 60 + i * 9.6, N = 100, FAULT = 82;
function series(drift, seed) {
  let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: N + 1 }, (_, i) => 18 + 0.25 * Math.sin(i * 0.6) + (r() - 0.5) * 0.25 + (drift ? -Math.min(i, FAULT) * 0.018 : 0) + (i > FAULT ? (i - FAULT) * 0.06 : 0));
}
const Y = v => 280 - (v - 16.1) * 62;
function chart(g, data, band, col) {
  svg('rect', { x: X(0), y: Y(band[1]), width: X(FAULT) - X(0), height: Y(band[0]) - Y(band[1]), rx: 8, fill: col === C.teal ? C.tealLt : C.purpleLt }, g);
  const ext = svg('rect', { x: X(FAULT), y: Y(band[1]), width: X(N) - X(FAULT), height: Y(band[0]) - Y(band[1]), rx: 8, fill: col === C.teal ? C.tealLt : C.purpleLt, opacity: 0.6, 'stroke-dasharray': '6 6', stroke: C.hair }, g);
  const line = svg('path', { d: '', fill: 'none', stroke: C.ink, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  const pts = data.map((v, i) => [X(i), Y(v)]);
  text(g, X(2), Y(band[0]) + 26, 'what the model learned is normal', '', { style: `font-size:22px;font-weight:700;fill:${col}` });
  return { line, pts, ext };
}
const topP = panel(10, 'TRAINED ON THE DRIFTED 2015 SENSORS (SLOWLY READING LOW)');
const botP = panel(340, 'TRAINED ON CALIBRATED SENSORS');
const dA = series(true, 5), dB = series(false, 5);
const cA = chart(topP, dA, [16.3, 18.6], C.purple);
const cB = chart(botP, dB, [17.6, 18.45], C.teal);
const fA = svg('g', {}, topP), fB = svg('g', {}, botP);
svg('rect', { width: 300, height: 76, rx: 14, fill: C.surface }, fA);
text(fA, 20, 32, 'Fault: +1 °C', '', { style: `font-size:24px;font-weight:800;fill:${C.ink}` });
text(fA, 20, 62, 'looks normal · missed', '', { style: `font-size:22px;font-weight:600;fill:${C.muted}` });
svg('rect', { width: 300, height: 76, rx: 14, fill: C.amber }, fB);
text(fB, 20, 32, 'Fault: +1 °C', '', { style: `font-size:24px;font-weight:800;fill:${C.ink}` });
text(fB, 20, 62, 'unusual · check AHU-2', '', { style: `font-size:22px;font-weight:600;fill:${C.ink}` });

const clips = [{ name: 'Learning from drifted data', end: 5.0 }, { name: 'A real fault, missed', end: 9.0 }, { name: 'The same fault, calibrated', end: 14.0 }];
function render(t) {
  topP.setAttribute('opacity', E.p(t, 0.1, 0.5));
  const k1 = E.p(t, 0.6, 3.6, E.lin) * FAULT / N, k2 = FAULT / N + E.p(t, 5.4, 2.2, E.lin) * (1 - FAULT / N);
  const ka = Math.max(k1, t > 5.4 ? k2 : 0);
  attr(cA.line, { d: polyPartial(cA.pts, ka) });
  cA.ext.setAttribute('opacity', 0.6 * E.p(t, 5.2, 0.4));
  reveal(fA, E.p(t, 7.8, 0.5, E.out), 8, 'translate(1040 110)');
  reveal(botP, E.p(t, 9.4, 0.6, E.out), 20, 'translate(40 340)');
  attr(cB.line, { d: polyPartial(cB.pts, E.p(t, 9.8, 3.0, E.lin)) });
  cB.ext.setAttribute('opacity', 0.6 * E.p(t, 10.6, 0.4));
  reveal(fB, E.p(t, 12.9, 0.5, E.out), 8, 'translate(1040 110)');
}
Stage.scene({ clips, render });
