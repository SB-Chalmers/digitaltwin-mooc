// M02 · Synchronous vs asynchronous, and the "appropriate rate" — slides M02_S05–S06.
// Two things in Alex's chemistry building change at very different speeds. The twin must sync faster than
// the change that matters, and no faster than it needs to.
// Clips: 1 hourly sync misses an open fume cupboard; 2 every 5 s catches it; 3 a crack needs only monthly; 4 the rule.

const root = $('root');
const PX = 70, PW = 900, PH = 140;            // plot area inside each card

function row(y, title, sub) {
  const g = svg('g', { transform: `translate(40 ${y})` }, root);
  card(g, 1080, 262);
  text(g, 32, 50, title, 't30i', { style: 'font-weight:700' });
  text(g, 32 + title.length * 17 + 20, 50, sub, 't24');
  const plot = svg('g', { transform: 'translate(0 80)' }, g);
  svg('line', { x1: PX, y1: PH, x2: PX + PW, y2: PH, stroke: C.hair, 'stroke-width': 3 }, plot);
  return { g, plot };
}

// ---------------------------------------------------------------- row 1: Lab 2 fume cupboard airflow, one hour
const R1 = row(20, 'Lab 2 fume cupboard', 'airflow at the sash, 10:00–11:00');
const air = m => (m < 14 ? 0.5 + 0.02 * Math.sin(m * 1.7) : 0.24 + 0.015 * Math.sin(m * 2.3));
const X1 = m => PX + PW * m / 60, Y1 = v => PH - (v / 0.6) * PH;
svg('line', { x1: PX, y1: Y1(0.4), x2: PX + PW, y2: Y1(0.4), stroke: C.amber, 'stroke-width': 3, 'stroke-dasharray': '8 8' }, R1.plot);
text(R1.plot, PX + PW + 10, Y1(0.4) + 8, 'safe', 't24');
['10:00', '10:30', '11:00'].forEach((s, i) => text(R1.plot, X1(i * 30), PH + 32, s, 'mid t24'));
const real1 = Array.from({ length: 241 }, (_, i) => [X1(i / 4), Y1(air(i / 4))]);
const real1El = svg('path', { fill: 'none', stroke: C.ink, 'stroke-width': 3 }, R1.plot);
const gap1 = svg('path', { fill: C.amber, 'fill-opacity': 0.25 }, R1.plot);
const twin1 = svg('path', { fill: 'none', stroke: C.teal, 'stroke-width': 7, 'stroke-linejoin': 'round' }, R1.plot);
const sash = svg('g', {}, R1.plot);
svg('line', { x1: X1(14), y1: -6, x2: X1(14), y2: PH, stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '4 6' }, sash);
text(sash, X1(14) + 10, 4, 'sash left open', 't24', { style: 'font-weight:700;fill:#1C1B33' });

// ---------------------------------------------------------------- row 2: façade crack, two years
const R2 = row(310, 'Façade crack, south wall', 'width over two years');
const crack = mo => 0.2 + 0.4 * Math.pow(mo / 24, 1.4);
const X2 = mo => PX + PW * mo / 24, Y2 = v => PH - ((v - 0.1) / 0.6) * PH;
['2026', '2027', '2028'].forEach((s, i) => text(R2.plot, X2(i * 12), PH + 32, s, 'mid t24'));
text(R2.plot, PX - 12, Y2(0.6) + 8, '0.6 mm', 'end t24');
text(R2.plot, PX - 12, Y2(0.2) + 8, '0.2 mm', 'end t24');
const real2 = Array.from({ length: 121 }, (_, i) => [X2(i / 5), Y2(crack(i / 5) + 0.006 * Math.sin(i))]);
const real2El = svg('path', { fill: 'none', stroke: C.ink, 'stroke-width': 3 }, R2.plot);
const twin2 = svg('path', { fill: 'none', stroke: C.teal, 'stroke-width': 7, 'stroke-linejoin': 'round' }, R2.plot);

// ---------------------------------------------------------------- the sync control and verdict for each row
function side(y) {
  const g = svg('g', {}, root);
  const rate = text(g, 0, 0, '', 't36 te');
  text(g, 0, -46, 'twin syncs', 't24');
  const v = svg('g', { transform: 'translate(0 66)' }, g);
  const bad = svg('g', { transform: 'translate(22 -10)' }, v); ICON.cross(bad, C.amber, 22);
  const good = svg('g', { transform: 'translate(22 -10)' }, v); ICON.check(good, C.teal, 22);
  const vt = text(v, 58, 0, '', 't30i', { style: 'font-weight:700' });
  const note = text(g, 0, 118, '', 't24');
  return { g, y, rate, bad, good, vt, note };
}
const S1 = side(20), S2 = side(310);
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Sync faster than the change that matters, and no faster.', 't36');
text(rule, 0, 44, 'ISO/IEC 30173: “an appropriate rate of synchronization”', 't30');

