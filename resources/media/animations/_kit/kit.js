// Drawing kit for the M02/M05/M06 scenes (loaded after _shared/timeline.js).
// Palette C5, isometric boxes, growable groups, curves and small icons.

const C = {
  ink: '#1C1B33', muted: '#5D5C72', surface: '#F5F4FA', hair: '#DDDBEA', white: '#FFFFFF',
  purple: '#4E479D', purpleLt: '#ECEAF7', teal: '#237F7C', tealLt: '#E3F1F0', amber: '#E0A12E', amberLt: '#FBF1DC',
  grey: ['#F1F0F7', '#D9D7E8', '#C4C1DA'],        // box faces: top, left, right
  purp: ['#8F89D0', '#5F58B0', '#4E479D'],
  tealF: ['#6FB3AE', '#2E928E', '#237F7C'],
  amberF: ['#F0C46A', '#E0A12E', '#C98A1E'],
  water: ['#D5ECEA', '#9FCFCB', '#6FB3AE'],
  plate: ['#EFEEF4', '#DDDBEA', '#CFCCE0'],
};

// ---------------------------------------------------------------- isometric
function Iso(S) {
  const iso = (x, y, z = 0) => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];
  const pts = a => a.map(p => iso(...p).map(v => v.toFixed(1)).join(',')).join(' ');
  function box(parent, x, y, w, d, h, cols, { windows = false, z0 = 0 } = {}) {
    const g = svg('g', {}, parent);
    svg('polygon', { points: pts([[x, y + d, z0], [x + w, y + d, z0], [x + w, y + d, z0 + h], [x, y + d, z0 + h]]), fill: cols[1] }, g);
    svg('polygon', { points: pts([[x + w, y, z0], [x + w, y + d, z0], [x + w, y + d, z0 + h], [x + w, y, z0 + h]]), fill: cols[2] }, g);
    svg('polygon', { points: pts([[x, y, z0 + h], [x + w, y, z0 + h], [x + w, y + d, z0 + h], [x, y + d, z0 + h]]), fill: cols[0] }, g);
    if (windows) {
      const wg = svg('g', { stroke: '#FFFFFF', 'stroke-width': Math.max(1.5, S / 16), opacity: 0.7 }, g);
      const step = windows === true ? 0.4 : windows;
      for (let z = z0 + step; z < z0 + h - step / 2; z += step) {
        const a = iso(x + 0.15 * w, y + d, z), c = iso(x + 0.85 * w, y + d, z);
        svg('line', { x1: a[0], y1: a[1], x2: c[0], y2: c[1] }, wg);
        const e = iso(x + w, y + 0.15 * d, z), f = iso(x + w, y + 0.85 * d, z);
        svg('line', { x1: e[0], y1: e[1], x2: f[0], y2: f[1] }, wg);
      }
    }
    return grow(g, iso(x + w, y + d, z0), x + w / 2 + y + d / 2);
  }
  function plate(parent, x, y, w, d, th, cols = C.plate) {
    const g = svg('g', {}, parent);
    svg('polygon', { points: pts([[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, -th], [x, y + d, -th]]), fill: cols[1] }, g);
    svg('polygon', { points: pts([[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, -th], [x + w, y, -th]]), fill: cols[2] }, g);
    svg('polygon', { points: pts([[x, y, 0], [x + w, y, 0], [x + w, y + d, 0], [x, y + d, 0]]), fill: cols[0] }, g);
    return g;
  }
  function cylinder(parent, x, y, r, h, cols, z0 = 0) {
    const rx = 1.2247 * r * S, ry = 0.7071 * r * S;
    const [cx, cb] = iso(x, y, z0), ct = cb - h * S;
    const g = svg('g', {}, parent);
    svg('path', { d: `M${cx - rx} ${ct} L${cx - rx} ${cb} A${rx} ${ry} 0 0 0 ${cx + rx} ${cb} L${cx + rx} ${ct} Z`, fill: cols[1] }, g);
    svg('path', { d: `M${cx} ${ct + ry} L${cx} ${cb + ry} A${rx} ${ry} 0 0 0 ${cx + rx} ${cb} L${cx + rx} ${ct} Z`, fill: cols[2] }, g);
    svg('ellipse', { cx, cy: ct, rx, ry, fill: cols[0] }, g);
    return grow(g, [cx, cb + ry], x + y);
  }
  function line(parent, a, b, o) {
    const p = iso(...a), q = iso(...b);
    return svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], ...o }, parent);
  }
  function tree(parent, x, y, s = 1) {
    const [px, py] = iso(x, y);
    const g = svg('g', {}, parent), t = svg('g', { transform: `translate(${px} ${py}) scale(${s * S / 40})` }, g);
    svg('ellipse', { cx: 3, cy: 2, rx: 10, ry: 5, fill: C.plate[1] }, t);
    svg('circle', { cx: 0, cy: -9, r: 10, fill: '#9FCFCB' }, t);
    svg('circle', { cx: 3, cy: -5, r: 5, fill: '#6FB3AE', opacity: 0.5 }, t);
    return grow(g, [px, py], x + y);
  }
  return { S, iso, pts, box, plate, cylinder, line, tree };
}

