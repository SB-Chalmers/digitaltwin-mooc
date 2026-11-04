// M01 · Model, shadow or twin? — Video 1.4.
// One event, three reactions: a lab in the chemistry building overheats.
// Clips: 1 the lab heats up, 2 the model doesn't notice, 3 the shadow shows it and a person fixes it,
// 4 the twin fixes it itself.

const C = { ink: '#1C1B33', muted: '#5D5C72', hair: '#DDDBEA', surface: '#F5F4FA', purple: '#4E479D',
  teal: '#237F7C', amber: '#E0A12E', grey: '#B9B7C9' };
const mix = (a, b, k) => {
  const pa = [1, 3, 5].map(i => parseInt(a.substr(i, 2), 16)), pb = [1, 3, 5].map(i => parseInt(b.substr(i, 2), 16));
  return '#' + pa.map((v, i) => Math.round(E.lerp(v, pb[i], E.clamp(k))).toString(16).padStart(2, '0')).join('');
};
const W = 560, GAP = 40;

function person(parent, col) {
  const g = svg('g', {}, parent);
  svg('circle', { cx: 0, cy: -34, r: 11, fill: col }, g);
  svg('path', { d: 'M-16 4 C-16 -18 16 -18 16 4 Z', fill: col }, g);
  return g;
}

