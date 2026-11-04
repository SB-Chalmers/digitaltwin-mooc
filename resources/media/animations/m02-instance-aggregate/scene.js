// M02 · Instance and aggregate twins — slide M02 (twin types).
// One building has one twin: an instance. Twenty instances pooled into one view: an aggregate, which can
// rank the campus and spot what no single twin can, then tell one instance where to look.
// Clips: 1 one building, one twin; 2 twenty buildings, twenty twins; 3 the aggregate ranks them;
// 4 the aggregate points back at one instance.

const root = $('root');

// ---------------------------------------------------------------- the campus numbers (kWh per m² per year)
let seed = 5;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const CHEM = 12;
const B = [...Array(20)].map((_, i) => ({ i, val: Math.round(95 + rnd() * 95), h: 0.8 + rnd() * 1.6 }));
Object.assign(B[CHEM], { val: 410, h: 2.0 });
const sorted = [...B].sort((a, b) => b.val - a.val);
sorted.forEach((b, k) => b.rank = k);
const MED = [...B].map(b => b.val).sort((a, b) => a - b)[10];

// ---------------------------------------------------------------- 20 instance tiles
const GX = 40, GY = 130, TW = 140, TH = 96, GAP = 12;
const tilePos = i => [GX + (i % 5) * (TW + GAP), GY + Math.floor(i / 5) * (TH + GAP)];
const IS = Iso(9);
const tiles = B.map(b => {
  const chem = b.i === CHEM;
  const outer = svg('g', {}, root);
  const g = svg('g', {}, outer);
  card(g, TW, TH, chem ? { stroke: C.amber, 'stroke-width': 4 } : {});
  const ic = svg('g', { transform: `translate(42 ${TH / 2 + 14})` }, g);
  IS.box(ic, -1, -1, 2, 2, b.h * 1.4, chem ? C.purp : C.grey);
  text(g, TW - 16, TH / 2 + 12, String(b.val), 'end t30i', { style: 'font-weight:800' });
  return { b, outer, g, chem };
});
const chemTile = tiles[CHEM];
const hdrL = svg('g', {}, root);
text(hdrL, 0, 0, '20 instances: one twin per building', 't30i pu', { style: 'font-weight:700' });
text(hdrL, 0, 36, 'each knows its own energy use, kWh/m² a year', 't24');

