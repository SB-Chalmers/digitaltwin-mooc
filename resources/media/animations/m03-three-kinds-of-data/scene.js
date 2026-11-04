// M03 · Three kinds of data — Video 3.3 ("What's already there", "Three kinds of data").
// Sam doesn't start from zero: the BMS, the 2019 BIM, the 2008 drawings and the contractor's log are already there.
// Sorted, they are three kinds of data: live (what it's doing), static (what it is) and events (what's happened).
// Only together do they say why Lab 3 is hot.
// Clips: 1 what's already there; 2 live; 3 static; 4 events; 5 together.
const root = $('root');
const SRC = [['BMS', '~400 sensor points'], ['BIM', 'from the 2019 refit'], ['drawings_2008.pdf', 'scanned, outdated'], ['Maintenance log', 'the contractor’s system']];
const srcs = SRC.map(([n, s], i) => {
  const g = svg('g', {}, root), x = 40 + i * 340;
  const inner = svg('g', { transform: `translate(${x} 24)` }, g);
  const box = card(inner, 316, 104);
  text(inner, 26, 46, n, '', { style: `font-size:30px;font-weight:800;fill:${C.ink}` });
  text(inner, 26, 82, s, 't24');
  return { g, box, x };
});
const KIND = [
  { tag: 'LIVE', what: 'what it’s doing', col: C.teal, lt: C.tealLt, src: [0], from: 'the BMS', facts: ['Lab 3 · 27 °C right now'] },
  { tag: 'STATIC', what: 'what it is', col: C.purple, lt: C.purpleLt, src: [1, 2], from: 'the BIM and drawings', facts: ['Lab 3 · floor 2 · served by AHU-2'] },
  { tag: 'EVENTS', what: 'what’s happened', col: C.amber, lt: C.amberLt, src: [3], from: 'the log', facts: ['AHU-2 fan last serviced 18 months ago', 'Lab 3 complaint, last summer'] },
];
const rows = KIND.map((K, i) => {
  const y = 170 + i * 150, g = svg('g', {}, root);
  const links = svg('g', {}, g);
  const inner = svg('g', { transform: `translate(40 ${y})` }, g);
  svg('rect', { width: 900, height: 124, rx: 18, fill: K.lt }, inner);
  svg('rect', { x: 20, y: 20, width: 190, height: 84, rx: 14, fill: K.col }, inner);
  text(inner, 115, 60, K.tag, 'mid', { style: `font-size:30px;font-weight:800;letter-spacing:2px;fill:${K.col === C.amber ? C.ink : '#FFFFFF'}` });
  text(inner, 115, 90, K.what, 'mid', { style: `font-size:20px;font-weight:600;fill:${K.col === C.amber ? C.ink : '#FFFFFF'}` });
  text(inner, 880, 112, 'from ' + K.from, 'end t24', { style: 'font-size:22px' });
  K.facts.forEach((f, j) => text(inner, 240, (K.facts.length > 1 ? 52 : 74) + j * 42, f, 't30i', { style: 'font-weight:600' }));
  return { g, links };
});
const together = svg('g', {}, root);
card(together, 400, 420, { x: 0, y: 0, stroke: C.purple, 'stroke-width': 3 });
text(together, 30, 60, 'TOGETHER', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
['Lab 3 is at 27°,', 'AHU-2 supplies it,', 'and AHU-2 is', 'overdue a service.'].forEach((s, i) => text(together, 30, 120 + i * 46, s, 't30i', { style: 'font-weight:700' }));
svg('rect', { x: 24, y: 320, width: 352, height: 74, rx: 14, fill: C.purple }, together);
text(together, 200, 368, 'Check AHU-2 first.', 'mid wh', { style: 'font-size:30px;font-weight:800' });
const arrows = svg('g', {}, root);
KIND.forEach((K, i) => svg('path', { d: `M948 ${238 + i * 150} C 960 ${238 + i * 150}, 966 ${386}, 978 ${386}`, fill: 'none', stroke: K.col, 'stroke-width': 4, 'stroke-linecap': 'round' }, arrows));

const clips = [{ name: 'What’s already there', end: 3.4 }, { name: 'Live', end: 6.0 }, { name: 'Static', end: 8.6 }, { name: 'Events', end: 11.4 }, { name: 'Together', end: 14.6 }];
function render(t) {
  srcs.forEach((s, i) => reveal(s.g, E.p(t, 0.2 + i * 0.5, 0.5, E.out), 16));
  rows.forEach((r, i) => { reveal(r.g, E.p(t, 3.6 + i * 2.6, 0.7, E.out), 20); });
  KIND.forEach((K, i) => K.src.forEach(s => srcs[s].box.setAttribute('stroke', E.p(t, 3.6 + i * 2.6, 0.5) > 0.5 && t < 3.6 + i * 2.6 + 2.4 ? K.col : C.hair)));
  KIND.forEach((K, i) => K.src.forEach(s => srcs[s].box.setAttribute('stroke-width', srcs[s].box.getAttribute('stroke') === C.hair ? 2 : 4)));
  arrows.setAttribute('opacity', E.p(t, 11.8, 0.6));
  reveal(together, E.p(t, 12.2, 0.7, E.out), 20, 'translate(980 176)');
}
Stage.scene({ clips, render });
