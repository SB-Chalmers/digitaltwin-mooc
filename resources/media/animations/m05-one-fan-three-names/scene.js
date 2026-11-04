// M05 · One fan, three names — slide M05_S03.
// Alex asks a simple question. Three systems each know part of the answer, under three different names
// for the same fan, so nothing joins up. Give the fan one identity and the three answers add up.
// Clips: 1 Alex's question; 2 three systems, three names; 3 nothing joins; 4 one identity, one answer.

const root = $('root');

// ---------------------------------------------------------------- Alex and the fan
const ask = svg('g', {}, root);
const askG = alexSays(ask, ['Is AHU-2 OK?'], { r: 40, w: 290 });
const AX = 880, AY = 300;
const ahu = svg('g', { transform: `translate(${AX} ${AY})` }, root);
svg('rect', { x: -130, y: -86, width: 260, height: 172, rx: 22, fill: '#5D5C72' }, ahu);
svg('circle', { r: 60, cy: -6, fill: '#4A495C' }, ahu);
const fan = fanIcon(svg('g', { transform: 'translate(0 -6)' }, ahu), { r: 62, col: '#DDDBEA', ring: false });
const idChip = svg('g', {}, root);
chip(idChip, 0, 0, 'one id: ahu/chem/2', { size: 26, fill: C.purple, color: '#FFFFFF' });

// ---------------------------------------------------------------- three systems
function system(x, y, w, title, name, lines, nameSize = 30) {
  const outer = svg('g', {}, root);
  const g = svg('g', {}, outer);
  card(g, w, 196);
  text(g, 26, 42, title, 't24', { style: 'font-weight:800;letter-spacing:1px' });
  svg('rect', { x: 18, y: 58, width: w - 36, height: 54, rx: 12, fill: C.purpleLt }, g);
  text(g, 32, 95, name, 'pu', { style: `font-size:${nameSize}px;font-weight:800` });
  lines.forEach((s, i) => text(g, 26, 146 + i * 32, s, 't24', { style: `fill:${C.ink}` }));
  return { outer, g, x, y, w };
}
const SYS = [
  system(40, 220, 440, 'BMS', 'AHU2_CHEM', ['supply air 71.6 °F', 'status: RUN']),
  system(1260, 220, 440, 'MAINTENANCE SYSTEM', 'Asset 10442', ['2 open work orders', 'last service: March 2024']),
  system(590, 430, 580, 'CONTRACTOR’S EMAIL', '“the big fan on the chemistry roof”', ['bearing noise reported on Tuesday'], 26),
];
// links from each system to the fan
const LINKS = [
  [[480, 318], [600, 318], [640, 300], [748, 300]],
  [[1260, 318], [1140, 318], [1120, 300], [1012, 300]],
  [[880, 428], [880, 410], [880, 400], [880, 388]],
].map(P => {
  const g = svg('g', {}, root);
  const path = svg('path', { d: cubicPartial(P, 1), fill: 'none', 'stroke-width': 6, 'stroke-linecap': 'round' }, g);
  const [mx, my] = cubicAt(P, 0.5);
  const q = svg('g', { transform: `translate(${mx} ${my})` }, g);
  ICON.question(q, 20);
  return { g, path, q };
});

// ---------------------------------------------------------------- the answer
const answer = svg('g', { transform: 'translate(1080 30)' }, root);
svg('rect', { width: 620, height: 128, rx: 20, fill: C.purple }, answer);
text(answer, 30, 52, 'Running, but the bearing is noisy', 'wh', { style: 'font-size:30px;font-weight:700' });
text(answer, 30, 94, 'and 2 work orders are open', 'wh', { style: 'font-size:30px;font-weight:700' });
const stuck = svg('g', {}, root);
text(stuck, 0, 0, 'Same fan? No system can tell.', 't36', { style: `fill:${C.ink}` });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'One thing, one identity: then the three answers add up.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Alex’s question', end: 3.0 },
  { name: 'Three systems, three names', end: 7.8 },
  { name: 'Nothing joins up', end: 11.2 },
  { name: 'One identity, one answer', end: 15.6 },
];

function render(t) {
  reveal(ask, E.p(t, 0.2, 0.5, E.out), 12, 'translate(80 96)');
  ahu.setAttribute('opacity', E.p(t, 0.8, 0.6));
  fan.blades.setAttribute('transform', `rotate(${t * 260})`);

  SYS.forEach((s, i) => reveal(s.outer, E.p(t, 3.3 + i * 1.3, 0.5, E.out), 16, `translate(${s.x} ${s.y})`));

  const joined = E.p(t, 11.8, 0.6);
  LINKS.forEach((L, i) => {
    const k = E.p(t, 8.2 + i * 0.4, 0.5);
    L.g.setAttribute('opacity', k);
    attr(L.path, { stroke: joined > 0.5 ? C.purple : C.hair, 'stroke-dasharray': joined > 0.5 ? 'none' : '4 12' });
    L.q.setAttribute('opacity', 1 - joined);
  });
  reveal(stuck, E.p(t, 9.6, 0.5, E.out) * (1 - joined), 10, 'translate(40 672)');

  pop(idChip, E.p(t, 12.2, 0.4, E.back), 0, 0, `translate(${AX} ${AY - 118})`);
  reveal(answer, E.p(t, 13.0, 0.5, E.out), 12, 'translate(1080 30)');
  reveal(rule, E.p(t, 14.2, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
