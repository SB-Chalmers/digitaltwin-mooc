// M07 · One decision, four levels — video 7.3 (MLO7.2).
// AHU-2 uses more energy at night than it needs to. The same decision is played out four times, with the AI
// as the decision layer at a higher level of autonomy each time: it informs, recommends, acts with approval,
// acts alone. At level four it cuts the night airflow in every lab, while Lab 5 has an experiment running in
// its fume cupboard. The level should follow the risk.
// Clips: 1 the setup; 2 informs; 3 recommends; 4 acts with approval; 5 acts alone.

const root = $('root');
const FUME_LAB = 4;                       // Lab 5 (fume cupboards are in Labs 2 and 5, see _kit/alex.js)
const QUIET = [0, 2, 3, 5];               // labs without fume cupboards

// ---------------------------------------------------------------- the twin: AHU-2 and its labs, at night
const left = svg('g', { transform: 'translate(40 40)' }, root);
text(left, 0, 30, 'THE TWIN · 02:00', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
text(left, 0, 72, 'AHU-2 runs harder at night than it needs to', 't30i', { style: 'font-weight:700' });
const sch = labSchematic(svg('g', { transform: 'translate(0 110)' }, left));

// ---------------------------------------------------------------- the message the AI sends, per level
const MSG = [
  { ai: ['AHU-2 runs about 30% above its', 'usual night load.'], who: 'Alex decides what to do' },
  { ai: ['Cut the night airflow in the labs', 'without fume cupboards: 1, 3, 4, 6.'], who: 'Alex still decides' },
  { ai: ['The new night schedule is ready.', 'Apply it?'], who: 'Alex clicks yes or no', ask: true },
  { ai: ['02:00 · night airflow cut', 'in all six labs.'], who: 'Nobody is asked', warn: true },
];
const msgs = MSG.map(m => {
  const g = svg('g', {}, root);
  const box = svg('rect', { width: 700, height: 150, rx: 20, fill: m.warn ? C.amberLt : C.surface }, g);
  const b = svg('g', { transform: 'translate(52 52)' }, g);
  svg('circle', { r: 30, fill: C.purple }, b);
  text(b, 0, 10, 'AI', 'mid wh', { style: 'font-size:24px;font-weight:800' });
  m.ai.forEach((s, j) => text(g, 104, 50 + j * 40, s, 't30i', { style: 'font-weight:700' }));
  const who = svg('g', { transform: 'translate(0 172)' }, g);
  alexAvatar(svg('g', { transform: 'translate(24 0)' }, who), { r: 24 });
  text(who, 62, 10, m.who, 't30', { style: `font-weight:700;fill:${m.warn ? C.ink : C.teal}` });
  if (m.ask) {
    m.yes = svg('g', { transform: 'translate(540 100)' }, g);
    svg('rect', { x: -50, y: -26, width: 100, height: 52, rx: 26, fill: C.teal }, m.yes);
    text(m.yes, 0, 10, 'Yes', 'mid wh', { style: 'font-size:26px;font-weight:800' });
    const no = svg('g', { transform: 'translate(650 100)' }, g);
    svg('rect', { x: -40, y: -26, width: 80, height: 52, rx: 26, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 3 }, no);
    text(no, 0, 10, 'No', 'mid', { style: 'font-size:26px;font-weight:800' });
  }
  return { g, who, m };
});

const alert = svg('g', {}, root);
chip(alert, 0, 0, 'Lab 5: overnight experiment in the fume cupboard', { size: 24, fill: C.amber, color: C.ink });

// ---------------------------------------------------------------- the staircase: who decides
const right = svg('g', { transform: 'translate(820 40)' }, root);
text(right, 0, 30, 'HOW MUCH DOES THE AI DECIDE?', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const STEP = ['Informs', 'Recommends', ['Acts with', 'approval'], 'Acts alone'];
const BASE = 500;
const steps = STEP.map((s, i) => {
  const x = i * 228, top = 380 - i * 96;
  const g = svg('g', {}, right);
  const ghost = svg('rect', { x, y: top, width: 212, height: BASE - top, rx: 16, fill: 'none', stroke: C.hair, 'stroke-width': 3, 'stroke-dasharray': '10 10' }, right);
  const box = svg('rect', { x, y: top, width: 212, height: BASE - top, rx: 16, fill: i === 3 ? C.amberLt : C.purpleLt }, g);
  const bar = svg('rect', { x, y: top, width: 212, height: 10, rx: 5, fill: i === 3 ? C.amber : C.purple }, g);
  text(g, x + 22, top + 60, String(i + 1), '', { style: `font-size:40px;font-weight:800;fill:${i === 3 ? C.ink : C.purple}` });
  [].concat(s).forEach((l, j) => text(g, x + 22, top + 104 + j * 34, l, '', { style: 'font-size:28px;font-weight:800' }));
  return { g, ghost, x, top };
});
const arrow = svg('g', {}, right);
svg('path', { d: 'M0 524 H880', stroke: C.hair, 'stroke-width': 4 }, arrow);
svg('path', { d: 'M866 514 l14 10 l-14 10', fill: 'none', stroke: C.hair, 'stroke-width': 4, 'stroke-linecap': 'round' }, arrow);
const lab = text(arrow, 0, 566, '', 't24', { style: 'font-weight:700' });
svg('tspan', { fill: C.teal }, lab).textContent = 'Alex decides';
svg('tspan', {}, lab).textContent = '  →  the AI decides';

// ---------------------------------------------------------------- render
const L0 = [3.2, 7.2, 11.2, 15.6];
const clips = [{ name: 'The setup', end: 3.0 }, { name: 'Informs', end: 6.8 }, { name: 'Recommends', end: 10.8 },
  { name: 'Acts with approval', end: 15.2 }, { name: 'Acts alone', end: 20.6 }];

function render(t) {
  reveal(left, E.p(t, 0.1, 0.6, E.out), 12, 'translate(40 40)');
  reveal(right, E.p(t, 0.6, 0.6, E.out), 12, 'translate(820 40)');
  sch.ahuFan.blades.setAttribute('transform', `rotate(${t * 200})`);
  arrow.setAttribute('opacity', E.p(t, 1.4, 0.5));

  steps.forEach((s, i) => {
    const k = E.p(t, L0[i], 0.5, E.out);
    reveal(s.g, k, 20);
    s.ghost.setAttribute('opacity', 1 - k);
  });
  // the current level's message; the previous one gives way
  msgs.forEach((m, i) => {
    const k = E.p(t, L0[i] + 0.4, 0.5, E.out) * (1 - (i < 3 ? E.p(t, L0[i + 1], 0.4) : 0));
    reveal(m.g, k, 14, 'translate(40 390)');
    reveal(m.who, E.p(t, L0[i] + 1.2, 0.4, E.out), 6, 'translate(0 172)');
  });
  const yes = msgs[2].m.yes;
  pop(yes, 1 + 0.12 * Math.sin(Math.PI * E.p(t, L0[2] + 2.0, 0.5)), 0, 0, 'translate(540 100)');

  // the twin reacts: level 2 marks the quiet labs, level 3 turns their airflow down, level 4 turns down all six
  const mark = E.p(t, L0[1] + 1.0, 0.5) * (1 - E.p(t, L0[3], 0.3));
  const cut3 = E.p(t, L0[2] + 2.3, 0.8) * (1 - E.p(t, L0[3], 0.3));
  const cut4 = E.p(t, L0[3] + 0.8, 0.8);
  sch.labs.forEach((l, i) => {
    const quiet = QUIET.includes(i);
    const cut = Math.max(quiet ? cut3 : 0, cut4);
    l.stub.style.stroke = lerpColor(C.teal, C.hair, cut);
    const warn = i === FUME_LAB ? E.p(t, L0[3] + 1.8, 0.5) : 0;
    attr(l.r, { stroke: warn > 0 ? C.amber : quiet && mark > 0.5 ? C.teal : C.hair, 'stroke-width': warn > 0 || (quiet && mark > 0.5) ? 5 : 2,
      fill: lerpColor(C.surface, C.amberLt, warn) });
  });
  sch.trunk.style.stroke = lerpColor(C.teal, C.hair, Math.max(cut4, 0));
  pop(alert, E.p(t, L0[3] + 2.2, 0.5, E.back), 0, 0, 'translate(390 650)');
}

Stage.scene({ clips, render });
