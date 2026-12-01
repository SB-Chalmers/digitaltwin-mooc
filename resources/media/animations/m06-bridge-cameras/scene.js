// M06 · The bridge save — cutaway over Steve Brown's interview, clip 7 (source 00:19:50.8–00:20:24).
// Steve: on a big road bridge, the design model and 3D views showed that the security cameras didn't have the
// right field of view. They were moved before go-live; on site, re-routing the cables could have cost a week.
// Timed to his words: cameras 0 s, go-live 7.2 s, traffic and safety 11.8 s, field of view 22.9 s, re-sited 29.4 s.

const root = $('root');
const title = text(root, 40, 70, 'Caught in the model, not on site', 'pu', { style: 'font-size:44px;font-weight:800' });
const sub = text(root, 40, 116, 'a road bridge, before go-live', 't30i', { style: 'font-weight:600' });

// ---------------------------------------------------------------- the bridge (side view)
const DY = 440, X0 = 120, X1 = 1640;
const br = svg('g', {}, root);
svg('path', { d: `M${X0 - 80} ${DY + 150} Q 880 ${DY + 230} ${X1 + 80} ${DY + 150}`, fill: 'none', stroke: C.water[1], 'stroke-width': 26, 'stroke-linecap': 'round', opacity: 0.6 }, br);
[520, 1240].forEach(x => {
  svg('rect', { x: x - 18, y: DY - 230, width: 36, height: 400, rx: 8, fill: C.grey[2] }, br);
  for (let i = 0; i < 5; i++) {
    svg('line', { x1: x, y1: DY - 220 + i * 18, x2: x - 120 - i * 70, y2: DY, stroke: C.grey[2], 'stroke-width': 3 }, br);
    svg('line', { x1: x, y1: DY - 220 + i * 18, x2: x + 120 + i * 70, y2: DY, stroke: C.grey[2], 'stroke-width': 3 }, br);
  }
});
svg('rect', { x: X0, y: DY, width: X1 - X0, height: 26, rx: 6, fill: C.grey[1] }, br);
svg('rect', { x: X0, y: DY + 26, width: X1 - X0, height: 14, fill: C.grey[2] }, br);
const lbl = text(root, X0, DY + 80, '3D design model', 't24', { style: 'font-weight:700' });

// ---------------------------------------------------------------- cameras and what they see
const CAMS = [{ x: 300, aim: 1 }, { x: 760, aim: 1 }, { x: 1100, aim: 1, bad: true, fixX: 980 }, { x: 1480, aim: -1 }];
const cones = svg('g', {}, root), camsG = svg('g', {}, root);
CAMS.forEach(c => {
  c.cone = svg('polygon', { fill: C.teal, opacity: 0.18 }, cones);
  c.g = svg('g', {}, camsG);
  svg('line', { x1: 0, y1: 0, x2: 0, y2: 90, stroke: C.muted, 'stroke-width': 5 }, c.g);
  svg('rect', { x: -22, y: -16, width: 44, height: 26, rx: 6, fill: C.ink }, c.g);
  svg('circle', { cx: 16 * c.aim, cy: -3, r: 6, fill: C.tealLt }, c.g);
});
const blind = svg('g', {}, root);
svg('rect', { x: 1226, y: DY - 6, width: 230, height: 38, rx: 8, fill: C.amber, opacity: 0.55 }, blind);
text(blind, 1341, DY - 22, 'blind spot', 'mid t30i', { style: 'font-weight:800' });
const pylonNote = text(root, 1240, DY - 250, 'the pylon blocks the view', 'mid t24', { style: 'font-weight:700' });

// ---------------------------------------------------------------- go-live, traffic, the outcome
const golive = svg('g', {}, root);
chip(golive, 0, 0, 'go-live: fixed date', { size: 26, fill: C.purpleLt, color: C.purple, w: 280 });
const cars = packets(root, 4, C.purple, { w: 40, h: 18 });
const fixed = svg('g', {}, root);
svg('rect', { x: 0, y: 0, width: 960, height: 70, rx: 18, fill: C.purple }, fixed);
text(fixed, 26, 45, 'Moved in the model before go-live. On site, it could have cost a week.', 'wh', { style: 'font-size:28px;font-weight:700' });

// ---------------------------------------------------------------- render
const clips = [{ name: 'The bridge save', end: 33.0 }];
const CY = DY - 110;

function cone(c, x) {
  // a camera on a pole above the deck, looking along it
  const reach = 380, a = c.aim;
  return `${x},${CY} ${x + a * reach},${DY - 4} ${x + a * 40},${DY - 4}`;
}

function render(t) {
  title.setAttribute('opacity', E.p(t, 0, 0.5));
  sub.setAttribute('opacity', E.p(t, 0.3, 0.5));
  br.setAttribute('opacity', E.p(t, 0.2, 0.6));
  lbl.setAttribute('opacity', E.p(t, 0.8, 0.5));
  const mv = E.p(t, 29.4, 1.6, E.inOut);
  CAMS.forEach((c, i) => {
    const x = c.bad ? E.lerp(c.x, c.fixX, mv) : c.x;
    pop(c.g, E.p(t, 2.0 + i * 0.4, 0.4, E.back), 0, 0, `translate(${x} ${CY})`);
    let pts = cone(c, x);
    if (c.bad && mv < 1) {
      // before the move the pylon cuts the cone short
      const cut = E.lerp(1222, 1240 + 380, mv);
      pts = `${x},${CY} ${Math.min(cut, x + 380)},${DY - 4} ${x + 40},${DY - 4}`;
    }
    attr(c.cone, { points: pts, opacity: 0.22 * E.p(t, 22.9 + i * 0.3, 0.6), fill: c.bad && mv < 0.5 && t > 24 ? C.amber : C.teal });
  });
  blind.setAttribute('opacity', E.p(t, 24.6, 0.5) * (1 - E.p(t, 30.4, 0.6)));
  pylonNote.setAttribute('opacity', E.p(t, 25.4, 0.5) * (1 - E.p(t, 30.4, 0.6)));
  reveal(golive, E.p(t, 7.2, 0.5, E.out), 10, 'translate(1480 96)');
  if (t > 11.8) flowPackets(cars, (t - 11.8) % 4.0, 0, k => [E.lerp(X0, X1, k), DY - 12], { gap: 0.9, dur: 3.0, rotate: false });
  else cars.forEach(p => p.setAttribute('opacity', 0));
  reveal(fixed, E.p(t, 31.0, 0.5, E.out), 10, 'translate(40 630)');
}

Stage.scene({ clips, render });
