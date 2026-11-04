// M04 · Zoom out — video 4.3, slide "Zoom out".
// Module 2 sorted twins by scale. This scene asks what happens to the DATA as you zoom out:
// from AHU-2's fan to the chemistry building, the campus and the city around it, five things change
// together: extent, resolution, number of objects, update rate and owner.
// Clips: 1 the fan; 2 the building; 3 the campus; 4 the city; 5 five things change together.

const root = $('root');
const VX = 30, VY = 30, VW = 820, VH = 640, VC = [VX + VW / 2, VY + VH / 2 + 10];
const view = svg('g', {}, root);
card(view, VW, VH, { x: VX, y: VY });
const clipId = 'zoomClip';
{ const cp = svg('clipPath', { id: clipId }, root); svg('rect', { x: VX + 2, y: VY + 2, width: VW - 4, height: VH - 4, rx: 18 }, cp); }
const inner = svg('g', { 'clip-path': `url(#${clipId})` }, root);

// four pictures, each drawn centred on (0, 0)
const pics = [0, 1, 2, 3].map(() => { const o = svg('g', {}, inner); return { o, g: svg('g', {}, o) }; });
function centre(g, maxW, maxH) {
  const b = g.getBBox(), s = Math.min(maxW / b.width, maxH / b.height);
  g.setAttribute('transform', `scale(${s}) translate(${-(b.x + b.width / 2)} ${-(b.y + b.height / 2)})`);
}
// 1 · AHU-2's fan
let fan;
{
  const h = svg('g', {}, pics[0].g);
  svg('rect', { x: -170, y: -120, width: 340, height: 240, rx: 26, fill: '#5D5C72' }, h);
  svg('circle', { r: 92, cy: -8, fill: '#4A495C' }, h);
  fan = fanIcon(svg('g', { transform: 'translate(0 -8)' }, h), { r: 96, col: '#DDDBEA', ring: false });
  svg('circle', { cx: 120, cy: 78, r: 16, fill: C.teal, stroke: '#FFFFFF', 'stroke-width': 4 }, h);
  text(h, 0, 160, 'AHU-2', 'mid', { style: 'font-size:30px;font-weight:700;fill:#5D5C72' });
}
// 2 · the chemistry building
{ const b = chemBuilding(pics[1].g, { S: 70 }); }
// 3 · the campus
{ const c = campus(pics[2].g, { S: 22 }); c.draw(c.chem, 1, 1); }
// 4 · the city
{ const D = district(pics[3].g); D.L.zone.setAttribute('opacity', 1); }
centre(pics[0].g, 420, 420); centre(pics[1].g, 420, 460); centre(pics[2].g, 700, 480); centre(pics[3].g, 780, 440);

// ---------------------------------------------------------------- the table
const TX = 900, TY = 120, ROWY = 92;
const ROWS = ['Extent', 'Resolution', 'Objects', 'Update rate', 'Owner'];
const VALS = [
  ['one fan', 'millimetres', '1', '1 000× a second', 'Alex'],
  ['one building', 'rooms and ducts', 'hundreds', 'every minute', 'Alex'],
  ['20 buildings', 'whole buildings', 'thousands', 'every 15 minutes', 'Alex’s team'],
  ['the district', 'one number a building', 'tens of thousands', 'every hour', 'city, energy co., Lantmäteriet'],
];
const ARROW = ['grows', 'drops', 'explode', 'slows', 'changes hands'];
const STAGE = ['AHU-2’s fan', 'The chemistry building', 'The campus', 'The city'];
const head = svg('g', {}, root);
const headT = STAGE.map(s => text(head, 0, 0, s, 't40'));
const table = svg('g', { transform: `translate(${TX} ${TY})` }, root);
const rows = ROWS.map((r, i) => {
  const g = svg('g', { transform: `translate(0 ${i * ROWY})` }, table);
  const bg = svg('rect', { x: -16, y: -46, width: 830, height: 78, rx: 14, fill: C.surface }, g);
  text(g, 10, 4, r.toUpperCase(), 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
  const vals = VALS.map(v => text(g, 250, 6, v[i], 't30i', { style: 'font-weight:700' }));
  const arr = text(g, 250, 6, '', 't30 pu', { style: 'font-weight:800' });
  return { g, bg, vals, arr };
});
const caption = svg('g', {}, root);
text(caption, 0, 0, 'Don’t carry one scale’s data', 't36', { style: 'font-size:32px' });
text(caption, 0, 42, 'into another scale’s question.', 't36 pu', { style: 'font-size:32px' });

// ---------------------------------------------------------------- render
const T = [0, 4.0, 8.0, 12.0];
const clips = [
  { name: 'The fan', end: 4.0 },
  { name: 'The building', end: 8.0 },
  { name: 'The campus', end: 12.0 },
  { name: 'The city', end: 16.0 },
  { name: 'Five things change together', end: 20.5 },
];

function render(t) {
  view.setAttribute('opacity', E.p(t, 0, 0.4));
  fan.blades.setAttribute('transform', `rotate(${t * 300})`);
  // zoom: the incoming picture shrinks into place, the outgoing one shrinks away
  pics.forEach((p, i) => {
    const kin = i === 0 ? E.p(t, 0.2, 0.8) : E.p(t, T[i] + 0.3, 1.4);
    const kout = i < 3 ? E.p(t, T[i + 1] + 0.3, 1.4) : 0;
    const s = (i === 0 ? 1 : E.lerp(2.6, 1, kin)) * E.lerp(1, 0.3, kout);
    p.o.setAttribute('transform', `translate(${VC[0]} ${VC[1]}) scale(${s})`);
    p.o.setAttribute('opacity', E.clamp(kin * 1.5) * (1 - E.clamp(kout * 1.6)));
  });
  const stage = t < T[1] + 0.3 ? 0 : t < T[2] + 0.3 ? 1 : t < T[3] + 0.3 ? 2 : 3;
  headT.forEach((h, i) => {
    const k = (i === 0 ? E.p(t, 0.3, 0.5) : E.p(t, T[i] + 0.5, 0.5)) * (i < 3 ? 1 - E.p(t, T[i + 1] + 0.2, 0.3) : 1);
    reveal(h, k, 10, `translate(${TX - 16} 52)`);
  });
  const fin = E.p(t, 16.4, 0.6);
  rows.forEach((r, i) => {
    reveal(r.g, E.p(t, 0.6 + i * 0.15, 0.5, E.out), 10, `translate(0 ${i * ROWY})`);
    r.vals.forEach((v, j) => {
      const k = (j === 0 ? 1 : E.p(t, T[j] + 0.9 + i * 0.12, 0.4)) * (j < 3 ? 1 - E.p(t, T[j + 1] + 0.6 + i * 0.12, 0.3) : 1);
      v.setAttribute('opacity', k * (j === 3 ? 1 - fin : 1));
    });
    const kf = E.p(t, 16.6 + i * 0.35, 0.4);
    r.arr.textContent = ARROW[i];
    r.arr.setAttribute('opacity', kf);
    r.bg.setAttribute('fill', lerpColor(C.surface, C.purpleLt, kf));
  });
  reveal(caption, E.p(t, 18.8, 0.6, E.out), 10, `translate(${TX - 16} 584)`);
}

Stage.scene({ clips, render });
