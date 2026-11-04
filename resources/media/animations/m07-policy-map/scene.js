// M07 · The rules point at the twin — video 7.5 (MLO7.1).
// Six EU rules around the chemistry building. Each one asks the building for data; together they ask for the
// same kind of data a twin already keeps: accurate, up to date, in standard formats and shareable.
// Clips: 1 the rules and what each asks for; 2 what they have in common.

const root = $('root');
const CX = 880, CY = 270;

const lines = svg('g', {}, root);
const bld = svg('g', { transform: `translate(${CX} ${CY})` }, root);
const cb = chemBuilding(bld, { S: 44, purple: true });

const RULES = [
  { name: 'EPBD', ask: ['energy use, automation,', 'zero-emission targets'], side: -1 },
  { name: 'Renovation passport', ask: ['a renovation plan,', 'step by step'], side: -1 },
  { name: 'Digital logbook', ask: ['filled in during design and', 'construction, kept for life'], side: -1 },
  { name: 'Data Act', ask: ['your devices’ data, and', 'the right to take it with you'], side: 1 },
  { name: 'Data spaces', ask: ['heat demand for the city’s', 'district heating plan'], side: 1, robin: true },
  { name: 'Open data · INSPIRE', ask: ['public geodata', 'you can reuse'], side: 1 },
];
const CW = 420, CH = 122;
const cards = RULES.map((r, i) => {
  const row = i % 3, x = r.side < 0 ? 40 : 1300, y = 40 + row * 160;
  const g = svg('g', {}, root);
  card(g, CW, CH);
  svg('rect', { width: 8, height: CH, rx: 4, fill: C.purple }, g);
  text(g, 28, 44, r.name, '', { style: 'font-size:30px;font-weight:800' });
  r.ask.forEach((s, j) => text(g, 28, 80 + j * 30, s, 't24'));
  if (r.robin) robinAvatar(svg('g', { transform: `translate(${CW - 40} 38)` }, g), { r: 24 });  // Robin asks for it
  const ax = r.side < 0 ? x + CW : x, ay = y + CH / 2;
  const tx = CX + r.side * 150, ty = CY - 60 + row * 70;
  const ln = svg('path', { d: `M${ax} ${ay} C${(ax + tx) / 2} ${ay} ${(ax + tx) / 2} ${ty} ${tx} ${ty}`, fill: 'none', stroke: C.purple, 'stroke-width': 4, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, lines);
  return { g, x, y, ln };
});

const QUAL = ['accurate', 'up to date', 'standard formats', 'shareable'];
const quals = svg('g', {}, root);
text(quals, 0, 0, 'They all ask for building data that is', 'mid t30i', { style: 'font-weight:700' });
const chips = QUAL.map((q, i) => { const g = svg('g', {}, quals); chip(g, -405 + i * 270, 54, q, { size: 28, w: 254, fill: C.teal, color: '#FFFFFF' }); return g; });

// ---------------------------------------------------------------- render
const clips = [{ name: 'The rules', end: 5.6 }, { name: 'What they have in common', end: 9.4 }];

function render(t) {
  pop(bld, E.p(t, 0.1, 0.6, E.out), 0, 0, `translate(${CX} ${CY})`);
  cb.spin(t * 90);
  const glow = E.p(t, 5.9, 0.6);
  cards.forEach((c, i) => {
    const k = E.p(t, 0.6 + i * 0.55, 0.5, E.out);
    reveal(c.g, k, 14, `translate(${c.x} ${c.y})`);
    attr(c.ln, { opacity: E.p(t, 0.9 + i * 0.55, 0.4), 'stroke-dashoffset': -t * 24, stroke: lerpColor(C.purple, C.teal, glow) });
  });
  reveal(quals, E.p(t, 5.8, 0.5, E.out), 10, 'translate(780 556)');
  chips.forEach((g, i) => pop(g, E.p(t, 6.4 + i * 0.3, 0.4, E.back), -405 + i * 270, 54));
}

Stage.scene({ clips, render });
