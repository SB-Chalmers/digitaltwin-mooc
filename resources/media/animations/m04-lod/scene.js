// M04 · Level of detail — video 4.4, slide "Level of detail".
// The chemistry building as the city model can hold it: LoD0 footprint, LoD1 block, LoD2 roof shape,
// LoD3 outer details (windows, AHU-2), and indoor spaces (Lab 3). Each level answers different questions.
// Higher isn't better: Robin's heat plan needs LoD1 with attributes, Alex needs the rooms.
// Clips: 1 LoD0; 2 LoD1; 3 LoD2; 4 LoD3; 5 indoor; 6 which one?

const root = $('root');
const I = Iso(64);
const OX = 640, OY = 300;                                   // where the building's origin sits
const W = 4, Dd = 3, H = 3, A = { x: 1.1, y: 0.7, w: 1.8, d: 1.3, h: 0.6 };
const G = [0, 1, 2, 3, 4].map(() => svg('g', { transform: `translate(${OX} ${OY})` }, root));
const at = (x, y, z = 0) => { const p = I.iso(x, y, z); return [OX + p[0], OY + p[1]]; };

// ground shadow under every level
const ground = svg('g', { transform: `translate(${OX} ${OY})` }, root);
root.insertBefore(ground, G[0]);
svg('polygon', { points: I.pts([[-0.6, -0.6], [W + 0.6, -0.6], [W + 0.6, Dd + 0.6], [-0.6, Dd + 0.6]]), fill: '#F3F6F4' }, ground);

// LoD0: footprint
svg('polygon', { points: I.pts([[0, 0], [W, 0], [W, Dd], [0, Dd]]), fill: C.purpleLt, stroke: C.purple, 'stroke-width': 4 }, G[0]);

// LoD1: a block at one height
const blk = I.box(G[1], 0, 0, W, Dd, H, C.grey);

// LoD2: the roof as it is: main roof plus the plant housing on top
I.box(G[2], 0, 0, W, Dd, H, C.grey);
I.box(G[2], A.x, A.y, A.w, A.d, A.h, ['#E6E4F0', '#C9C6DC', '#B7B4CE'], { z0: H });

// LoD3: windows, a door and AHU-2 itself
I.box(G[3], 0, 0, W, Dd, H, C.grey, { windows: 0.75 });
{
  const d = I.iso(1.6, Dd, 0), e = I.iso(2.2, Dd, 0), f = I.iso(2.2, Dd, 0.75), g = I.iso(1.6, Dd, 0.75);
  svg('polygon', { points: [d, e, f, g].map(p => p.join(',')).join(' '), fill: C.purple }, G[3]);
  I.box(G[3], A.x, A.y, A.w, A.d, A.h, ['#8B8A9C', '#6E6D80', '#5D5C72'], { z0: H });
  const fc = I.iso(A.x + A.w / 2, A.y + A.d / 2, H + A.h);
  const fan = svg('g', { transform: `translate(${fc[0]} ${fc[1]}) scale(1 0.5)` }, G[3]);
  svg('circle', { r: 34, fill: '#4A495C' }, fan);
  const bl = svg('g', { stroke: '#DDDBEA', 'stroke-width': 8, 'stroke-linecap': 'round' }, fan);
  for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3; svg('line', { x1: 0, y1: 0, x2: 27 * Math.cos(a), y2: 27 * Math.sin(a) }, bl); }
}

// indoor: see-through shell, floor slabs, six labs on the middle floor, Lab 3 picked out
{
  const g = G[4];
  const shell = I.box(g, 0, 0, W, Dd, H, C.grey);
  shell.el.setAttribute('opacity', 0.28);
  [1].forEach(z => svg('polygon', { points: I.pts([[0, 0, z], [W, 0, z], [W, Dd, z], [0, Dd, z]]), fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2, opacity: 0.9 }, g));
  const rw = W / 3, rd = Dd / 2;
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const n = r * 3 + c + 1, lab3 = n === 3;
    const x = c * rw + 0.06, y = r * rd + 0.06, w = rw - 0.12, d = rd - 0.12;
    svg('polygon', { points: I.pts([[x, y, 1], [x + w, y, 1], [x + w, y + d, 1], [x, y + d, 1]]), fill: lab3 ? C.purple : C.purpleLt, stroke: lab3 ? C.purple : C.purp[0], 'stroke-width': 2 }, g);
    const p = I.iso(x + w / 2, y + d / 2, 1);
    text(g, p[0], p[1] + 8, `Lab ${n}`, 'mid', { style: `font-size:22px;font-weight:700;fill:${lab3 ? '#FFFFFF' : C.purple}` });
  }
  svg('polygon', { points: I.pts([[0, 0, H], [W, 0, H], [W, Dd, H], [0, Dd, H]]), fill: 'none', stroke: C.muted, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, g);
}

