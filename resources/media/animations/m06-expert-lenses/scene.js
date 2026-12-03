// M06 · Three lenses on Alex's proposal — slides M06_S02 and M06_S10 (MLO6.1).
// Alex proposes to twin all 20 campus buildings by 2028. Each expert's lens adds the questions it must
// answer: who pays and does it repeat (Steve Brown), who uses and trusts it (Navid Christensen), what may
// be shared with the city (Robin, the city's energy planner). Only the overlap is a project that works, and
// the proposal is rewritten to sit there.
// Clips: 1 the proposal; 2 technology and business; 3 people; 4 policy; 5 the overlap.

const root = $('root');
const VX = 470, VY = 390, LR = 140;

// ---------------------------------------------------------------- the proposal
const prop = svg('g', {}, root);
alexAvatar(prop, { r: 34 });
svg('rect', { x: 52, y: -36, width: 720, height: 72, rx: 18, fill: C.surface }, prop);
const propT = text(prop, 78, 11, '', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- the lenses
const LENS = [
  { dx: 0, dy: -85, col: C.purple, fill: C.purpleLt, name: 'Technology', who: 'Steve Brown', at: [325, 240], anc: 'end',
    q: ['Who pays, and for how long?', 'Does twin 2 cost less than twin 1?'], a: 'one building first, then reuse it for 19' },
  { dx: -88, dy: 62, col: C.teal, fill: C.tealLt, name: 'People', who: 'Navid Christensen', at: [225, 470], anc: 'end',
    q: ['Who uses it every day?', 'Does the facilities team trust it?'], a: 'designed with the facilities team' },
  { dx: 88, dy: 62, col: C.amber, fill: C.amberLt, name: 'Policy', who: 'Robin, the city', at: [715, 470], anc: '',
    q: ['What may be shared with the city?', 'Under whose rules?'], a: 'shares heat data, on our terms' },
];
const lensG = svg('g', {}, root);
const lenses = LENS.map(l => {
  const c = svg('circle', { cx: VX + l.dx, cy: VY + l.dy, r: LR, fill: l.fill, 'fill-opacity': 0.7, stroke: l.col, 'stroke-width': 4 }, lensG);
  const lbl = svg('g', {}, root);
  text(lbl, 0, 0, l.name, l.anc, { style: `font-size:28px;font-weight:800;fill:${C.ink}` });
  text(lbl, 0, 30, l.who, l.anc + ' t24');
  return { c, lbl };
});
const mid = svg('g', {}, root);
svg('circle', { r: 46, fill: '#FFFFFF', stroke: C.purple, 'stroke-width': 4 }, mid);
text(mid, 0, 9, 'works', 'mid pu', { style: 'font-size:24px;font-weight:800' });

// ---------------------------------------------------------------- the questions each lens adds
const qs = LENS.map((l, i) => {
  const g = svg('g', {}, root);
  card(g, 700, 150);
  svg('rect', { width: 12, height: 150, rx: 6, fill: l.col }, g);
  text(g, 34, 42, `${l.name.toUpperCase()} · ${l.who.toUpperCase()}`, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  const qg = svg('g', {}, g);
  l.q.forEach((s, j) => text(qg, 34, 86 + j * 40, s, 't30i', { style: 'font-weight:600' }));
  const ag = svg('g', {}, g);
  ICON.check(svg('g', { transform: 'translate(52 98)' }, ag), C.teal, 18);
  text(ag, 84, 108, l.a, 't30i', { style: 'font-weight:700' });
  return { g, qg, ag, y: 150 + i * 160 };
});
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Test a proposal from all three sides. Build only where they overlap.', 't30i pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Alex’s proposal', end: 2.6 },
  { name: 'Technology and business', end: 5.8 },
  { name: 'People', end: 9.0 },
  { name: 'Policy', end: 12.2 },
  { name: 'Only the overlap works', end: 16.4 },
];
const LT = [2.8, 6.0, 9.2];

function render(t) {
  propT.textContent = t > 12.5 ? 'Start with chemistry, with the facilities team.' : 'Let’s twin all 20 buildings by 2028.';
  // fade the old proposal out and the new one in, no hard cut at the clip start
  reveal(prop, E.p(t, 0.2, 0.5, E.out) * (t < 12.5 ? 1 - E.p(t, 12.2, 0.25) : E.p(t, 12.6, 0.3)), 10, 'translate(80 70)');
  lenses.forEach((l, i) => {
    const k = E.p(t, LT[i], 0.6, E.out);
    l.c.setAttribute('opacity', k);
    const L = LENS[i];
    reveal(l.lbl, E.p(t, LT[i] + 0.3, 0.4, E.out), 6, `translate(${L.at[0]} ${L.at[1]})`);
    l.c.setAttribute('fill-opacity', 0.7 - 0.35 * E.p(t, 12.6, 0.4));
  });
  qs.forEach((q, i) => {
    reveal(q.g, E.p(t, LT[i] + 0.6, 0.5, E.out), 12, `translate(960 ${q.y - 20})`);
    const ak = E.p(t, 13.4 + i * 0.4, 0.4);
    q.qg.setAttribute('opacity', 1 - ak);
    q.ag.setAttribute('opacity', ak);
  });
  pop(mid, E.p(t, 13.0, 0.5, E.back), 0, 0, `translate(${VX} ${VY + 15})`);
  reveal(rule, E.p(t, 14.2, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
