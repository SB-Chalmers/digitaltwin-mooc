// M07 · A week with an AI assistant — video 7.2 (MLO7.2).
// Sam connects an AI assistant to the campus twin, and Alex and Sam use it for a week. Each day shows one thing
// LLMs are good at: data mining, plain-language insight, prototyping, keeping the twin up to date, brainstorming.
// Clips: 1 Alex, the assistant and the week; 2 Monday; 3 Tuesday; 4 Wednesday; 5 Thursday; 6 Friday.

const root = $('root');

// ---------------------------------------------------------------- header: Alex + assistant + twin
const head = svg('g', {}, root);
alexAvatar(svg('g', { transform: 'translate(56 66)' }, head), { r: 46 });
samAvatar(svg('g', { transform: 'translate(160 66)' }, head), { r: 46 });
const ai = svg('g', { transform: 'translate(272 66)' }, head);
svg('circle', { r: 40, fill: C.purple }, ai);
text(ai, 0, 12, 'AI', 'mid wh', { style: 'font-size:32px;font-weight:800' });
const link = svg('path', { d: 'M322 66 H420', stroke: C.teal, 'stroke-width': 5, 'stroke-dasharray': '2 12', 'stroke-linecap': 'round', fill: 'none' }, head);
const twin = svg('g', { transform: 'translate(476 74)' }, head);
const cb = chemBuilding(twin, { S: 15, purple: true, windows: false });
text(head, 540, 58, 'An AI assistant, connected to the campus twin', 't36');
text(head, 540, 100, 'one week with Alex, who runs the campus, and Sam, who builds the twin', 't30');

// ---------------------------------------------------------------- the five days
const X = i => 40 + i * 336, Y = 168, W = 316, H = 384;
const DAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
const SKILL = ['Data mining', 'Insight, no code', 'Prototyping', 'Updating', 'Brainstorming'];
const CAP = [
  ['Every piece of', 'equipment from the', '2008 PDFs, in an hour'],
  ['“What did AHU-2 do', 'last night?” answered', 'in plain language'],
  ['Sam has a dashboard', 'for the lab managers', 'by the afternoon'],
  ['Sam drafts ontology', 'changes for Lab 3,', 'Alex checks them'],
  ['Use cases, people', 'and risks for the', 'next phase'],
];
const slots = DAYS.map((d, i) => {
  const g = svg('g', { transform: `translate(${X(i)} ${Y})` }, root);
  svg('rect', { width: W, height: H, rx: 20, fill: 'none', stroke: C.hair, 'stroke-width': 3, 'stroke-dasharray': '10 10' }, g);
  text(g, 24, 46, d, 't24', { style: 'font-weight:800;letter-spacing:2px' });
  return g;
});
const days = DAYS.map((d, i) => {
  const g = svg('g', {}, root);
  card(g, W, H);
  svg('rect', { width: W, height: 8, rx: 4, fill: [C.purple, C.teal, C.purple, C.teal, C.purple][i] }, g);
  text(g, 24, 46, d, 't24', { style: `font-weight:800;letter-spacing:2px;fill:${C.purple}` });
  text(g, 24, 86, SKILL[i], '', { style: 'font-size:30px;font-weight:800' });
  const art = svg('g', { transform: 'translate(0 104)' }, g);  // drawing area 316 × 170
  const cap = svg('g', {}, g);
  CAP[i].forEach((s, j) => text(cap, 24, 306 + j * 30, s, 't24', { style: `fill:${C.ink}` }));
  if (i === 2 || i === 3) samAvatar(svg('g', { transform: `translate(${W - 44} 40)` }, g), { r: 24 });  // Sam's days
  return { g, art, cap, parts: [] };
});
// a part keeps the transform it was drawn with
const base0 = el => (el.__b ??= el.getAttribute('transform') || '');

