// M06 · The human layer — slide M06_S06 (MLO6.2, Navid Christensen's lens).
// Alex's twin has a digital and a physical layer, and both say all is well: the study area is comfortable
// with no complaints, and nobody books Lab 4. The human layer tells another story. Students avoid the
// study area without complaining, and groups give up on the booking form. That is silent data: no sensor
// logs a choice that was never made. Asking people puts it back in the twin.
// Clips: 1 three layers; 2 the twin says all is well; 3 what people actually do; 4 silent data; 5 ask them.

const root = $('root');
const BAND = [
  { name: 'Digital', y: 40, h: 170, col: C.purple },
  { name: 'Physical', y: 228, h: 170, col: C.teal },
  { name: 'Human', y: 416, h: 184, col: C.amber },
];
const RX = [300, 860], RW = 480;

// ---------------------------------------------------------------- bands
const bands = BAND.map(b => {
  const g = svg('g', {}, root);
  svg('rect', { x: 40, y: b.y, width: 1340, height: b.h, rx: 22, fill: C.surface }, g);
  svg('rect', { x: 40, y: b.y, width: 12, height: b.h, rx: 6, fill: b.col }, g);
  text(g, 76, b.y + b.h / 2 + 10, b.name, '', { style: `font-size:30px;font-weight:800;fill:${C.ink}` });
  return g;
});

