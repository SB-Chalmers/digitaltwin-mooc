// M02 · Interconnected or integrated — slide M02_S24.
// The timetable and Alex's campus twin call the same room by different names. A translator in the middle
// makes them interconnected, until a room is renamed. A shared vocabulary makes them integrated: both
// sides point at the same meaning, so a rename changes nothing. A teaser for Module 5.
// Clips: 1 two languages; 2 a translator; 3 a room is renamed; 4 a shared vocabulary; 5 the difference.

const root = $('root');

// ---------------------------------------------------------------- the two systems
function system(x, title, owner, rows) {
  const outer = svg('g', {}, root);
  const g = svg('g', {}, outer);
  card(g, 440, 300);
  text(g, 30, 50, title, 't30i', { style: 'font-weight:700' });
  text(g, 30, 82, owner, 't24');
  svg('rect', { x: 20, y: 108, width: 400, height: 170, rx: 14, fill: C.surface }, g);
  const vals = rows.map(([k, v], i) => {
    text(g, 40, 156 + i * 50, k, 't30');
    return text(g, 190, 156 + i * 50, v, 't30i', { style: 'font-weight:700' });
  });
  const hl = svg('rect', { x: 180, y: 124, width: 220, height: 46, rx: 10, fill: C.amber, opacity: 0 }, g);
  g.insertBefore(hl, vals[0]);
  return { outer, g, vals, hl, x };
}
const TT = system(40, 'Timetable', 'university scheduling', [['room', 'KC-L3'], ['type', 'Lecture'], ['time', '08:00–10:00']]);
const CA = system(1260, 'Campus twin', 'Alex’s facilities team', [['space', 'Lab 3'], ['occupied', 'yes'], ['airflow', 'full, 07:30']]);
const SY = 150;
attr(CA.hl, { y: 174, height: 96 });

