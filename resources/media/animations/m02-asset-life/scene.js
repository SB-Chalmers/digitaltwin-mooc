// M02 · The twin can start before the building — video 2.6, AEC beat.
// The chemistry building's life (1972–2068) above its twin's life (from 2026). The twin arrived late the
// first time; for the 2035 refit it is there from the start. Design: the new wing is sized from measured
// peaks. Construction: weekly scans against the design BIM catch a duct in the wrong place. Handover:
// the same twin carries on. One twin, three phases.
// Clips: 1 two lives; 2 design twin; 3 planned against actual; 4 one twin, three phases.

const root = $('root');

// ---------------------------------------------------------------- the two lives (timeline)
const Y0 = 1966, Y1 = 2072, XL = 230, XR = 1700;
const X = y => XL + (y - Y0) / (Y1 - Y0) * (XR - XL);
const tl = svg('g', {}, root);
text(tl, 40, 92, 'the building', 't24', { style: 'font-weight:700' });
text(tl, 40, 162, 'its twin', 't24 pu', { style: 'font-weight:700' });
const bldBar = svg('rect', { x: X(1972), y: 76, width: 0, height: 22, rx: 11, fill: C.grey[2] }, tl);
const twinBar = svg('rect', { x: X(2026), y: 146, width: 0, height: 22, rx: 11, fill: C.purple }, tl);
const late = svg('g', {}, tl);
svg('path', { d: `M${X(1972)} 124 H${X(2026)}`, stroke: C.amber, 'stroke-width': 4, 'stroke-dasharray': '2 10', 'stroke-linecap': 'round' }, late);
text(late, (X(1972) + X(2026)) / 2, 134 + 10, '54 years without a twin', 'mid t24');
const marks = [[1972, 'built 1972'], [2019, '2019 refit'], [2068, 'demolished 2068']].map(([y, s]) => {
  const g = svg('g', {}, tl);
  svg('circle', { cx: X(y), cy: 87, r: 9, fill: '#FFFFFF', stroke: C.muted, 'stroke-width': 4 }, g);
  text(g, X(y), 56, s, 'mid t24');
  return g;
});
const twinStart = svg('g', {}, tl);
text(twinStart, X(2026) - 16, 165, 'live 2026', 'end t24 pu', { style: 'font-weight:700' });
// the 2035 refit bracket
const refit = svg('g', {}, tl);
svg('rect', { x: X(2033) - 8, y: 40, width: X(2036) - X(2033) + 16, height: 146, rx: 12, fill: C.amber, opacity: 0.16 }, refit);
svg('rect', { x: X(2033) - 8, y: 40, width: X(2036) - X(2033) + 16, height: 146, rx: 12, fill: 'none', stroke: C.amber, 'stroke-width': 3 }, refit);
text(refit, X(2034.5), 30, '2035 refit', 'mid t24', { style: `font-weight:800;fill:${C.ink}` });

// ---------------------------------------------------------------- three panels
const PX = [40, 500, 960], PW = 430, PY = 250, PH = 330;
function panel(i, title, sub) {
  const g = svg('g', {}, root);
  card(g, PW, PH);
  text(g, 24, 44, title, 't30i', { style: 'font-weight:800' });
  text(g, 24, 76, sub, 't24');
  return g;
}
// connectors from the bracket to the panels
const fan = svg('g', {}, root);
const fanP = PX.map(x => svg('path', { d: '', fill: 'none', stroke: C.amber, 'stroke-width': 3, 'stroke-dasharray': '2 9', 'stroke-linecap': 'round' }, fan));

// 1 · design: the new wing sized from measured peaks
const pD = panel(0, 'Design · 2033–34', 'the design team');
const loadG = svg('g', { transform: 'translate(24 104)' }, pD);
svg('rect', { width: 382, height: 120, rx: 10, fill: C.surface }, loadG);
const lp = []; for (let k = 0; k <= 60; k++) { const x = 12 + k * 6.0, y = 96 - 34 - 26 * Math.max(0, Math.sin(k * 0.52)) * (0.6 + 0.4 * Math.sin(k * 0.13)) - 6 * Math.sin(k * 1.7); lp.push([x, y]); }
const load = svg('path', { d: '', fill: 'none', stroke: C.teal, 'stroke-width': 4, 'stroke-linejoin': 'round' }, loadG);
const peakY = Math.min(...lp.map(p => p[1]));
const peak = svg('g', {}, loadG);
svg('line', { x1: 12, y1: peakY, x2: 370, y2: peakY, stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '8 6' }, peak);
text(peak, 370, peakY - 8, 'measured peak', 'end t24 pu', { style: 'font-weight:700' });
text(loadG, 12, 112, '7 years of loads, from the twin', 't24');
const wing = svg('g', { transform: 'translate(352 268)' }, pD);
{
  const I = Iso(10);
  const g = svg('g', {}, wing);
  const P = I.pts;
  svg('polygon', { points: P([[0, 0, 3], [6, 0, 3], [6, 3, 3], [0, 3, 3]]), fill: C.purpleLt, stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '6 5' }, g);
  svg('polygon', { points: P([[0, 3, 0], [6, 3, 0], [6, 3, 3], [0, 3, 3]]), fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '6 5' }, g);
  svg('polygon', { points: P([[6, 0, 0], [6, 3, 0], [6, 3, 3], [6, 0, 3]]), fill: 'none', stroke: C.purple, 'stroke-width': 3, 'stroke-dasharray': '6 5' }, g);
}
const wingLbl = text(pD, 24, 312, 'new wing, sized from it', 't24', { style: `font-weight:700;fill:${C.ink}` });

