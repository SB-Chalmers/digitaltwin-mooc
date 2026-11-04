// M06 · Who owns it, who runs it — video 6.5 (MLO6.3, Capstone 2 "Roles").
// The campus twin at roll-out, as a team. The estates director owns it, Alex's team runs it and acts on it,
// Sam builds and updates it, and three more people are in the loop. Then Module 2's handover rule lands
// on the same picture: name who owns the twin, who updates it and who may act on it.
// Clips: 1 owns; 2 runs; 3 builds and updates; 4 in the loop; 5 the handover rule.

const root = $('root');
const CW = 320, CH = 470, CX = [40, 390, 740, 1090], CY = 70;

// ---------------------------------------------------------------- the four columns
const COLS = [
  { head: 'OWNS IT', col: C.purple, who: 'director', name: 'Estates director', role: 'sets priorities', skill: ['signs the budget,', 'answers for it'], tag: 'owns' },
  { head: 'RUNS IT DAY TO DAY', col: C.purple, who: 'alex', name: 'Alex', role: 'facility manager', skill: ['knows the buildings,', 'acts on what it says'], tag: 'may act' },
  { head: 'BUILDS AND UPDATES', col: C.teal, who: 'sam', name: 'Sam', role: 'twin developer', skill: ['pipelines, ontology,', 'the platform'], tag: 'updates' },
];
const cols = COLS.map((c, i) => {
  const g = svg('g', {}, root);
  card(g, CW, CH);
  svg('rect', { width: CW, height: 12, rx: 6, fill: c.col }, g);
  text(g, 26, 56, c.head, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  const av = svg('g', { transform: `translate(${CW / 2} 160)` }, g);
  if (c.who === 'director') { svg('circle', { r: 60, fill: C.surface }, av); ICON.person(svg('g', { transform: 'translate(0 26)' }, av), C.muted, 1.9); }
  else personAvatar(av, c.who, { r: 60 });
  text(g, CW / 2, 262, c.name, 'mid', { style: `font-size:30px;font-weight:800;fill:${C.ink}` });
  text(g, CW / 2, 296, c.role, 'mid t24');
  svg('rect', { x: 22, y: 330, width: CW - 44, height: 112, rx: 16, fill: c.col === C.teal ? C.tealLt : C.purpleLt }, g);
  c.skill.forEach((s, j) => text(g, CW / 2, 376 + j * 38, s, 'mid t30i', { style: 'font-size:26px;font-weight:600' }));
  return g;
});
// Sam's colleague: the ontology steward joins at roll-out
const steward = svg('g', {}, root);
chip(steward, 0, 0, '+ ontology steward', { size: 22, fill: C.tealLt, color: C.ink, w: 260 });

// ---------------------------------------------------------------- in the loop
const LOOP = [
  { name: 'BMS contractor', does: 'connects it to the controls' },
  { name: 'Safety officer', does: 'signs off what it changes' },
  { name: 'Robin, the city', does: 'asks for heat data' },
];
const loop = svg('g', {}, root);
card(loop, CW, CH);
svg('rect', { width: CW, height: 12, rx: 6, fill: C.amber }, loop);
text(loop, 26, 56, 'IN THE LOOP', 't24', { style: 'font-weight:800;letter-spacing:1px' });
const loopRows = LOOP.map((l, i) => {
  const g = svg('g', { transform: `translate(0 ${100 + i * 120})` }, loop);
  const av = svg('g', { transform: 'translate(58 40)' }, g);
  if (i === 2) personAvatar(av, 'robin', { r: 34 });
  else { svg('circle', { r: 34, fill: C.surface }, av); ICON.person(svg('g', { transform: 'translate(0 16)' }, av), C.muted, 1.05); }
  text(g, 108, 32, l.name, 't30i', { style: 'font-size:26px;font-weight:800' });
  const words = l.does.split(' '), half = Math.ceil(words.length / 2);
  text(g, 108, 62, words.slice(0, half).join(' '), 't24');
  text(g, 108, 88, words.slice(half).join(' '), 't24');
  return g;
});

// ---------------------------------------------------------------- the handover rule
const tags = COLS.map((c, i) => {
  const g = svg('g', {}, root);
  chip(g, 0, 0, c.tag, { size: 26, fill: C.purple, color: '#FFFFFF', w: 170 });
  return g;
});
const consulted = svg('g', {}, root);
chip(consulted, 0, 0, 'consulted', { size: 26, fill: C.amberLt, color: C.ink, w: 170 });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'At every handover: who owns it, who updates it, who may act on it.', 't30i pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Who owns it', end: 2.0 },
  { name: 'Who runs it', end: 4.0 },
  { name: 'Who builds and updates it', end: 6.6 },
  { name: 'Who else is in the loop', end: 9.8 },
  { name: 'The handover rule', end: 13.0 },
];
const CT = [0.2, 2.2, 4.2];

function render(t) {
  cols.forEach((g, i) => reveal(g, E.p(t, CT[i], 0.6, E.out), 16, `translate(${CX[i]} ${CY})`));
  reveal(steward, E.p(t, 5.6, 0.5, E.out), 8, `translate(${CX[2] + CW / 2} ${CY + CH + 40})`);
  reveal(loop, E.p(t, 6.8, 0.6, E.out), 16, `translate(${CX[3]} ${CY})`);
  loopRows.forEach((g, i) => g.setAttribute('opacity', E.p(t, 7.3 + i * 0.6, 0.4)));
  tags.forEach((g, i) => pop(g, E.p(t, 10.2 + [0, 0.8, 0.4][i], 0.5, E.back), 0, 0, `translate(${CX[i] + CW / 2} ${CY - 26})`));
  pop(consulted, E.p(t, 11.4, 0.5, E.back), 0, 0, `translate(${CX[3] + CW / 2} ${CY - 26})`);
  reveal(rule, E.p(t, 11.8, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
