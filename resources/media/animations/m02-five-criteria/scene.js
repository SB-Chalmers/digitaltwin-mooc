// M02 · The five evaluation criteria — slide M02_S11.
// Four things on Alex's campus that someone has called "a digital twin", run through the same five checks.
// The pretty one is the trap: it looks the most like a twin and answers no question at all.
// Clips: 1 the five checks; 2 the 2008 drawings; 3 the BMS dashboard; 4 a vendor's 3D demo;
// 5 the ventilation twin; 6 the two checks that sort most claims.

const root = $('root');

// ---------------------------------------------------------------- the five checks
const COLS = [600, 750, 900, 1050, 1200];
const CRIT = [['Virtual', 'copy'], ['Two-way', 'flow'], ['Kept in', 'sync'], ['Whole', 'lifecycle'], ['Clear', 'purpose']];
const heads = CRIT.map(([a, b], i) => {
  const g = svg('g', {}, root);
  const hl = svg('rect', { x: -70, y: 8, width: 140, height: 596, rx: 22, fill: C.amber, opacity: 0 }, g);
  const badge = svg('g', { transform: 'translate(0 46)' }, g);
  svg('circle', { r: 26, fill: C.purple }, badge);
  text(badge, 0, 10, String(i + 1), 'mid wh', { style: 'font-size:28px;font-weight:800' });
  text(g, 0, 118, a, 'mid t30i', { style: 'font-weight:600' });
  text(g, 0, 152, b, 'mid t30i', { style: 'font-weight:600' });
  return { g, hl };
});
const vHead = svg('g', {}, root);
text(vHead, 0, 152, 'So it is…', 't30', { style: 'font-weight:600' });