// Monday: three PDFs become a table
(() => {
  const D = days[0], a = D.art;
  const docs = svg('g', {}, a);
  [0, 1, 2].forEach(j => {
    const g = svg('g', { transform: `translate(${26 + j * 14} ${20 + j * 14})` }, docs);
    svg('rect', { width: 76, height: 96, rx: 6, fill: '#FFFFFF', stroke: C.muted, 'stroke-width': 3 }, g);
    for (let r = 0; r < 4; r++) svg('line', { x1: 12, y1: 24 + r * 16, x2: 62 - (r % 2) * 16, y2: 24 + r * 16, stroke: C.hair, 'stroke-width': 4 }, g);
    if (j === 2) text(g, 38, 88, '2008', 'mid', { style: `font-size:16px;font-weight:800;fill:${C.muted}` });
  });
  const arrow = svg('path', { d: 'M140 86 h34 m-12 -12 l12 12 l-12 12', fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, a);
  const tbl = svg('g', { transform: 'translate(188 28)' }, a);
  svg('rect', { width: 108, height: 120, rx: 8, fill: C.tealLt }, tbl);
  const rows = [0, 1, 2, 3, 4].map(r => {
    const row = svg('g', {}, tbl);
    svg('rect', { x: 8, y: 10 + r * 22, width: 40, height: 12, rx: 3, fill: r ? C.teal : C.ink, opacity: r ? 0.8 : 1 }, row);
    svg('rect', { x: 54, y: 10 + r * 22, width: 46, height: 12, rx: 3, fill: r ? '#FFFFFF' : C.ink }, row);
    return row;
  });
  D.parts = [[docs, 0.5], [arrow, 1.1], [tbl, 1.4], ...rows.map((r, j) => [r, 1.6 + j * 0.15])];
})();

// Tuesday: a question and the night curve
(() => {
  const D = days[1], a = D.art;
  const q = svg('g', { transform: 'translate(24 6)' }, a);
  svg('rect', { width: 268, height: 52, rx: 14, fill: C.surface }, q);
  text(q, 16, 34, 'What did AHU-2 do…?', '', { style: 'font-size:22px;font-weight:700' });
  const ch = svg('g', { transform: 'translate(24 76)' }, a);
  svg('line', { x1: 0, y1: 84, x2: 268, y2: 84, stroke: C.hair, 'stroke-width': 3 }, ch);
  const P = [[0, 70], [40, 68], [80, 40], [110, 22], [150, 24], [180, 30], [210, 62], [268, 66]];
  const usual = svg('path', { d: polyPartial([[0, 70], [80, 68], [210, 66], [268, 66]], 1), stroke: C.hair, 'stroke-width': 4, 'stroke-dasharray': '6 8', fill: 'none' }, ch);
  D.curve = svg('path', { d: '', stroke: C.amber, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, ch);
  D.P = P;
  const lbl = svg('g', {}, ch);
  text(lbl, 134, 10, '+30% at night', 'mid', { style: `font-size:20px;font-weight:800;fill:${C.ink}` });
  D.parts = [[q, 0.5], [usual, 1.0], [lbl, 2.2]];
})();

// Wednesday: a dashboard prototype
(() => {
  const D = days[2], a = D.art;
  const scr = svg('g', { transform: 'translate(24 8)' }, a);
  svg('rect', { width: 268, height: 160, rx: 12, fill: C.surface, stroke: C.hair, 'stroke-width': 3 }, scr);
  svg('rect', { x: 0, y: 0, width: 268, height: 26, rx: 12, fill: C.purpleLt }, scr);
  const tiles = [0, 1, 2].map(j => {
    const t = svg('g', { transform: `translate(${14 + j * 84} 40)` }, scr);
    svg('rect', { width: 72, height: 46, rx: 8, fill: '#FFFFFF' }, t);
    svg('rect', { x: 10, y: 14, width: 30 + j * 8, height: 16, rx: 4, fill: [C.teal, C.purple, C.amber][j] }, t);
    return t;
  });
  const bars = [0, 1, 2, 3, 4, 5, 6].map(j => svg('rect', { x: 18 + j * 34, y: 0, width: 22, height: 0, rx: 4, fill: j === 4 ? C.amber : C.teal }, scr));
  D.bars = bars;
  D.parts = [[scr, 0.5], ...tiles.map((t, j) => [t, 0.9 + j * 0.2])];
})();

// Thursday: the ontology gets a new node, Alex checks it
(() => {
  const D = days[3], a = D.art;
  const N = (x, y, s, col, w) => {
    const g = svg('g', { transform: `translate(${x} ${y})` }, a);
    svg('rect', { x: -w / 2, y: -22, width: w, height: 44, rx: 12, fill: '#FFFFFF', stroke: col, 'stroke-width': 3 }, g);
    text(g, 0, 8, s, 'mid', { style: 'font-size:20px;font-weight:700' });
    return g;
  };
  const e1 = svg('line', { x1: 80, y1: 40, x2: 230, y2: 40, stroke: C.muted, 'stroke-width': 4 }, a);
  const e2 = svg('line', { x1: 230, y1: 40, x2: 160, y2: 130, stroke: C.teal, 'stroke-width': 4, 'stroke-dasharray': '6 6' }, a);
  const n1 = N(80, 40, 'AHU-2', C.muted, 100), n2 = N(230, 40, 'Lab 3', C.muted, 100);
  const n3 = N(160, 130, 'new sensor', C.teal, 140);
  const ok = svg('g', {}, a); ICON.check(ok, C.teal, 18);
  D.ok = ok;
  D.parts = [[e1, 0.5], [n1, 0.5], [n2, 0.6], [e2, 1.2], [n3, 1.3]];
})();

// Friday: sticky notes
(() => {
  const D = days[4], a = D.art;
  const notes = [['use cases', C.purpleLt, -4], ['who?', C.tealLt, 3], ['risks', C.amberLt, -2], ['budget', C.purpleLt, 4], ['next step', C.tealLt, -3]];
  D.parts = notes.map(([s, col, r], j) => {
    const x = 24 + (j % 3) * 92, y = 8 + Math.floor(j / 3) * 84;
    const g = svg('g', { transform: `translate(${x} ${y}) rotate(${r} 40 36)` }, a);
    svg('rect', { width: 84, height: 72, rx: 6, fill: col }, g);
    text(g, 42, 44, s, 'mid', { style: 'font-size:17px;font-weight:700' });
    return [g, 0.5 + j * 0.25, `translate(${x} ${y}) rotate(${r} 40 36)`];
  });
})();

// ---------------------------------------------------------------- render
const T0 = [2.6, 5.8, 9.0, 12.2, 15.4];
const clips = [{ name: 'Alex and the assistant', end: 2.4 }].concat(DAYS.map((d, i) => ({ name: SKILL[i], end: T0[i] + 2.8 })));

function render(t) {
  reveal(head, E.p(t, 0.1, 0.6, E.out), 12);
  link.setAttribute('stroke-dashoffset', -t * 30);
  cb.spin(t * 120);
  slots.forEach((s, i) => s.setAttribute('opacity', E.p(t, 0.6 + i * 0.12, 0.4) * (1 - E.p(t, T0[i], 0.3))));
  days.forEach((D, i) => {
    const t0 = T0[i];
    reveal(D.g, E.p(t, t0, 0.5, E.out), 16, `translate(${X(i)} ${Y})`);
    D.parts.forEach(([el, dt]) => reveal(el, E.p(t, t0 + dt, 0.4, E.out), 8, base0(el)));
    reveal(D.cap, E.p(t, t0 + 1.8, 0.4, E.out), 6);
  });
  // Tuesday's curve draws
  const tue = days[1];
  tue.curve.setAttribute('d', polyPartial(tue.P, E.p(t, T0[1] + 1.2, 1.0)));
  // Wednesday's bars grow
  days[2].bars.forEach((b, j) => {
    const h = [28, 36, 24, 42, 54, 32, 26][j] * E.p(t, T0[2] + 1.4 + j * 0.08, 0.4, E.out);
    attr(b, { y: 148 - h, height: h });
  });
  // Thursday: Alex approves
  pop(days[3].ok, E.p(t, T0[3] + 2.0, 0.4, E.back), 0, 0, 'translate(244 108)');
}

Stage.scene({ clips, render });
