// M04 · A picture or the data? — video 4.4, slide "A picture or the data?".
// Sam asks the city's server for its buildings three ways. A Web Map Service sends back a picture:
// nice to look at, but there's nothing to ask it. OGC API – Features (or WFS) sends the buildings
// themselves, with attributes Sam can query. 3D Tiles streams the city in 3D, nearest tiles first.
// Clips: 1 WMS: a picture; 2 OGC API – Features: the data; 3 3D Tiles: look around; 4 which for what.

const root = $('root');

// ---------------------------------------------------------------- the three requests (left)
const REQ = [
  ['WMS', 'Web Map Service', 'a picture'],
  ['OGC API – Features', 'or the older WFS', 'the data'],
  ['3D Tiles', 'streamed 3D', 'look around'],
];
const LY = i => 170 + i * 170;
const reqs = REQ.map(([a, b, c], i) => {
  const g = svg('g', {}, root);
  const bg = svg('rect', { x: 0, y: -62, width: 380, height: 124, rx: 20, fill: C.surface }, g);
  const t1 = text(g, 26, -10, a, '', { style: 'font-size:32px;font-weight:800' });
  const t2 = text(g, 26, 28, b, 't24');
  const res = text(g, 26, 28, '→ ' + c, 't24', { style: `font-weight:800;fill:${C.purple}` });
  return { g, bg, t1, t2, res };
});

// ---------------------------------------------------------------- the response panel
const PX = 450, PY = 30, PW = 950, PH = 640;
const panel = svg('g', { transform: `translate(${PX} ${PY})` }, root);
card(panel, PW, PH);
const ask = svg('g', { transform: 'translate(60 64)' }, panel);
if (typeof samSays === 'function') samSays(ask, ['Give me the city’s buildings'], { r: 30, w: 450 });
const body = svg('g', { transform: 'translate(40 130)' }, panel);   // 870 × 480 to draw in
const BW = 870, BH = 480;
const packet = packets(root, 3, C.teal);

// 1 · WMS: a picture of the map
const wms = svg('g', {}, body);
{
  const frame = svg('g', { transform: 'translate(20 10)' }, wms);
  svg('rect', { x: -8, y: -8, width: 556, height: 330, rx: 10, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 3 }, frame);
  const m = svg('g', { transform: 'scale(0.54)' }, frame);
  const D = district(m);
  // flatten it: it's an image, so blur the edges a little
  m.setAttribute('filter', 'url(#px)');
  text(frame, 270, 360, 'map.png', 'mid t24', { style: 'font-weight:700' });
}
{ const f = svg('filter', { id: 'px' }, $('stage').querySelector('defs')); svg('feGaussianBlur', { stdDeviation: 0.8 }, f); }
const wmsAsk = svg('g', {}, body);
{
  const cur = svg('g', { transform: 'translate(420 225)' }, wmsAsk);
  svg('path', { d: 'M0 0 L0 30 L8 22 L14 36 L20 33 L14 20 L25 20 Z', fill: C.ink, stroke: '#FFFFFF', 'stroke-width': 2 }, cur);
  const b = svg('g', { transform: 'translate(470 130)' }, wmsAsk);
  svg('rect', { width: 390, height: 92, rx: 16, fill: C.amberLt, stroke: C.amber, 'stroke-width': 3 }, b);
  text(b, 22, 40, 'Floor area? Built when?', 't24', { style: `fill:${C.ink};font-weight:700` });
  text(b, 22, 72, 'Just pixels. Nothing to ask.', 't24');
}

// 2 · OGC API – Features: the buildings as data
const feat = svg('g', {}, body);
const FROWS = [
  ['Building 7', 'Chemistry', '1972', '7 400 m²'],
  ['Building 3', 'Library', '1961', '5 900 m²'],
  ['Building 12', 'Physics', '1988', '4 200 m²'],
  ['Building 15', 'Student union', '2004', '2 600 m²'],
  ['Building 18', 'Workshop', '1979', '1 100 m²'],
];
const query = svg('g', {}, feat);
{
  svg('rect', { x: 0, y: 0, width: BW, height: 60, rx: 14, fill: C.purpleLt }, query);
  text(query, 24, 40, 'buildings where floor area > 4 000 m²', '', { style: `font-size:28px;font-weight:700;fill:${C.purple};font-family:ui-monospace,Menlo,monospace` });
}
const fr = FROWS.map((r, i) => {
  const g = svg('g', { transform: `translate(0 ${90 + i * 76})` }, feat);
  const bg = svg('rect', { width: BW, height: 64, rx: 12, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, g);
  svg('rect', { x: 16, y: 16, width: 40, height: 32, rx: 4, fill: C.purp[0] }, g);
  [76, 300, 560, 700].forEach((x, j) => text(g, x, 42, r[j], j ? 't30' : 't30i', { style: j ? '' : 'font-weight:700' }));
  return { g, bg, hit: parseInt(r[3].replace(/\D/g, '')) > 4000 };
});

// 3 · 3D Tiles: the city streams in, nearest tiles first, more detail up close
const tiles = svg('g', {}, body);
const I = Iso(17);
const TILES = [];
{
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const g = svg('g', { transform: `translate(${BW / 2} 40)` }, tiles);
  const N = 4, TS = 7;
  const order = [];
  for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) order.push([a, b]);
  order.sort((p, q) => (q[0] + q[1]) - (p[0] + p[1]));           // nearest (front) first
  const layers = [];
  for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) layers.push([a, b]);
  layers.sort((p, q) => (p[0] + p[1]) - (q[0] + q[1]));           // draw back to front
  const els = {};
  layers.forEach(([a, b]) => {
    const tg = svg('g', {}, g);
    I.plate(tg, a * TS + 0.2, b * TS + 0.2, TS - 0.4, TS - 0.4, 0.25);
    const near = a + b >= 4;
    for (let k = 0; k < 4; k++) {
      const x = a * TS + 0.8 + (k % 2) * 3.1, y = b * TS + 0.8 + Math.floor(k / 2) * 3.1;
      const h = 1 + rnd() * (near ? 4 : 2.5);
      I.box(tg, x, y, 2.3, 2.3, h, (a === 2 && b === 2 && k === 3) ? C.purp : C.grey, { windows: near ? 0.8 : false });
    }
    els[a + ',' + b] = tg;
  });
  order.forEach(([a, b]) => TILES.push(els[a + ',' + b]));
}