// ---------------------------------------------------------------- digital: two dashboard tiles
const TILE = [
  { title: 'STUDY AREA · LEVEL 2', ok: 'comfort OK · 0 complaints', real: 'avoided: too loud, no sockets' },
  { title: 'LAB 4 · GROUP BOOKINGS', ok: '0 requests · low demand', real: 'hidden by a 20-min form' },
];
const tiles = TILE.map((d, i) => {
  const g = svg('g', { transform: `translate(${RX[i]} 62)` }, root);
  const bg = svg('rect', { width: RW, height: 126, rx: 16, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, g);
  text(g, 24, 40, d.title, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  const okG = svg('g', {}, g);
  ICON.check(svg('g', { transform: 'translate(40 88)' }, okG), C.teal, 16);
  text(okG, 68, 98, d.ok, 't30i', { style: 'font-weight:700;font-size:28px' });
  const qG = svg('g', {}, g);
  ICON.question(svg('g', { transform: 'translate(40 88)' }, qG), 16);
  text(qG, 68, 98, d.real, 't30i', { style: 'font-weight:700;font-size:26px' });
  return { g, bg, okG, qG };
});

// ---------------------------------------------------------------- physical: the two rooms
const rooms = RX.map((x, i) => {
  const g = svg('g', { transform: `translate(${x} 250)` }, root);
  svg('rect', { width: RW, height: 126, rx: 10, fill: '#FFFFFF', stroke: C.teal, 'stroke-width': 3 }, g);
  for (let j = 0; j < (i ? 3 : 6); j++) {
    if (i) svg('rect', { x: 40 + j * 150, y: 54, width: 120, height: 36, rx: 6, fill: C.tealLt, stroke: C.teal, 'stroke-width': 2 }, g);
    else svg('rect', { x: 40 + j * 72, y: 56, width: 40, height: 40, rx: 8, fill: C.tealLt, stroke: C.teal, 'stroke-width': 2 }, g);
  }
  sensorDot(g, RW - 28, 26, C.purple);
  text(g, 24, 36, i ? 'Lab 4, empty' : 'study area, empty', 't24', { style: 'font-weight:700' });
  return g;
});

// ---------------------------------------------------------------- human: the students
const PY = 540;
const ppl = [0, 1, 2, 3, 4, 5].map(i => {
  const g = svg('g', {}, root);
  ICON.person(g, i < 3 ? C.amber : C.purple, 1.4);
  return { g, x0: RX[i < 3 ? 0 : 1] + 120 + (i % 3) * 110 };
});
const said = [['too loud', 'no sockets'], ['form takes 20 min']].map((ws, i) => {
  const g = svg('g', {}, root);
  ws.forEach((w, j) => chip(g, RX[i] + 140 + j * 210, 0, w, { size: 22, fill: '#FFFFFF', color: C.ink }));
  return g;
});
const away = svg('g', {}, root);
chip(away, 0, 0, 'café, library', { size: 24, fill: C.amberLt, color: C.ink });

// ---------------------------------------------------------------- silent data, and asking
const gaps = RX.map(x => svg('path', { d: `M${x + RW / 2} ${PY - 60} V${200}`, fill: 'none', stroke: C.amber, 'stroke-width': 5, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round' }, root));
const silent = svg('g', {}, root);
chip(silent, 0, 0, 'no sensor logs a choice not made', { size: 24, fill: C.amber, color: C.ink });
const ask = svg('g', {}, root);
card(ask, 270, 300);
text(ask, 24, 46, 'ASK THEM', 't24', { style: 'font-weight:800;letter-spacing:1.5px;fill:' + C.purple });
['a two-question', 'survey', 'a walk-through', 'with students'].forEach((s, i) => text(ask, 24, 96 + i * 38 + (i > 1 ? 24 : 0), s, 't30i', { style: 'font-weight:600;font-size:26px' }));
const askLine = svg('path', { d: 'M1424 300 H1380 V125 H1346', fill: 'none', stroke: C.purple, 'stroke-width': 5, 'stroke-linejoin': 'round' }, root);
const who = svg('g', {}, root);
chip(who, 0, 0, 'Navid Christensen', { size: 22, fill: C.tealLt, color: C.teal });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Silence is data too. Ask the people the sensors can’t hear.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Three layers', end: 3.0 },
  { name: 'The twin says all is well', end: 6.4 },
  { name: 'What people actually do', end: 10.6 },
  { name: 'Silent data', end: 13.8 },
  { name: 'Ask them', end: 17.6 },
];

function render(t) {
  bands.forEach((g, i) => reveal(g, E.p(t, 0.2 + i * 0.4, 0.5, E.out), 10));
  reveal(who, E.p(t, 1.6, 0.4, E.out), 6, 'translate(1550 60)');
  rooms.forEach((g, i) => reveal(g, E.p(t, 1.0 + i * 0.3, 0.5, E.out), 8, `translate(${RX[i]} 250)`));

  const fixed = E.p(t, 15.6, 0.5);
  tiles.forEach((tl, i) => {
    reveal(tl.g, E.p(t, 3.2 + i * 0.4, 0.5, E.out), 8, `translate(${RX[i]} 62)`);
    const doubt = E.p(t, 11.2, 0.4);
    tl.okG.setAttribute('opacity', 1 - fixed);
    tl.qG.setAttribute('opacity', fixed);
    attr(tl.bg, { stroke: fixed > 0 ? C.purple : doubt > 0 ? C.amber : C.hair, 'stroke-width': doubt > 0 ? 4 : 2 });
  });

  // students arrive, hesitate, and leave for somewhere else
  ppl.forEach((p, i) => {
    const arrive = E.p(t, 6.6 + i * 0.12, 0.6, E.out);
    const leave = E.p(t, 8.8 + (i % 3) * 0.15, 1.4, E.inOut);
    const x = E.lerp(p.x0, 1080 + i * 52, leave);
    attr(p.g, { transform: `translate(${x} ${PY + 30 - 20 * arrive})`, opacity: arrive });
  });
  said.forEach((g, i) => reveal(g, E.p(t, 7.4 + i * 0.4, 0.4, E.out) * (1 - E.p(t, 10.2, 0.3)), 6, `translate(0 ${PY - 90})`));
  reveal(away, E.p(t, 10.0, 0.4, E.out), 6, `translate(1220 ${PY - 96})`);

  gaps.forEach(g => g.setAttribute('opacity', E.p(t, 11.0, 0.4) * (1 - fixed)));
  reveal(silent, E.p(t, 11.6, 0.4, E.out) * (1 - fixed), 6, `translate(840 ${PY - 132})`);

  reveal(ask, E.p(t, 14.2, 0.5, E.out), 12, 'translate(1424 230)');
  askLine.setAttribute('opacity', E.p(t, 15.0, 0.4));
  reveal(rule, E.p(t, 16.0, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