// 2 · construction: weekly scan vs the design BIM
const pC = panel(1, 'Construction · 2035', 'the contractor');
const plan = svg('g', { transform: 'translate(24 104)' }, pC);
svg('rect', { width: 382, height: 184, rx: 10, fill: C.surface }, plan);
const DUCTS = [[[20, 40], [360, 40]], [[20, 90], [250, 90], [250, 150]], [[300, 70], [300, 150]]];
DUCTS.forEach(d => svg('polyline', { points: d.map(p => p.join(',')).join(' '), fill: 'none', stroke: C.purp[0], 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.55 }, plan));
// scan points: on the design for two ducts; the middle run was hung 120 mm too low (as in M1 and M3)
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pts = [];
function scanAlong(d, dx, dy) { for (let i = 1; i < d.length; i++) { const [a, b] = [d[i - 1], d[i]]; const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 12); for (let k = 0; k <= n; k++) pts.push([a[0] + (b[0] - a[0]) * k / n + dx + (rnd() - 0.5) * 6, a[1] + (b[1] - a[1]) * k / n + dy + (rnd() - 0.5) * 6]); } }
scanAlong(DUCTS[0], 0, 0); scanAlong(DUCTS[2], 0, 0); const offFrom = pts.length; scanAlong(DUCTS[1], 0, 20);
const dots = pts.map(([x, y], i) => svg('circle', { cx: x, cy: y, r: 3.6, fill: i >= offFrom ? C.ink : C.teal }, plan));
const flag = svg('g', {}, plan);
svg('rect', { x: 8, y: 92, width: 262, height: 40, rx: 10, fill: 'none', stroke: C.amber, 'stroke-width': 4 }, flag);
const flagT = svg('g', {}, pC);
ICON.cross(svg('g', { transform: 'translate(40 304)' }, flagT), C.amber, 16);
text(flagT, 66, 312, 'duct 120 mm low: fix it now', 't24', { style: `font-weight:700;fill:${C.ink}` });
const legend = text(pC, 24, 298, '', 't24');
// legend shown before the flag
const leg = svg('g', {}, pC);
svg('circle', { cx: 32, cy: 302, r: 6, fill: C.teal }, leg); text(leg, 46, 310, 'scan', 't24');
svg('rect', { x: 120, y: 296, width: 34, height: 12, rx: 6, fill: C.purp[0], opacity: 0.55 }, leg); text(leg, 164, 310, 'design BIM', 't24');

// 3 · handover: the same twin carries on
const pH = panel(2, 'Handover · end 2035', 'the same twin carries on');
const hv = svg('g', {}, pH);
const ctr = svg('g', { transform: 'translate(80 180)' }, hv);
svg('circle', { r: 44, fill: C.surface }, ctr); ICON.person(svg('g', { transform: 'translate(0 16) scale(1.2)' }, ctr), C.amber);
text(ctr, 0, 76, 'contractor', 'mid t24');
const al = svg('g', { transform: 'translate(340 180)' }, hv);
alexAvatar(al, { r: 44 }); text(al, 0, 76, 'Alex', 'mid t24', { style: `font-weight:700;fill:${C.ink}` });
const sm = svg('g', { transform: 'translate(254 180)' }, hv);
samAvatar(sm, { r: 32 }); text(sm, 0, 58, 'Sam', 'mid t24', { style: `font-weight:700;fill:${C.ink}` });
const baton = svg('g', {}, hv);
{ const I = Iso(10); svg('circle', { r: 26, fill: '#FFFFFF', stroke: C.purple, 'stroke-width': 4 }, baton); I.box(svg('g', { transform: 'translate(0 7)' }, baton), -1, -1, 2, 2, 1.5, C.purp); }
const handT = text(pH, 24, 312, 'as-built, sensor list, twin updated', 't24', { style: `font-weight:700;fill:${C.ink}` });

