// A building and its digital twin exchanging data, the hero of the module title slide.
// twinHero(parent) builds it and returns draw(t), where t = 0 is the start of its build (3.9 s into the intro clip).
// Used by intro/ (inside the full clip) and twin-hero/ (on its own, for the PowerPoint intro).

const HERO_AT = [1530, 610];      // slide position of the iso origin
const HERO_BOX = [1190, 285, 680, 440]; // slide area the hero fits in (x, y, w, h)

function twinHero(parent) {
  const S = 64;
  const iso = (x, y, z = 0) => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];
  const pts = a => a.map(p => iso(...p).map(v => v.toFixed(1)).join(',')).join(' ');
  const hero = svg('g', { transform: `translate(${HERO_AT[0]} ${HERO_AT[1]})` }, parent);
  const H = 3.2;

  function plate(x, y, w, d) {
    const o = svg('g', {}, hero), g = svg('g', {}, o);
    svg('polygon', { points: pts([[x, y], [x + w, y], [x + w, y + d], [x, y + d]]), fill: C.surface }, g);
    return g;
  }
  const PH = { x: -2.7, y: 0.7, w: 2, d: 2 }, TW = { x: 0.7, y: -2.7, w: 2, d: 2 };
  const plates = [plate(PH.x - 0.2, PH.y - 0.2, 2.4, 2.4), plate(TW.x - 0.2, TW.y - 0.2, 2.4, 2.4)];

  // physical building: solid purple, grows up
  const phys = svg('g', {}, hero);
  const pf = ['left', 'right', 'top'].map(() => svg('polygon', {}, phys));
  const pwin = svg('g', { stroke: '#FFFFFF', 'stroke-width': 3, opacity: 0.7 }, phys);
  function drawPhys(h) {
    const { x, y, w, d } = PH;
    attr(pf[0], { points: pts([[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h]]), fill: C.pLeft });
    attr(pf[1], { points: pts([[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h]]), fill: C.pRight });
    attr(pf[2], { points: pts([[x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]]), fill: C.pTop });
    pwin.replaceChildren();
    for (let z = 0.5; z < h - 0.25; z += 0.55) {
      const a = iso(x + 0.25, y + d, z), b = iso(x + w - 0.25, y + d, z);
      svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, pwin);
      const e = iso(x + w, y + 0.25, z), f = iso(x + w, y + d - 0.25, z);
      svg('line', { x1: e[0], y1: e[1], x2: f[0], y2: f[1] }, pwin);
    }
  }

  // digital twin: the same box as a dotted wireframe with data nodes
  const twin = svg('g', {}, hero);
  {
    const { x, y, w, d } = TW;
    svg('polygon', { points: pts([[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, H], [x, y + d, H]]), fill: C.surface, opacity: 0.9 }, twin);
    svg('polygon', { points: pts([[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, H], [x + w, y, H]]), fill: '#ECEBF4', opacity: 0.9 }, twin);
    svg('polygon', { points: pts([[x, y, H], [x + w, y, H], [x + w, y + d, H], [x, y + d, H]]), fill: '#FFFFFF' }, twin);
  }
  const twinFaces = [...twin.children];
  const V = (() => {
    const { x, y, w, d } = TW;
    return { a: [x, y, H], b: [x + w, y, H], c: [x + w, y + d, H], e: [x, y + d, H], // top
             f: [x, y + d, 0], g: [x + w, y + d, 0], h: [x + w, y, 0] };              // visible base
  })();
  const EDGES = [['f', 'e'], ['g', 'c'], ['h', 'b'], ['f', 'g'], ['g', 'h'], ['e', 'c'], ['c', 'b'], ['b', 'a'], ['a', 'e']];
  const twinEdges = EDGES.map(([p, q]) => {
    const [x1, y1] = iso(...V[p]), [x2, y2] = iso(...V[q]);
    return svg('line', { x1, y1, x2, y2, stroke: C.purple, 'stroke-width': 5, 'stroke-dasharray': '2 11', 'stroke-linecap': 'round' }, twin);
  });
  // window rows on the twin, dotted
  const twinWin = svg('g', { stroke: C.pTop, 'stroke-width': 3, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' }, twin);
  for (let z = 0.5; z < H - 0.25; z += 0.55) {
    const { x, y, w, d } = TW;
    const a = iso(x + 0.25, y + d, z), b = iso(x + w - 0.25, y + d, z);
    svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, twinWin);
    const e = iso(x + w, y + 0.25, z), f = iso(x + w, y + d - 0.25, z);
    svg('line', { x1: e[0], y1: e[1], x2: f[0], y2: f[1] }, twinWin);
  }
  const nodes = Object.values(V).map(p => {
    const [cx, cy] = iso(...p);
    return svg('circle', { cx, cy, r: 0, fill: C.teal }, twin);
  });

  // data flowing both ways: sensing up top, acting below
  const links = svg('g', { fill: 'none', stroke: C.muted, 'stroke-width': 3, 'stroke-dasharray': '2 10', 'stroke-linecap': 'round' }, hero);
  const arc = (z, bend, rev) => {
    const a = iso(PH.x + PH.w + 0.15, PH.y + PH.d / 2, z), b = iso(TW.x + TW.w / 2, TW.y + TW.d + 0.15, z);
    const [p, q] = rev ? [b, a] : [a, b];
    return `M ${p[0]} ${p[1]} Q 0 ${(p[1] + q[1]) / 2 + bend} ${q[0]} ${q[1]}`;
  };
  const up = svg('path', { d: arc(2.5, -100) }, links);
  const down = svg('path', { d: arc(0.7, 100, true) }, links);
  hero.insertBefore(links, phys);
  const dots = svg('g', {}, hero);
  const flows = [[up, C.teal], [down, C.purple]].map(([path, fill]) => ({
    path, len: path.getTotalLength(),
    dots: [0, 1, 2].map(() => svg('circle', { r: 9, fill }, dots)),
  }));
  return t => {
    plates.forEach((p, i) => reveal(p, E.p(t, 0 + i * 0.1, 0.5, E.out), 20));
    phys.setAttribute('opacity', E.p(t, 0.1, 0.15));
    drawPhys(Math.max(0.01, H * E.p(t, 0.1, 0.8, E.out)));
    twinFaces.forEach(f => f.setAttribute('opacity', 0.9 * E.p(t, 0.6, 0.5)));
    twinEdges.forEach((e, i) => e.setAttribute('opacity', E.p(t, 0.65 + i * 0.05, 0.3)));
    twinWin.setAttribute('opacity', E.p(t, 1, 0.4));
    nodes.forEach((n, i) => n.setAttribute('r', 9 * E.p(t, 1.1 + i * 0.05, 0.35, E.back)));
    links.setAttribute('opacity', E.p(t, 1.4, 0.4));
    for (const f of flows) f.dots.forEach((d, i) => {
      const run = t - 1.6;
      const u = ((run * 0.5 + i / 3) % 1 + 1) % 1; // one lap every 2 s, so the loop clip repeats cleanly
      const p = f.path.getPointAtLength(u * f.len);
      attr(d, { cx: p.x, cy: p.y, opacity: run > 0 ? Math.sin(Math.PI * u) * E.p(t, 1.6 + i * 0.25, 0.3) : 0 });
    });
  };
}
