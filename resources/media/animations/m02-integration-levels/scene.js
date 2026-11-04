// M02 · Integration levels in depth (Kritzinger et al.) — slide M02_S04.
// The whole classification is one question asked twice: who moves the data, each way?
// Then three borderline systems from Alex's campus, sorted with that question.
// Clips: 1 the two arrows (model); 2 data flows in by itself (shadow); 3 and back out (twin); 4 three tricky cases.

const root = $('root');

// ---------------------------------------------------------------- the test rig
const rig = svg('g', {}, root);
const BX = 250, BY = 400, DX = 1110, DY = 400;
const bld = chemBuilding(svg('g', { transform: `translate(${BX} ${BY})` }, rig), { S: 52 });
text(rig, BX, BY + 190, 'the chemistry building', 'mid t30');

const dig = svg('g', { transform: `translate(${DX - 170} ${DY - 120})` }, rig);
svg('rect', { width: 340, height: 240, rx: 22, fill: C.ink }, dig);
text(dig, 30, 52, 'ITS DIGITAL SIDE', 'wh', { style: 'font-size:22px;font-weight:700;letter-spacing:2px;opacity:0.7' });
const digVal = text(dig, 30, 150, '21°', 'wh', { style: 'font-size:72px;font-weight:800' });
const digSub = text(dig, 30, 200, 'as designed, in 2019', 'wh', { style: 'font-size:26px;opacity:0.75' });
text(rig, DX, BY + 190, 'model, dashboard or twin', 'mid t30');

