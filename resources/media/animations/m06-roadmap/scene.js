// M06 · A phased roadmap — slide M06_S12 (MLO6.3, Capstone 2).
// Alex's campus twin in five phases. Each phase has a goal, a gate it must pass before the next starts,
// and the roles that join. Then the content clears and the same grid is left as a template for the
// learner's own roadmap.
// Clips: 1 define; 2 shadow; 3 close the loop; 4 roll out; 5 federate; 6 your turn.

const root = $('root');
const CX = i => 220 + i * 296, CW = 260;
const ROW = { head: 40, goal: 132, gate: 306, roles: 420 };

const PH = [
  { name: 'Define', goal: ['fume cupboard', 'safety + holiday', 'energy, chemistry'], gate: ['owner named,', 'budget agreed?'], roles: ['Alex', 'Property owner'] },
  { name: 'Shadow', goal: ['live BMS + graph,', 'read-only,', 'chemistry only'], gate: ['data passes the', 'quality checks?'], roles: ['+ Sam, developer'] },
  { name: 'Close loop', goal: ['holiday schedule', 'sent back to', 'AHU-2'], gate: ['safety officer', 'signs off?'], roles: ['+ BMS contractor', '+ Safety officer'] },
  { name: 'Roll out', goal: ['19 buildings,', 'same ontology,', 'same pipelines'], gate: ['cost per twin', 'falling?'], roles: ['+ Ontology steward'] },
  { name: 'Federate', goal: ['share through', 'the city', 'data space'], gate: ['usage rules', 'agreed?'], roles: ['+ Robin, the city', '+ Legal'] },
];

// ---------------------------------------------------------------- row labels
const rows = [['PHASE', 82], ['GOAL', 214], ['GATE', 352], ['ROLES', 456]].map(([s, y]) =>
  text(root, 40, y, s, 't24', { style: 'font-weight:800;letter-spacing:1.5px' }));

// ---------------------------------------------------------------- the phases
const cols = PH.map((p, i) => {
  const x = CX(i);
  const g = svg('g', {}, root);
  // header
  const head = svg('g', { transform: `translate(${x} ${ROW.head})` }, g);
  svg('rect', { width: CW, height: 70, rx: 35, fill: C.purple }, head);
  svg('circle', { cx: 35, cy: 35, r: 24, fill: '#FFFFFF' }, head);
  text(head, 35, 44, String(i + 1), 'mid pu', { style: 'font-size:26px;font-weight:800' });
  text(head, 72, 45, p.name, 'wh', { style: 'font-size:28px;font-weight:800' });
  if (i) svg('path', { d: `M${x - 30} ${ROW.head + 35} h18 m-8 -9 l9 9 l-9 9`, fill: 'none', stroke: C.purple, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  // goal
  const goal = svg('g', { transform: `translate(${x} ${ROW.goal})` }, g);
  card(goal, CW, 154);
  p.goal.forEach((s, j) => text(goal, 22, 44 + j * 36, s, 't24', { style: `font-weight:600;fill:${C.ink}` }));
  // gate
  const gate = svg('g', { transform: `translate(${x} ${ROW.gate})` }, g);
  svg('rect', { width: CW, height: 92, rx: 16, fill: C.amberLt }, gate);
  svg('rect', { x: 22, y: 34, width: 22, height: 22, fill: C.amber, transform: 'rotate(45 33 45)' }, gate);
  p.gate.forEach((s, j) => text(gate, 62, 40 + j * 32, s, 't24', { style: `font-weight:700;fill:${C.ink}` }));
  // roles
  const roles = svg('g', { transform: `translate(${x} ${ROW.roles})` }, g);
  p.roles.forEach((s, j) => chip(roles, CW / 2, 36 + j * 58, s, { size: 22, w: CW, fill: j || i ? C.tealLt : C.teal, color: j || i ? C.ink : '#FFFFFF' }));
  return { g, head, goal, gate, roles, x };
});

// ---------------------------------------------------------------- your turn: the empty template
const tmpl = svg('g', {}, root);
PH.forEach((p, i) => {
  const x = CX(i);
  [[ROW.goal, 154], [ROW.gate, 92], [ROW.roles, 150]].forEach(([y, h]) =>
    svg('rect', { x, y, width: CW, height: h, rx: 16, fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '10 10' }, tmpl));
});
const yours = svg('g', {}, root);
chip(yours, 0, 0, 'Capstone 2: fill it in for your own twin', { size: 30, fill: C.purple, color: '#FFFFFF' });
const newBuild = svg('g', {}, root);
text(newBuild, 0, 0, 'New building? Phase 1 starts at the design brief. Same roadmap, just earlier.', 'mid t24', { style: 'font-weight:700' });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Small first, gate by gate. Bring in each role when its phase needs it.', 't30i pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = PH.map((p, i) => ({ name: `Phase ${i + 1}: ${p.name.toLowerCase()}`, end: 2.8 + i * 3.0 }))
  .concat([{ name: 'Your turn', end: 18.8 }]);

function render(t) {
  root.setAttribute('opacity', E.p(t, 0, 0.4));   // fade in from the blank poster, so the first clip doesn't pop
  rows.forEach(r => { r.setAttribute('opacity', E.p(t, 0.1, 0.4)); r.style.fill = t > 15.2 ? C.purple : ''; });
  const clear = E.p(t, 15.2, 0.6);
  cols.forEach((c, i) => {
    const t0 = 0.2 + i * 3.0;
    c.g.setAttribute('opacity', 1 - 0.88 * clear);
    reveal(c.head, E.p(t, t0, 0.5, E.out), 8, `translate(${c.x} ${ROW.head})`);
    reveal(c.goal, E.p(t, t0 + 0.4, 0.5, E.out), 10, `translate(${c.x} ${ROW.goal})`);
    reveal(c.gate, E.p(t, t0 + 1.2, 0.5, E.out), 10, `translate(${c.x} ${ROW.gate})`);
    reveal(c.roles, E.p(t, t0 + 1.8, 0.5, E.out), 10, `translate(${c.x} ${ROW.roles})`);
  });
  tmpl.setAttribute('opacity', E.p(t, 15.6, 0.5));
  pop(yours, E.p(t, 16.2, 0.5, E.back), 0, 0, 'translate(800 625)');
  reveal(newBuild, E.p(t, 17.0, 0.5, E.out), 6, 'translate(800 698)');
  reveal(rule, E.p(t, 13.4, 0.5, E.out) * (1 - clear), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