// ---------------------------------------------------------------- small candidate icons
function iconDoc(g) {
  svg('path', { d: 'M-22 -30 H10 L24 -16 V30 H-22 Z', fill: '#FFFFFF', stroke: C.muted, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  svg('path', { d: 'M10 -30 V-16 H24', fill: 'none', stroke: C.muted, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  [-4, 6, 16].forEach(y => svg('line', { x1: -12, y1: y, x2: 14, y2: y, stroke: C.hair, 'stroke-width': 4, 'stroke-linecap': 'round' }, g));
  text(g, -1, -9, 'PDF', 'mid', { style: `font-size:14px;font-weight:800;fill:${C.muted}` });
}
function iconDash(g) {
  svg('rect', { x: -32, y: -24, width: 64, height: 46, rx: 6, fill: C.ink }, g);
  svg('polyline', { points: '-24,10 -12,2 -2,8 10,-10 24,-4', fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, g);
  svg('line', { x1: -10, y1: 30, x2: 10, y2: 30, stroke: C.ink, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
}
function iconRender(g) {
  const s = 22;
  svg('polygon', { points: `0,${-s} ${s * 1.1},${-s / 2} 0,0 ${-s * 1.1},${-s / 2}`, fill: '#8F89D0' }, g);
  svg('polygon', { points: `${-s * 1.1},${-s / 2} 0,0 0,${s * 1.2} ${-s * 1.1},${s * 0.7}`, fill: C.purple }, g);
  svg('polygon', { points: `0,0 ${s * 1.1},${-s / 2} ${s * 1.1},${s * 0.7} 0,${s * 1.2}`, fill: '#3A3478' }, g);
  const sp = svg('g', { transform: 'translate(24 -24)' }, g);
  svg('path', { d: 'M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z', fill: C.amber }, sp);
  return sp;
}

// ---------------------------------------------------------------- the four candidates
// marks: 1 pass, 0 fail
const ROWS = [
  { title: 'drawings_2008.pdf', sub: 'in the archive, never updated', icon: iconDoc, marks: [1, 0, 0, 0, 1],
    v: 'a record', vc: C.surface, vt: C.ink, why: 'a copy frozen in 2008', t: 3.2 },
  { title: 'BMS dashboard', sub: 'live readings since 2015', icon: iconDash, marks: [1, 0, 1, 0, 1],
    v: 'a digital shadow', vc: C.teal, vt: '#FFFFFF', why: 'sees Lab 3 at 27°, can’t act', t: 6.2 },
  { title: 'Campus 3D model', sub: 'on the lobby screen, all 20', icon: iconRender, marks: [1, 0, 0, 0, 0],
    v: 'a nice picture', vc: C.amber, vt: C.ink, why: 'answers no question at all', t: 9.2 },
  { title: 'Ventilation twin', sub: 'senses Labs 1–6, sets AHU-2', icon: null, marks: [1, 1, 1, 1, 1],
    v: 'a digital twin', vc: C.purple, vt: '#FFFFFF', why: 'keeps Lab 3 at 21°, every day', t: 12.6 },
];
const RY = i => 190 + i * 104, RH = 90, X0 = 40, XW = 460, VX = 1300;
let twinFan;
ROWS.forEach((R, i) => {
  R.y = RY(i);
  R.g = svg('g', {}, root);
  card(R.g, XW, RH);
  const ic = svg('g', { transform: `translate(52 ${RH / 2})` }, R.g);
  if (R.icon) R.spark = R.icon(ic);
  else twinFan = fanIcon(ic, { r: 28, col: C.purple });
  text(R.g, 102, 40, R.title, 't30i', { style: 'font-weight:700' });
  text(R.g, 102, 72, R.sub, 't24');
  R.track = svg('line', { x1: X0 + XW + 14, y1: R.y + RH / 2, x2: X0 + XW + 14, y2: R.y + RH / 2, stroke: C.hair, 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-dasharray': '2 10' }, root);
  R.m = R.marks.map((ok, j) => {
    const g = svg('g', {}, root);
    ok ? ICON.check(g, C.teal, 24) : ICON.cross(g, C.amber, 24);
    return g;
  });
  const w = R.v.length * 30 * 0.56 + 44;
  R.chip = svg('g', {}, root);
  svg('rect', { x: 0, y: -28, width: w, height: 56, rx: 28, fill: R.vc }, R.chip);
  text(R.chip, w / 2, 10, R.v, 'mid', { style: `font-size:30px;font-weight:700;fill:${R.vt}` });
  R.whyT = text(root, VX, R.y + RH / 2 + 56, R.why, 't24', { style: 'font-style:italic' });
});

// the closing rule
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Two checks sort most claims: does it act back, and which decision is it for?', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Five checks', end: 3.0 },
  { name: 'The 2008 drawings', end: 6.0 },
  { name: 'The BMS dashboard', end: 9.0 },
  { name: 'The campus 3D model', end: 12.4 },
  { name: 'The ventilation twin', end: 15.6 },
  { name: 'The two that decide', end: 19.0 },
];

function render(t) {
  heads.forEach((h, i) => reveal(h.g, E.p(t, 0.2 + i * 0.35, 0.5, E.out), 14, `translate(${COLS[i]} 0)`));
  reveal(vHead, E.p(t, 2.0, 0.5, E.out), 14, `translate(${VX} 0)`);

  // 6 · the flow and purpose columns light up, the others step back
  const fk = E.p(t, 16.0, 0.6);
  [1, 4].forEach(i => heads[i].hl.setAttribute('opacity', fk * 0.16));
  const dim = 1 - fk * 0.6;

  ROWS.forEach((R, i) => {
    const cy = R.y + RH / 2;
    reveal(R.g, E.p(t, R.t, 0.5, E.out), 14, `translate(${X0} ${R.y})`);
    const tk = E.p(t, R.t + 0.4, 1.6, E.inOut);
    R.track.setAttribute('x2', E.lerp(X0 + XW + 14, COLS[4], tk));
    R.track.setAttribute('opacity', E.p(t, R.t + 0.3, 0.3));
    R.m.forEach((g, j) => {
      pop(g, E.p(t, R.t + 0.5 + j * 0.3, 0.35, E.back), 0, 0, `translate(${COLS[j]} ${cy})`);
      if (t > 16) g.setAttribute('opacity', j === 1 || j === 4 ? 1 : dim);
    });
    reveal(R.chip, E.p(t, R.t + 2.1, 0.4, E.out), 10, `translate(${VX} ${cy - 6})`);
    R.whyT.setAttribute('opacity', E.p(t, R.t + 2.4, 0.4));
    if (R.spark) R.spark.setAttribute('opacity', 0.55 + 0.45 * Math.sin(t * 4 + i));
  });
  twinFan.blades.setAttribute('transform', `rotate(${t * 240})`);

  reveal(rule, E.p(t, 17.0, 0.5, E.out), 10, 'translate(40 664)');
}

Stage.scene({ clips, render });