// ---------------------------------------------------------------- clip 1: the chemistry building and its twin
const one = svg('g', { transform: 'translate(260 0)' }, root);
const bld = chemBuilding(svg('g', { transform: 'translate(250 340)' }, one), { S: 40 });
text(one, 250, 520, 'the chemistry building', 'mid t30');
text(one, 880, 520, 'its twin', 'mid t30');
const arrIn = svg('path', { d: 'M420 300 C520 250 600 250 690 290', fill: 'none', stroke: C.teal, 'stroke-width': 6, 'stroke-linecap': 'round' }, one);
svg('path', { d: 'M674 276 L692 291 L670 298', fill: 'none', stroke: C.teal, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, one);
const arrOut = svg('path', { d: 'M690 400 C600 440 520 440 420 395', fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round' }, one);
svg('path', { d: 'M438 386 L418 394 L434 410', fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, one);
const oneLbl = svg('g', {}, root);
text(oneLbl, 0, 0, 'One physical thing, one twin: a digital twin instance', 't30i pu', { style: 'font-weight:700' });
const BIG = { x: 1000, y: 250, s: 2.0 };

// ---------------------------------------------------------------- the aggregate chart
const AX = 940, AY = 520, BW = 26, BS = 37, HS = 330 / 410;
const hdrR = svg('g', {}, root);
text(hdrR, 0, 0, '1 aggregate: all twenty, side by side', 't30i te', { style: 'font-weight:700' });
text(hdrR, 0, 36, 'ranked by energy use, kWh/m² a year', 't24');
const axis = svg('line', { x1: AX - 16, y1: AY, x2: AX + 20 * BS, y2: AY, stroke: C.hair, 'stroke-width': 3 }, root);
const bars = sorted.map(b => svg('rect', { x: AX + b.rank * BS, width: BW, rx: 5, fill: b.i === CHEM ? C.amber : C.teal }, root));
const packs = B.map(b => svg('rect', { x: -8, y: -8, width: 16, height: 16, rx: 4, fill: b.i === CHEM ? C.amber : C.teal, stroke: '#FFFFFF', 'stroke-width': 3 }, root));
const med = svg('g', {}, root);
{
  const y = AY - MED * HS;
  svg('line', { x1: AX - 16, y1: y, x2: AX + 20 * BS, y2: y, stroke: C.ink, 'stroke-width': 3, 'stroke-dasharray': '8 8' }, med);
  text(med, AX + 20 * BS, y - 14, `median ${MED}`, 'end t24 halo', { style: 'font-weight:700' });
}
const callout = svg('g', {}, root);
{
  const x = AX + BW + 24, y = AY - 410 * HS + 34;
  text(callout, x, y, 'Chemistry: 410', 't30i', { style: 'font-weight:800' });
  text(callout, x, y + 36, `about 3× the median`, 't30', { style: 'font-weight:600' });
}

// ---------------------------------------------------------------- clip 4: back to one instance
const back = svg('g', {}, root);
const [ctx, cty] = tilePos(CHEM);
const BP = [[AX + BW / 2, AY - 410 * HS - 12], [AX - 60, 60], [ctx + TW / 2 + 140, 80], [ctx + TW / 2, cty - 6]];
const backUnder = svg('path', { fill: 'none', stroke: '#FFFFFF', 'stroke-width': 16, 'stroke-linecap': 'round' }, back);
const backPath = svg('path', { fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round' }, back);
const backHead = svg('path', { d: 'M-16 -11 L0 0 L-16 11', fill: 'none', stroke: C.purple, 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, back);
const flag = svg('g', {}, root);
chip(flag, 0, 0, 'check AHU-2’s night schedule', { size: 26, fill: C.purple, color: '#FFFFFF' });
const rule = svg('g', {}, root);
text(rule, 0, 0, 'An instance answers for one building. The aggregate shows where to look.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'One building, one twin', end: 3.6 },
  { name: 'Twenty buildings, twenty twins', end: 7.2 },
  { name: 'The aggregate ranks them', end: 11.8 },
  { name: 'Back to one instance', end: 15.4 },
];

function render(t) {
  // 1 · the building and its twin
  const oneOut = E.p(t, 4.0, 0.6);
  one.setAttribute('opacity', E.p(t, 0.2, 0.5) * (1 - oneOut));
  bld.spin(t * 200);
  [arrIn, arrOut].forEach((a, i) => { a.setAttribute('stroke-dasharray', '400'); a.setAttribute('stroke-dashoffset', 400 * (1 - E.p(t, 1.0 + i * 0.8, 0.8))); });
  oneLbl.setAttribute('opacity', E.p(t, 2.6, 0.5) * (1 - oneOut));
  oneLbl.setAttribute('transform', 'translate(40 620)');

  // 2 · the chemistry tile shrinks into the grid; the other nineteen arrive
  const sh = E.p(t, 4.2, 1.0, E.inOut);
  const [gx, gy] = tilePos(CHEM);
  chemTile.outer.setAttribute('opacity', E.p(t, 0.6, 0.5));
  chemTile.outer.setAttribute('transform', `translate(${E.lerp(BIG.x, gx, sh)} ${E.lerp(BIG.y, gy, sh)}) scale(${E.lerp(BIG.s, 1, sh)})`);
  tiles.forEach((tl, n) => {
    if (tl.chem) return;
    const [x, y] = tilePos(tl.b.i);
    reveal(tl.outer, E.p(t, 5.0 + n * 0.06, 0.4, E.out), 14, `translate(${x} ${y})`);
  });
  reveal(hdrL, E.p(t, 5.6, 0.5, E.out), 10, 'translate(40 56)');

  // 3 · every instance sends its number to the aggregate, which ranks them
  reveal(hdrR, E.p(t, 7.4, 0.5, E.out), 10, `translate(${AX - 16} 56)`);
  axis.setAttribute('opacity', E.p(t, 7.6, 0.4));
  B.forEach((b, n) => {
    const t0 = 8.0 + n * 0.08, k = E.p(t, t0, 0.9, E.inOut);
    const [x, y] = tilePos(b.i);
    const sx = x + TW / 2, sy = y + TH / 2, ex = AX + b.rank * BS + BW / 2, ey = AY - 8;
    attr(packs[n], { transform: `translate(${E.lerp(sx, ex, k)} ${E.lerp(sy, ey, k) - Math.sin(k * Math.PI) * 60})`, opacity: k > 0 && k < 1 ? 1 : 0 });
    const g = E.p(t, t0 + 0.9, 0.6, E.out) * b.val * HS;
    attr(bars[b.rank], { y: AY - g, height: g });
  });
  med.setAttribute('opacity', E.p(t, 10.4, 0.5));
  reveal(callout, E.p(t, 10.8, 0.5, E.out), 10);

  // 4 · the aggregate points one instance at a problem
  const bk = E.p(t, 12.0, 1.0, E.inOut);
  [backUnder, backPath].forEach(p => p.setAttribute('d', bk > 0 ? cubicPartial(BP, bk) : ''));
  const [hx, hy] = cubicAt(BP, Math.max(0.02, bk)), [qx, qy] = cubicAt(BP, Math.max(0, bk - 0.02));
  attr(backHead, { transform: `translate(${hx} ${hy}) rotate(${Math.atan2(hy - qy, hx - qx) * 180 / Math.PI})`, opacity: bk > 0.05 ? 1 : 0 });
  reveal(flag, E.p(t, 12.9, 0.5, E.out), 10, `translate(${gx + TW / 2} ${gy + TH + GAP + TH + 46})`);
  reveal(rule, E.p(t, 13.8, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
