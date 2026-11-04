// M01 · Meet Alex — Video 1.2, "The Problem".
// Clips: 1 Alex and the campus, 2 the call, 3 BMS, 4 the 2008 PDF, 5 the contractor.
// The clock keeps running and the building keeps alarming while Alex hunts through three systems.

const C = {
  ink: '#1C1B33', muted: '#5D5C72', surface: '#F5F4FA', hair: '#DDDBEA',
  purple: '#4E479D', teal: '#237F7C', amber: '#E0A12E',
  // neutral building faces: top, left, right
  bTop: '#F1F0F7', bLeft: '#D9D7E8', bRight: '#C4C1DA',
  pTop: '#8F89D0', pLeft: '#5F58B0', pRight: '#4E479D',
  ground: '#F7F6FB', path: '#ECEBF4', tree: '#9FCFCB', treeDark: '#6FB3AE',
};

// ---------------------------------------------------------------- campus model
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const CELL = 3.3, COLS = 5, ROWS = 4, CHEM = 12;
const buildings = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  const w = 1.5 + rnd() * 1.1, d = 1.4 + rnd() * 1.0;
  buildings.push({
    x: c * CELL + (CELL - w) * rnd() * 0.6, y: r * CELL + (CELL - d) * rnd() * 0.6,
    w, d, h: 0.7 + rnd() * 1.6, i: buildings.length,
  });
}
Object.assign(buildings[CHEM], { w: 2.5, d: 2.1, h: 1.9 });
const WX = COLS * CELL, WY = ROWS * CELL;

const S = 34; // px per world unit
const iso = (x, y, z = 0) => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];
const pts = a => a.map(p => iso(...p).map(v => v.toFixed(1)).join(',')).join(' ');

const campus = $('campus');
const world = svg('g', {}, campus);
const ground = svg('polygon', {
  points: pts([[-1, -1], [WX + 0.4, -1], [WX + 0.4, WY + 0.4], [-1, WY + 0.4]]), fill: C.ground,
}, world);
const paths = svg('g', { stroke: C.path, 'stroke-width': 10, 'stroke-linecap': 'round' }, world);
for (let c = 1; c < COLS; c++) svg('line', { x1: iso(c * CELL - 0.15, -0.6)[0], y1: iso(c * CELL - 0.15, -0.6)[1], x2: iso(c * CELL - 0.15, WY)[0], y2: iso(c * CELL - 0.15, WY)[1] }, paths);
for (let r = 1; r < ROWS; r++) svg('line', { x1: iso(-0.6, r * CELL - 0.15)[0], y1: iso(-0.6, r * CELL - 0.15)[1], x2: iso(WX, r * CELL - 0.15)[0], y2: iso(WX, r * CELL - 0.15)[1] }, paths);

const trees = [];
const treeG = svg('g', {}, world);
for (let k = 0; k < 26; k++) {
  const x = rnd() * WX, y = rnd() * WY;
  if (buildings.some(b => x > b.x - 0.5 && x < b.x + b.w + 0.3 && y > b.y - 0.5 && y < b.y + b.d + 0.3)) continue;
  const [px, py] = iso(x, y);
  const g = svg('g', { transform: `translate(${px} ${py})` }, treeG);
  svg('ellipse', { cx: 4, cy: 2, rx: 12, ry: 6, fill: C.path }, g);
  svg('circle', { cx: 0, cy: -10, r: 12, fill: C.tree }, g);
  svg('circle', { cx: 4, cy: -6, r: 6, fill: C.treeDark, opacity: 0.5 }, g);
  trees.push({ g, k: trees.length });
}

const order = [...buildings].sort((a, b) => (a.x + a.y + a.w + a.d) - (b.x + b.y + b.w + b.d));
for (const b of order) {
  b.g = svg('g', {}, world);
  b.left = svg('polygon', {}, b.g);
  b.right = svg('polygon', {}, b.g);
  b.top = svg('polygon', {}, b.g);
  b.win = svg('g', { stroke: '#FFFFFF', 'stroke-width': 3, opacity: 0.7, 'vector-effect': 'non-scaling-stroke' }, b.g);
}
function drawBuilding(b, h, k /* 0 grey .. 1 purple */) {
  const { x, y, w, d } = b;
  const mix = (a, c) => lerpColor(a, c, k);
  attr(b.top, { points: pts([[x, y, h], [x + w, y, h], [x + w, y + d, h], [x, y + d, h]]), fill: mix(C.bTop, C.pTop) });
  attr(b.left, { points: pts([[x, y + d, 0], [x + w, y + d, 0], [x + w, y + d, h], [x, y + d, h]]), fill: mix(C.bLeft, C.pLeft) });
  attr(b.right, { points: pts([[x + w, y, 0], [x + w, y + d, 0], [x + w, y + d, h], [x + w, y, h]]), fill: mix(C.bRight, C.pRight) });
  b.win.replaceChildren();
  for (let z = 0.45; z < h - 0.2; z += 0.5) {
    const a = iso(x + 0.2, y + d, z), c = iso(x + w - 0.2, y + d, z);
    svg('line', { x1: a[0], y1: a[1], x2: c[0], y2: c[1], 'vector-effect': 'non-scaling-stroke' }, b.win);
    const e = iso(x + w, y + 0.2, z), f = iso(x + w, y + d - 0.2, z);
    svg('line', { x1: e[0], y1: e[1], x2: f[0], y2: f[1], 'vector-effect': 'non-scaling-stroke' }, b.win);
  }
}
function lerpColor(a, b, k) {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) => Math.round(E.lerp(v, pb[i], k)).toString(16).padStart(2, '0')).join('');
}