// ---------------------------------------------------------------- interconnected: a translator
const tr = svg('g', { transform: 'translate(600 180)' }, root);
svg('rect', { width: 560, height: 230, rx: 22, fill: C.ink }, tr);
text(tr, 30, 50, 'TRANSLATOR', 'wh', { style: 'font-size:22px;font-weight:700;letter-spacing:2px;opacity:0.7' });
const trRows = [['KC-L3', 'Lab 3'], ['Lecture', 'occupied']].map(([a, b], i) => {
  const ta = text(tr, 40, 104 + i * 54, a, 'wh', { style: 'font-size:30px;font-weight:700' });
  text(tr, 230, 104 + i * 54, '→', 'wh', { style: 'font-size:30px;opacity:0.6' });
  const tb = text(tr, 290, 104 + i * 54, b, 'wh', { style: 'font-size:30px;font-weight:700' });
  return { ta, tb };
});
const trNote = text(tr, 30, 210, 'one per pair of systems, written by hand', 'wh', { style: 'font-size:24px;opacity:0.7' });
const wires = svg('g', {}, root);
const W1 = [[480, 295], [530, 295], [550, 295], [598, 295]], W2 = [[1162, 295], [1200, 295], [1220, 295], [1258, 295]];
[W1, W2].forEach(P => svg('path', { d: cubicPartial(P, 1), stroke: C.muted, 'stroke-width': 6, 'stroke-linecap': 'round', fill: 'none' }, wires));
const pk = packets(root, 2, C.purple);
const broken = svg('g', {}, root);
ICON.cross(svg('g', { transform: 'translate(1210 295)' }, broken), C.amber, 26);
text(broken, 880, 460, 'A renamed room breaks the translator', 'mid t30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- integrated: a shared vocabulary
const voc = svg('g', {}, root);
svg('rect', { x: 600, y: 120, width: 560, height: 330, rx: 24, fill: C.purpleLt }, voc);
text(voc, 880, 166, 'SHARED VOCABULARY', 'mid pu', { style: 'font-size:22px;font-weight:800;letter-spacing:2px' });
const terms = [['Room', 'id: room/chem/lab3', 230], ['Booking', 'occupies a Room', 350]].map(([n, s, y]) => {
  const g = svg('g', { transform: `translate(880 ${y})` }, voc);
  svg('rect', { x: -220, y: -44, width: 440, height: 88, rx: 18, fill: '#FFFFFF', stroke: C.purple, 'stroke-width': 3 }, g);
  text(g, 0, -6, n, 'mid t30i pu', { style: 'font-weight:800' });
  text(g, 0, 28, s, 'mid t24');
  return g;
});
const maps = svg('g', {}, root);
[[[480, SY + 146], [520, SY + 146], [560, 230], [660, 230]], [[1260, SY + 146], [1200, SY + 146], [1160, 230], [1100, 230]],
 [[480, SY + 196], [520, SY + 196], [560, 350], [660, 350]], [[1260, SY + 196], [1200, SY + 196], [1160, 350], [1100, 350]]]
  .forEach(P => svg('path', { d: cubicPartial(P, 1), stroke: C.purple, 'stroke-width': 4, 'stroke-dasharray': '6 8', 'stroke-linecap': 'round', fill: 'none' }, maps));
const fine = svg('g', {}, root);
ICON.check(svg('g', { transform: 'translate(0 -10)' }, fine), C.teal, 22);
text(fine, 36, 0, 'Renamed again: nothing breaks, the id is the same', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- the difference
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Interconnected: a translator for every pair. Integrated: one shared meaning.', 't30i', { style: 'font-weight:700' });
const teaser = svg('g', {}, root);
chip(teaser, 0, 0, 'how to build one: Module 5', { size: 24, fill: C.purple, color: '#FFFFFF' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Two languages', end: 3.6 },
  { name: 'Interconnected: a translator', end: 7.6 },
  { name: 'A room is renamed', end: 11.0 },
  { name: 'Integrated: a shared vocabulary', end: 15.6 },
  { name: 'The difference', end: 18.4 },
];

function render(t) {
  reveal(TT.outer, E.p(t, 0.2, 0.5, E.out), 16, `translate(${TT.x} ${SY})`);
  reveal(CA.outer, E.p(t, 0.8, 0.5, E.out), 16, `translate(${CA.x} ${SY})`);

  // 2 · the translator, and messages through it
  const trA = E.p(t, 4.0, 0.5) * (1 - E.p(t, 11.4, 0.5));
  tr.setAttribute('opacity', trA);
  wires.setAttribute('opacity', trA);
  const renamed1 = t > 8.0, renamed2 = t > 13.8;
  TT.vals[0].textContent = renamed2 ? 'CH-LAB3' : renamed1 ? 'CH-103' : 'KC-L3';
  TT.hl.setAttribute('opacity', 0.35 * (E.p(t, 8.0, 0.3) * (1 - E.p(t, 10.6, 0.3)) + E.p(t, 13.8, 0.3) * (1 - E.p(t, 15.2, 0.3))));
  trRows[0].ta.textContent = renamed1 ? 'CH-103' : 'KC-L3';
  trRows[0].tb.textContent = renamed1 ? '?' : 'Lab 3';
  trRows[0].tb.style.fill = renamed1 ? C.amber : '#FFFFFF';
  const brk = renamed1 && t < 11.4;
  CA.vals[1].textContent = brk && t > 8.8 ? '?' : 'yes';
  CA.vals[2].textContent = brk && t > 8.8 ? '?' : 'full, 07:30';
  CA.hl.setAttribute('opacity', 0.35 * E.p(t, 8.8, 0.3) * (1 - E.p(t, 11.0, 0.3)));
  if (t > 4.6 && t < 11.4) {
    const tt = (t - 4.6) % 2.2, stop = renamed1 ? 0.62 : 1;
    pk.forEach((p, i) => {
      const k = E.p(tt, i * 0.8, 1.2, E.inOut) * stop;
      const x = E.lerp(480, 1258, k);
      attr(p, { transform: `translate(${x} 295)`, opacity: k > 0 && k < stop && (x < 598 || x > 1162) ? 1 : 0 });
    });
  } else pk.forEach(p => p.setAttribute('opacity', 0));
  broken.setAttribute('opacity', E.p(t, 8.8, 0.4) * (1 - E.p(t, 11.2, 0.3)));

  // 4 · the shared vocabulary
  voc.setAttribute('opacity', E.p(t, 11.8, 0.6));
  terms.forEach((g, i) => g.setAttribute('opacity', E.p(t, 12.2 + i * 0.4, 0.4)));
  maps.setAttribute('opacity', E.p(t, 13.0, 0.5));
  reveal(fine, E.p(t, 14.4, 0.5, E.out), 10, 'translate(620 520)');

  // 5 · the difference
  reveal(rule, E.p(t, 15.8, 0.5, E.out), 10, 'translate(40 640)');
  reveal(teaser, E.p(t, 16.6, 0.5, E.out), 10, 'translate(186 690)');
}

Stage.scene({ clips, render });
