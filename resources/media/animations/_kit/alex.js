// The recurring case, drawn the same way as the Module 1 scenes: the cast (Alex, Sam, Robin), the 20-building campus,
// the chemistry building with AHU-2 on its roof, and the schematic of AHU-2 serving Labs 1–6.
// Load after kit.js. Fume cupboards are in Labs 2 and 5 only.

const CASE = { FUME: [1, 4] };

// ---------------------------------------------------------------- the cast
// Alex: campus facility manager, uses and owns the twin (the m01-meet-alex avatar).
// Sam: digital twin developer on the university's digital team, builds the twin (from Module 3).
// Robin: energy planner at the city's planning office (from Module 4).
// All three are they/them. Draw them with personAvatar(parent, 'alex' | 'sam' | 'robin', { r }).
const CAST = {
  alex: { name: 'Alex', role: 'Facility manager', top: C.purple, skin: '#C98B6B', neck: '#B9785A', hair: '#2B2540' },
  sam: { name: 'Sam', role: 'Digital twin developer', top: C.teal, skin: '#8D5A3F', neck: '#7A4C34', hair: '#1C1B33' },
  robin: { name: 'Robin', role: 'City energy planner', top: '#C98A1E', skin: '#EBC3A4', neck: '#D9AE8E', hair: '#8A4B2E' },
};
let _clipN = 0;
function personAvatar(parent, who = 'alex', { r = 60, bg = C.surface } = {}) {
  const L = CAST[who];
  const id = 'castClip' + (++_clipN);
  const outer = svg('g', {}, parent);
  const g = svg('g', { transform: `scale(${r / 150}) translate(-150 -150)` }, outer);
  const cp = svg('clipPath', { id }, g); svg('circle', { cx: 150, cy: 150, r: 150 }, cp);
  svg('circle', { cx: 150, cy: 150, r: 150, fill: bg }, g);
  const c = svg('g', { 'clip-path': `url(#${id})` }, g);
  svg('path', { d: 'M40 310 C40 228 92 204 150 204 C208 204 260 228 260 310 Z', fill: L.top }, c);
  if (who === 'sam') {
    // hoodie collar and laptop sticker badge; short curls; round glasses
    svg('path', { d: 'M112 206 C120 236 180 236 188 206 C176 222 124 222 112 206 Z', fill: '#1A6663' }, c);
    svg('rect', { x: 134, y: 160, width: 32, height: 50, rx: 12, fill: L.neck }, c);
    svg('ellipse', { cx: 150, cy: 128, rx: 48, ry: 54, fill: L.skin }, c);
    [[108, 98], [124, 80], [146, 72], [168, 76], [186, 90], [196, 110], [104, 118]].forEach(([x, y]) =>
      svg('circle', { cx: x, cy: y, r: 20, fill: L.hair }, c));
    const gl = { fill: 'none', stroke: '#1C1B33', 'stroke-width': 5 };
    svg('circle', { cx: 131, cy: 132, r: 15, ...gl }, c); svg('circle', { cx: 169, cy: 132, r: 15, ...gl }, c);
    svg('line', { x1: 146, y1: 132, x2: 154, y2: 132, ...gl }, c);
    svg('line', { x1: 124, y1: 250, x2: 124, y2: 300, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, c);
    svg('line', { x1: 176, y1: 250, x2: 176, y2: 300, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, c);
  } else if (who === 'robin') {
    // blazer lapels over a white shirt; hair tied back; city map pin badge
    svg('path', { d: 'M128 204 L150 260 L172 204 Z', fill: '#FFFFFF' }, c);
    svg('path', { d: 'M112 206 L150 262 L134 300 L100 300 Z', fill: '#A8741A' }, c);
    svg('path', { d: 'M188 206 L150 262 L166 300 L200 300 Z', fill: '#A8741A' }, c);
    svg('rect', { x: 134, y: 160, width: 32, height: 50, rx: 12, fill: L.neck }, c);
    svg('circle', { cx: 150, cy: 64, r: 24, fill: L.hair }, c);
    svg('ellipse', { cx: 150, cy: 128, rx: 48, ry: 54, fill: L.skin }, c);
    svg('path', { d: 'M100 134 C94 84 124 70 150 70 C178 70 206 84 200 134 C196 104 176 92 150 92 C124 92 104 104 100 134 Z', fill: L.hair }, c);
    const pin = svg('g', { transform: 'translate(184 246)' }, c);
    svg('path', { d: 'M0 -16 C-10 -16 -14 -8 -14 -4 C-14 6 0 18 0 18 C0 18 14 6 14 -4 C14 -8 10 -16 0 -16 Z', fill: '#FFFFFF' }, pin);
    svg('circle', { cx: 0, cy: -3, r: 5, fill: L.top }, pin);
  } else {
    svg('path', { d: 'M128 204 L150 244 L172 204 Z', fill: '#FFFFFF' }, c);
    svg('rect', { x: 134, y: 160, width: 32, height: 50, rx: 12, fill: L.neck }, c);
    svg('ellipse', { cx: 150, cy: 128, rx: 48, ry: 54, fill: L.skin }, c);
    svg('path', { d: 'M101 132 C96 82 126 66 152 68 C186 68 206 92 200 132 C192 110 172 98 150 100 C128 100 110 112 101 132 Z', fill: L.hair }, c);
    svg('path', { d: 'M118 210 L150 268 L182 210', fill: 'none', stroke: C.teal, 'stroke-width': 6, 'stroke-linejoin': 'round' }, c);
    svg('rect', { x: 134, y: 262, width: 32, height: 40, rx: 5, fill: '#FFFFFF', stroke: C.teal, 'stroke-width': 4 }, c);
  }
  return outer;
}
function alexAvatar(parent, o) { return personAvatar(parent, 'alex', o); }
function samAvatar(parent, o) { return personAvatar(parent, 'sam', o); }
function robinAvatar(parent, o) { return personAvatar(parent, 'robin', o); }

// a speech bubble: avatar + rounded text box
function personSays(parent, who, lines, { r = 34, w = 600 } = {}) {
  const g = svg('g', {}, parent);
  personAvatar(g, who, { r });
  const h = 26 + lines.length * 44;
  svg('rect', { x: r + 18, y: -h / 2, width: w, height: h, rx: 18, fill: C.surface }, g);
  lines.forEach((s, i) => text(g, r + 44, -h / 2 + 48 + i * 44, s, 't30i', { style: 'font-weight:600' }));
  return g;
}
function alexSays(parent, lines, o) { return personSays(parent, 'alex', lines, o); }
function samSays(parent, lines, o) { return personSays(parent, 'sam', lines, o); }
function robinSays(parent, lines, o) { return personSays(parent, 'robin', lines, o); }

// name tag under an avatar: "Sam · Digital twin developer"
function castTag(parent, who, x, y, { role = true } = {}) {
  const L = CAST[who];
  const g = svg('g', { transform: `translate(${x} ${y})` }, parent);
  text(g, 0, 0, L.name, 'mid', { style: `font-size:28px;font-weight:800;fill:${C.ink}` });
  if (role) text(g, 0, 32, L.role, 'mid t24');
  return g;
}

// ---------------------------------------------------------------- small icons
function fanIcon(parent, { r = 17, col = C.teal, ring = true } = {}) {
  const g = svg('g', {}, parent);
  if (ring) svg('circle', { r, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, g);
  const b = svg('g', { stroke: col, 'stroke-width': Math.max(3, r * 0.24), 'stroke-linecap': 'round' }, g);
  for (let j = 0; j < 3; j++) { const a = j * 2 * Math.PI / 3; svg('line', { x1: 0, y1: 0, x2: r * 0.7 * Math.cos(a), y2: r * 0.7 * Math.sin(a) }, b); }
  return { g, blades: b };
}
function fumeIcon(parent, s = 30, col = C.teal) {
  const g = svg('g', {}, parent);
  svg('rect', { width: s, height: s, rx: 4, fill: '#FFFFFF', stroke: col, 'stroke-width': 3 }, g);
  svg('line', { x1: 4, y1: s * 0.47, x2: s - 4, y2: s * 0.47, stroke: col, 'stroke-width': 3 }, g);
  return g;
}
function sensorDot(parent, x, y, col = C.teal) {
  const g = svg('g', { transform: `translate(${x} ${y})` }, parent);
  svg('circle', { r: 9, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
  return g;
}

// ---------------------------------------------------------------- the chemistry building, close up
// Same proportions as m01-twin-loop. Returns positions in the group's own coordinates.
function chemBuilding(parent, { S = 56, purple = false, windows = true } = {}) {
  const iso = (x, y, z = 0) => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];
  const P = a => a.map(p => iso(...p).map(v => v.toFixed(1)).join(',')).join(' ');
  const B = { w: 4, d: 3, h: 3 }, A = { x: 1.1, y: 0.7, w: 1.8, d: 1.3, h: 0.6 };
  const col = purple ? { top: '#8F89D0', left: '#5F58B0', right: '#4E479D' } : { top: '#F1F0F7', left: '#D9D7E8', right: '#C4C1DA' };
  const g = svg('g', {}, parent);
  const cx = iso(B.w / 2, B.d / 2, B.h / 2);
  const inner = svg('g', { transform: `translate(${-cx[0]} ${-cx[1]})` }, g);
  const faces = { left: svg('polygon', { points: P([[0, B.d, 0], [B.w, B.d, 0], [B.w, B.d, B.h], [0, B.d, B.h]]), fill: col.left }, inner),
    right: svg('polygon', { points: P([[B.w, 0, 0], [B.w, B.d, 0], [B.w, B.d, B.h], [B.w, 0, B.h]]), fill: col.right }, inner) };
  if (windows) {
    const wins = svg('g', { stroke: '#FFFFFF', 'stroke-width': S / 11, 'stroke-linecap': 'round', opacity: purple ? 0.45 : 1 }, inner);
    for (let z = 0.6; z < B.h - 0.3; z += 0.75) {
      for (let x = 0.35; x < B.w - 0.3; x += 0.9) { const p = iso(x, B.d, z), q = iso(x + 0.5, B.d, z); svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, wins); }
      for (let y = 0.3; y < B.d - 0.3; y += 0.9) { const p = iso(B.w, y, z), q = iso(B.w, y + 0.5, z); svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1] }, wins); }
    }
  }
  faces.top = svg('polygon', { points: P([[0, 0, B.h], [B.w, 0, B.h], [B.w, B.d, B.h], [0, B.d, B.h]]), fill: col.top }, inner);
  const ahu = svg('g', {}, inner);
  svg('polygon', { points: P([[A.x, A.y + A.d, B.h], [A.x + A.w, A.y + A.d, B.h], [A.x + A.w, A.y + A.d, B.h + A.h], [A.x, A.y + A.d, B.h + A.h]]), fill: '#6E6D80' }, ahu);
  svg('polygon', { points: P([[A.x + A.w, A.y, B.h], [A.x + A.w, A.y + A.d, B.h], [A.x + A.w, A.y + A.d, B.h + A.h], [A.x + A.w, A.y, B.h + A.h]]), fill: '#5D5C72' }, ahu);
  svg('polygon', { points: P([[A.x, A.y, B.h + A.h], [A.x + A.w, A.y, B.h + A.h], [A.x + A.w, A.y + A.d, B.h + A.h], [A.x, A.y + A.d, B.h + A.h]]), fill: '#8B8A9C' }, ahu);
  const fc = iso(A.x + A.w / 2, A.y + A.d / 2, B.h + A.h);
  const fanG = svg('g', { transform: `translate(${fc[0]} ${fc[1]}) scale(1 0.5)` }, ahu);
  svg('circle', { r: S * 0.6, fill: '#4A495C' }, fanG);
  const blades = svg('g', { stroke: '#DDDBEA', 'stroke-width': S / 8, 'stroke-linecap': 'round' }, fanG);
  for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3; svg('line', { x1: 0, y1: 0, x2: S * 0.48 * Math.cos(a), y2: S * 0.48 * Math.sin(a) }, blades); }
  const at = (x, y, z) => { const p = iso(x, y, z); return [p[0] - cx[0], p[1] - cx[1]]; };
  return { g, inner, faces, ahu, blades, iso, at, B, S,
    roof: at(B.w / 2, B.d / 2, B.h + A.h), ahuTop: at(A.x + A.w / 2, A.y + A.d / 2, B.h + A.h),
    front: (u, z) => at(u * B.w, B.d, z * B.h), side: (u, z) => at(B.w, u * B.d, z * B.h),
    base: at(B.w, B.d, 0), spin: k => blades.setAttribute('transform', `rotate(${k})`) };
}