// overview and zoomed framing of the campus
const chem = buildings[CHEM];
const chemTop = () => iso(chem.x + chem.w / 2, chem.y + chem.d / 2, chem.h); // world px
const centre = iso(WX / 2, WY / 2, 0.6);
const VIEW0 = { cx: 1110, cy: 372, s: 1.0, fx: centre[0], fy: centre[1] };
const VIEW1 = { cx: 740, cy: 330, s: 2.1, fx: chemTop()[0], fy: chemTop()[1] + 40 };
let view = VIEW0;
function setView(k) {
  view = {
    cx: E.lerp(VIEW0.cx, VIEW1.cx, k), cy: E.lerp(VIEW0.cy, VIEW1.cy, k), s: E.lerp(VIEW0.s, VIEW1.s, k),
    fx: E.lerp(VIEW0.fx, VIEW1.fx, k), fy: E.lerp(VIEW0.fy, VIEW1.fy, k),
  };
  world.setAttribute('transform', `translate(${view.cx} ${view.cy}) scale(${view.s}) translate(${-view.fx} ${-view.fy})`);
}
const toScreen = ([x, y]) => [view.cx + (x - view.fx) * view.s, view.cy + (y - view.fy) * view.s];

// ---------------------------------------------------------------- story cards
const CARDS = [
  { el: $('cardBMS'), x: 1110, y: 6, h: 196, t: 7.3 },
  { el: $('cardPDF'), x: 1110, y: 230, h: 150, t: 9.1 },
  { el: $('cardCon'), x: 1110, y: 408, h: 150, t: 10.7 },
];
const sensors = $('sensors');
const readings = [['21.3°', C.teal], ['—', C.hair], ['19.4°', C.amber], ['—', C.hair]];
readings.forEach(([v, col], i) => {
  const g = svg('g', { transform: `translate(${i * 134} 0)` }, sensors);
  svg('rect', { width: 124, height: 46, rx: 10, fill: C.surface }, g);
  svg('circle', { cx: 18, cy: 23, r: 7, fill: col }, g);
  svg('text', { x: 34, y: 32, class: 'sensor' }, g).textContent = v;
});
const links = $('links'), badges = $('badges');
CARDS.forEach(c => {
  c.link = svg('path', {}, links);
  c.badge = svg('g', {}, badges);
  svg('circle', { r: 30, fill: C.amber }, c.badge);
  svg('text', { y: 14, class: 'badge' }, c.badge).textContent = '?';
});

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Meet Alex', end: 3.6 },
  { name: 'The call', end: 6.0 },
  { name: 'Building management system', end: 8.9 },
  { name: 'The 2008 PDF', end: 10.5 },
  { name: 'The contractor', end: 12.6 },
];