// ---------------------------------------------------------------- the ladder on the left
const LV = [
  ['LoD0', 'footprint'], ['LoD1', 'block'], ['LoD2', 'roof shape'], ['LoD3', 'outer details'], ['Indoor', 'rooms'],
];
const ladder = LV.map(([a, b], i) => {
  const g = svg('g', { transform: `translate(40 ${86 + i * 112})` }, root);
  const bg = svg('rect', { x: 0, y: -46, width: 300, height: 88, rx: 18, fill: C.surface }, g);
  const t1 = text(g, 24, -4, a, '', { style: 'font-size:34px;font-weight:800' });
  const t2 = text(g, 24, 30, b, 't24');
  return { g, bg, t1, t2 };
});

// ---------------------------------------------------------------- what each level answers (right)
const ANS = [
  ['Where is it?', 'How big is the plot?'],
  ['How much floor area?', 'Heat demand per building'],
  ['Which roofs get sun?', 'Where can the plant go?'],
  ['Where are the windows?', 'Where is AHU-2?'],
  ['Which room is too hot?', 'Lab 3'],
];
const ansG = ANS.map(lines => {
  const g = svg('g', {}, root);
  text(g, 0, 0, 'ANSWERS', 't24', { style: `font-weight:800;letter-spacing:2px;fill:${C.purple}` });
  lines.forEach((s, j) => text(g, 0, 52 + j * 46, s, j ? 't30' : 't36'));
  return g;
});
const attrs = svg('g', {}, root);
['floor area', 'year built', 'heat demand'].forEach((s, i) => chip(attrs, 0, i * 62, s, { size: 26, fill: C.purpleLt }));

// ---------------------------------------------------------------- which one?
const who = svg('g', {}, root);
{
  const r = svg('g', { transform: 'translate(0 0)' }, who);
  if (typeof robinSays === 'function') robinSays(r, ['LoD1, with attributes'], { r: 34, w: 360 });
  const a = svg('g', { transform: 'translate(0 120)' }, who);
  if (typeof alexSays === 'function') alexSays(a, ['The rooms'], { r: 34, w: 360 });
}
const caption = svg('g', {}, root);
text(caption, 0, 0, 'Higher isn’t better.', 't36');
text(caption, 0, 46, 'Pick the one that answers', 't30 pu', { style: 'font-weight:700' });
text(caption, 0, 86, 'the question.', 't30 pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const T = [0, 3.4, 7.0, 10.6, 14.2, 18.0];
const clips = [
  { name: 'LoD0 · footprint', end: 3.4 },
  { name: 'LoD1 · block', end: 7.0 },
  { name: 'LoD2 · roof shape', end: 10.6 },
  { name: 'LoD3 · outer details', end: 14.2 },
  { name: 'Indoor · rooms', end: 18.0 },
  { name: 'Which one?', end: 23.0 },
];

function render(t) {
  // which level is showing, with a short cross-fade
  const lvl = T.slice(0, 5).map((t0, i) => E.p(t, t0 + 0.3, 0.6) * (i < 4 ? 1 - E.p(t, T[i + 1] + 0.3, 0.5) : 1));
  // final clip: back to LoD1 for Robin, then the rooms for Alex
  const fin = E.p(t, 18.4, 0.6), fin2 = E.p(t, 20.6, 0.6);
  ground.setAttribute('opacity', E.p(t, 0.1, 0.5));
  const op = lvl.map((v, i) => i === 1 ? Math.max(v, fin * (1 - fin2)) : i === 4 ? Math.max(v * (1 - fin), fin2) : v);
  G.forEach((g, i) => g.setAttribute('opacity', op[i]));
  setGrow(blk, Math.max(E.p(t, 3.8, 1.0), t > 7 ? 1 : 0));

  ladder.forEach((l, i) => {
    reveal(l.g, E.p(t, 0.2 + i * 0.12, 0.5, E.out), 10, `translate(40 ${86 + i * 112})`);
    const on = fin > 0 ? (i === 1 ? Math.max(fin * (1 - fin2), 0.35 * fin2) : i === 4 ? fin2 : 0) : lvl[i];
    l.bg.setAttribute('fill', lerpColor(C.surface, C.purple, on));
    l.t1.setAttribute('style', `font-size:34px;font-weight:800;fill:${on > 0.5 ? '#FFFFFF' : C.ink}`);
    l.t2.setAttribute('style', `font-size:24px;fill:${on > 0.5 ? '#FFFFFF' : C.muted}`);
  });

  ansG.forEach((g, i) => reveal(g, lvl[i] * (1 - fin), 10, 'translate(1180 120)'));
  reveal(attrs, E.p(t, 5.4, 0.5, E.out) * (1 - E.p(t, 7.3, 0.4)) + 0, 10, 'translate(1300 380)');
  reveal(who, fin, 10, 'translate(1180 130)');
  // Alex's line only once the rooms are back
  who.lastChild.setAttribute('opacity', fin2);
  reveal(caption, E.p(t, 21.6, 0.6, E.out), 10, 'translate(1180 430)');
}

Stage.scene({ clips, render });
