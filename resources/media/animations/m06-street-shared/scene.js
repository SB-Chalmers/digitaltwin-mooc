// M06 · One shared street — cutaway over Navid Christensen's interview, clip 5 (source 00:04:42.9–00:05:15).
// Navid: there's plenty of information about the street, but it's fragmented between organisations, and
// different people look at different parts of the same reality. The twin tries to bring them into one shared
// spatial environment, "speaking the same language".
// Timed to his words: plenty 0 s, fragmented 4.4 s, different parts 11.9 s, shared 17.1 s, same language 27.1 s.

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

const title = text(root, 40, 70, 'One street, many pictures of it', 'pu', { style: 'font-size:44px;font-weight:800' });
const st = makeStreet(root, 48, 200, 250);
st.g.parentNode.insertBefore(st.lane, st.g.nextSibling);

// ---------------------------------------------------------------- what each organisation holds
const D = [
  { what: 'traffic counts', who: 'the city', to: [3.2, 2.6] },
  { what: 'bike flows', who: 'cycling office', to: [11.2, 1.6] },
  { what: 'deliveries', who: 'shop owners', to: [0.9, -0.1] },
  { what: 'appointments', who: 'the clinic', to: [6.3, -0.1] },
  { what: 'complaints', who: 'residents', to: [9.0, -0.1] },
  { what: 'fence plan', who: 'the contractor', to: [7.0, 2.6] },
];
const HOME = [[1060, 170], [1400, 170], [1060, 320], [1400, 320], [1060, 470], [1400, 470]];
D.forEach((d, i) => {
  d.g = svg('g', {}, root);
  d.box = svg('rect', { x: 0, y: 0, width: 300, height: 110, rx: 16, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 3 }, d.g);
  text(d.g, 22, 46, d.what, 't30i', { style: 'font-weight:800;font-size:28px' });
  text(d.g, 22, 86, d.who, 't24');
  d.wall = svg('rect', { x: -10, y: -10, width: 320, height: 130, rx: 22, fill: 'none', stroke: C.amber, 'stroke-width': 4, 'stroke-dasharray': '10 8' }, d.g);
  d.look = svg('line', { stroke: C.amber, 'stroke-width': 3, 'stroke-dasharray': '4 8' }, root);
  d.pin = svg('g', {}, root);
  chip(d.pin, 0, 0, d.what, { size: 22, fill: C.purpleLt, color: C.purple });
  svg('circle', { cx: 0, cy: 26, r: 7, fill: C.purple }, d.pin);
});
const cap = text(root, 40, 660, '', 't30i', { style: 'font-weight:700' });
const shared = svg('g', {}, root);
card(shared, 560, 230);
svg('rect', { width: 560, height: 12, rx: 6, fill: C.purple }, shared);
text(shared, 32, 70, 'ONE SHARED STREET', 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
['six sources, one map', 'everyone points at the same place', 'different views of one reality'].forEach((l, i) => {
  ICON.check(svg('g', { transform: `translate(48 ${118 + i * 44})` }, shared), C.teal, 14);
  text(shared, 76, 128 + i * 44, l, 't30i', { style: 'font-weight:600;font-size:26px' });
});

const clips = [{ name: 'One shared street', end: 32.0 }];

function render(t) {
  title.setAttribute('opacity', E.p(t, 0, 0.5));
  st.g.setAttribute('opacity', E.p(t, 0.2, 0.6)); st.lane.setAttribute('opacity', E.p(t, 0.2, 0.6));
  const merge = E.p(t, 17.1, 2.4, E.inOut);
  D.forEach((d, i) => {
    const [hx, hy] = HOME[i];
    const [px, py] = st.iso(d.to[0], d.to[1], 0.1);
    // cards shrink into pins on the street
    reveal(d.g, E.p(t, 0.4 + i * 0.35, 0.4, E.out) * (1 - merge), 10, `translate(${E.lerp(hx, px - 150, merge)} ${E.lerp(hy, py - 55, merge)})`);
    d.wall.setAttribute('opacity', E.p(t, 4.4 + i * 0.25, 0.4) * (1 - E.p(t, 16.6, 0.4)));
    attr(d.box, { fill: t > 4.4 && t < 17 ? C.amberLt : '#FFFFFF' });
    // each one looks at a different part of the street
    const lk = E.p(t, 11.9 + i * 0.3, 0.4) * (1 - E.p(t, 16.6, 0.4));
    attr(d.look, { x1: hx, y1: hy + 55, x2: px, y2: py, opacity: lk });
    pop(d.pin, E.p(t, 18.6 + i * 0.25, 0.4, E.back), 0, 0, `translate(${px} ${py - 40})`);
  });
  cap.textContent = t < 4.4 ? 'Plenty of information about the street' : t < 11.9 ? 'held by different organisations'
    : t < 17.1 ? 'each looking at a different part of it' : t < 27.1 ? 'brought into one shared street' : 'same place, same language';
  cap.setAttribute('opacity', E.p(t, 0.6, 0.4));
  reveal(shared, E.p(t, 21.0, 0.6, E.out), 16, 'translate(1060 200)');
}

Stage.scene({ clips, render });