// ---------------------------------------------------------------- summary
const sum = svg('g', {}, body);
[['WMS', 'to show a map'], ['OGC API – Features', 'to work with the data'], ['3D Tiles', 'to look around in 3D']].forEach(([a, b], i) => {
  const g = svg('g', { transform: `translate(60 ${60 + i * 130})` }, sum);
  svg('rect', { width: 760, height: 100, rx: 20, fill: i === 1 ? C.purple : C.surface }, g);
  text(g, 30, 62, a, '', { style: `font-size:34px;font-weight:800;fill:${i === 1 ? '#FFFFFF' : C.ink}` });
  text(g, 420, 62, b, '', { style: `font-size:30px;fill:${i === 1 ? '#FFFFFF' : C.muted}` });
});

// ---------------------------------------------------------------- render
const T = [0, 5.2, 10.4, 15.2];
const clips = [
  { name: 'WMS: a picture', end: 5.2 },
  { name: 'OGC API – Features: the data', end: 10.4 },
  { name: '3D Tiles: look around', end: 15.2 },
  { name: 'Which for what', end: 19.0 },
];
function active(t, i) { return E.p(t, T[i] + 0.2, 0.5) * (1 - E.p(t, T[i + 1] + 0.1, 0.4)); }

function render(t) {
  reveal(panel, E.p(t, 0, 0.5, E.out), 12, `translate(${PX} ${PY})`);
  ask.setAttribute('opacity', E.p(t, 0.3, 0.5) * (1 - E.p(t, T[3] + 0.1, 0.4)));
  reqs.forEach((r, i) => {
    reveal(r.g, E.p(t, 0.2 + i * 0.15, 0.5, E.out), 10, `translate(40 ${LY(i)})`);
    const on = i < 3 ? active(t, i) : 0;
    r.bg.setAttribute('fill', lerpColor(C.surface, C.purple, on));
    r.t1.setAttribute('style', `font-size:32px;font-weight:800;fill:${on > 0.5 ? '#FFFFFF' : C.ink}`);
    r.t2.setAttribute('opacity', 1 - E.p(t, T[i + 1], 0.25));   // cross-fade to the result line, no jump at the clip start
    r.t2.setAttribute('style', `font-size:24px;fill:${on > 0.5 ? '#FFFFFF' : C.muted}`);
    r.res.setAttribute('opacity', E.p(t, T[i + 1] + 0.15, 0.4));
  });
  // a request flies to the panel at the start of each of the first three clips
  const k = [0, 1, 2].map(i => E.p(t, T[i] + 0.5, 0.9));
  const ci = t < T[1] ? 0 : t < T[2] ? 1 : 2;
  flowPackets(packet, t, T[ci] + 0.5, kk => [E.lerp(420, PX + 60, kk), E.lerp(LY(ci), PY + 200, kk)], { gap: 0.15, dur: 0.8 });

  const w = active(t, 0), f = active(t, 1), d = active(t, 2), s = E.p(t, T[3] + 0.3, 0.5);
  reveal(wms, E.p(t, 1.3, 0.6, E.out) * (1 - E.p(t, T[1] + 0.1, 0.4)), 14);
  reveal(wmsAsk, E.p(t, 3.0, 0.5, E.out) * (1 - E.p(t, T[1] + 0.1, 0.4)), 10);
  feat.setAttribute('opacity', f);
  reveal(query, E.p(t, T[1] + 1.2, 0.5, E.out), 10);
  const hit = E.p(t, T[1] + 3.0, 0.5);
  fr.forEach((r, i) => {
    reveal(r.g, E.p(t, T[1] + 1.6 + i * 0.18, 0.4, E.out), 12, `translate(0 ${90 + i * 76})`);
    attr(r.bg, { fill: r.hit ? lerpColor('#FFFFFF', C.purpleLt, hit) : '#FFFFFF', stroke: r.hit ? lerpColor(C.hair, C.purple, hit) : C.hair });
    r.g.setAttribute('opacity', (r.hit ? 1 : 1 - 0.55 * hit) * E.p(t, T[1] + 1.6 + i * 0.18, 0.4));
  });
  tiles.setAttribute('opacity', d);
  TILES.forEach((tg, i) => tg.setAttribute('opacity', E.p(t, T[2] + 1.0 + i * 0.18, 0.35)));
  sum.setAttribute('opacity', s);
}

Stage.scene({ clips, render });