// ---------------------------------------------------------------- 4 · one twin, three phases
const PHASES = [['design twin', C.purple, '#FFFFFF'], ['construction twin', C.purple, '#FFFFFF'], ['operations twin', C.purple, '#FFFFFF']];
const phaseChips = PHASES.map(([s, f, c], i) => {
  const g = svg('g', {}, root);
  const w = s.length * 26 * 0.56 + 40;
  svg('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 24, fill: f }, g);
  text(g, 0, 9, s, 'mid', { style: `font-size:26px;font-weight:700;fill:${c}` });
  return g;
});
const arrows = [0, 1].map(i => svg('path', { d: `M${PX[i] + PW + 4} ${PY - 30} h${PX[i + 1] - PX[i] - PW - 8}`, stroke: C.purple, 'stroke-width': 5, 'stroke-linecap': 'round' }, root));
const rule = text(root, 40, 660, 'One twin, three phases. The joins are where things go wrong.', 't30i', { style: 'font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Two lives', end: 5.0 },
  { name: 'Design twin', end: 9.0 },
  { name: 'Planned against actual', end: 13.4 },
  { name: 'One twin, three phases', end: 18.0 },
];
const TD = 5.2, TC = 9.2, TH = 13.6;

function render(t) {
  // 1
  tl.setAttribute('opacity', E.p(t, 0, 0.4));
  bldBar.setAttribute('width', (X(2068) - X(1972)) * E.p(t, 0.3, 1.4));
  marks.forEach((g, i) => g.setAttribute('opacity', E.p(t, 0.5 + i * 0.5, 0.4)));
  late.setAttribute('opacity', E.p(t, 1.9, 0.5) * (1 - E.p(t, TD, 0.4)));
  twinBar.setAttribute('width', (X(2068) - X(2026)) * E.p(t, 2.4, 1.2));
  twinStart.setAttribute('opacity', E.p(t, 2.6, 0.4));
  refit.setAttribute('opacity', E.p(t, 3.9, 0.5));
  // panels hang off the refit bracket
  const bx = X(2034.5);
  [TD, TC, TH].forEach((t0, i) => {
    const k = E.p(t, t0 - 0.2, 0.5);
    fanP[i].setAttribute('opacity', 1 - E.p(t, TH + 2.0, 0.4));
    fanP[i].setAttribute('d', k > 0 ? cubicPartial([[bx, 186], [bx, 220], [PX[i] + PW / 2, 210], [PX[i] + PW / 2, PY]], k) : '');
  });
  // 2 · design
  reveal(pD, E.p(t, TD, 0.5, E.out), 16, `translate(${PX[0]} ${PY})`);
  load.setAttribute('d', polyPartial(lp, E.p(t, TD + 0.5, 1.4)));
  peak.setAttribute('opacity', E.p(t, TD + 2.0, 0.4));
  wing.setAttribute('opacity', E.p(t, TD + 2.6, 0.5));
  wingLbl.setAttribute('opacity', E.p(t, TD + 2.8, 0.4));
  // 3 · construction
  reveal(pC, E.p(t, TC, 0.5, E.out), 16, `translate(${PX[1]} ${PY})`);
  dots.forEach((d, i) => d.setAttribute('opacity', E.p(t, TC + 0.6 + i * 0.03, 0.2)));
  leg.setAttribute('opacity', E.p(t, TC + 0.6, 0.4) * (1 - E.p(t, TC + 2.8, 0.3)));
  flag.setAttribute('opacity', E.p(t, TC + 2.6, 0.3) * (0.75 + 0.25 * Math.sin(t * 6)));
  flagT.setAttribute('opacity', E.p(t, TC + 3.0, 0.4));
  // 4 · handover and the three phases
  reveal(pH, E.p(t, TH, 0.5, E.out), 16, `translate(${PX[2]} ${PY})`);
  const bk = E.p(t, TH + 0.8, 1.4);
  const bp = bk < 0.5 ? [E.lerp(80, 340, bk * 2), 110 - 40 * Math.sin(bk * 2 * Math.PI)] : [340, 110];
  baton.setAttribute('transform', `translate(${bp[0]} ${bp[1]})`);
  baton.setAttribute('opacity', E.p(t, TH + 0.5, 0.3));
  handT.setAttribute('opacity', E.p(t, TH + 1.8, 0.4));
  phaseChips.forEach((g, i) => reveal(g, E.p(t, TH + 2.2 + i * 0.4, 0.4, E.out), 10, `translate(${PX[i] + PW / 2} ${PY - 30})`));
  arrows.forEach(a => a.setAttribute('opacity', 0));
  rule.setAttribute('opacity', E.p(t, TH + 3.6, 0.4));
}

Stage.scene({ clips, render });
