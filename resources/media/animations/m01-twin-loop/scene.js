// M01 · The loop in Alex's building — Video 1.3, "The loop in action".
// The twin knows which labs AHU-2 serves, sees they're empty, tests the cut on itself first,
// then sends the schedule back. Clips: 1 measure, 2 Alex asks, 3 test it on the twin, 4 act, and the loop closes.

const S = 56;
const iso = (x, y, z = 0) => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];
const P = a => a.map(p => iso(...p).map(v => v.toFixed(1)).join(',')).join(' ');
const C = { top: '#F1F0F7', left: '#D9D7E8', right: '#C4C1DA', ahuTop: '#8B8A9C', ahuL: '#6E6D80', ahuR: '#5D5C72',
  purple: '#4E479D', teal: '#237F7C', amber: '#E0A12E' };
const B = { x: 0, y: 0, w: 4, d: 3, h: 3 }, AHU = { x: 1.1, y: 0.7, w: 1.8, d: 1.3, h: 0.6 };
const centre = iso(B.w / 2, B.d / 2, B.h / 2);
const BX = 300, BY = 370;
const faces = (b, z0, h) => {
  const { x, y, w, d } = b, z1 = z0 + h;
  return {
    left: [[x, y + d, z0], [x + w, y + d, z0], [x + w, y + d, z1], [x, y + d, z1]],
    right: [[x + w, y, z0], [x + w, y + d, z0], [x + w, y + d, z1], [x + w, y, z1]],
    top: [[x, y, z1], [x + w, y, z1], [x + w, y + d, z1], [x, y + d, z1]],
  };
};

// ---------------------------------------------------------------- building
const g = svg('g', { transform: `translate(${BX - centre[0]} ${BY - centre[1]})` }, $('phys'));
const f = faces(B, 0, B.h), a = faces(AHU, B.h, AHU.h);
svg('polygon', { points: P(f.left), fill: C.left }, g);
svg('polygon', { points: P(f.right), fill: C.right }, g);
const wins = svg('g', {}, g);
for (let z = 0.6; z < B.h - 0.3; z += 0.75) {
  for (let x = 0.35; x < B.w - 0.3; x += 0.9) {
    const p = iso(x, B.d, z), q = iso(x + 0.5, B.d, z);
    svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, wins);
  }
  for (let y = 0.3; y < B.d - 0.3; y += 0.9) {
    const p = iso(B.w, y, z), q = iso(B.w, y + 0.5, z);
    svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, wins);
  }
}
svg('polygon', { points: P(f.top), fill: C.top }, g);
svg('polygon', { points: P(a.left), fill: C.ahuL }, g);
svg('polygon', { points: P(a.right), fill: C.ahuR }, g);
svg('polygon', { points: P(a.top), fill: C.ahuTop }, g);
const fc = iso(AHU.x + AHU.w / 2, AHU.y + AHU.d / 2, B.h + AHU.h);
const fan = svg('g', { transform: `translate(${fc[0]} ${fc[1]}) scale(1 0.5)` }, g);
svg('circle', { r: 34, fill: '#4A495C' }, fan);
const blades = svg('g', { stroke: '#DDDBEA', 'stroke-width': 7, 'stroke-linecap': 'round' }, fan);
for (let i = 0; i < 3; i++) { const t = i * 2 * Math.PI / 3; svg('line', { x1: 0, y1: 0, x2: 27 * Math.cos(t), y2: 27 * Math.sin(t) }, blades); }
const sensors = [[0.8, B.d, 2.6], [3.2, B.d, 1.8], [1.6, B.d, 0.9], [B.w, 1.0, 2.2], [B.w, 2.2, 1.0]].map(p => {
  const [x, y] = iso(...p), s = svg('g', { transform: `translate(${x} ${y})` }, g);
  const ring = svg('circle', { r: 10, fill: 'none', stroke: C.teal, 'stroke-width': 3 }, s);
  svg('circle', { r: 9, fill: C.teal, stroke: '#FFFFFF', 'stroke-width': 3 }, s);
  return { s, ring, x, y };
});
const roof = iso(B.w / 2, B.d / 2, B.h + AHU.h + 1.4);
const SCHED_END = [BX - centre[0] + roof[0], BY - centre[1] + roof[1]];

