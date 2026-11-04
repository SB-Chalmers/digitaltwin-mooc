// M05 · AI drafts, you check — video 5.7, slide "AI drafts, you check" (AI thread, LO9).
// An assistant reads three years of occupant complaint tickets and drafts an ontology in a minute. Sam reviews it:
// keeps the classes that are real, rejects "Draught" (a kind of complaint, not a kind of Room), and flips a relation
// it got backwards (the room is not about the complaint; the complaint is about the room). Then the rule runs.
// Clips: 1 the tickets; 2 the AI draft; 3 Sam keeps, rejects, fixes; 4 the rule runs.

const root = $('root');

// ---------------------------------------------------------------- the logs
const logs = svg('g', {}, root);
card(logs, 470, 560);
text(logs, 30, 52, 'COMPLAINT TICKETS · 3 YEARS', 't24', { style: 'font-weight:800;letter-spacing:1px' });
const LOG = [
  ['2023-09-12', 'Lab 3 too hot, class of 48'],
  ['2024-01-30', 'draught by window, C2.105'],
  ['2024-11-04', 'study room C3.020 stuffy'],
  ['2025-05-20', '"lab by stairs" hot AGAIN'],
  ['2026-02-14', 'Lab 5 too cold this morning'],
];
const logRows = LOG.map(([d, s], i) => {
  const g = svg('g', { transform: `translate(30 ${110 + i * 88})` }, logs);
  text(g, 0, 0, d, 't24', { style: 'font-weight:700' });
  text(g, 0, 36, s, 't30i', { style: 'font-size:26px' });
  return g;
});
text(logs, 30, 540, '… 2,140 more tickets', 't24', { style: 'font-style:italic' });

