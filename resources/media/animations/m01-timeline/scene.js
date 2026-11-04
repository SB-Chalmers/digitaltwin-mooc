// M01 · Why now? — Video 1.5.
// Two paths that meet. Aerospace has the idea early: Apollo 13's ground simulators, Grieves (2002), the name (2010).
// AEC builds the pieces on its own: CAD's digital paper, BIM's information (then it sits there), sensors' live data
// in a silo. In the 2020s they come together into a twin.
// Clips: 1 the idea in aerospace, 2 AEC's own path, 3 it all connects.

const C = { ink: '#1C1B33', muted: '#5D5C72', hair: '#DDDBEA', surface: '#F5F4FA', purple: '#4E479D',
  teal: '#237F7C', amber: '#E0A12E', grey: '#B9B7C9' };
const lerpHex = (a, b, k) => {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) => Math.round(E.lerp(v, pb[i], k)).toString(16).padStart(2, '0')).join('');
};
const stroke = (el, k, len) => attr(el, { 'stroke-dasharray': `${len} ${len}`, 'stroke-dashoffset': len * (1 - k) });

// ---------------------------------------------------------------- the two lanes
const X = yr => 230 + (yr - 1965) / 55 * 1180;
const LY = [90, 200];
const lanes = $('lanes');
['AEROSPACE', 'AEC'].forEach((n, i) => {
  svg('text', { x: 0, y: LY[i] + 8, class: 'lane' }, lanes).textContent = n;
  svg('line', { x1: 190, y1: LY[i], x2: 1440, y2: LY[i], stroke: C.hair, 'stroke-width': 3 }, lanes);
});
const ERAS = [
  { yr: 1970, lane: 0, name: 'Apollo 13', t: 0.3, col: C.muted },
  { yr: 2002, lane: 0, name: 'Grieves', t: 4.6, col: C.muted },
  { yr: 2010, lane: 0, name: '“digital twin”', t: 6.8, col: C.purple },
  { yr: 1985, lane: 1, name: 'CAD', t: 9.6, col: C.ink },
  { yr: 2005, lane: 1, name: 'BIM', t: 11.4, col: C.teal },
  { yr: 2015, lane: 1, name: 'sensors', t: 14.6, col: C.teal },
];
ERAS.forEach((e, i) => {
  const x = X(e.yr), y = LY[e.lane];
  e.g = svg('g', {}, lanes);
  e.dot = svg('circle', { cx: x, cy: y, r: 9, fill: C.ink }, e.g);
  e.nm = svg('text', { x, y: y - 22, class: 'era' }, e.g); e.nm.textContent = e.name;
  svg('text', { x, y: y + 36, class: 'yr' }, e.g).textContent = e.yr;
  e.end = (ERAS[i + 1] && ERAS[i + 1].t) || 16.9;
});
const now = svg('g', {}, lanes);
svg('rect', { x: 1452, y: 40, width: 300, height: 190, rx: 26, fill: C.purple }, now);
svg('text', { x: 1602, y: 128, class: 'now' }, now).textContent = '2020s';
svg('text', { x: 1602, y: 172, class: 'nowSub' }, now).textContent = 'cloud · AI · standards';

// ---------------------------------------------------------------- aerospace: a mirror on the ground
const aero = $('aero');
const space = svg('rect', { x: 140, y: 280, width: 480, height: 320, rx: 24, fill: C.ink }, aero);
const stars = svg('g', { 'clip-path': 'url(#spaceClip)' }, aero);
[[190, 380], [250, 560], [300, 330], [520, 360], [560, 520], [470, 580], [210, 470], [590, 420]]
  .forEach(([x, y], i) => svg('circle', { cx: x, cy: y, r: 2 + (i % 3), fill: '#FFFFFF', opacity: 0.7 }, stars));
const ground = svg('rect', { x: 840, y: 280, width: 480, height: 320, rx: 24, fill: C.surface, stroke: C.hair, 'stroke-width': 2 }, aero);
const lblL = svg('text', { x: 170, y: 578, class: 'panelT', style: 'fill:#FFFFFF' }, aero);
const lblR = svg('text', { x: 870, y: 578, class: 'panelT' }, aero);

