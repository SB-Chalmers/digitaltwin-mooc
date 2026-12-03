// M02 · Federated digital twins — slides M02_S22 "Federated Digital Twins" and M02_S23 "Federation in Practice".
// Four systems, four owners, nobody in charge of all of them. On its own, Alex's campus twin can only
// warn. Linked by agreements, the loop closes across the federation: the five criteria apply to the whole.
// Clips: 1 four owners; 2 the campus twin alone; 3 agreed links; 4 the loop closes.

const root = $('root');

// ---------------------------------------------------------------- members
function member(x, y, w, h, title, owner) {
  const outer = svg('g', {}, root);
  const g = svg('g', {}, outer);
  card(g, w, h);
  text(g, 28, 46, title, 't30i', { style: 'font-weight:700' });
  text(g, 28, 78, owner, 't24');
  const lock = svg('g', { transform: `translate(${w - 34} 40)` }, g);
  ICON.lock(lock, C.muted);
  const pic = svg('g', {}, g);
  const act = svg('g', {}, g);
  return { outer, g, pic, lock, act, x, y, w, h };
}
const TT = member(40, 200, 380, 262, 'Timetable', 'university scheduling');
const CA = member(620, 110, 420, 400, 'Campus twin', 'Alex’s facilities team');
const GR = member(1240, 30, 460, 232, 'Heat grid twin', 'city energy utility');
const BU = member(1240, 350, 460, 232, 'Bus twin', 'bus operator');
const ALL = [TT, CA, GR, BU];

// timetable: a week grid with the moved exam
{
  const g = svg('g', { transform: 'translate(28 104)' }, TT.pic);
  for (let c = 0; c < 5; c++) for (let r = 0; r < 3; r++)
    svg('rect', { x: c * 64, y: r * 34, width: 56, height: 26, rx: 6, fill: C.surface }, g);
}
const exam = svg('g', { transform: 'translate(28 104)' }, TT.pic);
svg('rect', { x: 0, y: 0, width: 120, height: 26, rx: 6, fill: C.purple }, exam);
text(exam, 60, 20, 'EXAM 08:00', 'mid wh', { style: 'font-size:16px;font-weight:800' });

// campus
const cw = svg('g', {}, CA.pic);
const cmp = campus(svg('g', {}, cw), { S: 10 });
{
  const b = cw.getBBox(), s = Math.min(360 / b.width, 220 / b.height);
  cw.setAttribute('transform', `translate(${210 - (b.x + b.width / 2) * s} ${210 - (b.y + b.height / 2) * s}) scale(${s})`);
}
const warn = svg('g', {}, CA.pic);
ICON.question(svg('g', { transform: 'translate(52 352)' }, warn), 22);
text(warn, 86, 362, 'big crowd at 08:00…', 't24', { style: 'font-weight:700' });

// heat grid: the plant
{
  const I = Iso(14), g = svg('g', { transform: 'translate(80 140)' }, GR.pic);
  I.box(g, -1.5, -1.2, 3, 2.4, 1.6, C.amberF);
  I.cylinder(g, 1.0, -0.6, 0.45, 4.0, C.grey);
}
// bus
{
  const g = svg('g', { transform: 'translate(32 104)' }, BU.pic);
  svg('rect', { width: 150, height: 58, rx: 14, fill: C.purple }, g);
  for (let i = 0; i < 4; i++) svg('rect', { x: 12 + i * 34, y: 10, width: 26, height: 20, rx: 4, fill: '#FFFFFF', opacity: 0.85 }, g);
  [32, 118].forEach(x => svg('circle', { cx: x, cy: 58, r: 11, fill: C.ink, stroke: '#FFFFFF', 'stroke-width': 3 }, g));
}

// what each member does once the loop closes
const ACTS = [
  [TT, 28, 238, 'room booked for 400'],
  [CA, 28, 362, 'pre-heats chemistry, 06:00'],
  [GR, 28, 212, 'plant starts at 06:30'],
  [BU, 28, 212, '3 extra buses at 07:40'],
];
ACTS.forEach(([m, x, y, s]) => {
  ICON.check(svg('g', { transform: `translate(${x + 14} ${y - 9})` }, m.act), C.teal, 16);
  text(m.act, x + 40, y, s, 't24', { style: `font-weight:700;fill:${C.ink}` });
});

