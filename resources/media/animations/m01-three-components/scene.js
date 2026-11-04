// M01 · Three components — Video 1.3.
// The point: a replica without a connection doesn't know what's happening; with one, it stays in sync.
// Clips: 1 the three parts, 2 the physical building (people, lights, the fan), 3 the virtual replica
// (geometry, systems, simulation, but blind), 4 the information mechanism (it syncs, and acts).

const S = 56;
const iso = (x, y, z = 0) => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];
const P = a => a.map(p => iso(...p).map(v => v.toFixed(1)).join(',')).join(' ');
const C = { top: '#F1F0F7', left: '#D9D7E8', right: '#C4C1DA', ahuTop: '#8B8A9C', ahuL: '#6E6D80', ahuR: '#5D5C72',
  purple: '#4E479D', teal: '#237F7C', amber: '#E0A12E', ink: '#1C1B33', muted: '#5D5C72', wire: '#F5F4FA',
  lit: '#F6D58E', dark: '#B9B7C9', unknown: '#E4E3EE' };
const B = { w: 4, d: 3, h: 3 }, AHU = { x: 1.1, y: 0.7, w: 1.8, d: 1.3, h: 0.6 };
const centre = iso(B.w / 2, B.d / 2, B.h / 2);
const faces = (b, z0, h) => {
  const { x = 0, y = 0, w, d } = b, z1 = z0 + h;
  return {
    left: [[x, y + d, z0], [x + w, y + d, z0], [x + w, y + d, z1], [x, y + d, z1]],
    right: [[x + w, y, z0], [x + w, y + d, z0], [x + w, y + d, z1], [x + w, y, z1]],
    top: [[x, y, z1], [x + w, y, z1], [x + w, y + d, z1], [x, y + d, z1]],
  };
};

// windows: 3 floors × (4 on the long face + 3 on the short face)
const WIN = [];
for (let f = 0; f < 3; f++) {
  for (let i = 0; i < 4; i++) WIN.push({ q: [[0.3 + i, B.d, 0.35 + f], [0.8 + i, B.d, 0.35 + f], [0.8 + i, B.d, 0.8 + f], [0.3 + i, B.d, 0.8 + f]] });
  for (let i = 0; i < 3; i++) WIN.push({ q: [[B.w, 0.25 + i, 0.35 + f], [B.w, 0.75 + i, 0.35 + f], [B.w, 0.75 + i, 0.8 + f], [B.w, 0.25 + i, 0.8 + f]] });
}
// which rooms are in use: a deterministic pattern that changes every ~0.7 s
const used = (i, t) => ((Math.floor(t * 1.4 + i * 0.37) * 7 + i * 13) % 5) < 2;

function building(parent, cx, cy, wire) {
  const g = svg('g', { transform: `translate(${cx - centre[0]} ${cy - centre[1]})` }, parent);
  const st = f => wire ? { fill: C.wire, stroke: C.purple, 'stroke-width': 3, 'stroke-linejoin': 'round', pathLength: 1, 'stroke-dasharray': '1 1' } : { fill: f };
  const f = faces(B, 0, B.h), a = faces(AHU, B.h, AHU.h);
  const o = { g, cx, cy };
  o.faces = [svg('polygon', { points: P(f.left), ...st(C.left) }, g), svg('polygon', { points: P(f.right), ...st(C.right) }, g)];
  o.heat = svg('polygon', { points: P(f.right), fill: 'url(#heatGrad)', opacity: 0 }, g);
  o.wins = WIN.map(w => svg('polygon', { points: P(w.q), fill: wire ? C.unknown : C.dark }, g));
  o.ducts = svg('g', { fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  o.faces.push(svg('polygon', { points: P(f.top), ...st(C.top) }, g));
  o.faces.push(...['left', 'right', 'top'].map((k, j) => svg('polygon', { points: P(a[k]), ...st([C.ahuL, C.ahuR, C.ahuTop][j]) }, g)));
  const fc = iso(AHU.x + AHU.w / 2, AHU.y + AHU.d / 2, B.h + AHU.h);
  o.fan = svg('g', { transform: `translate(${fc[0]} ${fc[1]}) scale(1 0.5)` }, g);
  svg('circle', { r: 32, fill: wire ? 'none' : '#4A495C', stroke: wire ? C.purple : 'none', 'stroke-width': 3 }, o.fan);
  o.blades = svg('g', { stroke: wire ? C.purple : '#DDDBEA', 'stroke-width': 6, 'stroke-linecap': 'round' }, o.fan);
  for (let k = 0; k < 3; k++) { const t = k * 2.094; svg('line', { x1: 0, y1: 0, x2: 25 * Math.cos(t), y2: 25 * Math.sin(t) }, o.blades); }
  o.q = svg('text', { x: centre[0], y: centre[1] + 20, class: 'ttl', 'text-anchor': 'middle', style: `fill:${C.purple}`, opacity: 0 }, g);
  o.q.textContent = '?';
  return o;
}

const phys = building($('phys'), 360, 365, false);
const virt = building($('virt'), 1380, 365, true);
for (const [a, b] of [[[2, B.d, B.h], [2, B.d, 0.2]], [[0.2, B.d, 2.2], [3.8, B.d, 2.2]], [[0.2, B.d, 1.2], [3.8, B.d, 1.2]]]) {
  const p = iso(...a), q = iso(...b);
  svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], pathLength: 1, 'stroke-dasharray': '1 1' }, virt.ducts);
}
virt.q.setAttribute('style', `fill:${C.purple};font-size:120px`);

