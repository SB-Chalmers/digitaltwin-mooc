// M07 · Everything is getting cheaper — video 7.4 (MLO7.1).
// Three things a twin needs, each then and now: sensors and small computers, the software stack, and a custom
// tool. The bars are qualitative (no invented prices): each one shrinks against a ghost of how it was.
// Clips: 1 how it was; 2 sensors and small computers; 3 software; 4 a custom tool, and the point.

const root = $('root');
const BX = 470, BW = 820;

const ROWS = [
  { name: ['Sensors and', 'small computers'], now: 0.2, cap: 'Hundreds of them in one building is now normal', icon: 'sensor' },
  { name: ['Software for', 'the twin'], now: 0.28, cap: 'Open source covers most of the stack', icon: 'code' },
  { name: ['A custom tool'], now: 0.25, cap: 'A team for a month → one person for a week', icon: 'tool' },
];

const head = svg('g', {}, root);
text(head, BX, 34, 'WHAT IT TAKES TO BUILD', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const key = svg('g', { transform: `translate(${BX + 470} 0)` }, head);
svg('rect', { x: 0, y: 14, width: 34, height: 24, rx: 6, fill: 'none', stroke: C.muted, 'stroke-width': 3, 'stroke-dasharray': '6 5' }, key);
text(key, 46, 34, 'ten years ago', 't24');
svg('rect', { x: 230, y: 14, width: 34, height: 24, rx: 6, fill: C.teal }, key);
text(key, 276, 34, 'now', 't24');

const rows = ROWS.map((r, i) => {
  const y = 80 + i * 170;
  const g = svg('g', { transform: `translate(0 ${y})` }, root);
  const ic = svg('g', { transform: 'translate(90 64)' }, g);
  svg('circle', { r: 50, fill: C.purpleLt }, ic);
  if (r.icon === 'sensor') {
    svg('rect', { x: -26, y: -20, width: 52, height: 40, rx: 8, fill: C.purple }, ic);
    [-12, 0, 12].forEach(x => svg('line', { x1: x, y1: 20, x2: x, y2: 30, stroke: C.purple, 'stroke-width': 4 }, ic));
    svg('circle', { r: 8, fill: C.teal, stroke: '#FFFFFF', 'stroke-width': 3 }, ic);
  } else if (r.icon === 'code') {
    text(ic, 0, 14, '</>', 'mid', { style: `font-size:38px;font-weight:800;fill:${C.purple}` });
  } else {
    svg('rect', { x: -30, y: -24, width: 60, height: 44, rx: 6, fill: '#FFFFFF', stroke: C.purple, 'stroke-width': 4 }, ic);
    [[-18, 8, 10], [-4, 0, 18], [10, -6, 24]].forEach(([x, , h]) => svg('rect', { x, y: 14 - h, width: 9, height: h, fill: C.teal }, ic));
  }
  r.name.forEach((s, j) => text(g, 170, 56 + j * 40 - (r.name.length - 1) * 20, s, '', { style: 'font-size:34px;font-weight:800' }));
  const ghost = svg('rect', { x: BX, y: 30, width: BW, height: 68, rx: 14, fill: 'none', stroke: C.muted, 'stroke-width': 3, 'stroke-dasharray': '12 9' }, g);
  const bar = svg('rect', { x: BX, y: 30, width: BW, height: 68, rx: 14, fill: C.teal }, g);
  const cap = svg('g', {}, g);
  text(cap, BX, 142, r.cap, 't30i', { style: 'font-weight:700' });
  return { g, y, ghost, bar, cap, r };
});

const rule = svg('g', {}, root);
text(rule, 0, 0, 'Building a twin is getting much cheaper.', 't36 pu');

// ---------------------------------------------------------------- render
const S0 = [3.0, 6.4, 9.8];
const clips = [{ name: 'How it was', end: 2.8 }, { name: 'Sensors and small computers', end: 6.2 },
  { name: 'Software', end: 9.6 }, { name: 'A custom tool, and the point', end: 14.4 }];

function render(t) {
  reveal(head, E.p(t, 0.1, 0.5, E.out), 8);
  rows.forEach((R, i) => {
    reveal(R.g, E.p(t, 0.3 + i * 0.35, 0.5, E.out), 14, `translate(0 ${R.y})`);
    const grow = E.p(t, 0.6 + i * 0.35, 0.9, E.out);
    const shrink = E.p(t, S0[i] + 0.3, 1.4, E.inOut);
    const w = BW * grow * E.lerp(1, R.r.now, shrink);
    attr(R.bar, { width: Math.max(0.01, w), fill: lerpColor(C.muted, C.teal, shrink) });
    R.ghost.setAttribute('opacity', E.p(t, S0[i], 0.4));
    reveal(R.cap, E.p(t, S0[i] + 1.4, 0.5, E.out), 8);
  });
  reveal(rule, E.p(t, 12.6, 0.6, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
