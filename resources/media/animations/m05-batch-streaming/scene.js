// M05 · Batch or streaming — slide M05_S21.
// Three sources feed the campus twin at three speeds (video 5.6). Complaints and occupancy stream in seconds,
// because a full, hot room can't wait. Bookings arrive in one nightly batch, because tomorrow's timetable can.
// The BIM changes a few times a year.
// Clips: 1 three sources; 2 streaming: seconds; 3 batch: once a night; 4 quarterly; 5 pick by the decision.

const root = $('root');
const LY = [150, 330, 510], PX0 = 380, PX1 = 1270;

// ---------------------------------------------------------------- the twin
const twin = svg('g', {}, root);
svg('rect', { x: 1280, y: 70, width: 130, height: 520, rx: 24, fill: C.purple }, twin);
const tl = svg('g', { transform: 'translate(1345 330) rotate(-90)' }, twin);
text(tl, 0, 12, 'CAMPUS TWIN', 'mid wh', { style: 'font-size:28px;font-weight:800;letter-spacing:3px' });

// ---------------------------------------------------------------- the three sources
const SRC = [
  { name: 'Complaints, occupancy', how: 'stream · seconds', why: 'a hot, full room can’t wait', col: C.teal },
  { name: 'Room bookings', how: 'batch · every night', why: 'tomorrow can wait a night', col: C.purple },
  { name: 'BIM model', how: 'batch · a few times a year', why: 'walls rarely move', col: C.muted },
];
const srcs = SRC.map((s, i) => {
  const g = svg('g', {}, root);
  text(g, 0, -20, s.name, 't30i', { style: 'font-weight:800' });
  text(g, 0, 16, s.how, 't24', { style: `font-weight:700;fill:${s.col}` });
  const why = text(g, 0, 50, s.why, 't24', { style: 'font-style:italic' });
  const pipe = svg('line', { x1: PX0, y1: LY[i], x2: PX1, y2: LY[i], stroke: C.hair, 'stroke-width': 8, 'stroke-linecap': 'round' }, root);
  return { g, why, pipe };
});

// lane 1: a steady stream, and one alarm
const stream = packets(root, 6, C.teal, { w: 20, h: 14 });
const alarm = svg('g', {}, root);
svg('rect', { x: -22, y: -16, width: 44, height: 32, rx: 8, fill: C.amber, stroke: '#FFFFFF', 'stroke-width': 3 }, alarm);
const alarmLbl = svg('g', {}, root);
chip(alarmLbl, 0, 0, 'Lab 3 complaint: on Alex’s screen in 3 s', { size: 24, fill: C.amber, color: C.ink });

// lane 2: a day's readings fill a bucket, emptied at 02:00
const bucket = svg('g', { transform: `translate(820 ${LY[1]})` }, root);
const fill = svg('rect', { x: -70, width: 140, rx: 6, fill: C.purp[0] }, bucket);
svg('path', { d: 'M-80 -70 V50 Q-80 62 -68 62 H68 Q80 62 80 50 V-70', fill: 'none', stroke: C.purple, 'stroke-width': 5, 'stroke-linejoin': 'round' }, bucket);
const drip = packets(root, 3, C.purple, { w: 16, h: 12 });
const load = svg('rect', { y: LY[1] - 22, width: 120, height: 44, rx: 10, fill: C.purple, stroke: '#FFFFFF', 'stroke-width': 3 }, root);

// lane 3: once a quarter
const months = svg('g', {}, root);
const MON = ['Jan', 'Feb', 'Mar', 'Apr'];
const monT = MON.map((m, i) => text(months, 520 + i * 160, LY[2] - 34, m, 'mid t24', { style: 'font-weight:700' }));
const block = svg('rect', { y: LY[2] - 30, width: 160, height: 60, rx: 12, fill: C.grey[2], stroke: '#FFFFFF', 'stroke-width': 3 }, root);

