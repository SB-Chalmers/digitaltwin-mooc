// M03 · Sam's pilot, assembled — Video 3.7.
// The stack again, now filled with what Sam actually built for the chemistry building, and then who looks after each
// layer and whether its data can get out. None of it came from one vendor.
// Clips: 1 the pilot, layer by layer; 2 an owner for every layer.
const root = $('root');
const L = layers(root, { x: 40, y: 30, w: 1080, h: 100, gap: 14, subs: false });
const WHAT = [
  '~20 calibrated points on AHU-2 and Labs 1–6',
  'Edge gateway · also runs the fume cupboard alarms',
  'Cloud: live readings + BIM + maintenance log',
  'Twin graph + anomaly model on the fan',
  '3D view for Alex · schedules back to the BMS',
];
const OWN = ['Facilities', 'University IT', 'University IT', 'Sam', 'Alex'];
const what = WHAT.map((s, i) => { const g = svg('g', {}, root); text(g, L[i].x + 390, L[i].cy + 10, s, 't30i', { style: 'font-size:27px;font-weight:600' }); return g; });
L.forEach(Ly => Ly.title.setAttribute('style', `font-size:32px;font-weight:800;fill:${C.ink}`));
const own = OWN.map((s, i) => { const g = svg('g', {}, root); chip(g, 1250, L[i].cy, s, { w: 230, size: 26, fill: i >= 3 ? C.purpleLt : C.tealLt, color: i >= 3 ? C.purple : C.teal }); return g; });
const ownH = svg('g', {}, root);
text(ownH, 1250, 18, 'WHO LOOKS AFTER IT', 'mid t24', { style: 'font-size:18px;font-weight:800;letter-spacing:1.5px' });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'None of it from one vendor. Every layer has an owner, and its data can get out.', 't30i', { style: 'font-weight:700' });

const clips = [{ name: 'The pilot, layer by layer', end: 6.4 }, { name: 'An owner for every layer', end: 10.4 }];
function render(t) {
  L.forEach((Ly, i) => reveal(Ly.g, E.p(t, 0.2 + i * 0.25, 0.5, E.out), 20));
  what.forEach((w, i) => reveal(w, E.p(t, 1.8 + i * 0.8, 0.5, E.out), 8));
  ownH.setAttribute('opacity', E.p(t, 6.8, 0.4));
  own.forEach((o, i) => reveal(o, E.p(t, 7.0 + i * 0.4, 0.4, E.out), 8));
  reveal(rule, E.p(t, 9.2, 0.5, E.out), 8, 'translate(40 660)');
}
Stage.scene({ clips, render });
