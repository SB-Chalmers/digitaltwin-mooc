// A flat, top-down map of the city around the campus, for the Module 4 scenes (and anyone else).
// Load after kit.js. The map is drawn in its own 1000 × 560 space; scale it with a transform.
//
//   const D = district(parent)          layers: D.L.bg, river, streets, city, zone, campus, pipes, plant, sub, meters, labels
//   D.campusB[i]                         campus buildings, same index as campus() in alex.js (D.chem = index 12)
//   D.city[i]                            city buildings {x, y, w, h, el, v}
//   D.pipes                              heat-network polylines; D.plant, D.subst = [x, y]
//   const H = heatGrid(parent, D, { cell })   heat-density raster; H.set(k) sweeps it in, H.cells
//
// Colours: buildings grey, campus purple, heat network teal, water pale teal. Amber only for alerts.

function district(parent, { seed = 21 } = {}) {
  const W = 1000, H = 560;
  let s = seed;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const g = svg('g', {}, parent);
  const L = {};
  ['bg', 'river', 'streets', 'city', 'zone', 'campus', 'pipes', 'plant', 'sub', 'meters', 'labels'].forEach(k => L[k] = svg('g', {}, g));

  svg('rect', { width: W, height: H, rx: 14, fill: '#F3F6F4' }, L.bg);

  // the river along the top
  const riverD = 'M0 70 C220 40 360 120 560 86 C720 58 860 30 1000 52 L1000 110 C860 88 720 116 560 142 C360 176 220 98 0 126 Z';
  svg('path', { d: riverD, fill: C.water[0], stroke: C.water[1], 'stroke-width': 2 }, L.river);

  // streets
  const HS = [200, 340, 480], VS = [150, 330, 520];
  const st = { stroke: '#FFFFFF', 'stroke-width': 14, 'stroke-linecap': 'round' };
  HS.forEach(y => svg('line', { x1: 0, y1: y, x2: y === 200 ? W : 540, y2: y, ...st }, L.streets));
  VS.forEach(x => svg('line', { x1: x, y1: 140, x2: x, y2: H, ...st }, L.streets));
  svg('line', { x1: 540, y1: 200, x2: 540, y2: H, ...st }, L.streets);

  // city blocks: 2–4 buildings per block, outside the campus and the river
  const city = [];
  const xs = [0, ...VS, 540], ys = [140, ...HS, H];
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ys.length - 1; j++) {
    const x0 = xs[i] + 16, x1 = xs[i + 1] - 16, y0 = ys[j] + 18, y1 = ys[j + 1] - 16;
    if (x1 - x0 < 40 || y1 - y0 < 40) continue;
    const n = 2 + Math.floor(rnd() * 3), cw = (x1 - x0) / n;
    for (let k = 0; k < n; k++) {
      const w = cw * (0.6 + rnd() * 0.3), h = (y1 - y0) * (0.55 + rnd() * 0.4);
      const bx = x0 + k * cw + (cw - w) * rnd(), by = y0 + (y1 - y0 - h) * rnd();
      city.push({ x: bx, y: by, w, h, v: 0.5 + rnd() * 0.7 });
    }
  }
  // north of the river's east bank and east of the campus street
  for (let k = 0; k < 6; k++) city.push({ x: 570 + k * 70, y: 140 + rnd() * 10, w: 44 + rnd() * 14, h: 34, v: 0.6 + rnd() * 0.6 });
  city.forEach(b => b.el = svg('rect', { x: b.x, y: b.y, width: b.w, height: b.h, rx: 3, fill: C.grey[1] }, L.city));

  // the campus: 5 × 4 cells, chemistry is index 12 (row 2, column 2), as in campus()
  const Z = { x: 560, y: 214, w: 426, h: 330 };
  svg('rect', { x: Z.x, y: Z.y, width: Z.w, height: Z.h, rx: 18, fill: C.purpleLt, stroke: C.purp[0], 'stroke-width': 2, 'stroke-dasharray': '8 8' }, L.zone);
  const campusB = [];
  const CW = Z.w / 5, CH = Z.h / 4;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const i = r * 5 + c, chem = i === 12;
    const w = chem ? 62 : 36 + rnd() * 26, h = chem ? 52 : 30 + rnd() * 22;
    const x = Z.x + c * CW + (CW - w) / 2 + (rnd() - 0.5) * 8, y = Z.y + r * CH + (CH - h) / 2 + (rnd() - 0.5) * 6;
    const b = { x, y, w, h, i, chem, cx: x + w / 2, cy: y + h / 2, v: chem ? 3.0 : 0.8 + rnd() * 0.6 };
    b.el = svg('rect', { x, y, width: w, height: h, rx: 4, fill: chem ? C.purple : C.purp[0] }, L.campus);
    campusB.push(b);
  }

  // heat network: plant in the south-west, along the streets, a branch into the campus substation
  const plant = [70, 520], subst = [560, 410];
  const pipes = [
    [plant, [150, 520], [150, 480], [540, 480], [540, 410], subst],
    [[150, 480], [150, 340], [520, 340], [520, 200], [1000, 200]],
    [[330, 480], [330, 200]],
  ];
  const pst = { fill: 'none', stroke: C.teal, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
  const pipeEls = pipes.map(P => svg('path', { d: polyPartial(P, 1), ...pst }, L.pipes));
  // inside the campus: substation to the buildings
  const campusPipe = [subst, [600, 410], [600, 380], [960, 380]];
  pipeEls.push(svg('path', { d: polyPartial(campusPipe, 1), ...pst, 'stroke-width': 4, 'stroke-dasharray': '2 8' }, L.pipes));
  pipes.push(campusPipe);
  {
    const p = svg('g', { transform: `translate(${plant[0]} ${plant[1]})` }, L.plant);
    svg('rect', { x: -26, y: -22, width: 52, height: 40, rx: 6, fill: C.teal }, p);
    svg('rect', { x: 10, y: -46, width: 12, height: 28, rx: 3, fill: C.tealF[1] }, p);
    const q = svg('g', { transform: `translate(${subst[0]} ${subst[1]})` }, L.sub);
    svg('rect', { x: -14, y: -14, width: 28, height: 28, rx: 6, fill: '#FFFFFF', stroke: C.teal, 'stroke-width': 5 }, q);
  }
  // meters: one per campus building
  campusB.forEach(b => {
    const m = svg('circle', { cx: b.x + b.w - 6, cy: b.y + 6, r: 7, fill: C.teal, stroke: '#FFFFFF', 'stroke-width': 3 }, L.meters);
    b.meter = m;
  });

  return { g, L, W, H, city, campusB, chem: campusB[12], zone: Z, pipes, pipeEls, plant, subst };
}