// the clock
const clock = text(root, 820, 70, '', 'mid t36 pu');
const rule = svg('g', {}, root);
text(rule, 0, 0, 'Stream what you must act on now. Batch the rest.', 't36 pu');

// ---------------------------------------------------------------- render
const clips = [
  { name: 'Three sources, three speeds', end: 2.8 },
  { name: 'Streaming: seconds', end: 6.4 },
  { name: 'Batch: once a night', end: 11.0 },
  { name: 'A few times a year', end: 14.4 },
  { name: 'Pick by the decision', end: 17.2 },
];

function render(t) {
  root.setAttribute('opacity', E.p(t, 0, 0.4));   // fade in from the blank poster, so the first clip doesn't pop
  twin.setAttribute('opacity', E.p(t, 0.1, 0.5));
  srcs.forEach((s, i) => {
    reveal(s.g, E.p(t, 0.3 + i * 0.4, 0.5, E.out), 10, `translate(40 ${LY[i]})`);
    s.pipe.setAttribute('opacity', E.p(t, 0.5 + i * 0.4, 0.4));
    s.why.setAttribute('opacity', E.p(t, [4.6, 9.4, 13.0][i], 0.4));
  });

  // 1 · stream
  if (t > 3.0) {
    const tt = t - 3.0;
    stream.forEach((p, i) => {
      const k = ((tt * 0.9 + i / 6) % 1);
      attr(p, { transform: `translate(${E.lerp(PX0, PX1, k)} ${LY[0]})`, opacity: 1 });
    });
  } else stream.forEach(p => p.setAttribute('opacity', 0));
  const ak = E.p(t, 3.8, 0.7, E.inOut);
  attr(alarm, { transform: `translate(${E.lerp(PX0, PX1 - 10, ak)} ${LY[0]})`, opacity: ak > 0 && ak < 1 ? 1 : 0 });
  reveal(alarmLbl, E.p(t, 4.5, 0.4, E.out) * (1 - E.p(t, 6.8, 0.3)), 8, `translate(1000 ${LY[0] - 50})`);

  // 2 · a day of meter readings, one load at 02:00
  const day = E.p(t, 6.6, 3.0);
  const hours = 8 + day * 18;                               // 08:00 → 02:00
  if (t > 6.6 && t < 11.2) {
    const h = Math.floor(hours) % 24, m = Math.floor((hours % 1) * 60 / 15) * 15;
    clock.textContent = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    clock.setAttribute('opacity', 1);
  } else clock.setAttribute('opacity', 0);
  const lvl = day * 100 * (1 - E.p(t, 9.8, 0.3));
  attr(fill, { y: 58 - lvl, height: lvl });
  drip.forEach((p, i) => {
    const k = t > 6.6 && t < 9.6 ? (((t - 6.6) * 1.2 + i / 3) % 1) : -1;
    attr(p, { transform: `translate(${E.lerp(PX0, 760, Math.max(0, k))} ${LY[1]})`, opacity: k >= 0 ? 1 : 0 });
  });
  const lk = E.p(t, 9.8, 0.9, E.inOut);
  attr(load, { x: E.lerp(760, PX1 - 120, lk), opacity: lk > 0 && lk < 1 ? 1 : 0 });

  // 3 · once a quarter
  months.setAttribute('opacity', E.p(t, 11.4, 0.4));
  const mi = Math.min(3, Math.floor(E.p(t, 11.6, 2.0) * 4));
  monT.forEach((m, i) => { m.style.fill = i === mi && t > 11.6 ? C.purple : C.muted; });
  const bk = E.p(t, 13.2, 0.9, E.inOut);
  attr(block, { x: E.lerp(PX0, PX1 - 160, bk), opacity: bk > 0 && bk < 1 ? 1 : 0 });

  reveal(rule, E.p(t, 14.8, 0.5, E.out), 10, 'translate(40 672)');
}

Stage.scene({ clips, render });
