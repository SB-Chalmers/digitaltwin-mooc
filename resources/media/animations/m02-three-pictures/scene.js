// M02 · One word, three pictures — the hook of video 2.1, and its payoff in 2.7.
// The director says "let's get a digital twin of the chemistry building". Alex, Sam and Robin all nod,
// and each pictures something different: a dashboard that warns, a live model that runs AHU-2, one block
// on the city's heat map. Same word, three things. Clip 5 (shown in 2.7) names them with Module 2's words.
// Clips: 1 the director's line; 2 Alex's picture; 3 Sam's; 4 Robin's; 5 the words for each (wrap-up).

const root = $('root');

// ---------------------------------------------------------------- the director
const boss = svg('g', {}, root);
{
  svg('circle', { r: 34, fill: C.surface }, boss);
  ICON.person(svg('g', { transform: 'translate(0 18) scale(1.05)' }, boss), C.muted);
  svg('rect', { x: 52, y: -36, width: 940, height: 72, rx: 18, fill: C.surface }, boss);
  text(boss, 80, 11, '“Let’s get a digital twin of the chemistry building.”', 't30i', { style: 'font-weight:700' });
  text(boss, 0, 66, 'the director', 'mid t24');
}

// ---------------------------------------------------------------- three people, three cards
const COLS = [290, 870, 1450], CW = 500, CH = 270, CY = 318;
const PEOPLE = ['alex', 'sam', 'robin'];
const cols = PEOPLE.map((who, i) => {
  const o = { who };
  o.head = svg('g', {}, root);
  personAvatar(svg('g', { transform: 'translate(0 190)' }, o.head), who, { r: 40 });
  castTag(o.head, who, 0, 262);
  o.card = svg('g', {}, root);
  card(o.card, CW, CH);
  o.pic = svg('g', {}, o.card);
  return o;
});
// thought dots from each head to its card
const dots = cols.map(() => svg('g', {}, root));
dots.forEach((g, i) => [0, 1, 2].forEach(j => svg('circle', { cx: COLS[i] + 70 + j * 18, cy: 300 + j * 6, r: 4 + j * 1.5, fill: C.hair }, g)));

function caption(o, s) { return text(o.pic, 28, 46, s, 't30i', { style: 'font-weight:700' }); }

