// M01 · Twins in AEC today — Video 1.5, "Twins in AEC today".
// Twins aren't only for operation. Three beats, one per click, each a small story about what the twin changes:
// 1 design: the new wing is sized on years of measured loads, not a rule of thumb;
// 2 on site: the weekly scan is compared with the BIM and a duct hung 120 mm low is caught (as in M3's m03-scan-vs-design) before the ceiling closes;
// 3 infrastructure: strain gauges show how a bridge really behaves as a lorry crosses.
// Panels stay inside x < 1424 or y < 612 (the camera corner is bottom right).
const root = $('root');
const PW = 540, PH = 580, PX = [20, 610, 1200], PY = 10;

function panel(i, title, colour, cap) {
  const g = svg('g', {}, root);
  const p = svg('g', { transform: `translate(${PX[i]} ${PY})` }, g);
  card(p, PW, PH);
  svg('rect', { x: 0, y: 0, width: PW, height: 8, rx: 4, fill: colour }, p);
  text(p, 32, 70, title, 't40', { style: `fill:${colour}` });
  const capG = svg('g', {}, p);
  cap.forEach((s, j) => text(capG, PW / 2, 506 + j * 40, s, 't30i mid', { style: 'font-weight:600' }));
  return { g, p, capG };
}

// ------------------------------------------------------------ 1 · design
const P1 = panel(0, 'Design', C.purple, ['Sized on real peaks,', 'not rules of thumb']);
const yr = svg('g', {}, P1.p);
const CH = { x0: 50, x1: 490, y0: 140, y1: 296 };            // chart box
svg('line', { x1: CH.x0, y1: CH.y1, x2: CH.x1, y2: CH.y1, stroke: C.hair, 'stroke-width': 3 }, yr);
text(yr, CH.x0, CH.y1 + 34, '2026', 't24');
text(yr, CH.x1, CH.y1 + 34, '2033', 't24 end');
text(yr, (CH.x0 + CH.x1) / 2, CH.y1 + 34, 'measured exhaust load', 't24 mid');
// seven years of a seasonal load, peaks in winter, the real peak well under the rule of thumb
const LOAD = [...Array(141)].map((_, k) => {
  const u = k / 140, x = E.lerp(CH.x0, CH.x1, u);
  const season = 0.5 + 0.5 * Math.cos(u * 7 * 2 * Math.PI);
  const wob = 0.10 * Math.sin(k * 1.7) + 0.06 * Math.sin(k * 0.53);
  return [x, CH.y1 - 24 - 85 * (season * 0.85 + wob)];
});
const peakY = Math.min(...LOAD.map(p => p[1]));
const loadPath = svg('path', { fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-linejoin': 'round' }, yr);
const thumb = svg('g', {}, yr);
svg('line', { x1: CH.x0, y1: CH.y0 - 4, x2: CH.x1, y2: CH.y0 - 4, stroke: C.amber, 'stroke-width': 4, 'stroke-dasharray': '12 10' }, thumb);
text(thumb, CH.x1, CH.y0 - 18, 'rule of thumb', 't24 end', { style: `fill:${C.amber};font-weight:700` });
const peak = svg('g', {}, yr);
svg('line', { x1: CH.x0, y1: peakY, x2: CH.x1, y2: peakY, stroke: C.purple, 'stroke-width': 4 }, peak);
text(peak, CH.x0 + 4, peakY - 12, 'measured peak', 't24', { style: `fill:${C.purple};font-weight:700` });
// the new wing grows next to the existing building, its fan sized to the peak line
const iso1 = Iso(18);
const bld = svg('g', { transform: 'translate(200 398)' }, P1.p);
const old = iso1.box(bld, 0, 0, 3, 2.2, 2.4, C.grey, { windows: 0.6 });
const wing = iso1.box(bld, 3.05, 0, 2.2, 2.2, 1.8, C.purp, { windows: 0.6 });
const wingLbl = text(P1.p, 336, 420, 'new wing', 't24', { style: `fill:${C.purple};font-weight:700` });

// ------------------------------------------------------------ 2 · on site
const P2 = panel(1, 'On site', C.teal, ['Caught before the', 'ceiling closes']);
const room = svg('g', {}, P2.p);
const wk = chip(P2.p, 440, 62, 'week 32', { size: 26, fill: C.tealLt, color: C.teal });
// a section through the ceiling void: slab above, the new ceiling below, the duct between
svg('rect', { x: 40, y: 150, width: 460, height: 290, rx: 12, fill: C.surface }, room);
svg('rect', { x: 40, y: 150, width: 460, height: 26, fill: C.grey[2] }, room);
svg('line', { x1: 40, y1: 412, x2: 500, y2: 412, stroke: C.muted, 'stroke-width': 4, 'stroke-dasharray': '14 10' }, room);
text(room, 52, 400, 'ceiling', 't24');
const hangers = svg('g', { stroke: C.hair, 'stroke-width': 3 }, room);
[90, 190, 290, 390, 470].forEach(x => svg('line', { x1: x, y1: 176, x2: x, y2: 236 }, hangers));
// design duct (BIM)
svg('rect', { x: 60, y: 230, width: 420, height: 40, rx: 6, fill: C.purple, opacity: 0.28 }, room);
svg('rect', { x: 60, y: 230, width: 420, height: 40, rx: 6, fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '10 8' }, room);
// scan points: on the design line, except the last run, which was hung 120 mm too low
const OFF = 60, KINK = 300;
const scanPts = [];
for (let x = 64; x <= 476; x += 12) {
  const dy = x < KINK ? 0 : OFF;
  scanPts.push([x, 230 + dy + ((x * 7) % 7) - 3]);
  scanPts.push([x + 6, 270 + dy + ((x * 5) % 7) - 3]);
}
const scanG = svg('g', {}, P2.p);
const dots = scanPts.map(([x, y]) => svg('circle', { cx: x, cy: y, r: 5, fill: C.teal }, scanG));
const sweep = svg('line', { y1: 150, y2: 440, stroke: C.teal, 'stroke-width': 4, opacity: 0 }, P2.p);
const flag = svg('g', {}, P2.p);
svg('rect', { x: 290, y: 278, width: 200, height: 64, rx: 12, fill: 'none', stroke: C.amber, 'stroke-width': 5 }, flag);
chip(flag, 360, 374, 'duct 120 mm low', { size: 28, fill: C.amber, color: C.white });
const key = svg('g', { transform: 'translate(52 120)' }, P2.p);
svg('rect', { x: 0, y: -16, width: 34, height: 14, rx: 7, fill: C.purple, opacity: 0.4 }, key);
text(key, 44, -2, 'BIM', 't24');
svg('circle', { cx: 124, cy: -9, r: 6, fill: C.teal }, key);
text(key, 138, -2, 'scan', 't24');

// ------------------------------------------------------------ 3 · infrastructure
const P3 = panel(2, 'Infrastructure', C.ink, ['How the bridge', 'really behaves']);
const br = svg('g', {}, P3.p);
const BX0 = 40, BX1 = 500, BY = 220;                         // deck ends and level
svg('rect', { x: 40, y: 300, width: 460, height: 40, rx: 8, fill: C.water[0] }, br);
const deck = svg('path', { fill: 'none', stroke: C.purple, 'stroke-width': 16, 'stroke-linecap': 'round' }, br);
[[70, C.grey[2]], [470, C.grey[2]]].forEach(([x, f]) => svg('rect', { x: x - 16, y: BY + 8, width: 32, height: 100, fill: f }, br));
const gauges = [170, 270, 370].map(x => svg('circle', { r: 9, fill: C.teal, stroke: C.white, 'stroke-width': 3 }, br));
const lorry = svg('g', {}, br);
svg('rect', { x: -48, y: -46, width: 64, height: 40, rx: 6, fill: C.amber }, lorry);
svg('rect', { x: 18, y: -34, width: 30, height: 28, rx: 6, fill: C.amberF[2] }, lorry);
[-32, 0, 34].forEach(x => svg('circle', { cx: x, cy: -4, r: 8, fill: C.ink }, lorry));
// live strain trace under the bridge
const SC = { x0: 50, x1: 490, y0: 398, y1: 462 };
const strainG = svg('g', {}, P3.p);
svg('line', { x1: SC.x0, y1: SC.y1, x2: SC.x1, y2: SC.y1, stroke: C.hair, 'stroke-width': 3 }, strainG);
text(strainG, SC.x0, SC.y0 - 12, 'strain, live', 't24', { style: `fill:${C.teal};font-weight:700` });
const strain = svg('path', { fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-linejoin': 'round' }, strainG);
const live = svg('circle', { r: 7, fill: C.teal }, strainG);

const sag = u => Math.sin(Math.PI * E.clamp(u));              // deflection shape along the span
const T3 = 10.6, T3d = 3.6;                                    // lorry crossing
const lorryU = t => E.clamp((t - T3) / T3d);
function strainAt(t) {                                         // mid-span strain while the lorry crosses
  const u = lorryU(t);
  return (t < T3 || u >= 1 ? 0 : sag((u - 0.0) / 1)) + 0.05 * Math.sin(t * 9);
}

const clips = [
  { name: 'Design: sized on measured loads', end: 5.0 },
  { name: 'On site: scan vs BIM', end: 9.8 },
  { name: 'Infrastructure: a bridge under load', end: 15.0 },
];

function render(t) {
  // 1 · design
  reveal(P1.g, E.p(t, 0.1, 0.6, E.out), 20);
  const lk = E.p(t, 0.6, 2.0, E.lin);
  const n = Math.max(1, Math.round(lk * (LOAD.length - 1)));
  loadPath.setAttribute('d', 'M' + LOAD.slice(0, n + 1).map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L'));
  thumb.setAttribute('opacity', E.p(t, 0.5, 0.4));
  reveal(peak, E.p(t, 2.7, 0.5, E.out), -12);
  setGrow(old, E.p(t, 0.3, 0.6, E.out));
  setGrow(wing, E.p(t, 3.2, 0.8, E.back));
  wingLbl.setAttribute('opacity', E.p(t, 3.8, 0.4));
  P1.capG.setAttribute('opacity', E.p(t, 4.0, 0.5));

  // 2 · on site
  reveal(P2.g, E.p(t, 5.1, 0.6, E.out), 20);
  const sx = E.lerp(40, 500, E.p(t, 5.8, 2.2, E.lin));
  attr(sweep, { x1: sx, x2: sx, opacity: t > 5.8 && t < 8.0 ? 1 : 0 });
  dots.forEach(d => d.setAttribute('opacity', t > 5.8 && +d.getAttribute('cx') <= sx ? 1 : 0));
  const fk = E.p(t, 8.1, 0.5, E.out);
  flag.setAttribute('opacity', fk);
  wk.setAttribute('opacity', E.p(t, 5.4, 0.4));
  P2.capG.setAttribute('opacity', E.p(t, 8.8, 0.5));

  // 3 · infrastructure
  reveal(P3.g, E.p(t, 9.9, 0.6, E.out), 20);
  const u = lorryU(t), s = strainAt(t);
  const dropped = k => BY + 10 * s * sag(k);
  const pts = [...Array(31)].map((_, k) => [E.lerp(BX0, BX1, k / 30), dropped(k / 30)]);
  deck.setAttribute('d', 'M' + pts.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L'));
  gauges.forEach((g, i) => {
    const x = [170, 270, 370][i], k = (x - BX0) / (BX1 - BX0);
    attr(g, { cx: x, cy: dropped(k) + 18, opacity: E.p(t, 10.2 + i * 0.15, 0.3) });
  });
  const lx = E.lerp(BX0 - 20, BX1 + 20, u);
  lorry.setAttribute('transform', `translate(${lx} ${dropped((lx - BX0) / (BX1 - BX0)) - 10})`);
  lorry.setAttribute('opacity', t >= T3 - 0.3 && u < 1 ? E.p(t, T3 - 0.3, 0.3) * (u > 0.95 ? (1 - u) / 0.05 : 1) : 0);
  // trace: the last few seconds of mid-span strain, scrolling
  const span = 4.2, tr = [];
  for (let k = 0; k <= 60; k++) {
    const tt = t - span + span * k / 60;
    if (tt < 10.3) continue;
    tr.push([E.lerp(SC.x0, SC.x1, k / 60), SC.y1 - 6 - 54 * Math.max(0, strainAt(tt))]);
  }
  strain.setAttribute('d', tr.length > 1 ? 'M' + tr.map(p => p.map(v => v.toFixed(1)).join(' ')).join(' L') : '');
  const last = tr[tr.length - 1];
  attr(live, last ? { cx: last[0], cy: last[1], opacity: 1 } : { opacity: 0 });
  P3.capG.setAttribute('opacity', E.p(t, 12.6, 0.5));
}

Stage.scene({ clips, render });