const COLS = [
  { title: 'Digital model', col: C.muted, up: 'manual', down: 'manual', t: 3.0,
    outcome: 'Doesn’t notice. Lab stays hot.' },
  { title: 'Digital shadow', col: C.teal, up: 'auto', down: 'manual', t: 5.6,
    outcome: 'Sees it. A person fixes it.' },
  { title: 'Digital twin', col: C.purple, up: 'auto', down: 'auto', t: 10.0,
    outcome: 'Sees it and fixes itself.' },
].map((c, i) => {
  const g = svg('g', { transform: `translate(${i * (W + GAP)} 0)` }, $('cols'));
  c.g = g;
  c.frame = svg('rect', { x: 2, y: 2, width: W - 4, height: 596, rx: 24, fill: 'none', stroke: c.col, 'stroke-width': 4 }, g);
  svg('text', { x: W / 2, y: 52, class: 'ttl', style: `fill:${c.col}` }, g).textContent = c.title;
  c.out = svg('text', { x: W / 2, y: 98, class: 'out', style: `fill:${c.col}` }, g);
  c.out.textContent = c.outcome;

  // the lab
  svg('rect', { x: 50, y: 124, width: 460, height: 200, rx: 12, fill: C.surface, stroke: C.hair, 'stroke-width': 3 }, g);
  svg('text', { x: 70, y: 154, class: 'tiny' }, g).textContent = 'LAB 3';
  svg('rect', { x: 80, y: 180, width: 90, height: 144, rx: 6, fill: '#FFFFFF', stroke: C.muted, 'stroke-width': 3 }, g);
  svg('rect', { x: 92, y: 194, width: 66, height: 60, rx: 4, fill: '#E9E8F2' }, g);
  svg('rect', { x: 196, y: 276, width: 170, height: 14, rx: 4, fill: C.grey }, g);
  c.waves = svg('g', { fill: 'none', stroke: C.amber, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
  for (const x of [226, 266, 306, 346]) svg('path', { d: `M${x} 262 c-10 -12 10 -20 0 -32 c-10 -12 10 -20 0 -32` }, c.waves);
  c.temp = svg('text', { x: 286, y: 186, class: 'temp' }, g);
  // ventilation fan in the ceiling
  c.fan = svg('g', { transform: 'translate(420 160)' }, g);
  svg('circle', { r: 26, fill: '#FFFFFF', stroke: C.muted, 'stroke-width': 3 }, c.fan);
  c.blades = svg('g', { stroke: C.muted, 'stroke-width': 5, 'stroke-linecap': 'round' }, c.fan);
  for (let k = 0; k < 3; k++) { const a = k * 2.094; svg('line', { x1: 0, y1: 0, x2: 19 * Math.cos(a), y2: 19 * Math.sin(a) }, c.blades); }
  // thermometer
  svg('rect', { x: 466, y: 196, width: 16, height: 96, rx: 8, fill: '#FFFFFF', stroke: C.muted, 'stroke-width': 3 }, g);
  c.merc = svg('rect', { x: 470, width: 8, rx: 4 }, g);
  c.bulb = svg('circle', { cx: 474, cy: 298, r: 12 }, g);

  // the links
  const arrow = (x, y1, y2, kind, colour, mk) => {
    const auto = kind === 'auto';
    return svg('line', { x1: x, y1, x2: x, y2, stroke: auto ? colour : C.grey, 'stroke-width': 6, 'stroke-linecap': 'round',
      'stroke-dasharray': auto ? 'none' : '3 12', 'marker-end': `url(#${auto ? mk : 'hG'})` }, g);
  };
  c.upA = arrow(200, 400, 344, c.up, C.teal, 'hT');
  c.downA = arrow(360, 344, 400, c.down, C.purple, 'hP');
  svg('text', { x: 186, y: 382, class: 'tiny', 'text-anchor': 'end' }, g).textContent = c.up === 'auto' ? 'automatic' : 'manual';
  svg('text', { x: 374, y: 382, class: 'tiny' }, g).textContent = c.down === 'auto' ? 'automatic' : 'manual';
  c.pk = svg('circle', { r: 9, fill: C.teal, opacity: 0 }, g);
  c.cmd = svg('rect', { x: -9, y: -9, width: 18, height: 18, rx: 4, fill: C.purple, opacity: 0 }, g);

  // the screen
  c.scr = svg('rect', { x: 70, y: 412, width: 420, height: 176, rx: 16, fill: C.hair }, g);
  c.scrG = svg('g', {}, g);
  return c;
});

// screen contents
const [M, SH, TW] = COLS;
M.scrG.append(...(() => {
  const a = svg('text', { x: 96, y: 448, class: 'scrLbl' }); a.textContent = 'BIM MODEL';
  const b = svg('text', { x: 280, y: 520, class: 'scrBig' }); b.textContent = '21°';
  const c = svg('text', { x: 280, y: 562, class: 'scrSub' }); c.textContent = 'as designed, in 2019';
  return [a, b, c];
})());
for (const c of [SH, TW]) {
  const a = svg('text', { x: 96, y: 448, class: 'scrLbl' }, c.scrG); a.textContent = 'LIVE';
  svg('circle', { cx: 168, cy: 441, r: 7, fill: '#E5484D' }, c.scrG);
  c.scrT = svg('text', { x: 190, y: 530, class: 'scrBig' }, c.scrG);
  c.spark = svg('path', { fill: 'none', stroke: C.amber, 'stroke-width': 5, 'stroke-linecap': 'round' }, c.scrG);
  c.alert = svg('g', { transform: 'translate(430 446)' }, c.scrG);
  svg('path', { d: 'M-18 14 L0 -18 L18 14 Z', fill: C.amber }, c.alert);
  svg('text', { y: 10, class: 'chip', style: 'fill:#1C1B33;font-size:22px' }, c.alert).textContent = '!';
}
const chip = svg('g', { transform: 'translate(360 566)' }, TW.scrG);
svg('rect', { x: -110, y: -20, width: 220, height: 40, rx: 20, fill: C.purple }, chip);
svg('text', { y: 8, class: 'chip' }, chip).textContent = 'vent ↑ sent';
const walker = person(SH.g, C.ink);

// temperature of each lab over time
const heat = t => 21 + 6 * E.p(t, 1.0, 1.8, E.inOut);
function labTemp(c, t) {
  if (c === SH) return heat(t) - 5 * E.p(t, 8.2, 1.4, E.inOut);
  if (c === TW) return heat(t) - 6 * E.p(t, 11.2, 0.9, E.inOut);
  return heat(t);
}

const clips = [
  { name: 'The lab heats up', end: 3.0 },
  { name: 'Digital model', end: 5.6 },
  { name: 'Digital shadow', end: 10.0 },
  { name: 'Digital twin', end: 12.8 },
];

function render(t) {
  COLS.forEach((c, i) => {
    reveal(c.g, E.p(t, i * 0.15, 0.6, E.out), 20, `translate(${i * (W + GAP)} 0)`);
    const T = labTemp(c, t), hot = (T - 21) / 6;
    c.temp.textContent = `${Math.round(T)}°`;
    c.temp.setAttribute('style', `fill:${mix(C.ink, C.amber, hot)}`);
    c.waves.setAttribute('opacity', E.clamp(hot));
    const lvl = 18 + 70 * E.clamp((T - 18) / 12);
    attr(c.merc, { y: 292 - lvl, height: lvl, fill: mix(C.teal, C.amber, hot) });
    c.bulb.setAttribute('fill', mix(C.teal, C.amber, hot));
    // the fan: normal speed, faster once someone (or something) turns ventilation up
    const boost = c === SH ? E.p(t, 7.9, 0.4) : c === TW ? E.p(t, 11.0, 0.3) : 0;
    c.blades.setAttribute('transform', `rotate(${(t * 140 + Math.max(0, t - (c === SH ? 7.9 : 11)) * 500 * boost) % 360})`);

    // focus: the column being talked about is strong, the others recede
    const on = t >= c.t;
    const focus = t < 3.0 ? 1 : (on ? 1 : 0.45);
    c.g.setAttribute('opacity', +c.g.getAttribute('opacity') * focus);
    c.frame.setAttribute('opacity', t >= c.t && (!COLS[i + 1] || t < COLS[i + 1].t) ? 1 : 0.25);
    const sk = E.p(t, c.t, 0.5);
    c.scr.setAttribute('fill', mix(C.hair, C.ink, sk));
    c.scrG.setAttribute('opacity', sk);
    reveal(c.out, E.p(t, c.t + (c === M ? 0.9 : c === SH ? 3.0 : 1.6), 0.5, E.out), 10);
  });

  // shadow: live reading, then a person walks up and turns the ventilation up
  for (const c of [SH, TW]) {
    const T = labTemp(c, t);
    c.scrT.textContent = `${Math.round(T)}°`;
    c.scrT.setAttribute('style', `fill:${T > 24 ? C.amber : '#FFFFFF'}`);
    let d = '';
    for (let k = 0; k <= 20; k++) {
      d += (k ? 'L' : 'M') + (290 + k * 8) + ' ' + (540 - (labTemp(c, Math.max(0, t - 6 + k * 0.3)) - 20) * 9).toFixed(1);
    }
    c.spark.setAttribute('d', d);
    c.alert.setAttribute('opacity', T > 24 ? (0.6 + 0.4 * Math.abs(Math.sin(t * 5))) : 0);
    const k = ((t - c.t - 0.3) % 1 + 1) % 1;
    attr(c.pk, { cx: 200, cy: 344 + (400 - 344) * (1 - k), opacity: t > c.t + 0.3 ? Math.sin(k * Math.PI) : 0 });
  }
  const wk = E.p(t, 6.4, 1.5, E.inOut);
  const wx = E.lerp(520, 520, wk), wy = E.lerp(560, 300, wk);
  walker.setAttribute('transform', `translate(${wx} ${wy + Math.abs(Math.sin(wk * Math.PI * 6)) * -6})`);
  walker.setAttribute('opacity', E.p(t, 6.2, 0.3) * (1 - E.p(t, 9.4, 0.4)));

  // twin: a command goes down by itself
  const ck = E.p(t, 10.5, 0.5, E.lin);
  TW.cmd.setAttribute('transform', `translate(360 ${E.lerp(410, 340, ck)})`);
  TW.cmd.setAttribute('opacity', t > 10.5 && t < 11.1 ? 1 : 0);
  chip.setAttribute('opacity', E.p(t, 10.5, 0.3));
}

Stage.scene({ clips, render });