// step line sampled every `dt` (same units as the x function), revealed up to x = upto
function steps(f, X, Y, dt, t0, t1, upto) {
  let d = '', last = null;
  for (let s = t0; s <= upto + 1e-9; s += dt) {
    const v = f(s), x = X(s), xe = X(Math.min(s + dt, upto, t1));
    d += (last === null ? `M${x} ${Y(v)}` : ` L${x} ${Y(last)} L${x} ${Y(v)}`) + ` L${xe} ${Y(v)}`;
    last = v;
  }
  return d;
}

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Synced every hour', end: 5.0 },
  { name: 'Synced every 5 seconds', end: 8.6 },
  { name: 'A crack: monthly is enough', end: 13.4 },
  { name: 'The rule', end: 16.0 },
];

function render(t) {
  // 1 · reality draws itself; the hourly twin stays at its 10:00 value
  R1.g.setAttribute('opacity', E.p(t, 0.1, 0.4));
  const draw1 = E.p(t, 0.6, 2.4);
  real1El.setAttribute('d', polyPartial(real1, draw1));
  sash.setAttribute('opacity', E.p(t, 0.6 + 2.4 * 14 / 60, 0.3));
  const fast = E.p(t, 5.2, 0.4) > 0.5;
  const upto = 60 * draw1;
  if (!fast) {
    twin1.setAttribute('d', steps(air, X1, Y1, 60, 0, 60, upto));
    // the gap between what the twin shows and what is happening
    if (upto > 14) {
      const pts = real1.filter(p => p[0] >= X1(14) && p[0] <= X1(upto));
      gap1.setAttribute('d', `M${X1(14)} ${Y1(air(0))} ` + pts.map(p => `L${p[0]} ${p[1]}`).join(' ') + ` L${X1(upto)} ${Y1(air(0))} Z`);
    } else gap1.setAttribute('d', '');
  } else {
    const k = E.p(t, 5.4, 2.2);
    twin1.setAttribute('d', steps(air, X1, Y1, 5 / 60, 0, 60, 60 * k));
    gap1.setAttribute('opacity', 1 - E.p(t, 5.2, 0.6));
  }
  reveal(S1.g, E.p(t, 0.4, 0.5, E.out), 10, `translate(1170 ${S1.y + 100})`);
  S1.rate.textContent = fast ? 'every 5 seconds' : 'every hour';
  const v1 = fast ? E.p(t, 6.4, 0.4) : E.p(t, 3.4, 0.4);
  S1.bad.setAttribute('opacity', fast ? 0 : v1); S1.good.setAttribute('opacity', fast ? v1 : 0);
  S1.vt.textContent = fast ? 'caught in 5 seconds' : 'missed for 46 min';
  S1.vt.setAttribute('opacity', v1);
  S1.note.textContent = fast ? 'the alarm goes to Alex at 10:14' : 'the twin still shows 10:00';
  S1.note.setAttribute('opacity', v1);

  // 3 · a crack changes over months: monthly steps follow it closely
  R2.g.setAttribute('opacity', E.p(t, 8.8, 0.4));
  const draw2 = E.p(t, 9.2, 2.0);
  real2El.setAttribute('d', polyPartial(real2, draw2));
  twin2.setAttribute('d', draw2 > 0 ? steps(crack, X2, Y2, 1, 0, 24, 24 * draw2) : '');
  reveal(S2.g, E.p(t, 9.0, 0.5, E.out), 10, `translate(1170 ${S2.y + 100})`);
  S2.rate.textContent = 'every month';
  const v2 = E.p(t, 11.4, 0.4);
  S2.good.setAttribute('opacity', v2); S2.bad.setAttribute('opacity', 0);
  S2.vt.textContent = 'enough'; S2.vt.setAttribute('opacity', v2);
  S2.note.textContent = 'every second: 63 million readings, same picture'; S2.note.setAttribute('opacity', E.p(t, 12.2, 0.4));

  // 4 · the rule
  reveal(rule, E.p(t, 13.6, 0.6, E.out), 12, 'translate(40 640)');
}

Stage.scene({ clips, render });
