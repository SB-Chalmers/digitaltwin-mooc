// M05 · Assembling the twin on a mock platform — opens video 5.6 (Getting data in).
// Sam builds. The ontology from 5.3–5.4 is already in place, with no data. Sam connects the campus systems
// one at a time; each fills in part of Lab 3's graph, and the comfort process's measure (hours over 24 °C
// while occupied) fills in as the sources arrive.
// Clips: 1 the ontology, no data; 2 the BIM; 3 the BMS; 4 bookings and complaints; 5 the measure.

const root = $('root');
const SOURCES = [['BIM model', 'each renovation'], ['Chemistry BMS', 'every few seconds'],
  ['Room booking', 'nightly'], ['Campus app', 'as it happens']];
const P = platform(root, { steps: ['Ontology', 'Connect', 'Map', 'Check', 'Publish'], sources: SOURCES });

// ---------------------------------------------------------------- Sam, outside the window
const sam = svg('g', {}, root); samAvatar(sam, { r: 56 }); castTag(sam, 'sam', 0, 92);

// ---------------------------------------------------------------- the graph on the canvas
const N = {
  room: [470, 230, 'Lab 3 · C3.012', 0, 'Room'], ahu: [170, 90, 'AHU-2', 0, 'AirHandler'],
  cp: [470, 70, 'ComfortProcess', 0, 'Process'],
  t3: [800, 110, 'T-3', 1, 'Sensor'], obs: [820, 240, '27.1 °C', 1, 'Observation'],
  bk1: [180, 330, 'Tue 13–16 · 48', 2, 'Booking'], bk2: [180, 420, 'Thu 13–16 · 48', 2, 'Booking'],
  c1: [770, 360, 'Tue 14:10', 3, 'Complaint'], c2: [770, 440, 'Thu 14:35', 3, 'Complaint'],
};
const EDG = [['cp', 'room', 0], ['ahu', 'room', 0], ['room', 't3', 1], ['t3', 'obs', 1],
  ['bk1', 'room', 2], ['bk2', 'room', 2], ['c1', 'room', 3], ['c2', 'room', 3]];
const COL = { Room: C.teal, AirHandler: C.muted, Process: '#C98A1E', Sensor: C.purple, Observation: C.purple, Booking: C.ink, Complaint: '#C98A1E' };
const FILL = { Room: C.tealLt, AirHandler: C.surface, Process: C.amberLt, Sensor: C.purpleLt, Observation: '#FFFFFF', Booking: '#E8E7EF', Complaint: C.amberLt };
const edgeG = svg('g', {}, P.canvas), nodeG = svg('g', {}, P.canvas);
const nodes = {};
for (const k in N) {
  const [x, y, label, src, cls] = N[k];
  const g = svg('g', {}, nodeG);
  const w = Math.max(label.length * 22 * 0.58 + 36, 130);
  const box = svg('rect', { x: -w / 2, y: -24, width: w, height: 48, rx: 14, fill: FILL[cls], stroke: COL[cls], 'stroke-width': 3, 'stroke-dasharray': '6 6' }, g);
  const tag = text(g, 0, -32, cls.toUpperCase(), 'mid', { style: `font-size:14px;font-weight:800;letter-spacing:1.4px;fill:${COL[cls]}` });
  const lbl = text(g, 0, 8, label, 'mid', { style: `font-size:22px;font-weight:700;fill:${C.ink}` });
  nodes[k] = { g, x, y, src, box, lbl, cls };
}
const edges = EDG.map(([a, b, src]) => ({ a: nodes[a], b: nodes[b], src, el: svg('line', { stroke: C.purp[0], 'stroke-width': 3 }, edgeG) }));
const flows = SOURCES.map(() => packets(root, 3, C.teal));

