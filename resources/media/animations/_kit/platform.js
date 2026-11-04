// A mock digital twin platform: one shared window used by Modules 3, 4 and 5 to show a twin being
// assembled, since there are no recordings of a real platform. It is deliberately generic.
// Load after kit.js (and alex.js if the scene shows the cast).
//
//   const P = platform(root, { title, steps, sources, view: 'graph' | 'map' | 'blank' });
//   P.setStep(t-driven index, k)   highlight a step in the step bar (k = 0..1 fade)
//   P.setSource(i, state, k)       'off' | 'connecting' | 'live' (k = reveal 0..1)
//   P.canvas                       <g> for the centre view, origin at its top-left, size P.cw × P.ch
//   P.side                         <g> for an optional right panel (map layers etc.), size P.sw × P.ch
//
// By default the window stays left of x = 1400 so the Cameo corner (x > 1424, y > 612) stays clear.

function platform(parent, {
  x = 30, y = 16, w = 1370, h = 670, title = 'Campus twin · builder',
  steps = [], sources = [], view = 'graph', srcW = 300, sideW = 0, srcTitle = 'Data sources',
} = {}) {
  const g = svg('g', { transform: `translate(${x} ${y})` }, parent);
  card(g, w, h, { rx: 22 });
  // title bar
  svg('path', { d: `M0 22 A22 22 0 0 1 22 0 H${w - 22} A22 22 0 0 1 ${w} 22 V60 H0 Z`, fill: C.surface }, g);
  [C.hair, C.hair, C.hair].forEach((col, i) => svg('circle', { cx: 30 + i * 26, cy: 30, r: 8, fill: col }, g));
  text(g, 120, 40, title, '', { style: `font-size:24px;font-weight:700;fill:${C.muted}` });
  svg('line', { x1: 0, y1: 60, x2: w, y2: 60, stroke: C.hair, 'stroke-width': 2 }, g);

  // step bar
  const stepY = 100, stepG = svg('g', {}, g);
  let sx = srcW + 30;
  const stepEls = steps.map((s, i) => {
    const label = `${i + 1}  ${s}`, sw = label.length * 24 * 0.56 + 40;
    const e = svg('g', { transform: `translate(${sx} ${stepY})` }, stepG);
    const bg = svg('rect', { x: 0, y: -22, width: sw, height: 44, rx: 22, fill: C.surface }, e);
    const tx = text(e, 20, 8, label, '', { style: `font-size:24px;font-weight:700;fill:${C.muted}` });
    sx += sw + 14;
    return { g: e, bg, tx };
  });

  // sources panel
  const srcG = svg('g', { transform: 'translate(0 60)' }, g);
  svg('rect', { x: 0, y: 0, width: srcW, height: h - 60, fill: '#FBFBFD' }, srcG);
  svg('line', { x1: srcW, y1: 0, x2: srcW, y2: h - 60, stroke: C.hair, 'stroke-width': 2 }, srcG);
  text(srcG, 24, 44, srcTitle.toUpperCase(), 't24', { style: 'font-weight:800;letter-spacing:1.5px' });
  const srcEls = sources.map((s, i) => {
    const [name, sub] = Array.isArray(s) ? s : [s, ''];
    const e = svg('g', { transform: `translate(16 ${70 + i * 86})` }, srcG);
    const box = svg('rect', { width: srcW - 32, height: 72, rx: 14, fill: '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, e);
    const dot = svg('circle', { cx: srcW - 50, cy: 18, r: 8, fill: C.hair }, e);
    text(e, 18, sub ? 32 : 44, name, '', { style: `font-size:24px;font-weight:700;fill:${C.ink}` });
    if (sub) text(e, 18, 58, sub, '', { style: `font-size:20px;fill:${C.muted}` });
    return { g: e, box, dot, y: 60 + 70 + i * 86 + 36 };
  });

  // centre canvas and optional side panel
  const cx0 = srcW + 30, cy0 = 140, cw = w - srcW - 60 - (sideW ? sideW + 20 : 0), ch = h - cy0 - 24;
  const canvasBg = svg('rect', { x: cx0, y: cy0, width: cw, height: ch, rx: 16, fill: view === 'map' ? '#F3F6F4' : '#FFFFFF', stroke: C.hair, 'stroke-width': 2 }, g);
  if (view === 'graph') {
    const dots = svg('g', { fill: C.hair }, g);
    for (let i = 30; i < cw; i += 40) for (let j = 30; j < ch; j += 40) svg('circle', { cx: cx0 + i, cy: cy0 + j, r: 2 }, dots);
  }
  const canvas = svg('g', { transform: `translate(${cx0} ${cy0})` }, g);
  let side = null;
  if (sideW) {
    side = svg('g', { transform: `translate(${cx0 + cw + 20} ${cy0})` }, g);
    svg('rect', { width: sideW, height: ch, rx: 16, fill: '#FBFBFD', stroke: C.hair, 'stroke-width': 2 }, side);
  }

  function setStep(i, k = 1) {
    stepEls.forEach((s, j) => {
      const on = j === i ? k : 0, done = j < i;
      s.bg.setAttribute('fill', on > 0 ? lerpColor(C.surface, C.purple, on) : done ? C.purpleLt : C.surface);
      s.tx.setAttribute('style', `font-size:24px;font-weight:700;fill:${on > 0.5 ? '#FFFFFF' : done ? C.purple : C.muted}`);
    });
  }
  function setSource(i, state = 'off', k = 1) {
    const s = srcEls[i]; if (!s) return;
    s.g.setAttribute('opacity', E.clamp(k));
    s.dot.setAttribute('fill', state === 'live' ? C.teal : state === 'connecting' ? C.amber : C.hair);
    s.box.setAttribute('stroke', state === 'connecting' ? C.amber : state === 'live' ? C.tealF[0] : C.hair);
  }
  setStep(-1);
  return {
    g, canvas, side, cw, ch, sw: sideW, steps: stepEls, sources: srcEls, setStep, setSource,
    // absolute stage position of a point on the canvas, or of a source's right edge (for flows)
    at: (px, py) => [x + cx0 + px, y + cy0 + py],
    srcPort: i => [x + srcW - 16, y + srcEls[i].y],
  };
}