function capsule(parent, x, y, fill, line) {
  const g = svg('g', { transform: `translate(${x} ${y})` }, parent);
  svg('path', { d: 'M-56 30 L-20 -46 Q0 -54 20 -46 L56 30 Z', fill, stroke: line, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  svg('path', { d: 'M-62 30 H62 Q52 50 0 50 Q-52 50 -62 30 Z', fill: line, opacity: 0.85 }, g);
  svg('circle', { cx: 0, cy: -8, r: 10, fill: '#FFFFFF', stroke: line, 'stroke-width': 3 }, g);
  return g;
}
function gear(parent, x, y, fill, line) {
  const g = svg('g', { transform: `translate(${x} ${y})` }, parent);
  let d = '';
  for (let i = 0; i < 40; i++) {
    const a = i / 40 * 2 * Math.PI, r = (i % 4 < 2) ? 74 : 58;
    d += (i ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1);
  }
  svg('path', { d: d + 'Z', fill, stroke: line, 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
  svg('circle', { r: 22, fill: '#FFFFFF', stroke: line, 'stroke-width': 4 }, g);
  return g;
}
function person(parent, x, y) {
  const g = svg('g', { transform: `translate(${x} ${y}) scale(0.8)` }, parent);
  svg('path', { d: 'M-34 120 C-34 60 -16 42 0 42 C16 42 34 60 34 120 Z', fill: C.purple }, g);
  svg('circle', { cx: 0, cy: 14, r: 24, fill: '#C98B6B' }, g);
  svg('path', { d: 'M-25 12 C-26 -12 -10 -16 2 -16 C18 -16 28 -6 25 12 C20 0 10 -4 0 -4 C-10 -4 -20 2 -25 12 Z', fill: '#2B2540' }, g);
  return g;
}
const real = capsule(aero, 380, 470, '#F1F0F7', C.grey);
const warn = svg('circle', { cx: 380, cy: 466, r: 80, fill: 'none', stroke: C.amber, 'stroke-width': 6 }, aero);
const okBadge = svg('g', { transform: 'translate(450 400)' }, aero);
svg('circle', { r: 22, fill: C.teal }, okBadge);
svg('path', { d: 'M-10 0 L-3 8 L11 -8', stroke: '#FFFFFF', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }, okBadge);
const copy = capsule(aero, 1010, 480, '#FFFFFF', C.purple);
const crew = svg('g', {}, aero); person(crew, 1170, 450); person(crew, 1240, 450);
const radio = svg('path', { d: 'M1010 410 C880 220 520 230 400 390', fill: 'none', stroke: C.muted, 'stroke-width': 4,
  'stroke-dasharray': '3 12', 'stroke-linecap': 'round' }, aero);
const radioLen = radio.getTotalLength();
const fix = svg('g', {}, aero);
svg('rect', { x: -20, y: -20, width: 40, height: 40, rx: 6, fill: C.teal }, fix);
svg('circle', { r: 11, fill: '#FFFFFF' }, fix);
// Grieves: the same pairing, for a manufactured product
const gReal = gear(aero, 380, 470, C.grey, C.muted);
const gVirt = gear(aero, 1080, 470, '#FFFFFF', C.purple);
const linkTo = svg('path', { d: 'M520 430 H940', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }, aero);
const linkBack = svg('path', { d: 'M940 510 H520', stroke: C.purple, 'stroke-width': 5, 'stroke-linecap': 'round', fill: 'none' }, aero);
const nameTag = svg('g', {}, aero);
svg('rect', { x: -140, y: -32, width: 280, height: 64, rx: 32, fill: C.purple }, nameTag);
svg('text', { y: 11, class: 'tag' }, nameTag).textContent = 'digital twin';

// ---------------------------------------------------------------- AEC: the pieces, one era at a time
const aec = $('aec');
const S = 46;
const iso = (x, y, z = 0) => [(x - y) * 0.866 * S, (x + y) * 0.5 * S - z * S];
const P = a => a.map(p => iso(...p).map(v => v.toFixed(1)).join(',')).join(' ');
const B = { w: 4, d: 3, h: 3 };
const ctr = iso(B.w / 2, B.d / 2, B.h / 2);
const faces = h => ({
  left: [[0, B.d, 0], [B.w, B.d, 0], [B.w, B.d, h], [0, B.d, h]],
  right: [[B.w, 0, 0], [B.w, B.d, 0], [B.w, B.d, h], [B.w, 0, h]],
  top: [[0, 0, h], [B.w, 0, h], [B.w, B.d, h], [0, B.d, h]],
});
const PHYS = [380, 450], MODEL = [1080, 450];
// the model: a plan (CAD), then a block that knows what it is (BIM)
const model = svg('g', { transform: `translate(${MODEL[0] - ctr[0]} ${MODEL[1] - ctr[1]})` }, aec);
const plan = svg('path', { d: `M${P([[0, 0], [B.w, 0], [B.w, B.d], [0, B.d], [0, 0]]).split(' ').join(' L')} M${iso(1.6, 0)} L${iso(1.6, B.d)} M${iso(1.6, 1.5)} L${iso(B.w, 1.5)}`,
  fill: 'none', stroke: C.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, model);
const planLen = plan.getTotalLength();
const mFaces = ['left', 'right', 'top'].map(k => svg('polygon', { fill: { left: '#ECEBF5', right: '#DCDAEE', top: '#F7F6FB' }[k],
  stroke: C.purple, 'stroke-width': 3, 'stroke-linejoin': 'round' }, model));
const info = [['concrete', 0.9, B.d, 2.2], ['fire: EI 60', 2.7, B.d, 0.9], ['AHU-2', B.w, 1.5, 2.3]].map(([txt, x, y, z]) => {
  const [px, py] = iso(x, y, z), g = svg('g', {}, model), w = txt.length * 12 + 30;
  svg('rect', { x: px - w / 2, y: py - 20, width: w, height: 40, rx: 20, fill: '#FFFFFF', stroke: C.purple, 'stroke-width': 2.5 }, g);
  svg('text', { x: px, y: py + 8, class: 'info' }, g).textContent = txt;
  return g;
});
// the real building, with sensors
const phys = svg('g', { transform: `translate(${PHYS[0] - ctr[0]} ${PHYS[1] - ctr[1]})` }, aec);
[['left', '#D9D7E8'], ['right', '#C4C1DA'], ['top', '#F1F0F7']].forEach(([k, f]) => svg('polygon', { points: P(faces(B.h)[k]), fill: f }, phys));
for (let z = 0.7; z < B.h - 0.3; z += 0.8) {
  const p = iso(0.4, B.d, z), q = iso(B.w - 0.4, B.d, z);
  svg('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, phys);
}
const sensors = [[0.8, B.d, 2.3], [3.0, B.d, 1.4], [B.w, 1.0, 2.0], [B.w, 2.2, 0.9]].map(p => {
  const [x, y] = iso(...p), g = svg('g', { transform: `translate(${x} ${y})` }, phys);
  svg('circle', { r: 10, fill: C.teal, stroke: '#FFFFFF', 'stroke-width': 3 }, g);
  return { g, x, y };
});
// live data, in its own silo
const silo = svg('rect', { x: 610, y: 470, width: 260, height: 150, rx: 18, fill: 'none', stroke: C.muted, 'stroke-width': 3, 'stroke-dasharray': '10 10' }, aec);
const feed = svg('path', { d: 'M480 520 C540 540 580 545 630 545', fill: 'none', stroke: C.teal, 'stroke-width': 5, 'stroke-linecap': 'round' }, aec);
const feedLen = feed.getTotalLength();
const dash = svg('g', {}, aec);
svg('rect', { x: 0, y: 0, width: 210, height: 100, rx: 14, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, dash);
svg('text', { x: 18, y: 34, class: 'dash' }, dash).textContent = 'live data';
const spark = svg('path', { fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-linecap': 'round' }, dash);
// the connection, both ways
const inPath = svg('path', { d: 'M560 360 C660 310 800 310 900 360', fill: 'none', stroke: C.teal, 'stroke-width': 6, 'stroke-linecap': 'round' }, aec);
const outPath = svg('path', { d: 'M900 540 C800 590 660 590 560 540', fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round' }, aec);
const inLen = inPath.getTotalLength(), outLen = outPath.getTotalLength();
const pIn = [...Array(3)].map(() => svg('circle', { r: 9, fill: C.teal }, aec));
const pOut = [...Array(2)].map(() => svg('rect', { x: -9, y: -9, width: 18, height: 18, rx: 4, fill: C.purple }, aec));
const twinLbl = svg('text', { x: 730, y: 464, class: 'twin' }, aec);
twinLbl.textContent = 'digital twin';

const CAPS = [
  [0.9, '1970 · a copy on the ground helps fix a real spacecraft', C.ink],
  [4.8, '2002 · Grieves: a product and its virtual twin, linked', C.ink],
  [7.0, '2010 · NASA gives it a name', C.purple],
  [9.8, '1985 · CAD: drawings go digital, but it’s digital paper', C.ink],
  [11.6, '2005 · BIM: the model knows what things are', C.teal],
  [13.6, '…but after handover, the model just sits there', C.muted],
  [14.8, '2015 · sensors: live data, but in its own silo', C.teal],
  [17.2, '2020s · cloud, AI and standards connect the pieces', C.purple],
];

const clips = [
  { name: 'The idea, in aerospace', end: 8.6 },
  { name: 'AEC’s own path', end: 16.8 },
  { name: 'It all comes together', end: 20.8 },
];

function render(t) {
  // the lanes and eras
  lanes.setAttribute('opacity', E.p(t, 0, 0.4));
  ERAS.forEach(e => {
    const k = E.p(t, e.t, 0.45, E.out), on = t >= e.t && t < e.end;
    reveal(e.g, k, 8);
    attr(e.dot, { r: on ? 9 + 5 * E.p(t, e.t, 0.3, E.back) : 9, fill: on ? (e.col === C.muted ? C.ink : e.col) : C.ink });
    e.nm.style.fill = on ? (e.col === C.muted ? C.ink : e.col) : C.muted;
  });
  reveal(now, E.p(t, 16.9, 0.5, E.out), 10);

  // 1 · aerospace
  const out1 = 1 - E.p(t, 8.8, 0.6);                      // the aerospace story steps aside for AEC
  aero.setAttribute('opacity', E.p(t, 0.3, 0.6) * out1);
  const gk = E.p(t, 4.8, 0.8);                              // Apollo -> Grieves
  space.setAttribute('fill', lerpHex(C.ink, C.surface, gk));
  stars.setAttribute('opacity', 1 - gk);
  lblL.textContent = gk < 0.5 ? 'in space' : 'physical product';
  lblL.style.fill = gk < 0.5 ? '#FFFFFF' : C.ink;
  lblR.textContent = gk < 0.5 ? 'on the ground' : 'virtual product';
  lblR.style.fill = gk < 0.5 ? C.ink : C.purple;
  [lblL, lblR].forEach(l => l.setAttribute('opacity', Math.abs(gk - 0.5) * 2));
  real.setAttribute('opacity', 1 - gk); copy.setAttribute('opacity', 1 - gk); crew.setAttribute('opacity', 1 - gk);
  const trouble = t > 1.0 && t < 3.8;
  const pr = ((((t - 1.0) % 1.1) + 1.1) % 1.1) / 1.1;
  attr(warn, { r: 70 + 30 * pr, opacity: trouble ? (1 - pr) * (1 - gk) : 0 });
  const rk = E.p(t, 1.8, 0.7);
  stroke(radio, rk, radioLen);
  radio.setAttribute('stroke-dasharray', rk < 1 ? `${radioLen} ${radioLen}` : '3 12');
  if (rk >= 1) radio.setAttribute('stroke-dashoffset', -t * 30);
  radio.setAttribute('opacity', (rk > 0 ? 1 : 0) * (1 - gk));
  const fk = E.p(t, 2.6, 1.1, E.inOut);
  const fp = radio.getPointAtLength(fk * radioLen);
  fix.setAttribute('transform', `translate(${fp.x} ${fp.y})`);
  fix.setAttribute('opacity', fk > 0 && fk < 1 ? 1 : 0);
  okBadge.setAttribute('transform', `translate(450 400) scale(${Math.max(0.001, E.p(t, 3.8, 0.4, E.back) * (1 - gk))})`);
  gReal.setAttribute('opacity', gk); gVirt.setAttribute('opacity', gk);
  stroke(linkTo, E.p(t, 5.6, 0.5), 420);
  stroke(linkBack, E.p(t, 6.0, 0.5), 420);
  linkTo.setAttribute('marker-end', E.p(t, 5.6, 0.5) > 0.95 ? 'url(#hT)' : '');
  linkBack.setAttribute('marker-end', E.p(t, 6.0, 0.5) > 0.95 ? 'url(#hP)' : '');
  const tg = E.p(t, 7.0, 0.5, E.back);
  nameTag.setAttribute('transform', `translate(730 470) scale(${Math.max(0.001, tg)})`);

  // 2 · AEC's own path
  aec.setAttribute('opacity', E.p(t, 9.2, 0.4));
  const pk = E.p(t, 9.8, 1.2);
  stroke(plan, pk, planLen);
  const ek = E.p(t, 11.6, 0.9);                             // BIM: the plan becomes a model
  plan.setAttribute('opacity', 1 - ek);
  const f = faces(Math.max(0.001, B.h * ek));
  mFaces.forEach((el, i) => attr(el, { points: P(f[['left', 'right', 'top'][i]]), opacity: ek > 0 ? 1 : 0 }));
  info.forEach((g, i) => reveal(g, E.p(t, 12.5 + i * 0.2, 0.4, E.out), 10));
  const merge = E.p(t, 17.6, 1.0);
  model.setAttribute('opacity', 1 - 0.55 * E.p(t, 13.6, 0.8) * (1 - merge));  // it just sits there
  reveal(phys, E.p(t, 14.8, 0.5, E.out), 20, `translate(${PHYS[0] - ctr[0]} ${PHYS[1] - ctr[1]})`);
  sensors.forEach((s, i) => s.g.setAttribute('transform', `translate(${s.x} ${s.y}) scale(${Math.max(0.001, E.p(t, 15.2 + i * 0.08, 0.3, E.back))})`));
  silo.setAttribute('opacity', E.p(t, 15.5, 0.4) * (1 - E.p(t, 17.2, 0.4)));
  const dk = E.p(t, 15.6, 0.4, E.out);
  // the dashboard moves into the model: live data and the model become one thing
  const dx = E.lerp(635, MODEL[0] - 105, merge), dy = E.lerp(500, MODEL[1] - 50, merge), ds = 1 - 0.6 * merge;
  dash.setAttribute('transform', `translate(${dx} ${dy + (1 - dk) * 14}) scale(${ds})`);
  dash.setAttribute('opacity', dk * (1 - E.p(t, 18.3, 0.3)));
  let sp = '';
  for (let i = 0; i <= 24; i++) sp += (i ? 'L' : 'M') + (18 + i * 7.5) + ' ' + (72 + 12 * Math.sin(i * 0.7 + t * 3)).toFixed(1);
  spark.setAttribute('d', sp);
  const fdk = E.p(t, 15.7, 0.5);
  stroke(feed, fdk, feedLen);
  feed.setAttribute('opacity', (fdk > 0 ? 1 : 0) * (1 - E.p(t, 17.2, 0.4)));

  // 3 · it all connects
  const ik = E.p(t, 18.4, 0.6), ok = E.p(t, 18.9, 0.6);
  attr(inPath, { 'stroke-dasharray': `${inLen} ${inLen}`, 'stroke-dashoffset': inLen * (1 - ik), 'marker-end': ik > 0.95 ? 'url(#hT)' : '' });
  attr(outPath, { 'stroke-dasharray': `${outLen} ${outLen}`, 'stroke-dashoffset': outLen * (1 - ok), 'marker-end': ok > 0.95 ? 'url(#hP)' : '' });
  inPath.setAttribute('opacity', ik > 0 ? 1 : 0); outPath.setAttribute('opacity', ok > 0 ? 1 : 0);
  pIn.forEach((c, i) => {
    const q = (((t - 18.8) * 0.6 + i / 3) % 1 + 1) % 1, pt = inPath.getPointAtLength(q * inLen);
    attr(c, { cx: pt.x, cy: pt.y, opacity: t > 18.8 ? Math.sin(q * Math.PI) : 0 });
  });
  pOut.forEach((c, i) => {
    const q = (((t - 19.3) * 0.6 + i / 2) % 1 + 1) % 1, pt = outPath.getPointAtLength(q * outLen);
    c.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
    c.setAttribute('opacity', t > 19.3 ? Math.sin(q * Math.PI) : 0);
  });
  twinLbl.setAttribute('opacity', E.p(t, 19.4, 0.5));

  // caption: what this moment adds
  const cur = CAPS.filter(c => t >= c[0]).pop();
  $('cap').textContent = cur ? cur[1] : '';
  $('cap').style.fill = cur ? cur[2] : C.ink;
  $('cap').setAttribute('opacity', cur ? E.p(t, cur[0], 0.4) : 0);
}

Stage.scene({ clips, render });