// growable: an outer <g> whose transform the renderer owns
function grow(el, [bx, by], depth = 0) { return { el, bx, by, depth }; }
function setGrow(o, k) {
  o.el.setAttribute('transform', `translate(${o.bx} ${o.by}) scale(1 ${Math.max(0.001, k)}) translate(${-o.bx} ${-o.by})`);
  o.el.setAttribute('opacity', E.clamp(k * 3));
}
// pop: scale about a point (badges, nodes)
function pop(el, k, x, y, base = '') {
  el.setAttribute('transform', `${base} translate(${x} ${y}) scale(${Math.max(0.001, k)}) translate(${-x} ${-y})`);
  el.setAttribute('opacity', E.clamp(k * 2));
}

// ---------------------------------------------------------------- curves
function cubicAt(p, k) {
  const m = 1 - k;
  return [0, 1].map(i => m * m * m * p[0][i] + 3 * m * m * k * p[1][i] + 3 * m * k * k * p[2][i] + k * k * k * p[3][i]);
}
function cubicPartial(p, k, n = 48) {
  if (k <= 0) return '';
  const out = [];
  for (let i = 0; i <= n; i++) out.push(cubicAt(p, k * i / n).map(v => v.toFixed(1)).join(' '));
  return 'M' + out.join(' L');
}
// polyline through points, drawn to fraction k of its length
function polyPartial(P, k) {
  if (k <= 0 || P.length < 2) return '';
  const seg = []; let L = 0;
  for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); seg.push(l); L += l; }
  let left = L * k; const out = [P[0]];
  for (let i = 1; i < P.length; i++) {
    if (left >= seg[i - 1]) { out.push(P[i]); left -= seg[i - 1]; continue; }
    const f = left / seg[i - 1];
    out.push([E.lerp(P[i - 1][0], P[i][0], f), E.lerp(P[i - 1][1], P[i][1], f)]);
    break;
  }
  return 'M' + out.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L');
}
function lerpColor(a, b, k) {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) => Math.round(E.lerp(v, pb[i], k)).toString(16).padStart(2, '0')).join('');
}

