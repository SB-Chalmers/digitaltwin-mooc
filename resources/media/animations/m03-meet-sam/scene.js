// M03 · Meet Sam — Video 3.1 ("Meet Sam", "Three pitches").
// Alex has the go-ahead for a pilot twin of the chemistry building, but Sam builds it. In Sam's first week three
// vendors each say "we're your digital twin". Each sells one piece.
// Clips: 1 Alex hands the pilot to Sam; 2 three pitches, and Sam's question.
const root = $('root');
// ---------------------------------------------------------------- Alex and the pilot
const alex = svg('g', {}, root);
alexSays(alex, ['We’ve got the go-ahead: a pilot twin', 'of the chemistry building.'], { r: 52, w: 600 });
castTag(alex, 'alex', 0, 92);
const sam = svg('g', {}, root);
samAvatar(sam, { r: 92 });
castTag(sam, 'sam', 0, 136);
const builds = svg('g', {}, root);
chip(builds, 0, 0, 'builds it', { size: 28, fill: C.tealLt, color: C.teal });
// ---------------------------------------------------------------- three pitches
const PITCH = [
  { name: 'Sensor company', icon: 'sensor' },
  { name: 'Cloud platform', icon: 'cloud' },
  { name: '3D viewer', icon: 'view' },
];
function cloudShape(g, s = 1, col = C.purple) {
  svg('path', { d: 'M-46 18 H46 A22 22 0 0 0 40 -24 A30 30 0 0 0 -12 -34 A24 24 0 0 0 -44 -10 A16 16 0 0 0 -46 18 Z', fill: 'none', stroke: col, 'stroke-width': 6, transform: `scale(${s})` }, g);
}
const pitches = PITCH.map((p, i) => {
  const x = 560 + i * 280, g = svg('g', {}, root);
  const inner = svg('g', { transform: `translate(${x} 250)` }, g);
  card(inner, 256, 300);
  const ic = svg('g', { transform: 'translate(128 76)' }, inner);
  if (p.icon === 'sensor') { svg('circle', { r: 30, fill: C.tealLt }, ic); svg('circle', { r: 12, fill: C.teal }, ic); [44, 58].forEach(r => svg('path', { d: `M${-r * 0.7} ${-r * 0.7} A${r} ${r} 0 0 1 ${r * 0.7} ${-r * 0.7}`, fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round', transform: 'translate(0 14)' }, ic)); }
  if (p.icon === 'cloud') cloudShape(ic, 1);
  if (p.icon === 'view') { svg('rect', { x: -50, y: -34, width: 100, height: 64, rx: 8, fill: 'none', stroke: C.purple, 'stroke-width': 6 }, ic); svg('path', { d: 'M-28 18 L-6 -8 L10 8 L22 -4 L34 18 Z', fill: C.purpleLt, stroke: C.purple, 'stroke-width': 4, 'stroke-linejoin': 'round' }, ic); }
  text(inner, 128, 160, p.name, 'mid', { style: `font-size:28px;font-weight:800;fill:${C.ink}` });
  svg('rect', { x: 18, y: 192, width: 220, height: 84, rx: 16, fill: C.amberLt }, inner);
  text(inner, 128, 228, '“We’re your', 'mid', { style: `font-size:26px;font-weight:700;fill:${C.ink}` });
  text(inner, 128, 260, 'digital twin.”', 'mid', { style: `font-size:26px;font-weight:700;fill:${C.ink}` });
  return g;
});
const ask = svg('g', {}, root);
samSays(ask, ['Which pieces do we actually need?'], { r: 34, w: 560 });

// ---------------------------------------------------------------- render
const clips = [{ name: 'Alex hands the pilot to Sam', end: 4.6 }, { name: 'Three pitches', end: 10.4 }];
function render(t) {
  const k2 = E.p(t, 5.0, 0.8);
  reveal(alex, E.p(t, 0.2, 0.6, E.out) * (1 - 0.6 * k2), 14, 'translate(110 100)');
  // Sam slides from beside Alex to the left of the pitches
  const sx = E.lerp(1260, 250, k2), sy = E.lerp(400, 400, k2);
  reveal(sam, E.p(t, 1.6, 0.7, E.out), 20, `translate(${sx} ${sy})`);
  reveal(builds, E.p(t, 2.6, 0.5, E.out) * (1 - k2), 10, 'translate(1050 330)');
  pitches.forEach((p, i) => reveal(p, E.p(t, 5.8 + i * 0.9, 0.6, E.out), 24));
  reveal(ask, E.p(t, 9.0, 0.6, E.out), 10, 'translate(600 640)');
}
Stage.scene({ clips, render });
