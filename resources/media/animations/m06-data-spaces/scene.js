// M06 · Data spaces — video 6.4 (MLO6.2, the city's lens: Robin's district heating request).
// Robin, the city's energy planner, wants campus heat data for the 2035 district heating plan. Option one: copy it all into one central database,
// and nobody owns it any more. Option two: a data space. Each owner keeps its data, a connector answers
// requests, and usage rules decide what leaves. Hourly heat demand per building is shared; room-level
// occupancy is personal and stays home.
// Clips: 1 one central database; 2 a data space; 3 a request that passes; 4 a request that doesn't.

const root = $('root');
const OX = [300, 760, 1220], OY = 110, SY = 262, BY = 420, RQ = [760, 570], MX = 760;

function cyl(parent, w, h, col, fill) {
  const g = svg('g', {}, parent);
  svg('path', { d: `M${-w / 2} 0 V${h} A${w / 2} ${w * 0.16} 0 0 0 ${w / 2} ${h} V0`, fill, stroke: col, 'stroke-width': 3 }, g);
  svg('ellipse', { cx: 0, cy: 0, rx: w / 2, ry: w * 0.16, fill: '#FFFFFF', stroke: col, 'stroke-width': 3 }, g);
  return g;
}

// ---------------------------------------------------------------- the three owners
const OWN = [
  { name: 'Campus twin', who: 'Alex’s facilities team', col: C.purple },
  { name: 'District heating', who: 'city energy company', col: C.teal },
  { name: 'Bus network', who: 'bus operator', col: C.ink },
];
const owners = OWN.map((o, i) => {
  const g = svg('g', { transform: `translate(${OX[i]} ${OY})` }, root);
  svg('rect', { x: -170, y: -60, width: 340, height: 108, rx: 18, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2, filter: 'url(#shadow)' }, g);
  svg('rect', { x: -170, y: -60, width: 12, height: 108, rx: 6, fill: o.col }, g);
  text(g, -140, -14, o.name, 't30i', { style: 'font-weight:800' });
  text(g, -140, 24, o.who, 't24');
  const store = svg('g', { transform: `translate(${OX[i]} ${SY - 50})` }, root);
  cyl(store, 110, 60, o.col, C.surface);
  const data = svg('g', {}, store);
  [0, 1, 2].forEach(j => svg('rect', { x: -36 + j * 26, y: 24, width: 20, height: 20, rx: 5, fill: o.col }, data));
  const lock = svg('g', { transform: 'translate(70 50)' }, store);
  ICON.lock(lock, o.col);
  return { g, store, data, lock };
});

// ---------------------------------------------------------------- option 1: one central database
const central = svg('g', {}, root);
cyl(central, 300, 110, C.muted, C.surface);
text(central, 0, 104, 'CITY DATABASE', 'mid t24', { style: 'font-weight:800;letter-spacing:1.5px' });
const pipes = OX.map(x => svg('path', { d: `M${x} ${SY + 20} C${x} ${SY + 100} ${MX} ${SY + 60} ${MX} ${BY}`, fill: 'none', stroke: C.hair, 'stroke-width': 5 }, root));
const moved = OX.map((x, i) => packets(root, 3, OWN[i].col, { w: 20, h: 20 }));
const FLAGS = ['Who owns the data now?', 'One breach exposes everyone', 'Owners stop sharing'];
const flags = FLAGS.map((f, i) => {
  const g = svg('g', { transform: `translate(1000 ${470 + i * 52})` }, root);
  ICON.cross(svg('g', {}, g), C.amber, 16);
  text(g, 30, 9, f, 't30i', { style: 'font-weight:700;font-size:28px' });
  return g;
});