// ---------------------------------------------------------------- the twin's schematic
const sch = $('schema');
const AX = 36, AY = 150, BUSY = 218;
const trunk = svg('path', { d: `M${AX + 150} ${BUSY} H760`, stroke: C.teal, 'stroke-width': 6, fill: 'none', 'stroke-linecap': 'round' }, sch);
const ahu = svg('g', { transform: `translate(${AX} ${AY})` }, sch);
svg('rect', { width: 150, height: 136, rx: 16, fill: '#5D5C72' }, ahu);
const ahuFan = svg('g', { transform: 'translate(75 54)' }, ahu);
svg('circle', { r: 28, fill: '#4A495C' }, ahuFan);
const ahuBlades = svg('g', { stroke: '#DDDBEA', 'stroke-width': 6, 'stroke-linecap': 'round' }, ahuFan);
for (let i = 0; i < 3; i++) { const a = i * 2 * Math.PI / 3; svg('line', { x1: 0, y1: 0, x2: 22 * Math.cos(a), y2: 22 * Math.sin(a) }, ahuBlades); }
svg('text', { x: 75, y: 118, class: 'ahu' }, ahu).textContent = 'AHU-2';

const FUME = [1, 4];
const labs = [...Array(6)].map((_, i) => {
  const col = i % 3, row = Math.floor(i / 3);
  const x = 236 + col * 180, y = row ? BUSY + 22 : 104, w = 160, h = 92;
  const sx = x + w / 2, sy0 = BUSY, sy1 = row ? y : y + h;
  const stub = svg('path', { d: `M${sx} ${sy0} V${sy1}`, stroke: C.teal, 'stroke-width': 6, fill: 'none' }, sch);
  const g = svg('g', { transform: `translate(${x} ${y})` }, sch);
  const r = svg('rect', { width: w, height: h, rx: 12, fill: '#F5F4FA', stroke: '#DDDBEA', 'stroke-width': 2 }, g);
  svg('text', { x: 14, y: 32, class: 'lab' }, g).textContent = `Lab ${i + 1}`;
  if (FUME.includes(i)) {
    const fh = svg('g', { transform: `translate(${w - 44} 10)` }, g);
    svg('rect', { width: 30, height: 30, rx: 4, fill: '#FFFFFF', stroke: C.teal, 'stroke-width': 3 }, fh);
    svg('line', { x1: 4, y1: 14, x2: 26, y2: 14, stroke: C.teal, 'stroke-width': 3 }, fh);
  }
  const people = [0, 1, 2].slice(0, 2 + (i % 2)).map(j => svg('circle', { cx: 24 + j * 26, cy: 68, r: 9, fill: C.purple }, g));
  const fanG = svg('g', { transform: `translate(${w - 28} ${h - 28})` }, g);
  svg('circle', { r: 17, fill: '#FFFFFF', stroke: '#DDDBEA', 'stroke-width': 2 }, fanG);
  const fb = svg('g', { stroke: C.teal, 'stroke-width': 4, 'stroke-linecap': 'round' }, fanG);
  for (let j = 0; j < 3; j++) { const a = j * 2 * Math.PI / 3; svg('line', { x1: 0, y1: 0, x2: 12 * Math.cos(a), y2: 12 * Math.sin(a) }, fb); }
  const ok = svg('g', { transform: `translate(${w - 70} ${h - 28})` }, g);
  if (FUME.includes(i)) {
    svg('circle', { r: 15, fill: C.teal }, ok);
    svg('path', { d: 'M-7 0 L-2 6 L8 -6', stroke: '#FFFFFF', 'stroke-width': 3.5, fill: 'none', 'stroke-linecap': 'round' }, ok);
  }
  return { g, r, stub, people, ok, fb, fume: FUME.includes(i), dir: row ? 1 : -1 };
});