// people walking past the real building
const people = svg('g', {}, phys.g);
const walkers = [0, 1, 2].map(i => {
  const g = svg('g', {}, people);
  svg('circle', { cx: 0, cy: -36, r: 10, fill: C.ink }, g);
  svg('rect', { x: -11, y: -24, width: 22, height: 30, rx: 10, fill: [C.purple, C.teal, C.muted][i] }, g);
  return g;
});

// replica layers
const pills = [['geometry', 1220], ['systems', 1380], ['simulation', 1550]].map(([txt, x]) => {
  const g = svg('g', {}, $('pills'));
  const w = txt.length * 15 + 40;
  svg('rect', { x: x - w / 2, y: 114, width: w, height: 48, rx: 24, fill: '#F5F4FA' }, g);
  svg('text', { x, y: 147, class: 'pillT' }, g).textContent = txt;
  return g;
});

// centre titles over their parts
[['t1', 360], ['t3', 880], ['t2', 1380]].forEach(([id, x]) => {
  const bb = $(id).getBBox();
  $(id).dataset.base = `translate(${x - bb.x - bb.width / 2} 0)`;
});

const inLen = $('inPath').getTotalLength(), outLen = $('outPath').getTotalLength();
const dataPk = [...Array(4)].map(() => svg('circle', { r: 9, fill: C.teal }, $('packets')));
const cmdPk = [...Array(2)].map(() => svg('rect', { x: -9, y: -9, width: 18, height: 18, rx: 4, fill: C.purple }, $('packets')));
const stroke = (el, k, len) => attr(el, { 'stroke-dasharray': `${len} ${len}`, 'stroke-dashoffset': len * (1 - k) });

const clips = [
  { name: 'Three parts', end: 2.2 },
  { name: 'Physical entity', end: 5.0 },
  { name: 'Virtual replica', end: 9.0 },
  { name: 'Information mechanism', end: 13.0 },
];
const SYNC = 9.6; // the moment the replica starts following reality