// ---------------------------------------------------------------- the agreed links
function link(P, col, lines, lx, ly) {
  const g = svg('g', {}, root);
  const path = svg('path', { fill: 'none', stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const head = svg('path', { d: 'M-16 -11 L0 0 L-16 11', fill: 'none', stroke: col, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const lbl = svg('g', {}, g);
  lines.forEach((s, i) => text(lbl, lx, ly + i * 30, s, 'mid t24 halo', { style: `font-weight:700;fill:${C.ink}` }));
  const ps = packets(g, 2, col, { w: 18, h: 14 });
  return { P, g, path, head, lbl, ps };
}
const L1 = link([[420, 330], [490, 330], [550, 330], [618, 330]], C.purple, ['exam at 08:00', '400 students'], 520, 276);
const L2 = link([[1042, 220], [1120, 220], [1160, 150], [1238, 150]], C.teal, ['+1.2 MW', 'from 07:00'], 1140, 108);
const L3 = link([[1042, 400], [1120, 400], [1160, 470], [1238, 470]], C.teal, ['400 riders', 'by 07:45'], 1140, 346);
const LINKS = [L1, L2, L3];
function setLink(L, k) {
  L.path.setAttribute('d', k > 0 ? cubicPartial(L.P, k) : '');
  const [hx, hy] = cubicAt(L.P, Math.max(0.02, k)), [qx, qy] = cubicAt(L.P, Math.max(0, k - 0.02));
  attr(L.head, { transform: `translate(${hx} ${hy}) rotate(${Math.atan2(hy - qy, hx - qx) * 180 / Math.PI})`, opacity: k > 0.05 ? 1 : 0 });
}

// ---------------------------------------------------------------- verdict and rule
const verdict = svg('g', {}, root);
const vRect = svg('rect', { y: -28, height: 56, rx: 28 }, verdict);
const vText = text(verdict, 0, 10, '', 'mid wh', { style: 'font-size:28px;font-weight:700' });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Each twin stays with its owner. Judge the loop across the whole federation.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Four owners', end: 3.6 },
  { name: 'The campus twin alone', end: 7.4 },
  { name: 'Agreed links', end: 11.6 },
  { name: 'The loop closes', end: 16.4 },
];

function render(t) {
  const alone = E.p(t, 4.0, 0.5) * (1 - E.p(t, 7.8, 0.5));
  ALL.forEach((m, i) => {
    reveal(m.outer, E.p(t, 0.2 + i * 0.4, 0.5, E.out), 16, `translate(${m.x} ${m.y})`);
    if (m !== CA) m.g.setAttribute('opacity', 1 - 0.65 * alone);
    m.lock.setAttribute('opacity', E.p(t, 2.0 + i * 0.2, 0.4));
  });

  // 2 · alone, the campus twin can only see it coming
  warn.setAttribute('opacity', E.p(t, 4.6, 0.4) * (1 - E.p(t, 12.0, 0.4)));
  cmp.draw(cmp.chem, 1, E.p(t, 4.4, 0.6), t < 12.2 ? C.amberF : cmp.PURP);
  if (t >= 12.2) cmp.draw(cmp.chem, 1, 1, cmp.PURP);
  exam.setAttribute('opacity', E.p(t, 8.0, 0.4));

  // 3 · the agreed links, one by one
  LINKS.forEach((L, i) => {
    const t0 = 8.2 + i * 1.0;
    setLink(L, E.p(t, t0, 0.8, E.inOut));
    L.lbl.setAttribute('opacity', E.p(t, t0 + 0.6, 0.4));
    // 4 · data runs both ways once the loop closes
    if (t > 12.0) {
      const tt = (t - 12.0) % 2.0;
      L.ps.forEach((p, j) => {
        const k = E.p(tt, j * 0.9, 1.0, E.inOut), fw = j === 0;
        const [x, y] = cubicAt(L.P, fw ? k : 1 - k);
        attr(p, { transform: `translate(${x} ${y})`, opacity: k > 0 && k < 1 ? 1 : 0 });
      });
    } else L.ps.forEach(p => p.setAttribute('opacity', 0));
  });
  ALL.forEach((m, i) => reveal(m.act, E.p(t, 12.4 + i * 0.5, 0.4, E.out), 8));

  // the verdict: a shadow alone, a twin together
  const together = t > 14.4;
  const s = together ? 'together, the loop closes' : 'alone: a digital shadow';
  const w = s.length * 28 * 0.56 + 48;
  attr(vRect, { x: -w / 2, width: w, fill: together ? C.purple : C.teal });
  vText.textContent = s;
  const vk = together ? E.p(t, 14.4, 0.4, E.out) : E.p(t, 5.4, 0.4, E.out) * (1 - E.p(t, 7.8, 0.4));
  reveal(verdict, vk, 10, 'translate(830 562)');
  reveal(rule, E.p(t, 15.2, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
