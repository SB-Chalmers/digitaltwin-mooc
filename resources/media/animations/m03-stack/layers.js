// M03 · The five-layer stack, shared by m03-stack, m03-platform-jobs and m03-sams-pilot.
// layers(parent, { x, y, w, h, gap }) draws five bars, top to bottom: see and act … sense.
// Returns them bottom-up (0 = sense … 4 = see and act), each { g, bar, title, sub, x, y, w, h }.
const LAYERS = [
  { key: 'sense', name: 'Sense', sub: 'sensors and meters on the building' },
  { key: 'connect', name: 'Connect', sub: 'networks, gateway, the way back' },
  { key: 'store', name: 'Store', sub: 'live data, BIM, drawings, history' },
  { key: 'model', name: 'Model and analyse', sub: 'simulation, rules, machine learning' },
  { key: 'see', name: 'See and act', sub: 'views for people, setpoints back' },
];
const LAYER_COL = [C.teal, C.teal, C.purple, C.purple, C.purple];
function layers(parent, { x = 560, y = 40, w = 620, h = 96, gap = 14, subs = true } = {}) {
  return LAYERS.map((L, i) => {
    const yy = y + (4 - i) * (h + gap);
    const g = svg('g', {}, parent);
    const inner = svg('g', {}, g);
    const bar = svg('rect', { x, y: yy, width: w, height: h, rx: 16, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2, filter: 'url(#shadow)' }, inner);
    const tab = svg('rect', { x, y: yy, width: 14, height: h, rx: 7, fill: LAYER_COL[i] }, inner);
    const title = text(inner, x + 40, yy + (subs ? h / 2 - 4 : h / 2 + 13), L.name, '', { style: `font-size:36px;font-weight:800;fill:${C.ink}` });
    const sub = subs ? text(inner, x + 40, yy + h / 2 + 32, L.sub, 't24') : null;
    return { g, inner, bar, tab, title, sub, x, y: yy, w, h, cy: yy + h / 2 };
  });
}
// highlight a layer: k = 0 plain, 1 tinted
function tintLayer(Ly, k, col = C.purpleLt) {
  Ly.bar.setAttribute('fill', lerpColor('#FFFFFF', col, k));
}
