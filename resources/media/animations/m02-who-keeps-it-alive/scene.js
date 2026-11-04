// M02 · Who keeps the twin alive — slides M02_S34–S35.
// The twin is a baton in a relay: designer → contractor → Alex's team → the next owner. Each handover has to
// answer three questions. Drop one and the twin is orphaned, even though the building carries on.
// Clips: 1 design to construction; 2 construction to operation; 3 a dropped handover; 4 the handover rule.

const root = $('root');

// ---------------------------------------------------------------- the runners
const RX = [200, 600, 1000, 1400], RY = 400;
const RUN = [
  { name: 'Design team', sub: 'designs the refit, 2033–34', col: C.muted },
  { name: 'Contractor', sub: 'builds the refit, 2035', col: C.amber },
  { name: 'Alex’s team', sub: 'operates, 2036–2059', alex: true },
  { name: 'Next owner', sub: 'buys the building, 2060', col: C.teal },
];
const track = svg('path', { d: `M${RX[0]} ${RY} H${RX[3]}`, stroke: C.hair, 'stroke-width': 6, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, root);
RUN.forEach((r, i) => {
  const outer = svg('g', {}, root);
  r.g = svg('g', {}, outer);
  if (r.alex) alexAvatar(r.g, { r: 52 });
  else {
    svg('circle', { r: 52, fill: C.surface, stroke: r.col, 'stroke-width': 5 }, r.g);
    ICON.person(svg('g', { transform: 'translate(0 18)' }, r.g), r.col, 1.2);
  }
  text(r.g, 0, 100, r.name, 'mid t30i', { style: 'font-weight:700' });
  text(r.g, 0, 132, r.sub, 'mid t24');
  r.outer = outer;
});

// ---------------------------------------------------------------- the baton: the twin
const baton = svg('g', {}, root);
{
  const I = Iso(12);
  svg('circle', { r: 30, fill: '#FFFFFF', stroke: C.purple, 'stroke-width': 4 }, baton);
  const g = svg('g', { transform: 'translate(0 8)' }, baton);
  I.box(g, -1, -1, 2, 2, 1.6, C.purp);
}
const batonLbl = text(root, 0, 0, 'the twin', 'mid t24 pu', { style: 'font-weight:700' });
const arc = i => [[RX[i] + 30, RY - 70], [RX[i] + 140, RY - 125], [RX[i + 1] - 140, RY - 125], [RX[i + 1] - 30, RY - 70]];
const DROP = [[RX[2] + 30, RY - 70], [RX[2] + 140, RY - 125], [RX[2] + 220, RY - 40], [RX[2] + 200, 560]];

// ---------------------------------------------------------------- the handover cards
const Q = ['who owns it?', 'who updates it?', 'who may act on it?'];
const HAND = [
  { marks: [1, 1, 1], note: 'design BIM, measured loads' },
  { marks: [1, 1, 1], note: 'as-built model, sensor list' },
  { marks: [1, 0, 0], note: 'only the building was sold' },
];
const CW = 360, CH = 250, CY = 24;
const cards = HAND.map((h, i) => {
  const g = svg('g', {}, root);
  card(g, CW, CH);
  text(g, 24, 40, `Handover ${i + 1}`, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  const ms = Q.map((q, j) => {
    const m = svg('g', { transform: `translate(40 ${88 + j * 48})` }, g);
    const ok = svg('g', {}, m), no = svg('g', {}, m);
    ICON.check(ok, C.teal, 17); ICON.cross(no, C.amber, 17);
    text(g, 68, 97 + j * 48, q, 't24', { style: `fill:${C.ink};font-weight:600` });
    return { ok, no };
  });
  const note = text(g, 24, 228, h.note, 't24', { style: 'font-style:italic' });
  return { g, ms, note, x: (RX[i] + RX[i + 1]) / 2 - CW / 2 };
});

// the dropped twin
const orphan = svg('g', {}, root);
chip(orphan, 0, 0, 'orphaned: last updated 2059', { size: 26, fill: C.amber, color: C.ink });
const ghost = svg('g', {}, root);

// ---------------------------------------------------------------- the rule
const rule = svg('g', {}, root);
text(rule, 0, 0, 'At every handover, name who owns the twin, who updates it, and who may act on it.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Design to construction', end: 4.0 },
  { name: 'Construction to operation', end: 7.6 },
  { name: 'A dropped handover', end: 12.0 },
  { name: 'The handover rule', end: 16.4 },
];

function render(t) {
  track.setAttribute('opacity', E.p(t, 0.1, 0.5));
  RUN.forEach((r, i) => reveal(r.outer, E.p(t, 0.2 + i * 0.25, 0.5, E.out), 14, `translate(${RX[i]} ${RY})`));

  // the baton's journey
  const legs = [1.6, 5.0];
  let bx = RX[0], by = RY - 70, grey = 0;
  legs.forEach((t0, i) => {
    const k = E.p(t, t0, 1.2, E.inOut);
    if (k > 0) [bx, by] = cubicAt(arc(i), k);
  });
  const fixed = t > 12.6;
  if (!fixed) {
    const k = E.p(t, 8.6, 1.2, E.inOut);
    if (k > 0) [bx, by] = cubicAt(DROP, k);
    grey = E.p(t, 9.8, 0.6);
  } else {
    const k = E.p(t, 13.4, 1.2, E.inOut);
    [bx, by] = cubicAt(arc(2), k);
  }
  baton.setAttribute('transform', `translate(${bx} ${by})`);
  baton.setAttribute('opacity', E.p(t, 0.8, 0.4) * (1 - 0.6 * grey));
  baton.style.filter = grey > 0.5 ? 'grayscale(1)' : '';
  attr(batonLbl, { x: bx, y: by - 44, opacity: E.p(t, 1.0, 0.4) * (t < 2.0 ? 1 : 1 - E.p(t, 2.0, 0.3)) });

  // the cards, filled in as each handover happens
  cards.forEach((c, i) => {
    const t0 = [1.4, 4.8, 8.4][i];
    reveal(c.g, E.p(t, t0, 0.5, E.out), 12, `translate(${c.x} ${CY})`);
    c.ms.forEach((m, j) => {
      const ok = i < 2 || fixed || HAND[i].marks[j];
      const k = E.p(t, (fixed && i === 2 ? 12.8 : t0 + 0.6) + j * 0.25, 0.3, E.back);
      pop(m.ok, ok ? k : 0, 0, 0); pop(m.no, ok ? 0 : k, 0, 0);
    });
    c.note.textContent = i === 2 && fixed ? 'named in the sale contract' : HAND[i].note;
    c.note.setAttribute('opacity', E.p(t, t0 + 1.4, 0.4));
  });

  reveal(orphan, E.p(t, 10.2, 0.5, E.out) * (1 - E.p(t, 12.4, 0.3)), 10, `translate(${RX[2] + 170} 626)`);
  reveal(rule, E.p(t, 14.8, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