// the comfort measure, filling in
const meter = svg('g', {}, root);
card(meter, 330, 250);
text(meter, 24, 44, 'COMFORT · LAB 3', 't24', { style: `font-weight:800;letter-spacing:1.5px;fill:#C98A1E` });
text(meter, 24, 76, 'hours over 24 °C while occupied', 't24', { style: 'font-size:19px' });
const mVal = text(meter, 24, 150, '–', '', { style: `font-size:64px;font-weight:800;fill:${C.ink}` });
const mNote = text(meter, 24, 196, 'waiting for data', 't24');
const mBar = svg('rect', { x: 24, y: 216, width: 0, height: 12, rx: 6, fill: C.amber }, meter);
svg('rect', { x: 24, y: 216, width: 282, height: 12, rx: 6, fill: 'none', stroke: C.hair, 'stroke-width': 2 }, meter);

// ---------------------------------------------------------------- render
const clips = [
  { name: 'The ontology, no data', end: 3.0 },
  { name: 'Connect the BIM', end: 6.6 },
  { name: 'Connect the BMS', end: 10.2 },
  { name: 'Bookings and complaints', end: 14.6 },
  { name: 'The measure', end: 18.4 },
];
const CONNECT = [3.2, 6.8, 10.4, 11.8];
const TARGET = { 0: 'room', 1: 't3', 2: 'bk1', 3: 'c1' };

function render(t) {
  root.setAttribute('opacity', E.p(t, 0, 0.4));   // fade in from the blank poster, so the first clip doesn't pop
  reveal(sam, E.p(t, 0.2, 0.5, E.out), 14, 'translate(1580 150)');
  const step = t < 3.1 ? 0 : t < 14.7 ? (t % 3.6 < 2.2 ? 1 : 2) : t < 15.4 ? 3 : 4;
  P.setStep(step, E.p(t, 0.6, 0.4));
  SOURCES.forEach((_, i) => {
    const c = CONNECT[i];
    P.setSource(i, t < c ? 'off' : t < c + 1.0 ? 'connecting' : 'live', E.p(t, 0.4 + i * 0.15, 0.4));
    const [x0, y0] = P.srcPort(i); const n = nodes[TARGET[i]]; const [x1, y1] = P.at(n.x, n.y);
    flowPackets(flows[i], t, c + 0.3, k => cubicAt([[x0, y0], [x0 + 160, y0], [x1 - 160, y1], [x1, y1]], k), { gap: 0.3, dur: 1.0 });
  });
  // class outlines are there from the start (the ontology); instances fill in when their source connects
  for (const k in nodes) {
    const n = nodes[k];
    const fillT = n.src === 0 && (k === 'cp') ? 0.6 : CONNECT[n.src] + 1.1 + (k.endsWith('2') ? 0.4 : 0);
    reveal(n.g, E.p(t, 0.3 + Object.keys(N).indexOf(k) * 0.08, 0.4, E.out), 8, `translate(${n.x} ${n.y})`);
    const f = E.p(t, fillT, 0.4);
    n.box.setAttribute('stroke-dasharray', f > 0.5 ? 'none' : '6 6');
    n.box.setAttribute('fill-opacity', 0.25 + 0.75 * f);
    n.lbl.setAttribute('opacity', k === 'cp' ? 1 : f);
    n.k = f;
  }
  edges.forEach(e => {
    const k = Math.min(e.a.k, e.b.k) >= 1 ? E.p(t, Math.max(CONNECT[e.src] + 1.6, 1.0), 0.4) : 0;
    attr(e.el, { x1: e.a.x, y1: e.a.y, x2: E.lerp(e.a.x, e.b.x, k), y2: E.lerp(e.a.y, e.b.y, k), opacity: k > 0 ? 1 : 0 });
  });
  // the measure: needs temperatures (BMS) and occupancy (bookings)
  reveal(meter, E.p(t, 1.2, 0.5, E.out), 12, 'translate(1420 300)');
  const haveT = t > CONNECT[1] + 1.6, haveB = t > CONNECT[2] + 1.6, haveC = t > CONNECT[3] + 1.6;
  const v = haveB ? Math.round(9 * E.p(t, CONNECT[2] + 1.6, 2.4, E.lin)) : null;
  mVal.textContent = v === null ? '–' : `${v} h`;
  mNote.textContent = !haveT ? 'waiting for data' : !haveB ? 'no occupancy yet' : haveC ? '3 complaints match' : 'this week';
  mBar.setAttribute('width', v === null ? 0 : 282 * v / 12);
}

Stage.scene({ clips, render });
