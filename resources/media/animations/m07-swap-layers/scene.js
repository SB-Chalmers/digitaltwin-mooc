// M07 · Swap, don't rebuild — video 7.4 (MLO7.1, MLO7.2).
// The twin as a stack of layers. The top three (AI model, platform, sensors) can each be swapped for another
// one; the bottom three (ontology, data, building) stay. That is what open standards and an ontology buy you.
// Clips: 1 the stack; 2 each swappable layer is replaced; 3 what stays.

const root = $('root');
const X = 300, W = 660, H = 72, GAP = 14, Y0 = 40;
const LY = i => Y0 + i * (H + GAP);

const SWAP = [
  { name: 'AI model', from: 'cloud model, v1', to: 'local model' },
  { name: 'Platform', from: 'vendor X', to: 'open platform' },
  { name: 'Sensors', from: 'brand A, 2026', to: 'brand B, 2031' },
];
const STAY = ['Ontology', 'Data', 'The building'];

function layer(name, tag, { solid = false } = {}) {
  const g = svg('g', {}, root);
  svg('rect', { width: W, height: H, rx: 16, fill: solid ? C.purple : '#FFFFFF', stroke: solid ? C.purple : C.hair, 'stroke-width': 3, filter: solid ? '' : 'url(#shadow)' }, g);
  text(g, 28, 47, name, '', { style: `font-size:32px;font-weight:800;fill:${solid ? '#FFFFFF' : C.ink}` });
  if (tag) chip(g, W - 150, H / 2, tag, { size: 24, w: 250, fill: C.tealLt, color: C.ink });
  return g;
}
const olds = SWAP.map(s => layer(s.name, s.from));
const news = SWAP.map(s => layer(s.name, s.to));
const stays = STAY.map(s => layer(s, null, { solid: true }));

// brackets and labels
const brA = svg('g', {}, root), brB = svg('g', {}, root);
const bracket = (g, y0, y1, col) => svg('path', { d: `M${X + W + 30} ${y0} h20 V${y1} h-20`, fill: 'none', stroke: col, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
bracket(brA, LY(0), LY(2) + H, C.teal);
text(brA, X + W + 80, (LY(0) + LY(2) + H) / 2 - 6, 'Can be replaced', '', { style: `font-size:34px;font-weight:800;fill:${C.teal}` });
text(brA, X + W + 80, (LY(0) + LY(2) + H) / 2 + 34, 'one at a time', 't30');
bracket(brB, LY(3), LY(5) + H, C.purple);
text(brB, X + W + 80, (LY(3) + LY(5) + H) / 2 - 6, 'What stays', '', { style: `font-size:34px;font-weight:800;fill:${C.purple}` });
text(brB, X + W + 80, (LY(3) + LY(5) + H) / 2 + 34, 'open standards keep it yours', 't30');

const rule = svg('g', {}, root);
text(rule, 0, 0, 'Swap the AI next year without touching the rest.', 't36 pu');

// ---------------------------------------------------------------- render
const SW = [2.8, 4.4, 6.0];
const clips = [{ name: 'The stack', end: 2.6 }, { name: 'Swap the top three', end: 7.8 }, { name: 'What stays', end: 11.2 }];

function render(t) {
  // build the stack from the bottom up
  stays.forEach((g, i) => reveal(g, E.p(t, 0.1 + (2 - i) * 0.25, 0.5, E.out), 20, `translate(${X} ${LY(3 + i)})`));
  olds.forEach((g, i) => {
    const k = E.p(t, 0.9 + (2 - i) * 0.25, 0.5, E.out);
    const out = E.p(t, SW[i], 0.7, E.inOut);
    g.setAttribute('opacity', k * (1 - out));
    g.setAttribute('transform', `translate(${X + out * 260} ${LY(i) + (1 - k) * 20})`);
  });
  news.forEach((g, i) => {
    const inn = E.p(t, SW[i] + 0.5, 0.7, E.out);
    g.setAttribute('opacity', inn);
    g.setAttribute('transform', `translate(${X - (1 - inn) * 260} ${LY(i)})`);
  });
  reveal(brA, E.p(t, 8.0, 0.5, E.out), 0, `translate(${(1 - E.p(t, 8.0, 0.5, E.out)) * 20} 0)`);
  reveal(brB, E.p(t, 8.8, 0.5, E.out), 0, `translate(${(1 - E.p(t, 8.8, 0.5, E.out)) * 20} 0)`);
  reveal(rule, E.p(t, 9.6, 0.5, E.out), 10, `translate(${X} 672)`);
}

Stage.scene({ clips, render });
