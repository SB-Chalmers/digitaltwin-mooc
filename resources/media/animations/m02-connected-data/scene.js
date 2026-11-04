// M02 · Why relationships matter — slide M02_S09.
// "Lab 3 is 27°" on its own tells Alex little. Linked to what the lab is used for, what serves it, how that
// equipment is doing, who can fix it and who may approve, it becomes a decision.
// Clips: 1 one reading; 2 linked to the building; 3 linked to people and roles; 4 the decision.

const root = $('root');
const edgesG = svg('g', {}, root);

function node(x, y, w, title, sub, { accent = null, icon = null } = {}) {
  const g = svg('g', {}, root);
  const h = sub ? 104 : 76;
  card(g, w, h, { x: -w / 2, y: -h / 2, ...(accent ? { stroke: accent, 'stroke-width': 3 } : {}) });
  let tx = -w / 2 + 28;
  if (icon) { icon(svg('g', { transform: `translate(${tx + 22} 0)` }, g)); tx += 62; }
  text(g, tx, sub ? -6 : 10, title, 't30i', { style: 'font-weight:700' });
  if (sub) text(g, tx, 30, sub, 't24');
  return { g, x, y, w, h };
}
const N = {
  lab: node(190, 330, 290, 'Lab 3 · 27°', 'chemistry building', { accent: C.amber }),
  prac: node(190, 110, 360, 'Practical at 14:00', '12 students booked'),
  ahu: node(600, 330, 280, 'AHU-2', 'serves Labs 1–6', { icon: g => { svg('circle', { r: 20, fill: '#5D5C72' }, g); fanIcon(g, { r: 20, col: '#DDDBEA', ring: false }); } }),
  vib: node(600, 110, 380, 'Vibration up 40%', 'since Monday', { accent: C.amber }),
  kim: node(1150, 330, 440, 'Kim, technician', 'certified for AHU-2, free 11:00', { icon: g => ICON.person(svg('g', { transform: 'translate(0 14)' }, g), C.teal, 0.8) }),
  alex: node(1150, 110, 440, 'Alex', 'may approve call-outs', { icon: g => alexAvatar(g, { r: 24 }) }),
};
function edge(a, b, label, t) {
  const A = N[a], B = N[b];
  const horiz = Math.abs(A.y - B.y) < 5;
  const p0 = horiz ? [A.x + A.w / 2, A.y] : [A.x, A.y - A.h / 2];
  const p1 = horiz ? [B.x - B.w / 2, B.y] : [B.x, B.y + B.h / 2];
  const el = svg('line', { x1: p0[0], y1: p0[1], x2: p0[0], y2: p0[1], stroke: C.purple, 'stroke-width': 4, 'stroke-linecap': 'round' }, edgesG);
  const lbl = svg('g', {}, root);
  text(lbl, 0, 0, label, 'mid pu halo', { style: 'font-size:26px;font-weight:600;font-style:italic' });
  const mid = [(p0[0] + p1[0]) / 2 + (horiz ? 0 : 16), (p0[1] + p1[1]) / 2 + (horiz ? -14 : 8)];
  return { el, lbl, p0, p1, t, mid, horiz };
}
const EDGES = [
  edge('lab', 'prac', 'booked for', 3.6),
  edge('lab', 'ahu', 'served by', 4.4),
  edge('ahu', 'vib', 'trend', 5.2),
  edge('ahu', 'kim', 'maintained by', 8.0),
  edge('kim', 'alex', 'approved by', 8.8),
];
const sowhat = svg('g', {}, root);
ICON.question(sowhat, 26);
text(sowhat, 40, 10, 'So what?', 't36');
const insight = svg('g', {}, root);
chip(insight, 0, 0, 'AHU-2 is failing, and Lab 3 is full at 14:00', { size: 30, fill: C.amberLt, color: C.ink });

const decision = svg('g', {}, root);
card(decision, 820, 112, { stroke: C.teal, 'stroke-width': 3 });
ICON.check(svg('g', { transform: 'translate(52 56)' }, decision), C.teal, 26);
text(decision, 96, 50, 'Send Kim to AHU-2 at 11:00', 't36');
text(decision, 96, 88, 'fixed before the practical, approved by Alex', 't24');

const rule = svg('g', {}, root);
text(rule, 0, 0, 'The value is in the links: what, where, who, and who may act.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'One reading', end: 3.2 },
  { name: 'Linked to the building', end: 7.6 },
  { name: 'Linked to people and roles', end: 10.4 },
  { name: 'A decision', end: 13.6 },
];
const SHOW = { lab: 0.2, prac: 3.4, ahu: 4.2, vib: 5.0, kim: 7.8, alex: 8.6 };

function render(t) {
  for (const k in N) reveal(N[k].g, E.p(t, SHOW[k], 0.5, E.out), 14, `translate(${N[k].x} ${N[k].y})`);
  reveal(sowhat, E.p(t, 1.2, 0.5, E.out) * (1 - E.p(t, 3.4, 0.3)), 10, 'translate(380 250)');
  EDGES.forEach(e => {
    const k = E.p(t, e.t, 0.5, E.inOut);
    attr(e.el, { x2: E.lerp(e.p0[0], e.p1[0], k), y2: E.lerp(e.p0[1], e.p1[1], k), opacity: k > 0 ? 1 : 0 });
    reveal(e.lbl, E.p(t, e.t + 0.3, 0.4, E.out), 6, `translate(${e.mid[0] + (e.horiz ? 0 : 0)} ${e.mid[1]})`);
    e.lbl.firstChild.setAttribute('text-anchor', e.horiz ? 'middle' : 'start');
  });
  reveal(insight, E.p(t, 6.2, 0.5, E.out) * (1 - E.p(t, 10.6, 0.3)), 10, 'translate(680 520)');
  reveal(decision, E.p(t, 10.8, 0.6, E.out), 16, 'translate(260 470)');
  reveal(rule, E.p(t, 12.2, 0.5, E.out), 10, 'translate(40 660)');
}

Stage.scene({ clips, render });