// ---------------------------------------------------------------- flows
const inLen = $('inPath').getTotalLength(), outLen = $('outPath').getTotalLength(), loopLen = $('loopBack').getTotalLength();
const pk = [...Array(4)].map(() => svg('circle', { r: 9, fill: C.teal }, $('packets')));
const stroke = (el, k, len) => attr(el, { 'stroke-dasharray': `${len} ${len}`, 'stroke-dashoffset': len * (1 - k) });
const steps = [['s1', C.teal], ['s2', C.amber], ['s3', C.purple]];
function step(i, k) {
  const [id, col] = steps[i], g = $(id);
  g.setAttribute('opacity', 0.25 + 0.75 * E.clamp(k * 3));
  const r = g.firstElementChild, tx = g.lastElementChild;
  r.setAttribute('fill', k > 0.5 ? col : '#F5F4FA');
  tx.style.fill = k > 0.5 ? (i === 1 ? '#1C1B33' : '#FFFFFF') : '#5D5C72';
}

const clips = [
  { name: 'Measure', end: 4.8 },
  { name: 'Alex asks', end: 6.8 },
  { name: 'Test it on the twin', end: 10.8 },
  { name: 'Act, and the loop closes', end: 14.6 },
];

function render(t) {
  // 1 · measure: live data in, the twin knows what serves what, and sees the labs are empty
  reveal($('phys'), E.p(t, 0, 0.7, E.out), 24);
  reveal($('panel'), E.p(t, 0.2, 0.7, E.out), 24, 'translate(900 30)');
  $('steps').setAttribute('opacity', E.p(t, 0.4, 0.6));
  sensors.forEach((d, i) => {
    const k = E.p(t, 0.8 + i * 0.08, 0.35, E.back);
    d.s.setAttribute('transform', `translate(${d.x} ${d.y}) scale(${Math.max(0.001, k)})`);
    const r = ((((t - 1.0 - i * 0.23) % 1.4) + 1.4) % 1.4) / 1.4;
    attr(d.ring, { r: 10 + 18 * r, opacity: t > 1.0 ? (1 - r) * 0.8 : 0 });
  });
  const ik = E.p(t, 1.2, 0.6);
  stroke($('inPath'), ik, inLen);
  $('inPath').setAttribute('marker-end', ik > 0.95 ? 'url(#headT)' : '');
  $('flowIn').setAttribute('opacity', ik > 0 ? 1 : 0);
  $('flowIn').lastElementChild.setAttribute('opacity', E.p(t, 1.5, 0.4));
  pk.forEach((c, i) => {
    const k = (((t - 1.6) * 0.5 + i / pk.length) % 1 + 1) % 1, pt = $('inPath').getPointAtLength(k * inLen);
    attr(c, { cx: pt.x, cy: pt.y, opacity: t > 1.6 ? Math.sin(k * Math.PI) : 0 });
  });
  step(0, E.p(t, 1.4, 0.4));
  reveal(ahu, E.p(t, 1.7, 0.4, E.out), 10, `translate(${AX} ${AY})`);
  const tk = E.p(t, 2.0, 0.6);
  stroke(trunk, tk, 580);
  const empty = E.p(t, 3.8, 0.6);
  reveal($('dateChip'), E.p(t, 3.6, 0.5, E.out), 8, 'translate(600 22)');

  // 3 · test it on the twin first: cut the empty labs, keep the fume cupboards at a safe minimum
  const wf = E.p(t, 7.0, 0.5) * (1 - E.p(t, 12.6, 0.6));
  $('whatIf').setAttribute('opacity', wf);
  step(1, E.p(t, 7.0, 0.4));
  const cut = E.p(t, 7.6, 1.6);
  labs.forEach((l, i) => {
    const k = E.p(t, 2.2 + i * 0.12, 0.4, E.out);
    reveal(l.g, k, 10, l.g.getAttribute('transform').replace(/ translate\(0 [^)]*\)/, ''));
    l.stub.setAttribute('opacity', k);
    l.people.forEach(p => p.setAttribute('opacity', (k > 0.5 ? 1 : 0) * (1 - empty)));
    const flow = 1 - cut * (l.fume ? 0.45 : 0.85);
    const off = -t * 60 * flow * l.dir;
    attr(l.stub, { 'stroke-width': 3 + 5 * flow, 'stroke-dasharray': '10 8', 'stroke-dashoffset': off });
    l.fb.setAttribute('transform', `rotate(${(t * 300 - Math.max(0, t - 8.4) * 300 * (l.fume ? 0.45 : 0.85)) % 360})`);
    l.fb.setAttribute('stroke', flow < 0.4 ? '#B9B7C9' : C.teal);
    l.r.setAttribute('fill', l.fume ? '#F5F4FA' : (cut > 0.5 ? '#ECEBF2' : '#F5F4FA'));
    l.ok.setAttribute('opacity', l.fume ? E.p(t, 9.2, 0.4) : 0);
  });
  if (tk >= 1) attr(trunk, { 'stroke-dasharray': '10 8', 'stroke-dashoffset': t * 60 * (1 - 0.65 * cut), 'stroke-width': 4 + 4 * (1 - 0.65 * cut) });
  ahuBlades.setAttribute('transform', `rotate(${(t * 220 - Math.max(0, t - 8.4) * 140) % 360})`);

  // 2 · Alex asks
  reveal($('ask'), E.p(t, 5.0, 0.6, E.out), 14, 'translate(36 356)');

  reveal($('results'), E.p(t, 7.6, 0.4, E.out), 10, 'translate(36 476)');
  $('energyBar').setAttribute('width', 260 * (1 - 0.4 * cut));
  $('energyBar').setAttribute('fill', cut >= 1 ? C.teal : C.amber);
  $('energyT').setAttribute('opacity', E.p(t, 9.2, 0.4));
  $('energyT').setAttribute('x', 110 + 260 * (1 - 0.4 * cut) + 16);
  $('safeT').setAttribute('opacity', E.p(t, 9.6, 0.4));

  // 4 · act: the schedule goes to the building automation, the real fan slows, and it keeps measuring
  step(2, E.p(t, 11.0, 0.4));
  const ok = E.p(t, 11.0, 0.6);
  stroke($('outPath'), ok, outLen);
  $('outPath').setAttribute('marker-end', ok > 0.95 ? 'url(#headP)' : '');
  $('flowOut').setAttribute('opacity', ok > 0 ? 1 : 0);
  const mk = E.p(t, 11.2, 1.4, E.inOut);
  let x, y;
  if (mk < 0.5) { const pt = $('outPath').getPointAtLength(E.clamp(mk * 2) * outLen); x = pt.x; y = pt.y; }
  else { const end = $('outPath').getPointAtLength(outLen), k = E.inOut((mk - 0.5) * 2); x = E.lerp(end.x, SCHED_END[0], k); y = E.lerp(end.y, SCHED_END[1], k); }
  $('sched').setAttribute('transform', `translate(${x} ${y}) scale(${E.p(t, 11.1, 0.3, E.back)})`);
  $('sched').setAttribute('opacity', t > 11.1 ? 1 : 0);
  const slow = E.p(t, 12.6, 1.0);
  const ang = t < 12.6 ? t * 220 : 12.6 * 220 + (t - 12.6) * 220 * (1 - 0.7 * slow);
  blades.setAttribute('transform', `rotate(${ang % 360})`);
  wins.setAttribute('opacity', 1 - 0.55 * slow);
  const lk = E.p(t, 13.2, 1.0);
  stroke($('loopBack'), lk, loopLen);
  $('loopBack').setAttribute('marker-end', lk > 0.95 ? 'url(#headI)' : '');
  $('loopBack').setAttribute('opacity', lk > 0 ? 1 : 0);
  // back to measuring: the first step lights again
  if (t > 14.0) step(0, 1);
}

Stage.scene({ clips, render });