// ---------------------------------------------------------------- option 2: the data space
const space = svg('g', {}, root);
svg('rect', { x: 80, y: BY - 40, width: 1360, height: 80, rx: 40, fill: C.purpleLt, stroke: C.purple, 'stroke-width': 3 }, space);
text(space, MX, BY + 10, 'DATA SPACE · shared catalogue + usage rules · no shared copy', 'mid t24', { style: `font-weight:800;letter-spacing:1px;fill:${C.purple}` });
const conns = OX.map(x => {
  const g = svg('g', {}, root);
  svg('line', { x1: x, y1: SY + 26, x2: x, y2: BY - 40, stroke: C.purple, 'stroke-width': 5 }, g);
  svg('rect', { x: x - 22, y: SY + 54, width: 44, height: 44, rx: 10, fill: C.purple, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
  return g;
});
const connLbl = text(root, OX[2] + 40, SY + 86, 'connector', 't24', { style: 'font-weight:700' });

// the requester
const req = svg('g', {}, root);
svg('rect', { x: -170, y: -34, width: 340, height: 68, rx: 18, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2, filter: 'url(#shadow)' }, req);
robinAvatar(svg('g', { transform: 'translate(-122 0)' }, req), { r: 26 });
text(req, 30, 10, 'Robin · the city', 'mid t30i', { style: 'font-weight:800;font-size:28px' });
const asks = [
  { q: 'heat demand per building, hourly', rule: 'aggregated, 12 months: allowed', ok: true },
  { q: 'occupancy per room', rule: 'personal data: stays home', ok: false },
].map(a => {
  const qg = svg('g', {}, root);
  chip(qg, 0, 0, a.q, { size: 24, fill: C.surface, color: C.ink });
  const rg = svg('g', {}, root);
  chip(rg, 0, 0, a.rule, { size: 24, fill: a.ok ? C.teal : C.amber, color: a.ok ? '#FFFFFF' : C.ink });
  return { ...a, qg, rg };
});
const pkt = packets(root, 1, C.purple, { w: 22, h: 22 })[0];
const who = svg('g', {}, root);
chip(who, 0, 0, 'for the 2035 heating plan', { size: 22, fill: C.amberLt, color: C.ink });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Data stays with its owner. It travels on request, under the owner’s rules.', 't30i pu', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'One central database', end: 4.4 },
  { name: 'A data space', end: 8.0 },
  { name: 'A request that passes', end: 12.0 },
  { name: 'A request that doesn’t', end: 16.2 },
];
// campus connector path: requester → band → campus connector
const up = k => k < 0.5 ? [E.lerp(RQ[0], RQ[0], k * 2), E.lerp(RQ[1] - 34, BY, k * 2)] : [E.lerp(RQ[0], OX[0], (k - 0.5) * 2), E.lerp(BY, SY + 76, (k - 0.5) * 2)];

function render(t) {
  reveal(who, E.p(t, 8.4, 0.4, E.out) * (1 - E.p(t, 14.0, 0.3)), 6, 'translate(760 640)');
  owners.forEach((o, i) => {
    reveal(o.g, E.p(t, 0.3 + i * 0.3, 0.5, E.out), 10, `translate(${OX[i]} ${OY})`);
    reveal(o.store, E.p(t, 0.5 + i * 0.3, 0.5, E.out), 6, `translate(${OX[i]} ${SY - 50})`);
    // data leaves for the central database in clip 1, and is home again in clip 2
    o.data.setAttribute('opacity', t < 1.8 || t > 5.0 ? 1 : 0);
    o.lock.setAttribute('opacity', E.p(t, 5.6 + i * 0.2, 0.3));
  });
  const c1 = 1 - E.p(t, 4.6, 0.5);
  reveal(central, E.p(t, 1.0, 0.5, E.out) * c1, 10, `translate(${MX} ${BY})`);
  pipes.forEach(p => p.setAttribute('opacity', E.p(t, 1.4, 0.4) * c1));
  moved.forEach((ps, i) => ps.forEach((p, j) => {
    const k = E.p(t, 1.8 + j * 0.15 + i * 0.1, 0.9, E.inOut);
    const pt = pipes[i].getPointAtLength(pipes[i].getTotalLength() * k);
    attr(p, { transform: `translate(${pt.x - 20 + j * 20} ${pt.y + 30 * k})`, opacity: k > 0 ? c1 : 0 });
  }));
  flags.forEach((g, i) => reveal(g, E.p(t, 3.0 + i * 0.4, 0.4, E.out) * c1, 6, `translate(1000 ${470 + i * 52})`));

  reveal(space, E.p(t, 5.0, 0.6, E.out), 10);
  conns.forEach((g, i) => g.setAttribute('opacity', E.p(t, 5.8 + i * 0.2, 0.4)));
  connLbl.setAttribute('opacity', E.p(t, 6.6, 0.4));
  reveal(req, E.p(t, 8.2, 0.5, E.out), 10, `translate(${RQ[0]} ${RQ[1]})`);

  // two requests: one passes, one is refused at the campus connector
  asks.forEach((a, i) => {
    const t0 = i ? 12.2 : 8.6;
    reveal(a.qg, E.p(t, t0, 0.4, E.out) * (1 - E.p(t, t0 + 3.4, 0.3)), 6, `translate(${RQ[0] + 430} ${RQ[1]})`);
    reveal(a.rg, E.p(t, t0 + 1.6, 0.4, E.out) * (1 - E.p(t, t0 + 3.4, 0.3)), 6, `translate(${OX[0] + 40} ${BY + 82})`);
  });
  let pk = -1, back = false, refused = false;
  if (t > 9.0 && t < 12.0) { const k = (t - 9.0) / 3; pk = k < 0.4 ? k / 0.4 : k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45; back = k >= 0.55; }
  if (t > 12.6 && t < 15.4) { const k = (t - 12.6) / 1.2; pk = Math.min(1, k); refused = k >= 1; }
  if (pk >= 0 && !(refused && t > 14.6)) {
    const [x, y] = up(E.inOut(pk));
    attr(pkt, { transform: `translate(${x} ${y})`, opacity: 1, fill: back ? C.purple : refused ? C.amber : C.muted });
  } else pkt.setAttribute('opacity', 0);
  reveal(rule, E.p(t, 14.4, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