// heat-density raster: heat use per cell, from the buildings in it
function heatGrid(parent, D, { cell = 40, opacity = 0.9 } = {}) {
  const g = svg('g', {}, parent);
  const nx = Math.ceil(D.W / cell), ny = Math.ceil(D.H / cell);
  const val = Array.from({ length: nx * ny }, () => 0);
  const add = b => {
    // spread the building's demand over the cells it covers
    for (let x = b.x; x < b.x + b.w; x += 4) for (let y = b.y; y < b.y + b.h; y += 4) {
      const i = Math.floor(x / cell), j = Math.floor(y / cell);
      if (i >= 0 && j >= 0 && i < nx && j < ny) val[j * nx + i] += 16 * b.v;
    }
  };
  D.city.forEach(add); D.campusB.forEach(add);
  const max = Math.max(...val);
  const cells = [];
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const v = val[j * nx + i] / max;
    if (v <= 0.02) continue;
    const k = Math.pow(v, 0.6);
    const fill = k < 0.5 ? lerpColor('#FFFFFF', C.purp[0], k * 2) : lerpColor(C.purp[0], C.purple, (k - 0.5) * 2);
    const el = svg('rect', { x: i * cell + 1, y: j * cell + 1, width: cell - 2, height: cell - 2, rx: 3, fill }, g);
    cells.push({ i, j, v, k, el, x: i * cell, y: j * cell });
  }
  // sweep the cells in from the top-left
  function set(k) {
    cells.forEach(c => {
      const d = (c.i / nx + c.j / ny) / 2;
      c.el.setAttribute('opacity', E.clamp((k * 1.4 - d) * 4) * opacity);
    });
  }
  set(1);
  return { g, cells, set, cell, nx, ny, max };
}