function render(t) {
  // 1 · Alex and the campus
  const av = E.p(t, 0.1, 0.7, E.back);
  $('avatar').setAttribute('transform', `translate(150 150) scale(${0.6 + 0.4 * av}) translate(-150 -150)`);
  $('avatar').setAttribute('opacity', E.p(t, 0.1, 0.3));
  const nameK = E.p(t, 0.5, 0.5, E.out);
  for (const el of document.querySelectorAll('#alex > text')) reveal(el, nameK, 16);
  const chipsOff = 1 - E.p(t, 3.8, 0.4);
  reveal($('chip1'), E.p(t, 0.8, 0.4, E.out) * chipsOff, 12);
  reveal($('chip2'), E.p(t, 1.0, 0.4, E.out) * chipsOff, 12, 'translate(0 64)');
  // the clock: each system Alex tries costs time
  reveal($('clock'), E.p(t, 4.1, 0.4, E.out), 12, 'translate(0 452)');
  const STOPS = [[0, 8 * 60 + 10], [7.4, 8 * 60 + 40], [9.2, 9 * 60 + 35], [10.8, 10 * 60 + 50]];
  let mins = STOPS[0][1];
  for (let i = 1; i < STOPS.length; i++) mins = E.lerp(mins, STOPS[i][1], E.p(t, STOPS[i][0], 0.7));
  mins = Math.round(mins / 5) * 5;
  $('clockT').textContent = `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;
  $('clockHand').setAttribute('transform', `rotate(${(mins % 60) * 6} 40 32)`);
  reveal($('noPic'), E.p(t, 11.6, 0.5, E.out), 12);

  ground.setAttribute('opacity', E.p(t, 0.6, 0.6));
  paths.setAttribute('opacity', E.p(t, 0.9, 0.6));
  order.forEach((b, j) => {
    const k = E.p(t, 0.9 + j * 0.06, 0.7, E.out);
    const chemK = b.i === CHEM ? E.p(t, 4.0, 0.6) : 0;
    b.g.setAttribute('opacity', E.clamp(k * 3));
    drawBuilding(b, Math.max(0.02, b.h * k), chemK);
  });
  trees.forEach(tr => tr.g.setAttribute('opacity', E.p(t, 2.0 + tr.k * 0.02, 0.4)));

  // 2 · the call
  const ph = E.p(t, 3.7, 0.35, E.back);
  const shake = t > 3.8 && t < 5.4 ? Math.sin(t * 38) * 9 * (1 - E.p(t, 4.6, 0.8)) : 0;
  $('phone').setAttribute('opacity', E.p(t, 3.7, 0.2));
  $('phoneBody').setAttribute('transform', `scale(${ph}) rotate(${shake})`);
  const ringK = t < 3.8 ? 0 : 0.35 + 0.65 * Math.abs(Math.sin((t - 3.8) * 5));
  $('rings').setAttribute('opacity', (t < 5.4 ? ringK : 1) * (1 - E.p(t, 6.0, 0.4)));

  // 3 · zoom in
  const z = E.p(t, 6.0, 1.4);
  setView(z);
  // while zooming, the chemistry building sits above its fading neighbours
  if (z > 0) world.appendChild(chem.g); else world.insertBefore(chem.g, order[order.indexOf(chem) + 1]?.g || null);
  for (const b of buildings) if (b.i !== CHEM) b.g.setAttribute('opacity', Math.min(+b.g.getAttribute('opacity'), 1 - 0.88 * z));
  treeG.setAttribute('opacity', 1 - z);
  ground.setAttribute('opacity', Math.min(+ground.getAttribute('opacity'), 1 - 0.5 * z));
  paths.setAttribute('opacity', Math.min(+paths.getAttribute('opacity'), 1 - z));

  const [ax, ay] = toScreen(chemTop());
  const [lx, ly] = toScreen(iso(chem.x + chem.w, chem.y + chem.d / 2, chem.h * 0.55));
  const pulse = (t0) => { const k = E.p(t, t0, 1.0, E.out); return { r: 30 + 90 * k, o: (1 - k) * (t > t0 ? 1 : 0) }; };
  const p1 = pulse(4.4), p2 = pulse(4.9);
  let pu = p1.o > 0 ? p1 : p2;
  // the alarm doesn't stop while Alex searches
  if (t > 7.4) { const k = (((t - 7.4) % 1.6) + 1.6) % 1.6 / 1.6; pu = { r: 24 + 60 * E.out(k), o: (1 - k) * 0.8 }; }
  attr($('alertPulse'), { r: pu.r, opacity: pu.o, cx: ax, cy: ay });
  const pill = E.p(t, 4.6, 0.45, E.back) * (1 - E.p(t, 6.0, 0.35));
  $('alertPill').setAttribute('transform', `translate(${ax} ${ay - 96}) scale(${pill})`);
  $('alertPill').setAttribute('opacity', E.clamp(pill * 2));

  // 4 · story cards
  CARDS.forEach(c => {
    const k = E.p(t, c.t, 0.6, E.out);
    reveal(c.el, k, 20, `translate(${c.x} ${c.y})`);
    const lk = E.p(t, c.t - 0.2, 0.6, E.inOut);
    const ex = E.lerp(lx, c.x - 40, lk), ey = E.lerp(ly, c.y + c.h / 2, lk);
    c.link.setAttribute('d', `M${lx} ${ly} C${lx + 120} ${ly}, ${ex - 140} ${ey}, ${ex} ${ey}`);
    c.link.setAttribute('opacity', lk > 0 ? 1 : 0);
    const bk = E.p(t, c.t + 0.5, 0.4, E.back);
    c.badge.setAttribute('transform', `translate(${c.x - 8} ${c.y + c.h / 2}) scale(${bk})`);
  });
}

Stage.scene({ clips, render });