// an arrow that is either carried by hand (dashed, a person on it) or automatic (solid, packets)
function flow(path, col, label) {
  const g = svg('g', {}, rig);
  const dash = svg('path', { d: cubicPartial(path, 1), fill: 'none', stroke: C.hair, 'stroke-width': 6, 'stroke-dasharray': '4 14', 'stroke-linecap': 'round' }, g);
  const solid = svg('path', { fill: 'none', stroke: col, 'stroke-width': 7, 'stroke-linecap': 'round' }, g);
  const head = svg('path', { d: 'M-18 -12 L0 0 L-18 12', fill: 'none', stroke: col, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, g);
  const [mx, my] = cubicAt(path, 0.5);
  const hand = svg('g', { transform: `translate(${mx} ${my + 18})` }, g);
  svg('circle', { r: 30, cy: -18, fill: '#FFFFFF' }, hand);
  ICON.person(hand, C.muted, 0.8);
  const lbl = svg('g', {}, g);
  const lt = text(lbl, 0, 0, 'by hand', 'mid t30', { style: 'font-weight:700' });
  const ps = packets(g, 3, col);
  return { path, g, dash, solid, head, hand, lbl, lt, ps, mx, my, label };
}
const IN = flow([[BX + 120, BY - 150], [BX + 260, BY - 290], [DX - 260, BY - 290], [DX - 175, BY - 160]], C.teal);
const OUT = flow([[DX - 175, BY + 110], [DX - 260, BY + 215], [BX + 260, BY + 215], [BX + 130, BY + 120]], C.purple);
text(rig, IN.mx, IN.my - 76, 'physical → digital', 'mid t24', { style: 'font-weight:700' });
text(rig, OUT.mx, OUT.my + 92, 'digital → physical', 'mid t24', { style: 'font-weight:700' });

function setFlow(f, auto, t, t0, labelY) {
  f.dash.setAttribute('opacity', 1 - auto);
  f.solid.setAttribute('d', cubicPartial(f.path, auto));
  const [hx, hy] = cubicAt(f.path, Math.max(0.02, auto)), [qx, qy] = cubicAt(f.path, Math.max(0, auto - 0.02));
  attr(f.head, { transform: `translate(${hx} ${hy}) rotate(${Math.atan2(hy - qy, hx - qx) * 180 / Math.PI})`, opacity: auto > 0.05 ? 1 : 0 });
  f.hand.setAttribute('opacity', 1 - E.clamp(auto * 2));
  f.lt.textContent = auto > 0.5 ? 'automatic' : 'by hand';
  f.lt.setAttribute('class', 'mid t30' + (auto > 0.5 ? (f === IN ? ' te' : ' pu') : ''));
  f.lbl.setAttribute('transform', `translate(${f.mx} ${labelY})`);
  if (auto >= 1) flowPackets(f.ps, ((t - t0) % 2.4 + 2.4) % 2.4, 0, k => cubicAt(f.path, k), { gap: 0.5, dur: 1.2, rotate: false });
  else f.ps.forEach(p => p.setAttribute('opacity', 0));
}

// the verdict
const verdict = svg('g', {}, rig);
const vText = text(verdict, 0, 0, '', 'mid', { style: 'font-size:48px;font-weight:800' });

// ---------------------------------------------------------------- three tricky cases
const CX = 1080, CW = 640;
const CASES = [
  { t: 13.4, title: 'Meter readings, emailed as CSV', sub: 'imported by hand every Monday', inA: 0, outA: 0, v: 'Digital model', vc: C.muted, why: 'real data, but carried by hand' },
  { t: 15.4, title: 'BMS alarm on Alex’s phone', sub: 'Alex walks over and opens a valve', inA: 1, outA: 0, v: 'Digital shadow', vc: C.teal, why: 'a notification is not an action' },
  { t: 17.4, title: 'Twin sets the lab airflow', sub: 'Alex can always override it', inA: 1, outA: 1, v: 'Digital twin', vc: C.purple, why: 'an override is a safeguard, not the loop' },
];
CASES.forEach((c, i) => {
  const g = c.g = svg('g', {}, root);
  card(g, CW, 184);
  text(g, 30, 46, c.title, 't30i', { style: 'font-weight:700' });
  text(g, 30, 80, c.sub, 't24');
  // two mini arrows: in (top) and out (bottom)
  const mini = (y, auto, col, dir) => {
    const x0 = 34, x1 = 130;
    svg('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: auto ? col : C.hair, 'stroke-width': 5, 'stroke-dasharray': auto ? 'none' : '3 9', 'stroke-linecap': 'round' }, g);
    const hx = dir > 0 ? x1 : x0;
    svg('path', { d: `M${hx - 12 * dir} ${y - 9} L${hx} ${y} L${hx - 12 * dir} ${y + 9}`, fill: 'none', stroke: auto ? col : C.hair, 'stroke-width': 5, 'stroke-linecap': 'round' }, g);
  };
  mini(110, c.inA, C.teal, 1); mini(134, c.outA, C.purple, -1);
  c.chip = svg('g', {}, g);
  const w = c.v.length * 28 * 0.58 + 44;
  svg('rect', { x: 0, y: -26, width: w, height: 52, rx: 26, fill: c.vc }, c.chip);
  text(c.chip, w / 2, 10, c.v, 'mid wh', { style: 'font-size:28px;font-weight:700' });
  c.chipX = 160; c.chipY = 122;
  c.whyT = text(g, 30, 168, '', 't24', { style: 'font-style:italic' });
  c.y = 16 + i * 196;
});
const ask = svg('g', {}, root);
text(ask, 0, 0, 'Ask: who moves the data, each way?', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Two arrows, both by hand', end: 3.8 },
  { name: 'Data comes in by itself', end: 7.4 },
  { name: 'And goes back out', end: 11.6 },
  { name: 'Three tricky cases', end: 20.0 },
];

function render(t) {
  // 1 · the rig
  rig.setAttribute('opacity', E.p(t, 0.1, 0.5));
  bld.spin(t * 200 * (t < 9.8 ? 1 : 1.6));
  [IN, OUT].forEach(f => f.g.setAttribute('opacity', E.p(t, 0.8, 0.6)));

  const inA = E.p(t, 4.0, 1.0, E.inOut), outA = E.p(t, 8.0, 1.0, E.inOut);
  setFlow(IN, inA, t, 5.0, IN.my - 30);
  setFlow(OUT, outA, t, 9.0, OUT.my + 56);

  // the digital side: frozen design value, then live, then acting
  const live = inA > 0.6;
  digVal.textContent = live ? (t < 9.4 ? '27°' : (t < 10.6 ? '25°' : '22°')) : '21°';
  digVal.style.fill = live && t < 10.6 ? C.amber : '#FFFFFF';
  digSub.textContent = !live ? 'as designed, in 2019' : (outA > 0.6 ? 'airflow turned up' : 'live from Lab 3');
  const V = outA > 0.5 ? ['Digital twin', C.purple] : inA > 0.5 ? ['Digital shadow', C.teal] : ['Digital model', C.muted];
  vText.textContent = V[0]; vText.style.fill = V[1];
  reveal(verdict, E.p(t, 1.6, 0.5, E.out), 10, `translate(${(BX + DX) / 2 + 20} ${BY + 14})`);

  // 4 · the rig steps aside for three borderline systems
  const side = E.p(t, 12.0, 1.0, E.inOut);
  rig.setAttribute('transform', `translate(${E.lerp(0, -10, side)} ${E.lerp(0, 110, side)}) scale(${E.lerp(1, 0.64, side)})`);
  CASES.forEach(c => {
    reveal(c.g, E.p(t, c.t, 0.5, E.out), 16, `translate(${CX} ${c.y})`);
    pop(c.chip, E.p(t, c.t + 0.9, 0.4, E.back), 0, 0, `translate(${c.chipX} ${c.chipY})`);
    c.whyT.textContent = t > c.t + 1.2 ? c.why : '';
    c.whyT.setAttribute('opacity', E.p(t, c.t + 1.2, 0.4));
  });
  reveal(ask, E.p(t, 19.0, 0.5, E.out), 10, 'translate(40 60)');
}

Stage.scene({ clips, render });