function render(t) {
  // 1 · the three parts, named; the building is there, the replica isn't yet
  reveal($('t1'), E.p(t, 0.1, 0.5, E.out), 14, $('t1').dataset.base);
  reveal($('t2'), E.p(t, 0.5, 0.5, E.out), 14, $('t2').dataset.base);
  reveal($('t3'), E.p(t, 0.9, 0.5, E.out), 14, $('t3').dataset.base);
  reveal($('phys'), E.p(t, 0.2, 0.7, E.out), 20);
  $('slots').setAttribute('opacity', E.p(t, 0.5, 0.5) * (1 - E.p(t, 5.0, 0.4)));

  // 2 · reality is busy: rooms in use, people coming and going, the fan running
  const live = t >= 2.2;
  phys.wins.forEach((w, i) => w.setAttribute('fill', live && used(i, t) ? C.lit : C.dark));
  walkers.forEach((w, i) => {
    const k = ((t - 2.2) * 0.12 + i * 0.33) % 1;
    const [x, y] = iso(-0.6 + k * 5.6, B.d + 0.9 + i * 0.25, 0);
    w.setAttribute('transform', `translate(${x} ${y})`);
    w.setAttribute('opacity', live ? Math.sin(Math.max(0, k) * Math.PI) : 0);
  });
  const fanSpeed = t => (t < 2.2 ? 0 : 160) + 300 * E.p(t, 11.6, 0.4) * 0 - 110 * E.p(t, 11.8, 0.6);
  const ang = t * 160 * (t >= 2.2 ? 1 : 0) - Math.max(0, t - 11.8) * 110 * E.p(t, 11.8, 0.6);
  phys.blades.setAttribute('transform', `rotate(${ang % 360})`);

  // 3 · the replica: geometry, systems, simulation — but it can't see the building
  const wk = E.p(t, 5.0, 1.0, E.inOut);
  $('virt').setAttribute('opacity', wk > 0 ? 1 : 0);
  virt.faces.forEach(f => { f.setAttribute('stroke-dashoffset', 1 - wk); f.setAttribute('fill-opacity', wk); });
  virt.wins.forEach(w => w.setAttribute('opacity', wk));
  virt.fan.setAttribute('opacity', wk);
  reveal(pills[0], E.p(t, 5.3, 0.4, E.out), 10);
  [...virt.ducts.children].forEach((l, i) => l.setAttribute('stroke-dashoffset', 1 - E.p(t, 6.0 + i * 0.2, 0.6)));
  reveal(pills[1], E.p(t, 6.1, 0.4, E.out), 10);
  virt.heat.setAttribute('opacity', 0.8 * E.p(t, 6.9, 0.7) - 0.5 * E.p(t, SYNC, 0.6));
  reveal(pills[2], E.p(t, 7.0, 0.4, E.out), 10);
  const blind = E.p(t, 7.9, 0.4) * (1 - E.p(t, SYNC, 0.3));
  virt.q.setAttribute('opacity', blind);
  $('broken').setAttribute('opacity', blind);
  $('brokenT').setAttribute('opacity', blind);

  // 4 · connect them: the replica follows reality, then sends a decision back
  const ik = E.p(t, 9.1, 0.6);
  stroke($('inPath'), ik, inLen);
  $('inPath').setAttribute('marker-end', ik > 0.95 ? 'url(#headT)' : '');
  $('flowIn').setAttribute('opacity', ik > 0 ? 1 : 0);
  $('flowIn').lastElementChild.setAttribute('opacity', E.p(t, 9.4, 0.4));
  dataPk.forEach((c, i) => {
    const k = ((t - 9.4) * 0.5 + i / dataPk.length) % 1, pt = $('inPath').getPointAtLength(Math.max(0, k) * inLen);
    attr(c, { cx: pt.x, cy: pt.y, opacity: t > 9.4 ? Math.sin(k * Math.PI) : 0 });
  });
  virt.wins.forEach((w, i) => w.setAttribute('fill', t >= SYNC + (i % 7) * 0.05 ? (used(i, t) ? C.lit : '#D8D6E6') : C.unknown));
  const vAng = t >= SYNC ? ang : 0;
  virt.blades.setAttribute('transform', `rotate(${vAng % 360})`);

  const ok = E.p(t, 11.0, 0.6);
  stroke($('outPath'), ok, outLen);
  $('outPath').setAttribute('marker-end', ok > 0.95 ? 'url(#headP)' : '');
  $('flowOut').setAttribute('opacity', ok > 0 ? 1 : 0);
  $('flowOut').lastElementChild.setAttribute('opacity', E.p(t, 11.3, 0.4));
  cmdPk.forEach((c, i) => {
    const k = ((t - 11.3) * 0.5 + i / cmdPk.length) % 1, pt = $('outPath').getPointAtLength(Math.max(0, k) * outLen);
    c.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
    c.setAttribute('opacity', t > 11.3 ? Math.sin(k * Math.PI) : 0);
  });
  reveal($('sync'), E.p(t, 12.1, 0.5, E.out), 12);
}

Stage.scene({ clips, render });