// Alex: a dashboard that warns
{
  const o = cols[0]; caption(o, 'a dashboard that warns');
  const d = svg('g', { transform: 'translate(28 72)' }, o.pic);
  svg('rect', { width: 444, height: 126, rx: 14, fill: C.ink }, d);
  text(d, 20, 34, 'AHU-2 · vibration', '', { style: 'font-size:22px;font-weight:700;fill:#C4C1DA' });
  const pts = []; for (let k = 0; k <= 40; k++) { const x = 20 + k * 10, y = 96 - (k < 26 ? 8 * Math.sin(k * 0.9) + 10 : 10 + (k - 26) * 4 + 6 * Math.sin(k)); pts.push(`${x},${y.toFixed(1)}`); }
  o.line = svg('polyline', { points: pts.join(' '), fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-linejoin': 'round' }, d);
  o.alert = svg('g', { transform: 'translate(318 36)' }, d);
  svg('rect', { x: -10, y: -22, width: 120, height: 40, rx: 20, fill: C.amber }, o.alert);
  text(o.alert, 50, 7, '+40%', 'mid', { style: `font-size:22px;font-weight:800;fill:${C.ink}` });
}
// Sam: a live model that runs AHU-2
{
  const o = cols[1]; caption(o, 'a model that runs AHU-2');
  const bg = svg('g', { transform: 'translate(120 150)' }, o.pic);
  o.bld = chemBuilding(bg, { S: 22 });
  const tw = svg('g', { transform: 'translate(310 84)' }, o.pic);
  svg('rect', { width: 150, height: 104, rx: 14, fill: C.ink }, tw);
  text(tw, 16, 30, 'TWIN', '', { style: 'font-size:18px;font-weight:800;fill:#C4C1DA;letter-spacing:2px' });
  text(tw, 16, 74, '21°', 'wh', { style: 'font-size:38px;font-weight:800' });
  o.in = svg('path', { d: 'M178 104 C220 80 270 84 304 112', fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' }, o.pic);
  o.out = svg('path', { d: 'M304 200 C270 232 220 232 180 210', fill: 'none', stroke: C.purple, 'stroke-width': 5, 'stroke-linecap': 'round' }, o.pic);
  o.inP = [[190, 96], [220, 70], [270, 70], [302, 100]];
  o.outP = [[302, 172], [270, 206], [220, 206], [196, 186]];
}
// Robin: one block on the city's heat map
{
  const o = cols[2]; caption(o, 'a block on the city’s heat map');
  const m = svg('g', { transform: 'translate(28 70)' }, o.pic);
  svg('rect', { width: 444, height: 134, rx: 14, fill: C.tealLt }, m);
  o.cells = [];
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 12; c++) {
    const v = rnd();
    const cell = svg('rect', { x: 12 + c * 35.5, y: 12 + r * 30, width: 31, height: 26, rx: 4, fill: lerpColor('#D5ECEA', '#237F7C', v * 0.9) }, m);
    o.cells.push({ cell, k: (r + c) / 16 });
  }
  o.chem = svg('g', {}, m);
  svg('rect', { x: 12 + 7 * 35.5 - 3, y: 12 + 2 * 30 - 3, width: 37, height: 32, rx: 6, fill: C.purple, stroke: '#FFFFFF', 'stroke-width': 3 }, o.chem);
}
const line4 = text(root, 40, 676, 'Same word, three different things.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- 5 · the words for each (wrap-up)
const WORDS = [
  ['a digital shadow', C.teal, '#FFFFFF'],
  ['a digital twin, level 4–5', C.purple, '#FFFFFF'],
  ['an aggregate, at city scale', C.amber, C.ink],
];
const chips = WORDS.map(([s, fill, col], i) => {
  const g = svg('g', {}, root);
  const w = s.length * 28 * 0.56 + 44;
  svg('rect', { x: -w / 2, y: -26, width: w, height: 52, rx: 26, fill }, g);
  text(g, 0, 10, s, 'mid', { style: `font-size:28px;font-weight:700;fill:${col}` });
  return g;
});
const line5 = text(root, 40, 676, 'Now you have the words to tell them apart.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'The director', end: 3.4 },
  { name: 'Alex’s picture', end: 6.2 },
  { name: 'Sam’s picture', end: 9.2 },
  { name: 'Robin’s picture', end: 12.6 },
  { name: 'The words for each', end: 15.4 },
];
const T = [3.6, 6.4, 9.4];

function render(t) {
  reveal(boss, E.p(t, 0.2, 0.6, E.out), 14, 'translate(76 60)');
  cols.forEach((o, i) => {
    reveal(o.head, E.p(t, 1.4 + i * 0.35, 0.5, E.out), 14, `translate(${COLS[i]} 0)`);
    dots[i].setAttribute('opacity', E.p(t, T[i], 0.4));
    reveal(o.card, E.p(t, T[i] + 0.3, 0.5, E.out), 16, `translate(${COLS[i] - CW / 2} ${CY})`);
  });
  // Alex: the trend draws, then the alert pops
  const a = cols[0];
  a.line.setAttribute('stroke-dasharray', '700'); a.line.setAttribute('stroke-dashoffset', 700 * (1 - E.p(t, T[0] + 0.7, 1.2)));
  pop(a.alert, E.p(t, T[0] + 1.9, 0.4, E.back), 50, 0, 'translate(318 36)');
  // Sam: data in, commands out, fan turning
  const s = cols[1];
  s.in.setAttribute('d', cubicPartial(s.inP, E.p(t, T[1] + 0.8, 0.7)));
  s.out.setAttribute('d', cubicPartial(s.outP, E.p(t, T[1] + 1.5, 0.7)));
  s.bld.spin(t * 200);
  // Robin: the map fills, then the chemistry block lights up
  const r = cols[2];
  r.cells.forEach(c => c.cell.setAttribute('opacity', E.p(t, T[2] + 0.7 + c.k * 0.9, 0.3)));
  pop(r.chem, E.p(t, T[2] + 2.0, 0.4, E.back), 12 + 7 * 35.5 + 15, 12 + 2 * 30 + 13);
  line4.setAttribute('opacity', E.p(t, 12.0, 0.4) * (1 - E.p(t, 12.8, 0.3)));
  // 5 · the words
  chips.forEach((g, i) => reveal(g, E.p(t, 13.0 + i * 0.5, 0.4, E.out), 10, `translate(${COLS[i]} ${CY + CH - 34})`));
  line5.setAttribute('opacity', E.p(t, 14.6, 0.4));
}

Stage.scene({ clips, render });