// ---------------------------------------------------------------- the campus (same seed and layout as m01-meet-alex)
function campus(parent, { S = 34 } = {}) {
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const CELL = 3.3, COLS = 5, ROWS = 4, CHEM = 12, bs = [];
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const w = 1.5 + rnd() * 1.1, d = 1.4 + rnd() * 1.0;
    bs.push({ x: c * CELL + (CELL - w) * rnd() * 0.6, y: r * CELL + (CELL - d) * rnd() * 0.6, w, d, h: 0.7 + rnd() * 1.6, i: bs.length });
  }
  Object.assign(bs[CHEM], { w: 2.5, d: 2.1, h: 1.9 });
  const WX = COLS * CELL, WY = ROWS * CELL;
  const iso = (x, y, z = 0) => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];
  const pts = a => a.map(p => iso(...p).map(v => v.toFixed(1)).join(',')).join(' ');
  const g = svg('g', {}, parent);
  const ground = svg('polygon', { points: pts([[-1, -1], [WX + 0.4, -1], [WX + 0.4, WY + 0.4], [-1, WY + 0.4]]), fill: '#F7F6FB' }, g);
  const paths = svg('g', { stroke: '#ECEBF4', 'stroke-width': S * 0.3, 'stroke-linecap': 'round' }, g);
  for (let c = 1; c < COLS; c++) { const a = iso(c * CELL - 0.15, -0.6), b = iso(c * CELL - 0.15, WY); svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, paths); }
  for (let r = 1; r < ROWS; r++) { const a = iso(-0.6, r * CELL - 0.15), b = iso(WX, r * CELL - 0.15); svg('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1] }, paths); }
  const treeG = svg('g', {}, g), trees = [];
  for (let k = 0; k < 26; k++) {
    const x = rnd() * WX, y = rnd() * WY;
    if (bs.some(b => x > b.x - 0.5 && x < b.x + b.w + 0.3 && y > b.y - 0.5 && y < b.y + b.d + 0.3)) continue;
    const [px, py] = iso(x, y), t = svg('g', { transform: `translate(${px} ${py}) scale(${S / 34})` }, treeG);
    svg('ellipse', { cx: 4, cy: 2, rx: 12, ry: 6, fill: '#ECEBF4' }, t);
    svg('circle', { cx: 0, cy: -10, r: 12, fill: '#9FCFCB' }, t);
    trees.push(t);
  }
  const order = [...bs].sort((a, b) => (a.x + a.y + a.w + a.d) - (b.x + b.y + b.w + b.d));
  for (const b of order) {
    b.g = svg('g', {}, g);
    b.left = svg('polygon', {}, b.g); b.right = svg('polygon', {}, b.g); b.top = svg('polygon', {}, b.g);
    b.win = svg('g', { stroke: '#FFFFFF', 'stroke-width': Math.max(1.5, S / 12), opacity: 0.7 }, b.g);
  }
  const GREY = ['#F1F0F7', '#D9D7E8', '#C4C1DA'], PURP = ['#8F89D0', '#5F58B0', '#4E479D'];
  function draw(b, k = 1, tint = 0, tintCols = PURP) {
    const { x, y, w, d } = b, h = Math.max(0.02, b.h * k), m = (i) => lerpColor(GREY[i], tintCols[i], tint);
    attr(b.top, { points: pts([[x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]]), fill: m(0) });
    attr(b.left, { points: pts([[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h]]), fill: m(1) });
    attr(b.right, { points: pts([[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h]]), fill: m(2) });
    b.win.replaceChildren();
    for (let z = 0.45; z < h - 0.2; z += 0.5) {
      const a = iso(x + 0.2, y + d, z), c = iso(x + w - 0.2, y + d, z);
      svg('line', { x1: a[0], y1: a[1], x2: c[0], y2: c[1] }, b.win);
      const e = iso(x + w, y + 0.2, z), f = iso(x + w, y + d - 0.2, z);
      svg('line', { x1: e[0], y1: e[1], x2: f[0], y2: f[1] }, b.win);
    }
  }
  bs.forEach(b => draw(b));
  const top = b => iso(b.x + b.w / 2, b.y + b.d / 2, b.h);
  return { g, ground, paths, treeG, trees, bs, order, chem: bs[CHEM], CHEM, draw, iso, top, WX, WY,
    centre: iso(WX / 2, WY / 2, 0.6), GREY, PURP };
}

// ---------------------------------------------------------------- AHU-2 serving Labs 1–6 (the m01-twin-loop schematic)
function labSchematic(parent, { w = 150, h = 86, gap = 16, ahuW = 130 } = {}) {
  const g = svg('g', {}, parent);
  const busY = h + 24, x0 = ahuW + 40;
  const trunk = svg('path', { d: `M${ahuW} ${busY} H${x0 + 3 * (w + gap) - gap}`, stroke: C.teal, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, g);
  const ahu = svg('g', { transform: `translate(0 ${busY - 64})` }, g);
  svg('rect', { width: ahuW, height: 128, rx: 16, fill: '#5D5C72' }, ahu);
  const afG = svg('g', { transform: `translate(${ahuW / 2} 50)` }, ahu);
  svg('circle', { r: 28, fill: '#4A495C' }, afG);
  const af = fanIcon(afG, { r: 30, col: '#DDDBEA', ring: false });
  text(ahu, ahuW / 2, 112, 'AHU-2', 'mid wh', { style: 'font-size:28px;font-weight:700' });
  const labs = [...Array(6)].map((_, i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = x0 + col * (w + gap), y = row ? busY + 24 : 0;
    const stub = svg('path', { d: `M${x + w / 2} ${busY} V${row ? y : y + h}`, stroke: C.teal, 'stroke-width': 6, fill: 'none' }, g);
    const lg = svg('g', { transform: `translate(${x} ${y})` }, g);
    const r = svg('rect', { width: w, height: h, rx: 12, fill: C.surface, stroke: C.hair, 'stroke-width': 2 }, lg);
    text(lg, 14, 34, `Lab ${i + 1}`, '', { style: 'font-size:26px;font-weight:700;fill:#1C1B33' });
    const fume = CASE.FUME.includes(i);
    if (fume) fumeIcon(svg('g', { transform: `translate(${w - 40} 10)` }, lg), 28);
    return { g: lg, r, stub, x, y, w, h, fume, cx: x + w / 2, cy: y + h / 2 };
  });
  return { g, trunk, ahu, ahuFan: af, labs, busY, width: x0 + 3 * (w + gap) - gap, height: busY + 24 + h };
}
