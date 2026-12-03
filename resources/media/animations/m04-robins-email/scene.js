// M04 · Robin's email — video 4.1, slide "Robin's email".
// Robin, the city's energy planner, is writing the 2035 district heating plan and emails the university.
// Three people read the same email three ways: Robin wants one number per building per hour on the
// city's map; Alex owns the meters but thinks in rooms and fans; Sam has to make the data fit.
// The campus twin knows WHAT (Lab 3's fan, to the second) but not WHERE.
// Clips: 1 the email; 2 three readings; 3 what, not where.

const root = $('root');

// ---------------------------------------------------------------- the email
const mail = svg('g', {}, root);
{
  card(mail, 900, 300);
  svg('path', { d: 'M0 20 A20 20 0 0 1 20 0 H880 A20 20 0 0 1 900 20 V64 H0 Z', fill: C.surface }, mail);
  const a = svg('g', { transform: 'translate(46 32)' }, mail);
  if (typeof robinAvatar === 'function') robinAvatar(a, { r: 24, bg: '#FFFFFF' });
  text(mail, 84, 40, 'Robin · City planning office', '', { style: `font-size:24px;font-weight:700;fill:${C.ink}` });
  text(mail, 876, 40, 'to: Campus facilities', 'end t24');
  text(mail, 40, 116, 'District heating plan 2035', 't36');
  text(mail, 40, 176, 'Can you send us each building’s heat demand,', 't30i');
  text(mail, 40, 218, 'on our map, by March?', 't30i', { style: 'font-weight:700' });
  text(mail, 40, 270, 'Thanks! Robin', 't24');
}
const MAILPOS = [430, 40];

// ---------------------------------------------------------------- three readings
const READ = [
  ['robin', 'Robin', 'City energy planner', ['One number per building,', 'per hour, on our map.']],
  ['alex', 'Alex', 'Facility manager', ['I know every building,', 'but in rooms and fans.']],
  ['sam', 'Sam', 'Digital twin developer', ['And I have to make', 'the data fit.']],
];
const readG = READ.map(([who, n, role, lines], i) => {
  const g = svg('g', {}, root);
  card(g, 430, 230);
  const a = svg('g', { transform: 'translate(64 66)' }, g);
  if (typeof personAvatar === 'function') personAvatar(a, who, { r: 40 }); else ICON.person(a);
  text(g, 124, 60, n, 't30i', { style: 'font-weight:800' });
  text(g, 124, 92, role, 't24');
  lines.forEach((s, j) => text(g, 28, 156 + j * 40, s, 't30i', { style: 'font-weight:600' }));
  return g;
});
const READPOS = [[40, 400], [500, 400], [960, 400]];

// ---------------------------------------------------------------- what, not where
const what = svg('g', {}, root);
{
  card(what, 600, 420);
  text(what, 32, 56, 'THE CAMPUS TWIN KNOWS WHAT', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.purple}` });
  const fanG = svg('g', { transform: 'translate(90 150)' }, what);
  svg('rect', { x: -56, y: -44, width: 112, height: 88, rx: 14, fill: '#5D5C72' }, fanG);
  const f = fanIcon(fanG, { r: 34, col: '#DDDBEA', ring: false });
  what._fan = f;
  [['AHU-2 fan', '1 430 rpm'], ['Lab 3', '22.4 °C'], ['Heat meter', '312 kW']].forEach(([a, b], i) => {
    text(what, 180, 132 + i * 50, a, 't30');
    text(what, 560, 132 + i * 50, b, 'end t30i', { style: 'font-weight:700' });
  });
  text(what, 32, 330, 'updated 14:02:11', 't24');
  text(what, 32, 376, 'to the second', 't30i', { style: `font-weight:700;fill:${C.teal}` });
}
const where = svg('g', {}, root);
{
  card(where, 600, 450);
  text(where, 32, 56, 'BUT NOT WHERE', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:${C.purple}` });
  const m = svg('g', { transform: 'translate(30 84) scale(0.54)' }, where);
  const D = district(m);
  D.L.campus.setAttribute('opacity', 0); D.L.meters.setAttribute('opacity', 0); D.L.sub.setAttribute('opacity', 0);
  D.L.zone.setAttribute('opacity', 0.5);
  const q = svg('g', { transform: `translate(${30 + (D.zone.x + D.zone.w / 2) * 0.54} ${84 + (D.zone.y + D.zone.h / 2) * 0.54})` }, where);
  ICON.question(q, 34);
  text(where, 32, 428, 'Robin’s map has no campus on it yet', 't24', { style: `fill:${C.ink};font-weight:700` });
}

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Robin’s email', end: 4.6 },
  { name: 'Three readings', end: 10.0 },
  { name: 'What, not where', end: 15.0 },
];

function render(t) {
  const out2 = E.p(t, 10.2, 0.5);
  reveal(mail, E.p(t, 0.2, 0.6, E.out) * (1 - out2), 20, `translate(${MAILPOS[0]} ${MAILPOS[1]})`);
  readG.forEach((g, i) => reveal(g, E.p(t, 4.9 + i * 1.5, 0.5, E.out) * (1 - out2), 16, `translate(${READPOS[i][0]} ${READPOS[i][1]})`));
  reveal(what, E.p(t, 10.6, 0.6, E.out), 16, 'translate(60 120)');
  what._fan.blades.setAttribute('transform', `rotate(${t * 260})`);
  reveal(where, E.p(t, 12.2, 0.6, E.out), 16, 'translate(760 120)');
}

Stage.scene({ clips, render });