// ---------------------------------------------------------------- the AI draft
const draft = svg('g', {}, root);
card(draft, 1140, 430);
const dTitle = text(draft, 32, 52, 'AI DRAFT · 1 MINUTE', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
const CL = {
  cp: { x: 300, y: 150, name: 'Complaint', w: 190 },
  room: { x: 700, y: 150, name: 'Room', w: 130 },
  bk: { x: 1000, y: 150, name: 'Booking', w: 160 },
  wo: { x: 300, y: 310, name: 'WorkOrder', w: 190 },
  sn: { x: 700, y: 310, name: 'Sensor', w: 140 },
  dr: { x: 1000, y: 310, name: 'Draught', w: 160, fake: true },
};
const edgeG = svg('g', {}, draft);
const RELS = [
  { a: 'room', b: 'cp', p: 'isAbout', wrong: true },         // backwards: the complaint is about the room
  { a: 'bk', b: 'room', p: 'isFor' },
  { a: 'wo', b: 'cp', p: 'resolves', vert: true },
  { a: 'room', b: 'sn', p: 'hasSensor', vert: true, left: true },
  { a: 'dr', b: 'room', p: 'isA', fake: true },
];
RELS.forEach(r => {
  const A = CL[r.a], B = CL[r.b];
  r.line = svg('line', { x1: A.x, y1: A.y, x2: B.x, y2: B.y, stroke: C.muted, 'stroke-width': 4, 'stroke-dasharray': r.fake ? '8 8' : 'none' }, edgeG);
  r.lbl = text(edgeG, (A.x + B.x) / 2 + (r.left ? -132 : r.vert ? 14 : 0), (A.y + B.y) / 2 + (r.vert ? 8 : 42), r.p, (r.vert ? '' : 'mid ') + 't24', { style: `font-style:italic;fill:${C.ink}` });
  if (r.wrong) {
    r.arrow = svg('path', { d: '', fill: 'none', stroke: C.muted, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, edgeG);
  }
});
Object.values(CL).forEach(n => {
  n.g = svg('g', { transform: `translate(${n.x} ${n.y})` }, draft);
  n.bg = svg('rect', { x: -n.w / 2, y: -30, width: n.w, height: 60, rx: 14, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 3 }, n.g);
  n.lbl = text(n.g, 0, 9, n.name, 'mid t30i', { style: 'font-weight:700;font-size:26px' });
  n.mark = svg('g', { transform: `translate(${n.w / 2 - 4} -30)` }, n.g);
  (n.fake ? ICON.cross : ICON.check)(n.mark, n.fake ? C.amber : C.teal, 16);
});
const fakeNote = svg('g', {}, draft);
chip(fakeNote, 880, 384, 'a draught is a complaint, not a Room', { size: 22, fill: C.amberLt, color: C.ink });
const fixNote = svg('g', {}, draft);
chip(fixNote, 760, 76, 'fixed: the complaint is about the room', { size: 22, fill: C.tealLt, color: C.ink });

// ---------------------------------------------------------------- the constraints
const cons = svg('g', {}, root);
card(cons, 1140, 130);
text(cons, 32, 50, 'CONSTRAINT', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
text(cons, 32, 94, 'every Complaint isAbout exactly one Room', 't30i', { style: 'font-weight:700' });
const consRes = svg('g', {}, cons);
ICON.check(svg('g', { transform: 'translate(700 84)' }, consRes), C.teal, 20);
text(consRes, 732, 94, '2,131 pass · 14 to fix', 't30i', { style: `font-weight:800;fill:${C.teal}` });

const rule = svg('g', {}, root);
text(rule, 0, 0, 'AI drafts fast. You decide what is true.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Three years of tickets', end: 2.8 },
  { name: 'The AI draft', end: 6.2 },
  { name: 'Sam keeps, rejects, fixes', end: 11.4 },
  { name: 'Constraints run', end: 14.6 },
];
const ORDER = ['cp', 'room', 'bk', 'wo', 'sn', 'dr'];

function render(t) {
  reveal(logs, E.p(t, 0.2, 0.5, E.out), 14, 'translate(40 40)');
  logRows.forEach((g, i) => reveal(g, E.p(t, 0.6 + i * 0.3, 0.4, E.out), 6, `translate(30 ${110 + i * 88})`));

  reveal(draft, E.p(t, 3.0, 0.5, E.out), 14, 'translate(560 40)');
  ORDER.forEach((k, i) => {
    const n = CL[k];
    pop(n.g, E.p(t, 3.4 + i * 0.25, 0.4, E.back), 0, 0, `translate(${n.x} ${n.y})`);
    // review: one class at a time, then the fake is struck
    const rk = E.p(t, 6.6 + i * 0.4, 0.3);
    pop(n.mark, E.p(t, 6.6 + i * 0.4, 0.35, E.back), 0, 0, `translate(${n.w / 2 - 4} -30)`);
    const gone = n.fake ? E.p(t, 9.4, 0.5) : 0;
    attr(n.bg, { stroke: rk > 0 ? (n.fake ? C.amber : C.teal) : C.hair, fill: n.fake && rk > 0 ? C.amberLt : '#FFFFFF' });
    n.g.style.opacity = n.fake ? 1 - gone * 0.75 : '';
    n.lbl.style.textDecoration = n.fake && t > 9.4 ? 'line-through' : '';
  });
  reveal(fakeNote, E.p(t, 9.0, 0.4, E.out), 6);
  RELS.forEach((r, i) => {
    const k = E.p(t, 4.6 + i * 0.25, 0.4);
    const gone = r.fake ? 1 - 0.8 * E.p(t, 9.4, 0.5) : 1;
    r.line.setAttribute('opacity', k * gone);
    r.lbl.setAttribute('opacity', k * gone);
    if (r.wrong) {
      // the arrow flips: first fan → cupboard (wrong), then cupboard → fan
      const fix = E.p(t, 10.0, 0.6, E.inOut);
      const tip = E.lerp(CL.cp.x + CL.cp.w / 2 + 6, CL.room.x - CL.room.w / 2 - 6, fix);
      const dir = fix < 0.5 ? -1 : 1;
      attr(r.arrow, { d: `M${tip - dir * 16} ${CL.room.y - 11} L${tip} ${CL.room.y} L${tip - dir * 16} ${CL.room.y + 11}`, opacity: k });
      const col = t > 10.0 ? C.teal : t > 8.2 ? C.amber : C.muted;
      r.line.style.stroke = col; r.arrow.style.stroke = col;
    }
  });
  reveal(fixNote, E.p(t, 10.6, 0.4, E.out), 6);

  reveal(cons, E.p(t, 11.6, 0.5, E.out), 12, 'translate(560 490)');
  pop(consRes, E.p(t, 12.6, 0.4, E.back), 0, 0);
  reveal(rule, E.p(t, 13.2, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