// ---------------------------------------------------------------- building blocks
function text(parent, x, y, str, cls, o = {}) {
  const t = svg('text', { x, y, class: cls, ...o }, parent);
  t.textContent = str;
  return t;
}
function card(parent, w, h, o = {}) {
  return svg('rect', { width: w, height: h, rx: 20, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2, filter: 'url(#shadow)', ...o }, parent);
}
function chip(parent, x, y, str, { w, fill = C.surface, color = C.purple, size = 30 } = {}) {
  const g = svg('g', { transform: `translate(${x} ${y})` }, parent);
  const width = w || str.length * size * 0.56 + 44;
  svg('rect', { x: -width / 2, y: -size * 0.95, width, height: size * 1.9, rx: size * 0.95, fill }, g);
  text(g, 0, size * 0.36, str, '', { style: `font-size:${size}px;font-weight:600;fill:${color};text-anchor:middle` });
  return g;
}
const ICON = {
  check(parent, col = C.teal, r = 24) {
    const g = svg('g', {}, parent);
    svg('circle', { r, fill: col }, g);
    svg('path', { d: `M${-r * 0.42} 0 L${-r * 0.1} ${r * 0.32} L${r * 0.45} ${-r * 0.3}`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': r * 0.22, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
    return g;
  },
  cross(parent, col = C.amber, r = 24) {
    const g = svg('g', {}, parent);
    svg('circle', { r, fill: col }, g);
    const a = r * 0.34;
    svg('path', { d: `M${-a} ${-a} L${a} ${a} M${a} ${-a} L${-a} ${a}`, stroke: C.ink, 'stroke-width': r * 0.2, 'stroke-linecap': 'round' }, g);
    return g;
  },
  question(parent, r = 30) {
    const g = svg('g', {}, parent);
    svg('circle', { r, fill: C.amber }, g);
    text(g, 0, r * 0.47, '?', '', { style: `font-size:${r * 1.33}px;font-weight:800;fill:${C.ink};text-anchor:middle` });
    return g;
  },
  lock(parent, col = C.muted) {
    const g = svg('g', {}, parent);
    svg('rect', { x: -12, y: -4, width: 24, height: 20, rx: 4, fill: col }, g);
    svg('path', { d: 'M-7 -4 V-9 A7 7 0 0 1 7 -9 V-4', fill: 'none', stroke: col, 'stroke-width': 4 }, g);
    return g;
  },
  sun(parent, r = 16) {
    const g = svg('g', {}, parent);
    svg('circle', { r, fill: C.amber }, g);
    const rays = [];
    for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; rays.push(`M${Math.cos(a) * r * 1.5} ${Math.sin(a) * r * 1.5} L${Math.cos(a) * r * 1.9} ${Math.sin(a) * r * 1.9}`); }
    svg('path', { d: rays.join(' '), stroke: C.amber, 'stroke-width': r * 0.25, 'stroke-linecap': 'round' }, g);
    return g;
  },
  person(parent, col = C.purple, s = 1) {
    const g = svg('g', { transform: `scale(${s})` }, parent);
    svg('circle', { cx: 0, cy: -30, r: 12, fill: col }, g);
    svg('path', { d: 'M-18 6 C-18 -10 -10 -16 0 -16 C10 -16 18 -10 18 6 Z', fill: col }, g);
    return g;
  },
};

// ---------------------------------------------------------------- packets along a path
function packets(parent, n, col, { w = 24, h = 18 } = {}) {
  return Array.from({ length: n }, () => svg('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 6, fill: col, stroke: '#FFFFFF', 'stroke-width': 3 }, parent));
}
// move packets along at(k) -> [x, y]; each starts `gap` s after the last and takes `dur` s
function flowPackets(ps, t, t0, at, { gap = 0.3, dur = 1, rotate = true } = {}) {
  ps.forEach((r, i) => {
    const k = E.p(t, t0 + i * gap, dur, E.inOut);
    const [x, y] = at(k);
    let ang = 0;
    if (rotate) { const [x2, y2] = at(Math.min(1, k + 0.01)); ang = Math.atan2(y2 - y, x2 - x) * 180 / Math.PI; }
    attr(r, { transform: `translate(${x} ${y}) rotate(${ang})`, opacity: k > 0 && k < 1 ? E.clamp(Math.min(k, 1 - k) * 8) : 0 });
  });
}
