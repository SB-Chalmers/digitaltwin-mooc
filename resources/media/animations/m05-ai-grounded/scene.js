// M05 · AI grounded in the twin — video 5.7, slide "Ask the twin" (AI thread, LO9).
// A student asks the campus assistant: "Where can I work this afternoon that's quiet and under 24°?"
// On its own, the AI answers fluently and wrongly (a fully booked library floor, a room that doesn't exist).
// Grounded in the campus graph, it filters real rooms by type (BIM), temperature (BMS) and bookings, names two,
// cites its sources, and says it left out C3.020 because no sensor covers it (the rule from 5.2).
// Clips: 1 the question; 2 AI alone; 3 AI + the graph; 4 the answer, with sources.

const root = $('root');

// ---------------------------------------------------------------- the question (an unnamed student)
const ask = svg('g', {}, root);
const av = svg('g', {}, ask);
svg('circle', { r: 34, fill: C.tealLt }, av);
ICON.person(svg('g', { transform: 'translate(0 14)' }, av), C.teal, 1.1);
svg('rect', { x: 52, y: -35, width: 860, height: 70, rx: 18, fill: C.surface }, ask);
text(ask, 78, 11, 'Where can I work this afternoon that’s quiet and under 24°?', 't30i', { style: 'font-weight:600' });

// ---------------------------------------------------------------- left: AI on its own
const L = svg('g', {}, root);
card(L, 600, 440);
text(L, 32, 52, 'AI ALONE', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const lAns = svg('g', {}, L);
svg('rect', { x: 24, y: 80, width: 552, height: 150, rx: 16, fill: C.surface }, lAns);
['“Try library floor 3, it’s always', 'quiet and cool. Room B2.40 is', 'another good option.”'].forEach((s, i) =>
  text(lAns, 48, 124 + i * 40, s, 't30i', { style: 'font-weight:600;font-size:28px' }));
const FLAGS = ['library floor 3 is fully booked', 'there is no Room B2.40', 'no temperature behind it'];
const lFlags = FLAGS.map((f, i) => {
  const g = svg('g', {}, L);
  ICON.cross(svg('g', {}, g), C.amber, 16);
  text(g, 30, 9, f, 't30i', { style: 'font-weight:700;font-size:28px' });
  return g;
});

// ---------------------------------------------------------------- right: AI + the campus graph
const R = svg('g', {}, root);
card(R, 960, 440);
text(R, 32, 52, 'AI + CAMPUS TWIN GRAPH', 't24', { style: 'font-weight:800;letter-spacing:1.5px;fill:' + C.purple });
const COLS = [['room', 40], ['study room?', 330], ['now', 530], ['free 13–17?', 700]];
COLS.forEach(([h, x]) => text(R, x, 96, h, 't24', { style: 'font-weight:700' }));
// [room, quiet study room, temperature, free] — true / false / null (unknown)
const ROWS = [
  ['Lab 3 · C3.012', false, '27.1 °C', false],
  ['Library floor 3', true, '22.9 °C', false],
  ['C3.020', true, 'no sensor', true],
  ['C2.105', true, '21.8 °C', true],
  ['C4.210', true, '22.6 °C', true],
];
const rowG = ROWS.map(([name, quiet, temp, free], i) => {
  const y = 132 + i * 34, g = svg('g', {}, R);
  const ok = quiet && free && temp.endsWith('°C') && parseFloat(temp) < 24;
  const unknown = temp === 'no sensor';
  const bg = svg('rect', { x: 24, y: y - 24, width: 912, height: 32, rx: 8, fill: ok ? C.tealLt : unknown ? C.amberLt : 'none' }, g);
  text(g, 40, y, name, 't24', { style: `font-weight:700;fill:${C.ink}` });
  const mark = (v, x) => v ? ICON.check(svg('g', { transform: `translate(${x + 14} ${y - 8})` }, g), C.teal, 12)
    : ICON.cross(svg('g', { transform: `translate(${x + 14} ${y - 8})` }, g), C.muted, 12);
  mark(quiet, 330);
  text(g, 530, y, temp, 't24', { style: `font-weight:700;fill:${unknown ? '#C98A1E' : parseFloat(temp) < 24 ? C.teal : C.muted}` });
  mark(free, 700);
  return { g, bg, y };
});
const rAns = svg('g', {}, R);
svg('rect', { x: 24, y: 306, width: 912, height: 112, rx: 16, fill: C.purpleLt }, rAns);
text(rAns, 48, 346, '“C2.105 (21.8 °C) or C4.210 (22.6 °C), both free till 17:00.', 't30i', { style: 'font-weight:600;font-size:27px' });
text(rAns, 48, 386, 'I left out C3.020: no sensor, so I can’t vouch for it.”', 't30i', { style: 'font-weight:600;font-size:27px' });
const src = svg('g', {}, root);
chip(src, 0, 0, 'sources: BIM room types · BMS 14:05 · bookings', { size: 22, fill: C.purple, color: '#FFFFFF' });

const rule = svg('g', {}, root);
text(rule, 0, 0, 'Ground the answer in the twin, so every fact can be checked.', 't30i pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'The question', end: 2.4 },
  { name: 'AI alone: fluent, wrong', end: 6.6 },
  { name: 'AI + the graph', end: 10.6 },
  { name: 'The answer, with sources', end: 14.4 },
];

function render(t) {
  reveal(ask, E.p(t, 0.2, 0.5, E.out), 10, 'translate(80 70)');
  reveal(L, E.p(t, 2.6, 0.5, E.out), 14, 'translate(40 150)');
  lAns.setAttribute('opacity', E.p(t, 3.0, 0.5));
  lFlags.forEach((g, i) => reveal(g, E.p(t, 4.4 + i * 0.5, 0.4, E.out), 6, `translate(48 ${282 + i * 52})`));

  reveal(R, E.p(t, 6.8, 0.5, E.out), 14, 'translate(700 150)');
  rowG.forEach((r, i) => {
    reveal(r.g, E.p(t, 7.3 + i * 0.3, 0.35, E.out), 6);
    r.bg.setAttribute('opacity', E.p(t, 9.4 + (i === 2 ? 0.5 : 0), 0.4));
  });
  reveal(rAns, E.p(t, 10.8, 0.5, E.out), 8);
  reveal(src, E.p(t, 11.8, 0.4, E.out), 6, 'translate(1060 616)');
  reveal(rule, E.p(t, 12.4, 0.5, E.out), 10, 'translate(40 680)');
}

Stage.scene({ clips, render });
