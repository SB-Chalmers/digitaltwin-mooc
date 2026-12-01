// M06 · The street's rhythms — cutaway over Navid Christensen's interview, clip 7 (source 00:08:54.3–00:09:18.4).
// Navid: during the rebuild the twin updates at different rhythms: daily (where the fences go tomorrow and how
// that moves the cyclists), weekly (deliveries to the shops), monthly (patients coming to the clinic).
// Timed to his words: daily 0 s, weekly 11.6 s, monthly 18.1 s.

const root = $('root');
// ---------------------------------------------------------------- the street (shared with the other street scene)
// A city street being rebuilt from a car street into a bicycle street: shops, homes and a clinic along one side.
function makeStreet(parent, S, ox, oy) {
  const I = Iso(S), iso = (x, y, z = 0) => [ox + (x - y) * 0.866 * S, oy + (x + y) * 0.5 * S - z * S];
  const g = svg("g", { transform: `translate(${ox} ${oy})` }, parent);
  I.box(g, -0.4, 0, 13.2, 3.0, 0.08, C.plate);              // the street
  const lane = svg("path", { stroke: C.tealF[0], "stroke-width": 5, "stroke-dasharray": "14 10", fill: "none" }, parent);
  const [a1, b1] = iso(-0.2, 1.5, 0.08), [a2, b2] = iso(12.6, 1.5, 0.08);
  attr(lane, { d: `M${a1} ${b1} L${a2} ${b2}` });
  const B = [
    { x: 0.0, w: 2.2, h: 1.6, cols: C.grey, name: "shops" },
    { x: 2.6, w: 2.0, h: 2.4, cols: C.grey, name: "homes" },
    { x: 5.0, w: 2.6, h: 1.8, cols: C.tealF, name: "clinic" },
    { x: 8.0, w: 2.0, h: 2.2, cols: C.grey, name: "homes" },
    { x: 10.4, w: 2.2, h: 1.5, cols: C.grey, name: "shops" },
  ];
  B.forEach(b => { I.box(g, b.x, -2.0, b.w, 1.8, b.h, b.cols, { windows: 0.6 }); b.at = iso(b.x + b.w / 2, -1.1, b.h + 0.4); b.door = iso(b.x + b.w / 2, -0.1, 0); });
  return { g, I, iso, B, lane, laneAt: k => iso(E.lerp(-0.2, 12.6, k), 1.5, 0.1) };
}

const title = text(root, 40, 70, 'How often does the twin update?', 'pu', { style: 'font-size:44px;font-weight:800' });
const st = makeStreet(root, 48, 200, 250);
st.g.parentNode.insertBefore(st.lane, st.g.nextSibling);

// ---------------------------------------------------------------- daily: the fences move, the cyclists follow
const FENCES = [[2.0, 4.6], [5.4, 8.0], [8.8, 11.4]];   // a different stretch is closed each day
const fence = svg('g', {}, root);
const fencePoly = svg('polygon', { fill: C.amber, opacity: 0.85 }, fence);
const bikes = packets(root, 5, C.teal, { w: 22, h: 14 });
// weekly: a delivery van to the shops
const van = svg('g', {}, root);
svg('rect', { x: -34, y: -22, width: 68, height: 40, rx: 8, fill: C.purple }, van);
svg('rect', { x: 14, y: -18, width: 16, height: 14, rx: 3, fill: C.purpleLt }, van);
// monthly: patients to the clinic
const pats = Array.from({ length: 6 }, () => { const g = svg('g', {}, root); ICON.person(g, C.teal, 0.7); return g; });

// ---------------------------------------------------------------- the three rhythms
const R = [
  { k: 'DAILY', what: 'where the fences go tomorrow', t: 0.3 },
  { k: 'WEEKLY', what: 'deliveries to the shops', t: 11.6 },
  { k: 'MONTHLY', what: 'patients to the clinic', t: 18.1 },
];
R.forEach((r, i) => {
  r.g = svg('g', {}, root);
  r.bg = svg('rect', { x: 0, y: 0, width: 640, height: 120, rx: 18, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 3 }, r.g);
  text(r.g, 30, 50, r.k, 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
  text(r.g, 30, 92, r.what, 't30i', { style: 'font-weight:700;font-size:28px' });
});
const day = text(root, 1060, 150, '', 't30i pu', { style: 'font-weight:800' });

const clips = [{ name: 'The street\'s rhythms', end: 24.0 }];
const DAYS = ['Monday', 'Tuesday', 'Wednesday'];

function fenceAt(a, b) {
  const P = [st.iso(a, 0.5, 0.1), st.iso(b, 0.5, 0.1), st.iso(b, 2.4, 0.1), st.iso(a, 2.4, 0.1)];
  return P.map(p => p.join(',')).join(' ');
}

function render(t) {
  title.setAttribute('opacity', E.p(t, 0, 0.5));
  st.g.setAttribute('opacity', E.p(t, 0.2, 0.6)); st.lane.setAttribute('opacity', E.p(t, 0.2, 0.6));
  const ph = t < 11.6 ? 0 : t < 18.1 ? 1 : 2;
  R.forEach((r, i) => {
    reveal(r.g, E.p(t, r.t, 0.5, E.out), 12, `translate(1060 ${190 + i * 150})`);
    attr(r.bg, { stroke: i === ph ? C.purple : C.hair, fill: i === ph ? C.purpleLt : '#FFFFFF' });
  });

  // daily: the fences move every 'day'; the bike lane bends around them
  const d = Math.min(2, Math.floor(Math.max(0, t - 1.0) / 3.4));
  const [fa, fb] = FENCES[d];
  attr(fencePoly, { points: fenceAt(fa, fb) });
  fence.setAttribute('opacity', E.p(t, 1.0, 0.4) * (t > 1.0 + d * 3.4 + 3.0 && d < 2 ? 0.4 : 1));
  day.textContent = t < 11.6 ? DAYS[d] : t < 18.1 ? 'this week' : 'this month';
  day.setAttribute('opacity', E.p(t, 1.0, 0.4));
  flowPackets(bikes, (t % 3.0), 0, k => {
    const x = E.lerp(-0.2, 12.6, k);
    const y = x > fa - 0.6 && x < fb + 0.6 ? -0.0 + 0.0 : 1.5;   // squeeze to the kerb past the works
    const yy = x > fa - 0.6 && x < fb + 0.6 ? 0.25 : 1.5;
    return st.iso(x, yy, 0.12);
  }, { gap: 0.55, dur: 2.4, rotate: false });

  // weekly: the van comes in for the delivery window, stops at the shops, leaves
  const vk = E.p(t, 12.0, 2.0, E.inOut), vo = E.p(t, 16.2, 1.4, E.inOut);
  const vx = vo > 0 ? E.lerp(0.9, -2.0, vo) : E.lerp(13.5, 0.9, vk);
  const [vX, vY] = st.iso(vx, 0.6, 0.4);
  attr(van, { transform: `translate(${vX} ${vY})`, opacity: E.p(t, 11.8, 0.4) * (1 - E.p(t, 17.4, 0.3)) });

  // monthly: patients walk to the clinic
  const [cx, cy] = st.B[2].door;
  pats.forEach((g, i) => {
    const k = E.p(t, 18.4 + i * 0.45, 2.2, E.inOut);
    const sx = i % 2 ? 12.4 : -0.2;
    const [x0, y0] = st.iso(sx, 2.6, 0);
    attr(g, { transform: `translate(${E.lerp(x0, cx, k)} ${E.lerp(y0, cy, k)})`, opacity: k > 0 && k < 1 ? 1 : 0 });
  });
}

Stage.scene({ clips, render });
