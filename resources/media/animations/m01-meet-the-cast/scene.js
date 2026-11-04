// M01 · Who's involved — Video 1.2, last slide ("Who's involved?").
// The course's three people, introduced together with the shared avatars from _kit/alex.js, so learners see the
// same faces in every later module: Alex uses the twin, Sam builds it, Robin at the city plans with it.
// All three are they/them. Clips: 1 Alex; 2 Sam; 3 Robin.
const root = $('root');
const COLS = [
  { who: 'alex', x: 300, verb: 'Uses it', lines: ['runs the twenty', 'buildings day to day'] },
  { who: 'sam', x: 880, verb: 'Builds it', lines: ['connects the BMS, BIM', 'and sensors'] },
  { who: 'robin', x: 1460, verb: 'Plans with it', lines: ['district heating', 'for 2035'] },
];
const cols = COLS.map(c => {
  const L = CAST[c.who];
  const g = svg('g', {}, root);
  const av = svg('g', { transform: `translate(${c.x} 170)` }, g);
  personAvatar(av, c.who, { r: 110 });
  text(g, c.x, 342, L.name, 'mid', { style: `font-size:48px;font-weight:800;fill:${C.ink}` });
  text(g, c.x, 386, L.role, 'mid t30');
  chip(g, c.x, 444, c.verb, { size: 30, fill: c.who === 'alex' ? C.purpleLt : c.who === 'sam' ? C.tealLt : C.amberLt, color: C.ink });
  c.lines.forEach((s, j) => text(g, c.x, 520 + j * 38, s, 'mid t30'));
  return { g };
});
const clips = [{ name: 'Alex uses it', end: 1.6 }, { name: 'Sam builds it', end: 3.2 }, { name: 'Robin plans with it', end: 4.8 }];
function render(t) {
  cols.forEach((c, i) => reveal(c.g, E.p(t, 0.2 + i * 1.6, 0.7, E.out), 20));
}
Stage.scene({ clips, render });
